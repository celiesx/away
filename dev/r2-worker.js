// away-files: stores the site's photos/files/voice in R2, with the same rules Supabase storage uses
const ORIG = ['https://celiesx.github.io', 'http://localhost:8765'];
const LIM = { media: 52428800, 'site-assets': 2097152 };
const CAP = 9 * 1024 * 1024 * 1024; // never let R2 pass 9 GB (free tier is 10 GB)
const USERS = new Map();

async function sig(env, s) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const b = new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(s)));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 32);
}
async function user(env, tok) {
  const c = USERS.get(tok); if (c && c.t > Date.now()) return c.id;
  const r = await fetch(env.SB + '/auth/v1/user', { headers: { apikey: env.SBK, authorization: 'Bearer ' + tok } });
  if (!r.ok) return null;
  const j = await r.json(); if (!j || !j.id) return null;
  if (USERS.size > 500) USERS.clear();
  USERS.set(tok, { id: j.id, t: Date.now() + 60000 });
  return j.id;
}
async function total(env) {
  let sum = 0, cursor;
  do { const l = await env.FILES.list({ cursor, limit: 1000 }); for (const o of l.objects) sum += o.size; cursor = l.truncated ? l.cursor : undefined; } while (cursor);
  return sum;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIG.includes(o) ? o : ORIG[0], 'Access-Control-Allow-Headers': 'authorization,content-type,range', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const J = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { ...cors, 'content-type': 'application/json' } });
    try {
      // open a file from a signed link (like Supabase's signed URLs)
      if (req.method === 'GET' && u.pathname.startsWith('/o/')) {
        const key = decodeURIComponent(u.pathname.slice(3)), e = +u.searchParams.get('e'), s = u.searchParams.get('s');
        if (!e || e < Date.now() / 1000 || s !== await sig(env, key + '|' + e)) return new Response('This link expired.', { status: 403, headers: cors });
        const ob = await env.FILES.get(key);
        if (!ob) return new Response('Not found', { status: 404, headers: cors });
        const h = new Headers(cors); ob.writeHttpMetadata(h); h.set('etag', ob.httpEtag);
        h.set('cache-control', 'private, max-age=' + Math.max(0, Math.min(3600, e - Math.floor(Date.now() / 1000))));
        const dl = u.searchParams.get('dl'); if (dl) h.set('content-disposition', 'attachment; filename="' + dl.replace(/["\\\r\n]/g, '') + '"');
        return new Response(ob.body, { headers: h });
      }
      // profile pictures and banners (public, unguessable names, cached for a long time)
      if (req.method === 'GET' && u.pathname.startsWith('/pp/')) {
        const p = decodeURIComponent(u.pathname.slice(4));
        if (!/^[0-9a-f-]{36}\/prof\/[A-Za-z0-9_-]{8,40}\.(gif|png|jpg|webp)$/.test(p) && !/^[0-9a-f-]{36}\/art\/[A-Za-z0-9_-]{8,40}\.(gif|png|jpg|webp|mp3|m4a|aac|wav|ogg|mp4|webm|mov)$/.test(p)) return new Response('Not found', { status: 404, headers: cors });
        // articles: audio/video need byte ranges so they can seek (Safari needs this to play at all)
        const rg = req.headers.get('range'), m = rg && /^bytes=(\d*)-(\d*)$/.exec(rg);
        let ob, part = null;
        if (m) {
          const hd = await env.FILES.head('media/' + p); if (!hd) return new Response('Not found', { status: 404, headers: cors });
          const sz = hd.size; let s = m[1] === '' ? Math.max(0, sz - (+m[2] || 0)) : +m[1], e = m[1] !== '' && m[2] !== '' ? Math.min(+m[2], sz - 1) : sz - 1;
          if (s >= sz || s > e) return new Response(null, { status: 416, headers: { ...cors, 'Content-Range': 'bytes */' + sz } });
          ob = await env.FILES.get('media/' + p, { range: { offset: s, length: e - s + 1 } }); part = { s, e, sz };
        } else ob = await env.FILES.get('media/' + p);
        if (!ob) return new Response('Not found', { status: 404, headers: cors });
        const h = new Headers(cors); ob.writeHttpMetadata(h); h.set('etag', ob.httpEtag); h.set('Access-Control-Allow-Origin', '*'); h.set('cache-control', 'public, max-age=31536000, immutable'); h.set('accept-ranges', 'bytes');
        if (part) { h.set('content-range', 'bytes ' + part.s + '-' + part.e + '/' + part.sz); h.set('content-length', String(part.e - part.s + 1)); return new Response(ob.body, { status: 206, headers: h }); }
        return new Response(ob.body, { headers: h });
      }
      if (req.method === 'GET' && u.pathname === '/') return new Response('ok', { headers: cors });
      if (req.method !== 'POST') return J({ error: 'method' }, 405);
      const tok = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
      const who = tok && await user(env, tok); if (!who) return J({ error: 'auth' }, 401);
      const rpc = async (fn, args) => { const r = await fetch(env.SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: env.SBK, authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: JSON.stringify(args || {}) }); if (!r.ok) return false; return (await r.json()) === true; };
      const own = p => { const f = p.split('/')[0]; return f === who || f === 'pins'; };
      const canW = async (b, p) => b === 'media' ? own(p) && await rpc('is_member') : b === 'site-assets' ? await rpc('is_admin') : false;
      const canR = async (b, p) => b === 'media' ? ((own(p) && await rpc('is_member')) || await rpc('can_see_media', { p_name: p })) : b === 'site-assets' ? await rpc('is_member') : false;
      const okP = p => typeof p === 'string' && p.length > 0 && p.length < 500 && !p.includes('..') && !p.startsWith('/');
      const A = u.pathname;
      // relay servers for voice calls (Cloudflare TURN), only for members, short-lived logins
      if (A === '/turn') {
        if (!await rpc('is_member')) return J({ error: 'denied' }, 403);
        const r = await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/' + env.TURN_ID + '/credentials/generate-ice-servers', { method: 'POST', headers: { authorization: 'Bearer ' + env.TURN_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ ttl: 43200 }) });
        if (!r.ok) return J({ error: 'turn' }, 502);
        return J(await r.json());
      }
      if (A === '/up') {
        const b = u.searchParams.get('b'), p = u.searchParams.get('p'), ups = u.searchParams.get('upsert') === '1';
        if (!LIM[b] || !okP(p)) return J({ error: 'bad' }, 400);
        const len = +req.headers.get('content-length') || 0;
        if (len > LIM[b]) return J({ error: 'too big' }, 413);
        if (!await canW(b, p)) return J({ error: 'denied' }, 403);
        const key = b + '/' + p;
        if (!ups && await env.FILES.head(key)) return J({ error: 'exists' }, 409);
        if (await total(env) + len > CAP) return J({ error: 'full' }, 507);
        const body = await req.arrayBuffer();
        if (body.byteLength > LIM[b]) return J({ error: 'too big' }, 413);
        await env.FILES.put(key, body, { httpMetadata: { contentType: req.headers.get('content-type') || 'application/octet-stream' } });
        return J({ path: p });
      }
      const d = await req.json().catch(() => ({})), b = d.b;
      // Notion template import: read a public Notion page's data (read-only API calls only)
      if (A === '/nt') {
        if (!await rpc('is_member')) return J({ error: 'denied' }, 403);
        const host = String(d.host || ''), op = String(d.op || '');
        if (!/^[a-z0-9-]+\.notion\.site$/.test(host) && host !== 'www.notion.so') return J({ error: 'host' }, 400);
        if (!['loadPageChunk', 'queryCollection', 'syncRecordValues', 'getSignedFileUrls', 'loadCachedPageChunkV2'].includes(op)) return J({ error: 'op' }, 400);
        const r = await fetch('https://' + host + '/api/v3/' + op, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d.body || {}) });
        return new Response(await r.text(), { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
      }
      // copy one picture from a Notion template into the user's own planner folder
      if (A === '/ntimg') {
        const p = String(d.path || ''), src = String(d.src || ''), host = String(d.host || '');
        if (!okP(p) || p.split('/')[0] !== who || !/^https:\/\//.test(src)) return J({ error: 'bad' }, 400);
        if (!await rpc('is_member')) return J({ error: 'denied' }, 403);
        let url = src;
        if (/^https:\/\/(s3[.-][^/]*amazonaws\.com\/secure\.notion-static\.com|prod-files-secure\.s3|file\.notion\.so|[^/]*notion-static\.com)/.test(src)) {
          if (!/^[a-z0-9-]+\.notion\.site$/.test(host) && host !== 'www.notion.so') return J({ error: 'host' }, 400);
          url = 'https://' + host + '/image/' + encodeURIComponent(src) + '?table=' + encodeURIComponent(d.table || 'block') + '&id=' + encodeURIComponent(d.id || '') + '&cache=v2';
        }
        const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 away-files' } });
        if (!r.ok) return J({ error: 'fetch ' + r.status }, 502);
        const ct = (r.headers.get('content-type') || '').split(';')[0];
        if (!/^image\//.test(ct)) return J({ error: 'not a picture' }, 415);
        const body = await r.arrayBuffer();
        if (body.byteLength > 15 * 1024 * 1024) return J({ error: 'too big' }, 413);
        if (await total(env) + body.byteLength > CAP) return J({ error: 'full' }, 507);
        await env.FILES.put('media/' + p, body, { httpMetadata: { contentType: ct } });
        return J({ path: p, type: ct });
      }
      if (!LIM[b]) return J({ error: 'bad' }, 400);
      if (A === '/sign') {
        const exp = Math.floor(Date.now() / 1000) + Math.max(30, Math.min(86400, +d.exp || 3600)), out = {};
        for (const p of (d.paths || []).slice(0, 100)) {
          if (!okP(p)) { out[p] = null; continue; }
          const key = b + '/' + p;
          if (!await env.FILES.head(key)) { out[p] = null; continue; }
          if (!await canR(b, p)) { out[p] = false; continue; }
          out[p] = u.origin + '/o/' + key.split('/').map(encodeURIComponent).join('/') + '?e=' + exp + '&s=' + await sig(env, key + '|' + exp) + (d.dl ? '&dl=' + encodeURIComponent(d.dl) : '');
        }
        return J({ urls: out });
      }
      if (A === '/rm') {
        const done = [];
        for (const p of (d.paths || []).slice(0, 1000)) { if (!okP(p) || !await canW(b, p)) continue; await env.FILES.delete(b + '/' + p); done.push(p); }
        return J({ removed: done });
      }
      if (A === '/cp') {
        const { from, to, move } = d;
        if (!okP(from) || !okP(to)) return J({ error: 'bad' }, 400);
        const src = await env.FILES.get(b + '/' + from);
        if (!src) return J({ error: 'missing' }, 404);
        if (!await canR(b, from) || !await canW(b, to) || (move && !await canW(b, from))) return J({ error: 'denied' }, 403);
        await env.FILES.put(b + '/' + to, src.body, { httpMetadata: src.httpMetadata });
        if (move) await env.FILES.delete(b + '/' + from);
        return J({ path: to });
      }
      if (A === '/ls') {
        const pre = String(d.prefix || '').replace(/\/+$/, '');
        if (pre.includes('..')) return J({ error: 'bad' }, 400);
        if (b === 'media' ? !(pre && own(pre) && await rpc('is_member')) : !await rpc('is_member')) return J({ items: [] });
        const base = b + '/' + (pre ? pre + '/' : ''), items = [];
        let cursor;
        do {
          const l = await env.FILES.list({ prefix: base, delimiter: '/', cursor, limit: 1000, include: ['httpMetadata'] });
          for (const ob of l.objects) items.push({ name: ob.key.slice(base.length), id: ob.key, created_at: ob.uploaded.toISOString(), updated_at: ob.uploaded.toISOString(), metadata: { size: ob.size, mimetype: (ob.httpMetadata && ob.httpMetadata.contentType) || 'application/octet-stream' } });
          for (const f of l.delimitedPrefixes || []) items.push({ name: f.slice(base.length).replace(/\/$/, ''), id: null, metadata: null });
          cursor = l.truncated ? l.cursor : undefined;
        } while (cursor && items.length < 5000);
        return J({ items });
      }
      return J({ error: 'unknown' }, 404);
    } catch (e) { return J({ error: 'server' }, 500); }
  }
};

/* iPhone shows its Photo Library / Take Photo / Choose Files menu next to the file input itself; ours were hidden or off in a corner,
   so the menu popped up in odd places. Put the input right where you tapped, just for that moment. */
(()=>{let LX=innerWidth/2,LY=innerHeight/2,LR=null;document.addEventListener('pointerdown',e=>{LX=e.clientX;LY=e.clientY;const t=e.target&&e.target.closest&&e.target.closest('button,label,a,[role=button],[data-a],.ib');LR=t?t.getBoundingClientRect():null},true);
 const oc=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type!=='file')return oc.call(this);
  const el=this,was=el.isConnected,css=el.getAttribute('style'),hid=el.hidden;el.hidden=false;const R=LR&&LR.width>4&&LR.width<innerWidth*.9?LR:null;el.style.cssText=R?'position:fixed;left:'+R.left+'px;top:'+R.top+'px;width:'+R.width+'px;height:'+R.height+'px;opacity:0;margin:0;padding:0;border:0;z-index:-1;border-radius:'+(getComputedStyle(document.elementFromPoint(LX,LY)||document.body).borderRadius||'0'):'position:fixed;left:'+Math.max(0,LX-1)+'px;top:'+Math.max(0,LY-1)+'px;width:2px;height:2px;opacity:0;margin:0;padding:0;border:0;z-index:-1';
  if(!was)document.body.append(el);let done=0;const back=()=>{if(done)return;done=1;setTimeout(()=>{if(!was)el.remove();else{if(css==null)el.removeAttribute('style');else el.setAttribute('style',css);el.hidden=hid}},300)};
  el.addEventListener('change',back,{once:true});el.addEventListener('cancel',back,{once:true});setTimeout(back,120000);return oc.call(el)}})();
/* Away Articles: feed, archive, writer pages, pop-out reader, comments */
(() => {
const C = window.AWAY_CONFIG;
const amLock = async (name, t, fn) => { if (!navigator.locks) return fn(); const busy = () => { const E = window.supabase && window.supabase.NavigatorLockAcquireTimeoutError; if (E) return new E('sign-in lock busy'); const x = new Error('sign-in lock busy'); x.isAcquireTimeout = true; return x; }; if (t === 0) return navigator.locks.request(name, { ifAvailable: true }, async l => { if (!l) throw busy(); return fn(); }); const o = typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? { signal: AbortSignal.timeout(t > 0 ? t : 15000) } : {}; try { return await navigator.locks.request(name, o, async () => fn()); } catch (e) { if (e && (e.name === 'AbortError' || e.name === 'TimeoutError')) throw busy(); throw e; } };
const sb = supabase.createClient(C.url, C.key, { auth: { persistSession: true, autoRefreshToken: true, lockAcquireTimeout: 15000, lock: amLock } });
const W = 'https://away-files.celiesx.workers.dev';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const I = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  lib: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  more: '<circle cx="5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  restack: '<path d="m2 9 3-3 3 3"/><path d="M13 18H7a2 2 0 0 1-2-2V6"/><path d="m22 15-3 3-3-3"/><path d="M11 6h6a2 2 0 0 1 2 2v10"/>',
  share: '<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chr: '<path d="m9 18 6-6-6-6"/>', chl: '<path d="m15 18-6-6 6-6"/>', chd: '<path d="m6 9 6 6 6-6"/>',
  mark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  pulse: '<path d="M2 12h5l2.2-6 4.3 13 2.6-7H22"/>',
  book: '<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1V19c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5V20"/>',
  sort: '<path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  send: '<path d="M21 3 10 14"/><path d="M21 3 14 21l-4-7-7-4z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  back: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  fwd: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  pop: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  gal: '<rect x="7" y="3" width="14" height="14" rx="2.5"/><path d="M3 7v11.5A2.5 2.5 0 0 0 5.5 21H17"/><circle cx="11.5" cy="7.5" r="1.4"/><path d="m21 13-3.5-3.5L10 17"/>',
  cam: '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.6-2h6.2l1.6 2h1.8A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="12.5" r="3.6"/>',
  vid: '<path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  vidoff: '<path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11"/><path d="M10.7 6H14a2 2 0 0 1 2 2v3.3M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1"/><path d="m2 2 20 20"/>',
  flip: '<path d="M20 11a8 8 0 0 0-14.7-4.3L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.7 4.3l1.3-1.8"/><path d="M20 20v-4.5h-4.5"/>',
  doc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  hour: '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>'
};
const ic = n => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (I[n] || '') + '</svg>';
const main = $('#main'), rd = $('#rd');
const SOLO = /[?&]solo=1/.test(location.search);
const PHONE = /[?&]m=1/.test(location.search);
/* your Text & Background (and font) settings; read again whenever you change them in Settings, since Read stays loaded in the background */
function rdSet() { try { const M = JSON.parse(localStorage.getItem('m.set') || '{}'), F = ['Georgia,serif', '-apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif', '"Iowan Old Style","Palatino Linotype",Palatino,serif', 'Avenir,"Avenir Next","Helvetica Neue",sans-serif', 'Charter,"Bitstream Charter",Georgia,serif', 'Palatino,"Palatino Linotype",serif', 'ui-serif,"New York",Georgia,serif', 'ui-monospace,Menlo,monospace'];
  // same reading background as the phone's boards: your Text & Background color, or (on "match") the theme you picked (black, dark blue, a dark own color)
  const lum = c => { c = String(c || '').replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); const n = parseInt(c, 16) || 0; return (.299 * ((n >> 16) & 255) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255; };
  const thDark = M.th === 'dark' || M.th === 'black' || M.th === 'navy' || (M.th === 'pen' && M.abg && lum(M.abg) < .5);
  const mixH = (c, p, b) => { const h = x => { x = String(x).replace('#', ''); if (x.length === 3) x = x.replace(/./g, '$&$&'); return [0, 2, 4].map(i => parseInt(x.substr(i, 2), 16) || 0); }, A = h(c), B = h(b); return '#' + A.map((v, i) => Math.round(v * p + B[i] * (1 - p)).toString(16).padStart(2, '0')).join(''); };
  const bg = M.bg || (M.th === 'pen' && M.abg ? mixH(M.abg, thDark ? .35 : .14, thDark ? '#000000' : '#f7f7f9') : M.th === 'navy' ? '#101a2e' : thDark ? '#000' : M.th === 'cream' ? '#fffaf1' : ''), dark = !!bg && lum(bg) < .5, ink = M.ink || (dark ? '#e5e5ea' : '');
  const st = document.createElement('style'); st.textContent = '.abody{' + (M.font != null && F[M.font] ? 'font-family:' + F[M.font] + '!important;' : '') + (M.size ? 'font-size:' + (M.size + 2) + 'px!important;line-height:1.6!important;' : '') + (M.w ? 'font-weight:' + M.w + '!important;' : '') + (M.al ? 'text-align:' + M.al + '!important;' : '') + (M.lig === false ? 'font-variant-ligatures:none!important;' : '') + (M.ink ? 'color:' + M.ink + '!important;' : '') + '}';
  const sb2 = document.createElement('style'); sb2.id = 'rdbgst'; sb2.textContent = (!M.ink && ink ? '.abody{color:' + ink + '!important}' : '') + (bg ? '#rd,#rd .rd,#rd .col{background:' + bg + '!important;--rdbg:' + bg + '!important}' : '') + (dark ? '#rd,#rd h1,#rd h2,#rd .rt,#rd .rsub,#rd .bn,#rd .nnn,#rd .nnb,#rd .nnrt,#rd .nnbar b{color:#e5e5ea!important}' : '');
  st.id = 'rdst'; ['rdst', 'rdbgst'].forEach(i => { const o = document.getElementById(i); if (o) o.remove(); }); document.head.append(st, sb2); window.__rdLight = !!bg && !dark; if (window.__dk) window.__dk(); } catch (e) {} }
if (PHONE) { rdSet(); window.addEventListener('storage', e => { if (e.key === 'm.set') rdSet(); }); }
const INDESK = (() => { try { return !SOLO && window.top !== window && typeof window.top.openArtWin === 'function'; } catch (e) { return false; } })();
if (SOLO) document.body.classList.add('solo');
if (PHONE) document.body.classList.add('mph');
// inside the phone's Read tab: your theme color instead of orange, and the "Away" item goes back to the phone's home
const INAWAY = PHONE && !SOLO && /[?&]in=1/.test(location.search) && window.parent !== window;
if (INAWAY) { document.body.classList.add('inaway'); const c = (/[?&]c=([0-9a-f]{6})(?:&|#|$)/i.exec(location.search) || [])[1]; if (c) document.documentElement.style.setProperty('--org', '#' + c); const bk = document.querySelector('#nav a.back'); if (bk) bk.addEventListener('click', e => { e.preventDefault(); try { window.parent.postMessage({ t: 'artHome' }, location.origin); } catch (x) {} }); }
/* on the phone, Read and the article window follow the phone's Appearance setting (dark when Away's own page is dark) */
if (PHONE && window.parent !== window) { const dk = window.__dk = () => { let on = false; try { on = window.parent.document.body.classList.contains('th-dark'); } catch (e) {} // your own Text & Background color wins on the article page itself (it is your reading setting); dark mode covers the rest
  const r = document.getElementById('rd'); if (on && window.__rdLight && (SOLO || (r && !r.hidden))) on = false;
  document.body.classList.toggle('dk', on); }; dk(); try { new MutationObserver(dk).observe(window.parent.document.body, { attributes: true, attributeFilter: ['class'] }); } catch (e) {} try { new MutationObserver(dk).observe(document.getElementById('rd'), { attributes: true, attributeFilter: ['hidden'] }); } catch (e) {} }
let ME = null, P = {}, PREF = {}, BASE = 'home';
const A = {};   // article cache by id

/* ---------- small helpers ---------- */
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, 2200); }
function ago(t) { const d = new Date(t), s = (Date.now() - d) / 1000; if (s < 60) return 'now'; if (s < 3600) return Math.floor(s / 60) + 'm'; if (s < 86400) return Math.floor(s / 3600) + 'h'; if (s < 604800) return Math.floor(s / 86400) + 'd'; const o = { month: 'short', day: 'numeric' }; if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric'; return d.toLocaleDateString('en-US', o); }
const longDate = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
const mins = w => (w ? Math.max(1, Math.round(w / 238)) : 0);
const nm = u => (P[u] && P[u].sn) || 'someone';
const avs = (u, sz = 40, cls = 'av') => { const p = P[u] || {}; return p.avatar ? '<img class="' + cls + '" src="' + esc(p.avatar) + '" width="' + sz + '" height="' + sz + '" style="width:' + sz + 'px;height:' + sz + 'px" alt="">' : '<span class="' + cls + '" style="width:' + sz + 'px;height:' + sz + 'px;display:grid;place-items:center;font:600 ' + Math.round(sz * .4) + 'px var(--sans);color:#8a8588">' + esc((nm(u)[0] || '?').toUpperCase()) + '</span>'; };
const accOf = u => (PREF[u] && PREF[u].accent) || '#ff6719'; /* Dec 15: default is Substack orange; each person picks their own (article_prefs.accent) */
/* phone: Read and the article page use your own colour for the buttons, the + and the bookmark (orange until you pick one) */
const ownAcc = () => { if (PHONE && window.parent !== window) document.documentElement.style.setProperty('--org', accOf(ME)); };
window.rdAcc = c => { if (!ME) return; PREF[ME] = Object.assign(PREF[ME] || { uid: ME }, { accent: c || null }); ownAcc(); if (INAWAY) { main.dataset.v = ''; route(); } };
const accVars = u => { const a = accOf(u); return '--wacc:' + a + ';--accd:color-mix(in srgb,' + a + ' 55%,#000)'; };
const fmtN = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'K' : String(n || 0);
const mediaOK = u => typeof u === 'string' && (u.startsWith(W + '/') || u.startsWith(location.origin + '/') || /^data:image\//.test(u) || /^blob:/.test(u));

/* ---------- article HTML: sanitize + number the blocks ---------- */
DOMPurify.addHook('uponSanitizeAttribute', (n, d) => { if (d.attrName === 'style' && /url\(|expression|@import/i.test(d.attrValue)) d.keepAttr = false; });
DOMPurify.addHook('afterSanitizeAttributes', n => {
  if (n.hasAttribute('src') && !mediaOK(n.getAttribute('src'))) n.removeAttribute('src');
  if (n.hasAttribute('data-src') && !mediaOK(n.getAttribute('data-src'))) n.removeAttribute('data-src');
  if (n.tagName === 'A') { const h = n.getAttribute('href') || ''; if (!/^(https?:|mailto:|#)/i.test(h)) n.removeAttribute('href'); else if (/^https?:/i.test(h)) { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener'); } }
});
const PUR = { ADD_TAGS: ['details', 'summary', 'figure', 'figcaption', 'video', 'audio', 'source', 'mark', 'sup', 'sub'], ADD_ATTR: ['data-poll', 'data-q', 'data-o', 'data-src', 'data-title', 'data-fn', 'controls', 'playsinline', 'preload', 'open', 'target'], FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button'] };
function bodyOf(a) { const b = a.body || {}; return typeof b === 'string' ? { html: b } : b; }
function clean(html) { return DOMPurify.sanitize(html || '', PUR); }
/* feed preview: only the start of the article (about N words, no pictures), the rest is behind Keep reading */
function snipEl(a, N) {
  const d = blocksEl(a); let left = N;
  $$('figure,img,video,iframe,hr', d).forEach(x => { if (x.parentNode) x.remove(); });
  [...d.children].forEach(c => {
    if (left <= 0) { c.remove(); return; }
    const w = (c.textContent || '').trim().split(/\s+/).filter(Boolean);
    if (!w.length) { c.remove(); return; }
    if (w.length > left) { c.textContent = w.slice(0, left).join(' ') + '\u2026'; left = 0; } else left -= w.length;
  });
  return d;
}
function blocksEl(a, limit) {
  const d = document.createElement('div'); d.innerHTML = clean(bodyOf(a).html);
  let i = 0; [...d.children].forEach(c => { c.setAttribute('data-bi', i++); });
  if (limit) [...d.children].slice(limit).forEach(c => c.remove());
  return d;
}

/* ---------- data ---------- */
const COLS = 'id,uid,kind,title,subtitle,cover,body,byline,status,expires_at,words,created_at,updated_at,published_at,archived_at';
async function counts(ids) {
  const o = { lk: {}, myLk: new Set(), cm: {}, rs: {}, myRs: new Set() }; if (!ids.length) return o;
  const [l, c, r] = await Promise.all([
    sb.from('article_likes').select('article_id,uid').in('article_id', ids),
    sb.from('article_comments').select('article_id').in('article_id', ids),
    sb.from('article_restacks').select('article_id,uid').in('article_id', ids)]);
  (l.data || []).forEach(x => { o.lk[x.article_id] = (o.lk[x.article_id] || 0) + 1; if (x.uid === ME) o.myLk.add(x.article_id); });
  (c.data || []).forEach(x => { o.cm[x.article_id] = (o.cm[x.article_id] || 0) + 1; });
  (r.data || []).forEach(x => { o.rs[x.article_id] = (o.rs[x.article_id] || 0) + 1; if (x.uid === ME) o.myRs.add(x.article_id); });
  return o;
}
let CNT = { lk: {}, myLk: new Set(), cm: {}, rs: {}, myRs: new Set() };
/* Saved (bookmarks) and History (articles you opened): kept on your account, so phone and computer match */
const SAV = new Set(); let SAVL = null, RDL = null; const RDS = new Map();
async function mySaves(force) { if (SAVL && !force) return SAVL; const r = await sb.from('article_saves').select('article_id,created_at').order('created_at', { ascending: false }).limit(500); SAVL = r.data || []; SAV.clear(); SAVL.forEach(x => SAV.add(x.article_id)); return SAVL; }
async function myReads(force) { if (RDL && !force) return RDL; const r = await sb.from('article_reads').select('article_id,read_at').order('read_at', { ascending: false }).limit(500); RDL = r.data || []; RDS.clear(); RDL.forEach(x => RDS.set(x.article_id, x.read_at)); return RDL; }
function paintSave(id) { $$('[data-sv="' + id + '"]').forEach(b => { b.classList.toggle('on', SAV.has(id)); b.innerHTML = ic('mark'); b.setAttribute('aria-label', SAV.has(id) ? 'Saved' : 'Save'); }); }
async function toggleSave(id) {
  const on = SAV.has(id); on ? SAV.delete(id) : SAV.add(id); paintSave(id);
  const r = on ? await sb.from('article_saves').delete().eq('article_id', id).eq('uid', ME) : await sb.from('article_saves').insert({ article_id: id });
  if (r.error) { on ? SAV.add(id) : SAV.delete(id); paintSave(id); toast('Couldn\u2019t save that'); return; }
  SAVL = null; toast(on ? 'Removed from Saved' : 'Saved');
}
function markRead(a) { if (a) $$('.arow[data-id="' + a.id + '"] .udot').forEach(x => x.remove()); if (!a || a.uid === ME || a.kind === 'post' || a.status !== 'live') return; const t = new Date().toISOString(); RDS.set(a.id, t); RDL = null; sb.from('article_reads').upsert({ article_id: a.id, read_at: t }, { onConflict: 'uid,article_id' }).then(() => {}, () => {}); }
const mergeC = o => { ['lk', 'cm', 'rs'].forEach(k => Object.assign(CNT[k], o[k])); o.myLk.forEach(x => CNT.myLk.add(x)); o.myRs.forEach(x => CNT.myRs.add(x)); };
const AP = {};
function getArticle(id) {
  if (A[id] && A[id].body) return Promise.resolve(gone(A[id]) && A[id].uid !== ME ? null : A[id]);
  if (AP[id]) return AP[id];
  AP[id] = (async () => {
    const r = await sb.from('articles').select(COLS).eq('id', id).maybeSingle();
    if (r.data) { A[id] = r.data; warmPics(r.data); }
    if (gone(r.data) && r.data.uid !== ME) return null;
    return r.data;
  })().finally(() => { delete AP[id]; });
  return AP[id];
}
/* start downloading an article's pictures the moment its text arrives, before the page is drawn */
function warmPics(a) { try { const h = (bodyOf(a).html || '') + ''; const u = [a.cover].concat([...h.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1])).filter(x => x && mediaOK(x)); u.slice(0, 8).forEach(x => { const i = new Image(); i.decoding = 'async'; i.src = x; }); } catch (e) {} }

/* ---------- nav / router ---------- */
$$('#nav i[data-i]').forEach(e => e.outerHTML = ic(e.dataset.i));
function setNav(k) { $$('#nav a[data-go]').forEach(a => a.classList.toggle('on', a.dataset.go === k)); }
async function route() {
  if (SOLO && !location.hash.slice(1)) return; /* the phone's article window warming up in the background: nothing to show yet */
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  stkNote(h);
  const m = h.match(/^p-(\d+)(?:-(\d+|c))?$/);
  if (m) { if (!SOLO && !main.dataset.v) await show(BASE); if (SOLO) { try { await openReader(+m[1], m[2] == null ? null : m[2] === 'c' ? 'c' : +m[2]); if (!rd.hidden) window.parent.postMessage({ t: 'artOk' }, location.origin); else closeReader(); } catch (e) { closeReader(); } return; } openReader(+m[1], m[2] == null ? null : m[2] === 'c' ? 'c' : +m[2]); return; }
  if (h === 'new' || /^e-\d+$/.test(h)) { if (!main.dataset.v) await show(BASE); closeReader(true); if (window.openEditor) window.openEditor(h === 'new' ? null : +h.slice(2)); return; }
  closeReader(true); if (window.closeEditor) window.closeEditor(true);
  if (main.dataset.v === h && h !== 'search') return;
  BASE = h; await show(h);
}
async function show(h) {
  main.dataset.v = h; window.scrollTo(0, 0);
  if (h === 'home') return home();
  if (h === 'archive') return archive();
  if (h === 'read') return readPage();
  if (h === 'activity') return activity();
  if (h === 'search') return search();
  if (h === 'me') return writer(ME);
  if (h[0] === '@') { const u = Object.keys(P).find(k => (P[k].sn || '').toLowerCase() === h.slice(1).toLowerCase()); return u ? writer(u) : (main.innerHTML = '<div class="col"><div class="empty"><b>No one here</b>That name isn’t on Away.</div></div>'); }
  return home();
}
/* phone Read tab: every move swaps the address in place (no browser history entries, so Safari's back never lands on a blank page),
   and our own list remembers where you came from so the back arrow always goes one real step back, never in a loop */
let STK = [], NBK = false;
const ROOTS = /^(home|read|archive|activity)$/;
function stkNote(h) { if (!INAWAY) return; if (NBK) { NBK = false; return; } if (ROOTS.test(h)) { STK = [h]; return; } if (STK[STK.length - 1] !== h) STK.push(h); }
function curH() { return decodeURIComponent(location.hash.slice(1)) || 'home'; }
function setH(h) { if (!INAWAY) { location.hash = h; return; } if (curH() === h) { route(); return; } location.replace('#' + h); }
function navBack() {
  if (!INAWAY) { if (history.length > 1) history.back(); else go('home'); return; }
  let to;
  if (STK.length > 1) { STK.pop(); to = STK[STK.length - 1]; }
  else { STK = ['home']; to = 'home'; let out = false; try { out = !!window.parent.readBack(); } catch (e) {} if (out) { main.dataset.v = ''; } }
  if (curH() === to) { NBK = false; route(); return; }
  NBK = true; location.replace('#' + to);
}
const go = h => { if (location.hash.slice(1) === h) route(); else setH(h); };

/* ---------- home feed ---------- */
async function home() {
  setNav('home');
  main.innerHTML = '<div class="col">' + (INAWAY ? phTop('feed') + '<div class="wrow" id="wrow"></div>' : '') + (INAWAY ? '' : '<div class="top"><div class="compose" data-new>' + avs(ME, 32) + '<span class="cph">What\u2019s on your mind?</span></div><div class="lbl">For you</div></div>') + '<div id="feed"><div class="empty">Loading…</div></div></div><aside class="side" id="side"></aside>';
  if (INAWAY) phWire();
  { const cb = $('.compose', main); if (cb) cb.onclick = () => openPostBox(); }
  const [a, r] = await Promise.all([
    sb.from('articles').select(COLS).eq('status', 'live').order('published_at', { ascending: false }).limit(30).then(x => INAWAY ? mySaves().then(() => x, () => x) : x),
    sb.from('article_restacks').select('article_id,uid,created_at').order('created_at', { ascending: false }).limit(30)]);
  const arts = (a.data || []).filter(x => !gone(x)); arts.forEach(x => A[x.id] = x); const feedArts = arts.filter(x => !shelved(x));
  if (INAWAY) storyRow(arts);
  const rs = (r.data || []).filter(x => x.uid !== ME || true);
  const miss = [...new Set(rs.map(x => x.article_id).filter(id => !A[id]))];
  if (miss.length) { const m = await sb.from('articles').select(COLS).in('id', miss); (m.data || []).filter(x => !gone(x)).forEach(x => A[x.id] = x); }
  const items = feedArts.map(x => ({ a: x, t: x.published_at }));
  rs.forEach(x => { if (A[x.article_id]) items.push({ a: A[x.article_id], t: x.created_at, by: x.uid }); });
  items.sort((p, q) => new Date(q.t) - new Date(p.t));
  if (INAWAY && FEED === 'fol') { const F = await follows(); for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; if (!F.has(it.by || it.a.uid)) items.splice(i, 1); } }
  const ids = [...new Set(items.map(x => x.a.id))]; mergeC(await counts(ids));
  const f = $('#feed'); if (!f) return;
  if (!items.length) { f.innerHTML = INAWAY && FEED === 'fol' ? '<div class="empty"><b>Nothing from people you follow</b>Posts and articles from people you follow on Away show up here.</div>' : '<div class="empty"><b>Nothing here yet</b>Articles people write show up here.</div>'; side(arts.filter(x => x.kind !== 'post')); return; }
  f.innerHTML = items.map(postHtml).join('');
  $$('.post', f).forEach(wirePost);
  side(feedArts.filter(x => x.kind !== 'post'));
}
function postHtml(it) {
  const a = it.a, old = Date.now() - new Date(a.published_at) > 30 * 864e5;
  const lab = it.lab ? it.lab : it.by ? '<div class="rs">' + ic('restack') + esc(it.by === ME ? 'You' : nm(it.by)) + ' restacked</div>' : old ? '<div class="rs">' + ic('clock') + 'From the archives</div>' : '';
  return '<div class="postw" style="' + accVars(a.uid) + '">' + lab + '<article class="post" data-id="' + a.id + '" style="' + (lab ? 'padding-top:0;' : '') + '">' +
    '<a class="pav" href="#@' + esc(nm(a.uid)) + '">' + avs(a.uid, 40) + '</a><div class="pb">' +
    '<div class="ph"><a class="pn" href="#@' + esc(nm(a.uid)) + '">' + esc(nm(a.uid)) + '</a><span class="pd">' + ago(a.published_at) + (a.kind === 'post' && a.expires_at ? ' \u00b7 <span class="pexp">' + ic('hour') + esc(expLbl(a.expires_at)) + '</span>' : '') + '</span><span class="sp"></span><button class="pm" data-m title="More">' + ic('more') + '</button></div>' +
    (a.kind === 'post' ? noteHtml(a) : '<div class="car"><div class="trk">' + coverCard(a) + '</div><button class="carn prev" hidden>' + ic('chl') + '</button><button class="carn next">' + ic('chr') + '</button></div>') +
    actsHtml(a) + '</div></article></div>';
}
/* full-screen photos: swipe left/right between them, swipe down or tap X to close */
function photoBox(L, i) {
  L = L.filter(Boolean); if (!L.length) return; let k = Math.max(0, Math.min(L.length - 1, i || 0));
  const o = document.createElement('div'); o.className = 'phbox';
  o.innerHTML = '<div class="phtr">' + L.map(u => '<div class="phs"><img src="' + esc(u) + '" alt=""></div>').join('') + '</div><button class="phx" aria-label="Close">' + ic('x') + '</button>' + (L.length > 1 ? '<div class="phn"></div>' : '');
  document.body.appendChild(o); const tr = $('.phtr', o), n = $('.phn', o);
  const at = (j, anim) => { k = Math.max(0, Math.min(L.length - 1, j)); tr.style.transition = anim === false ? 'none' : ''; tr.style.transform = 'translateX(' + (-k * 100) + '%)'; if (n) n.textContent = (k + 1) + ' / ' + L.length; };
  at(k, false); requestAnimationFrame(() => o.classList.add('on'));
  const close = () => { o.classList.remove('on'); setTimeout(() => o.remove(), 200); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') at(k + 1); else if (e.key === 'ArrowLeft') at(k - 1); }; document.addEventListener('keydown', key);
  $('.phx', o).onclick = close;
  let x0 = null, y0 = 0, dx = 0, dy = 0, ax = null;
  o.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0; ax = null; tr.style.transition = 'none'; }, { passive: true });
  o.addEventListener('touchmove', e => { if (x0 == null) return; dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0; if (!ax && Math.hypot(dx, dy) > 8) ax = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (ax === 'x') tr.style.transform = 'translateX(calc(' + (-k * 100) + '% + ' + dx + 'px))'; else if (ax === 'y') { tr.style.transform = 'translate(' + (-k * 100) + '%,' + dy + 'px)'; o.style.background = 'rgba(0,0,0,' + Math.max(.3, .95 - Math.abs(dy) / 500) + ')'; } }, { passive: true });
  o.addEventListener('touchend', () => { if (x0 == null) return; x0 = null; o.style.background = ''; if (ax === 'y' && Math.abs(dy) > 90) return close(); if (ax === 'x' && Math.abs(dx) > 50) at(k + (dx < 0 ? 1 : -1)); else at(k); });
  o.addEventListener('click', e => { if (e.target === o || e.target.classList.contains('phs')) close(); });
}
document.addEventListener('click', e => { const im = e.target.closest('#rd .nbody img'); if (!im) return; e.preventDefault(); const L = $$('img', im.closest('.nbody')); photoBox(L.map(x => x.getAttribute('src')), L.indexOf(im)); });
function noteHtml(a) {
  const d = document.createElement('div'); d.innerHTML = clean(bodyOf(a).html);
  const imgs = $$('img', d).map(i => i.getAttribute('src')).filter(mediaOK), vids = $$('video', d).map(v => v.getAttribute('src') || ($('source', v) || { getAttribute: () => '' }).getAttribute('src')).filter(mediaOK), auds = $$('figure.aud', d).map(f => f.getAttribute('data-src') || ($('audio', f) || { getAttribute: () => '' }).getAttribute('src')).filter(mediaOK); $$('figure', d).forEach(f => f.remove()); $$('img,video,audio', d).forEach(i => i.remove());
  return '<div class="ntext' + (INAWAY ? ' cl' : '') + '" data-open>' + d.innerHTML + '</div>' + (vids.length ? vids.slice(0, 1).map(u => '<div class="nvid"><video src="' + esc(u) + '" controls playsinline preload="metadata"></video></div>').join('') : '') + (auds.length ? '<div class="nvid na"><audio src="' + esc(auds[0]) + '" controls preload="metadata"></audio></div>' : '') + (imgs.length ? '<div class="nimgs n' + Math.min(imgs.length, 4) + (imgs.length > 4 ? ' nm' : '') + '">' + imgs.slice(0, 10).map(u => '<img src="' + esc(u) + '" alt="" loading="lazy">').join('') + (imgs.length > 4 ? '<span class="nmore">+' + (Math.min(imgs.length, 10) - 4) + '</span>' : '') + '</div>' : '');
}
function coverCard(a) {
  const cv = a.cover && mediaOK(a.cover);
  return '<a class="card cv' + (cv ? '' : ' plain') + '" data-at="top"' + (cv ? ' style="background-image:url(\'' + esc(a.cover) + '\')"' : '') + '><div class="cvi"><div class="cvp">' + avs(a.uid, 20, '') + '<span>' + esc(nm(a.uid)) + '</span></div><div class="cvt">' + esc(a.title || 'Untitled') + '</div>' + (a.subtitle ? '<div class="cvs">' + esc(a.subtitle) + '</div>' : '') + '</div>' + (INAWAY ? '<button class="cvbk' + (SAV.has(a.id) ? ' on' : '') + '" data-sv="' + a.id + '" aria-label="Save">' + ic('mark') + '</button>' : '') + '</a>';
}
function actsHtml(a) {
  const id = a.id;
  return '<div class="acts"><button data-like class="' + (CNT.myLk.has(id) ? 'on' : '') + '">' + ic('heart') + '<span>' + fmtN(CNT.lk[id] || 0) + '</span></button>' +
    '<a href="#p-' + id + '-c" data-cm>' + ic('msg') + '<span>' + fmtN(CNT.cm[id] || 0) + '</span></a>' +
    '<button data-rs class="' + (CNT.myRs.has(id) ? 'rsd' : '') + '">' + ic('restack') + '<span>' + fmtN(CNT.rs[id] || 0) + '</span></button>' +
    '<button data-sh>' + ic('share') + '</button></div>';
}
function wirePost(el) {
  const id = +el.dataset.id, a = A[id];
  wireActs(el, id);
  $('[data-m]', el).onclick = e => { e.stopPropagation(); postMenu(e.currentTarget, a); };
  if (a.kind === 'post') { $$('[data-open]', el).forEach(x => x.onclick = e => { if (e.target.closest('a[href]')) return; go('p-' + id); }); { const L = $$('.nimgs img', el); L.forEach((im, i) => im.onclick = e => { e.preventDefault(); e.stopPropagation(); photoBox(L.map(x => x.getAttribute('src')), i); }); }
    const nt = $('.ntext.cl', el); if (nt) requestAnimationFrame(() => { if (nt.scrollHeight > nt.clientHeight + 2) { const b = document.createElement('button'); b.className = 'smore'; b.textContent = 'See more'; b.onclick = e => { e.stopPropagation(); nt.classList.remove('cl'); b.remove(); }; nt.after(b); } });
    return; }
  { const sv = $('[data-sv]', el); if (sv) sv.onclick = e => { e.preventDefault(); e.stopPropagation(); toggleSave(id); }; }
  buildPages(el, a);
  const trk = $('.trk', el), nx = $('.carn.next', el), pv = $('.carn.prev', el);
  const step = () => ($('.card', trk) || {}).offsetWidth + 10 || 340;
  nx.onclick = () => trk.scrollBy({ left: step(), behavior: 'smooth' });
  pv.onclick = () => trk.scrollBy({ left: -step(), behavior: 'smooth' });
  trk.addEventListener('scroll', () => { pv.hidden = trk.scrollLeft < 8; nx.hidden = trk.scrollLeft + trk.clientWidth > trk.scrollWidth - 8; }, { passive: true });
}
/* text pages: the article flows into columns; each card shows one column (like Substack) */
function buildPages(el, a) {
  const trk = $('.trk', el), MAXP = 1;
  const probe = document.createElement('a'); probe.className = 'card pg'; trk.appendChild(probe);
  const stepW = probe.offsetWidth; probe.remove();
  const src = snipEl(a, 45);
  const make = i => { const c = document.createElement('a'); c.className = 'card pg'; c.dataset.pi = i; const f = document.createElement('div'); f.className = 'pgf'; f.style.width = stepW * MAXP + 'px'; f.style.columnCount = MAXP; f.style.columnWidth = 'auto'; f.style.left = (-i * stepW) + 'px'; f.innerHTML = src.innerHTML; $$('figure.aud,.poll,details', f).forEach(x => { x.replaceWith(Object.assign(document.createElement('p'), { textContent: x.matches('.poll') ? 'Poll: ' + (x.dataset.q || '') : x.matches('details') ? ($('summary', x) || {}).textContent || '' : '♪ ' + (x.dataset.title || 'Audio') })); }); $$('video', f).forEach(v => v.remove()); c.appendChild(f); return c; };
  const first = make(0); trk.appendChild(first);
  const f0 = $('.pgf', first);
  const go2 = () => {
    let right = 0; const L = f0.getBoundingClientRect().left;
    $$('[data-bi]', f0).forEach(b => { const rs = b.getClientRects(); for (const r of rs) if (r.width) right = Math.max(right, r.right - L); });
    let n = Math.max(1, Math.min(MAXP, Math.ceil((right - 20) / stepW)));
    if (!right) { first.remove(); n = 0; }
    for (let i = 1; i < n; i++) trk.appendChild(make(i));
    const left = bodyOf(a).html ? '' : ''; void left;
    const kr = document.createElement('a'); kr.className = 'card kr'; kr.dataset.at = 'more';
    kr.innerHTML = '<span class="krc">' + ic('arrow') + '</span><b>Keep reading</b>' + (a.words ? '<small>' + mins(a.words) + ' min read</small>' : ''); trk.appendChild(kr);
    $$('.card', trk).forEach(c => c.onclick = e => { e.preventDefault(); openAt(a, c); });
    const nx = $('.carn.next', el); if (nx) nx.hidden = trk.scrollWidth <= trk.clientWidth + 4;
  };
  const imgs = $$('img', f0).filter(i => !i.complete);
  if (imgs.length) { let k = imgs.length; const done = () => { if (--k <= 0) go2(); }; imgs.forEach(i => { i.onload = i.onerror = done; }); setTimeout(() => { if (k > 0) { k = 0; go2(); } }, 2500); } else requestAnimationFrame(go2);
}
function openAt(a, card) {
  if (card.dataset.at === 'top') return go('p-' + a.id);
  const trk = card.parentElement;
  if (card.dataset.at === 'more') {
    const pgs = $$('.card.pg', trk); const last = pgs[pgs.length - 1];
    if (!last) return go('p-' + a.id);
    const cr = last.getBoundingClientRect(); let at = null;
    for (const b of $$('[data-bi]', $('.pgf', last))) { const rs = [...b.getClientRects()].filter(r => r.width); if (rs.length && rs[0].left >= cr.right - 2) { at = +b.dataset.bi; break; } }
    return go('p-' + a.id + (at != null ? '-' + at : ''));
  }
  const cr = card.getBoundingClientRect(); let at = null;
  for (const b of $$('[data-bi]', $('.pgf', card))) { const rs = [...b.getClientRects()].filter(r => r.width && r.right > cr.left + 4 && r.left < cr.right - 4); if (rs.length) { at = +b.dataset.bi; break; } }
  go('p-' + a.id + (at != null ? '-' + at : ''));
}
function wireActs(root, id) {
  const lk = $('[data-like]', root), rs = $('[data-rs]', root), sh = $('[data-sh]', root);
  if (lk) lk.onclick = e => { e.stopPropagation(); toggleLike(id); };
  if (rs) rs.onclick = e => { e.stopPropagation(); toggleRestack(id); };
  if (sh) sh.onclick = e => { e.stopPropagation(); share(id); };
}
function refreshActs(id) {
  if (PHONE) { paintNct(id); paintFaces(id); }
  $$('[data-id="' + id + '"] .acts, .rbot[data-id="' + id + '"]').forEach(box => {
    const lk = $('[data-like]', box), rs = $('[data-rs]', box), cm = $('[data-cm] span', box);
    if (lk) { lk.classList.toggle('on', CNT.myLk.has(id)); $('span', lk).textContent = fmtN(CNT.lk[id] || 0); }
    if (rs) { rs.classList.toggle('rsd', CNT.myRs.has(id)); $('span', rs).textContent = fmtN(CNT.rs[id] || 0); }
    if (cm) cm.textContent = fmtN(CNT.cm[id] || 0);
  });
}
async function toggleLike(id) {
  const on = CNT.myLk.has(id);
  if (on) { CNT.myLk.delete(id); CNT.lk[id] = Math.max(0, (CNT.lk[id] || 1) - 1); } else { CNT.myLk.add(id); CNT.lk[id] = (CNT.lk[id] || 0) + 1; }
  refreshActs(id);
  const r = on ? await sb.from('article_likes').delete().eq('article_id', id).eq('uid', ME) : await sb.from('article_likes').insert({ article_id: id });
  if (r.error) { toast('Couldn’t save that'); if (on) { CNT.myLk.add(id); CNT.lk[id]++; } else { CNT.myLk.delete(id); CNT.lk[id]--; } refreshActs(id); }
}
async function toggleRestack(id) {
  const on = CNT.myRs.has(id);
  if (on) { CNT.myRs.delete(id); CNT.rs[id] = Math.max(0, (CNT.rs[id] || 1) - 1); } else { CNT.myRs.add(id); CNT.rs[id] = (CNT.rs[id] || 0) + 1; }
  refreshActs(id);
  const r = on ? await sb.from('article_restacks').delete().eq('article_id', id).eq('uid', ME) : await sb.from('article_restacks').insert({ article_id: id });
  if (r.error) { toast('Couldn’t save that'); return; }
  toast(on ? 'Restack removed' : 'Restacked to the feed');
}
async function share(id) {
  const u = location.origin + location.pathname + '#p-' + id, a = A[id] || {};
  if (navigator.share && matchMedia('(max-width:700px)').matches) { try { await navigator.share({ title: a.title || 'Article', url: u }); return; } catch (e) { return; } }
  try { await navigator.clipboard.writeText(u); toast('Link copied'); } catch (e) { prompt('Copy this link', u); }
}

/* ---------- menus ---------- */
let MENU = null;
function closeMenu() { if (MENU) { MENU.remove(); MENU = null; } }
document.addEventListener('mousedown', e => { if (MENU && !MENU.contains(e.target) && !(MENU._t && MENU._t.contains(e.target))) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (MENU) closeMenu(); else if (!rd.hidden) closeReader(); } });
function menu(btn, items, sh) {
  if (PHONE && sh) return sheetMenu(items, sh);
  if (MENU && MENU._t === btn) { closeMenu(); return; }
  closeMenu(); const m = document.createElement('div'); m.className = 'menu'; m._t = btn;
  m.innerHTML = items.map((it, i) => it === '-' ? '<hr>' : '<button data-k="' + i + '" class="' + (it.red ? 'red' : '') + '">' + ic(it.i) + '<span>' + esc(it.t) + '</span></button>').join('');
  document.body.appendChild(m); MENU = m;
  const r = btn.getBoundingClientRect(); let x = r.right - m.offsetWidth, y = r.bottom + 6;
  if (x < 8) x = 8; if (y + m.offsetHeight > innerHeight - 8) y = r.top - m.offsetHeight - 6;
  m.style.left = x + 'px'; m.style.top = Math.max(8, y) + 'px';
  $$('button', m).forEach(b => b.onclick = e => { const it = items[+b.dataset.k]; if (it.keep) { it.fn(b); return; } closeMenu(); it.fn(); });
}
function postMenu(btn, a) {
  const it = [{ i: 'link', t: 'Copy link', fn: () => share(a.id) }];
  if (a.kind !== 'post') it.push({ i: 'file', t: 'Save as PDF', fn: () => { go('p-' + a.id); setTimeout(() => window.print(), 700); } });
  if (a.uid === ME) it.push('-', { i: 'edit', t: 'Edit', fn: () => go('e-' + a.id) }, { i: 'lib', t: a.archived_at ? 'Take out of archive' : 'Archive', fn: () => shelve(a) }, delItem(a));
  menu(btn, it, { t: 'Options', s: nm(a.uid) + '\u2019s ' + (a.kind === 'post' ? 'note' : 'article') });
}
async function shelve(a) {
  const on = !a.archived_at, v = on ? new Date().toISOString() : null; closeMenu();
  const r = await sb.from('articles').update({ archived_at: v }).eq('id', a.id).eq('uid', ME);
  if (r.error) { toast('Couldn\u2019t do that, try again'); return; }
  a.archived_at = v; if (A[a.id]) A[a.id].archived_at = v;
  toast(on ? 'Archived. It\u2019s only in the Archive tab now' : 'Back on Home and your profile');
  main.dataset.v = ''; route();
}
function delItem(a) {
  return { i: 'trash', t: 'Delete', red: 1, keep: 1, fn: async b => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; $('span', b).textContent = 'Click again to delete for good'; return; }
    closeMenu(); const r = await sb.from('articles').delete().eq('id', a.id);
    if (r.error) { toast('Couldn’t delete'); return; }
    delete A[a.id]; toast('Deleted'); closeReader(); main.dataset.v = ''; route();
  } };
}

/* Read home: the row of rounded-square tiles under the top bar (her IMG_4613). Substack shows the places you subscribe to;
   here it is the people you follow (everyone who writes if you follow no one yet), newest first, with a dot when they posted since you last opened their page */
async function storyRow(arts) {
  const wr = $('#wrow'); if (!wr) return;
  const last = {}; arts.forEach(a => { if (a.uid !== ME && !last[a.uid]) last[a.uid] = a.published_at; });
  const F = await follows();
  let list = [...F].filter(u => P[u]); if (!list.length) list = Object.keys(last);
  list.sort((x, y) => new Date(last[y] || 0) - new Date(last[x] || 0));
  wr.innerHTML = list.slice(0, 30).map(u => { const nw = last[u] && new Date(last[u]) > pvGet(u); return '<a href="#@' + esc(nm(u)) + '"><i class="wrq">' + avs(u, 72, 'wri') + (nw ? '<b class="wdot"></b>' : '') + '</i><span>' + esc(nm(u)) + '</span></a>'; }).join('');
  wr.hidden = !list.length;
}
/* ---------- right column ---------- */
async function side(arts) {
  const s = $('#side'); if (!s) return;
  const by = {}; arts.forEach(a => by[a.uid] = (by[a.uid] || 0) + 1);
  const ws = Object.keys(by).sort((x, y) => by[y] - by[x]).slice(0, 8);
  let q = '';
  const pool = []; arts.forEach(a => { const d = blocksEl(a); $$('blockquote,.poem', d).forEach(b => { if (b.textContent.trim().length > 20 && b.parentElement === d) pool.push({ a, bi: +b.dataset.bi, t: b.textContent.trim() }); }); if (!pool.some(p => p.a === a)) { const p = $$(':scope>p', d).find(x => x.textContent.trim().length > 60); if (p) { const t = p.textContent.trim(); const m = t.match(/[^.!?]{40,220}[.!?]/); pool.push({ a, bi: +p.dataset.bi, t: m ? m[0].trim() : t.slice(0, 200) + '…' }); } } });
  if (pool.length) { const p = pool[Math.floor(Math.random() * pool.length)]; q = '<div class="box" style="' + accVars(p.a.uid) + '"><h4>A line from</h4><div class="qt" data-go="p-' + p.a.id + '-' + p.bi + '"><p>“' + esc(p.t.length > 260 ? p.t.slice(0, 257) + '…' : p.t) + '”</p><small>' + esc(nm(p.a.uid)) + ' · ' + esc(p.a.title || 'Untitled') + '</small></div></div>'; }
  s.innerHTML = (ws.length ? '<div class="box"><h4>Writers</h4>' + ws.map(u => '<a class="wr" href="#@' + esc(nm(u)) + '">' + avs(u, 40) + '<div><div class="wn">' + esc(nm(u)) + '</div><div class="wc">' + by[u] + ' article' + (by[u] > 1 ? 's' : '') + '</div></div></a>').join('') + '</div>' : '') + q;
  $$('[data-go]', s).forEach(e => e.onclick = () => go(e.dataset.go));
}

/* ---------- archive ---------- */
let ARCH = 'latest';
async function archive() {
  setNav('archive');
  main.innerHTML = '<div class="col">' + (INAWAY ? phTop('t', 'Archive') : '') + '<div class="top"><div class="htitle">Archive</div><div class="tabs"><button data-t="latest">Latest</button><button data-t="top">Top</button><button data-t="talk">Discussions</button></div></div><div id="arch"><div class="empty">Loading…</div></div></div><aside class="side"></aside>';
  const r = await sb.from('articles').select('id,uid,title,subtitle,cover,words,published_at,expires_at,archived_at').eq('status', 'live').neq('kind', 'post').order('published_at', { ascending: false }).limit(500);
  const arts = (r.data || []).filter(a => !gone(a)); arts.forEach(a => { A[a.id] = Object.assign(A[a.id] || {}, a); });
  mergeC(await counts(arts.map(a => a.id)));
  /* Discussions = where people are talking right now: articles with replies, the one with the newest reply first */
  const LASTC = {};
  if (arts.length) { const q = await sb.from('article_comments').select('article_id,created_at').in('article_id', arts.map(a => a.id)).order('created_at', { ascending: false }).limit(1000); (q.data || []).forEach(c => { if (!LASTC[c.article_id]) LASTC[c.article_id] = c.created_at; }); }
  const draw = () => {
    $$('.tabs button', main).forEach(b => b.classList.toggle('on', b.dataset.t === ARCH));
    const l = arts.slice(); if (ARCH === 'top') l.sort((x, y) => (CNT.lk[y.id] || 0) - (CNT.lk[x.id] || 0)); let L2 = l; if (ARCH === 'talk') L2 = l.filter(a => LASTC[a.id]).sort((x, y) => new Date(LASTC[y.id]) - new Date(LASTC[x.id]));
    $('#arch').innerHTML = L2.length ? L2.map(a => ARCH === 'talk' ? rowHtml(a).replace('<div class="am">', '<div class="am"><span class="lastc">' + ic('msg') + 'last reply ' + esc(ago(LASTC[a.id])) + '</span>') : rowHtml(a)).join('') : ARCH === 'talk' ? '<div class="empty"><b>No discussions yet</b>When people reply to an article, it shows up here with the newest reply first.</div>' : '<div class="empty"><b>No articles yet</b>Everything anyone posts stays here.</div>';
    $$('#arch .arow').forEach(e => e.onclick = () => go('p-' + e.dataset.id));
  };
  $$('.tabs button', main).forEach(b => b.onclick = () => { ARCH = b.dataset.t; draw(); });
  draw();
}
const shortD = t => { const d = new Date(t), o = { month: 'short', day: 'numeric' }; if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric'; return d.toLocaleDateString('en-US', o); };
function rowHtml(a, nw) {
  if (INAWAY) return '<div class="arow phr" data-id="' + a.id + '" style="' + accVars(a.uid) + '"><div class="an">' + (nw === true ? '<b class="udot"></b>' : '') + avs(a.uid, 20) + '<span>' + esc(nm(a.uid)) + '</span><i></i><time>' + esc(shortD(a.published_at || a.created_at)) + '</time></div><div class="ab"><div class="at"><h3>' + esc(a.title || 'Untitled') + '</h3>' + (a.subtitle ? '<p>' + esc(a.subtitle) + '</p>' : '') +
    '<div class="am">' + (a.words ? '<span>' + mins(a.words) + 'm read</span>' : '') + '<span>' + ic('heart') + fmtN(CNT.lk[a.id] || 0) + '</span>' + (CNT.cm[a.id] ? '<span>' + ic('msg') + fmtN(CNT.cm[a.id]) + '</span>' : '') + (a.expires_at ? '<span>' + ic('hour') + expLbl(a.expires_at) + '</span>' : '') + '</div></div>' +
    (a.cover && mediaOK(a.cover) ? '<img class="ath" src="' + esc(a.cover) + '" alt="">' : '') + '</div></div>';
  return '<div class="arow" data-id="' + a.id + '" style="' + accVars(a.uid) + '"><div class="at"><div class="an">' + esc(nm(a.uid)) + '</div><h3>' + esc(a.title || 'Untitled') + '</h3>' + (a.subtitle ? '<p>' + esc(a.subtitle) + '</p>' : '') +
    '<div class="am"><span>' + esc(longDate(a.published_at || a.created_at)) + '</span><span>' + ic('heart') + fmtN(CNT.lk[a.id] || 0) + '</span><span>' + ic('msg') + fmtN(CNT.cm[a.id] || 0) + '</span>' + (a.expires_at ? '<span>' + ic('hour') + expLbl(a.expires_at) + '</span>' : '') + '</div></div>' +
    (a.cover && mediaOK(a.cover) ? '<img class="ath" src="' + esc(a.cover) + '" alt="">' : '') + '</div>';
}
let RTAB = 'you';
async function readPage() {
  setNav('read');
  main.innerHTML = '<div class="col rdp">' + phTop('t', 'Read') + '<div class="rpills">' + [['you', 'For you'], ['latest', 'Latest'], ['saved', 'Saved'], ['hist', 'History']].map(([k, l]) => '<button data-rt="' + k + '" class="' + (RTAB === k ? 'on' : '') + '">' + l + '</button>').join('') + '</div><div id="rdl" class="phw"><div class="empty">Loading\u2026</div></div></div>';
  phWire();
  const [r] = await Promise.all([sb.from('articles').select('id,uid,kind,title,subtitle,cover,words,status,published_at,expires_at,archived_at').eq('status', 'live').neq('kind', 'post').order('published_at', { ascending: false }).limit(300), mySaves(), myReads(), follows()]);
  if (main.dataset.v !== 'read') return;
  const arts = (r.data || []).filter(a => !gone(a) && !shelved(a) && a.kind !== 'post'); arts.forEach(a => { A[a.id] = Object.assign(A[a.id] || {}, a); });
  mergeC(await counts(arts.map(a => a.id)));
  const F = FOL || new Set(), others = arts.filter(a => a.uid !== ME), un = a => !RDS.has(a.id);
  const empty = (b, t) => '<div class="empty"><b>' + b + '</b>' + t + '</div>';
  const hero = a => { const cv = a.cover && mediaOK(a.cover), pb = pubOf(a.uid);
    return '<div class="rhero' + (cv ? '' : ' plain') + '" data-id="' + a.id + '" style="' + accVars(a.uid) + (cv ? ';background-image:url(\'' + esc(a.cover) + '\')' : '') + '"><div class="rhi"><div class="rhp">' + (pb.av ? '<img src="' + esc(pb.av) + '" alt="">' : '') + '<span>' + esc(pb.n) + '</span></div><div class="rht">' + esc(a.title || 'Untitled') + '</div>' + (a.subtitle ? '<div class="rhs">' + esc(a.subtitle) + '</div>' : '') +
      '<div class="rhm"><span>' + esc(shortD(a.published_at)) + '</span><i>\u00b7</i><span>' + ic('heart') + fmtN(CNT.lk[a.id] || 0) + '</span>' + (CNT.cm[a.id] ? '<span>' + ic('msg') + fmtN(CNT.cm[a.id]) + '</span>' : '') + '</div></div><button class="cvbk' + (SAV.has(a.id) ? ' on' : '') + '" data-sv="' + a.id + '" aria-label="Save">' + ic('mark') + '</button></div>'; };
  const draw = () => {
    const box = $('#rdl'); if (!box) return; let h = '';
    if (RTAB === 'you') {
      const fol = others.filter(a => F.has(a.uid)), pool = fol.length ? fol : others;
      const top = pool.find(a => un(a) && a.cover && mediaOK(a.cover)) || pool.find(a => a.cover && mediaOK(a.cover)) || pool[0];
      h = top ? hero(top) + '<div class="rinh"><h2>Your inbox</h2><button data-all>See all</button></div>' + (pool.filter(a => a !== top).slice(0, 15).map(a => rowHtml(a, un(a))).join('') || empty('All caught up', 'New articles from people you follow land here.')) : empty('Nothing to read yet', 'Articles people write on Away show up here.');
    } else if (RTAB === 'inbox') {
      /* See all: the whole inbox (new from people you follow, or everyone while you follow no one), newest first */
      const fol = others.filter(a => F.has(a.uid)), pool = fol.length ? fol : others;
      h = '<div class="rinh"><h2>Your inbox</h2><button data-inbk>Back</button></div>' + (pool.map(a => rowHtml(a, un(a))).join('') || empty('All caught up', 'New articles from people you follow land here.'));
    } else if (RTAB === 'latest') h = others.map(a => rowHtml(a, un(a))).join('') || empty('Nothing yet', 'Articles people write on Away show up here.');
    else if (RTAB === 'saved') h = (SAVL || []).map(x => A[x.article_id]).filter(a => a && a.title != null && !gone(a)).map(a => rowHtml(a, false)).join('') || empty('Nothing saved', 'Tap the bookmark on an article to keep it here.');
    else h = (RDL || []).map(x => A[x.article_id]).filter(a => a && a.title != null && !gone(a)).map(a => rowHtml(a, false)).join('') || empty('No history yet', 'Articles you open show up here.');
    box.innerHTML = h;
    $$('.arow, .rhero', box).forEach(e => e.onclick = ev => { if (ev.target.closest('[data-sv]')) return; RDS.set(+e.dataset.id, new Date().toISOString()); $$('.udot', e).forEach(x => x.remove()); go('p-' + e.dataset.id); });
    $$('[data-sv]', box).forEach(b => b.onclick = ev => { ev.stopPropagation(); toggleSave(+b.dataset.sv).then(() => { if (RTAB === 'saved') mySaves().then(draw); }); });
    const al = $('[data-all]', box); if (al) al.onclick = () => { RTAB = 'inbox'; $$('[data-rt]', main).forEach(x => x.classList.remove('on')); draw(); box.scrollIntoView({ block: 'start' }); };
    const ib = $('[data-inbk]', box); if (ib) ib.onclick = () => { RTAB = 'you'; $$('[data-rt]', main).forEach(x => x.classList.toggle('on', x.dataset.rt === 'you')); draw(); };
  };
  $$('[data-rt]', main).forEach(b => b.onclick = async () => { RTAB = b.dataset.rt; $$('[data-rt]', main).forEach(x => x.classList.toggle('on', x === b)); if (RTAB === 'saved') await mySaves(true); if (RTAB === 'hist') await myReads(true); draw(); });
  draw();
}
/* an article set to disappear: gone once its time has passed (only the writer still sees it, marked as disappeared) */
function shelved(a) { return !!(a && a.archived_at); }
function gone(a) { return !!(a && a.expires_at && new Date(a.expires_at) <= Date.now()); }
function expLbl(t) { return new Date(t) <= Date.now() ? 'disappeared' : 'disappears ' + ago2(t); }
function ago2(t) { const s = (new Date(t) - Date.now()) / 1000; if (s < 3600) return 'in ' + Math.max(1, Math.round(s / 60)) + 'm'; if (s < 86400) return 'in ' + Math.round(s / 3600) + 'h'; return 'in ' + Math.round(s / 86400) + 'd'; }

/* ---------- search ---------- */
async function search() {
  setNav('search');
  main.innerHTML = INAWAY ? '<div class="col"><div class="phtop phs"><button class="phbk" data-bk aria-label="Back">' + ic('chl') + '</button><label class="srch">' + ic('search') + '<input id="sq" placeholder="Search..." autocomplete="off"></label></div><div id="sres"></div></div>' : '<div class="col"><div class="top"><div class="htitle">Search</div><label class="srch">' + ic('search') + '<input id="sq" placeholder="Search articles and writers" autocomplete="off"></label></div><div id="sres"></div></div><aside class="side"></aside>';
  if (INAWAY) phWire();
  const r = await sb.from('articles').select('id,uid,title,subtitle,cover,words,published_at,expires_at,archived_at').eq('status', 'live').neq('kind', 'post').order('published_at', { ascending: false }).limit(500);
  const arts = (r.data || []).filter(a => !gone(a)); const inp = $('#sq'); inp.focus();
  const draw = () => {
    const q = inp.value.trim().toLowerCase(), out = $('#sres');
    if (!q) { out.innerHTML = '<div class="empty">Type a title, a word, or someone’s name.</div>'; return; }
    const ws = Object.keys(P).filter(u => (P[u].sn || '').toLowerCase().includes(q) && arts.some(a => a.uid === u));
    const l = arts.filter(a => (a.title + ' ' + a.subtitle + ' ' + nm(a.uid)).toLowerCase().includes(q));
    out.innerHTML = (ws.length ? '<div class="lbl">Writers</div>' + ws.map(u => '<a class="wr" href="#@' + esc(nm(u)) + '">' + avs(u, 40) + '<div class="wn">' + esc(nm(u)) + '</div></a>').join('') : '') + (l.length ? '<div class="lbl">Articles</div>' + l.map(rowHtml).join('') : (ws.length ? '' : '<div class="empty">Nothing matches that.</div>'));
    $$('.arow', out).forEach(e => e.onclick = () => go('p-' + e.dataset.id));
  };
  inp.oninput = draw; draw();
}

/* ---------- writer page (Story Club size cards) ---------- */
async function writer(u) {
  setNav(u === ME ? 'me' : '');
  const p = P[u] || {};
  if (INAWAY) main.innerHTML = '<div class="col wp phw" style="' + accVars(u) + '"><div class="phtop pwt"><button class="phbk" data-bk aria-label="Back">' + ic('chl') + '</button><button class="pwpill" data-pwtop>' + avs(u, 24, 'av pwsq') + '<span>' + esc(nm(u)) + '</span></button><span class="sp"></span><div class="phpill pwrt"><a href="#search" aria-label="Search">' + ic('search') + '</a><button data-pwm aria-label="More">' + ic('more') + '</button></div>' + (u === ME ? '' : '<button class="pwfol" data-fol hidden>Follow</button>') + '</div>' +
    '<div class="whd"><div class="whn"><h1>' + esc(nm(u)) + '</h1><div class="wh2">@' + esc(nm(u)) + '</div><div class="wh2" id="wfol">&nbsp;</div></div>' + avs(u, 72) + '</div>' + (p.bio ? '<div class="wbio">' + esc(String(p.bio).replace(/<[^>]+>/g, '')) + '</div>' : '') +
    '<div class="wbt">' + (u === ME ? '<button class="btn" data-shw>Share</button><button class="btn g" data-new>Write</button>' : '<button class="btn' + (FOL && FOL.has(u) ? ' g' : '') + '" data-fol' + (FOL ? '' : ' style="visibility:hidden"') + '>' + (FOL && FOL.has(u) ? 'Following' : 'Follow') + '</button><button class="btn g sq" data-shw aria-label="Share">' + ic('send') + '</button>') + '</div><button class="wrec" id="wrec" hidden></button><div id="wl"><div class="empty">Loading…</div></div></div>';
  else main.innerHTML = '<div class="col wp" style="' + accVars(u) + '">' + (p.banner && mediaOK(p.banner) ? '<div class="wban" style="background-image:url(\'' + esc(p.banner) + '\')"></div>' : '') + avs(u, 80, 'av wav') + '<h1>' + esc(nm(u)) + '</h1>' + (p.bio ? '<div class="wbio">' + esc(String(p.bio).replace(/<[^>]+>/g, '')) + '</div>' : '') + (u === ME ? '<button class="btn sm" data-new>' + ic('edit') + 'Write</button>' : '') + '<div id="wl"><div class="empty">Loading…</div></div></div><aside class="side"></aside>';
  const nb = $('[data-new]', main); if (nb) nb.onclick = () => go('new');
  if (INAWAY) { phWire(); const sw = $('[data-shw]', main); if (sw) sw.onclick = async () => { const l = location.origin + location.pathname + '#@' + encodeURIComponent(nm(u)); if (navigator.share) { try { await navigator.share({ title: nm(u), url: l }); } catch (e) {} return; } try { await navigator.clipboard.writeText(l); toast('Link copied'); } catch (e) {} }; }
  if (INAWAY) { const pv = pvGet(u); pvSet(u); return phWriter(u, pv); }
  const r = await sb.from('articles').select('id,uid,title,subtitle,cover,words,status,published_at,created_at,updated_at,expires_at').eq('uid', u).neq('kind', 'post').order('updated_at', { ascending: false }).limit(300);
  const all = (r.data || []).filter(a => u === ME || !gone(a)); all.forEach(a => { A[a.id] = Object.assign(A[a.id] || {}, a); });
  const live = all.filter(a => a.status === 'live').sort((x, y) => new Date(y.published_at) - new Date(x.published_at)), dr = all.filter(a => a.status !== 'live');
  const card = a => '<div class="gi" data-id="' + a.id + '" data-d="' + (a.status !== 'live' ? 1 : '') + '">' + (a.cover && mediaOK(a.cover) ? '<div class="gc" style="background-image:url(\'' + esc(a.cover) + '\')"></div>' : '<div class="gc txt">' + esc(a.title || 'Untitled') + '</div>') + '<h5>' + esc(a.title || 'Untitled') + '</h5><small>' + (a.status === 'live' ? esc(ago(a.published_at)) + (a.words ? ' · ' + mins(a.words) + ' min read' : '') : 'Draft · edited ' + esc(ago(a.updated_at))) + '</small></div>';
  $('#wl').innerHTML = (live.length ? '<div class="lbl">Articles</div><div class="grid">' + live.map(card).join('') + '</div>' : '<div class="empty"><b>No articles yet</b>' + (u === ME ? 'Your articles will show here.' : esc(nm(u)) + ' hasn’t posted one yet.') + '</div>') + (dr.length ? '<div class="lbl" style="margin-top:24px">Drafts (only you see these)</div><div class="grid">' + dr.map(card).join('') + '</div>' : '');
  $$('#wl .gi').forEach(e => e.onclick = () => go((e.dataset.d ? 'e-' : 'p-') + e.dataset.id));
}

/* phone profile: Activity / Posts / Replies / Likes, like her Substack photos (IMG_4398, IMG_4403) */
let WTAB = 'act', PSORT = 'latest', WU = null;
/* when you last opened someone's page (for the unread dots, like the dots in her IMG_4611 and IMG_4613) */
const pvGet = u => { try { return new Date(+localStorage.getItem('art.pv.' + ME + '.' + u) || Date.now() - 7 * 864e5); } catch (e) { return new Date(); } };
const pvSet = u => { try { localStorage.setItem('art.pv.' + ME + '.' + u, String(Date.now())); } catch (e) {} };
const pvHas = u => { try { return localStorage.getItem('art.pv.' + ME + '.' + u) != null; } catch (e) { return true; } };
/* scrolled past the Follow button: the search/... pill turns into a Follow pill (her IMG_4609-4610 vs IMG_4611) */
function pwScroll() {
  const w = $('.phw', main), fb = $('[data-fol].pwfol', main), rt = $('.pwrt', main), big = $('.wbt', main), tp = $('[data-pwtop]', main);
  if (tp) tp.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  if (!w || !fb || !rt || !big) return;
  const on = () => { if (!w.isConnected) { window.removeEventListener('scroll', on); return; } const past = big.getBoundingClientRect().bottom < 56; fb.hidden = !past; rt.hidden = past; };
  window.addEventListener('scroll', on, { passive: true }); on();
}
/* a reply on someone's profile, like her IMG_4610: who, when, "Replying to @name", the reply, then what it answers in a box */
function pwRep(u, c, par, nl, mine) {
  const a = A[c.article_id], to = par ? par.uid : a.uid;
  const q = par ? '<div class="wqh">' + avs(par.uid, 20) + '<b>' + esc(nm(par.uid)) + '</b><span>' + esc(shortD(par.created_at)) + '</span></div>' + (par.parent_id || to !== a.uid ? '' : '') + '<div class="wqx">' + esc(par.body || '') + '</div>'
    : '<div class="wqh">' + avs(a.uid, 20) + '<b>' + esc(nm(a.uid)) + '</b><span>' + esc(shortD(a.published_at)) + '</span></div>' + (a.kind === 'post' ? '<div class="wqx">' + esc(txtOf(a).slice(0, 400)) + '</div>' : '<div class="wqt">' + esc(a.title || 'Untitled') + '</div>' + (a.subtitle ? '<div class="wqx">' + esc(a.subtitle) + '</div>' : ''));
  return '<div class="wrep" data-go="p-' + a.id + '-c" data-c="' + c.id + '" data-a="' + a.id + '" style="' + accVars(u) + '"><div class="wrh">' + avs(u, 40) + '<div><b>' + esc(nm(u)) + '</b><span>' + ago(c.created_at) + '</span></div></div>' +
    '<div class="wrt">Replying to <b>@' + esc(nm(to)) + '</b></div><div class="wrx">' + esc(c.body || '') + '</div><div class="wq">' + q + '</div>' +
    '<div class="acts"><button data-cl class="' + (mine ? 'on' : '') + '">' + ic('heart') + '<span>' + (nl || '') + '</span></button><a href="#p-' + a.id + '-c" data-cm>' + ic('msg') + '</a><button data-sh>' + ic('share') + '</button></div></div>';
}
function txtOf(a) { const d = document.createElement('div'); d.innerHTML = clean(bodyOf(a).html); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
async function phWriter(u, pv) {
  const box = $('#wl'); if (!box) return;
  if (WU !== u) { WU = u; WTAB = 'act'; PSORT = 'latest'; }
  pwHead(u); pwScroll();
  const bio = $('.phw .wbio', main);
  if (bio) { bio.classList.add('cl'); requestAnimationFrame(() => { if (bio.scrollHeight > bio.clientHeight + 2) { const b = document.createElement('button'); b.className = 'smore wsm'; b.textContent = 'See more'; b.onclick = () => { bio.classList.remove('cl'); b.remove(); }; bio.after(b); } }); }
  box.insertAdjacentHTML('beforebegin', '<div class="tabs wtabs"><button data-w="act">Activity</button><button data-w="posts">Posts</button><button data-w="rep">Replies</button><button data-w="likes">Likes</button></div>');
  const qa = sb.from('articles').select(COLS).eq('uid', u).order('updated_at', { ascending: false }).limit(300);
  qa.then(r0 => { if (WU !== u || !box.isConnected || box.dataset.full) return; const l0 = (r0.data || []).filter(a => a.status === 'live' && !gone(a) && !shelved(a)); l0.forEach(a => { A[a.id] = Object.assign(A[a.id] || {}, a); });
    $$('.wtabs button', main).forEach(b => b.classList.toggle('on', b.dataset.w === WTAB));
    if (WTAB === 'act' && l0.length) { box.innerHTML = l0.map(a => a.kind === 'post' ? postHtml({ a, t: a.published_at }) : pwArt(a)).join(''); $$('.post', box).forEach(wirePost); $$('.wart', box).forEach(e => { wireActs(e, +e.dataset.id); e.onclick = ev => { if (ev.target.closest('.acts,a[href],button')) return; go('p-' + e.dataset.id); }; }); }
    else if (WTAB === 'posts' && l0.length) { box.innerHTML = l0.filter(a => a.kind !== 'post').map(a => rowHtml(a)).join(''); $$('.arow[data-id]', box).forEach(e => e.onclick = () => go('p-' + e.dataset.id)); } }).catch(() => {});
  const [ar, rr, cr, lr] = await Promise.all([
    qa,
    sb.from('article_restacks').select('article_id,uid,created_at').eq('uid', u).order('created_at', { ascending: false }).limit(100),
    sb.from('article_comments').select('id,article_id,uid,body,created_at,parent_id').eq('uid', u).order('created_at', { ascending: false }).limit(100),
    sb.from('article_likes').select('article_id,uid,created_at').eq('uid', u).order('created_at', { ascending: false }).limit(100)]);
  const mine = (ar.data || []).filter(a => u === ME || (a.status === 'live' && !gone(a))); mine.forEach(a => { A[a.id] = Object.assign(A[a.id] || {}, a); });
  const need = [...new Set([...(rr.data || []), ...(cr.data || []), ...(lr.data || [])].map(x => x.article_id).filter(id => !A[id] || !A[id].kind))];
  if (need.length) { const m = await sb.from('articles').select(COLS).in('id', need); (m.data || []).forEach(x => A[x.id] = Object.assign(A[x.id] || {}, x)); }
  const ok = a => a && a.status === 'live' && !gone(a) && !shelved(a);
  const live = mine.filter(ok), dr = mine.filter(a => a.status !== 'live' && a.kind !== 'post');
  const actI = live.map(a => ({ a, t: a.published_at })); (rr.data || []).forEach(x => { if (ok(A[x.article_id])) actI.push({ a: A[x.article_id], t: x.created_at, by: x.uid }); }); actI.sort((p, q) => new Date(q.t) - new Date(p.t));
  const likeI = (lr.data || []).filter(x => ok(A[x.article_id])).map(x => ({ a: A[x.article_id], t: x.created_at }));
  const reps = (cr.data || []).filter(x => ok(A[x.article_id]));
  /* replies: the comment each one answers (or the post itself), and the hearts on each reply */
  const pids = [...new Set(reps.map(c => c.parent_id).filter(Boolean))], PC = {}, CL = {}, myCL = new Set();
  const [pc, cl] = await Promise.all([pids.length ? sb.from('article_comments').select('id,article_id,uid,body,created_at,parent_id').in('id', pids) : { data: [] }, reps.length ? sb.from('article_comment_likes').select('comment_id,uid').in('comment_id', reps.map(c => c.id)) : { data: [] }]);
  (pc.data || []).forEach(c => PC[c.id] = c); (cl.data || []).forEach(x => { CL[x.comment_id] = (CL[x.comment_id] || 0) + 1; if (x.uid === ME) myCL.add(x.comment_id); });
  mergeC(await counts([...new Set([...actI, ...likeI].map(x => x.a.id).concat(reps.map(x => x.article_id)))]));
  const none = (t, s) => '<div class="empty"><b>' + t + '</b>' + s + '</div>', who = u === ME ? 'You haven’t' : esc(nm(u)) + ' hasn’t';
  const draw = () => {
    $$('.wtabs button', main).forEach(b => b.classList.toggle('on', b.dataset.w === WTAB));
    let h = '';
    if (WTAB === 'act') h = actI.length ? actI.map(it => it.a.kind === 'post' || it.by ? postHtml(it) : pwArt(it.a)).join('') : none('Nothing yet', who + ' posted or restacked anything yet.');
    if (WTAB === 'posts') { const arts = live.filter(a => a.kind !== 'post'); if (PSORT === 'top') arts.sort((x, y) => (CNT.lk[y.id] || 0) - (CNT.lk[x.id] || 0)); h = '<button class="pwsort" data-sort>' + (PSORT === 'top' ? 'Top' : 'Latest') + ic('chd') + '</button>' + (arts.length ? arts.map(a => rowHtml(a, u !== ME && new Date(a.published_at) > pv)).join('') : none('No articles yet', who + ' published an article yet.')) + (dr.length ? '<div class="lbl" style="margin-top:20px">Drafts (only you see these)</div>' + dr.map(a => '<div class="arow phr" data-e="' + a.id + '"><div class="ab"><div class="at"><h3>' + esc(a.title || 'Untitled') + '</h3><div class="am"><span>Draft · edited ' + esc(ago(a.updated_at)) + '</span></div></div></div></div>').join('') : ''); }
    if (WTAB === 'rep') h = reps.length ? reps.map(c => pwRep(u, c, PC[c.parent_id], CL[c.id] || 0, myCL.has(c.id))).join('') : none('No replies yet', who + ' replied to anything yet.');
    if (WTAB === 'likes') h = likeI.length ? likeI.map(it => postHtml(Object.assign({ lab: '<div class="rs rsl">' + ic('heart') + esc(u === ME ? 'You' : nm(u)) + ' liked</div>' }, it))).join('') : none('No likes yet', who + ' liked anything yet.');
    box.innerHTML = h; box.dataset.full = '1';
    $$('.post', box).forEach(wirePost);
    $$('.arow[data-id]', box).forEach(e => e.onclick = () => go('p-' + e.dataset.id));
    $$('.arow[data-e]', box).forEach(e => e.onclick = () => go('e-' + e.dataset.e));
    $$('.wrep', box).forEach(e => { e.onclick = ev => { if (ev.target.closest('a[href],button')) return; go(e.dataset.go); };
      const lb = $('[data-cl]', e); if (lb) lb.onclick = async ev => { ev.stopPropagation(); const id = +e.dataset.c, on = myCL.has(id); on ? myCL.delete(id) : myCL.add(id); CL[id] = Math.max(0, (CL[id] || 0) + (on ? -1 : 1)); lb.classList.toggle('on', !on); $('span', lb).textContent = CL[id] || ''; const r2 = on ? await sb.from('article_comment_likes').delete().eq('comment_id', id).eq('uid', ME) : await sb.from('article_comment_likes').insert({ comment_id: id }); if (r2.error) toast('Couldn’t save that'); };
      const sh = $('[data-sh]', e); if (sh) sh.onclick = ev => { ev.stopPropagation(); share(+e.dataset.a); }; });
    const so = $('[data-sort]', box); if (so) so.onclick = ev => { ev.stopPropagation(); sheetMenu([{ i: PSORT === 'latest' ? 'check' : 'x0', t: 'Latest', fn: () => { PSORT = 'latest'; draw(); } }, { i: PSORT === 'top' ? 'check' : 'x0', t: 'Top', fn: () => { PSORT = 'top'; draw(); } }], { t: 'Sort posts', s: nm(u) }); };
    $$('.wart', box).forEach(e => { wireActs(e, +e.dataset.id); e.onclick = ev => { if (ev.target.closest('.acts,a[href],button')) return; go('p-' + e.dataset.id); }; });
  };
  $$('.wtabs button', main).forEach(b => b.onclick = () => { WTAB = b.dataset.w; draw(); });
  draw();
}

/* article in a profile's Activity, like IMG_4585: big serif title, subtitle, writer + date, cover */
function pwArt(a) {
  const d = new Date(a.published_at), y = new Date(); y.setDate(y.getDate() - 1);
  const when = (d.toDateString() === new Date().toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday' : shortD(a.published_at)) + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const bd = document.createElement('div'); bd.innerHTML = clean(bodyOf(a).html);
  const im = a.cover && mediaOK(a.cover) ? a.cover : ($$('img', bd).map(i => i.getAttribute('src')).find(mediaOK) || '');
  const p1 = ($$('p', bd).map(x => x.textContent.trim()).find(Boolean) || '');
  return '<div class="wart" data-id="' + a.id + '" data-open style="' + accVars(a.uid) + '"><h2>' + esc(a.title || 'Untitled') + '</h2>' + (a.subtitle ? '<p class="wsub">' + esc(a.subtitle) + '</p>' : '') +
    '<div class="wby">' + avs(a.uid, 40) + '<div><b>' + esc(nm(a.uid)) + '</b><span>' + esc(when) + '</span></div></div>' +
    (im ? '<img class="wcv" src="' + esc(im) + '" alt="">' : '') + '<div class="wtap">' + (p1 ? '<div class="wfade">' + esc(p1.slice(0, 160)) + '</div>' : '') + '<span>Tap anywhere to read' + ic('chd') + '</span></div>' + actsHtml(a) + '</div>';
}
/* profile head: followers line, Follow, the Following row (where Substack has Recommendations) and the ... menu */
async function pwHead(u) {
  const link = location.origin + location.pathname + '#@' + encodeURIComponent(nm(u));
  const mb = $('[data-pwm]', main);
  if (mb) mb.onclick = () => sheetMenu([{ i: 'link', t: 'Copy link', fn: async () => { try { await navigator.clipboard.writeText(link); toast('Link copied'); } catch (e) {} } }].concat(u === ME ? [{ i: 'edit', t: 'Write an article', fn: () => go('new') }, { i: 'doc', t: 'Drafts', fn: () => openDrafts() }] : []), { t: nm(u), s: '@' + nm(u) });
  { const fb0 = $$('[data-fol]', main); if (fb0.length) { const F = await follows(); fb0.forEach(fb => { fb.textContent = F.has(u) ? 'Following' : 'Follow'; fb.classList.toggle('g', F.has(u)); fb.style.visibility = ''; }); } }
  const [fr, gr] = await Promise.all([
    sb.from('follows').select('follower', { count: 'exact', head: true }).eq('followee', u),
    sb.from('follows').select('followee').eq('follower', u).limit(200)]);
  const n = fr.count || 0, fl = $('#wfol'); if (fl) fl.textContent = fmtN(n) + (n === 1 ? ' follower' : ' followers');
  const fbs = $$('[data-fol]', main);
  if (fbs.length) {
    const F = await follows(); const paint = () => { const on = F.has(u); fbs.forEach(fb => { fb.textContent = on ? 'Following' : 'Follow'; fb.classList.toggle('g', on); }); }; paint();
    fbs.forEach(fb => fb.onclick = async () => { const on = F.has(u); on ? F.delete(u) : F.add(u); paint(); const r = on ? await sb.from('follows').delete().eq('followee', u) : await sb.from('follows').insert({ followee: u }); if (r.error) { on ? F.add(u) : F.delete(u); paint(); toast(on ? 'Couldn’t unfollow, try again' : 'Couldn’t follow, try again'); } });
  }
  const gl = (gr.data || []).map(x => x.followee).filter(x => P[x]); const rb = $('#wrec');
  if (rb && gl.length) {
    rb.hidden = false;
    rb.innerHTML = '<div class="wrt2"><b>Following</b><small>' + gl.length + (gl.length === 1 ? ' person' : ' people') + '</small></div><span class="wav3">' + gl.slice(0, 3).map(x => avs(x, 30)).join('') + '</span>' + ic('chr');
    rb.onclick = () => {
      closeMenu(); const w = document.createElement('div'); w.className = 'psheet';
      w.innerHTML = '<div class="psb"><i class="grab"></i><div class="psh"><div><b>Following</b><small>' + esc(nm(u)) + '</small></div><button class="psx" aria-label="Close">' + ic('x') + '</button></div><div class="wfl">' + gl.map(x => '<a href="#@' + esc(nm(x)) + '">' + avs(x, 40) + '<span>' + esc(nm(x)) + '</span></a>').join('') + '</div></div>';
      document.body.appendChild(w); MENU = w; requestAnimationFrame(() => w.classList.add('on'));
      w.onclick = e => { if (e.target === w || e.target.closest('a')) closeMenu(); }; $('.psx', w).onclick = () => closeMenu();
    };
  }
}

/* ---------- activity ---------- */
let AKIND = 'all';
async function activity() {
  setNav('activity');
  main.innerHTML = '<div class="col">' + (INAWAY ? phTop('t', 'Activity') + '<div class="rpills apills">' + [['all', 'All'], ['rep', 'Replies'], ['rs', 'Restacks']].map(([k, l]) => '<button data-ak="' + k + '" class="' + (AKIND === k ? 'on' : '') + '">' + l + '</button>').join('') + '</div>' : '') + '<div class="top"><div class="htitle">Activity</div></div><div id="act"><div class="empty">Loading…</div></div></div><aside class="side"></aside>';
  const mine = await sb.from('articles').select('id,title').eq('uid', ME).limit(500);
  const ids = (mine.data || []).map(a => a.id), T = {}; (mine.data || []).forEach(a => T[a.id] = a.title);
  const myC = await sb.from('article_comments').select('id,article_id').eq('uid', ME).limit(500);
  const cids = (myC.data || []).map(c => c.id);
  const [l, c, r, rep] = await Promise.all([
    ids.length ? sb.from('article_likes').select('article_id,uid,created_at').in('article_id', ids).neq('uid', ME).order('created_at', { ascending: false }).limit(60) : { data: [] },
    ids.length ? sb.from('article_comments').select('id,article_id,uid,body,created_at,parent_id').in('article_id', ids).neq('uid', ME).order('created_at', { ascending: false }).limit(60) : { data: [] },
    ids.length ? sb.from('article_restacks').select('article_id,uid,created_at').in('article_id', ids).neq('uid', ME).order('created_at', { ascending: false }).limit(60) : { data: [] },
    cids.length ? sb.from('article_comments').select('id,article_id,uid,body,created_at,parent_id').in('parent_id', cids).neq('uid', ME).order('created_at', { ascending: false }).limit(60) : { data: [] }]);
  const ev = [];
  (l.data || []).forEach(x => ev.push({ k: 'lk', t: x.created_at, u: x.uid, a: x.article_id, s: 'liked <b>' + esc(T[x.article_id] || 'your article') + '</b>' }));
  (r.data || []).forEach(x => ev.push({ k: 'rs', t: x.created_at, u: x.uid, a: x.article_id, s: 'restacked <b>' + esc(T[x.article_id] || 'your article') + '</b>' }));
  const seen = new Set();
  (rep.data || []).forEach(x => { seen.add(x.id); ev.push({ k: 'rep', t: x.created_at, u: x.uid, a: x.article_id, s: 'replied to your comment', q: x.body }); });
  (c.data || []).forEach(x => { if (!seen.has(x.id)) ev.push({ k: 'rep', t: x.created_at, u: x.uid, a: x.article_id, s: 'commented on <b>' + esc(T[x.article_id] || 'your article') + '</b>', q: x.body }); });
  ev.sort((p, q) => new Date(q.t) - new Date(p.t));
  try { localStorage.setItem('art.seen.' + ME, String(Date.now())); } catch (e) {}
  const dot = $('#nav a[data-go="activity"] .dot'); if (dot) dot.remove();
  const drawAct = () => { const L = INAWAY && AKIND !== 'all' ? ev.filter(e => e.k === AKIND) : ev;
  $('#act').innerHTML = L.length ? L.map(e => '<div class="nrow" data-go="p-' + e.a + '">' + avs(e.u, 40) + '<div class="nt"><b>' + esc(nm(e.u)) + '</b> ' + e.s + (e.q ? '<span class="nq">' + esc(e.q.length > 160 ? e.q.slice(0, 157) + '…' : e.q) + '</span>' : '') + '<small>' + ago(e.t) + '</small></div></div>').join('') : (INAWAY ? '<div class="aempty">' + ic('pulse') + '<b>No activity yet</b><span>' + (AKIND === 'rep' ? 'Comments and replies will appear here.' : AKIND === 'rs' ? 'Restacks will appear here.' : 'Likes, comments, and replies will appear here.') + '</span></div>' : '<div class="empty"><b>Nothing yet</b>Likes, comments and restacks on your articles show up here.</div>');
  $$('#act [data-go]').forEach(e => e.onclick = () => go(e.dataset.go)); };
  drawAct(); $$('[data-ak]', main).forEach(b => b.onclick = () => { AKIND = b.dataset.ak; $$('[data-ak]', main).forEach(x => x.classList.toggle('on', x === b)); drawAct(); });
}
async function actDot() {
  let s = 0; try { s = +localStorage.getItem('art.seen.' + ME) || 0; } catch (e) {}
  const mine = await sb.from('articles').select('id').eq('uid', ME).limit(500); const ids = (mine.data || []).map(a => a.id); if (!ids.length) return;
  const since = new Date(s || Date.now() - 7 * 864e5).toISOString();
  const [l, c] = await Promise.all([sb.from('article_likes').select('article_id', { count: 'exact', head: true }).in('article_id', ids).neq('uid', ME).gt('created_at', since), sb.from('article_comments').select('id', { count: 'exact', head: true }).in('article_id', ids).neq('uid', ME).gt('created_at', since)]);
  if ((l.count || 0) + (c.count || 0) > 0) { const a = $('#nav a[data-go="activity"]'); if (a && !$('.dot', a)) a.insertAdjacentHTML('beforeend', '<span class="dot"></span>'); }
}

/* ---------- pop-out reader ---------- */
let RA = null;
async function openReader(id, at) {
  closeMenu();
  if (window.closeEditor) window.closeEditor(true);
  if (RA !== id && !rd.hidden) rd.innerHTML = '';
  const a = await getArticle(id);
  if (!a) { toast('That article is gone'); if (SOLO) { closeReader(); return; } if (INAWAY) navBack(); else location.hash = BASE; return; }
  if (RA === id && !rd.hidden) { if (at != null) jump(at); return; }
  RA = id; { const fresh = rd.hidden || rd.classList.contains('rout'); rd.classList.remove('rout'); rd.hidden = false; if (fresh) rd.classList.add('rin'); } document.body.style.overflow = 'hidden'; try { rd.classList.toggle('big', !SOLO && !PHONE && localStorage.getItem('art.big') === '1'); } catch (e) {}
  markRead(a);
  const needC = CNT.lk[id] == null;
  const b = bodyOf(a), d = blocksEl(a), pr = PREF[a.uid] || {};
  const by = [a.uid].concat((a.byline || []).filter(u => u !== a.uid && P[u]));
  const heads = $$(':scope>h2,:scope>h3', d);
  rd.setAttribute('style', accVars(a.uid));
  rd.classList.toggle('isnote', PHONE && a.kind === 'post'); try { window.__dk && window.__dk(); } catch (e) {}
  if (PHONE && a.kind === 'post') { notePage(a, at, needC); return; }
  rd.innerHTML = '<div class="rscroll"><div class="rbar"><button class="ib" data-x title="' + (SOLO ? 'Close' : 'Back') + '">' + (PHONE ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' : ic(SOLO ? 'x' : 'chl')) + '</button><div class="mid">' + avs(a.uid, 30, '') + '</div><span class="sp"></span>' + (b.voice && mediaOK(b.voice.src) ? '<button class="ib" data-voice title="Listen">' + ic('play') + '</button>' : '') + (INDESK ? '<button class="ib" data-pop title="Pop out on your desk">' + ic('pop') + '</button>' : '') + (SOLO || PHONE ? '' : '<button class="ib" data-big title="Bigger">' + ic('expand') + '</button>') + '<button class="ib" data-more title="More">' + ic('more') + '</button></div>' +
    (heads.length > 1 ? '<div class="toc"><div class="dl">' + heads.map((h, i) => '<i class="' + (h.tagName === 'H3' ? 'l3' : '') + '" data-h="' + i + '"></i>').join('') + '</div><div class="tl"><b>Contents</b>' + heads.map((h, i) => '<a class="' + (h.tagName === 'H3' ? 'l3' : '') + '" data-h="' + i + '">' + esc(h.textContent) + '</a>').join('') + '</div></div>' : '') +
    '<div class="rcol">' + (pr.header && pr.header.img && mediaOK(pr.header.img) ? '<div class="rhead"><img src="' + esc(pr.header.img) + '" alt=""></div>' : '') +
    (a.kind === 'post' ? '<div class="rby npost">' + avs(a.uid, 40) + '<div><div class="bn" style="font:600 15px/20px var(--sans);text-transform:none;letter-spacing:0"><a href="#@' + esc(nm(a.uid)) + '">' + esc(nm(a.uid)) + '</a></div><div class="bd" style="text-transform:none;letter-spacing:0;font:13px/18px var(--sans)">' + esc(ago(a.published_at)) + '</div></div></div><div class="abody nbody">' + d.innerHTML + '</div>' + (PHONE ? '<div class="nct" data-nct="' + id + '"></div>' : '') + '</div><div class="cmts" id="cmts"></div></div>' : '') +
    (a.kind === 'post' ? '' : '<div class="rpub">' + esc(pubOf(a.uid).n) + '</div><h1 class="rtitle">' + esc(a.title || 'Untitled') + '</h1>' + (a.subtitle ? '<p class="rsub">' + esc(a.subtitle) + '</p>' : '') +
    '<div class="rby rby2"><div><div class="bn">' + by.map(u => '<a href="#@' + esc(nm(u)) + '">' + esc(nm(u)) + '</a>').join(', ') + '</div><div class="bd">' + esc(longDate(a.published_at || a.updated_at)) + (a.status !== 'live' ? ' · DRAFT' : '') + (a.expires_at ? '<span class="exp">' + ic('hour') + expLbl(a.expires_at) + '</span>' : '') + '</div></div><span class="avs">' + by.map(u => avs(u, 30)).join('') + '</span></div>' +
    '<hr class="rhr">' + (PHONE && a.cover && mediaOK(a.cover) && !(d.innerHTML || '').includes(a.cover) ? '<img class="rcov" src="' + esc(a.cover) + '" alt="">' : '') + '<div class="abody">' + d.innerHTML + '</div>' +
    (b.notes && b.notes.length ? '<div class="fns"><ol>' + b.notes.map((n, i) => '<li id="fn' + (i + 1) + '">' + clean(n) + '</li>').join('') + '</ol></div>' : '') +
    (pr.footer && pr.footer.html ? '<div class="rfoot abody">' + clean(pr.footer.html) + '</div>' : '') +
    (PHONE ? endHtml(a) + bioHtml(a, 1) : '<div class="rbtns"><button class="btn g" data-sh2>' + ic('share') + 'Share</button><button class="btn g" data-gocm>' + ic('msg') + 'Leave a comment</button></div>' +
    bioHtml(a)) + '</div><div class="cmts" id="cmts"></div></div>') +
    '<div class="rbot" data-id="' + id + '"><div class="in"><button data-like class="' + (CNT.myLk.has(id) ? 'on' : '') + '">' + ic('heart') + '<span>' + fmtN(CNT.lk[id] || 0) + '</span></button><button data-cm>' + ic('msg') + '<span>' + fmtN(CNT.cm[id] || 0) + '</span></button><button data-rs class="' + (CNT.myRs.has(id) ? 'rsd' : '') + '">' + ic('restack') + '<span>' + fmtN(CNT.rs[id] || 0) + '</span></button><button data-sh>' + ic('share') + '</button></div></div>';
  const sc = $('.rscroll', rd), bar = $('.rbar', rd), body = $('.abody', rd);
  $('[data-x]', rd).onclick = () => closeReader();
  { const bg = $('[data-big]', rd); if (bg) bg.onclick = () => { rd.classList.toggle('big'); try { localStorage.setItem('art.big', rd.classList.contains('big') ? '1' : ''); } catch (e) {} }; }
  { const pp = $('[data-pop]', rd); if (pp) pp.onclick = () => { try { window.top.openArtWin(id, a.title || nm(a.uid)); } catch (e) {} closeReader(); }; }
  $('[data-more]', rd).onclick = e => { const it = [{ i: 'link', t: 'Copy link', fn: () => share(id) }]; if (a.kind !== 'post') it.push({ i: 'file', t: 'Open as PDF', fn: () => setTimeout(() => window.print(), 400) }); if (a.uid === ME) it.push('-', { i: 'edit', t: 'Edit', fn: () => go('e-' + id) }, delItem(a)); menu(e.currentTarget, it); };
  const vb = $('[data-voice]', rd); if (vb) vb.onclick = () => playFloat(b.voice.src, a.title, nm(a.uid), P[a.uid] && P[a.uid].avatar);
  wireActs($('.rbot', rd), id);
  if (needC) counts([id]).then(o => { mergeC(o); if (RA !== id) return; const bt = $('.rbot', rd); if (!bt) return; const L = $('[data-like]', bt), C = $('[data-cm]', bt), R = $('[data-rs]', bt);
    if (L) { L.classList.toggle('on', CNT.myLk.has(id)); $('span', L).textContent = fmtN(CNT.lk[id] || 0); } if (C) $('span', C).textContent = fmtN(CNT.cm[id] || 0); if (R) { R.classList.toggle('rsd', CNT.myRs.has(id)); $('span', R).textContent = fmtN(CNT.rs[id] || 0); } if (PHONE) paintNct(id); }).catch(() => {});
  $('.rbot [data-cm]', rd).onclick = () => $('#cmts').scrollIntoView({ behavior: 'smooth' });
  { const s2 = $('[data-sh2]', rd); if (s2) s2.onclick = () => share(id); }
  if (PHONE) { if (a.kind === 'post') paintNct(id); else wireEnd(a); }
  if ($('[data-gocm]', rd)) $('[data-gocm]', rd).onclick = () => { $('#cmts').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => { const t = $('#cmts textarea'); if (t) t.focus(); }, 500); };
  const bt = $('.bio .bt', rd); if (bt) bt.onclick = () => { const x = $('.bio .bx', rd), open = bt.getAttribute('aria-expanded') !== 'true'; x.style.height = (open ? 0 : x.scrollHeight) + 'px'; void x.offsetHeight; x.style.height = (open ? x.scrollHeight : 0) + 'px'; bt.setAttribute('aria-expanded', open); $('span', bt).textContent = open ? 'Close Bio' : 'Open Bio'; x.addEventListener('transitionend', function f() { if (open) x.style.height = 'auto'; x.removeEventListener('transitionend', f); }); };
  hydrate(body, a);
  $$('sup.fn', body).forEach(s => s.onclick = () => { const n = $('#fn' + s.dataset.fn, rd); if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'center' }); flash(n); } });
  // contents rail + hide-on-scroll top bar
  const hs = $$(':scope>h2,:scope>h3', body);
  $$('.toc [data-h]', rd).forEach(x => { if (x.tagName === 'A') x.onclick = () => { const h = hs[+x.dataset.h]; if (h) sc.scrollTo({ top: h.offsetTop - 80 + $('.rcol', rd).offsetTop, behavior: 'smooth' }); }; });
  let last = 0;
  sc.onscroll = () => {
    const y = sc.scrollTop; bar.classList.toggle('sh', y > 4); bar.classList.toggle('hide', y > last && y > 160); last = y;
    if (hs.length) { let cur = -1; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * .35) cur = i; }); $$('.toc [data-h]', rd).forEach(x => x.classList.toggle('on', +x.dataset.h === cur)); }
  };
  comments(a);
  const reveal = () => requestAnimationFrame(() => rd.classList.remove('rin'));
  if (at === 'c') {
    /* pictures above the comments load after the jump and push them down, so keep the comments at the top until she scrolls */
    let moved = false; const stop = () => { moved = true; }, again = () => { if (!moved && RA === id) jump('c', true); };
    ['touchstart', 'wheel', 'keydown'].forEach(t => sc.addEventListener(t, stop, { passive: true, once: true }));
    rd.addEventListener('load', again, true); [200, 500, 1000, 2000, 3500].forEach(t => setTimeout(again, t));
    setTimeout(() => rd.removeEventListener('load', again, true), 4000);
  }
  if (at != null) requestAnimationFrame(() => setTimeout(() => { const el = jump(at, true); reveal(); if (el) setTimeout(() => flash(el), 300); }, 60)); else { sc.scrollTop = 0; reveal(); }
}
/* phone: a note opens as Substack's Note page (her IMG_4748/4749): back + "Note", who and when, the words, the pictures in a swipe row,
   the four buttons, "N likes · N replies · N restacks", the replies, and "Leave a reply…" pinned at the bottom */
function notePage(a, at, needC) {
  const id = a.id, mine = a.uid === ME, d = document.createElement('div'); d.innerHTML = noteHtml(a);
  $$('[data-open]', d).forEach(x => { x.removeAttribute('data-open'); x.classList.remove('cl'); });
  const ib = (k, i, c) => '<button ' + k + (c ? ' class="' + c + '"' : '') + '>' + ic(i) + '<span></span></button>';
  rd.innerHTML = '<div class="rscroll nnp"><div class="nnbar"><button class="phbk" data-x aria-label="Back">' + ic('chl') + '</button><b>Note</b><span></span></div>' +
    '<div class="nncol"><div class="nnh"><a href="#@' + esc(nm(a.uid)) + '" data-x2>' + avs(a.uid, 40) + '</a><div class="nnw"><a class="nnn" href="#@' + esc(nm(a.uid)) + '" data-x2>' + esc(nm(a.uid)) + '</a><div class="nnd"><span>' + esc(shortD(a.published_at)) + '</span>' + (a.expires_at ? '<i>\u00b7</i><span class="pexp">' + ic('hour') + esc(expLbl(a.expires_at)) + '</span>' : '') + (mine ? '' : '<span class="nnfw" hidden><i>\u00b7</i><button class="nnf" data-rfol>Follow</button></span>') + '</div></div><button class="ib nnm" data-more aria-label="More">' + ic('more') + '</button></div>' +
    '<div class="nnb">' + d.innerHTML + '</div>' +
    '<div class="acts nnacts" data-id="' + id + '">' + ib('data-like', 'heart', CNT.myLk.has(id) ? 'on' : '') + ib('data-cm', 'msg') + ib('data-rs', 'restack', CNT.myRs.has(id) ? 'rsd' : '') + ib('data-sh', 'share') + '</div>' +
    '<div class="nct nnct" data-nct="' + id + '" hidden></div><div class="nnreps" id="cmts"></div></div></div>' +
    '<div class="nnin"><div class="nnto" hidden><span></span><button aria-label="Cancel reply">' + ic('x') + '</button></div><div class="nnrow">' + avs(ME, 34) + '<textarea rows="1" maxlength="4000" placeholder="Leave a reply\u2026"></textarea><button class="nnpost" disabled>Post</button></div></div>';
  $('[data-x]', rd).onclick = () => closeReader();
  $$('[data-x2]', rd).forEach(x => x.addEventListener('click', () => closeReader(true)));
  $('[data-more]', rd).onclick = e => { const it = [{ i: 'link', t: 'Copy link', fn: () => share(id) }]; if (mine) it.push('-', delItem(a)); menu(e.currentTarget, it); };
  { const L = $$('.nimgs img', rd); L.forEach((im, i) => im.onclick = e => { e.preventDefault(); e.stopPropagation(); photoBox(L.map(x => x.getAttribute('src')), i); }); }
  wireActs($('.nnacts', rd), id);
  $('.nnacts [data-cm]', rd).onclick = () => noteReplyTo(null);
  const fb = $('[data-rfol]', rd);
  if (fb) follows().then(F => { if (RA !== id) return; const paint = () => { fb.parentNode.hidden = F.has(a.uid); }; paint();
    fb.onclick = async () => { F.add(a.uid); paint(); const r = await sb.from('follows').insert({ followee: a.uid }); if (r.error) { F.delete(a.uid); paint(); toast('Couldn\u2019t save that'); } }; });
  const box = $('.nnin', rd), t = $('textarea', box), pb = $('.nnpost', box);
  const up = () => { pb.disabled = !t.value.trim(); t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight) + 'px'; };
  t.oninput = up;
  $('.nnto button', box).onclick = () => noteReplyTo(null, true);
  pb.onclick = async () => { const v = t.value.trim(); if (!v) return; pb.disabled = true; const r = await sb.from('article_comments').insert({ article_id: id, parent_id: box.dataset.pid ? +box.dataset.pid : null, body: v.slice(0, 4000) }); if (r.error) { toast('Couldn\u2019t post that'); pb.disabled = false; return; } t.value = ''; up(); t.blur(); noteReplyTo(null, true); await noteReplies(a); };
  paintNct(id);
  if (needC) counts([id]).then(o => { mergeC(o); if (RA === id) refreshActs(id); }).catch(() => {});
  noteReplies(a).then(() => { if (at === 'c' && RA === id) { const r = $('#cmts', rd); if (r) r.scrollIntoView({ block: 'start' }); } });
  $('.rscroll', rd).scrollTop = 0; requestAnimationFrame(() => rd.classList.remove('rin'));
}
function noteReplyTo(c, quiet) {
  const box = $('.nnin', rd); if (!box) return; const to = $('.nnto', box), t = $('textarea', box);
  if (c) { box.dataset.pid = c.id; to.hidden = false; $('span', to).textContent = 'Replying to ' + nm(c.uid); t.placeholder = 'Write a reply\u2026'; }
  else { delete box.dataset.pid; to.hidden = true; t.placeholder = 'Leave a reply\u2026'; }
  if (!quiet) setTimeout(() => t.focus(), 30);
}
async function noteReplies(a) {
  const box = $('#cmts', rd); if (!box) return; const id = a.id;
  const r = await sb.from('article_comments').select('id,uid,parent_id,body,created_at').eq('article_id', id).order('created_at');
  const L = r.data || [], ids = L.map(c => c.id);
  const miss = [...new Set(L.map(c => c.uid))].filter(u => !P[u]);
  if (miss.length) { const q = await sb.from('profiles').select('*').in('id', miss); (q.data || []).forEach(p => { P[p.id] = Object.assign(P[p.id] || {}, p); }); }
  const lk = ids.length ? (await sb.from('article_comment_likes').select('comment_id,uid').in('comment_id', ids)).data || [] : [];
  if (RA !== id || !box.isConnected) return;
  const n = {}, my = new Set(); lk.forEach(x => { n[x.comment_id] = (n[x.comment_id] || 0) + 1; if (x.uid === ME) my.add(x.comment_id); });
  CNT.cm[id] = L.length; refreshActs(id);
  const byId = {}; L.forEach(c => byId[c.id] = c);
  const top = c => { let x = c, g = 0; while (x.parent_id && byId[x.parent_id] && g++ < 30) x = byId[x.parent_id]; return x; };
  const tops = L.filter(c => !c.parent_id || !byId[c.parent_id]);
  const one = (c, kid) => '<div class="nnr' + (kid ? ' kid' : '') + '" data-c="' + c.id + '"><a href="#@' + esc(nm(c.uid)) + '" data-x2>' + avs(c.uid, kid ? 32 : 40) + '</a><div class="nnrb"><div class="nnrh"><a class="nnn" href="#@' + esc(nm(c.uid)) + '" data-x2>' + esc(nm(c.uid)) + '</a>' + (c.uid === a.uid ? '<span class="wtag">Author</span>' : '') + '<span class="sp"></span>' + (c.uid === ME || mineA ? '<button class="ib nnm" data-cmore aria-label="More">' + ic('more') + '</button>' : '') + '</div><div class="nnd"><span>' + esc(shortD(c.created_at)) + '</span></div>' +
    (kid && c.parent_id && byId[c.parent_id] && byId[c.parent_id].parent_id ? '<div class="nnrto">Replying to ' + esc(nm(byId[c.parent_id].uid)) + '</div>' : '') +
    '<div class="nnrt">' + esc(c.body) + '</div><div class="nnra"><button data-cl class="' + (my.has(c.id) ? 'on' : '') + '">' + ic('heart') + '<span>' + (n[c.id] || '') + '</span></button><button data-rp aria-label="Reply">' + ic('msg') + '</button></div></div></div>';
  const mineA = a.uid === ME;
  box.innerHTML = L.length ? tops.map(c => one(c) + L.filter(k => k !== c && k.parent_id && top(k) === c).map(k => one(k, 1)).join('')).join('') : '';
  $$('[data-x2]', box).forEach(x => x.addEventListener('click', () => closeReader(true)));
  $$('.nnr', box).forEach(el => { const cid = +el.dataset.c, c = byId[cid];
    $('[data-rp]', el).onclick = () => noteReplyTo(c);
    $('[data-cl]', el).onclick = async e => { const b = e.currentTarget, on = my.has(cid); on ? my.delete(cid) : my.add(cid); n[cid] = (n[cid] || 0) + (on ? -1 : 1); b.classList.toggle('on', !on); $('span', b).textContent = n[cid] || ''; const r2 = on ? await sb.from('article_comment_likes').delete().eq('comment_id', cid).eq('uid', ME) : await sb.from('article_comment_likes').insert({ comment_id: cid }); if (r2.error) toast('Couldn\u2019t save that'); };
    const m = $('[data-cmore]', el); if (m) m.onclick = e => menu(e.currentTarget, [{ i: 'trash', t: 'Delete reply', fn: async () => { const r2 = await sb.from('article_comments').delete().eq('id', cid); if (r2.error) toast('Couldn\u2019t delete'); noteReplies(a); } }]);
  });
}
function pubOf(u) { const p = P[u] || {}, t = (p.theme && typeof p.theme === 'object' ? p.theme : {}), b = t.blog || {}; return { n: (b.sn || '').trim() || nm(u), av: b.av && mediaOK(b.av) ? b.av : p.avatar, bio: String(b.bio || p.bio || '').replace(/<[^>]+>/g, '').trim() }; }
function endHtml(a) {
  const id = a.id, pb = pubOf(a.uid), mine = a.uid === ME;
  const lk = CNT.lk[id] || 0, rs = CNT.rs[id] || 0;
  return '<div class="rend">' +
    '<div class="rlk" data-rlk="' + id + '"' + (lk || rs ? '' : ' hidden') + '><span class="rfaces"></span><span class="rlkt">' + fmtN(lk) + ' like' + (lk === 1 ? '' : 's') + (rs ? ' \u00b7 ' + fmtN(rs) + ' restack' + (rs === 1 ? '' : 's') : '') + '</span></div>' +
    '</div>';
}
async function wireEnd(a) {
  const id = a.id, box = $('[data-rlk="' + id + '"]', rd), fb = $('[data-rfol]', rd);
  if (fb) { const F = await follows(); const paint = () => { fb.textContent = F.has(a.uid) ? 'Following' : 'Follow'; fb.classList.toggle('on', F.has(a.uid)); }; paint();
    fb.onclick = async () => { const on = F.has(a.uid); on ? F.delete(a.uid) : F.add(a.uid); paint(); const r = on ? await sb.from('follows').delete().eq('followee', a.uid) : await sb.from('follows').insert({ followee: a.uid }); if (r.error) { on ? F.add(a.uid) : F.delete(a.uid); paint(); toast('Couldn\u2019t save that'); } }; }
  if (!box) return;
  const r = await sb.from('article_likes').select('uid,created_at').eq('article_id', id).order('created_at', { ascending: false }).limit(4);
  if (RA !== id) return;
  FACES[id] = (r.data || []).map(x => x.uid); paintFaces(id);
}
/* the faces + "N likes" line follows your own like right away (you show up when you like, you're gone when you unlike) */
const FACES = {};
function paintFaces(id) { const box = rd && $('[data-rlk="' + id + '"]', rd); if (!box || !FACES[id]) return;
  let L = FACES[id].filter(u => u !== ME && P[u]); if (CNT.myLk.has(id)) L.unshift(ME); L = L.slice(0, 4);
  $('.rfaces', box).innerHTML = L.map(u => avs(u, 32)).join('');
  const lk = CNT.lk[id] || 0, rs = CNT.rs[id] || 0; box.hidden = !(lk || rs);
  $('.rlkt', box).textContent = fmtN(lk) + ' like' + (lk === 1 ? '' : 's') + (rs ? ' \u00b7 ' + fmtN(rs) + ' restack' + (rs === 1 ? '' : 's') : ''); }
function paintNct(id) { const e = $('[data-nct="' + id + '"]', rd); if (!e) return; const pl = (n, w, ws) => fmtN(n) + ' ' + (n === 1 ? w : ws), lk = CNT.lk[id] || 0, cm = CNT.cm[id] || 0, rs = CNT.rs[id] || 0;
  const L = [lk ? pl(lk, 'like', 'likes') : '', cm ? pl(cm, 'reply', 'replies') : '', rs ? pl(rs, 'restack', 'restacks') : ''].filter(Boolean); e.hidden = !L.length; e.innerHTML = L.map(x => '<span>' + esc(x) + '</span>').join('<i>\u00b7</i>'); }
function bioHtml(a, left) {
  const p = P[a.uid] || {}, bio = String(p.bio || '').replace(/<[^>]+>/g, '').trim();
  if (left) return '<div class="bio bleft"><div class="blrow">' + avs(a.uid, 64, 'av bpic') + '<div class="blc"><a class="bname" href="#@' + esc(nm(a.uid)) + '">' + esc(nm(a.uid)) + '</a><button class="bt" aria-expanded="false"><span>Open Bio</span><i>+</i></button></div></div><div class="bx"><div>' + (bio ? '<p>' + esc(bio) + '</p>' : '') + '<p><a href="#@' + esc(nm(a.uid)) + '">See all of ' + esc(nm(a.uid)) + '\u2019s writing</a></p></div></div></div>';
  return '<div class="bio">' + avs(a.uid, 100, 'av bpic') + '<a class="bname" href="#@' + esc(nm(a.uid)) + '">' + esc(nm(a.uid)) + '</a><div class="bx"><div>' + (bio ? '<p>' + esc(bio) + '</p>' : '') + '<p><a href="#@' + esc(nm(a.uid)) + '">See all of ' + esc(nm(a.uid)) + '\u2019s writing</a></p></div></div><button class="bt" aria-expanded="false"><span>Open Bio</span><i>+</i></button></div>';
}
function jump(at, quiet) {
  const el = at === 'c' ? $('#cmts', rd) : $('.abody [data-bi="' + at + '"]', rd), sc = $('.rscroll', rd); if (!el || !sc) return null;
  const bar = $('.rbar', rd), off = at === 'c' ? (bar ? bar.offsetHeight + 8 : 60) : 120;
  const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - off;
  sc.scrollTop = Math.max(0, top); if (at === 'c') return null; if (!quiet) flash(el); return el;
}
function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2300); }
function closeReader(silent) {
  if (SOLO) { try { window.parent.postMessage({ t: 'artClose' }, location.origin); } catch (e) {} return; }
  if (rd.hidden || rd.classList.contains('rout')) return; RA = null; document.body.style.overflow = '';
  const done = () => { if (RA !== null) return; rd.hidden = true; rd.innerHTML = ''; rd.classList.remove('rout', 'rin'); };
  if (silent || INAWAY) { done(); if (window.__dk) window.__dk(); } else { rd.classList.remove('rin'); rd.classList.add('rout'); setTimeout(done, 230); }
  if (!silent) { if (INAWAY) navBack(); else location.hash = BASE; }
}

/* audio cards, video, polls inside the article */
function hydrate(body, a) {
  $$('figure.aud', body).forEach(f => {
    const src = f.dataset.src; if (!src) { f.remove(); return; }
    const t = f.dataset.title || 'Audio', au = new Audio(); au.preload = 'metadata'; au.src = src;
    f.innerHTML = '<button class="ap">' + ic('play') + '</button><div class="ai"><div class="an">' + esc(t) + '</div><div class="abar"><i></i></div><div class="at"><span>0:00</span><span>--:--</span></div></div>';
    const pb = $('.ap', f), bar = $('.abar', f), fill = $('.abar i', f), ts = $$('.at span', f);
    pb.onclick = () => { if (au.paused) { stopOthers(au); au.play(); } else au.pause(); };
    au.onplay = () => pb.innerHTML = ic('pause'); au.onpause = () => pb.innerHTML = ic('play');
    au.onloadedmetadata = () => ts[1].textContent = tm(au.duration);
    au.ontimeupdate = () => { fill.style.width = (au.currentTime / (au.duration || 1) * 100) + '%'; ts[0].textContent = tm(au.currentTime); };
    bar.onclick = e => { const r = bar.getBoundingClientRect(); if (au.duration) au.currentTime = (e.clientX - r.left) / r.width * au.duration; };
    AUDS.push(au);
  });
  $$('video', body).forEach(v => { v.controls = true; v.playsInline = true; v.preload = 'metadata'; if (!v.getAttribute('src')) { const s = v.dataset.src; if (s) v.src = s; else v.remove(); } });
  const polls = $$('.poll', body);
  if (polls.length) sb.from('article_votes').select('poll,uid,choice').eq('article_id', a.id).then(r => {
    const V = r.data || [];
    polls.forEach(p => {
      let opts = []; try { opts = JSON.parse(p.dataset.o || '[]'); } catch (e) {}
      const pid = p.dataset.poll || 'p', q = p.dataset.q || '';
      const draw = () => {
        const vs = V.filter(v => v.poll === pid), mine = vs.find(v => v.uid === ME), tot = vs.length;
        p.innerHTML = '<div class="pq">' + esc(q) + '</div>' + opts.map((o, i) => { const n = vs.filter(v => v.choice === i).length, pc = tot ? Math.round(n / tot * 100) : 0; return '<button class="po' + (mine && mine.choice === i ? ' me' : '') + '" data-c="' + i + '"><i style="width:' + (mine ? pc : 0) + '%"></i><span><b style="font-weight:inherit">' + esc(o) + '</b>' + (mine ? '<em style="font-style:normal">' + pc + '%</em>' : '') + '</span></button>'; }).join('') + '<small>' + tot + ' vote' + (tot === 1 ? '' : 's') + (mine ? ' · tap another to change' : '') + '</small>';
        $$('.po', p).forEach(bn => bn.onclick = async () => {
          const c = +bn.dataset.c; const i = V.findIndex(v => v.poll === pid && v.uid === ME);
          if (i >= 0) V[i].choice = c; else V.push({ poll: pid, uid: ME, choice: c }); draw();
          const r2 = await sb.from('article_votes').upsert({ article_id: a.id, poll: pid, choice: c }, { onConflict: 'article_id,poll,uid' });
          if (r2.error) toast('Couldn’t save your vote');
        });
      };
      draw();
    });
  });
}
const AUDS = [];
const tm = s => !isFinite(s) ? '--:--' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function stopOthers(keep) { AUDS.forEach(x => { if (x !== keep && !x.paused) x.pause(); }); if (FP && FP !== keep && !FP.paused) FP.pause(); }

/* floating player (voiceovers), like Substack's bottom-right one */
let FP = null;
function playFloat(src, title, who, pic) {
  const box = $('#aplayer');
  if (!FP) FP = new Audio();
  if (FP.src !== src) { FP.src = src; }
  stopOthers(FP); FP.play();
  box.hidden = false;
  box.innerHTML = '<div class="r1">' + (pic ? '<img src="' + esc(pic) + '" alt="">' : '') + '<div class="tx"><b>' + esc(title || 'Voiceover') + '</b><small>' + esc(who || '') + '</small></div><button data-r title="Speed">1×</button><button data-b title="Back 15s">' + ic('back') + '</button><button class="pp" data-p>' + ic('pause') + '</button><button data-f title="Forward 15s">' + ic('fwd') + '</button><button data-c title="Close">' + ic('x') + '</button></div><div class="r2"><span data-t0>0:00</span><div class="bar"><i></i></div><span data-t1>--:--</span></div>';
  const pp = $('[data-p]', box), fill = $('.bar i', box), rates = [1, 1.25, 1.5, 2, .75];
  pp.onclick = () => FP.paused ? FP.play() : FP.pause();
  FP.onplay = () => pp.innerHTML = ic('pause'); FP.onpause = () => pp.innerHTML = ic('play');
  FP.ontimeupdate = () => { fill.style.width = (FP.currentTime / (FP.duration || 1) * 100) + '%'; $('[data-t0]', box).textContent = tm(FP.currentTime); $('[data-t1]', box).textContent = tm(FP.duration); };
  $('[data-b]', box).onclick = () => FP.currentTime = Math.max(0, FP.currentTime - 15);
  $('[data-f]', box).onclick = () => FP.currentTime = Math.min(FP.duration || 0, FP.currentTime + 15);
  $('[data-r]', box).onclick = e => { const i = (rates.indexOf(FP.playbackRate) + 1) % rates.length; FP.playbackRate = rates[i]; e.currentTarget.textContent = rates[i] + '×'; };
  $('[data-c]', box).onclick = () => { FP.pause(); box.hidden = true; };
  $('.bar', box).onclick = e => { const r = e.currentTarget.getBoundingClientRect(); if (FP.duration) FP.currentTime = (e.clientX - r.left) / r.width * FP.duration; };
}

/* ---------- comments ---------- */
let CSORT = 'top';
async function comments(a) {
  const box = $('#cmts'); if (!box) return;
  if (box.dataset.aid !== String(a.id)) box.innerHTML = '<div class="empty">Loading comments…</div>';
  const r = await sb.from('article_comments').select('id,uid,parent_id,body,created_at').eq('article_id', a.id).order('created_at');
  const L = r.data || []; const ids = L.map(c => c.id);
  const lk = ids.length ? (await sb.from('article_comment_likes').select('comment_id,uid').in('comment_id', ids)).data || [] : [];
  const n = {}, mine = new Set(), byW = new Set();
  lk.forEach(x => { n[x.comment_id] = (n[x.comment_id] || 0) + 1; if (x.uid === ME) mine.add(x.comment_id); if (x.uid === a.uid) byW.add(x.comment_id); });
  CNT.cm[a.id] = L.length; refreshActs(a.id);
  const kids = {}; L.forEach(c => { (kids[c.parent_id || 0] = kids[c.parent_id || 0] || []).push(c); });
  const sortL = l => { const x = l.slice(); if (CSORT === 'new') x.sort((p, q) => new Date(q.created_at) - new Date(p.created_at)); else if (CSORT === 'top') x.sort((p, q) => (n[q.id] || 0) - (n[p.id] || 0) || new Date(p.created_at) - new Date(q.created_at)); return x; };
  const one = c => '<div class="cm" data-c="' + c.id + '">' + avs(c.uid, 36) + '<div class="cb"><div class="cn"><a href="#@' + esc(nm(c.uid)) + '">' + esc(nm(c.uid)) + '</a>' + (c.uid === a.uid ? '<span class="wtag">Writer</span>' : '') + '<small>' + ago(c.created_at) + '</small>' + (byW.has(c.id) && c.uid !== a.uid ? '<span class="lw">' + avs(a.uid, 14, '') + 'Liked by ' + esc(nm(a.uid)) + '</span>' : '') + '</div><div class="ct">' + esc(c.body) + '</div><div class="ca"><button data-cl class="' + (mine.has(c.id) ? 'on' : '') + '">' + ic('heart') + '<span>' + (n[c.id] || '') + '</span></button><button data-rp>' + ic('msg') + 'Reply</button>' + (c.uid === ME || a.uid === ME ? '<button data-del>' + ic('trash') + '</button>' : '') + '</div>' + ((kids[c.id] || []).length ? '<div class="kids">' + sortL(kids[c.id]).map(one).join('') + '</div>' : '') + '</div></div>';
  box.innerHTML = '<div class="ch"><h3>' + L.length + (PHONE ? ' comment' : ' Comment') + (L.length === 1 ? '' : 's') + '</h3>' + (PHONE ? '<label class="csort">' + ic('sort') : '') + '<select aria-label="Sort"><option value="top">Top</option><option value="new">Newest</option><option value="old">Oldest</option></select>' + (PHONE ? '</label>' : '') + '</div>' + form(null) + sortL(kids[0] || []).map(one).join('');
  $('select', box).value = CSORT; $('select', box).onchange = e => { CSORT = e.target.value; comments(a); };
  box.dataset.aid = String(a.id);
  wireForm($('.cform', box), a, null);
  $$('.cm', box).forEach(el => {
    const id = +el.dataset.c, cb = $(':scope>.cb', el);
    $(':scope>.ca [data-cl]', cb).onclick = async e => { const b = e.currentTarget, on = mine.has(id); on ? mine.delete(id) : mine.add(id); n[id] = (n[id] || 0) + (on ? -1 : 1); b.classList.toggle('on', !on); $('span', b).textContent = n[id] || ''; const r2 = on ? await sb.from('article_comment_likes').delete().eq('comment_id', id).eq('uid', ME) : await sb.from('article_comment_likes').insert({ comment_id: id }); if (r2.error) toast('Couldn’t save that'); else if (a.uid === ME) comments(a); };
    $(':scope>.ca [data-rp]', cb).onclick = () => { const ex = $(':scope>.cform', cb); if (ex) { ex.remove(); return; } $(':scope>.ca', cb).insertAdjacentHTML('afterend', form(id)); const f = $(':scope>.cform', cb); wireForm(f, a, id); $('textarea', f).focus(); };
    const del = $(':scope>.ca [data-del]', cb); if (del) del.onclick = async () => { if (del.dataset.sure !== '1') { del.dataset.sure = '1'; del.innerHTML = ic('trash') + 'Delete?'; return; } const r2 = await sb.from('article_comments').delete().eq('id', id); if (r2.error) toast('Couldn’t delete'); comments(a); };
  });
}
const form = pid => '<div class="cform"' + (pid ? ' style="margin:12px 0 4px"' : '') + '>' + avs(ME, pid ? 28 : 36) + '<div class="cin"><textarea rows="' + (pid ? 2 : 1) + '" placeholder="' + (pid ? 'Write a reply…' : PHONE ? 'Leave a comment' : 'Write a comment…') + '"></textarea><button class="btn sm" disabled style="opacity:.5">Post</button></div></div>';
function wireForm(f, a, pid) {
  const t = $('textarea', f), b = $('button', f);
  const up = () => { const ok = t.value.trim().length > 0; b.disabled = !ok; b.style.opacity = ok ? '' : '.5'; t.style.height = 'auto'; t.style.height = Math.min(240, t.scrollHeight + 2) + 'px'; };
  t.oninput = up;
  t.onkeydown = e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) b.click(); };
  b.onclick = async () => { const v = t.value.trim(); if (!v) return; b.disabled = true; const r = await sb.from('article_comments').insert({ article_id: a.id, parent_id: pid, body: v.slice(0, 4000) }); if (r.error) { toast('Couldn’t post that'); b.disabled = false; return; } comments(a); };
}

/* ---------- + : write a post or an article ---------- */
document.addEventListener('click', e => { const n = e.target.closest('#nav a.new'); if (!n) return; e.preventDefault(); e.stopPropagation(); if (PHONE) { openComposer(); return; } menu(n, [{ i: 'edit', t: 'Post', fn: () => openPostBox() }, { i: 'file', t: 'Article', fn: () => go('new') }]); }, true);
function openPostBox() {
  if (PHONE) { openComposer(); return; }
  closeMenu(); let ov = $('#pbox'); if (ov) ov.remove();
  ov = document.createElement('div'); ov.id = 'pbox';
  ov.innerHTML = '<div class="pbw"><div class="pbh"><button class="ib" data-x title="Close">' + ic('x') + '</button><b>New post</b><span></span></div><div class="pbb">' + avs(ME, 40) + '<div class="pbt" contenteditable="true" data-ph="What’s on your mind?"></div></div><div class="pbi"></div><div class="pbf"><button class="ib" data-img title="Add pictures"><svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg></button><span class="sp"></span><button class="btn" data-post disabled>Post</button></div></div>';
  document.body.appendChild(ov);
  const t = $('.pbt', ov), pb = $('[data-post]', ov), box = $('.pbi', ov), imgs = [];
  const ok = () => { pb.disabled = !(t.innerText.trim() || imgs.length) || !!box.querySelector('.up'); };
  t.oninput = ok; t.addEventListener('paste', e => { const tx = e.clipboardData.getData('text/plain'); if (tx && !e.clipboardData.files.length) { e.preventDefault(); document.execCommand('insertText', false, tx); } });
  const close = () => ov.remove();
  $('[data-x]', ov).onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
  $('[data-img]', ov).onclick = () => { if (imgs.length >= 10) { toast('Up to 10 pictures'); return; } const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.onchange = async () => { for (const f of [...i.files].slice(0, 10 - imgs.length)) { const d = document.createElement('div'); d.className = 'up'; d.textContent = '…'; box.appendChild(d); ok(); try { const u = await window.edUpload(f); imgs.push(u); d.className = ''; d.innerHTML = '<img src="' + esc(u) + '" alt=""><button title="Remove">×</button>'; $('button', d).onclick = () => { imgs.splice(imgs.indexOf(u), 1); d.remove(); ok(); }; } catch (er) { d.remove(); toast('Upload failed'); } ok(); } }; i.click(); };
  pb.onclick = async () => {
    pb.disabled = true; pb.textContent = 'Posting…';
    const paras = t.innerText.replace(/\r/g, '').split(/\n{2,}/).map(x => x.trim()).filter(Boolean).map(x => '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>').join('');
    const html = clean(paras + imgs.map(u => '<figure><img src="' + esc(u) + '" alt=""></figure>').join(''));
    const words = t.innerText.trim().split(/\s+/).filter(Boolean).length, now = new Date().toISOString();
    const r = await sb.from('articles').insert({ kind: 'post', status: 'live', title: '', subtitle: '', body: { html }, words, published_at: now, updated_at: now }).select('id').single();
    if (r.error) { toast('Couldn’t post that'); pb.disabled = false; pb.textContent = 'Post'; return; }
    close(); toast('Posted'); main.dataset.v = ''; if ((location.hash.slice(1) || 'home') === 'home') route(); else setH('home');
  };
  setTimeout(() => t.focus(), 30);
}

/* ---------- phone Read tab: copied from her Substack phone photos (IMG_4395-4416, 4566, 4567) ---------- */
let FEED = 'you', FOL = null;
async function follows() { if (FOL) return FOL; const r = await sb.from('follows').select('followee').eq('follower', ME); FOL = new Set((r.data || []).map(x => x.followee)); return FOL; }
function phTop(k, t) {
  const pill = '<div class="phpill"><a href="#search" aria-label="Search">' + ic('search') + '</a><a href="#me" aria-label="Your profile">' + avs(ME, 30) + '</a></div>';
  if (k === 'feed') return '<div class="phtop"><button class="phlogo" data-feed aria-label="For you or Following"><svg class="bmk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14v2.6H5zM5 7.9h14v2.6H5zM5 12.3h14v8.6l-7-3.9-7 3.9z"/></svg></button><span class="sp"></span>' + pill + '</div>';
  if (k === 'back') return '<div class="phtop"><button class="phbk" data-bk aria-label="Back">' + ic('chl') + '</button><span class="sp"></span>' + pill + '</div>';
  return '<div class="phtop"><h1 class="pht">' + esc(t) + '</h1><span class="sp"></span>' + pill + '</div>';
}
function phWire() {
  const b = $('[data-feed]', main);
  if (b) b.onclick = e => {
    e.stopPropagation(); let d = $('.phdd'); if (d) { d.remove(); return; }
    d = document.createElement('div'); d.className = 'phdd';
    d.innerHTML = [['you', 'For you'], ['fol', 'Following']].map(([k, l]) => '<button data-k="' + k + '">' + (FEED === k ? ic('check') : '<i></i>') + '<span>' + l + '</span></button>').join('');
    document.body.appendChild(d);
    const off = ev => { if (!d.contains(ev.target)) { d.remove(); document.removeEventListener('click', off, true); } };
    setTimeout(() => document.addEventListener('click', off, true), 0);
    $$('button', d).forEach(x => x.onclick = () => { d.remove(); document.removeEventListener('click', off, true); if (FEED !== x.dataset.k) { FEED = x.dataset.k; main.dataset.v = ''; route(); } });
  };
  const bk = $('[data-bk]', main); if (bk) bk.onclick = () => navBack();
}
/* the 3 dots on a post: bottom sheet like her IMG_4414 (Options / "x's note" / X) */
function sheetMenu(items, o) {
  closeMenu(); const w = document.createElement('div'); w.className = 'psheet';
  w.innerHTML = '<div class="psb"><i class="grab"></i><div class="psh"><div><b>' + esc(o.t) + '</b><small>' + esc(o.s || '') + '</small></div><button class="psx" aria-label="Close">' + ic('x') + '</button></div>' +
    items.map((it, i) => it === '-' ? '<hr>' : '<button data-k="' + i + '" class="' + (it.red ? 'red' : '') + '">' + ic(it.i) + '<span>' + esc(it.t) + '</span></button>').join('') + '</div>';
  document.body.appendChild(w); MENU = w; requestAnimationFrame(() => w.classList.add('on'));
  w.onclick = e => { if (e.target === w) closeMenu(); }; $('.psx', w).onclick = () => closeMenu();
  $$('button[data-k]', w).forEach(b => b.onclick = () => { const it = items[+b.dataset.k]; if (it.keep) { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; $('span', b).textContent = 'Tap again to delete for good'; return; } } closeMenu(); it.fn(b); });
}
/* note drafts: kept on this phone (Substack keeps note drafts too); article drafts are the real ones from the editor */
const ndKey = () => 'art.nd.' + ME;
const ndGet = () => { try { return JSON.parse(localStorage.getItem(ndKey()) || '[]'); } catch (e) { return []; } };
const ndSet = l => { try { localStorage.setItem(ndKey(), JSON.stringify(l.slice(0, 30))); } catch (e) {} };
const edDate = t => 'Edited ' + new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' at ' + new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
/* the post box, copied from IMG_4567 / IMG_4407 in the light look: Cancel and Drafts on top, you, "What's on your mind?", picture + camera, Write an article / Record above the keyboard */
function openComposer(from) {
  closeMenu(); let ov = $('#pcm'); if (ov) ov.remove();
  ov = document.createElement('div'); ov.id = 'pcm';
  ov.innerHTML = '<div class="pct"><button class="pcp" data-x>Cancel</button><span class="sp"></span><button class="pcp" data-dr>Drafts</button><button class="pcp go" data-post hidden>Post</button></div>' +
    '<div class="pcu">' + avs(ME, 32) + '<b>' + esc(nm(ME)) + '</b></div><textarea class="pctx" placeholder="What’s on your mind?" rows="1"></textarea><div class="pci"></div>' +
    '<div class="pcr"><button data-gal aria-label="Pictures">' + ic('gal') + '</button><button data-cam aria-label="Camera">' + ic('cam') + '</button><button data-exp class="pcexp" aria-label="Keep or disappear">' + ic('hour') + '<span></span></button></div>' +
    '<div class="pctl"><button data-art>' + ic('doc') + '<b>Write an article</b></button><button data-rec>' + ic('vid') + '<b>Record</b></button></div>';
  document.body.appendChild(ov);
  const t = $('.pctx', ov), pb = $('[data-post]', ov), dr = $('[data-dr]', ov), box = $('.pci', ov), imgs = [];
  let did = from && from.id || null, posted = false, exp = from && from.exp || 0;
  const EXPL = { 0: 'Keeps forever', 1: 'Disappears after 1 day', 7: 'Disappears after 1 week' };
  const expDraw = () => { const b = $('[data-exp]', ov); b.classList.toggle('on', !!exp); $('span', b).textContent = exp ? EXPL[exp] : ''; };
  /* saves itself while you type or add pictures (not only on Cancel), so leaving the box any way keeps the draft */
  const autosave = () => { clearTimeout(autosave.t); autosave.t = setTimeout(() => { if (posted) return; const has = t.value.trim() || imgs.length; did = did || Date.now(); const l = ndGet().filter(x => x.id !== did); if (has) l.unshift({ id: did, text: t.value, imgs: imgs.slice(), exp, t: Date.now() }); ndSet(l); }, 600); };
  if (from) { t.value = from.text || ''; (from.imgs || []).forEach(u => addThumb(u)); }
  function addThumb(u) { imgs.push(u); const d = document.createElement('div'); d.innerHTML = '<img src="' + esc(u) + '" alt=""><button aria-label="Remove">×</button>'; box.appendChild(d); $('button', d).onclick = () => { imgs.splice(imgs.indexOf(u), 1); d.remove(); ok(); autosave(); }; if (typeof autosave === 'function' && !addThumb.init) autosave(); }
  const ok = () => { const has = !!(t.value.trim() || imgs.length); pb.hidden = !has; dr.hidden = has; pb.disabled = !!box.querySelector('.up'); t.style.height = 'auto'; t.style.height = Math.min(innerHeight * .4, t.scrollHeight) + 'px'; };
  t.oninput = () => { ok(); autosave(); }; ok();
  const vv = window.visualViewport, place = () => { const tl = $('.pctl', ov); if (!tl) return; const kb = vv ? Math.max(0, innerHeight - vv.height - vv.offsetTop) : 0; tl.style.bottom = (kb ? kb + 8 : 0) + 'px'; tl.classList.toggle('kb', !!kb); };
  if (vv) { vv.addEventListener('resize', place); vv.addEventListener('scroll', place); } place();
  const close = () => { if (vv) { vv.removeEventListener('resize', place); vv.removeEventListener('scroll', place); } ov.classList.remove('on'); setTimeout(() => ov.remove(), 250); };
  $('[data-x]', ov).onclick = () => {
    const has = t.value.trim() || imgs.length, l = ndGet().filter(x => x.id !== did);
    clearTimeout(autosave.t); if (has) { l.unshift({ id: did || Date.now(), text: t.value, imgs: imgs.slice(), exp, t: Date.now() }); toast('Saved to Drafts'); }
    ndSet(l); close();
  };
  dr.onclick = () => openDrafts(d => { close(); setTimeout(() => openComposer(d), 260); });
  const pick = cap => { if (imgs.length >= 10) { toast('Up to 10 pictures'); return; } const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; if (cap) i.capture = 'environment'; else i.multiple = true; i.onchange = async () => { for (const f of [...i.files].slice(0, 10 - imgs.length)) { const d = document.createElement('div'); d.className = 'up'; d.textContent = '…'; box.appendChild(d); ok(); try { const u = await window.edUpload(f); d.remove(); addThumb(u); } catch (er) { d.remove(); toast('Upload failed'); } ok(); } }; i.click(); };
  expDraw(); $('[data-exp]', ov).onclick = () => sheetMenu([0, 1, 7].map(d => ({ i: d === exp ? 'check' : 'hour', t: EXPL[d], fn: () => { exp = d; expDraw(); autosave(); } })), { t: 'Keep this post?', s: 'Pick how long it stays up' });
  $('[data-gal]', ov).onclick = () => pick(false);
  $('[data-cam]', ov).onclick = () => pick(true);
  $('[data-art]', ov).onclick = () => { close(); go('new'); };
  $('[data-rec]', ov).onclick = () => openRecord(() => close());
  pb.onclick = async () => {
    pb.disabled = true; pb.textContent = 'Posting…';
    const r = await postNote(t.value, imgs.map(u => '<figure><img src="' + esc(u) + '" alt=""></figure>').join(''), exp);
    if (!r) { pb.disabled = false; pb.textContent = 'Post'; return; }
    posted = true; clearTimeout(autosave.t); if (did) ndSet(ndGet().filter(x => x.id !== did));
    close();
  };
  requestAnimationFrame(() => ov.classList.add('on')); setTimeout(() => t.focus(), 60);
}
async function postNote(text, extra, exp) {
  const paras = String(text || '').replace(/\r/g, '').split(/\n{2,}/).map(x => x.trim()).filter(Boolean).map(x => '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>').join('');
  const html = clean(paras + (extra || '')), words = String(text || '').trim().split(/\s+/).filter(Boolean).length, now = new Date().toISOString();
  const r = await sb.from('articles').insert({ kind: 'post', status: 'live', title: '', subtitle: '', body: { html }, words, published_at: now, updated_at: now, expires_at: exp ? new Date(Date.now() + exp * 864e5).toISOString() : null }).select('id').single();
  if (r.error) { toast('Couldn’t post that'); return false; }
  toast('Posted'); main.dataset.v = ''; if ((location.hash.slice(1) || 'home') === 'home') route(); else setH('home');
  return true;
}
/* Drafts sheet, copied from IMG_4408 / IMG_4409: Cancel, Drafts, Notes / Articles */
async function openDrafts(useNote) {
  let w = $('#pdr'); if (w) w.remove(); w = document.createElement('div'); w.id = 'pdr';
  w.innerHTML = '<div class="pdb"><div class="pdh"><button class="pcp" data-x>Cancel</button><b>Drafts</b><span></span></div><div class="pseg"><button data-t="n" class="on">Notes</button><button data-t="a">Articles</button></div><div class="pdl"></div></div>';
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
  const close = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 260); };
  $('[data-x]', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
  const r = await sb.from('articles').select('id,title,updated_at,status,kind').eq('uid', ME).neq('status', 'live').neq('kind', 'post').order('updated_at', { ascending: false }).limit(100);
  const AD = r.data || [];
  const row = (k, id, title, t, empty) => '<div class="pdi" data-k="' + k + '" data-id="' + id + '"><span class="pdic">' + ic('doc') + '</span><div class="pdt"><b class="' + (empty ? 'em' : '') + '">' + esc(title) + '</b><small>' + ic('clock') + esc(edDate(t)) + '</small></div><button class="pdm" aria-label="More">' + ic('more') + '</button></div>';
  const draw = k => {
    $$('.pseg button', w).forEach(b => b.classList.toggle('on', b.dataset.t === k));
    const l = $('.pdl', w), N = ndGet();
    if (k === 'n') l.innerHTML = N.length ? '<div class="pdc">' + N.map(d => row('n', d.id, (d.text || '').trim().split('\n')[0].slice(0, 60) || 'Empty Draft', d.t, !(d.text || '').trim())).join('') + '</div>' : '<div class="pde">' + ic('doc') + '<b>No note drafts</b><span>Your note drafts will appear here</span></div>';
    else l.innerHTML = AD.length ? '<div class="pdc">' + AD.map(a => row('a', a.id, a.title || 'Empty Draft', a.updated_at, !a.title)).join('') + '</div>' : '<div class="pde">' + ic('doc') + '<b>No article drafts</b><span>Your article drafts will appear here</span></div>';
    $$('.pdi', l).forEach(e => {
      e.onclick = ev => { if (ev.target.closest('.pdm')) return; if (e.dataset.k === 'a') { close(); const c = $('#pcm'); if (c) c.remove(); go('e-' + e.dataset.id); } else { const d = N.find(x => String(x.id) === e.dataset.id); if (d) { close(); useNote(d); } } };
      $('.pdm', e).onclick = ev => { ev.stopPropagation(); sheetMenu([{ i: 'trash', t: 'Delete draft', red: 1, keep: 1, fn: async () => { if (e.dataset.k === 'n') ndSet(ndGet().filter(x => String(x.id) !== e.dataset.id)); else { const q = await sb.from('articles').delete().eq('id', +e.dataset.id); if (q.error) { toast('Couldn’t delete'); return; } AD.splice(AD.findIndex(a => String(a.id) === e.dataset.id), 1); } draw(k); } }], { t: 'Draft', s: $('b', e).textContent }); };
    });
  };
  $$('.pseg button', w).forEach(b => b.onclick = () => draw(b.dataset.t)); draw('n');
}
/* Record, copied from IMG_4566: X, Preview mode, flip camera, camera on/off, Add a title..., Next. Next starts it, then Stop, then Post as a note with the video */
async function openRecord(done) {
  let w = $('#prec'); if (w) w.remove(); w = document.createElement('div'); w.id = 'prec';
  w.innerHTML = '<video playsinline muted autoplay></video><div class="prt"><button data-x aria-label="Close">' + ic('x') + '</button><span class="prm">Preview mode</span><div class="prs"><button data-flip aria-label="Flip camera">' + ic('flip') + '</button><button data-cv aria-label="Camera on or off">' + ic('vid') + '</button></div></div><div class="prb"><input class="prti" placeholder="Add a title..." maxlength="120"><div class="prbb"><button class="prre" data-re hidden>Retake</button><button class="prgo" data-go>Next</button></div></div>';
  document.body.appendChild(w);
  const v = $('video', w), go1 = $('[data-go]', w), re = $('[data-re]', w), pm = $('.prm', w);
  let st = null, face = 'user', camOn = true, rec = null, parts = [], blob = null, url = null, tm = null, t0 = 0, state = 'pre';
  const stop = () => { if (st) st.getTracks().forEach(x => x.stop()); st = null; };
  const start = async () => {
    stop(); try { st = await navigator.mediaDevices.getUserMedia({ audio: true, video: camOn ? { facingMode: face, width: { ideal: 720 }, height: { ideal: 1280 } } : false }); } catch (e) { toast('Camera or mic is blocked. Allow it in Settings.'); return false; }
    v.srcObject = st; v.muted = true; v.loop = false; v.controls = false; v.classList.toggle('mir', face === 'user' && camOn); v.classList.toggle('off', !camOn); try { await v.play(); } catch (e) {} return true;
  };
  const close = () => { stop(); clearInterval(tm); if (url) URL.revokeObjectURL(url); w.remove(); };
  $('[data-x]', w).onclick = close;
  $('[data-flip]', w).onclick = async () => { if (state !== 'pre') return; face = face === 'user' ? 'environment' : 'user'; await start(); };
  $('[data-cv]', w).onclick = async e => { if (state !== 'pre') return; camOn = !camOn; e.currentTarget.innerHTML = ic(camOn ? 'vid' : 'vidoff'); await start(); };
  re.onclick = async () => { blob = null; if (url) URL.revokeObjectURL(url); url = null; v.removeAttribute('src'); state = 'pre'; pm.textContent = 'Preview mode'; go1.textContent = 'Next'; re.hidden = true; w.classList.remove('rec'); await start(); };
  go1.onclick = async () => {
    if (state === 'pre') {
      if (!st && !(await start())) return;
      const types = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'], at = ['audio/mp4', 'audio/webm'];
      const mt = (camOn ? types : at).find(x => window.MediaRecorder && MediaRecorder.isTypeSupported(x)) || '';
      try { rec = new MediaRecorder(st, mt ? { mimeType: mt } : undefined); } catch (e) { toast('Recording isn’t supported here'); return; }
      parts = []; rec.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = () => { blob = new Blob(parts, { type: rec.mimeType || mt || 'video/mp4' }); stop(); url = URL.createObjectURL(blob); v.srcObject = null; v.src = url; v.muted = false; v.loop = true; v.classList.remove('mir'); v.play().catch(() => {}); state = 'done'; pm.textContent = 'Preview'; go1.textContent = 'Post'; re.hidden = false; w.classList.remove('rec'); };
      rec.start(500); state = 'rec'; w.classList.add('rec'); go1.textContent = 'Stop'; t0 = Date.now();
      const tick = () => { const s = Math.floor((Date.now() - t0) / 1000); pm.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 120 && rec && rec.state === 'recording') rec.stop(); };
      tick(); tm = setInterval(tick, 500); return;
    }
    if (state === 'rec') { clearInterval(tm); if (rec && rec.state === 'recording') rec.stop(); return; }
    if (state === 'done' && blob) {
      go1.disabled = true; go1.textContent = 'Posting…';
      const isA = /^audio/.test(blob.type), ext = /mp4/.test(blob.type) ? (isA ? 'm4a' : 'mp4') : 'webm';
      try {
        const u = await window.edUpload(new File([blob], 'recording.' + ext, { type: isA ? (ext === 'm4a' ? 'audio/mp4' : 'audio/webm') : (ext === 'mp4' ? 'video/mp4' : 'video/webm') }));
        const ok = await postNote($('.prti', w).value, isA ? '<figure class="aud" data-src="' + esc(u) + '" data-title="' + esc($('.prti', w).value || 'Recording') + '"><audio src="' + esc(u) + '" controls></audio></figure>' : '<figure><video src="' + esc(u) + '" controls playsinline preload="metadata"></video></figure>');
        if (ok) { close(); if (done) done(); return; }
      } catch (e) { toast('Upload failed'); }
      go1.disabled = false; go1.textContent = 'Post';
    }
  };
  start();
}

/* ---------- start ---------- */
function gate(t, s) { main.innerHTML = '<div class="gate"><h1>' + esc(t) + '</h1><p>' + s + '</p><a class="btn" href="../">Go to Away</a></div>'; }
async function boot() {
  const g = await sb.auth.getSession(); const ses = g && g.data && g.data.session;
  if (!ses) { gate('Sign in on Away first', 'Articles uses your Away account. Sign in there, then come back.'); return; }
  ME = ses.user.id;
  if (SOLO) { document.title = 'Article'; const pm = /^#p-(\d+)/.exec(location.hash); if (pm) getArticle(+pm[1]).catch(() => {}); }
  const [pr, pf] = await Promise.all([sb.from('profiles').select('id,sn,avatar,bio,banner,theme').limit(1000), sb.from('article_prefs').select('uid,header,footer,accent')]);
  (pr.data || []).forEach(p => P[p.id] = p); (pf.data || []).forEach(x => PREF[x.uid] = x);
  ownAcc(); follows().catch(() => {});
  if (!P[ME]) { gate('Members only', 'This is only for people on Away.'); return; }
  window.ART = { sb, W, ME, P, PREF, A, ic, esc, toast, go, back: navBack, setH, clean, mediaOK, menu, closeMenu, avs, nm, accVars, accOf, bodyOf, route, refresh: () => { main.dataset.v = ''; route(); } };
  addEventListener('hashchange', route);
  /* the pop-up reader is reused: wipe whatever was open before (it showed an old article draft's picture while the next one loaded) */
  if (SOLO) window.rdOpen = async id => { RA = null; rd.innerHTML = ''; try { history.replaceState(null, '', '#p-' + id); } catch (e) {} await openReader(+id, null); if (!rd.hidden) { const sc = $('.rscroll', rd); if (sc) sc.scrollTop = 0; window.parent.postMessage({ t: 'artOk' }, location.origin); } };
  /* phone: links inside Read swap the address in place too, and the phone app can reset the back list when it opens a page here */
  if (INAWAY) {
    document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || a.target) return; const h = decodeURIComponent(a.getAttribute('href').slice(1)); if (!h) return; e.preventDefault(); setH(h); });
    window.rdIn = h => { STK = [h]; NBK = false; };
  }
  if (INAWAY) { document.body.classList.add('ptrok'); ptr(main, () => { main.dataset.v = ''; return route(); }, () => rd.hidden && !/^#(new|e-)/.test(location.hash), () => (document.scrollingElement || document.documentElement).scrollTop); }
  await route();
  if (window.edReady) window.edReady();
  actDot();
}
/* pull down to refresh (iOS style gray spinner, ref: her Google app screenshot) */
const PTRSVG='<svg viewBox="0 0 28 28" aria-hidden="true">'+[...Array(8)].map((_,i)=>'<line x1="14" y1="3.2" x2="14" y2="8.6" transform="rotate('+(i*45)+' 14 14)" style="opacity:'+(1-i*.1).toFixed(2)+'"/>').join('')+'</svg>';
function ptr(el,load,ok,top){if(!el||el.dataset.ptr)return;el.dataset.ptr=1;let sp=document.getElementById('ptrSp');if(!sp){sp=document.createElement('div');sp.id='ptrSp';sp.className='ptrsp';sp.innerHTML=PTRSVG;document.body.appendChild(sp)}
 let y0=null,x0=0,d=0,on=false,busy=false;const MAX=110,GO=64,HOLD=58;
 const set=(y,anim)=>{el.style.transition=anim?'transform .3s cubic-bezier(.2,.9,.25,1)':'none';el.style.transform=y?'translateY('+y+'px)':'';sp.style.transition=anim?'opacity .25s':'none';sp.style.opacity=y?Math.min(1,y/GO).toFixed(2):'0';const n=Math.max(1,Math.min(8,Math.ceil(y/GO*8)));sp.querySelectorAll('line').forEach((l,i)=>l.style.visibility=busy||i<n?'visible':'hidden')};
 el.addEventListener('touchstart',e=>{y0=null;if(busy||e.touches.length!==1||top()>0||(ok&&!ok()))return;y0=e.touches[0].clientY;x0=e.touches[0].clientX;d=0;on=false},{passive:true});
 el.addEventListener('touchmove',e=>{if(y0==null)return;const t=e.touches[0],dy=t.clientY-y0,dx=t.clientX-x0;if(!on){if(Math.abs(dx)>Math.abs(dy)||dy<=4||top()>0){if(dy<0||Math.abs(dx)>10)y0=null;return}on=true;sp.classList.remove('spin')}
  if(dy<=0){d=0;set(0);return}e.preventDefault();d=Math.min(MAX,dy*.5);set(d)},{passive:false});
 const end=async()=>{if(y0==null||!on){y0=null;return}y0=null;on=false;if(d<GO){set(0,true);return}busy=true;sp.classList.add('spin');set(HOLD,true);try{await Promise.all([Promise.resolve(load()),new Promise(r=>setTimeout(r,600))])}catch(e){}busy=false;sp.classList.remove('spin');set(0,true)};
 el.addEventListener('touchend',end);el.addEventListener('touchcancel',end)}
boot();
})();

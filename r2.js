/* Photos, files and voice go to Cloudflare R2 (free downloads) through the away-files helper.
   Anything R2 can't take (helper down, over 9 GB, old files) falls back to Supabase storage,
   so every storage call keeps the exact same shape the site already uses. */
(function () {
  var W = 'https://away-files.celiesx.workers.dev';
  function on() { try { return localStorage.getItem('am.r2') === '1'; } catch (e) { return false; } }
  window.R2WRAP = function (sb) {
    if (!sb || !sb.storage || sb.__r2) return sb;
    sb.__r2 = 1;
    var orig = sb.storage.from.bind(sb.storage);
    var tok = async function () { try { var r = await sb.auth.getSession(); return r && r.data && r.data.session && r.data.session.access_token; } catch (e) { return null; } };
    var post = async function (path, body) {
      var t = await tok(); if (!t) throw new Error('nosession');
      var r = await fetch(W + path, { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json' }, body: JSON.stringify(body) });
      var j = {}; try { j = await r.json(); } catch (e) {}
      return { ok: r.ok, status: r.status, j: j };
    };
    sb.storage.from = function (b) {
      var S = orig(b);
      if ((b !== 'media' && b !== 'site-assets') || !on()) return S;
      var X = Object.create(S);
      X.upload = async function (p, blob, o) {
        o = o || {};
        try {
          var t = await tok();
          if (t) {
            var r = await fetch(W + '/up?b=' + encodeURIComponent(b) + '&p=' + encodeURIComponent(p) + (o.upsert ? '&upsert=1' : ''), { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': o.contentType || (blob && blob.type) || 'application/octet-stream' }, body: blob });
            if (r.ok) { if (o.upsert) { try { S.remove([p]); } catch (e) {} } return { data: { path: p, fullPath: b + '/' + p }, error: null }; }
            if (r.status === 409) return { data: null, error: { message: 'The resource already exists', statusCode: '409' } };
          }
        } catch (e) {}
        return S.upload(p, blob, o);
      };
      X.createSignedUrl = async function (p, exp, o) {
        try {
          var dl = o && o.download ? (typeof o.download === 'string' ? o.download : String(p).split('/').pop()) : undefined;
          var r = await post('/sign', { b: b, paths: [p], exp: exp, dl: dl });
          var v = r.j && r.j.urls ? r.j.urls[p] : null;
          if (v) return { data: { signedUrl: v }, error: null };
          if (v === false) return { data: null, error: { message: 'Object not found', statusCode: '404' } };
        } catch (e) {}
        return S.createSignedUrl(p, exp, o);
      };
      X.download = async function (p, o) {
        try {
          var r = await post('/sign', { b: b, paths: [p], exp: 120 });
          var v = r.j && r.j.urls ? r.j.urls[p] : null;
          if (v) { var f = await fetch(v); if (f.ok) return { data: await f.blob(), error: null }; }
          if (v === false) return { data: null, error: { message: 'Object not found', statusCode: '404' } };
        } catch (e) {}
        return S.download(p, o);
      };
      X.remove = async function (paths) {
        var a = await Promise.allSettled([post('/rm', { b: b, paths: paths }), S.remove(paths)]);
        var r2ok = a[0].status === 'fulfilled' && a[0].value.ok, sres = a[1].status === 'fulfilled' ? a[1].value : null;
        if (sres && !sres.error) return sres;
        if (r2ok) return { data: (paths || []).map(function (n) { return { name: n }; }), error: null };
        return sres || { data: null, error: { message: 'Could not remove' } };
      };
      var cp = function (move) {
        return async function (from, to, o) {
          try {
            var r = await post('/cp', { b: b, from: from, to: to, move: !!move });
            if (r.ok) return { data: { path: to, message: 'Successfully ' + (move ? 'moved' : 'copied') }, error: null };
            if (r.status !== 404) return { data: null, error: { message: (r.j && r.j.error) || 'Could not do that', statusCode: String(r.status) } };
          } catch (e) {}
          return move ? S.move(from, to, o) : S.copy(from, to, o);
        };
      };
      X.copy = cp(false); X.move = cp(true);
      X.list = async function (prefix, o) {
        o = o || {};
        var a = await Promise.allSettled([S.list(prefix, o), post('/ls', { b: b, prefix: prefix || '' })]);
        var sres = a[0].status === 'fulfilled' ? a[0].value : { data: null, error: { message: 'list failed' } };
        var extra = a[1].status === 'fulfilled' && a[1].value.ok ? (a[1].value.j.items || []) : [];
        if (!extra.length) return sres;
        var seen = {}, out = [];
        extra.concat(sres.data || []).forEach(function (it) { if (it && !seen[it.name]) { seen[it.name] = 1; out.push(it); } });
        var sb2 = o.sortBy || { column: 'name', order: 'asc' }, col = sb2.column || 'name', dir = sb2.order === 'desc' ? -1 : 1;
        out.sort(function (x, y) { var u = x[col] || '', v = y[col] || ''; return u < v ? -dir : u > v ? dir : 0; });
        if (o.offset) out = out.slice(o.offset);
        if (o.limit) out = out.slice(0, o.limit);
        return { data: out, error: null };
      };
      return X;
    };
    return sb;
  };
})();

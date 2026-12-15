/* Away Articles: the writer (copied from Substack's article editor) */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ed = $('#ed');
const J = {
  img: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  video: '<path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 0-1 1v3c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  ul: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>',
  ol: '<path d="M10 6h11M10 12h11M10 18h11"/><path d="M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  color: '<path d="m6 16 6-12 6 12M8.5 11h7"/>',
  hl: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
  hist: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  add: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', chd: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  up: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/>', trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  poll: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};
const ji = n => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + J[n] + '</svg>';
let E = null, T = null, POP = null;
const R = () => window.ART;
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

/* ---------- open / close ---------- */
window.closeEditor = silent => {
  if (ed.hidden) return; closePop();
  if (E && E.dirty) save();
  ed.hidden = true; ed.innerHTML = ''; document.body.style.overflow = ''; E = null;
  if (!silent) { const A = R(); if (A && A.back && /[?&]in=1/.test(location.search)) A.back(); else if (history.length > 1) history.back(); else location.hash = 'me'; }
};
window.openEditor = async id => {
  const A = R(); if (!A) return;
  let a;
  if (id) {
    const r = await A.sb.from('articles').select('*').eq('id', id).maybeSingle(); a = r.data;
    if (!a || a.uid !== A.ME) { A.toast('You can only edit your own articles'); if (A.setH) A.setH('home'); else location.hash = 'home'; return; }
  } else a = { id: null, uid: A.ME, title: '', subtitle: '', body: { html: '' }, byline: [], cover: null, expires_at: null, status: 'draft' };
  E = { id: a.id, a, dirty: false, lastVer: 0, notes: {}, saving: null };
  draw();
};

function draw() {
  const A = R(), a = E.a, pr = A.PREF[A.ME] || {};
  document.body.style.overflow = 'hidden';
  ed.hidden = false; ed.setAttribute('style', A.accVars(A.ME));
  const b = A.bodyOf(a);
  ed.innerHTML = '<div class="ebar"><button class="ib" data-x title="Close">' + A.ic('x') + '</button><span class="st" data-st>' + (a.status === 'live' ? 'Published' : 'Draft') + '</span><span class="sp"></span>' +
    '<button class="ib" data-info title="Word count">' + ji('info') + '</button><button class="ib" data-ver title="Version history">' + ji('hist') + '</button><button class="btn g" data-prev>Preview</button><button class="btn" data-pub>' + (a.status === 'live' ? 'Update' : 'Continue') + '</button></div>' +
    '<div class="etool">' +
      '<button class="sty" data-sty><span>Normal text</span>' + ji('chd') + '</button><span class="sep"></span>' +
      '<button data-c="bold" title="Bold"><b>B</b></button><button data-c="italic" title="Italic"><i style="font-family:Georgia,serif">I</i></button><button data-c="strikeThrough" title="Strikethrough"><s>S</s></button>' +
      '<button data-col title="Text colour">' + ji('color').replace('</svg>', '<path d="M4 21h16" stroke="var(--tc,#ff6719)" stroke-width="3"/></svg>') + '</button><button data-hl title="Highlight">' + ji('hl') + '</button>' +
      '<button data-c="superscript" title="Superscript">x<sup style="font-size:9px">2</sup></button><button data-link title="Link">' + ji('link') + '</button><span class="sep"></span>' +
      '<button data-img title="Image">' + ji('img') + '</button><button data-aud title="Audio">' + ji('music') + '</button><button data-vid title="Video">' + ji('video') + '</button><span class="sep"></span>' +
      '<button data-q title="Quote">' + ji('quote') + ji('chd').replace('class="i"', 'class="i" style="width:12px;height:12px"') + '</button><button data-c="insertUnorderedList" title="Bulleted list">' + ji('ul') + '</button><button data-c="insertOrderedList" title="Numbered list">' + ji('ol') + '</button><span class="sep"></span>' +
      '<button data-more title="More">More' + ji('chd').replace('class="i"', 'class="i" style="width:14px;height:14px"') + '</button>' +
    '</div>' +
    '<div class="escroll"><div class="epage">' +
      '<div class="ehead" data-head>' + headInner(pr) + '</div>' +
      '<textarea class="etitle" rows="1" placeholder="Title" maxlength="300">' + A.esc(a.title) + '</textarea>' +
      '<textarea class="esub" rows="1" placeholder="Add a subtitle…" maxlength="500">' + A.esc(a.subtitle) + '</textarea>' +
      '<div class="ebyl" data-byl></div>' +
      '<div class="abody ebody" contenteditable="true" spellcheck="true" data-ph="Start writing…"></div>' +
      '<div class="enotes" data-notes hidden><b>Footnotes</b></div>' +
      '<div class="efoot"><span class="fl">Footer · on every article you write</span><div class="fe" contenteditable="true">' + A.clean((pr.footer && pr.footer.html) || '') + '</div></div>' +
    '</div></div>';
  const body = $('.ebody', ed);
  loadBody(body, b);
  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) {}
  // title/subtitle auto-height
  $$('.etitle,.esub', ed).forEach(t => { const fit = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }; fit(); setTimeout(fit, 50); t.oninput = () => { fit(); dirty(); }; t.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); (t.classList.contains('etitle') ? $('.esub', ed) : body).focus(); } }; });
  byline();
  wireBar(); wireTool(body); wireBody(body);
  wireHead(); wireFoot();
  if (!a.title) setTimeout(() => $('.etitle', ed).focus(), 30);
}

/* ---------- body load / serialize ---------- */
function loadBody(body, b) {
  const A = R(); body.innerHTML = A.clean(b.html || '') || '<p><br></p>';
  const notes = b.notes || [];
  $$('sup.fn', body).forEach(s => { const n = +s.dataset.fn, k = 'k' + rid(); s.dataset.k = k; s.removeAttribute('data-fn'); s.contentEditable = 'false'; E.notes[k] = notes[n - 1] || ''; });
  $$('figure.aud', body).forEach(f => f.replaceWith(audBlk(f.dataset.src, f.dataset.title)));
  $$('.poll', body).forEach(p => { let o = []; try { o = JSON.parse(p.dataset.o || '[]'); } catch (e) {} p.replaceWith(pollBlk(p.dataset.poll, p.dataset.q, o)); });
  $$('details.fold', body).forEach(d => { const s = $('summary', d); const t = s ? s.textContent : ''; if (s) s.remove(); const inner = d.children.length === 1 && d.firstElementChild.tagName === 'DIV' ? d.firstElementChild.innerHTML : d.innerHTML; d.replaceWith(foldBlk(t, inner)); });
  $$(':scope>figure', body).forEach(f => mediaFig(f));
  $$(':scope>video', body).forEach(v => { const f = document.createElement('figure'); v.replaceWith(f); f.appendChild(v); mediaFig(f); });
  notesUI();
  if (!body.lastElementChild || body.lastElementChild.getAttribute('contenteditable') === 'false') body.appendChild(Object.assign(document.createElement('p'), { innerHTML: '<br>' }));
}
function mediaFig(f) {
  f.contentEditable = 'false';
  if ($('img', f) && !$('figcaption', f)) f.appendChild(document.createElement('figcaption'));
  const fc = $('figcaption', f); if (fc) fc.contentEditable = 'true';
  if (!$('.fx', f)) f.insertAdjacentHTML('afterbegin', '<button class="bx fx" title="Remove" contenteditable="false" style="position:absolute;top:8px;right:8px;z-index:2;background:#fff;border-radius:6px;width:28px;height:28px;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.2)">' + ji('trash') + '</button>');
  $('.fx', f).onclick = e => { e.preventDefault(); f.remove(); dirty(); };
  if ($('img', f) && !$('.szb', f)) {
    f.insertAdjacentHTML('afterbegin', '<div class="szb" contenteditable="false">' + [['s', 'Small'], ['m', 'Medium'], ['', 'Normal'], ['f', 'Full']].map(z => '<button type="button" data-sz="' + z[0] + '">' + z[1] + '</button>').join('') + '</div>');
    const cur = () => (f.className.match(/\bsz-(s|m|f)\b/) || [])[1] || '';
    const mark = () => $$('.szb button', f).forEach(b => b.classList.toggle('on', b.dataset.sz === cur()));
    $$('.szb button', f).forEach(b => b.onmousedown = e => { e.preventDefault(); e.stopPropagation(); f.classList.remove('sz-s', 'sz-m', 'sz-f'); if (b.dataset.sz) f.classList.add('sz-' + b.dataset.sz); mark(); dirty(); });
    mark();
  }
  $$('video', f).forEach(v => { v.controls = true; v.playsInline = true; });
  return f;
}
function audBlk(src, title) {
  const d = document.createElement('div'); d.className = 'eblk aud-e'; d.contentEditable = 'false'; d.dataset.src = src || '';
  d.innerHTML = '<div class="bt">' + ji('music') + 'Audio</div><button class="bx" title="Remove">' + ji('trash') + '</button><input placeholder="Title (e.g. Voice note, Chapter 1 read aloud)" value="' + R().esc(title || '') + '"><audio controls preload="metadata" src="' + R().esc(src || '') + '"></audio>';
  $('.bx', d).onclick = () => { d.remove(); dirty(); }; $('input', d).oninput = dirty; return d;
}
function pollBlk(id, q, opts) {
  const d = document.createElement('div'); d.className = 'eblk poll-e'; d.contentEditable = 'false'; d.dataset.poll = id || 'p' + rid().slice(0, 6);
  opts = opts && opts.length ? opts : ['', ''];
  const A = R();
  const paint = () => {
    d.innerHTML = '<div class="bt">' + ji('poll') + 'Poll</div><button class="bx" title="Remove">' + ji('trash') + '</button><input data-q placeholder="Ask a question" value="' + A.esc(q || '') + '">' + opts.map((o, i) => '<input data-o="' + i + '" placeholder="Option ' + (i + 1) + '" value="' + A.esc(o) + '">').join('') + (opts.length < 6 ? '<button class="addo">+ Add option</button>' : '');
    $('.bx', d).onclick = () => { d.remove(); dirty(); };
    $('[data-q]', d).oninput = e => { q = e.target.value; dirty(); };
    $$('[data-o]', d).forEach(i => i.oninput = e => { opts[+e.target.dataset.o] = e.target.value; dirty(); });
    const ad = $('.addo', d); if (ad) ad.onclick = () => { opts.push(''); paint(); $$('[data-o]', d).pop().focus(); };
  };
  paint(); d._get = () => ({ q, opts }); return d;
}
function foldBlk(title, html) {
  const d = document.createElement('div'); d.className = 'efold'; d.contentEditable = 'false';
  d.innerHTML = '<button class="bx" title="Remove" style="float:right;margin-top:10px;width:28px;height:28px;border-radius:6px;display:grid;place-items:center;color:var(--mut)">' + ji('trash') + '</button><div class="ft" contenteditable="true"></div><div class="fb" contenteditable="true"></div>';
  $('.ft', d).textContent = title || ''; $('.fb', d).innerHTML = html || '<p><br></p>';
  $('.bx', d).onclick = () => { d.remove(); dirty(); };
  return d;
}
function serialize() {
  const A = R(), body = $('.ebody', ed), c = body.cloneNode(true);
  $$('.fx,.szb', c).forEach(x => x.remove());
  $$('[contenteditable]', c).forEach(x => x.removeAttribute('contenteditable'));
  $$('.sel', c).forEach(x => x.classList.remove('sel'));
  const live = $$('.poll-e', body);
  $$('.aud-e', c).forEach((x, i) => { const f = document.createElement('figure'); f.className = 'aud'; f.dataset.src = x.dataset.src; f.dataset.title = ($('input', x) || {}).value || ''; x.replaceWith(f); });
  $$('.poll-e', c).forEach((x, i) => { const g = live[i] && live[i]._get ? live[i]._get() : { q: '', opts: [] }; const p = document.createElement('div'); p.className = 'poll'; p.dataset.poll = x.dataset.poll; p.dataset.q = g.q || ''; p.dataset.o = JSON.stringify(g.opts.filter(o => o.trim())); x.replaceWith(p); });
  $$('.efold', c).forEach(x => { const d = document.createElement('details'); d.className = 'fold'; const s = document.createElement('summary'); s.textContent = ($('.ft', x) || {}).textContent || 'More'; const inn = document.createElement('div'); inn.innerHTML = ($('.fb', x) || {}).innerHTML || ''; d.append(s, inn); x.replaceWith(d); });
  const notes = []; $$('sup.fn', c).forEach(s => { notes.push(E.notes[s.dataset.k] || ''); s.dataset.fn = notes.length; s.textContent = notes.length; s.removeAttribute('data-k'); });
  // wrap stray text, drop trailing empty paragraphs
  [...c.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) { const p = document.createElement('p'); n.replaceWith(p); p.appendChild(n); } else if (n.nodeType === 3) n.remove(); });
  while (c.lastElementChild && c.lastElementChild.tagName === 'P' && !c.lastElementChild.textContent.trim() && !$('img,video', c.lastElementChild)) c.lastElementChild.remove();
  $$('[style=""]', c).forEach(x => x.removeAttribute('style'));
  const html = A.clean(c.innerHTML.replace(/\u200b/g, ''));
  const words = (c.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  const voice = A.bodyOf(E.a).voice;
  return { html, notes: notes.map(n => A.clean(n)), words, voice };
}

/* ---------- saving (drafts save by themselves) ---------- */
function dirty() { if (!E) return; E.dirty = true; st('Saving…'); clearTimeout(T); T = setTimeout(save, 1200); }
function st(t) { const s = $('[data-st]', ed); if (s) s.textContent = t; }
async function save(extra) {
  if (!E) return null; clearTimeout(T);
  if (E.saving) { await E.saving; }
  const A = R(), s = serialize();
  const row = Object.assign({ title: ($('.etitle', ed) || {}).value || '', subtitle: ($('.esub', ed) || {}).value || '', body: { html: s.html, notes: s.notes, voice: s.voice || undefined }, words: s.words, byline: E.a.byline || [], cover: E.a.cover || null, updated_at: new Date().toISOString() }, extra || {});
  const empty = !row.title.trim() && !row.subtitle.trim() && !s.words && !/<(img|video|figure|div)/.test(s.html);
  const run = (async () => {
    if (!E.id) { if (empty && !extra) { E.dirty = false; st('Draft'); return null; }
      const r = await A.sb.from('articles').insert(Object.assign({ status: 'draft' }, row)).select('id').single();
      if (r.error) { st('Couldn’t save'); A.toast('Couldn’t save: ' + r.error.message); return null; }
      E.id = r.data.id; E.a.id = E.id; history.replaceState(null, '', '#e-' + E.id);
    } else {
      const r = await A.sb.from('articles').update(row).eq('id', E.id);
      if (r.error) { st('Couldn’t save'); A.toast('Couldn’t save: ' + r.error.message); return null; }
    }
    Object.assign(E.a, row); E.dirty = false; st(E.a.status === 'live' ? 'Saved · published' : 'Saved');
    if (Date.now() - E.lastVer > 5 * 60e3 || (extra && extra.status)) { E.lastVer = Date.now(); A.sb.from('article_versions').insert({ article_id: E.id, title: row.title, subtitle: row.subtitle, body: row.body }).then(() => {}); }
    A.A[E.id] = Object.assign(A.A[E.id] || {}, E.a, { body: row.body });
    return E.id;
  })();
  E.saving = run; const id = await run; if (E) E.saving = null; return id;
}

/* ---------- header / footer (same on every article you write) ---------- */
function headInner(pr) { return pr.header && pr.header.img ? '<img src="' + R().esc(pr.header.img) + '" alt=""><button class="ib hx" title="Remove header">' + R().ic('x') + '</button>' : ji('img') + '<span>Add a header image · shows on every article you write</span>'; }
async function savePref(patch) {
  const A = R(); const cur = A.PREF[A.ME] || { uid: A.ME };
  const row = Object.assign({ uid: A.ME, header: cur.header || null, footer: cur.footer || null, accent: cur.accent || null }, patch, { updated_at: new Date().toISOString() });
  const r = await A.sb.from('article_prefs').upsert(row);
  if (r.error) { A.toast('Couldn’t save that'); return; }
  A.PREF[A.ME] = row;
}
function wireHead() {
  const h = $('[data-head]', ed);
  h.onclick = async e => {
    if (e.target.closest('.hx')) { e.stopPropagation(); await savePref({ header: null }); h.innerHTML = headInner(R().PREF[R().ME]); return; }
    const f = await pick('image/*'); if (!f) return;
    h.innerHTML = '<div class="upl" style="width:80%">Uploading<i></i></div>';
    try { const u = await upload(f); await savePref({ header: { img: u } }); } catch (er) { R().toast('Upload failed'); }
    h.innerHTML = headInner(R().PREF[R().ME] || {});
  };
}
function wireFoot() { const fe = $('.efoot .fe', ed); let t; fe.oninput = () => { clearTimeout(t); t = setTimeout(() => savePref({ footer: fe.textContent.trim() ? { html: R().clean(fe.innerHTML) } : null }), 900); }; }

/* ---------- byline (tag people) ---------- */
function byline() {
  const A = R(), box = $('[data-byl]', ed), by = E.a.byline || [];
  box.innerHTML = '<span class="chip">' + A.avs(A.ME, 24) + A.esc(A.nm(A.ME)) + '</span>' + by.filter(u => A.P[u]).map(u => '<span class="chip" data-u="' + u + '">' + A.avs(u, 24) + A.esc(A.nm(u)) + '<button class="cx" title="Remove">' + ji('x').replace('class="i"', 'class="i" style="width:12px;height:12px"') + '</button></span>').join('') + '<button class="chip add" title="Add people to the byline">' + ji('add').replace('class="i"', 'class="i" style="width:16px;height:16px"') + '</button>';
  $$('.cx', box).forEach(b => b.onclick = () => { E.a.byline = by.filter(u => u !== b.closest('[data-u]').dataset.u); byline(); dirty(); });
  $('.add', box).onclick = e => {
    const btn = e.currentTarget; if (POP && POP._t === btn) { closePop(); return; }
    const p = pop(btn, '<div class="row"><input type="text" placeholder="Tag someone" autocomplete="off"></div><div class="lst" style="max-height:260px;overflow:auto;margin-top:6px"></div>');
    const inp = $('input', p), l = $('.lst', p);
    const fill = () => { const q = inp.value.trim().toLowerCase(); const us = Object.keys(A.P).filter(u => u !== A.ME && !by.includes(u) && (A.P[u].sn || '').toLowerCase().includes(q)).slice(0, 30); l.innerHTML = us.map(u => '<button data-u="' + u + '">' + A.avs(u, 28) + A.esc(A.nm(u)) + '</button>').join('') || '<div style="padding:8px;color:#777;font:13px var(--sans)">No one by that name</div>'; $$('button', l).forEach(b => b.onclick = () => { E.a.byline = by.concat(b.dataset.u); closePop(); byline(); dirty(); }); };
    inp.oninput = fill; fill(); inp.focus();
  };
}

/* ---------- top bar ---------- */
function wireBar() {
  const A = R();
  $('[data-x]', ed).onclick = async () => { const neu = !E.id; if (E.dirty) await save(); window.closeEditor(); void neu; };
  $('[data-info]', ed).onclick = () => { const s = serialize(), t = ($('.etitle', ed).value + ' ' + $('.esub', ed).value + ' ' + $('.ebody', ed).textContent); sheet('Word count', '<div class="stats"><div><b>' + s.words.toLocaleString() + '</b><small>Words</small></div><div><b>' + t.replace(/\s/g, '').length.toLocaleString() + '</b><small>Characters</small></div><div><b>' + (s.words ? Math.max(1, Math.round(s.words / 238)) : 0) + ' min</b><small>Reading time</small></div><div><b>' + (s.words ? Math.max(1, Math.round(s.words / 150)) : 0) + ' min</b><small>Speaking time</small></div></div>'); };
  $('[data-ver]', ed).onclick = versions;
  $('[data-prev]', ed).onclick = preview;
  $('[data-pub]', ed).onclick = publishSheet;
}
function sheet(title, html, right) {
  const s = document.createElement('div'); s.className = 'sheet';
  s.innerHTML = '<div class="shb"><button class="ib" data-cls title="Back">' + R().ic('x') + '</button><b>' + title + '</b><span style="flex:1"></span>' + (right || '') + '</div><div class="shc"><div class="shi">' + html + '</div></div>';
  ed.appendChild(s); $('[data-cls]', s).onclick = () => s.remove(); return s;
}
async function versions() {
  const A = R(); if (E.dirty || !E.id) await save();
  if (!E.id) { A.toast('Write something first'); return; }
  const s = sheet('Version history', '<div class="empty">Loading…</div>');
  const r = await A.sb.from('article_versions').select('id,title,saved_at,body').eq('article_id', E.id).order('saved_at', { ascending: false }).limit(100);
  const L = r.data || [];
  $('.shi', s).innerHTML = '<p style="font:13px/18px var(--sans);color:#777;margin:0 0 8px">A copy is kept every few minutes while you write, and every time you publish.</p>' + (L.length ? L.map((v, i) => '<div class="ver"><div><b>' + A.esc(v.title || 'Untitled') + '</b><small>' + new Date(v.saved_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' · ' + ((v.body && v.body.html) || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length + ' words</small></div><button class="btn g sm" data-r="' + i + '">Restore</button></div>').join('') : '<div class="empty">No older copies yet.</div>');
  $$('[data-r]', s).forEach(b => b.onclick = async () => {
    const v = L[+b.dataset.r]; await A.sb.from('article_versions').insert({ article_id: E.id, title: $('.etitle', ed).value, subtitle: $('.esub', ed).value, body: serialize() });
    E.a.title = v.title || ''; E.a.subtitle = v.subtitle || ''; E.a.body = v.body || { html: '' }; E.notes = {};
    draw(); dirty(); A.toast('Restored. Your version before this was kept too.');
  });
}
function preview() {
  const A = R(), s = serialize(), a = E.a, d = document.createElement('div'); d.innerHTML = s.html; let i = 0; [...d.children].forEach(c => c.setAttribute('data-bi', i++));
  const pr = A.PREF[A.ME] || {}, by = [A.ME].concat((a.byline || []).filter(u => A.P[u]));
  const sh = sheet('Preview', '', '<div class="seg" style="margin:0"><button data-m="d" class="on">Desktop</button><button data-m="p">Phone</button></div>');
  const shc = $('.shc', sh); shc.innerHTML = '<div class="prevw"><div class="pf"><div class="rcol">' + (pr.header && pr.header.img ? '<div class="rhead"><img src="' + A.esc(pr.header.img) + '" alt=""></div>' : '') + '<div class="rpub">' + A.esc(A.nm(A.ME)) + '</div><h1 class="rtitle">' + A.esc($('.etitle', ed).value || 'Untitled') + '</h1>' + ($('.esub', ed).value ? '<p class="rsub">' + A.esc($('.esub', ed).value) + '</p>' : '') + '<div class="rby"><span class="avs">' + by.map(u => A.avs(u, 36)).join('') + '</span><div><div class="bn">' + by.map(u => A.esc(A.nm(u))).join(', ') + '</div><div class="bd">' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase() + '</div></div></div><hr class="rhr"><div class="abody">' + d.innerHTML + '</div>' + (s.notes.length ? '<div class="fns"><ol>' + s.notes.map(n => '<li>' + n + '</li>').join('') + '</ol></div>' : '') + (pr.footer && pr.footer.html ? '<div class="rfoot abody">' + A.clean(pr.footer.html) + '</div>' : '') + '</div></div></div>';
  $$('.abody figure.aud', shc).forEach(f => { f.outerHTML = '<figure class="aud"><span class="ap">' + A.ic('play') + '</span><div class="ai"><div class="an">' + A.esc(f.dataset.title || 'Audio') + '</div><div class="abar"><i></i></div></div></figure>'; });
  $$('.abody .poll', shc).forEach(p => { let o = []; try { o = JSON.parse(p.dataset.o || '[]'); } catch (e) {} p.innerHTML = '<div class="pq">' + A.esc(p.dataset.q || '') + '</div>' + o.map(x => '<button class="po"><span>' + A.esc(x) + '</span></button>').join(''); });
  $$('video', shc).forEach(v => { v.controls = true; });
  $$('[data-m]', sh).forEach(b => b.onclick = () => { $$('[data-m]', sh).forEach(x => x.classList.toggle('on', x === b)); $('.prevw', sh).classList.toggle('ph', b.dataset.m === 'p'); });
}
function publishSheet() {
  const A = R(), a = E.a, live = a.status === 'live';
  const imgs = $$('.ebody img', ed).map(i => i.getAttribute('src')).filter(A.mediaOK);
  let cover = a.cover || null, exp = !!a.expires_at, dur = 7, voice = (A.bodyOf(a).voice || null);
  if (a.expires_at && a.published_at) dur = Math.max(1, Math.round((new Date(a.expires_at) - new Date(a.published_at)) / 864e5)) <= 1 ? 1 : 7;
  const ACC = ['#ff6719', '#9b1c47', '#d6336c', '#e8590c', '#c08a00', '#2b8a3e', '#0c8599', '#1c63c9', '#6741d9', '#862e9c', '#363737'];
  const s = sheet(live ? 'Update' : 'Publish', '', '<button class="btn" data-go>' + (live ? 'Update' : 'Publish now') + '</button>');
  const draw2 = () => {
    $('.shi', s).innerHTML =
      '<div class="fld"><span class="fl">Cover picture</span><small>Shows on the first preview card in the feed and on your page.</small><div class="covs"><button class="up" data-up title="Upload">' + ji('up') + '</button><button data-cv="" class="' + (!cover ? 'on' : '') + '" style="background:var(--accd,#4c0519);color:#fff;font:600 12px var(--sans)">None</button>' + [...new Set(imgs.concat(cover ? [cover] : []))].map(u => '<button data-cv="' + A.esc(u) + '" class="' + (cover === u ? 'on' : '') + '" style="background-image:url(\'' + A.esc(u) + '\')"></button>').join('') + '</div></div>' +
      '<div class="fld"><span class="fl">Your colour</span><small>Tints your preview cards, links and quotes on every article you write.</small><div class="accs">' + ACC.map(c => '<button data-acc="' + c + '" class="' + (A.accOf(A.ME) === c ? 'on' : '') + '" style="background:' + c + '"></button>').join('') + '</div></div>' +
      '<div class="fld"><span class="fl">Voiceover</span><small>Read your article out loud. People tap ▶ at the top to listen while they read.</small>' + (voice && voice.src ? '<audio controls src="' + A.esc(voice.src) + '" style="width:100%"></audio><button class="btn g sm" data-vx style="margin-top:8px">Remove voiceover</button>' : '<button class="btn g sm" data-vo>' + ji('music') + 'Add a voiceover</button>') + '</div>' +
      '<div class="fld"><span class="fl">Keep it up</span><small>Articles stay forever unless you delete them. Turn this on to have it disappear on its own.</small><div class="tog' + (exp ? ' on' : '') + '" data-exp><span class="tk"></span><span>Disappear after a while</span></div>' + (exp ? '<div class="seg"><button data-d="1" class="' + (dur === 1 ? 'on' : '') + '">1 day</button><button data-d="7" class="' + (dur === 7 ? 'on' : '') + '">1 week</button></div>' : '') + '</div>' +
      (live ? '<div class="fld"><span class="fl">Unpublish</span><small>Takes it off the site and back to your drafts.</small><button class="btn g sm" data-unpub>Move back to drafts</button></div>' : '');
    $('[data-up]', s).onclick = async () => { const f = await pick('image/*'); if (!f) return; $('[data-up]', s).innerHTML = '…'; try { cover = await upload(f); imgs.push(cover); E.a.cover = cover; E.dirty = true; } catch (e) { A.toast('Upload failed'); } draw2(); };
    $$('[data-cv]', s).forEach(b => b.onclick = () => { cover = b.dataset.cv || null; E.a.cover = cover; E.dirty = true; draw2(); });
    $$('[data-acc]', s).forEach(b => b.onclick = async () => { await savePref({ accent: b.dataset.acc }); ed.setAttribute('style', A.accVars(A.ME)); draw2(); });
    const vo = $('[data-vo]', s); if (vo) vo.onclick = async () => { const f = await pick('audio/*'); if (!f) return; vo.innerHTML = 'Uploading…'; try { voice = { src: await upload(f) }; } catch (e) { A.toast('Upload failed'); } draw2(); };
    const vx = $('[data-vx]', s); if (vx) vx.onclick = () => { voice = null; draw2(); };
    $('[data-exp]', s).onclick = () => { exp = !exp; draw2(); };
    $$('[data-d]', s).forEach(b => b.onclick = () => { dur = +b.dataset.d; draw2(); });
    const un = $('[data-unpub]', s); if (un) un.onclick = async () => { await save({ status: 'draft' }); E.a.status = 'draft'; s.remove(); $('[data-pub]', ed).textContent = 'Continue'; st('Draft'); A.toast('Moved back to your drafts'); };
  };
  draw2();
  $('[data-go]', s).onclick = async e => {
    const b = e.currentTarget; if (!$('.etitle', ed).value.trim()) { A.toast('Give it a title first'); s.remove(); $('.etitle', ed).focus(); return; }
    b.disabled = true; b.textContent = 'Publishing…';
    E.a.cover = cover; const bd = A.bodyOf(E.a); E.a.body = Object.assign({}, bd, { voice: voice || undefined });
    const now = new Date(), pub = live && a.published_at ? a.published_at : now.toISOString();
    const id = await save({ status: 'live', published_at: pub, cover, expires_at: exp ? new Date(now.getTime() + dur * 864e5).toISOString() : null, body: Object.assign({}, serialize(), { voice: voice || undefined }) });
    if (!id) { b.disabled = false; b.textContent = live ? 'Update' : 'Publish now'; return; }
    E.a.status = 'live'; A.toast(live ? 'Updated' : 'Published');
    E.dirty = false; ed.hidden = true; ed.innerHTML = ''; E = null; document.body.style.overflow = '';
    history.replaceState(null, '', '#' + 'home'); A.refresh(); setTimeout(() => A.go('p-' + id), 50);
  };
}

/* ---------- toolbar ---------- */
let SAVED = null;
function keepSel() { const s = getSelection(); if (s.rangeCount && $('.ebody', ed).contains(s.anchorNode)) SAVED = s.getRangeAt(0).cloneRange(); }
function restoreSel() { const body = $('.ebody', ed); if (SAVED) { const s = getSelection(); s.removeAllRanges(); s.addRange(SAVED); } else body.focus(); }
function cmd(c, v) { restoreSel(); document.execCommand(c, false, v); keepSel(); dirty(); syncTool(); }
function topOf(n) { const body = $('.ebody', ed); while (n && n.parentNode !== body) n = n.parentNode; return n && n.parentNode === body ? n : null; }
function curBlock() { restoreSel(); const s = getSelection(); return s.rangeCount ? topOf(s.anchorNode) : null; }
function insertBlock(node, after) {
  const body = $('.ebody', ed); let b = curBlock();
  if (b && b.tagName === 'P' && !b.textContent.trim() && !$('img', b)) b.replaceWith(node);
  else if (b) b.after(node); else body.appendChild(node);
  if (after !== false && (!node.nextElementSibling || node.nextElementSibling.getAttribute('contenteditable') === 'false')) { const p = document.createElement('p'); p.innerHTML = '<br>'; node.after(p); }
  dirty(); return node;
}
function caretTo(el, start) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(!!start); const s = getSelection(); s.removeAllRanges(); s.addRange(r); keepSel(); }
function syncTool() {
  const t = $('.etool', ed); if (!t) return;
  ['bold', 'italic', 'strikeThrough', 'superscript', 'insertUnorderedList', 'insertOrderedList'].forEach(c => { const b = $('[data-c="' + c + '"]', t); if (b) { let on = false; try { on = document.queryCommandState(c); } catch (e) {} b.classList.toggle('act', on); } });
  const b = curBlockNoRestore(); const nmap = { H2: 'Heading 2', H3: 'Heading 3', H4: 'Heading 4', PRE: 'Code block', BLOCKQUOTE: 'Quote' };
  $('[data-sty] span', t).textContent = (b && b.classList && b.classList.contains('poem')) ? 'Poetry' : (b && nmap[b.tagName]) || 'Normal text';
}
function curBlockNoRestore() { const s = getSelection(); return s.rangeCount ? topOf(s.anchorNode) : null; }
function wireTool(body) {
  const A = R(), t = $('.etool', ed);
  t.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  $$('[data-c]', t).forEach(b => b.onclick = () => cmd(b.dataset.c));
  $('[data-sty]', t).onclick = e => {
    const btn = e.currentTarget; if (POP && POP._t === btn) { closePop(); return; }
    const p = pop(btn, '<div class="lst"><button data-f="p">Normal text</button><button data-f="h2"><h2>Heading 2</h2></button><button data-f="h3"><h3>Heading 3</h3></button><button data-f="h4"><h4>Heading 4</h4></button><button data-f="pre"><code>Code block</code></button><button data-f="poem"><span style="font-family:var(--serif)">Poetry</span><small>keeps your spacing</small></button></div>');
    $$('[data-f]', p).forEach(x => x.onclick = () => { closePop(); const f = x.dataset.f; if (f === 'poem') return poemBlock(); const b = curBlock(); if (b && b.classList.contains('poem')) { const n = document.createElement('p'); n.innerHTML = b.innerHTML; b.replaceWith(n); caretTo(n); } cmd('formatBlock', '<' + f + '>'); });
  };
  $('[data-col]', t).onclick = e => colorPop(e.currentTarget, false);
  $('[data-hl]', t).onclick = e => colorPop(e.currentTarget, true);
  $('[data-link]', t).onclick = e => {
    const btn = e.currentTarget; if (POP && POP._t === btn) { closePop(); return; }
    keepSel(); const s = getSelection(); const a0 = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement).closest('a');
    const p = pop(btn, '<div class="row"><input type="url" placeholder="Paste a link" value="' + A.esc(a0 ? a0.getAttribute('href') : '') + '"><button class="btn sm" data-ok>Add</button>' + (a0 ? '<button class="btn g sm" data-rm>Remove</button>' : '') + '</div>');
    const inp = $('input', p); inp.focus();
    const ok = () => { let u = inp.value.trim(); if (!u) return closePop(); if (!/^(https?:|mailto:)/i.test(u)) u = 'https://' + u; closePop(); if (SAVED && SAVED.collapsed && !a0) { restoreSel(); document.execCommand('insertHTML', false, '<a href="' + A.esc(u) + '">' + A.esc(u) + '</a>'); dirty(); } else cmd('createLink', u); };
    $('[data-ok]', p).onclick = ok; inp.onkeydown = e2 => { if (e2.key === 'Enter') { e2.preventDefault(); ok(); } };
    const rm = $('[data-rm]', p); if (rm) rm.onclick = () => { closePop(); restoreSel(); const r = document.createRange(); r.selectNode(a0); const s2 = getSelection(); s2.removeAllRanges(); s2.addRange(r); document.execCommand('unlink'); dirty(); };
  };
  $('[data-img]', t).onclick = () => { keepSel(); addMedia('image/*'); };
  $('[data-aud]', t).onclick = () => { keepSel(); addMedia('audio/*'); };
  $('[data-vid]', t).onclick = () => { keepSel(); addMedia('video/mp4,video/webm,video/quicktime'); };
  $('[data-q]', t).onclick = e => {
    const btn = e.currentTarget; if (POP && POP._t === btn) { closePop(); return; }
    const p = pop(btn, '<div class="lst"><button data-k="b">Block quote</button><button data-k="p"><span style="font-family:var(--serif);font-style:italic">Pull quote</span><small>big, centered</small></button></div>');
    $$('[data-k]', p).forEach(x => x.onclick = () => { closePop(); cmd('formatBlock', '<blockquote>'); const b = curBlock(); if (b && b.tagName === 'BLOCKQUOTE') b.classList.toggle('pull', x.dataset.k === 'p'); dirty(); });
  };
  $('[data-more]', t).onclick = e => {
    const btn = e.currentTarget; if (POP && POP._t === btn) { closePop(); return; }
    const p = pop(btn, '<div class="lst"><button data-k="hr">Divider</button><button data-k="fn">Footnote</button><button data-k="fold">Collapsed content<small>tap to open</small></button><button data-k="poem">Poetry<small>keeps your spacing</small></button><button data-k="poll">Poll</button><button data-k="code">Code block</button></div>');
    $$('[data-k]', p).forEach(x => x.onclick = () => { closePop(); more(x.dataset.k); });
  };
  body.addEventListener('keyup', () => { keepSel(); syncTool(); });
  body.addEventListener('mouseup', () => { keepSel(); syncTool(); });
  document.addEventListener('selectionchange', () => { if (E && ed.contains(document.activeElement) && document.activeElement.classList.contains('ebody')) { keepSel(); syncTool(); } });
}
function more(k) {
  if (k === 'hr') { insertBlock(document.createElement('hr')); return; }
  if (k === 'code') { cmd('formatBlock', '<pre>'); return; }
  if (k === 'poem') return poemBlock();
  if (k === 'poll') { const d = insertBlock(pollBlk(null, '', ['', ''])); setTimeout(() => $('[data-q]', d).focus(), 30); return; }
  if (k === 'fold') { const d = insertBlock(foldBlk('', '<p><br></p>')); setTimeout(() => caretTo($('.ft', d), true), 30); return; }
  if (k === 'fn') {
    restoreSel(); const key = 'k' + rid(); E.notes[key] = '';
    const sel = getSelection(); let r = sel.rangeCount ? sel.getRangeAt(0) : null; const body = $('.ebody', ed);
    if (!r || !body.contains(r.startContainer)) { const p = body.lastElementChild || body.appendChild(document.createElement('p')); r = document.createRange(); r.selectNodeContents(p); r.collapse(false); }
    if (r.startContainer === body) { const p = body.children[Math.max(0, r.startOffset - 1)] || body.appendChild(document.createElement('p')); r = document.createRange(); r.selectNodeContents(p); r.collapse(false); }
    r.collapse(false); const sup = document.createElement('sup'); sup.className = 'fn'; sup.contentEditable = 'false'; sup.dataset.k = key; sup.textContent = '*';
    r.insertNode(sup); const tn = document.createTextNode('\u200b'); sup.after(tn); const r2 = document.createRange(); r2.setStart(tn, 1); r2.collapse(true); sel.removeAllRanges(); sel.addRange(r2);
    notesUI(); dirty(); const n = $('.enote[data-k="' + key + '"] div', ed); if (n) { n.scrollIntoView({ block: 'center' }); n.focus(); }
  }
}
function poemBlock() { const b = curBlock(); const d = document.createElement('div'); d.className = 'poem'; if (b && b.tagName === 'P' && b.textContent.trim()) { d.innerHTML = b.innerHTML; b.replaceWith(d); } else insertBlock(d); if (!d.innerHTML) d.innerHTML = ''; caretTo(d); dirty(); }
function notesUI() {
  const box = $('[data-notes]', ed); if (!box) return;
  const sups = $$('.ebody sup.fn', ed); box.hidden = !sups.length;
  sups.forEach((s, i) => s.textContent = i + 1);
  box.innerHTML = '<b>Footnotes</b>' + sups.map((s, i) => '<div class="enote" data-k="' + s.dataset.k + '"><span>' + (i + 1) + '.</span><div contenteditable="true"></div></div>').join('');
  $$('.enote', box).forEach(n => { const d = $('div', n); d.innerHTML = R().clean(E.notes[n.dataset.k] || ''); d.oninput = () => { E.notes[n.dataset.k] = d.innerHTML; dirty(); }; });
}
function colorPop(btn, hl) {
  if (POP && POP._t === btn) { closePop(); return; }
  keepSel();
  const C = hl ? ['#fff3a3', '#ffd6e7', '#d3f9d8', '#d0ebff', '#e5dbff', '#ffe8cc', '#ffc9c9', '#eeeeee'] : ['#363737', '#9b1c47', '#d6336c', '#e8590c', '#c08a00', '#2b8a3e', '#1c63c9', '#6741d9', '#862e9c', '#868e96', '#0c8599', '#ff6719', '#f06595', '#94d82d', '#22b8cf', '#845ef7'];
  const p = pop(btn, '<div class="sw"><button class="none" data-c="" title="None"></button>' + C.map(c => '<button data-c="' + c + '" style="background:' + c + '"></button>').join('') + '</div>');
  $$('[data-c]', p).forEach(b => b.onclick = () => {
    closePop(); restoreSel(); const c = b.dataset.c;
    if (hl) { try { document.execCommand('styleWithCSS', false, true); document.execCommand('hiliteColor', false, c || 'transparent'); } finally { document.execCommand('styleWithCSS', false, false); } }
    else { try { document.execCommand('styleWithCSS', false, true); document.execCommand('foreColor', false, c || '#363737'); } finally { document.execCommand('styleWithCSS', false, false); } if (c) $('.etool', ed).style.setProperty('--tc', c); }
    keepSel(); dirty();
  });
}

/* ---------- media ---------- */
function pick(accept) { return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => res(i.files[0] || null); i.addEventListener('cancel', () => res(null)); i.click(); }); }
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/aac': 'aac', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/ogg': 'ogg', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
async function shrink(f) {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 2.5e6) return f;
  try { const bm = await createImageBitmap(f); const s = Math.min(1, 2000 / bm.width); if (s >= 1 && f.size < 8e6) return f; const c = document.createElement('canvas'); c.width = Math.round(bm.width * s); c.height = Math.round(bm.height * s); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); const keep = f.type !== 'image/jpeg'; const b = await new Promise(r => c.toBlob(r, keep ? 'image/png' : 'image/jpeg', .88)); return b && b.size < f.size ? new File([b], f.name, { type: b.type }) : f; } catch (e) { return f; }
}
async function upload(f0) {
  const A = R(); const f = await shrink(f0);
  let ext = EXT[f.type] || (f.name.split('.').pop() || '').toLowerCase(); if (ext === 'jpeg') ext = 'jpg';
  if (!/^(gif|png|jpg|webp|mp3|m4a|aac|wav|ogg|mp4|webm|mov)$/.test(ext)) throw new Error('type');
  if (f.size > 50 * 1024 * 1024) { A.toast('That file is over 50 MB'); throw new Error('big'); }
  const g = await A.sb.auth.getSession(); const t = g.data.session.access_token;
  const p = A.ME + '/art/' + rid() + '.' + ext;
  const r = await fetch(A.W + '/up?b=media&p=' + encodeURIComponent(p), { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': f.type || 'application/octet-stream' }, body: f });
  if (!r.ok) throw new Error('up ' + r.status);
  return A.W + '/pp/' + p;
}
window.edUpload = f => upload(f);
async function addMedia(accept, file) {
  const A = R(); const f = file || await pick(accept); if (!f) return;
  const ph = document.createElement('div'); ph.className = 'upl'; ph.contentEditable = 'false'; ph.innerHTML = 'Uploading ' + A.esc(f.name) + '<i></i>';
  insertBlock(ph);
  try {
    const u = await upload(f); let node;
    if (f.type.startsWith('image/')) { node = document.createElement('figure'); node.innerHTML = '<img src="' + A.esc(u) + '" alt=""><figcaption></figcaption>'; mediaFig(node); }
    else if (f.type.startsWith('audio/')) node = audBlk(u, f.name.replace(/\.[^.]+$/, ''));
    else { node = document.createElement('figure'); node.innerHTML = '<video src="' + A.esc(u) + '" controls playsinline preload="metadata"></video>'; mediaFig(node); }
    ph.replaceWith(node); dirty();
  } catch (e) { ph.remove(); if (e.message !== 'big') A.toast(e.message === 'type' ? 'That kind of file can’t go in an article' : 'Upload failed, try again'); }
}
function wireBody(body) {
  body.addEventListener('input', () => { dirty(); if ($$('sup.fn', body).length !== $$('.enote', ed).length) notesUI(); });
  body.addEventListener('focus', () => { if (!body.firstElementChild) body.innerHTML = '<p><br></p>'; });
  body.addEventListener('keydown', e => {
    const b = curBlockNoRestore();
    if (e.key === 'Enter' && !e.shiftKey && b && b.classList && b.classList.contains('poem')) { e.preventDefault(); document.execCommand('insertLineBreak'); return; }
    if (e.key === 'Tab' && b && b.classList && b.classList.contains('poem')) { e.preventDefault(); document.execCommand('insertText', false, '    '); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('[data-link]', ed).click(); }
  });
  body.addEventListener('paste', e => {
    const fs = [...(e.clipboardData.files || [])]; if (fs.length) { e.preventDefault(); keepSel(); fs.forEach(f => addMedia('', f)); return; }
    const t = e.clipboardData.getData('text/plain'); if (t == null) return; e.preventDefault();
    const b = curBlockNoRestore(); if (b && b.classList && b.classList.contains('poem')) { document.execCommand('insertText', false, t); return; }
    const parts = t.replace(/\r/g, '').split(/\n{2,}/);
    if (parts.length === 1) document.execCommand('insertText', false, t);
    else document.execCommand('insertHTML', false, parts.map(x => '<p>' + R().esc(x).replace(/\n/g, '<br>') + '</p>').join(''));
  });
  body.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  body.addEventListener('drop', e => { const fs = [...e.dataTransfer.files]; if (!fs.length) return; e.preventDefault(); const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(e.clientX, e.clientY) : null; if (r) { const s = getSelection(); s.removeAllRanges(); s.addRange(r); keepSel(); } fs.forEach(f => addMedia('', f)); });
  body.addEventListener('click', e => { if (e.target.closest('.szb')) return; $$('.sel', body).forEach(x => x.classList.remove('sel')); const f = e.target.closest('figure'); if (f && e.target.tagName === 'IMG') f.classList.add('sel'); });
}

/* ---------- popovers ---------- */
function closePop() { if (POP) { POP.remove(); POP = null; } }
function pop(btn, html) {
  closePop(); const p = document.createElement('div'); p.className = 'pop'; p._t = btn; p.innerHTML = html; document.body.appendChild(p); POP = p;
  const r = btn.getBoundingClientRect(); let x = r.left, y = r.bottom + 6;
  if (x + p.offsetWidth > innerWidth - 8) x = innerWidth - 8 - p.offsetWidth; if (y + p.offsetHeight > innerHeight - 8) y = Math.max(8, r.top - p.offsetHeight - 6);
  p.style.left = Math.max(8, x) + 'px'; p.style.top = y + 'px';
  p.addEventListener('mousedown', e => { if (!e.target.closest('input')) e.preventDefault(); });
  return p;
}
document.addEventListener('mousedown', e => { if (POP && !POP.contains(e.target) && !POP._t.contains(e.target)) closePop(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && POP) closePop(); });
addEventListener('beforeunload', e => { if (E && E.dirty) { save(); e.preventDefault(); e.returnValue = ''; } });
})();

/* Patient Education Diagrams gallery.
   Data: patientDiagrams (metadata/diagrams.js, generated), patientDiagramsCustom (metadata/custom-diagrams.js, hand-edited),
         patientDiagramCategories / patientDiagramCollections / patientEducationTopics (categories/categories.js).
   Nothing here lists diagrams by hand: cards, chips and collections are all built from those arrays.
   Extension points (window.PatientDiagrams):
     registerAction({id, label, order, isAvailable(d), run(d, ctx)})  add a card button (e.g. a future "Draw online")
     open(id)  open the label editor            on('use', fn)  hear about open/download/print (also a DOM CustomEvent "patientdiagram:use")
   The label editor works on the vector source in svg/<id>.js, so a drawing layer can later sit on top of the same SVG. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: keep in memory only */ } }
  };
  const FAV = 'pd-favorites', REC = 'pd-recent', LBL = 'pd-labels-on', MAX_RECENT = 10;

  // ---------- data ----------
  const builtIn = typeof patientDiagrams !== 'undefined' ? patientDiagrams : [];
  const custom = typeof patientDiagramsCustom !== 'undefined' ? patientDiagramsCustom : [];
  const byId = new Map();
  builtIn.forEach(d => byId.set(d.id, d));
  custom.forEach(d => { if (d && d.id && d.title && d.pdf) byId.set(d.id, Object.assign({ custom: true, keywords: [], topics: [] }, d)); });
  const all = [...byId.values()];
  const cats = (typeof patientDiagramCategories !== 'undefined' ? patientDiagramCategories : []).filter(c => all.some(d => d.category === c.name));
  all.filter(d => !cats.some(c => c.name === d.category)).forEach(d => { if (!cats.some(c => c.name === d.category)) cats.push({ name: d.category, system: d.category, description: '' }); });
  const colls = (typeof patientDiagramCollections !== 'undefined' ? patientDiagramCollections : []).map(c => ({ ...c, diagrams: c.diagrams.filter(id => byId.has(id)) })).filter(c => c.diagrams.length);
  const topics = (typeof patientEducationTopics !== 'undefined' ? patientEducationTopics : []).map(t => ({ ...t, diagrams: t.diagrams.filter(id => byId.has(id)) })).filter(t => t.diagrams.length);
  const catOf = name => cats.find(c => c.name === name) || { name, system: name };
  all.forEach(d => {
    d._search = norm([d.title, d.category, d.group || '', d.system || catOf(d.category).system, d.description, (d.keywords || []).join(' '),
      (d.topics || []).map(t => (topics.find(x => x.id === t) || {}).name || t).join(' ')].join(' '));
  });

  // ---------- state ----------
  let favs = new Set(store.get(FAV, []).filter(id => byId.has(id)));
  let recent = store.get(REC, []).filter(id => byId.has(id));
  let labelsOn = store.get(LBL, {});      // per-card PDF choice: id → false when the user picked "no labels"
  const state = { q: '', cat: 'All', group: '', topic: '', coll: '' };
  const hashState = () => { try { const p = new URLSearchParams(location.hash.slice(1)); return { cat: p.get('cat'), group: p.get('group'), topic: p.get('topic'), coll: p.get('collection'), view: p.get('view'), q: p.get('q') }; } catch (e) { return {}; } };
  function writeHash() {
    const p = new URLSearchParams();
    if (state.cat !== 'All') p.set('cat', state.cat); if (state.group) p.set('group', state.group); if (state.topic) p.set('topic', state.topic); if (state.coll) p.set('collection', state.coll); if (state.q) p.set('q', state.q);
    if (viewer.id) p.set('view', viewer.id);
    const h = p.toString(); try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { /* file:// in some browsers */ }
  }

  // ---------- events / extension API ----------
  const listeners = {};
  function emit(type, d, extra) {
    if (type === 'use') { recent = [d.id, ...recent.filter(x => x !== d.id)].slice(0, MAX_RECENT); store.set(REC, recent); renderRecent(); }
    (listeners[type] || []).forEach(fn => { try { fn(d, extra); } catch (e) { console.error(e); } });
    try { document.dispatchEvent(new CustomEvent('patientdiagram:' + type, { detail: { id: d.id, diagram: d, ...extra } })); } catch (e) { /* old browsers */ }
  }
  const actions = [];
  let ready = false;
  const API = window.PatientDiagrams = {
    diagrams: all, categories: cats, collections: colls, topics,
    registerAction(a) { if (!a || !a.id || typeof a.run !== 'function') throw new Error('registerAction needs id and run'); actions.push(Object.assign({ order: 50, isAvailable: () => true }, a)); actions.sort((x, y) => x.order - y.order); render(); },
    on(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    open: id => openViewer(id),
    isFavorite: id => favs.has(id)
  };

  // ---------- built-in actions ----------
  const pdfFor = (d, on) => (on || !d.pdfUnlabeled) ? d.pdf : d.pdfUnlabeled;
  const fileName = (d, on) => d.id + (on || !d.pdfUnlabeled ? '' : '-unlabeled') + '.pdf';
  API.registerAction({ id: 'edit', label: 'Choose labels', order: 10, isAvailable: d => !!d.source, run: d => openViewer(d.id) });
  API.registerAction({ id: 'open', label: 'Open PDF', order: 20, run: (d, c) => { window.open(pdfFor(d, c.labels), '_blank', 'noopener'); emit('use', d, { action: 'open' }); } });
  API.registerAction({ id: 'download', label: 'Download PDF', order: 30, run: (d, c) => { const a = document.createElement('a'); a.href = pdfFor(d, c.labels); a.download = fileName(d, c.labels); document.body.appendChild(a); a.click(); a.remove(); emit('use', d, { action: 'download' }); } });
  API.registerAction({ id: 'print', label: 'Print', order: 40, run: (d, c) => quickPrint(d, c.labels) });

  // ---------- printing ----------
  const printBox = $('pd-print');
  let pageStyle = null;
  function printSVG(d, svgMarkup, landscape) {
    printBox.innerHTML = '<div class="pd-p-page"><h1>' + esc(d.title) + '</h1><div class="pd-p-fig">' + svgMarkup + '</div><div class="pd-p-ft">' + esc((window.ATLAS_MANIFEST && ATLAS_MANIFEST.site && ATLAS_MANIFEST.site.title) || '') + '</div></div>';
    if (!pageStyle) { pageStyle = document.createElement('style'); document.head.appendChild(pageStyle); }
    pageStyle.textContent = '@page{size:letter ' + (landscape ? 'landscape' : 'portrait') + ';margin:0.35in}';
    document.body.classList.add('pd-printing', landscape ? 'pd-land' : 'pd-port');
    const done = () => { document.body.classList.remove('pd-printing', 'pd-land', 'pd-port'); printBox.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => { window.print(); setTimeout(() => { if (document.body.classList.contains('pd-printing') && !matchMedia('print').matches) done(); }, 1000); }, 60);
    emit('use', d, { action: 'print' });
  }
  function quickPrint(d, on) {
    if (d.source) return loadSource(d).then(src => printSVG(d, labelled(src.svg, on ? null : new Set(src.labels.map((_, i) => i)), 'remove'), src.landscape)).catch(() => printPDF(d, on));
    printPDF(d, on);
  }
  function printPDF(d, on) { // custom diagrams: print the PDF through a hidden frame, or open it if the browser blocks that
    const f = document.createElement('iframe'); f.className = 'pd-frame'; f.title = 'Print ' + d.title; f.src = pdfFor(d, on);
    f.onload = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(f.src, '_blank', 'noopener'); } setTimeout(() => f.remove(), 60000); };
    document.body.appendChild(f); emit('use', d, { action: 'print' });
  }

  // ---------- vector sources (script files, so they load from file:// too) ----------
  const sources = {};
  function loadSource(d) {
    if (window.PD_SVG && PD_SVG[d.id]) return Promise.resolve(PD_SVG[d.id]);
    if (sources[d.id]) return sources[d.id];
    return (sources[d.id] = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = d.source; s.async = true;
      s.onload = () => (window.PD_SVG && PD_SVG[d.id]) ? res(PD_SVG[d.id]) : rej(new Error('no source'));
      s.onerror = () => { delete sources[d.id]; rej(new Error('load failed')); };
      document.head.appendChild(s);
    }));
  }
  /** svg markup with hidden labels removed or reduced to blank write-in lines */
  function labelled(svg, hidden, mode) {
    if (!hidden || !hidden.size) return svg;
    return svg.replace(/<g class="pdl" data-i="(\d+)">/g, (m, i) => hidden.has(+i) ? '<g class="pdl ' + (mode === 'blank' ? 'pdl-blank' : 'pdl-off') + '" data-i="' + i + '">' : m);
  }

  // ---------- gallery ----------
  const grid = $('pd-grid'), q = $('pd-q');
  function chip(label, pressed, data, extra) { return '<button type="button" class="pd-chip' + (extra || '') + '" aria-pressed="' + pressed + '" ' + data + '>' + label + '</button>'; }
  function renderChips() {
    const n = name => all.filter(d => d.category === name).length;
    $('pd-cats').innerHTML = chip('All <span>' + all.length + '</span>', state.cat === 'All', 'data-cat="All"') +
      cats.filter(c => !(c.groups && c.groups.length)).map(c => chip(esc(c.name) + ' <span>' + n(c.name) + '</span>', state.cat === c.name, 'data-cat="' + esc(c.name) + '"')).join('') +
      chip('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>Favorites <span>' + favs.size + '</span>', state.cat === 'Favorites', 'data-cat="Favorites"', ' pd-chip-fav');
    // grouped categories (surgery): always shown as their own labelled row of body-system chips, never as one large chip
    const sub = $('pd-subcats'), gcat = cats.find(c => c.groups && c.groups.length);
    if (sub) {
      const groups = gcat ? gcat.groups.filter(g => all.some(d => d.category === gcat.name && d.group === g.name)) : [];
      sub.hidden = !groups.length;
      if (groups.length) {
        sub.setAttribute('aria-label', gcat.name + ' by body system');
        sub.innerHTML = '<span class="pd-sublab">' + esc(gcat.name) + ' by body system</span>' +
          groups.map(g => chip(esc(g.name) + ' <span>' + all.filter(d => d.category === gcat.name && d.group === g.name).length + '</span>', state.cat === gcat.name && state.group === g.name, 'data-cat="' + esc(gcat.name) + '" data-group="' + esc(g.name) + '"')).join('');
      }
    }
    $('pd-topics').innerHTML = topics.map(t => chip(esc(t.name), state.topic === t.id, 'data-topic="' + esc(t.id) + '"')).join('');
    $('pd-colls').innerHTML = colls.map(c => '<button type="button" class="pd-coll" aria-pressed="' + (state.coll === c.id) + '" data-coll="' + esc(c.id) + '"><b>' + esc(c.name) + '</b><span>' + esc(c.description || '') + '</span><small>' + c.diagrams.length + ' diagrams</small></button>').join('');
    if (state.topic) $('pd-topics-wrap').open = true; if (state.coll) $('pd-colls-wrap').open = true;
  }
  function matches(d) {
    if (state.cat === 'Favorites' ? !favs.has(d.id) : state.cat !== 'All' && d.category !== state.cat) return false;
    if (state.group && d.group !== state.group) return false;
    if (state.topic && !(topics.find(t => t.id === state.topic) || { diagrams: [] }).diagrams.includes(d.id)) return false;
    if (state.coll && !(colls.find(c => c.id === state.coll) || { diagrams: [] }).diagrams.includes(d.id)) return false;
    const ts = norm(state.q).split(' ').filter(Boolean);
    return ts.every(t => d._search.includes(t));
  }
  function order(list) {
    const ref = state.coll ? colls.find(c => c.id === state.coll) : state.topic ? topics.find(t => t.id === state.topic) : null;
    return ref ? list.sort((a, b) => ref.diagrams.indexOf(a.id) - ref.diagrams.indexOf(b.id)) : list;
  }
  const heart = on => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"' + (on ? ' fill="currentColor"' : '') + '/></svg>';
  function card(d) {
    const on = labelsOn[d.id] !== false, hasB = !!d.pdfUnlabeled, cat = catOf(d.category);
    const btns = actions.filter(a => a.isAvailable(d)).map(a => '<button type="button" class="btn' + (a.id === 'edit' ? ' primary' : '') + '" data-act="' + esc(a.id) + '" data-id="' + esc(d.id) + '">' + esc(a.label) + '<span class="vh"> ' + esc(d.title) + '</span></button>').join('');
    return '<article class="pd-card" role="listitem" data-id="' + esc(d.id) + '">' +
      '<button type="button" class="pd-thumb" data-act="' + (d.source ? 'edit' : 'open') + '" data-id="' + esc(d.id) + '" aria-label="' + (d.source ? 'Open ' : 'Open PDF of ') + esc(d.title) + '"><img src="' + esc(d.thumbnail) + '" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'noimg\')"></button>' +
      '<div class="pd-cbody"><div class="pd-ctop"><span class="pd-cat">' + esc(d.category) + (d.group ? ' · ' + esc(d.group) : '') + '</span>' +
      '<button type="button" class="pd-fav" data-fav="' + esc(d.id) + '" aria-pressed="' + favs.has(d.id) + '" aria-label="' + (favs.has(d.id) ? 'Remove ' : 'Add ') + esc(d.title) + (favs.has(d.id) ? ' from favorites' : ' to favorites') + '">' + heart(favs.has(d.id)) + '</button></div>' +
      '<h3>' + esc(d.title) + '</h3><p>' + esc(d.description) + '</p><p class="pd-sys">' + esc(d.system || cat.system) + (d.labels ? ' · ' + d.labels + ' labels' : '') + '</p>' +
      (hasB ? '<div class="pd-lbl" role="group" aria-label="PDF version for ' + esc(d.title) + '"><span>PDF</span><button type="button" data-lbl="' + esc(d.id) + '" data-v="1" aria-pressed="' + on + '">Labels on</button><button type="button" data-lbl="' + esc(d.id) + '" data-v="0" aria-pressed="' + !on + '">Labels off</button></div>' : '') +
      '<div class="pd-acts">' + btns + '</div></div></article>';
  }
  function render() {
    if (!ready || !grid) return;
    const list = order(all.filter(matches));
    grid.innerHTML = list.map(card).join('');
    $('pd-empty').hidden = list.length > 0;
    const parts = [];
    if (state.cat !== 'All') parts.push(state.cat); if (state.group) parts.push(state.group);
    if (state.topic) parts.push((topics.find(t => t.id === state.topic) || {}).name);
    if (state.coll) parts.push((colls.find(c => c.id === state.coll) || {}).name);
    if (state.q) parts.push('“' + state.q + '”');
    $('pd-count').textContent = list.length + ' of ' + all.length + ' diagrams' + (parts.length ? ' · ' + parts.join(' · ') : '');
    $('pd-reset').hidden = !parts.length;
  }
  function renderRecent() {
    const box = $('pd-recent'); if (!box) return;
    const list = recent.map(id => byId.get(id)).filter(Boolean);
    $('pd-recent-sec').hidden = !list.length;
    box.innerHTML = list.map(d => '<button type="button" class="pd-rc" role="listitem" data-act="' + (d.source ? 'edit' : 'open') + '" data-id="' + esc(d.id) + '"><img src="' + esc(d.thumbnail) + '" alt="" loading="lazy"><span>' + esc(d.title) + '</span></button>').join('') +
      '<button type="button" class="btn pd-rc-clear" id="pd-rc-clear">Clear</button>';
  }
  function update() { renderChips(); render(); writeHash(); }

  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.cat) { state.cat = t.dataset.cat; state.group = t.dataset.group || ''; update(); return; }
    if (t.dataset.topic) { state.topic = state.topic === t.dataset.topic ? '' : t.dataset.topic; update(); return; }
    if (t.dataset.coll) { state.coll = state.coll === t.dataset.coll ? '' : t.dataset.coll; update(); if (state.coll) grid.scrollIntoView({ block: 'nearest' }); return; }
    if (t.dataset.fav) {
      const id = t.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); store.set(FAV, [...favs]);
      const keep = document.activeElement === t; renderChips(); render();
      if (keep) { const n = grid.querySelector('[data-fav="' + CSS.escape(id) + '"]'); if (n) n.focus(); else q.focus(); }
      return;
    }
    if (t.dataset.lbl) {
      labelsOn[t.dataset.lbl] = t.dataset.v === '1'; if (labelsOn[t.dataset.lbl]) delete labelsOn[t.dataset.lbl]; store.set(LBL, labelsOn);
      t.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === t)));
      return;
    }
    if (t.id === 'pd-rc-clear') { recent = []; store.set(REC, recent); renderRecent(); q.focus(); return; }
    if (t.id === 'pd-reset') { Object.assign(state, { q: '', cat: 'All', group: '', topic: '', coll: '' }); q.value = ''; update(); q.focus(); return; }
    if (t.dataset.act && t.dataset.id) {
      const d = byId.get(t.dataset.id), a = actions.find(x => x.id === t.dataset.act);
      if (d && a) { lastFocus = t; a.run(d, { labels: labelsOn[d.id] !== false, trigger: t }); }
    }
  });
  let qt; if (q) q.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { state.q = q.value.trim(); render(); writeHash(); }, 80); });

  // ---------- label editor (viewer) ----------
  const V = $('pd-viewer'), fig = $('pd-v-fig'), listEl = $('pd-v-list');
  const viewer = { id: null, src: null, hidden: new Set(), mode: 'remove' };
  let lastFocus = null;
  function applyLabels() {
    fig.querySelectorAll('.pdl').forEach(g => { const i = +g.dataset.i, off = viewer.hidden.has(i); g.classList.toggle('pdl-off', off && viewer.mode === 'remove'); g.classList.toggle('pdl-blank', off && viewer.mode === 'blank'); });
    listEl.querySelectorAll('input').forEach(cb => { cb.checked = !viewer.hidden.has(+cb.value); });
  }
  function openViewer(id) {
    const d = byId.get(id); if (!d || !d.source) return;
    lastFocus = lastFocus || document.activeElement;
    viewer.id = id; viewer.hidden = new Set(); $('pd-v-title').textContent = d.title;
    fig.innerHTML = '<p class="pd-v-loading">Loading…</p>'; fig.setAttribute('aria-label', d.title + ' diagram');
    $('pd-v-pdfs').innerHTML = '<a class="btn" href="' + esc(d.pdf) + '" target="_blank" rel="noopener">PDF with labels</a>' + (d.pdfUnlabeled ? '<a class="btn" href="' + esc(d.pdfUnlabeled) + '" target="_blank" rel="noopener">PDF without labels</a>' : '');
    V.hidden = false; document.body.classList.add('pd-modal'); $('pd-main').setAttribute('inert', ''); $('pd-v-close').focus();
    loadSource(d).then(src => {
      if (viewer.id !== id) return;
      viewer.src = src; fig.innerHTML = src.svg; fig.classList.toggle('land', !!src.landscape);
      listEl.innerHTML = src.labels.map((t, i) => '<li><label><input type="checkbox" value="' + i + '" checked> ' + esc(t) + '</label></li>').join('');
      $('pd-v-nolabels').hidden = src.labels.length > 0; ['pd-v-all', 'pd-v-none'].forEach(b => { $(b).disabled = !src.labels.length; });
      applyLabels();
    }).catch(() => { fig.innerHTML = '<p class="pd-v-loading">This diagram could not be loaded. Use the PDFs instead.</p>'; });
    emit('use', d, { action: 'view' }); writeHash();
  }
  function closeViewer() {
    if (V.hidden) return;
    V.hidden = true; document.body.classList.remove('pd-modal'); $('pd-main').removeAttribute('inert'); viewer.id = null; viewer.src = null; fig.innerHTML = '';
    writeHash(); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); lastFocus = null;
  }
  if (V) {
    listEl.addEventListener('change', e => { const i = +e.target.value; e.target.checked ? viewer.hidden.delete(i) : viewer.hidden.add(i); applyLabels(); });
    V.querySelectorAll('input[name="pd-mode"]').forEach(r => r.addEventListener('change', () => { viewer.mode = r.value; applyLabels(); }));
    $('pd-v-all').addEventListener('click', () => { viewer.hidden.clear(); applyLabels(); });
    $('pd-v-none').addEventListener('click', () => { viewer.hidden = new Set((viewer.src ? viewer.src.labels : []).map((_, i) => i)); applyLabels(); });
    $('pd-v-close').addEventListener('click', closeViewer);
    $('pd-v-print').addEventListener('click', () => { if (viewer.src) printSVG(byId.get(viewer.id), labelled(viewer.src.svg, viewer.hidden, viewer.mode), viewer.src.landscape); });
    // click on a label in the figure toggles it too
    fig.addEventListener('click', e => { const g = e.target.closest('.pdl'); if (!g) return; const i = +g.dataset.i; viewer.hidden.has(i) ? viewer.hidden.delete(i) : viewer.hidden.add(i); applyLabels(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !V.hidden && !V.contains(e.target)) { e.preventDefault(); closeViewer(); } });
    V.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); closeViewer(); return; }
      if (e.key !== 'Tab') return;
      const f = [...V.querySelectorAll('button:not([disabled]),a[href],input')].filter(x => x.offsetParent !== null);
      if (!f.length) return; const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  // ---------- start ----------
  const h = hashState();
  if (h.cat && (h.cat === 'Favorites' || cats.some(c => c.name === h.cat))) state.cat = h.cat;
  if (h.group && (catOf(state.cat).groups || []).some(g => g.name === h.group)) state.group = h.group;
  if (h.topic && topics.some(t => t.id === h.topic)) state.topic = h.topic;
  if (h.coll && colls.some(c => c.id === h.coll)) state.coll = h.coll;
  if (h.q && q) { state.q = h.q; q.value = h.q; }
  ready = true;
  renderChips(); render(); renderRecent();
  if (h.view && byId.has(h.view)) openViewer(h.view);
})();

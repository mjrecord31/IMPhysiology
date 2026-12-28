/*
  IM Pharmacology Atlas: page engine
  ==================================
  Reads window.IMPHARM (data-*.js) and window.IMPHARM_ART (art-*.js) and fills the mounts the page generator writes:
    <div class="ipa-mount" data-ipa="finder">                       overview finder (search by drug, class, target, receptor)
    <div class="ipa-mount" data-ipa="explorer" data-views="a,b">    anatomy explorer: view tabs + clickable structures + side panel
    <div class="ipa-mount" data-ipa="module" data-mod="id">         mechanism atlas: class chips, badges on the scene, 5-step ribbon, detail card
  Every diagram is a .pfig with a .pfig-svgwrap, so the site's zoom, pan, full screen and text panel work unchanged.
  Public: window.IMPharmAtlas = { reveal(id), has(id), searchDocs() }.   Ids: ipa-c-<class>, ipa-d-<drug>, ipa-s-<structure>.
*/
(function () {
  'use strict';
  var D = window.IMPHARM, ART = window.IMPHARM_ART;
  if (!D || !ART) return;
  D.link();
  var C = D.classes, G = D.drugs, S = D.structures, MOD = D.modules;
  var M = window.ATLAS_MANIFEST || {}, ROOT = document.body.getAttribute('data-root') || '';

  /* ---------------------------------------------------------------- utils */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function list(a) { return '<ul>' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function onKey(elm, fn) { elm.addEventListener('click', fn); elm.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } }); }
  function pageHref(spec) { return M.inline ? spec + '-pharmacology.html' : ROOT + spec + '/pharmacology.html'; }
  function sysName(k) { return (D.systems[k] || { name: k }).name; }
  var uid = 0;

  /* shared arrow markers, once per page */
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" class="ipa-defs" aria-hidden="true" focusable="false"><defs>' +
    '<marker id="ipa-mk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" class="ipa-mk"/></marker>' +
    '<marker id="ipa-mk-bar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M5,0 L5,10" class="ipa-mk-bar"/></marker></defs></svg>');

  /* ---------------------------------------------------------------- scene rendering */
  function renderScene(wrap, scene, explore) {
    var a = ART[scene](), id = 'ipa-desc-' + (++uid);
    var vb = a.vb.split(' ');
    wrap.innerHTML = '<svg class="ipa-svg' + (explore ? ' ipa-explore' : '') + '" data-scene="' + scene + '" viewBox="' + a.vb + '" role="group" aria-label="' + esc(a.title) +
      '" aria-describedby="' + id + '"><desc id="' + id + '">' + esc(a.desc) + '</desc>' + a.svg + '<g class="pa-badges"></g></svg>';
    var svg = wrap.firstChild;
    svg.style.setProperty('--ipa-ar', (+vb[2] / +vb[3]).toFixed(3));
    svg.__art = a;
    $$('.pa-s', svg).forEach(function (g) {
      if (explore) { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); }
      else g.removeAttribute('aria-label');
    });
    return svg;
  }
  function drawBadges(svg, classIds, onPick) {
    var a = svg.__art, layer = $('.pa-badges', svg), out = '', lines = '', used = {};
    classIds.forEach(function (cid) {
      var c = C[cid], h = a.hooks[c.hook];
      if (!h) return;
      var key = h[0] + ',' + h[1], off = used[key] || 0; used[key] = off + 1;
      var bx = h[0], by = h[1] + off * 28, w = Math.max(44, c.short.length * 7.6 + 22);
      var ang = Math.atan2(h[3] - by, h[2] - bx), tx = h[2], ty = h[3];
      var bar = 'M' + (tx - 7 * Math.sin(ang)).toFixed(1) + ',' + (ty + 7 * Math.cos(ang)).toFixed(1) + ' L' + (tx + 7 * Math.sin(ang)).toFixed(1) + ',' + (ty - 7 * Math.cos(ang)).toFixed(1);
      lines += '<g class="pa-lead" data-cls="' + cid + '"><path class="bl" d="M' + bx + ',' + by + ' L' + tx + ',' + ty + '"/><path class="bt" d="' + bar + '"/></g>';
      out += '<g class="pa-badge" data-cls="' + cid + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(c.name) + '">' +
        '<rect class="under" x="' + (bx - w / 2) + '" y="' + (by - 11) + '" width="' + w + '" height="22" rx="11"/>' +
        '<rect class="halo" x="' + (bx - w / 2 - 5) + '" y="' + (by - 16) + '" width="' + (w + 10) + '" height="32" rx="16"/>' +
        '<rect class="bg" x="' + (bx - w / 2) + '" y="' + (by - 11) + '" width="' + w + '" height="22" rx="11"/>' +
        '<text x="' + bx + '" y="' + (by + 4.5) + '" text-anchor="middle">' + esc(c.short) + '</text></g>';
    });
    /* leader lines sit in their own layer under every pill, so a stacked badge's line runs behind the pills above it */
    layer.innerHTML = '<g class="pa-leads" aria-hidden="true">' + lines + '</g>' + out;
    $$('.pa-badge', layer).forEach(function (b) { onKey(b, function () { onPick(b.getAttribute('data-cls')); }); });
  }
  function highlight(svg, cid) {
    var hl = cid ? (C[cid].hl || []) : [];
    svg.classList.toggle('pa-focus', !!(cid && hl.length));
    $$('[data-p]', svg).forEach(function (g) {
      var parts = g.getAttribute('data-p').split(' ');
      g.classList.toggle('on', parts.some(function (x) { return hl.indexOf(x) >= 0; }));
    });
    $$('.pa-lead', svg).forEach(function (l) { var me = l.getAttribute('data-cls') === cid; l.classList.toggle('sel', me); l.classList.toggle('dim', !!cid && !me); });
    $$('.pa-badge', svg).forEach(function (b) {
      var me = b.getAttribute('data-cls') === cid;
      b.classList.toggle('sel', me); b.classList.toggle('dim', !!cid && !me); b.setAttribute('aria-pressed', String(me));
    });
  }
  function figShell(title, tag, extraCls) {
    var f = document.createElement('div');
    f.className = 'pfig ipa-fig' + (extraCls ? ' ' + extraCls : '');
    f.innerHTML = '<div class="pfig-head"><span class="pfig-title">' + esc(title) + '</span><span class="pfig-tag">' + esc(tag) + '</span></div><div class="pfig-svgwrap"></div><div class="ipa-detail" aria-live="polite"></div>';
    return f;
  }

  /* ---------------------------------------------------------------- shared card builders */
  var STEPS = ['Anatomy', 'Target', 'Mechanism', 'Physiologic effect', 'Clinical use'];
  function ribbon(c) {
    return '<ol class="ipa-ribbon" aria-label="From anatomy to clinical use">' + STEPS.map(function (s, i) {
      return '<li class="r' + (i + 1) + '"><span class="rk"><span class="rn" aria-hidden="true">' + (i + 1) + '</span>' + s + '</span><span class="rv">' + esc((c.chain || [])[i] || '') + '</span></li>';
    }).join('') + '</ol>';
  }
  function drugLine(did) {
    var g = G[did];
    return '<p class="ipa-drugnote"><b>' + esc(g.name) + '.</b> ' + esc(g.note || '') + (g.dose ? ' <span class="ipa-dose">Typical adult dose: ' + esc(g.dose) + '.</span>' : '') + '</p>';
  }
  function classCard(cid, did) {
    var c = C[cid];
    var chips = c.drugs.map(function (d) { return '<button type="button" class="ipa-dchip" data-drug="' + d + '" aria-pressed="' + (d === did) + '">' + esc(G[d].name) + '</button>'; }).join('');
    return '<div class="ipa-card" id="ipa-card-' + cid + '">' + ribbon(c) +
      '<div class="ipa-card-h"><h3>' + esc(c.name) + '</h3><span class="chip">' + esc(sysName(c.sys)) + '</span></div>' +
      '<dl class="ipa-dl"><dt>Target</dt><dd>' + esc(c.target) + '</dd><dt>Mechanism</dt><dd>' + esc(c.mech) + '</dd><dt>Physiologic effect</dt><dd>' + esc(c.phys) + '</dd></dl>' +
      '<h4>Clinical use</h4>' + list(c.uses) +
      (chips ? '<h4>Drugs in this class</h4><div class="ipa-dchips" role="group" aria-label="Drugs in this class">' + chips + '</div>' : '') +
      '<div class="ipa-drugslot">' + (did ? drugLine(did) : '') + '</div>' +
      '<div class="pgrid"><div class="pbox pearl"><b class="pk">Pearl</b><p>' + esc(c.pearl) + '</p></div>' +
      '<div class="pbox hy"><b class="pk">Board point</b><p>' + esc(c.board) + '</p></div>' +
      '<div class="pbox pit"><b class="pk">Pitfall</b><p>' + esc(c.pitfall) + '</p></div></div>' +
      '<h4>Adverse effects</h4>' + list(c.ae) +
      (c.q ? '<details class="reveal ipa-q"><summary><b>Check yourself:</b> ' + esc(c.q.q) + '</summary><p>' + esc(c.q.a) + '</p></details>' : '') +
      '</div>';
  }
  function wireCard(root, cid, onDrug) {
    $$('.ipa-dchip', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var d = b.getAttribute('data-drug'), on = b.getAttribute('aria-pressed') !== 'true';
        $$('.ipa-dchip', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && on)); });
        $('.ipa-drugslot', root).innerHTML = on ? drugLine(d) : '';
        if (onDrug) onDrug(on ? d : null);
      });
    });
  }

  /* ---------------------------------------------------------------- mechanism atlas: one module */
  var mods = {};
  function moduleInit(mount) {
    var mid = mount.getAttribute('data-mod'), m = MOD[mid];
    if (!m) { mount.textContent = ''; return; }
    var st = { mid: mid, cls: null, drug: null };
    var chips = document.createElement('div');
    chips.className = 'ipa-chips'; chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', m.title + ': drug classes');
    chips.innerHTML = '<span class="lab">Drug class</span>' + m.classes.map(function (cid) {
      return '<button type="button" class="ipa-chip" data-cls="' + cid + '" aria-pressed="false">' + esc(C[cid].short) + '<span class="vh"> (' + esc(C[cid].name) + ')</span></button>';
    }).join('');
    var fig = figShell(m.title + ': where the drugs act', 'Mechanism atlas');
    fig.id = 'ipa-fig-' + mid;
    mount.appendChild(chips); mount.appendChild(fig);
    var svg = renderScene($('.pfig-svgwrap', fig), m.scene, false);
    drawBadges(svg, m.classes, pick);
    $$('.ipa-chip', chips).forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-cls')); }); });
    function pick(cid, did) {
      st.cls = cid; st.drug = did || null;
      highlight(svg, cid);
      $$('.ipa-chip', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cls') === cid)); });
      var det = $('.ipa-detail', fig);
      det.innerHTML = classCard(cid, st.drug);
      wireCard(det, cid, function (d) { st.drug = d; });
    }
    pick(m.classes[0]);
    mods[mid] = { mount: mount, fig: fig, pick: pick, st: st };
  }

  /* ---------------------------------------------------------------- anatomy explorer */
  var EXV = {
    body: { label: 'Whole body', scene: 'body' },
    heart: { label: 'Heart and vessels', scene: 'bp' },
    hf: { label: 'Failing heart', scene: 'hf' },
    ap: { label: 'Cardiac action potential', scene: 'ap' },
    angina: { label: 'Oxygen supply and demand', scene: 'o2' },
    lipid: { label: 'Liver and LDL', scene: 'ldl' },
    nephron: { label: 'Nephron', scene: 'nephron' },
    glom: { label: 'Glomerulus and CKD', scene: 'glom' },
    hyperk: { label: 'Potassium handling', scene: 'gutk' },
    mineral: { label: 'CKD mineral metabolism', scene: 'mineral' },
    coag: { label: 'Coagulation', scene: 'coag' },
    platelet: { label: 'Platelet', scene: 'platelet' },
    lysis: { label: 'Fibrinolysis and reversal', scene: 'lysis' },
    airway: { label: 'Airway', scene: 'airway' },
    pv: { label: 'Lung vessels and interstitium', scene: 'pv' },
    dm: { label: 'Endocrine cell and glucose', scene: 'dm' },
    thyroid: { label: 'Thyroid', scene: 'thyroid' },
    hpa: { label: 'Adrenal axis', scene: 'hpa' },
    bone: { label: 'Bone remodelling', scene: 'bone' },
    bug: { label: 'Bacterium', scene: 'bug' },
    fungus: { label: 'Fungal cell', scene: 'fungus' },
    virus: { label: 'Virus life cycle', scene: 'virus' },
    immune: { label: 'Immune synapse', scene: 'immune' },
    synapse: { label: 'Synapse', scene: 'synapse' },
    urate: { label: 'Urate and the gouty joint', scene: 'urate' },
    pressor: { label: 'Vasopressor receptors', scene: 'pressor' },
    ici: { label: 'Immune checkpoints', scene: 'ici' },
    emesis: { label: 'Nausea pathways', scene: 'emesis' },
    marrow: { label: 'Bone marrow', scene: 'marrow' },
    kinin: { label: 'Bradykinin pathway', scene: 'kinin' },
    mast: { label: 'Mast cell', scene: 'mast' },
    gitrunk: { label: 'Abdominal organs', scene: 'giTrunk' },
    gigland: { label: 'Gastric gland', scene: 'giGland' },
    giwall: { label: 'Gut wall and colonocyte', scene: 'giWall' },
    giemesis: { label: 'Emetic circuitry', scene: 'giEmesis' },
    giimmune: { label: 'Gut immune system', scene: 'giIbd' },
    seizure: { label: 'Seizure synapse', scene: 'seizure' },
    migraine: { label: 'Trigeminovascular system', scene: 'trigem' },
    parkinson: { label: 'Levodopa and the striatum', scene: 'nigro' },
    dementia: { label: 'Cholinergic synapse and amyloid', scene: 'cholin' },
    mg: { label: 'Neuromuscular junction', scene: 'nmj' },
    ms: { label: 'Lymphocytes and the CNS', scene: 'ms' },
    depress: { label: 'Monoamine synapse', scene: 'mono' },
    psychosis: { label: 'Dopamine pathways and lithium', scene: 'dapath' },
    anemia: { label: 'Iron, B12 and erythropoiesis', scene: 'erythro' },
    bleeddis: { label: 'Sickle cell and bleeding disorders', scene: 'benignheme' },
    immheme: { label: 'ITP, PNH and MPN', scene: 'immheme' },
    chemo: { label: 'Cell cycle', scene: 'cellcycle' },
    targeted: { label: 'Cancer cell signalling', scene: 'signal' },
    hormonal: { label: 'Hormone axis and cancer', scene: 'hormonc' },
    tb: { label: 'Mycobacterium tuberculosis', scene: 'tbcell' },
    antipara: { label: 'Malaria, worms and RSV', scene: 'parasite' },
    transplant: { label: 'T-cell activation', scene: 'tcellact' },
    alkali: { label: 'CKD acidosis and alkali', scene: 'alkali' },
    lupus: { label: 'Lupus and ANCA vasculitis', scene: 'sle' },
    cmp: { label: 'Sarcomere, TTR and inflammation', scene: 'myocard' },
    pituitary: { label: 'Pituitary and parathyroid', scene: 'pitpara' },
    sexhorm: { label: 'Gonadal axis and targets', scene: 'gonadal' },
    pbcmash: { label: 'Liver nuclear receptors and bile duct', scene: 'liverbile' },
    eoe: { label: 'Esophageal type 2 inflammation', scene: 'eoe' },
    acne: { label: 'Pilosebaceous unit', scene: 'pilo' },
    atopic: { label: 'Skin type 2 inflammation', scene: 'adskin' },
    psoriasis: { label: 'IL-23/IL-17 axis and keratinocytes', scene: 'psoskin' },
    htn2: { label: 'Sympathetic and NO targets in hypertension', scene: 'htnemerg' },
    tgl: { label: 'Triglyceride-rich lipoproteins', scene: 'tgscene' },
    cfsmoke: { label: 'CFTR, airway PDEs and nicotine receptors', scene: 'cfsmoke' },
    igan: { label: 'IgA nephropathy: gut to glomerulus', scene: 'igascene' },
    ckdanemia: { label: 'EPO, HIF and iron', scene: 'renanemia' },
    obesity: { label: 'Appetite circuits and fat absorption', scene: 'appetite' },
    dm2: { label: 'Brush border, amylin and glucagon', scene: 'gutglu' },
    osteo2: { label: 'Vitamin D, calcium and bone ER', scene: 'bone2' },
    endotgt: { label: 'Islet, orbit and pituitary targets', scene: 'endotgt' },
    antiviral2: { label: 'HBV, HIV capsid, CMV, mpox and SARS-CoV-2 targets', scene: 'virus2' },
    fungal2: { label: 'Squalene epoxidase, ergosterol and CYP51', scene: 'fungus2' },
    analgesia: { label: 'Pain targets from tissue to brain', scene: 'painpath' },
    depress2: { label: 'NMDA, neurosteroid and serotonin targets', scene: 'mood2' },
    psych2: { label: 'Muscarinic receptors and VMAT2', scene: 'muscvmat' },
    motor: { label: 'Motor neuron, SMN2 and spinal cord targets', scene: 'motorn' },
    nmosd: { label: 'B cells, IL-6 and complement in NMOSD', scene: 'aqp4' },
    pnhiron: { label: 'Erythroid maturation, iron and complement', scene: 'redcell' },
    adctce: { label: 'ADCs, T-cell engagers and DNA breaks', scene: 'adctce' },
    driver2: { label: 'MAPK pathway and tumour vessels', scene: 'rasraf' },
    gibowel2: { label: 'Gut opioid receptors, 5-HT3 and GLP-2', scene: 'gutwall2' },
    wilson: { label: 'Copper absorption, storage and excretion', scene: 'copper' },
    rhinitis: { label: 'Nasal mucosa, mast cell and tolerance', scene: 'nose' },
    rosacea: { label: 'Mites, vessels and inflammation in rosacea', scene: 'rosface' },
    hairinfest: { label: 'Hair follicle, dermatophyte and scabies mite', scene: 'hairmite' },
    neutroder: { label: 'IL-36, TNF, IL-17 and neutrophils', scene: 'pustule' },
    adhdsleep: { label: 'Catecholamine synapse and sleep–wake receptors', scene: 'arousal' },
    antibac2: { label: 'Gram-negative defences and urinary targets', scene: 'gramneg' },
    cdhp: { label: 'Stomach and colon infections', scene: 'cdhpsc' },
    hrs: { label: 'Splanchnic vasodilation and the kidney', scene: 'hrsplanch' },
    uro: { label: 'Prostate, bladder and penis', scene: 'prostate' },
    myeloma: { label: 'Myeloma cell targets', scene: 'plasmac' },
    aml: { label: 'AML blast and APL targets', scene: 'myeloblast' },
    beers: { label: 'Beers drug classes', scene: 'geribeers' },
    gerikid: { label: 'Aging kidney and drug clearance', scene: 'gerikid' },
    septicgc: { label: 'Corticosteroids in shock', scene: 'shocksteroid' }
  };
  /* the class a drug opens under: its own class, or an `also` class that has a module on this page */
  function drugCls(did) {
    var g = G[did]; if (!g) return null;
    var ks = [g.cls].concat(g.also || []).filter(function (k) { return C[k]; });
    for (var i = 0; i < ks.length; i++) { var h = homeOf(ks[i]); if (h && h.local) return ks[i]; }
    for (i = 0; i < ks.length; i++) if (homeOf(ks[i])) return ks[i];
    return null;
  }
  var ex = null;
  function homeOf(cid) { /* a module mounted on this page, else the spec page that hosts the class */
    var ms = (C[cid] && C[cid].modules) || [];
    for (var i = 0; i < ms.length; i++) if (mods[ms[i]]) return { local: ms[i] };
    var m = MOD[ms[0]];
    return m ? { href: pageHref(m.spec) + '#ipa-c-' + cid } : null;
  }
  function classLinks(ids) {
    return ids.filter(function (cid) { return C[cid]; }).map(function (cid) {
      var h = homeOf(cid); if (!h) return '';
      return h.local ? '<button type="button" class="ipa-dchip" data-go="ipa-c-' + cid + '">' + esc(C[cid].name) + '</button>'
        : '<a class="ipa-dchip" href="' + esc(h.href) + '">' + esc(C[cid].name) + '<span class="vh"> (opens the ' + esc(sysName(C[cid].sys)) + ' page)</span></a>';
    }).join('');
  }
  function explorerInit(mount) {
    var views = (mount.getAttribute('data-views') || 'body').split(',').filter(function (v) { return EXV[v] && ART[EXV[v].scene]; });
    var tabs = document.createElement('div');
    tabs.className = 'ipa-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Explorer views');
    var fig = figShell('Anatomy explorer', 'Select a structure', 'ipa-exfig');
    fig.id = 'ipa-exfig'; fig.setAttribute('role', 'tabpanel');
    tabs.innerHTML = views.map(function (v, i) {
      return '<button type="button" role="tab" id="ipa-tab-' + v + '" aria-controls="ipa-exfig" data-view="' + v + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(EXV[v].label) + '</button>';
    }).join('');
    mount.appendChild(tabs); mount.appendChild(fig);
    ex = { views: views, view: null, sel: null, fig: fig, tabs: tabs, svg: null };
    $$('[role=tab]', tabs).forEach(function (b, i, all) {
      b.addEventListener('click', function () { explorerView(b.getAttribute('data-view')); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, j = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? all.length - 1 : null;
        if (j == null) return; e.preventDefault(); j = (j + all.length) % all.length; all[j].focus(); explorerView(all[j].getAttribute('data-view'));
      });
    });
    explorerView(views[0]);
  }
  function explorerView(v, keepSel) {
    if (!ex) return;
    ex.view = v;
    $$('[role=tab]', ex.tabs).forEach(function (b) { var on = b.getAttribute('data-view') === v; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    ex.fig.setAttribute('aria-labelledby', 'ipa-tab-' + v);
    ex.svg = renderScene($('.pfig-svgwrap', ex.fig), EXV[v].scene, true);
    if (window.IMPharmAnim) IMPharmAnim.scene(ex.fig, ex.svg, EXV[v].scene);
    $('.pfig-title', ex.fig).textContent = 'Anatomy explorer: ' + EXV[v].label;
    $$('.pa-s', ex.svg).forEach(function (g) { onKey(g, function () { explorerSelect(g.getAttribute('data-s')); }); });
    if (!keepSel) explorerSelect(null);
  }
  function explorerSelect(sid) {
    ex.sel = sid;
    $$('.pa-s', ex.svg).forEach(function (g) { var on = g.getAttribute('data-s') === sid; g.classList.toggle('sel', on); g.setAttribute('aria-pressed', String(on)); });
    var det = $('.ipa-detail', ex.fig), s = sid && S[sid];
    if (!sid) { det.innerHTML = '<p class="ipa-hint">Select a structure in the diagram (click, tap, or Tab then Enter) to see what it does and which drug classes act there.</p>'; return; }
    var gs = $('.pa-s[data-s="' + sid + '"]', ex.svg), name = s ? s.name : (gs ? gs.getAttribute('aria-label') : sid);
    det.innerHTML = '<div class="ipa-card"><div class="ipa-card-h"><h3>' + esc(name) + '</h3>' + (s ? '<span class="chip">' + esc(sysName(s.sys)) + '</span>' : '') + '</div>' +
      (s ? '<p>' + esc(s.anat) + '</p>' : '') +
      (s && s.classes && s.classes.length ? '<h4>Drug classes acting here</h4><div class="ipa-dchips">' + classLinks(s.classes) + '</div>' : '') +
      (s && s.targets && s.targets.length ? '<h4>Drug targets here</h4>' + list(s.targets) : '') +
      (s && (s.pearl || s.board) ? '<div class="pgrid">' + (s.pearl ? '<div class="pbox pearl"><b class="pk">Pearl</b><p>' + esc(s.pearl) + '</p></div>' : '') +
        (s.board ? '<div class="pbox hy"><b class="pk">Board point</b><p>' + esc(s.board) + '</p></div>' : '') + '</div>' : '') + '</div>';
    $$('[data-go]', det).forEach(function (b) { b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); }); });
  }

  /* ---------------------------------------------------------------- finder */
  function finderInit(mount) {
    var local = Object.keys(mods);
    var pool = local.length ? local : Object.keys(MOD);
    var clsIds = [], seen = {};
    pool.forEach(function (m) { MOD[m].classes.forEach(function (c) { if (!seen[c]) { seen[c] = 1; clsIds.push(c); } }); });
    var drugIds = Object.keys(G).filter(function (d) { return [G[d].cls].concat(G[d].also || []).some(function (k) { return seen[k]; }); });
    var fid = 'ipa-find-' + (++uid);
    mount.innerHTML = '<div class="ipa-finder"><label for="' + fid + '">Find a drug, class, target or receptor</label>' +
      '<input id="' + fid + '" type="search" autocomplete="off" spellcheck="false" placeholder="e.g. apixaban, NKCC2, β1, neprilysin">' +
      '<p class="ipa-fcount" aria-live="polite"></p><div class="ipa-fres"></div></div>';
    var inp = $('input', mount), res = $('.ipa-fres', mount), cnt = $('.ipa-fcount', mount);
    var norm = function (s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/β/g, 'beta ').replace(/α/g, 'alpha '); };
    var idx = clsIds.map(function (c) { var k = C[c]; return { id: 'ipa-c-' + c, t: k.name, sub: k.target, kind: 'Class', s: norm([k.name, k.short, k.target, k.mech, k.tags, (k.chain || []).join(' ')].join(' ')) }; })
      .concat(drugIds.map(function (d) { var g = G[d], k = C[seen[g.cls] ? g.cls : (g.also || []).filter(function (x) { return seen[x]; })[0]]; return { id: 'ipa-d-' + d, t: g.name, sub: k.name, kind: 'Drug', s: norm([g.name, g.note, k.name, k.short, k.target, k.tags].join(' ')) }; }));
    function draw() {
      var q = norm(inp.value).trim(), hits;
      if (!q) {
        res.innerHTML = pool.map(function (m) {
          return '<div class="ipa-fgroup"><b>' + esc(MOD[m].title) + '</b><div class="ipa-dchips">' + classLinks(MOD[m].classes) + '</div></div>';
        }).join('');
        cnt.textContent = '';
      } else {
        var terms = q.split(/\s+/);
        hits = idx.filter(function (e) { return terms.every(function (w) { return e.s.indexOf(w) >= 0; }); })
          .sort(function (a, b) { return (norm(b.t).indexOf(terms[0]) === 0) - (norm(a.t).indexOf(terms[0]) === 0) || (a.kind > b.kind ? 1 : -1); }).slice(0, 14);
        res.innerHTML = hits.length ? '<ul class="ipa-fhits">' + hits.map(function (h) {
          return '<li><button type="button" data-go="' + h.id + '"><span class="ipa-fk">' + h.kind + '</span><b>' + esc(h.t) + '</b><span class="ipa-fsub">' + esc(h.sub) + '</span></button></li>';
        }).join('') + '</ul>' : '<p class="ipa-hint">No match on this page. Try the full pharmacology atlas or the site search at the top.</p>';
        cnt.textContent = hits.length + (hits.length === 1 ? ' match' : ' matches');
      }
      $$('[data-go]', res).forEach(function (b) { b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); }); });
    }
    inp.addEventListener('input', draw);
    draw();
  }

  /* ---------------------------------------------------------------- reveal (site search, finder, deep links) */
  function flash(elm) { if (!elm) return; elm.classList.remove('gs-flash'); void elm.offsetWidth; elm.classList.add('gs-flash'); }
  function openTopic(elm) { var t = elm && elm.closest('.topic'); if (t && !t.classList.contains('open')) { var b = $('.topic-toggle', t); if (b) b.click(); } }
  function has(id) {
    var m = /^ipa-([cds])-(.+)$/.exec(id || ''); if (!m) return false;
    if (m[1] === 'c') return !!(C[m[2]] && homeOf(m[2]));
    if (m[1] === 'd') return !!drugCls(m[2]);
    return !!(ex && S[m[2]]);
  }
  function reveal(id) {
    var m = /^ipa-([cds])-(.+)$/.exec(id || ''); if (!m) return false;
    if (m[1] === 's') {
      if (!ex) return false;
      for (var i = 0; i < ex.views.length; i++) {
        var v = ex.views[i];
        if (ART[EXV[v].scene]().svg.indexOf('data-s="' + m[2] + '"') >= 0) { explorerView(v, true); explorerSelect(m[2]); openTopic(ex.fig); scrollTo(ex.fig); return true; }
      }
      return false;
    }
    var cid = m[1] === 'c' ? m[2] : drugCls(m[2]), did = m[1] === 'd' ? m[2] : null;
    if (!cid || !C[cid]) return false;
    var h = homeOf(cid); if (!h) return false;
    if (h.href) { location.href = did ? h.href.replace(/#.*$/, '#ipa-d-' + did) : h.href; return true; }
    var md = mods[h.local];
    md.pick(cid, did);
    openTopic(md.fig);
    scrollTo(md.fig);
    return true;
  }
  function scrollTo(f) { setTimeout(function () { f.scrollIntoView({ block: 'start' }); flash(f); }, 40); }
  /* static management flowcharts: drug chips open the drug's card; chips for drugs not in the atlas are dropped */
  function flowInit() {
    $$('.ipa-flow [data-go]').forEach(function (b) {
      if (!has(b.getAttribute('data-go'))) { b.parentNode.removeChild(b); return; }
      b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); });
    });
    $$('.ipa-flow .ipa-dchips').forEach(function (c) { if (!c.children.length) c.parentNode.removeChild(c); });
  }
  function fromHash() { var h = decodeURIComponent(location.hash.slice(1)); if (/^ipa-[cds]-/.test(h)) reveal(h); }

  /* search entries for the site-wide index (site.js calls this while indexing the page) */
  function searchDocs() {
    var out = [], seen = {};
    Object.keys(mods).forEach(function (mid) {
      var m = MOD[mid];
      m.classes.forEach(function (cid) {
        if (seen[cid]) return; seen[cid] = 1;
        var c = C[cid];
        out.push({ kind: 'drug', title: c.name, crumb: 'Pharmacology › ' + m.title, id: 'ipa-c-' + cid, w: 2.2,
          body: [c.short, c.target, c.mech, c.phys, (c.uses || []).join(' '), c.pearl, c.board, (c.ae || []).join(' '), c.pitfall, c.tags, c.drugs.map(function (d) { return G[d].name; }).join(' ')].join(' ') });
        c.drugs.forEach(function (d) {
          out.push({ kind: 'drug', title: G[d].name, crumb: 'Pharmacology › ' + c.name, id: 'ipa-d-' + d, w: 2.4, body: [G[d].note, G[d].dose, c.name, c.target, c.mech].join(' ') });
        });
      });
    });
    return out;
  }

  /* ---------------------------------------------------------------- signature pathway map: view tabs dim the scene, filter chips narrow the badges */
  function tablist(label, items, sel, onPick) {
    var t = document.createElement('div');
    t.className = 'ipa-tabs'; t.setAttribute('role', 'tablist'); t.setAttribute('aria-label', label);
    t.innerHTML = items.map(function (v) { var on = v.id === sel; return '<button type="button" role="tab" data-id="' + v.id + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '">' + esc(v.label) + '</button>'; }).join('');
    var all = $$('[role=tab]', t);
    all.forEach(function (b, i) {
      b.addEventListener('click', function () { set(b.getAttribute('data-id')); onPick(b.getAttribute('data-id')); });
      b.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : null;
        if (j == null) return;
        e.preventDefault(); j = (j + all.length) % all.length; all[j].focus(); all[j].click();
      });
    });
    function set(id) { all.forEach(function (b) { var on = b.getAttribute('data-id') === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }); }
    return t;
  }
  function mapInit(mount) {
    var id = mount.getAttribute('data-map'), mp = (D.maps || {})[id];
    if (!mp || !ART[mp.scene]) { mount.textContent = ''; return; }
    var st = { v: mp.views[0].id, f: mp.filters[0].id, cls: null, t: mp.toggle ? mp.toggle.dflt : null };
    var fig = figShell(mp.title, 'Signature map', 'ipa-map');
    fig.id = 'ipa-map-' + id;
    var tabs = tablist(mp.title + ': views', mp.views, st.v, function (v) { st.v = v; apply(); });
    var filt = document.createElement('div');
    filt.className = 'ipa-chips ipa-filter'; filt.setAttribute('role', 'group'); filt.setAttribute('aria-label', mp.title + ': filter');
    filt.innerHTML = '<span class="lab">Show</span>' + mp.filters.map(function (f) { return '<button type="button" class="ipa-chip" data-f="' + f.id + '" aria-pressed="' + (f.id === st.f) + '">' + esc(f.label) + '</button>'; }).join('');
    var chips = document.createElement('div');
    chips.className = 'ipa-chips ipa-mapcls'; chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', mp.title + ': drug classes on the map');
    var tog = null;
    if (mp.toggle) { /* a two-state switch on the artwork, e.g. healthy vs inflamed mucosa */
      tog = document.createElement('div');
      tog.className = 'ipa-chips ipa-filter'; tog.setAttribute('role', 'group'); tog.setAttribute('aria-label', mp.title + ': ' + mp.toggle.label);
      tog.innerHTML = '<span class="lab">' + esc(mp.toggle.label) + '</span>' + mp.toggle.opts.map(function (o) { return '<button type="button" class="ipa-chip" data-t="' + o.id + '" aria-pressed="' + (o.id === st.t) + '">' + esc(o.label) + '</button>'; }).join('');
    }
    var capEl = null;
    if (mp.views.some(function (v) { return v.cap; })) { capEl = document.createElement('p'); capEl.className = 'ipa-mapcap'; capEl.setAttribute('aria-live', 'polite'); }
    mount.appendChild(tabs); if (capEl) mount.appendChild(capEl); mount.appendChild(filt); if (tog) mount.appendChild(tog); mount.appendChild(chips); mount.appendChild(fig);
    var svg = renderScene($('.pfig-svgwrap', fig), mp.scene, false), det = $('.ipa-detail', fig);
    if (window.IMPharmAnim) IMPharmAnim.map(fig, svg, mp.scene);
    $$('.ipa-chip', filt).forEach(function (b) { b.addEventListener('click', function () {
      st.f = b.getAttribute('data-f');
      $$('.ipa-chip', filt).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      apply();
    }); });
    function find(a, k) { return a.filter(function (x) { return x.id === k; })[0]; }
    function toggle() {
      var o = find(mp.toggle.opts, st.t);
      $$(mp.toggle.sel, svg).forEach(function (g) { g.classList.toggle(mp.toggle.cls, !!o.on); });
    }
    if (tog) {
      $$('.ipa-chip', tog).forEach(function (b) { b.addEventListener('click', function () {
        st.t = b.getAttribute('data-t');
        $$('.ipa-chip', tog).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        toggle();
      }); });
      toggle();
    }
    var vb0 = svg.getAttribute('viewBox');
    function apply() {
      var v = find(mp.views, st.v), f = find(mp.filters, st.f);
      var vb = v.vb || vb0;
      if (svg.getAttribute('viewBox') !== vb) { svg.setAttribute('viewBox', vb); var q = vb.split(' '); svg.style.setProperty('--ipa-ar', (+q[2] / +q[3]).toFixed(3)); }
      if (capEl) capEl.textContent = v.cap || '';
      var ids = v.classes.filter(function (c) { return C[c] && (!f.classes || f.classes.indexOf(c) >= 0); });
      $$('[data-v]', svg).forEach(function (g) { g.classList.toggle('pa-dimv', !!v.lit && v.lit.indexOf(g.getAttribute('data-v')) < 0); });
      drawBadges(svg, ids, pick);
      chips.innerHTML = '<span class="lab">On the map</span>' + (ids.length ? ids.map(function (c) {
        return '<button type="button" class="ipa-chip" data-cls="' + c + '" aria-pressed="false">' + esc(C[c].short) + '<span class="vh"> (' + esc(C[c].name) + ')</span></button>';
      }).join('') : '<span class="ipa-none">No class in this view matches the filter.</span>');
      $$('.ipa-chip', chips).forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-cls')); }); });
      pick(ids.indexOf(st.cls) >= 0 ? st.cls : ids[0] || null);
    }
    function pick(cid) {
      st.cls = cid;
      highlight(svg, cid);
      $$('.ipa-chip', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cls') === cid)); });
      if (window.IMPharmAnim) IMPharmAnim.select(fig, cid);
      if (!cid) { det.innerHTML = ''; return; }
      det.innerHTML = classCard(cid, null) + '<p class="ipa-maplink">Open in its mechanism atlas: ' + classLinks([cid]) + '</p>';
      wireCard(det, cid);
      $$('[data-go]', det).forEach(function (b) { b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); }); });
    }
    apply();
  }

  /* ---------------------------------------------------------------- comparison dashboard: sortable table */
  function compareInit(mount) {
    var id = mount.getAttribute('data-cmp'), T = (D.compare || {})[id];
    if (!T) { mount.textContent = ''; return; }
    var st = { k: null, dir: 1 };
    function txt(c) { return Array.isArray(c) ? c[0] : (c == null ? '' : c); }
    function key(c) { return Array.isArray(c) ? c[1] : String(c == null ? '' : c).toLowerCase(); }
    var box = document.createElement('div');
    box.className = 'ipa-cmp';
    box.innerHTML = '<div class="ipa-chips ipa-sortbar" role="group" aria-label="' + esc(T.title) + ': sort by"><span class="lab">Sort by</span>' +
      T.cols.map(function (c) { return '<button type="button" class="ipa-chip" data-k="' + c.k + '" aria-pressed="false">' + esc(c.label) + '<span class="ipa-dir" aria-hidden="true"></span></button>'; }).join('') + '</div>' +
      '<div class="ipa-tblwrap"><table class="ipa-table"><caption>' + esc(T.title) + '<span class="vh">. Sort with the buttons in the column headers.</span></caption><thead><tr>' +
      T.cols.map(function (c) { return '<th scope="col" data-k="' + c.k + '" aria-sort="none"><button type="button" data-k="' + c.k + '">' + esc(c.label) + '<span class="ipa-dir" aria-hidden="true"></span></button></th>'; }).join('') +
      '</tr></thead><tbody></tbody></table></div>' +
      '<p class="note">' + esc(T.note || '') + '</p>' + (T.src ? '<p class="note ipa-src"><b>Sources:</b> ' + esc(T.src) + '</p>' : '') +
      (T.cls ? '<p class="ipa-maplink">Mechanism cards: ' + classLinks(T.cls) + '</p>' : '');
    mount.appendChild(box);
    var tb = $('tbody', box);
    function draw() {
      var rows = T.rows.slice();
      if (st.k) rows.sort(function (a, b) { var x = key(a[st.k]), y = key(b[st.k]); return (x > y ? 1 : x < y ? -1 : 0) * st.dir; });
      tb.innerHTML = rows.map(function (r) {
        return '<tr>' + T.cols.map(function (c, i) { var v = esc(txt(r[c.k])); return i === 0 ? '<th scope="row">' + v + '</th>' : '<td data-label="' + esc(c.label) + '">' + v + '</td>'; }).join('') + '</tr>';
      }).join('');
      $$('th[data-k]', box).forEach(function (th) {
        var on = th.getAttribute('data-k') === st.k;
        th.setAttribute('aria-sort', on ? (st.dir > 0 ? 'ascending' : 'descending') : 'none');
      });
      $$('[data-k] .ipa-dir', box).forEach(function (s) { var on = s.parentNode.getAttribute('data-k') === st.k; s.textContent = on ? (st.dir > 0 ? ' ▲' : ' ▼') : ''; });
      $$('.ipa-sortbar .ipa-chip', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === st.k)); });
    }
    $$('button[data-k]', box).forEach(function (b) { b.addEventListener('click', function () {
      var k = b.getAttribute('data-k');
      st.dir = st.k === k ? -st.dir : 1; st.k = k; draw();
    }); });
    $$('[data-go]', box).forEach(function (b) { b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); }); });
    draw();
  }

  /* ---------------------------------------------------------------- study mode: flashcards (q, pearl, board) and generated questions, filtered by system */
  function studyInit(mount) {
    var pool = [], seen = {};
    (mount.getAttribute('data-mods') || '').split(',').forEach(function (m) { (MOD[m] ? MOD[m].classes : []).forEach(function (c) { if (C[c] && !seen[c]) { seen[c] = 1; pool.push(c); } }); });
    if (!pool.length) { mount.textContent = ''; return; }
    var systems = [];
    pool.forEach(function (c) { if (systems.indexOf(C[c].sys) < 0) systems.push(C[c].sys); });
    var KEY = 'ipa-study-known', known = {};
    try { known = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { known = {}; }
    function saveKnown() { try { localStorage.setItem(KEY, JSON.stringify(known)); } catch (e) {} }
    var st = { mode: 'cards', sys: 'all', i: 0, flip: false, order: null, hideKnown: false, q: null, score: 0, asked: 0 };
    var cards = [];
    pool.forEach(function (c) {
      var k = C[c];
      if (k.q) cards.push({ id: c + ':q', cls: c, kind: 'Question', front: k.q.q, back: k.q.a });
      if (k.pearl) cards.push({ id: c + ':p', cls: c, kind: 'Pearl', front: 'High-yield pearl: ' + k.name + '?', back: k.pearl });
      if (k.board) cards.push({ id: c + ':b', cls: c, kind: 'Board point', front: 'Board point: ' + k.name + '?', back: k.board });
    });
    mount.innerHTML = '<div class="ipa-study">' +
      '<div class="ipa-tabs" role="tablist" aria-label="Study mode"><button type="button" role="tab" data-mode="cards" aria-selected="true" tabindex="0">Flashcards</button><button type="button" role="tab" data-mode="quiz" aria-selected="false" tabindex="-1">Questions</button></div>' +
      (systems.length > 1 ? '<div class="ipa-chips" role="group" aria-label="Filter by system"><span class="lab">System</span><button type="button" class="ipa-chip" data-sys="all" aria-pressed="true">All</button>' +
        systems.map(function (s) { return '<button type="button" class="ipa-chip" data-sys="' + s + '" aria-pressed="false">' + esc(sysName(s)) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ipa-study-body" aria-live="polite"></div></div>';
    var body = $('.ipa-study-body', mount);
    function deck() { return cards.filter(function (c) { return (st.sys === 'all' || C[c.cls].sys === st.sys) && !(st.hideKnown && known[c.id]); }); }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function drawCards() {
      var d = st.order ? st.order.filter(function (c) { return deck().indexOf(c) >= 0; }) : deck();
      if (!d.length) { body.innerHTML = '<p class="ipa-none">No cards left in this set. ' + (st.hideKnown ? 'Show the cards you marked as known to review them again.' : '') + '</p>' + cardTools(); wireTools(); return; }
      if (st.i >= d.length) st.i = 0;
      var c = d[st.i], k = C[c.cls], nk = cards.filter(function (x) { return known[x.id]; }).length;
      body.innerHTML = '<div class="ipa-card-flash' + (st.flip ? ' flipped' : '') + '">' +
        '<div class="ipa-fc-meta"><span class="chip">' + esc(sysName(k.sys)) + '</span><span class="chip">' + esc(c.kind) + '</span><span class="ipa-fc-n">' + (st.i + 1) + ' / ' + d.length + '</span></div>' +
        '<p class="ipa-fc-front">' + esc(c.front) + '</p>' +
        (st.flip ? '<p class="ipa-fc-back">' + esc(c.back) + '</p><p class="ipa-fc-cls">' + esc(k.name) + ' · ' + esc(k.target) + '</p>' : '') +
        '<div class="ipa-fc-btns"><button type="button" data-a="prev">← Previous</button><button type="button" data-a="flip" aria-pressed="' + st.flip + '">' + (st.flip ? 'Hide answer' : 'Show answer') + '</button><button type="button" data-a="next">Next →</button>' +
        (st.flip ? '<button type="button" data-a="known" aria-pressed="' + !!known[c.id] + '">' + (known[c.id] ? '✓ Known' : 'Mark as known') + '</button>' : '') + '</div></div>' +
        cardTools(nk);
      $$('.ipa-fc-btns button', body).forEach(function (b) { b.addEventListener('click', function () {
        var a = b.getAttribute('data-a');
        if (a === 'flip') st.flip = !st.flip;
        if (a === 'next') { st.i = (st.i + 1) % d.length; st.flip = false; }
        if (a === 'prev') { st.i = (st.i - 1 + d.length) % d.length; st.flip = false; }
        if (a === 'known') { if (known[c.id]) delete known[c.id]; else known[c.id] = 1; saveKnown(); }
        drawCards(); var f = $('[data-a="' + a + '"]', body) || $('[data-a="flip"]', body); if (f) f.focus();
      }); });
      wireTools();
    }
    function cardTools(nk) {
      return '<div class="ipa-fc-tools"><button type="button" data-t="shuffle">Shuffle</button><button type="button" data-t="order">In order</button>' +
        '<button type="button" data-t="hide" aria-pressed="' + st.hideKnown + '">Hide known cards</button>' + (nk ? '<button type="button" data-t="reset">Clear known (' + nk + ')</button>' : '') +
        '<span class="ipa-fc-hint">Keyboard: ← and → move between cards.</span></div>';
    }
    function wireTools() {
      $$('.ipa-fc-tools button', body).forEach(function (b) { b.addEventListener('click', function () {
        var t = b.getAttribute('data-t');
        if (t === 'shuffle') st.order = shuffle(cards);
        if (t === 'order') st.order = null;
        if (t === 'hide') st.hideKnown = !st.hideKnown;
        if (t === 'reset') { known = {}; saveKnown(); }
        st.i = 0; st.flip = false; drawCards();
      }); });
    }
    /* questions: name the class from its mechanism, or name the target of a class; distractors from the same system when possible */
    function makeQ() {
      var ids = pool.filter(function (c) { return st.sys === 'all' || C[c].sys === st.sys; });
      if (ids.length < 2) return null;
      var c = ids[Math.floor(Math.random() * ids.length)], k = C[c], type = Math.random() < 0.5 ? 'mech' : 'target';
      var others = shuffle(pool.filter(function (x) {
        var o = C[x]; return x !== c && o.name !== k.name && o.target !== k.target && o.mech !== k.mech && o.hook !== k.hook;
      }));
      others.sort(function (a, b) { return (C[b].sys === k.sys) - (C[a].sys === k.sys); });
      var pick = others.slice(0, 3).concat([c]);
      var opts = shuffle(pick).map(function (x) { return { id: x, t: type === 'mech' ? C[x].name : C[x].target }; });
      return { c: c, type: type, stem: type === 'mech' ? 'Which drug class works like this? “' + k.mech + '”' : 'What is the target of ' + k.name.charAt(0).toLowerCase() + k.name.slice(1) + '?', opts: opts, done: null };
    }
    function drawQuiz() {
      if (!st.q) st.q = makeQ();
      var q = st.q;
      if (!q) { body.innerHTML = '<p class="ipa-none">Not enough classes in this system for questions.</p>'; return; }
      var k = C[q.c];
      body.innerHTML = '<div class="ipa-quiz"><p class="ipa-fc-meta"><span class="chip">' + esc(sysName(k.sys)) + '</span><span class="ipa-fc-n">Score ' + st.score + ' / ' + st.asked + '</span></p>' +
        '<p class="ipa-fc-front">' + esc(q.stem) + '</p><div class="ipa-q-opts" role="group" aria-label="Answers">' +
        q.opts.map(function (o, i) {
          var cls = q.done ? (o.id === q.c ? ' ok' : (o.id === q.done ? ' bad' : '')) : '';
          return '<button type="button" class="ipa-q-opt' + cls + '" data-id="' + o.id + '"' + (q.done ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '.</b> ' + esc(o.t) + (q.done && o.id === q.c ? ' <span class="vh">(correct answer)</span>' : '') + '</button>';
        }).join('') + '</div>' +
        (q.done ? '<div class="ipa-q-exp"><p><b>' + (q.done === q.c ? '✓ Correct.' : '✗ Not quite: the answer is ' + esc(q.type === 'mech' ? k.name : k.target) + '.') + '</b> ' + esc(k.name) + ': ' + esc(k.mech) + '</p>' +
          '<p class="ipa-q-pearl"><b>Pearl:</b> ' + esc(k.pearl || '') + '</p><p class="ipa-maplink">Mechanism card: ' + classLinks([q.c]) + '</p>' +
          '<button type="button" class="ipa-q-next">Next question →</button></div>' : '') + '</div>';
      $$('.ipa-q-opt', body).forEach(function (b) { b.addEventListener('click', function () {
        q.done = b.getAttribute('data-id'); st.asked++; if (q.done === q.c) st.score++; drawQuiz(); var n = $('.ipa-q-next', body); if (n) n.focus();
      }); });
      var nx = $('.ipa-q-next', body); if (nx) nx.addEventListener('click', function () { st.q = null; drawQuiz(); var f = $('.ipa-q-opt', body); if (f) f.focus(); });
      $$('[data-go]', body).forEach(function (b) { b.addEventListener('click', function () { reveal(b.getAttribute('data-go')); }); });
    }
    function draw() { if (st.mode === 'cards') drawCards(); else drawQuiz(); }
    var tabs = $$('[role=tab]', mount);
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        st.mode = b.getAttribute('data-mode');
        tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
        draw();
      });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); n.click();
      });
    });
    $$('[data-sys]', mount).forEach(function (b) { b.addEventListener('click', function () {
      st.sys = b.getAttribute('data-sys'); st.i = 0; st.flip = false; st.q = null;
      $$('[data-sys]', mount).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      draw();
    }); });
    body.addEventListener('keydown', function (e) {
      if (st.mode !== 'cards' || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      var a = e.key === 'ArrowRight' ? 'next' : e.key === 'ArrowLeft' ? 'prev' : null;
      if (a) { e.preventDefault(); var b = $('[data-a="' + a + '"]', body); if (b) b.click(); }
    });
    draw();
  }

  /* ---------------------------------------------------------------- boot (synchronous, so the site's zoom and motion layers see the figures) */
  $$('.ipa-mount[data-ipa="module"]').forEach(moduleInit);
  $$('.ipa-mount[data-ipa="map"]').forEach(mapInit);
  $$('.ipa-mount[data-ipa="compare"]').forEach(compareInit);
  $$('.ipa-mount[data-ipa="study"]').forEach(studyInit);
  $$('.ipa-mount[data-ipa="explorer"]').forEach(explorerInit);
  $$('.ipa-mount[data-ipa="finder"]').forEach(finderInit);
  flowInit();
  window.IMPharmAtlas = { reveal: reveal, has: has, searchDocs: searchDocs };
  addEventListener('hashchange', fromHash);
  if (location.hash) setTimeout(fromHash, 120);
})();

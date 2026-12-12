#!/usr/bin/env node
/*
  Port the GI Quick Reference pharmacology atlas into the IM Pharmacology Atlas format.
    node build/port/port-gi-pharm.mjs [path/to/gi-quick-reference]
  Reads  assets/js/pharm-data.js, assets/js/pharm-art.js, assets/css/pharm-atlas.css from the GI repo.
  Writes assets/im-pharm/data-gi.js, assets/im-pharm/art-gi.js and the GI block at the end of im-pharm-atlas.css.
  GI classes that already exist in the IM atlas (5-HT3 and NK1 antagonists, MRAs, loop diuretics, methotrexate, anti-TNF,
  JAK inhibitors, H2 blockers, glucocorticoids, D2 antiemetics) are reused: their GI uses and highlight parts are merged in.
*/
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const GI = path.resolve(process.argv[2] || path.join(ROOT, '../mjrecord31/gi-quick-reference'));
const rd = f => fs.readFileSync(path.join(GI, f), 'utf8');

/* ---------------------------------------------------------------- load both atlases */
const g = { window: {} }; g.window.window = g.window; vm.createContext(g.window);
vm.runInContext(rd('assets/js/pharm-data.js'), g.window);
const artSrc = rd('assets/js/pharm-art.js');
vm.runInContext(artSrc, g.window);
const P = g.window.PHARM, GART = g.window.PHARM_ART;

const im = { window: {} }; im.window.window = im.window; vm.createContext(im.window);
const dataFiles = fs.readdirSync(path.join(ROOT, 'assets/im-pharm')).filter(f => /^data-/.test(f) && f !== 'data-gi.js' && f !== 'data-core.js');
for (const f of ['data-core.js', ...dataFiles]) vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/im-pharm', f), 'utf8'), im.window);
const D = im.window.IMPHARM;

/* ---------------------------------------------------------------- id maps */
const REUSE = { ht3: 'ht3', nk1: 'nk1', mra: 'mra', loop: 'loop', mtx: 'mtx', tnf: 'tnfi', jak: 'jaki', d2ae: 'd2a', h2ra: 'h2', steroid: 'gcs' };
const RENAME = { asa: 'asa5', h1: 'h1ae', heLact: 'helact' };
const CM = k => REUSE[k] || RENAME[k] || k;
const SREN = { liver: 'giliver', vagus: 'givagus', colon: 'gicolon' };
const SM = k => SREN[k] || k;
const DREN = { budesonide: 'budesonidegi', tmpsmx: 'tmpsmxd' };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const SC = sc => 'gi' + cap(sc);

for (const k of Object.keys(P.classes)) {
  const id = CM(k);
  if (!REUSE[k] && D.classes[id]) throw new Error('class id clash: ' + id);
  if (REUSE[k] && !D.classes[id]) throw new Error('reused class missing: ' + id);
}

/* step 3 of the five-step ribbon (mechanism); the GI chain has drug, site, target, effect, benefit */
const MECH = {
  ppi: 'Covalently and irreversibly inactivates actively secreting pumps',
  antacid: 'Neutralizes acid that has already been secreted',
  sucralfate: 'Forms a sticky protective layer over the ulcer base',
  alginate: 'Forms a gel raft that caps the post-meal acid pocket',
  d2pro: 'Removes the dopamine brake on cholinergic motor neurons',
  motilin: 'Triggers phase III migrating motor complexes in the antrum',
  ht4: 'Increases acetylcholine release from enteric neurons',
  h1: 'Blocks histamine and muscarinic signalling in the vestibular pathway',
  antim: 'Blocks muscarinic signalling from the vestibular nuclei',
  bulk: 'Holds water in stool and adds bulk',
  osmotic: 'Holds water in the lumen by osmosis',
  stimulant: 'Stimulates enteric neurons and colonic secretion',
  clc2: 'Opens apical chloride channels so water follows into the lumen',
  gcc: 'Raises cGMP, opening CFTR so chloride and water are secreted',
  nhe3: 'Blocks sodium absorption so water stays in the lumen',
  opioidad: 'Slows peristalsis and secretion through μ receptors',
  bismuth: 'Inhibits prostaglandin-driven secretion and binds toxins',
  bas: 'Binds bile acids so they cannot drive colonic secretion',
  antispas: 'Relaxes intestinal smooth muscle',
  heLact: 'Traps ammonia as ammonium and speeds its excretion',
  rifax: 'Kills ammonia-producing gut bacteria; minimally absorbed',
  nsbb: 'Lowers cardiac output (β1) and leaves splanchnic vasoconstriction unopposed (β2)',
  carv: 'Adds α1 blockade, lowering intrahepatic resistance',
  sst: 'Constricts splanchnic vessels and blocks glucagon release',
  pert: 'Replaces pancreatic lipase, protease and amylase in the duodenum',
  udca: 'Replaces toxic bile acids and lowers biliary cholesterol saturation',
  sbpabx: 'Kills gut bacteria that translocate to ascites and blood',
  asa: 'Acts topically on the mucosa: PPAR-γ activation, NF-κB inhibition',
  budes: 'Acts in the mucosa, then is cleared by first-pass hepatic metabolism',
  thio: '6-TGN blocks purine synthesis and Rac1, so activated T cells die',
  integrin: 'Blocks α4β7 binding to MAdCAM-1 on gut venules',
  il1223: 'Blocks IL-12 and IL-23, damping Th1 and Th17 responses',
  il23: 'Blocks IL-23, damping Th17 responses',
  s1p: 'Internalizes S1P1 so lymphocytes stay in the lymph nodes'
};

/* ---------------------------------------------------------------- classes */
/* extra highlight parts so every badge lights something in each scene it appears on (GERD scene: parietal cell, acid pocket);
   SBP antibiotics sit on the gut-bacteria scene (hepatic encephalopathy) with their own hook */
const HLX = { antacid: ['pocket'], h2ra: ['parietal'], sbpabx: ['bact'] };
const HOOKX = { sbpabx: 'h-sbp' };
const classes = {}, merge = {};
const uniq = a => [...new Set(a)];
for (const [k, c] of Object.entries(P.classes)) {
  const id = CM(k);
  if (REUSE[k]) {
    const have = new Set(D.classes[id].uses.map(u => u.toLowerCase()));
    merge[id] = { hl: uniq([...c.hl, ...(HLX[k] || [])]), uses: c.uses.filter(u => !have.has(u.toLowerCase())) };
    continue;
  }
  if (!MECH[k]) throw new Error('no mechanism phrase for ' + k);
  const drugNames = (c.drugs || []).map(d => P.drugs[d] && P.drugs[d].name).filter(Boolean);
  classes[id] = {
    name: c.name, short: c.short, sys: 'gi', hook: HOOKX[k] || c.hook, hl: uniq([...c.hl, ...(HLX[k] || [])]),
    chain: [c.chain[1], c.chain[2], MECH[k], c.chain[3], c.chain[4]],
    target: c.target, mech: c.mech, phys: c.phys, uses: c.uses, pearl: c.pearl, board: c.board, ae: c.ae, pitfall: c.pitfall, q: c.q,
    tags: uniq([c.name, c.short, ...drugNames]).join(' ').toLowerCase()
  };
}

/* ---------------------------------------------------------------- drugs */
const drugs = {}, also = {};
for (const [k, d] of Object.entries(P.drugs)) {
  const id = DREN[k] || k, cls = CM(d.cls);
  const extra = (d.also || []).filter(x => P.classes[x]).map(CM).filter(x => x !== cls);
  const ex = D.drugs[id];
  if (ex) {
    const add = uniq([...(ex.cls === cls ? [] : [cls]), ...extra]).filter(x => x !== ex.cls);
    if (add.length) also[id] = add;
    continue;
  }
  const note = [d.note, d.route ? 'Route: ' + d.route + '.' : ''].filter(Boolean).join(' ');
  drugs[id] = { name: k === 'budesonide' ? 'Budesonide (oral or rectal)' : d.name, cls, ...(note ? { note } : {}), ...(extra.length ? { also: extra } : {}) };
}

/* ---------------------------------------------------------------- modules */
const LEDE = s => s.split(/(?<=[.!?])\s/)[0];
const modules = {}, mods = {};
const giMods = P.modules.map(m => ({ ...m }));
giMods.find(m => m.id === 'he').classes.push('sbpabx');
const IBDCLS = Object.keys(P.classes).filter(k => P.classes[k].ibd);
giMods.push({ id: 'ibd', title: 'Inflammatory bowel disease', kicker: 'Mucosal immunology', scene: 'ibd', classes: IBDCLS,
  intro: 'The inflammatory cascade from barrier breach to lymphocyte homing, with every conventional, biologic and small-molecule therapy placed where it acts.' });
for (const m of giMods) {
  const id = 'gi' + m.id;
  modules[id] = { spec: 'gi', title: m.title, kicker: m.kicker, scene: SC(m.scene), intro: m.intro, classes: uniq(m.classes.map(CM)) };
  mods[id] = { kicker: 'Gastroenterology', title: m.title, lede: m.intro };
}

/* ---------------------------------------------------------------- structures */
const structures = {};
for (const [k, s] of Object.entries(P.structures)) {
  structures[SM(k)] = { name: s.name, view: 'gi' + s.view, sys: 'gi', anat: s.anat, classes: uniq((s.classes || []).map(CM)), pearl: s.pearl,
    ...(s.targets ? { targets: s.targets } : {}), ...(s.board ? { board: s.board } : {}) };
}

/* ---------------------------------------------------------------- IBD map + comparison */
const KIND = Object.fromEntries(IBDCLS.map(k => [CM(k), P.classes[k].ibd]));
const ibdIds = IBDCLS.map(CM);
const VIEWCLS = { cytokine: ['il1223', 'il23', 'tnf', 'thio', 'mtx'], traffic: ['integrin', 's1p'], tnf: ['tnf', 'steroid', 'budes'], jak: ['jak'], mucosal: ['asa', 'tnf', 'il1223', 'il23', 'steroid'] };
const ibdArt = GART.ibd();
const IBDV = [
  ['master', 'Master pathway map', 'Every IBD therapy placed on the inflammatory cascade.'],
  ['mucosal', 'Mucosal inflammation', 'Barrier breach, innate activation and epithelial injury. Toggle healthy and inflamed mucosa.'],
  ['cytokine', 'Cytokine network', 'Dendritic cells make IL-12 (Th1) and IL-23 (Th17); both share the p40 subunit.'],
  ['traffic', 'Lymphocyte trafficking', 'S1P modulators keep lymphocytes in the node; anti-integrins keep them out of the gut.'],
  ['tnf', 'TNF pathway', 'TNF, its receptor, NF-κB, adhesion molecules, cytokines and tissue injury.'],
  ['jak', 'JAK–STAT', 'Cytokine receptor, JAK, STAT, nucleus, inflammatory genes.'],
  ['biologic', 'Biologic targets', 'Monoclonal antibodies against TNF, α4β7, p40 and p19.'],
  ['small', 'Small-molecule targets', 'Oral small molecules: JAK inhibitors and S1P receptor modulators.']
];
const maps = { ibd: {
  scene: 'giIbd', title: 'IBD inflammatory cascade',
  views: IBDV.map(([id, label, cap]) => ({ id, label, cap, vb: ibdArt.views[id],
    classes: VIEWCLS[id] ? VIEWCLS[id].map(CM) : id === 'biologic' || id === 'small' ? ibdIds.filter(c => KIND[c] === id) : ibdIds })),
  filters: [{ id: 'all', label: 'All therapies' }, ...['conventional', 'biologic', 'small'].map(f => ({ id: f, label: { conventional: 'Conventional', biologic: 'Biologics', small: 'Small molecules' }[f], classes: ibdIds.filter(c => KIND[c] === f) }))],
  toggle: { label: 'Mucosa', sel: '.ipa-gi', cls: 'inflamed', opts: [{ id: 'healthy', label: 'Healthy mucosa', on: false }, { id: 'inflamed', label: 'Inflamed mucosa', on: true }], dflt: 'inflamed' }
} };
const CMPF = [['target', 'Target'], ['pathway', 'Pathway'], ['molecule', 'Molecule type'], ['route', 'Route'], ['admin', 'Administration'], ['cd', 'Crohn disease'], ['uc', 'Ulcerative colitis'], ['onset', 'Onset'], ['monitor', 'Monitoring'], ['ae', 'Major adverse effects']];
const compare = { ibd: {
  title: 'IBD therapies compared', cls: ibdIds,
  cols: [{ k: 'cls', label: 'Therapy' }, ...CMPF.map(([k, label]) => ({ k, label }))],
  rows: IBDCLS.map(k => ({ cls: P.classes[k].name, ...P.classes[k].cmp })),
  note: 'Use in Crohn disease and ulcerative colitis follows the 2025 ACG guidelines; doses are typical adult induction and maintenance regimens. Check local labeling and screening requirements (TB, hepatitis B, vaccinations) before starting.',
  src: 'ACG Crohn disease and ulcerative colitis guidelines 2025; SONIC (combination therapy); SEQUENCE (risankizumab vs ustekinumab); ORAL Surveillance (tofacitinib safety).'
} };

/* ---------------------------------------------------------------- data-gi.js */
const J = o => JSON.stringify(o, null, 1).replace(/\n\s*/g, ' ');
const lines = o => Object.entries(o).map(([k, v]) => '    ' + JSON.stringify(k) + ': ' + J(v)).join(',\n');
const dataOut = `/* IM Pharmacology Atlas: gastroenterology. GENERATED by build/port/port-gi-pharm.mjs from the GI Quick Reference
   pharmacology atlas (assets/js/pharm-data.js); edit the GI source or the port script, not this file.
   Educational summary. Verify doses and labeling locally. */
(function () {
  'use strict';
  var D = window.IMPHARM;
  D.add({
  modules: {
${lines(modules)}
  },
  classes: {
${lines(classes)}
  },
  drugs: {
${lines(drugs)}
  },
  structures: {
${lines(structures)}
  },
  maps: {
${lines(maps)}
  },
  compare: {
${lines(compare)}
  }
  });
  /* classes shared with other systems: add the GI uses and highlight parts */
  var MERGE = ${J(merge)};
  Object.keys(MERGE).forEach(function (k) {
    var c = D.classes[k]; if (!c) return;
    c.hl = (c.hl || []).concat(MERGE[k].hl.filter(function (x) { return c.hl.indexOf(x) < 0; }));
    c.uses = (c.uses || []).concat(MERGE[k].uses);
  });
  /* drugs already in the atlas that also belong to a GI class */
  var ALSO = ${J(also)};
  Object.keys(ALSO).forEach(function (k) {
    var g = D.drugs[k]; if (!g) return;
    g.also = (g.also || []).concat(ALSO[k].filter(function (x) { return (g.also || []).indexOf(x) < 0; }));
  });
})();
`;
fs.writeFileSync(path.join(ROOT, 'assets/im-pharm/data-gi.js'), dataOut);

/* ---------------------------------------------------------------- art-gi.js */
/* hook aliases for reused classes: the IM class hook points at the GI hook's coordinates */
const IMHOOK = Object.fromEntries(Object.entries(REUSE).map(([gk, ik]) => [P.classes[gk].hook, D.classes[ik].hook]));
const body = artSrc
  .replace(/^[\s\S]*?\(function \(\) \{\s*'use strict';/, '')
  .replace(/window\.PHARM_ART = ART;\s*\}\)\(\);\s*$/, '')
  .split(' tabindex="0" role="button"').join('')
  .replace(/var\(--c-/g, 'var(--gi-').replace(/--pa-glow/g, '--gi-glow').replace(/--pa-ink/g, '--gi-ink');
if (/tabindex/.test(body)) throw new Error('art: tabindex left in GI art');
const scenes = Object.keys(GART);
const artOut = `/* IM Pharmacology Atlas: gastroenterology scenes. GENERATED by build/port/port-gi-pharm.mjs from the GI Quick Reference
   pharmacology artwork (assets/js/pharm-art.js); original schematic artwork. Colours are --gi-* tokens in im-pharm-atlas.css.
   Each scene is registered as IMPHARM_ART.gi<Scene>, wrapped in <g class="ipa-gi"> so its styles stay scoped. */
(function () {
  'use strict';
  var IMART = window.IMPHARM_ART;
  if (!IMART) return;
  /* ---- GI artwork (verbatim apart from colour tokens and focus handling, which the IM engine adds) ---- */
${body}
  /* ---- adapter ---- */
  var SREN = ${J(SREN)}, HOOK = ${J(IMHOOK)}, XHOOK = { he: { 'h-sbp': [372, 300, 334, 440] } };
  var DEFS = '';
  function adapt(sc) {
    var a = ART[sc](), svg = a.svg;
    svg = svg.replace(/data-s="(\\w+)"/g, function (m, k) { return 'data-s="' + (SREN[k] || k) + '"'; })
      .replace(/url\\(#pa-mk-arr\\)/g, 'url(#ipa-mk-arr)')
      .replace(/<defs>([\\s\\S]*?)<\\/defs>/g, function (m, inner) { DEFS += inner.replace(/id="pa-/g, 'id="ipa-gi-'); return ''; })
      .replace(/url\\(#pa-(sat|s1p)\\)/g, 'url(#ipa-gi-$1)');
    if (DEFS && !document.getElementById('ipa-gi-defs')) {
      document.body.insertAdjacentHTML('afterbegin', '<svg id="ipa-gi-defs" class="ipa-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>' + DEFS + '</defs></svg>');
    }
    var hooks = {}; Object.keys(a.hooks || {}).forEach(function (h) { hooks[h] = a.hooks[h]; if (HOOK[h]) hooks[HOOK[h]] = a.hooks[h]; });
    Object.keys(XHOOK[sc] || {}).forEach(function (h) { hooks[h] = XHOOK[sc][h]; });
    var labels = [], seen = {};
    (svg.match(/aria-label="[^"]+"/g) || []).forEach(function (m) { var x = m.slice(12, -1); if (!seen[x]) { seen[x] = 1; labels.push(x); } });
    (a.svg.match(/<tspan[^>]*>[^<]+<\\/tspan>/g) || []).forEach(function (m) { var x = m.replace(/<[^>]+>/g, ''); if (!seen[x] && labels.length < 40) { seen[x] = 1; labels.push(x); } });
    return { vb: a.vb, title: a.title, views: a.views, hooks: hooks,
      desc: 'Schematic: ' + a.title + '. Labelled parts: ' + labels.join('; ') + '.',
      svg: '<g class="ipa-gi' + (sc === 'ibd' ? ' inflamed' : '') + '">' + svg + '</g>' };
  }
  ${JSON.stringify(scenes)}.forEach(function (sc) { IMART['gi' + sc.charAt(0).toUpperCase() + sc.slice(1)] = function () { return adapt(sc); }; });
})();
`;
fs.writeFileSync(path.join(ROOT, 'assets/im-pharm/art-gi.js'), artOut);

/* ---------------------------------------------------------------- CSS */
const css = rd('assets/css/pharm-atlas.css');
const cssLines = css.split('\n');
const start = cssLines.findIndex(l => l.startsWith('/* ---------- SVG artwork'));
const end = cssLines.findIndex(l => l.startsWith('/* interactive structures'));
let art = cssLines.slice(start + 1, end).concat(cssLines.slice(end).filter(l => /^\.o-[\w-]+\{/.test(l))).join('\n');
const tok = {};
art = art.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|#fff\b/g, h => {
  let x = h.toLowerCase(); if (x.length === 4) x = '#' + [...x.slice(1)].map(c => c + c).join('');
  const name = '--gi-x' + x.slice(1); tok[name] = x; return 'var(' + name + ')';
});
art = art.replace(/var\(--c-/g, 'var(--gi-').replace(/--pa-glow/g, '--gi-glow').replace(/--pa-ink/g, '--gi-ink');
const scoped = art.split('\n').map(l => {
  if (!l.trim() || l.trim().startsWith('/*') || l.trim().startsWith('@')) return l;
  const i = l.indexOf('{'); if (i < 0) return l;
  const sel = l.slice(0, i), rest = l.slice(i);
  return sel.split(',').map(s => {
    s = s.trim();
    if (s.startsWith('#pa-mk-arr')) return '.ipa-gi-none';
    if (s.startsWith('.pa-svg:not(.inflamed)')) return '.ipa-gi:not(.inflamed)' + s.slice('.pa-svg:not(.inflamed)'.length);
    if (s.startsWith('.pa-svg.inflamed')) return '.ipa-gi.inflamed' + s.slice('.pa-svg.inflamed'.length);
    if (s.startsWith('.pa-svg')) return '.ipa-gi' + s.slice(7);
    return '.ipa-gi ' + s;
  }).join(',') + rest;
}).join('\n');
/* pale fills get a darker variant in dark mode; strong colours keep their value */
const lum = x => { const [r, g2, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g2 + 0.0722 * b; };
const darkOf = x => lum(x) > 0.72 ? `color-mix(in srgb,${x} 26%,#1d2321)` : x;
const palL = cssLines.slice(3, 7).join('').match(/--c-[\w-]+:[^;]+;|--pa-(ink|glow):[^;]+;/g).join('').replace(/--c-/g, '--gi-').replace(/--pa-/g, '--gi-');
const palD = cssLines.slice(8, 12).join('').match(/--c-[\w-]+:[^;]+;|--pa-(ink|glow):[^;]+;/g).join('').replace(/--c-/g, '--gi-').replace(/--pa-/g, '--gi-');
const tl = Object.entries(tok).map(([k, v]) => k + ':' + v + ';').join('');
const td = Object.entries(tok).map(([k, v]) => k + ':' + darkOf(v) + ';').join('');
const giCss = `
/* ==== GI scenes (GENERATED by build/port/port-gi-pharm.mjs from the GI Quick Reference pharm-atlas.css; scoped to .ipa-gi) ==== */
body{${palL}${tl}}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) body{${palD}${td}}}
:root[data-theme="dark"] body{${palD}${td}}
${scoped}
.ipa-gi text{fill:var(--ink);stroke:none}
.ipa-gi .pa-badge text{fill:var(--ipa-badge-fg)!important}
/* ==== end GI scenes ==== */
`;
const cssPath = path.join(ROOT, 'assets/im-pharm/im-pharm-atlas.css');
let imCss = fs.readFileSync(cssPath, 'utf8').replace(/\n\/\* ==== GI scenes[\s\S]*?\/\* ==== end GI scenes ==== \*\/\n/, '\n');
fs.writeFileSync(cssPath, imCss.replace(/\n*$/, '\n') + giCss);

/* ---------------------------------------------------------------- page metadata for the generator */
fs.writeFileSync(path.join(ROOT, 'content/pharm/gi-mods.json'), JSON.stringify(mods, null, 1) + '\n');
console.log(`GI pharm: ${Object.keys(modules).length} modules, ${Object.keys(classes).length} new classes (+${Object.keys(merge).length} reused), ${Object.keys(drugs).length} new drugs (+${Object.keys(also).length} cross-listed), ${Object.keys(structures).length} structures, ${scenes.length} scenes, ${Object.keys(tok).length} colour tokens`);

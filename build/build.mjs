// Build: validate → dist/ (pages, assets, data as JS, manifest) → search index chunks → optional --inline single files.
// Usage: node build/build.mjs [--inline] [--no-search]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, DIST, DIST_INLINE, config, liveSpecs, loadAnatomy, pages, serve, browser } from './lib.mjs';
import { run as validate } from './validate.mjs';

const args = new Set(process.argv.slice(2));
const t0 = Date.now();
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { const p = path.join(DIST, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

// 1. validate
const v = validate();
if (v.errors.length) { console.error('build: validation failed (' + v.errors.length + ' errors); run `node build/validate.mjs`'); process.exit(1); }

// 2. dist
fs.rmSync(DIST, { recursive: true, force: true });
const cfg = config();
wr('assets/site.css', rd('assets/site.base.css') + '\n' + rd('assets/site.atlas.css'));
wr('assets/site.js', rd('assets/site.js'));
wr('assets/anatomy-engine.js', rd('assets/anatomy-engine.js'));
wr('assets/patient-diagrams.js', rd('assets/patient-diagrams.js'));
for (const f of fs.readdirSync(path.join(ROOT, 'assets/im-pharm'))) if (/\.(js|css)$/.test(f)) wr('assets/im-pharm/' + f, rd('assets/im-pharm/' + f));
// patient education diagrams: PDFs, thumbnails, label-editor sources and data files are copied as files (never inlined)
const PD = path.join(ROOT, 'assets/patient-diagrams');
if (fs.existsSync(PD)) fs.cpSync(PD, path.join(DIST, 'assets/patient-diagrams'), { recursive: true, filter: f => !path.basename(f).startsWith('.') });
const synonyms = {};
for (const s of liveSpecs()) {
  const D = loadAnatomy(s.id);
  if (!D) continue;
  Object.assign(synonyms, D.synonyms || {});
  wr('data/anatomy/' + s.id + '.js', 'window.ATLAS_ANATOMY=window.ATLAS_ANATOMY||{};window.ATLAS_ANATOMY[' + JSON.stringify(s.id) + ']=' + JSON.stringify(D) + ';\n');
}
const manifest = { site: cfg.site, groups: cfg.groups || [], specs: cfg.specs.map(({ id, name, short, status, pages }) => ({ id, name, short, status, pages })), synonyms };
wr('assets/manifest.js', 'window.ATLAS_MANIFEST=' + JSON.stringify(manifest) + ';\n');

// hub specialty grid (static HTML so it is searchable and works without JS)
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const card = s => {
  const live = s.status === 'live';
  const links = live ? s.pages.map(p => '<a class="btn' + (p === s.pages[0] ? ' primary' : '') + '" href="' + s.id + '/' + p + '.html">' + ((s.id === 'pharm' ? { anatomy: 'Body maps', atlas: 'Pharmacology atlas' } : { physiology: 'Physiology', anatomy: 'Surgical anatomy', tools: 'Calculators', pharmacology: 'Pharmacology' })[p] || p) + '</a>').join('') : '';
  return '<div class="spec-card ' + s.id + (live ? '' : ' planned') + '" id="spec-' + s.id + '"><h4><span class="sdot ' + s.id + '" aria-hidden="true"></span>' + esc(s.name) + '</h4>' +
    (live ? '' : '<span class="chip">Planned</span>') + '<p>' + esc(s.blurb) + '</p><div class="links">' + links + '</div></div>';
};
// grouped like the sidebar (site.config.json groups); any spec outside a group goes last
const byId = Object.fromEntries(cfg.specs.map(s => [s.id, s]));
const groups = (cfg.groups || []).map(g => ({ name: g.name, specs: g.specs.map(id => byId[id]).filter(Boolean) }));
const rest = cfg.specs.filter(s => !groups.some(g => g.specs.includes(s)));
if (rest.length) groups.push({ name: 'More', specs: rest });
// each body system is a panel; systems with one or two specialties pair up side by side, bigger ones take a full row
const slug = n => 'sys-' + n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const grid = '<div class="spec-systems">' + groups.map(g => '<section class="spec-sys' + (g.specs.length > 2 ? ' wide' : '') + '" id="' + slug(g.name) + '" aria-labelledby="' + slug(g.name) + '-h">' +
  '<h3 class="spec-group" id="' + slug(g.name) + '-h">' + esc(g.name) + '<span class="spec-n">' + g.specs.length + ' specialt' + (g.specs.length > 1 ? 'ies' : 'y') + '</span></h3>' +
  '<div class="spec-grid">' + g.specs.map(card).join('') + '</div></section>').join('') + '</div>';
const jump = '<ul>' + groups.map(g => '<li><a href="#' + slug(g.name) + '"><span class="nm">' + esc(g.name) + '</span><small>' + g.specs.map(x => esc(x.name)).join(' · ') + '</small></a></li>').join('') + '</ul>';

// chooser pages behind the "Surgical anatomy" and "Pharmacology" top tabs: the same body-system panels, one link per specialty
const pick = page => groups.map(g => ({ name: g.name, specs: g.specs.filter(x => x.status === 'live' && x.pages.includes(page) && x.id !== 'pharm') })).filter(g => g.specs.length);
const chooser = (gs, page, blurb, label) => '<div class="spec-systems flow">' + gs.map(g => '<section class="spec-sys" aria-label="' + esc(g.name) + '">' +
  '<h3 class="spec-group">' + esc(g.name) + '</h3><div class="spec-grid">' + g.specs.map(x =>
    '<div class="spec-card ' + x.id + '"><h4><span class="sdot ' + x.id + '" aria-hidden="true"></span>' + esc(x.name) + '</h4><p>' + blurb(x) + '</p><div class="links"><a class="btn primary" href="' + x.id + '/' + page + '.html">' + label + '</a></div></div>').join('') +
  '</div></section>').join('') + '</div>';
const anatBlurb = x => { const A = loadAnatomy(x.id); if (!A) return esc(x.blurb); const cats = A.categories.filter(c => A.views.some(v => v.category === c.id)).map(c => c.name || c.label || c.id);
  return '<b>' + A.views.length + ' views</b> · ' + esc(cats.join(', ')); };
const PH = (() => { const w = {}; w.window = w; const ctx = vm.createContext(w);
  const dir = path.join(ROOT, 'assets/im-pharm'), fl = fs.readdirSync(dir).filter(f => /^data-/.test(f) && f !== 'data-core.js');
  for (const f of ['data-core.js', ...fl]) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  return w.IMPHARM; })();
const pharmBlurb = x => { const ms = Object.values(PH.modules).filter(m => m.spec === x.id).map(m => m.title);
  return '<b>' + ms.length + ' mechanism map' + (ms.length === 1 ? '' : 's') + '</b> · ' + esc(ms.join(', ')); };
const anatGrid = chooser(pick('anatomy'), 'anatomy', anatBlurb, 'Surgical anatomy');
const pharmGrid = chooser(pick('pharmacology'), 'pharmacology', pharmBlurb, 'Pharmacology');
const pharmAll = '<div class="spec-systems"><div class="spec-grid spec-all"><div class="spec-card pharm"><h4><span class="sdot pharm" aria-hidden="true"></span>Full pharmacology atlas</h4><p>Every system on one page: drug finder, whole-body anatomy explorer, ' +
  Object.keys(PH.modules).length + ' mechanism maps, signature maps, comparison dashboards and study mode.</p><div class="links"><a class="btn primary" href="pharm/atlas.html">Open the atlas</a></div></div>' +
  '<div class="spec-card pharm"><h4><span class="sdot pharm" aria-hidden="true"></span>Pharmacology body maps</h4><p>Hover-to-learn drug maps on the body: where each drug class acts and what it does to the organs, with clinical notes.</p><div class="links"><a class="btn primary" href="pharm/anatomy.html">Open body maps</a></div></div></div></div>';

// quizzes are optional: every .pquiz block is wrapped in a collapsed <details> (works without JavaScript; search hits open it)
function foldQuizzes(h) {
  const OPEN = '<div class="pquiz">';
  let out = '', i = 0;
  for (;;) {
    const a = h.indexOf(OPEN, i);
    if (a < 0) return out + h.slice(i);
    let depth = 0, j = a, end = -1;
    const tag = /<div\b|<\/div>/g; tag.lastIndex = a;
    for (let m; (m = tag.exec(h));) { depth += m[0] === '</div>' ? -1 : 1; if (!depth) { end = m.index + 6; break; } }
    if (end < 0) throw new Error('foldQuizzes: unbalanced quiz markup');
    const block = h.slice(a, end), n = (block.match(/class="pq"/g) || []).length;
    const title = ((block.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || 'Quiz').trim();
    out += h.slice(i, a) + `<details class="pquiz-fold"><summary><span class="pqf-t">${title}</span><span class="pqf-n">Optional · ${n} question${n === 1 ? '' : 's'}</span></summary>${block}</details>`;
    i = end; j = end;
  }
}

for (const p of pages()) {
  let h = foldQuizzes(rd(p.rel));
  if (p.key === 'anat-hub') h = h.replace('<!-- ANAT-GRID -->', anatGrid);
  if (p.key === 'pharm-hub') h = h.replace('<!-- PHARM-GRID -->', pharmGrid).replace('<!-- PHARM-ALL -->', pharmAll);
  if (p.key === 'hub')
 h = h.replace('<!-- SPEC-GRID -->', grid).replace('<!-- SYS-JUMP -->', jump).replace('<!-- SPEC-COUNT -->', String(cfg.specs.filter(s => s.status === 'live').length));
  wr(p.rel, h);
}
console.log('build: dist/ written (' + pages().length + ' pages)');

// 3. search index chunks (same extractor as the reference: window.__gsExport in a real browser)
if (!args.has('--no-search')) {
  const srv = await serve(DIST);
  const b = await browser();
  const pg = await b.newPage();
  const bySpec = {};
  for (const p of pages().filter(p => p.spec)) {
    await pg.goto(srv.url + p.rel, { waitUntil: 'load' });
    const entries = await pg.evaluate(() => window.__gsExport());
    (bySpec[p.spec] = bySpec[p.spec] || []).push(...entries);
  }
  await b.close(); srv.close();
  for (const [spec, entries] of Object.entries(bySpec)) wr('search/' + spec + '.js', '(window.ATLAS_SEARCH=window.ATLAS_SEARCH||[]).push(...' + JSON.stringify(entries) + ');\n');
  console.log('build: search index ' + Object.entries(bySpec).map(([s, e]) => s + ' ' + e.length).join(', ') + ' entries');
}

// 4. --inline: self-contained single-file pages, like the reference
if (args.has('--inline')) {
  fs.rmSync(DIST_INLINE, { recursive: true, force: true }); fs.mkdirSync(DIST_INLINE, { recursive: true });
  const dr = f => fs.readFileSync(path.join(DIST, f), 'utf8');
  const searchAll = liveSpecs().map(s => fs.existsSync(path.join(DIST, 'search', s.id + '.js')) ? dr('search/' + s.id + '.js') : '').join('');
  // trimmed index for inline pages: bodies cut to 240 characters (keeps every single file under the weight limit as specialties grow)
  const trimmed = searchAll.replace(/"body":"((?:[^"\\]|\\.)*)"/g, (m, b) => '"body":"' + (b.length > 240 ? b.slice(0, 240).replace(/\\+$/, '') : b) + '"');
  const scriptSafe = s => s.replace(/<\/script/gi, '<\\/script');
  const flat = rel => rel === 'index.html' ? 'index.html' : rel.replace('/', '-');
  for (const p of pages()) {
    let h = dr(p.rel);
    const prefix = p.spec ? '../' : '';
    h = h.replace(/<link rel="stylesheet" href="([^"]+\.css)">/g, (m, href) => '<style>' + dr(path.normalize(path.join(path.dirname(p.rel), href))) + '</style>');
    h = h.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
      const f = path.normalize(path.join(path.dirname(p.rel), src));
      let js = dr(f);
      if (f === 'assets/manifest.js') js = js.replace('window.ATLAS_MANIFEST={', 'window.ATLAS_MANIFEST={"inline":true,') + scriptSafe(trimmed);
      return '<script>' + scriptSafe(js) + '</script>';
    });
    // rewrite links to sibling single files: ../gi/anatomy.html → gi-anatomy.html, gi/x.html → gi-x.html, ../index.html → index.html
    h = h.replace(/href="(?:\.\.\/)?(?:([a-z]+)\/(physiology|anatomy|pharmacology|atlas|tools)\.html|index\.html)(#[^"]*)?"/g, (m, s, pg, hash) => 'href="' + (s ? s + '-' + pg + '.html' : 'index.html') + (hash || '') + '"');
    fs.writeFileSync(path.join(DIST_INLINE, flat(p.rel)), h);
    void prefix;
  }
  // data scripts marked data-external stay as files next to the single-file pages
  if (fs.existsSync(path.join(DIST, 'assets/patient-diagrams'))) fs.cpSync(path.join(DIST, 'assets/patient-diagrams'), path.join(DIST_INLINE, 'assets/patient-diagrams'), { recursive: true });
  console.log('build: dist-inline/ written');
}
console.log('build: done in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');

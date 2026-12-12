// Validate anatomy JSON (schema + referential integrity) and authored physiology HTML (steps, overlays, quizzes).
// Usage: node build/validate.mjs     (exit 1 on any error; warnings are printed but do not fail)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, config, readJSON, loadAnatomy, walk } from './lib.mjs';

const errors = [], warnings = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const warn = (where, msg) => warnings.push(where + ': ' + msg);

// ---- tiny JSON Schema subset ----
function check(schema, v, at, out) {
  const t = Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v;
  if (schema.type && ![].concat(schema.type).includes(t)) { out.push(at + ': expected ' + schema.type + ', got ' + t); return; }
  if (schema.enum && !schema.enum.includes(v)) out.push(at + ': ' + JSON.stringify(v) + ' not in ' + JSON.stringify(schema.enum));
  if (schema.pattern && typeof v === 'string' && !new RegExp(schema.pattern).test(v)) out.push(at + ': ' + JSON.stringify(v) + ' does not match ' + schema.pattern);
  if (schema.minItems && Array.isArray(v) && v.length < schema.minItems) out.push(at + ': needs at least ' + schema.minItems + ' item(s)');
  if (t === 'object') {
    for (const r of schema.required || []) if (!(r in v)) out.push(at + ': missing "' + r + '"');
    for (const [k, s] of Object.entries(schema.properties || {})) if (k in v) check(s, v[k], at + '.' + k, out);
  }
  if (t === 'array' && schema.items) v.forEach((x, i) => check(schema.items, x, at + '[' + i + ']', out));
}
const SCHEMA = readJSON(path.join(ROOT, 'data/schema/anatomy.schema.json'));
const BASE_TYPES = new Set(['path', 'area', 'rect', 'circle', 'point', 'staple', 'dots', 'lams', 'lead', 'cannula', 'coil']);
const KINDS = new Set(['native', 'liver', 'pancreas', 'bile', 'papilla', 'vein', 'organ', 'sysvein', 'ghost', 'roux', 'ghostOutline', 'staple', 'wall', 'device', 'pduct', 'collection', 'mass', 'gb', 'stent', 'cut', 'rouxArea',
  'arterial', 'artery', 'venous', 'graft', 'conduit', 'lead', 'cannula', 'airway', 'urine', 'fluid', 'flow']);
const LEGEND_KEYS = new Set(['native', 'roux', 'bile', 'pduct', 'papilla', 'pancreas', 'gb', 'collection', 'organ', 'ghost', 'anast', 'staple', 'device', 'cut', 'vein', 'sysvein', 'wall', 'phys', 'comp', 'overlay',
  'arterial', 'artery', 'venous', 'graft', 'conduit', 'lead', 'cannula', 'airway', 'urine', 'fluid', 'flow']);

export function validateAnatomyFile(file) {
  const rel = path.relative(ROOT, file);
  const raw = readJSON(file);
  const out = []; check(SCHEMA, raw, rel, out); out.forEach(m => errors.push(m));
  if (out.length) return;
  const spec = raw.spec;
  const isLib = rel.includes('/shared/');
  const D = isLib ? raw : loadAnatomy(spec);
  const ids = new Set(), catIds = new Set(D.categories.map(c => c.id));
  if (catIds.size !== D.categories.length) err(rel, 'duplicate category ids');
  for (const [k, b] of Object.entries(D.base)) {
    const t = b.type || 'path';
    if (!BASE_TYPES.has(t)) err(rel, 'base "' + k + '": unknown type ' + t);
    if ((t === 'path' || t === 'area' || t === 'staple') && typeof b.d !== 'string') err(rel, 'base "' + k + '": missing d');
  }
  const cols = new Set(((D.compare || {}).columns || []).map(c => c.key));
  const byId = {};
  for (const v of D.views) { if (ids.has(v.id)) err(rel, 'duplicate view id ' + v.id); ids.add(v.id); byId[v.id] = v; }
  for (const v of D.views) {
    const at = rel + ' view ' + v.id;
    if (!catIds.has(v.category)) err(at, 'unknown category ' + v.category);
    if (v.freq != null && ![1, 2, 3, 4].includes(v.freq)) err(at, 'freq must be 1-4');
    if (v.freqNote != null && v.freq == null) err(at, 'freqNote without freq');
    v.svgLayers.forEach(l => { if (!D.base[l.base]) err(at, 'svgLayers base "' + l.base + '" not in base'); if (!KINDS.has(l.kind)) err(at, 'unknown render kind "' + l.kind + '"'); });
    v.labels.forEach(l => { if (l.target && !D.base[l.target]) err(at, 'label target "' + l.target + '" not in base'); });
    (v.effects || []).forEach(e => { if (e.zone && !D.base[e.zone]) err(at, 'effect zone "' + e.zone + '" not in base'); });
    if (!byId[v.ref]) err(at, 'ref "' + v.ref + '" is not a view');
    if (!isLib) { // a shared library has no columns of its own; the importing specialty's columns apply
      for (const k of Object.keys(v.table || {})) if (!cols.has(k) && !v.imported) err(at, 'table key "' + k + '" not in compare.columns');
      for (const c of cols) if (!(v.table && c in v.table)) warn(at, 'table has no "' + c + '"');
    }
    if (!v.implications) err(at, 'missing implications block');
    (v.links || []).forEach(l => { if (!config().specs.some(s => s.id === l.spec)) err(at, 'link to unknown spec ' + l.spec); });
  }
  (D.legend || []).forEach(l => { if (!LEGEND_KEYS.has(l.key)) err(rel, 'legend key "' + l.key + '" has no swatch'); });
  return D;
}

// ---- HTML pages ----
function stripTags(s) { return s.replace(/<[^>]+>/g, ''); }
export function validatePage(file) {
  const rel = path.relative(ROOT, file);
  const h = fs.readFileSync(file, 'utf8');
  // duplicate ids
  const seen = new Map();
  for (const m of h.matchAll(/\sid="([^"]+)"/g)) seen.set(m[1], (seen.get(m[1]) || 0) + 1);
  for (const [id, n] of seen) if (n > 1) err(rel, 'duplicate id "' + id + '" (' + n + '×)');
  // figures
  const figs = h.split(/<div class="pfig" id="/).slice(1);
  for (const f of figs) {
    const id = f.slice(0, f.indexOf('"'));
    const at = rel + ' #' + id;
    const svg = (f.match(/<svg[\s\S]*?<\/svg>/) || [''])[0];
    if (!/role="img"/.test(svg)) err(at, 'svg without role="img"');
    if (!/<title>[^<]+<\/title>/.test(svg)) err(at, 'svg without <title>');
    if (!/<desc>[^<]+<\/desc>/.test(svg)) err(at, 'svg without <desc>');
    const sj = f.match(/<script type="application\/json" class="psteps">([\s\S]*?)<\/script>/);
    let steps = [];
    if (sj) { try { steps = JSON.parse(sj[1]); } catch (e) { err(at, 'psteps is not valid JSON'); } }
    steps.forEach((s, i) => { if (typeof s.t !== 'string' || !s.t || typeof s.d !== 'string' || !s.d) err(at, 'step ' + (i + 1) + ' needs t and d'); });
    if (/data-act="next"/.test(f) && !steps.length) err(at, 'stepper controls but no steps');
    const maxS = Math.max(0, ...[...svg.matchAll(/data-s="([^"]+)"/g)].flatMap(m => m[1].split(' ').map(Number)));
    if (maxS > steps.length) err(at, 'data-s references step ' + maxS + ' but only ' + steps.length + ' steps');
    const ovIn = new Set([...svg.matchAll(/data-ov(?:hide)?="([^"]+)"/g)].flatMap(m => m[1].split(' ')));
    for (const m of f.matchAll(/<button type="button" data-ov="([^"]+)"[^>]*>/g)) {
      if (!ovIn.has(m[1])) err(at, 'overlay "' + m[1] + '" has no data-ov/data-ovhide element in the svg');
      if (!/data-cap="[^"]+"/.test(m[0])) warn(at, 'overlay "' + m[1] + '" has no data-cap explanation');
    }
  }
  // quizzes
  for (const q of h.split(/<div class="pq" /).slice(1)) {
    const ans = (q.match(/^data-ans="([a-z])"/) || [])[1];
    const stem = stripTags((q.match(/<p class="stem">([\s\S]*?)<\/p>/) || ['', ''])[1]).slice(0, 50);
    const at = rel + ' quiz "' + stem + '…"';
    if (!ans) { err(at, 'missing data-ans'); continue; }
    const keys = [...q.slice(0, q.indexOf('<div class="exp"')).matchAll(/data-k="([a-z])"/g)].map(m => m[1]);
    if (!keys.includes(ans)) err(at, 'answer "' + ans + '" is not an option');
    if (new Set(keys).size !== keys.length) err(at, 'duplicate option keys');
    if (!/<div class="exp" hidden>/.test(q)) err(at, 'no hidden explanation');
  }
  // section completeness (physiology content standard)
  if (/data-page="physiology"/.test(h)) {
    for (const s of h.split(/<section class="section searchable" id="/).slice(1)) {
      const id = s.slice(0, s.indexOf('"'));
      if (/-(intro|50|must|sources)$/.test(id)) continue;
      const nq = (s.match(/class="pq"/g) || []).length;
      if (!/details class="t30"/.test(s)) err(rel + ' #' + id, 'no 30-second summary');
      if (!/class="pfig"/.test(s)) err(rel + ' #' + id, 'no figure');
      if (nq < 4) err(rel + ' #' + id, 'quiz has ' + nq + ' questions (need 4–6)');
      if (nq > 6) warn(rel + ' #' + id, 'quiz has ' + nq + ' questions (standard is 4–6)');
    }
  }
}

export function run() {
  const anatDir = path.join(ROOT, 'data/anatomy');
  if (fs.existsSync(anatDir)) for (const f of walk(anatDir).filter(f => f.endsWith('.json'))) validateAnatomyFile(f);
  const pageFiles = [path.join(ROOT, 'index.html'), ...config().specs.flatMap(s => s.pages.map(p => path.join(ROOT, s.id, p + '.html')))].filter(f => fs.existsSync(f));
  pageFiles.forEach(validatePage);
  { // sidebar and hub groups: every specialty in exactly one group
    const ids = config().specs.map(s => s.id), seen = {};
    for (const g of config().groups || []) for (const id of g.specs) { if (!ids.includes(id)) err('site.config.json', 'group ' + g.name + ' lists unknown spec ' + id); if (seen[id]) err('site.config.json', id + ' is in two groups'); seen[id] = 1; }
    if (config().groups) for (const id of ids) if (!seen[id]) err('site.config.json', id + ' is in no group');
  }
  for (const s of config().specs.filter(s => s.status === 'live')) for (const p of s.pages) if (!fs.existsSync(path.join(ROOT, s.id, p + '.html'))) err('site.config.json', s.id + '/' + p + '.html is live but missing');
  return { errors, warnings };
}

if (import.meta.url === 'file://' + process.argv[1]) {
  const { errors, warnings } = run();
  const wsum = {}; warnings.forEach(w => { const k = w.replace(/view [^:]+: /, 'view *: ').replace(/^([^ ]+).*?: /, '$1: '); wsum[k] = (wsum[k] || 0) + 1; });
  if (warnings.length) { console.log('validate: ' + warnings.length + ' warning(s)'); for (const [k, n] of Object.entries(wsum)) console.log('  ⚠ ' + k + (n > 1 ? '  (×' + n + ')' : '')); }
  if (errors.length) { console.log('validate: ' + errors.length + ' error(s)'); errors.slice(0, 80).forEach(e => console.log('  ✗ ' + e)); process.exit(1); }
  console.log('validate: OK');
}

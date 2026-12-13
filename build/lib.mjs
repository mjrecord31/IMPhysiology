// Shared helpers for build and check scripts.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DIST = path.join(ROOT, 'dist');
export const DIST_INLINE = path.join(ROOT, 'dist-inline');
export const config = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
export const liveSpecs = () => config().specs.filter(s => s.status === 'live');
export const readJSON = f => JSON.parse(fs.readFileSync(f, 'utf8'));

/** Every built page: {key:'gi/physiology'|'hub', rel:'gi/physiology.html', spec, page} */
export function pages() {
  const out = [{ key: 'hub', rel: 'index.html', spec: '', page: 'hub' }, { key: 'patient', rel: 'patient-diagrams.html', spec: '', page: 'patient' },
    { key: 'anat-hub', rel: 'surgical-anatomy.html', spec: '', page: 'anat-hub' }, { key: 'pharm-hub', rel: 'pharmacology.html', spec: '', page: 'pharm-hub' }];
  for (const s of liveSpecs()) for (const p of s.pages) out.push({ key: s.id + '/' + p, rel: s.id + '/' + p + '.html', spec: s.id, page: p });
  return out;
}

/** Load a specialty's anatomy JSON with `imports` resolved (namespaced "<lib>.<id>"). */
export function loadAnatomy(spec) {
  const f = path.join(ROOT, 'data/anatomy', spec + '.json');
  if (!fs.existsSync(f)) return null;
  const D = readJSON(f);
  for (const imp of D.imports || []) {
    const [lib, cat] = imp.split('#');
    const L = readJSON(path.join(ROOT, 'data/anatomy', lib + '.json'));
    // shared libraries already namespace their own ids ("mcs-…"), so they merge as-is
    const pre = id => id;
    const catOf = c => (c === 'reference' && D.categories.some(x => x.id === 'reference')) ? 'reference' : c;
    for (const [k, b] of Object.entries(L.base)) { if (D.base[k]) throw new Error('base id collision on import: ' + k); D.base[k] = b; }
    const views = L.views.filter(v => !cat || v.category === cat);
    for (const c of L.categories) if (views.some(v => v.category === c.id) && !D.categories.some(x => x.id === catOf(c.id))) D.categories.push({ ...c });
    for (const v of views) D.views.push({ ...v, id: pre(v.id), category: catOf(v.category), ref: v.ref ? pre(v.ref) : v.ref, imported: lib,
      svgLayers: v.svgLayers.map(l => ({ ...l, base: pre(l.base) })), labels: v.labels.map(l => ({ ...l, target: l.target ? pre(l.target) : l.target })),
      effects: (v.effects || []).map(e => ({ ...e, zone: e.zone ? pre(e.zone) : e.zone })) });
  }
  return D;
}

/** Minimal static server over a directory (for Playwright runs). */
export function serve(dir) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(dir, p);
    if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ url: 'http://127.0.0.1:' + srv.address().port + '/', close: () => srv.close() })));
}

export async function browser() {
  const { chromium } = await import('playwright');
  return chromium.launch();
}

export function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

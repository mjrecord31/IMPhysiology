// Page-weight report: each page + the local CSS/JS/data it loads (search chunks are lazy and reported separately).
import fs from 'node:fs';
import path from 'node:path';
import { DIST, DIST_INLINE, pages } from './lib.mjs';

const LIMIT = 800 * 1024;
export function run() {
  const rows = [], warnings = [];
  const kb = n => (n / 1024).toFixed(0) + ' KB';
  for (const p of pages()) {
    const f = path.join(DIST, p.rel); const h = fs.readFileSync(f, 'utf8');
    let total = Buffer.byteLength(h); const parts = [];
    for (const m of h.matchAll(/(?:src|href)="([^"#]+\.(?:js|css))"/g)) {
      const a = path.join(path.dirname(f), m[1]); if (!fs.existsSync(a)) continue;
      const s = fs.statSync(a).size; total += s; parts.push(path.basename(a) + ' ' + kb(s));
    }
    rows.push([p.rel, total, kb(Buffer.byteLength(h)) + ' html + ' + parts.join(', ')]);
  }
  const sdir = path.join(DIST, 'search');
  if (fs.existsSync(sdir)) for (const s of fs.readdirSync(sdir)) rows.push(['search/' + s + ' (lazy)', fs.statSync(path.join(sdir, s)).size, '']);
  if (fs.existsSync(DIST_INLINE)) for (const s of fs.readdirSync(DIST_INLINE)) rows.push(['dist-inline/' + s, fs.statSync(path.join(DIST_INLINE, s)).size, 'single file']);
  for (const [n, t] of rows) if (t > LIMIT) warnings.push(n + ' is ' + kb(t) + ' (> 800 KB)');
  return { rows: rows.map(([n, t, d]) => (t > LIMIT ? '⚠ ' : '  ') + n.padEnd(40) + kb(t).padStart(8) + '  ' + d), warnings };
}

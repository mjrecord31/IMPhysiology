// npm run check: build (+inline) → validate → labels → smoke/screenshots → links → weights → GI text diff.
// Flags: --quick (skip phone/dark deep interaction), --online (fetch external links), --no-build
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ROOT, DIST, serve, browser } from './lib.mjs';
import { run as validate } from './validate.mjs';
import * as smoke from './smoke.mjs';
import * as links from './links.mjs';
import * as weights from './weights.mjs';
import * as textdiff from './textdiff.mjs';

const args = new Set(process.argv.slice(2));
const t0 = Date.now();
const results = [];
const step = (name, r) => { results.push({ name, ...r }); const e = (r.errors || []).length, w = (r.warnings || []).length;
  console.log('\n■ ' + name + ': ' + (e ? '✗ ' + e + ' error(s)' : '✓ pass') + (w ? ', ' + w + ' warning(s)' : ''));
  (r.notes || []).forEach(n => console.log('    ' + n));
  (r.errors || []).slice(0, 40).forEach(x => console.log('    ✗ ' + x)); if (e > 40) console.log('    … ' + (e - 40) + ' more');
  (r.warnings || []).slice(0, 15).forEach(x => console.log('    ⚠ ' + x)); if (w > 15) console.log('    … ' + (w - 15) + ' more warnings'); };

if (!args.has('--no-build')) execFileSync('node', [path.join(ROOT, 'build/build.mjs'), '--inline'], { stdio: 'inherit' });
const v = validate();
const wsum = {}; v.warnings.forEach(w => { const k = w.replace(/ view [^:]+:/, ':'); wsum[k] = (wsum[k] || 0) + 1; });
step('1. schema & content validation', { errors: v.errors, warnings: Object.entries(wsum).map(([k, n]) => k + (n > 1 ? ' (×' + n + ')' : '')) });

const srv = await serve(DIST);
const b = await browser();
try {
  step('2. label overlap / bounds (browser-measured)', await smoke.labels({ browser: b, url: srv.url }));
  step('3. smoke tests 390/1440 × light/dark + screenshots', await smoke.run({ browser: b, url: srv.url, quick: args.has('--quick') }));
  step('4. links', await links.run({ online: args.has('--online') }));
  const wt = weights.run(); step('5. page weights', { warnings: wt.warnings, notes: wt.rows });
  step('6. GI port: no-content-loss text diff', await textdiff.run({ browser: b }));
} finally { await b.close(); srv.close(); }

const errs = results.reduce((n, r) => n + (r.errors || []).length, 0);
console.log('\n' + (errs ? '✗ check failed: ' + errs + ' error(s)' : '✓ check passed') + ' in ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s · screenshots in qa/screenshots/');
process.exit(errs ? 1 : 0);

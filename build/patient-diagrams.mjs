// Patient Education Diagrams: render every catalog entry to full-page Letter PDFs (labeled and unlabeled),
// a PNG thumbnail, a vector source for the in-page label editor, and the metadata/category data files
// the gallery page loads at runtime.
// Usage: node build/patient-diagrams.mjs [--force] [--only=id,id] [--preview]   (--preview: PNGs into qa/patient/ only)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, browser } from './lib.mjs';
import { layout, esc, r1 } from '../content/patient/lib.mjs';
import { diagrams, categories, collections, topics, SITE } from '../content/patient/catalog.mjs';

const args = process.argv.slice(2);
const FORCE = args.includes('--force'), PREVIEW = args.includes('--preview');
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const OUT = path.join(ROOT, 'assets/patient-diagrams');
['pdf', 'thumbnails', 'svg', 'metadata', 'categories'].forEach(d => fs.mkdirSync(path.join(OUT, d), { recursive: true }));
const QA = path.join(ROOT, 'qa/patient'); if (PREVIEW) fs.mkdirSync(QA, { recursive: true });

// ---------- figure ----------
function art(d) {
  const a = d.art();
  const g = a.gutter || 124;
  const items = a.labels && a.labels.length ? layout(a.labels, { w: a.w, h: a.h, gutter: g }) : [];
  // widen the viewBox so the longest label on each side fits
  const need = side => Math.max(0, ...items.filter(l => l.side === side).map(l => l.text.length * 6.6 + 10 - g));
  const padL = Math.ceil(need('L')), padR = Math.ceil(need('R'));
  return { ...a, items, vb: [-padL - 6, -6, a.w + padL + padR + 12, a.h + 12] };
}
/** One label = a group the page can show, hide, or turn into a blank write-in line. */
function labelSVG(items) {
  return items.map((l, i) => {
    const edge = l.side === 'L' ? l.tx + 4 : l.tx - 4, anchor = l.side === 'L' ? 'end' : 'start';
    const x0 = l.side === 'L' ? l.tx - 112 : l.tx;
    return `<g class="pdl" data-i="${i}"><circle cx="${r1(l.ax)}" cy="${r1(l.ay)}" r="2.6" fill="#1a1a1a"/>` +
      `<path d="M${r1(l.ax)} ${r1(l.ay)} L${r1(edge)} ${r1(l.ty)}" stroke="#555" stroke-width="0.9" fill="none"/>` +
      `<path class="pdl-line" d="M${r1(x0)} ${r1(l.ty + 3)} h112" stroke="#1a1a1a" stroke-width="1.1" fill="none"/>` +
      `<text class="pdl-t" x="${r1(l.tx)}" y="${r1(l.ty + 1)}" font-size="12" fill="#1a1a1a" text-anchor="${anchor}">${esc(l.text)}</text></g>`;
  }).join('');
}
const svgOf = a => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a.vb.join(' ')}" font-family="Inter, Arial, Helvetica, sans-serif"><g class="pd-art">${a.body}</g><g class="pd-labels">${labelSVG(a.items)}</g></svg>`;
const landscape = a => a.vb[2] / a.vb[3] > 1.05;

// ---------- printable page: title, then the figure filling the sheet ----------
function pageHTML(d, a, labels) {
  const lsc = landscape(a);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@page{size:letter ${lsc ? 'landscape' : 'portrait'};margin:0}
*{box-sizing:border-box}html,body{margin:0;background:#fff;color:#1a1a1a;font-family:Inter,Arial,Helvetica,sans-serif}
.pg{width:${lsc ? '11in' : '8.5in'};height:${lsc ? '8.5in' : '11in'};padding:.4in .4in .3in;display:flex;flex-direction:column;overflow:hidden}
h1{font-size:18px;margin:0 0 4px;font-weight:700}
.fig{flex:1;min-height:0;display:flex}.fig svg{width:100%;height:100%}
.ft{font-size:7.5px;color:#777;text-align:right}
.pdl-line{display:none}${labels ? '' : '.pdl{display:none}'}
</style></head><body><section class="pg"><h1>${esc(d.title)}</h1><div class="fig">${svgOf(a)}</div><div class="ft">${esc(SITE)}</div></section></body></html>`;
}

const hashFile = path.join(OUT, 'metadata/.render-hashes.json');
const hashes = fs.existsSync(hashFile) ? JSON.parse(fs.readFileSync(hashFile, 'utf8')) : {};
const b = await browser();
const ctx = await b.newContext({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: PREVIEW ? 1 : 0.5 });
const pg = await ctx.newPage();
let rendered = 0;
const arts = {};
for (const d of diagrams) {
  const a = arts[d.id] = art(d);
  if (ONLY.length && !ONLY.includes(d.id)) continue;
  const vp = landscape(a) ? { width: 1056, height: 816 } : { width: 816, height: 1056 };
  const on = pageHTML(d, a, true), off = pageHTML(d, a, false);
  await pg.setViewportSize(vp);
  if (PREVIEW) { await pg.setContent(on); await (await pg.$('.pg')).screenshot({ path: path.join(QA, d.id + '.png') }); rendered++; continue; }
  // vector source for the gallery's label editor (a script, so it also loads from file://)
  fs.writeFileSync(path.join(OUT, 'svg', d.id + '.js'), '(window.PD_SVG=window.PD_SVG||{})[' + JSON.stringify(d.id) + ']=' +
    JSON.stringify({ svg: svgOf(a), labels: a.items.map(l => l.text), landscape: landscape(a) }) + ';\n');
  const h = crypto.createHash('sha1').update(on + off).digest('hex');
  const pdf = path.join(OUT, 'pdf', d.id + '.pdf'), pdfB = path.join(OUT, 'pdf', d.id + '-unlabeled.pdf'), png = path.join(OUT, 'thumbnails', d.id + '.png');
  if (!FORCE && hashes[d.id] === h && [pdf, pdfB, png].every(f => fs.existsSync(f))) continue;
  await pg.setContent(on); await pg.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  await (await pg.$('.pg')).screenshot({ path: png });
  await pg.setContent(off); await pg.pdf({ path: pdfB, preferCSSPageSize: true, printBackground: true });
  hashes[d.id] = h; rendered++;
}
await b.close();
if (PREVIEW) { console.log('patient-diagrams: ' + rendered + ' previews in qa/patient/'); process.exit(0); }

// drop outputs for diagrams no longer in the catalog; files named by custom-diagrams.js are kept
const customFile = path.join(OUT, 'metadata/custom-diagrams.js');
const keep = new Set([...diagrams.map(d => d.id), ...(fs.existsSync(customFile) ? [...fs.readFileSync(customFile, 'utf8').replace(/\/\/.*$/gm, '').matchAll(/id:\s*["']([^"']+)/g)].map(m => m[1]) : [])]);
for (const k of Object.keys(hashes)) if (!keep.has(k)) delete hashes[k];
for (const [dir, re] of [['pdf', /^(.*?)(-unlabeled)?\.pdf$/], ['thumbnails', /^(.*)\.png$/], ['svg', /^(.*)\.(js|svg)$/]])
  for (const f of fs.readdirSync(path.join(OUT, dir))) { const m = f.match(re); if (m && !keep.has(m[1])) fs.rmSync(path.join(OUT, dir, f)); }
fs.writeFileSync(hashFile, JSON.stringify(hashes, null, 1) + '\n');

// ---------- data files ----------
const meta = diagrams.map(d => ({
  id: d.id, title: d.title, category: d.category, ...(d.group ? { group: d.group } : {}), system: d.system, description: d.description,
  keywords: d.keywords || [], topics: d.topics || [], starter: !!d.starter, labels: arts[d.id].items.length,
  thumbnail: 'assets/patient-diagrams/thumbnails/' + d.id + '.png',
  pdf: 'assets/patient-diagrams/pdf/' + d.id + '.pdf',
  pdfUnlabeled: 'assets/patient-diagrams/pdf/' + d.id + '-unlabeled.pdf',
  source: 'assets/patient-diagrams/svg/' + d.id + '.js'
}));
fs.writeFileSync(path.join(OUT, 'metadata/diagrams.js'), '// Generated by build/patient-diagrams.mjs from content/patient/catalog.mjs. Do not edit by hand:\n// add your own diagrams to custom-diagrams.js instead (it is never overwritten).\nconst patientDiagrams = ' + JSON.stringify(meta, null, 1) + ';\n');
if (!fs.existsSync(customFile)) fs.writeFileSync(customFile, `// Your own diagrams. To add one:
//   1. put the PDF in assets/patient-diagrams/pdf/ (optionally a second PDF without labels)
//   2. put a thumbnail (PNG or JPG, about 400 × 520 px) in assets/patient-diagrams/thumbnails/
//   3. add an object below. Only id, title, category, description, thumbnail and pdf are required.
//      category must match a name in ../categories/categories.js; keywords, topics and pdfUnlabeled are optional.
//      An entry with the same id as a built-in diagram replaces it.
//      The label editor needs a generated source file, so it is offered for built-in diagrams only.
const patientDiagramsCustom = [
  // {
  //   id: "my-heart-diagram",
  //   title: "My Heart Diagram",
  //   category: "Cardiovascular",
  //   description: "Heart diagram from our clinic.",
  //   keywords: ["heart", "clinic"],
  //   thumbnail: "assets/patient-diagrams/thumbnails/my-heart-diagram.png",
  //   pdf: "assets/patient-diagrams/pdf/my-heart-diagram.pdf"
  // }
];
`);
fs.writeFileSync(path.join(OUT, 'categories/categories.js'), '// Generated by build/patient-diagrams.mjs from content/patient/catalog.mjs.\n' +
  'const patientDiagramCategories = ' + JSON.stringify(categories, null, 1) + ';\n' +
  'const patientDiagramCollections = ' + JSON.stringify(collections.filter(c => c.diagrams.length), null, 1) + ';\n' +
  'const patientEducationTopics = ' + JSON.stringify(topics.filter(t => t.diagrams.length), null, 1) + ';\n');
console.log('patient-diagrams: ' + diagrams.length + ' diagrams, ' + rendered + ' rendered');

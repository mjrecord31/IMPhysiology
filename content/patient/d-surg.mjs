// Surgery and procedure sheets: one black-and-white tracing of every operation and procedure view in the
// surgical anatomy pages, in the same line-art style as the rest of the library (fromAtlas), so a clinician can
// print it, draw on it and explain the operation. Reference (normal anatomy) views and views already drawn as
// their own sheet elsewhere in the catalog are skipped; shared views (temporary MCS) appear once.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAnatomy } from '../../build/lib.mjs';
import { fromAtlas } from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
// specialty → [collection name, keywords]; order sets the order in the gallery
export const SPECS = [
  ['cardio', 'Heart surgery and procedures', ['heart surgery', 'cardiac surgery']],
  ['surg', 'Breast, vascular, head and neck, and spine surgery', ['surgery']],
  ['gi', 'Digestive surgery and procedures', ['abdominal surgery', 'GI surgery']],
  ['pulm', 'Lung and airway procedures', ['lung surgery', 'thoracic surgery']],
  ['renal', 'Kidney and urinary procedures', ['kidney', 'urology']],
  ['endo', 'Thyroid, parathyroid, adrenal and pituitary surgery', ['endocrine surgery']],
  ['neuro', 'Brain, carotid and nerve procedures', ['neurosurgery']],
  ['rheum', 'Joint replacement and orthopedic surgery', ['orthopedic surgery', 'joint replacement']],
  ['heme', 'Spleen, vein and biopsy procedures', ['hematology procedure']],
  ['id', 'Infection drainage procedures', ['abscess', 'drainage']],
  ['ob', 'Pregnancy, delivery and gynecologic procedures', ['obstetrics', 'pregnancy']],
  ['derm', 'Skin surgery and wound care', ['skin surgery', 'dermatology']],
  ['devices', 'Lines, tubes and devices (atlas views)', ['device', 'line', 'tube']]
];

// atlas views already drawn as their own sheet elsewhere in the catalog: read the other content files for fromAtlas/dev calls
const used = new Set();
for (const f of fs.readdirSync(HERE)) {
  if (!/^d-.*\.mjs$/.test(f) || f === 'd-surg.mjs') continue;
  for (const m of fs.readFileSync(path.join(HERE, f), 'utf8').matchAll(/(?:fromAtlas|dev)\('(\w+)', '([\w-]+)'/g)) used.add(m[1] + ':' + m[2]);
}

// clinician abbreviations in atlas labels, spelled out for a patient sheet
const plain = s => String(s)
  .replace(/\baa\.(?=\s|$|\))/g, 'arteries').replace(/\bvv\.(?=\s|$|\))/g, 'veins')
  .replace(/ a\.(?=\s|$|\))/g, ' artery').replace(/ v\.(?=\s|$|\))/g, ' vein').replace(/ n\.(?=\s|$|\))/g, ' nerve').replace(/ m\.(?=\s|$|\))/g, ' muscle')
  .replace(/ lig\.(?=\s|$|\))/g, ' ligament').replace(/^R /, 'Right ').replace(/^L /, 'Left ');
const words = s => String(s).toLowerCase().replace(/[()–—,/:;]/g, ' ').split(/\s+/).filter(w => w.length > 3);

export const surgery = [];
const seen = new Set();
for (const [spec, coll, kw] of SPECS) {
  const D = loadAnatomy(spec);
  if (!D) continue;
  for (const v of D.views) {
    const key = v.id.startsWith('mcs-') ? v.id : spec + '-' + v.id;    /* shared MCS views are imported into several atlases */
    if (v.category === 'reference' || seen.has(key) || used.has(spec + ':' + v.id)) continue;
    seen.add(key);
    const cat = (D.categories.find(c => c.id === v.category) || {}).label || '';
    surgery.push({
      id: 'proc-' + key, spec, view: v.id, collection: spec,
      title: v.title || v.name, description: v.desc || v.caption || v.title,
      keywords: [...new Set([...kw, 'surgery', 'procedure', 'operation', cat.toLowerCase(), ...words(v.name), ...words(v.title)])].filter(Boolean).slice(0, 14),
      art: () => { const a = fromAtlas(spec, v.id, { ghosts: true }); a.labels = a.labels.map(l => [plain(l[0]), ...l.slice(1)]); return a; }
    });
  }
}
export const surgeryCollections = SPECS.map(([spec, name]) => ({
  id: 'surgery-' + spec, name, description: 'Patient sheets for every ' + name.toLowerCase().replace(/ \(atlas views\)$/, '') + ' view in the surgical anatomy atlas.',
  diagrams: surgery.filter(d => d.collection === spec).map(d => d.id)
})).filter(c => c.diagrams.length);

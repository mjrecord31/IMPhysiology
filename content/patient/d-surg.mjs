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

// body-system groups for the gallery's second filter row: [name, description, spec, atlas categories ('*' = the rest of that spec)]
const GROUPS = [
  ['Heart', 'Bypass, valve, rhythm, congenital and heart-pump operations.', 'cardio', ['cabg', 'aortic', 'mitral', 'structural', 'pericardial', 'rhythm', 'mcs', 'durable', 'congenital']],
  ['Aorta and blood vessels', 'Aortic surgery, limb bypass and vein procedures.', null, []],
  ['Lungs and chest', 'Lung resection, airway, pleural and chest procedures.', 'pulm', ['*']],
  ['Esophagus and stomach', 'Esophageal, gastric and weight-loss operations.', 'gi', ['esophageal', 'gastric', 'bariatric']],
  ['Liver, gallbladder and pancreas', 'Biliary, pancreatic, portal hypertension and transplant operations.', 'gi', ['biliary', 'pancreatic', 'portal', 'transplant']],
  ['Intestine and colon', 'Small bowel, colon, rectal and stoma operations.', 'gi', ['colorectal']],
  ['Endoscopy and feeding tubes', 'Endoscopic procedures and feeding tube placement.', 'gi', ['endoscopic', 'feeding', '*']],
  ['Kidney and urinary tract', 'Kidney, ureter, bladder and transplant procedures.', 'renal', ['*']],
  ['Hormone glands', 'Thyroid, parathyroid, adrenal and pituitary surgery.', 'endo', ['*']],
  ['Head and neck', 'Neck, airway and salivary operations.', 'surg', ['neck']],
  ['Breast', 'Breast cancer and reconstruction operations.', 'surg', ['breast']],
  ['Brain and nerves', 'Brain, carotid and nerve procedures.', 'neuro', ['*']],
  ['Spine, bones and joints', 'Spine operations, joint replacement and orthopedic surgery.', 'rheum', ['*']],
  ['Blood and spleen', 'Spleen, vein and bone marrow procedures.', 'heme', ['*']],
  ['Infection drainage', 'Draining abscesses and infected spaces.', 'id', ['*']],
  ['Pregnancy and gynecology', 'Delivery, pregnancy and gynecologic procedures.', 'ob', ['*']],
  ['Skin', 'Skin biopsy, skin surgery and wound care.', 'derm', ['*']],
  ['Lines, tubes and devices', 'Where lines, tubes and implanted devices sit.', 'devices', ['*']]
];
const groupOf = (spec, cat) => {
  if (spec === 'cardio' && cat === 'aorta') return 'Aorta and blood vessels';
  if (spec === 'surg' && ['aortic', 'limb', 'venous'].includes(cat)) return 'Aorta and blood vessels';
  if (spec === 'surg' && cat === 'spine') return 'Spine, bones and joints';
  const g = GROUPS.find(g => g[2] === spec && g[3].includes(cat)) || GROUPS.find(g => g[2] === spec && g[3].includes('*'));
  if (!g) throw new Error('d-surg: no body-system group for ' + spec + ':' + cat);
  return g[0];
};

export const surgery = [];
const seen = new Set();
for (const [spec, coll, kw] of SPECS) {
  const D = loadAnatomy(spec);
  if (!D) continue;
  for (const v of D.views) {
    const key = v.id.startsWith('mcs-') ? v.id : spec + '-' + v.id;    /* shared MCS views are imported into several atlases */
    if (v.category === 'reference' || seen.has(key) || used.has(spec + ':' + v.id)) continue;
    seen.add(key);
    const cat = (D.categories.find(c => c.id === v.category) || {}).name || '';
    surgery.push({
      id: 'proc-' + key, spec, view: v.id, collection: spec, group: groupOf(spec, v.category),
      title: v.title || v.name, description: v.desc || v.caption || v.title,
      keywords: [...new Set([...kw, 'surgery', 'procedure', 'operation', cat.toLowerCase(), ...words(v.name), ...words(v.title)])].filter(Boolean).slice(0, 14),
      art: () => { const a = fromAtlas(spec, v.id, { ghosts: true }); a.labels = a.labels.map(l => [plain(l[0]), ...l.slice(1)]); return a; }
    });
  }
}
export const surgeryGroups = GROUPS.map(([name, description]) => ({ name, description, count: surgery.filter(d => d.group === name).length })).filter(g => g.count);
export const surgeryCollections = SPECS.map(([spec, name]) => ({
  id: 'surgery-' + spec, name, description: 'Patient sheets for every ' + name.toLowerCase().replace(/ \(atlas views\)$/, '') + ' view in the surgical anatomy atlas.',
  diagrams: surgery.filter(d => d.collection === spec).map(d => d.id)
})).filter(c => c.diagrams.length);

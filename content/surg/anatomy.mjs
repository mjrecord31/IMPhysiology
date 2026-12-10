// Assembles data/anatomy/surg.json and surg/anatomy.html. Run: node content/surg/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base, sx } from './anat-base.mjs';
import { views as views1, categories as cat1 } from './anat-views.mjs';
import { views2, categories2 } from './anat-views2.mjs';
import { base2 } from './anat-base2.mjs';
const views = [...views1, ...views2], categories = [...cat1, ...categories2];
import { applyFreq } from '../freq.mjs';
applyFreq('surg', views);
for (const vw of views) if (vw.frame === 'breast') {
  for (const l of vw.labels) l.x = sx(l.x);
  for (const a of vw.anastomoses) a.x = sx(a.x);
  for (const e of vw.effects) e.x = sx(e.x);
}
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Body outline, bone or cartilage'], ['wall', 'Muscle, skin or ligament'], ['arterial', 'Artery'], ['venous', 'Vein'], ['pancreas', 'Lymph node'], ['gb', 'Gland (thyroid, parathyroid) or disc'], ['bile', 'Nerve, spinal cord or roots'], ['airway', 'Airway'],
  ['collection', 'Tumour, plaque, aneurysm, hematoma or herniated disc'], ['fluid', 'Radiation field, tracer or lymphedema'], ['graft', 'Prosthetic graft, implant or flap'], ['conduit', 'Vein graft'],
  ['device', 'Stent, clip, port or needle'], ['cannula', 'Drain or catheter'], ['cut', 'Ablated vein or excision cavity'], ['ghost', 'Removed or occluded'], ['staple', 'Incision or amputation level'],
  ['anast', 'Anastomosis or key point'], ['phys', 'Function'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const surg = {
  version: 5, spec: 'surg', viewBox: '0 0 680 460',
  explorerLabel: 'Surgical anatomy diagram',
  effectLabels: {
    p: { switch: 'Function', list: 'Function and physiology', none: 'No functional note for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Lines, BP & handling' }, { key: 'imaging', label: 'Expected imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Frontal schematics. Breast views: the operated left breast and axilla are on your right. Leg and neck views: the patient\'s right is on your left. Spine views are sagittal with the front of the body on your left. Not to scale.',
  synonyms: { lumpectomy: 'breast-conserving', wle: 'breast-conserving', bcs: 'breast-conserving', slnb: 'sentinel', alnd: 'axillary dissection', aaa: 'aneurysm', abf: 'aortobifemoral',
    fempop: 'femoral–popliteal', 'fem-pop': 'femoral–popliteal', bka: 'amputation', aka: 'amputation', evla: 'saphenous', evlt: 'saphenous', rfa: 'saphenous', psa: 'pseudoaneurysm', pad: 'arteries', reconstruction: 'reconstruction', trach: 'tracheostomy', cric: 'cricothyroidotomy', thyroid: 'thyroidectomy', ptx: 'parathyroidectomy', lami: 'discectomy', tlif: 'fusion', plif: 'fusion', vertebroplasty: 'kyphoplasty', esi: 'epidural steroid', ces: 'cauda equina', cord: 'cord compression' },
  base: { ...base, ...base2 }, categories, views
};
const order = categories.map(c => c.id);
surg.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/surg.json'); fs.writeFileSync(out, JSON.stringify(surg, null, 1) + '\n'); console.log('wrote data/anatomy/surg.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = surg.views.length;
writeOut('surg/anatomy.html', page({
  spec: 'surg', kind: 'anatomy', title: 'Surgical Anatomy: Breast, Vascular, Head &amp; Neck, Spine · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., mastectomy, tracheostomy, fusion)',
  topicId: 'topic-anat', topicTitle: 'Surgical anatomy',
  topicSum: `Interactive schematics of ${n} views: breast, vascular, head-and-neck and spine surgery`,
  hero: { kicker: 'Surgery', h1: 'Surgical Anatomy',
    p: 'Interactive schematics of breast-conserving surgery, sentinel node biopsy, mastectomy, axillary dissection, implant and DIEP flap reconstruction, open aneurysm repair, aortobifemoral and femoral–popliteal bypass, SFA stenting, amputation, saphenous vein ablation, femoral pseudoaneurysm, tracheostomy and laryngectomy, thyroid, parathyroid and neck surgery, surgical airway, discectomy, fusion, kyphoplasty, epidural injection and spinal cord or cauda equina compression, compared with normal anatomy, with what each means for the internist: which arm to use, expected imaging, complications with timing and red flags.',
    chips: [`${n} views`, 'Lymphedema and arm use', 'Neck breathers', 'Implications for the internist', 'Deep links: #anat-mastectomy, #anat-fem-pop …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Breast, vascular, head-and-neck and spine surgery</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques vary; check the operative note.</b></div>
<div id="anat-mount" data-anatomy="surg"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Lines, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Lines, BP &amp; handling</th><th>Expected imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Endovascular aneurysm repair (EVAR) and TEVAR are in the <a href="../cardio/anatomy.html#anat-evar">cardiology anatomy page</a>; dialysis access is in <a href="../renal/anatomy.html">renal anatomy</a>.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.lyman, REF.ferguson, REF.wanhainen, REF.chaikof, REF.conte, REF.gerhard, REF.gloviczki, REF.mcgrath, REF.orloff, REF.kreinerStenosis, REF.kreinerDisc, REF.patchell, TEXTS.sabiston, TEXTS.rutherford].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/surg.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

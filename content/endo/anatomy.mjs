// Assembles data/anatomy/endo.json and endo/anatomy.html. Run: node content/endo/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('endo', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Gland, cartilage or organ'], ['native', 'Hypothalamus / posterior pituitary'], ['pancreas', 'Parathyroid gland'], ['airway', 'Airway or sinus'], ['arterial', 'Artery'], ['venous', 'Vein'],
  ['bile', 'Nerve or optic chiasm'], ['collection', 'Adenoma, tumor or ectopic gland'], ['cannula', 'Sampling catheter'], ['device', 'Endoscope'], ['graft', 'Repair graft or flap'],
  ['cut', 'Incision or opening'], ['ghost', 'Removed tissue'], ['staple', 'Clip or ligated vessel'], ['wall', 'Bone, skin or landmark'],
  ['anast', 'Sampling site or vessel stump'], ['phys', 'Physiology change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const endo = {
  version: 5, spec: 'endo', viewBox: '0 0 680 460',
  explorerLabel: 'Endocrine surgical anatomy diagram',
  effectLabels: {
    p: { switch: 'Physiology & function', list: 'Physiology & function changes', none: 'No major functional change for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & new risks', none: 'No procedure-specific complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Peri-procedure checks' }, { key: 'imaging', label: 'Imaging & labs' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Hover or tap a label to highlight its structure; hover a numbered marker for its note. Neck and adrenal views are frontal with the patient\'s right on your left (parathyroids, which lie behind the thyroid, are drawn at its edges); the sella view is sagittal with the face on the left. Not to scale.',
  synonyms: { rln: 'recurrent laryngeal', ebsln: 'external laryngeal', ptx: 'parathyroidectomy', mip: 'focused parathyroidectomy', phpt: 'primary hyperparathyroidism', hpt: 'hyperparathyroidism', men: 'multiple endocrine neoplasia', avs: 'adrenal vein sampling', adx: 'adrenalectomy', pheo: 'pheochromocytoma', tss: 'transsphenoidal', csf: 'cerebrospinal', di: 'diabetes insipidus', siadh: 'antidiuretic', sestamibi: 'parathyroid', '4d-ct': 'parathyroid' },
  base, categories, views
};
const order = categories.map(c => c.id);
endo.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/endo.json'); fs.writeFileSync(out, JSON.stringify(endo, null, 1) + '\n'); console.log('wrote data/anatomy/endo.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = endo.views.length;
writeOut('endo/anatomy.html', page({
  spec: 'endo', kind: 'anatomy', title: 'Endocrine Surgical Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., thyroidectomy, AVS)',
  topicId: 'topic-anat', topicTitle: 'Thyroid, parathyroid, adrenal and pituitary anatomy',
  topicSum: `Interactive schematics of ${n} views: thyroidectomy, parathyroidectomy and ectopic glands, adrenalectomy, adrenal vein sampling and transsphenoidal surgery`,
  hero: { kicker: 'Endocrinology', h1: 'Endocrine Surgical &amp; Procedural Anatomy',
    p: 'Interactive schematics of thyroid and parathyroid surgery, ectopic parathyroid sites, right and left adrenalectomy, adrenal vein sampling and transsphenoidal pituitary surgery, compared with normal anatomy, with what each means for the internist: peri-procedure checks, expected imaging and labs, complications with timing, red flags and what to tell the consultant.',
    chips: [`${n} views`, 'Nerves and parathyroids', 'Implications for the internist', 'Deep links: #anat-total-thyroidectomy, #anat-avs …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Endocrine surgical and procedural anatomy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques vary by institution; check the operative note.</b></div>
<div id="anat-mount" data-anatomy="endo"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Peri-procedure checks, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Peri-procedure checks</th><th>Imaging &amp; labs</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Simultaneous pancreas–kidney transplant is on the <a href="../renal/anatomy.html#anat-spk">nephrology explorer</a>; bariatric and pancreatic resections are on the <a href="../gi/anatomy.html">GI explorer</a>.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.haugen, REF.ross, REF.wilhelm, REF.bilezikian, REF.funder, REF.lenders, REF.fleseriu, TEXTS.williams].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/endo.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

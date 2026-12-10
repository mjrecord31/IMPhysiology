// Assembles data/anatomy/heme.json and heme/anatomy.html. Run: node content/heme/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('heme', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Organ or bone'], ['native', 'Stomach'], ['pancreas', 'Pancreas'], ['arterial', 'Artery'], ['venous', 'Vein'], ['bile', 'Nerve'],
  ['collection', 'Node region, thrombus, infarct or landmark'], ['device', 'Filter or needle'], ['cannula', 'Catheter'], ['ghost', 'Removed tissue'], ['staple', 'Clips'], ['wall', 'Body outline or bony ridge'],
  ['anast', 'Entry site or device part'], ['phys', 'Physiology change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const heme = {
  version: 5, spec: 'heme', viewBox: '0 0 680 460',
  explorerLabel: 'Hematology procedural anatomy diagram',
  effectLabels: {
    p: { switch: 'Physiology & function', list: 'Physiology & function changes', none: 'No major functional change for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & new risks', none: 'No procedure-specific complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Before & during' }, { key: 'imaging', label: 'Imaging & labs' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Abdominal and node views are frontal with the patient\'s right on your left; the pelvis view is from behind, so the patient\'s right is on your right. Hover or tap a label to highlight its structure. Not to scale.',
  synonyms: { psis: 'posterior superior iliac spine', bmbx: 'bone marrow biopsy', ivcf: 'ivc filter', opsi: 'post-splenectomy infection', pse: 'splenic embolization', itp: 'immune thrombocytopenia', virchow: 'supraclavicular' },
  base, categories, views
};
const order = categories.map(c => c.id);
heme.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/heme.json'); fs.writeFileSync(out, JSON.stringify(heme, null, 1) + '\n'); console.log('wrote data/anatomy/heme.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = heme.views.length;
writeOut('heme/anatomy.html', page({
  spec: 'heme', kind: 'anatomy', title: 'Hematology Procedural Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., splenectomy, filter)',
  topicId: 'topic-anat', topicTitle: 'Hematology procedural anatomy',
  topicSum: `Interactive schematics of ${n} views: spleen, splenectomy and embolization, IVC filters, bone marrow biopsy and lymph node regions`,
  hero: { kicker: 'Hematology &amp; oncology', h1: 'Hematology Procedural Anatomy',
    p: 'Interactive schematics of splenomegaly, splenectomy and partial splenic embolization, IVC filters and their complications, bone marrow biopsy and lymph node regions, with what each means for the internist: what to check, expected imaging and labs, complications with timing, red flags and what to tell the consultant. Central lines, PICCs and ports are on the devices page.',
    chips: [`${n} views`, 'Asplenia implications', 'Implications for the internist', 'Deep links: #anat-splenectomy, #anat-ivc-filter …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Hematology procedural anatomy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques vary by institution; check the procedure note.</b></div>
<div id="anat-mount" data-anatomy="heme"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Before and during, imaging and labs, follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Before &amp; during</th><th>Imaging &amp; labs</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Central venous catheters, PICCs and ports: see the <a href="../devices/anatomy.html#anat-ij-cvc">devices explorer</a>. Asplenia vaccination: follow current CDC/ACIP guidance.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.kaufman, REF.ortel, REF.zheng, TEXTS.hoffmanHem, TEXTS.williamsHem].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/heme.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

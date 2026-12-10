// Assembles data/anatomy/ob.json and ob/anatomy.html. Run: node content/ob/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('ob', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['gb', 'Uterus and cervix'], ['pancreas', 'Placenta'], ['organ', 'Fetus, bone, ovary or pelvis outline'], ['wall', 'Abdominal wall, vagina, rectum or lower segment'], ['fluid', 'Bladder, balloon or epidural space'],
  ['arterial', 'Artery'], ['venous', 'Vein'], ['urine', 'Ureter'], ['pduct', 'Fallopian tube'], ['bile', 'Umbilical cord'], ['collection', 'Blood, invasion, compression or risk zone'],
  ['device', 'Coils or embolic'], ['cannula', 'Catheter or drain'], ['cut', 'Uterine incision'], ['staple', 'Skin incision, scar or vaginal cuff'], ['flow', 'Direction of displacement'], ['ghost', 'Removed or usual position'],
  ['phys', 'Function'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const ob = {
  version: 5, spec: 'ob', viewBox: '0 0 680 460',
  explorerLabel: 'Obstetric anatomy diagram',
  effectLabels: {
    p: { switch: 'Function', list: 'Function and physiology', none: 'No functional note for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Lines, blood & medicines' }, { key: 'imaging', label: 'Imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Pregnancy views are sagittal with the front of the body on your left. Uterus views are frontal with the patient\'s right on your left. Not to scale.',
  synonyms: { 'c-section': 'cesarean', caesarean: 'cesarean', lscs: 'cesarean', epidural: 'epidural', spinal: 'spinal', pph: 'postpartum hemorrhage', bakri: 'balloon', uae: 'embolization', ectopic: 'ectopic', perimortem: 'resuscitative', accreta: 'accreta', previa: 'previa', praevia: 'previa' },
  base, categories, views
};
const order = categories.map(c => c.id);
ob.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/ob.json'); fs.writeFileSync(out, JSON.stringify(ob, null, 1) + '\n'); console.log('wrote data/anatomy/ob.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = ob.views.length;
writeOut('ob/anatomy.html', page({
  spec: 'ob', kind: 'anatomy', title: 'Obstetric Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., cesarean, ectopic)',
  topicId: 'topic-anat', topicTitle: 'Obstetric anatomy',
  topicSum: `Interactive schematics of ${n} views: term pregnancy, cesarean, neuraxial anesthesia, placenta previa and accreta, maternal arrest, ectopic pregnancy, postpartum hemorrhage and hysterectomy`,
  hero: { kicker: 'Obstetrics', h1: 'Obstetric Anatomy',
    p: 'Interactive schematics of term pregnancy, cesarean delivery, labour epidural and spinal anesthesia, placenta previa and accreta, cardiac arrest in pregnancy, tubal ectopic pregnancy, postpartum hemorrhage balloon tamponade, uterine artery embolization and hysterectomy, compared with normal anatomy, with what each means for the internist: positioning, blood and medicines, expected imaging, complications with timing and red flags.',
    chips: [`${n} views`, 'Aortocaval compression', 'Implications for the internist', 'Deep links: #anat-cesarean, #anat-ectopic …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Pregnancy, delivery and early pregnancy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Involve obstetrics early for any acutely unwell pregnant or postpartum patient.</b></div>
<div id="anat-mount" data-anatomy="ob"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Lines, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Lines, blood &amp; medicines</th><th>Imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Postpartum hemorrhage definition: ACOG Practice Bulletin 183 (2017). Severe-range blood pressure and preeclampsia: ACOG Practice Bulletin 222 (2020).</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.pph, REF.preeclampsia, REF.accreta, REF.ectopic, REF.jeejeebhoy, TEXTS.williams].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/ob.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

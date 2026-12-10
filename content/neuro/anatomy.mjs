// Assembles data/anatomy/neuro.json and neuro/anatomy.html. Run: node content/neuro/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('neuro', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Brain, bone or body outline'], ['wall', 'Skull, body wall, muscle or landmark'], ['flow', 'CSF space'], ['fluid', 'Peritoneal cavity'], ['conduit', 'Carotid sinus (baroreceptor)'], ['arterial', 'Artery or heart'], ['venous', 'Vein'], ['vein', 'Venous sinus'],
  ['bile', 'Nerve'], ['airway', 'Lung'], ['device', 'Catheter, valve, lead, stent or generator'], ['graft', 'Patch'], ['ghost', 'Removed bone or burr hole'], ['staple', 'Incision or zero line'],
  ['pancreas', 'ACA territory'], ['gb', 'MCA territory'], ['pduct', 'PCA territory'], ['roux', 'Deep (lenticulostriate) territory'],
  ['anast', 'Catheter tip or contacts'], ['phys', 'Function'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const neuro = {
  version: 5, spec: 'neuro', viewBox: '0 0 680 460',
  explorerLabel: 'Neurosurgical and neurovascular device diagram',
  effectLabels: {
    p: { switch: 'Function', list: 'Function and physiology', none: 'No functional note for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Peri-procedure' }, { key: 'imaging', label: 'Imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Head views are coronal and the trunk view frontal, so the patient\'s right is on your left. The carotid view is a lateral view of the right neck (front of the neck on your right). Solid grey shading marks blood, plaque or swollen brain. Not to scale.',
  synonyms: { vps: 'ventriculoperitoneal', 'vp shunt': 'ventriculoperitoneal', vas: 'ventriculoatrial', evd: 'external ventricular drain', ventriculostomy: 'external ventricular drain', cea: 'endarterectomy', cas: 'stenting', dbs: 'deep brain', vns: 'vagus', hemicraniectomy: 'craniectomy', icp: 'ventricular drain' },
  base, categories, views
};
const order = categories.map(c => c.id);
neuro.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/neuro.json'); fs.writeFileSync(out, JSON.stringify(neuro, null, 1) + '\n'); console.log('wrote data/anatomy/neuro.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = neuro.views.length;
writeOut('neuro/anatomy.html', page({
  spec: 'neuro', kind: 'anatomy', title: 'Neurosurgical &amp; Neurovascular Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., shunt, EVD)',
  topicId: 'topic-anat', topicTitle: 'Shunts, drains, carotid procedures and neuromodulation',
  topicSum: `Interactive schematics of ${n} views: ventricles, territories, CSF shunts and drains, carotid endarterectomy and stenting, craniectomy, DBS and VNS`,
  hero: { kicker: 'Neurology', h1: 'Neurosurgical &amp; Neurovascular Anatomy',
    p: 'Interactive schematics of the ventricles, arterial territories and carotid bifurcation, VP, VA and LP shunts, external ventricular drains, carotid endarterectomy and stenting, decompressive craniectomy, deep brain and vagus nerve stimulators, with what each means for the internist: shunt failure and infection, EVD leveling, perioperative red flags and MRI precautions.',
    chips: [`${n} views`, 'Shunt failure', 'Implications for the internist', 'Deep links: #anat-vp-shunt, #anat-evd …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Shunts, drains, carotid procedures and neuromodulation</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Device designs and settings vary; check the operative note and device card.</b></div>
<div id="anat-mount" data-anatomy="neuro"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Peri-procedure, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Peri-procedure</th><th>Imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. EVD management: Neurocritical Care Society consensus (Fried 2016). Carotid disease: ESVS 2023 (Naylor) and AHA/ASA 2021 (Kleindorfer). Device infections across the atlas: <a href="../id/anatomy.html#anat-devices">ID device-infection index</a>.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.fried, REF.naylor, REF.kleindorfer, REF.carney, REF.mollan, TEXTS.adams].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/neuro.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

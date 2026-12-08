// Assembles data/anatomy/pharm.json and pharm/anatomy.html. Run: node content/pharm/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { cvViews } from './views-cv.mjs';
import { renalViews } from './views-renal.mjs';
import { moreViews } from './views-more.mjs';
import { REF, TEXTS } from './refs.mjs';

const categories = [
  { id: 'reference', name: 'Body frames' }, { id: 'cardio', name: 'Heart and vessels' }, { id: 'heme', name: 'Anticoagulation' }, { id: 'renal', name: 'Kidney and potassium' },
  { id: 'endo', name: 'Diabetes and steroids' }, { id: 'lunggut', name: 'Lungs and gut' }, { id: 'safety', name: 'Pain and drug safety' }
];
const views = [...cvViews, ...renalViews, ...moreViews];
const legend = [
  ['organ', 'Organ (brain, stomach, liver)'], ['pancreas', 'Pancreas, fat or gland'], ['urine', 'Kidney, bladder'], ['airway', 'Lung and airway'], ['arterial', 'Heart, artery or arteriole'],
  ['venous', 'Vein or right heart'], ['native', 'Bowel or thin limb'], ['roux', 'Proximal tubule, mouth or skin'], ['conduit', 'Thick ascending limb or coronary'], ['bile', 'Nerve, distal tubule or epithelium'],
  ['vein', 'Collecting duct'], ['lead', 'Conduction system, sense organ'], ['collection', 'Skeletal muscle'], ['fluid', 'Adrenal or interstitium'], ['graft', 'Airway smooth muscle'], ['gb', 'Gallbladder or mucus'],
  ['wall', 'Body wall, bone or capsule'], ['phys', 'Drug action (hover)'], ['comp', 'Adverse effect / monitoring (hover)']
].map(([key, label]) => ({ key, label }));

const pharm = {
  version: 5, spec: 'pharm', viewBox: '0 0 680 460', effectsOn: true,
  explorerLabel: 'Pharmacology body map',
  effectLabels: {
    p: { switch: 'Drug actions', list: 'Where the drugs act (clinical use)', none: 'No drug-action markers for this view.', tip: 'Drug action' },
    c: { switch: 'Adverse effects & monitoring', list: 'Adverse effects, monitoring and interactions', none: 'No adverse-effect markers for this view.', tip: 'Watch for' }
  },
  implLabels: { heading: 'Prescribing at the bedside', access: 'Start / dose', imaging: 'Monitor', complications: 'Key adverse effects', redFlags: 'Hold or stop if', tell: 'Interactions' },
  compare: { columns: [{ key: 'access', label: 'Start / dose' }, { key: 'imaging', label: 'Monitor' }, { key: 'follow', label: 'Hold or stop if' }] },
  legend,
  legendHint: 'Hover or tap a numbered marker for its clinical card: green circles show where a drug acts and what it is used for, red squares show adverse effects, monitoring and interactions. Schematic anatomy, not to scale; patient\'s right is on your left.',
  synonyms: { gdmt: 'heart failure', arni: 'sacubitril', acei: 'ace inhibitor', arb: 'arb', mra: 'spironolactone', sglt2: 'sglt2', glp1: 'glp-1', 'glp-1': 'glp-1', doac: 'doac', noac: 'doac', lmwh: 'enoxaparin', ufh: 'heparin', pressor: 'vasopressor', pressors: 'vasopressor', nsaid: 'nsaid', ppi: 'proton pump', ics: 'inhaled corticosteroid', laba: 'laba', lama: 'lama', saba: 'albuterol', qt: 'qt', abx: 'antimicrobial', steroids: 'glucocorticoid', prednisone: 'glucocorticoid', lasix: 'furosemide', k: 'potassium' },
  base, categories, views
};
const order = categories.map(c => c.id);
pharm.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/pharm.json'); fs.writeFileSync(out, JSON.stringify(pharm, null, 1) + '\n'); console.log('wrote data/anatomy/pharm.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = pharm.views.filter(v => v.category !== 'reference').length;
writeOut('pharm/anatomy.html', page({
  spec: 'pharm', kind: 'anatomy', title: 'Clinical Pharmacology Body Maps · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., SGLT2, warfarin, QT)',
  topicId: 'topic-anat', topicTitle: 'Clinical pharmacology on the body',
  topicSum: `${n} hover-to-learn drug maps: heart failure, hypertension, AF, vasopressors, ACS, anticoagulants, lipids, diuretics, nephrotoxins, hyperkalemia, diabetes, steroids, inhalers, GI drugs, analgesics, anticholinergic burden, QT and antimicrobial toxicity`,
  hero: { kicker: 'Pharmacology', h1: 'Clinical Pharmacology Body Maps',
    p: 'Drug classes placed on the organ where they act. Hover or tap a green marker for what the drug does there, when to use it and how to dose it; hover a red marker for the adverse effect, who is at risk, what to monitor and the key interactions. Built for the ward: starting doses, monitoring, hold rules and reversal, with links to the physiology behind each drug.',
    chips: [`${n} drug maps`, 'Hover cards with clinical use', 'Monitoring and hold rules', 'Deep links: #anat-diuretics, #anat-anticoag …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Clinical pharmacology on the body</h2>
<div class="callout warn"><b>Educational summaries, not prescribing instructions.</b> Doses and thresholds are typical adult values; check current labeling, kidney and liver function, interactions and local protocols before prescribing.</div>
<div id="anat-mount" data-anatomy="pharm"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Start, monitor, hold</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all drug maps</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Drug map</th><th>Start / dose</th><th>Monitor</th><th>Hold or stop if</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Heart failure: AHA/ACC/HFSA 2022 (Heidenreich). Hypertension: ACC/AHA 2017 (Whelton). AF: ACC/AHA/ACCP/HRS 2023 (Joglar). Anticoagulant bleeding: ACC 2020 (Tomaselli). Diabetes: ADA Standards 2025. Older adults: AGS Beers 2023.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.heid, REF.whelton, REF.joglar, REF.tomaselli, REF.grundy, REF.ellison, REF.perazella, REF.kdigo24, REF.ada, REF.liu, REF.evans, REF.drew, REF.dowell, REF.beers, TEXTS.gina, TEXTS.gold, TEXTS.label].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The hover cards are teaching summaries of standard practice and guideline recommendations; local protocols and individual patients vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/pharm.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

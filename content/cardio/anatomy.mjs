// Assembles data/anatomy/cardio.json, data/anatomy/shared/mcs.json and cardio/anatomy.html.
// Run: node content/cardio/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views1 } from './anat-views1.mjs';
import { views2, extraBase } from './anat-views2.mjs';
import { applyFreq } from '../freq.mjs';
import * as MCS from '../shared/mcs.mjs';
import { REF, TEXTS } from './refs.mjs';
import { declutter } from '../../build/author/anat.mjs';
const CL = ['normal-chest', 'pm', 'icd', 'crt', 'csp']; // clavicles only where a generator sits under them

const json = (rel, o) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(o, null, 1) + '\n'); console.log('wrote', rel, (fs.statSync(p).size / 1024).toFixed(0) + ' KB'); };
json('data/anatomy/shared/mcs.json', MCS.lib);

const legend = [
  ['arterial', 'Artery / oxygenated blood'], ['venous', 'Vein / deoxygenated blood'], ['organ', 'Myocardium / organ'], ['native', 'Native valve leaflets'], ['ghost', 'Removed or abandoned route'],
  ['graft', 'Arterial or surgical graft'], ['conduit', 'Vein graft or valved conduit'], ['device', 'Prosthesis, generator or device'], ['lead', 'Lead or driveline'], ['cannula', 'Cannula or catheter'],
  ['flow', 'Catheter route'], ['cut', 'Incision, myotomy, narrowing or ablation line'], ['staple', 'Suture line'], ['collection', 'Aneurysm sac / ablation zone'], ['fluid', 'Pericardial effusion'], ['wall', 'Bone, septum or landmark'],
  ['anast', 'Anastomosis, tip or device part'], ['phys', 'Physiology / hemodynamic change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const cardio = {
  version: 5, spec: 'cardio', viewBox: '0 0 680 460', imports: ['shared/mcs'],
  explorerLabel: 'Cardiac anatomy diagram',
  effectLabels: {
    p: { switch: 'Physiology & hemodynamics', list: 'Physiology & hemodynamic changes', none: 'No major hemodynamic change for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & new risks', none: 'No procedure-specific complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Access notes' }, { key: 'anticoag', label: 'Antithrombotic therapy' }, { key: 'mri', label: 'MRI' }, { key: 'ie', label: 'Endocarditis prophylaxis (dental)' }] },
  legend,
  legendHint: 'Hover or tap a label to highlight its structure; hover a numbered marker for its note. Diagrams are schematic: the congenital views are circulation diagrams, not anatomical drawings, and the body and chest frames are simplified for access and device position.',
  synonyms: { cabg: 'coronary artery bypass', tavr: 'transcatheter aortic', tavi: 'transcatheter aortic', savr: 'surgical aortic', teer: 'edge-to-edge', mitraclip: 'edge-to-edge', laao: 'appendage', watchman: 'appendage', lvad: 'ventricular assist', iabp: 'balloon pump', icd: 'defibrillator', crt: 'resynchronization', pfo: 'foramen ovale', tof: 'tetralogy', tga: 'transposition', evar: 'endovascular', tevar: 'endovascular', pci: 'percutaneous coronary', lima: 'internal mammary', pcwp: 'wedge', hfref: 'reduced ejection', hfpef: 'preserved ejection', wpw: 'pre-excitation', lbbb: 'left bundle', svr: 'systemic vascular resistance', mcs: 'mechanical circulatory support', ecpr: 'ecmo', lbbap: 'left bundle branch area' },
  base: { ...base, ...extraBase },
  categories: [
    { id: 'reference', name: 'Reference' }, { id: 'cabg', name: 'Coronary & CABG' }, { id: 'aortic', name: 'Aortic valve' }, { id: 'mitral', name: 'Mitral' },
    { id: 'aorta', name: 'Aorta' }, { id: 'rhythm', name: 'Rhythm devices and ablation' }, { id: 'structural', name: 'Structural' }, { id: 'pericardial', name: 'Pericardium' }, { id: 'mcs', name: 'Temporary MCS' },
    { id: 'durable', name: 'LVAD & transplant' }, { id: 'congenital', name: 'Adult congenital' }
  ],
  views: applyFreq('cardio', declutter([...views1, ...views2], { clavR: CL, clavL: CL }))
};
// order views by category so the explorer lists them grouped
const order = cardio.categories.map(c => c.id);
cardio.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
json('data/anatomy/cardio.json', cardio);

const body = [
  `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Cardiac surgical, procedural and device anatomy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques, devices and antithrombotic regimens vary by institution and model; check the operative note and the device card.</b></div>
<div id="anat-mount" data-anatomy="cardio"></div>
</section>`,
  `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Access, antithrombotics, MRI and endocarditis prophylaxis</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / device</th><th>Access notes</th><th>Antithrombotic therapy</th><th>MRI</th><th>Endocarditis prophylaxis (dental)</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Antithrombotic summaries are typical regimens; individualize to bleeding risk and other indications. MRI: "MR conditional" means scanning is allowed only under the manufacturer's conditions. Endocarditis prophylaxis follows the AHA highest-risk categories (prosthetic valves and valve-repair material, prior endocarditis, certain congenital disease, transplant valvulopathy). Click a row to show its diagram.</p>
</section>`,
  `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.otto, REF.issel, REF.stout, REF.kusu, REF.chung, REF.glikson, REF.indik, REF.saeed, REF.mehra, REF.naidu, REF.baran, REF.wilson, TEXTS.braun].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
];
writeOut('cardio/anatomy.html', page({
  spec: 'cardio', kind: 'anatomy', title: 'Cardiac Surgical &amp; Device Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., TAVR, LVAD)',
  topicId: 'topic-anat', topicTitle: 'Cardiac surgical, procedural and device anatomy',
  topicSum: `Interactive schematics of ${cardio.views.length + MCS.views.length} views: CABG, valves, aorta, rhythm devices, structural, MCS, LVAD, transplant and congenital repairs`,
  hero: { kicker: 'Cardiology', h1: 'Cardiac Surgical, Procedural &amp; Device Anatomy',
    p: 'Interactive schematics of what cardiac operations, catheter procedures and implanted devices change, compared with normal anatomy: grafts, prostheses, leads, pumps and congenital repairs, with what each means for the internist (access, imaging, complications with timing, red flags and what to tell the consultant).',
    chips: [`${cardio.views.length + MCS.views.length} views`, 'Side-by-side, overlay &amp; change highlighting', 'Implications for the internist', 'Deep links: #anat-tavr, #anat-lvad …'] },
  sections: body,
  extraScripts: '<script src="../data/anatomy/cardio.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

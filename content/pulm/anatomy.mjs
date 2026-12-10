// Assembles data/anatomy/pulm.json and pulm/anatomy.html. Run: node content/pulm/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('pulm', views);
import * as MCS from '../shared/mcs.mjs';
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Lung lobe / organ'], ['airway', 'Airway or aerated lung'], ['arterial', 'Artery / oxygenated blood'], ['venous', 'Vein / deoxygenated blood'], ['native', 'Native structure'],
  ['wall', 'Pleura, ribs, skin or landmark'], ['ghost', 'Removed tissue'], ['device', 'Tube, valve, stent or device'], ['cannula', 'Cannula, drain or catheter'],
  ['fluid', 'Lymph node, lavage fluid or triangle'], ['collection', 'Effusion, filled space, peel or talc'], ['flow', 'Sampling reach (EBUS/EUS)'], ['staple', 'Staple or suture line'],
  ['anast', 'Anastomosis, port or tip'], ['phys', 'Physiology change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const pulm = {
  version: 5, spec: 'pulm', viewBox: '0 0 680 460', imports: ['shared/mcs'],
  explorerLabel: 'Thoracic anatomy diagram',
  effectLabels: {
    p: { switch: 'Physiology & function', list: 'Physiology & function changes', none: 'No major functional change for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & new risks', none: 'No procedure-specific complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Access & airway' }, { key: 'imaging', label: 'Expected imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Hover or tap a label to highlight its structure; hover a numbered marker for its note. Schematics are frontal (airway, chest) or sagittal (neck) and not to scale; node positions are approximate.',
  synonyms: { ebus: 'endobronchial ultrasound', eus: 'endoscopic ultrasound', vats: 'thoracoscopic', lvrs: 'volume reduction', ebv: 'endobronchial valve', ipc: 'indwelling pleural catheter', ptx: 'pneumothorax', bpf: 'bronchopleural fistula', clad: 'allograft dysfunction', bos: 'bronchiolitis obliterans', dlt: 'double-lumen', wll: 'whole lung lavage', pap: 'alveolar proteinosis', vv: 'venovenous', ards: 'acute respiratory distress', copd: 'chronic obstructive', ild: 'interstitial lung', dlco: 'diffusing capacity', peep: 'end-expiratory pressure', hpv: 'hypoxic pulmonary vasoconstriction', ohs: 'obesity hypoventilation', osa: 'obstructive sleep apnea', abg: 'arterial blood gas' },
  base, categories, views
};
const order = categories.map(c => c.id);
pulm.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/pulm.json'); fs.writeFileSync(out, JSON.stringify(pulm, null, 1) + '\n'); console.log('wrote data/anatomy/pulm.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = pulm.views.length + MCS.views.length;
writeOut('pulm/anatomy.html', page({
  spec: 'pulm', kind: 'anatomy', title: 'Thoracic Surgical &amp; Procedural Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., lobectomy, EBUS)',
  topicId: 'topic-anat', topicTitle: 'Thoracic surgical and procedural anatomy',
  topicSum: `Interactive schematics of ${n} views: lobes and node stations, resections, volume reduction, transplant, airway, pleura and ECMO`,
  hero: { kicker: 'Pulmonary &amp; critical care', h1: 'Thoracic Surgical &amp; Procedural Anatomy',
    p: 'Interactive schematics of lung resections, volume reduction, transplant, tracheostomy and airway stents, pleural procedures and ECMO, compared with normal anatomy, with what each means for the internist: access, expected imaging, complications with timing, red flags and what to tell the consultant.',
    chips: [`${n} views`, 'EBUS and EUS reach', 'Implications for the internist', 'Deep links: #anat-lobectomy, #anat-vv-dl …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Thoracic surgical, procedural and device anatomy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques and devices vary by institution; check the operative note.</b></div>
<div id="anat-mount" data-anatomy="pulm"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Access, expected imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / device</th><th>Access &amp; airway</th><th>Expected imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Shared temporary MCS views (IABP, Impella, VA-ECMO, TandemHeart) are the same definitions used on the cardiology page; their cardiology-specific columns appear there. Click a row to show its diagram.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.rusch, REF.roberts, REF.nett, REF.liberate, REF.ample, REF.eolia, REF.light, TEXTS.westp].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/pulm.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

// Assembles data/anatomy/rheum.json and rheum/anatomy.html. Run: node content/rheum/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('rheum', views);
import { REF, TEXTS } from './refs.mjs';
import { REF as IDREF } from '../id/refs.mjs';

const legend = [
  ['organ', 'Bone'], ['native', 'Cartilage, meniscus, cuff or polyethylene'], ['device', 'Metal implant or needle'], ['arterial', 'Artery'], ['bile', 'Nerve'],
  ['flow', 'Joint recess (pouch)'], ['collection', 'Effusion, cement or bone change'], ['wall', 'Tendon, muscle outline or landmark'], ['ghost', 'Torn or removed structure'], ['staple', 'Fracture line'],
  ['anast', 'Needle tip or bearing'], ['phys', 'Function'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const rheum = {
  version: 5, spec: 'rheum', viewBox: '0 0 680 460',
  explorerLabel: 'Joint replacement and aspiration diagram',
  effectLabels: {
    p: { switch: 'Function', list: 'Function and physiology', none: 'No functional note for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Peri-procedure' }, { key: 'imaging', label: 'Imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'All views are frontal schematics of the patient\'s right side, so lateral is on your left for the knee and hip. Not to scale.',
  synonyms: { tha: 'total hip', thr: 'total hip', tka: 'total knee', tkr: 'total knee', rtsa: 'reverse shoulder', tsa: 'shoulder arthroplasty', pji: 'prosthetic joint infection', arthrocentesis: 'aspiration', hemi: 'hemiarthroplasty' },
  base, categories, views
};
const order = categories.map(c => c.id);
rheum.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/rheum.json'); fs.writeFileSync(out, JSON.stringify(rheum, null, 1) + '\n'); console.log('wrote data/anatomy/rheum.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = rheum.views.length;
writeOut('rheum/anatomy.html', page({
  spec: 'rheum', kind: 'anatomy', title: 'Joint Replacement &amp; Aspiration Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., knee, reverse)',
  topicId: 'topic-anat', topicTitle: 'Joint replacement and aspiration anatomy',
  topicSum: `Interactive schematics of ${n} views: hip, knee and shoulder replacements and knee aspiration`,
  hero: { kicker: 'Rheumatology', h1: 'Joint Replacement &amp; Aspiration Anatomy',
    p: 'Interactive schematics of total hip and hemiarthroplasty, total knee, anatomic and reverse shoulder replacement and knee aspiration, compared with normal anatomy, with what each means for the internist: prosthetic joint infection workup, expected imaging, complications with timing and red flags.',
    chips: [`${n} views`, 'Prosthetic joint infection', 'Implications for the internist', 'Deep links: #anat-tka, #anat-knee-aspiration …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Joint replacement and aspiration</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Implant designs vary; check the operative note.</b></div>
<div id="anat-mount" data-anatomy="rheum"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Peri-procedure, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Peri-procedure</th><th>Imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Prosthetic joint infection criteria: 2018 ICM definition (Parvizi 2018); management: IDSA 2013 (Osmon). Device infections across the atlas: <a href="../id/anatomy.html#anat-devices">ID device-infection index</a>.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.parvizi, IDREF.osmon, REF.margaretten, REF.humphrey, TEXTS.kelley].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/rheum.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

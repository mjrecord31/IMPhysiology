// Assembles data/anatomy/derm.json and derm/anatomy.html. Run: node content/derm/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('derm', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['roux', 'Epidermis'], ['organ', 'Dermis'], ['pancreas', 'Subcutaneous fat'], ['wall', 'Deep fascia'], ['collection', 'Muscle'], ['native', 'Bone'],
  ['lead', 'Hair follicle'], ['flow', 'Sweat gland or drainage path'], ['arterial', 'Artery, plexus or redness'], ['venous', 'Vein'], ['bile', 'Nerve'],
  ['gb', 'Pus'], ['graft', 'Skin graft'], ['device', 'Instrument, dressing, foam or support surface'], ['ghost', 'Removed lesion'], ['staple', 'Incision or margin mark'], ['cut', 'Excision or Mohs layer, cautery'], ['fluid', 'Freeze zone (ice ball)'],
  ['anast', 'Marker'], ['phys', 'Function'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const derm = {
  version: 5, spec: 'derm', viewBox: '0 0 680 460',
  explorerLabel: 'Skin cross-section diagram',
  effectLabels: {
    p: { switch: 'Function', list: 'Function and healing', none: 'No functional note for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Before / during' }, { key: 'imaging', label: 'Specimen or assessment' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Every view is a vertical cross-section with the skin surface at the top. Solid grey shading marks tumor, slough or deep tissue injury. Thicknesses are exaggerated for the epidermis and not to scale.',
  synonyms: { 'pressure ulcer': 'pressure injury', 'bed sore': 'pressure injury', 'decubitus': 'pressure injury', dti: 'deep tissue', vac: 'negative-pressure', npwt: 'negative-pressure', 'i&d': 'incision and drainage', stsg: 'split-thickness', ftsg: 'full-thickness', mohs: 'mohs', biopsy: 'biopsy' },
  base, categories, views
};
const order = categories.map(c => c.id);
derm.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/derm.json'); fs.writeFileSync(out, JSON.stringify(derm, null, 1) + '\n'); console.log('wrote data/anatomy/derm.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = derm.views.length;
writeOut('derm/anatomy.html', page({
  spec: 'derm', kind: 'anatomy', title: 'Dermatologic Procedures &amp; Wound Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., punch, stage 3)',
  topicId: 'topic-anat', topicTitle: 'Biopsy, skin surgery, abscess drainage and pressure injury',
  topicSum: `Interactive cross-sections of ${n} views: skin layers, shave and punch biopsy, excision, Mohs surgery, skin grafts, abscess drainage, pressure injury stages and negative-pressure therapy`,
  hero: { kicker: 'Dermatology', h1: 'Dermatologic Procedures &amp; Wound Anatomy',
    p: 'Interactive skin cross-sections showing how deep each procedure goes and what each wound stage exposes: shave and punch biopsy, elliptical excision, Mohs surgery, split- and full-thickness grafts, abscess incision and drainage, pressure injury stages 1–4 and deep tissue injury, and negative-pressure wound therapy, with what each means for the internist.',
    chips: [`${n} views`, 'Depth of each procedure', 'Pressure injury staging', 'Deep links: #anat-punch, #anat-pi-3 …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Biopsy, skin surgery, abscess drainage and pressure injury</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Technique and wound care follow the operator and local wound team.</b></div>
<div id="anat-mount" data-anatomy="derm"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Before, specimen and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / view</th><th>Before / during</th><th>Specimen or assessment</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Pressure injury stages: NPIAP 2016 (Edsberg). Abscess management: IDSA 2014 (Stevens). Mohs: AAD 2012 appropriate use criteria. Melanoma nodes: ASCO/SSO 2018 (Wong).</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.edsberg, REF.stevens, REF.mohs, REF.wong, REF.gurtner, TEXTS.bolognia].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/derm.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

// Assembles data/anatomy/id.json and id/anatomy.html (infection spaces + device-infection index).
// Run: node content/id/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut, esc } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories, deviceIndex } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('id', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Muscle, organ or bone'], ['native', 'Pharynx or bowel'], ['airway', 'Airway'], ['arterial', 'Artery'], ['venous', 'Vein'], ['bile', 'Spinal cord or nerves'],
  ['flow', 'Potential space (fascial or epidural)'], ['collection', 'Pus, cellulitis, stone or infected tissue'], ['wall', 'Bone, skin or fascia'],
  ['anast', 'Marker'], ['phys', 'Spread or physiology'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const id = {
  version: 5, spec: 'id', viewBox: '0 0 680 460',
  explorerLabel: 'Infection spaces diagram',
  effectLabels: {
    p: { switch: 'Spread & physiology', list: 'Routes of spread', none: 'No spread notes for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & risks', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'First steps' }, { key: 'imaging', label: 'Imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Neck and spine views are sagittal (neck: face on the left; spine: front on the left); the retroperitoneum is frontal with the patient\'s right on your left. Potential spaces are drawn wider than real life. Not to scale.',
  synonyms: { sea: 'epidural abscess', rpa: 'retropharyngeal', pta: 'peritonsillar', ludwig: 'submandibular', lemierre: 'peritonsillar', discitis: 'vertebral osteomyelitis', spondylodiscitis: 'vertebral osteomyelitis', cied: 'pacemaker' },
  base, categories, views
};
const order = categories.map(c => c.id);
id.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/id.json'); fs.writeFileSync(out, JSON.stringify(id, null, 1) + '\n'); console.log('wrote data/anatomy/id.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const idx = '<div class="tablewrap"><table><thead><tr><th>Device</th><th>Where to see it</th><th>ID implications</th></tr></thead><tbody>' +
  deviceIndex.map(([name, spec, anchor, note]) => '<tr><td><b>' + esc(name) + '</b></td><td>' + (spec ? '<a href="../' + spec + '/anatomy.html#' + anchor + '">' + spec + ' anatomy →</a>' : '—') + '</td><td>' + esc(note) + '</td></tr>').join('') + '</tbody></table></div>';

const n = id.views.length;
writeOut('id/anatomy.html', page({
  spec: 'id', kind: 'anatomy', title: 'Infection Spaces &amp; Device Infections · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., epidural, psoas)',
  topicId: 'topic-anat', topicTitle: 'Infection spaces and device infections',
  topicSum: `Interactive schematics of ${n} views: deep neck spaces, retroperitoneum and psoas, spinal epidural space; plus an index of device-infection views across the atlas`,
  hero: { kicker: 'Infectious disease', h1: 'Infection Spaces &amp; Device Infections',
    p: 'Where infections live and how they spread: deep neck spaces and the danger space to the mediastinum, the retroperitoneum and psoas, and the spinal epidural space, with what each means for the internist. The device-infection index links to every device view in the atlas with the infection-specific points.',
    chips: [`${n} views`, 'Routes of spread', 'Device-infection index', 'Deep links: #anat-epidural-abscess …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Infection spaces and routes of spread</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale.</b></div>
<div id="anat-mount" data-anatomy="id"></div>
</section>`,
    `<section class="section searchable" id="anat-devices">
<div class="clinical-label">Device-infection index</div>
<h2>Device infections across the atlas</h2>
<p>Device anatomy lives on the specialty pages; this index links to each view with the infection-specific points (AHA 2015, HRS 2017, IDSA 2013).</p>
${idx}
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>First steps, imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>View</th><th>First steps</th><th>Imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.berbari, REF.darouiche, REF.baddour, REF.kusumoto, REF.osmon, TEXTS.mandell].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/id.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

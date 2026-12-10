// Assembles data/anatomy/devices.json and devices/anatomy.html (explorer + "Identify on X-ray" cases).
// Run: node content/devices/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut, esc } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('devices', views);
import { declutter } from '../../build/author/anat.mjs';
// each view keeps only the skeletal landmarks its device is judged against
const CLAV = ['normal-cxr', 'ij-cvc', 'sc-cvc', 'picc', 'picc-ij', 'port', 'ppm', 'icd', 'crt'];
declutter(views, {
  ribs: ['normal-cxr', 'chest-tube'],
  clavR: CLAV, clavL: CLAV,
  spine: ['normal-cxr', 'ett', 'ett-deep', 'ett-high', 'ng', 'ng-bronchus', 'ng-coiled', 'nj', 'bridle', 'minnesota', 'femoral']
});
import * as MCS from '../shared/mcs.mjs';
import { REF } from './refs.mjs';
import { REF as PREF } from '../pulm/refs.mjs';

const legend = [
  ['airway', 'Airway or lung'], ['organ', 'Heart'], ['native', 'Esophagus, stomach, bowel'], ['urine', 'Bladder'], ['arterial', 'Artery'], ['venous', 'Vein or right atrium'],
  ['cannula', 'Line, tube or drain'], ['device', 'Airway tube, balloon, generator or tip'], ['lead', 'Pacing or shock lead'], ['collection', 'Pneumothorax or collapse'], ['wall', 'Bone, skin or diaphragm'],
  ['anast', 'Device tip or part'], ['phys', 'Physiology change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const dev = {
  version: 5, spec: 'devices', viewBox: '0 0 680 460', imports: ['shared/mcs'],
  explorerLabel: 'Lines, tubes and devices on a frontal film',
  effectLabels: {
    p: { switch: 'Physiology & function', list: 'Physiology & function notes', none: 'No functional note for this view.' },
    c: { switch: 'Complications & malposition', list: 'Complications & malposition', none: 'No complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Before first use' }, { key: 'imaging', label: 'On the film' }, { key: 'follow', label: 'Care & removal' }] },
  legend,
  legendHint: 'Views are drawn as a frontal supine chest and abdomen film with the patient\'s right on your left. Hover or tap a label to highlight its structure; hover a numbered marker for its note. Not to scale.',
  synonyms: { ett: 'endotracheal', ngt: 'nasogastric', ng: 'nasogastric', ogt: 'orogastric', nj: 'nasojejunal', cvc: 'central line', cvl: 'central line', ij: 'internal jugular', picc: 'peripherally inserted', 'port-a-cath': 'port', ppm: 'pacemaker', icd: 'defibrillator', crt: 'biventricular', blakemore: 'minnesota', sengstaken: 'minnesota', foley: 'urethral catheter', ptx: 'pneumothorax', iabp: 'intra-aortic balloon', ecmo: 'extracorporeal' },
  base, categories, views
};
const order = categories.map(c => c.id);
dev.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/devices.json'); fs.writeFileSync(out, JSON.stringify(dev, null, 1) + '\n'); console.log('wrote data/anatomy/devices.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

// ---------- "Identify on X-ray": radiograph-style SVG built from the same geometry ----------
const ABDO = 'M176 300 C220 272 290 272 326 298 L354 302 C390 278 460 278 500 306 L506 400 L490 456 L190 456 L174 400 Z';
const BODY = 'M200 20 C170 60 150 120 150 200 C150 280 160 340 175 400 L190 456 L490 456 L505 400 C520 340 530 280 530 200 C530 120 510 60 480 20 Z';
const STYLE = { lungR: ['#101010'], lungL: ['#101010'], heart: ['#8c8c8c'], ra: ['#8c8c8c'], spine: ['#a8a8a8'], trachea: ['#151515', 'stroke'], rmb: ['#151515', 'stroke'], lmb: ['#151515', 'stroke'],
  clavR: ['#c8c8c8', 'stroke'], clavL: ['#c8c8c8', 'stroke'], ribs: ['#b0b0b0', 'stroke'], diaphR: ['#9a9a9a', 'stroke'], diaphL: ['#9a9a9a', 'stroke'], aorta: ['#9c9c9c', 'stroke'], stomach: ['#1c1c1c'] };
const ANAT = ['lungR', 'lungL', 'heart', 'ra', 'spine', 'ribs', 'clavR', 'clavL', 'trachea', 'rmb', 'lmb', 'aorta', 'diaphR', 'diaphL', 'stomach'];
function shape(id, colorOverride, extra = '') {
  const b = base[id]; const [col, how] = colorOverride ? [colorOverride, b.d && !b.type ? 'stroke' : null] : (STYLE[id] || ['#f4f4f4', 'stroke']);
  if (b.type === 'area') return `<path d="${b.d}" fill="${col}"${extra}/>`;
  if (b.type === 'rect') return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.rx || 0}" fill="${col}"${extra}/>`;
  if (b.type === 'circle') return b.w ? `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="none" stroke="${col}" stroke-width="${b.w + 1}"${extra}/>` : `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${col}"${extra}/>`;
  return `<path d="${b.d}" fill="none" stroke="${col}" stroke-width="${b.w}" stroke-linecap="round" stroke-linejoin="round"${how === 'stroke' ? '' : ''}${extra}/>`;
}
const CASES = [
  { id: 'xr1', title: 'Case 1: intubated patient after line placement', desc: 'Supine chest film of a ventilated patient with an endotracheal tube, a feeding tube, a right internal jugular central line and a right chest drain.',
    items: [
      { n: 1, parts: ['ettDeep', 'ettDeepCuff'], at: [366, 158], name: 'Endotracheal tube', verdict: 'Malpositioned: tip in the right main bronchus', act: 'Withdraw to about 3–5 cm above the carina; expect the left lung to re-expand.', view: 'ett-deep' },
      { n: 2, parts: ['ngBronch'], at: [266, 270], name: 'Fine-bore feeding tube', verdict: 'Malpositioned: in the right lower lobe bronchus', act: 'Do not use. Remove, check for pneumothorax, replace with confirmation.', view: 'ng-bronchus' },
      { n: 3, parts: ['ijCvc'], at: [288, 200], name: 'Right IJ central venous catheter', verdict: 'Acceptable: tip in the lower SVC', act: 'Confirm venous placement and no pneumothorax, then use.', view: 'ij-cvc' },
      { n: 4, parts: ['chestTube', 'chestTubeHole'], at: [208, 120], name: 'Right chest drain', verdict: 'Acceptable: apical tip, side hole inside the chest wall', act: 'Keep below the chest; never clamp if bubbling.', view: 'chest-tube' }
    ] },
  { id: 'xr2', title: 'Case 2: heart failure clinic patient admitted with sepsis', desc: 'Chest film with a left-sided device generator and three leads, a right arm PICC and a nasogastric tube.',
    items: [
      { n: 1, parts: ['gen', 'raLead', 'rvLead', 'lvLead'], at: [462, 104], name: 'Biventricular (CRT) device', verdict: 'Three leads: RA, RV and LV via the coronary sinus', act: 'Device infection is on the differential in a bacteremic patient with a device.', view: 'crt' },
      { n: 2, parts: ['lvLead'], at: [458, 264], name: 'LV lead', verdict: 'Expected course along the lateral heart border', act: 'Compare with prior films for dislodgement.', view: 'crt' },
      { n: 3, parts: ['piccIJ'], at: [282, 28], name: 'PICC', verdict: 'Malpositioned: tip turned up into the right IJ', act: 'Reposition before vesicants or parenteral nutrition.', view: 'picc-ij' },
      { n: 4, parts: ['ngCoil'], at: [374, 220], name: 'Nasogastric tube', verdict: 'Malpositioned: coiled in the esophagus', act: 'Withdraw and re-pass; do not feed.', view: 'ng-coiled' }
    ] },
  { id: 'xr3', title: 'Case 3: variceal bleed in the ICU', desc: 'Chest and abdomen film with an endotracheal tube, a balloon tamponade tube, a femoral venous catheter and a urethral catheter.',
    items: [
      { n: 1, parts: ['ett', 'ettCuff'], at: [366, 112], name: 'Endotracheal tube', verdict: 'Acceptable: tip a few centimeters above the carina', act: 'Record the depth at the lips.', view: 'ett' },
      { n: 2, parts: ['mt', 'mtEso', 'mtGas'], at: [432, 330], name: 'Minnesota tube', verdict: 'Gastric balloon below the diaphragm (correct before full inflation)', act: 'Scissors at the bedside; bridge to endoscopy or TIPS.', view: 'minnesota' },
      { n: 3, parts: ['femCvc'], at: [300, 340], name: 'Femoral venous catheter', verdict: 'Tip in the IVC', act: 'Re-site when feasible (infection and DVT risk).', view: 'femoral' },
      { n: 4, parts: ['foley', 'foleyBal'], at: [370, 446], name: 'Urethral catheter', verdict: 'Balloon in the bladder', act: 'Review the need daily.', view: 'foley' }
    ] }
];
function caseHtml(c) {
  let s = `<rect x="0" y="0" width="680" height="460" fill="#050505"/><path d="${BODY}" fill="#3c3c3c"/><path d="${ABDO}" fill="#5c5c5c"/>`;
  s += ANAT.map(id => shape(id)).join('');
  c.items.forEach(it => {
    s += `<g class="xr-dev" data-n="${it.n}">` + it.parts.map(p => shape(p, '#f5f5f5')).join('') + '</g>';
    s += `<g class="xr-num" data-n="${it.n}"><circle cx="${it.at[0]}" cy="${it.at[1]}" r="11" fill="#000" stroke="#ffd54a" stroke-width="2"/><text x="${it.at[0]}" y="${it.at[1] + 4.5}" text-anchor="middle" fill="#ffd54a" font-size="13" font-weight="700">${it.n}</text></g>`;
  });
  const svg = `<svg viewBox="0 0 680 460" role="img" aria-labelledby="${c.id}-t ${c.id}-d"><title id="${c.id}-t">${esc(c.title)}</title><desc id="${c.id}-d">${esc(c.desc)} Numbered markers 1 to ${c.items.length} identify the devices; the answers are in the list below the image.</desc>${s}</svg>`;
  const list = c.items.map(it => `<details class="xr-ans" data-n="${it.n}"><summary><span class="xr-badge">${it.n}</span> What is device ${it.n}, and is it in the right place?</summary><p><b>${esc(it.name)}.</b> ${esc(it.verdict)}. ${esc(it.act)} <a href="#anat-${it.view}">Show in the explorer</a></p></details>`).join('');
  return `<div class="xr-case" id="${c.id}"><h3>${esc(c.title)}</h3><div class="xr">${svg}</div><div class="xr-tools"><button type="button" class="btn" data-xr-all="${c.id}" aria-pressed="false">Reveal all</button></div><div class="xr-list">${list}</div></div>`;
}
const xrScript = `<script>
(function(){document.querySelectorAll('.xr-case').forEach(function(box){
  function sync(){box.querySelectorAll('.xr-ans').forEach(function(d){box.querySelectorAll('[data-n="'+d.dataset.n+'"]').forEach(function(g){if(g.tagName.toLowerCase()==='g')g.classList.toggle('on',d.open);});});}
  box.querySelectorAll('.xr-ans').forEach(function(d){d.addEventListener('toggle',sync);});
  var b=box.querySelector('[data-xr-all]');if(b)b.addEventListener('click',function(){var open=b.getAttribute('aria-pressed')!=='true';box.querySelectorAll('.xr-ans').forEach(function(d){d.open=open;});b.setAttribute('aria-pressed',String(open));b.textContent=open?'Hide all':'Reveal all';sync();});
});})();
</script>`;

const n = dev.views.length + MCS.views.length;
writeOut('devices/anatomy.html', page({
  spec: 'devices', kind: 'anatomy', title: 'Lines, Tubes, Drains &amp; Devices · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter devices (e.g., PICC, ETT)',
  topicId: 'topic-anat', topicTitle: 'Lines, tubes, drains and devices',
  topicSum: `Interactive film schematics of ${n} views: airway tubes, enteric tubes, central lines, chest drains, cardiac devices, urinary catheters and temporary MCS, plus "Identify on X-ray" cases`,
  hero: { kicker: 'Cross-specialty', h1: 'Lines, Tubes, Drains &amp; Devices',
    p: 'Where each line, tube and device should sit on a frontal film, the common malpositions and what they mean for the internist: what to confirm before first use, what to look for on the film, complications with timing and red flags. Finish with three "Identify on X-ray" cases.',
    chips: [`${n} views`, 'Correct vs malpositioned', 'Identify on X-ray', 'Deep links: #anat-ett-deep, #anat-picc …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Lines, tubes, drains and devices on the film</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Confirm device position by the method your institution requires.</b></div>
<div id="anat-mount" data-anatomy="devices"></div>
</section>`,
    `<section class="section searchable" id="anat-xray">
<div class="clinical-label">Identify on X-ray</div>
<h2>Identify on X-ray: three cases</h2>
<p>Radiograph-style versions of the same schematics. Name each numbered device and decide whether it is correctly placed, then open the answer. Opening an answer highlights that device in yellow.</p>
${CASES.map(caseHtml).join('\n')}
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Before first use, on the film, and care</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Device</th><th>Before first use</th><th>On the film</th><th>Care &amp; removal</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram. Specialty views (tracheostomy, gastrostomy, nephrostomy, dialysis access, LVAD) stay on their specialty pages and are linked from the matching device views.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.godoy1, REF.godoy2, REF.asa, REF.aspen, PREF.roberts].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Positions are typical teaching targets; institutional policies for confirming tube and line position vary. DOIs were checked against PubMed.</p></section>`,
    xrScript
  ],
  extraScripts: '<script src="../data/anatomy/devices.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

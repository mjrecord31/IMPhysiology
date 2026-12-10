// Assembles data/anatomy/renal.json and renal/anatomy.html. Run: node content/renal/anatomy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../build/lib.mjs';
import { page, writeOut } from '../../build/author/html.mjs';
import { base } from './anat-base.mjs';
import { views, categories } from './anat-views.mjs';
import { applyFreq } from '../freq.mjs';
applyFreq('renal', views);
import { REF, TEXTS } from './refs.mjs';

const legend = [
  ['organ', 'Kidney / organ'], ['native', 'Native kidney, bowel or duodenum'], ['urine', 'Collecting system, ureter, bladder'], ['arterial', 'Artery / arterial inflow'], ['venous', 'Vein / fistula outflow'],
  ['graft', 'Synthetic (PTFE) graft'], ['pancreas', 'Pancreas graft'], ['roux', 'Bowel used as conduit or pouch'], ['cannula', 'Catheter or drain'], ['device', 'Stent, cuff, balloon or stoma'],
  ['fluid', 'Dialysate'], ['collection', 'Stone, stenosis or tumor'], ['wall', 'Skin, bone, peritoneum or landmark'], ['ghost', 'Removed tissue or former course'], ['staple', 'Suture line or ligated stump'],
  ['anast', 'Anastomosis, port or tip'], ['phys', 'Physiology change'], ['comp', 'Complication / risk'], ['overlay', 'Normal anatomy (overlay)']
].map(([key, label]) => ({ key, label }));

const renal = {
  version: 5, spec: 'renal', viewBox: '0 0 680 460',
  explorerLabel: 'Renal and urologic anatomy diagram',
  effectLabels: {
    p: { switch: 'Physiology & function', list: 'Physiology & function changes', none: 'No major functional change for this view.' },
    c: { switch: 'Complications & risks', list: 'Complications & new risks', none: 'No procedure-specific complications listed for this reference view.' }
  },
  compare: { columns: [{ key: 'access', label: 'Lines, BP & handling' }, { key: 'imaging', label: 'Expected imaging' }, { key: 'follow', label: 'Follow-up' }] },
  legend,
  legendHint: 'Hover or tap a label to highlight its structure; hover a numbered marker for its note. Abdominal views are frontal with the patient\'s right on your left; the arm is a right arm seen from the front. Not to scale.',
  synonyms: { avf: 'arteriovenous fistula', avg: 'arteriovenous graft', ptfe: 'graft', spk: 'pancreas kidney', pd: 'peritoneal dialysis', hd: 'hemodialysis', cvc: 'catheter', tdc: 'tunneled dialysis catheter', pcn: 'nephrostomy', dj: 'double-j', spc: 'suprapubic', capd: 'peritoneal dialysis', apd: 'peritoneal dialysis', esrd: 'kidney failure', eskd: 'kidney failure', ckd: 'chronic kidney disease', rcc: 'renal cell carcinoma', cni: 'calcineurin', bk: 'bk virus', cmv: 'cytomegalovirus', ptld: 'lymphoproliferative', bricker: 'ileal conduit', cimino: 'radiocephalic', tenckhoff: 'peritoneal dialysis catheter' },
  base, categories, views
};
const order = categories.map(c => c.id);
renal.views.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
const out = path.join(ROOT, 'data/anatomy/renal.json'); fs.writeFileSync(out, JSON.stringify(renal, null, 1) + '\n'); console.log('wrote data/anatomy/renal.json', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

const n = renal.views.length;
writeOut('renal/anatomy.html', page({
  spec: 'renal', kind: 'anatomy', title: 'Renal &amp; Urologic Surgical Anatomy · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter anatomy (e.g., fistula, conduit)',
  topicId: 'topic-anat', topicTitle: 'Renal, dialysis access and urologic anatomy',
  topicSum: `Interactive schematics of ${n} views: kidney and pancreas transplant, fistulas, grafts and catheters, PD, nephrectomy, urinary diversions, drains and stents`,
  hero: { kicker: 'Nephrology', h1: 'Renal, Dialysis Access &amp; Urologic Anatomy',
    p: 'Interactive schematics of kidney and pancreas transplants, arteriovenous fistulas and grafts, dialysis catheters, peritoneal dialysis catheters, nephrectomy, urinary diversions, nephrostomies, ureteric stents and suprapubic catheters, compared with normal anatomy, with what each means for the internist: access rules, expected imaging, complications with timing, red flags and what to tell the consultant.',
    chips: [`${n} views`, 'Access-arm rules', 'Implications for the internist', 'Deep links: #anat-kidney-tx, #anat-rc-avf …'] },
  sections: [
    `<section class="section searchable" id="anat-explorer">
<div class="clinical-label">Explorer</div>
<h2>Renal, dialysis access and urologic anatomy</h2>
<div class="callout warn"><b>Simplified educational schematics, not to scale. Techniques and devices vary by institution; check the operative note.</b></div>
<div id="anat-mount" data-anatomy="renal"></div>
</section>`,
    `<section class="section searchable" id="anat-compare">
<div class="clinical-label">Comparison</div>
<h2>Lines, BP, expected imaging and follow-up</h2>
<div class="anat-tabletools"><span class="note" id="anat-tablestate"></span><button class="btn" type="button" id="anat-showall" aria-pressed="false">Show all procedures</button></div>
<div class="tablewrap"><table class="anat-table"><thead><tr><th>Procedure / device</th><th>Lines, BP &amp; handling</th><th>Expected imaging</th><th>Follow-up</th></tr></thead><tbody id="anat-tbody"></tbody></table></div>
<p class="note">Click a row to show its diagram.</p>
</section>`,
    `<section class="section searchable" id="anat-sources"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2><div class="sourcebox"><ol>
${[REF.lok, REF.crabtree, REF.chadban, REF.kdigo24, TEXTS.brenner, TEXTS.campbell].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">The "Implications for the internist" blocks are teaching summaries of standard practice; local protocols vary. DOIs were checked against PubMed.</p></section>`
  ],
  extraScripts: '<script src="../data/anatomy/renal.js"></script>\n<script src="../assets/anatomy-engine.js"></script>\n'
}));

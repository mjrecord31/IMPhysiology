// Allergy and immunology: intro, must-know page, sources, calculator script.
import { def, quiz } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="all-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this allergy and immunology guide</h2>
<p>Three allergy problems an internist meets every week: anaphylaxis, drug allergy labels and angioedema. Each section follows the atlas pattern: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figure</b> → <b>When it goes wrong</b> → pearls → a case → a quiz. Complement is covered on the <a href="../heme/physiology.html#heme-complement">hematology page</a>.</p>
<div class="phys-organs"><a href="#all-ana">Anaphylaxis<span>Mast cell, epinephrine</span></a><a href="#all-drug">Drug allergy<span>Gell–Coombs, PEN-FAST</span></a><a href="#all-angio">Angioedema<span>Histamine vs bradykinin</span></a><a href="#all-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do at the bedside.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a mechanism; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a treatment or a reaction type.</li><li>Use full screen and zoom on a phone.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('FcεRI', 'The high-affinity IgE receptor on mast cells and basophils; cross-linking of bound IgE triggers degranulation.')} and ${def('SCAR', 'Severe cutaneous adverse reaction: SJS/TEN, DRESS or AGEP.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="all-must">
<div class="clinical-label">Final page</div>
<h2>Allergy and Immunology Every Internal Medicine Resident Should Know</h2>
<h3>The 12 highest-yield concepts</h3>
<ol class="p50"><li>Anaphylaxis: IM epinephrine in the thigh, first.</li><li>Skin signs can be absent.</li><li>β-blocked and refractory: glucagon.</li><li>Antihistamines and steroids do not prevent biphasic reactions.</li><li>Every patient leaves with an autoinjector.</li><li>Classify drug reactions by timing: immediate vs delayed.</li><li>SJS/TEN and DRESS: stop, never rechallenge.</li><li>Most penicillin labels are wrong; PEN-FAST &lt; 3 is low risk.</li><li>Intolerance is not allergy.</li><li>Angioedema without hives: bradykinin.</li><li>ACE-inhibitor angioedema: stop for life; airway first.</li><li>C4 screens for C1-inhibitor deficiency.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Hypotension and vomiting 15 min after peanut, no hives:', opts: ['Not anaphylaxis', 'Anaphylaxis: epinephrine', 'Antihistamine only', 'Observe'], ans: 'b', exp: 'Skin can be spared.' },
  { stem: 'Recurrent abdominal attacks and limb swelling, mother similar:', opts: ['Food allergy', 'Hereditary angioedema', 'IBS', 'Urticaria'], ans: 'b', exp: 'Check C4.' },
  { stem: 'Rash on day 8 of amoxicillin, no mucosal or systemic features:', opts: ['SJS', 'Benign delayed rash', 'Anaphylaxis', 'DRESS'], ans: 'b', exp: 'Low risk.' },
  { stem: 'Epinephrine in anaphylaxis in a patient with coronary disease:', opts: ['Contraindicated', 'Still first-line', 'Use only IV', 'Use half dose only'], ans: 'b', exp: 'No absolute contraindication.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Hives or no hives is the first fork in angioedema.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating anaphylaxis with antihistamines and waiting.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Delabeling a false penicillin allergy is one of the highest-value things an internist can do.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="all-sources"><div class="kicker">Sources</div><h2>Sources for the allergy and immunology guide</h2><div class="sourcebox"><ol>
${[REF.shaker, REF.khan, REF.blumenthal, REF.trubiano, REF.busse].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching summary of guideline recommendations; doses are typical adult values and local protocols vary. DOIs were checked against PubMed.</p></section>`;

export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
penfast:function(){
  if($('pn-pen').value!=='1'){$('penfast-total').textContent='-';$('penfast-interp').textContent='PEN-FAST applies only to a reported penicillin allergy.';return;}
  var t=(+$('pn-five').value)+(+$('pn-ana').value)+(+$('pn-tx').value);
  $('penfast-total').textContent=t;
  $('penfast-interp').innerHTML=t<3?tier('low','Low risk')+' Consider a direct oral amoxicillin challenge (unless the reaction was SJS/TEN, DRESS or another severe delayed reaction).':t<4?tier('mid','Moderate risk')+' Allergy assessment with skin testing before challenge.':tier('high','High risk')+' Refer to allergy; avoid until assessed.';
}});
</script>
`;

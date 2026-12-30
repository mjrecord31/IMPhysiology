// Geriatrics: intro, must-know page, sources, calculator script.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, NODOI } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="geri-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this geriatrics guide</h2>
<p>Ten problems that shape the care of almost every hospitalized older adult: delirium, falls and frailty, medications, continence, nutrition and swallowing, cognition and capacity, surgery, immobility, mobility aids, and sleep. Each section follows the atlas pattern: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figure</b> → <b>When it goes wrong</b> → pearls → a case → a quiz.</p>
<div class="phys-organs"><a href="#geri-delirium">Delirium<span>Threshold model, CAM</span></a><a href="#geri-falls">Falls and frailty<span>Multifactorial, Fried</span></a><a href="#geri-rx">Prescribing<span>PK changes, Beers</span></a><a href="#geri-uro">Incontinence<span>Four types, retention</span></a><a href="#geri-nutr">Nutrition<span>Sarcopenia, dysphagia</span></a><a href="#geri-cog">Cognition<span>Dementia, capacity</span></a><a href="#geri-periop">Surgery<span>Frailty, postop delirium</span></a><a href="#geri-immob">Immobility<span>Bed rest, pressure injury</span></a><a href="#geri-mob">Mobility aids<span>Fitting, bathroom safety</span></a><a href="#geri-sleep">Sleep<span>Insomnia, CBT-I, apnea</span></a><a href="#geri-must">Must-know page<span>Concepts, missed questions</span></a></div>
<p class="note"><b>Bedside tools:</b> FAST, Mini-Cog, AD8, 4AT, PHQ-2, Katz and Lawton, the Clinical Frailty Scale, Timed Up and Go and a sarcopenia check score live on the <a href="../geri/tools.html">geriatric assessments page</a>.</p>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do at the bedside.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a model; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a patient type, risk factor or drug class.</li><li>Use full screen and zoom on a phone.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('Frailty', 'A state of reduced physiological reserve and increased vulnerability to stressors; Fried phenotype: three or more of weight loss, exhaustion, weakness, slow walking and low activity.')} and ${def('Prescribing cascade', 'An adverse drug effect misinterpreted as a new condition and treated with another drug.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="geri-must">
<div class="clinical-label">Final page</div>
<h2>Geriatrics Every Internal Medicine Resident Should Know</h2>
<h3>The 22 highest-yield concepts</h3>
<ol class="p50"><li>Delirium = acute inattention; test attention.</li><li>CAM: 1 + 2 + (3 or 4).</li><li>Hypoactive delirium is common and missed.</li><li>Prevention is multicomponent and non-drug.</li><li>Review drugs first in every delirium.</li><li>Ask about falls; prior falls predict falls.</li><li>Lying and standing blood pressure.</li><li>Exercise and deprescribing prevent falls.</li><li>Frailty: 3 of 5 Fried criteria.</li><li>Start low, go slow.</li><li>Avoid strong anticholinergics and benzodiazepines.</li><li>Look for prescribing cascades.</li><li>New incontinence: check a post-void residual.</li><li>Weight loss is a symptom; screen and weigh.</li><li>Advanced dementia: hand feeding, not tubes.</li><li>Capacity is decision-specific.</li><li>Frailty predicts surgical outcomes better than age.</li><li>Bed rest harms: mobilise and remove tethers.</li><li>Cane handle at the wrist crease; held opposite the bad leg.</li><li>Stairs: up with the good, down with the bad; lock rollator brakes before sitting.</li><li>Insomnia: CBT-I first; avoid benzodiazepines, Z-drugs and diphenhydramine.</li><li>Snoring with nocturia or cognitive complaints: screen for sleep apnea.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Sleepy, inattentive 82-year-old on day 2 after hip surgery:', opts: ['Depression', 'Hypoactive delirium', 'Dementia progression', 'Normal aging'], ans: 'b', exp: 'Test attention.' },
  { stem: 'Agitated delirium, no withdrawal, first step:', opts: ['Lorazepam', 'Find and treat causes; non-drug measures', 'Restraints', 'Diphenhydramine'], ans: 'b', exp: 'Drugs last.' },
  { stem: 'Falls on zolpidem for insomnia:', opts: ['Increase dose', 'Taper and stop; CBT for insomnia', 'Add diphenhydramine', 'Add trazodone and keep zolpidem'], ans: 'b', exp: 'Beers.' },
  { stem: 'Normal creatinine in a 45-kg 90-year-old means GFR is:', opts: ['Normal', 'Possibly much reduced', 'High', 'Unmeasurable'], ans: 'b', exp: 'Low muscle mass.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>A new symptom in an older adult: check the medication list first.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Attributing acute confusion to dementia.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Function matters: ask what the patient could do two weeks ago.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="geri-sources"><div class="kicker">Sources</div><h2>Sources for the geriatrics guide</h2><div class="sourcebox"><ol>
${[REF.inouye14, REF.cam, REF.marcantonio, REF.tinetti, REF.fried, REF.beers, REF.lukacz, REF.grayach, REF.espen, REF.ewgsop2, REF.agstube, REF.refeed, REF.livingston, REF.appelbaum, REF.mohanty, REF.agsdel, REF.covinsky, REF.edsberg, REF.bateni, REF.wgfalls, NODOI.bradley, NODOI.vanhook, REF.ohayon, REF.qaseem, REF.sateia, REF.edinger, REF.chung, REF.rls25].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching summary; DOIs were checked against PubMed.</p></section>`;

export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
cam:function(){
  var f=[1,2,3,4].map(function(i){return $('cam-'+i).value==='1';});
  var pos=f[0]&&f[1]&&(f[2]||f[3]);
  $('cam-total').textContent=pos?'Positive':'Negative';
  $('cam-interp').innerHTML=pos?tier('high','Delirium')+' Search for precipitants: drugs, infection, metabolic, retention, pain, sleep.':(!f[0]||!f[1])?tier('low','CAM negative')+' Features 1 and 2 are both required. Reassess each shift if risk is high.':tier('low','CAM negative')+' Needs disorganized thinking or altered consciousness as well.';
}});
</script>
`;

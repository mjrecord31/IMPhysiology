// Toxicology, part C: intro, must-know page, sources, calculator script.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="tox-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this toxicology guide</h2>
<p>A bedside approach to the poisoned patient for the internist: recognize the toxidrome from the examination, and manage the most common serious overdose, acetaminophen. Each section follows the atlas pattern: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figure</b> → <b>When it goes wrong</b> → pearls → a case → a quiz. Treatment decisions in real poisonings should involve a poison center or toxicologist.</p>
<div class="phys-organs"><a href="#tox-syndromes">Toxidromes<span>Body map, antidotes</span></a><a href="#tox-apap">Acetaminophen<span>Treatment line, NAC</span></a><a href="#tox-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do at the bedside.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through the examination or the nomogram; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a toxidrome or a special case.</li><li>Use full screen and zoom on a phone.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('Toxidrome', 'A cluster of signs and symptoms typical of a class of poisons, used to narrow the cause before laboratory results return.')} and ${def('NAC', 'N-acetylcysteine (acetylcysteine): the antidote for acetaminophen poisoning; replenishes glutathione.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="tox-must">
<div class="clinical-label">Final page</div>
<h2>Toxicology Every Internal Medicine Resident Should Know</h2>
<h3>The 10 highest-yield concepts</h3>
<ol class="p50"><li>Stabilize first: airway, breathing, circulation, glucose.</li><li>Pupils plus skin moisture separate most toxidromes.</li><li>Sweaty = sympathomimetic or serotonin; dry = anticholinergic.</li><li>Clonus and hyperreflexia = serotonin toxicity.</li><li>Every overdose: ECG, acetaminophen level, glucose.</li><li>Wide QRS after an overdose: sodium bicarbonate.</li><li>Naloxone to restore breathing, not full arousal.</li><li>Acetaminophen level at 4 hours or later on the treatment line.</li><li>Acetylcysteine within 8 hours; start empirically if late.</li><li>The nomogram does not apply to repeated or unknown-time ingestions.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Delirium, HR 130, T 38.9 °C, dry axillae, retention:', opts: ['Sympathomimetic', 'Anticholinergic', 'Serotonin', 'Cholinergic'], ans: 'b', exp: 'Dry skin.' },
  { stem: 'Rigidity and bradyreflexia over 4 days on haloperidol:', opts: ['Serotonin toxicity', 'Neuroleptic malignant syndrome', 'Anticholinergic', 'Opioid'], ans: 'b', exp: 'Slow onset, rigidity.' },
  { stem: 'Acetaminophen level 2 hours after ingestion is 120:', opts: ['Treat', 'Repeat at 4 hours', 'Discharge', 'Dialysis'], ans: 'b', exp: 'Not interpretable yet.' },
  { stem: 'Three days of excess acetaminophen for toothache, AST 400:', opts: ['Use the nomogram', 'Start acetylcysteine', 'No treatment', 'Charcoal'], ans: 'b', exp: 'Repeated ingestion.' },
  { stem: 'Methadone overdose responds to naloxone, then sedation returns at 2 hours:', opts: ['Discharge', 'Naloxone infusion and observation', 'Flumazenil', 'Physostigmine'], ans: 'b', exp: 'Long half-life.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Treat the patient, not the drug screen.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Missing a co-ingested acetaminophen overdose because the patient named another drug.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Poison centers and toxicologists are available around the clock: call early.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="tox-sources"><div class="kicker">Sources</div><h2>Sources for the toxicology guide</h2><div class="sourcebox"><ol>
${[REF.boyer, REF.boyer12, REF.bruccoleri, REF.rumack, REF.dart, TEXTS.goldfrank].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching summary; real poisonings need a poison center or toxicologist. DOIs were checked against PubMed.</p></section>`;

export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
apap:function(){
  var h=num('ap-h'),l=num('ap-l'),u=$('ap-u').value;
  if(![h,l].every(isFinite)){$('apap-total').textContent='-';$('apap-interp').textContent='Enter time and level.';return;}
  var lv=u==='umol'?l/6.62:l;
  if(h<4){$('apap-total').textContent='-';$('apap-interp').innerHTML=tier('mid','Too early')+' Levels before 4 hours cannot be plotted; repeat at 4 hours.';return;}
  if(h>24){$('apap-total').textContent='-';$('apap-interp').innerHTML=tier('mid','Beyond 24 h')+' The line is not defined; decide on detectable level and liver tests with a toxicologist.';return;}
  var line=150*Math.pow(2,-(h-4)/4);
  $('apap-total').textContent=Math.round(line)+' µg/mL';
  $('apap-interp').innerHTML=lv>=line?tier('high','On or above the line')+' Start acetylcysteine (level '+Math.round(lv)+' µg/mL).':tier('low','Below the line')+' No antidote needed for a single, timed, immediate-release ingestion (level '+Math.round(lv)+' µg/mL).';
}});
</script>
`;

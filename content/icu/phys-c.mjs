// Critical care physiology, part C: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="icu-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this critical care guide</h2>
<p>Five bedside problems that fill a medical ICU: shock, vasopressor choice, the ventilator, sepsis, and mechanical support (ECMO and MCS). Each section follows the atlas pattern: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figure</b> → <b>When it goes wrong</b> → pearls → a case → a quiz. It builds on, and links to, the <a href="../cardio/physiology.html#pf-shock">cardiology shock profiles</a>, the <a href="../pulm/physiology.html#pf-vent">pulmonary ventilator waveforms</a>, the <a href="../id/physiology.html#pf-sepsis">sepsis pathophysiology</a> and the <a href="../pharm/anatomy.html#anat-pressors">vasopressor body map</a>. ICU devices (lines, ECMO, Impella, tubes) are on the <a href="../devices/anatomy.html">devices explorer</a>.</p>
<div class="phys-organs"><a href="#icu-shock">Shock<span>O₂ delivery, phenotypes</span></a><a href="#icu-pressors">Vasopressors<span>Receptors, choice</span></a><a href="#icu-vent">Ventilator<span>Modes, asynchrony</span></a><a href="#icu-sepsis">Sepsis<span>First six hours</span></a><a href="#icu-mcs">ECMO &amp; MCS<span>Devices compared</span></a><a href="#icu-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do at the bedside.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a shock type, a clinical scenario or a ventilator problem on top of normal physiology.</li><li>Use full screen and zoom on a phone.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('DO₂', 'Oxygen delivery: cardiac output × arterial oxygen content; about 1,000 mL/min at rest in a healthy adult.')}, ${def('SvO₂', 'Mixed venous oxygen saturation in the pulmonary artery; ScvO₂ is the central venous (SVC) approximation.')} and ${def('PBW', 'Predicted body weight from height and sex; used to set tidal volume because lung size follows height, not weight.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="icu-must">
<div class="clinical-label">Final page</div>
<h2>Critical Care Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before an ICU rotation or boards.</p>
<h3>The 20 highest-yield concepts</h3>
<h4>Shock</h4><ol class="p50" start="1"><li>MAP ≈ CO × SVR; DO₂ = CO × CaO₂.</li><li>Four mechanisms; mixed shock is common.</li><li>Skin, kidney and brain are the perfusion windows.</li><li>Test fluid responsiveness; do not guess.</li><li>Echo early in undifferentiated shock.</li></ol>
<h4>Vasopressors</h4><ol class="p50" start="6"><li>Norepinephrine first.</li><li>Vasopressin as second agent in septic shock.</li><li>Inotrope only for low output with adequate MAP.</li><li>Epinephrine for anaphylaxis.</li><li>Dopamine: more arrhythmias.</li></ol>
<h4>Ventilator</h4><ol class="p50" start="11"><li>Trigger, target, cycle define the mode.</li><li>VC fixes volume; PC fixes pressure.</li><li>VT 6 mL/kg PBW in ARDS; plateau ≤30.</li><li>Peak–plateau gap = resistance.</li><li>Look for asynchrony before sedating.</li></ol>
<h4>Sepsis</h4><ol class="p50" start="16"><li>Sepsis-3: organ dysfunction, SOFA ≥2.</li><li>Antibiotics within 1 hour in shock.</li><li>About 30 mL/kg for hypoperfusion, then reassess.</li><li>Hydrocortisone for ongoing vasopressors.</li><li>Source control is part of the bundle.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'High CVP, clear lungs, hypotension, dilated RV:', opts: ['Hypovolemic', 'Obstructive', 'Distributive', 'Cardiogenic (LV)'], ans: 'b', exp: 'Massive PE.' },
  { stem: 'Best predictor of fluid responsiveness:', opts: ['CVP', 'Passive leg raise with stroke-volume measurement', 'Urine sodium', 'Heart rate'], ans: 'b', exp: 'Dynamic.' },
  { stem: 'Septic shock on norepinephrine 0.3 µg/kg/min:', opts: ['Add vasopressin', 'Add phenylephrine', 'Switch to dopamine', 'Give 4 L more fluid'], ans: 'a', exp: 'SSC 2021.' },
  { stem: 'Peak 45, plateau 22:', opts: ['Low compliance', 'High resistance', 'Leak', 'Normal'], ans: 'b', exp: 'Gap widens.' },
  { stem: 'In pressure control, worsening ARDS shows as:', opts: ['Higher peak pressure', 'Lower tidal volume', 'Higher PEEP', 'Longer Ti'], ans: 'b', exp: 'Pressure is fixed.' },
  { stem: 'Lactate 6 and ScvO₂ 85% after smoke inhalation:', opts: ['Cyanide', 'Hypovolemia', 'Anemia', 'Cardiogenic shock'], ans: 'a', exp: 'Cytopathic hypoxia.' },
  { stem: 'qSOFA alone as the sepsis screen:', opts: ['Recommended', 'Not recommended', 'Required for diagnosis', 'Replaces SOFA'], ans: 'b', exp: 'SSC 2021.' },
  { stem: 'Symptomatic bradycardia, hypotension, atropine failed:', opts: ['Phenylephrine', 'Epinephrine infusion', 'Vasopressin', 'Milrinone'], ans: 'b', exp: 'β₁ chronotropy.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Name the variable you want to change (preload, contractility, tone) before choosing the drug.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating a number (CVP, lactate, MAP) instead of the perfusion it stands for.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Reassess every intervention: did output, perfusion or oxygenation actually improve?</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="icu-sources"><div class="kicker">Sources</div><h2>Sources for the critical care guide</h2><div class="sourcebox"><ol>
${[REF.vincent, REF.vandiepen, REF.monnet, REF.naidu, REF.evans, REF.singer, REF.soap2, REF.vasst, REF.athos, REF.andromeda, REF.ardsnet, REF.amato, REF.thille, TEXTS.marino, TEXTS.tobin].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching summary of physiology and guideline recommendations; doses are typical adult values and local protocols vary. DOIs were checked against PubMed.</p></section>`;

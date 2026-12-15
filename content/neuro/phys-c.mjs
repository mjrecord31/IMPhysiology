// Neurology physiology, part C: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="neuro-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#neuro-must">must-know page</a>. Shunts, drains, carotid procedures, craniectomy and neuromodulation devices are on the <a href="anatomy.html">neurology anatomy explorer</a>.</p>
<div class="phys-organs"><a href="#neuro-auto">Autoregulation &amp; ICP<span>CPP, Monro–Kellie</span></a><a href="#neuro-csf">CSF<span>Hydrocephalus, IIH</span></a><a href="#neuro-local">Localization<span>Tracts, syndromes</span></a><a href="#neuro-nmj">NMJ<span>MG, LEMS, toxins</span></a><a href="#neuro-herniation">Herniation<span>Syndromes</span></a><a href="#neuro-stroke">Stroke<span>Core, penumbra</span></a><a href="#neuro-seizure">Seizures<span>Status epilepticus</span></a><a href="#neuro-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a lesion, disease or treatment on top of normal physiology.</li><li>Use the Size bar to enlarge figures or hide labels to test yourself.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('CPP', 'Cerebral perfusion pressure: mean arterial pressure minus intracranial pressure.')}, ${def('safety factor', 'The excess of acetylcholine released and receptors available over what is needed to trigger a muscle action potential.')} and ${def('crossed signs', 'Cranial nerve deficits on one side with long-tract deficits on the other, localizing to the brainstem.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="neuro-must">
<div class="clinical-label">Final page</div>
<h2>Neurology Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or a neurology rotation.</p>
<h3>The 24 highest-yield concepts</h3>
<h4>Pressure and flow</h4><ol class="p50" start="1"><li>CPP = MAP − ICP.</li><li>Autoregulation holds CBF constant over a plateau; chronic hypertension shifts it right.</li><li>Injured brain is pressure-passive: avoid hypotension.</li><li>PaCO₂ strongly controls CBF; hyperventilation is a brief bridge.</li><li>Monro–Kellie: compensation ends abruptly.</li><li>Cushing triad: hypertension, bradycardia, irregular breathing.</li></ol>
<h4>CSF</h4><ol class="p50" start="7"><li>Aqueduct: commonest obstruction site.</li><li>SAH and meningitis cause communicating hydrocephalus.</li><li>NPH: gait, urgency, cognition.</li><li>IIH: raised pressure, normal imaging, vision at risk.</li><li>Image before LP when mass or obstruction is possible.</li><li>Shunt patient with headache and vomiting: shunt malfunction.</li></ol>
<h4>Localization</h4><ol class="p50" start="13"><li>Corticospinal and dorsal columns cross in the medulla; spinothalamic in the cord.</li><li>Crossed signs = brainstem.</li><li>Brown-Séquard: ipsilateral motor/proprioception, contralateral pain/temperature.</li><li>Anterior cord: vibration spared.</li><li>Pure motor face–arm–leg: internal capsule.</li><li>MCA: face/arm > leg, aphasia or neglect.</li></ol>
<h4>NMJ and herniation</h4><ol class="p50" start="19"><li>MG: postsynaptic, fatigable; LEMS: presynaptic, facilitation.</li><li>Fluoroquinolones, aminoglycosides, macrolides and magnesium worsen MG.</li><li>Myasthenic crisis: follow vital capacity.</li><li>Organophosphates: atropine and pralidoxime.</li><li>Uncal herniation: blown ipsilateral pupil.</li><li>Steroids help vasogenic, not cytotoxic, edema.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'MAP 80, ICP 30. CPP is:', opts: ['110', '50', '30', '80'], ans: 'b', exp: '80 − 30 = 50 mmHg.' },
  { stem: 'Prophylactic prolonged hyperventilation after TBI causes:', opts: ['Better outcomes', 'Cerebral ischemia', 'Hydrocephalus', 'No effect'], ans: 'b', exp: 'Vasoconstriction lowers flow.' },
  { stem: 'Shunted patient with vomiting and somnolence:', opts: ['Migraine', 'Shunt malfunction', 'Gastroenteritis only', 'Sinusitis'], ans: 'b', exp: 'Image and call neurosurgery.' },
  { stem: 'Vertigo, ipsilateral Horner, contralateral body pain loss:', opts: ['Lateral medullary syndrome', 'MCA stroke', 'Lacunar stroke', 'Cerebellar hemorrhage only'], ans: 'a', exp: 'Wallenberg.' },
  { stem: 'Proximal weakness, dry mouth, areflexia improving with effort in a smoker:', opts: ['MG', 'LEMS', 'ALS', 'Polymyositis'], ans: 'b', exp: 'Paraneoplastic VGCC antibodies.' },
  { stem: 'Gait apraxia, urinary urgency and large ventricles:', opts: ['NPH', 'IIH', 'Parkinson disease', 'Alzheimer disease'], ans: 'a', exp: 'Shunt-responsive triad.' },
  { stem: 'New fixed dilated pupil with a subdural hematoma:', opts: ['Observe', 'Uncal herniation: emergency decompression', 'Eye drops', 'MRI tomorrow'], ans: 'b', exp: 'CN III compression.' },
  { stem: 'Anterior spinal artery infarction spares:', opts: ['Motor function', 'Pain/temperature', 'Vibration and position', 'Bladder function'], ans: 'c', exp: 'Dorsal columns.' },
  { stem: 'Best monitor of impending respiratory failure in MG:', opts: ['SpO₂', 'Vital capacity', 'ABG pH only', 'Respiratory rate only'], ans: 'b', exp: 'Mechanical failure precedes hypoxemia.' },
  { stem: 'Rapid BP lowering in a chronically hypertensive patient risks:', opts: ['PRES', 'Watershed ischemia', 'Hydrocephalus', 'Herniation'], ans: 'b', exp: 'Right-shifted autoregulation.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Localize first (where), then think of the cause (what).</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Missing a spinal cord syndrome because the sensory level was not checked.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Every patient with an intracranial lesion: pupils, GCS, sodium, glucose and avoid hypotension and hypercapnia.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="neuro-sources"><div class="kicker">Sources</div><h2>Sources for the neurology physiology guide</h2><div class="sourcebox"><ol>
${[REF.carney, REF.fried, REF.prabhakaran, REF.glauser, REF.esett, REF.mollan, REF.narayanaswami, REF.kleindorfer, TEXTS.adams, TEXTS.guyton].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Values are typical and vary between sources. DOIs were checked against PubMed.</p></section>`;

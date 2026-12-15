// Oncologic emergencies, part C: intro, must-know page, sources, calculator script.
import { def, quiz } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="onc-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this oncologic emergencies guide</h2>
<p>Six problems that bring patients with cancer to the emergency department, the wards and the ICU. Each section follows the atlas pattern: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figure</b> → <b>When it goes wrong</b> → pearls → a case → a quiz. It builds on the <a href="../heme/physiology.html#pf-tls">hematology TLS mechanism</a>, the <a href="../endo/physiology.html#endo-calcium">calcium and PTH section</a> and the <a href="../icu/physiology.html">critical care guide</a>.</p>
<div class="phys-organs"><a href="#onc-tls">Tumor lysis<span>Lab clock, rasburicase</span></a><a href="#onc-mscc">Cord compression<span>MRI, steroids, surgery</span></a><a href="#onc-svc">SVC syndrome<span>Stent vs tissue first</span></a><a href="#onc-fn">Neutropenic fever<span>First hour, MASCC</span></a><a href="#onc-irae">Immunotherapy toxicity<span>Organ by organ</span></a><a href="#onc-hcm">Hypercalcemia<span>PTHrP, bisphosphonate</span></a><a href="#onc-crs">CAR-T toxicity<span>CRS, ICANS</span></a><a href="#onc-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do at the bedside.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a treatment, a risk group or an organ on top of the baseline picture.</li><li>Use full screen and zoom on a phone.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('ANC', 'Absolute neutrophil count: white cell count × (percentage of neutrophils + bands); below 500/µL defines neutropenia for febrile neutropenia.')}, ${def('PTHrP', 'Parathyroid hormone-related peptide: shares the N-terminal structure of PTH and acts on the same receptor in bone and kidney; the main cause of hypercalcemia of malignancy.')} and ${def('irAE', 'Immune-related adverse event: inflammatory toxicity caused by checkpoint-inhibitor therapy.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="onc-must">
<div class="clinical-label">Final page</div>
<h2>Oncologic Emergencies Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before an oncology rotation or boards.</p>
<h3>The 24 highest-yield concepts</h3>
<h4>Tumor lysis</h4><ol class="p50" start="1"><li>K⁺ rises first, then phosphate (Ca falls), then uric acid, then creatinine.</li><li>Burkitt, ALL, bulky lymphoma, high LDH, CKD: high risk.</li><li>Rasburicase for high risk; check G6PD.</li><li>Do not treat asymptomatic hypocalcemia.</li></ol>
<h4>Cord compression</h4><ol class="p50" start="5"><li>Back pain in cancer: think MSCC.</li><li>Whole-spine MRI.</li><li>Dexamethasone with a deficit.</li><li>Surgery + radiotherapy for selected patients.</li></ol>
<h4>SVC syndrome</h4><ol class="p50" start="9"><li>Lung cancer and lymphoma.</li><li>Stridor or confusion: stent now.</li><li>Stable: tissue before steroids or radiation.</li><li>Device thrombosis: anticoagulate.</li></ol>
<h4>Neutropenic fever</h4><ol class="p50" start="13"><li>38.3 °C once or 38.0 °C for 1 h; ANC &lt; 500.</li><li>Antibiotics within 60 minutes.</li><li>MASCC ≥ 21: low risk.</li><li>Vancomycin only with an indication.</li></ol>
<h4>Immunotherapy toxicity</h4><ol class="p50" start="17"><li>Any organ; combination therapy worst.</li><li>Grade 2 hold, grade 3 steroids, grade 4 stop.</li><li>Hydrocortisone before levothyroxine.</li><li>Myocarditis: troponin, stop, steroids.</li></ol>
<h4>Hypercalcemia</h4><ol class="p50" start="21"><li>PTHrP in most; PTH suppressed.</li><li>Saline first.</li><li>Zoledronic acid or denosumab; calcitonin bridges.</li><li>Steroids for lymphoma (calcitriol).</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Uric acid falsely low after rasburicase because:', opts: ['Assay interference by allantoin', 'Enzyme keeps acting in the tube', 'Hemolysis', 'Dilution'], ans: 'b', exp: 'Send on ice.' },
  { stem: 'Sensory level at T10 in cord compression means the lesion is:', opts: ['Exactly T10', 'At or above T10; image the whole spine', 'Below T10', 'In the brain'], ans: 'b', exp: 'Levels mislocalize.' },
  { stem: 'Anterior mediastinal mass, needs a procedure under sedation:', opts: ['Proceed supine', 'Involve anesthesia; risk of airway collapse', 'Give steroids first always', 'No special risk'], ans: 'b', exp: 'Airway and SVC compression.' },
  { stem: 'Febrile neutropenia already on fluoroquinolone prophylaxis, low risk:', opts: ['Oral ciprofloxacin + amoxicillin–clavulanate', 'IV antipseudomonal β-lactam', 'Observe without antibiotics', 'Vancomycin alone'], ans: 'b', exp: 'Oral FQ not appropriate.' },
  { stem: 'New diabetes with DKA on anti-PD-1:', opts: ['High-dose steroids', 'Insulin', 'Metformin', 'Stop insulin when glucose normal'], ans: 'b', exp: 'β-cell loss is permanent.' },
  { stem: 'Calcium 13, PTH 70 pg/mL in a woman with breast cancer:', opts: ['PTHrP hypercalcemia', 'Primary hyperparathyroidism', 'Osteolysis', 'Calcitriol'], ans: 'b', exp: 'PTH should be suppressed.' },
  { stem: 'Lymphoma with hypercalcemia and high 1,25-D:', opts: ['Steroids', 'Cinacalcet', 'Thiazide', 'Parathyroidectomy'], ans: 'a', exp: 'Calcitriol-mediated.' },
  { stem: 'K⁺ 7.2 with leukocytes 300,000 and normal ECG:', opts: ['Treat immediately with dialysis', 'Suspect pseudohyperkalemia; recheck in heparinized whole blood', 'Ignore', 'Give calcium only'], ans: 'b', exp: 'Leak in the tube.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>In each emergency, ask what kills first (K⁺, airway, cord ischemia, sepsis, myocarditis, calcium) and treat that before the work-up.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Steroids before a tissue diagnosis in suspected lymphoma when the patient is stable.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Many oncologic emergencies mark advanced disease: pair the emergency treatment with a goals-of-care conversation.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="onc-sources"><div class="kicker">Sources</div><h2>Sources for the oncologic emergencies guide</h2><div class="sourcebox"><ol>
${[REF.cairo, REF.howard, REF.lawton, REF.patchell, REF.wilson, REF.freifeld, REF.taplitz, REF.klastersky, REF.postow, REF.schneider, REF.stewart, REF.leedw].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching summary of physiology and guideline recommendations; doses are typical adult values and local protocols vary. DOIs were checked against PubMed.</p></section>`;

export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
mascc:function(){
  var ids=['ma-bur','ma-hyp','ma-copd','ma-tum','ma-dehy','ma-out','ma-age'],t=0;
  ids.forEach(function(i){t+=+$(i).value||0;});
  $('mascc-total').textContent=t;
  $('mascc-interp').innerHTML=t>=21?tier('low','Low risk')+' Candidate for oral or outpatient therapy if clinically stable, after the first dose and observation.':tier('high','High risk')+' Admit for IV antipseudomonal β-lactam therapy.';
}});
</script>
`;

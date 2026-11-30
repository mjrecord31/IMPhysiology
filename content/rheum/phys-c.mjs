// Rheumatology physiology, part C: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="rheum-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#rheum-must">must-know page</a>. Joint replacements and aspiration landmarks are on the <a href="anatomy.html">rheumatology anatomy explorer</a>.</p>
<div class="phys-organs"><a href="#rheum-joint">Joint<span>Cartilage, synovial fluid</span></a><a href="#rheum-bone">Bone<span>RANKL, osteoporosis drugs</span></a><a href="#rheum-urate">Uric acid<span>Gout, ULT</span></a><a href="#rheum-cytokine">Biologics<span>Targets, autoantibodies</span></a><a href="#rheum-vasc">Vasculitis<span>Vessel size</span></a><a href="#rheum-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease or drug on top of normal physiology.</li><li>Use the Size bar to enlarge figures or hide labels to test yourself.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('pannus', 'Hyperplastic, inflamed synovial tissue in rheumatoid arthritis that invades cartilage and bone.')}, ${def('birefringence', 'How a crystal splits polarized light; urate crystals are strongly negatively birefringent, CPP crystals weakly positively birefringent.')} and ${def('ANCA', 'Antineutrophil cytoplasmic antibodies, against proteinase 3 (PR3) or myeloperoxidase (MPO).')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="rheum-must">
<div class="clinical-label">Final page</div>
<h2>Rheumatology Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or a rheumatology consult month.</p>
<h3>The 24 highest-yield concepts</h3>
<h4>Joints</h4><ol class="p50" start="1"><li>Aspirate every acutely hot, swollen joint.</li><li>Non-inflammatory &lt; 2,000; inflammatory 2,000–50,000; septic often &gt; 50,000/µL.</li><li>Synovial WBC &gt; 100,000: LR about 28 for septic arthritis.</li><li>Urate needles negative; CPP rhomboids weakly positive.</li><li>Crystals do not exclude infection.</li><li>Prosthetic joints: much lower synovial thresholds (ICM 2018).</li></ol>
<h4>Bone</h4><ol class="p50" start="7"><li>RANKL drives osteoclasts; OPG blocks it; sclerostin blocks formation.</li><li>Bisphosphonates and denosumab are antiresorptive; teriparatide, abaloparatide, romosozumab anabolic.</li><li>Stopping denosumab without follow-on: rebound fractures.</li><li>Glucocorticoids &gt; 3 months at ≥ 2.5 mg/day: assess fracture risk (ACR 2022).</li><li>Replete vitamin D before antiresorptives.</li></ol>
<h4>Urate</h4><ol class="p50" start="12"><li>Most hyperuricemia is underexcretion.</li><li>Allopurinol first line, start low, target &lt; 6 mg/dL (ACR 2020).</li><li>Prophylaxis for 3–6 months when starting ULT.</li><li>Thiazides and loops raise urate; losartan and SGLT2 inhibitors lower it.</li><li>Pegloticase and rasburicase: not in G6PD deficiency.</li></ol>
<h4>Immunology and vasculitis</h4><ol class="p50" start="17"><li>Screen TB and HBV before biologics.</li><li>IL-6 blockade hides fever and CRP.</li><li>Rituximab: HBV reactivation, low IgG, poor vaccine responses.</li><li>Anti-CCP is the most specific RA antibody.</li><li>Large: GCA/Takayasu; medium: PAN; small: ANCA and immune complex.</li><li>GCA with visual symptoms: steroids now.</li><li>Low complement points to immune-complex disease.</li><li>Urinalysis with microscopy in every suspected vasculitis.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Acute monoarthritis with crystals and synovial WBC 85,000/µL:', opts: ['Treat as gout only', 'Treat as possible septic arthritis until cultures return', 'Start ULT', 'Discharge'], ans: 'b', exp: 'Crystals and infection can coexist.' },
  { stem: 'Serum urate target on ULT:', opts: ['< 6 mg/dL', '< 8 mg/dL', '< 10 mg/dL', 'Normal range'], ans: 'a', exp: 'ACR 2020.' },
  { stem: 'Multiple vertebral fractures months after stopping a twice-yearly injection:', opts: ['Bisphosphonate failure', 'Denosumab rebound', 'Teriparatide toxicity', 'Osteomalacia'], ans: 'b', exp: 'Rebound osteoclast activity.' },
  { stem: 'Before starting adalimumab:', opts: ['Latent TB testing', 'Uric acid', 'ANCA', 'Ferritin'], ans: 'a', exp: 'Anti-TNF reactivation risk.' },
  { stem: 'Pneumonia with normal CRP in a patient on tocilizumab:', opts: ['Not infection', 'IL-6 blockade suppresses CRP', 'Lab error', 'Viral only'], ans: 'b', exp: 'CRP is IL-6 driven.' },
  { stem: 'Hemoptysis, RBC casts and MPO-ANCA:', opts: ['GCA', 'Microscopic polyangiitis', 'PAN', 'IgA vasculitis'], ans: 'b', exp: 'Small-vessel ANCA vasculitis.' },
  { stem: 'PAN is associated with:', opts: ['HCV', 'HBV', 'EBV', 'HIV'], ans: 'b', exp: 'Classic association.' },
  { stem: 'Synovial WBC 4,500/µL with 85% neutrophils in a painful knee replacement:', opts: ['Normal', 'Suggests periprosthetic infection', 'Diagnostic of gout', 'OA flare'], ans: 'b', exp: 'Above ICM 2018 prosthetic thresholds.' },
  { stem: 'Thigh pain after 8 years of alendronate:', opts: ['Muscle strain', 'Image for atypical femur fracture', 'Increase dose', 'Gout'], ans: 'b', exp: 'Prodromal pain.' },
  { stem: 'Allopurinol with azathioprine causes:', opts: ['Hyperkalemia', 'Severe myelosuppression', 'Hypouricemia only', 'Rash only'], ans: 'b', exp: 'XO metabolizes azathioprine metabolites.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Inflammatory vs mechanical: morning stiffness over an hour, swelling and raised markers point to inflammation.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Ordering an ANA panel without symptoms that fit; a positive result rarely helps.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Every patient on long-term glucocorticoids needs a bone-health plan and infection screening before escalation.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="rheum-sources"><div class="kicker">Sources</div><h2>Sources for the rheumatology physiology guide</h2><div class="sourcebox"><ol>
${[REF.margaretten, REF.parvizi, REF.fitzgerald, REF.humphrey, REF.jennette, TEXTS.kelley, TEXTS.boron].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Thresholds are typical values and vary between sources. DOIs were checked against PubMed.</p></section>`;

// ID physiology, part D: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="id-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#id-tb">Tuberculosis<span>Latent, active, drugs</span></a><a href="#id-must">must-know page</a>. Deep neck, retroperitoneal and spinal infection spaces, and an index of device-infection views across the atlas, are on the <a href="anatomy.html">ID anatomy page</a>.</p>
<div class="phys-organs"><a href="#id-immunity">Immunity<span>Defect → organism</span></a><a href="#id-complement">Complement<span>Deficiencies, HAE</span></a><a href="#id-hyper">Hypersensitivity<span>Types I–IV, drugs</span></a><a href="#id-abx">Antimicrobials<span>Targets, resistance</span></a><a href="#id-sepsis">Sepsis<span>Sepsis-3, shock</span></a><a href="#id-hiv">HIV<span>Life cycle, ART</span></a><a href="#id-fever">Fever<span>Set point, hyperthermia</span></a><a href="#id-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a defect, drug or complication on top of normal physiology.</li><li>Use the Size bar to enlarge figures or hide labels to test yourself.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('PAMP', 'Pathogen-associated molecular pattern: a conserved microbial molecule (such as LPS) recognized by innate immune receptors.')}, ${def('MIC', 'Minimum inhibitory concentration: the lowest drug concentration that prevents visible bacterial growth in vitro.')} and ${def('IRIS', 'Immune reconstitution inflammatory syndrome: paradoxical worsening of an infection as immunity recovers on ART.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="id-must">
<div class="clinical-label">Final page</div>
<h2>Infectious Disease Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or an ID consult month.</p>
<h3>The 28 highest-yield concepts</h3>
<h4>Host defense</h4><ol class="p50" start="1"><li>Neutropenia: bacteria incl. Pseudomonas, molds.</li><li>Asplenia and antibody defects: encapsulated bacteria.</li><li>T-cell defects: viruses, mycobacteria, fungi, Listeria, Nocardia, PJP.</li><li>C5–C9 deficiency or C5 inhibitors: Neisseria.</li><li>C1-INH deficiency: bradykinin angioedema, low C4.</li><li>Screen TB, HBV, strongyloides before immunosuppression.</li><li>Hypersensitivity I (IgE, minutes) to IV (T cells, days–weeks).</li><li>SJS/TEN and DRESS: stop the culprit, never rechallenge.</li></ol>
<h4>Antimicrobials</h4><ol class="p50" start="9"><li>β-lactams hit PBPs; vancomycin binds D-Ala-D-Ala.</li><li>MRSA = PBP2a; VRE = D-Ala-D-Lac.</li><li>ESBL: carbapenems; carbapenemases need ID input.</li><li>Daptomycin fails in pneumonia (surfactant).</li><li>Time > MIC (β-lactams), peak/MIC (aminoglycosides), AUC/MIC (vancomycin).</li><li>Enterococci resist cephalosporins.</li><li>Source control often matters more than the drug.</li></ol>
<h4>Sepsis and fever</h4><ol class="p50" start="16"><li>Sepsis = organ dysfunction from a dysregulated host response (SOFA ≥ 2).</li><li>Septic shock: vasopressors for MAP ≥ 65 and lactate > 2 despite fluids.</li><li>Norepinephrine first; MAP 65.</li><li>Lactate rises from hypoperfusion and β₂-driven glycolysis.</li><li>Fever: PGE₂ raises the set point; hyperthermia does not.</li><li>Steroids and old age blunt fever.</li></ol>
<h4>HIV and devices</h4><ol class="p50" start="22"><li>Entry → RT → integration → assembly → maturation.</li><li>INSTI + NRTI backbone is standard first line (check DHHS).</li><li>Boosters (ritonavir, cobicistat) inhibit CYP3A4.</li><li>Tenofovir and lamivudine/emtricitabine also treat HBV.</li><li>S. aureus bacteremia: echo and look for a source.</li><li>CIED infection usually requires complete system removal (HRS 2017).</li><li>Back pain + fever + bacteremia: MRI the spine (epidural abscess).</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Second episode of meningococcal meningitis:', opts: ['Check CH50', 'Check IgE', 'HIV test only', 'No workup'], ans: 'a', exp: 'Terminal complement deficiency.' },
  { stem: 'Persistent MRSA pneumonia on daptomycin:', opts: ['Increase the dose', 'Switch: daptomycin is inactivated by surfactant', 'Add rifampin', 'Add gentamicin'], ans: 'b', exp: 'Use vancomycin or linezolid.' },
  { stem: 'Rising temperature, rigidity and high CK after haloperidol:', opts: ['Drug fever', 'Neuroleptic malignant syndrome', 'Sepsis', 'Serotonin syndrome'], ans: 'b', exp: 'Hyperthermia from D2 blockade.' },
  { stem: 'Cushing features after fluticasone in a patient on ritonavir:', opts: ['Adrenal tumor', 'CYP3A4 inhibition', 'HIV wasting', 'IRIS'], ans: 'b', exp: 'Booster interaction.' },
  { stem: 'Rash, eosinophilia and hepatitis 4 weeks after starting allopurinol:', opts: ['SJS', 'DRESS', 'Serum sickness', 'Anaphylaxis'], ans: 'b', exp: 'Type IV, delayed.' },
  { stem: 'Septic shock requires:', opts: ['Positive blood cultures', 'Vasopressors for MAP ≥ 65 and lactate > 2 despite fluids', 'Two SIRS criteria', 'Fever'], ans: 'b', exp: 'Sepsis-3.' },
  { stem: 'Fever, back pain and S. aureus bacteremia in a person who injects drugs:', opts: ['Lumbar strain', 'Spinal epidural abscess or vertebral osteomyelitis', 'Kidney stone', 'Pancreatitis'], ans: 'b', exp: 'MRI urgently.' },
  { stem: 'Which drug covers MRSA by binding PBP2a?', opts: ['Ceftriaxone', 'Ceftaroline', 'Cefazolin', 'Cefepime'], ans: 'b', exp: 'Fifth-generation cephalosporin.' },
  { stem: 'Neck swelling, drooling and elevated tongue after a dental infection:', opts: ['Peritonsillar abscess', 'Ludwig angina', 'Mumps', 'Thyroiditis'], ans: 'b', exp: 'Submandibular space cellulitis; airway risk.' },
  { stem: 'Angioedema without urticaria on lisinopril:', opts: ['Histamine-mediated', 'Bradykinin-mediated', 'IgE-mediated', 'Complement consumption'], ans: 'b', exp: 'ACE inhibitor angioedema.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Name the immune defect and the organism follows.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating colonization or asymptomatic bacteriuria as infection.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Every infection plan should name the source and how it will be controlled.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="id-sources"><div class="kicker">Sources</div><h2>Sources for the ID physiology guide</h2><div class="sourcebox"><ol>
${[REF.singer, REF.evans, REF.baddour, REF.kusumoto, REF.berbari, REF.darouiche, REF.nahid, REF.sterling, REF.dorman, TEXTS.janeway, TEXTS.mandell, TEXTS.dhhs].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Thresholds are typical values and vary between sources. DOIs were checked against PubMed; the DHHS guidelines are cited as a living document.</p></section>`;

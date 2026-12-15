// Hematology physiology, part D: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="heme-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#heme-must">must-know page</a>. Marrow biopsy, splenectomy and IVC filters are on the <a href="anatomy.html">hematology anatomy explorer</a>; central lines and ports are on the <a href="../devices/anatomy.html">devices page</a>.</p>
<div class="phys-organs"><a href="#heme-hemato">Hematopoiesis<span>EPO, TPO, G-CSF</span></a><a href="#heme-coag">Coagulation<span>Cell-based model, tests</span></a><a href="#heme-plt">Platelets<span>Adhesion, antiplatelets</span></a><a href="#heme-fib">Fibrinolysis<span>D-dimer, TXA</span></a><a href="#heme-iron">Iron<span>Hepcidin</span></a><a href="#heme-hemolysis">Hemolysis<span>Intra vs extravascular</span></a><a href="#heme-complement">Complement<span>PNH, aHUS</span></a><a href="#heme-tls">Tumor lysis<span>K⁺, PO₄, urate</span></a><a href="#heme-must">Must-know page<span>Concepts, missed questions</span></a><a href="#heme-hbpath">Hemoglobinopathies<span>Sickle cell, thalassemia</span></a><a href="#heme-transfusion">Transfusion<span>Thresholds, reactions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease or drug on top of normal physiology.</li><li>A reticulocyte production index calculator sits in the hemolysis section.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('mixing study', 'Patient plasma mixed 1:1 with normal plasma: a prolonged clotting time that corrects suggests factor deficiency; one that does not suggests an inhibitor.')}, ${def('DAT', 'Direct antiglobulin (Coombs) test: detects IgG or complement (C3) on the patient\'s red cells.')} and ${def('schistocyte', 'A fragmented red cell produced by mechanical shear in small vessels or across devices.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="heme-must">
<div class="clinical-label">Final page</div>
<h2>Hematology Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or a hematology consult month.</p>
<h3>The 30 highest-yield concepts</h3>
<h4>Marrow and red cells</h4><ol class="p50" start="1"><li>EPO (kidney), TPO (liver), G-CSF drive red cells, platelets and neutrophils.</li><li>Reticulocytes separate production failure from destruction or loss.</li><li>RPI = (retic × Hct/45) / maturation factor; above about 2 means the marrow is responding.</li><li>B₁₂ deficiency raises MMA and homocysteine; folate raises homocysteine only.</li><li>Erythrocytosis with low EPO: polycythemia vera.</li><li>Hepcidin degrades ferroportin; IL-6 raises it, erythropoiesis lowers it.</li><li>Ferritin is an acute-phase reactant.</li><li>Iron deficiency in older adults: look for GI cancer.</li></ol>
<h4>Hemostasis</h4><ol class="p50" start="9"><li>Initiation (TF–VIIa) → amplification (platelets) → propagation (tenase, prothrombinase).</li><li>PT: VII + common; aPTT: XII, XI, IX, VIII + common.</li><li>Mixing corrects: deficiency; does not: inhibitor.</li><li>Warfarin lowers II, VII, IX, X and proteins C, S; VII falls first.</li><li>Heparins act through antithrombin; DOACs directly inhibit Xa or IIa.</li><li>HIT: platelet fall 5–10 days after heparin with thrombosis; stop all heparin.</li><li>Liver disease rebalances hemostasis; VIII is high.</li><li>DIC: PT ↑, fibrinogen ↓, platelets ↓, D-dimer ↑↑.</li><li>Platelet bleeding is mucocutaneous; factor bleeding is deep.</li><li>GPIb–vWF (adhesion), GPIIb/IIIa (aggregation); aspirin COX-1, clopidogrel P2Y12.</li><li>TTP: ADAMTS13 deficiency, ultra-large vWF multimers.</li><li>TXA blocks plasminogen binding to fibrin.</li></ol>
<h4>Hemolysis, complement, TLS</h4><ol class="p50" start="21"><li>Hemolysis: LDH ↑, indirect bilirubin ↑, haptoglobin ↓, retics ↑.</li><li>Intravascular: hemoglobinuria, hemosiderinuria.</li><li>DAT IgG: warm AIHA; DAT C3: cold agglutinin.</li><li>Schistocytes + low platelets: TTP, HUS, DIC.</li><li>G6PD: oxidants, bite cells; test after recovery.</li><li>PNH: CD55/CD59 loss; thrombosis at unusual sites.</li><li>C5 inhibitors: vaccinate against meningococcus.</li><li>TLS: K⁺ ↑, PO₄ ↑, urate ↑, Ca²⁺ ↓.</li><li>Allopurinol prevents new urate; rasburicase destroys it (not in G6PD deficiency).</li><li>APL: hyperfibrinolysis and DIC; start ATRA on suspicion.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Prolonged aPTT that corrects with mixing, in a man with hemarthroses:', opts: ['Lupus anticoagulant', 'Hemophilia A or B', 'Vitamin K deficiency', 'DIC'], ans: 'b', exp: 'Factor VIII or IX deficiency.' },
  { stem: 'Ferritin 250 ng/mL, transferrin saturation 8%, CRP high:', opts: ['Iron deficiency only', 'Anemia of inflammation', 'Hemochromatosis', 'Thalassemia'], ans: 'b', exp: 'Hepcidin-mediated iron sequestration.' },
  { stem: 'Thrombocytopenia and new DVT on day 8 of enoxaparin:', opts: ['ITP', 'HIT', 'TTP', 'DIC'], ans: 'b', exp: 'Timing and thrombosis fit HIT.' },
  { stem: 'Reticulocytes 1% with Hb 7 g/dL in known hereditary spherocytosis after a viral illness:', opts: ['Hemolytic crisis', 'Parvovirus B19 aplastic crisis', 'Iron deficiency', 'Splenic sequestration'], ans: 'b', exp: 'Parvovirus infects erythroid progenitors.' },
  { stem: 'Which anticoagulant effect is reversed by idarucizumab?', opts: ['Apixaban', 'Dabigatran', 'Warfarin', 'Enoxaparin'], ans: 'b', exp: 'Monoclonal antibody fragment to dabigatran.' },
  { stem: 'Hemolysis with spherocytes and DAT IgG positive:', opts: ['Hereditary spherocytosis', 'Warm AIHA', 'Cold agglutinin', 'G6PD'], ans: 'b', exp: 'Spherocytes from partial phagocytosis of IgG-coated cells.' },
  { stem: 'Which drug requires G6PD testing first when time allows?', opts: ['Allopurinol', 'Rasburicase', 'Febuxostat', 'Hydration'], ans: 'b', exp: 'Oxidant stress causes hemolysis.' },
  { stem: 'High INR in cirrhosis before paracentesis:', opts: ['Give FFP to normalize INR', 'Proceed; INR does not predict bleeding here', 'Give vitamin K and wait a week', 'Cancel'], ans: 'b', exp: 'Rebalanced hemostasis; paracentesis is low-risk.' },
  { stem: 'The thrombin burst in the cell-based model is generated on:', opts: ['Endothelium', 'TF-bearing cells', 'Activated platelets', 'Neutrophils'], ans: 'c', exp: 'Tenase and prothrombinase on platelets.' },
  { stem: 'Eculizumab blocks:', opts: ['C3', 'C5', 'C1q', 'Factor H'], ans: 'b', exp: 'Terminal complement.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>For anemia, start with the reticulocyte count; for bleeding, start with PT, aPTT, platelets and fibrinogen.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Missing a thrombotic disorder because the presenting problem is a low platelet count (HIT, TTP, APS, PNH).</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Schistocytes with thrombocytopenia are an emergency: send ADAMTS13 and call hematology the same day.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="heme-sources"><div class="kicker">Sources</div><h2>Sources for the hematology physiology guide</h2><div class="sourcebox"><ol>
${[REF.hoffman, REF.ganz, REF.kato, REF.taher, REF.carson, REF.brodsky, REF.zheng, REF.cuker, REF.ortel, REF.cairo, TEXTS.hoffmanHem, TEXTS.williamsHem, TEXTS.boron].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Thresholds and correction factors are typical textbook values and vary between sources, assays and patients. DOIs were checked against PubMed.</p></section>`;

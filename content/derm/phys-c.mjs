// Dermatology physiology, part C: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="derm-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#derm-must">must-know page</a>. Biopsy, excision, Mohs surgery, grafts, abscess drainage and pressure injury stages are drawn as cross-sections on the <a href="anatomy.html">dermatology anatomy explorer</a>.</p>
<div class="phys-organs"><a href="#derm-barrier">Skin &amp; blistering<span>Barrier, split levels</span></a><a href="#derm-wound">Wound healing<span>Phases, chronic wounds</span></a><a href="#derm-burns">Burns<span>Depth, skin failure</span></a><a href="#derm-drug">Drug eruptions<span>SJS/TEN, DRESS</span></a><a href="#derm-pressure">Pressure injury<span>Pressure × time</span></a><a href="#derm-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease, drug reaction or risk factor on top of normal physiology.</li><li>Click a label to hide it and test yourself; <b>Show blanks</b> marks where hidden labels are.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('TBSA', 'Total body surface area: the percentage of skin burned (partial plus full thickness) or detached.')}, ${def('acantholysis', 'Loss of adhesion between keratinocytes, so they separate and round up; the hallmark of pemphigus.')} and ${def('latency', 'Time from starting a drug to the onset of the reaction; characteristic for each type of drug eruption.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="derm-must">
<div class="clinical-label">Final page</div>
<h2>Dermatology Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or a dermatology consult.</p>
<h3>The 24 highest-yield concepts</h3>
<h4>Structure and blistering</h4><ol class="p50" start="1"><li>Stratum corneum = bricks and mortar barrier.</li><li>Desmoglein 1 upper epidermis, desmoglein 3 lower epidermis and mucosa.</li><li>Pemphigus: intraepidermal, flaccid, mouth involved.</li><li>Pemphigoid: subepidermal, tense, elderly.</li><li>SSSS: toxin cleaves desmoglein 1; mucosa spared.</li><li>DIF on perilesional skin, never in formalin.</li></ol>
<h4>Wounds and burns</h4><ol class="p50" start="7"><li>Hemostasis → inflammation → proliferation → remodeling.</li><li>Macrophages orchestrate repair.</li><li>Vitamin C for collagen cross-linking.</li><li>Partial-thickness wounds heal from adnexa; full-thickness need edges or grafts.</li><li>Burn size counts partial + full thickness only.</li><li>Resuscitation is titrated to urine output.</li></ol>
<h4>Drug eruptions</h4><ol class="p50" start="13"><li>Latency identifies the reaction.</li><li>Morbilliform at 1–2 weeks: common, usually benign.</li><li>SJS/TEN: skin pain, mucosa, detachment; stop the drug.</li><li>DRESS: 2–8 weeks, eosinophilia, organ involvement.</li><li>HLA-B*15:02 carbamazepine; HLA-B*58:01 allopurinol.</li><li>SCORTEN predicts TEN mortality.</li></ol>
<h4>Pressure injury</h4><ol class="p50" start="19"><li>Pressure × time; shear, moisture and perfusion modify tolerance.</li><li>Muscle is injured before skin.</li><li>Stage by deepest visible tissue; no reverse staging.</li><li>Unstageable if the base is hidden.</li><li>Purple intact skin = deep tissue injury.</li><li>Stage 4 with exposed bone: think osteomyelitis.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Oral erosions and flaccid skin blisters in a 50-year-old:', opts: ['Bullous pemphigoid', 'Pemphigus vulgaris', 'SSSS', 'Dermatitis herpetiformis'], ans: 'b', exp: 'Desmoglein 3.' },
  { stem: 'Tense blisters in an 85-year-old with itchy plaques:', opts: ['Pemphigus vulgaris', 'Bullous pemphigoid', 'TEN', 'Porphyria'], ans: 'b', exp: 'Subepidermal.' },
  { stem: 'Rash, fever and eosinophilia 6 weeks after starting a drug:', opts: ['Urticaria', 'AGEP', 'DRESS', 'Fixed drug eruption'], ans: 'c', exp: 'Long latency.' },
  { stem: 'Skin pain and mucosal erosions 10 days after starting lamotrigine:', opts: ['Continue and observe', 'Stop the drug; assess for SJS/TEN', 'Add an antihistamine only', 'Switch to carbamazepine'], ans: 'b', exp: 'Red flags.' },
  { stem: 'Burn with blisters, moist base, painful:', opts: ['Superficial', 'Superficial partial thickness', 'Deep partial thickness', 'Full thickness'], ans: 'b', exp: 'Papillary dermis.' },
  { stem: 'Leg ulcer care: check before compression:', opts: ['Ankle–brachial index', 'Albumin', 'Wound culture', 'Vitamin D'], ans: 'a', exp: 'Exclude arterial disease.' },
  { stem: 'Pressure injury with exposed bone:', opts: ['Stage 2', 'Stage 3', 'Stage 4', 'Unstageable'], ans: 'c', exp: 'Bone, muscle or tendon visible.' },
  { stem: 'Purple intact skin over the sacrum after surgery:', opts: ['Stage 1', 'Deep tissue injury', 'Bruise only', 'Stage 2'], ans: 'b', exp: 'May evolve.' },
  { stem: 'Skin abscess, primary treatment:', opts: ['Oral antibiotics alone', 'Incision and drainage', 'Warm compresses only', 'IV vancomycin alone'], ans: 'b', exp: 'IDSA 2014.' },
  { stem: 'Specimen for direct immunofluorescence goes in:', opts: ['Formalin', 'Michel medium or saline', 'Alcohol', 'Glutaraldehyde'], ans: 'b', exp: 'Preserves antigens.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Where the skin splits predicts how the blister looks and which antibody causes it.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating a drug rash with antihistamines while the culprit drug continues.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Inspect the sacrum and heels of every immobile inpatient on admission.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="derm-sources"><div class="kicker">Sources</div><h2>Sources for the dermatology physiology guide</h2><div class="sourcebox"><ol>
${[REF.murrell, REF.gurtner, REF.isbi, REF.scorten, REF.kardaun, REF.edsberg, REF.stevens, TEXTS.bolognia, TEXTS.guyton].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Values are typical and vary between sources. DOIs were checked against PubMed.</p></section>`;

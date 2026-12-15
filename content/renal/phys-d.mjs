// Renal physiology, part D: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="renal-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#renal-must">must-know page</a>. Transplant, dialysis access, urinary diversions and drains are on the <a href="anatomy.html">nephrology anatomy explorer</a>; respiratory compensation is on the <a href="../pulm/physiology.html#pulm-co2">pulmonary page</a>.</p>
<div class="phys-organs"><a href="#renal-gfr">GFR<span>Autoregulation, RAAS</span></a><a href="#renal-nephron">Nephron<span>Segments, diuretics</span></a><a href="#renal-cc">Concentration<span>Countercurrent, ADH</span></a><a href="#renal-nawater">Sodium &amp; water<span>Hypo-/hypernatremia</span></a><a href="#renal-k">Potassium<span>Shifts, secretion</span></a><a href="#renal-acidbase">Acid–base<span>Anion gap, RTA</span></a><a href="#renal-mineral">Ca²⁺ &amp; phosphate<span>PTH, FGF23, CKD-MBD</span></a><a href="#renal-dialysis">Dialysis<span>HD, CRRT, PD</span></a><a href="#renal-must">Must-know page<span>Concepts, missed questions</span></a><a href="#renal-aki">AKI<span>Pre, intrinsic, post</span></a><a href="#renal-glom">Glomerular<span>Nephritic vs nephrotic</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a drug, disorder or complication on top of normal physiology.</li><li>An inline anion gap, Δ/Δ and Winters calculator sits in the acid–base section.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('filtration fraction', 'GFR divided by renal plasma flow; normally about 0.2. Rises when the efferent arteriole constricts.')}, ${def('effective arterial blood volume', 'The part of the ECF that perfuses tissues and is sensed by baroreceptors; it can be low even when total ECF is expanded (heart failure, cirrhosis).')} and ${def('titratable acid', 'Acid excreted bound to urinary buffers other than ammonia, mainly phosphate; measured by titrating urine back to plasma pH.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="renal-must">
<div class="clinical-label">Final page</div>
<h2>Renal Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards, a nephrology consult month or a night on call.</p>
<h3>The 32 highest-yield concepts</h3>
<h4>Filtration</h4><ol class="p50" start="1"><li>GFR is set by afferent (prostaglandins) and efferent (Ang II) tone.</li><li>NSAIDs constrict the afferent; ACE-I/ARB dilate the efferent.</li><li>TGF: more NaCl at the macula densa → afferent constriction; SGLT2 inhibitors use this.</li><li>Creatinine lags in AKI, depends on muscle and is partly secreted (trimethoprim blocks secretion).</li><li>Up to a 30% creatinine rise after starting ACE-I/ARB is expected; keep going if stable.</li></ol>
<h4>Tubules and diuretics</h4><ol class="p50" start="6"><li>Proximal tubule ≈ 65% of Na⁺, nearly all glucose, most HCO₃⁻ and phosphate.</li><li>TAL (NKCC2) ≈ 25%, water-tight, builds the gradient, reabsorbs Ca²⁺ and Mg²⁺.</li><li>DCT (NCC) ≈ 5%; thiazides retain Ca²⁺ and cause hyponatremia.</li><li>Collecting duct: ENaC → K⁺ and H⁺ secretion; ADH → AQP2.</li><li>Bartter = loop, Gitelman = thiazide (low Mg²⁺, low urine Ca²⁺), Liddle = ENaC on.</li><li>Loop resistance: delivery, rebound Na⁺ retention, distal hypertrophy.</li></ol>
<h4>Water and sodium</h4><ol class="p50" start="12"><li>[Na⁺] = water balance; total body Na⁺ = ECF volume.</li><li>Urine osmolality ≤ 100: ADH off. Urine Na⁺ ≤ 30: low effective volume.</li><li>SIADH: euvolemic, Uosm > 100, UNa > 30, after excluding hypothyroidism and adrenal insufficiency.</li><li>Correction limit about 10 mmol/L in 24 h and 8 in each later 24 h.</li><li>Urine volume = solute ÷ urine osmolality (beer potomania, tea and toast).</li><li>Nephrogenic DI: lithium, hypercalcemia, hypokalemia.</li></ol>
<h4>Potassium and acid–base</h4><ol class="p50" start="18"><li>98% of K⁺ is intracellular; insulin and β₂ shift it in.</li><li>K⁺ secretion needs aldosterone, distal Na⁺ and flow.</li><li>Low Mg²⁺ → refractory hypokalemia.</li><li>Calcium stabilizes the membrane; it does not lower K⁺.</li><li>Anion gap = Na⁺ − Cl⁻ − HCO₃⁻; add 2.5 per g/dL albumin below 4.</li><li>Winters: PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2.</li><li>Δ/Δ &lt; 1 hidden non-gap acidosis; &gt; 2 hidden alkalosis.</li><li>Distal RTA: urine pH &gt; 5.5, low K⁺, stones. Type 4: high K⁺.</li><li>Alkalosis is maintained by volume, Cl⁻ and K⁺ depletion.</li></ol>
<h4>Minerals and dialysis</h4><ol class="p50" start="27"><li>PTH: Ca²⁺ up, phosphate down, calcitriol up.</li><li>FGF23 rises first in CKD; calcitriol falls; PTH rises.</li><li>Hypercalcemia workup starts with PTH.</li><li>Diffusion clears small solutes; convection clears middle molecules.</li><li>Intradialytic hypotension: UF rate exceeds plasma refill.</li><li>Small, water-soluble, unbound drugs (lithium, metformin, salicylate, toxic alcohols) are dialyzable.</li></ol>
<h3>One-page summary tables</h3>
<div class="grid2">
<div class="card"><h4>RTAs</h4><div class="tablewrap"><table><thead><tr><th>Type</th><th>K⁺</th><th>Urine pH in acidosis</th><th>Clue</th></tr></thead><tbody><tr><td>1 (distal)</td><td>↓</td><td>&gt; 5.5</td><td>Stones, Sjögren</td></tr><tr><td>2 (proximal)</td><td>↓</td><td>&lt; 5.5 once below threshold</td><td>Fanconi, myeloma</td></tr><tr><td>4 (hypoaldo)</td><td>↑</td><td>Often &lt; 5.5</td><td>Diabetic CKD, drugs</td></tr></tbody></table></div></div>
<div class="card"><h4>Diuretic signatures</h4><div class="tablewrap"><table><thead><tr><th>Class</th><th>K⁺</th><th>Urine Ca²⁺</th><th>Acid–base</th></tr></thead><tbody><tr><td>Loop</td><td>↓</td><td>↑</td><td>Alkalosis</td></tr><tr><td>Thiazide</td><td>↓</td><td>↓</td><td>Alkalosis</td></tr><tr><td>ENaC blocker / MRA</td><td>↑</td><td>-</td><td>Mild acidosis</td></tr><tr><td>Acetazolamide</td><td>↓</td><td>-</td><td>Non-gap acidosis</td></tr></tbody></table></div></div>
</div>
${quiz('Most commonly missed board questions', [
  { stem: 'Which combination most raises AKI risk in an older adult?', opts: ['ACE-I + statin', 'NSAID + ACE-I + diuretic', 'Thiazide + calcium channel blocker', 'Metformin + SGLT2 inhibitor'], ans: 'b', exp: 'Afferent constriction, efferent dilation and volume loss together ("triple whammy").' },
  { stem: 'Hypokalemic alkalosis, normal BP and low urine Cl⁻:', opts: ['Gitelman', 'Surreptitious vomiting', 'Diuretic abuse', 'Liddle'], ans: 'b', exp: 'Vomiting causes Cl⁻ depletion with low urine Cl⁻; diuretics and tubulopathies have high urine Cl⁻.' },
  { stem: 'A patient with Na⁺ 112 rises to 124 in 24 hours. The main concern is:', opts: ['Cerebral edema', 'Osmotic demyelination', 'Hyperkalemia', 'Pulmonary edema'], ans: 'b', exp: 'A 12 mmol/L rise exceeds the recommended limit for chronic hyponatremia.' },
  { stem: 'Hyperkalemia with non-gap acidosis in a diabetic with eGFR 45:', opts: ['Distal RTA', 'Type 4 RTA', 'Proximal RTA', 'Lactic acidosis'], ans: 'b', exp: 'Hyporeninemic hypoaldosteronism.' },
  { stem: 'Which diuretic lowers urinary calcium?', opts: ['Furosemide', 'Hydrochlorothiazide', 'Acetazolamide', 'Mannitol'], ans: 'b', exp: 'Thiazides enhance distal Ca²⁺ reabsorption.' },
  { stem: 'Glucosuria with normal blood glucose, hypophosphatemia and non-gap acidosis on tenofovir suggests:', opts: ['Diabetes', 'Fanconi syndrome', 'Distal RTA', 'Gitelman'], ans: 'b', exp: 'Generalized proximal tubule dysfunction.' },
  { stem: 'The first mineral abnormality in early CKD is usually:', opts: ['High phosphate', 'High FGF23', 'Low calcium', 'Low PTH'], ans: 'b', exp: 'FGF23 rises before phosphate does.' },
  { stem: 'Polyuria with urine osmolality 600 mOsm/kg in a patient with glucose 450 mg/dL is:', opts: ['Central DI', 'Osmotic diuresis', 'Primary polydipsia', 'Nephrogenic DI'], ans: 'b', exp: 'Glucose in the tubule carries water with it; urine is not dilute.' },
  { stem: 'Why does SGLT2 inhibition lower intraglomerular pressure?', opts: ['Efferent dilation', 'TGF-mediated afferent constriction', 'Lower BP alone', 'Reduced renin'], ans: 'b', exp: 'More NaCl reaches the macula densa.' },
  { stem: 'Which is NOT effectively removed by hemodialysis?', opts: ['Lithium', 'Metformin', 'Digoxin', 'Methanol'], ans: 'c', exp: 'Digoxin has a very large volume of distribution.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>For any electrolyte question, ask: real or artifact, shift or balance, and is the kidney responding appropriately?</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Reading a creatinine in AKI as a GFR: it is a lagging, muscle-dependent marker.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Name the mechanism on rounds: "hyperkalemic because trimethoprim is acting like amiloride on top of the ACE inhibitor".</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="renal-sources"><div class="kicker">Sources</div><h2>Sources for the renal physiology guide</h2><div class="sourcebox"><ol>
${[REF.kdigo24, REF.kellum, REF.kdigogn, REF.mbd, REF.spasovski, REF.adrogue, REF.palmer, REF.credence, REF.dapa, REF.crabtree, REF.lok, TEXTS.brenner, TEXTS.rose, TEXTS.boron, TEXTS.guyton].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Values such as percentages of filtered load, osmolalities and correction factors are typical textbook values and vary between sources and patients. DOIs were checked against PubMed.</p></section>`;

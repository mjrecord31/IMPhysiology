// Renal physiology, part B: sodium vs water, potassium, acid–base (with anion gap calculator).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, tube, xm, sumBox, stepBox } from './phys-a.mjs';

// ======================= 4. Sodium vs water =======================
function naFig() {
  const P = 'fs', OVK = 'siadh hf hypov thz polyd dihyp';
  let s = text(170, 34, 'Osmoregulation', 'sh') + text(470, 34, 'Volume regulation', 'sh');
  const col = (x, rows, sIds) => rows.map((r, i) => g({ 'data-s': sIds[i] }, box(x - 125, 50 + i * 72, 250, 46, r, 'box', 'ss'))).join('') +
    [0, 1, 2].map(i => arr(x, 96 + i * 72, x, 120 + i * 72, P)).join('');
  s += col(170, [['Osmoreceptors (hypothalamus)', 'sense small rises in plasma osmolality'], ['ADH release + thirst'], ['V2 → AQP2: water reabsorbed', 'urine concentrated'], ['Controls [Na⁺]', '= water balance']], ['1', '2', '2', '1 2']);
  s += col(470, [['Baroreceptors, macula densa, atria', 'sense effective circulating volume'], ['RAAS + sympathetic ↑ · ANP/BNP ↓'], ['Na⁺ reabsorption ↑', 'urine Na⁺ falls'], ['Controls ECF volume', '= total body Na⁺']], ['3', '4', '4', '3 4']);
  s += g({ 'data-s': '5' }, `<path d="M345 74 C320 74 316 142 297 142" fill="none" style="stroke:var(--c-acid)" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#${P}-acid)"/>`);
  s += stepBox('5', OVK, 352, 'Non-osmotic ADH: a big enough fall in effective volume overrides low osmolality', 'volume wins over tonicity → hyponatremia in hypovolemia, HF and cirrhosis');
  s += sumBox('siadh', 352, 'SIADH: ADH on without osmotic or volume stimulus', 'euvolemic · Uosm > 100 · UNa > 30 mmol/L · low uric acid and BUN');
  s += sumBox('hf', 352, 'Heart failure / cirrhosis: low effective volume, high total Na⁺', 'edema + hyponatremia · UNa low (off diuretics) · RAAS and ADH both on');
  s += sumBox('hypov', 352, 'True hypovolemia (GI loss, sweat)', 'UNa < 30 mmol/L · saline turns off ADH → watch for rapid correction');
  s += sumBox('thz', 352, 'Thiazide-associated hyponatremia', 'impaired DCT dilution + volume loss + ADH · UNa often high · may recur on rechallenge');
  s += sumBox('polyd', 352, 'Primary polydipsia or low solute intake', 'ADH suppressed · Uosm < 100 · intake exceeds excretion capacity');
  s += sumBox('dihyp', 352, 'Hypernatremia: water loss without access to water', 'thirst is the main defense · elderly, intubated, impaired consciousness, DI');
  s += g({ 'data-ov': 'siadh' }, xm(170, 145, 9) + text(300, 168, 'unsuppressed', 'ss acid', 'middle'));
  s += g({ 'data-ov': 'hf hypov' }, `<path d="M345 74 C320 74 316 142 297 142" fill="none" style="stroke:var(--c-acid)" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#${P}-acid)"/>`);
  return pfig({
    id: 'pf-na', prefix: P, title: 'Sodium concentration vs sodium content: two control systems', tag: 'Stepwise · disorder overlays', w: 640, h: 410,
    label: 'Osmoregulation and volume regulation pathways', desc: 'Two parallel pathways: osmoreceptors driving ADH and thirst to control water balance and plasma sodium concentration, and volume sensors driving the renin–angiotensin system and sympathetic activity to control sodium excretion and extracellular volume, with a crossover arrow showing non-osmotic ADH release, and overlays for SIADH, heart failure or cirrhosis, hypovolemia, thiazides, primary polydipsia and hypernatremia.',
    svg: s,
    steps: [
      ['Osmoreceptors', 'Hypothalamic osmoreceptors respond to small changes in effective plasma osmolality (tonicity), which is set mostly by Na⁺ and its anions.'],
      ['ADH and thirst', 'ADH makes the collecting duct water-permeable; thirst adds water intake. Together they keep plasma Na⁺ in a narrow range by adjusting water, not sodium.'],
      ['Volume sensors', 'Carotid and aortic baroreceptors, the afferent arteriole and macula densa, and atrial stretch receptors sense effective circulating volume, not tonicity.'],
      ['Sodium effectors', 'Low effective volume activates the RAAS and sympathetic system and suppresses natriuretic peptides; the kidney retains Na⁺ and urine Na⁺ falls. Total body Na⁺ sets ECF volume.'],
      ['When volume wins', 'A large enough fall in effective volume stimulates ADH regardless of osmolality. Water is then retained despite hypotonicity: the mechanism of hyponatremia in hypovolemia, heart failure and cirrhosis.']
    ],
    overlays: [
      ['siadh', 'SIADH', 'ADH is released without an osmotic or volume reason. Mild volume expansion raises urine Na⁺ (pressure natriuresis) and lowers uric acid and BUN. Fluid restriction works if the urine is not too concentrated; 0.9% saline can worsen hyponatremia when urine osmolality is high.'],
      ['hf', 'HF / cirrhosis', 'Total body Na⁺ and water are increased but arterial filling is low, so RAAS and ADH are activated. The degree of hyponatremia tracks neurohormonal activation and prognosis.'],
      ['hypov', 'Hypovolemia', 'GI or skin losses with water replacement. Once volume is restored, ADH switches off and a brisk water diuresis can correct Na⁺ too fast.'],
      ['thz', 'Thiazide', 'Thiazides block NCC, impairing maximal urine dilution, cause mild volume and K⁺ loss, and in susceptible (often older, low-weight) patients, inappropriate water retention.'],
      ['polyd', 'Polydipsia / low solute', 'ADH is suppressed and urine is maximally dilute, but excretion is limited by solute intake. Beer potomania and tea-and-toast diets cause hyponatremia at modest volumes.'],
      ['dihyp', 'Hypernatremia', 'Always a water problem: loss of free water (insensible, osmotic diuresis, DI, GI) without intake. Thirst prevents it in anyone alert with access to water.']
    ],
    cap: '<b>Overview.</b> Plasma Na⁺ concentration reflects water balance; total body Na⁺ reflects ECF volume. Step through both systems, then overlay a disorder.'
  });
}

export const na = () => section({
  id: 'renal-nawater', label: 'Section 4', title: 'Sodium and water balance: hyponatremia and hypernatremia physiology',
  t30: [
    'Plasma [Na⁺] reflects water balance (ADH, thirst); total body Na⁺ sets ECF volume (RAAS, ANP, sympathetic).',
    'Hyponatremia almost always needs ADH activity or a low-solute, high-water intake.',
    'Three questions: plasma osmolality, urine osmolality (≤ 100 means ADH off), urine Na⁺ (≤ 30 suggests low effective volume).',
    'Correct slowly: guidelines advise ≤ 10 mmol/L in the first 24 h and ≤ 8 mmol/L in each later 24 h.',
    'Hypernatremia is a free-water deficit plus failure of thirst or water access.'
  ],
  body: '<div class="grid2">' + card('Hyponatremia: three questions', ul([
    '<b>Plasma osmolality.</b> Normal or high with hyperglycemia (translocational), mannitol or contrast; pseudohyponatremia with severe hyperlipidemia or paraproteins on indirect assays.',
    '<b>Urine osmolality.</b> ≤ 100 mOsm/kg: ADH suppressed (polydipsia, low solute). Above that: ADH active.',
    '<b>Urine Na⁺.</b> ≤ 30 mmol/L: low effective volume (GI losses, HF, cirrhosis). Above 30: SIADH, diuretics, adrenal insufficiency, salt wasting.',
    'Check TSH and an early-morning cortisol before calling it SIADH; glucocorticoid deficiency raises ADH.'
  ]) + '<p class="note">Thresholds as in the European guideline (Spasovski 2014).</p>') +
    card('Useful arithmetic', '<div class="formula">Measured Posm ≈ 2 × Na⁺ + glucose/18 + BUN/2.8 (mg/dL units)<br>Δ[Na⁺] per 1 L infusate ≈ (infusate Na⁺ − serum Na⁺) / (TBW + 1)<br>TBW ≈ 0.6 × weight (men), 0.5 × weight (women); lower in older adults<br>(U<sub>Na</sub> + U<sub>K</sub>) / P<sub>Na</sub> &gt; 1 → fluid restriction alone will not raise Na⁺</div><p class="note">The infusate formula (Adrogué–Madias) ignores ongoing urine losses: a water diuresis after the ADH stimulus resolves can correct Na⁺ much faster than predicted.</p>') + '</div>',
  figs: [naFig()],
  wrong: [
    ['ADH suppressed when Posm low', 'SIADH', 'Inappropriate ADH (tumors, CNS, lung, drugs, pain, nausea)', 'Euvolemic hyponatremia, Uosm > 100, UNa > 30', 'Low uric acid, low BUN'],
    ['ADH follows tonicity', 'Hypovolemic hyponatremia', 'Non-osmotic ADH from volume loss', 'UNa low (unless renal loss), orthostasis', 'Risk of overcorrection after saline'],
    ['Normal effective arterial volume', 'HF and cirrhosis', 'Low arterial filling → RAAS + ADH', 'Edema, hyponatremia, low UNa off diuretics', 'Hyponatremia is a marker of severity'],
    ['Cortisol suppresses ADH', 'Adrenal insufficiency', 'Glucocorticoid deficiency → ADH ↑; aldosterone deficiency (primary) → Na⁺ loss, K⁺ ↑', 'Hyponatremia ± hyperkalemia, hypotension', 'Mimics SIADH: check cortisol'],
    ['Slow adaptation of brain osmolytes', 'Osmotic demyelination', 'Correction too fast after chronic hyponatremia', 'Dysarthria, dysphagia, quadriparesis days later', 'Highest risk: Na⁺ ≤ 105, alcohol use, malnutrition, hypokalemia, liver disease']
  ],
  boxes: {
    pearl: ['In chronic hyponatremia the brain has exported osmolytes; that is why symptoms are milder and why fast correction is dangerous.', 'Hyperglycemia lowers Na⁺ by drawing water out of cells: correct by roughly 1.6–2.4 mmol/L per 100 mg/dL glucose above normal.'],
    pit: ['Giving 0.9% saline to SIADH with urine osmolality above about 500 mOsm/kg: the Na⁺ is excreted in concentrated urine and the water is kept, so Na⁺ falls.'],
    hy: ['Severe symptoms (seizure, coma) need hypertonic saline boluses regardless of chronicity; the speed limit applies to the overall daily rise.']
  },
  case: { title: 'Confusion after a marathon', stem: 'A 35-year-old drinks water at every station of a marathon and is confused at the finish. Na⁺ 121 mmol/L, weight up 2 kg.', qa: [
    ['Why is Na⁺ low?', 'Excess water intake plus non-osmotic ADH (exercise, nausea, pain) and reduced renal water excretion.'],
    ['What is the physiological fix?', 'Hypertonic saline for symptoms: it raises plasma tonicity and draws water out of swollen brain cells. The hyponatremia is acute, so rapid correction is safer than in chronic cases.']
  ] },
  quiz: { title: 'Sodium and water quiz', qs: [
    { stem: 'A euvolemic patient has Na⁺ 124, Posm 258, urine osmolality 480 mOsm/kg and urine Na⁺ 60 mmol/L. TSH and cortisol are normal. Most likely:', opts: ['Primary polydipsia', 'SIADH', 'Hypovolemia', 'Pseudohyponatremia'], ans: 'b', exp: 'Hypotonic hyponatremia with concentrated urine, high urine Na⁺ and euvolemia is SIADH once thyroid and adrenal causes are excluded.' },
    { stem: 'Urine osmolality 60 mOsm/kg in a hyponatremic patient means:', opts: ['ADH is suppressed', 'SIADH', 'Adrenal insufficiency', 'Diuretic use'], ans: 'a', exp: 'Maximally dilute urine means the kidney is excreting water; consider high intake or low solute.' },
    { stem: 'A 70-kg man with Na⁺ 118 receives 1 L of 3% saline (Na⁺ 513 mmol/L). The predicted rise in serum Na⁺ is about:', opts: ['2 mmol/L', '9 mmol/L', '15 mmol/L', '25 mmol/L'], ans: 'b', exp: 'TBW = 0.6 × 70 = 42 L. (513 − 118)/(42 + 1) ≈ 9 mmol/L, before urine losses.' },
    { stem: 'Which patient is at highest risk of osmotic demyelination with correction?', opts: ['Acute hyponatremia after a marathon', 'Chronic Na⁺ 104 with alcohol use disorder and hypokalemia', 'Hyperglycemia-associated low Na⁺', 'Postoperative Na⁺ 131'], ans: 'b', exp: 'Severe chronic hyponatremia with alcohol use, malnutrition, hypokalemia or liver disease carries the highest risk.' },
    { stem: 'Hypernatremia in an alert adult with free water access suggests:', opts: ['Impaired thirst or a hypothalamic lesion', 'SIADH', 'Thiazide use', 'Heart failure'], ans: 'a', exp: 'Thirst normally prevents hypernatremia; its absence points to hypothalamic disease (adipsia) or inability to drink.' }
  ] },
  sources: [REF.spasovski, REF.adrogue, TEXTS.rose]
});

// ======================= 5. Potassium =======================
function kFig() {
  const P = 'fp', OVK = 'drugs dka lysis mg diur';
  let s = text(160, 34, 'Internal balance (shift)', 'sh') + text(480, 34, 'External balance (kidney)', 'sh');
  s += `<rect x="20" y="48" width="290" height="300" rx="12" class="lum"/>` + `<circle cx="160" cy="208" r="104" class="tis" fill-opacity=".7"/>`;
  s += text(160, 196, 'Cell', 'sh') + text(160, 214, 'K⁺ ≈ 140 mmol/L', 'sl') + text(160, 230, '≈ 98% of body K⁺', 'ss');
  s += text(40, 72, 'ECF K⁺ ≈ 4 mmol/L', 'sl', 'start');
  s += g({ 'data-s': '1 2' }, `<circle cx="264" cy="208" r="13" class="horm" fill-opacity=".85"/>` + text(264, 186, 'Na⁺/K⁺-ATPase', 'ss'));
  s += g({ 'data-s': '2' }, arr(298, 196, 268, 204, P, 'horm') + text(160, 290, 'insulin, β₂-agonists, alkalosis', 'ss horm') + text(160, 306, 'drive K⁺ into cells', 'ss horm'));
  // collecting duct principal cell
  s += `<rect x="334" y="48" width="60" height="300" rx="8" class="lum"/>` + text(364, 66, 'Lumen', 'ss') + text(364, 200, '−', 'sh');
  s += `<rect x="404" y="90" width="140" height="220" rx="10" class="tis" fill-opacity=".7"/>` + text(474, 110, 'Principal cell', 'sl');
  s += `<rect x="554" y="48" width="66" height="300" rx="8" class="art" fill-opacity=".12" style="stroke:none"/>` + text(587, 66, 'Blood', 'ss');
  s += g({ 'data-s': '3 4' }, text(474, 336, 'most filtered K⁺ already', 'ss') + text(474, 350, 'reabsorbed upstream', 'ss'));
  s += g({ 'data-s': '4 5' }, `<circle cx="404" cy="150" r="9" class="base"/>` + arr(368, 150, 392, 150, P, 'base') + text(420, 154, 'ENaC Na⁺', 'ss', 'start'));
  s += g({ 'data-s': '4 5' }, `<circle cx="404" cy="250" r="9" class="horm"/>` + arr(398, 250, 372, 250, P, 'horm') + text(420, 254, 'ROMK K⁺', 'ss', 'start'));
  s += g({ 'data-s': '4' }, `<circle cx="544" cy="200" r="9" class="horm"/>` + text(587, 226, 'Na⁺/K⁺', 'ss'));
  s += g({ 'data-s': '5' }, text(474, 190, 'aldosterone ↑', 'sl horm') + text(474, 206, 'distal Na⁺ and flow ↑', 'ss horm'));
  s += stepBox('3', OVK, 360, 'Most filtered K⁺ is reabsorbed in the proximal tubule and loop', 'urinary K⁺ is regulated by secretion in the connecting tubule and collecting duct');
  s += sumBox('drugs', 360, 'Drugs: ACE-I/ARB, MRA, amiloride, trimethoprim, heparin, NSAIDs, CNIs', 'less aldosterone action or ENaC block → less K⁺ secretion → hyperkalemia');
  s += g({ 'data-ov': 'drugs' }, xm(404, 150, 9));
  s += sumBox('dka', 360, 'Insulin deficiency and hyperosmolality (DKA, HHS)', 'K⁺ shifts out: serum K⁺ normal or high while total body K⁺ is depleted');
  s += g({ 'data-ov': 'dka' }, arr(250, 150, 296, 120, P, 'acid') + xm(264, 208, 9));
  s += sumBox('lysis', 360, 'Cell breakdown: rhabdomyolysis, tumor lysis, hemolysis', 'intracellular K⁺ released, often with AKI that limits excretion');
  s += g({ 'data-ov': 'lysis' }, `<circle cx="160" cy="208" r="104" class="ovfill"/>`);
  s += sumBox('mg', 360, 'Hypomagnesemia', 'ROMK disinhibited → K⁺ wasting; hypokalemia resists repletion until Mg²⁺ corrected');
  s += g({ 'data-ov': 'mg' }, `<circle cx="404" cy="250" r="16" class="ovfill"/>`);
  s += sumBox('diur', 360, 'Loop and thiazide diuretics', 'more distal Na⁺ and flow + secondary aldosterone → K⁺ wasting and alkalosis');
  s += g({ 'data-ov': 'diur' }, arr(398, 250, 352, 250, P, 'acid') + `<circle cx="404" cy="150" r="16" class="ovfill"/>`);
  return pfig({
    id: 'pf-k', prefix: P, title: 'Potassium: internal shifts and renal secretion', tag: 'Stepwise · cause overlays', w: 640, h: 420,
    label: 'Potassium distribution between cells and ECF and collecting duct secretion', desc: 'A cell with high intracellular potassium and the sodium–potassium pump, and a collecting duct principal cell with ENaC sodium entry from a lumen-negative tubule, ROMK potassium secretion and basolateral sodium–potassium pump, with overlays for drugs causing hyperkalemia, insulin deficiency, cell lysis, hypomagnesemia and diuretics.',
    svg: s,
    steps: [
      ['Where K⁺ lives', 'About 98% of body K⁺ is intracellular, maintained by the Na⁺/K⁺-ATPase. Small shifts across cell membranes change plasma K⁺ quickly.'],
      ['Shifting K⁺ into cells', 'Insulin and β₂-adrenergic stimulation activate the pump (the basis of insulin–glucose and salbutamol therapy for hyperkalemia). Alkalosis drives K⁺ in, mineral acidosis drives it out; hyperosmolality drags K⁺ out with water.'],
      ['Filtered K⁺ is mostly reabsorbed', 'The proximal tubule and thick ascending limb reabsorb most filtered K⁺. Daily K⁺ balance is set by how much the distal nephron secretes.'],
      ['Principal-cell secretion', 'ENaC Na⁺ entry makes the lumen negative, pulling K⁺ out through ROMK (and flow-activated BK channels). The basolateral pump loads the cell with K⁺.'],
      ['Aldosterone, Na⁺ delivery and flow', 'Aldosterone increases ENaC, ROMK and pump activity. K⁺ secretion also needs distal Na⁺ delivery and tubular flow: why volume depletion with low distal flow limits K⁺ excretion, and why diuretics cause hypokalemia.']
    ],
    overlays: [
      ['drugs', 'Hyperkalemia drugs', 'ACE-I/ARB and heparin lower aldosterone; MRAs block its receptor; amiloride, triamterene and trimethoprim block ENaC; NSAIDs and calcineurin inhibitors suppress renin or ENaC. Combinations in CKD are the commonest scenario.'],
      ['dka', 'Insulin deficiency', 'In DKA, insulin lack and hyperosmolality shift K⁺ out of cells while osmotic diuresis wastes it in urine. Serum K⁺ falls quickly with insulin: replace K⁺ before or with insulin when it is low-normal.'],
      ['lysis', 'Cell lysis', 'Rhabdomyolysis, tumor lysis and hemolysis release K⁺ together with phosphate and urate. Pseudohyperkalemia (hemolyzed sample, thrombocytosis, leukocytosis, fist clenching) is a lab artifact: ECG normal.'],
      ['mg', 'Low Mg²⁺', 'Intracellular Mg²⁺ normally blocks outward K⁺ flow through ROMK; when it is low, K⁺ secretion increases.'],
      ['diur', 'Diuretics', 'Loop and thiazide diuretics raise distal Na⁺ delivery and flow and activate the RAAS through volume loss, so K⁺ and H⁺ secretion increase (hypokalemic metabolic alkalosis).']
    ],
    cap: '<b>Overview.</b> Plasma K⁺ is a balance of shifts between cells and ECF (minutes) and renal excretion (hours to days). Step through both, then overlay a cause.'
  });
}

export const k = () => section({
  id: 'renal-k', label: 'Section 5', title: 'Potassium handling: shifts and renal secretion',
  t30: [
    'About 98% of body K⁺ is intracellular; insulin, β₂-stimulation and alkalosis shift K⁺ into cells.',
    'Urinary K⁺ is set by secretion in the connecting tubule and collecting duct.',
    'Secretion needs aldosterone, distal Na⁺ delivery and tubular flow.',
    'Hyperkalemia usually combines reduced GFR with a drug that blocks aldosterone or ENaC.',
    'Hypokalemia: GI or renal loss (diuretics, mineralocorticoid excess, low Mg²⁺) or shift (insulin, β-agonists).'
  ],
  body: '<div class="grid2">' + card('Approach to a K⁺ disorder', ul([
    'Is it real? Hemolysis, thrombocytosis, leukocytosis or a tight tourniquet cause pseudohyperkalemia.',
    'Is it a shift? Insulin, acid–base, β-agonists or blockers, hyperosmolality, cell lysis.',
    'If not, is the kidney appropriate? In hypokalemia, urine K⁺ below about 20 mmol/day (or a low spot K⁺:creatinine ratio) means extrarenal loss.',
    'Renal K⁺ wasting plus hypertension → mineralocorticoid excess; plus normal or low BP → diuretics, vomiting, Bartter/Gitelman, low Mg²⁺.'
  ])) + card('ECG and membrane physiology', ul([
    'Hyperkalemia depolarizes the resting membrane, inactivating Na⁺ channels: peaked T waves, then PR and QRS prolongation, sine wave, arrest. ECG changes correlate poorly with the exact level.',
    'Calcium raises the threshold potential and stabilizes the membrane within minutes but does not lower K⁺.',
    'Hypokalemia hyperpolarizes the membrane and prolongs repolarization: U waves, arrhythmias (worse with digoxin), weakness and ileus.'
  ])) + '</div>',
  figs: [kFig()],
  wrong: [
    ['Aldosterone-driven K⁺ secretion', 'Type 4 RTA (hyporeninemic hypoaldosteronism)', 'Low renin and aldosterone (diabetes, CKD, NSAIDs, CNIs)', 'Hyperkalemia, mild non-gap acidosis', 'Common in diabetic CKD'],
    ['Pump keeps K⁺ in cells', 'DKA', 'Insulin deficiency, hyperosmolality', 'High or normal K⁺ with total body depletion', 'Hold insulin if K⁺ is below about 3.3'],
    ['Distal Na⁺ delivery balanced', 'Diuretic hypokalemia', 'More distal Na⁺ and flow, high aldosterone', 'Hypokalemic alkalosis', 'Add K⁺ or a K⁺-sparing drug'],
    ['Mg²⁺ blocks ROMK', 'Hypomagnesemia', 'Unblocked ROMK → K⁺ wasting', 'Refractory hypokalemia, hypocalcemia', 'Replace Mg²⁺ first'],
    ['Low K⁺ excretion at low flow', 'Hyperkalemia in oliguric AKI', 'Low GFR and distal flow', 'K⁺ rises daily', 'Dialysis when refractory']
  ],
  boxes: {
    pearl: ['Periodic paralysis (thyrotoxic or familial) is a shift disorder: total body K⁺ is normal, so rebound hyperkalemia follows aggressive repletion.', 'Fludrocortisone treats hyperkalemia from aldosterone deficiency.'],
    pit: ['Trimethoprim acts like amiloride on ENaC: hyperkalemia in older patients or high doses (Pneumocystis treatment) even with normal kidneys.'],
    hy: ['Calcium protects the heart; insulin and β₂-agonists buy hours; only the kidney, the gut (binders) or dialysis remove K⁺.']
  },
  case: { title: 'Weakness on a new antibiotic', stem: 'An 80-year-old with eGFR 40 on lisinopril starts trimethoprim–sulfamethoxazole for a UTI. Three days later K⁺ is 6.8 mmol/L with peaked T waves.', qa: [
    ['Why did K⁺ rise?', 'Trimethoprim blocks ENaC (like amiloride), removing the lumen-negative voltage for K⁺ secretion, on top of ACE-I–reduced aldosterone and reduced GFR.'],
    ['What is the first step and why?', 'IV calcium to stabilize the cardiac membrane, then insulin with glucose (and a β₂-agonist) to shift K⁺, then removal; stop the drugs.']
  ] },
  quiz: { title: 'Potassium quiz', qs: [
    { stem: 'Which shifts K⁺ into cells?', opts: ['Hyperosmolality', 'Insulin', 'β-blockers', 'Mineral acidosis'], ans: 'b', exp: 'Insulin stimulates the Na⁺/K⁺-ATPase; the others shift K⁺ out or block uptake.' },
    { stem: 'Hypokalemia with hypertension and low renin suggests:', opts: ['Vomiting', 'Gitelman syndrome', 'Primary aldosteronism', 'Diuretic use'], ans: 'c', exp: 'Mineralocorticoid excess raises BP and suppresses renin.' },
    { stem: 'Why does calcium help in hyperkalemia?', opts: ['It lowers serum K⁺', 'It antagonizes membrane effects on the heart', 'It increases K⁺ excretion', 'It shifts K⁺ into cells'], ans: 'b', exp: 'Calcium stabilizes the myocardial membrane without changing K⁺.' },
    { stem: 'Hyperkalemia with a normal ECG, platelets 1,200 × 10⁹/L and normal plasma K⁺ on a heparinized sample is:', opts: ['Type 4 RTA', 'Pseudohyperkalemia', 'Tumor lysis', 'Adrenal insufficiency'], ans: 'b', exp: 'Platelets release K⁺ during clotting in serum tubes.' },
    { stem: 'Which drug blocks ENaC and can cause hyperkalemia?', opts: ['Hydrochlorothiazide', 'Trimethoprim', 'Furosemide', 'Acetazolamide'], ans: 'b', exp: 'Trimethoprim structurally resembles amiloride.' }
  ] },
  sources: [REF.palmer, TEXTS.rose, TEXTS.brenner]
});

// ======================= 6. Acid–base =======================
function abFig() {
  const P = 'fa', OVK = 'rta1 rta2 rta4 ckd alk';
  let s = '';
  s += `<rect x="20" y="40" width="600" height="64" rx="10" class="lum"/>` + text(30, 58, 'Tubular lumen', 'ss', 'start');
  s += `<rect x="20" y="300" width="600" height="40" rx="10" class="art" fill-opacity=".12" style="stroke:none"/>` + text(30, 326, 'Blood', 'ss', 'start');
  s += `<rect x="60" y="112" width="240" height="180" rx="12" class="tis" fill-opacity=".7"/>` + text(180, 132, 'Proximal tubule cell', 'sl');
  s += `<rect x="350" y="112" width="240" height="180" rx="12" class="tis" fill-opacity=".7"/>` + text(470, 132, 'α-intercalated cell', 'sl');
  s += g({ 'data-s': '1' }, `<circle cx="120" cy="112" r="9" class="base"/>` + arr(120, 104, 120, 80, P, 'acid') + text(132, 84, 'H⁺ (NHE3)', 'ss', 'start') + text(215, 62, 'H⁺ + HCO₃⁻ → CO₂ + H₂O', 'ss') + text(180, 170, 'CO₂ + H₂O → H⁺ + HCO₃⁻', 'ss'));
  s += g({ 'data-s': '1 2' }, `<circle cx="180" cy="292" r="9" class="base"/>` + arr(180, 284, 180, 318, P, 'base') + text(194, 322, 'HCO₃⁻ to blood', 'ss base', 'start'));
  s += g({ 'data-s': '2' }, text(180, 212, 'glutamine → 2 NH₄⁺ + 2 HCO₃⁻', 'ss horm') + text(180, 228, '(ammoniagenesis)', 'ss'));
  s += g({ 'data-s': '3' }, `<circle cx="440" cy="112" r="9" class="acid"/>` + arr(440, 104, 440, 80, P, 'acid') + text(432, 84, 'H⁺-ATPase', 'ss', 'end') + text(470, 180, 'H⁺ + HCO₃⁻ formed', 'ss'));
  s += g({ 'data-s': '3' }, `<circle cx="470" cy="292" r="9" class="base"/>` + arr(470, 284, 470, 318, P, 'base') + text(484, 322, 'HCO₃⁻ (AE1)', 'ss base', 'start'));
  s += g({ 'data-s': '4 5' }, text(510, 62, 'NH₃ + H⁺ → NH₄⁺', 'ss horm') + text(510, 78, 'HPO₄²⁻ + H⁺ → H₂PO₄⁻', 'ss horm'));
  s += stepBox('5', OVK, 350, 'Net acid excretion = NH₄⁺ + titratable acid − urinary HCO₃⁻', 'about 1 mmol/kg/day of acid; NH₄⁺ is the adjustable part');
  s += g({ 'data-ov': 'rta1' }, xm(440, 112, 9) + text(470, 252, 'urine pH stays > 5.5', 'ss acid'));
  s += sumBox('rta1', 350, 'Distal (type 1) RTA: H⁺ secretion fails', 'urine pH > 5.5, hypokalemia, stones and nephrocalcinosis; low NH₄⁺');
  s += g({ 'data-ov': 'rta2' }, xm(120, 112, 9) + text(180, 252, 'HCO₃⁻ spills into urine', 'ss acid'));
  s += sumBox('rta2', 350, 'Proximal (type 2) RTA: HCO₃⁻ reclamation fails', 'self-limited at a lower HCO₃⁻; urine pH < 5.5 once below threshold; often Fanconi');
  s += g({ 'data-ov': 'rta4' }, text(180, 252, 'NH₄⁺ production ↓ (high K⁺)', 'ss acid') + text(470, 252, 'aldosterone effect ↓', 'ss acid'));
  s += sumBox('rta4', 350, 'Type 4 RTA: hypoaldosteronism or resistance', 'hyperkalemia suppresses ammoniagenesis; urine pH can be < 5.5; mild acidosis');
  s += g({ 'data-ov': 'ckd' }, `<rect x="60" y="112" width="240" height="180" rx="12" class="ovfill"/>` + text(180, 252, 'fewer nephrons → NH₄⁺ ↓', 'ss acid'));
  s += sumBox('ckd', 350, 'CKD: acid retention', 'non-gap acidosis early, anion gap rises later (retained sulfate, phosphate, urate)');
  s += g({ 'data-ov': 'alk' }, `<circle cx="180" cy="292" r="16" class="ovfill"/>` + text(180, 252, 'Cl⁻ and volume depletion', 'ss acid'));
  s += sumBox('alk', 350, 'Metabolic alkalosis: generation + maintenance', 'volume, Cl⁻ and K⁺ depletion and aldosterone keep the kidney reclaiming HCO₃⁻');
  return pfig({
    id: 'pf-ab', prefix: P, title: 'Renal acid handling: bicarbonate reclamation and new bicarbonate', tag: 'Stepwise · RTA overlays', w: 640, h: 410,
    label: 'Proximal tubule and alpha-intercalated cell acid–base transport', desc: 'A proximal tubule cell reclaiming filtered bicarbonate through sodium–hydrogen exchange and carbonic anhydrase and generating ammonium from glutamine, and an alpha-intercalated cell secreting hydrogen ions through the hydrogen-ATPase with basolateral bicarbonate exit, with buffers in the lumen, and overlays for distal, proximal and type 4 renal tubular acidosis, CKD and metabolic alkalosis.',
    svg: s,
    steps: [
      ['Reclaiming filtered HCO₃⁻', 'About 80–90% of filtered bicarbonate is reclaimed proximally: secreted H⁺ (NHE3) combines with filtered HCO₃⁻, luminal carbonic anhydrase makes CO₂, which enters the cell and regenerates HCO₃⁻ for the blood.'],
      ['Ammoniagenesis', 'Proximal cells metabolize glutamine to NH₄⁺ and new HCO₃⁻. Acidosis and hypokalemia increase ammoniagenesis; hyperkalemia suppresses it.'],
      ['Distal H⁺ secretion', 'α-intercalated cells secrete H⁺ via the H⁺-ATPase (and H⁺/K⁺-ATPase) and return HCO₃⁻ to blood via AE1. Urine pH can fall to about 4.5–5.'],
      ['Urinary buffers', 'Free H⁺ is trivial; secreted H⁺ is carried as NH₄⁺ (trapped NH₃) and titratable acid (mainly phosphate). Each H⁺ excreted this way adds a new HCO₃⁻ to blood.'],
      ['Net acid excretion', 'The kidney excretes the daily non-volatile acid load (about 1 mmol/kg/day on a Western diet). NH₄⁺ excretion can rise several-fold in acidosis; the urine anion gap estimates it.']
    ],
    overlays: [
      ['rta1', 'Distal RTA (type 1)', 'Failed distal H⁺ secretion (Sjögren, autoimmune disease, amphotericin, genetic AE1/H⁺-ATPase defects). Urine pH stays above 5.5 despite acidosis; hypokalemia, hypercalciuria, low urine citrate → calcium phosphate stones and nephrocalcinosis.'],
      ['rta2', 'Proximal RTA (type 2)', 'Lower threshold for HCO₃⁻ reabsorption (myeloma light chains, tenofovir, ifosfamide, acetazolamide). Once plasma HCO₃⁻ falls below the threshold, distal acidification works and urine pH is low. Large alkali doses are needed; often part of Fanconi syndrome.'],
      ['rta4', 'Type 4 RTA', 'Hypoaldosteronism or aldosterone resistance (diabetes, CKD, ACE-I/ARB, heparin, CNIs, trimethoprim). Hyperkalemia is the key feature and drives the acidosis by suppressing ammoniagenesis.'],
      ['ckd', 'CKD', 'Falling nephron mass limits ammoniagenesis. Acidosis promotes muscle wasting and bone loss and is associated with faster CKD progression; KDIGO 2024 suggests considering treatment when HCO₃⁻ is persistently below 18 mmol/L.'],
      ['alk', 'Metabolic alkalosis', 'Generated by H⁺ loss (vomiting, diuretics) or alkali gain; maintained because volume, Cl⁻ and K⁺ depletion and aldosterone keep the kidney reclaiming HCO₃⁻. Urine Cl⁻ below about 20 mmol/L means saline-responsive.']
    ],
    cap: '<b>Overview.</b> The kidney reclaims filtered bicarbonate proximally and makes new bicarbonate by excreting NH₄⁺ and titratable acid. Step through, then overlay an RTA or a maintenance factor.'
  });
}

const agCard = `<div class="scoregrid"><div class="scorecard" id="ag"><h3>Anion gap, albumin correction, Δ/Δ and Winters</h3>
<div class="calcrow"><label for="ag-na">Na⁺ (mmol/L)</label><input id="ag-na" type="number" min="90" max="190" step="1" value="138"></div>
<div class="calcrow"><label for="ag-cl">Cl⁻ (mmol/L)</label><input id="ag-cl" type="number" min="50" max="150" step="1" value="100"></div>
<div class="calcrow"><label for="ag-hco3">HCO₃⁻ (mmol/L)</label><input id="ag-hco3" type="number" min="1" max="60" step="1" value="12"></div>
<div class="calcrow"><label for="ag-alb">Albumin (g/dL)</label><input id="ag-alb" type="number" min="0.5" max="6" step="0.1" value="4.0"></div>
<div class="calcrow"><label for="ag-paco2">PaCO₂ (mmHg, optional)</label><input id="ag-paco2" type="number" min="5" max="150" step="1" value="26"></div>
<div class="score-out"><div class="smallcaps">Anion gap · albumin-corrected · Δ/Δ</div><div class="score" id="ag-total">-</div><div class="interp" id="ag-interp"></div></div>
<button class="btn-reset" type="button" data-reset="ag">Reset to example</button>
<p class="note">Uses a normal gap of 12 mmol/L and normal HCO₃⁻ of 24 mmol/L; reference ranges differ between laboratories (many are lower). Albumin correction adds 2.5 mmol/L per 1 g/dL below 4. Winters applies to metabolic acidosis only.</p></div>
<div class="scorecard"><h3>Using the result</h3><ul class="checklist"><li>Raised gap: ketoacids, lactate, toxic alcohols, salicylate, uremia, 5-oxoproline (acetaminophen).</li><li>Normal gap: GI HCO₃⁻ loss, RTA, saline, early CKD, ureteral diversion.</li><li>Δ/Δ below 1: added non-gap acidosis. Above 2: added metabolic alkalosis (or chronic respiratory acidosis).</li><li>Measured PaCO₂ above the Winters range: added respiratory acidosis; below: added respiratory alkalosis.</li><li>Osmolar gap above about 10 with a high anion gap: consider methanol or ethylene glycol.</li></ul></div></div>`;
export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{ag:function(){
  var na=num('ag-na'),cl=num('ag-cl'),h=num('ag-hco3'),alb=num('ag-alb'),pc=num('ag-paco2');
  if(![na,cl,h].every(isFinite)){$('ag-total').textContent='-';$('ag-interp').textContent='Enter Na⁺, Cl⁻ and HCO₃⁻.';return;}
  var ag=na-cl-h,agc=isFinite(alb)?ag+2.5*(4-alb):ag,dd=h<24?(agc-12)/(24-h):null;
  $('ag-total').textContent=Math.round(ag)+' · '+Math.round(agc)+' · '+(dd===null?'n/a':dd.toFixed(1));
  var x=agc>12?tier('high','Raised anion gap'):tier('low','Gap not raised');
  if(dd!==null&&agc>12)x+=' '+(dd<1?'Δ/Δ &lt; 1: concurrent non-gap acidosis.':dd>2?'Δ/Δ &gt; 2: concurrent metabolic alkalosis or chronic respiratory acidosis.':'Δ/Δ 1–2: pure anion-gap acidosis.');
  else if(h<24)x+=' Low HCO₃⁻ with a normal gap: non-gap (hyperchloremic) acidosis, or respiratory alkalosis compensation.';
  if(h<24&&isFinite(pc)){var e=1.5*h+8;x+='<br>Winters expected PaCO₂ '+Math.round(e-2)+'–'+Math.round(e+2)+' mmHg: '+(pc>e+2?'measured is higher → added respiratory acidosis.':pc<e-2?'measured is lower → added respiratory alkalosis.':'appropriate respiratory compensation.');}
  if(isFinite(alb)&&alb<4)x+='<br><span class="subtle">Each 1 g/dL fall in albumin hides about 2.5 mmol/L of gap.</span>';
  $('ag-interp').innerHTML=x;
}});
</script>
`;

export const ab = () => section({
  id: 'renal-acidbase', label: 'Section 6', title: 'Renal acid–base handling, anion gap and the RTAs',
  t30: [
    'Proximal tubule reclaims most filtered HCO₃⁻; the distal nephron makes new HCO₃⁻ by excreting NH₄⁺ and titratable acid.',
    'Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻); add about 2.5 per 1 g/dL albumin below 4.',
    'Winters: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2 in metabolic acidosis.',
    'Distal RTA: urine pH > 5.5, low K⁺, stones. Proximal: HCO₃⁻ wasting, Fanconi. Type 4: high K⁺, low aldosterone.',
    'Metabolic alkalosis persists only while volume, Cl⁻ or K⁺ depletion (or mineralocorticoid excess) maintains it.'
  ],
  body: '<div class="grid2">' + card('Stepwise acid–base reading', ul([
    'pH: acidemia or alkalemia?',
    'Primary process: does PaCO₂ or HCO₃⁻ explain the pH?',
    'Compensation: Winters for metabolic acidosis; PaCO₂ rises about 0.7 per 1 mmol/L HCO₃⁻ in metabolic alkalosis; HCO₃⁻ 1 (acute) or about 3.5–4 (chronic) per 10 mmHg PaCO₂ in respiratory acidosis.',
    'Anion gap (corrected for albumin) every time, even when pH is normal.',
    'Δ/Δ in a gap acidosis to look for hidden processes.'
  ])) + card('Non-gap acidosis: kidney or gut?', ul([
    def('Urine anion gap', 'Urine Na⁺ + K⁺ − Cl⁻. Negative values imply high urinary NH₄⁺ (accompanied by Cl⁻); positive values imply low NH₄⁺. Unreliable with ketonuria, other unmeasured anions or very low urine Na⁺.') + ' negative: high NH₄⁺, the kidney is responding (diarrhea, proximal RTA after reaching threshold).',
    'Urine anion gap positive: low NH₄⁺ excretion (distal or type 4 RTA, CKD).',
    'Urine osmolar gap estimates NH₄⁺ when unmeasured anions confuse the urine anion gap.',
    'Ureterosigmoidostomy and long ileal conduits exchange urinary Cl⁻ for HCO₃⁻: non-gap acidosis (see the urinary diversion views in the anatomy explorer).'
  ])) + '</div>' + agCard,
  figs: [abFig()],
  wrong: [
    ['Distal H⁺ secretion', 'Distal (type 1) RTA', 'H⁺-ATPase or AE1 failure, or back-leak (amphotericin)', 'Urine pH > 5.5, hypokalemia, nephrocalcinosis', 'Sjögren is the classic adult cause'],
    ['Proximal HCO₃⁻ threshold', 'Proximal (type 2) RTA', 'HCO₃⁻ wasted until plasma falls below threshold', 'HCO₃⁻ often 14–20, glucosuria, low phosphate', 'Myeloma light chains, tenofovir, ifosfamide'],
    ['Aldosterone-driven H⁺ and K⁺ secretion', 'Type 4 RTA', 'Hypoaldosteronism → hyperkalemia → low NH₄⁺', 'High K⁺, mild acidosis', 'Most common RTA in adults'],
    ['Unmeasured anions small', 'High anion gap acidosis', 'Ketoacids, lactate, toxic alcohols, salicylate, uremia', 'Low HCO₃⁻, raised gap', 'Osmolar gap for toxic alcohols'],
    ['Kidney excretes excess HCO₃⁻ fast', 'Maintained metabolic alkalosis', 'Volume, Cl⁻ and K⁺ depletion; mineralocorticoids', 'High HCO₃⁻, hypokalemia, low urine Cl⁻ (vomiting)', 'Saline and KCl fix saline-responsive cases']
  ],
  boxes: {
    pearl: ['Salicylate toxicity: mixed respiratory alkalosis and gap acidosis in an adult.', 'Hypoalbuminemia is the commonest reason a real gap acidosis looks "normal gap".'],
    pit: ['Normal pH does not mean normal acid–base: vomiting plus DKA can cancel out; the anion gap and Δ/Δ give it away.'],
    hy: ['Toxic alcohols early have a high osmolar gap and normal anion gap; later the gap rises as the osmolar gap falls.']
  },
  case: { title: 'Vomiting and DKA', stem: 'A 22-year-old with type 1 diabetes has vomited for 2 days. Na⁺ 135, Cl⁻ 85, HCO₃⁻ 20, glucose 520 mg/dL, pH 7.36, PaCO₂ 37.', qa: [
    ['What is the anion gap and Δ/Δ?', 'Gap = 135 − 105 = 30; Δ/Δ = (30 − 12)/(24 − 20) = 4.5, far above 2.'],
    ['Interpretation?', 'Anion-gap acidosis (ketoacidosis) with a concurrent metabolic alkalosis from vomiting; PaCO₂ fits Winters (1.5 × 20 + 8 = 38 ± 2), and the near-normal pH hides both metabolic processes.']
  ] },
  quiz: { title: 'Acid–base quiz', qs: [
    { stem: 'Na⁺ 140, Cl⁻ 110, HCO₃⁻ 14, albumin 2.0 g/dL. The albumin-corrected anion gap is:', opts: ['11', '16', '21', '26'], ans: 'c', exp: 'Gap = 140 − 124 = 16; corrected = 16 + 2.5 × 2 = 21.' },
    { stem: 'HCO₃⁻ 12 mmol/L in pure metabolic acidosis. Expected PaCO₂:', opts: ['18 ± 2', '26 ± 2', '32 ± 2', '40'], ans: 'b', exp: '1.5 × 12 + 8 = 26.' },
    { stem: 'Non-gap acidosis, K⁺ 2.9, urine pH 6.5 and nephrocalcinosis suggest:', opts: ['Diarrhea', 'Distal RTA', 'Type 4 RTA', 'Proximal RTA'], ans: 'b', exp: 'Inability to acidify urine with hypokalemia and calcium-phosphate deposition is distal RTA.' },
    { stem: 'Non-gap acidosis with K⁺ 5.8 in a patient with diabetic CKD stage 3 is most likely:', opts: ['Distal RTA', 'Type 4 RTA', 'Proximal RTA', 'Diarrhea'], ans: 'b', exp: 'Hyporeninemic hypoaldosteronism is common in diabetes; hyperkalemia suppresses ammoniagenesis.' },
    { stem: 'Which keeps a metabolic alkalosis going after vomiting stops?', opts: ['Hyperkalemia', 'Volume and chloride depletion', 'Hypercalcemia', 'High GFR'], ans: 'b', exp: 'The kidney cannot excrete HCO₃⁻ while it is avidly reabsorbing Na⁺ with little Cl⁻ available, and aldosterone drives H⁺ and K⁺ secretion.' },
    { stem: 'Na⁺ 140, Cl⁻ 100, HCO₃⁻ 10 (albumin normal). Δ/Δ is about:', opts: ['0.5', '1.3', '2.5', '4'], ans: 'b', exp: 'Gap = 30; (30 − 12)/(24 − 10) = 18/14 ≈ 1.3: a pure gap acidosis.' }
  ] },
  sources: [REF.kdigo24, TEXTS.rose, TEXTS.boron]
});

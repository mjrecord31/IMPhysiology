// Renal physiology, part C: calcium–phosphate (PTH, FGF23, vitamin D, CKD-MBD) and dialysis transport.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from './phys-a.mjs';

// ======================= 7. Calcium, phosphate, PTH, FGF23, vitamin D =======================
function caFig() {
  const P = 'fm', OVK = 'ckd phpt vitd hypop gran';
  let s = '';
  s += box(220, 30, 200, 48, ['Parathyroid glands', 'CaSR senses ionized Ca²⁺'], 'box', 'ss');
  s += box(30, 170, 170, 56, ['Bone', 'osteocytes make FGF23'], 'box', 'ss');
  s += box(235, 170, 170, 56, ['Kidney', '1α-hydroxylase · PT · DCT'], 'box', 'ss');
  s += box(440, 170, 170, 56, ['Gut', 'Ca²⁺ and PO₄ absorption'], 'box', 'ss');
  s += box(200, 300, 240, 40, 'Serum ionized Ca²⁺ · phosphate', 'box', 'sl');
  s += g({ 'data-s': '1' }, arr(320, 296, 320, 84, P, 'horm') + text(330, 132, 'low Ca²⁺ → PTH ↑', 'ss horm', 'start'));
  s += g({ 'data-s': '2' }, arr(300, 80, 300, 164, P, 'horm') + text(290, 112, 'PTH', 'ion horm', 'end') + text(320, 250, 'Ca²⁺ reabsorption ↑, phosphaturia, calcitriol ↑', 'ss horm'));
  s += g({ 'data-s': '3' }, arr(408, 198, 434, 198, P, 'horm') + text(525, 250, 'calcitriol: absorption ↑', 'ss horm') + arr(470, 166, 420, 66, P, 'horm') + text(468, 108, 'suppresses PTH', 'ss horm', 'start'));
  s += g({ 'data-s': '4' }, arr(240, 66, 132, 164, P, 'horm') + text(150, 110, 'resorption ↑', 'ss horm', 'end') + text(115, 250, 'Ca²⁺ + PO₄ released', 'ss horm'));
  s += g({ 'data-s': '5' }, arr(204, 198, 230, 198, P, 'acid') + text(115, 150, 'FGF23 (+ Klotho)', 'ss acid'));
  s += stepBox('5', OVK, 356, 'FGF23: phosphaturia, calcitriol ↓, PTH ↓ (needs Klotho)', 'rises early in CKD to keep phosphate normal, at the cost of low calcitriol');
  s += sumBox('ckd', 356, 'CKD-MBD: phosphate retention → FGF23 ↑ → calcitriol ↓ → PTH ↑', 'secondary hyperparathyroidism, renal osteodystrophy, vascular calcification');
  s += g({ 'data-ov': 'ckd' }, `<rect x="235" y="170" width="170" height="56" rx="8" class="ovfill"/>`);
  s += sumBox('phpt', 356, 'Primary hyperparathyroidism: autonomous PTH', 'Ca²⁺ ↑, phosphate ↓ or low-normal, urine Ca²⁺ often ↑, calcitriol ↑');
  s += g({ 'data-ov': 'phpt' }, `<rect x="220" y="30" width="200" height="48" rx="8" class="ovfill"/>`);
  s += sumBox('vitd', 356, 'Vitamin D deficiency', 'gut absorption ↓ → PTH ↑ (secondary) → Ca²⁺ low-normal, phosphate ↓, ALP ↑');
  s += g({ 'data-ov': 'vitd' }, xm(525, 198, 9));
  s += sumBox('hypop', 356, 'Hypoparathyroidism (post-surgical) or Mg²⁺ depletion', 'Ca²⁺ ↓, phosphate ↑, PTH low or inappropriately normal');
  s += g({ 'data-ov': 'hypop' }, xm(320, 54, 9));
  s += sumBox('gran', 356, 'Granulomas and lymphoma: extrarenal 1α-hydroxylase', 'calcitriol ↑, PTH suppressed, hypercalciuria → hypercalcemia');
  s += g({ 'data-ov': 'gran' }, `<rect x="440" y="170" width="170" height="56" rx="8" class="ovfill"/>`);
  return pfig({
    id: 'pf-ca', prefix: P, title: 'Calcium and phosphate: PTH, calcitriol and FGF23', tag: 'Stepwise · disorder overlays', w: 640, h: 410,
    label: 'Parathyroid, kidney, bone and gut control of calcium and phosphate', desc: 'Parathyroid glands, bone, kidney and gut arranged around serum calcium and phosphate with arrows for PTH, calcitriol and FGF23 actions, and overlays for CKD mineral and bone disorder, primary hyperparathyroidism, vitamin D deficiency, hypoparathyroidism and granulomatous disease.',
    svg: s,
    steps: [
      ['Sensing calcium', 'The calcium-sensing receptor (CaSR) on parathyroid cells responds within minutes: low ionized Ca²⁺ → PTH release.'],
      ['PTH on the kidney', 'PTH increases distal Ca²⁺ reabsorption, removes NaPi-IIa from the proximal tubule (phosphaturia) and stimulates 1α-hydroxylase to make calcitriol.'],
      ['Calcitriol on the gut', 'Calcitriol increases intestinal Ca²⁺ and phosphate absorption and suppresses PTH transcription (negative feedback).'],
      ['PTH on bone', 'PTH (via RANKL on osteoblasts) increases osteoclastic resorption, releasing Ca²⁺ and phosphate. Intermittent PTH is anabolic, continuous PTH is catabolic.'],
      ['FGF23', 'Osteocytes secrete FGF23 in response to phosphate load and calcitriol. With its co-receptor Klotho it causes phosphaturia, suppresses 1α-hydroxylase and lowers PTH.']
    ],
    overlays: [
      ['ckd', 'CKD-MBD', 'Fewer nephrons retain phosphate; FGF23 rises early and suppresses calcitriol; low calcitriol and high phosphate drive PTH up. Late features: hyperphosphatemia, parathyroid hyperplasia (sometimes autonomous: tertiary), bone disease and vascular calcification.'],
      ['phpt', 'Primary HPT', 'Usually a single adenoma. Hypercalcemia with inappropriately normal or high PTH; low phosphate. Familial hypocalciuric hypercalcemia (inactivating CaSR variants) looks similar but urine Ca²⁺ is low.'],
      ['vitd', 'Vitamin D deficiency', 'Less gut absorption lowers Ca²⁺, raising PTH, which keeps Ca²⁺ near normal by resorbing bone and wasting phosphate: osteomalacia with low phosphate and high ALP.'],
      ['hypop', 'Hypoparathyroidism', 'Post-thyroidectomy is the commonest cause. Severe hypomagnesemia also impairs PTH secretion and action: correct Mg²⁺ before expecting Ca²⁺ to respond.'],
      ['gran', 'Granulomatous disease', 'Activated macrophages in sarcoidosis, TB and lymphoma make calcitriol outside PTH control. Hypercalcemia with suppressed PTH and high 1,25-(OH)₂D.']
    ],
    cap: '<b>Overview.</b> Three hormones, four organs, one ionized Ca²⁺. Step through the loops, then overlay a disorder.'
  });
}

export const ca = () => section({
  id: 'renal-mineral', label: 'Section 7', title: 'Calcium, phosphate, PTH, FGF23 and vitamin D (CKD-MBD)',
  t30: [
    'PTH: bone resorption ↑, distal Ca²⁺ reabsorption ↑, phosphaturia, calcitriol ↑.',
    'Calcitriol: gut Ca²⁺ and phosphate absorption ↑; suppresses PTH.',
    'FGF23 (osteocytes): phosphaturia and calcitriol ↓; rises early in CKD.',
    'CKD-MBD: phosphate retention, low calcitriol, high FGF23 → secondary hyperparathyroidism and vascular calcification.',
    'Use ionized Ca²⁺ when albumin or pH is abnormal; Mg²⁺ depletion causes functional hypoparathyroidism.'
  ],
  body: '<div class="grid2">' + card('Reading a calcium result', ul([
    'About 40–45% of serum Ca²⁺ is albumin-bound; only ionized Ca²⁺ is active.',
    'Corrected Ca ≈ measured Ca + 0.8 × (4 − albumin) mg/dL: a rough guide that is unreliable in CKD and critical illness; measure ionized Ca²⁺ instead.',
    'Alkalosis increases albumin binding: ionized Ca²⁺ falls (tetany with hyperventilation) without a change in total Ca.',
    'Citrate in transfused blood or CRRT anticoagulation chelates ionized Ca²⁺.'
  ])) + card('Hypercalcemia: PTH first', table(['PTH', 'Next clue', 'Think of'], [
    ['High / inappropriately normal', 'Urine Ca²⁺ normal or high', 'Primary HPT (tertiary in CKD)'],
    ['High / normal', 'Very low urine Ca²⁺ : Cr clearance ratio', 'Familial hypocalciuric hypercalcemia'],
    ['Suppressed', 'PTHrP high', 'Humoral hypercalcemia of malignancy'],
    ['Suppressed', '1,25-(OH)₂D high', 'Granulomas, lymphoma'],
    ['Suppressed', '25-OH-D high', 'Vitamin D intoxication'],
    ['Suppressed', 'None of the above', 'Bone metastases, myeloma, thiazide, milk-alkali, immobilization']
  ])) + '</div>',
  figs: [caFig()],
  wrong: [
    ['Phosphate excretion matches intake', 'CKD-MBD', 'Nephron loss → FGF23 ↑, calcitriol ↓, PTH ↑', 'High PTH, then high phosphate, vascular calcification', 'KDIGO targets trends, not single values'],
    ['PTH tracks Ca²⁺', 'Primary hyperparathyroidism', 'Adenoma (most), hyperplasia, carcinoma', 'Stones, bone loss, fatigue, high Ca²⁺ with high PTH', 'Check urine Ca²⁺ to exclude FHH'],
    ['Adequate vitamin D', 'Osteomalacia', 'Low calcitriol substrate → secondary HPT', 'Bone pain, proximal weakness, low phosphate, high ALP', 'Looser zones on X-ray'],
    ['Intact parathyroids', 'Post-thyroidectomy hypocalcemia', 'Parathyroid injury or removal', 'Perioral tingling, Chvostek/Trousseau, long QT', '"Hungry bone" after parathyroidectomy is similar'],
    ['Renal phosphate handling', 'Tumor-induced osteomalacia', 'FGF23-secreting tumor', 'Severe hypophosphatemia, low calcitriol', 'FGF23 high with low phosphate']
  ],
  boxes: {
    pearl: ['Hypocalcemia with high phosphate: hypoparathyroidism, CKD or cell lysis. With low phosphate: vitamin D deficiency or hungry bone.'],
    pit: ['Thiazides reduce urinary Ca²⁺ and can unmask mild primary hyperparathyroidism; recheck after stopping.'],
    hy: ['KDIGO 2017 suggests lowering elevated phosphate toward normal and avoiding hypercalcemia in CKD G3a–G5D rather than chasing a single PTH value.']
  },
  case: { title: 'Itching on dialysis', stem: 'A patient on hemodialysis for 6 years has pruritus and bone pain. Ca²⁺ 10.6 mg/dL, phosphate 7.2 mg/dL, PTH 1,450 pg/mL (very high), ALP raised.', qa: [
    ['What is the physiology?', 'Long-standing secondary hyperparathyroidism has produced nodular, partly autonomous glands (tertiary pattern): PTH stays high even with high Ca²⁺.'],
    ['Why is calcium high?', 'PTH-driven bone resorption overwhelms reduced renal handling; calcium-based binders and active vitamin D add to the load.']
  ] },
  quiz: { title: 'Calcium and phosphate quiz', qs: [
    { stem: 'Which is an action of FGF23?', opts: ['Increases calcitriol', 'Increases phosphate reabsorption', 'Suppresses 1α-hydroxylase', 'Stimulates PTH'], ans: 'c', exp: 'FGF23 causes phosphaturia and lowers calcitriol (and PTH).' },
    { stem: 'Hypercalcemia, suppressed PTH and high 1,25-(OH)₂D in a patient with hilar adenopathy suggests:', opts: ['Primary HPT', 'Sarcoidosis', 'FHH', 'Milk-alkali syndrome'], ans: 'b', exp: 'Granulomatous macrophages express 1α-hydroxylase.' },
    { stem: 'Low Ca²⁺, high phosphate and low PTH after neck surgery:', opts: ['Vitamin D deficiency', 'Hypoparathyroidism', 'CKD', 'Pseudohypoparathyroidism'], ans: 'b', exp: 'Removal or ischemia of the parathyroids.' },
    { stem: 'In early CKD the first mineral abnormality is usually:', opts: ['Hyperphosphatemia', 'Rising FGF23', 'Hypercalcemia', 'Low PTH'], ans: 'b', exp: 'FGF23 rises to keep phosphate normal before serum phosphate rises.' },
    { stem: 'Refractory hypocalcemia in an alcohol-use patient should prompt:', opts: ['Checking Mg²⁺', 'Parathyroid scan', 'PTHrP', 'FGF23'], ans: 'a', exp: 'Hypomagnesemia impairs PTH secretion and action.' }
  ] },
  sources: [REF.mbd, TEXTS.brenner, TEXTS.boron]
});

// ======================= 8. Dialysis transport =======================
function dialFig() {
  const P = 'fd', OVK = 'dis hypo pduf recirc lowk';
  let s = '';
  s += `<rect x="60" y="70" width="520" height="70" rx="8" class="art" fill-opacity=".14" style="stroke:none"/>` + text(66, 62, 'Blood (from access) →', 'sl', 'start');
  s += `<line x1="60" y1="150" x2="580" y2="150" class="wall" stroke-dasharray="8 5"/>` + text(574, 168, 'membrane', 'ss', 'end');
  s += `<rect x="60" y="160" width="520" height="70" rx="8" class="lum"/>` + text(574, 252, '← Dialysate (countercurrent)', 'sl', 'end');
  s += g({ 'data-s': '1' }, arr(100, 105, 560, 105, P) + arr(560, 195, 100, 195, P));
  s += g({ 'data-s': '2' }, arr(140, 92, 140, 206, P, 'base') + text(148, 214, 'urea', 'ion', 'start') + arr(230, 92, 230, 206, P, 'base') + text(238, 214, 'K⁺', 'ion', 'start') + arr(320, 206, 320, 92, P, 'horm') + text(328, 100, 'HCO₃⁻', 'ion horm', 'start'));
  s += g({ 'data-s': '3' }, arr(440, 84, 440, 214, P, 'acid') + arr(500, 84, 500, 214, P, 'acid') + text(470, 62, 'Ultrafiltration (TMP)', 'sl acid'));
  s += g({ 'data-s': '3' }, text(470, 186, 'water + solutes', 'ss'));
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': OVK }, box(60, 274, 520, 46, ['Peritoneal dialysis: peritoneal capillaries ↔ dialysate in the abdomen', 'glucose (osmotic) or icodextrin (colloid) draws water out of blood'], 'box', 'ss'));
  s += g({ 'data-s': '5', 'data-only': '5', 'data-ovhide': OVK }, box(60, 274, 520, 46, ['Clearance depends on blood and dialysate flow, membrane area and time', 'residual kidney function adds clearance, especially of middle molecules'], 'box', 'ss'));
  s += sumBox('dis', 274, 'Dialysis disequilibrium', 'plasma urea falls faster than brain urea → water enters brain → headache, confusion, seizures');
  s += sumBox('hypo', 274, 'Intradialytic hypotension', 'ultrafiltration rate exceeds plasma refill from the interstitium');
  s += g({ 'data-ov': 'hypo' }, `<rect x="420" y="72" width="100" height="66" rx="6" class="ovfill"/>`);
  s += sumBox('pduf', 274, 'PD ultrafiltration failure (fast transporter)', 'glucose absorbed quickly → osmotic gradient lost early in the dwell → net fluid gain');
  s += sumBox('recirc', 274, 'Access recirculation', 'dialyzed blood re-enters the arterial needle → lower delivered clearance (stenosis, needle placement)');
  s += g({ 'data-ov': 'recirc' }, `<path d="M560 98 C620 98 620 40 320 40 C90 40 70 80 82 92" fill="none" style="stroke:var(--c-acid)" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#${P}-acid)"/>`);
  s += sumBox('lowk', 274, 'Low-K⁺ dialysate', 'rapid fall in serum K⁺ during the session → arrhythmia risk, especially with digoxin');
  s += g({ 'data-ov': 'lowk' }, `<rect x="200" y="162" width="70" height="66" rx="6" class="ovfill"/>`);
  return pfig({
    id: 'pf-dial', prefix: P, title: 'Dialysis transport: diffusion, convection and ultrafiltration', tag: 'Stepwise · complication overlays', w: 640, h: 340,
    label: 'Hemodialysis membrane with countercurrent blood and dialysate', desc: 'Blood and dialysate flowing in opposite directions on either side of a semipermeable membrane, with urea and potassium diffusing into dialysate, bicarbonate diffusing into blood, and ultrafiltration moving water and solute by transmembrane pressure, plus panels on peritoneal dialysis and clearance, and overlays for disequilibrium, intradialytic hypotension, peritoneal ultrafiltration failure, access recirculation and low-potassium dialysate.',
    svg: s,
    steps: [
      ['Countercurrent flow', 'Blood and dialysate run in opposite directions, keeping a concentration gradient along the whole membrane.'],
      ['Diffusion', 'Small solutes move down their gradients: urea, creatinine and K⁺ into dialysate; bicarbonate (and Ca²⁺, depending on bath) into blood. Diffusion falls steeply with molecular size.'],
      ['Convection and ultrafiltration', 'Transmembrane pressure pushes water across, dragging dissolved solutes with it ("solvent drag"). Convection clears middle molecules better; hemofiltration and hemodiafiltration rely on it, and CRRT uses both.'],
      ['Peritoneal dialysis', 'The peritoneal capillaries and interstitium are the membrane. Glucose provides an osmotic gradient that is absorbed over the dwell; icodextrin, a glucose polymer, gives sustained colloid-driven UF for long dwells.'],
      ['Dose and residual function', 'Clearance rises with blood flow, dialysate flow, membrane area and time. Residual kidney function contributes meaningful clearance and fluid removal and is linked with better outcomes: avoid nephrotoxins and hypotension.']
    ],
    overlays: [
      ['dis', 'Disequilibrium', 'Rapid urea removal in a first session with very high urea creates an osmotic gradient into the brain. Prevented by short, low-efficiency initial treatments.'],
      ['hypo', 'Hypotension', 'UF removes plasma water; refill from the interstitium is slower. High interdialytic weight gain forces high UF rates. Contributors: autonomic dysfunction, LV hypertrophy, antihypertensives before the session, warm dialysate.'],
      ['pduf', 'PD UF failure', 'A peritoneal equilibration test (PET) characterizes transport. Fast transporters absorb glucose quickly and lose the osmotic gradient on long dwells; shorter dwells or icodextrin help. Encapsulating peritoneal sclerosis is a rare late complication.'],
      ['recirc', 'Recirculation', 'If access flow is below the pump speed (outflow stenosis) or needles are too close or reversed, cleaned blood is re-dialyzed. Clues: falling clearance, prolonged bleeding after needle removal (high venous pressure).'],
      ['lowk', 'Low-K⁺ bath', 'A steep K⁺ gradient removes K⁺ quickly; the post-dialysis fall in serum K⁺ and the rebound afterward both matter for arrhythmia. Sudden death clusters after the long interdialytic interval.']
    ],
    cap: '<b>Overview.</b> Dialysis replaces filtration and some tubular functions with two physical processes. Step through, then overlay a common complication.'
  });
}

export const dial = () => section({
  id: 'renal-dialysis', label: 'Section 8', title: 'Dialysis physiology: hemodialysis, CRRT and peritoneal dialysis',
  t30: [
    'Diffusion clears small solutes (urea, K⁺) down a gradient; countercurrent flow keeps the gradient.',
    'Convection (solvent drag) clears middle molecules; hemofiltration and CRRT rely on it.',
    'Fluid removal is set by the UF rate; hypotension when UF outpaces plasma refill.',
    'PD: the peritoneum is the membrane; glucose (osmotic) or icodextrin (colloid) drives UF.',
    'Residual kidney function adds clearance and matters for outcomes: protect it.'
  ],
  body: '<div class="grid2">' + card('What dialysis does and does not replace', ul([
    'Replaces: solute clearance, K⁺ and acid removal, fluid removal.',
    'Partly replaces: phosphate (time-dependent), middle molecules (β₂-microglobulin).',
    'Does not replace: erythropoietin, 1α-hydroxylation of vitamin D, continuous regulation (hemodialysis is intermittent).',
    'Intermittent HD swings: fluid and K⁺ accumulate over the long interdialytic interval.'
  ])) + card('Drug and dialysis interactions', ul([
    'Dialyzable drugs are small, water-soluble, poorly protein-bound and have a small volume of distribution (lithium, metformin, salicylate, toxic alcohols, vancomycin partly with high-flux membranes).',
    'Highly protein-bound or large-volume drugs (digoxin, tricyclics, amiodarone) are poorly removed.',
    'Give dialyzable doses after the session; CRRT needs continuous rather than intermittent dosing logic.',
    def('Kt/V', 'Urea clearance (K) × session time (t) divided by urea distribution volume (V): a dimensionless measure of delivered dialysis dose.') + ' summarizes the delivered dose but not fluid control or middle-molecule removal.'
  ])) + '</div>',
  figs: [dialFig()],
  wrong: [
    ['Slow, continuous native clearance', 'Dialysis disequilibrium', 'Rapid urea fall → cerebral edema', 'Headache, nausea, confusion, seizures in early sessions', 'Start gently in very uremic patients'],
    ['Plasma refill keeps pace', 'Intradialytic hypotension', 'UF rate exceeds refill', 'Cramps, hypotension, myocardial stunning', 'Linked with loss of residual function'],
    ['Balanced peritoneal transport', 'PD UF failure', 'Fast transport or lost membrane function', 'Fluid overload despite PD', 'PET to classify; icodextrin for long dwells'],
    ['Adequate access flow', 'Access stenosis / recirculation', 'Outflow narrowing', 'Prolonged bleeding, high venous pressure, low clearance', 'Refer for fistulogram'],
    ['Sterile peritoneum', 'PD peritonitis', 'Touch contamination or exit-site/tunnel infection', 'Cloudy effluent, WBC > 100/µL with > 50% neutrophils', 'Intraperitoneal antibiotics']
  ],
  boxes: {
    pearl: ['Cloudy PD effluent is peritonitis until proven otherwise; abdominal pain may be mild.', 'A high-flux dialyzer removes more vancomycin than older membranes: check levels.'],
    pit: ['Holding antihypertensives and limiting fluid gain often fixes recurrent intradialytic hypotension better than giving saline every session.'],
    hy: ['In metformin-associated lactic acidosis, lithium toxicity and toxic alcohol poisoning, dialysis removes the toxin as well as correcting acidosis.']
  },
  case: { title: 'Seizure on the first session', stem: 'A 68-year-old with untreated advanced CKD and BUN 210 mg/dL has a 4-hour first hemodialysis and becomes confused near the end, then has a seizure.', qa: [
    ['What is the mechanism?', 'Dialysis disequilibrium: plasma urea fell faster than brain urea, so water moved into the brain.'],
    ['How is it prevented?', 'Shorter, slower initial sessions with lower blood flow and a smaller dialyzer, increasing over several days.']
  ] },
  quiz: { title: 'Dialysis physiology quiz', qs: [
    { stem: 'Which process mainly removes urea in standard hemodialysis?', opts: ['Convection', 'Diffusion', 'Adsorption', 'Osmosis'], ans: 'b', exp: 'Urea is small and diffuses efficiently down its gradient.' },
    { stem: 'Why is dialysate run countercurrent to blood?', opts: ['To prevent clotting', 'To maintain a concentration gradient along the membrane', 'To increase ultrafiltration', 'To warm the blood'], ans: 'b', exp: 'Countercurrent flow keeps fresh dialysate meeting blood that still has solute.' },
    { stem: 'In PD, icodextrin is useful for long dwells because it:', opts: ['Is absorbed quickly', 'Provides sustained colloid-driven UF', 'Contains bicarbonate', 'Reduces peritonitis'], ans: 'b', exp: 'Its large polymer molecules are absorbed slowly via lymphatics, so UF continues through long dwells.' },
    { stem: 'Which drug is best removed by hemodialysis?', opts: ['Digoxin', 'Lithium', 'Amiodarone', 'Amitriptyline'], ans: 'b', exp: 'Lithium is small, water-soluble and not protein-bound.' },
    { stem: 'Cloudy PD effluent with 400 WBC/µL, 80% neutrophils, suggests:', opts: ['Chylous ascites', 'Peritonitis', 'Eosinophilic peritonitis', 'Normal effluent'], ans: 'b', exp: 'More than 100 WBC/µL with more than 50% neutrophils after a dwell of at least 2 hours.' }
  ] },
  sources: [REF.crabtree, REF.lok, TEXTS.brenner]
});

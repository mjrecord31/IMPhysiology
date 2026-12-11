// Renal physiology, part C: calcium–phosphate (PTH, FGF23, vitamin D, CKD-MBD) and dialysis transport.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox, tube } from './phys-a.mjs';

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


// ======================= 8b. Modalities: one circuit, different fluid ports and speeds =======================
function modFig() {
  const P = 'fmod', OVK = 'ihd sled scuf cvvh cvvhd cvvhdf hdf';
  const pre = 'M220 112 L220 150', post = 'M515 112 L515 150', dial = 'M535 262 L535 212 L460 212', eff = 'M260 214 L230 214 L230 262';
  const blood = 'M110 150 L260 150', ret = 'M460 150 L560 150 L560 40 L65 40 L65 110';
  const port = d => tube(d, 3, 'var(--c-tisln)', ' stroke-dasharray="5 4" fill="none"');
  const on = (d, c) => tube(d, 8, c, ' fill="none" stroke-opacity=".9"');
  const OFF = { pre: [220, 131], post: [515, 131], dial: [535, 236] };
  const offs = (...k) => k.map(x => xm(OFF[x][0], OFF[x][1], 7)).join('');
  const ufArrows = (w = 2.4) => [300, 350, 400].map(x => `<line x1="${x}" y1="158" x2="${x}" y2="198" class="ln acid" stroke-width="${w}" marker-end="url(#${P}-acid)"/>`).join('');
  const diffArrows = () => [290, 340, 390, 430].map(x => `<line x1="${x}" y1="160" x2="${x}" y2="196" class="ln base" stroke-dasharray="3 3" marker-end="url(#${P}-base)"/>`).join('');
  let s = '';
  // patient and blood circuit (every extracorporeal modality)
  s += box(20, 110, 90, 120, ['Patient', 'catheter or', 'fistula'], 'box', 'sl');
  s += tube(blood, 8, 'var(--c-art)', ' fill="none"') + tube(ret, 8, 'var(--c-vein)', ' fill="none"');
  s += text(300, 30, 'Return (venous) line → back to the patient', 'ss');
  s += `<circle cx="160" cy="150" r="14" class="box"/>` + text(160, 154, 'P', 'sl') + text(160, 182, 'blood pump', 'ss');
  s += `<rect x="260" y="115" width="200" height="120" rx="12" class="box"/>`;
  s += `<rect x="263" y="118" width="194" height="54" rx="9" class="art" fill-opacity=".12" style="stroke:none"/>` + `<rect x="263" y="178" width="194" height="54" rx="9" class="lum"/>`;
  s += `<line x1="262" y1="175" x2="458" y2="175" class="wall" stroke-dasharray="8 5"/>`;
  s += text(360, 132, 'Filter: blood side', 'ss') + text(360, 228, 'fluid side', 'ss') + text(470, 178, 'membrane', 'ss', 'start');
  s += arr(276, 146, 446, 146, P, 'art');
  // optional ports (dashed when idle)
  s += port(pre) + port(post) + port(dial) + tube(eff, 8, 'var(--c-acid)', ' fill="none" stroke-opacity=".75"');
  s += box(170, 78, 100, 34, ['Replacement', '(pre-filter)'], 'box', 'ss') + box(465, 78, 100, 34, ['Replacement', '(post-filter)'], 'box', 'ss');
  s += box(480, 262, 110, 34, 'Dialysate in', 'box', 'ss') + box(170, 262, 120, 34, 'Effluent (waste)', 'box', 'ss');
  // steps
  s += g({ 'data-s': '2' }, ufArrows());
  s += g({ 'data-s': '3', 'data-ovhide': OVK }, on(dial, 'var(--c-base)') + diffArrows() + arr(446, 206, 276, 206, P, 'base'));
  s += g({ 'data-s': '4', 'data-ovhide': OVK }, on(pre, 'var(--c-horm)') + on(post, 'var(--c-horm)'));
  s += stepBox('1', OVK, 330, 'Every machine modality uses this circuit', 'blood out → pump → filter → back; the fluid side decides what kind of therapy it is');
  s += stepBox('2', OVK, 330, 'Ultrafiltration (UF): pressure pulls plasma water across', 'UF = fluid removal; on its own it clears very little solute');
  s += stepBox('3', OVK, 330, 'Add dialysate on the fluid side → DIFFUSION ("D")', 'small solutes (urea, K⁺) move down their gradient into countercurrent dialysate');
  s += stepBox('4', OVK, 330, 'Add replacement fluid and filter extra water → CONVECTION ("F")', 'solvent drag clears small and middle molecules; clean fluid replaces what was filtered');
  s += stepBox('5', OVK, 330, 'Then the clock: intermittent (3–4 h) · prolonged (6–12 h) · continuous (24 h)', 'same physics; slower flows over longer time = gentler on BP and on brain water shifts');
  // overlays: one per modality
  const M = (k, lines, l1, l2) => g({ 'data-ov': k }, lines) + sumBox(k, 330, l1, l2);
  s += M('ihd', on(dial, 'var(--c-base)') + diffArrows() + arr(446, 206, 276, 206, P, 'base') + offs('pre', 'post') + text(360, 104, 'FAST: 3–4 h', 'sl acid'),
    'Intermittent hemodialysis (IHD): diffusion, fast', 'high blood and dialysate flows · 3–4 h · ESKD typically 3×/week · fastest K⁺ and toxin removal');
  s += M('sled', on(dial, 'var(--c-base)') + diffArrows() + arr(446, 206, 276, 206, P, 'base') + offs('pre', 'post') + text(360, 104, 'SLOWER: 6–12 h', 'sl acid'),
    'SLED / PIRRT: the same dialysis, slower and longer', 'lower blood and dialysate flows · 6–12 h, often daily or overnight · on an ordinary HD machine');
  s += M('scuf', ufArrows(4) + offs('pre', 'post', 'dial') + text(360, 104, 'FLUID ONLY', 'sl acid'),
    'SCUF / isolated ultrafiltration: water removal only', 'no dialysate, no replacement · removes fluid · negligible solute clearance');
  s += M('cvvh', on(pre, 'var(--c-horm)') + on(post, 'var(--c-horm)') + ufArrows(4) + offs('dial') + text(360, 104, 'CONTINUOUS: 24 h', 'sl acid'),
    'CVVH (hemoFILTRATION): convection', 'large UF replaced by clean fluid before and/or after the filter · no dialysate · 24 h');
  s += M('cvvhd', on(dial, 'var(--c-base)') + diffArrows() + arr(446, 206, 276, 206, P, 'base') + offs('pre', 'post') + text(360, 104, 'CONTINUOUS: 24 h', 'sl acid'),
    'CVVHD (hemoDIALYSIS, continuous): diffusion', 'slow dialysate on the fluid side · no replacement fluid · 24 h');
  s += M('cvvhdf', on(dial, 'var(--c-base)') + on(pre, 'var(--c-horm)') + on(post, 'var(--c-horm)') + diffArrows() + ufArrows(4) + text(360, 104, 'CONTINUOUS: 24 h', 'sl acid'),
    'CVVHDF (hemoDIAFILTRATION, continuous): both', 'dialysate (diffusion) + replacement fluid (convection) · 24 h');
  s += M('hdf', on(dial, 'var(--c-base)') + on(post, 'var(--c-horm)') + diffArrows() + ufArrows(4) + offs('pre') + text(360, 104, 'INTERMITTENT: ~4 h', 'sl acid'),
    'Online hemodiafiltration (HDF): chronic outpatient', 'high-flux dialysis plus a large convection volume each session · ESKD, 3×/week');
  return pfig({
    id: 'pf-modality', prefix: P, title: 'Dialysis modalities compared: one circuit, different fluid ports and speeds', tag: 'Stepwise · modality overlays', w: 640, h: 390,
    label: 'Extracorporeal kidney replacement circuit with optional dialysate and replacement-fluid ports',
    desc: 'Blood flows from the patient through a pump into a filter and back. The fluid side of the filter can receive dialysate (countercurrent, for diffusion), and replacement fluid can be added before or after the filter (for convection); effluent leaves to waste. Overlays light up which ports each modality uses: intermittent hemodialysis, SLED, SCUF, CVVH, CVVHD, CVVHDF and online hemodiafiltration, with crosses on unused ports and their typical duration.',
    svg: s,
    steps: [
      ['The shared circuit', 'Blood leaves through a dual-lumen dialysis catheter (or a fistula or graft in ESKD), a pump drives it through the filter, and it returns. IHD, SLED and every CRRT mode share this circuit; peritoneal dialysis is the exception (the peritoneum is the filter).'],
      ['Ultrafiltration', 'Transmembrane pressure pushes plasma water into the effluent. This is how every modality removes fluid. UF alone (SCUF) clears almost no solute.'],
      ['Diffusion: add dialysate', 'Running dialysate countercurrent on the fluid side lets small solutes diffuse out. Any name with "D" (hemodialysis, CVVHD) uses dialysate.'],
      ['Convection: add replacement fluid', 'Filtering much more water than you want to remove drags solutes with it, including middle molecules; the excess is replaced with clean fluid. Pre-filter replacement dilutes the blood (less clotting, less efficient); post-filter is more efficient but concentrates blood in the filter. Any name with "F" (hemofiltration, CVVH) uses replacement fluid; "DF" uses both.'],
      ['Then the clock', 'IHD packs treatment into 3–4 hours with high flows. SLED (also called PIRRT) runs the same dialysis more slowly for 6–12 hours. CRRT runs continuously with low flows. Slower removal means less hypotension and smaller osmotic shifts, at the cost of a filter that needs anticoagulation and continuous nursing.']
    ],
    overlays: [
      ['ihd', 'IHD', 'Intermittent hemodialysis: diffusion with high blood and dialysate flows for 3–4 hours. Highest clearance per hour, so it is the choice for life-threatening hyperkalemia and dialyzable poisons, and the standard for ESKD. Large fluid and solute shifts in a short time can cause hypotension and, in very uremic or brain-injured patients, disequilibrium.'],
      ['sled', 'SLED / PIRRT', 'Sustained low-efficiency dialysis (prolonged intermittent KRT): an ordinary hemodialysis machine run at lower flows for 6–12 hours. A middle ground: gentler than IHD, no 24-hour CRRT machine or nursing, and the patient is free for scans and mobilisation between sessions.'],
      ['scuf', 'SCUF', 'Slow continuous ultrafiltration (isolated UF): water only, no dialysate and no replacement fluid. For diuretic-resistant volume overload when solute clearance is not the problem (for example cardiorenal congestion).'],
      ['cvvh', 'CVVH', 'Continuous venovenous hemofiltration: convection only. Large volumes are filtered and replaced with clean fluid before and/or after the filter. Clears small and middle-sized molecules.'],
      ['cvvhd', 'CVVHD', 'Continuous venovenous hemodialysis: diffusion only, with slow dialysate flow on the fluid side and no replacement fluid. Same idea as IHD, but run continuously at a fraction of the speed.'],
      ['cvvhdf', 'CVVHDF', 'Continuous venovenous hemodiafiltration: dialysate plus replacement fluid. Combines diffusion and convection; the delivered dose is expressed as total effluent rate (mL/kg/h).'],
      ['hdf', 'HDF (chronic)', 'Online hemodiafiltration for ESKD: high-flux dialysis plus a large convection volume each session, with replacement fluid made online from ultrapure dialysate. In CONVINCE (2023), high-dose HDF lowered all-cause mortality compared with high-flux hemodialysis.']
    ],
    cap: '<b>Overview.</b> The names sound alike because they are built from the same parts. Step through the circuit, then pick a modality to see which ports it uses and how long it runs.'
  });
}

export const dial = () => section({
  id: 'renal-dialysis', label: 'Section 8', title: 'Dialysis and CRRT: how each modality works and how they differ',
  t30: [
    'Diffusion clears small solutes (urea, K⁺) down a gradient; countercurrent flow keeps the gradient.',
    'Convection (solvent drag) clears middle molecules; hemofiltration and CRRT rely on it.',
    'Fluid removal is set by the UF rate; hypotension when UF outpaces plasma refill.',
    'PD: the peritoneum is the membrane; glucose (osmotic) or icodextrin (colloid) drives UF.',
    'Residual kidney function adds clearance and matters for outcomes: protect it.',
    'Modality = mechanism × clock. "D" = dialysate (diffusion), "F" = replacement fluid (convection), "C" = continuous, "VV" = venovenous.',
    'IHD is fastest (3–4 h); SLED/PIRRT is the same dialysis run slowly (6–12 h); CRRT runs 24 h at low flows; PD uses the peritoneum, not a machine filter.',
    'Unstable on vasopressors or raised ICP → CRRT; life-threatening K⁺ or a dialyzable poison → IHD; volume only → SCUF.'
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
  ])) + '</div>' +
  '<h3>Decode the name</h3>' + table(['Letters', 'Meaning', 'What it tells you'], [
    ['<b>C</b>', 'Continuous', 'Runs 24 hours a day at low flows (CRRT). Downtime for filter clotting, scans or procedures lowers the delivered dose.'],
    ['<b>VV</b>', 'Venovenous', 'Blood leaves and returns through one dual-lumen venous catheter, driven by a pump. (Older arteriovenous circuits relied on the patient\'s BP.)'],
    ['<b>H</b>', 'Hemo-', 'Blood passes through an extracorporeal filter (contrast: peritoneal dialysis).'],
    ['<b>D</b>', 'Dialysis', 'Dialysate on the other side of the membrane → <b>diffusion</b>: best for small solutes (urea, K⁺).'],
    ['<b>F</b>', 'Filtration', 'Extra water filtered and replaced with clean fluid → <b>convection</b>: small and middle molecules.'],
    ['<b>DF</b>', 'Diafiltration', 'Both dialysate and replacement fluid.'],
    ['<b>UF</b>', 'Ultrafiltration', 'Net fluid removal. Every modality can do it; SCUF does only this.'],
    ['<b>SLED / PIRRT</b>', 'Sustained low-efficiency dialysis / prolonged intermittent KRT', 'Same machine and mechanism as IHD (± convection), run slowly for 6–12 h.'],
    ['<b>CAPD / APD</b>', 'Continuous ambulatory / automated peritoneal dialysis', 'PD by hand exchanges through the day, or by a cycler overnight (CCPD is a type of APD).']
  ], 'compact') +
  // VERIFY rows 129–130 in docs/VERIFY.md
  '<h3>Modalities side by side</h3>' + table(['Modality', 'Clears solute by', 'Fluid side', 'Typical schedule', 'Blood pressure tolerance', 'Best for', 'Watch for'], [
    ['<b>IHD</b> (intermittent HD)', 'Diffusion', 'Dialysate, high flow', '3–4 h; ESKD 3×/week; AKI daily or alternate days', 'Least (large UF in short time)', 'Hyperkalemia, dialyzable poisons, stable AKI, ESKD', 'Intradialytic hypotension, disequilibrium, post-dialysis K⁺ drop'],
    ['<b>SLED / PIRRT</b>', 'Diffusion (± convection)', 'Dialysate, low flow', '6–12 h, daily or overnight', 'Good', 'ICU patients too unstable for IHD where 24-h CRRT is not available; frees time for scans and mobilisation', 'Drug dosing between IHD and CRRT logic; antibiotics may need supplemental doses'],
    ['<b>CVVH</b>', 'Convection', 'Replacement fluid (pre and/or post filter)', 'Continuous', 'Best', 'Shock; middle-molecule clearance', 'Post-dilution filter clotting; hypophosphatemia; hypothermia'],
    ['<b>CVVHD</b>', 'Diffusion', 'Dialysate, slow', 'Continuous', 'Best', 'Shock; small-solute control with less filter stress', 'Same CRRT issues; citrate or heparin anticoagulation'],
    ['<b>CVVHDF</b>', 'Diffusion + convection', 'Dialysate + replacement fluid', 'Continuous', 'Best', 'Shock with high solute load (sepsis, rhabdomyolysis, tumour lysis)', 'Dose prescribed as effluent mL/kg/h; downtime cuts the delivered dose'],
    ['<b>SCUF</b> / isolated UF', 'Negligible', 'None', 'Continuous or sessions', 'Good if slow', 'Diuretic-resistant volume overload without major uremia or K⁺ problem', 'Will not fix K⁺, acidosis or urea'],
    ['<b>HDF</b> (online, chronic)', 'Diffusion + high-volume convection', 'Dialysate + online replacement fluid', '~4 h, 3×/week', 'As IHD', 'ESKD where available (mortality benefit in CONVINCE)', 'Needs a high blood flow access and ultrapure water'],
    ['<b>Home / nocturnal HD</b>', 'Diffusion', 'Dialysate', 'Short daily or long overnight sessions', 'Better than 3×/week (gentler UF)', 'Motivated ESKD patients; phosphate and BP control', 'Access care at home; training'],
    ['<b>PD</b> (CAPD, APD)', 'Diffusion + osmotic UF across the peritoneum', 'Dialysate in the abdomen (glucose or icodextrin)', 'Continuous, every day', 'Very good', 'ESKD at home; preserves residual function; urgent-start PD in some centres', 'Peritonitis, hyperglycemia, hernias, UF failure; not suited to severe hypercatabolic AKI']
  ], 'compact') +
  '<h3>Which one when</h3>' + table(['Situation', 'Usual choice', 'Why'], [
    ['Shock on vasopressors', 'CRRT (or SLED)', 'Slow continuous UF lets plasma refill keep up. KDIGO suggests CRRT for hemodynamically unstable patients.'],
    ['Acute brain injury, raised ICP, fulminant liver failure', 'CRRT', 'Avoids the rapid urea and osmolar shifts that swell the brain (KDIGO suggests CRRT here).'],
    ['K⁺ above about 6.5 with ECG change, or lithium, toxic alcohol, salicylate, metformin toxicity', 'IHD', 'Highest clearance per hour; watch for rebound and consider CRRT afterwards.'],
    ['Stable patient with AKI', 'IHD', 'Trials show no survival difference between IHD and CRRT; KDIGO treats them as complementary.'],
    ['Diuretic-resistant volume overload, solutes acceptable', 'SCUF / isolated UF', 'Removes water without needing dialysate or replacement fluid.'],
    ['ICU without 24-hour CRRT nursing, or patient needs to travel or mobilise', 'SLED / PIRRT', 'Most of the hemodynamic benefit of CRRT in a daytime or overnight session.'],
    ['ESKD, long term', 'In-centre IHD, home HD, PD, or HDF where available', 'Patient choice, residual function, home support and access.']
  ], 'compact') +
  '<div class="grid2">' + card('What changes for the internist', ul([
    '<b>Drug dosing:</b> after IHD, give dialyzable drugs after the session; on CRRT, clearance is continuous and roughly tracks the effluent rate, so many antibiotics need higher, regular doses. Ask pharmacy which modality and flows are running.',
    '<b>Dose:</b> CRRT dose is the effluent rate. ATN (2008) and RENAL (2009) found no benefit from higher intensity; KDIGO suggests delivering 20–25 mL/kg/h, which usually means prescribing more to cover downtime.',
    '<b>Anticoagulation:</b> regional citrate (chelates Ca²⁺ in the filter, replaced afterwards) or heparin. In RICH (2020) citrate gave longer filter life and fewer bleeds than heparin.',
    '<b>Electrolytes and heat:</b> CRRT removes phosphate, magnesium and amino acids and cools the blood: replace phosphate and check temperature (fever can be masked).'
  ])) + card('Citrate and PD essentials', ul([
    '<b>Citrate accumulation</b> (liver failure, shock with poor perfusion): rising total-to-ionized calcium ratio, falling ionized Ca²⁺, worsening anion-gap acidosis. Citrate excess with good metabolism gives metabolic alkalosis instead.',
    '<b>PD in hospital:</b> keep the patient\'s own regimen if possible; cloudy effluent means send a cell count and culture before antibiotics.',
    '<b>Switching modalities</b> is common: CRRT while unstable → SLED or IHD as pressors come off → outpatient IHD or recovery.'
  ])) + '</div>',
  figs: [dialFig(), modFig()],
  wrong: [
    ['Slow, continuous native clearance', 'Dialysis disequilibrium', 'Rapid urea fall → cerebral edema', 'Headache, nausea, confusion, seizures in early sessions', 'Start gently in very uremic patients'],
    ['Plasma refill keeps pace', 'Intradialytic hypotension', 'UF rate exceeds refill', 'Cramps, hypotension, myocardial stunning', 'Linked with loss of residual function'],
    ['Balanced peritoneal transport', 'PD UF failure', 'Fast transport or lost membrane function', 'Fluid overload despite PD', 'PET to classify; icodextrin for long dwells'],
    ['Adequate access flow', 'Access stenosis / recirculation', 'Outflow narrowing', 'Prolonged bleeding, high venous pressure, low clearance', 'Refer for fistulogram'],
    ['Sterile peritoneum', 'PD peritonitis', 'Touch contamination or exit-site/tunnel infection', 'Cloudy effluent, WBC > 100/µL with > 50% neutrophils', 'Intraperitoneal antibiotics'],
    ['Citrate metabolised by liver and muscle', 'Citrate accumulation on CRRT', 'Shock liver or poor perfusion cannot clear citrate', 'Falling ionized Ca²⁺, rising total-to-ionized Ca ratio, anion-gap acidosis', 'Reduce citrate or switch anticoagulation'],
    ['Continuous drug clearance matched to dose', 'Under-dosed antibiotics on CRRT', 'Dosing for "dialysis" or for anuric kidneys ignores continuous effluent clearance', 'Persistent sepsis despite "appropriate" antibiotics', 'Dose for the modality and effluent rate; use levels'],
    ['Delivered dose equals prescribed', 'CRRT downtime', 'Filter clotting, scans, procedures', 'Urea and K⁺ creep up despite a "normal" prescription', 'Prescribe above the target; fix access and anticoagulation']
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
    { stem: 'Which modality uses replacement fluid but no dialysate?', opts: ['CVVHD', 'CVVH', 'SLED', 'SCUF'], ans: 'b', exp: 'Hemofiltration (CVVH) clears solute by convection; the filtered water is replaced with clean fluid. "D" modes use dialysate; SCUF uses neither.' },
    { stem: 'A patient on norepinephrine 0.3 µg/kg/min needs kidney replacement for oliguric AKI. The most appropriate modality is:', opts: ['IHD over 3 hours', 'CRRT', 'Peritoneal dialysis via a new catheter', 'No therapy until off pressors'], ans: 'b', exp: 'Slow continuous UF is better tolerated in shock; SLED is an alternative where CRRT is not available.' },
    { stem: 'Lithium level 6.2 mmol/L with confusion; BP is normal. Best first modality?', opts: ['CVVHD', 'SCUF', 'IHD', 'CAPD'], ans: 'c', exp: 'IHD gives the highest clearance per hour; continuous therapy afterwards can limit rebound.' },
    { stem: 'SLED differs from IHD mainly in:', opts: ['Using replacement fluid instead of dialysate', 'Lower flows over a longer session', 'Using the peritoneum', 'Not needing vascular access'], ans: 'b', exp: 'Same machine and mechanism, run slowly for 6–12 hours.' },
    { stem: 'Cloudy PD effluent with 400 WBC/µL, 80% neutrophils, suggests:', opts: ['Chylous ascites', 'Peritonitis', 'Eosinophilic peritonitis', 'Normal effluent'], ans: 'b', exp: 'More than 100 WBC/µL with more than 50% neutrophils after a dwell of at least 2 hours.' }
  ] },
  sources: [REF.kdigoAki, REF.tandukar, REF.atn, REF.renalTrial, REF.rich, REF.convince, REF.ispd, REF.crabtree, REF.lok, TEXTS.brenner]
});

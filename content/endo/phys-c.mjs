// Endocrine physiology, part C: calcium-sensing and PTH (endocrine framing of renal-mineral), ADH and water (endocrine framing of renal-cc).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, text, g, path, axes } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';

const dash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" style="stroke:var(--c-mut);fill:none" stroke-dasharray="4 4"/>`;

// ======================= 7. Calcium sensing and PTH =======================
function caFig() {
  const P = 'fq', OVK = 'phpt fhh adh cin lowmg sec';
  const fx = scale(0.9, 1.5, 80, 600), fy = scale(0, 150, 330, 40);
  const pth = (sp = 1.2, lo = 8, hi = 100, k = 0.035) => ca => lo + (hi - lo) / (1 + Math.exp((ca - sp) / k));
  const curve = f => smooth(Array.from({ length: 61 }, (_, i) => { const c = 0.9 + i * 0.01; return [fx(c), fy(f(c))]; }), 0.3);
  let s = `<rect x="${fx(1.12)}" y="40" width="${fx(1.32) - fx(1.12)}" height="290" class="horm" fill-opacity=".08" style="stroke:none"/>`;
  s += axes({ x0: 80, x1: 600, y0: 40, y1: 330, xt: [0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5], yt: [50, 100, 150], fx, fy, xl: 'Ionized calcium (mmol/L)', yl: 'PTH (% of max)' });
  s += text(fx(1.22), 56, 'usual normal range', 'ss horm');
  s += g({ 'data-s': '1 2 3 4 5', 'data-ovhide': OVK }, path(curve(pth()), 'ln art', ' stroke-width="3"'));
  s += g({ 'data-s': '1', 'data-ovhide': OVK }, text(fx(1.17), fy(120), 'steep inverse sigmoid', 'sl art', 'end'));
  s += g({ 'data-s': '2' }, dash(fx(0.9), fy(54), fx(1.2), fy(54)) + dash(fx(1.2), fy(54), fx(1.2), fy(0)) + text(fx(1.21), fy(60), 'set point', 'sl', 'start'));
  s += g({ 'data-s': '3' }, text(fx(0.92), fy(108), 'maximal secretion', 'ss', 'start'));
  s += g({ 'data-s': '4' }, text(fx(1.48), fy(16), 'non-suppressible basal', 'ss', 'end'));
  s += stepBox('5', OVK, 380, 'Magnesium is needed for PTH release and action', 'severe hypomagnesemia flattens the curve: hypocalcemia with an inappropriately low PTH');
  const ov = (k, f, lbl, x, y) => g({ 'data-ov': k }, path(curve(pth()), 'ln art', ' stroke-width="2" opacity=".35"') + path(curve(f), 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(x), fy(y), lbl, 'sl acid', 'start'));
  s += ov('phpt', pth(1.3, 30, 130), 'Right shift + higher floor', 1.31, 70);
  s += sumBox('phpt', 380, 'Primary hyperparathyroidism: set point shifted right, basal PTH unsuppressed', 'hypercalcemia with PTH high or inappropriately normal');
  s += ov('fhh', pth(1.32), 'Right shift (inactive CaSR)', 1.33, 60);
  s += sumBox('fhh', 380, 'Familial hypocalciuric hypercalcemia (inactivating CaSR)', 'mild high Ca²⁺, normal/high PTH, low urine Ca²⁺ (kidney CaSR too): no surgery');
  s += ov('adh', pth(1.06), 'Left shift (active CaSR)', 0.92, 120);
  s += sumBox('adh', 380, 'Autosomal dominant hypocalcemia (activating CaSR)', 'low Ca²⁺ with low-normal PTH and high urine Ca²⁺: calcium/vitamin D worsens hypercalciuria');
  s += ov('cin', pth(1.1), 'Left shift (calcimimetic)', 0.92, 120);
  s += sumBox('cin', 380, 'Cinacalcet / etelcalcetide sensitize the CaSR', 'less PTH at any Ca²⁺: secondary HPT on dialysis, parathyroid carcinoma');
  s += ov('lowmg', pth(1.2, 5, 35), 'Flattened (low Mg²⁺)', 0.92, 40);
  s += sumBox('lowmg', 380, 'Severe hypomagnesemia', 'PTH release and action impaired: correct Mg²⁺ before Ca²⁺ responds');
  s += ov('sec', pth(1.25, 20, 150), 'More glands, more PTH', 0.92, 140);
  s += sumBox('sec', 380, 'Secondary hyperparathyroidism (CKD, vitamin D deficiency)', 'hyperplasia raises PTH at every Ca²⁺; long-standing disease can become autonomous (tertiary)');
  return pfig({
    id: 'pf-casr', prefix: P, title: 'Calcium-sensing receptor and the PTH set point', tag: 'Stepwise · CaSR overlays', w: 640, h: 434,
    label: 'PTH secretion against ionized calcium', desc: 'A steep inverse sigmoid curve of PTH secretion against ionized calcium with the set point, maximal and non-suppressible secretion marked and the normal ionized calcium range shaded, with overlays for primary hyperparathyroidism, familial hypocalciuric hypercalcemia, autosomal dominant hypocalcemia, calcimimetics, hypomagnesemia and secondary hyperparathyroidism.',
    svg: s,
    steps: [
      ['A steep curve', 'Parathyroid CaSR activation by Ca²⁺ suppresses PTH. The curve is so steep that a small fall in ionized Ca²⁺ produces a large PTH rise within minutes.'],
      ['Set point', 'The Ca²⁺ at half-maximal PTH secretion. Ionized Ca²⁺ normally sits near it, where control is tightest.'],
      ['Maximal secretion', 'At low Ca²⁺, PTH plateaus; further rises require more parathyroid cells (hyperplasia) over weeks.'],
      ['Basal secretion', 'Even at high Ca²⁺, a small non-suppressible PTH output remains; it is higher in adenomas and hyperplasia.'],
      ['Magnesium', 'Both PTH secretion and tissue responsiveness need Mg²⁺; mild hypomagnesemia can stimulate PTH, severe deficiency blocks it.']
    ],
    overlays: [
      ['phpt', 'Primary HPT', 'Adenoma cells have a right-shifted set point and more unsuppressible secretion. PTH may be in the "normal" range but is inappropriate for the calcium.'],
      ['fhh', 'FHH', 'Heterozygous inactivating CaSR variants: lifelong mild hypercalcemia, low urinary Ca²⁺ (calcium : creatinine clearance ratio usually below about 0.01), benign; parathyroidectomy does not help.'],
      ['adh', 'ADH (CaSR gain)', 'The parathyroid and kidney sense Ca²⁺ as too high: low PTH and renal Ca²⁺ wasting.'],
      ['cin', 'Calcimimetic', 'Allosteric CaSR activators lower PTH and Ca²⁺; watch for hypocalcemia.'],
      ['lowmg', 'Low Mg²⁺', 'Common with PPIs, alcohol, diuretics, diarrhea, cisplatin. Hypocalcemia and hypokalemia both resist replacement until Mg²⁺ is repleted.'],
      ['sec', 'Secondary HPT', 'Appropriate response to low Ca²⁺ or calcitriol (CKD, vitamin D deficiency). See the renal mineral section for the FGF23 story.']
    ],
    cap: '<b>Overview.</b> The parathyroid glands are calcium thermostats. Step along the curve, then overlay a disorder that moves the set point or the ceiling.'
  });
}

export const calcium = () => section({
  id: 'endo-calcium', label: 'Section 7', title: 'Calcium sensing, PTH and hypercalcemia',
  t30: [
    'The CaSR sets a steep inverse PTH–Ca²⁺ curve; ionized Ca²⁺ is defended within a narrow range.',
    'Hypercalcemia + high or inappropriately normal PTH = primary HPT (or FHH: check urine Ca²⁺).',
    'Hypercalcemia + suppressed PTH = malignancy (PTHrP, bone), granulomas, vitamin D, other.',
    'Hypocalcemia + low PTH: post-surgical hypoparathyroidism or severe Mg²⁺ deficiency.',
    'The hormone loop (PTH, calcitriol, FGF23) is on the renal page; this section is the gland view.'
  ],
  body: '<div class="grid2">' + card('Primary hyperparathyroidism', ul([
    'Usually a single adenoma; multigland disease in a minority, and familial syndromes (MEN1, MEN2A) more often have hyperplasia.',
    'Consequences: kidney stones and nephrocalcinosis, bone loss (cortical sites such as the distal radius), and symptoms of hypercalcemia.',
    'The Fifth International Workshop (Bilezikian 2022) lists criteria for surgery in asymptomatic disease, including age below 50, osteoporosis or fractures, kidney stones or reduced kidney function, and Ca²⁺ more than 1 mg/dL above normal.',
    'Localization imaging is for planning surgery, not for diagnosis (AAES, Wilhelm 2016).'
  ])) + card('Hypercalcemia of malignancy', table(['Mechanism', 'Example', 'Labs'], [
    ['PTHrP (humoral)', 'Squamous cancers, renal, breast', 'PTH ↓, PTHrP ↑'],
    ['Osteolytic metastases', 'Breast, myeloma', 'PTH ↓, PTHrP normal'],
    ['Calcitriol production', 'Lymphoma', 'PTH ↓, 1,25-(OH)₂D ↑'],
    ['Ectopic PTH (rare)', 'Various', 'PTH ↑']
  ]) + '<p class="note">Physiology of treatment: saline restores the volume-depleted, calciuric kidney; bisphosphonates or denosumab block osteoclasts; calcitonin works fast but briefly.</p>') + '</div>',
  figs: [caFig()],
  wrong: [
    ['CaSR set point normal', 'Primary HPT', 'Adenoma with shifted set point', 'Stones, bones, groans, moans; high Ca²⁺ with high PTH', 'Most are asymptomatic at diagnosis'],
    ['Renal CaSR normal', 'FHH', 'Inactivating CaSR variant', 'Mild high Ca²⁺, low urine Ca²⁺', 'Screen family; avoid unnecessary surgery'],
    ['PTH suppressed by high Ca²⁺', 'Humoral hypercalcemia of malignancy', 'PTHrP acts on the PTH receptor', 'Rapid-onset, severe hypercalcemia', 'Poor prognosis marker'],
    ['Parathyroid tissue intact', 'Post-surgical hypoparathyroidism', 'Gland removal or devascularization', 'Tingling, tetany, long QT, low Ca²⁺ with high phosphate', 'Transient or permanent'],
    ['Bone buffer balanced', 'Hungry bone syndrome', 'Avid bone uptake after parathyroidectomy', 'Severe hypocalcemia, low phosphate and Mg²⁺', 'Higher risk with severe preoperative bone disease']
  ],
  boxes: {
    pearl: ['Total calcium can be normal with a high ionized Ca²⁺ (low albumin) and vice versa: measure ionized Ca²⁺ when it matters.'],
    pit: ['Lithium and thiazides raise Ca²⁺ and PTH (lithium shifts the set point right); recheck off the drug if possible.'],
    hy: ['After thyroid or parathyroid surgery, ask about perioral tingling and check Ca²⁺ on day 1.']
  },
  case: { title: 'Mild hypercalcemia in a family', stem: 'A 40-year-old has Ca²⁺ 10.9 mg/dL, PTH 62 pg/mL (upper normal) and a 24-hour urine calcium of 40 mg. Her father had a "failed" parathyroidectomy.', qa: [
    ['Most likely diagnosis?', 'Familial hypocalciuric hypercalcemia: inactivating CaSR variant shifting the set point right in parathyroid and kidney.'],
    ['Why did the father\'s surgery fail?', 'All glands carry the variant; removing glands does not correct the sensing defect.']
  ] },
  quiz: { title: 'Calcium and PTH quiz', qs: [
    { stem: 'High Ca²⁺, inappropriately normal PTH and high urine calcium:', opts: ['FHH', 'Primary hyperparathyroidism', 'Malignancy', 'Vitamin D toxicity'], ans: 'b', exp: 'FHH has low urine calcium.' },
    { stem: 'Hypercalcemia with suppressed PTH and high PTHrP in a smoker:', opts: ['Squamous cell lung cancer', 'Sarcoidosis', 'Primary HPT', 'Thiazide use'], ans: 'a', exp: 'Humoral hypercalcemia of malignancy.' },
    { stem: 'Cinacalcet lowers PTH by:', opts: ['Blocking PTH receptors', 'Increasing CaSR sensitivity to Ca²⁺', 'Lowering vitamin D', 'Increasing renal phosphate excretion'], ans: 'b', exp: 'It is an allosteric CaSR activator (calcimimetic).' },
    { stem: 'Hypocalcemia unresponsive to IV calcium in a patient on long-term PPI:', opts: ['Check magnesium', 'Increase calcium dose only', 'Start calcitriol only', 'Order PTHrP'], ans: 'a', exp: 'Hypomagnesemia impairs PTH secretion and action.' },
    { stem: 'Why is saline the first treatment for hypercalcemia of malignancy?', opts: ['It binds calcium', 'Hypercalcemia causes nephrogenic DI and volume depletion, which increases renal Ca²⁺ reabsorption', 'It blocks PTHrP', 'It inhibits osteoclasts'], ans: 'b', exp: 'Restoring volume increases Ca²⁺ excretion.' }
  ] },
  links: '<a href="../renal/physiology.html#renal-mineral">renal: PTH, calcitriol, FGF23 and CKD-MBD</a>',
  sources: [REF.bilezikian, REF.wilhelm, TEXTS.williams]
});

// ======================= 8. ADH and water =======================
function adhFig() {
  const P = 'fw', OVK = 'siadh reset cdi ndi preg hypov';
  const fx = scale(260, 310, 80, 600), fy = scale(0, 10, 330, 40);
  const lin = (thr, slope = 0.5, max = 10) => smooth([[fx(260), fy(0)], [fx(thr), fy(0)], [fx(Math.min(310, thr + max / slope)), fy(Math.min(max, (310 - thr) * slope))]], 0);
  let s = axes({ x0: 80, x1: 600, y0: 40, y1: 330, xt: [260, 270, 280, 290, 300, 310], yt: [], fx, fy, xl: 'Plasma osmolality (mOsm/kg)', yl: 'ADH (relative)' });
  s += g({ 'data-s': '1 2 3 4 5', 'data-ovhide': OVK }, path(lin(282), 'ln horm', ' stroke-width="3"'));
  s += g({ 'data-s': '1' }, dash(fx(282), fy(0), fx(282), fy(4)) + text(fx(281), fy(1.2), 'osmotic threshold', 'sl', 'end'));
  s += g({ 'data-s': '2', 'data-ovhide': OVK }, text(fx(294), fy(4), 'small Posm rise → big ADH rise', 'ss', 'start'));
  s += g({ 'data-s': '3' }, dash(fx(293), fy(0), fx(293), fy(9.6)) + text(fx(293.5), fy(1.2), 'thirst threshold', 'sl acid', 'start'));
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': OVK }, path(lin(274, 0.8), 'ln base', ' stroke-width="2.6" stroke-dasharray="7 4"') + text(fx(261), fy(9.4), 'low volume: left shift, steeper', 'sl base', 'start'));
  s += stepBox('5', OVK, 380, 'Non-osmotic stimuli: nausea, pain, stress, hypoxia, drugs (SSRIs, carbamazepine, opioids)', 'they raise ADH regardless of osmolality: common causes of hospital hyponatremia');
  const ov = (k, d, lbl, x, y) => g({ 'data-ov': k }, path(lin(282), 'ln horm', ' stroke-width="2" opacity=".35"') + path(d, 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(x), fy(y), lbl, 'sl acid', 'start'));
  s += ov('siadh', smooth([[fx(260), fy(6)], [fx(310), fy(6.5)]], 0), 'ADH high whatever the Posm', 262, 7.4);
  s += sumBox('siadh', 380, 'SIADH: unregulated ADH release', 'water retained at any osmolality → hyponatremia with inappropriately concentrated urine');
  s += ov('reset', lin(270), 'Threshold reset lower', 262, 8);
  s += sumBox('reset', 380, 'Reset osmostat (a SIADH variant; also normal pregnancy)', 'Na⁺ stable at a lower level; urine dilutes normally after a water load');
  s += ov('cdi', smooth([[fx(260), fy(0.2)], [fx(310), fy(0.6)]], 0), 'Little or no ADH', 290, 2);
  s += sumBox('cdi', 380, 'Central diabetes insipidus', 'ADH fails to rise → dilute polyuria; hypernatremia if thirst or access to water fails');
  s += g({ 'data-ov': 'ndi' }, text(fx(262), fy(9), 'ADH rises normally (or high)', 'sl acid', 'start') + text(fx(262), fy(8.2), 'but V2/AQP2 do not respond', 'ss', 'start'));
  s += sumBox('ndi', 380, 'Nephrogenic diabetes insipidus', 'lithium, hypercalcemia, hypokalemia: ADH high, urine dilute, no desmopressin response');
  s += ov('preg', lin(274), 'Pregnancy: lower threshold', 262, 8);
  s += sumBox('preg', 380, 'Pregnancy', 'threshold falls by several mOsm/kg (hCG, relaxin): plasma Na⁺ is normally lower');
  s += ov('hypov', lin(274, 0.8), 'Hypovolemia: left + steeper', 262, 8);
  s += sumBox('hypov', 380, 'Hypovolemia and low effective volume (HF, cirrhosis)', 'baroreceptor input resets the curve: ADH released despite hypotonicity');
  return pfig({
    id: 'pf-adh', prefix: P, title: 'ADH release against plasma osmolality', tag: 'Stepwise · disorder overlays', w: 640, h: 434,
    label: 'ADH release as a function of plasma osmolality', desc: 'ADH is near zero below an osmotic threshold and rises steeply above it, with a higher thirst threshold and a left-shifted steeper curve with low volume, and overlays for SIADH, reset osmostat, central and nephrogenic diabetes insipidus, pregnancy and hypovolemia.',
    svg: s,
    steps: [
      ['Osmotic threshold', 'Below a threshold of roughly 280–285 mOsm/kg, ADH is essentially switched off and the kidney makes maximally dilute urine.'],
      ['Steep, linear rise', 'Above the threshold, ADH rises linearly and steeply; a rise of only a few mOsm/kg can take urine from dilute to concentrated.'],
      ['Thirst', 'Thirst switches on at a somewhat higher osmolality. Because intake is the only way to replace water, impaired thirst or no access to water is what turns water loss into hypernatremia.'],
      ['Volume resets the curve', 'Low effective volume shifts the curve left and makes it steeper: volume defense wins over tonicity (hypovolemic and edematous hyponatremia).'],
      ['Non-osmotic triggers', 'Nausea is one of the most potent ADH stimuli; pain, postoperative stress and many drugs add to it.']
    ],
    overlays: [
      ['siadh', 'SIADH', 'ADH is secreted independently of osmolality (tumors, especially small cell lung cancer; CNS and lung disease; drugs). Diagnosis needs euvolemia, low Posm, urine osmolality above about 100 and urine Na⁺ above about 30, with normal thyroid and adrenal function.'],
      ['reset', 'Reset osmostat', 'The osmostat works but at a lower set point: Na⁺ is mildly low and stable, and the patient can dilute urine after a water load. Treating it aggressively is unnecessary.'],
      ['cdi', 'Central DI', 'Pituitary or hypothalamic damage. Desmopressin replaces ADH; avoid fixed fluid regimens that ignore thirst.'],
      ['ndi', 'Nephrogenic DI', 'Kidney resistance: see the renal countercurrent section for the tubular mechanism.'],
      ['preg', 'Pregnancy', 'A physiological reset: plasma osmolality falls by several mOsm/kg early in pregnancy.'],
      ['hypov', 'Low volume', 'Large volume deficits override tonicity. Restoring volume removes the stimulus, causing a water diuresis and rapid Na⁺ rise.']
    ],
    cap: '<b>Overview.</b> ADH is an osmolality thermostat that volume can override. Step through, then overlay a disorder of water balance.'
  });
}

export const water = () => section({
  id: 'endo-water', label: 'Section 8', title: 'ADH, thirst and water disorders (endocrine view)',
  t30: [
    'ADH is off below an osmotic threshold (roughly 280–285 mOsm/kg) and rises steeply above it.',
    'Thirst switches on at a higher osmolality; hypernatremia needs failed thirst or no access to water.',
    'Low effective volume overrides tonicity (left shift): hyponatremia in hypovolemia, HF, cirrhosis.',
    'SIADH: euvolemic, Uosm > 100, UNa > 30, thyroid and adrenal function normal.',
    'Central DI responds to desmopressin; nephrogenic DI does not.'
  ],
  body: '<div class="grid2">' + card('Endocrine causes of hyponatremia', ul([
    'Glucocorticoid deficiency (primary or secondary): cortisol normally restrains ADH, so deficiency mimics SIADH.',
    'Mineralocorticoid deficiency (primary only): renal Na⁺ loss, hypovolemia, hyperkalemia.',
    'Severe hypothyroidism (myxedema): reduced free-water excretion; mild hypothyroidism rarely causes hyponatremia.',
    'Desmopressin therapy or overdose: antidiuresis with continued drinking.'
  ])) + card('After pituitary surgery', ul([
    'DI from stalk or posterior pituitary injury, usually within the first days.',
    'A later SIADH-like phase (release of stored ADH from degenerating neurons) may follow, sometimes then permanent DI: the "triphasic response".',
    'Measure Na⁺ and urine output frequently; thirst-guided drinking is safest when the patient is awake.',
    'Patients with DI and absent thirst (adipsic DI) need fixed water prescriptions and close monitoring.'
  ])) + '</div>',
  figs: [adhFig()],
  wrong: [
    ['ADH follows osmolality', 'SIADH', 'Ectopic or inappropriate pituitary ADH', 'Euvolemic hyponatremia', 'Small cell lung cancer, CNS, drugs'],
    ['Cortisol restrains ADH', 'Adrenal insufficiency', 'Loss of ADH restraint (± aldosterone loss)', 'Hyponatremia that looks like SIADH', 'Always check cortisol'],
    ['Pituitary releases ADH', 'Central DI', 'Neurohypophyseal damage', 'Dilute polyuria, high-normal Na⁺', 'Desmopressin'],
    ['Thirst intact', 'Adipsic hypernatremia', 'Hypothalamic osmoreceptor damage', 'Recurrent hypernatremia without thirst', 'Scheduled water intake'],
    ['Normal osmostat', 'Reset osmostat', 'Lower set point', 'Mild stable hyponatremia', 'Pregnancy (physiological), chronic illness']
  ],
  boxes: {
    pearl: ['Nausea alone can raise ADH dramatically: postoperative hyponatremia with hypotonic fluids is a classic setup.'],
    pit: ['Labeling hyponatremia as SIADH without checking cortisol misses adrenal insufficiency, which can be fatal.'],
    hy: ['Copeptin rises with ADH and is easier to measure: copeptin-based testing helps separate central DI from primary polydipsia.']
  },
  case: { title: 'Hyponatremia with a lung mass', stem: 'A 66-year-old smoker has Na⁺ 121 mmol/L, plasma osmolality 254 mOsm/kg, urine osmolality 560 mOsm/kg, urine Na⁺ 70 mmol/L, normal cortisol and TSH, and appears euvolemic. CT shows a central lung mass.', qa: [
    ['Where is this patient on the ADH curve?', 'Off the curve: ADH is high despite osmolality far below the threshold (SIADH, likely from small cell lung cancer).'],
    ['Why might 0.9% saline worsen Na⁺?', 'Urine osmolality (560) exceeds that of saline (about 308): the salt is excreted in concentrated urine and part of the water is kept.']
  ] },
  quiz: { title: 'ADH and water quiz', qs: [
    { stem: 'Which is the most potent non-osmotic ADH stimulus listed?', opts: ['Hyperglycemia', 'Nausea', 'Hypertension', 'Hypercalcemia'], ans: 'b', exp: 'Nausea causes large ADH release independent of osmolality.' },
    { stem: 'Hypernatremia develops in central DI mainly when:', opts: ['ADH is absent', 'Thirst or access to water is impaired', 'Urine is dilute', 'Na⁺ intake is high'], ans: 'b', exp: 'Intact thirst normally compensates for urinary water loss.' },
    { stem: 'A pregnant woman has Na⁺ 133 mmol/L, stable, and dilutes urine normally. Most likely:', opts: ['SIADH', 'Physiological reset of the osmostat', 'Adrenal insufficiency', 'Psychogenic polydipsia'], ans: 'b', exp: 'The osmotic threshold falls in pregnancy.' },
    { stem: 'Hyponatremia with hyperkalemia and hypotension suggests:', opts: ['SIADH', 'Primary adrenal insufficiency', 'Hypothyroidism', 'Reset osmostat'], ans: 'b', exp: 'Aldosterone loss adds hyperkalemia and volume loss to the cortisol effect.' },
    { stem: 'Urine osmolality 560 mOsm/kg in SIADH. Infusing 1 L of 0.9% saline (about 308 mOsm) will most likely:', opts: ['Raise Na⁺ substantially', 'Lower or not change Na⁺', 'Cause hypernatremia', 'Correct the SIADH'], ans: 'b', exp: 'The 308 mOsm is excreted in about 0.55 L of urine, so about 0.45 L of water is retained.' }
  ] },
  links: '<a href="../renal/physiology.html#renal-cc">renal: countercurrent and ADH action</a> · <a href="../renal/physiology.html#renal-nawater">renal: sodium vs water</a>',
  sources: [REF.bornstein, REF.fleseriu, TEXTS.williams, TEXTS.rose]
});

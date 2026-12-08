// Oncologic emergencies, part A: tumor lysis syndrome (timeline), malignant spinal cord compression, SVC syndrome.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, poly, line, axes } from '../../build/author/svg.mjs';
import { REF } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const G = (t, c, sd, a) => a * Math.exp(-((t - c) ** 2) / (2 * sd * sd));
const sig = x => 1 / (1 + Math.exp(-x));

// ======================= 1. Tumor lysis syndrome: the laboratory clock =======================
function tlsFig() {
  const P = 'ft', OVK = 'allo rasb hd spont';
  const X = t => 80 + (t + 24) / 192 * 520, Y0 = 200, Y = v => Y0 - v * 120;
  const curve = (f, a = -24, b = 168) => { const p = []; for (let t = a; t <= b; t += 3) p.push([X(t), Y(f(t))]); return poly(p); };
  const on = t => sig(t / 4);
  const fK = t => on(t) * G(t, 20, 14, 0.9);
  const fP = t => on(t) * G(t, 40, 22, 0.78);
  const fU = t => on(t) * G(t, 58, 30, 0.68);
  const fCa = t => -on(t) * G(t, 46, 26, 0.55);
  const fCr = t => on(t - 36) * 0.5 * sig((t - 66) / 10) * (1 - 0.35 * sig((t - 130) / 15));
  let s = '';
  s += axes({ x0: 80, x1: 600, y0: 50, y1: 290, xt: [], yt: [] });
  [-24, 0, 24, 48, 72, 96, 120, 144, 168].forEach(t => { s += line(X(t), 290, X(t), 294, ' style="stroke:var(--c-mut)"') + text(X(t), 306, t === 0 ? '0' : (t > 0 ? '+' : '') + t + ' h'); });
  s += text(340, 324, 'hours from the start of cytotoxic therapy (schematic, not to scale)');
  s += line(80, Y0, 600, Y0, ' style="stroke:var(--c-mut)" stroke-dasharray="3 4"') + text(596, Y0 - 5, 'normal', 'ss', 'end');
  s += text(68, 66, '↑', 'sl', 'end') + text(68, 284, '↓', 'sl', 'end');
  s += line(X(0), 50, X(0), 290, ' style="stroke:var(--c-ink)" stroke-width="1.4"') + text(X(0) + 4, 62, 'chemo starts', 'ss', 'start');
  // window of Cairo–Bishop definition: 3 days before to 7 days after
  s += g({ 'data-s': '1' }, `<rect x="${X(-24)}" y="40" width="${X(168) - X(-24)}" height="8" rx="3" class="ovfill"/>` + text(X(-24) + 4, 36, 'Cairo–Bishop window: 3 days before to 7 days after therapy (window extends off this axis)', 'ss', 'start'));
  s += g({ 'data-s': '2' }, path(curve(fK), 'ln art') + text(X(20), Y(fK(20)) - 8, 'K⁺', 'sl art'));
  s += g({ 'data-s': '3' }, path(curve(fP), 'ln horm', ' stroke-dasharray="8 4"') + text(X(40) + 18, Y(fP(40)) - 6, 'PO₄³⁻', 'sl horm', 'start') +
    path(curve(fCa), 'ln nerve', ' stroke-dasharray="2 4"') + text(X(46), Y(fCa(46)) + 16, 'Ca²⁺ (falls as Ca–PO₄ precipitates)', 'sl nerve'));
  s += g({ 'data-s': '4', 'data-ovhide': 'rasb' }, path(curve(fU), 'ln acid', ' stroke-dasharray="12 4 2 4"') + text(X(70) + 8, Y(fU(70)) - 4, 'uric acid', 'sl acid', 'start'));
  s += g({ 'data-s': '5' }, path(curve(fCr), 'ln vein', ' stroke-width="3.2"') + text(X(150), Y(fCr(150)) - 8, 'creatinine (AKI)', 'sl vein'));
  s += stepBox('1', OVK, 340, 'Risk is set before the first dose: tumor type, bulk, LDH, kidney function', 'Lab TLS needs two or more abnormalities in the window; clinical TLS adds AKI, arrhythmia or seizure');
  s += stepBox('2', OVK, 340, 'Potassium rises first (hours): the change that kills', 'Telemetry and K⁺ every 4–6 h in high-risk patients during the first 24–72 h');
  s += stepBox('3', OVK, 340, 'Phosphate then calcium: Ca × PO₄ precipitates in tubules and tissue', 'Treat only symptomatic hypocalcemia: calcium given for a number feeds precipitation');
  s += stepBox('4', OVK, 340, 'Uric acid peaks later as purines are catabolized', 'Crystallizes in acidic tubular fluid: obstructive nephropathy');
  s += stepBox('5', OVK, 340, 'AKI follows and removes the route of excretion for K⁺ and PO₄³⁻', 'Oliguria with rising K⁺ or PO₄³⁻ is the trigger to call nephrology for dialysis');
  // overlays
  s += g({ 'data-ov': 'allo' }, path(curve(t => fU(t) * 0.55), 'ln acid', ' stroke-dasharray="12 4 2 4"') + text(X(90), Y(fU(90) * 0.55) - 8, 'uric acid on allopurinol', 'ss acid', 'start'));
  s += sumBox('allo', 340, 'Allopurinol blocks new uric acid formation, starting 1–2 days before therapy', 'Does not lower uric acid already formed; xanthine can precipitate instead');
  s += g({ 'data-ov': 'rasb' }, path(curve(t => fU(t) * (t > 30 ? Math.max(0.08, 1 - (t - 30) / 8) : 1)), 'ln acid', ' stroke-dasharray="12 4 2 4"') + text(X(34) + 6, 120, 'rasburicase: urate falls within hours', 'ss acid', 'start'));
  s += sumBox('rasb', 340, 'Rasburicase converts existing uric acid to soluble allantoin', 'Check G6PD first (H₂O₂ → hemolysis, methemoglobinemia); keep samples on ice');
  s += g({ 'data-ov': 'hd' }, `<rect x="${X(60)}" y="50" width="${X(120) - X(60)}" height="240" class="ovfill"/>` + text(X(90), 96, 'dialysis zone', 'sl acid'));
  s += sumBox('hd', 340, 'Dialysis: refractory K⁺, rising PO₄³⁻, volume overload or oliguria despite fluids', 'Intermittent HD clears K⁺ fastest; phosphate rebounds, so continuous therapy is common');
  s += g({ 'data-ov': 'spont' }, `<rect x="${X(-24)}" y="50" width="${X(0) - X(-24)}" height="240" class="ovfill"/>` + text(X(-12), 120, 'before', 'sl acid') + text(X(-12), 135, 'therapy', 'sl acid'));
  s += sumBox('spont', 340, 'Spontaneous TLS: Burkitt, lymphoblastic leukemia, bulky high-grade lymphoma', 'High uric acid with little phosphate rise at presentation; start protection at once');
  return pfig({
    id: 'pf-tlsclock', prefix: P, title: 'The TLS clock: which lab moves when', tag: 'Stepwise timeline · prevention overlays', w: 640, h: 396,
    label: 'Schematic timeline of laboratory changes in tumor lysis syndrome',
    desc: 'Curves over the first week after cytotoxic therapy: potassium rises first within hours, phosphate next with a reciprocal fall in calcium, uric acid peaks later and creatinine rises last as acute kidney injury develops. Overlays show the effect of allopurinol and rasburicase on uric acid, the dialysis window and spontaneous tumor lysis before therapy. Each curve has its own dash pattern and label.',
    svg: s,
    steps: [
      ['Risk and definition', 'Laboratory TLS is two or more of hyperuricemia, hyperkalemia, hyperphosphatemia or hypocalcemia within 3 days before to 7 days after starting therapy; clinical TLS adds AKI, arrhythmia or seizure (Cairo &amp; Bishop 2004; Howard 2011).'],
      ['Potassium', 'Cytosolic K⁺ is released as cells lyse; it is the earliest and most lethal change.'],
      ['Phosphate and calcium', 'Malignant cells contain more phosphate than normal cells. Calcium phosphate precipitates in tubules and tissue, and serum calcium falls.'],
      ['Uric acid', 'Released nucleic acids are degraded through hypoxanthine and xanthine to uric acid by xanthine oxidase.'],
      ['Kidney injury', 'Crystal nephropathy and volume depletion cause AKI, which removes the main excretion route for potassium and phosphate.']
    ],
    overlays: [
      ['allo', 'Allopurinol', 'Intermediate risk: allopurinol plus hydration. Lower dose in kidney disease; reduce azathioprine and mercaptopurine doses.'],
      ['rasb', 'Rasburicase', 'High risk or uric acid already high. Contraindicated in G6PD deficiency. Draw uric acid samples on ice because the enzyme keeps working in the tube.'],
      ['hd', 'Dialysis', 'Hyperkalemia, hyperphosphatemia or volume overload not controlled medically, especially with oliguria.'],
      ['spont', 'Spontaneous TLS', 'Very proliferative tumors can lyse before any treatment; the first sign may be AKI with a very high uric acid.']
    ],
    cap: '<b>Overview.</b> Use Next to see the order in which the labs move after cytotoxic therapy, then overlay a prevention or rescue step. The mechanism diagram is on the <a href="../heme/physiology.html#pf-tls">hematology TLS figure</a>.'
  });
}

export const tls = () => section({
  id: 'onc-tls', label: 'Section 1', title: 'Tumor lysis syndrome: risk, monitoring and rescue',
  t30: [
    'Rapid tumor cell death releases K⁺, phosphate and nucleic acids (→ uric acid).',
    'Order: K⁺ first (hours), then phosphate with falling calcium, then uric acid, then creatinine.',
    'Highest risk: Burkitt lymphoma, lymphoblastic leukemia, high-count AML or CLL on venetoclax, bulky disease, high LDH, pre-existing CKD.',
    'Prevent with IV fluids plus allopurinol (intermediate risk) or rasburicase (high risk; not in G6PD deficiency).',
    'Treat hyperkalemia as an emergency; dialyze early for refractory K⁺, phosphate or oliguria.'
  ],
  body: '<div class="grid2">' + card('Risk features', ul([
    '<b>Tumor:</b> Burkitt, lymphoblastic leukemia or lymphoma, diffuse large B-cell with bulk, AML with high blast count; solid tumors rarely.',
    '<b>Burden:</b> bulky disease, high LDH, high white count, marrow or organ infiltration.',
    '<b>Therapy:</b> very effective first cycles; venetoclax in CLL needs a ramp-up schedule with labs.',
    '<b>Host:</b> CKD, oliguria, volume depletion, nephrotoxins, pre-existing high uric acid.'
  ])) + card('Cairo–Bishop laboratory criteria (adults)', table(['Analyte', 'Threshold'], [
    ['Uric acid', '≥ 8 mg/dL (476 µmol/L)'],
    ['Potassium', '≥ 6 mmol/L'],
    ['Phosphate', '≥ 4.5 mg/dL (1.45 mmol/L)'],
    ['Calcium', '≤ 7 mg/dL (1.75 mmol/L)'],
    ['Clinical TLS', 'Lab TLS + creatinine ≥ 1.5 × ULN, arrhythmia, seizure or death']
  ]) + '<p class="note">Two or more abnormalities, 3 days before to 7 days after therapy. The original also counts a 25% change from baseline; Howard 2011 suggests dropping that and counting symptomatic hypocalcemia.<!-- VERIFY: Cairo–Bishop thresholds and the 25% rule (VERIFY.md #104) --></p>') + '</div><p class="note">' + def('Rasburicase', 'Recombinant urate oxidase: converts uric acid to allantoin plus hydrogen peroxide; contraindicated in G6PD deficiency because of hemolysis and methemoglobinemia.') + ' acts in hours; ' + def('allopurinol', 'Xanthine oxidase inhibitor: prevents new uric acid but raises xanthine, which can itself precipitate.') + ' acts over days. Urine alkalinization is no longer recommended because it favors calcium phosphate precipitation (Howard 2011).</p>',
  figs: [tlsFig()],
  wrong: [
    ['K⁺ handling', 'Hyperkalemia from lysis', 'Cytosolic K⁺ release, AKI', 'Peaked T, wide QRS, sudden death', 'Calcium, insulin–glucose, then removal; dialysis if refractory'],
    ['Ca × PO₄ solubility', 'Hyperphosphatemia', 'Phosphate-rich tumor cells', 'Hypocalcemia, tetany, nephrocalcinosis', 'Do not correct asymptomatic hypocalcemia'],
    ['Urate excretion', 'Uric acid nephropathy', 'Tubular crystals in acid urine', 'Oliguric AKI, very high uric acid', 'Rasburicase; check G6PD'],
    ['Tubular flow', 'Volume depletion', 'Vomiting, poor intake, third-spacing', 'Concentrated urine, rising creatinine', 'Hydration with a target urine output; diuretic only if overloaded'],
    ['Purine pathway', 'Xanthine nephropathy', 'Allopurinol raises xanthine', 'AKI despite normal uric acid', 'Hydration; rasburicase does not act on xanthine']
  ],
  boxes: {
    pearl: ['Potassium moves first: in high-risk patients check labs every few hours for the first day, not just each morning.', 'Pseudohyperkalemia: very high white counts leak K⁺ in the tube; confirm with a heparinized whole-blood sample.'],
    pit: ['Uric acid measured without ice after rasburicase is falsely low.', 'Calcium replacement for an asymptomatic low calcium increases calcium phosphate deposition.'],
    hy: ['Spontaneous TLS (AKI, very high uric acid) can be the presenting feature of Burkitt lymphoma or acute leukemia.']
  },
  case: { title: 'Day 1 of induction', stem: 'A 24-year-old man with Burkitt lymphoma and LDH 3,400 U/L starts chemotherapy. Eight hours later: K⁺ 6.6, phosphate 7.8 mg/dL, calcium 6.9 mg/dL, uric acid 11 mg/dL, creatinine 2.1 from 0.9; urine output 20 mL/h. ECG: peaked T waves. G6PD normal.', qa: [
    ['What now?', 'Clinical TLS. IV calcium for the ECG changes, insulin with glucose, rasburicase, cardiac monitoring and urgent nephrology review.'],
    ['Dialysis?', 'Likely: oliguric AKI with rising K⁺ and phosphate. Continuous therapy limits phosphate rebound.']
  ] },
  quiz: { title: 'TLS quiz', qs: [
    { stem: 'The earliest laboratory change after lysis:', opts: ['Uric acid', 'Potassium', 'Creatinine', 'Calcium'], ans: 'b', exp: 'Cytosolic K⁺ is released at once.' },
    { stem: 'Rasburicase is contraindicated in:', opts: ['CKD', 'G6PD deficiency', 'Gout', 'Hypocalcemia'], ans: 'b', exp: 'H₂O₂ causes hemolysis.' },
    { stem: 'Asymptomatic calcium 6.9 mg/dL with phosphate 8 mg/dL:', opts: ['IV calcium gluconate', 'Do not give calcium; treat the phosphate', 'Calcitriol', 'Bicarbonate'], ans: 'b', exp: 'Calcium feeds precipitation.' },
    { stem: 'Allopurinol lowers:', opts: ['Existing uric acid', 'New uric acid formation', 'Xanthine', 'Phosphate'], ans: 'b', exp: 'It raises xanthine.' },
    { stem: 'Urine alkalinization in TLS:', opts: ['Routine', 'Not recommended', 'Required with rasburicase', 'Treats hyperkalemia'], ans: 'b', exp: 'Favors calcium phosphate precipitation.' }
  ] },
  links: '<a href="../heme/physiology.html#pf-tls">hematology: TLS mechanism</a> · <a href="../lytes/tools.html">electrolytes tool: potassium and calcium</a> · <a href="../renal/physiology.html">nephrology: AKI</a>',
  sources: [REF.cairo, REF.howard]
});

// ======================= 2. Malignant spinal cord compression =======================
function msccFig() {
  const P = 'fm', OVK = 'dex surg rt cauda';
  let s = '';
  // sagittal spine: vertebral bodies (left), canal with cord, spinous processes (right)
  const top = 30, hV = 44, gap = 10, bx = 150, bw = 100;
  for (let i = 0; i < 6; i++) {
    const y = top + i * (hV + gap);
    s += `<rect x="${bx}" y="${y}" width="${bw}" height="${hV}" rx="8" class="tis"/>` + `<rect x="${bx}" y="${y + hV}" width="${bw}" height="${gap}" class="lum"/>`;
    s += `<path d="M${bx + bw + 58} ${y + 6} L${bx + bw + 120} ${y + 18} L${bx + bw + 118} ${y + 32} L${bx + bw + 58} ${y + 34} Z" class="tis"/>`;
  }
  s += text(bx + bw / 2, top - 8, 'vertebral bodies', 'ss') + text(bx + bw + 92, top - 8, 'posterior elements', 'ss');
  // canal and cord
  s += `<rect x="${bx + bw + 8}" y="${top - 4}" width="44" height="330" rx="4" class="lum"/>`;
  s += `<path d="M${bx + bw + 22} ${top - 4} L${bx + bw + 22} 330 Q${bx + bw + 30} 346 ${bx + bw + 38} 330 L${bx + bw + 38} ${top - 4}" class="nerve" style="fill-opacity:.35"/>`;
  s += text(bx + bw + 30, 352, 'conus', 'ss');
  // metastasis in 3rd body
  const my = top + 2 * (hV + gap);
  s += g({ 'data-s': '1' }, `<circle cx="${bx + bw - 34}" cy="${my + hV / 2}" r="18" class="acid" style="fill-opacity:.55"/>` + text(bx - 8, my + hV / 2 - 4, 'metastasis', 'sl acid', 'end') + text(bx - 8, my + hV / 2 + 11, 'in the body', 'ss', 'end'));
  s += g({ 'data-s': '2' }, `<path d="M${bx + bw - 6} ${my - 2} Q${bx + bw + 26} ${my + hV / 2} ${bx + bw - 6} ${my + hV + 2} Z" class="acid" style="fill-opacity:.55"/>` + text(bx - 8, my + hV + 26, 'epidural extension', 'sl acid', 'end') + text(bx - 8, my + hV + 41, 'or collapse', 'ss', 'end'));
  s += g({ 'data-s': '3' }, `<rect x="${bx + bw + 16}" y="${my - 30}" width="28" height="30" class="ovfill"/>` + `<rect x="${bx + bw + 16}" y="${my + hV}" width="28" height="40" class="ovfill"/>` + text(bx + bw + 64, my - 20, 'venous congestion', 'ss vein', 'start') + text(bx + bw + 64, my - 7, 'and vasogenic edema', 'ss vein', 'start'));
  // right-side symptom panel
  const sx = 440;
  s += `<rect x="${sx}" y="30" width="180" height="300" rx="10" class="box"/>` + text(sx + 90, 50, 'Symptoms, in order', 'sl');
  const sym = [['1', 'Back pain', 'worse lying, at night, cough'], ['2', 'Radicular pain', 'band-like in the chest'], ['3', 'Weakness', 'legs, often symmetric'], ['4', 'Sensory level', 'a few segments below'], ['5', 'Bladder, bowel', 'retention: a late sign']];
  sym.forEach(([k, a, b], i) => { s += g({ 'data-s': k }, text(sx + 14, 80 + i * 50, a, 'sl', 'start') + text(sx + 14, 96 + i * 50, b, 'ss', 'start')); });
  s += stepBox('1', OVK, 368, 'Hematogenous metastasis to the vertebral body (breast, lung, prostate, myeloma, kidney)', 'Most cases are thoracic; back pain precedes weakness, often by weeks');
  s += stepBox('2', OVK, 368, 'Tumor grows into the epidural space, or the body collapses backward', 'MRI of the whole spine: lesions at more than one level are common');
  s += stepBox('3', OVK, 368, 'Compression blocks the epidural venous plexus: edema, then ischemia', 'Dexamethasone reduces the edema; ischemia becomes irreversible over hours to days');
  s += stepBox('4', OVK, 368, 'Corticospinal and spinothalamic tracts fail: weakness and a sensory level', 'The level is often several segments below the lesion: image the whole spine');
  s += stepBox('5', OVK, 368, 'Autonomic fibres: urinary retention, constipation, saddle loss', 'Function at the start of treatment predicts function at the end');
  // overlays
  s += g({ 'data-ov': 'dex' }, `<rect x="${bx + bw + 16}" y="${my - 30}" width="28" height="${hV + 70}" class="ovfill"/>` + text(bx + bw + 64, my + hV + 24, 'edema shrinks', 'sl base', 'start'));
  s += sumBox('dex', 368, 'Dexamethasone at once on suspicion with a neurologic deficit; taper after definitive therapy', 'Hold until biopsy if lymphoma is suspected and the patient is stable: steroids can obscure the diagnosis');
  s += g({ 'data-ov': 'surg' }, xm(bx + bw + 8, my + hV / 2, 12) + text(bx + bw + 64, my + hV / 2 + 4, 'decompress + stabilize', 'sl base', 'start'));
  s += sumBox('surg', 368, 'Surgery then radiotherapy: more patients walking than radiotherapy alone (84% vs 57%)', 'Patchell 2005: single-level compression, expected survival over 3 months, not radiosensitive tumor');
  s += g({ 'data-ov': 'rt' }, `<rect x="${bx - 4}" y="${my - 30}" width="${bw + 64}" height="${hV + 60}" rx="6" class="ovfill"/>` + text(bx - 8, my - 14, 'radiation field', 'sl base', 'end'));
  s += sumBox('rt', 368, 'Radiotherapy alone: radiosensitive tumors (lymphoma, myeloma, small cell, seminoma)', 'Also for poor surgical candidates; stereotactic body radiotherapy for selected lesions');
  s += g({ 'data-ov': 'cauda' }, `<rect x="${bx + bw + 8}" y="300" width="44" height="54" class="ovfill"/>` + text(bx + bw + 64, 318, 'below L1–L2:', 'sl acid', 'start') + text(bx + bw + 64, 333, 'cauda equina', 'sl acid', 'start'));
  s += sumBox('cauda', 368, 'Cauda equina: lower motor neuron signs, areflexia, saddle anesthesia, retention', 'The cord ends near L1–L2; below it, compression hits roots, not cord');
  return pfig({
    id: 'pf-mscc', prefix: P, title: 'Malignant spinal cord compression: from back pain to paraplegia', tag: 'Stepwise · treatment overlays', w: 640, h: 424,
    label: 'Sagittal spine showing a vertebral metastasis compressing the spinal cord',
    desc: 'Six vertebrae seen from the side with the spinal canal and cord behind them. A metastasis in one vertebral body grows into the epidural space and compresses the cord, with venous congestion above and below. A panel lists symptoms in the order they appear. Overlays show dexamethasone, surgical decompression, radiotherapy and the cauda equina level.',
    svg: s,
    steps: [
      ['Vertebral metastasis', 'Tumors that seed bone (breast, lung, prostate, kidney, myeloma) reach the vertebral body through the blood. Back pain is the first symptom in most patients (Lawton 2019).'],
      ['Epidural extension', 'The tumor grows into the epidural space or the body collapses and pushes bone backward.'],
      ['Edema and ischemia', 'Venous outflow is blocked, causing vasogenic edema; prolonged compression causes cord infarction.'],
      ['Long tracts', 'Weakness and a sensory level follow; the level on examination may be well below the anatomical lesion.'],
      ['Autonomic loss', 'Bladder and bowel dysfunction are late signs and predict a poor functional outcome.']
    ],
    overlays: [
      ['dex', 'Dexamethasone', 'Reduces vasogenic edema and pain; started on clinical suspicion in a patient with deficits, before imaging is complete.'],
      ['surg', 'Surgery', 'Decompression with stabilization followed by radiotherapy kept more patients ambulatory, and for longer, than radiotherapy alone in Patchell 2005.'],
      ['rt', 'Radiotherapy', 'Primary treatment for radiosensitive tumors and for patients who are not surgical candidates.'],
      ['cauda', 'Cauda equina', 'Compression below the conus affects nerve roots: flaccid weakness, areflexia and saddle anesthesia.']
    ],
    cap: '<b>Overview.</b> A cancer patient with new back pain has cord compression until imaging says otherwise. Step through the sequence, then overlay a treatment.'
  });
}

export const mscc = () => section({
  id: 'onc-mscc', label: 'Section 2', title: 'Malignant spinal cord compression',
  t30: [
    'New or worse back pain in a patient with cancer: think cord compression before deficits appear.',
    'Gadolinium MRI of the whole spine; multiple levels are common.',
    'Dexamethasone at once when there is a deficit; then surgery or radiotherapy within 24 hours.',
    'Surgery plus radiotherapy beats radiotherapy alone for selected patients (Patchell 2005).',
    'Ambulatory status at the start of treatment is the strongest predictor of walking afterward.'
  ],
  body: '<div class="grid2">' + card('Red flags in back pain with cancer', ul([
    'Thoracic pain, pain worse lying down or at night, pain with cough or straining.',
    'Band-like radicular pain around the chest or abdomen.',
    'Any new leg weakness, numbness, unsteady gait or a sensory level.',
    'Urinary retention (check a bladder scan), constipation, saddle numbness.',
    'Known bone metastases; tenderness over a spinous process.'
  ])) + card('Who gets which treatment', table(['Situation', 'Usual first-line'], [
    ['Single level, good performance status, radioresistant tumor', 'Surgical decompression, then radiotherapy'],
    ['Spinal instability or bone in the canal', 'Surgery (stabilization)'],
    ['Lymphoma, myeloma, small cell, germ cell', 'Radiotherapy (± chemotherapy)'],
    ['Poor prognosis or not fit for surgery', 'Radiotherapy, analgesia, rehabilitation'],
    ['Paraplegic for more than about 48 h', 'Recovery unlikely; palliative radiotherapy for pain']
  ]) + '<p class="note">A common regimen is dexamethasone 10 mg IV then 4 mg every 6 hours; higher doses add toxicity without clear benefit.<!-- VERIFY: dexamethasone regimen and 48-h paraplegia statement (VERIFY.md #105) --></p>') + '</div>',
  figs: [msccFig()],
  wrong: [
    ['Epidural space', 'Epidural metastasis', 'Vertebral body tumor grows backward', 'Back pain, then weakness', 'Whole-spine MRI; steroids; surgery or radiotherapy'],
    ['Bone strength', 'Pathologic fracture', 'Collapse pushes bone into the canal', 'Sudden pain, deformity, deficit', 'Surgery for instability (spine instability score)'],
    ['Cord blood flow', 'Cord infarction', 'Venous congestion then arterial compromise', 'Rapid, often irreversible paraplegia', 'Treat within hours of a deficit'],
    ['Roots below the conus', 'Cauda equina syndrome', 'Lumbosacral metastasis', 'Areflexia, saddle anesthesia, retention', 'Same pathway; image the lumbosacral spine'],
    ['Diagnosis of lymphoma', 'Steroids before biopsy', 'Lympholysis', 'Nondiagnostic tissue', 'If stable and lymphoma suspected, biopsy first']
  ],
  boxes: {
    pearl: ['Most compressions are thoracic; the sensory level often lies below the lesion, so image the whole spine.', 'Pain on lying flat that is relieved by sitting up points to an epidural lesion.'],
    pit: ['Waiting for weakness before imaging: the best outcome belongs to patients still walking.', 'Plain films and CT miss epidural disease; MRI is the test.'],
    hy: ['In about a fifth of patients, cord compression is the first sign of the cancer (commonly lung, myeloma, lymphoma, prostate).<!-- VERIFY: proportion presenting with MSCC as the first manifestation (VERIFY.md #105) -->']
  },
  case: { title: 'Back pain in metastatic prostate cancer', stem: 'A 71-year-old man with castration-resistant prostate cancer has 3 weeks of mid-thoracic pain that wakes him at night, and since yesterday his legs feel heavy. Power 4/5 in both legs, brisk reflexes, sensory level at T10, post-void residual 450 mL.', qa: [
    ['First steps?', 'Dexamethasone now, urinary catheter, urgent whole-spine MRI and same-day spine surgery and radiation oncology review.'],
    ['MRI: single T7 lesion with cord compression, stable spine, expected survival more than 3 months. Plan?', 'Decompressive surgery followed by radiotherapy (Patchell 2005), then rehabilitation.']
  ] },
  quiz: { title: 'Cord compression quiz', qs: [
    { stem: 'The first symptom in most patients:', opts: ['Urinary retention', 'Back pain', 'Leg weakness', 'Sensory level'], ans: 'b', exp: 'Often weeks before deficits.' },
    { stem: 'Imaging of choice:', opts: ['Plain radiographs', 'CT of the symptomatic level', 'MRI of the whole spine', 'Bone scan'], ans: 'c', exp: 'Multiple levels are common.' },
    { stem: 'Best predictor of walking after treatment:', opts: ['Tumor type alone', 'Ambulatory status at diagnosis', 'Steroid dose', 'Number of levels'], ans: 'b', exp: 'Treat before weakness.' },
    { stem: 'Patchell 2005 compared:', opts: ['Two steroid doses', 'Surgery + radiotherapy vs radiotherapy', 'SBRT vs conventional', 'Bisphosphonate vs placebo'], ans: 'b', exp: '84% vs 57% walking.' },
    { stem: 'Flaccid legs, absent ankle reflexes, saddle anesthesia:', opts: ['Thoracic cord compression', 'Cauda equina compression', 'Brain metastasis', 'Myopathy'], ans: 'b', exp: 'Roots below the conus.' }
  ] },
  links: '<a href="../neuro/physiology.html">neurology: spinal tracts</a> · <a href="../neuro/anatomy.html">neurology anatomy</a>',
  sources: [REF.lawton, REF.patchell]
});

// ======================= 3. Superior vena cava syndrome =======================
function svcFig() {
  const P = 'fs', OVK = 'stent clot lymph airway';
  let s = '';
  // heart and great veins (frontal view)
  s += `<path d="M260 260 C250 330 330 360 380 344 C430 330 440 280 410 250 C380 222 290 226 260 260 Z" class="tis"/>` + text(350, 300, 'heart', 'ss');
  s += `<rect x="286" y="120" width="30" height="130" rx="10" class="vein" style="fill-opacity:.4"/>` + text(322, 146, 'SVC', 'sl vein', 'start');
  s += path('M301 124 C270 100 220 90 150 86', 'ln vein', ' stroke-linecap="round" style="stroke-width:14px;stroke-opacity:.5"') + text(150, 74, 'R brachiocephalic', 'ss vein');
  s += path('M301 124 C340 96 420 90 500 90', 'ln vein', ' stroke-linecap="round" style="stroke-width:14px;stroke-opacity:.5"') + text(500, 76, 'L brachiocephalic', 'ss vein');
  s += path('M150 86 L90 86', 'ln vein', ' stroke-linecap="round" style="stroke-width:12px;stroke-opacity:.4"') + text(84, 104, 'arm', 'ss', 'end');
  s += path('M150 86 L150 30', 'ln vein', ' stroke-linecap="round" style="stroke-width:12px;stroke-opacity:.4"') + text(150, 24, 'jugular: head and neck', 'ss');
  // azygos arching from behind into SVC
  s += path('M316 168 C350 160 372 176 380 214 L380 330', 'ln vein', ' stroke-dasharray="6 3" style="stroke-width:5px"') + text(392, 230, 'azygos', 'ss vein', 'start') + text(392, 244, '(posterior)', 'ss', 'start');
  // trachea and right main bronchus
  s += `<rect x="330" y="20" width="20" height="104" rx="6" class="lum"/>` + text(356, 40, 'trachea', 'ss', 'start');
  s += g({ 'data-s': '1' }, text(320, 386, 'thin-walled, low-pressure vein boxed in by trachea, nodes, aorta and sternum', 'ss'));
  // tumor
  s += g({ 'data-s': '2' }, `<ellipse cx="248" cy="172" rx="44" ry="36" class="acid" style="fill-opacity:.5"/>` + text(200, 160, 'right paratracheal', 'sl acid', 'end') + text(200, 175, 'mass or nodes', 'ss', 'end'));
  s += g({ 'data-s': '3' }, text(560, 160, 'Above azygos:', 'sl', 'middle') + text(560, 176, 'drains down the azygos', 'ss') + text(560, 214, 'At or below azygos:', 'sl') + text(560, 230, 'chest-wall veins to IVC', 'ss') + text(560, 246, '(more severe)', 'ss'));
  s += g({ 'data-s': '4' }, path('M70 120 C76 180 84 250 100 330', 'ln vein', ' stroke-dasharray="3 4"') + path('M52 120 C50 190 60 260 74 330', 'ln vein', ' stroke-dasharray="3 4"') + text(40, 346, 'chest-wall collaterals', 'ss vein', 'start'));
  s += g({ 'data-s': '5' }, text(160, 46, 'face and neck swelling', 'sl acid', 'start') );
  s += stepBox('1', OVK, 400, 'The SVC carries head, neck and arm blood at low pressure: easily compressed', 'Collaterals take weeks to develop; speed of obstruction sets the severity');
  s += stepBox('2', OVK, 400, 'Malignant cause in most: lung cancer (often small cell) then non-Hodgkin lymphoma', 'Intravascular devices (catheters, pacemaker leads) cause a growing share via thrombosis');
  s += stepBox('3', OVK, 400, 'The level relative to the azygos decides the collateral route', 'Obstruction below the azygos forces flow through chest-wall veins to the IVC');
  s += stepBox('4', OVK, 400, 'Dilated chest-wall veins; arm and face edema; worse lying down or bending', 'Pemberton sign: raising both arms causes facial plethora');
  s += stepBox('5', OVK, 400, 'The danger is airway (laryngeal edema, stridor) and brain (cerebral edema)', 'Stridor or confusion makes it an emergency: stent first, diagnose after');
  // overlays
  s += g({ 'data-ov': 'stent' }, `<rect x="292" y="128" width="18" height="110" rx="4" class="base" style="fill-opacity:.35"/>` + text(270, 236, 'stent', 'sl base', 'end'));
  s += sumBox('stent', 400, 'Endovascular stent: relief within days, does not compromise later biopsy', 'First choice for severe symptoms; also when cancer therapy will act slowly');
  s += g({ 'data-ov': 'clot' }, `<rect x="290" y="150" width="22" height="70" rx="4" class="art" style="fill-opacity:.55"/>` + text(270, 236, 'catheter thrombus', 'sl art', 'end'));
  s += sumBox('clot', 400, 'Device-related thrombosis: anticoagulate; remove the catheter if not needed', 'Catheter-directed lysis or stenting for severe or refractory cases');
  s += g({ 'data-ov': 'lymph' }, text(200, 214, 'chemo-sensitive', 'sl base', 'end'));
  s += sumBox('lymph', 400, 'Get tissue first in a stable patient: small cell and lymphoma respond to chemotherapy', 'Empiric steroids or radiation before biopsy can make the diagnosis impossible');
  s += g({ 'data-ov': 'airway' }, `<rect x="326" y="16" width="28" height="112" rx="8" class="ovfill"/>` + text(356, 64, 'stridor', 'sl acid', 'start'));
  s += sumBox('airway', 400, 'Stridor, laryngeal edema or confusion: emergency stent ± airway management', 'Head up, oxygen; steroids help steroid-responsive tumors and radiation edema');
  return pfig({
    id: 'pf-svc', prefix: P, title: 'SVC syndrome: obstruction, collaterals and what to do first', tag: 'Stepwise · cause and treatment overlays', w: 640, h: 456,
    label: 'Frontal diagram of the superior vena cava compressed by a mediastinal mass',
    desc: 'The heart with the superior vena cava formed by the right and left brachiocephalic veins, the azygos vein entering from behind, and the trachea. A right paratracheal mass compresses the SVC; collaterals run down the chest wall. Overlays show an endovascular stent, catheter-related thrombosis, the need for tissue in chemo-sensitive tumors, and airway compromise.',
    svg: s,
    steps: [
      ['Anatomy', 'The SVC is a thin-walled, low-pressure vessel surrounded by rigid structures and lymph nodes that drain the right lung (Wilson 2007).'],
      ['Causes', 'Most malignant cases are lung cancer or non-Hodgkin lymphoma; thrombosis around catheters and pacemaker leads is the main benign cause.'],
      ['Level and collaterals', 'Blood bypasses the block through the azygos system if the obstruction is above it, otherwise through chest-wall and other collaterals.'],
      ['Signs', 'Facial and arm swelling, dyspnea, cough, distended neck and chest-wall veins; symptoms worsen when lying down.'],
      ['Danger', 'Laryngeal or cerebral edema makes it an emergency; otherwise there is time to get a tissue diagnosis.']
    ],
    overlays: [
      ['stent', 'Stent', 'Rapid symptom relief and leaves tissue diagnosis possible.'],
      ['clot', 'Thrombosis', 'Catheters and pacemaker leads: anticoagulate and remove the device if possible.'],
      ['lymph', 'Tissue first', 'Small cell lung cancer, lymphoma and germ cell tumors are treated with chemotherapy; biopsy before steroids or radiation.'],
      ['airway', 'Airway threat', 'Stridor or confusion: secure the airway and stent urgently.']
    ],
    cap: '<b>Overview.</b> SVC syndrome is usually subacute: severity depends on speed of obstruction and airway or brain involvement. Step through, then overlay a cause or treatment.'
  });
}

export const svc = () => section({
  id: 'onc-svc', label: 'Section 3', title: 'Superior vena cava syndrome',
  t30: [
    'Face, neck and arm swelling with dilated chest veins: obstruction of SVC flow.',
    'Malignancy (lung cancer, lymphoma) is the main cause; catheters and leads cause thrombotic cases.',
    'Contrast CT chest confirms it and finds the cause; get tissue before treating if the patient is stable.',
    'Emergency only with stridor, laryngeal edema or confusion: stent first.',
    'Stenting relieves symptoms quickly; chemotherapy or radiation treats the tumor.'
  ],
  body: '<div class="grid2">' + card('Clinical features', ul([
    '<b>Common:</b> facial and neck swelling, arm swelling, dyspnea, cough, distended neck veins.',
    '<b>Chest wall:</b> dilated superficial collateral veins.',
    '<b>Worse</b> when lying flat or bending forward.',
    '<b>Serious:</b> stridor, hoarseness, dysphagia, headache, confusion, syncope.',
    def('Pemberton sign', 'Facial plethora, and sometimes stridor, when both arms are raised above the head for about a minute; a sign of thoracic inlet obstruction.') + ': plethora when both arms are raised.'
  ])) + card('Approach', table(['Step', 'Why'], [
    ['Airway and neurologic status first', 'Decides emergency stent vs time for diagnosis'],
    ['CT chest with contrast', 'Site, collaterals, thrombus, mass to biopsy'],
    ['Tissue (bronchoscopy, node, marrow)', 'Small cell and lymphoma need chemotherapy'],
    ['Stent for severe symptoms', 'Fast relief; does not prevent later biopsy'],
    ['Anticoagulation', 'Thrombus present, or device-related']
  ])) + '</div>',
  figs: [svcFig()],
  wrong: [
    ['SVC lumen', 'Extrinsic compression', 'Lung cancer or lymphoma in the mediastinum', 'Subacute facial and arm swelling', 'Tissue, then tumor therapy; stent if severe'],
    ['Venous patency', 'Catheter or lead thrombosis', 'Device-related clot', 'Swelling with a line or pacemaker', 'Anticoagulate; remove the device'],
    ['Laryngeal patency', 'Laryngeal edema', 'Venous congestion of the larynx', 'Stridor, hoarseness', 'Emergency stent; airway team'],
    ['Cerebral venous drainage', 'Cerebral edema', 'Raised venous pressure', 'Headache, confusion', 'Emergency stent'],
    ['Diagnosis', 'Empiric steroids or radiation', 'Treatment before biopsy', 'Nondiagnostic tissue', 'Biopsy first if stable']
  ],
  boxes: {
    pearl: ['A new SVC syndrome in a young patient with an anterior mediastinal mass: lymphoma or germ cell tumor until proven otherwise.'],
    pit: ['Treating with radiation or steroids before a biopsy in a stable patient.', 'Upper-arm IV contrast on the obstructed side: collateral flow can mimic a filling defect.'],
    hy: ['Sedation and lying flat for procedures can precipitate airway collapse in a patient with a large anterior mediastinal mass: involve anesthesia early.']
  },
  case: { title: 'A swollen face', stem: 'A 63-year-old smoker has 2 weeks of facial fullness on waking, a tight collar and dyspnea. He is alert without stridor. Neck veins are distended and chest-wall veins visible. CT shows a 6-cm right paratracheal mass compressing the SVC.', qa: [
    ['Emergency stent now?', 'No stridor or confusion: there is time to obtain tissue (EBUS bronchoscopy) first.'],
    ['Biopsy: small cell lung cancer. Treatment?', 'Chemotherapy (with radiotherapy) usually relieves obstruction; stent if symptoms are severe or response slow.']
  ] },
  quiz: { title: 'SVC quiz', qs: [
    { stem: 'Most common malignant cause:', opts: ['Breast cancer', 'Lung cancer', 'Thymoma', 'Melanoma'], ans: 'b', exp: 'Then non-Hodgkin lymphoma.' },
    { stem: 'Indication for an emergency stent:', opts: ['Arm swelling', 'Stridor or confusion', 'Chest-wall veins', 'Cough'], ans: 'b', exp: 'Airway or brain.' },
    { stem: 'In a stable patient with a mediastinal mass, first:', opts: ['Empiric radiation', 'High-dose steroids', 'Tissue diagnosis', 'Thrombolysis'], ans: 'c', exp: 'Chemo-sensitive tumors are common.' },
    { stem: 'SVC syndrome with a tunneled catheter and thrombus:', opts: ['Radiation', 'Anticoagulation ± catheter removal', 'Observation', 'Steroids'], ans: 'b', exp: 'Device-related thrombosis.' },
    { stem: 'Raising both arms causes facial plethora:', opts: ['Trousseau sign', 'Pemberton sign', 'Kussmaul sign', 'Chvostek sign'], ans: 'b', exp: 'Thoracic inlet obstruction.' }
  ] },
  links: '<a href="../pulm/anatomy.html">pulmonary anatomy: mediastinum</a> · <a href="../devices/anatomy.html">devices: central lines and leads</a>',
  sources: [REF.wilson]
});

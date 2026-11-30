// Hematology physiology, part C: complement in hematologic disease, tumor lysis.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring } from './phys-a.mjs';

// ======================= 7. Complement =======================
function compFig() {
  const P = 'fo', OVK = 'pnh ahus cad ecu';
  let s = '';
  s += g({ 'data-s': '1' }, box(20, 30, 180, 46, ['Classical', 'C1q binds IgG / IgM'], 'box', 'ss'));
  s += g({ 'data-s': '1' }, box(230, 30, 180, 46, ['Lectin', 'MBL binds microbial sugars'], 'box', 'ss'));
  s += g({ 'data-s': '1' }, box(440, 30, 180, 46, ['Alternative', 'continuous C3 "tickover"'], 'box', 'ss'));
  s += arr(110, 78, 290, 118, P) + arr(320, 78, 320, 116, P) + arr(530, 78, 350, 118, P);
  s += g({ 'data-s': '2' }, box(200, 120, 240, 46, ['C3 convertase', 'C3 → C3a + C3b (amplification loop)'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, box(20, 206, 200, 46, ['C3b opsonizes', '→ extravascular clearance'], 'box', 'ss') + arr(250, 168, 140, 202, P));
  s += g({ 'data-s': '4' }, box(420, 206, 200, 46, ['C5 convertase → C5b–9', 'membrane attack complex (lysis)'], 'box', 'ss') + arr(390, 168, 500, 202, P) + text(320, 236, 'C5a: inflammation', 'ss horm'));
  s += stepBox('5', OVK, 276, 'Regulators: CD55 (DAF) and CD59 on cells; factor H and factor I in plasma', 'they stop host cells from being attacked by the always-on alternative pathway');
  s += g({ 'data-ov': 'pnh' }, ring(420, 206, 200, 46));
  s += sumBox('pnh', 276, 'PNH: red cells lack CD55 and CD59', 'unchecked C3 deposition and MAC lysis: intravascular hemolysis and thrombosis');
  s += g({ 'data-ov': 'ahus' }, ring(440, 30, 180, 46));
  s += sumBox('ahus', 276, 'Atypical HUS: alternative pathway dysregulation (factor H, I, MCP, C3 variants)', 'endothelial injury → thrombotic microangiopathy, kidney failure; C5 inhibitors');
  s += g({ 'data-ov': 'cad' }, ring(20, 30, 180, 46) + ring(20, 206, 200, 46));
  s += sumBox('cad', 276, 'Cold agglutinin disease: IgM → classical pathway → C3b', 'mostly extravascular hepatic clearance; C1s inhibition (sutimlimab) targets the start');
  s += g({ 'data-ov': 'ecu' }, xm(520, 229, 11));
  s += sumBox('ecu', 276, 'Eculizumab / ravulizumab block C5', 'MAC lysis stops but C3b opsonization continues; meningococcal vaccination is required');
  return pfig({
    id: 'pf-comp', prefix: P, title: 'Complement pathways in hematologic disease', tag: 'Stepwise · disease and drug overlays', w: 640, h: 336,
    label: 'Complement classical, lectin and alternative pathways', desc: 'Classical, lectin and alternative pathways converge on C3 convertase, producing C3b opsonization and extravascular clearance or C5 convertase and the membrane attack complex for lysis, with regulators CD55, CD59 and factor H, and overlays for PNH, atypical HUS, cold agglutinin disease and C5 inhibitors.',
    svg: s,
    steps: [
      ['Three triggers', 'Antibody (classical), microbial carbohydrate (lectin) and spontaneous C3 hydrolysis (alternative) all start the cascade.'],
      ['C3 convertase', 'Convergence point and amplification loop: one convertase cleaves many C3 molecules.'],
      ['Opsonization', 'C3b-coated cells are removed by macrophages, mainly in the liver: extravascular hemolysis.'],
      ['Membrane attack complex', 'C5 convertase forms C5b–9 pores: intravascular lysis. C5a recruits and activates leukocytes.'],
      ['Regulation', 'Host cells survive the constant alternative-pathway activity only because of regulators; losing them (PNH) or having weak plasma regulators (aHUS) causes disease.']
    ],
    overlays: [
      ['pnh', 'PNH', 'GPI anchor loss (PIGA). Proximal C3 inhibitors (pegcetacoplan) also address extravascular hemolysis seen on C5 blockade.'],
      ['ahus', 'aHUS', 'Often triggered by infection or pregnancy in people with predisposing variants; ADAMTS13 is not severely reduced (distinguishes it from TTP).'],
      ['cad', 'Cold agglutinin', 'Classical pathway driven; C5 blockade does little because clearance is C3b-mediated.'],
      ['ecu', 'C5 inhibitors', 'Dramatically increase invasive meningococcal disease risk: vaccinate (and often give prophylaxis) per current guidance.']
    ],
    cap: '<b>Overview.</b> Complement can opsonize or lyse. Step through, then overlay the disease or drug and see which arm it affects.'
  });
}

export const complement = () => section({
  id: 'heme-complement', label: 'Section 7', title: 'Complement in hematologic disease',
  t30: [
    'Classical (antibody), lectin and alternative pathways converge on C3.',
    'C3b → extravascular clearance; C5b–9 → intravascular lysis.',
    'PNH: loss of CD55/CD59; aHUS: weak plasma regulators (factor H, I).',
    'C5 inhibitors stop lysis but not C3b-mediated clearance.',
    'Anyone on a C5 inhibitor needs meningococcal protection.'
  ],
  body: '<div class="grid2">' + card('Complement-mediated hematologic disease', table(['Disease', 'Pathway', 'Hemolysis'], [
    ['PNH', 'Alternative (unregulated on cells)', 'Intravascular'],
    ['aHUS', 'Alternative (endothelium)', 'MAHA'],
    ['Cold agglutinin disease', 'Classical (IgM)', 'Mostly extravascular (liver)'],
    ['Warm AIHA', 'Classical (some IgG fixes C3)', 'Extravascular (spleen)'],
    ['Hemolytic transfusion reaction (ABO)', 'Classical (IgM)', 'Intravascular']
  ])) + card('Thrombotic microangiopathy: telling them apart', ul([
    'TTP: ADAMTS13 severely reduced (usually below 10%), neurological involvement common.',
    'STEC-HUS: Shiga toxin, bloody diarrhea, kidney injury.',
    'aHUS: complement dysregulation, kidney injury, ADAMTS13 not severely low.',
    'DIC: coagulation tests abnormal (PT, fibrinogen), unlike TTP and HUS.'
  ])) + '</div>',
  figs: [compFig()],
  wrong: [
    ['CD55/CD59 on red cells', 'PNH', 'PIGA mutation', 'Hemoglobinuria, thrombosis', 'Complement inhibitor'],
    ['Factor H protects endothelium', 'aHUS', 'Complement variants + trigger', 'MAHA, low platelets, AKI', 'C5 inhibition'],
    ['IgM tolerant at body temperature', 'Cold agglutinin disease', 'IgM autoantibody', 'Acrocyanosis, anemia in cold', 'Keep warm'],
    ['ABO-matched transfusion', 'Acute hemolytic transfusion reaction', 'Preformed IgM anti-A/B', 'Fever, back pain, hemoglobinuria, DIC', 'Stop transfusion immediately']
  ],
  boxes: {
    pearl: ['PNH is diagnosed by flow cytometry (CD55/CD59, FLAER), not by the old Ham test.'],
    pit: ['A patient on eculizumab with fever and headache: treat as possible meningococcal disease immediately.'],
    hy: ['TMA with severe AKI and normal ADAMTS13 after diarrhea-negative illness: consider aHUS early.']
  },
  case: { title: 'Dark morning urine and abdominal pain', stem: 'A 35-year-old has fatigue, dark morning urine, abdominal pain and new hepatic vein thrombosis. LDH is very high, haptoglobin undetectable, DAT negative.', qa: [
    ['Mechanism?', 'PNH: loss of CD55/CD59 leaves red cells vulnerable to complement lysis; free hemoglobin depletes NO (abdominal pain, dysphagia) and the disease is prothrombotic.'],
    ['Confirmatory test?', 'Flow cytometry for GPI-anchored proteins on red cells and granulocytes.']
  ] },
  quiz: { title: 'Complement quiz', qs: [
    { stem: 'Which complement component forms the membrane attack complex?', opts: ['C3b', 'C5b–9', 'C1q', 'C4b'], ans: 'b', exp: 'C5b with C6–C9.' },
    { stem: 'CD55 and CD59 are missing in:', opts: ['Hereditary spherocytosis', 'PNH', 'G6PD deficiency', 'TTP'], ans: 'b', exp: 'GPI-anchored regulators.' },
    { stem: 'Eculizumab requires vaccination against:', opts: ['Pneumococcus only', 'Neisseria meningitidis', 'Hepatitis B', 'Influenza'], ans: 'b', exp: 'Terminal complement is critical for Neisseria killing.' },
    { stem: 'TMA with ADAMTS13 activity 45% and AKI without diarrhea suggests:', opts: ['TTP', 'aHUS', 'ITP', 'HIT'], ans: 'b', exp: 'ADAMTS13 is not severely reduced.' },
    { stem: 'In cold agglutinin disease, red cells are mainly cleared:', opts: ['Intravascularly', 'In the liver after C3b opsonization', 'In the kidney', 'In the lung'], ans: 'b', exp: 'Hepatic macrophages remove C3b-coated cells.' }
  ] },
  sources: [REF.brodsky, REF.zheng, TEXTS.williamsHem]
});

// ======================= 8. Tumor lysis =======================
function tlsFig() {
  const P = 'ft', OVK = 'allo rasb aki risk';
  let s = '';
  s += g({ 'data-s': '1' }, box(20, 150, 150, 56, ['Tumor cells lyse', '(therapy or spontaneous)'], 'box', 'ss'));
  s += arr(172, 170, 226, 74, P) + arr(172, 178, 226, 178, P) + arr(172, 186, 226, 276, P);
  s += g({ 'data-s': '2' }, box(230, 50, 150, 46, ['Potassium ↑'], 'box', 'sl') + arr(382, 73, 426, 73, P) + box(430, 50, 190, 46, ['Arrhythmia, cardiac arrest'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, box(230, 155, 150, 46, ['Phosphate ↑'], 'box', 'sl') + arr(382, 178, 426, 178, P) + box(430, 155, 190, 46, ['Ca–PO₄ precipitates', 'Ca²⁺ ↓ (tetany), AKI'], 'box', 'ss'));
  s += g({ 'data-s': '4' }, box(230, 254, 150, 46, ['Nucleic acids', '→ hypoxanthine'], 'box', 'ss') + arr(382, 277, 426, 277, P) + box(430, 254, 190, 46, ['→ xanthine → uric acid', '(xanthine oxidase)'], 'box', 'ss'));
  s += g({ 'data-s': '4 5' }, box(430, 330, 190, 46, ['Uric acid crystals in', 'acidic tubular fluid → AKI'], 'box', 'ss') + arr(525, 302, 525, 326, P));
  s += g({ 'data-s': '5' }, text(330, 352, 'urate oxidase → allantoin', 'ss horm') + text(330, 368, '(soluble; humans lack it)', 'ss'));
  s += stepBox('5', OVK, 392, 'Allopurinol blocks new uric acid; rasburicase degrades existing uric acid', 'rasburicase is contraindicated in G6PD deficiency (hemolysis, methemoglobinemia)');
  s += g({ 'data-ov': 'allo' }, xm(404, 277, 10));
  s += sumBox('allo', 392, 'Allopurinol / febuxostat: xanthine oxidase inhibition', 'prevents new urate; xanthine accumulates (rarely, xanthine nephropathy); does not lower existing urate quickly');
  s += g({ 'data-ov': 'rasb' }, ring(430, 330, 190, 46));
  s += sumBox('rasb', 392, 'Rasburicase: recombinant urate oxidase', 'uric acid falls within hours; samples need to be kept on ice; check G6PD');
  s += g({ 'data-ov': 'aki' }, ring(430, 155, 190, 46) + ring(430, 330, 190, 46));
  s += sumBox('aki', 392, 'AKI closes the loop: less excretion of K⁺, phosphate and urate', 'dialysis when hyperkalemia or volume overload cannot be controlled');
  s += g({ 'data-ov': 'risk' }, ring(20, 150, 150, 56));
  s += sumBox('risk', 392, 'High risk: bulky, rapidly dividing, chemosensitive tumors', 'Burkitt lymphoma, ALL, AML with high WBC; pre-existing CKD or dehydration');
  return pfig({
    id: 'pf-tls', prefix: P, title: 'Tumor lysis syndrome physiology', tag: 'Stepwise · treatment overlays', w: 640, h: 450,
    label: 'Consequences of tumor cell lysis', desc: 'Lysed tumor cells release potassium causing arrhythmia, phosphate that precipitates with calcium causing hypocalcemia and kidney injury, and nucleic acids metabolized through xanthine oxidase to uric acid that crystallizes in tubules, with overlays for xanthine oxidase inhibitors, rasburicase, acute kidney injury and high-risk tumors.',
    svg: s,
    steps: [
      ['Lysis', 'Rapid destruction of many tumor cells, usually after starting therapy, floods the blood with intracellular contents (Cairo &amp; Bishop 2004).'],
      ['Potassium', 'Intracellular K⁺ is released: the most immediately dangerous change (arrhythmia).'],
      ['Phosphate and calcium', 'Tumor cells are phosphate-rich. Calcium phosphate precipitates in tissues and tubules: hypocalcemia and AKI. Giving calcium to an asymptomatic patient adds to precipitation.'],
      ['Uric acid', 'Purines are degraded via xanthine oxidase to uric acid, which crystallizes in acidic tubular fluid.'],
      ['Drug targets', 'Allopurinol prevents new uric acid; rasburicase converts existing uric acid to soluble allantoin.']
    ],
    overlays: [
      ['allo', 'Allopurinol', 'Prophylaxis for intermediate risk. Reduce dose in CKD; interacts with azathioprine and mercaptopurine.'],
      ['rasb', 'Rasburicase', 'For high risk or established hyperuricemia. Produces hydrogen peroxide, hence the G6PD contraindication.'],
      ['aki', 'AKI', 'Volume expansion maintains urine flow; urine alkalinization is no longer routine because it promotes calcium phosphate precipitation.'],
      ['risk', 'High-risk tumors', 'Spontaneous TLS can occur before treatment in very proliferative tumors.']
    ],
    cap: '<b>Overview.</b> Tumor cell contents overwhelm the kidney. Step through each released substance, then overlay a treatment.'
  });
}

export const tls = () => section({
  id: 'heme-tls', label: 'Section 8', title: 'Tumor lysis syndrome',
  t30: [
    'Lysis releases K⁺, phosphate and nucleic acids (→ uric acid).',
    'Hyperphosphatemia drives hypocalcemia and calcium phosphate deposition.',
    'Uric acid crystallizes in acidic tubules: AKI.',
    'Allopurinol prevents new urate; rasburicase destroys existing urate (not in G6PD deficiency).',
    'Highest risk: Burkitt lymphoma, ALL, AML with high WBC, bulky disease, pre-existing CKD.'
  ],
  body: '<div class="grid2">' + card('Cairo–Bishop framework', ul([
    'Laboratory TLS: two or more abnormalities among uric acid, potassium, phosphate and calcium around the start of therapy.',
    'Clinical TLS: laboratory TLS plus AKI, arrhythmia or seizure (or death).',
    'Thresholds are in the original paper (Cairo &amp; Bishop 2004); check them there before applying.'
  ])) + card('Bedside physiology', ul([
    'Aggressive hydration keeps tubular flow high to clear urate, phosphate and K⁺.',
    'Treat symptomatic hypocalcemia only; otherwise correct phosphate first.',
    'Monitor electrolytes frequently in the first days of therapy in high-risk patients.',
    'Hyperkalemia management is as on the renal page; dialysis if refractory.'
  ])) + '</div>',
  figs: [tlsFig()],
  wrong: [
    ['Cell contents stay intracellular', 'TLS', 'Rapid tumor lysis', 'Hyperkalemia, hyperphosphatemia, hyperuricemia, hypocalcemia', 'Monitor closely in week 1'],
    ['Soluble urate excreted', 'Urate nephropathy', 'Crystal precipitation', 'Oliguric AKI', 'Rasburicase if high risk'],
    ['Calcium and phosphate dissolved', 'Calcium phosphate nephropathy', 'High Ca × PO₄ product', 'AKI, tetany', 'Avoid unnecessary calcium'],
    ['Normal G6PD', 'Rasburicase hemolysis', 'H₂O₂ oxidant stress', 'Hemolysis, methemoglobinemia', 'Screen before use']
  ],
  boxes: {
    pearl: ['Pseudohyperkalemia is common with very high WBC (CLL): check a heparinized plasma or whole blood sample before acting.'],
    pit: ['A uric acid sample drawn after rasburicase continues to fall in the tube unless kept on ice.'],
    hy: ['Check G6PD before rasburicase in patients from high-prevalence ancestries when time allows.']
  },
  case: { title: 'Lymphoma and low urine output', stem: 'A 22-year-old with Burkitt lymphoma starts chemotherapy. Day 2: K⁺ 6.4 mmol/L, phosphate 9.2 mg/dL, calcium 6.8 mg/dL, uric acid 15 mg/dL, creatinine 3.1 mg/dL, urine output falling.', qa: [
    ['Mechanism of hypocalcemia?', 'Phosphate from lysed cells precipitates with calcium.'],
    ['Why not give calcium for the low calcium alone?', 'It adds to calcium phosphate precipitation in kidneys and tissues; reserve it for symptoms or arrhythmia.']
  ] },
  quiz: { title: 'Tumor lysis quiz', qs: [
    { stem: 'Which electrolyte is typically LOW in TLS?', opts: ['Potassium', 'Phosphate', 'Calcium', 'Uric acid'], ans: 'c', exp: 'Calcium precipitates with phosphate.' },
    { stem: 'Rasburicase is contraindicated in:', opts: ['CKD', 'G6PD deficiency', 'Gout', 'Pregnancy only'], ans: 'b', exp: 'Hydrogen peroxide generation causes hemolysis and methemoglobinemia.' },
    { stem: 'Allopurinol works by:', opts: ['Converting uric acid to allantoin', 'Inhibiting xanthine oxidase', 'Increasing urate excretion', 'Alkalinizing urine'], ans: 'b', exp: 'Prevents new uric acid formation.' },
    { stem: 'Which tumor carries the highest TLS risk?', opts: ['Indolent follicular lymphoma', 'Burkitt lymphoma', 'Prostate cancer', 'CML in chronic phase'], ans: 'b', exp: 'Very high proliferation and chemosensitivity.' },
    { stem: 'Uric acid crystallizes more readily in:', opts: ['Alkaline urine', 'Acidic urine', 'Dilute urine only', 'Plasma'], ans: 'b', exp: 'Lower pH favors the less soluble uric acid form.' }
  ] },
  links: '<a href="../renal/physiology.html#renal-k">renal: potassium</a>',
  sources: [REF.cairo, TEXTS.hoffmanHem]
});

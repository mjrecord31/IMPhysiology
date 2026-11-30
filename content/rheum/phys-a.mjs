// Rheumatology physiology, part A: synovial joint, bone remodeling, uric acid.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

export const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;

// ======================= 1. Synovial joint =======================
function jointFig() {
  const P = 'fj', OVK = 'oa ra septic gout cppd';
  let s = '';
  s += `<path d="M200 20 L440 20 L440 118 C440 150 400 168 320 168 C240 168 200 150 200 118 Z" class="tis"/>` + text(320, 70, 'Bone (femur)', 'sl');
  s += `<path d="M180 342 L460 342 L460 252 C460 238 420 228 320 228 C220 228 180 238 180 252 Z" class="tis"/>` + text(320, 300, 'Bone (tibia)', 'sl');
  s += g({ 'data-s': '3' }, `<path d="M206 150 C240 196 400 196 434 150 L450 240 C420 220 220 220 190 240 Z" class="base" fill-opacity=".18" style="stroke:none"/>`);
  s += g({ 'data-s': '1 5' }, `<path d="M206 128 C230 166 410 166 434 128" fill="none" style="stroke:var(--c-base)" stroke-width="10" stroke-linecap="round"/><path d="M190 246 C230 228 410 228 450 246" fill="none" style="stroke:var(--c-base)" stroke-width="10" stroke-linecap="round"/>`);
  s += g({ 'data-s': '2' }, `<path d="M200 96 C150 130 146 250 182 300" fill="none" style="stroke:var(--c-horm)" stroke-width="5"/><path d="M440 96 C490 130 494 250 458 300" fill="none" style="stroke:var(--c-horm)" stroke-width="5"/>`);
  s += g({ 'data-s': '4' }, `<path d="M214 112 C240 148 400 148 426 112" fill="none" style="stroke:var(--c-tisln)" stroke-width="4" stroke-dasharray="3 3"/>`);
  s += text(470, 140, 'Cartilage', 'ss', 'start') + text(500, 200, 'Synovium', 'ss horm', 'start') + text(320, 204, 'Synovial fluid', 'ss') + text(470, 112, 'Subchondral bone', 'ss', 'start') + text(140, 200, 'Capsule', 'ss', 'end');
  s += g({ 'data-s': '5' }, arr(320, 4, 320, 30, P) + text(332, 14, 'load', 'ss', 'start'));
  s += g({ 'data-ov': 'oa' }, `<path d="M240 150 C280 170 360 170 400 150" fill="none" style="stroke:var(--c-acid)" stroke-width="3" stroke-dasharray="6 4"/><path d="M196 120 L180 108 M444 120 L460 108" style="stroke:var(--c-acid)" stroke-width="6" stroke-linecap="round"/>`);
  s += sumBox('oa', 356, 'Osteoarthritis: cartilage loss, osteophytes, subchondral sclerosis', 'non-inflammatory fluid (WBC < 2,000/µL); joint-space narrowing, mechanical pain');
  s += g({ 'data-ov': 'ra' }, `<path d="M190 120 C170 160 170 230 190 262 C214 250 214 150 190 120 Z" class="ovfill"/><path d="M450 120 C470 160 470 230 450 262 C426 250 426 150 450 120 Z" class="ovfill"/>`);
  s += sumBox('ra', 356, 'Rheumatoid arthritis: synovial pannus erodes cartilage and bone at the margins', 'inflammatory fluid (2,000–50,000/µL); TNF, IL-6, RANKL drive erosions');
  s += g({ 'data-ov': 'septic' }, `<path d="M206 150 C240 196 400 196 434 150 L450 240 C420 220 220 220 190 240 Z" class="ovfill"/>`);
  s += sumBox('septic', 356, 'Septic arthritis: neutrophil proteases destroy cartilage within days', 'synovial WBC often > 50,000/µL; Gram stain and culture; drainage plus antibiotics');
  s += g({ 'data-ov': 'gout' }, [250, 290, 330, 370].map(x => `<path d="M${x} 190 L${x + 14} 202" style="stroke:var(--c-acid)" stroke-width="2.5"/>`).join(''));
  s += sumBox('gout', 356, 'Gout: needle-shaped, negatively birefringent urate crystals', 'crystals trigger the NLRP3 inflammasome → IL-1β; can coexist with infection');
  s += g({ 'data-ov': 'cppd' }, `<path d="M210 132 C240 160 400 160 430 132" fill="none" style="stroke:var(--c-acid)" stroke-width="2" stroke-dasharray="2 3"/>`);
  s += sumBox('cppd', 356, 'CPPD: rhomboid, weakly positively birefringent crystals', 'chondrocalcinosis (calcified cartilage); check Ca²⁺, Mg²⁺, phosphate, ferritin, TSH in younger patients');
  return pfig({
    id: 'pf-joint', prefix: P, title: 'Synovial joint, cartilage and synovial fluid', tag: 'Stepwise · arthritis overlays', w: 640, h: 412,
    label: 'Synovial joint cross-section', desc: 'Two bone ends covered by articular cartilage, separated by synovial fluid inside a capsule lined by synovium, over subchondral bone, with overlays for osteoarthritis, rheumatoid pannus, septic arthritis, gout crystals and calcium pyrophosphate deposition.',
    svg: s,
    steps: [
      ['Articular cartilage', 'Type II collagen and aggrecan hold water under pressure; cartilage has no blood supply and is fed by synovial fluid. It cannot repair well.'],
      ['Synovium', 'A thin lining of macrophage-like and fibroblast-like cells that makes hyaluronan and lubricin. In RA it becomes hyperplastic and invasive.'],
      ['Synovial fluid', 'A small volume of viscous ultrafiltrate of plasma with few cells. Analysis (cells, crystals, Gram stain, culture) classifies arthritis.'],
      ['Subchondral bone', 'Supports cartilage; sclerosis and cysts in OA, erosions at the "bare areas" in RA.'],
      ['Loading', 'Pressurized fluid in cartilage carries most of the load and protects the matrix.']
    ],
    overlays: [
      ['oa', 'Osteoarthritis', 'Whole-joint disease of cartilage, bone and synovium; pain worse with use.'],
      ['ra', 'RA (pannus)', 'Symmetric small-joint synovitis; erosions begin where synovium meets bone without cartilage cover.'],
      ['septic', 'Septic', 'An emergency: aspirate any acutely hot, swollen joint. Prosthetic joints: lower cell-count thresholds apply (ICM 2018).'],
      ['gout', 'Gout', 'Monosodium urate crystals; first metatarsophalangeal joint classically.'],
      ['cppd', 'CPPD', 'Knee and wrist; acute attacks mimic gout or septic arthritis.']
    ],
    cap: '<b>Overview.</b> Cartilage, synovium and fluid each fail in characteristic ways. Step through, then overlay an arthritis.'
  });
}

export const joint = () => section({
  id: 'rheum-joint', label: 'Section 1', title: 'Synovial joint, cartilage and synovial fluid analysis',
  t30: [
    'Aspirate any acutely hot, swollen joint: synovial WBC, crystals, Gram stain, culture.',
    'Non-inflammatory < 2,000/µL; inflammatory 2,000–50,000; septic often > 50,000 (overlap exists).',
    'Synovial WBC ≥ 100,000/µL greatly raises the likelihood of septic arthritis (LR about 28, Margaretten 2007).',
    'Urate: needle-shaped, negatively birefringent. CPP: rhomboid, weakly positive.',
    'Crystals do not exclude infection.'
  ],
  body: '<div class="grid2">' + card('Synovial fluid', table(['', 'Normal', 'Non-inflammatory', 'Inflammatory', 'Septic'], [
    ['Appearance', 'Clear', 'Clear, yellow', 'Cloudy', 'Turbid, purulent'],
    ['WBC/µL', '< 200', '< 2,000', '2,000–50,000', 'Often > 50,000'],
    ['Neutrophils', '< 25%', '< 25%', '≥ 50%', 'Often ≥ 90%'],
    ['Examples', '—', 'OA, trauma', 'RA, gout, CPPD, reactive', 'Bacterial']
  ]) + '<p class="note">Margaretten 2007: synovial WBC ≥ 25,000 LR about 2.9, > 50,000 LR about 7.7, > 100,000 LR about 28; neutrophils ≥ 90% LR about 3.4.</p>') +
    card('Prosthetic joints are different', ul([
      'Much lower synovial thresholds suggest periprosthetic infection: the 2018 ICM definition scores synovial WBC > 3,000/µL and neutrophils > 80% among its minor criteria (Parvizi 2018).',
      'Two positive cultures with the same organism or a sinus tract are major criteria.',
      'Aspiration is usually done by orthopedics or IR; avoid antibiotics before cultures when the patient is stable.',
      def('Cutibacterium acnes', 'A skin commensal that causes indolent shoulder arthroplasty infections; cultures need prolonged incubation.') + ' needs prolonged culture in shoulder infections.'
    ])) + '</div>',
  figs: [jointFig()],
  wrong: [
    ['Intact cartilage', 'Osteoarthritis', 'Mechanical and biochemical matrix loss', 'Use-related pain, crepitus, bony enlargement', 'Non-inflammatory fluid'],
    ['Thin synovium', 'Rheumatoid arthritis', 'Autoimmune synovitis, pannus', 'Morning stiffness > 1 h, symmetric MCP/PIP', 'Anti-CCP, RF; erosions'],
    ['Sterile joint', 'Septic arthritis', 'Hematogenous or direct inoculation', 'Hot, swollen, painful joint ± fever', 'Drainage + antibiotics'],
    ['Soluble urate', 'Gout', 'Urate crystal deposition', 'Acute monoarthritis, tophi', 'Treat-to-target urate'],
    ['Normal cartilage mineral', 'CPPD', 'CPP crystal deposition', 'Acute knee/wrist arthritis in older adults', 'Look for metabolic causes']
  ],
  boxes: {
    pearl: ['Gout and septic arthritis can coexist: send a Gram stain and culture even when crystals are seen.'],
    pit: ['Treating a hot joint empirically without aspiration loses the chance of a diagnosis.'],
    hy: ['A hot swollen prosthetic joint: call orthopedics early; avoid "just a few days" of empiric antibiotics.']
  },
  case: { title: 'Hot knee after a fall', stem: 'A 78-year-old has a hot, swollen right knee for 2 days. X-ray shows chondrocalcinosis. Aspirate: WBC 62,000/µL, 92% neutrophils, rhomboid weakly positively birefringent crystals.', qa: [
    ['Is this pseudogout?', 'Possibly, but a WBC above 50,000/µL with 92% neutrophils makes infection likely enough that Gram stain and culture must guide treatment.'],
    ['Why can crystals coexist with infection?', 'Crystals shed from cartilage during any inflammation; their presence does not exclude bacteria.']
  ] },
  quiz: { title: 'Joint quiz', qs: [
    { stem: 'Needle-shaped, strongly negatively birefringent crystals:', opts: ['CPP', 'Monosodium urate', 'Cholesterol', 'Calcium oxalate'], ans: 'b', exp: 'Gout.' },
    { stem: 'Synovial WBC of 1,200/µL suggests:', opts: ['Septic arthritis', 'Non-inflammatory arthritis (e.g. OA)', 'Gout', 'RA'], ans: 'b', exp: 'Below 2,000/µL.' },
    { stem: 'Which synovial finding most raises the likelihood of septic arthritis?', opts: ['WBC 15,000', 'WBC > 100,000', 'Crystals present', 'Clear fluid'], ans: 'b', exp: 'LR about 28 (Margaretten 2007).' },
    { stem: 'In rheumatoid arthritis, erosions begin at:', opts: ['The center of cartilage', 'Marginal bare areas', 'The meniscus', 'Subchondral cysts only'], ans: 'b', exp: 'Pannus invades where synovium meets uncovered bone.' },
    { stem: 'For a prosthetic knee, which synovial WBC threshold is used in the 2018 ICM criteria?', opts: ['> 3,000/µL', '> 50,000/µL', '> 100,000/µL', '> 200/µL'], ans: 'a', exp: 'Much lower than for native joints.' }
  ] },
  sources: [REF.margaretten, REF.parvizi, TEXTS.kelley]
});

// ======================= 2. Bone remodeling =======================
function boneFig() {
  const P = 'fb', OVK = 'gc bisph denos pth romo meno';
  let s = '';
  s += `<rect x="20" y="250" width="600" height="110" rx="10" class="tis"/>` + text(320, 344, 'Mineralized bone', 'sl');
  s += `<path d="M90 250 C110 286 190 286 210 250" class="lum" style="stroke:var(--c-tisln)" stroke-width="2"/>`;
  s += g({ 'data-s': '1 5' }, `<circle cx="400" cy="310" r="10" class="horm" fill-opacity=".4"/><path d="M400 300 L420 270 M400 300 L380 272" style="stroke:var(--c-horm)" stroke-width="1.5"/>` + text(420, 316, 'osteocyte (mechanosensor)', 'ss', 'start'));
  s += g({ 'data-s': '2' }, `<ellipse cx="330" cy="236" rx="22" ry="12" class="horm" fill-opacity=".35"/>` + text(330, 222, 'osteoblast lineage', 'ss') + arr(306, 230, 196, 186, P, 'horm') + text(254, 194, 'RANKL', 'ion horm') + `<circle cx="180" cy="176" r="12" class="nerve" fill-opacity=".35"/>` + text(180, 152, 'RANK on precursor', 'ss') + text(110, 120, 'OPG = decoy', 'ss acid'));
  s += g({ 'data-s': '3' }, `<ellipse cx="150" cy="232" rx="54" ry="22" class="nerve" fill-opacity=".35"/>` + [130, 150, 170].map(x => `<circle cx="${x}" cy="232" r="4" class="nerve"/>`).join('') + text(120, 204, 'osteoclast: acid, cathepsin K', 'ss'));
  s += g({ 'data-s': '4' }, [450, 490, 530, 570].map(x => `<ellipse cx="${x}" cy="236" rx="18" ry="10" class="horm" fill-opacity=".45"/>`).join('') + `<rect x="430" y="246" width="160" height="6" class="horm" fill-opacity=".5" style="stroke:none"/>` + text(510, 214, 'osteoblasts lay osteoid (Wnt)', 'ss'));
  s += g({ 'data-s': '5' }, arr(408, 300, 470, 254, P, 'acid') + text(486, 286, 'sclerostin (−) Wnt', 'ss acid', 'start'));
  s += sumBox('gc', 372, 'Glucocorticoids: osteoblast and osteocyte apoptosis, RANKL ↑, OPG ↓, less Ca²⁺ absorption', 'fracture risk rises early; ACR 2022: assess risk soon after starting > 3 months of ≥ 2.5 mg/day');
  s += g({ 'data-ov': 'gc' }, ring(430, 222, 160, 32));
  s += sumBox('bisph', 372, 'Bisphosphonates bind hydroxyapatite; osteoclasts that resorb them die', 'long skeletal retention (drug holidays); rare osteonecrosis of the jaw and atypical femur fracture');
  s += g({ 'data-ov': 'bisph' }, xm(150, 232, 12));
  s += sumBox('denos', 372, 'Denosumab: antibody to RANKL', 'potent; stopping without follow-on therapy causes rebound bone loss and vertebral fractures');
  s += g({ 'data-ov': 'denos' }, xm(254, 206, 10));
  s += sumBox('pth', 372, 'Intermittent PTH-receptor agonists (teriparatide, abaloparatide) are anabolic', 'daily pulses favor formation (continuous PTH favors resorption)');
  s += g({ 'data-ov': 'pth' }, ring(430, 222, 160, 32));
  s += sumBox('romo', 372, 'Romosozumab: anti-sclerostin', 'formation ↑ and resorption ↓; cardiovascular caution');
  s += g({ 'data-ov': 'romo' }, xm(440, 278, 10));
  s += sumBox('meno', 372, 'Estrogen deficiency (menopause)', 'RANKL ↑, osteoclast lifespan ↑: trabecular bone loss, vertebral fractures');
  s += g({ 'data-ov': 'meno' }, ring(100, 210, 100, 44));
  return pfig({
    id: 'pf-bone', prefix: P, title: 'Bone remodeling: RANKL, OPG and sclerostin', tag: 'Stepwise · drug overlays', w: 640, h: 428,
    label: 'Bone remodeling unit', desc: 'Osteocytes in bone signal remodeling; osteoblast-lineage cells express RANKL, which binds RANK on osteoclast precursors (opposed by the decoy OPG); osteoclasts resorb a pit; osteoblasts lay new osteoid under Wnt signaling, which osteocyte sclerostin inhibits, with overlays for glucocorticoids, bisphosphonates, denosumab, PTH analogs, romosozumab and estrogen loss.',
    svg: s,
    steps: [
      ['Activation', 'Osteocytes sense load and microdamage and signal where remodeling should happen.'],
      ['RANKL–RANK', 'Osteoblast-lineage cells express RANKL, which drives osteoclast formation; OPG is a soluble decoy that blocks it.'],
      ['Resorption', 'Osteoclasts seal onto bone and dissolve mineral with acid and matrix with cathepsin K.'],
      ['Formation', 'Osteoblasts fill the pit with osteoid that later mineralizes; Wnt signaling drives this.'],
      ['Balance and sclerostin', 'Osteocyte sclerostin brakes Wnt. Osteoporosis is the balance tipping toward resorption.']
    ],
    overlays: [
      ['gc', 'Glucocorticoids', 'The commonest secondary cause; fracture risk is partly independent of BMD.'],
      ['bisph', 'Bisphosphonates', 'Oral: take fasting, upright; IV zoledronate causes an acute-phase reaction. Check vitamin D and calcium first.'],
      ['denos', 'Denosumab', 'Not renally cleared (usable in CKD with care for hypocalcemia).'],
      ['pth', 'PTH analogs', 'Anabolic first-line for very high fracture risk; follow with an antiresorptive.'],
      ['romo', 'Romosozumab', 'One year of therapy, then an antiresorptive.'],
      ['meno', 'Menopause', 'Rapid bone loss in the first years after menopause.']
    ],
    cap: '<b>Overview.</b> Bone is remodeled continuously by coupled resorption and formation. Step through, then overlay a drug or condition.'
  });
}

export const bone = () => section({
  id: 'rheum-bone', label: 'Section 2', title: 'Bone remodeling and osteoporosis drugs',
  t30: [
    'RANKL drives osteoclasts; OPG blocks RANKL; sclerostin blocks bone formation.',
    'Antiresorptives: bisphosphonates, denosumab. Anabolics: teriparatide, abaloparatide, romosozumab.',
    'Glucocorticoids suppress formation and increase resorption; risk rises early.',
    'Stopping denosumab without follow-on therapy causes rebound vertebral fractures.',
    'Replete vitamin D and calcium before antiresorptives (hypocalcemia risk).'
  ],
  body: '<div class="grid2">' + card('Glucocorticoid-induced osteoporosis (ACR 2022)', ul([
    'Applies to adults receiving more than 3 months of glucocorticoids at ≥ 2.5 mg/day.',
    'Assess fracture risk as soon as possible: clinical fracture assessment, BMD with vertebral fracture assessment or spine X-ray, and FRAX if ≥ 40 years.',
    'Pharmacologic treatment is strongly recommended for medium, high or very high fracture risk; anabolic agents conditionally for high and very high risk (Humphrey 2023).'
  ])) + card('Secondary causes worth checking', ul([
    'Vitamin D deficiency, hyperparathyroidism, hyperthyroidism, hypogonadism.',
    'Celiac disease and other malabsorption; bariatric surgery.',
    'Myeloma (check in vertebral fractures with anemia or high protein).',
    'Drugs: glucocorticoids, aromatase inhibitors, androgen deprivation, PPIs, anticonvulsants, heparin, thyroid hormone excess.'
  ])) + '</div>',
  figs: [boneFig()],
  wrong: [
    ['Formation matches resorption', 'Postmenopausal osteoporosis', 'Estrogen loss → RANKL ↑', 'Vertebral and hip fractures', 'DXA T-score ≤ −2.5 or fragility fracture'],
    ['Normal osteoblast function', 'Glucocorticoid osteoporosis', 'Osteoblast apoptosis', 'Fractures at higher BMD', 'Treat early'],
    ['Mineralization normal', 'Osteomalacia', 'Vitamin D or phosphate deficiency', 'Bone pain, low phosphate, high ALP', 'Not osteoporosis: replete first'],
    ['Steady antiresorptive effect', 'Denosumab discontinuation', 'Rebound osteoclast activity', 'Multiple vertebral fractures', 'Transition to bisphosphonate'],
    ['Normal femoral loading', 'Atypical femur fracture', 'Long-term antiresorptive', 'Prodromal thigh pain', 'Image both femurs']
  ],
  boxes: {
    pearl: ['Thigh or groin pain on long-term bisphosphonates: image for an atypical femur fracture.'],
    pit: ['Starting zoledronate in a vitamin D-deficient patient can cause symptomatic hypocalcemia.'],
    hy: ['Every hip or vertebral fragility fracture should trigger osteoporosis treatment, not just repair.']
  },
  case: { title: 'Back pain after stopping an injection', stem: 'A 70-year-old stopped denosumab after 5 years without starting another drug. Ten months later she has three new vertebral fractures.', qa: [
    ['Mechanism?', 'RANKL inhibition wears off and suppressed osteoclast precursors activate together: rebound high turnover.'],
    ['How is it prevented?', 'Plan follow-on therapy (usually a bisphosphonate) when denosumab is stopped.']
  ] },
  quiz: { title: 'Bone quiz', qs: [
    { stem: 'OPG reduces bone resorption by:', opts: ['Activating osteoblasts', 'Acting as a decoy receptor for RANKL', 'Blocking sclerostin', 'Binding hydroxyapatite'], ans: 'b', exp: 'Decoy receptor.' },
    { stem: 'Which drug is anabolic?', opts: ['Alendronate', 'Denosumab', 'Teriparatide', 'Zoledronate'], ans: 'c', exp: 'Intermittent PTH receptor stimulation.' },
    { stem: 'Romosozumab targets:', opts: ['RANKL', 'Sclerostin', 'PTH receptor', 'Cathepsin K'], ans: 'b', exp: 'Anti-sclerostin.' },
    { stem: 'Rapid vertebral fractures after stopping denosumab are due to:', opts: ['Hypercalcemia', 'Rebound osteoclast activity', 'Osteomalacia', 'Steroid use'], ans: 'b', exp: 'Rebound turnover.' },
    { stem: 'The ACR 2022 GIOP guideline applies to glucocorticoids taken for more than 3 months at a dose of at least:', opts: ['2.5 mg/day', '20 mg/day', '40 mg/day', '1 mg/day'], ans: 'a', exp: 'Prednisone-equivalent ≥ 2.5 mg/day.' }
  ] },
  links: '<a href="../endo/physiology.html#endo-calcium">endocrinology: calcium and PTH</a>',
  sources: [REF.humphrey, TEXTS.kelley, TEXTS.boron]
});

// ======================= 3. Uric acid =======================
function urateFig() {
  const P = 'fu', OVK = 'xoi urico pegl diur sglt2 lysis';
  let s = text(160, 28, 'Production (liver)', 'sh') + text(480, 28, 'Excretion (kidney ≈ 2/3, gut ≈ 1/3)', 'sh');
  const col = (x, rows, sids) => rows.map((r, i) => g({ 'data-s': sids[i] }, box(x, 44 + i * 64, 260, 44, r, 'box', 'ss'))).join('') + [0, 1, 2].map(i => arr(x + 130, 88 + i * 64, x + 130, 104 + i * 64, P)).join('');
  s += col(30, [['Purines: diet (meat, seafood, fructose, alcohol)', 'and cell turnover'], ['Hypoxanthine'], ['Xanthine (xanthine oxidase)'], ['Uric acid (humans lack uricase)']], ['1', '1', '1', '1 2']);
  s += col(350, [['Glomerulus: urate filtered'], ['Proximal tubule reabsorbs most', '(URAT1, GLUT9)'], ['Secretion (OAT1/3, ABCG2)'], ['Net: about 10% of filtered urate', 'is excreted']], ['3', '3', '4', '4 5']);
  s += g({ 'data-s': '2' }, text(160, 310, 'solubility falls with cooler temperature and lower pH', 'ss acid'));
  s += stepBox('5', OVK, 326, 'Hyperuricemia: underexcretion (most) or overproduction', 'ACR 2020: treat to a serum urate target < 6 mg/dL with prophylaxis for 3–6 months when starting ULT');
  s += g({ 'data-ov': 'xoi' }, xm(160, 172, 10));
  s += sumBox('xoi', 326, 'Allopurinol / febuxostat inhibit xanthine oxidase', 'allopurinol first line, start low (≤ 100 mg/day, lower in CKD) and titrate (ACR 2020)');
  s += g({ 'data-ov': 'urico' }, xm(480, 172, 10));
  s += sumBox('urico', 326, 'Uricosurics (probenecid) block URAT1', 'avoid with kidney stones or low GFR');
  s += g({ 'data-ov': 'pegl' }, ring(30, 236, 260, 44));
  s += sumBox('pegl', 326, 'Pegloticase: recombinant uricase → allantoin', 'refractory tophaceous gout; contraindicated in G6PD deficiency');
  s += g({ 'data-ov': 'diur' }, ring(350, 108, 260, 44));
  s += sumBox('diur', 326, 'Thiazide and loop diuretics, low-dose aspirin, cyclosporine raise urate', 'more proximal reabsorption with volume contraction');
  s += g({ 'data-ov': 'sglt2' }, ring(350, 236, 260, 44));
  s += sumBox('sglt2', 326, 'Losartan and SGLT2 inhibitors modestly lower urate', 'uricosuric effects');
  s += g({ 'data-ov': 'lysis' }, ring(30, 44, 260, 44));
  s += sumBox('lysis', 326, 'Overproduction: tumor lysis, myeloproliferative disease, psoriasis', 'see the hematology tumor lysis section');
  return pfig({
    id: 'pf-urate', prefix: P, title: 'Uric acid production and excretion', tag: 'Stepwise · drug overlays', w: 640, h: 382,
    label: 'Purine metabolism and renal urate handling', desc: 'Purines from diet and cell turnover become hypoxanthine, xanthine and uric acid through xanthine oxidase in the liver, then urate is filtered, mostly reabsorbed by URAT1 and GLUT9, secreted by OAT1/3 and ABCG2, so only about a tenth of filtered urate is excreted, with overlays for xanthine oxidase inhibitors, uricosurics, pegloticase, diuretics, losartan and SGLT2 inhibitors, and overproduction.',
    svg: s,
    steps: [
      ['Production', 'Purines → hypoxanthine → xanthine → uric acid via xanthine oxidase. Humans lack uricase, so urate is the end product.'],
      ['Solubility', 'Monosodium urate crystallizes more readily at lower temperatures (distal joints) and lower pH; supersaturation alone does not cause gout.'],
      ['Filtration and reabsorption', 'Urate is freely filtered and mostly reabsorbed in the proximal tubule (URAT1, GLUT9).'],
      ['Secretion', 'OAT1/3 secrete urate in the kidney; ABCG2 excretes it in the kidney and gut.'],
      ['Net excretion', 'Only about a tenth of filtered urate leaves in urine; most hyperuricemia is underexcretion.']
    ],
    overlays: [
      ['xoi', 'XO inhibitors', 'HLA-B*58:01 testing is recommended before allopurinol in higher-risk ancestries (ACR 2020). Interacts with azathioprine and mercaptopurine.'],
      ['urico', 'Uricosurics', 'Increase urinary urate: hydration matters.'],
      ['pegl', 'Pegloticase', 'Infusion reactions; check G6PD first.'],
      ['diur', 'Diuretics', 'A common reversible contributor; switch antihypertensives where possible.'],
      ['sglt2', 'Losartan, SGLT2i', 'Useful choices for comorbid hypertension, diabetes or CKD.'],
      ['lysis', 'Overproduction', 'Rapid cell turnover overwhelms excretion.']
    ],
    cap: '<b>Overview.</b> Urate level is production minus excretion. Step through, then overlay a drug.'
  });
}

export const urate = () => section({
  id: 'rheum-urate', label: 'Section 3', title: 'Uric acid metabolism and gout',
  t30: [
    'Xanthine oxidase makes uric acid; humans lack uricase.',
    'About 90% of filtered urate is reabsorbed (URAT1, GLUT9): most hyperuricemia is underexcretion.',
    'ACR 2020: allopurinol first line, start low, treat to serum urate < 6 mg/dL.',
    'Give anti-inflammatory prophylaxis for 3–6 months when starting urate-lowering therapy.',
    'Flares: colchicine, NSAIDs or glucocorticoids.'
  ],
  body: '<div class="grid2">' + card('ACR 2020 strong recommendations (Fitzgerald 2020)', ul([
    'Start ULT for tophaceous gout, radiographic damage or frequent flares.',
    'Allopurinol is preferred first line, including in moderate–severe CKD.',
    'Low starting doses: allopurinol ≤ 100 mg/day (lower in CKD), febuxostat < 40 mg/day.',
    'Treat to target: titrate to serum urate < 6 mg/dL.',
    'Anti-inflammatory prophylaxis for at least 3–6 months when starting ULT.',
    'Flares: colchicine, NSAIDs or glucocorticoids (oral, intra-articular or intramuscular).'
  ])) + card('Why flares happen when urate falls', ul([
    'Changing urate levels remodel crystal deposits and release crystals into the joint.',
    'Crystals activate the NLRP3 inflammasome in macrophages → IL-1β → neutrophil influx.',
    'Colchicine blocks microtubule-dependent neutrophil activation; IL-1 blockers target the cytokine.',
    'Do not stop ULT during a flare.'
  ])) + '</div>',
  figs: [urateFig()],
  wrong: [
    ['Urate excreted', 'Gout', 'Underexcretion or overproduction', 'Podagra, tophi', 'Treat to target'],
    ['Urate soluble in urine', 'Uric acid stones', 'Low urine pH, high urate', 'Radiolucent stones', 'Alkalinize urine'],
    ['Drug metabolized', 'Allopurinol hypersensitivity', 'HLA-B*58:01', 'DRESS, SJS', 'Screen high-risk patients'],
    ['Normal turnover', 'Tumor lysis', 'Massive purine release', 'AKI', 'Rasburicase (not in G6PD deficiency)']
  ],
  boxes: {
    pearl: ['Serum urate can be normal during an acute flare: recheck 2 weeks later.'],
    pit: ['Stopping allopurinol during a flare prolongs it.'],
    hy: ['Allopurinol + azathioprine: severe myelosuppression unless the azathioprine dose is cut sharply.']
  },
  case: { title: 'Gout on a thiazide', stem: 'A 58-year-old on hydrochlorothiazide has his third flare this year. Serum urate 9.1 mg/dL, eGFR 52.', qa: [
    ['Mechanisms raising urate?', 'Thiazide-induced volume contraction increases proximal urate reabsorption; CKD reduces excretion.'],
    ['ACR 2020 approach?', 'Start allopurinol at a low dose and titrate to < 6 mg/dL with 3–6 months of prophylaxis; consider switching the antihypertensive (e.g. losartan).']
  ] },
  quiz: { title: 'Urate quiz', qs: [
    { stem: 'Most hyperuricemia is due to:', opts: ['Overproduction', 'Underexcretion', 'Dietary purines alone', 'Uricase deficiency acquired'], ans: 'b', exp: 'Renal underexcretion.' },
    { stem: 'Serum urate target on ULT (ACR 2020):', opts: ['< 8 mg/dL', '< 6 mg/dL', '< 4 mg/dL', '< 10 mg/dL'], ans: 'b', exp: 'Treat to target.' },
    { stem: 'Which drug lowers urate by promoting its excretion?', opts: ['Hydrochlorothiazide', 'Losartan', 'Low-dose aspirin', 'Cyclosporine'], ans: 'b', exp: 'Uricosuric effect.' },
    { stem: 'Allopurinol starting dose (ACR 2020):', opts: ['≤ 100 mg/day', '300 mg/day', '600 mg/day', 'Dose by urate level'], ans: 'a', exp: 'Lower in CKD, then titrate.' },
    { stem: 'Pegloticase is contraindicated in:', opts: ['CKD', 'G6PD deficiency', 'Diabetes', 'Psoriasis'], ans: 'b', exp: 'Hydrogen peroxide → hemolysis.' }
  ] },
  links: '<a href="../heme/physiology.html#heme-tls">hematology: tumor lysis</a>',
  sources: [REF.fitzgerald, TEXTS.kelley]
});

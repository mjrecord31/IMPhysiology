// Rheumatology physiology, part B: cytokine and autoantibody map with biologic targets; vasculitis by vessel size.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring } from './phys-a.mjs';

// ======================= 4. Cytokines and biologics =======================
function cytoFig() {
  const P = 'fy', OVK = 'tnf il6 il17 cd20 ctla4 jak il1';
  const node = (x, y, w, l1, l2, sid, cls = 'box') => g({ 'data-s': sid }, box(x, y, w, 44, l2 ? [l1, l2] : l1, cls, 'ss'));
  let s = '';
  s += node(20, 120, 150, 'Antigen-presenting cell', 'MHC + CD80/86', '1');
  s += node(230, 120, 150, 'CD4 T cell', 'TCR + CD28', '1');
  s += arr(172, 142, 226, 142, P);
  s += node(450, 40, 170, 'Th17', 'IL-23 → IL-17', '2');
  s += node(450, 120, 170, 'Th1', 'IFN-γ, TNF', '2');
  s += arr(382, 132, 446, 70, P) + arr(382, 142, 446, 142, P);
  s += node(230, 220, 150, 'B cell (CD20)', 'BLyS keeps it alive', '3');
  s += node(450, 220, 170, 'Plasma cell', 'autoantibodies', '3');
  s += arr(305, 166, 305, 216, P) + arr(382, 242, 446, 242, P);
  s += node(20, 220, 150, 'Macrophage / synovial', 'fibroblast', '4');
  s += arr(228, 150, 172, 226, P);
  s += g({ 'data-s': '4' }, text(95, 290, 'TNF, IL-1, IL-6 → synovitis,', 'ss horm') + text(95, 306, 'CRP, fever, erosions', 'ss horm'));
  s += g({ 'data-s': '5' }, text(305, 300, 'Cytokine receptors signal through JAK–STAT', 'ss nerve'));
  const ov = (k, xy, l1, l2) => g({ 'data-ov': k }, xm(xy[0], xy[1], 10)) + sumBox(k, 324, l1, l2);
  s += ov('tnf', [95, 242], 'TNF inhibitors (adalimumab, infliximab, etanercept, certolizumab, golimumab)', 'RA, spondyloarthritis, IBD, psoriasis; screen TB and HBV; avoid in decompensated HF and demyelination');
  s += ov('il6', [95, 242], 'IL-6 receptor blockers (tocilizumab, sarilumab)', 'RA, giant cell arteritis; CRP falls even with infection; GI perforation risk');
  s += ov('il17', [535, 62], 'IL-17 (secukinumab, ixekizumab) and IL-23 (guselkumab, risankizumab; ustekinumab IL-12/23)', 'psoriasis, psoriatic arthritis, axial SpA (IL-17); IL-17 can worsen IBD');
  s += ov('cd20', [305, 242], 'Rituximab depletes CD20+ B cells; belimumab blocks BLyS', 'RA, ANCA vasculitis (rituximab); SLE (belimumab); hypogammaglobulinemia, HBV reactivation');
  s += ov('ctla4', [199, 142], 'Abatacept (CTLA-4-Ig) blocks CD80/86–CD28 costimulation', 'RA; T-cell activation needs two signals');
  s += ov('jak', [305, 296], 'JAK inhibitors (tofacitinib, baricitinib, upadacitinib)', 'oral, block many cytokines at once; zoster, VTE, MACE warnings in at-risk patients');
  s += ov('il1', [95, 242], 'IL-1 blockers (anakinra, canakinumab)', 'autoinflammatory diseases, Still disease, refractory gout flares');
  return pfig({
    id: 'pf-cyto', prefix: P, title: 'Immune pathways and biologic targets', tag: 'Stepwise · drug target overlays', w: 640, h: 380,
    label: 'Cytokine and autoantibody network', desc: 'An antigen-presenting cell activates a CD4 T cell through MHC and costimulation; T cells differentiate into Th17 and Th1 subsets; B cells become autoantibody-producing plasma cells; macrophages and synovial fibroblasts release TNF, IL-1 and IL-6, with JAK–STAT signaling, and overlays for TNF, IL-6, IL-17 and IL-23, CD20 and BLyS, costimulation, JAK and IL-1 targeted drugs.',
    svg: s,
    steps: [
      ['Two signals', 'T cells need antigen (MHC–TCR) plus costimulation (CD80/86–CD28) to activate.'],
      ['T-cell subsets', 'IL-23 sustains Th17 cells (IL-17: neutrophils, skin, entheses); Th1 cells make IFN-γ and TNF.'],
      ['B cells', 'BLyS supports B-cell survival; plasma cells make autoantibodies (RF, anti-CCP, ANA, ANCA).'],
      ['Effector cytokines', 'Macrophages and synovial fibroblasts make TNF, IL-1 and IL-6: synovitis, acute-phase response, RANKL-driven erosions.'],
      ['JAK–STAT', 'Many cytokine receptors signal through JAK kinases, so small-molecule JAK inhibitors block several cytokines.']
    ],
    overlays: [
      ['tnf', 'TNF', 'Reactivation of latent TB is the classic risk: screen first.'],
      ['il6', 'IL-6', 'Masks fever and CRP: infection can be silent.'],
      ['il17', 'IL-17 / IL-23', 'Skin and entheses respond best.'],
      ['cd20', 'CD20 / BLyS', 'Vaccines respond poorly after rituximab; vaccinate before when possible.'],
      ['ctla4', 'Costimulation', 'Abatacept mimics the natural CTLA-4 brake.'],
      ['jak', 'JAK inhibitors', 'Herpes zoster risk is notable; consider recombinant zoster vaccine.'],
      ['il1', 'IL-1', 'Central in crystal arthritis and autoinflammatory syndromes.']
    ],
    cap: '<b>Overview.</b> Each biologic blocks one node of this network. Step through, then overlay a drug class and its key risks.'
  });
}

export const cyto = () => section({
  id: 'rheum-cytokine', label: 'Section 4', title: 'Autoantibodies, cytokines and biologic targets',
  t30: [
    'TNF, IL-6, IL-17/23, IL-1, CD20, BLyS, costimulation (CTLA-4-Ig) and JAK are the main targets.',
    'Before biologics: screen latent TB and hepatitis B; update vaccines.',
    'IL-6 blockade suppresses CRP and fever: infections can be silent.',
    'Rituximab: B-cell depletion, hypogammaglobulinemia, HBV reactivation, poor vaccine responses.',
    'JAK inhibitors: zoster, VTE and cardiovascular warnings in at-risk patients.'
  ],
  body: '<div class="grid2">' + card('Autoantibodies (what they suggest)', table(['Antibody', 'Associated condition'], [
    ['Anti-CCP, RF', 'Rheumatoid arthritis (anti-CCP more specific)'],
    ['ANA', 'Sensitive screen for SLE; not specific'],
    ['Anti-dsDNA, anti-Smith', 'SLE (dsDNA tracks nephritis activity)'],
    ['Anti-Ro/SSA, anti-La/SSB', 'Sjögren, neonatal lupus / heart block'],
    ['Anti-centromere / anti-Scl-70', 'Limited / diffuse systemic sclerosis'],
    ['Anti-Jo-1 (and other antisynthetase)', 'Myositis with interstitial lung disease'],
    ['PR3-ANCA / MPO-ANCA', 'GPA / MPA (and EGPA)'],
    ['Antiphospholipid antibodies', 'APS: thrombosis, pregnancy morbidity']
  ])) + card('Before starting an immunosuppressant', ul([
    'Latent TB test; hepatitis B surface antigen and core antibody; hepatitis C; HIV as indicated.',
    'Vaccines: inactivated vaccines (influenza, pneumococcal, recombinant zoster) ideally before therapy; live vaccines before, not during.',
    'Baseline blood count and liver tests (methotrexate, leflunomide, JAK inhibitors).',
    'Pregnancy plans: methotrexate, leflunomide and mycophenolate are teratogenic.'
  ])) + '</div>',
  figs: [cytoFig()],
  wrong: [
    ['TNF controls granulomas', 'TB reactivation on anti-TNF', 'Granuloma breakdown', 'Disseminated or extrapulmonary TB', 'Screen and treat latent TB'],
    ['IL-6 drives CRP', 'Silent infection on tocilizumab', 'No acute-phase response', 'Normal CRP with serious infection', 'Examine and image'],
    ['B cells make antibodies', 'Rituximab hypogammaglobulinemia', 'B-cell depletion', 'Recurrent infections', 'Check IgG'],
    ['Latent viruses controlled', 'HBV reactivation', 'Immunosuppression', 'Hepatitis, liver failure', 'Prophylaxis if core antibody positive']
  ],
  boxes: {
    pearl: ['Anti-CCP can precede RA by years and predicts erosive disease.'],
    pit: ['A positive ANA alone, without symptoms, does not mean lupus: low-titer ANA is common in healthy people.'],
    hy: ['Hold biologics and JAK inhibitors during serious infection and around major surgery per specialist advice.']
  },
  case: { title: 'Fever-free pneumonia', stem: 'A 66-year-old with RA on tocilizumab has 4 days of cough and malaise. Temperature 37.2 °C, CRP 3 mg/L, chest film shows lobar consolidation.', qa: [
    ['Why is CRP normal?', 'IL-6 drives hepatic CRP production; blocking its receptor suppresses CRP and fever.'],
    ['Lesson?', 'Do not rely on CRP or temperature to exclude infection in patients on IL-6 blockade.']
  ] },
  quiz: { title: 'Biologics quiz', qs: [
    { stem: 'Before anti-TNF therapy you must screen for:', opts: ['Latent TB', 'H. pylori', 'Lyme disease', 'Vitamin D'], ans: 'a', exp: 'TNF maintains granulomas.' },
    { stem: 'Which drug blocks T-cell costimulation?', opts: ['Rituximab', 'Abatacept', 'Tocilizumab', 'Secukinumab'], ans: 'b', exp: 'CTLA-4-Ig.' },
    { stem: 'IL-17 inhibitors can worsen:', opts: ['Psoriasis', 'Inflammatory bowel disease', 'Gout', 'Osteoporosis'], ans: 'b', exp: 'Paradoxical IBD flares.' },
    { stem: 'Which antibody is most specific for RA?', opts: ['RF', 'Anti-CCP', 'ANA', 'Anti-dsDNA'], ans: 'b', exp: 'High specificity.' },
    { stem: 'HBV reactivation is a particular risk with:', opts: ['Rituximab', 'Hydroxychloroquine', 'Colchicine', 'Allopurinol'], ans: 'a', exp: 'B-cell depletion.' }
  ] },
  sources: [TEXTS.kelley]
});

// ======================= 5. Vasculitis by vessel size =======================
function vascFig() {
  const P = 'fv', OVK = 'gca pan anca iga cryo';
  const vessel = (cx, cy, r, w, lbl, sid) => g({ 'data-s': sid }, `<circle cx="${cx}" cy="${cy}" r="${r}" class="art" fill-opacity=".15" stroke-width="${w}"/><circle cx="${cx}" cy="${cy}" r="${Math.max(3, r - w * 1.4)}" class="lum"/>` + text(cx, cy + r + 20, lbl, 'sl'));
  let s = '';
  s += vessel(110, 110, 70, 10, 'Large: aorta and branches', '1');
  s += vessel(330, 110, 40, 7, 'Medium: visceral arteries', '2');
  s += vessel(520, 110, 16, 3, 'Small: arterioles, capillaries', '3');
  s += g({ 'data-s': '1' }, text(110, 230, 'GCA, Takayasu', 'ss'));
  s += g({ 'data-s': '2' }, text(330, 230, 'PAN, Kawasaki', 'ss'));
  s += g({ 'data-s': '3 4 5' }, text(520, 230, 'ANCA: GPA, MPA, EGPA', 'ss') + text(520, 246, 'immune complex: IgA, cryo,', 'ss') + text(520, 262, 'anti-GBM, urticarial', 'ss'));
  s += g({ 'data-s': '4' }, box(360, 280, 260, 40, ['ANCA prime neutrophils → endothelial', 'injury; few immune deposits ("pauci-immune")'], 'box', 'ss'));
  s += g({ 'data-s': '5' }, box(20, 280, 300, 40, ['Immune complexes deposit in small vessels', '→ complement → low C3/C4, palpable purpura'], 'box', 'ss'));
  s += g({ 'data-ov': 'gca' }, `<circle cx="110" cy="110" r="78" class="ovfill"/>`);
  s += sumBox('gca', 334, 'Giant cell arteritis: > 50 y, headache, jaw claudication, visual symptoms, PMR', 'vision loss can be sudden and permanent: start glucocorticoids promptly, then confirm');
  s += g({ 'data-ov': 'pan' }, `<circle cx="330" cy="110" r="48" class="ovfill"/>`);
  s += sumBox('pan', 334, 'Polyarteritis nodosa: medium arteries, aneurysms', 'HBV association; spares lungs and glomeruli (renal infarcts, hypertension); ANCA negative');
  s += g({ 'data-ov': 'anca' }, `<circle cx="520" cy="110" r="26" class="ovfill"/>`);
  s += sumBox('anca', 334, 'ANCA vasculitis: pulmonary–renal syndrome', 'GPA (PR3, sinuses, granulomas), MPA (MPO), EGPA (asthma, eosinophilia); rapidly progressive GN');
  s += g({ 'data-ov': 'iga' }, `<circle cx="520" cy="110" r="26" class="ovfill"/>`);
  s += sumBox('iga', 334, 'IgA vasculitis (Henoch–Schönlein)', 'palpable purpura of legs, arthralgia, abdominal pain, IgA nephritis; adults have more kidney disease');
  s += g({ 'data-ov': 'cryo' }, `<circle cx="520" cy="110" r="26" class="ovfill"/>`);
  s += sumBox('cryo', 334, 'Cryoglobulinemic vasculitis', 'HCV most often; purpura, neuropathy, membranoproliferative GN; very low C4');
  return pfig({
    id: 'pf-vasc', prefix: P, title: 'Vasculitis by vessel size', tag: 'Stepwise · disease overlays', w: 640, h: 390,
    label: 'Large, medium and small vessel vasculitis', desc: 'Three vessel cross-sections of decreasing size labelled with the vasculitides that affect them, with panels on ANCA-associated and immune-complex small-vessel mechanisms, and overlays for giant cell arteritis, polyarteritis nodosa, ANCA vasculitis, IgA vasculitis and cryoglobulinemic vasculitis.',
    svg: s,
    steps: [
      ['Large vessels', 'Aorta and its major branches: giant cell arteritis (older adults) and Takayasu arteritis (younger).'],
      ['Medium vessels', 'Main visceral arteries and their branches: polyarteritis nodosa, Kawasaki disease.'],
      ['Small vessels', 'Arterioles, capillaries and venules: ANCA-associated and immune-complex vasculitides (Chapel Hill 2012).'],
      ['ANCA mechanism', 'ANCA activate primed neutrophils, which damage endothelium with few immune deposits.'],
      ['Immune complexes', 'Deposits activate complement: low C3/C4, palpable purpura, glomerulonephritis.']
    ],
    overlays: [
      ['gca', 'GCA', 'Elevated ESR/CRP; temporal artery biopsy or ultrasound; aortitis can follow years later.'],
      ['pan', 'PAN', 'Mesenteric and renal microaneurysms on angiography.'],
      ['anca', 'ANCA', 'Urinalysis with microscopy in anyone with suspected vasculitis: red cell casts mean GN.'],
      ['iga', 'IgA vasculitis', 'Often follows an upper respiratory infection.'],
      ['cryo', 'Cryoglobulinemia', 'Treat HCV; samples must be kept warm for cryoglobulin testing.']
    ],
    cap: '<b>Overview.</b> Vessel size organizes the vasculitides. Step through, then overlay a disease and its clues.'
  });
}

export const vasc = () => section({
  id: 'rheum-vasc', label: 'Section 5', title: 'Vasculitis by vessel size',
  t30: [
    'Large: GCA, Takayasu. Medium: PAN, Kawasaki. Small: ANCA (GPA, MPA, EGPA) and immune complex (IgA, cryo, anti-GBM).',
    'GCA threatens vision: start glucocorticoids promptly when suspected.',
    'Pulmonary–renal syndrome: ANCA vasculitis or anti-GBM disease.',
    'Low complement suggests immune-complex disease (cryoglobulinemia, lupus), not ANCA vasculitis.',
    'Always check urinalysis with microscopy in suspected vasculitis.'
  ],
  body: '<div class="grid2">' + card('Mimics to exclude', ul([
    'Infective endocarditis (can be ANCA positive), cholesterol emboli, drug reactions (levamisole-adulterated cocaine, hydralazine, propylthiouracil causing ANCA vasculitis).',
    'Antiphospholipid syndrome and thrombotic microangiopathy.',
    'Atherosclerotic disease in older adults.'
  ])) + card('Clues by organ', table(['Feature', 'Think of'], [
    ['Jaw claudication, vision loss', 'GCA'],
    ['Saddle nose, sinusitis, lung nodules', 'GPA'],
    ['Asthma, eosinophilia, neuropathy', 'EGPA'],
    ['Mononeuritis multiplex, HBV', 'PAN'],
    ['Purpura + low C4 + HCV', 'Cryoglobulinemia'],
    ['Lung hemorrhage + linear IgG on GBM', 'Anti-GBM disease']
  ])) + '</div>',
  figs: [vascFig()],
  wrong: [
    ['Vessel wall intact', 'Giant cell arteritis', 'Granulomatous large-vessel arteritis', 'Headache, jaw claudication, vision loss', 'Steroids before biopsy'],
    ['Neutrophils quiescent', 'ANCA vasculitis', 'ANCA-activated neutrophils', 'RPGN, lung hemorrhage', 'Rituximab or cyclophosphamide induction'],
    ['Medium arteries intact', 'PAN', 'Necrotizing arteritis', 'Renal infarcts, neuropathy, gut ischemia', 'Check HBV'],
    ['Complexes cleared', 'Cryoglobulinemic vasculitis', 'Cold-precipitating immune complexes', 'Purpura, GN, neuropathy', 'Treat HCV']
  ],
  boxes: {
    pearl: ['Hydralazine, propylthiouracil and levamisole-contaminated cocaine can induce ANCA vasculitis.'],
    pit: ['Waiting for a temporal artery biopsy before treating suspected GCA with visual symptoms.'],
    hy: ['Rising creatinine with hematuria and red cell casts in a vasculitis workup is an emergency: call nephrology.']
  },
  case: { title: 'Hemoptysis and kidney failure', stem: 'A 55-year-old has 3 weeks of sinusitis, new hemoptysis, creatinine 3.4 mg/dL and urine red cell casts. PR3-ANCA is positive.', qa: [
    ['Diagnosis?', 'Granulomatosis with polyangiitis: small-vessel ANCA vasculitis with pulmonary–renal involvement.'],
    ['Mechanism of GN?', 'ANCA-activated neutrophils injure glomerular capillaries: pauci-immune necrotizing crescentic GN.']
  ] },
  quiz: { title: 'Vasculitis quiz', qs: [
    { stem: 'Which is a medium-vessel vasculitis?', opts: ['GCA', 'Polyarteritis nodosa', 'IgA vasculitis', 'MPA'], ans: 'b', exp: 'Chapel Hill 2012.' },
    { stem: 'PAN classically spares:', opts: ['Kidneys', 'Lungs', 'Nerves', 'Gut'], ans: 'b', exp: 'Lungs are spared; glomeruli too.' },
    { stem: 'Low C4, purpura and HCV suggest:', opts: ['GPA', 'Cryoglobulinemic vasculitis', 'GCA', 'Takayasu'], ans: 'b', exp: 'Immune complexes consume complement.' },
    { stem: 'Sudden monocular vision loss and jaw claudication in a 75-year-old:', opts: ['Start glucocorticoids now', 'Wait for biopsy', 'Order ANCA first', 'MRI brain only'], ans: 'a', exp: 'Prevent further vision loss.' },
    { stem: 'Pauci-immune GN is typical of:', opts: ['Lupus nephritis', 'ANCA vasculitis', 'IgA nephropathy', 'Post-streptococcal GN'], ans: 'b', exp: 'Few immune deposits.' }
  ] },
  sources: [REF.jennette, TEXTS.kelley]
});

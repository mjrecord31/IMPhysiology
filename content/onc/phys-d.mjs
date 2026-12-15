// Oncologic emergencies, part D (2026-12 core addition): CAR-T and bispecific toxicity (CRS and ICANS).
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF } from './refs.mjs';

function crsFig() {
  const P = 'fcr';
  const N = (x, y, t, s) => ({ x, y, w: 140, h: 54, t, s });
  return flowFig({
    id: 'pf-crs', P, title: 'Cytokine release syndrome and ICANS', tag: 'Stepwise · treatment overlays', bottom: 236,
    nodes: [
      N(20, 40, ['CAR T cell or', 'T-cell engager'], '1'), N(180, 40, ['Binds tumour', 'antigen (CD19, BCMA)'], '1'),
      N(340, 40, ['T cells activate:', 'IFN-γ, GM-CSF'], '2'), N(500, 40, ['Macrophages:', 'IL-6, IL-1'], '2'),
      N(500, 150, ['Endothelial', 'activation, leak'], '3'), N(340, 150, ['Fever, low BP,', 'hypoxia (CRS)'], '3'),
      N(180, 150, ['Blood–brain', 'barrier leak'], '4'), N(20, 150, ['ICANS: confusion,', 'aphasia, seizures'], '4')
    ],
    arrows: [[160, 67, 178, 67, 'k', '1'], [320, 67, 338, 67, 'acid', '2'], [480, 67, 498, 67, 'acid', '2'], [570, 94, 570, 148, 'acid', '3'], [500, 177, 482, 177, 'acid', '3'], [340, 177, 322, 177, 'acid', '4'], [180, 177, 162, 177, 'acid', '4']],
    ovs: [
      { k: 'toci', l: 'Tocilizumab', cap: 'IL-6 receptor blockade reverses CRS quickly; it does not treat ICANS.', ring: [496, 36, 148, 62], l1: 'Tocilizumab (anti-IL-6 receptor) for grade 2 or higher CRS', l2: 'rapid fever and BP response; poor brain penetration, so it does not treat ICANS' },
      { k: 'steroid', l: 'Steroids', cap: 'Dexamethasone treats ICANS and refractory CRS.', ring: [[16, 146, 148, 62], [176, 146, 148, 62]], l1: 'Corticosteroids: first-line for ICANS; add for grade 3 or higher CRS', l2: 'seizure: levetiracetam; cerebral edema: neurocritical care' },
      { k: 'grade', l: 'ASTCT grade', cap: 'Grade by fever, then by the worst of hypotension and hypoxia.', ring: [336, 146, 148, 62], l1: 'CRS grade: 1 fever; 2 fever + low BP without pressors or O₂ ≤6 L/min', l2: '3 one vasopressor or high-flow O₂; 4 several vasopressors or positive pressure' },
      { k: 'ice', l: 'ICE score', cap: 'A 10-point bedside test, repeated at least twice a day.', ring: [16, 146, 148, 62], l1: 'ICE score (10 points): orientation 4, naming 3, commands 1, writing 1, attention 1', l2: 'falling handwriting and word-finding are early signs; grade ICANS with ICE, consciousness, seizures, edema' },
      { k: 'hlh', l: 'HLH-like', cap: 'Macrophage activation after CRS: very high ferritin, cytopenias, liver injury.', ring: [496, 36, 148, 62], l1: 'IEC-associated HLH-like syndrome: ferritin very high, cytopenias, coagulopathy', l2: 'often as CRS settles; anakinra (IL-1 blockade) and steroids, with hematology' }
    ],
    steps: [
      ['Engagement', 'CAR T cells or bispecific antibodies link T cells to tumour cells.'],
      ['Cytokine cascade', 'Activated T cells release IFN-γ and GM-CSF, which drive macrophages to make IL-6 and IL-1.'],
      ['CRS', 'Cytokines activate endothelium: fever, vasodilation, capillary leak, hypoxia.'],
      ['ICANS', 'Cytokines and endothelial activation open the blood–brain barrier: encephalopathy, aphasia, seizures, rarely cerebral edema.'],
      ['Timing', 'CRS usually starts within days; ICANS often follows or overlaps it. Product and dose change the timing.']
    ],
    label: 'Cytokine release syndrome and immune effector cell-associated neurotoxicity',
    desc: 'Flow from CAR T cell or T-cell engager binding a tumour antigen to T-cell activation, macrophage IL-6 and IL-1 release, endothelial activation and capillary leak causing fever, hypotension and hypoxia, and blood–brain barrier leak causing ICANS, with overlays for tocilizumab, corticosteroids, ASTCT grading, the ICE score and the HLH-like syndrome.',
    cap: '<b>Overview.</b> CRS is a cytokine-driven capillary leak; ICANS is its brain counterpart. Step through, then overlay a treatment or grading tool.'
  });
}

export const crs = () => section({
  id: 'onc-crs', label: 'Section 7', title: 'CAR-T and T-cell engager toxicity: CRS and ICANS',
  t30: [
    'Fever after CAR-T or a bispecific antibody is CRS until proven otherwise, but always culture and treat possible infection too.',
    'ASTCT grading: fever, then the worst of hypotension and hypoxia decides the grade.',
    'Tocilizumab (anti-IL-6 receptor) treats CRS; steroids treat ICANS and severe CRS.',
    'Check the ICE score at least twice daily: handwriting and word-finding change first.',
    'Late problems: prolonged cytopenias, low immunoglobulins, infections, and an HLH-like syndrome.'
  ],
  body: card('Core physiology', ul([
    'CAR T cells and bispecific T-cell engagers activate T cells independently of normal antigen presentation. Massive activation releases IFN-γ and GM-CSF, which recruit macrophages and monocytes to make IL-6, IL-1 and other cytokines.',
    'IL-6 signalling (including through soluble IL-6 receptor on endothelium) causes fever, vasodilation, capillary leak and the acute-phase response (very high CRP and ferritin).',
    `ICANS: endothelial activation and cytokines disrupt the blood–brain barrier. Typical early signs are ${def('expressive aphasia', 'Difficulty producing words despite understanding; often the first sign of ICANS.')}, tremor and impaired handwriting; severe cases cause seizures and cerebral edema.`,
    'B-cell aplasia (CD19 or BCMA targets) and prolonged cytopenias leave patients at long-term risk of bacterial, viral and fungal infections.'
  ])) + table(['CRS grade (ASTCT)', 'Fever', 'Hypotension', 'Hypoxia'], [
    ['1', '38 °C or higher', 'None', 'None'],
    ['2', 'Yes', 'Not needing vasopressors', 'Low-flow O₂ (≤6 L/min)'],
    ['3', 'Yes', 'One vasopressor (± vasopressin)', 'High-flow O₂ (>6 L/min), facemask'],
    ['4', 'Yes', 'Several vasopressors (not counting vasopressin)', 'Positive pressure (CPAP, BiPAP, ventilation)']
  ]),
  figs: [crsFig()],
  wrong: [
    ['Controlled T-cell activation', 'Cytokine release syndrome', 'Supraphysiologic IFN-γ, IL-6, IL-1', 'Fever, hypotension, hypoxia, high CRP and ferritin', 'Culture and treat infection too'],
    ['Intact blood–brain barrier', 'ICANS', 'Endothelial activation, cytokines in CSF', 'Aphasia, poor handwriting, confusion, seizures', 'Steroids, not tocilizumab'],
    ['Macrophage activation limited', 'HLH-like syndrome', 'Persistent macrophage activation', 'Ferritin very high, cytopenias, liver injury', 'Anakinra and steroids'],
    ['Normal B cells', 'B-cell aplasia', 'CD19/BCMA targeting', 'Low IgG, recurrent infection', 'IVIG replacement when low'],
    ['Marrow recovers', 'Prolonged cytopenias', 'Inflammation and prior therapy', 'Neutropenic fever, bleeding', 'Growth factors and transfusion support']
  ],
  boxes: {
    pearl: ['Tocilizumab treats CRS but not ICANS; if neurotoxicity occurs without CRS, give steroids.'],
    pit: ['Assuming fever is "just CRS" and withholding antibiotics in a neutropenic patient.'],
    hy: ['Patients must stay near the treating centre and avoid driving for a period after CAR-T; know the product-specific monitoring plan.']
  },
  case: { title: 'Fever on day 3 after CAR-T', stem: 'A 61-year-old with lymphoma received CD19 CAR-T 3 days ago. Temp 39.4 °C, BP 86/50 after 1 L fluid, SpO₂ 93% on 2 L. ANC 0.3 × 10⁹/L. ICE score 10/10.', qa: [
    ['CRS grade?', 'Grade 2 (hypotension responding without vasopressors, low-flow oxygen).'],
    ['Management?', 'Cultures and broad-spectrum antibiotics for neutropenic fever, tocilizumab, monitor closely for vasopressor need, repeat ICE scores.']
  ] },
  quiz: { title: 'CRS and ICANS quiz', qs: [
    { stem: 'Cytokine most targeted in CRS treatment:', opts: ['TNF', 'IL-6', 'IL-17', 'IL-5'], ans: 'b', exp: 'Tocilizumab blocks the IL-6 receptor.' },
    { stem: 'ICANS without CRS. First-line treatment:', opts: ['Tocilizumab', 'Corticosteroids', 'Rituximab', 'Observation only'], ans: 'b', exp: 'Tocilizumab does not cross the blood–brain barrier well.' },
    { stem: 'CRS with fever and hypotension needing one vasopressor:', opts: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'], ans: 'c', exp: 'ASTCT.' },
    { stem: 'An early bedside sign of ICANS:', opts: ['Hearing loss', 'Change in handwriting or word-finding', 'Ptosis', 'Hiccups'], ans: 'b', exp: 'Part of the ICE score.' },
    { stem: 'Very high ferritin, cytopenias and liver injury as CRS resolves suggest:', opts: ['Tumor lysis', 'HLH-like syndrome', 'TTP', 'Graft failure'], ans: 'b', exp: 'Macrophage activation.' }
  ] },
  links: '<a href="#onc-fn">neutropenic fever</a>, <a href="#onc-irae">checkpoint-inhibitor toxicity</a>, <a href="pharmacology.html">CAR-T and T-cell engagers</a>',
  sources: [REF.leedw, REF.freifeld]
});

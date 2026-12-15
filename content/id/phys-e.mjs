// Infectious disease physiology, part E (2026-12 core addition): tuberculosis, latent and active.
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

function tbFig() {
  const P = 'ftb';
  const N = (x, y, t, s, cls) => ({ x, y, w: 140, h: 54, t, s, cls });
  return flowFig({
    id: 'pf-tb', P, title: 'Tuberculosis: containment or disease', tag: 'Stepwise · host and test overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Inhaled droplet', 'nuclei'], '1'), N(180, 40, ['Alveolar macrophage', 'harbours bacilli'], '1'),
      N(340, 40, ['Th1 cells: IFN-γ', 'arms macrophages'], '2'), N(500, 40, ['Granuloma', '(TNF holds it)'], '3'),
      N(500, 150, ['Latent infection', 'no symptoms'], '4'), N(340, 150, ['Reactivation', '(immunosuppression)'], '5'),
      N(180, 150, ['Active disease:', 'apical cavity'], '5'), N(20, 150, ['Spread: miliary,', 'meninges, spine'], '5')
    ],
    arrows: [[160, 67, 178, 67, 'k', '1'], [320, 67, 338, 67, 'k', '2'], [480, 67, 498, 67, 'k', '3'], [570, 94, 570, 148, 'base', '4'], [500, 177, 482, 177, 'acid', '5'], [340, 177, 322, 177, 'acid', '5'], [180, 177, 162, 177, 'acid', '5']],
    ovs: [
      { k: 'hiv', l: 'HIV', cap: 'Loss of CD4 cells weakens IFN-γ help: high reactivation risk and atypical disease.', ring: [336, 36, 148, 62], l1: 'HIV: fewer CD4 Th1 cells → poor granulomas, about 5–10% reactivation per year untreated', l2: 'atypical radiographs, extrapulmonary disease; start ART per guidelines' },
      { k: 'tnfi', l: 'TNF inhibitor', cap: 'TNF maintains the granuloma; blocking it lets latent infection reactivate.', ring: [496, 36, 148, 62], l1: 'TNF inhibitors break down granulomas: screen with IGRA or TST before starting', l2: 'treat latent infection first; also steroids, transplant drugs, dialysis, diabetes, silicosis' },
      { k: 'igra', l: 'IGRA, TST', cap: 'Both tests show immune memory of TB, not whether disease is active.', ring: [336, 36, 148, 62], l1: 'IGRA (IFN-γ release) and TST detect immune memory: infection, not activity', l2: 'false negatives in immunosuppression; active TB needs sputum smear, NAAT and culture' },
      { k: 'ltbi', l: 'Treat latent', cap: 'Short rifamycin-based regimens have better completion than isoniazid alone.', ring: [496, 146, 148, 62], l1: 'Latent TB: 3HP (weekly isoniazid + rifapentine × 12), 4R or 3HR preferred', l2: 'exclude active disease first (symptoms, chest radiograph); rifamycin drug interactions' },
      { k: 'active', l: 'Active TB', cap: 'Four drugs for 2 months, then two drugs for 4 months for drug-susceptible disease.', ring: [[176, 146, 148, 62], [16, 146, 148, 62]], l1: 'Drug-susceptible TB: RIPE for 2 months, then rifampin + isoniazid for 4 months', l2: '4-month rifapentine–moxifloxacin regimen for eligible patients; airborne isolation; DOT' }
    ],
    steps: [
      ['Infection', 'Tiny droplet nuclei reach the alveoli; macrophages engulf the bacilli but cannot destroy them.'],
      ['Cell-mediated immunity', 'After 2–8 weeks, Th1 cells release IFN-γ, which activates macrophages.'],
      ['Granuloma', 'Macrophages, giant cells and lymphocytes wall off the infection; TNF keeps the structure intact. The centre may caseate.'],
      ['Latency', 'Most people contain the infection for life; about 5–10% of immunocompetent people develop active disease, half within 2 years.'],
      ['Reactivation', 'Weakened immunity lets bacilli grow, often in the oxygen-rich lung apices, forming cavities; spread through blood causes miliary and extrapulmonary TB.']
    ],
    label: 'Tuberculosis pathogenesis from infection to latency and reactivation',
    desc: 'Flow from inhaled droplet nuclei to alveolar macrophages, Th1 cells releasing interferon gamma, the granuloma maintained by TNF, latent infection and reactivation with apical cavitation and dissemination, with overlays for HIV, TNF inhibitors, IGRA and TST testing, latent TB treatment and active TB treatment.',
    cap: '<b>Overview.</b> TB is a contest between the bacillus and cell-mediated immunity. Step through, then overlay a host factor or treatment.'
  });
}

export const tb = () => section({
  id: 'id-tb', label: 'Section 8', title: 'Tuberculosis: latent infection and active disease',
  t30: [
    'TB is contained by cell-mediated immunity: Th1 cells, IFN-γ and TNF hold bacilli inside granulomas.',
    'IGRA and TST show infection (immune memory), not active disease; neither rules TB out in a sick patient.',
    'Active TB: airborne isolation, three sputum samples for smear and culture plus a nucleic acid test, and look for rifampin resistance.',
    'Latent TB: treat people likely to reactivate (recent contacts, HIV, TNF inhibitors, transplant, dialysis, silicosis) with a short rifamycin regimen.',
    'Drug toxicities: isoniazid (hepatitis, neuropathy → pyridoxine), rifampin (orange fluids, many drug interactions), pyrazinamide (hepatitis, gout), ethambutol (optic neuritis).'
  ],
  body: card('Core physiology', ul([
    'Mycobacterium tuberculosis spreads by droplet nuclei small enough to reach the alveoli. It survives inside macrophages by blocking phagosome–lysosome fusion.',
    'Control needs CD4 Th1 cells: IL-12 from macrophages drives Th1 cells to make IFN-γ, which activates macrophages to kill. TNF organizes and maintains the granuloma. Defects anywhere in this axis (HIV, TNF inhibitors, IFN-γ receptor defects) predispose to TB.',
    `Caseating granulomas may calcify (${def('Ghon complex', 'A calcified primary lung lesion with an involved hilar lymph node, a sign of old primary TB.')}). Reactivation favours the lung apices, where oxygen tension is high.`,
    'Long multi-drug treatment is needed because bacilli replicate slowly and some are dormant; combination therapy prevents resistance.'
  ])) + table(['Drug', 'Key toxicity', 'Monitor'], [
    ['Isoniazid', 'Hepatitis, peripheral neuropathy', 'Liver tests if at risk; give pyridoxine'],
    ['Rifampin / rifapentine', 'Orange body fluids, hepatitis, strong CYP inducer', 'Check DOACs, HIV drugs, contraceptives, warfarin'],
    ['Pyrazinamide', 'Hepatitis, hyperuricemia, gout', 'Liver tests, uric acid if symptomatic'],
    ['Ethambutol', 'Optic neuritis (red–green vision)', 'Visual acuity and color vision; dose for kidney function']
  ]),
  figs: [tbFig()],
  wrong: [
    ['Th1 cells activate macrophages', 'Progressive primary TB', 'Young children, HIV', 'Pneumonia, lymphadenopathy, miliary disease', 'Treat as active TB'],
    ['TNF maintains granulomas', 'Reactivation on TNF inhibitors', 'Granuloma breakdown', 'Often extrapulmonary or disseminated', 'Screen before biologics'],
    ['Bacilli contained', 'Cavitary pulmonary TB', 'Reactivation in apices', 'Cough, hemoptysis, night sweats, weight loss', 'Airborne isolation, sputum NAAT and culture'],
    ['Hematogenous seeding contained', 'Miliary TB, TB meningitis', 'Blood-borne spread', 'Fever, diffuse nodules, cranial nerve palsies', 'Add steroids for meningitis'],
    ['Drug-susceptible organism', 'MDR-TB', 'Resistance to isoniazid and rifampin', 'Failure to improve', 'Rapid molecular resistance testing; specialist regimens']
  ],
  boxes: {
    pearl: ['A negative IGRA does not exclude active TB, especially in HIV or severe illness.'],
    pit: ['Starting rifampin without reviewing interactions: it lowers levels of DOACs, many antiretrovirals, hormonal contraceptives and immunosuppressants.'],
    hy: ['Always rule out active TB before treating latent infection: one drug for active disease breeds resistance.']
  },
  case: { title: 'Screening before a biologic', stem: 'A 45-year-old with Crohn disease is about to start infliximab. IGRA is positive; no symptoms; chest radiograph normal.', qa: [
    ['Interpretation?', 'Latent TB infection: immune memory without active disease.'],
    ['Plan?', 'Treat latent TB (for example 3HP or 4R, checking drug interactions) and, after discussion with gastroenterology, start the TNF inhibitor once treatment is under way, usually after at least a month.']
  ] },
  quiz: { title: 'Tuberculosis quiz', qs: [
    { stem: 'Which cytokine maintains the TB granuloma?', opts: ['IL-4', 'TNF', 'IL-10', 'IL-17'], ans: 'b', exp: 'TNF inhibitors cause reactivation.' },
    { stem: 'A positive IGRA means:', opts: ['Active TB', 'Immune memory of TB infection', 'Drug resistance', 'Previous BCG only'], ans: 'b', exp: 'IGRA is not affected by BCG.' },
    { stem: 'Red–green color vision loss on TB therapy:', opts: ['Isoniazid', 'Rifampin', 'Ethambutol', 'Pyrazinamide'], ans: 'c', exp: 'Optic neuritis.' },
    { stem: 'Why give pyridoxine with isoniazid?', opts: ['Prevent hepatitis', 'Prevent peripheral neuropathy', 'Prevent gout', 'Boost levels'], ans: 'b', exp: 'Isoniazid depletes B6.' },
    { stem: 'Reactivation TB favours the lung apices because:', opts: ['Better lymph drainage', 'High oxygen tension', 'Lower blood flow to macrophages', 'Fewer alveoli'], ans: 'b', exp: 'Aerobic organism.' }
  ] },
  links: '<a href="#id-immunity">immune defects and infections</a>, <a href="#id-hiv">HIV</a>, <a href="pharmacology.html">antimycobacterial drugs</a>',
  sources: [REF.nahid, REF.sterling, REF.dorman, TEXTS.mandell]
});

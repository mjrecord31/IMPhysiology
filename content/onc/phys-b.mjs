// Oncologic emergencies, part B: neutropenic fever (MASCC), checkpoint-inhibitor toxicity, hypercalcemia of malignancy.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, poly, line, axes } from '../../build/author/svg.mjs';
import { REF } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const node = (x, y, w, h, l1, l2, cls = 'box') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls}"/>` + text(x, y - (l2 ? 3 : -4), l1, 'sl') + (l2 ? text(x, y + 13, l2, 'ss') : '');
const hi = (k, x, y, w, h) => g({ 'data-ov': k }, `<rect x="${x - w / 2 - 6}" y="${y - h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="14" class="ovfill"/>`);

// ======================= 4. Neutropenic fever =======================
function fnFig() {
  const P = 'fn', OVK = 'low vanc fung gcsf';
  const X = d => 80 + d / 21 * 520, Y = a => 290 - a / 4000 * 240;
  const anc = (d, k = 1) => { const dip = Math.exp(-((d - 10) ** 2) / (2 * (k * 3.2) ** 2)); return Math.max(20, 3500 * (1 - 0.995 * dip)); };
  const curve = (k = 1) => { const p = []; for (let d = 0; d <= 21; d += 0.25) p.push([X(d), Y(anc(d, k))]); return poly(p); };
  let s = axes({ x0: 80, x1: 600, y0: 40, y1: 290, xt: [0, 7, 14, 21], yt: [0, 1000, 2000, 3000, 4000], fx: X, fy: Y, xl: 'days after chemotherapy (schematic)', yl: 'ANC /µL' });
  s += line(80, Y(500), 600, Y(500), ' style="stroke:var(--c-acid)" stroke-dasharray="6 4"') + text(596, Y(500) - 5, 'ANC 500: neutropenia', 'ss acid', 'end');
  s += line(80, Y(100), 600, Y(100), ' style="stroke:var(--c-acid)" stroke-dasharray="2 3"') + text(596, Y(100) + 14, 'ANC 100: profound', 'ss acid', 'end');
  s += g({ 'data-ovhide': 'gcsf' }, path(curve(), 'ln art') + text(X(3), Y(anc(3)) - 8, 'neutrophils', 'sl art'));
  s += g({ 'data-s': '1' }, `<rect x="${X(7)}" y="40" width="${X(14) - X(7)}" height="250" class="ovfill"/>` + text(X(10.5), 56, 'nadir', 'sl') + text(X(10.5), 70, 'days 7–14 for most regimens', 'ss'));
  s += g({ 'data-s': '2' }, text(92, 204, 'fever in the nadir', 'sl acid', 'start'));
  s += g({ 'data-s': '3' }, text(92, 222, 'cultures, antibiotics ≤ 1 h', 'sl', 'start'));
  s += g({ 'data-s': '4' }, text(92, 240, 'MASCC ≥ 21 = low risk', 'sl', 'start'));
  s += g({ 'data-s': '5' }, text(X(15.5), 226, 'fever day 4–7 on antibiotics:', 'ss', 'start') + text(X(15.5), 240, 'look for fungi', 'ss', 'start'));
  s += stepBox('1', OVK, 334, 'Most chemotherapy drives the ANC to a nadir 1–2 weeks after the dose', 'Mucositis opens the gut; lines open the skin: bacteria get in where neutrophils are missing');
  s += stepBox('2', OVK, 334, 'Fever ≥ 38.3 °C once or ≥ 38.0 °C for an hour, with ANC < 500 (or expected to fall < 500)', 'Signs of infection are blunted without neutrophils: fever may be the only one');
  s += stepBox('3', OVK, 334, 'Blood cultures (2 sets, including from any line), then antibiotics within an hour', 'Cefepime, piperacillin–tazobactam or a carbapenem as monotherapy');
  s += stepBox('4', OVK, 334, 'Risk-stratify: MASCC score, expected duration and depth of neutropenia, comorbidities', 'Low risk may be treated orally as an outpatient after observation');
  s += stepBox('5', OVK, 334, 'Persistent fever in high-risk patients: CT chest, galactomannan, empiric antifungal', 'Do not change antibiotics just because fever persists if the patient is stable');
  s += g({ 'data-ov': 'low' }, text(X(17.5), 180, 'oral FQ + amox–clav', 'sl base') + text(X(17.5), 196, 'observe ≥ 4 h first', 'ss'));
  s += sumBox('low', 334, 'Low risk (MASCC ≥ 21, short neutropenia, stable): outpatient oral therapy', 'Ciprofloxacin or levofloxacin + amoxicillin–clavulanate; not if on fluoroquinolone prophylaxis');
  s += g({ 'data-ov': 'vanc' }, text(X(17.5), 180, '+ vancomycin', 'sl base') + text(X(17.5), 196, 'only with an indication', 'ss'));
  s += sumBox('vanc', 334, 'Add gram-positive cover for instability, line or skin infection, pneumonia, MRSA', 'Or gram-positive cocci in culture; stop at 48 h if cultures are negative');
  s += g({ 'data-ov': 'fung' }, `<rect x="${X(14)}" y="40" width="${X(21) - X(14)}" height="250" class="ovfill"/>` + text(X(17.5), 180, 'Aspergillus, Candida', 'sl acid'));
  s += sumBox('fung', 334, 'Prolonged, profound neutropenia (leukemia induction, transplant): mould risk', 'CT chest (halo sign), serum galactomannan; empiric or pre-emptive mould-active therapy');
  s += g({ 'data-ov': 'gcsf' }, path(curve(0.6), 'ln art') + text(X(3), Y(anc(3)) - 8, 'neutrophils with G-CSF', 'sl art'));
  s += sumBox('gcsf', 334, 'G-CSF prophylaxis shortens and shallows the nadir for high-risk regimens', 'Primary prophylaxis when the regimen carries about a 20% risk of febrile neutropenia');
  return pfig({
    id: 'pf-fn', prefix: P, title: 'Neutropenic fever: the nadir, the first hour and the next week', tag: 'Stepwise · risk and therapy overlays', w: 640, h: 390,
    label: 'Neutrophil count after chemotherapy with the febrile neutropenia pathway',
    desc: 'A curve of absolute neutrophil count falling to a nadir about 7 to 14 days after chemotherapy and recovering by day 21, with dashed thresholds at 500 and 100 per microlitre. Steps mark the definition of fever, cultures and antibiotics within an hour, MASCC risk stratification and persistent fever. Overlays show low-risk oral therapy, when to add vancomycin, the window for fungal infection and the effect of G-CSF.',
    svg: s,
    steps: [
      ['Nadir', 'Neutrophils fall to their lowest point about 1–2 weeks after most regimens; depth and duration set the risk.'],
      ['Definition', 'A single oral temperature of 38.3 °C or higher, or 38.0 °C or higher sustained over an hour, with ANC below 500 or expected to fall below 500 within 48 hours (Freifeld 2011).'],
      ['First hour', 'Two sets of blood cultures and an antipseudomonal β-lactam within 1 hour of triage (Taplitz 2018).'],
      ['Risk', 'MASCC score of 21 or more identifies low-risk patients (Klastersky 2000). High risk: expected neutropenia longer than 7 days, ANC 100 or less, or significant comorbidity.'],
      ['Persistent fever', 'If fever continues after 4–7 days in a high-risk patient, look for invasive fungal infection and consider empiric antifungal therapy.']
    ],
    overlays: [
      ['low', 'Low risk', 'Oral fluoroquinolone plus amoxicillin–clavulanate after at least 4 hours of observation; return if worse.'],
      ['vanc', 'Vancomycin', 'Not routine. Add for hemodynamic instability, suspected line or skin infection, pneumonia, MRSA colonization or gram-positive bacteremia.'],
      ['fung', 'Fungal window', 'Mould infection (Aspergillus) rises with neutropenia lasting beyond 10–14 days.'],
      ['gcsf', 'G-CSF', 'Prophylactic growth factor shortens neutropenia; it is not routinely started for uncomplicated established febrile neutropenia.']
    ],
    cap: '<b>Overview.</b> The fever that matters falls in the nadir. Step through the first hour and first week, then overlay a risk group or therapy. Score risk with the MASCC calculator below.'
  });
}

const masccCard = `<div class="scoregrid"><div class="scorecard" id="mascc"><h3>MASCC risk index</h3>
<div class="calcrow"><label for="ma-bur">Burden of illness</label><select id="ma-bur"><option value="5">None or mild symptoms (5)</option><option value="3">Moderate symptoms (3)</option><option value="0">Severe or moribund (0)</option></select></div>
<div class="calcrow"><label for="ma-hyp">No hypotension (SBP &gt; 90)</label><select id="ma-hyp"><option value="5">Yes (5)</option><option value="0">No (0)</option></select></div>
<div class="calcrow"><label for="ma-copd">No active COPD</label><select id="ma-copd"><option value="4">Yes (4)</option><option value="0">No (0)</option></select></div>
<div class="calcrow"><label for="ma-tum">Solid tumor, or hematologic with no prior fungal infection</label><select id="ma-tum"><option value="4">Yes (4)</option><option value="0">No (0)</option></select></div>
<div class="calcrow"><label for="ma-dehy">No dehydration needing IV fluids</label><select id="ma-dehy"><option value="3">Yes (3)</option><option value="0">No (0)</option></select></div>
<div class="calcrow"><label for="ma-out">Outpatient at fever onset</label><select id="ma-out"><option value="3">Yes (3)</option><option value="0">No (0)</option></select></div>
<div class="calcrow"><label for="ma-age">Age under 60</label><select id="ma-age"><option value="2">Yes (2)</option><option value="0">No (0)</option></select></div>
<div class="score-out"><div class="smallcaps">MASCC score (max 26)</div><div class="score" id="mascc-total">-</div><div class="interp" id="mascc-interp"></div></div>
<button class="btn-reset" type="button" data-reset="mascc">Reset to example</button>
<p class="note">Weights from the derivation study (Klastersky 2000): a score of 21 or more identified low-risk patients with a positive predictive value of 91%. Burden of illness is a clinical judgment of how unwell the patient is.<!-- VERIFY: G-CSF 20% primary-prophylaxis threshold; vancomycin stop at 48 h; empiric antifungal at 4–7 days (VERIFY.md #108) --></p></div>
<div class="scorecard"><h3>Before sending a low-risk patient home</h3><ul class="checklist"><li>First antibiotic dose given within an hour and the patient observed for at least 4 hours (Taplitz 2018).</li><li>Can take oral drugs; no fluoroquinolone prophylaxis before the fever.</li><li>Lives near the hospital with a caregiver, phone and transport.</li><li>Clear plan to return for new symptoms or fever after 2–3 days.</li><li>Not low risk on clinical grounds despite the score (e.g. pneumonia, line infection, mucositis): admit.</li></ul></div></div>`;

export const fn = () => section({
  id: 'onc-fn', label: 'Section 4', title: 'Neutropenic fever',
  t30: [
    'Fever ≥ 38.3 °C (or ≥ 38.0 °C for 1 h) with ANC < 500 or expected < 500: a medical emergency.',
    'Cultures, then an antipseudomonal β-lactam within 60 minutes; do not wait for the ANC result if chemotherapy was recent.',
    'Stratify with MASCC (≥ 21 low risk) and expected duration of neutropenia.',
    'Vancomycin only with a specific indication; stop after 48 h if not needed.',
    'Persistent fever after 4–7 days in high-risk patients: search for fungal infection.'
  ],
  body: '<div class="grid2">' + card('Empiric therapy (high risk, inpatient)', ul([
    'Monotherapy: <b>cefepime</b>, <b>piperacillin–tazobactam</b> or a <b>carbapenem</b> (meropenem, imipenem).',
    'Add an aminoglycoside or other agent for shock or suspected resistant gram-negatives.',
    'Severe β-lactam allergy: aztreonam plus gram-positive cover; check local resistance.',
    'Clostridioides difficile testing for diarrhea; treat oral and perianal sources.',
    'Avoid rectal temperatures and examinations.'
  ])) + card('Who is high risk', table(['Feature', 'Why'], [
    ['Expected neutropenia > 7 days or ANC ≤ 100', 'Leukemia induction, transplant'],
    ['Hypotension, hypoxia, new pneumonia', 'Already organ dysfunction'],
    ['Severe mucositis, diarrhea, abdominal pain', 'Gut translocation, neutropenic enterocolitis'],
    ['Line infection, altered mental status', 'Source needs action'],
    ['Liver or kidney dysfunction', 'Drug handling and reserve']
  ])) + '</div>' + masccCard,
  figs: [fnFig()],
  wrong: [
    ['Neutrophil barrier', 'Gram-negative bacteremia', 'Gut translocation during nadir', 'Fever, rigors, rapid shock', 'Antipseudomonal β-lactam within 1 h'],
    ['Skin and line', 'Line infection', 'Coagulase-negative staphylococci, S aureus', 'Redness or pus at the exit site', 'Add vancomycin; remove for S aureus or tunnel infection'],
    ['Bowel wall', 'Neutropenic enterocolitis (typhlitis)', 'Cecal wall invasion', 'Right lower quadrant pain, diarrhea', 'CT; bowel rest, anaerobic cover, surgery if perforated'],
    ['Lung', 'Invasive aspergillosis', 'Prolonged neutropenia, steroids', 'Fever, nodules with halo on CT', 'Voriconazole or other mould-active azole'],
    ['Marrow', 'Delayed recovery', 'Intensive regimen, marrow infiltration', 'Prolonged ANC < 100', 'Antimicrobial prophylaxis; G-CSF in selected cases']
  ],
  boxes: {
    pearl: ['A patient who received chemotherapy in the last 6 weeks and has fever gets antibiotics before the count returns.', 'Neutropenia blunts pus, infiltrates and pyuria: a "clear" chest film or urinalysis does not exclude infection.'],
    pit: ['Adding vancomycin routinely for persistent fever does not help (Freifeld 2011).', 'Escalating antibiotics day after day for fever alone in a stable patient.'],
    hy: ['Shock in neutropenic fever: broaden to cover resistant gram-negatives and MRSA, and treat as septic shock.']
  },
  case: { title: 'Fever on day 9', stem: 'A 52-year-old woman with breast cancer had docetaxel and cyclophosphamide 9 days ago. Temperature 38.6 °C, BP 118/72, HR 104, no focus. ANC 300. No COPD, outpatient, mild symptoms, no dehydration.', qa: [
    ['MASCC score?', '5 + 5 + 4 + 4 + 3 + 3 + 2 = 26: low risk.'],
    ['Plan?', 'Cultures, first dose of IV or oral therapy within an hour, observe at least 4 hours, then oral ciprofloxacin plus amoxicillin–clavulanate at home with daily contact if logistics allow.']
  ] },
  quiz: { title: 'Neutropenic fever quiz', qs: [
    { stem: 'Febrile neutropenia is ANC below:', opts: ['1500', '1000', '500 (or expected below 500)', '100'], ans: 'c', exp: 'Below 100 is profound.' },
    { stem: 'Antibiotics should start within:', opts: ['15 min', '60 min', '4 h', '24 h'], ans: 'b', exp: 'From triage.' },
    { stem: 'Appropriate empiric monotherapy:', opts: ['Ceftriaxone', 'Cefepime', 'Vancomycin', 'Azithromycin'], ans: 'b', exp: 'Antipseudomonal.' },
    { stem: 'MASCC score defining low risk:', opts: ['≥ 15', '≥ 21', '≥ 24', '26 only'], ans: 'b', exp: 'Klastersky 2000.' },
    { stem: 'Stable, fever on day 5 of cefepime, AML induction, ANC 0:', opts: ['Add vancomycin', 'CT chest and galactomannan; consider antifungal', 'Stop antibiotics', 'Switch to ceftriaxone'], ans: 'b', exp: 'Fungal window.' },
    { stem: 'Right lower quadrant pain and diarrhea during the nadir:', opts: ['Appendicitis only', 'Neutropenic enterocolitis', 'IBS', 'C. difficile excluded'], ans: 'b', exp: 'Typhlitis; CT.' }
  ] },
  links: '<a href="../id/physiology.html">infectious disease physiology</a> · <a href="../icu/physiology.html#icu-sepsis">critical care: sepsis bundle</a> · <a href="../heme/physiology.html">hematology physiology</a>',
  sources: [REF.freifeld, REF.taplitz, REF.klastersky]
});

// ======================= 5. Checkpoint-inhibitor toxicity =======================
function iraeFig() {
  const P = 'fi';
  let s = '';
  // left: mechanism (lymph node priming vs tissue)
  s += node(120, 70, 170, 44, 'Lymph node', 'priming: CTLA-4 brake') + node(120, 200, 170, 44, 'Tissue / tumor', 'effector: PD-1 brake');
  s += arr(48, 94, 48, 174, P, 'nerve');
  s += g({ 'data-s': '1' }, text(60, 128, 'anti-CTLA-4 (ipilimumab):', 'ss', 'start') + text(60, 142, 'broad T-cell activation', 'ss', 'start') + text(120, 252, 'anti-PD-1 / PD-L1:', 'ss') + text(120, 266, 'releases tissue T cells', 'ss'));
  s += g({ 'data-s': '2' }, text(120, 300, 'same T cells attack', 'sl acid') + text(120, 316, 'self tissue: irAEs', 'sl acid'));
  // right: body map
  const bx = 370;
  s += `<circle cx="${bx}" cy="56" r="26" class="tis"/>` + `<path d="M${bx - 52} 90 Q${bx} 80 ${bx + 52} 90 L${bx + 60} 250 Q${bx} 266 ${bx - 60} 250 Z" class="tis"/>` +
    `<path d="M${bx - 52} 92 L${bx - 92} 210" class="wall"/><path d="M${bx + 52} 92 L${bx + 92} 210" class="wall"/><path d="M${bx - 30} 258 L${bx - 36} 340" class="wall"/><path d="M${bx + 30} 258 L${bx + 36} 340" class="wall"/>`;
  const ORG = { pit: [bx, 52, 'pituitary'], thy: [bx, 92, 'thyroid'], lung: [bx - 24, 132, 'lung'], heart: [bx + 18, 150, 'heart'], liver: [bx - 26, 186, 'liver'], adr: [bx + 30, 196, 'adrenal'], panc: [bx + 6, 206, 'pancreas'], colon: [bx, 236, 'colon'], skin: [bx + 92, 210, 'skin'], joint: [bx - 36, 320, 'joints'] };
  for (const [k, [x, y]] of Object.entries(ORG)) s += `<circle cx="${x}" cy="${y}" r="6" class="nerve" style="fill-opacity:.6"/>`;
  s += g({ 'data-s': '3' }, text(bx + 112, 110, 'Typical onset', 'sl', 'start') + text(bx + 112, 128, 'skin: weeks', 'ss', 'start') + text(bx + 112, 144, 'gut, liver: 1–3 months', 'ss', 'start') + text(bx + 112, 160, 'endocrine: later, lasting', 'ss', 'start') + text(bx + 112, 176, 'can follow stopping', 'ss', 'start'));
  const OV = [
    ['skin', 'skin', 'Rash and pruritus: commonest, earliest', 'Topical steroids; SJS/TEN or blistering: stop and admit'],
    ['colitis', 'colon', 'Colitis: diarrhea, blood, pain (more with anti-CTLA-4)', 'Exclude infection; grade 2+: steroids; refractory: infliximab or vedolizumab'],
    ['hep', 'liver', 'Hepatitis: rising transaminases, usually asymptomatic', 'Check LFTs before each dose; steroids for grade 2+; avoid infliximab'],
    ['pneu', 'lung', 'Pneumonitis: cough, dyspnea, ground-glass on CT', 'Grade 2+: hold and steroids; bronchoscopy to exclude infection'],
    ['endo', 'pit', 'Hypophysitis, thyroiditis, adrenalitis, insulin-deficient diabetes', 'Replace hormones; give hydrocortisone before levothyroxine; often permanent'],
    ['myo', 'heart', 'Myocarditis: rare, early, often fatal; may overlap with myositis and myasthenia', 'Troponin, ECG, echo or MRI; stop drug; high-dose steroids at once']
  ];
  for (const [k, o, l1, l2] of OV) {
    const [x, y, nm] = ORG[o];
    s += g({ 'data-ov': k }, `<circle cx="${x}" cy="${y}" r="16" class="ovfill"/><circle cx="${x}" cy="${y}" r="8" class="acid"/>` + text(x < bx ? x - 22 : x + 22, y + 4, nm, 'sl acid', x < bx ? 'end' : 'start'));
    s += sumBox(k, 360, l1, l2);
  }
  s += g({ 'data-ov': 'endo' }, [ORG.thy, ORG.adr, ORG.panc].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" class="acid"/>`).join(''));
  s += g({ 'data-ov': 'myo' }, `<circle cx="${ORG.joint[0]}" cy="${ORG.joint[1]}" r="8" class="acid"/>` + text(ORG.joint[0] - 16, ORG.joint[1] + 4, 'myositis', 'sl acid', 'end'));
  s += stepBox('1', 'skin colitis hep pneu endo myo', 360, 'Checkpoint inhibitors remove brakes on T cells, in nodes (CTLA-4) or in tissue (PD-1)', 'Combination ipilimumab + nivolumab has the most frequent and severe toxicity');
  s += stepBox('2', 'skin colitis hep pneu endo myo', 360, 'Released T cells can attack any organ: immune-related adverse events', 'Any new symptom on immunotherapy is an irAE until proven otherwise');
  s += stepBox('3', 'skin colitis hep pneu endo myo', 360, 'Timing differs by organ; most within months, some after treatment ends', 'Grade 1: continue; 2: hold ± steroids; 3: hold + high-dose steroids; 4: stop');
  return pfig({
    id: 'pf-irae', prefix: P, title: 'Checkpoint-inhibitor toxicity: brakes off, organ by organ', tag: 'Stepwise · organ overlays', w: 640, h: 416,
    label: 'Mechanism of checkpoint inhibitors and a body map of immune-related adverse events',
    desc: 'On the left, T cells are primed in a lymph node under the CTLA-4 brake and act in tissue under the PD-1 brake; checkpoint inhibitors release these brakes. On the right, a body outline marks the pituitary, thyroid, lungs, heart, liver, adrenals, pancreas, colon, skin and joints. Overlays highlight skin toxicity, colitis, hepatitis, pneumonitis, endocrinopathies and myocarditis with the key management step.',
    svg: s,
    steps: [
      ['Brakes off', 'CTLA-4 limits T-cell priming in lymph nodes; PD-1 limits effector T cells in tissue. Blocking either boosts anti-tumor immunity (Postow 2018).'],
      ['Self-attack', 'The same activation produces inflammatory toxicity in skin, gut, liver, lung, endocrine glands and, rarely, heart and nerves.'],
      ['Timing and grading', 'Skin toxicity comes first; endocrine effects later. Management follows the CTCAE grade (Schneider 2021).']
    ],
    overlays: [
      ['skin', 'Skin', 'Maculopapular rash, pruritus, vitiligo. Blistering or mucosal involvement suggests SJS/TEN: an emergency.'],
      ['colitis', 'Colitis', 'Send stool for infection including C difficile. Grade 2 or higher: corticosteroids; consider endoscopy. Steroid-refractory: infliximab or vedolizumab.'],
      ['hep', 'Hepatitis', 'Exclude viral hepatitis, drugs and progression. Infliximab is avoided for hepatitis because of its own hepatotoxicity; mycophenolate is used instead.'],
      ['pneu', 'Pneumonitis', 'New cough or hypoxia: CT chest; exclude infection. Grade 3–4: admit, IV steroids.'],
      ['endo', 'Endocrine', 'Thyroiditis often passes through a hyperthyroid phase to hypothyroidism. Hypophysitis (more with ipilimumab): headache, low ACTH. New diabetes may present as DKA. Endocrinopathies are treated with replacement; immunotherapy can often continue.'],
      ['myo', 'Myocarditis', 'Usually in the first weeks; check troponin with any chest symptoms, weakness or ptosis (overlap with myositis and myasthenia).']
    ],
    cap: '<b>Overview.</b> Immune-related adverse events follow the immune system, not the dose. Step through the mechanism, then pick an organ.'
  });
}

export const irae = () => section({
  id: 'onc-irae', label: 'Section 5', title: 'Checkpoint-inhibitor toxicity (immune-related adverse events)',
  t30: [
    'Anti-CTLA-4, anti-PD-1 and anti-PD-L1 antibodies cause inflammatory toxicity in any organ.',
    'Skin, colon, liver, lung and endocrine glands are most often involved; myocarditis is rare but lethal.',
    'Grade 1: continue with monitoring; grade 2: hold, consider steroids; grade 3: hold and give high-dose steroids; grade 4: stop permanently (except replaced endocrinopathies).',
    'Taper steroids over at least 4–6 weeks; refractory cases need other immunosuppression.',
    'Adrenal insufficiency first: give hydrocortisone before thyroid hormone.'
  ],
  body: '<div class="grid2">' + card('General steroid ladder (ASCO 2021)', table(['Grade', 'Immunotherapy', 'Treatment'], [
    ['1', 'Continue, monitor', 'Symptomatic'],
    ['2', 'Hold; resume when ≤ grade 1', 'Prednisone 0.5–1 mg/kg/day if not improving'],
    ['3', 'Hold', 'Prednisone or methylprednisolone 1–2 mg/kg/day'],
    ['4', 'Stop permanently', 'High-dose IV steroids; add other agents if no response'],
    ['Endocrine', 'Usually continue', 'Hormone replacement']
  ]) + '<p class="note">Organ-specific rules differ (for example myocarditis and neurologic events are stopped at lower grades).<!-- VERIFY: grade 2 and 3 prednisone doses (VERIFY.md #106) --></p>') + card('Workup for a new symptom', ul([
    'Ask about the start date and which agents: combination therapy has the highest risk.',
    'Exclude infection, progression and drug causes before calling it an irAE.',
    'Baseline and pre-dose labs: liver tests, TSH and free T4, glucose, cortisol, creatinine.',
    'Troponin and ECG for chest pain, dyspnea, weakness, ptosis or diplopia.',
    'Long steroid courses: ' + def('PJP prophylaxis', 'Prophylaxis against Pneumocystis jirovecii pneumonia, commonly with trimethoprim–sulfamethoxazole, for prolonged courses of moderate to high-dose corticosteroids.') + ', glucose and bone protection.'
  ])) + '</div>',
  figs: [iraeFig()],
  wrong: [
    ['Colonic mucosa', 'Immune colitis', 'T-cell infiltration of colon', 'Diarrhea, blood, pain', 'Steroids; infliximab or vedolizumab if refractory'],
    ['Hepatocytes', 'Immune hepatitis', 'Lobular hepatitis', 'Rising AST/ALT', 'Steroids; mycophenolate if refractory'],
    ['Alveoli', 'Pneumonitis', 'Lymphocytic alveolitis', 'Dyspnea, hypoxia, ground-glass', 'Hold; steroids; exclude infection'],
    ['Pituitary', 'Hypophysitis', 'Inflammation of the gland', 'Headache, fatigue, low ACTH, low TSH', 'Hydrocortisone first, then levothyroxine'],
    ['β-cells', 'Insulin-deficient diabetes', 'Autoimmune β-cell loss', 'Abrupt hyperglycemia, DKA', 'Insulin; steroids do not help'],
    ['Myocardium', 'Myocarditis', 'T-cell infiltration', 'Troponin rise, arrhythmia, heart failure', 'Stop permanently; high-dose steroids']
  ],
  boxes: {
    pearl: ['Thyroiditis often starts with a transient thyrotoxic phase, then becomes permanent hypothyroidism.', 'Myocarditis, myositis and myasthenia can occur together: check CK and troponin in a weak patient.'],
    pit: ['Starting levothyroxine in a patient with undiagnosed adrenal insufficiency can precipitate adrenal crisis.', 'Steroids do not reverse endocrine gland failure or insulin-deficient diabetes.'],
    hy: ['Diarrhea on immunotherapy: send stool studies, start steroids for grade 2 or higher without waiting for the colonoscopy.']
  },
  case: { title: 'Diarrhea on ipilimumab and nivolumab', stem: 'A 58-year-old man with metastatic melanoma, 7 weeks into combination therapy, has 8 watery stools a day above baseline with cramps. Stool C difficile and pathogen panel are negative. CRP is raised.', qa: [
    ['Grade and first step?', 'Grade 3 colitis (7 or more stools over baseline). Hold immunotherapy, admit, IV methylprednisolone 1–2 mg/kg/day.'],
    ['No improvement in 3 days?', 'Add infliximab or vedolizumab after excluding perforation; involve gastroenterology.']
  ] },
  quiz: { title: 'irAE quiz', qs: [
    { stem: 'Highest rate of severe irAEs:', opts: ['Anti-PD-1 alone', 'Anti-PD-L1 alone', 'Ipilimumab + nivolumab', 'Chemotherapy'], ans: 'c', exp: 'Combination.' },
    { stem: 'Grade 4 hepatitis: immunotherapy should be:', opts: ['Continued', 'Held then resumed', 'Permanently stopped', 'Dose reduced'], ans: 'c', exp: 'Grade 4 non-endocrine.' },
    { stem: 'Hypophysitis with low ACTH and low TSH: start first:', opts: ['Levothyroxine', 'Hydrocortisone', 'Testosterone', 'Desmopressin'], ans: 'b', exp: 'Avoid adrenal crisis.' },
    { stem: 'Steroid-refractory immune hepatitis: avoid:', opts: ['Mycophenolate', 'Infliximab', 'Prednisone', 'Hospital admission'], ans: 'b', exp: 'Hepatotoxic.' },
    { stem: 'Ptosis and rising troponin 3 weeks after starting anti-PD-1:', opts: ['Reassure', 'Myocarditis–myasthenia overlap: stop and give high-dose steroids', 'Thyroiditis', 'Hypophysitis'], ans: 'b', exp: 'Often fatal.' }
  ] },
  links: '<a href="../endo/physiology.html#pf-hp">endocrinology: pituitary axes</a> · <a href="../endo/physiology.html#pf-adr">adrenal</a> · <a href="../rheum/physiology.html">rheumatology physiology</a>',
  sources: [REF.postow, REF.schneider]
});

// ======================= 6. Hypercalcemia of malignancy =======================
function hcmFig() {
  const P = 'fh', OVK = 'nacl ctn bp deno ster';
  let s = '';
  const N = { tum: [100, 70], bone: [320, 70], blood: [320, 196], kid: [540, 196], gut: [100, 196] };
  s += node(...N.tum, 150, 46, 'Tumor', 'solid or blood cancer') + node(...N.bone, 150, 46, 'Bone', 'osteoclasts') + node(...N.blood, 150, 46, 'Serum Ca²⁺ ↑', 'PTH suppressed') + node(...N.kid, 150, 46, 'Kidney', 'Ca reabsorption, urine') + node(...N.gut, 150, 46, 'Gut', 'Ca absorption');
  s += g({ 'data-s': '1' }, arr(175, 70, 242, 70, P, 'horm') + text(208, 60, 'PTHrP', 'sl horm') + arr(100, 94, 470, 186, P, 'horm', ' stroke-dasharray="6 4"') + text(262, 116, 'PTHrP on kidney', 'ss horm'));
  s += g({ 'data-s': '2' }, `<circle cx="320" cy="34" r="10" class="acid" style="fill-opacity:.6"/>` + text(336, 30, 'lytic metastasis: local cytokines (RANKL)', 'ss acid', 'start'));
  s += g({ 'data-s': '3' }, arr(100, 94, 100, 172, P, 'horm') + text(108, 136, '1,25-(OH)₂D', 'sl horm', 'start') + text(108, 150, '(lymphoma)', 'ss', 'start'));
  s += arr(320, 94, 320, 172, P, 'k') + arr(175, 196, 244, 196, P, 'k') + arr(396, 196, 464, 196, P, 'k');
  s += g({ 'data-s': '4' }, text(435, 246, 'polyuria (nephrogenic DI)', 'ss acid') + text(435, 261, '→ volume loss → less Ca out', 'ss acid') + path('M540 220 C540 304 330 304 330 222', 'ln acid', ' marker-end="url(#fh-acid)"') + text(435, 302, 'vicious cycle', 'sl acid'));
  s += g({ 'data-s': '5' }, text(320, 318, 'PTH low · PTHrP high, or 1,25-D high, or neither (osteolytic)', 'sl'));
  s += stepBox('1', OVK, 340, 'Humoral: PTHrP from squamous, renal, breast, bladder tumors (most cases)', 'Mimics PTH on bone and kidney; PTH itself is suppressed');
  s += stepBox('2', OVK, 340, 'Osteolytic: bone metastases or myeloma activate osteoclasts locally', 'Breast cancer, myeloma; PTHrP may be normal');
  s += stepBox('3', OVK, 340, 'Calcitriol-mediated: lymphomas convert 25-D to 1,25-D', 'Raises gut absorption; responds to glucocorticoids');
  s += stepBox('4', OVK, 340, 'High calcium blocks urinary concentration: polyuria and dehydration', 'Lower GFR then reduces calcium excretion and calcium climbs further');
  s += stepBox('5', OVK, 340, 'Check PTH first: suppressed PTH means a non-parathyroid cause', 'Then PTHrP, 25-D and 1,25-D, SPEP/free light chains, imaging');
  // overlays
  s += hi('nacl', ...N.kid, 150, 46) + sumBox('nacl', 340, 'Isotonic saline: restores volume and GFR so the kidney can excrete calcium', 'Titrate to urine output; loop diuretic only for volume overload, not routinely');
  s += hi('ctn', ...N.bone, 150, 46) + sumBox('ctn', 340, 'Calcitonin: lowers calcium within hours, effect wanes over about 48 h (tachyphylaxis)', 'A bridge until the bisphosphonate works');
  s += hi('bp', ...N.bone, 150, 46) + g({ 'data-ov': 'bp' }, xm(320, 34, 9)) + sumBox('bp', 340, 'Zoledronic acid: osteoclast inhibition; nadir in 2–4 days, lasts weeks', 'Adjust or avoid in severe kidney impairment; watch for hypocalcemia and jaw osteonecrosis');
  s += hi('deno', ...N.bone, 150, 46) + sumBox('deno', 340, 'Denosumab (anti-RANKL): option when bisphosphonates fail or kidney function is poor', 'Not renally cleared; more hypocalcemia, so monitor and give vitamin D when safe');
  s += hi('ster', ...N.gut, 150, 46) + sumBox('ster', 340, 'Glucocorticoids: for calcitriol-mediated hypercalcemia (lymphoma, granulomas) and myeloma', 'Reduce 1,25-D production and gut absorption');
  return pfig({
    id: 'pf-hcm', prefix: P, title: 'Hypercalcemia of malignancy: three mechanisms, four drugs', tag: 'Stepwise · treatment overlays', w: 640, h: 396,
    label: 'Mechanisms of hypercalcemia of malignancy and where treatments act',
    desc: 'A tumor releases PTH-related peptide acting on bone and kidney, lytic metastases activate osteoclasts locally, and lymphomas make calcitriol that increases gut absorption. Calcium in the blood rises, causing polyuria, volume depletion and less calcium excretion. Overlays show saline on the kidney, calcitonin, zoledronic acid and denosumab on bone, and glucocorticoids on the gut.',
    svg: s,
    steps: [
      ['PTHrP', 'Humoral hypercalcemia from PTH-related peptide accounts for most cases (Stewart 2005).'],
      ['Osteolysis', 'Bone metastases and myeloma release cytokines that activate osteoclasts locally.'],
      ['Calcitriol', 'Some lymphomas express 1α-hydroxylase and make 1,25-dihydroxyvitamin D.'],
      ['Kidney cycle', 'Hypercalcemia causes nephrogenic diabetes insipidus and volume depletion, which lowers calcium excretion.'],
      ['Diagnosis', 'Suppressed PTH separates malignancy from primary hyperparathyroidism; then identify the mechanism.']
    ],
    overlays: [
      ['nacl', 'Saline', 'First step: volume repletion with isotonic saline restores calcium excretion.'],
      ['ctn', 'Calcitonin', 'Fast but brief; used for severe hypercalcemia while waiting for a bisphosphonate.'],
      ['bp', 'Bisphosphonate', 'Zoledronic acid is the standard; onset over days.'],
      ['deno', 'Denosumab', 'RANKL antibody; useful in kidney failure or bisphosphonate-refractory cases.'],
      ['ster', 'Steroids', 'For calcitriol-mediated hypercalcemia and myeloma.']
    ],
    cap: '<b>Overview.</b> Most hypercalcemia in a cancer patient is humoral (PTHrP). Step through the mechanisms, then overlay a treatment. Correct calcium for albumin with the <a href="../lytes/tools.html">electrolytes tool</a>.'
  });
}

export const hcm = () => section({
  id: 'onc-hcm', label: 'Section 6', title: 'Hypercalcemia of malignancy',
  t30: [
    'Most common metabolic emergency in cancer; usually advanced disease.',
    'Mechanisms: PTHrP (most), osteolytic metastases, calcitriol (lymphoma); PTH is suppressed.',
    'Symptoms: polyuria, thirst, constipation, confusion, short QT.',
    'Treat with isotonic saline, then a bisphosphonate (or denosumab); calcitonin as a fast bridge.',
    'Steroids for lymphoma or myeloma; dialysis for severe cases with kidney failure.'
  ],
  body: '<div class="grid2">' + card('Mechanism by tumor', table(['Mechanism', 'Typical tumors', 'Lab clue'], [
    ['PTHrP (humoral)', 'Squamous (lung, head and neck), renal, bladder, breast, ovarian', 'PTHrP ↑, PTH ↓, phosphate low'],
    ['Local osteolysis', 'Breast cancer, myeloma', 'Bone lesions; PTHrP normal'],
    ['1,25-(OH)₂D', 'Hodgkin and non-Hodgkin lymphoma', '1,25-D ↑, PTH ↓'],
    ['Ectopic PTH', 'Rare', 'PTH ↑ without parathyroid disease']
  ]) + '<p class="note">Stewart 2005 estimates PTHrP in about 80% of cases and local osteolysis in about 20%; calcitriol-mediated and ectopic PTH are uncommon.<!-- VERIFY: mechanism proportions (VERIFY.md #107) --></p>') + card('Treatment by speed', table(['Agent', 'Onset', 'Note'], [
    ['Isotonic saline', 'Hours', 'Restores GFR; watch for overload'],
    ['Calcitonin', 'Hours', 'Tachyphylaxis within about 48 h<!-- VERIFY: calcitonin tachyphylaxis ~48 h; zoledronic acid nadir 2–4 days (VERIFY.md #107) -->'],
    ['Zoledronic acid', '2–4 days', 'Renal dosing; jaw osteonecrosis risk'],
    ['Denosumab', 'Days', 'Kidney failure, bisphosphonate-refractory'],
    ['Glucocorticoids', 'Days', 'Calcitriol-mediated, myeloma'],
    ['Dialysis', 'Hours', 'Severe hypercalcemia with kidney failure or overload']
  ])) + '</div>',
  figs: [hcmFig()],
  wrong: [
    ['Calcium excretion', 'Volume depletion', 'Nephrogenic DI, vomiting', 'Polyuria, AKI', 'Isotonic saline'],
    ['Osteoclast activity', 'Humoral or osteolytic hypercalcemia', 'PTHrP or local cytokines', 'Ca > 14 mg/dL, confusion', 'Zoledronic acid or denosumab'],
    ['Vitamin D activation', 'Calcitriol excess', 'Lymphoma 1α-hydroxylase', 'High 1,25-D, gut absorption', 'Glucocorticoids'],
    ['Cardiac repolarization', 'Short QT', 'High extracellular Ca²⁺', 'Short QT, bradyarrhythmia', 'Lower calcium; monitor'],
    ['Diagnosis', 'Missed coexisting hyperparathyroidism', 'Assumed malignancy', 'PTH not suppressed', 'Always measure PTH']
  ],
  boxes: {
    pearl: ['Corrected calcium overestimates in some patients; measure ionized calcium when albumin is very low or results conflict.', 'A normal or high PTH in a cancer patient means primary hyperparathyroidism until proven otherwise.'],
    pit: ['Routine furosemide before volume repletion worsens dehydration.', 'Forgetting calcium in thiazides, lithium, vitamin D and calcium supplements as contributors.'],
    hy: ['Hypercalcemia of malignancy usually signals advanced disease; discuss goals of care alongside treatment.']
  },
  case: { title: 'Confusion in a smoker', stem: 'A 68-year-old man with squamous cell lung cancer is drowsy and constipated. Calcium 14.8 mg/dL, albumin 3.8 g/dL, creatinine 1.9 (baseline 1.0), phosphate 2.2 mg/dL, PTH 6 pg/mL (low).', qa: [
    ['Mechanism?', 'PTHrP-mediated (humoral) hypercalcemia: squamous tumor, suppressed PTH, low phosphate.'],
    ['Treatment?', 'IV isotonic saline, calcitonin for rapid effect, and zoledronic acid (renally adjusted) or denosumab; stop calcium and vitamin D supplements.']
  ] },
  quiz: { title: 'Hypercalcemia quiz', qs: [
    { stem: 'Most common mechanism in cancer:', opts: ['Osteolysis', 'PTHrP', 'Calcitriol', 'Ectopic PTH'], ans: 'b', exp: 'Humoral.' },
    { stem: 'First treatment:', opts: ['Furosemide', 'Isotonic saline', 'Calcium-free diet', 'Cinacalcet'], ans: 'b', exp: 'Restore GFR.' },
    { stem: 'Hypercalcemia with high 1,25-D in lymphoma:', opts: ['Calcitonin only', 'Glucocorticoids', 'Parathyroidectomy', 'Thiazide'], ans: 'b', exp: 'Reduce 1α-hydroxylase activity.' },
    { stem: 'Calcitonin loses effect within about:', opts: ['6 h', '48 h', '1 week', '1 month'], ans: 'b', exp: 'Tachyphylaxis.' },
    { stem: 'Bisphosphonate-refractory hypercalcemia with eGFR 20:', opts: ['Repeat zoledronic acid at full dose', 'Denosumab', 'Pamidronate at higher dose', 'Thiazide'], ans: 'b', exp: 'Not renally cleared.' }
  ] },
  links: '<a href="../endo/physiology.html#endo-calcium">endocrinology: calcium and PTH</a> · <a href="../lytes/tools.html">electrolytes tool</a> · <a href="../ecg/physiology.html#ecg-patterns">ECG patterns</a>',
  sources: [REF.stewart]
});

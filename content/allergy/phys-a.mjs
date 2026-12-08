// Allergy and immunology: anaphylaxis, drug allergy (with PEN-FAST), angioedema.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, line } from '../../build/author/svg.mjs';
import { REF } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const node = (x, y, w, h, l1, l2, cls = 'box') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls}"/>` + text(x, y - (l2 ? 3 : -4), l1, 'sl') + (l2 ? text(x, y + 13, l2, 'ss') : '');
const hi = (k, x, y, w, h) => g({ 'data-ov': k }, `<rect x="${x - w / 2 - 6}" y="${y - h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="14" class="ovfill"/>`);

// ======================= 1. Anaphylaxis =======================
function anaFig() {
  const P = 'fa', OVK = 'epi bb biph direct';
  let s = '';
  // mast cell
  s += `<circle cx="140" cy="150" r="70" class="tis"/>` + text(140, 240, 'mast cell', 'sl');
  for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * Math.PI; s += `<circle cx="${140 + 38 * Math.cos(a)}" cy="${150 + 38 * Math.sin(a)}" r="7" class="horm" style="fill-opacity:.55"/>`; }
  s += g({ 'data-s': '1' }, `<path d="M96 70 L110 84 M124 70 L110 84" class="ln nerve"/><circle cx="110" cy="64" r="6" class="acid"/>` + text(170, 44, 'allergen bridges', 'ss acid', 'start') + text(170, 58, 'two IgE on FcεRI', 'ss acid', 'start'));
  // mediators
  s += g({ 'data-s': '2' }, arr(212, 150, 262, 150, P, 'horm') + text(236, 140, 'release', 'ss horm') + text(300, 120, 'histamine', 'sl horm', 'start') + text(300, 138, 'tryptase', 'sl horm', 'start') + text(300, 156, 'leukotrienes, PGD₂', 'sl horm', 'start') + text(300, 174, 'PAF', 'sl horm', 'start'));
  // organs
  const O = [['skin', 'Skin', 'hives, flushing, swelling', 40], ['air', 'Airway', 'laryngeal edema, wheeze', 90], ['vasc', 'Vessels', 'vasodilation, leak → shock', 140], ['gut', 'Gut', 'cramps, vomiting', 190], ['heart', 'Heart', 'tachycardia, coronary spasm', 240]];
  O.forEach(([k, l, d, y]) => { s += g({ 'data-s': '3' }, node(540, y + 20, 170, 40, l, d) + arr(446, 150, 454, y + 20, P, 'horm')); });
  s += stepBox('1', OVK, 300, 'Sensitized: IgE fixed on mast cells and basophils; re-exposure cross-links it', 'Foods, insect stings and drugs are the common triggers');
  s += stepBox('2', OVK, 300, 'Degranulation releases preformed and new mediators within minutes', 'Serum tryptase peaks about 1–2 h after onset: draw it early');
  s += stepBox('3', OVK, 300, 'Two or more organ systems, or hypotension after a known allergen', 'Skin signs are absent in a minority: do not wait for hives');
  // overlays
  s += hi('epi', 540, 110, 170, 40) + hi('epi', 540, 160, 170, 40) + g({ 'data-ov': 'epi' }, text(140, 262, 'β₂: stabilizes mast cells', 'sl base'));
  s += sumBox('epi', 300, 'Epinephrine IM, anterolateral thigh: α₁ (tone, less edema), β₁ (output), β₂ (bronchodilation)', 'First-line and time-critical; repeat every 5–15 min; IV infusion if refractory');
  s += hi('bb', 540, 160, 170, 40) + sumBox('bb', 300, 'On a β-blocker: anaphylaxis is more severe and resistant to epinephrine', 'Glucagon IV bypasses the β-receptor; give fluids and vasopressors');
  s += g({ 'data-ov': 'biph' }, text(30, 280, 'symptoms recur hours later without re-exposure', 'sl acid', 'start'));
  s += sumBox('biph', 300, 'Biphasic anaphylaxis: risk is higher after severe reactions or repeated epinephrine doses', 'Antihistamines and steroids do not reliably prevent it; observe longer (Shaker 2020)');
  s += g({ 'data-ov': 'direct' }, xm(110, 70, 10) + text(140, 280, 'no IgE needed', 'sl acid'));
  s += sumBox('direct', 300, 'Direct mast-cell activation: vancomycin infusion, opioids, radiocontrast, NSAIDs', 'Can occur on first exposure; often rate-related; treat the same way');
  return pfig({
    id: 'pf-anaph', prefix: P, title: 'Anaphylaxis: from one mast cell to shock', tag: 'Stepwise · treatment overlays', w: 640, h: 356,
    label: 'Mast cell degranulation and the organ effects of anaphylaxis',
    desc: 'An allergen cross-links IgE on a mast cell, which releases histamine, tryptase, leukotrienes, prostaglandin D2 and platelet-activating factor. These act on skin, airway, blood vessels, gut and heart. Overlays show epinephrine actions, the effect of beta-blockers, biphasic reactions and direct non-IgE mast-cell activation.',
    svg: s,
    steps: [
      ['Cross-linking', 'IgE bound to FcεRI on mast cells and basophils is cross-linked by the allergen.'],
      ['Mediators', 'Histamine and tryptase are preformed; leukotrienes, prostaglandins and PAF are made within minutes.'],
      ['Organs', 'Vasodilation and capillary leak cause distributive shock; airway edema and bronchospasm cause hypoxia.']
    ],
    overlays: [
      ['epi', 'Epinephrine', 'The only first-line drug. IM 0.01 mg/kg of 1 mg/mL (max 0.5 mg in adults) in the thigh.<!-- VERIFY: IM epinephrine dose and repeat interval (VERIFY.md #110) -->'],
      ['bb', 'β-blocker', 'Glucagon when epinephrine fails in a β-blocked patient.'],
      ['biph', 'Biphasic', 'Severe anaphylaxis and need for repeated epinephrine are risk factors (Shaker 2020).'],
      ['direct', 'Non-IgE', 'Drugs can trigger mast cells directly, without prior sensitization.']
    ],
    cap: '<b>Overview.</b> Anaphylaxis is a clinical diagnosis: treat with epinephrine first. Step through the mechanism, then overlay a treatment or special case.'
  });
}

export const anaphylaxis = () => section({
  id: 'all-ana', label: 'Section 1', title: 'Anaphylaxis',
  t30: [
    'Acute, multi-system allergic reaction; can kill within minutes from airway obstruction or shock.',
    'Epinephrine IM into the thigh is first-line; antihistamines and steroids are adjuncts only.',
    'Position: lie flat with legs raised (sit up if breathing is the problem); large fluid boluses for shock.',
    'Tryptase drawn within a few hours supports the diagnosis.',
    'Discharge with an epinephrine autoinjector, a written plan and allergy referral.'
  ],
  body: '<div class="grid2">' + card('Recognize it', ul([
    'Acute skin or mucosal involvement plus respiratory compromise, hypotension or end-organ dysfunction.',
    'Or two or more organ systems after a likely allergen; or hypotension after a known allergen.',
    'Gut symptoms (cramps, vomiting) count, particularly with foods.',
    'Skin signs may be absent, especially with hypotension.',
    def('Tryptase', 'A mast-cell protease released with degranulation; a raised level a few hours after onset supports anaphylaxis, and a high baseline suggests a mast-cell disorder.') + ' helps confirm the diagnosis later.'
  ])) + card('Treatment ladder', table(['Step', 'Detail'], [
    ['Epinephrine IM', 'Thigh; repeat every 5–15 min if needed'],
    ['Position and oxygen', 'Supine, legs raised; avoid sudden standing'],
    ['IV fluids', 'Rapid crystalloid bolus for hypotension'],
    ['Refractory', 'Epinephrine infusion; glucagon if β-blocked; airway team'],
    ['Adjuncts', 'H₁ ± H₂ antihistamine for skin; inhaled β₂-agonist for wheeze'],
    ['Discharge', 'Autoinjector ×2, action plan, allergist referral']
  ])) + '</div>',
  figs: [anaFig()],
  wrong: [
    ['Vascular tone', 'Distributive shock', 'Vasodilation and leak', 'Hypotension, collapse', 'Epinephrine; fluids'],
    ['Airway patency', 'Laryngeal edema', 'Mucosal edema', 'Stridor, hoarseness', 'Epinephrine; early airway'],
    ['Bronchial tone', 'Bronchospasm', 'Leukotrienes, histamine', 'Wheeze, hypoxia', 'Epinephrine; inhaled β₂-agonist'],
    ['β-receptor response', 'Refractory anaphylaxis on β-blocker', 'Receptor blockade', 'Hypotension despite epinephrine', 'Glucagon'],
    ['Late phase', 'Biphasic reaction', 'Recurrent mediator release', 'Recurrence hours later', 'Observation; autoinjector']
  ],
  boxes: {
    pearl: ['Epinephrine has no absolute contraindication in anaphylaxis.', 'Sudden standing after anaphylaxis can cause an "empty ventricle" collapse.'],
    pit: ['Giving an antihistamine first and waiting.', 'Giving IV push undiluted 1 mg/mL epinephrine instead of IM dosing: arrhythmias.'],
    hy: ['Every patient with anaphylaxis leaves with an autoinjector and knows how to use it.']
  },
  case: { title: 'Collapse after a bee sting', stem: 'A 58-year-old man on metoprolol is stung, develops hives and wheeze, and is found with BP 70/40. Two doses of IM epinephrine and 2 L of saline do not raise the pressure.', qa: [
    ['Why refractory?', 'β-blockade blunts the response to epinephrine.'],
    ['Next?', 'Glucagon IV, epinephrine infusion, airway readiness; later referral for venom immunotherapy.']
  ] },
  quiz: { title: 'Anaphylaxis quiz', qs: [
    { stem: 'First-line treatment:', opts: ['Diphenhydramine', 'Methylprednisolone', 'IM epinephrine', 'Famotidine'], ans: 'c', exp: 'Time-critical.' },
    { stem: 'Best site for IM epinephrine:', opts: ['Deltoid', 'Anterolateral thigh', 'Gluteal', 'Subcutaneous abdomen'], ans: 'b', exp: 'Faster absorption.' },
    { stem: 'Refractory anaphylaxis on a β-blocker:', opts: ['Glucagon', 'Atropine', 'Calcium', 'Naloxone'], ans: 'a', exp: 'Bypasses the receptor.' },
    { stem: 'Prevent biphasic anaphylaxis with:', opts: ['Steroids reliably', 'Antihistamines reliably', 'Observation; neither reliably prevents it', 'Montelukast'], ans: 'c', exp: 'Shaker 2020.' },
    { stem: 'Flushing during a fast vancomycin infusion:', opts: ['IgE anaphylaxis always', 'Direct mast-cell activation, slow the infusion', 'Serum sickness', 'SJS'], ans: 'b', exp: 'Rate-related.' }
  ] },
  links: '<a href="../icu/physiology.html#icu-pressors">critical care: vasopressors</a> · <a href="../pharm/anatomy.html#anat-pressors">pharmacology: pressor map</a>',
  sources: [REF.shaker]
});

// ======================= 2. Drug allergy =======================
function gellFig() {
  const P = 'fg', OVK = 'scar dress mpe lowrisk';
  const X = l => 80 + l * 400; // l: 0..1 log-time
  let s = line(80, 200, 480, 200, ' style="stroke:var(--c-mut)" stroke-width="1.4"');
  [['minutes', 0], ['1 h', 0.18], ['6 h', 0.32], ['1 day', 0.45], ['1 week', 0.66], ['3 weeks', 0.8], ['8 weeks', 0.95]].forEach(([l, v]) => { s += line(X(v), 196, X(v), 204, ' style="stroke:var(--c-mut)"') + text(X(v), 220, l); });
  s += text(280, 240, 'time from first dose of the course to reaction (schematic)');
  const T = [['1', 'Type I · IgE', 'anaphylaxis, urticaria', 0.06, 0.3, 'acid'], ['2', 'Type II · antibody to cells', 'hemolytic anemia, cytopenias', 0.6, 0.82, 'horm'], ['3', 'Type III · immune complex', 'serum sickness, vasculitis', 0.66, 0.84, 'nerve'], ['4', 'Type IV · T cell', 'rash, DRESS, SJS/TEN, AGEP', 0.5, 0.97, 'base']];
  T.forEach(([k, l, d, a, b, c], i) => {
    const y = 50 + i * 36;
    s += g({ 'data-s': k }, `<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="20" rx="8" class="${c}" style="fill-opacity:.35"/>` + text(X(a) - 6, y + 14, l, 'sl', 'end') + text(X(b) + 6, y + 14, d, 'ss', 'start'));
  });
  s += stepBox('1', OVK, 260, 'Immediate (IgE): within about an hour of the dose', 'Hives, angioedema, wheeze, hypotension; skin testing helps');
  s += stepBox('2', OVK, 260, 'Antibody against drug-coated cells', 'Hemolysis or thrombocytopenia days into therapy');
  s += stepBox('3', OVK, 260, 'Immune complexes deposit in vessels and joints', 'Fever, rash, arthralgia 1–3 weeks after starting');
  s += stepBox('4', OVK, 260, 'T-cell mediated: days to weeks; includes the dangerous cutaneous reactions', 'Mild maculopapular rash is common; mucosal or skin detachment is an emergency');
  s += g({ 'data-ov': 'scar' }, `<rect x="${X(0.55)}" y="44" width="${X(0.75) - X(0.55)}" height="160" class="ovfill"/>` + text(X(0.65), 36, 'SJS/TEN: 4–28 days', 'sl acid'));
  s += sumBox('scar', 260, 'SJS/TEN: blistering, mucosal erosions, skin detachment: stop the drug, burn or ICU care', 'Never rechallenge; allopurinol, lamotrigine, sulfonamides, anticonvulsants are common causes');
  s += g({ 'data-ov': 'dress' }, `<rect x="${X(0.66)}" y="44" width="${X(0.95) - X(0.66)}" height="160" class="ovfill"/>` + text(X(0.8), 36, 'DRESS: 2–8 weeks', 'sl acid'));
  s += sumBox('dress', 260, 'DRESS: fever, rash, facial edema, eosinophilia, hepatitis or nephritis', 'Stop the drug; systemic steroids; never rechallenge');
  s += g({ 'data-ov': 'mpe' }, `<rect x="${X(0.5)}" y="44" width="${X(0.66) - X(0.5)}" height="160" class="ovfill"/>` + text(X(0.58), 36, 'benign rash', 'sl base'));
  s += sumBox('mpe', 260, 'Benign delayed maculopapular rash (e.g. amoxicillin): no mucosal or systemic features', 'Low risk: often suitable for a direct oral challenge later');
  s += g({ 'data-ov': 'lowrisk' }, text(340, 36, 'most penicillin labels are not true allergy', 'sl base'));
  s += sumBox('lowrisk', 260, 'PEN-FAST < 3: low risk; direct oral amoxicillin challenge is reasonable', 'Removing a wrong label improves antibiotic choice (Blumenthal 2019; Trubiano 2020)');
  return pfig({
    id: 'pf-gell', prefix: P, title: 'Drug allergy: the reaction type tells the timing and the risk', tag: 'Stepwise · reaction overlays', w: 640, h: 316,
    label: 'Timeline of drug hypersensitivity reaction types',
    desc: 'A logarithmic time axis from minutes to 8 weeks after the first dose, with bands for type I IgE reactions within about an hour, type II antibody-mediated cytopenias and type III immune complex reactions over days to weeks, and type IV T-cell reactions from days to weeks. Overlays highlight Stevens–Johnson syndrome and toxic epidermal necrolysis, DRESS, benign maculopapular rash, and low-risk penicillin allergy.',
    svg: s,
    steps: [
      ['Type I', 'IgE-mediated reactions start within minutes to about an hour after a dose.'],
      ['Type II', 'Antibodies bind drug on red cells or platelets: hemolytic anemia, thrombocytopenia.'],
      ['Type III', 'Immune complexes cause serum sickness-like reactions 1–3 weeks into therapy.'],
      ['Type IV', 'T-cell reactions span mild rash to severe cutaneous adverse reactions (Khan 2022).']
    ],
    overlays: [
      ['scar', 'SJS/TEN', 'An emergency: stop the culprit and never give it again.'],
      ['dress', 'DRESS', 'Systemic reaction weeks into therapy with eosinophilia and organ involvement.<!-- VERIFY: DRESS and SJS/TEN latency windows (VERIFY.md #111) -->'],
      ['mpe', 'Benign rash', 'Delayed rash without red flags is the most common reaction.'],
      ['lowrisk', 'Low-risk label', 'Use PEN-FAST to select patients for a direct challenge.']
    ],
    cap: '<b>Overview.</b> The timing and the organs involved decide whether a reaction is dangerous. Step through the types, then overlay a reaction. Score a penicillin label with PEN-FAST below.'
  });
}

const penCard = `<div class="scoregrid"><div class="scorecard" id="penfast"><h3>PEN-FAST penicillin allergy rule</h3>
<div class="calcrow"><label for="pn-pen">Patient-reported penicillin allergy</label><select id="pn-pen"><option value="1">Yes</option><option value="0">No</option></select></div>
<div class="calcrow"><label for="pn-five">Reaction 5 years ago or less (2)</label><select id="pn-five"><option value="0">No (0)</option><option value="2">Yes (2)</option></select></div>
<div class="calcrow"><label for="pn-ana">Anaphylaxis/angioedema or severe cutaneous reaction (2)</label><select id="pn-ana"><option value="0">No (0)</option><option value="2">Yes (2)</option></select></div>
<div class="calcrow"><label for="pn-tx">Treatment required for the reaction (1)</label><select id="pn-tx"><option value="0">No or unknown (0)</option><option value="1">Yes (1)</option></select></div>
<div class="score-out"><div class="smallcaps">PEN-FAST score</div><div class="score" id="penfast-total">-</div><div class="interp" id="penfast-interp"></div></div>
<button class="btn-reset" type="button" data-reset="penfast">Reset to example</button>
<p class="note">Trubiano 2020: a score below 3 classified low risk, with 3.7% positive allergy tests (negative predictive value 96.3%). Severe cutaneous reactions (SJS/TEN, DRESS) are not candidates for challenge whatever the score.</p></div>
<div class="scorecard"><h3>Using the label safely</h3><ul class="checklist"><li>Take a history: drug, reaction, timing, treatment, later tolerance of similar drugs.</li><li>Intolerances (nausea, headache) are not allergy: remove the label.</li><li>Low risk: direct oral amoxicillin challenge with observation.</li><li>Higher risk: allergy referral for skin testing and challenge.</li><li>Cephalosporin cross-reactivity depends on similar side chains and is low; dissimilar cephalosporins can usually be given.<!-- VERIFY: cephalosporin cross-reactivity statement (VERIFY.md #111) --></li></ul></div></div>`;

export const drug = () => section({
  id: 'all-drug', label: 'Section 2', title: 'Drug allergy and penicillin delabeling',
  t30: [
    'Classify by timing and mechanism: immediate (IgE) vs delayed (T cell).',
    'Red flags: mucosal erosions, blisters, skin pain, fever, eosinophilia, organ dysfunction.',
    'SJS/TEN and DRESS: stop the drug, never rechallenge.',
    'Most penicillin labels are wrong; PEN-FAST < 3 identifies low-risk patients.',
    'A wrong label means broader, worse antibiotics and more resistance.'
  ],
  body: '<div class="grid2">' + card('Questions to ask', ul([
    'Which drug, for what, and when (age, year)?',
    'Reaction: hives, swelling, breathing, blood pressure? Rash type, blisters, mucosa?',
    'Timing: minutes after a dose or days into a course?',
    'Treatment needed (epinephrine, hospital, steroids)?',
    'Tolerated the same or a related drug since?'
  ])) + card('Severe delayed reactions', table(['Reaction', 'Clues'], [
    ['SJS/TEN', 'Mucosal erosions, skin pain, Nikolsky sign, detachment'],
    ['DRESS', 'Fever, rash, facial edema, eosinophilia, hepatitis'],
    ['AGEP', 'Sheets of small pustules, fever, within days'],
    ['Serum sickness-like', 'Fever, urticarial rash, arthralgia'],
    ['Drug-induced cytopenia', 'Falling platelets or hemoglobin, positive antibodies']
  ])) + '</div>' + penCard,
  figs: [gellFig()],
  wrong: [
    ['IgE tolerance', 'Immediate drug reaction', 'Mast-cell activation', 'Hives, angioedema, anaphylaxis', 'Stop; epinephrine if anaphylaxis; refer'],
    ['Epidermis', 'SJS/TEN', 'Cytotoxic T-cell keratinocyte death', 'Mucosal erosions, detachment', 'Stop drug; specialist unit; never rechallenge'],
    ['Systemic T-cell tolerance', 'DRESS', 'Drug-specific T cells, viral reactivation', 'Fever, eosinophilia, hepatitis', 'Stop; steroids'],
    ['Antibiotic choice', 'False penicillin label', 'Mislabelled intolerance or remote benign rash', 'Broad-spectrum use, C difficile, resistance', 'PEN-FAST and challenge']
  ],
  boxes: {
    pearl: ['Most patients with a penicillin label tolerate penicillin when tested (Blumenthal 2019).'],
    pit: ['Avoiding all β-lactams for a remote benign rash.', 'Rechallenging after SJS/TEN or DRESS.'],
    hy: ['Delabeling allows first-line therapy such as cefazolin prophylaxis and penicillin for syphilis or streptococcal infection.']
  },
  case: { title: 'An old penicillin label', stem: 'A 64-year-old needs treatment for streptococcal cellulitis. The chart says "penicillin allergy": as a teenager, 40 years ago, he had an itchy rash with amoxicillin that resolved without treatment.', qa: [
    ['PEN-FAST?', 'Penicillin allergy yes, more than 5 years ago (0), no anaphylaxis or severe reaction (0), no treatment (0): score 0, low risk.'],
    ['Plan?', 'Direct oral amoxicillin challenge with observation, then treat with a penicillin and update the record.']
  ] },
  quiz: { title: 'Drug allergy quiz', qs: [
    { stem: 'Hives 20 minutes after IV cefazolin:', opts: ['Type I', 'Type II', 'Type III', 'Type IV'], ans: 'a', exp: 'IgE.' },
    { stem: 'Fever, rash, eosinophilia and hepatitis 4 weeks after starting allopurinol:', opts: ['Serum sickness', 'DRESS', 'Urticaria', 'Contact dermatitis'], ans: 'b', exp: 'Weeks.' },
    { stem: 'PEN-FAST low-risk cut-off:', opts: ['< 1', '< 3', '< 5', '0 only'], ans: 'b', exp: 'Trubiano 2020.' },
    { stem: 'After SJS from a sulfonamide:', opts: ['Desensitize', 'Graded challenge', 'Never rechallenge', 'Skin test'], ans: 'c', exp: 'Life-threatening.' },
    { stem: 'Nausea with codeine recorded as allergy:', opts: ['True allergy', 'Intolerance: remove the label', 'Anaphylaxis', 'Type III'], ans: 'b', exp: 'Not immune.' }
  ] },
  links: '<a href="../id/physiology.html">infectious disease physiology</a> · <a href="../derm/physiology.html">dermatology: SJS/TEN</a>',
  sources: [REF.khan, REF.blumenthal, REF.trubiano]
});

// ======================= 3. Angioedema =======================
function angioFig() {
  const P = 'fn', OVK = 'acei hae icat hist';
  let s = '';
  s += node(100, 60, 150, 44, 'Factor XII', '→ XIIa') + node(320, 60, 160, 44, 'Prekallikrein', '→ kallikrein') + node(540, 60, 150, 44, 'HMW kininogen', 'cleaved');
  s += node(540, 170, 150, 44, 'Bradykinin', 'B₂ receptor') + node(320, 170, 160, 44, 'Endothelium', 'leak → deep edema') + node(100, 170, 150, 44, 'ACE (kininase II)', 'breaks down BK');
  s += arr(176, 60, 238, 60, P, 'horm') + arr(402, 60, 464, 60, P, 'horm') + arr(540, 84, 540, 146, P, 'horm') + arr(464, 170, 402, 170, P, 'horm') + path('M540 192 L540 206 L100 206 L100 196', 'ln', ' style="stroke:var(--arrow)" stroke-dasharray="5 4" marker-end="url(#fn-k)"') + text(220, 220, 'degraded by ACE', 'ss');
  s += g({ 'data-s': '1' }, text(320, 124, 'C1-inhibitor blocks XIIa and kallikrein', 'sl base') + `<path d="M180 100 L460 100" class="inh"/>`);
  s += g({ 'data-s': '2' }, text(320, 230, 'no hives, no itch; lips, tongue, gut, larynx', 'sl acid'));
  s += g({ 'data-s': '3' }, text(320, 250, 'histamine angioedema: with hives and itch; responds to epinephrine and antihistamines', 'ss'));
  s += stepBox('1', OVK, 270, 'The contact system generates bradykinin; C1-inhibitor is the brake', 'ACE (and other kininases) break bradykinin down');
  s += stepBox('2', OVK, 270, 'Bradykinin on B₂ receptors opens endothelial junctions: deep, non-itchy swelling', 'Develops over hours and lasts 2–5 days');
  s += stepBox('3', OVK, 270, 'Two kinds: histaminergic (mast cell) and bradykinin-mediated', 'Hives point to histamine; their absence suggests bradykinin');
  s += hi('acei', 100, 170, 150, 44) + g({ 'data-ov': 'acei' }, xm(100, 170, 12));
  s += sumBox('acei', 270, 'ACE inhibitor: less bradykinin breakdown; can start years into therapy', 'Stop the ACE inhibitor for life; protect the airway; antihistamines and steroids do not work');
  s += hi('hae', 320, 100, 300, 16) + g({ 'data-ov': 'hae' }, xm(470, 100, 10));
  s += sumBox('hae', 270, 'Hereditary angioedema: low or dysfunctional C1-inhibitor; C4 low between attacks', 'Attacks: C1-inhibitor concentrate, icatibant or ecallantide (Busse 2020)');
  s += hi('icat', 540, 170, 150, 44) + g({ 'data-ov': 'icat' }, xm(600, 170, 10));
  s += sumBox('icat', 270, 'Icatibant blocks the B₂ receptor; ecallantide inhibits kallikrein', 'Used for HAE attacks; evidence in ACE-inhibitor angioedema is mixed');
  s += g({ 'data-ov': 'hist' }, text(320, 140, 'different pathway: mast-cell histamine', 'sl acid'));
  s += sumBox('hist', 270, 'Histaminergic angioedema: with urticaria, itch, or as part of anaphylaxis', 'Epinephrine if airway or anaphylaxis; antihistamines for isolated swelling');
  return pfig({
    id: 'pf-angio', prefix: P, title: 'Angioedema: histamine or bradykinin?', tag: 'Stepwise · cause and drug overlays', w: 640, h: 326,
    label: 'The kallikrein–kinin pathway producing bradykinin and its regulation',
    desc: 'Factor XII is activated and converts prekallikrein to kallikrein, which cleaves high-molecular-weight kininogen to bradykinin. Bradykinin acts on B2 receptors to cause endothelial leak and swelling, and is broken down by angiotensin-converting enzyme. C1-inhibitor blocks factor XIIa and kallikrein. Overlays show ACE-inhibitor angioedema, hereditary angioedema, bradykinin-targeted drugs and histaminergic angioedema.',
    svg: s,
    steps: [
      ['Contact system', 'Factor XIIa and kallikrein generate bradykinin; C1-inhibitor restrains both.'],
      ['Leak', 'Bradykinin increases vascular permeability through B₂ receptors: deep, non-pitting, non-itchy swelling.'],
      ['Two mechanisms', 'Mast-cell (histaminergic) angioedema comes with hives and itch; bradykinin angioedema does not.']
    ],
    overlays: [
      ['acei', 'ACE inhibitor', 'The most common cause of bradykinin angioedema in adults.<!-- VERIFY: ACE-inhibitor angioedema can occur years after starting (VERIFY.md #112) -->'],
      ['hae', 'Hereditary', 'Type 1: low C1-inhibitor level; type 2: normal level, poor function. C4 is low in both.'],
      ['icat', 'Icatibant', 'B₂-receptor antagonist for acute HAE attacks.'],
      ['hist', 'Histaminergic', 'Treat like an allergic reaction.']
    ],
    cap: '<b>Overview.</b> Ask "are there hives?" before choosing treatment. Step through the bradykinin pathway, then overlay a cause or drug.'
  });
}

export const angio = () => section({
  id: 'all-angio', label: 'Section 3', title: 'Angioedema',
  t30: [
    'Deep swelling of skin or mucosa; danger is the airway.',
    'With hives and itch: histamine-mediated, treat as allergy.',
    'Without hives: think bradykinin (ACE inhibitor, hereditary or acquired C1-inhibitor deficiency).',
    'Bradykinin angioedema does not respond to epinephrine, antihistamines or steroids.',
    'C4 is the screening test for C1-inhibitor deficiency.'
  ],
  body: '<div class="grid2">' + card('Histamine vs bradykinin', table(['', 'Histaminergic', 'Bradykinin'], [
    ['Hives, itch', 'Yes', 'No'], ['Onset', 'Minutes', 'Hours'], ['Duration', 'Hours to 1 day', '2–5 days'],
    ['Abdominal attacks', 'Rare', 'Common in HAE'], ['Epinephrine, antihistamine', 'Work', 'Do not work'],
    ['Causes', 'Allergens, NSAIDs, idiopathic', 'ACE inhibitor, HAE, acquired C1-INH deficiency']
  ])) + card('Airway first', ul([
    'Voice change, stridor, drooling or tongue swelling: call the airway team early.',
    'Fiberoptic nasal intubation may be needed; prepare for a surgical airway.',
    'Stop ACE inhibitors permanently; ARBs carry a small risk.',
    def('Acquired C1-INH deficiency', 'Angioedema starting later in life from consumption or antibodies against C1-inhibitor, often with lymphoproliferative disease; C1q is usually low, unlike hereditary angioedema.') + ' after age 40: look for lymphoma.'
  ])) + '</div>',
  figs: [angioFig()],
  wrong: [
    ['C1-inhibitor', 'Hereditary angioedema', 'SERPING1 mutation', 'Recurrent swelling, abdominal pain, family history', 'C1-INH concentrate, icatibant; prophylaxis'],
    ['Bradykinin breakdown', 'ACE-inhibitor angioedema', 'Kininase II blocked', 'Lip and tongue swelling, no hives', 'Stop drug; airway'],
    ['Mast cells', 'Histaminergic angioedema', 'Allergen or idiopathic', 'Swelling with hives', 'Antihistamines; epinephrine if severe'],
    ['C1-INH consumption', 'Acquired deficiency', 'Lymphoproliferative disease', 'Late-onset, low C1q', 'Treat underlying disease']
  ],
  boxes: {
    pearl: ['Recurrent unexplained abdominal pain with swelling episodes: check C4 for HAE.'],
    pit: ['Repeated epinephrine and steroids for ACE-inhibitor angioedema while the airway closes.'],
    hy: ['Any patient with ACE-inhibitor angioedema must never receive another ACE inhibitor.']
  },
  case: { title: 'Swollen tongue on lisinopril', stem: 'A 66-year-old woman who has taken lisinopril for 6 years wakes with a swollen tongue and lips. No hives or itch. Voice is muffled.', qa: [
    ['Mechanism?', 'Bradykinin-mediated ACE-inhibitor angioedema.'],
    ['Management?', 'Airway assessment by an experienced team, stop lisinopril permanently, monitor in ICU; consider bradykinin-targeted therapy.']
  ] },
  quiz: { title: 'Angioedema quiz', qs: [
    { stem: 'Angioedema without hives in a patient on an ACE inhibitor:', opts: ['Histamine', 'Bradykinin', 'IgE', 'Complement C3'], ans: 'b', exp: 'Kininase II blocked.' },
    { stem: 'Screening test for hereditary angioedema:', opts: ['C3', 'C4', 'IgE', 'Tryptase'], ans: 'b', exp: 'Low even between attacks.' },
    { stem: 'Icatibant acts on:', opts: ['H₁ receptor', 'B₂ receptor', 'Kallikrein', 'C1-inhibitor'], ans: 'b', exp: 'Bradykinin receptor antagonist.' },
    { stem: 'Late-onset angioedema with low C1q:', opts: ['Hereditary', 'Acquired C1-INH deficiency', 'ACE inhibitor', 'Food allergy'], ans: 'b', exp: 'Look for lymphoma.' }
  ] },
  links: '<a href="../heme/physiology.html#heme-complement">hematology: complement</a> · <a href="../cardio/physiology.html">cardiology: RAAS drugs</a>',
  sources: [REF.busse, REF.shaker]
});

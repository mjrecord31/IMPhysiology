// Dermatology physiology, part B: burns and skin failure; severe drug eruptions; pressure injury.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, text, g, path, box, axes } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

// ======================= 3. Burns and skin failure =======================
function burnFig() {
  const P = 'fb', OVK = 'leak eschar infect ten';
  // four columns of skin, each burned to a different depth
  const cols = [[60, 'Superficial', 106], [190, 'Superficial partial', 140], [320, 'Deep partial', 230], [450, 'Full thickness', 300]];
  const W = 120;
  let s = '';
  for (const [x] of cols) {
    s += `<rect x="${x}" y="80" width="${W}" height="24" class="tis"/>` + `<rect x="${x}" y="104" width="${W}" height="140" class="lum"/>` + `<rect x="${x}" y="244" width="${W}" height="66" class="fat" fill-opacity=".3" stroke-width="1"/>`;
    s += `<path d="M${x + 30} 80 L${x + 36} 236" style="stroke:var(--c-tisln)" stroke-width="3"/>` + `<circle cx="${x + 36}" cy="238" r="5" class="tis"/>`;
  }
  const burn = (i, depth, s1) => { const [x, name] = cols[i]; return g({ 'data-s': s1 }, `<rect x="${x}" y="80" width="${W}" height="${depth - 80}" class="ovfill"/>` + text(x + W / 2, 66, name, 'sl acid') + `<line x1="${x}" y1="${depth}" x2="${x + W}" y2="${depth}" style="stroke:var(--c-acid)" stroke-width="2.5"/>`); };
  s += burn(0, 104, '1 5') + burn(1, 140, '2 5') + burn(2, 230, '3 5') + burn(3, 300, '4 5');
  s += g({ 'data-s': '1', 'data-ovhide': OVK }, box(40, 330, 560, 46, ['Epidermis only: red, painful, blanches, no blisters (sunburn)', 'heals in about a week without scar; not counted in burn size'], 'box', 'ss'));
  s += g({ 'data-s': '2', 'data-ovhide': OVK }, box(40, 330, 560, 46, ['Into papillary dermis: blisters, moist, very painful, blanches', 'heals from adnexa in about 2–3 weeks'], 'box', 'ss'));
  s += g({ 'data-s': '3', 'data-ovhide': OVK }, box(40, 330, 560, 46, ['Into reticular dermis: few adnexa left, mottled, reduced sensation', 'slow healing with hypertrophic scar: often excised and grafted'], 'box', 'ss'));
  s += g({ 'data-s': '4', 'data-ovhide': OVK }, box(40, 330, 560, 46, ['Whole dermis destroyed: leathery, white or charred, painless, no blanching', 'cannot regenerate from adnexa: excision and grafting'], 'box', 'ss'));
  s += stepBox('5', OVK, 330, 'Burn size (% TBSA, partial + full thickness) drives fluid needs', 'large burns: formula-guided resuscitation titrated to urine output (ISBI 2016)', 640) + '<!-- VERIFY: resuscitation formula wording and urine output targets (VERIFY.md #85) -->';
  s += g({ 'data-ov': 'leak' }, [120, 250, 380, 510].map(x => arr(x, 200, x, 290, P, 'base')).join('') + text(320, 42, 'capillary leak → edema, hypovolemia', 'sl acid'));
  s += sumBox('leak', 380, 'Burn shock: inflammatory mediators make capillaries leaky in burned and distant tissue', 'maximal in the first day; over-resuscitation ("fluid creep") causes compartment syndromes and edema');
  s += g({ 'data-ov': 'eschar' }, `<rect x="450" y="80" width="120" height="30" style="fill:var(--c-ink)" fill-opacity=".55"/>` + arr(460, 150, 450, 150, P, 'acid') + arr(560, 150, 570, 150, P, 'acid') + text(510, 66, 'inelastic eschar', 'sl acid'));
  s += sumBox('eschar', 380, 'Circumferential full-thickness eschar cannot stretch as tissue swells', 'limb ischemia or restricted chest wall movement: escharotomy');
  s += g({ 'data-ov': 'infect' }, [90, 150, 220, 300, 400, 520].map((x, i) => `<circle cx="${x}" cy="${86 + (i % 2) * 10}" r="4" class="acid"/>`).join('') + text(320, 42, 'lost barrier and immune function', 'sl acid'));
  s += sumBox('infect', 380, 'Infection: no barrier, avascular eschar, impaired immunity', 'leading cause of death after the first days; early excision and grafting reduce it');
  s += g({ 'data-ov': 'ten' }, `<rect x="60" y="80" width="250" height="26" class="ovfill"/>` + text(185, 66, 'TEN: whole epidermis lost', 'sl acid'));
  s += sumBox('ten', 380, 'TEN behaves like a superficial partial-thickness burn over a large area', 'same problems (fluid, heat, protein loss, infection) but less fluid needed than a burn of equal size; burn-unit care');
  return pfig({
    id: 'pf-burn', prefix: P, title: 'Burn depth and skin failure', tag: 'Stepwise · systemic overlays', w: 640, h: 436,
    label: 'Four columns of skin burned to increasing depth', desc: 'Four side-by-side skin columns with epidermis, dermis, fat and a hair follicle, burned to the epidermis only, to the papillary dermis, to the reticular dermis and through the whole dermis, with overlays for capillary leak and burn shock, circumferential eschar, infection and toxic epidermal necrolysis as skin failure.',
    svg: s,
    steps: [
      ['Superficial', 'Epidermis only.'],
      ['Superficial partial thickness', 'Blisters; adnexa survive and regrow the epidermis.'],
      ['Deep partial thickness', 'Most adnexa destroyed; healing is slow and scarring.'],
      ['Full thickness', 'No source of epithelium left except the edges.'],
      ['Burn size', 'Partial- and full-thickness area estimated by the rule of nines or the palm method (palm ≈ 1% TBSA).']
    ],
    overlays: [
      ['leak', 'Burn shock', 'Fluids are titrated to urine output, not given as a fixed volume.'],
      ['eschar', 'Eschar', 'Check distal pulses and capillary refill hourly in circumferential limb burns.'],
      ['infect', 'Infection', 'Fever is common after burns; look for a change in the wound or clinical status.'],
      ['ten', 'TEN', 'SCORTEN on admission estimates mortality (Bastuji-Garin 2000).']
    ],
    cap: '<b>Overview.</b> Depth decides whether skin regrows. Step through the depths, then overlay what happens to the whole patient.'
  });
}

export const burns = () => section({
  id: 'derm-burns', label: 'Section 3', title: 'Burns, thermoregulation and skin failure',
  t30: [
    'Depth: superficial, superficial partial, deep partial, full thickness.',
    'Partial-thickness burns heal from adnexa; full-thickness burns need grafts.',
    'Burn size counts partial + full thickness only (rule of nines; palm ≈ 1%).',
    'Large burns: capillary leak, resuscitation titrated to urine output, hypermetabolism.',
    'TEN and erythroderma are "skin failure": fluid, heat and protein loss, infection.'
  ],
  body: '<div class="grid2">' + card('Skin and temperature', ul([
    'Dermal blood flow is the main heat-loss control: sympathetic vasoconstriction conserves heat, active vasodilation and sweating lose it.',
    'Evaporation of sweat dominates heat loss in hot environments; anticholinergic drugs impair it.',
    'Burned or denuded skin loses heat by evaporation: warm the room and fluids.',
    def('Erythroderma', 'Redness and scaling of most of the skin surface (psoriasis, eczema, drugs, cutaneous T-cell lymphoma); causes high-output cardiac strain, hypothermia and protein loss.') + ' is skin failure without blisters.'
  ])) + card('Skin failure: shared problems', table(['Problem', 'Mechanism', 'Response'], [
    ['Hypovolemia', 'Evaporation, capillary leak', 'Fluids to urine output'],
    ['Hypothermia', 'Evaporative loss', 'Warm environment'],
    ['Infection', 'Lost barrier', 'Asepsis, surveillance, no routine prophylactic antibiotics'],
    ['Catabolism', 'Hypermetabolism', 'Early enteral nutrition'],
    ['Electrolytes', 'Fluid shifts, losses', 'Frequent monitoring']
  ])) + '</div>',
  figs: [burnFig()],
  wrong: [
    ['Intact capillaries', 'Burn shock', 'Mediator-driven leak', 'Hypotension, oliguria, hemoconcentration', 'Resuscitate to urine output'],
    ['Elastic skin', 'Circumferential eschar', 'Inelastic burned dermis', 'Cold, pulseless limb; high airway pressures', 'Escharotomy'],
    ['Airway mucosa', 'Inhalation injury', 'Heat and smoke', 'Hoarseness, stridor, soot, facial burns', 'Early intubation if airway at risk'],
    ['Normal hemoglobin binding', 'Carbon monoxide / cyanide', 'Smoke inhalation', 'Headache, confusion, lactic acidosis', '100% oxygen; consider hydroxocobalamin'],
    ['Epidermal barrier', 'TEN', 'Epidermal necrosis', 'Sloughing, mucosal erosions', 'Burn unit']
  ],
  boxes: {
    pearl: ['Pulse oximetry reads falsely normal in carbon monoxide poisoning: measure carboxyhemoglobin.'],
    pit: ['Counting superficial (epidermal-only) erythema in % TBSA overestimates burn size and fluid needs.'],
    hy: ['Circumferential burns: check perfusion hourly; escharotomy is time-critical.']
  },
  case: { title: 'House fire', stem: 'A 45-year-old has deep partial and full-thickness burns of both legs and the front of the trunk (about 36% TBSA) and singed nasal hair. Urine output falls to 0.2 mL/kg/h at 6 hours.', qa: [
    ['Physiology of the falling urine output?', 'Burn shock: capillary leak and evaporative loss deplete intravascular volume.'],
    ['Other immediate threats?', 'Airway (inhalation injury), CO and cyanide toxicity, circumferential eschar, hypothermia.']
  ] },
  quiz: { title: 'Burns quiz', qs: [
    { stem: 'A blistered, moist, painful, blanching burn is:', opts: ['Superficial', 'Superficial partial thickness', 'Full thickness', 'Fourth degree'], ans: 'b', exp: 'Papillary dermis involved.' },
    { stem: 'Why does a full-thickness burn need a graft?', opts: ['It is painless', 'No adnexa left to regrow epidermis', 'It always gets infected', 'Fluid loss'], ans: 'b', exp: 'Only the edges remain.' },
    { stem: 'Burn size excludes:', opts: ['Partial-thickness areas', 'Full-thickness areas', 'Superficial (epidermal) erythema', 'Blistered areas'], ans: 'c', exp: 'Superficial burns are not counted.' },
    { stem: 'Best guide to adequacy of burn resuscitation:', opts: ['Hemoglobin', 'Urine output', 'Blood pressure alone', 'Weight'], ans: 'b', exp: 'Titrate fluids to urine output.' },
    { stem: 'Circumferential chest eschar with rising airway pressures needs:', opts: ['More sedation', 'Escharotomy', 'Diuretics', 'Bronchodilators'], ans: 'b', exp: 'Release the restriction.' }
  ] },
  sources: [REF.isbi, REF.scorten, TEXTS.bolognia]
});

// ======================= 4. Drug eruptions =======================
function drugFig() {
  const P = 'fd', OVK = 'sjs dress agep flags';
  const fx = scale(0, 8, 190, 600);   // weeks after first dose
  let s = `<line x1="190" y1="320" x2="600" y2="320" style="stroke:var(--c-mut)" stroke-width="1.2"/>`;
  [0, 1, 2, 3, 4, 6, 8].forEach(w => { s += `<line x1="${fx(w)}" y1="320" x2="${fx(w)}" y2="325" style="stroke:var(--c-mut)"/>` + text(fx(w), 338, w === 0 ? 'start' : w + ' wk', 'ss'); });
  s += text(375, 356, 'Time from starting the drug (first exposure)', 'ss');
  const bar = (row, a, b, name, cls, sAttr) => g({ 'data-s': sAttr }, `<rect x="${fx(a)}" y="${60 + row * 50}" width="${Math.max(fx(b) - fx(a), 6)}" height="24" rx="6" class="${cls}" fill-opacity=".55"/>` + text(182, 77 + row * 50, name, 'sl', 'end'));
  s += bar(0, 0, 0.05, 'Urticaria / anaphylaxis', 'art', '1 2 3 4 5');
  s += bar(1, 0.6, 2, 'Morbilliform rash', 'horm', '2 3 4 5');
  s += bar(2, 0.15, 0.4, 'AGEP', 'panc', '3 4 5');
  s += bar(3, 0.6, 4, 'SJS / TEN', 'acid', '4 5');
  s += bar(4, 2, 8, 'DRESS', 'nerve', '5');
  s += '<!-- VERIFY: latency ranges for each drug eruption (VERIFY.md #86) -->';
  s += stepBox('1', OVK, 380, 'IgE-mediated: minutes to hours (faster on re-exposure)', 'urticaria, angioedema, anaphylaxis');
  s += stepBox('2', OVK, 380, 'Morbilliform (maculopapular): about 1–2 weeks', 'commonest; T-cell mediated; usually resolves after stopping the drug');
  s += stepBox('3', OVK, 380, 'AGEP: within days, often 1–2', 'sheets of sterile pustules on erythema, fever, neutrophilia; beta-lactams and others');
  s += stepBox('4', OVK, 380, 'SJS/TEN: about 4 days to 4 weeks', 'prodrome, skin pain, dusky targets, mucosal erosions, epidermal detachment');
  s += stepBox('5', OVK, 380, 'DRESS: about 2–8 weeks (late!)', 'fever, facial edema, eosinophilia, atypical lymphocytes, liver/kidney involvement');
  s += g({ 'data-ov': 'sjs' }, `<rect x="${fx(0.6)}" y="210" width="${fx(4) - fx(0.6)}" height="24" rx="6" class="ovfill"/>` + text(fx(2.3), 200, 'stop the culprit immediately', 'sl acid'));
  s += sumBox('sjs', 380, 'SJS/TEN culprits: allopurinol, aromatic anticonvulsants, sulfonamides, lamotrigine, nevirapine, oxicam NSAIDs', 'HLA-B*15:02 (carbamazepine) and HLA-B*58:01 (allopurinol) raise risk; SCORTEN predicts mortality');
  s += g({ 'data-ov': 'dress' }, `<rect x="${fx(2)}" y="260" width="${fx(8) - fx(2)}" height="24" rx="6" class="ovfill"/>` + text(fx(5), 250, 'internal organs: liver, kidney, lung, heart', 'sl acid'));
  s += sumBox('dress', 380, 'DRESS: RegiSCAR criteria score fever, rash, eosinophilia, nodes, organ involvement (Kardaun 2007)', 'viral (HHV-6) reactivation; can relapse on steroid taper; late myocarditis and thyroiditis');
  s += g({ 'data-ov': 'agep' }, `<rect x="${fx(0.15)}" y="160" width="${fx(0.4) - fx(0.15)}" height="24" rx="6" class="ovfill"/>` + text(fx(1.4), 150, 'fast onset, fast resolution', 'sl acid'));
  s += sumBox('agep', 380, 'AGEP: IL-8–driven neutrophil recruitment into the epidermis', 'resolves within about 2 weeks of stopping the drug; mimics pustular psoriasis');
  s += g({ 'data-ov': 'flags' }, [[66, 'skin pain'], [88, 'mucosal erosions'], [110, 'blisters / Nikolsky +'], [132, 'facial edema'], [154, 'fever, organ dysfunction']].map(([y, t]) => text(600, y, t, 'sl acid', 'end')).join(''));
  s += sumBox('flags', 380, 'Red flags turn a "drug rash" into an emergency', 'stop the drug, check CBC with eosinophils, liver and kidney tests; dermatology review the same day');
  return pfig({
    id: 'pf-drug', prefix: P, title: 'Drug eruptions: timing tells the type', tag: 'Stepwise timeline · severe reaction overlays', w: 640, h: 436,
    label: 'Timeline of drug eruption onset after starting a drug', desc: 'Horizontal bars on a timeline of weeks after starting a drug: urticaria and anaphylaxis within minutes to hours, acute generalized exanthematous pustulosis within days, morbilliform rash at one to two weeks, SJS and TEN from about four days to four weeks, and DRESS from two to eight weeks, with overlays for culprit drugs and genetic risk in SJS/TEN, DRESS organ involvement, AGEP and clinical red flags.',
    svg: s,
    steps: [
      ['Immediate', 'IgE-mediated reactions start within an hour on re-exposure; they are not delayed T-cell rashes.'],
      ['Morbilliform', 'The commonest drug rash; usually benign, sometimes the first sign of DRESS or SJS.'],
      ['AGEP', 'Rapid onset of pustules with fever.'],
      ['SJS/TEN', 'The window for most culprit drugs is the first 8 weeks, especially 4–28 days.'],
      ['DRESS', 'The longest latency: the culprit may already have been stopped.']
    ],
    overlays: [
      ['sjs', 'SJS/TEN', 'Use a timeline of every drug started in the past 2 months to find the culprit.'],
      ['dress', 'DRESS', 'Check eosinophils, liver and kidney function and troponin when DRESS is possible.'],
      ['agep', 'AGEP', 'Biopsy shows subcorneal pustules.'],
      ['flags', 'Red flags', 'Any red flag: emergency, not routine referral.']
    ],
    cap: '<b>Overview.</b> The delay from the first dose identifies the reaction. Step through the timeline, then overlay a severe reaction.'
  });
}

export const drug = () => section({
  id: 'derm-drug', label: 'Section 4', title: 'Drug eruptions and severe cutaneous adverse reactions',
  t30: [
    'Timing from the first dose identifies the reaction type.',
    'Morbilliform rash at 1–2 weeks is common and usually benign.',
    'SJS/TEN: skin pain, mucosal erosions, epidermal detachment; stop the drug and refer urgently.',
    'DRESS: late (2–8 weeks), fever, facial edema, eosinophilia, organ involvement.',
    'Genetic screening: HLA-B*15:02 before carbamazepine, HLA-B*58:01 before allopurinol in at-risk ancestries.'
  ],
  body: '<div class="grid2">' + card('Building a drug timeline', ul([
    'List every drug (including over-the-counter and recently stopped) with start and stop dates.',
    'Align them with the rash onset; compare with the typical latency of each reaction type.',
    'Prior tolerance of a drug for many months makes it an unlikely new culprit.',
    'Document the reaction precisely (type, drug) in the allergy record.'
  ])) + card('SCORTEN (one point each)', table(['Factor', 'Threshold'], [
    ['Age', '> 40 years'], ['Malignancy', 'Present'], ['Heart rate', '> 120/min'], ['Epidermal detachment', '> 10% BSA on day 1'],
    ['Serum urea', '> 10 mmol/L'], ['Glucose', '> 14 mmol/L'], ['Bicarbonate', '< 20 mmol/L']
  ]) + '<p class="note">Bastuji-Garin 2000; higher scores predict higher hospital mortality.</p>') + '</div>',
  figs: [drugFig()],
  wrong: [
    ['Tolerance', 'Morbilliform eruption', 'Drug-specific T cells', 'Symmetric macules/papules, itch', 'Stop the drug; topical steroid'],
    ['Viable epidermis', 'SJS/TEN', 'Cytotoxic T cells, granulysin', 'Skin pain, erosions, detachment', 'Stop drug; burn unit; ophthalmology'],
    ['Controlled T-cell response', 'DRESS', 'T cells + viral reactivation', 'Fever, edema, eosinophilia, hepatitis', 'Stop drug; systemic steroids usually'],
    ['Normal neutrophil traffic', 'AGEP', 'IL-8-driven pustules', 'Sterile pustules, fever', 'Stop drug; supportive'],
    ['Fixed tolerance', 'Fixed drug eruption', 'Resident memory T cells at one site', 'Recurrent dusky patch at the same site', 'Avoid the drug']
  ],
  boxes: {
    pearl: ['Mucosal involvement at 2 or more sites with skin pain: think SJS/TEN.'],
    pit: ['Stopping only the most recent drug: DRESS culprits were often started weeks earlier.'],
    hy: ['Allopurinol is a leading cause of SJS/TEN and DRESS: start low (especially in CKD) and test HLA-B*58:01 in high-risk groups.']
  },
  case: { title: 'Fever and rash after starting allopurinol', stem: 'Five weeks after starting allopurinol, a 62-year-old with CKD has fever, facial swelling, a widespread rash, eosinophils 2.1 × 10⁹/L and ALT 340 U/L.', qa: [
    ['Diagnosis?', 'DRESS: latency, fever, facial edema, eosinophilia and hepatitis (RegiSCAR, Kardaun 2007).'],
    ['Next steps?', 'Stop allopurinol, check kidney function, troponin and thyroid later, and involve dermatology; corticosteroids are usual for organ involvement.']
  ] },
  quiz: { title: 'Drug eruption quiz', qs: [
    { stem: 'The reaction with the longest typical latency:', opts: ['Urticaria', 'AGEP', 'DRESS', 'Morbilliform rash'], ans: 'c', exp: '2–8 weeks.' },
    { stem: 'HLA-B*15:02 testing is done before:', opts: ['Allopurinol', 'Carbamazepine', 'Penicillin', 'Vancomycin'], ans: 'b', exp: 'Carbamazepine SJS/TEN risk in at-risk ancestries.' },
    { stem: 'Which feature suggests SJS/TEN rather than a simple drug rash?', opts: ['Itch', 'Skin pain and mucosal erosions', 'Onset at 10 days', 'Symmetric distribution'], ans: 'b', exp: 'Red flags.' },
    { stem: 'Sheets of sterile pustules 1–2 days after a beta-lactam:', opts: ['DRESS', 'AGEP', 'Pemphigus', 'SSSS'], ans: 'b', exp: 'Acute generalized exanthematous pustulosis.' },
    { stem: 'SCORTEN includes:', opts: ['Eosinophil count', 'Bicarbonate below 20 mmol/L', 'Platelet count', 'CRP'], ans: 'b', exp: 'One of seven factors.' }
  ] },
  sources: [REF.scorten, REF.kardaun, TEXTS.bolognia]
});

// ======================= 5. Pressure injury =======================
function pressFig() {
  const P = 'fp', OVK = 'shear moist perf immob';
  const fx = scale(0, 12, 90, 600), fy = scale(0, 400, 330, 40);
  const curve = smooth(Array.from({ length: 25 }, (_, i) => { const h = 0.5 + i * 0.48; return [fx(h), fy(Math.min(380, 150 / h + 30))]; }), 0.3);
  let s = axes({ x0: 90, x1: 600, y0: 40, y1: 330, xt: [0, 2, 4, 6, 8, 10, 12], yt: [100, 200, 300, 400], fx, fy, xl: 'Time under load (hours)', yl: 'Interface pressure (mmHg)' });
  s += '<!-- VERIFY: schematic inverse pressure–time curve (Reswick–Rogers style), not a validated threshold (VERIFY.md #87) -->';
  s += g({ 'data-s': '1 2 3 4 5', 'data-ovhide': OVK }, path(curve, 'ln art', ' stroke-width="3"'));
  s += g({ 'data-s': '1' }, text(fx(8), fy(250), 'injury zone', 'sl acid') + text(fx(1.5), fy(40), 'tolerated', 'sl horm', 'start'));
  s += g({ 'data-s': '2' }, `<rect x="${fx(0)}" y="${fy(400)}" width="${fx(1.5) - fx(0)}" height="${fy(0) - fy(400)}" class="ovfill" fill-opacity=".08"/>` + text(fx(0.8), fy(370), 'high, brief', 'ss', 'middle'));
  s += g({ 'data-s': '3' }, box(330, 60, 250, 46, ['Muscle tolerates ischemia less', 'than skin: damage starts deep'], 'box', 'ss'));
  s += stepBox('1', OVK, 380, 'Damage depends on pressure AND time', 'high pressure for a short time or lower pressure for many hours both injure tissue');
  s += stepBox('2', OVK, 380, 'Pressure over bone exceeds capillary filling pressure', 'flow stops; reperfusion when pressure is released adds injury');
  s += stepBox('3', OVK, 380, 'Pressure concentrates at the bone–muscle interface', 'deep tissue injury: a cone of damage wider at the bone than at the skin');
  s += stepBox('4', OVK, 380, 'Shear distorts and kinks vessels in the fat', 'sliding down the bed when the head is raised');
  s += stepBox('5', OVK, 380, 'Microclimate: moisture and heat soften the stratum corneum', 'incontinence and sweat make skin vulnerable to friction');
  const lower = smooth(Array.from({ length: 25 }, (_, i) => { const h = 0.5 + i * 0.48; return [fx(h), fy(Math.min(380, 75 / h + 15))]; }), 0.3);
  const ov = (k, lbl) => g({ 'data-ov': k }, path(curve, 'ln art', ' stroke-width="2" opacity=".35"') + path(lower, 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(6), fy(120), lbl, 'sl acid'));
  s += ov('shear', 'shear: injury at lower pressure');
  s += sumBox('shear', 380, 'Shear and friction lower the tolerance curve', 'keep the head of bed as low as the condition allows; lift, don\'t drag');
  s += ov('moist', 'moist skin: lower tolerance');
  s += sumBox('moist', 380, 'Moisture (incontinence, sweat) macerates skin', 'barrier products, absorbent pads, prompt cleansing');
  s += ov('perf', 'poor perfusion: lower tolerance');
  s += sumBox('perf', 380, 'Hypotension, vasopressors, anemia, peripheral arterial disease', 'less reserve before tissue becomes ischemic: ICU patients are at highest risk');
  s += g({ 'data-ov': 'immob' }, path(curve, 'ln art', ' stroke-width="3"') + arr(fx(2), fy(60), fx(10), fy(60), P, 'acid') + text(fx(6), fy(80), 'no spontaneous shifts: time accumulates', 'sl acid'));
  s += sumBox('immob', 380, 'Immobility and lost sensation (sedation, stroke, spinal cord injury, dementia)', 'no discomfort-driven repositioning: scheduled turning and pressure-redistributing surfaces');
  return pfig({
    id: 'pf-press', prefix: P, title: 'Pressure, time and tissue tolerance', tag: 'Stepwise · risk-factor overlays', w: 640, h: 436,
    label: 'Inverse relationship between interface pressure and time to tissue injury', desc: 'A schematic curve of interface pressure against hours under load, separating tolerated combinations below the curve from tissue injury above it, with notes that muscle is more vulnerable than skin, and overlays showing shear, moisture, poor perfusion lowering the curve and immobility accumulating time.',
    svg: s,
    steps: [
      ['Pressure × time', 'An inverse relationship: the curve is schematic, and individual tolerance varies widely.'],
      ['Ischemia', 'Sustained compression closes capillaries and lymphatics; release brings reperfusion injury.'],
      ['Deep first', 'This is why a deep tissue injury can appear under intact skin (Edsberg 2016).'],
      ['Shear', 'Forces parallel to the skin stretch and occlude vessels deeper down.'],
      ['Microclimate', 'Wet, warm skin breaks down with less force.']
    ],
    overlays: [
      ['shear', 'Shear', 'Sacral and heel injuries in patients sliding down the bed.'],
      ['moist', 'Moisture', 'Incontinence dermatitis and pressure injury often coexist.'],
      ['perf', 'Perfusion', 'Device-related injuries (masks, tubes, splints) are common in ICU.'],
      ['immob', 'Immobility', 'Even 2-hourly turning is a convention, not a fixed safe limit.']
    ],
    cap: '<b>Overview.</b> Tissue tolerates pressure for a limited time. Step through the mechanisms, then overlay a risk factor.'
  });
}

export const pressure = () => section({
  id: 'derm-pressure', label: 'Section 5', title: 'Pressure injury physiology',
  t30: [
    'Injury depends on pressure × time; shear, moisture and poor perfusion lower tolerance.',
    'Muscle is more vulnerable than skin: damage can start at the bone.',
    'Stages 1–4, unstageable and deep tissue injury (NPIAP 2016).',
    'Prevention: repositioning, pressure-redistributing surfaces, moisture control, nutrition.',
    'Stage 4 with probe-to-bone: evaluate for osteomyelitis.'
  ],
  body: '<div class="grid2">' + card('NPIAP stages (2016)', table(['Stage', 'Depth'], [
    ['1', 'Intact skin, non-blanchable erythema'], ['2', 'Partial-thickness loss, dermis exposed'], ['3', 'Full-thickness skin loss, fat visible'],
    ['4', 'Fascia, muscle, tendon, cartilage or bone exposed'], ['Unstageable', 'Base obscured by slough or eschar'], ['Deep tissue injury', 'Persistent maroon/purple discoloration or blood blister']
  ]) + '<p class="note">Edsberg 2016. See the stages drawn in the <a href="anatomy.html#anat-pi-1">anatomy explorer</a>.</p>') +
    card('Prevention bundle', ul([
    'Risk assessment on admission and regularly (e.g. Braden scale).',
    'Scheduled repositioning; offload heels completely.',
    'Pressure-redistributing mattress for high-risk patients.',
    'Manage incontinence and moisture; barrier creams.',
    'Nutrition assessment; check devices (masks, tubes, casts) for pressure.'
  ])) + '</div>',
  figs: [pressFig()],
  wrong: [
    ['Blood flow at bony prominences', 'Stage 1–2 injury', 'Ischemia ± moisture', 'Persistent erythema, shallow ulcer', 'Offload, moist wound care'],
    ['Deep tissue perfusion', 'Deep tissue injury', 'Muscle ischemia at bone', 'Maroon intact skin after a long lie', 'Offload; expect evolution'],
    ['Intact barrier over bone', 'Stage 4 with osteomyelitis', 'Contiguous infection', 'Probe to bone, raised CRP/ESR', 'MRI, bone biopsy, debridement'],
    ['Perfused, mobile patient', 'ICU device injury', 'Pressure from devices', 'Nose, ears, lips under masks and tubes', 'Pad and reposition devices'],
    ['Dry intact skin', 'Moisture-associated damage', 'Maceration, irritants', 'Diffuse redness in the perineum', 'Not a pressure injury: barrier care']
  ],
  boxes: {
    pearl: ['Stages are not reverse-staged: a healing stage 4 is a "healing stage 4", not a stage 2.'],
    pit: ['Calling purple intact skin "stage 1": it is a deep tissue injury and may evolve.'],
    hy: ['A non-healing sacral wound with fever: image for osteomyelitis or abscess.']
  },
  case: { title: 'Found after a long lie', stem: 'An 80-year-old is found on the floor after about 18 hours. Over the left hip there is an intact maroon patch. CK is 9,800 U/L.', qa: [
    ['What is the skin finding?', 'Deep tissue pressure injury: muscle at the bone interface is damaged under intact skin.'],
    ['What else follows from the physiology?', 'Rhabdomyolysis (fluids, kidney function, potassium) and possible evolution of the wound into a full-thickness defect.']
  ] },
  quiz: { title: 'Pressure injury quiz', qs: [
    { stem: 'Visible fat without bone or muscle is stage:', opts: ['1', '2', '3', '4'], ans: 'c', exp: 'Full-thickness skin loss.' },
    { stem: 'Why does deep tissue injury start deep?', opts: ['Skin is avascular', 'Muscle tolerates ischemia less and pressure peaks at bone', 'Fat has no blood supply', 'Bone absorbs pressure'], ans: 'b', exp: 'Cone of pressure.' },
    { stem: 'Raising the head of the bed to 60° increases:', opts: ['Moisture', 'Shear at the sacrum', 'Heel offloading', 'Perfusion'], ans: 'b', exp: 'Sliding creates shear.' },
    { stem: 'A wound covered by eschar so the base cannot be seen is:', opts: ['Stage 2', 'Stage 4', 'Unstageable', 'Deep tissue injury'], ans: 'c', exp: 'Stage after debridement.' },
    { stem: 'Diffuse perineal redness in an incontinent patient, not over bone:', opts: ['Stage 1 pressure injury', 'Moisture-associated skin damage', 'Deep tissue injury', 'Stage 2'], ans: 'b', exp: 'Different cause and treatment.' }
  ] },
  sources: [REF.edsberg, TEXTS.bolognia]
});

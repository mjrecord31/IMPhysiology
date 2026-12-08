// Toxicology, part A: toxidromes (body map) and acetaminophen (nomogram).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, poly, line, axes } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

// ======================= 1. Toxidromes: a body map =======================
const SITES = {
  brain: [260, 44, 'R', 'mental status'], eye: [260, 70, 'R', 'pupils'], mouth: [260, 92, 'R', 'secretions'],
  lung: [236, 150, 'L', 'breathing'], heart: [282, 160, 'R', 'HR · BP · temp'], skin: [178, 232, 'L', 'skin'],
  bowel: [260, 226, 'R', 'bowel sounds'], bladder: [260, 262, 'R', 'bladder'], muscle: [292, 340, 'R', 'tone · reflexes']
};
const TOX = [
  ['symp', 'Sympathomimetic', { brain: 'agitation, seizures', eye: 'dilated', mouth: 'normal', lung: 'tachypnea', heart: 'HR ↑ BP ↑ T ↑', skin: 'sweaty', bowel: 'normal', bladder: 'normal', muscle: 'tremor, normal reflexes' },
    'Cocaine, amphetamines, cathinones', 'Benzodiazepines first and active cooling; sweaty skin separates it from anticholinergic'],
  ['anti', 'Anticholinergic', { brain: 'delirium, picking', eye: 'dilated, blurred', mouth: 'dry', lung: 'normal', heart: 'HR ↑ T ↑', skin: 'hot, dry, flushed', bowel: 'absent', bladder: 'retention', muscle: 'myoclonus' },
    'Diphenhydramine, TCAs, antipsychotics, scopolamine, jimsonweed', 'Benzodiazepines; physostigmine in selected cases with toxicology input; check QRS'],
  ['chol', 'Cholinergic', { brain: 'confusion, seizures', eye: 'pinpoint', mouth: 'salivation, lacrimation', lung: 'bronchorrhea, wheeze', heart: 'HR ↓ (or ↑)', skin: 'drenched', bowel: 'diarrhea, cramps', bladder: 'incontinence', muscle: 'fasciculations, weakness' },
    'Organophosphate and carbamate insecticides, nerve agents', 'Atropine titrated to dry lung secretions; pralidoxime; decontaminate'],
  ['opi', 'Opioid', { brain: 'sedation', eye: 'pinpoint', mouth: 'normal', lung: 'RR ↓ (key sign)', heart: 'HR, BP normal or ↓', skin: 'normal', bowel: 'decreased', bladder: 'retention', muscle: 'normal' },
    'Heroin, fentanyl, oxycodone, methadone: support ventilation first', 'Naloxone titrated to breathing, not to full wakefulness'],
  ['sed', 'Sedative-hypnotic', { brain: 'sedation, slurred speech', eye: 'normal (variable)', mouth: 'normal', lung: 'RR normal or ↓', heart: 'normal or ↓', skin: 'normal', bowel: 'normal', bladder: 'normal', muscle: 'ataxia, hyporeflexia' },
    'Benzodiazepines, barbiturates, Z-drugs, GHB, alcohol', 'Supportive care; flumazenil avoided in chronic users (seizures)'],
  ['sero', 'Serotonin', { brain: 'agitation', eye: 'dilated; ocular clonus', mouth: 'normal', lung: 'tachypnea', heart: 'HR ↑ T ↑ (can be extreme)', skin: 'sweaty, flushed', bowel: 'hyperactive, diarrhea', bladder: 'normal', muscle: 'clonus, hyperreflexia (legs > arms)' },
    'SSRIs/SNRIs with MAOIs, linezolid, tramadol, fentanyl, triptans, dextromethorphan', 'Stop agents; benzodiazepines; cyproheptadine; cool; paralysis for severe hyperthermia']
];
function toxFig() {
  const P = 'fx', OVK = TOX.map(t => t[0]).join(' ');
  let s = '';
  const bx = 260;
  s += `<circle cx="${bx}" cy="60" r="34" class="tis"/>` + `<path d="M${bx - 58} 104 Q${bx} 94 ${bx + 58} 104 L${bx + 64} 280 Q${bx} 296 ${bx - 64} 280 Z" class="tis"/>` +
    `<path d="M${bx - 58} 108 L${bx - 96} 250" class="wall"/><path d="M${bx + 58} 108 L${bx + 96} 250" class="wall"/><path d="M${bx - 30} 290 L${bx - 34} 384" class="wall"/><path d="M${bx + 30} 290 L${bx + 34} 384" class="wall"/>`;
  for (const [k, [x, y, side, nm]] of Object.entries(SITES)) {
    s += `<circle cx="${x}" cy="${y}" r="5" class="nerve" style="fill-opacity:.7"/>`;
    const lx = side === 'L' ? 160 : 356, anchor = side === 'L' ? 'end' : 'start';
    s += line(x + (side === 'L' ? -6 : 6), y, side === 'L' ? lx + 4 : lx - 4, y, ' style="stroke:var(--c-mut)" stroke-dasharray="2 3"');
    s += g({ 'data-ovhide': OVK }, text(lx, y + 4, nm, 'ss', anchor));
  }
  // steps: the bedside sequence
  const stepSites = [['1', ['heart', 'lung'], 'Vital signs: HR, BP, temperature, respiratory rate'], ['2', ['eye'], 'Pupils: pinpoint, normal or dilated'], ['3', ['skin', 'mouth'], 'Skin and mucosa: wet or dry'], ['4', ['bowel', 'bladder'], 'Bowel sounds and bladder'], ['5', ['muscle', 'brain'], 'Tone, reflexes, clonus and mental status']];
  for (const [k, list, cap] of stepSites) {
    s += g({ 'data-s': k, 'data-only': k }, list.map(n => `<circle cx="${SITES[n][0]}" cy="${SITES[n][1]}" r="13" class="ovfill"/>`).join(''));
    s += stepBox(k, OVK, 400, cap, ['Fever, tachycardia and agitation narrow the field to a few toxidromes', 'Pinpoint: opioid or cholinergic. Dilated: sympathomimetic, anticholinergic or serotonin', 'Sweaty vs dry is the fastest way to tell sympathomimetic from anticholinergic', 'Absent bowel sounds and retention point to anticholinergic; diarrhea to cholinergic or serotonin', 'Inducible clonus and hyperreflexia in the legs mean serotonin toxicity'][+k - 1]);
  }
  for (const [k, , f, l1, l2] of TOX) {
    let o = '';
    for (const [site, txt] of Object.entries(f)) {
      const [x, y, side] = SITES[site];
      const lx = side === 'L' ? 160 : 356, anchor = side === 'L' ? 'end' : 'start';
      o += text(lx, y + 4, txt, txt === 'normal' ? 'ss' : 'sl acid', anchor);
    }
    s += g({ 'data-ov': k }, o) + sumBox(k, 400, l1, l2);
  }
  return pfig({
    id: 'pf-tox', prefix: P, title: 'Toxidromes: read the body from head to toe', tag: 'Stepwise exam · toxidrome overlays', w: 640, h: 456,
    label: 'Body map of examination findings in the main toxidromes',
    desc: 'A body outline with markers at the brain, pupils, mouth, lungs, heart, skin, bowel, bladder and muscles. Steps walk through vital signs, pupils, skin, bowel and bladder, and tone and reflexes. Overlays label the finding at each site for the sympathomimetic, anticholinergic, cholinergic, opioid, sedative-hypnotic and serotonin toxidromes, with typical agents and treatment.',
    svg: s,
    steps: [
      ['Vital signs', 'Heart rate, blood pressure, temperature and respiratory rate sort most poisonings into stimulated or depressed patterns.'],
      ['Pupils', 'Miosis: opioids, cholinergics, clonidine, antipsychotics. Mydriasis: sympathomimetics, anticholinergics, serotonin toxicity, withdrawal.'],
      ['Skin', 'Wet skin with mydriasis suggests sympathomimetic or serotonin toxicity; dry, flushed skin suggests anticholinergic toxicity.'],
      ['Gut and bladder', 'Anticholinergics stop both; cholinergic agents and serotonin excess speed the gut.'],
      ['Neuromuscular', 'Clonus and hyperreflexia (more in the legs) are the hallmark of serotonin toxicity (Boyer &amp; Shannon 2005); rigidity with bradyreflexia suggests neuroleptic malignant syndrome.']
    ],
    overlays: TOX.map(([k, l, , l1, l2]) => [k, l, l1 + '. ' + l2 + '.']),
    cap: '<b>Overview.</b> Step through the bedside exam, then overlay a toxidrome to see its findings at each site. Mixed ingestions blur the patterns: treat the physiology in front of you.'
  });
}

export const toxidromes = () => section({
  id: 'tox-syndromes', label: 'Section 1', title: 'Toxidromes and the poisoned patient',
  t30: [
    'Airway, breathing, circulation, glucose; then the toxidrome exam.',
    'Six patterns: sympathomimetic, anticholinergic, cholinergic, opioid, sedative-hypnotic, serotonin.',
    'Pupils plus skin moisture separate most of them at the bedside.',
    'Every overdose: ECG (QRS, QTc), acetaminophen and salicylate levels, glucose, pregnancy test.',
    'Call the poison center or a toxicologist early.'
  ],
  body: '<div class="grid2">' + card('Universal workup', ul([
    '<b>ECG:</b> QRS over 100 ms suggests sodium-channel blockade (TCA, diphenhydramine); long QTc with many drugs.',
    '<b>Labs:</b> glucose, electrolytes, anion and osmolal gaps, creatinine, CK, liver tests, ' + def('acetaminophen level', 'Acetaminophen is commonly co-ingested and early poisoning has few symptoms, so a level is checked in every intentional overdose.') + ', salicylate level, ethanol.',
    '<b>Decontamination:</b> activated charcoal only within about 1–2 hours and with a protected airway.',
    '<b>Enhanced elimination:</b> hemodialysis for dialyzable toxins (salicylate, lithium, toxic alcohols, valproate, metformin).',
    'Urine drug screens miss fentanyl, synthetic cannabinoids and many others; treat the patient.'
  ])) + card('Key antidotes', table(['Poison', 'Antidote'], [
    ['Opioids', 'Naloxone'], ['Acetaminophen', 'Acetylcysteine'], ['Organophosphates', 'Atropine, pralidoxime'],
    ['Methanol, ethylene glycol', 'Fomepizole (ethanol)'], ['TCA (wide QRS)', 'Sodium bicarbonate'], ['β-blocker, calcium-channel blocker', 'High-dose insulin, calcium, glucagon, vasopressors'],
    ['Digoxin', 'Digoxin-specific Fab'], ['Cyanide', 'Hydroxocobalamin'], ['Methemoglobinemia', 'Methylene blue'], ['Warfarin', 'Vitamin K, prothrombin complex concentrate']
  ])) + '</div><p class="note">' + def('Serotonin toxicity', 'A drug-induced excess of serotonergic activity diagnosed clinically: inducible or spontaneous clonus, ocular clonus, agitation, diaphoresis, tremor with hyperreflexia, and hyperthermia with hypertonia (Hunter criteria).') + ' develops within hours of a new drug or dose; neuroleptic malignant syndrome develops over days with rigidity and slowed reflexes. Sodium-channel blockade and bicarbonate: Bruccoleri &amp; Burns 2016.</p>',
  figs: [toxFig()],
  wrong: [
    ['Breathing drive', 'Opioid overdose', 'μ-receptor depression of the brainstem', 'RR ↓, miosis, coma', 'Ventilate; naloxone (Boyer 2012)'],
    ['Acetylcholinesterase', 'Organophosphate poisoning', 'Acetylcholine accumulates at muscarinic and nicotinic sites', 'Bronchorrhea, bradycardia, fasciculations', 'Atropine until secretions dry; pralidoxime'],
    ['Muscarinic tone', 'Anticholinergic toxicity', 'Muscarinic blockade', 'Hot, dry, delirious, retention', 'Benzodiazepines; consider physostigmine'],
    ['Cardiac Na⁺ channels', 'TCA overdose', 'Fast Na⁺ channel blockade', 'Wide QRS, R in aVR, seizures, hypotension', 'Sodium bicarbonate bolus'],
    ['Serotonin balance', 'Serotonin toxicity', '5-HT2A overstimulation', 'Clonus, hyperthermia, diaphoresis', 'Stop drugs; benzodiazepines; cyproheptadine']
  ],
  boxes: {
    pearl: ['Dry armpits in a delirious, tachycardic patient: think anticholinergic.', 'Long-acting opioids (methadone, extended-release) outlast naloxone: observe and infuse if needed.'],
    pit: ['A negative urine drug screen does not exclude fentanyl or most synthetic drugs.', 'Treating agitation from anticholinergic or sympathomimetic toxicity with haloperidol (lowers seizure threshold, worsens hyperthermia).'],
    hy: ['QRS over 100 ms in an overdose predicts seizures and arrhythmia with TCAs: give bicarbonate before it widens further.']
  },
  case: { title: 'Agitated and febrile', stem: 'A 34-year-old woman on sertraline was started on tramadol yesterday. She is agitated, T 39.4 °C, HR 128, sweating, with mydriasis, hyperactive bowel sounds, ocular clonus and inducible ankle clonus.', qa: [
    ['Toxidrome?', 'Serotonin toxicity: clonus, diaphoresis, hyperthermia after adding a serotonergic drug.'],
    ['Management?', 'Stop sertraline and tramadol, benzodiazepines, active cooling, cyproheptadine; ICU and paralysis if temperature keeps rising.']
  ] },
  quiz: { title: 'Toxidrome quiz', qs: [
    { stem: 'Pinpoint pupils, RR 6:', opts: ['Anticholinergic', 'Opioid', 'Sympathomimetic', 'Serotonin'], ans: 'b', exp: 'Naloxone.' },
    { stem: 'Dilated pupils, hot dry skin, urinary retention:', opts: ['Sympathomimetic', 'Anticholinergic', 'Cholinergic', 'Sedative'], ans: 'b', exp: 'Dry skin.' },
    { stem: 'Bronchorrhea, bradycardia, miosis, fasciculations:', opts: ['Opioid', 'Cholinergic', 'Serotonin', 'Anticholinergic'], ans: 'b', exp: 'Atropine and pralidoxime.' },
    { stem: 'Hallmark of serotonin toxicity:', opts: ['Lead-pipe rigidity', 'Clonus and hyperreflexia', 'Miosis', 'Bradycardia'], ans: 'b', exp: 'Legs more than arms.' },
    { stem: 'QRS 140 ms after an amitriptyline overdose:', opts: ['Amiodarone', 'Sodium bicarbonate', 'Physostigmine', 'Procainamide'], ans: 'b', exp: 'Sodium load and alkalinization.' }
  ] },
  links: '<a href="../pharm/anatomy.html">pharmacology body maps</a> · <a href="../ecg/physiology.html#ecg-patterns">ECG patterns</a> · <a href="../icu/physiology.html">critical care</a>',
  sources: [REF.boyer, REF.boyer12, REF.bruccoleri, TEXTS.goldfrank]
});

// ======================= 2. Acetaminophen =======================
function apapFig() {
  const P = 'fa', OVK = 'high chron late xr';
  const X = h => 80 + h / 24 * 520, LV = v => Math.log10(v), Y = v => 40 + (LV(1000) - LV(v)) / (LV(1000) - LV(3)) * 250;
  const tl = (h, at4) => at4 * Math.pow(2, -(h - 4) / 4);
  const ln = at4 => { const p = []; for (let h = 4; h <= 24; h += 0.5) p.push([X(h), Y(tl(h, at4))]); return poly(p); };
  let s = axes({ x0: 80, x1: 600, y0: 40, y1: 290, xt: [0, 4, 8, 12, 16, 20, 24], yt: [], fx: X, fy: Y, xl: 'hours after a single acute ingestion', yl: 'acetaminophen µg/mL' });
  [5, 10, 20, 50, 100, 150, 200, 300, 500, 1000].forEach(v => { s += line(76, Y(v), 80, Y(v), ' style="stroke:var(--c-mut)"') + text(72, Y(v) + 4, v, 'ss', 'end'); });
  s += g({ 'data-s': '1' }, `<rect x="80" y="40" width="${X(4) - 80}" height="250" class="ovfill"/>` + text(X(2), 150, 'absorption:', 'ss') + text(X(2), 164, 'do not plot', 'ss') + text(X(2), 178, 'before 4 h', 'ss'));
  s += g({ 'data-s': '2' }, path(ln(150), 'ln art') + text(X(4) + 6, Y(150) - 8, 'treatment line: 150 at 4 h', 'sl art', 'start') + text(X(16), Y(tl(16, 150)) + 18, 'halves every 4 h', 'ss art'));
  s += g({ 'data-s': '3' }, `<circle cx="${X(10)}" cy="${Y(80)}" r="6" class="acid"/>` + text(X(10) + 10, Y(80) - 6, 'above the line: acetylcysteine', 'sl acid', 'start') +
    `<circle cx="${X(16)}" cy="${Y(8)}" r="6" class="base"/>` + text(X(16) - 10, Y(8) + 18, 'below: no antidote needed', 'sl base', 'end'));
  s += stepBox('1', OVK, 334, 'Single acute ingestion with a known time: draw the level at 4 hours or later', 'Earlier levels are still rising and cannot be interpreted');
  s += stepBox('2', OVK, 334, 'The US treatment line starts at 150 µg/mL at 4 h and falls with a 4-hour half-life', 'Built from the Rumack–Matthew line with a safety margin');
  s += stepBox('3', OVK, 334, 'Any level on or above the line: start acetylcysteine (NAC)', 'NAC is nearly fully protective when started within about 8 hours of ingestion');
  s += g({ 'data-ov': 'high' }, path(ln(300), 'ln acid', ' stroke-dasharray="7 4"') + text(X(4) + 6, Y(300) - 8, 'high-risk line (Dart 2023)', 'sl acid', 'start'));
  s += sumBox('high', 334, 'Above the high-risk line: more NAC, consider fomepizole and dialysis for very high levels', 'Dart 2023 consensus; involve a toxicologist');
  s += g({ 'data-ov': 'chron' }, `<rect x="80" y="40" width="520" height="250" class="ovfill"/>` + text(340, 270, 'nomogram does not apply', 'sh'));
  s += sumBox('chron', 334, 'Repeated supratherapeutic or unknown-time ingestion: the nomogram does not apply', 'Treat if acetaminophen is detectable or AST/ALT is raised, per consensus criteria');
  s += g({ 'data-ov': 'late' }, `<rect x="${X(8)}" y="40" width="${X(24) - X(8)}" height="250" class="ovfill"/>` + text(X(16), 70, 'after 8 h: start NAC first, check level after', 'sl acid'));
  s += sumBox('late', 334, 'Presenting after 8 hours with a possible toxic dose: start NAC before results return', 'Liver injury rises steeply as delay to NAC lengthens');
  s += g({ 'data-ov': 'xr' }, `<circle cx="${X(4)}" cy="${Y(60)}" r="6" class="acid"/>` + `<circle cx="${X(8)}" cy="${Y(70)}" r="6" class="acid"/>` + text(X(8) + 10, Y(70) + 20, 'second level higher', 'sl acid', 'start'));
  s += sumBox('xr', 334, 'Extended-release or coingested opioid or anticholinergic: absorption is delayed', 'Repeat the level about 4 hours after the first; treat if either is above the line');
  return pfig({
    id: 'pf-apap', prefix: P, title: 'Acetaminophen: the 4-hour level and the treatment line', tag: 'Stepwise · special-case overlays', w: 640, h: 390,
    label: 'Semi-logarithmic acetaminophen nomogram with the treatment line',
    desc: 'A semi-logarithmic plot of serum acetaminophen concentration against hours after ingestion. The first 4 hours are shaded because levels are not interpretable. The treatment line starts at 150 micrograms per millilitre at 4 hours and halves every 4 hours. Example points above and below the line show who needs acetylcysteine. Overlays show the high-risk line, repeated ingestion, late presentation and extended-release products.',
    svg: s,
    steps: [
      ['Wait for 4 hours', 'Absorption is usually complete by 4 hours after an immediate-release overdose.'],
      ['Treatment line', 'The line starts at 150 µg/mL at 4 hours and falls with a 4-hour half-life (Rumack &amp; Matthew 1975, with a 25% safety margin in US practice).'],
      ['Treat', 'A level on or above the line means acetylcysteine. It restores glutathione, which detoxifies NAPQI.']
    ],
    overlays: [
      ['high', 'High-risk line', 'The 2023 consensus statement added a high-risk line for very large ingestions, which need more intensive treatment (Dart 2023).<!-- VERIFY: high-risk line position (VERIFY.md #109) -->'],
      ['chron', 'Repeated ingestion', 'Multiple doses over hours or days, or unknown timing: use the level and liver enzymes, not the nomogram.'],
      ['late', 'Late presentation', 'Do not wait for results beyond 8 hours: start acetylcysteine.'],
      ['xr', 'Delayed absorption', 'Extended-release tablets and anticholinergic or opioid coingestants slow absorption: repeat the level.']
    ],
    cap: '<b>Overview.</b> Plot a single, timed level after 4 hours. Overlay a special case to see when the line does not apply. Check a level with the calculator below.'
  });
}

const apapCard = `<div class="scoregrid"><div class="scorecard" id="apap"><h3>Acetaminophen treatment line check</h3>
<div class="calcrow"><label for="ap-h">Hours since single acute ingestion</label><input id="ap-h" type="number" min="0" max="48" step="0.5" value="6"></div>
<div class="calcrow"><label for="ap-l">Serum level</label><input id="ap-l" type="number" min="0" step="1" value="120"></div>
<div class="calcrow"><label for="ap-u">Units</label><select id="ap-u"><option value="ug">µg/mL (mg/L)</option><option value="umol">µmol/L</option></select></div>
<div class="score-out"><div class="smallcaps">Treatment line at this time</div><div class="score" id="apap-total">-</div><div class="interp" id="apap-interp"></div></div>
<button class="btn-reset" type="button" data-reset="apap">Reset to example</button>
<p class="note">Line = 150 µg/mL at 4 h, halving every 4 h, to 24 h (1 µg/mL ≈ 6.6 µmol/L). Valid only for a single acute ingestion with a known time; not for repeated, extended-release or unknown-time ingestions. Teaching tool: confirm with a poison center.<!-- VERIFY: unit conversion factor 6.62 (VERIFY.md #109) --></p></div>
<div class="scorecard"><h3>Acetylcysteine in practice</h3><ul class="checklist"><li>Start within 8 hours of ingestion when the level is on or above the line, or immediately if the level will not be back by then.</li><li>IV regimens: the classic three-bag 21-hour protocol or two-bag versions with fewer reactions.</li><li>Anaphylactoid reactions (flushing, wheeze) are rate-related: pause, antihistamine, restart slower.</li><li>Stop when acetaminophen is undetectable and AST/ALT are normal or falling, per local criteria.</li><li>Liver failure: King's College criteria and early transplant-center referral.</li></ul></div></div>`;

export const apap = () => section({
  id: 'tox-apap', label: 'Section 2', title: 'Acetaminophen poisoning',
  t30: [
    'Usually silent for the first day; liver injury peaks at 72–96 hours.',
    'Toxic metabolite NAPQI (via CYP2E1) is detoxified by glutathione; overdose depletes glutathione.',
    'Single acute ingestion: plot the 4-hour (or later) level on the treatment line.',
    'Acetylcysteine is most effective within 8 hours; start empirically if presentation is late.',
    'Repeated or unknown-time ingestions: treat on detectable level or raised transaminases.'
  ],
  body: '<div class="grid2">' + card('Metabolism', ul([
    '<b>Glucuronidation and sulfation:</b> most of a therapeutic dose, to nontoxic conjugates.',
    '<b>CYP2E1 (small fraction):</b> to ' + def('NAPQI', 'N-acetyl-p-benzoquinone imine: the reactive metabolite of acetaminophen; binds hepatocyte proteins when glutathione is depleted, causing centrilobular (zone 3) necrosis.') + ', normally conjugated by glutathione.',
    '<b>Overdose:</b> conjugation saturates, more goes to NAPQI, glutathione runs out, zone 3 hepatocytes die.',
    '<b>Risk modifiers:</b> fasting, malnutrition and chronic alcohol use lower glutathione reserves.',
    '<b>Acetylcysteine:</b> glutathione precursor and direct antioxidant.'
  ])) + card('Clinical stages', table(['Time', 'Findings'], [
    ['0–24 h', 'Nausea or nothing; labs normal'],
    ['24–72 h', 'Right upper quadrant pain; AST/ALT rise'],
    ['72–96 h', 'Peak injury: AST/ALT in thousands, INR ↑, encephalopathy, AKI, lactate'],
    ['4 days–2 weeks', 'Recovery, or death or transplant']
  ])) + '</div>' + apapCard,
  figs: [apapFig()],
  wrong: [
    ['Glutathione reserve', 'Hepatocyte necrosis', 'NAPQI binds proteins', 'AST/ALT in thousands, INR ↑', 'Acetylcysteine at any stage'],
    ['Liver synthetic function', 'Acute liver failure', 'Massive necrosis', 'Encephalopathy, INR > 6, acidosis', 'Transplant center referral'],
    ['Kidney tubules', 'AKI', 'Local renal metabolism', 'Rising creatinine, day 2–5', 'Supportive'],
    ['Mitochondria', 'Early lactic acidosis, coma', 'Very large ingestion', 'Coma and acidosis before liver failure', 'High-risk pathway; dialysis, fomepizole'],
    ['Timing', 'Missed staggered overdose', 'Nomogram misapplied', 'Low level, rising AST', 'Treat on clinical criteria']
  ],
  boxes: {
    pearl: ['Acetylcysteine helps even after liver injury has started.', 'The nomogram uses time from ingestion, not time from arrival.'],
    pit: ['Plotting a 2-hour level.', 'Using the nomogram for repeated supratherapeutic ingestion.'],
    hy: ['Check an acetaminophen level in every intentional overdose, even when another drug is named.']
  },
  case: { title: 'An overdose at 22:00', stem: 'A 19-year-old took 40 tablets of 500 mg acetaminophen at 22:00 and arrives at 03:00. The 04:00 level (6 hours after ingestion) is 180 µg/mL. AST normal.', qa: [
    ['Treat?', 'Yes. The line at 6 hours is about 106 µg/mL; 180 is above it. Start acetylcysteine.'],
    ['What if the level had been 90?', 'Below the line for a single timed ingestion: no acetylcysteine needed, but psychiatric assessment and safety planning.']
  ] },
  quiz: { title: 'Acetaminophen quiz', qs: [
    { stem: 'Earliest interpretable level after a single ingestion:', opts: ['1 h', '2 h', '4 h', '8 h'], ans: 'c', exp: 'Absorption complete.' },
    { stem: 'The toxic metabolite:', opts: ['Glucuronide', 'NAPQI', 'Sulfate', 'Salicylate'], ans: 'b', exp: 'CYP2E1 product.' },
    { stem: 'Liver injury usually peaks at:', opts: ['6 h', '24 h', '72–96 h', '2 weeks'], ans: 'c', exp: 'Silent first day.' },
    { stem: 'Arrives 12 hours after a possible large ingestion, results pending:', opts: ['Wait for level', 'Start acetylcysteine now', 'Charcoal only', 'Discharge'], ans: 'b', exp: 'Do not delay beyond 8 h.' },
    { stem: 'Nomogram applies to:', opts: ['Repeated dosing over 3 days', 'Single acute ingestion with known time', 'Unknown time', 'Chronic alcohol users only'], ans: 'b', exp: 'Only then.' }
  ] },
  links: '<a href="../gi/physiology.html">GI and liver physiology</a> · <a href="../lytes/tools.html">anion and osmolal gap tool</a>',
  sources: [REF.rumack, REF.dart, TEXTS.goldfrank]
});

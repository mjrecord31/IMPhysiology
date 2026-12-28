// Geriatrics: delirium (CAM), falls and frailty, prescribing in older adults.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, poly, line, axes } from '../../build/author/svg.mjs';
import { REF } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const node = (x, y, w, h, l1, l2, cls = 'box') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls}"/>` + text(x, y - (l2 ? 3 : -4), l1, 'sl') + (l2 ? text(x, y + 13, l2, 'ss') : '');
const hi = (k, x, y, w, h) => g({ 'data-ov': k }, `<rect x="${x - w / 2 - 6}" y="${y - h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="14" class="ovfill"/>`);

// ======================= 1. Delirium: vulnerability × insult =======================
function delFig() {
  const P = 'fd', OVK = 'robust frail prevent drugs';
  const X = v => 80 + v * 520, Y = v => 290 - v * 240;
  let s = axes({ x0: 80, x1: 600, y0: 40, y1: 290, xl: 'severity of the precipitating insult →', yl: 'baseline vulnerability →' });
  s += text(90, Y(0.05), 'robust', 'ss', 'start') + text(90, Y(0.95), 'frail', 'ss', 'start') + text(X(0.05), 306, 'minor', 'ss') + text(X(0.95), 306, 'major', 'ss');
  // threshold curve: vulnerability * insult = k
  const thr = []; for (let a = 0.12; a <= 1; a += 0.02) thr.push([X(a), Y(Math.min(1, 0.11 / a))]);
  s += g({ 'data-s': '1' }, path(poly(thr), 'ln acid', ' stroke-dasharray="8 4"') + text(X(0.62), Y(0.3), 'delirium threshold', 'sl acid'));
  s += g({ 'data-s': '2' }, text(X(0.6), Y(0.55), 'DELIRIUM', 'sh acid') + text(X(0.12), Y(0.04) - 6, 'no delirium', 'sh base', 'start'));
  s += g({ 'data-s': '3' }, `<circle cx="${X(0.15)}" cy="${Y(0.85)}" r="7" class="acid"/>` + text(X(0.15) + 12, Y(0.85) + 4, 'dementia + UTI', 'sl', 'start') + `<circle cx="${X(0.88)}" cy="${Y(0.15)}" r="7" class="acid"/>` + text(X(0.88) - 12, Y(0.15) - 8, 'robust + cardiac surgery, ICU', 'sl', 'end'));
  s += stepBox('1', OVK, 330, 'Delirium appears when vulnerability and insult together cross a threshold', 'Inouye 2014: predisposing and precipitating factors interact');
  s += stepBox('2', OVK, 330, 'The frailer the brain, the smaller the trigger that tips it over', 'Dementia is the strongest predisposing factor');
  s += stepBox('3', OVK, 330, 'A minor infection in a frail patient or a major operation in a robust one', 'Look for every precipitant: often more than one');
  s += g({ 'data-ov': 'robust' }, `<rect x="${X(0)}" y="${Y(0.25)}" width="520" height="${Y(0) - Y(0.25)}" class="ovfill"/>` + text(X(0.45), Y(0.2), 'reserve absorbs most insults', 'sl base'));
  s += sumBox('robust', 330, 'Robust: age alone is not a cause; delirium here means a serious insult', 'Search hard for sepsis, hypoxia, stroke, drugs or withdrawal');
  s += g({ 'data-ov': 'frail' }, `<rect x="${X(0)}" y="${Y(1)}" width="520" height="${Y(0.7) - Y(1)}" class="ovfill"/>` + text(X(0.6), Y(0.86), 'constipation, a new drug, a move', 'sl acid'));
  s += sumBox('frail', 330, 'Frail, cognitively impaired: trivial triggers suffice', 'Urinary retention, pain, sleep loss, sensory deprivation, a single sedating dose');
  s += g({ 'data-ov': 'prevent' }, path(poly(thr.map(([x, y]) => [x, Math.max(40, y - 50)])), 'ln base', ' stroke-dasharray="8 4"') + text(X(0.7), Y(0.53), 'threshold raised by prevention', 'sl base'));
  s += sumBox('prevent', 330, 'Multicomponent non-drug prevention raises the threshold', 'Orientation, sleep, mobility, glasses, hearing aids, hydration; drugs do not prevent it (Inouye 2014)');
  s += g({ 'data-ov': 'drugs' }, arr(X(0.25), Y(0.4), X(0.55), Y(0.4), P, 'acid') + text(X(0.4), Y(0.4) - 8, 'deliriogenic drug', 'sl acid'));
  s += sumBox('drugs', 330, 'Drugs push patients across the threshold', 'Anticholinergics, benzodiazepines, opioids, sedating antihistamines: review the list first (Beers 2023)');
  return pfig({
    id: 'pf-delir', prefix: P, title: 'Delirium: vulnerability meets insult', tag: 'Stepwise · patient and prevention overlays', w: 640, h: 386,
    label: 'Model of delirium as an interaction of baseline vulnerability and precipitating insult',
    desc: 'A graph with the severity of the precipitating insult on the horizontal axis and baseline vulnerability on the vertical axis. A curved threshold separates no delirium from delirium. A frail patient with dementia crosses with a minor infection, while a robust patient crosses only with a major insult such as cardiac surgery. Overlays show the robust and frail zones, the threshold raised by prevention, and a drug pushing a patient across.',
    svg: s,
    steps: [
      ['Threshold', 'Delirium results from interaction of predisposing vulnerability and precipitating insults (Inouye 2014).'],
      ['Vulnerability', 'Dementia, age, frailty, sensory impairment and prior delirium lower the threshold.'],
      ['Insults', 'Infection, drugs, surgery, metabolic disturbance, retention, pain and sleep loss are common precipitants.']
    ],
    overlays: [
      ['robust', 'Robust', 'A robust patient with delirium has a serious insult until proven otherwise.'],
      ['frail', 'Frail', 'Small triggers can be enough.'],
      ['prevent', 'Prevention', 'Non-drug multicomponent interventions prevent delirium.'],
      ['drugs', 'Drugs', 'Medications are among the most modifiable precipitants.']
    ],
    cap: '<b>Overview.</b> Delirium is an acute brain failure. Step through the model, then overlay a patient type or intervention. Screen with the CAM below.'
  });
}

const camCard = `<div class="scoregrid"><div class="scorecard" id="cam"><h3>Confusion Assessment Method (CAM) algorithm</h3>
<div class="calcrow"><label for="cam-1">1. Acute onset and fluctuating course</label><select id="cam-1"><option value="1">Present</option><option value="0">Absent</option></select></div>
<div class="calcrow"><label for="cam-2">2. Inattention</label><select id="cam-2"><option value="1">Present</option><option value="0">Absent</option></select></div>
<div class="calcrow"><label for="cam-3">3. Disorganized thinking</label><select id="cam-3"><option value="0">Absent</option><option value="1">Present</option></select></div>
<div class="calcrow"><label for="cam-4">4. Altered level of consciousness</label><select id="cam-4"><option value="1">Present</option><option value="0">Absent</option></select></div>
<div class="score-out"><div class="smallcaps">CAM result</div><div class="score" id="cam-total">-</div><div class="interp" id="cam-interp"></div></div>
<button class="btn-reset" type="button" data-reset="cam">Reset to example</button>
<p class="note">Delirium = features 1 and 2, plus 3 or 4 (Inouye 1990). Test attention formally, for example months of the year backward.</p></div>
<div class="scorecard"><h3>Search for causes</h3><ul class="checklist"><li>Drugs: new, increased, stopped (withdrawal) or interacting.</li><li>Infection, hypoxia, hypercapnia, hypoglycemia, sodium, calcium.</li><li>Urinary retention, constipation, pain, sleep deprivation.</li><li>Stroke, seizure, subdural hematoma when focal signs, falls or anticoagulation.</li><li>Antipsychotics only for severe distress or danger, lowest dose, shortest time.</li></ul></div></div>`;

export const delirium = () => section({
  id: 'geri-delirium', label: 'Section 1', title: 'Delirium in hospitalized older adults',
  t30: [
    'Acute, fluctuating disturbance of attention and awareness; a medical emergency.',
    'Hypoactive delirium is common and missed.',
    'Diagnose with the CAM: acute/fluctuating + inattention + (disorganized thinking or altered consciousness).',
    'Find and treat every precipitant; review drugs first.',
    'Prevention is multicomponent and non-drug; antipsychotics do not treat the cause.'
  ],
  body: '<div class="grid2">' + card('Delirium vs dementia', table(['', 'Delirium', 'Dementia'], [
    ['Onset', 'Hours to days', 'Months to years'], ['Course', 'Fluctuating', 'Slowly progressive'],
    ['Attention', 'Impaired early', 'Preserved until late'], ['Consciousness', 'Altered', 'Normal'], ['Reversible', 'Often', 'Rarely']
  ])) + card('Prevention bundle', ul([
    'Orientation, clocks, family presence, familiar objects.',
    'Glasses and hearing aids in place.',
    'Mobilize early; avoid restraints and unnecessary catheters.',
    'Protect sleep: no overnight vitals unless needed, low light and noise.',
    'Hydration, nutrition, bowel care, pain control without excess sedation.'
  ])) + '</div>' + camCard,
  figs: [delFig()],
  wrong: [
    ['Cholinergic tone', 'Drug-induced delirium', 'Anticholinergic burden', 'Confusion, retention, constipation', 'Deprescribe'],
    ['GABA balance', 'Benzodiazepine or alcohol withdrawal', 'Abrupt stop', 'Tremor, tachycardia, agitation', 'Treat withdrawal'],
    ['Cerebral oxygen', 'Hypoxia, sepsis', 'Systemic inflammation', 'Hypoactive or agitated delirium', 'Treat the cause'],
    ['Bladder emptying', 'Urinary retention', 'Drugs, prostate, constipation', 'Agitation, suprapubic fullness', 'Bladder scan; catheter'],
    ['Reserve', 'Unmasked dementia', 'Low baseline reserve', 'Slow recovery, persistent deficits', 'Follow-up cognitive assessment']
  ],
  boxes: {
    pearl: ['Hypoactive delirium looks like depression or fatigue: test attention.', 'Delirium is linked to higher mortality, institutionalization and later cognitive decline (Inouye 2014).'],
    pit: ['Giving a benzodiazepine for agitation (except alcohol or benzodiazepine withdrawal).', 'Labelling a new confusion "sundowning" without a workup.'],
    hy: ['Ask the family: "Is this how they usually are?" Acute change is the key feature.']
  },
  case: { title: 'Quiet and confused', stem: 'An 84-year-old woman with mild dementia, admitted with pneumonia, is sleepy on day 3, cannot say the months backward, and drifts off mid-sentence. She received diphenhydramine for sleep and has not voided for 10 hours.', qa: [
    ['Diagnosis?', 'Hypoactive delirium: CAM features 1, 2 and 4.'],
    ['Precipitants?', 'Pneumonia, diphenhydramine (anticholinergic, Beers list) and likely urinary retention: bladder scan, stop the antihistamine, sleep hygiene.']
  ] },
  quiz: { title: 'Delirium quiz', qs: [
    { stem: 'CAM requires:', opts: ['1 + 2 + (3 or 4)', 'All four', '3 + 4', '1 + 3'], ans: 'a', exp: 'Inouye 1990.' },
    { stem: 'The most common delirium subtype missed:', opts: ['Hyperactive', 'Hypoactive', 'Mixed', 'Psychotic'], ans: 'b', exp: 'Quiet patients.' },
    { stem: 'Most effective prevention:', opts: ['Haloperidol', 'Melatonin only', 'Multicomponent non-drug bundle', 'Restraints'], ans: 'c', exp: 'Inouye 2014.' },
    { stem: 'Benzodiazepines are appropriate for delirium from:', opts: ['UTI', 'Alcohol withdrawal', 'Hypoxia', 'Retention'], ans: 'b', exp: 'Otherwise worsen it.' },
    { stem: 'Key feature separating delirium from dementia:', opts: ['Memory loss', 'Inattention with acute onset', 'Age', 'Language'], ans: 'b', exp: 'Attention.' }
  ] },
  links: '<a href="../geri/tools.html#geri-tools-del">4AT delirium screen</a> · <a href="../neuro/physiology.html">neurology physiology</a> · <a href="../pharm/anatomy.html">pharmacology: anticholinergic burden map</a>',
  sources: [REF.inouye14, REF.cam, REF.marcantonio]
});

// ======================= 2. Falls and frailty =======================
function fallFig() {
  const P = 'ff', OVK = 'ortho drugs vision vitd';
  let s = '';
  const N = { brain: [70, 60, 'Brain', 'cognition'], sense: [195, 60, 'Senses', 'vision, balance'], bp: [320, 60, 'Blood pressure', 'baroreflex'], musc: [445, 60, 'Muscle, joints', 'strength, gait'], env: [570, 60, 'Environment', 'rugs, lighting'], bone: [540, 190, 'Bone', 'fracture if fall'] };
  for (const [k, [x, y, a, b]] of Object.entries(N)) s += node(x, y, k === 'bone' ? 150 : 116, 46, a, b);
  s += node(260, 190, 220, 50, 'Fall', 'many small deficits add up', 'tis');
  for (const k of ['brain', 'sense', 'bp', 'musc', 'env']) { const x = N[k][0]; s += arr(x, 84, 260 + (x - 320) * 0.25, 164, P, 'k'); }
  s += arr(370, 190, 462, 190, P, 'acid') + text(416, 180, 'hip fracture', 'ss acid');
  s += g({ 'data-s': '2' }, text(320, 250, 'each deficit alone is small; together they cause the fall', 'sl'));
  s += stepBox('1', OVK, 270, 'Ask every older adult about falls: prior falls are the strongest predictor', 'Tinetti 2010: strength, gait, balance and medications follow');
  s += stepBox('2', OVK, 270, 'Most falls are multifactorial: each system adds a little risk', 'Intervening on several factors works better than on one');
  s += stepBox('3', OVK, 270, 'Bone determines the injury: treat osteoporosis after a fragility fracture', 'Hip fracture carries high one-year mortality and loss of independence');
  s += hi('ortho', ...N.bp.slice(0, 2), 116, 46) + sumBox('ortho', 270, 'Orthostatic hypotension: SBP fall ≥ 20 or DBP ≥ 10 within 3 min of standing', 'Review antihypertensives, α-blockers, diuretics; fluids; compression; slow rising');
  s += hi('drugs', ...N.brain.slice(0, 2), 116, 46) + sumBox('drugs', 270, 'Fall-risk drugs: sedatives, antipsychotics, antidepressants, opioids, anticholinergics', 'Deprescribing is one of the most effective single interventions');
  s += hi('vision', ...N.sense.slice(0, 2), 116, 46) + sumBox('vision', 270, 'Vision: cataract surgery reduces falls; avoid multifocal lenses outdoors', 'Neuropathy and vestibular loss: physical therapy and assistive devices');
  s += hi('vitd', ...N.bone.slice(0, 2), 150, 46) + hi('vitd', ...N.musc.slice(0, 2), 116, 46) + sumBox('vitd', 270, 'Exercise with balance training is the core intervention', 'Plus bone health: osteoporosis treatment after fracture; vitamin D when deficient');
  return pfig({
    id: 'pf-falls', prefix: P, title: 'Falls: many small deficits add up', tag: 'Stepwise · risk-factor overlays', w: 640, h: 326,
    label: 'Contributors to falls in older adults',
    desc: 'Boxes for central control, sensory input, blood pressure regulation, muscles and joints, and the environment all feed into a fall, and bone strength determines whether the fall causes a fracture. Overlays highlight orthostatic hypotension, fall-risk medications, vision and sensory loss, and exercise with bone health.',
    svg: s,
    steps: [
      ['Screen', 'Previous falls, strength, gait and balance impairments and medications are the strongest risk factors (Tinetti 2010).'],
      ['Multifactorial', 'Assess and address several factors together.'],
      ['Injury', 'Fracture risk depends on bone strength and how the patient falls.']
    ],
    overlays: [
      ['ortho', 'Orthostasis', 'Measure lying and standing blood pressure.'],
      ['drugs', 'Medications', 'Psychoactive drugs increase fall risk most.'],
      ['vision', 'Senses', 'Correct vision; treat neuropathy and vestibular problems.'],
      ['vitd', 'Exercise and bone', 'Balance and strength training; treat osteoporosis.']
    ],
    cap: '<b>Overview.</b> A fall is a symptom, not a diagnosis. Step through, then overlay a contributor.'
  });
}

export const falls = () => section({
  id: 'geri-falls', label: 'Section 2', title: 'Falls and frailty',
  t30: [
    'Ask every older adult about falls each year.',
    'Assess gait, strength and balance; lying and standing blood pressure; vision; medications.',
    'Exercise with balance training and medication reduction are the most effective interventions.',
    'Frailty (Fried): 3 or more of weight loss, exhaustion, weakness, slow walking, low activity.',
    'After a fragility fracture: treat osteoporosis.'
  ],
  body: '<div class="grid2">' + card('Fried frailty phenotype', table(['Criterion', 'Meaning'], [
    ['Weight loss', 'Unintentional, about 10 lb (4.5 kg) in a year'], ['Exhaustion', 'Self-reported'], ['Weakness', 'Low grip strength'],
    ['Slow walking', 'Slow timed walk'], ['Low activity', 'Low weekly energy expenditure']
  ]) + '<p class="note">Frail: 3 or more; prefrail: 1–2 (Fried 2001).</p>') + card('Bedside fall assessment', ul([
    def('Timed Up and Go', 'Time to rise from a chair, walk 3 m, turn, walk back and sit; longer times indicate higher fall risk.') + ' and gait observation.',
    'Lying and standing blood pressure.',
    'Medication review for psychoactive and hypotensive drugs.',
    'Vision, feet, footwear, neuropathy, cognition.',
    'Home hazards; continence and nighttime toileting.'
  ])) + '</div>',
  figs: [fallFig()],
  wrong: [
    ['Baroreflex', 'Orthostatic hypotension', 'Drugs, autonomic failure, volume loss', 'Dizziness on standing, falls', 'Deprescribe, fluids, compression'],
    ['Muscle mass', 'Sarcopenia and frailty', 'Inactivity, illness, poor intake', 'Weakness, slow gait', 'Resistance exercise, protein'],
    ['Central sedation', 'Drug-related falls', 'Benzodiazepines, Z-drugs, antipsychotics', 'Falls at night', 'Taper and stop'],
    ['Bone strength', 'Hip fracture', 'Osteoporosis', 'Fall then cannot bear weight', 'Surgery; osteoporosis therapy']
  ],
  boxes: {
    pearl: ['A fall can be the presenting sign of acute illness (sepsis, MI, anemia).'],
    pit: ['Ordering a head CT and nothing else after a fall.', 'Stopping anticoagulation reflexively for fall risk without weighing stroke risk.'],
    hy: ['Prior falls predict future falls: one question identifies high-risk patients.']
  },
  case: { title: 'Two falls this winter', stem: 'An 81-year-old man has fallen twice getting up at night. He takes tamsulosin, amlodipine, zolpidem and oxybutynin. Standing BP drops from 142/78 to 112/66 at 3 minutes.', qa: [
    ['Contributors?', 'Orthostatic hypotension (tamsulosin, amlodipine), sedative (zolpidem), anticholinergic (oxybutynin), nocturia.'],
    ['Plan?', 'Taper zolpidem, stop oxybutynin, review antihypertensives, night light and bedside urinal, balance and strength exercise program.']
  ] },
  quiz: { title: 'Falls quiz', qs: [
    { stem: 'Strongest predictor of a future fall:', opts: ['Age', 'Prior fall', 'Sex', 'Height'], ans: 'b', exp: 'Tinetti 2010.' },
    { stem: 'Orthostatic hypotension threshold:', opts: ['SBP fall ≥ 20 or DBP ≥ 10', 'SBP fall ≥ 5', 'HR rise ≥ 10', 'DBP fall ≥ 30'], ans: 'a', exp: 'Within 3 min.' },
    { stem: 'Fried frailty needs how many criteria?', opts: ['1', '2', '3 or more', 'All 5'], ans: 'c', exp: '1–2 is prefrail.' },
    { stem: 'Most effective single intervention class:', opts: ['Hip protectors', 'Exercise with balance training', 'Bed alarms', 'Restraints'], ans: 'b', exp: 'Plus deprescribing.' }
  ] },
  links: '<a href="../geri/tools.html#geri-tools-frail">Clinical Frailty Scale, TUG and sarcopenia tools</a> · <a href="../endo/physiology.html">endocrinology: bone and calcium</a> · <a href="../neuro/physiology.html">neurology: gait</a>',
  sources: [REF.tinetti, REF.fried]
});

// ======================= 3. Prescribing in older adults =======================
function pkFig() {
  const P = 'fp', OVK = 'renal benzo anticho nsaid';
  let s = '';
  const N = { abs: [110, 70, 'Absorption', 'little change'], dist: [330, 70, 'Distribution', 'fat ↑, water ↓, albumin ↓'], liver: [110, 190, 'Liver', 'phase I ↓, flow ↓'], kid: [330, 190, 'Kidney', 'GFR often ↓'], brain: [545, 130, 'Brain', 'more sensitive (PD)'] };
  for (const [k, [x, y, a, b]] of Object.entries(N)) s += node(x, y, k === 'brain' ? 170 : 180, 46, a, b);
  s += arr(200, 70, 238, 70, P, 'k') + arr(330, 94, 330, 166, P, 'k') + arr(290, 94, 170, 166, P, 'k') + arr(420, 90, 458, 118, P, 'k');
  s += g({ 'data-s': '1' }, text(330, 26, 'lipophilic drugs (diazepam) stay longer; water-soluble (lithium, digoxin) peak higher', 'ss'));
  s += g({ 'data-s': '2' }, text(110, 236, 'oxidation slows;', 'ss') + text(110, 249, 'conjugation kept', 'ss'));
  s += g({ 'data-s': '3' }, text(330, 236, 'creatinine looks normal', 'ss acid') + text(330, 249, 'as muscle falls', 'ss acid'));
  s += g({ 'data-s': '4' }, text(545, 172, 'same level, bigger effect', 'ss acid'));
  s += stepBox('1', OVK, 260, 'Body fat rises and water falls: lipophilic drugs accumulate, hydrophilic drugs concentrate', 'Volume of distribution changes the half-life and the peak');
  s += stepBox('2', OVK, 260, 'Hepatic phase I metabolism and liver blood flow decline', 'Prefer drugs cleared by conjugation (lorazepam over diazepam if needed at all)');
  s += stepBox('3', OVK, 260, 'GFR often declines; a normal creatinine can overestimate it in small, frail patients', 'Dose by estimated clearance: DOACs, gabapentinoids, antibiotics');
  s += stepBox('4', OVK, 260, 'Pharmacodynamics: the brain is more sensitive to sedatives and anticholinergics', 'Start low, go slow, and review often');
  s += hi('renal', ...N.kid.slice(0, 2), 180, 46) + sumBox('renal', 260, 'Renally cleared drugs: adjust or avoid at low clearance', 'Nitrofurantoin, DOACs, gabapentin, sulfonylureas (glyburide) per Beers 2023');
  s += hi('benzo', ...N.brain.slice(0, 2), 170, 46) + hi('benzo', ...N.dist.slice(0, 2), 180, 46) + sumBox('benzo', 260, 'Benzodiazepines and Z-drugs: falls, fractures, delirium, accidents', 'Avoid for insomnia and agitation; taper long-term users');
  s += hi('anticho', ...N.brain.slice(0, 2), 170, 46) + sumBox('anticho', 260, 'Strongly anticholinergic drugs: confusion, constipation, retention, falls', 'Diphenhydramine, oxybutynin, tricyclics, paroxetine: choose alternatives');
  s += hi('nsaid', ...N.kid.slice(0, 2), 180, 46) + sumBox('nsaid', 260, 'NSAIDs: GI bleeding, AKI, heart failure, hypertension', 'Avoid chronic use, especially with anticoagulants or CKD');
  return pfig({
    id: 'pf-agepk', prefix: P, title: 'How aging changes drug handling and sensitivity', tag: 'Stepwise · Beers overlays', w: 640, h: 316,
    label: 'Changes in pharmacokinetics and pharmacodynamics with aging',
    desc: 'Boxes for absorption, distribution, liver metabolism, kidney excretion and brain sensitivity, each annotated with the typical change in older adults: more fat and less water, lower albumin, slower phase I metabolism, reduced GFR and greater central nervous system sensitivity. Overlays show renally cleared drugs, benzodiazepines, anticholinergic drugs and NSAIDs from the Beers criteria.',
    svg: s,
    steps: [
      ['Distribution', 'Changes in body composition alter volume of distribution and half-life.'],
      ['Liver', 'Phase I oxidation and hepatic blood flow decline with age.'],
      ['Kidney', 'Declining GFR prolongs renally cleared drugs; creatinine alone can mislead.'],
      ['Brain', 'Greater pharmacodynamic sensitivity to psychoactive drugs.']
    ],
    overlays: [
      ['renal', 'Renal dosing', 'Adjust doses to estimated clearance (Beers 2023).'],
      ['benzo', 'Benzodiazepines', 'Avoid in older adults for most indications.'],
      ['anticho', 'Anticholinergic', 'Strong anticholinergics are on the avoid list.'],
      ['nsaid', 'NSAIDs', 'Avoid chronic use unless alternatives fail and with gastroprotection.']
    ],
    cap: '<b>Overview.</b> The same dose gives a different level, and the same level a different effect. Step through, then overlay a Beers drug class.'
  });
}

export const rx = () => section({
  id: 'geri-rx', label: 'Section 3', title: 'Prescribing and deprescribing in older adults',
  t30: [
    'Aging changes distribution, hepatic and renal clearance, and brain sensitivity.',
    'Start low, go slow; review every drug at every transition.',
    'Beers criteria: avoid strongly anticholinergic drugs, benzodiazepines and Z-drugs, chronic NSAIDs, and others.',
    'Watch prescribing cascades: one drug\'s side effect treated with another drug.',
    'Deprescribe with a plan: one drug at a time, taper when needed, monitor.'
  ],
  body: '<div class="grid2">' + card('Common prescribing cascades', table(['First drug', 'Side effect', 'Second drug added'], [
    ['Calcium-channel blocker', 'Ankle edema', 'Diuretic'],
    ['Cholinesterase inhibitor', 'Urinary incontinence', 'Antimuscarinic'],
    ['NSAID', 'Raised blood pressure', 'Antihypertensive'],
    ['Antipsychotic', 'Parkinsonism', 'Anti-parkinsonian drug'],
    ['Thiazide', 'Gout', 'Allopurinol, colchicine']
  ])) + card('Deprescribing steps', ul([
    'List every drug, including over-the-counter and supplements.',
    'For each: indication, benefit in this patient\'s time frame, harm.',
    'Prioritize drugs with high harm and low benefit (' + def('Beers criteria', 'American Geriatrics Society list of potentially inappropriate medications for adults aged 65 and older, updated in 2023.') + ').',
    'Taper benzodiazepines, antidepressants, β-blockers, PPIs where needed.',
    'Agree goals with the patient; monitor for withdrawal or return of symptoms.'
  ])) + '</div>',
  figs: [pkFig()],
  wrong: [
    ['Drug clearance', 'Accumulation', 'Reduced GFR or phase I metabolism', 'Toxicity at usual doses', 'Dose by clearance'],
    ['CNS sensitivity', 'Delirium, falls', 'Sedatives, anticholinergics', 'Confusion, falls, fractures', 'Deprescribe'],
    ['Renal perfusion', 'AKI', 'NSAID + ACE inhibitor/ARB + diuretic', 'Rising creatinine, hyperkalemia', 'Stop the NSAID'],
    ['Sodium balance', 'Hyponatremia', 'SSRIs, thiazides', 'Confusion, falls', 'Review drugs; check sodium']
  ],
  boxes: {
    pearl: ['A new symptom in an older adult is a drug side effect until proven otherwise.'],
    pit: ['Using serum creatinine alone to dose drugs in a frail, low-muscle-mass patient.'],
    hy: ['Hospital discharge is the best moment to deprescribe: everything is being reviewed anyway.']
  },
  case: { title: 'Twelve medications', stem: 'An 86-year-old woman with mild dementia takes 12 drugs including amitriptyline for sleep, oxybutynin, lorazepam, omeprazole for 8 years without an indication, and ibuprofen for knee pain. She is more confused and constipated.', qa: [
    ['Which drugs first?', 'Anticholinergics (amitriptyline, oxybutynin) and the benzodiazepine: highest harm, likely contributors.'],
    ['How?', 'One at a time with tapers; replace ibuprofen with topical NSAID or acetaminophen; trial PPI step-down; review in 2–4 weeks.']
  ] },
  quiz: { title: 'Prescribing quiz', qs: [
    { stem: 'Lipophilic drugs in older adults:', opts: ['Shorter half-life', 'Longer half-life', 'Unchanged', 'Absorbed less'], ans: 'b', exp: 'Larger fat compartment.' },
    { stem: 'Benzodiazepine least affected by aging if one must be used:', opts: ['Diazepam', 'Lorazepam', 'Chlordiazepoxide', 'Flurazepam'], ans: 'b', exp: 'Conjugated.' },
    { stem: 'Amlodipine edema treated with furosemide is an example of:', opts: ['Drug interaction', 'Prescribing cascade', 'Allergy', 'Tolerance'], ans: 'b', exp: 'Cascade.' },
    { stem: 'Strongly anticholinergic drug on the Beers list:', opts: ['Loratadine', 'Diphenhydramine', 'Acetaminophen', 'Sertraline'], ans: 'b', exp: 'Avoid.' }
  ] },
  links: '<a href="../pharm/anatomy.html">pharmacology body maps</a> · <a href="../renal/physiology.html">nephrology: GFR</a>',
  sources: [REF.beers]
});

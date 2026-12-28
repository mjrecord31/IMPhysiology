// Geriatrics, part B (2026-12): incontinence, nutrition and dysphagia, cognition and capacity, the older surgical patient, immobility and pressure injury.
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF } from './refs.mjs';

const N = (x, y, t, s) => ({ x, y, w: 140, h: 54, t, s });
const C = [16, 176, 336, 496];                         // ring x for columns 1–4
const R = (c, row) => [C[c], row ? 146 : 36, c === 3 ? 144 : 148, 62];  // ring around a node: column 0–3, row 0 top / 1 bottom
const TOP = [[160, 67, 178, 67, 'k'], [320, 67, 338, 67, 'k'], [480, 67, 498, 67, 'k']];

// ======================= 4. Urinary incontinence =======================
function uroFig() {
  return flowFig({
    id: 'pf-uro', P: 'fur', title: 'Continence: four steps that can fail', tag: 'Stepwise · type and drug overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Filling:', 'detrusor relaxed'], '1'), N(180, 40, ['Continence:', 'sphincter closed'], '2'),
      N(340, 40, ['Voiding: M3', 'detrusor squeezes'], '3'), N(500, 40, ['Getting there:', 'mobility, mind'], '4'),
      N(20, 150, ['Urge: detrusor', 'overactivity'], '5'), N(180, 150, ['Stress: weak', 'outlet'], '5'),
      N(340, 150, ['Overflow:', 'retention'], '5'), N(500, 150, ['Functional:', 'can\'t get there'], '5')
    ],
    arrows: [...TOP.map((a, i) => [...a, String(i + 2)]), [90, 94, 90, 148, 'acid', '5'], [250, 94, 250, 148, 'acid', '5'], [410, 94, 410, 148, 'acid', '5'], [570, 94, 570, 148, 'acid', '5']],
    ovs: [
      { k: 'urge', l: 'Urge', cap: 'Sudden urgency with leakage: the detrusor contracts while the bladder fills.', ring: R(0, 1), l1: 'Urge: bladder training and timed voiding first, then a β3 agonist', l2: 'oxybutynin and other strong antimuscarinics are on the Beers list: confusion, constipation, retention' },
      { k: 'stress', l: 'Stress', cap: 'Leakage with cough, sneeze or lifting: the outlet cannot resist abdominal pressure.', ring: R(1, 1), l1: 'Stress: pelvic floor muscle training is first-line', l2: 'pessary or midurethral sling if it persists; check for prolapse (Lukacz 2017)' },
      { k: 'overflow', l: 'Overflow', cap: 'A high post-void residual from obstruction or a weak detrusor; dribbling, frequency.', ring: R(2, 1), l1: 'Overflow: measure the post-void residual (bladder scan) in every new incontinence', l2: 'causes: BPH, anticholinergics, opioids, diabetic neuropathy, constipation; drain a large residual' },
      { k: 'func', l: 'Functional', cap: 'The bladder works, but the person cannot reach or use the toilet in time.', ring: R(3, 1), l1: 'Functional: mobility, dexterity, cognition or a bed rail stands in the way', l2: 'prompted voiding, bedside commode, treat pain, physical therapy; common in hospital and dementia' },
      { k: 'drugs', l: 'Drugs', cap: 'Many common drugs tip a marginal bladder into incontinence or retention.', ring: [R(0, 0), R(2, 0)], l1: 'Diuretics, α-blockers in women and sedatives cause leakage', l2: 'anticholinergics and opioids cause retention; an ACE inhibitor cough worsens stress leakage' }
    ],
    steps: [
      ['Filling', 'Sympathetic β3 tone relaxes the detrusor and the bladder stores urine at low pressure.'],
      ['Continence', 'The urethral sphincter and pelvic floor keep the outlet closed, even during coughing.'],
      ['Voiding', 'When the brain allows it, parasympathetic M3 signals contract the detrusor and the sphincter relaxes.'],
      ['Getting there', 'Continence also needs mobility, dexterity, cognition and an accessible toilet.'],
      ['Failure types', 'Each step has its own failure: urge, stress, overflow and functional incontinence. Mixed types are common.']
    ],
    label: 'Urinary continence steps and the four types of incontinence',
    desc: 'Top row: bladder filling with a relaxed detrusor, a closed sphincter, voiding through M3 detrusor contraction, and getting to the toilet. Bottom row: the failure of each step, urge incontinence from detrusor overactivity, stress incontinence from a weak outlet, overflow from retention, and functional incontinence. Overlays describe each type and the drugs that cause leakage or retention.',
    cap: '<b>Overview.</b> Continence needs a quiet bladder, a closed outlet, effective voiding and a way to the toilet. Step through, then overlay a type or the drugs.'
  });
}

export const uro = () => section({
  id: 'geri-uro', label: 'Section 4', title: 'Urinary incontinence and retention',
  t30: [
    'Common and under-reported: ask directly.',
    'First rule out reversible causes: infection, retention, constipation, drugs, high glucose or calcium, delirium and immobility.',
    'Check a post-void residual: overflow from retention must not be treated with an antimuscarinic.',
    'Behavioural treatment first: bladder training and pelvic floor muscle training.',
    'For urge incontinence in older adults, prefer a β3 agonist to strong antimuscarinics (Beers 2023).'
  ],
  body: '<div class="grid2">' + card('Reversible contributors', ul([
    'Delirium or acute illness; reduced mobility.',
    'Urinary tract infection (symptomatic, not just a positive culture).',
    'Atrophic urethritis and vaginitis.',
    'Drugs: diuretics, sedatives, anticholinergics, opioids, α-blockers.',
    'Polyuria: high glucose, high calcium, fluid overload mobilising at night.',
    'Stool impaction and constipation.'
  ])) + card('Bedside work-up', ul([
    'History: type of leak (urgency, effort, dribbling), bladder diary for 3 days.',
    'Urinalysis; glucose; review the medication list.',
    'Post-void residual by bladder scan.',
    'Examination: prolapse, atrophy, prostate, stool, neurological signs.',
    'Red flags (hematuria, pain, recurrent infection, retention): refer.'
  ])) + '</div>',
  figs: [uroFig()],
  wrong: [
    ['Detrusor relaxes as the bladder fills', 'Urge incontinence', 'Detrusor overactivity, often with aging or stroke', 'Sudden urgency, frequency, nocturia', 'Bladder training; β3 agonist'],
    ['Sphincter resists abdominal pressure', 'Stress incontinence', 'Weak pelvic floor or sphincter', 'Leak with cough, sneeze, lifting', 'Pelvic floor training; pessary or sling'],
    ['Detrusor empties the bladder', 'Overflow incontinence', 'Obstruction or underactive detrusor', 'Dribbling, high residual, suprapubic fullness', 'Stop culprit drugs; catheterize; treat BPH'],
    ['Patient reaches the toilet', 'Functional incontinence', 'Mobility or cognitive limits', 'Leak on the way to the toilet', 'Prompted voiding, commode, rehabilitation'],
    ['Brain inhibits voiding', 'Incontinence in delirium', 'Loss of cortical control', 'New incontinence with confusion', 'Treat the delirium; avoid catheters']
  ],
  boxes: {
    pearl: ['A new indwelling catheter is a tether: it raises infection, delirium and fall risk. Use it only for retention, close monitoring or comfort care.'],
    pit: ['Starting an antimuscarinic for "overactive bladder" in a man with BPH and a large residual can precipitate retention.'],
    hy: ['Treating urge incontinence with oxybutynin while also prescribing donepezil is a classic prescribing cascade and drug–drug clash.']
  },
  case: { title: 'New incontinence after admission', stem: 'An 84-year-old admitted with pneumonia becomes incontinent on day 2. He received diphenhydramine for sleep and oxycodone for pleuritic pain.', qa: [
    ['First test?', 'Bladder scan for the post-void residual: anticholinergic and opioid retention with overflow is likely.'],
    ['Plan?', 'Stop diphenhydramine, minimise opioids, relieve retention, treat constipation and mobilise.']
  ] },
  quiz: { title: 'Incontinence quiz', qs: [
    { stem: 'Leak on coughing in a 70-year-old woman, normal residual:', opts: ['Urge', 'Stress', 'Overflow', 'Functional'], ans: 'b', exp: 'Pelvic floor training first.' },
    { stem: 'Which receptor contracts the detrusor?', opts: ['β3', 'α1', 'M3', 'H1'], ans: 'c', exp: 'Parasympathetic.' },
    { stem: 'Which urge drug is preferred in an older adult with mild cognitive impairment?', opts: ['Oxybutynin', 'Mirabegron', 'Tolterodine', 'Diphenhydramine'], ans: 'b', exp: 'β3 agonist: no anticholinergic burden.' },
    { stem: 'Dribbling with a residual of 650 mL:', opts: ['Overflow', 'Stress', 'Urge', 'Functional'], ans: 'a', exp: 'Drain the bladder and find the cause.' },
    { stem: 'Incontinence only on the way to the toilet after a hip fracture:', opts: ['Urge', 'Functional', 'Overflow', 'Stress'], ans: 'b', exp: 'Commode and rehabilitation.' }
  ] },
  links: '<a href="#geri-rx">prescribing in older adults</a> · <a href="../renal/pharmacology.html">urology drugs (BPH, overactive bladder)</a>',
  sources: [REF.lukacz, REF.beers, REF.grayach]
});

// ======================= 5. Nutrition, sarcopenia and dysphagia =======================
function nutrFig() {
  return flowFig({
    id: 'pf-nutr', P: 'fnu', title: 'Weight loss, sarcopenia and dysphagia', tag: 'Stepwise · screening and treatment overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Anorexia of', 'aging'], '1'), N(180, 40, ['Low protein and', 'energy intake'], '1'),
      N(340, 40, ['Muscle protein', 'breakdown'], '2'), N(500, 40, ['Sarcopenia: low', 'strength, mass'], '2'),
      N(20, 150, ['Dysphagia:', 'stroke, dementia'], '3'), N(180, 150, ['Aspiration of', 'food and saliva'], '3'),
      N(340, 150, ['Pneumonia,', 'dehydration'], '3'), N(500, 150, ['Bed rest, illness,', 'further decline'], '4')
    ],
    arrows: [...TOP.map((a, i) => [...a, i ? '2' : '1']), [570, 94, 570, 148, 'acid', '4'], [160, 177, 178, 177, 'acid', '3'], [320, 177, 338, 177, 'acid', '3'], [480, 177, 498, 177, 'acid', '4']],
    ovs: [
      { k: 'screen', l: 'Screen', cap: 'Screen every older adult routinely with a validated tool (ESPEN 2019).', ring: [R(0, 0), R(1, 0)], l1: 'Screen routinely: unintended weight loss, poor intake, low BMI or a validated tool', l2: 'look for causes: teeth, mouth pain, depression, drugs, swallowing, cost, cancer, thyroid' },
      { k: 'protein', l: 'Protein', cap: 'Enough protein and energy, with exercise, slows muscle loss.', ring: R(2, 0), l1: 'Aim for at least about 1 g protein/kg/day; oral supplements if intake is low (ESPEN)', l2: 'avoid restrictive diets in frail older adults; combine nutrition with resistance exercise' },
      { k: 'sarco', l: 'Sarcopenia', cap: 'EWGSOP2: low strength first, confirmed by low muscle quantity; severe with low performance.', ring: R(3, 0), l1: 'Sarcopenia (EWGSOP2): low grip strength, confirmed by low muscle mass', l2: 'severe if gait speed is also slow; resistance training is the main treatment' },
      { k: 'dysph', l: 'Dysphagia', cap: 'Coughing with meals, wet voice, recurrent pneumonia: screen the swallow.', ring: [R(0, 1), R(1, 1)], l1: 'Dysphagia: bedside screen, then a speech-language pathology swallow study', l2: 'upright posture, texture changes, oral care; review sedating and anticholinergic drugs' },
      { k: 'tube', l: 'Feeding tube', cap: 'In advanced dementia, careful hand feeding is preferred to a feeding tube (AGS 2014).', ring: [R(2, 1), R(3, 1)], l1: 'Advanced dementia: offer careful hand feeding rather than a feeding tube', l2: 'tubes do not prevent aspiration or lengthen life there; restart feeding slowly in the malnourished' }
    ],
    steps: [
      ['Intake', 'Appetite and taste fall with age; illness, depression, poor teeth, drugs and isolation reduce intake further.'],
      ['Muscle', 'Low protein intake and inactivity tip muscle toward breakdown; strength falls faster than mass.'],
      ['Swallowing', 'Stroke, dementia, Parkinson disease and sedating drugs impair swallowing and protect the airway less well.'],
      ['Spiral', 'Illness and bed rest speed muscle loss, which leads to weakness, falls and frailty.']
    ],
    label: 'Weight loss, sarcopenia and dysphagia in older adults',
    desc: 'Top row: anorexia of aging leads to low protein and energy intake, muscle protein breakdown and sarcopenia. Bottom row: dysphagia from stroke or dementia leads to aspiration, pneumonia and dehydration, which join sarcopenia in a spiral of illness, bed rest and decline. Overlays cover screening, protein targets, the EWGSOP2 sarcopenia definition, dysphagia management and feeding tubes in advanced dementia.',
    cap: '<b>Overview.</b> Poor intake and poor swallowing feed the same spiral of weakness and illness. Step through, then overlay a screening or treatment step.'
  });
}

export const nutr = () => section({
  id: 'geri-nutr', label: 'Section 5', title: 'Nutrition, sarcopenia and dysphagia',
  t30: [
    'Unintended weight loss in an older adult is a symptom: find the cause.',
    'Screen for malnutrition routinely; weigh patients.',
    `${def('Sarcopenia', 'Progressive loss of muscle strength, quantity and quality with age; EWGSOP2 defines it by low strength, confirmed by low muscle quantity or quality.')} is defined by low strength first (EWGSOP2).`,
    'Dysphagia drives aspiration pneumonia; screen after stroke and in dementia.',
    'In advanced dementia, careful hand feeding is preferred to feeding tubes; when refeeding the malnourished, check phosphate, potassium and magnesium and give thiamine.'
  ],
  body: '<div class="grid2">' + card('Causes of weight loss to look for', ul([
    'Mouth: dentition, dentures, dry mouth, pain.',
    'Mood and cognition: depression, dementia, isolation.',
    'Drugs: digoxin, metformin, GLP-1 drugs, cholinesterase inhibitors, SSRIs, opioids, polypharmacy.',
    'Disease: cancer, heart failure, COPD, hyperthyroidism, malabsorption.',
    'Social: cost, access to food, ability to shop and cook.'
  ])) + card('Refeeding syndrome', ul([
    'Risk: little intake for days, low BMI, recent weight loss, alcohol use, low baseline potassium, phosphate or magnesium.',
    'Insulin release drives phosphate, potassium and magnesium into cells within days of restarting calories (ASPEN 2020).',
    'Start low and increase slowly; check electrolytes daily at first; give thiamine before and during refeeding.',
    'Danger: arrhythmia, respiratory muscle weakness, heart failure, delirium.'
  ])) + '</div>',
  figs: [nutrFig()],
  wrong: [
    ['Appetite matches needs', 'Anorexia of aging', 'Hormonal and sensory changes, slower gastric emptying', 'Early satiety, gradual weight loss', 'Screen; treat causes; supplements'],
    ['Protein synthesis balances breakdown', 'Sarcopenia', 'Anabolic resistance plus inactivity', 'Weak grip, slow gait, falls', 'Resistance training, adequate protein'],
    ['Airway closes during swallowing', 'Oropharyngeal dysphagia', 'Stroke, dementia, Parkinson disease, sedation', 'Cough or wet voice with meals, pneumonia', 'Swallow assessment; posture; texture'],
    ['Cells hold phosphate and potassium', 'Refeeding syndrome', 'Insulin shifts electrolytes after starvation', 'Low phosphate, arrhythmia, weakness', 'Slow start, electrolytes, thiamine'],
    ['Thirst protects water balance', 'Dehydration', 'Blunted thirst, limited access to water', 'Hypernatremia, delirium, AKI', 'Offer fluids regularly; treat cause']
  ],
  boxes: {
    pearl: ['Grip strength is a quick bedside measure of muscle function and predicts outcomes.'],
    pit: ['Ordering a feeding tube for weight loss in advanced dementia: it does not prevent aspiration and adds restraint and tube complications.'],
    hy: ['A low albumin in an acutely ill patient reflects inflammation more than nutrition; judge nutrition by intake and weight change.']
  },
  case: { title: 'Losing weight after a stroke', stem: 'An 80-year-old has lost 6 kg in 3 months after a left hemispheric stroke. She coughs during meals and had pneumonia last month.', qa: [
    ['Likely mechanism?', 'Oropharyngeal dysphagia with aspiration, plus low intake.'],
    ['Next steps?', 'Speech-language pathology swallow study, posture and texture changes, oral care, dietitian review and protein supplements; check for depression and drug causes.']
  ] },
  quiz: { title: 'Nutrition quiz', qs: [
    { stem: 'The first criterion for sarcopenia in EWGSOP2 is:', opts: ['Low muscle mass on CT', 'Low muscle strength', 'Low BMI', 'Low albumin'], ans: 'b', exp: 'Strength first, then confirm quantity.' },
    { stem: 'On day 2 of refeeding a malnourished patient, which falls most characteristically?', opts: ['Sodium', 'Phosphate', 'Calcium', 'Glucose'], ans: 'b', exp: 'Insulin drives phosphate into cells.' },
    { stem: 'Advanced dementia, eating less, aspiration:', opts: ['PEG tube', 'Careful hand feeding', 'Nasogastric tube', 'TPN'], ans: 'b', exp: 'AGS 2014.' },
    { stem: 'What should be given before restarting feeding in a patient at high refeeding risk?', opts: ['Thiamine', 'Folate only', 'Insulin', 'Bicarbonate'], ans: 'a', exp: 'Prevents Wernicke encephalopathy.' },
    { stem: 'Best treatment for sarcopenia:', opts: ['Bed rest', 'Resistance exercise with adequate protein', 'Testosterone for all', 'Appetite stimulants'], ans: 'b', exp: 'Exercise is the core.' }
  ] },
  links: '<a href="../geri/tools.html#geri-tools-frail">sarcopenia check (grip, chair stands, gait speed)</a> · <a href="#geri-falls">falls and frailty</a> · <a href="../neuro/physiology.html#neuro-stroke">stroke</a> · <a href="../gi/physiology.html">GI physiology</a>',
  sources: [REF.espen, REF.ewgsop2, REF.agstube, REF.refeed]
});

// ======================= 6. Cognitive decline and capacity =======================
function cogFig() {
  return flowFig({
    id: 'pf-cog', P: 'fco', title: 'Cognitive decline and decision-making capacity', tag: 'Stepwise · subtype and capacity overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Normal aging:', 'slower, intact'], '1'), N(180, 40, ['Mild cognitive', 'impairment'], '2'),
      N(340, 40, ['Dementia: daily', 'function lost'], '3'), N(500, 40, ['Advanced: eating,', 'walking, speech'], '3'),
      N(20, 150, ['Understands', 'the information'], '4'), N(180, 150, ['Appreciates it', 'applies to self'], '4'),
      N(340, 150, ['Reasons about', 'the options'], '4'), N(500, 150, ['Communicates', 'a choice'], '4')
    ],
    arrows: [...TOP.map((a, i) => [...a, i === 0 ? '2' : '3']), [160, 177, 178, 177, 'base', '4'], [320, 177, 338, 177, 'base', '4'], [480, 177, 498, 177, 'base', '4']],
    ovs: [
      { k: 'risk', l: 'Risk factors', cap: 'Many dementia risk factors are modifiable across life.', ring: [R(0, 0), R(1, 0)], l1: 'Modifiable risks (Lancet 2024): hearing and vision loss, hypertension, diabetes, LDL', l2: 'also inactivity, smoking, alcohol, depression, isolation, head injury, air pollution, low education' },
      { k: 'revers', l: 'Reversible', cap: 'Before labelling dementia, look for treatable contributors.', ring: [R(1, 0), R(2, 0)], l1: 'Check for contributors: drugs, depression, delirium, B12, thyroid, hearing, sleep apnea', l2: 'imaging when the history or examination suggests stroke, tumour, subdural or hydrocephalus' },
      { k: 'types', l: 'Subtypes', cap: 'The first symptom points to the subtype; mixed disease is common.', ring: R(2, 0), l1: 'Alzheimer: memory first; vascular: stepwise, executive; Lewy body: hallucinations', l2: 'Lewy body: fluctuation, parkinsonism, severe antipsychotic sensitivity; frontotemporal: behaviour' },
      { k: 'cap', l: 'Capacity', cap: 'Capacity is assessed for a specific decision, by the treating clinician.', ring: [R(0, 1), R(1, 1), R(2, 1), R(3, 1)], l1: 'Capacity is decision-specific: understand, appreciate, reason, choose (Appelbaum)', l2: 'dementia or delirium does not remove it automatically; the bar rises with the risk of the decision' },
      { k: 'surr', l: 'Surrogate', cap: 'When capacity is absent, decisions follow the patient\'s known wishes.', ring: R(3, 1), l1: 'No capacity: follow the advance directive, then the legal surrogate under local law', l2: 'surrogates use substituted judgment (what the patient would want), not their own preference' }
    ],
    steps: [
      ['Normal aging', 'Processing speed and recall slow, but daily function and independence are preserved.'],
      ['Mild cognitive impairment', 'Measurable decline beyond age norms, with daily function still largely independent.'],
      ['Dementia', 'Cognitive decline that interferes with independence in daily activities; advanced disease affects eating, walking and speech.'],
      ['Capacity', 'For each decision, can the patient understand, appreciate, reason and communicate a choice?']
    ],
    label: 'Stages of cognitive decline and the four abilities of decision-making capacity',
    desc: 'Top row: normal aging, mild cognitive impairment, dementia with loss of daily function, and advanced dementia. Bottom row: the four abilities of decision-making capacity, understanding, appreciation, reasoning and communicating a choice. Overlays show modifiable risk factors, reversible contributors, dementia subtypes, capacity assessment and surrogate decision-making.',
    cap: '<b>Overview.</b> Function, not test scores, separates MCI from dementia; capacity is judged one decision at a time. Step through, then overlay a topic.'
  });
}

export const cog = () => section({
  id: 'geri-cog', label: 'Section 6', title: 'Cognitive decline, dementia and decision-making capacity',
  t30: [
    'Dementia = cognitive decline that impairs independence in daily activities; MCI does not.',
    'Always exclude delirium, depression and drug effects before diagnosing dementia.',
    'The first symptom points to the subtype: memory (Alzheimer), stepwise executive (vascular), hallucinations and fluctuation (Lewy body), behaviour or language (frontotemporal).',
    'Capacity is specific to a decision: understand, appreciate, reason, choose.',
    'Antipsychotics for behaviour in dementia raise mortality: non-drug approaches first.'
  ],
  body: '<div class="grid2">' + card('Assessing a memory complaint', ul([
    'History from the patient and an informant: onset, course, first symptom, function (ADLs and IADLs).',
    'Brief cognitive test, interpreted with education and language in mind.',
    'Review drugs, alcohol, mood, sleep, hearing and vision.',
    'Labs: B12, thyroid function; others as indicated.',
    'Brain imaging when the course is atypical or there are focal signs.'
  ])) + card('Managing behaviour in dementia', ul([
    'Look for an unmet need: pain, constipation, retention, hunger, boredom, noise.',
    'Routine, light, activity and caregiver support come first.',
    'Antipsychotics only for severe distress or danger, at the lowest dose, with a plan to stop.',
    'Avoid antipsychotics in Lewy body dementia when possible (severe sensitivity reactions).'
  ])) + '</div>',
  figs: [cogFig()],
  wrong: [
    ['Synapses and neurons intact', 'Alzheimer disease', 'Amyloid plaques and tau tangles', 'Gradual memory loss, then language and visuospatial', 'Cholinesterase inhibitor; plan ahead'],
    ['Cerebral blood flow intact', 'Vascular dementia', 'Strokes and small-vessel disease', 'Stepwise decline, slowing, executive problems', 'Vascular risk control'],
    ['Normal α-synuclein handling', 'Lewy body dementia', 'Cortical Lewy bodies', 'Fluctuation, visual hallucinations, parkinsonism', 'Avoid antipsychotics; cholinesterase inhibitor'],
    ['Frontal and temporal networks intact', 'Frontotemporal dementia', 'Tau or TDP-43 pathology', 'Behaviour change or language loss, younger onset', 'Caregiver support; specialist care'],
    ['Patient can weigh a decision', 'Lost capacity for that decision', 'Cannot understand, appreciate, reason or choose', 'Refuses treatment without understanding the risk', 'Treat reversible causes; surrogate']
  ],
  boxes: {
    pearl: ['The person who knows the patient best is the most sensitive "test" for early dementia.'],
    pit: ['Equating a low cognitive test score with lack of capacity, or a psychiatry consult with the only way to assess it.'],
    hy: ['Ask early, while the patient can still decide, who should speak for them and what matters most.']
  },
  case: { title: 'Refusing surgery', stem: 'An 86-year-old with moderate dementia and a hip fracture refuses surgery. She says she "just wants to go home and garden".', qa: [
    ['Is a diagnosis of dementia enough to override her?', 'No. Assess capacity for this decision: does she understand the fracture, appreciate that she will not walk without surgery, reason about options and state a consistent choice?'],
    ['If she lacks capacity?', 'Treat reversible contributors (pain, delirium), then turn to her advance directive or surrogate, who decides on her known values (substituted judgment).']
  ] },
  quiz: { title: 'Cognition quiz', qs: [
    { stem: 'What separates MCI from dementia?', opts: ['Test score cut-off', 'Loss of independence in daily activities', 'Age over 80', 'Imaging'], ans: 'b', exp: 'Function.' },
    { stem: 'Fluctuating attention, visual hallucinations and parkinsonism:', opts: ['Alzheimer', 'Lewy body dementia', 'Vascular dementia', 'Frontotemporal dementia'], ans: 'b', exp: 'Avoid antipsychotics.' },
    { stem: 'Capacity is:', opts: ['Global and permanent', 'Specific to each decision', 'Decided only by a court', 'Lost in all dementia'], ans: 'b', exp: 'Appelbaum.' },
    { stem: 'Which is NOT one of the four capacity abilities?', opts: ['Understanding', 'Appreciation', 'Agreeing with the doctor', 'Expressing a choice'], ans: 'c', exp: 'Patients may refuse.' },
    { stem: 'A surrogate should decide based on:', opts: ['Their own preference', 'What the patient would have wanted', 'The physician\'s view', 'Cost'], ans: 'b', exp: 'Substituted judgment.' }
  ] },
  links: '<a href="../geri/tools.html#geri-tools-cog">FAST, Mini-Cog and AD8 tools</a> · <a href="#geri-delirium">delirium</a> · <a href="../neuro/pharmacology.html">dementia drugs</a> · <a href="pharmacology.html">deprescribing antipsychotics</a>',
  sources: [REF.livingston, REF.appelbaum, REF.grayach]
});

// ======================= 7. The older adult around surgery =======================
function periFig() {
  return flowFig({
    id: 'pf-periop', P: 'fpo', title: 'The older adult around surgery', tag: 'Stepwise · prevention overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Preop: frailty,', 'cognition, goals'], '1'), N(180, 40, ['Medication', 'review'], '1'),
      N(340, 40, ['Surgery and', 'anesthesia stress'], '2'), N(500, 40, ['Postop: pain,', 'sleep, tethers'], '3'),
      N(500, 150, ['Delirium', '(often day 1–3)'], '4'), N(340, 150, ['Complications:', 'pneumonia, falls'], '4'),
      N(180, 150, ['Loss of', 'function'], '4'), N(20, 150, ['Discharge to', 'rehab or home'], '5')
    ],
    arrows: [...TOP.map((a, i) => [...a, i < 1 ? '1' : i === 1 ? '2' : '3']), [570, 94, 570, 148, 'acid', '4'], [500, 177, 482, 177, 'acid', '4'], [340, 177, 322, 177, 'acid', '4'], [180, 177, 162, 177, 'acid', '5']],
    ovs: [
      { k: 'pre', l: 'Preop', cap: 'Frailty predicts complications and loss of independence better than age.', ring: R(0, 0), l1: 'Preop: assess cognition, frailty, function, nutrition, mood and goals (ACS/AGS)', l2: 'discuss realistic outcomes, including recovery time and possible discharge to a facility' },
      { k: 'meds', l: 'Medications', cap: 'Stop or avoid new deliriogenic drugs; plan anticoagulant and diabetes management.', ring: R(1, 0), l1: 'Review every drug: stop Beers drugs, avoid starting new sedatives', l2: 'continue β-blockers and statins already taken; plan anticoagulant and insulin changes' },
      { k: 'del', l: 'Delirium', cap: 'Multicomponent non-drug prevention; treat pain; avoid benzodiazepines (AGS 2015).', ring: R(3, 1), l1: 'Postop delirium: multicomponent non-drug bundle, good pain control, glasses and hearing aids', l2: 'avoid benzodiazepines and other high-risk drugs; antipsychotics only for severe agitation' },
      { k: 'func', l: 'Function', cap: 'About a third of hospitalized patients over 70 leave with new disability (Covinsky 2011).', ring: [R(1, 1), R(2, 1)], l1: 'Walk early and often; remove catheters, lines and restraints as soon as possible', l2: 'about a third of inpatients over 70 develop hospital-associated disability (Covinsky 2011)' },
      { k: 'hip', l: 'Hip fracture', cap: 'Early surgery, co-management, mobilisation and bone health treatment.', ring: R(2, 0), l1: 'Hip fracture: early surgery with geriatric co-management', l2: 'nerve block for pain, mobilize early, prevent delirium, start osteoporosis treatment' }
    ],
    steps: [
      ['Before surgery', 'Assess frailty, cognition, function, nutrition and goals; review medications.'],
      ['The operation', 'Anesthesia, blood loss, fluid shifts and inflammation stress limited reserve.'],
      ['After surgery', 'Pain, opioids, sleep loss, catheters and bed rest add up.'],
      ['Cascade', 'Delirium, pneumonia, falls and immobility feed one another and cause loss of function.'],
      ['Discharge', 'Plan early: rehabilitation, home support, medication reconciliation.']
    ],
    label: 'Perioperative pathway for older adults and the cascade of complications',
    desc: 'Top row: preoperative assessment of frailty, cognition and goals, medication review, surgical and anesthetic stress, and postoperative pain, sleep loss and tethers. Bottom row, right to left: postoperative delirium, complications such as pneumonia and falls, loss of function, and discharge to rehabilitation or home. Overlays cover preoperative assessment, medication review, delirium prevention, preserving function and hip fracture care.',
    cap: '<b>Overview.</b> In older adults, the operation is often the easy part; the cascade afterwards decides the outcome. Step through, then overlay a prevention step.'
  });
}

export const periop = () => section({
  id: 'geri-periop', label: 'Section 7', title: 'The older adult around surgery',
  t30: [
    'Assess cognition, frailty, function, nutrition and goals before surgery, not just the heart.',
    'Frailty predicts complications, discharge to a facility and death better than age.',
    'Postoperative delirium is common and preventable with non-drug measures; avoid benzodiazepines.',
    'Early mobilisation and removing tethers prevent hospital-associated disability.',
    'Hip fracture: early surgery, co-management, pain control without excess sedation, and bone health treatment.'
  ],
  body: '<div class="grid2">' + card('Preoperative checklist (ACS NSQIP/AGS)', ul([
    'Cognition and capacity; history of delirium.',
    'Frailty and functional status; falls.',
    'Nutrition; depression; alcohol and substance use.',
    'Medication review, including Beers drugs and anticoagulants.',
    'Goals of care, advance directive and surrogate; realistic expectations.'
  ])) + card('After surgery', ul([
    'Screen for delirium every shift.',
    'Multimodal pain control: scheduled acetaminophen, regional techniques, lowest effective opioid.',
    'Bowel regimen with opioids; remove urinary catheters early.',
    'Out of bed on day 1 when possible; physical therapy.',
    'Glasses, hearing aids, sleep protection, family presence.'
  ])) + '</div>',
  figs: [periFig()],
  wrong: [
    ['Reserve handles surgical stress', 'Postoperative delirium', 'Low reserve plus insults', 'Inattention, often hypoactive', 'Find causes; non-drug care'],
    ['Cough and mobility clear secretions', 'Postoperative pneumonia', 'Aspiration, atelectasis, immobility', 'Fever, hypoxemia', 'Mobilise, swallow screen, incentive spirometry'],
    ['Walking preserved', 'Hospital-associated disability', 'Bed rest and tethers', 'New ADL dependence', 'Walk early; physical therapy'],
    ['Opioids titrated to pain', 'Opioid toxicity', 'Lower clearance, higher sensitivity', 'Sedation, retention, constipation, delirium', 'Multimodal analgesia; lowest dose'],
    ['Bone strength', 'Fragility fracture', 'Osteoporosis plus a fall', 'Hip fracture after standing-height fall', 'Treat osteoporosis before discharge']
  ],
  boxes: {
    pearl: ['Ask "what matters most?" before surgery: some patients value staying at home over living longer.'],
    pit: ['Undertreating pain in delirium: pain itself causes delirium. Treat it, choosing drugs carefully.'],
    hy: ['After a hip fracture, the fracture is the diagnosis of osteoporosis: start treatment.']
  },
  case: { title: 'Day 2 after hip surgery', stem: 'An 88-year-old is drowsy and inattentive on day 2. She has a urinary catheter, has not been out of bed, and received lorazepam overnight.', qa: [
    ['Diagnosis?', 'Hypoactive postoperative delirium.'],
    ['Plan?', 'Stop lorazepam, remove the catheter, check for retention, constipation, infection and pain, mobilise with physical therapy, use glasses and hearing aids, involve family.']
  ] },
  quiz: { title: 'Perioperative quiz', qs: [
    { stem: 'The best predictor of postoperative complications in an 80-year-old is:', opts: ['Age', 'Frailty', 'Gender', 'Hemoglobin'], ans: 'b', exp: 'Frailty over age.' },
    { stem: 'Which drug class should be avoided for postoperative delirium without alcohol withdrawal?', opts: ['Acetaminophen', 'Benzodiazepines', 'Laxatives', 'Antibiotics'], ans: 'b', exp: 'AGS 2015.' },
    { stem: 'Hospital-associated disability affects about what share of patients over 70?', opts: ['5%', 'One third', 'Two thirds', 'Almost all'], ans: 'b', exp: 'Covinsky 2011.' },
    { stem: 'After hip fracture surgery, what should start before discharge?', opts: ['Osteoporosis treatment', 'Long-term antipsychotic', 'Bed rest for 2 weeks', 'Permanent catheter'], ans: 'a', exp: 'Secondary fracture prevention.' },
    { stem: 'Which preoperative step is unique to the geriatric checklist?', opts: ['ECG', 'Cognitive and frailty assessment', 'Blood type', 'Chest radiograph'], ans: 'b', exp: 'ACS NSQIP/AGS.' }
  ] },
  links: '<a href="#geri-delirium">delirium</a> · <a href="#geri-immob">immobility</a> · <a href="../surg/anatomy.html">surgical anatomy</a>',
  sources: [REF.mohanty, REF.agsdel, REF.covinsky, REF.marcantonio]
});

// ======================= 8. Immobility and pressure injury =======================
function immobFig() {
  return flowFig({
    id: 'pf-immob', P: 'fim', title: 'Immobility and pressure injury', tag: 'Stepwise · prevention and staging overlays', bottom: 236,
    nodes: [
      N(20, 40, ['Bed rest and', 'tethers'], '1'), N(180, 40, ['Muscle loss,', 'deconditioning'], '2'),
      N(340, 40, ['Orthostatic', 'intolerance'], '2'), N(500, 40, ['Falls, lost', 'walking'], '3'),
      N(20, 150, ['Pressure over', 'bony prominence'], '4'), N(180, 150, ['Capillary', 'occlusion'], '4'),
      N(340, 150, ['Ischemia,', 'cell death'], '5'), N(500, 150, ['Pressure', 'injury'], '5')
    ],
    arrows: [...TOP.map((a, i) => [...a, i === 2 ? '3' : '2']), [90, 94, 90, 148, 'acid', '4'], [160, 177, 178, 177, 'acid', '4'], [320, 177, 338, 177, 'acid', '5'], [480, 177, 498, 177, 'acid', '5']],
    ovs: [
      { k: 'bed', l: 'Bed rest', cap: 'Bed rest harms nearly every organ system in older adults.', ring: [R(0, 0), R(1, 0), R(2, 0)], l1: 'Bed rest: muscle loss, orthostatic hypotension, VTE, constipation, delirium', l2: 'get patients up early; physical therapy; avoid unnecessary catheters, lines and restraints' },
      { k: 'shear', l: 'Shear, moisture', cap: 'Shear and moisture lower the pressure that skin can tolerate.', ring: [R(0, 1), R(1, 1)], l1: 'Shear and moisture add to pressure: sliding down the bed, incontinence, sweat', l2: 'sacrum and heels are common sites; also check under devices such as masks and tubes' },
      { k: 'prev', l: 'Prevention', cap: 'Risk assessment, repositioning, support surfaces, skin care and nutrition.', ring: R(0, 1), l1: 'Prevent: assess risk, reposition, pressure-redistributing surface, offload heels', l2: 'manage moisture and incontinence; inspect skin daily; treat malnutrition' },
      { k: 'stage', l: 'Stages', cap: 'NPIAP staging describes the depth of tissue loss (Edsberg 2016).', ring: R(3, 1), l1: 'Stage 1 nonblanchable redness; 2 partial thickness; 3 full-thickness skin loss', l2: '4 exposed bone, tendon or muscle; unstageable when the base is covered; deep tissue injury' }
    ],
    steps: [
      ['Immobility', 'Illness, pain, catheters, lines and restraints keep older patients in bed.'],
      ['Deconditioning', 'Muscle mass and strength fall quickly; blood pressure control on standing weakens.'],
      ['Falls', 'Weakness and orthostatic hypotension lead to falls and loss of walking.'],
      ['Pressure', 'Sustained pressure over bone squeezes capillaries shut.'],
      ['Injury', 'Ischemia kills tissue from the deep layers outward; shear and moisture make it worse.']
    ],
    label: 'Effects of immobility and the development of pressure injury',
    desc: 'Top row: bed rest and tethers lead to muscle loss and deconditioning, orthostatic intolerance, and falls with loss of walking. Bottom row: pressure over a bony prominence occludes capillaries, causing ischemia, cell death and pressure injury. Overlays cover the harms of bed rest, shear and moisture, prevention and NPIAP staging.',
    cap: '<b>Overview.</b> Immobility harms muscle, circulation and skin at the same time. Step through, then overlay a cause, prevention or staging.'
  });
}

export const immob = () => section({
  id: 'geri-immob', label: 'Section 8', title: 'Immobility, deconditioning and pressure injury',
  t30: [
    'Bed rest is a treatment with side effects: weakness, orthostatic hypotension, VTE, constipation, delirium and pressure injury.',
    'Mobilise early; remove tethers (catheters, lines, restraints) as soon as possible.',
    'Pressure injury starts in deep tissue over bone; shear and moisture make it worse.',
    'Prevent with risk assessment, repositioning, support surfaces, heel offloading, skin and moisture care, and nutrition.',
    'Stage with the NPIAP system; do not reverse-stage a healing wound.'
  ],
  body: card('Harms of bed rest, organ by organ', table(['System', 'Effect', 'Prevention'], [
    ['Muscle and bone', 'Rapid loss of strength and mass; bone loss', 'Walk, sit out of bed, physical therapy'],
    ['Circulation', 'Orthostatic intolerance; venous stasis and VTE', 'Gradual sitting up; VTE prophylaxis by risk'],
    ['Lungs', 'Atelectasis, aspiration', 'Upright position, mobilisation'],
    ['Gut and bladder', 'Constipation, retention, incontinence', 'Bowel regimen, remove catheters early'],
    ['Brain', 'Delirium, low mood', 'Orientation, daylight, activity'],
    ['Skin', 'Pressure injury', 'Repositioning, support surfaces, heel offloading']
  ])),
  figs: [immobFig()],
  wrong: [
    ['Muscle maintained by use', 'Deconditioning', 'Bed rest and illness', 'Cannot stand or walk at discharge', 'Early mobility; physical therapy'],
    ['Baroreflex maintains BP on standing', 'Orthostatic hypotension', 'Bed rest, volume loss, drugs', 'Dizziness, falls on standing', 'Gradual sitting; review drugs'],
    ['Capillary flow through skin', 'Pressure injury', 'Sustained pressure, shear, moisture', 'Nonblanchable redness to deep ulcer', 'Offload; support surface; wound care'],
    ['Venous return with muscle pump', 'Venous thromboembolism', 'Stasis', 'Leg swelling, dyspnea', 'Mobilise; prophylaxis by risk'],
    ['Free movement', 'Physical restraint harm', 'Restraints and tethers', 'Agitation, injury, delirium', 'Remove restraints; treat the cause']
  ],
  boxes: {
    pearl: ['Ask the patient to stand and walk before discharge: what the patient can do matters more than what is written in the chart.'],
    pit: ['Treating agitation with restraints: it increases injury and delirium.'],
    hy: ['Heels and sacrum need daily inspection in any patient who cannot reposition themselves.']
  },
  case: { title: 'A red heel', stem: 'A 90-year-old after a stroke has an area of intact, nonblanchable redness on the right heel. He cannot move his leg.', qa: [
    ['Stage?', 'Stage 1 pressure injury (intact skin, nonblanchable erythema).'],
    ['Plan?', 'Offload the heel completely, use a pressure-redistributing surface, reposition, manage moisture, optimise nutrition and inspect daily.']
  ] },
  quiz: { title: 'Immobility quiz', qs: [
    { stem: 'Intact skin with nonblanchable redness:', opts: ['Stage 1', 'Stage 2', 'Stage 3', 'Unstageable'], ans: 'a', exp: 'NPIAP.' },
    { stem: 'Full-thickness loss with exposed bone:', opts: ['Stage 2', 'Stage 3', 'Stage 4', 'Deep tissue injury'], ans: 'c', exp: 'Stage 4.' },
    { stem: 'Which factor besides pressure most promotes sacral injury?', opts: ['Shear from sliding down the bed', 'Cold room', 'High protein diet', 'Walking'], ans: 'a', exp: 'Shear and moisture.' },
    { stem: 'Best way to prevent hospital deconditioning:', opts: ['Strict bed rest', 'Early mobilisation', 'Restraints', 'Indwelling catheter'], ans: 'b', exp: 'Walk early.' },
    { stem: 'A healing stage 3 injury is described as:', opts: ['Stage 2', 'Healing stage 3', 'Stage 1', 'Resolved'], ans: 'b', exp: 'Do not reverse-stage.' }
  ] },
  links: '<a href="../derm/physiology.html#derm-pressure">dermatology: pressure injury</a> · <a href="#geri-falls">falls</a> · <a href="#geri-nutr">nutrition</a>',
  sources: [REF.covinsky, REF.edsberg, REF.espen]
});

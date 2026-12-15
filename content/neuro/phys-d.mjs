// Neurology physiology, part D (2026-12 core additions): acute ischemic stroke; seizures and status epilepticus.
import { section, card, ul, table } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= 6. Acute ischemic stroke =======================
function strokeFig() {
  const P = 'fst';
  const zone = (r, cls, op) => `<circle cx="440" cy="150" r="${r}" class="${cls}" fill-opacity="${op}" stroke-opacity=".6"/>`;
  let extra = '';
  extra += `<path d="M30 150 L250 150" fill="none" style="stroke:var(--c-art)" stroke-width="12" stroke-linecap="round"/>` + text(40, 134, 'MCA', 'sl art', 'start');
  extra += `<path d="M250 150 C290 150 300 110 330 100 M250 150 C290 150 300 190 330 200" fill="none" style="stroke:var(--c-art)" stroke-width="6" stroke-linecap="round"/>`;
  extra += g({ 'data-s': '1' }, `<rect x="140" y="138" width="34" height="24" rx="8" class="acid" fill-opacity=".85"/>` + text(157, 126, 'clot', 'sl acid'));
  extra += g({ 'data-s': '3' }, zone(110, 'horm', 0.16) + text(440, 228, 'penumbra', 'sl') + text(440, 244, 'silent but alive', 'ss'));
  extra += g({ 'data-s': '2' }, zone(46, 'acid', 0.35) + text(440, 154, 'core', 'sl'));
  extra += g({ 'data-s': '4' }, `<path d="M560 40 C540 70 520 80 500 92" fill="none" style="stroke:var(--c-art)" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#${P}-art)"/>` + text(630, 30, 'collaterals (ACA, leptomeningeal)', 'ss', 'end'));
  extra += g({ 'data-s': '5' }, `<path d="M40 176 L240 176" fill="none" style="stroke:var(--c-base)" stroke-width="3" marker-end="url(#${P}-base)"/>` + text(140, 214, 'reperfusion: lysis or thrombectomy', 'ss base'));
  return flowFig({
    id: 'pf-stroke', P, title: 'Ischemic core and penumbra', tag: 'Stepwise · treatment overlays', bottom: 280, extra,
    notes: [
      ['1', 'A clot blocks a cerebral artery; flow beyond it falls', 'the territory supplied shows the deficit (here MCA: face and arm, speech or neglect)'],
      ['2', 'Core: flow too low for cells to survive; dies within minutes', 'already infarcted tissue cannot be rescued'],
      ['3', 'Penumbra: electrically silent but still viable', 'causes the deficit, but can recover if flow returns in time'],
      ['4', 'Collaterals keep the penumbra alive for a variable time', 'good collaterals = slow infarct growth and a wider treatment window'],
      ['5', 'Reperfusion salvages penumbra; benefit falls with every minute', 'imaging selects who still has tissue to save']
    ],
    ovs: [
      { k: 'lysis', l: 'IV lysis', cap: 'Thrombolysis within the guideline time window after last known well; exclude hemorrhage on CT first.', ring: [130, 128, 54, 44], l1: 'IV thrombolysis (alteplase or tenecteplase) dissolves fibrin in the clot', l2: 'within 4.5 h of last known well; exclude hemorrhage on CT; BP below 185/110 first' },
      { k: 'evt', l: 'Thrombectomy', cap: 'Large-vessel occlusion: mechanical thrombectomy, selected by imaging, up to 24 hours in some patients.', ring: [20, 124, 240, 52], l1: 'Large-vessel occlusion (ICA, M1): mechanical thrombectomy', l2: 'CT angiography shows the clot; perfusion or core imaging selects later-window patients' },
      { k: 'bp', l: 'Low BP', cap: 'The penumbra depends on pressure-driven collateral flow; avoid hypotension and over-treatment of blood pressure.', ring: [330, 40, 220, 220], l1: 'Hypotension or aggressive BP lowering: penumbra shrinks into core', l2: 'without reperfusion, permit BP up to 220/120; after lysis keep below 180/105' },
      { k: 'glu', l: 'Glucose, fever', cap: 'Hypoglycemia mimics stroke; hyperglycemia and fever enlarge infarcts.', ring: [394, 104, 92, 92], l1: 'Check glucose first: hypoglycemia mimics stroke', l2: 'hyperglycemia, fever and hypoxia increase injury: treat all three' },
      { k: 'hem', l: 'Hemorrhage', cap: 'Reperfused damaged vessels can bleed: neurological worsening after lysis needs urgent CT.', ring: [394, 104, 92, 92], l1: 'Hemorrhagic transformation: injured vessels bleed when flow returns', l2: 'worse with large core, late treatment, high BP: stop lysis and scan if deficit worsens' }
    ],
    steps: [
      ['Occlusion', 'An embolus or local thrombus blocks the artery.'],
      ['Core', 'Where flow falls below the survival threshold, energy failure and cell death begin within minutes.'],
      ['Penumbra', 'Surrounding tissue has enough flow to survive but not to function.'],
      ['Collaterals', 'Flow from neighbouring territories sustains the penumbra for a time that varies between patients.'],
      ['Reperfusion', 'Restoring flow early saves the penumbra: "time is brain".']
    ],
    label: 'Ischemic core, penumbra and collateral flow after middle cerebral artery occlusion',
    desc: 'A clot in the middle cerebral artery, with a small central ischemic core surrounded by a larger penumbra, collateral flow entering the penumbra and a reperfusion arrow, plus overlays for thrombolysis, thrombectomy, hypotension, glucose and fever, and hemorrhagic transformation.',
    cap: '<b>Overview.</b> Treatment aims to restore flow before the penumbra becomes core. Step through, then choose an overlay.'
  });
}

export const stroke = () => section({
  id: 'neuro-stroke', label: 'Section 6', title: 'Acute ischemic stroke: core, penumbra and reperfusion',
  t30: [
    'Sudden focal deficit = stroke until proven otherwise; record the time last known well.',
    'Check glucose, then non-contrast CT to exclude hemorrhage; CT angiography for a large-vessel occlusion.',
    'Penumbra is alive but silent: reperfusion (IV lysis, thrombectomy) saves it, and benefit falls with time.',
    'Do not drop blood pressure aggressively: collateral flow is pressure-dependent.',
    'Hypoglycemia, seizure with Todd paresis and migraine are the classic mimics.'
  ],
  body: card('Core physiology', ul([
    'The brain has almost no energy stores. When flow stops, ATP-dependent pumps fail, sodium and water enter cells (cytotoxic edema), glutamate is released and calcium-driven cell death follows.',
    'Ischemia is graded. Moderately reduced flow silences neurons (the deficit) before it kills them, which creates the penumbra.',
    'How long the penumbra survives depends on collateral flow, blood pressure, glucose and temperature, so the treatment window differs between patients. Imaging, not the clock alone, decides late treatment.',
    'Mechanisms: large-artery atherosclerosis, cardioembolism (AF), small-vessel (lacunar) disease, other causes (dissection, hypercoagulable states) and cryptogenic.'
  ])) + table(['Step', 'Why', 'Practical point'], [
    ['Last known well', 'Defines the lysis window', 'Wake-up stroke: last known well is when the patient went to sleep'],
    ['Glucose', 'Hypoglycemia mimics stroke', 'Treat it before anything else'],
    ['Non-contrast CT', 'Lysis is contraindicated in hemorrhage', 'Early CT is often normal in ischemia'],
    ['CT angiography', 'Finds large-vessel occlusion', 'Do not wait for creatinine'],
    ['Perfusion or MRI', 'Shows core and penumbra', 'Selects patients for late treatment']
  ]),
  figs: [strokeFig()],
  wrong: [
    ['Constant cerebral flow', 'Large-vessel occlusion', 'Embolus to ICA or M1', 'Cortical signs: aphasia, neglect, gaze deviation', 'Thrombectomy benefits selected patients far beyond 4.5 h'],
    ['Small penetrating arteries patent', 'Lacunar infarct', 'Lipohyalinosis from hypertension and diabetes', 'Pure motor or pure sensory, no cortical signs', 'Normal CT does not exclude it'],
    ['Collaterals supply the penumbra', 'Infarct growth', 'Hypotension, hyperglycemia, fever', 'Worsening deficit', 'Permissive hypertension when not reperfused'],
    ['Intact blood–brain barrier', 'Hemorrhagic transformation', 'Reperfusion of damaged vessels', 'New headache, vomiting, worse deficit after lysis', 'Stop the infusion, CT, check fibrinogen'],
    ['Cytotoxic edema limited', 'Malignant MCA edema', 'Large territory infarct', 'Falling consciousness on days 2–5', 'Early neurosurgical referral for decompression']
  ],
  boxes: {
    pearl: ['Gaze deviation toward the lesion plus aphasia or neglect suggests a large-vessel occlusion: activate thrombectomy pathways.'],
    pit: ['Lowering blood pressure to "normal" in a stroke not being reperfused can extend the infarct.'],
    hy: ['Swallow screen before anything by mouth: aspiration pneumonia is a common preventable complication.']
  },
  case: { title: 'Sudden aphasia', stem: 'A 72-year-old with atrial fibrillation (not anticoagulated) is found with right-sided weakness and aphasia 70 minutes after last being seen well. BP 196/104, glucose 7.2 mmol/L (130 mg/dL). CT shows no hemorrhage; CT angiography shows a left M1 occlusion.', qa: [
    ['Reperfusion plan?', 'IV thrombolysis if no contraindications and BP is brought below 185/110, plus mechanical thrombectomy for the M1 occlusion; one should not delay the other.'],
    ['Likely mechanism and later prevention?', 'Cardioembolism from AF: anticoagulation, timed according to infarct size and bleeding risk.']
  ] },
  quiz: { title: 'Stroke quiz', qs: [
    { stem: 'The ischemic penumbra is tissue that is:', opts: ['Already infarcted', 'Electrically silent but salvageable', 'Normally perfused', 'Hemorrhagic'], ans: 'b', exp: 'It causes the deficit but can recover with reperfusion.' },
    { stem: 'First test in a suspected stroke after airway and breathing:', opts: ['MRI', 'Fingerstick glucose', 'Lumbar puncture', 'Echocardiogram'], ans: 'b', exp: 'Hypoglycemia is a treatable mimic.' },
    { stem: 'Before IV thrombolysis, blood pressure should be below:', opts: ['140/90', '160/100', '185/110', '220/120'], ans: 'c', exp: 'Then keep it below 180/105 for 24 hours.' },
    { stem: 'Pure motor hemiparesis of face, arm and leg with normal speech suggests:', opts: ['MCA cortical stroke', 'Lacunar infarct in the internal capsule', 'Lateral medullary stroke', 'Subarachnoid hemorrhage'], ans: 'b', exp: 'Small-vessel disease.' },
    { stem: 'Why can aggressive BP lowering worsen an untreated ischemic stroke?', opts: ['It raises ICP', 'Penumbral flow depends on perfusion pressure', 'It causes hemorrhage', 'It lowers glucose'], ans: 'b', exp: 'Autoregulation is impaired in ischemic tissue.' }
  ] },
  links: '<a href="#neuro-auto">autoregulation</a>, <a href="#neuro-local">localization</a>, <a href="../cardio/pharmacology.html">anticoagulants</a>',
  sources: [REF.prabhakaran, REF.kleindorfer, TEXTS.adams]
});

// ======================= 7. Seizures and status epilepticus =======================
function seizureFig() {
  const P = 'fsz';
  const X = m => m <= 5 ? 40 + m * 20 : m <= 20 ? 140 + (m - 5) * 160 / 15 : 300 + (m - 20) * 8; // minutes to x (stretched early)
  let extra = '';
  extra += `<line x1="${X(0)}" y1="200" x2="${X(60)}" y2="200" style="stroke:var(--c-mut)" stroke-width="1.5"/>`;
  [0, 5, 20, 40, 60].forEach(m => { extra += `<line x1="${X(m)}" y1="196" x2="${X(m)}" y2="204" style="stroke:var(--c-mut)"/>` + text(X(m), 220, m + ' min', 'ss'); });
  const band = (m0, m1, y, cls, l1, l2, l3, st) => g({ 'data-s': st }, `<rect x="${X(m0) + 2}" y="${y}" width="${X(m1) - X(m0) - 4}" height="60" rx="8" class="${cls}" fill-opacity=".16" stroke-opacity=".7"/>` + text((X(m0) + X(m1)) / 2, y + 20, l1, 'sl') + text((X(m0) + X(m1)) / 2, y + 36, l2, 'ss') + text((X(m0) + X(m1)) / 2, y + 51, l3, 'ss'));
  extra += band(0, 5, 124, 'base', 'Stabilize', 'airway, oxygen,', 'glucose', '1');
  extra += band(5, 20, 58, 'horm', 'Benzodiazepine', 'IM midazolam or', 'IV lorazepam', '2');
  extra += band(20, 40, 124, 'art', 'Second-line IV drug', 'levetiracetam, fosphenytoin', 'or valproate', '3');
  extra += band(40, 60, 58, 'acid', 'Refractory', 'ICU, continuous EEG,', 'anesthetic infusion', '4');
  extra += g({ 'data-s': '5' }, text(X(30), 270, 'Inside the synapse, the longer it lasts: GABA-A receptors are internalized,', 'ss') + text(X(30), 286, 'NMDA receptors move to the surface → benzodiazepines lose effect, excitation grows', 'ss acid'));
  extra += `<path d="M${X(2)} 40 L${X(58)} 40" fill="none" style="stroke:var(--c-acid)" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#${P}-acid)"/>` + text(X(30), 30, 'seizure continues: harder to stop with every minute', 'ss acid');
  return flowFig({
    id: 'pf-seizure', P, title: 'Status epilepticus: the treatment clock', tag: 'Stepwise · cause overlays', bottom: 304, extra,
    ovs: [
      { k: 'late', l: 'Late benzo', cap: 'Delayed or under-dosed benzodiazepine is the commonest reason status becomes refractory.', ring: [X(5), 56, X(20) - X(5), 64], l1: 'Late or too-small benzodiazepine dose: receptors already internalized', l2: 'give a full dose early (IM midazolam works without IV access); do not wait for a second seizure' },
      { k: 'ncse', l: 'Nonconvulsive', cap: 'Persistent coma after convulsions stop may be ongoing electrical seizures.', ring: [X(20), 50, X(60) - X(20), 130], l1: 'Nonconvulsive status: coma or confusion without visible convulsions', l2: 'suspect when a patient does not wake after a seizure; confirm with EEG' },
      { k: 'na', l: 'Low sodium', cap: 'Severe hyponatremia with seizures: hypertonic saline treats the cause.', ring: [X(0), 122, X(5) - X(0), 64], l1: 'Hyponatremic seizure: brain swelling from low plasma tonicity', l2: 'hypertonic saline bolus raises sodium by a few mmol/L and stops the seizure' },
      { k: 'eclampsia', l: 'Eclampsia', cap: 'Seizures in pregnancy after 20 weeks or postpartum: magnesium sulfate, BP control and delivery.', ring: [X(0), 122, X(5) - X(0), 64], l1: 'Eclampsia: magnesium sulfate is the anticonvulsant of choice', l2: 'also control BP and plan delivery; check for HELLP' },
      { k: 'etoh', l: 'Alcohol, thiamine', cap: 'Give thiamine before or with glucose in malnourished or alcohol-using patients.', ring: [X(0), 122, X(5) - X(0), 64], l1: 'Alcohol withdrawal seizures: benzodiazepines; thiamine with glucose', l2: 'phenytoin does not prevent withdrawal seizures' }
    ],
    steps: [
      ['0–5 min', 'Airway, oxygen, glucose (thiamine first if at risk), IV access, time the seizure.'],
      ['5–20 min', 'A seizure lasting 5 minutes or longer is status: give a full-dose benzodiazepine.'],
      ['20–40 min', 'If seizures continue, give a second-line IV antiseizure drug; ESETT found the three options similarly effective.'],
      ['40–60 min', 'Refractory status: ICU, continuous EEG and an anesthetic infusion.'],
      ['Why time matters', 'Receptor trafficking makes prolonged seizures self-sustaining and drug-resistant.']
    ],
    label: 'Status epilepticus treatment timeline from 0 to 60 minutes',
    desc: 'A timeline from 0 to 60 minutes with phases for stabilization, benzodiazepine, second-line intravenous antiseizure drug and refractory status, a note on GABA-A receptor internalization and NMDA receptor upregulation, and overlays for delayed benzodiazepine, nonconvulsive status, hyponatremia, eclampsia and alcohol withdrawal.',
    cap: '<b>Overview.</b> Status epilepticus gets harder to stop the longer it runs. Step through the clock, then pick a cause.'
  });
}

export const seizure = () => section({
  id: 'neuro-seizure', label: 'Section 7', title: 'Seizures and status epilepticus',
  t30: [
    'A seizure is hypersynchronous neuronal firing when excitation (glutamate) beats inhibition (GABA).',
    'Status epilepticus: seizure for 5 minutes or more, or repeated seizures without recovery in between.',
    'Benzodiazepine first, early and in full dose; then a second-line IV drug (levetiracetam, fosphenytoin or valproate).',
    'Always check glucose and sodium; look for a provoking cause (withdrawal, drugs, infection, stroke).',
    'A patient who does not wake after a seizure may be in nonconvulsive status: get an EEG.'
  ],
  body: card('Core physiology', ul([
    'Neurons balance excitatory glutamate (AMPA and NMDA receptors) against inhibitory GABA (GABA-A chloride channels). Seizures start when a population fires together and inhibition fails to contain it.',
    'Focal seizures start in one network and may spread to both hemispheres (focal to bilateral tonic–clonic). Generalized seizures involve both hemispheres from the onset.',
    'During prolonged seizures GABA-A receptors are taken into the cell and NMDA receptors move to the surface. This is why benzodiazepines work less well with time and seizures become self-sustaining.',
    'Systemic effects of convulsive status: lactic acidosis (usually clears quickly), hyperthermia, rhabdomyolysis, aspiration, neurogenic pulmonary edema and, if prolonged, neuronal injury.'
  ])) + table(['Provoked cause', 'Clue', 'Treat'], [
    ['Hypoglycemia', 'Diabetes, insulin, alcohol', 'Glucose (with thiamine if at risk)'],
    ['Hyponatremia', 'Sodium usually below 120 mmol/L, acute', 'Hypertonic saline bolus'],
    ['Alcohol or benzodiazepine withdrawal', '6–48 h after the last drink', 'Benzodiazepine'],
    ['Drug toxicity', 'Bupropion, tramadol, isoniazid, cefepime in kidney failure', 'Stop the drug; seek toxicology advice'],
    ['CNS infection or stroke', 'Fever, focal signs', 'Imaging, LP when safe, treat cause']
  ]),
  figs: [seizureFig()],
  wrong: [
    ['GABA inhibition contains firing', 'Benzodiazepine-resistant status', 'GABA-A receptor internalization', 'Seizures continue despite a benzodiazepine', 'Treat early and in full dose'],
    ['Consciousness returns after a seizure', 'Nonconvulsive status', 'Ongoing electrical seizures', 'Prolonged confusion or coma', 'EEG in unexplained altered mental status'],
    ['Normal plasma tonicity', 'Hyponatremic seizure', 'Cerebral edema', 'Seizure with sodium below about 120', 'Hypertonic saline, not antiseizure drugs alone'],
    ['Muscle metabolism matched to supply', 'Rhabdomyolysis, lactic acidosis', 'Sustained convulsion', 'High CK, low pH, high lactate', 'Lactate falls within hours once seizures stop'],
    ['Normal cardiac conduction', 'Fosphenytoin toxicity', 'Sodium channel block', 'Hypotension, bradycardia, arrhythmia', 'Monitor ECG and BP during infusion']
  ],
  boxes: {
    pearl: ['IM midazolam is as effective as IV lorazepam before hospital and needs no IV line.'],
    pit: ['Calling prolonged post-ictal unresponsiveness "post-ictal" without an EEG: nonconvulsive status is missed.'],
    hy: ['After a first unprovoked seizure: neuroimaging, EEG, driving advice and safety counselling.']
  },
  case: { title: 'Seizure that does not stop', stem: 'A 45-year-old with alcohol use disorder has a generalized tonic–clonic seizure that has lasted 8 minutes. Fingerstick glucose is 3.0 mmol/L (54 mg/dL). No IV access.', qa: [
    ['First steps?', 'IM midazolam for status; thiamine then glucose (IM thiamine or IV once access is obtained); oxygen and recovery position.'],
    ['Seizures continue at 25 minutes despite a second benzodiazepine dose. Next?', 'A second-line IV antiseizure drug (levetiracetam, fosphenytoin or valproate), prepare for refractory status (ICU, EEG), and look for withdrawal, trauma and infection.']
  ] },
  quiz: { title: 'Seizure quiz', qs: [
    { stem: 'Operational definition of status epilepticus:', opts: ['Seizure ≥1 min', 'Seizure ≥5 min or no recovery between seizures', 'Two seizures in a day', 'Seizure with fever'], ans: 'b', exp: 'Treat at 5 minutes.' },
    { stem: 'Why do benzodiazepines fail more often in prolonged seizures?', opts: ['Liver metabolism increases', 'GABA-A receptors are internalized', 'Kidneys excrete them', 'Blood–brain barrier closes'], ans: 'b', exp: 'Fewer receptors at the synapse.' },
    { stem: 'In ESETT, levetiracetam, fosphenytoin and valproate were:', opts: ['Levetiracetam best', 'Valproate worst', 'Similarly effective', 'All ineffective'], ans: 'c', exp: 'About half of patients responded to each.' },
    { stem: 'Seizure at 34 weeks of pregnancy with BP 170/110. Drug of choice:', opts: ['Phenytoin', 'Magnesium sulfate', 'Valproate', 'Levetiracetam'], ans: 'b', exp: 'Eclampsia.' },
    { stem: 'Unresponsive for 2 hours after a convulsion stopped. Next test:', opts: ['Repeat CK', 'EEG', 'Echocardiogram', 'Chest radiograph'], ans: 'b', exp: 'Exclude nonconvulsive status.' }
  ] },
  links: '<a href="#neuro-auto">autoregulation and ICP</a>, <a href="../neuro/pharmacology.html">antiseizure drugs</a>, <a href="../lytes/tools.html">sodium tools</a>',
  sources: [REF.glauser, REF.esett, TEXTS.adams]
});

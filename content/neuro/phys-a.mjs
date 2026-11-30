// Neurology physiology, part A: autoregulation and ICP (two figures), CSF production and flow.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, text, g, path, box, axes } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

export const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;
const dash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" style="stroke:var(--c-mut);fill:none" stroke-dasharray="4 4"/>`;

// ======================= 1a. Autoregulation =======================
function autoFig() {
  const P = 'fa', OVK = 'htn tbi hypercap hypervent';
  const fx = scale(0, 200, 90, 600), fy = scale(0, 100, 330, 40);
  const curve = (lo, hi, plateau = 50) => smooth([[fx(0), fy(0)], [fx(lo * 0.6), fy(plateau * 0.6)], [fx(lo), fy(plateau)], [fx(hi), fy(plateau)], [fx(Math.min(hi + 25, 190)), fy(plateau * 1.5)], [fx(200), fy(Math.max(95, plateau * 1.6))]], 0.25);
  let s = axes({ x0: 90, x1: 600, y0: 40, y1: 330, xt: [0, 50, 100, 150, 200], yt: [25, 75, 100], fx, fy, xl: 'Cerebral perfusion pressure (mmHg)', yl: 'CBF (relative)' });
  s += g({ 'data-s': '1 2 3', 'data-ovhide': OVK }, path(curve(50, 150), 'ln art', ' stroke-width="3"'));
  s += g({ 'data-s': '1' }, dash(fx(50), fy(0), fx(50), fy(50)) + dash(fx(150), fy(0), fx(150), fy(50)) + text(fx(100), fy(56), 'plateau: CBF held constant', 'sl art'));
  s += g({ 'data-s': '2' }, text(fx(42), fy(10), 'ischemia', 'ss acid', 'start'));
  s += g({ 'data-s': '3' }, text(fx(165), fy(92), 'breakthrough:', 'ss acid', 'end') + text(fx(165), fy(85), 'edema, PRES', 'ss acid', 'end'));
  s += stepBox('4', OVK, 380, 'CPP = MAP − ICP', 'when ICP rises, MAP must rise to keep CPP (Cushing response: hypertension, bradycardia, irregular breathing)');
  s += stepBox('5', OVK, 380, 'PaCO₂ is the strongest physiological regulator: CO₂ dilates cerebral arterioles', 'hyperventilation lowers CBF and ICP quickly but risks ischemia; effect fades over hours');
  const ov = (k, d, lbl, x, y) => g({ 'data-ov': k }, path(curve(50, 150), 'ln art', ' stroke-width="2" opacity=".35"') + path(d, 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(x), fy(y), lbl, 'sl acid', 'start'));
  s += ov('htn', curve(80, 165), 'right shift', 110, 40);
  s += sumBox('htn', 380, 'Chronic hypertension shifts the plateau to the right', 'lowering BP rapidly to "normal" values can cause hypoperfusion (watershed ischemia)');
  s += ov('tbi', smooth([[fx(0), fy(0)], [fx(200), fy(95)]], 0), 'pressure-passive', 30, 70);
  s += sumBox('tbi', 380, 'Injured brain (TBI, SAH, stroke penumbra): autoregulation impaired', 'CBF follows pressure: hypotension → ischemia, hypertension → hyperemia and edema');
  s += ov('hypercap', curve(50, 150, 75), 'CO₂ ↑: CBF ↑', 60, 82);
  s += sumBox('hypercap', 380, 'Hypercapnia: vasodilation raises CBF and cerebral blood volume', 'raises ICP; avoid hypoventilation in raised ICP');
  s += ov('hypervent', curve(50, 150, 32), 'CO₂ ↓: CBF ↓', 60, 22);
  s += sumBox('hypervent', 380, 'Hyperventilation: vasoconstriction lowers CBF and ICP', 'a temporizing bridge for herniation, not prolonged prophylaxis (BTF 4th edition)');
  return pfig({
    id: 'pf-auto', prefix: P, title: 'Cerebral autoregulation', tag: 'Stepwise · overlays', w: 640, h: 436,
    label: 'Cerebral blood flow against perfusion pressure', desc: 'Cerebral blood flow stays constant over a plateau of perfusion pressure, falling below it (ischemia) and rising above it (breakthrough edema), with overlays for chronic hypertension shifting the curve right, injured brain becoming pressure-passive, and hypercapnia and hyperventilation raising or lowering flow.',
    svg: s,
    steps: [
      ['The plateau', 'Arterioles constrict when pressure rises and dilate when it falls, holding CBF steady across a range of perfusion pressures (roughly 50–150 mmHg in healthy adults; varies between individuals).'],
      ['Below the plateau', 'Maximal dilation: flow falls with pressure and oxygen extraction rises until it cannot compensate: ischemia.'],
      ['Above the plateau', 'Forced dilation: hyperperfusion, edema and posterior reversible encephalopathy (PRES).'],
      ['CPP', 'Perfusion pressure is MAP minus ICP, so raised ICP threatens perfusion.'],
      ['CO₂', 'CBF changes steeply with PaCO₂ within the physiological range.']
    ],
    overlays: [
      ['htn', 'Chronic HTN', 'Why hypertensive emergencies are lowered gradually (except specific situations such as aortic dissection).'],
      ['tbi', 'Injured brain', 'Avoid both hypotension and surges; targets for CPP come from TBI guidelines.'],
      ['hypercap', 'Hypercapnia', 'Sedation-related hypoventilation can precipitate herniation in patients with mass lesions.'],
      ['hypervent', 'Hyperventilation', 'Short-term rescue while definitive treatment (osmotherapy, surgery) is arranged.']
    ],
    cap: '<b>Overview.</b> The brain defends its blood flow across a range of pressures. Step along the curve, then overlay a condition.'
  });
}

// ======================= 1b. Monro–Kellie =======================
function mkFig() {
  const P = 'fm', OVK = 'mass osmo drain vent';
  const fx = scale(0, 100, 90, 600), fy = scale(0, 60, 330, 40);
  const pv = v => 8 + 0.4 * Math.exp(v / 20);
  const curve = smooth(Array.from({ length: 41 }, (_, i) => { const v = i * 2.4; return [fx(v), fy(pv(v))]; }), 0.3);
  let s = axes({ x0: 90, x1: 600, y0: 40, y1: 330, xt: [], yt: [10, 20, 40, 60], fx, fy, xl: 'Added intracranial volume', yl: 'ICP (mmHg)' });
  s += g({ 'data-s': '1 2 3 4 5', 'data-ovhide': OVK }, path(curve, 'ln art', ' stroke-width="3"'));
  s += g({ 'data-s': '1' }, box(120, 60, 200, 46, ['Skull is a rigid box:', 'brain ≈ 80%, blood, CSF'], 'box', 'ss'));
  s += g({ 'data-s': '2' }, text(fx(22), fy(28), 'compensation: CSF and venous', 'ss', 'start') + text(fx(22), fy(24), 'blood leave the skull', 'ss', 'start'));
  s += g({ 'data-s': '3' }, text(fx(80), fy(46), 'decompensation:', 'sl acid', 'end') + text(fx(80), fy(42), 'small volume → big ICP rise', 'ss acid', 'end'));
  s += g({ 'data-s': '4' }, box(120, 112, 200, 46, ['ICP waveform: P2 > P1', '= poor compliance'], 'box', 'ss'));
  s += stepBox('5', OVK, 380, 'Treat when ICP stays raised: BTF 4th edition suggests a threshold around 22 mmHg', 'with CPP targets of about 60–70 mmHg') + '<!-- VERIFY: BTF 4th ed ICP threshold 22 mmHg and CPP 60–70 mmHg wording (VERIFY.md #78) -->';
  s += sumBox('mass', 380, 'Mass lesion or edema adds volume', 'tumor, hematoma, abscess, cytotoxic and vasogenic edema push the patient up the curve');
  s += g({ 'data-ov': 'mass' }, path(curve, 'ln art', ' stroke-width="3"') + `<circle cx="${fx(78)}" cy="${fy(pv(78))}" r="10" class="ovfill"/>`);
  s += sumBox('osmo', 380, 'Osmotherapy (mannitol, hypertonic saline) draws water from brain', 'moves the patient back down the curve; needs an intact blood–brain barrier');
  s += g({ 'data-ov': 'osmo' }, path(curve, 'ln art', ' stroke-width="3"') + `<path d="M${fx(80)} ${fy(pv(80))} L${fx(55)} ${fy(pv(55))}" style="stroke:var(--c-acid)" stroke-width="3" marker-end="url(#${P}-acid)"/>`);
  s += sumBox('drain', 380, 'CSF drainage (EVD) removes volume directly', 'also measures ICP; see the EVD view in the anatomy explorer');
  s += g({ 'data-ov': 'drain' }, path(curve, 'ln art', ' stroke-width="3"') + `<path d="M${fx(84)} ${fy(pv(84))} L${fx(60)} ${fy(pv(60))}" style="stroke:var(--c-acid)" stroke-width="3" marker-end="url(#${P}-acid)"/>`);
  s += sumBox('vent', 380, 'Head of bed 30°, neck neutral, avoid tight ET-tube ties', 'better venous drainage reduces cerebral blood volume');
  s += g({ 'data-ov': 'vent' }, path(curve, 'ln art', ' stroke-width="3"'));
  return pfig({
    id: 'pf-mk', prefix: P, title: 'Monro–Kellie doctrine and intracranial compliance', tag: 'Stepwise · treatment overlays', w: 640, h: 436,
    label: 'Intracranial pressure–volume curve', desc: 'An exponential pressure–volume curve: added intracranial volume barely raises ICP while CSF and venous blood can be displaced, then small additions cause large rises, with notes on skull contents and the ICP waveform, and overlays for mass lesions, osmotherapy, CSF drainage and positioning.',
    svg: s,
    steps: [
      ['Fixed volume', 'Brain, blood and CSF share a rigid skull: one compartment can grow only if another shrinks.'],
      ['Compensation', 'CSF moves into the spinal sac and venous blood leaves: ICP barely changes early.'],
      ['Decompensation', 'Once buffers are used up, each extra mL raises ICP steeply; herniation follows.'],
      ['Waveform', 'With poor compliance the second peak (P2) of the ICP pulse exceeds the first (P1).'],
      ['Treatment thresholds', 'Guidelines set ICP and CPP targets for severe TBI (Carney 2017).']
    ],
    overlays: [
      ['mass', 'Mass/edema', 'The same added volume matters more in a patient already high on the curve.'],
      ['osmo', 'Osmotherapy', 'Hypertonic saline raises serum sodium; mannitol causes diuresis (watch volume and osmolar gap).'],
      ['drain', 'CSF drainage', 'Effective when hydrocephalus contributes.'],
      ['vent', 'Positioning', 'Cheap and immediate.']
    ],
    cap: '<b>Overview.</b> The pressure–volume curve explains why patients deteriorate suddenly. Step through, then overlay a treatment.'
  });
}

export const auto = () => section({
  id: 'neuro-auto', label: 'Section 1', title: 'Cerebral autoregulation, CPP and intracranial pressure',
  t30: [
    'CBF is held constant over a plateau of perfusion pressure; chronic hypertension shifts it right.',
    'CPP = MAP − ICP.',
    'Monro–Kellie: brain, blood and CSF share a rigid skull; compensation ends abruptly.',
    'PaCO₂ is a powerful regulator: hyperventilation is a short-term bridge only.',
    'Cushing response (hypertension, bradycardia, irregular breathing) means herniation risk.'
  ],
  body: '<div class="grid2">' + card('Bedside ICP measures', ul([
    'Head of bed 30°, neck neutral, treat fever, pain, agitation and seizures.',
    'Avoid hypotension, hypoxia, hypercapnia and hyponatremia.',
    'Osmotherapy: hypertonic saline or mannitol.',
    'CSF drainage (EVD) when hydrocephalus contributes.',
    'Decompressive craniectomy in selected patients (see anatomy explorer).'
  ]) + '<p class="note">Severe TBI targets: BTF 4th edition (Carney 2017); thresholds summarized here should be checked against the full guideline.</p>') +
    card('Why "lower the BP" can harm', ul([
    'Chronically hypertensive patients autoregulate at higher pressures.',
    'In acute ischemic stroke, the penumbra is pressure-passive; BP is managed to specific targets around reperfusion therapy.',
    'In intracerebral hemorrhage, early moderate BP lowering limits hematoma growth but avoids hypoperfusion.',
    def('PRES', 'Posterior reversible encephalopathy syndrome: vasogenic edema, usually posterior, from failed autoregulation (severe hypertension, eclampsia, calcineurin inhibitors).') + ' reflects breakthrough above the plateau.'
  ])) + '</div>',
  figs: [autoFig(), mkFig()],
  wrong: [
    ['Plateau intact', 'Hypertensive emergency with PRES', 'Breakthrough hyperperfusion', 'Headache, seizures, visual loss', 'Controlled BP lowering'],
    ['Compliance reserve', 'Rising ICP from mass/edema', 'Exhausted buffers', 'Headache, vomiting, falling GCS', 'Osmotherapy, surgery'],
    ['Normal PaCO₂', 'Hypoventilation in raised ICP', 'Vasodilation', 'Sudden deterioration after sedation', 'Control ventilation'],
    ['Autoregulation intact', 'TBI/SAH', 'Pressure-passive vessels', 'Secondary ischemia with hypotension', 'Avoid hypotension']
  ],
  boxes: {
    pearl: ['A single episode of hypotension worsens outcome after severe TBI.'],
    pit: ['Prolonged hyperventilation for "prophylaxis" causes ischemia.'],
    hy: ['A new blown pupil with hypertension and bradycardia: herniation, call neurosurgery and give osmotherapy now.']
  },
  case: { title: 'Deterioration after sedation', stem: 'A patient with a large cerebellar hemorrhage becomes unresponsive after IV opioids. PaCO₂ 62 mmHg; BP 190/100, HR 48.', qa: [
    ['Mechanism?', 'Hypercapnia dilated cerebral vessels, adding blood volume to a skull with no compliance: ICP rose sharply (Cushing response).'],
    ['Physiological fixes?', 'Restore ventilation, osmotherapy, CSF drainage or surgical decompression.']
  ] },
  quiz: { title: 'Autoregulation and ICP quiz', qs: [
    { stem: 'CPP is:', opts: ['MAP + ICP', 'MAP − ICP', 'SBP − ICP', 'ICP − CVP'], ans: 'b', exp: 'Mean arterial pressure minus ICP.' },
    { stem: 'Chronic hypertension shifts the autoregulation curve:', opts: ['Left', 'Right', 'Up', 'Not at all'], ans: 'b', exp: 'Higher pressures are needed for the same flow.' },
    { stem: 'Hyperventilation lowers ICP by:', opts: ['Reducing CSF production', 'Cerebral vasoconstriction', 'Osmotic shifts', 'Raising MAP'], ans: 'b', exp: 'Lower PaCO₂ constricts arterioles.' },
    { stem: 'Late on the pressure–volume curve, a small added volume causes:', opts: ['No change', 'A large ICP rise', 'A fall in ICP', 'Only CSF shift'], ans: 'b', exp: 'Compliance is exhausted.' },
    { stem: 'Cushing response consists of:', opts: ['Hypotension, tachycardia', 'Hypertension, bradycardia, irregular respiration', 'Fever, tachycardia', 'Hypoglycemia'], ans: 'b', exp: 'A sign of raised ICP and brainstem compression.' }
  ] },
  sources: [REF.carney, TEXTS.guyton, TEXTS.adams]
});

// ======================= 2. CSF =======================
function csfFig() {
  const P = 'fc', OVK = 'obst comm nph iih';
  let s = '';
  s += `<path d="M120 230 C110 120 210 40 340 40 C470 40 560 110 560 220 C560 300 500 340 440 344 L240 344 C170 340 126 300 120 230 Z" class="tis" fill-opacity=".5"/>`;
  s += `<path d="M150 70 C240 24 440 24 530 70" fill="none" style="stroke:var(--c-vein)" stroke-width="10"/>` + text(340, 22, 'Superior sagittal sinus', 'ss');
  s += g({ 'data-s': '1' }, `<path d="M220 150 C250 110 360 104 420 130 C440 150 420 176 380 178 C330 180 290 200 270 220 C250 240 220 230 214 200 C210 180 212 164 220 150 Z" class="base" fill-opacity=".35"/>` + `<path d="M260 160 C290 150 330 150 360 160" fill="none" style="stroke:var(--c-horm)" stroke-width="4" stroke-dasharray="3 3"/>` + text(312, 140, 'lateral ventricle + choroid plexus', 'ss'));
  s += g({ 'data-s': '2' }, `<circle cx="300" cy="196" r="6" class="base"/>` + text(286, 214, 'foramen of Monro', 'ss', 'end') + `<path d="M300 200 L310 250" style="stroke:var(--c-base)" stroke-width="10"/>` + text(322, 240, '3rd ventricle', 'ss', 'start'));
  s += g({ 'data-s': '3' }, `<path d="M312 254 C320 270 330 280 344 286" fill="none" style="stroke:var(--c-base)" stroke-width="4"/>` + text(356, 270, 'aqueduct', 'ss', 'start') + `<path d="M344 286 L370 310 L340 316 Z" class="base" fill-opacity=".5"/>` + text(380, 318, '4th ventricle', 'ss', 'start'));
  s += g({ 'data-s': '4' }, arr(352, 322, 352, 352, P, 'base') + text(364, 358, 'foramina → subarachnoid space', 'ss', 'start') + `<path d="M340 344 L340 386" style="stroke:var(--c-base)" stroke-width="16" stroke-opacity=".35"/>` + text(328, 382, 'spinal sac', 'ss', 'end'));
  s += g({ 'data-s': '5' }, [210, 260, 420, 470].map(x => `<circle cx="${x}" cy="56" r="6" class="base"/>`).join('') + text(470, 92, 'arachnoid granulations → venous sinus', 'ss', 'middle'));
  s += g({ 'data-ov': 'obst' }, xm(326, 270, 10));
  s += sumBox('obst', 400, 'Obstructive (non-communicating) hydrocephalus: blocked aqueduct or foramina', 'ventricles upstream enlarge; tumor, cyst, hemorrhage; LP can be dangerous');
  s += g({ 'data-ov': 'comm' }, [210, 260, 420, 470].map(x => xm(x, 56, 7)).join(''));
  s += sumBox('comm', 400, 'Communicating hydrocephalus: impaired absorption at the granulations', 'after SAH or meningitis; all ventricles enlarge');
  s += g({ 'data-ov': 'nph' }, `<path d="M220 150 C250 110 360 104 420 130 C440 150 420 176 380 178 C330 180 290 200 270 220 C250 240 220 230 214 200 C210 180 212 164 220 150 Z" class="ovfill"/>`);
  s += sumBox('nph', 400, 'Normal pressure hydrocephalus: gait apraxia, urinary urgency, cognitive slowing', 'large ventricles out of proportion to atrophy; response to large-volume LP predicts shunt benefit');
  s += g({ 'data-ov': 'iih' }, `<path d="M150 70 C240 24 440 24 530 70" fill="none" style="stroke:var(--c-acid)" stroke-width="12" stroke-opacity=".5"/>`);
  s += sumBox('iih', 400, 'Idiopathic intracranial hypertension: raised CSF pressure, normal ventricles', 'young women with obesity; papilledema threatens vision; weight loss, acetazolamide (Mollan 2018)');
  return pfig({
    id: 'pf-csf', prefix: P, title: 'CSF production, flow and absorption', tag: 'Stepwise · hydrocephalus overlays', w: 640, h: 456,
    label: 'CSF pathway through the ventricles', desc: 'Sagittal schematic of CSF made by the choroid plexus in the lateral ventricles, flowing through the foramen of Monro, third ventricle, aqueduct and fourth ventricle into the subarachnoid space and spinal sac, and absorbed through arachnoid granulations into the superior sagittal sinus, with overlays for obstructive and communicating hydrocephalus, normal pressure hydrocephalus and idiopathic intracranial hypertension.',
    svg: s,
    steps: [
      ['Production', 'The choroid plexus secretes CSF continuously (about 500 mL/day; total volume about 150 mL, so it turns over several times daily).'],
      ['Foramen of Monro and 3rd ventricle', 'CSF passes from each lateral ventricle into the third ventricle.'],
      ['Aqueduct and 4th ventricle', 'The cerebral aqueduct is the narrowest point and the commonest site of obstruction.'],
      ['Subarachnoid space', 'CSF exits through the fourth-ventricle foramina to bathe the brain and spinal cord.'],
      ['Absorption', 'Arachnoid granulations return CSF to venous sinus blood, driven by the pressure difference.']
    ],
    overlays: [
      ['obst', 'Obstructive', 'Imaging before LP when obstruction or mass is suspected.'],
      ['comm', 'Communicating', 'Blood or pus clogs the granulations.'],
      ['nph', 'NPH', '"Wet, wobbly and wacky"; gait improves most after shunting.'],
      ['iih', 'IIH', 'Venous sinus stenosis may contribute; exclude venous sinus thrombosis.']
    ],
    cap: '<b>Overview.</b> CSF is made, circulates and is absorbed. Step along the pathway, then overlay where it fails.'
  });
}

export const csf = () => section({
  id: 'neuro-csf', label: 'Section 2', title: 'CSF production, flow and hydrocephalus',
  t30: [
    'Choroid plexus → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → subarachnoid space → granulations → sinus.',
    'Obstructive hydrocephalus: block within the ventricles (aqueduct commonest).',
    'Communicating: impaired absorption (after SAH, meningitis).',
    'NPH: gait, urinary urgency, cognitive slowing; shunt-responsive.',
    'IIH: raised pressure, normal imaging, papilledema; vision is the main risk.'
  ],
  body: '<div class="grid2">' + card('Lumbar puncture physiology', ul([
    'Opening pressure measured lying on the side with legs extended (normal roughly 10–25 cmH₂O in adults).',
    'Image first when there is focal deficit, papilledema, reduced consciousness or immunosuppression (mass or obstruction).',
    'Post-dural puncture headache: CSF leak lowers pressure; worse upright; smaller atraumatic needles reduce it.'
  ])) + card('CSF patterns (typical)', table(['', 'Cells', 'Protein', 'Glucose'], [
    ['Bacterial meningitis', 'Neutrophils ↑↑', '↑', '↓'],
    ['Viral meningitis', 'Lymphocytes ↑', 'Normal / mild ↑', 'Normal'],
    ['TB / fungal', 'Lymphocytes ↑', '↑↑', '↓'],
    ['Guillain–Barré', 'Normal (albuminocytologic dissociation)', '↑', 'Normal'],
    ['SAH', 'Red cells, xanthochromia', '↑', 'Normal']
  ])) + '</div>',
  figs: [csfFig()],
  wrong: [
    ['Patent aqueduct', 'Obstructive hydrocephalus', 'Aqueductal stenosis, posterior fossa mass', 'Headache, vomiting, upgaze palsy', 'EVD or shunt'],
    ['Granulations absorb', 'Communicating hydrocephalus', 'SAH, meningitis', 'Ventricular enlargement, declining GCS', 'EVD'],
    ['Normal CSF dynamics', 'NPH', 'Impaired absorption, normal opening pressure', 'Gait apraxia, incontinence, dementia', 'VP shunt'],
    ['Normal venous outflow', 'IIH', 'Raised venous/CSF pressure', 'Headache, papilledema, pulsatile tinnitus', 'Weight loss, acetazolamide'],
    ['Intact dura', 'Post-LP headache', 'CSF leak', 'Orthostatic headache', 'Epidural blood patch if persistent']
  ],
  boxes: {
    pearl: ['Acetazolamide (carbonic anhydrase inhibition) reduces CSF production in IIH.'],
    pit: ['LP before imaging in a patient with a posterior fossa mass can precipitate tonsillar herniation.'],
    hy: ['A shunted patient with headache, vomiting and drowsiness: shunt malfunction until proven otherwise.']
  },
  case: { title: 'Headache, obesity and blurred vision', stem: 'A 28-year-old woman with BMI 38 has daily headaches, pulsatile tinnitus and transient visual obscurations. MRI and MRV are normal; LP opening pressure 38 cmH₂O with normal CSF.', qa: [
    ['Diagnosis?', 'Idiopathic intracranial hypertension.'],
    ['What is at risk?', 'Vision, from papilledema: urgent ophthalmology assessment and treatment (Mollan 2018).']
  ] },
  quiz: { title: 'CSF quiz', qs: [
    { stem: 'Most CSF is produced by:', opts: ['Arachnoid granulations', 'Choroid plexus', 'Ependyma of the spinal canal', 'Dural sinuses'], ans: 'b', exp: 'Choroid plexus.' },
    { stem: 'The commonest site of obstruction in non-communicating hydrocephalus:', opts: ['Foramen of Monro', 'Cerebral aqueduct', 'Granulations', 'Spinal canal'], ans: 'b', exp: 'Narrowest channel.' },
    { stem: 'Gait apraxia, urinary urgency and cognitive slowing with large ventricles:', opts: ['Alzheimer disease', 'NPH', 'IIH', 'Parkinson disease'], ans: 'b', exp: 'Classic triad.' },
    { stem: 'Hydrocephalus after subarachnoid hemorrhage is usually:', opts: ['Obstructive at the aqueduct only', 'Communicating (impaired absorption)', 'Due to overproduction', 'Not clinically relevant'], ans: 'b', exp: 'Blood impairs granulations (can also obstruct).' },
    { stem: 'Which drug lowers CSF production?', opts: ['Acetazolamide', 'Furosemide only', 'Mannitol', 'Dexamethasone only'], ans: 'a', exp: 'Carbonic anhydrase inhibitor.' }
  ] },
  sources: [REF.mollan, REF.fried, TEXTS.adams]
});

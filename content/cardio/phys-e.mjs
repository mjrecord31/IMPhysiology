// Cardiovascular physiology, part E (2026-12 core addition): valve disease hemodynamics.
import { section, card, ul, table } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

function valveFig() {
  const P = 'fvl';
  let top = text(104, 140, 'mitral', 'ss', 'start') + text(210, 194, 'aortic', 'ss');
  top += g({ 'data-s': '3' }, text(530, 120, 'Pressure overload', 'sl acid') + text(530, 136, '(AS): thick walls,', 'ss') + text(530, 150, 'small cavity', 'ss'));
  top += g({ 'data-s': '4' }, text(530, 186, 'Volume overload', 'sl horm') + text(530, 202, '(MR, AR): large', 'ss') + text(530, 216, 'cavity, eccentric', 'ss'));
  return flowFig({
    id: 'pf-valve', P, title: 'Valve lesions as pressure or volume loads', tag: 'Stepwise · lesion overlays', bottom: 262, top,
    nodes: [
      { x: 20, y: 40, w: 150, h: 54, t: ['Left atrium'] },
      { x: 250, y: 40, w: 150, h: 54, t: ['Lungs'] },
      { x: 20, y: 170, w: 150, h: 64, t: ['Left ventricle'] },
      { x: 250, y: 175, w: 150, h: 54, t: ['Aorta'] }
    ],
    arrows: [[248, 67, 172, 67, 'art'], [95, 96, 95, 168, 'art', '1'], [172, 202, 248, 202, 'art', '2']],
    ovs: [
      { k: 'as', l: 'AS', cap: 'Fixed outflow obstruction: high LV pressure, concentric hypertrophy.', ring: [176, 178, 70, 48], l1: 'Aortic stenosis: pressure overload → concentric LVH, subendocardial ischemia', l2: 'angina, syncope, heart failure; severe if Vmax ≥4 m/s, mean gradient ≥40 mmHg, AVA ≤1.0 cm²' },
      { k: 'ar', l: 'AR', cap: 'Regurgitant volume returns to the LV in diastole: wide pulse pressure.', ring: [[176, 178, 70, 48], [16, 166, 158, 72]], l1: 'Aortic regurgitation: volume + pressure load → eccentric LVH', l2: 'diastolic decrescendo murmur; operate when symptomatic or the LV dilates or EF falls' },
      { k: 'mr', l: 'MR', cap: 'Part of each stroke goes back to the LA: LA dilates, AF follows.', ring: [60, 96, 80, 72], l1: 'Mitral regurgitation: LV ejects into the LA → volume overload, LA dilation, AF', l2: 'EF overstates LV function: operate when EF ≤60% or LV end-systolic diameter ≥40 mm' },
      { k: 'ms', l: 'MS', cap: 'Obstructed LV filling: LA pressure rises, especially with fast heart rates.', ring: [[60, 96, 80, 72], [246, 36, 158, 62]], l1: 'Mitral stenosis (rheumatic): high LA pressure → congestion, pulmonary HTN, AF', l2: 'tachycardia shortens diastole and worsens symptoms: rate control; balloon valvotomy or surgery' },
      { k: 'amr', l: 'Acute MR', cap: 'Papillary muscle rupture or endocarditis: a normal-sized LA cannot absorb the volume.', ring: [[60, 96, 80, 72], [246, 36, 158, 62]], l1: 'Acute severe MR: normal-sized LA → sudden pulmonary edema and shock', l2: 'papillary muscle or chordal rupture, endocarditis: afterload reduction, emergency surgery' }
    ],
    notes: [
      ['1', 'Diastole: blood flows from the LA through the open mitral valve into the LV', 'filling depends on time (heart rate) and the LA–LV pressure gradient'],
      ['2', 'Systole: the LV ejects through the aortic valve; the mitral valve must seal', 'forward stroke volume = total stroke volume − regurgitant volume'],
      ['3', 'Stenosis of an outflow valve = pressure overload', 'sarcomeres add in parallel: concentric hypertrophy'],
      ['4', 'Regurgitation = volume overload', 'sarcomeres add in series: eccentric hypertrophy and dilation'],
      ['5', 'Mitral disease raises LA and pulmonary venous pressure', 'dyspnea, pulmonary hypertension and atrial fibrillation']
    ],
    steps: [
      ['Diastole', 'The mitral valve opens and the LV fills.'],
      ['Systole', 'The aortic valve opens; the mitral valve closes.'],
      ['Pressure load', 'The LV remodels to normalize wall stress.'],
      ['Volume load', 'The LV dilates to deliver a large total stroke volume.'],
      ['Back pressure', 'Left atrial pressure is transmitted to the lungs.']
    ],
    label: 'Left heart valve lesions as pressure and volume loads',
    desc: 'Left atrium, left ventricle, aorta and lungs with the mitral and aortic valves, steps for diastolic filling, systolic ejection, pressure-overload and volume-overload remodeling and back pressure into the lungs, and overlays for aortic stenosis, aortic regurgitation, chronic and acute mitral regurgitation and mitral stenosis.',
    cap: '<b>Overview.</b> Stenosis loads pressure, regurgitation loads volume. Step through, then overlay a lesion.'
  });
}

export const valve = () => section({
  id: 'cardio-valve', label: 'Section 12', title: 'Valve disease: pressure and volume overload',
  t30: [
    'Stenosis = pressure overload (concentric LVH); regurgitation = volume overload (eccentric LVH, dilation).',
    'Aortic stenosis: symptoms (angina, syncope, heart failure) mean severe disease and a poor outlook without valve replacement.',
    'Mitral regurgitation hides LV dysfunction: an EF of 60% may already be abnormal.',
    'Mitral stenosis depends on filling time: tachycardia and AF cause sudden decompensation.',
    'Acute regurgitation (papillary rupture, endocarditis, dissection) causes shock: the chambers have had no time to adapt.'
  ],
  body: card('Core physiology', ul([
    'Wall stress = pressure × radius ÷ (2 × wall thickness). A pressure load is offset by thickening the wall; a volume load by enlarging the cavity.',
    'AS: the stiff, thick LV needs a high filling pressure and atrial contraction. Losing atrial kick (AF), hypovolemia or vasodilators can drop output sharply. Subendocardial ischemia occurs even with normal coronaries.',
    'Low-flow, low-gradient AS: a weak LV cannot generate a high gradient across a severely stenotic valve. Dobutamine stress echo or CT calcium scoring separates true from pseudo-severe stenosis.',
    'MR: ejection into the low-pressure LA unloads the LV, so the EF overstates contractility. Surgery is timed by symptoms, EF and LV size.',
    'AR: a large stroke volume into the aorta, then regurgitation in diastole gives a high systolic and low diastolic pressure (wide pulse pressure, bounding pulses).'
  ])) + table(['Lesion', 'Murmur', 'Bedside clue', 'Worse with'], [
    ['Aortic stenosis', 'Crescendo–decrescendo systolic, right upper sternal border, to carotids', 'Slow-rising, low-volume pulse; soft S2', 'Vasodilators, hypovolemia'],
    ['Aortic regurgitation', 'Early diastolic decrescendo, left sternal border', 'Wide pulse pressure', 'Bradycardia (longer diastole)'],
    ['Mitral regurgitation', 'Holosystolic at apex, to axilla', 'Displaced apex', 'Raised afterload'],
    ['Mitral stenosis', 'Opening snap + diastolic rumble at apex', 'AF, hemoptysis, hoarseness', 'Tachycardia, pregnancy']
  ]),
  figs: [valveFig()],
  wrong: [
    ['Normal outflow', 'Aortic stenosis', 'Calcific (or bicuspid) valve', 'Angina, syncope, heart failure', 'Avoid aggressive vasodilation; SAVR or TAVI'],
    ['Competent aortic valve', 'Aortic regurgitation', 'Root dilation, bicuspid valve, endocarditis', 'Wide pulse pressure, LV dilation', 'Acute AR + chest pain: think aortic dissection'],
    ['Mitral valve seals in systole', 'Chronic mitral regurgitation', 'Prolapse, ischemic or dilated LV', 'Dyspnea, AF, LA dilation', 'EF overstates LV function'],
    ['Free LV filling', 'Mitral stenosis', 'Rheumatic fever', 'Dyspnea, AF, pulmonary hypertension', 'Rate control lengthens diastole'],
    ['Intact papillary muscles', 'Acute MR', 'Infarct, endocarditis', 'Sudden pulmonary edema, shock', 'Murmur may be soft or absent']
  ],
  boxes: {
    pearl: ['In MR, an EF of 60% or less is already reduced: refer for surgery before the LV fails.'],
    pit: ['Giving a large vasodilator dose to a patient with severe AS: a fixed obstruction cannot increase flow, so BP falls.'],
    hy: ['New murmur + fever = blood cultures before antibiotics: endocarditis.']
  },
  case: { title: 'Syncope on exertion', stem: 'An 80-year-old has exertional syncope and angina. Slow-rising carotid pulse, soft S2, ejection systolic murmur. Echo: AVA 0.7 cm², mean gradient 48 mmHg, EF 60%.', qa: [
    ['Severity and physiology?', 'Severe symptomatic AS: fixed obstruction, concentric LVH, exertional syncope as cardiac output cannot rise.'],
    ['Management?', 'Valve replacement (TAVI or surgery, by heart team); meanwhile avoid hypovolemia and strong vasodilators.']
  ] },
  quiz: { title: 'Valve quiz', qs: [
    { stem: 'Concentric LV hypertrophy is typical of:', opts: ['Chronic MR', 'Aortic stenosis', 'Chronic AR', 'Mitral stenosis'], ans: 'b', exp: 'Pressure overload.' },
    { stem: 'Why does tachycardia worsen mitral stenosis?', opts: ['Raises afterload', 'Shortens diastolic filling time', 'Causes MR', 'Lowers preload'], ans: 'b', exp: 'Filling across the stenosis needs time.' },
    { stem: 'Wide pulse pressure and an early diastolic murmur:', opts: ['AS', 'AR', 'MS', 'MR'], ans: 'b', exp: 'Diastolic runoff into the LV.' },
    { stem: 'Sudden pulmonary edema 4 days after inferior MI with a new apical murmur:', opts: ['Pericarditis', 'Papillary muscle rupture (acute MR)', 'Dressler syndrome', 'AS'], ans: 'b', exp: 'Posteromedial papillary muscle, single blood supply.' },
    { stem: 'Severe AS criteria include:', opts: ['Vmax ≥2 m/s', 'Mean gradient ≥40 mmHg', 'AVA ≥1.5 cm²', 'EF below 40%'], ans: 'b', exp: 'Also Vmax ≥4 m/s and AVA ≤1.0 cm².' }
  ] },
  links: '<a href="#cardio-pv">pressure–volume loops</a>, <a href="#cardio-murmur">murmurs and maneuvers</a>, <a href="anatomy.html">valve procedures (TAVI, MitraClip)</a>',
  sources: [REF.otto, TEXTS.braun]
});

// ECG, part D (2026-12 core addition): arrhythmia recognition on rhythm strips.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, poly } from '../../build/author/svg.mjs';
import { volt } from './beat.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';
import { REF } from './refs.mjs';
import { REF as CREF } from '../cardio/refs.mjs';

const X0 = 20, Y0 = 118, XS = 0.2, YS = 34, TOTAL = 3000;
/** rhythm strip: beats [[start ms, options]], atrial(t) extra atrial voltage */
function rstrip(beats, atrial = () => 0) {
  const pts = [];
  for (let t = 0; t <= TOTAL; t += 3) {
    let v = atrial(t);
    for (const [s, o] of beats) if (t >= s - 200 && t < s + 700) v += volt(t - s, o);
    pts.push([X0 + t * XS, Y0 - v * YS]);
  }
  return poly(pts);
}
const P = (tp) => t => 0.14 * Math.exp(-((t - tp) ** 2) / (2 * 18 * 18));
const sumP = list => t => list.reduce((a, tp) => a + P(tp)(t), 0);
// beat start so that the P wave peaks at tp with a given PR (volt puts the P peak at pr − 105)
const atP = (tp, pr = 160, o = {}) => [tp - (pr - 105), { ...o, pr }];

const NARROW = { q: 0.08, r: 1, s: 0.15, t: 0.3 };
const WIDE = { p: 0, w: 160, r: 1.2, rw: 0.22, s: 0.7, spos: 0.75, sw: 0.18, t: -0.5, tw: 60, tpos: 110 };
const RH = {
  sinus: rstrip([0, 800, 1600, 2400].map(tp => atP(tp + 100, 160, NARROW))),
  af: rstrip([0, 470, 830, 1460, 1790, 2320, 2690].map(s => [s, { ...NARROW, p: 0 }]), t => 0.05 * Math.sin(2 * Math.PI * t / 140) + 0.035 * Math.sin(2 * Math.PI * t / 91 + 1)),
  flutter: rstrip([80, 480, 880, 1280, 1680, 2080, 2480].map(s => [s, { ...NARROW, p: 0, t: 0.15 }]), t => 0.1 - 0.22 * ((t % 200) / 200)),
  svt: rstrip(Array.from({ length: 9 }, (_, i) => [40 + i * 330, { ...NARROW, p: 0, t: 0.22, tpos: 120, tw: 34 }])),
  vt: rstrip(Array.from({ length: 9 }, (_, i) => [40 + i * 330, WIDE])),
  tdp: rstrip(Array.from({ length: 12 }, (_, i) => { const a = Math.sin(0.6 + i * 0.55); return [20 + i * 245, { p: 0, w: 150, r: 1.3 * a, rw: 0.25, s: -0.4 * a, t: -0.4 * a, tw: 50, tpos: 90 }]; })),
  chb: rstrip([300, 1800].map(s => [s, { ...WIDE, t: -0.35 }]), sumP([60, 760, 1460, 2160, 2860])),
  wenck: rstrip([atP(100, 160, NARROW), atP(900, 240, NARROW), atP(1700, 300, NARROW)], sumP([2500])) // fourth P not conducted
};
const ALL = 'af flutter svt vt tdp chb wenck';

function arrhyFig() {
  let s = '';
  for (let t = 0; t <= TOTAL; t += 200) s += `<line x1="${X0 + t * XS}" y1="${Y0 - 64}" x2="${X0 + t * XS}" y2="${Y0 + 52}" style="stroke:var(--line)" stroke-width="${t % 1000 ? 0.6 : 1.4}"/>`;
  s += text(X0, 30, 'one big box = 0.2 s; 3 seconds shown', 'ss', 'start');
  s += g({ 'data-ovhide': ALL }, `<path d="${RH.sinus}" class="ln" style="stroke:var(--c-ink)" stroke-width="2.2"/>`);
  s += g({ 'data-s': '1', 'data-only': '1' }, text(X0 + 1000 * XS, Y0 + 72, 'count QRS in 6 s × 10, or 300 ÷ big boxes between R waves', 'ss base'));
  s += g({ 'data-s': '3', 'data-only': '3' }, `<rect x="${X0 + 0 * XS}" y="${Y0 - 30}" width="${70 * XS + 20}" height="36" rx="4" class="horm" fill-opacity=".15" stroke="none"/>`);
  s += g({ 'data-s': '4', 'data-only': '4' }, `<rect x="${X0 + 250 * XS}" y="${Y0 - 50}" width="${30}" height="80" rx="4" class="horm" fill-opacity=".15" stroke="none"/>`);
  const B = 196;
  s += stepBox('1', ALL, B, 'Rate: fast (above 100), normal or slow (below 60)?', 'sinus here: about 75/min');
  s += stepBox('2', ALL, B, 'Rhythm: are R–R intervals regular, regularly irregular or irregularly irregular?', 'irregularly irregular without P waves = AF until proven otherwise');
  s += stepBox('3', ALL, B, 'P waves: present, one before every QRS, same shape?', 'flutter waves, absent P, or P waves marching through (AV dissociation)');
  s += stepBox('4', ALL, B, 'QRS width: narrow (below 120 ms) = from above the ventricles', 'wide = ventricular origin or aberrant conduction: treat as VT if unsure');
  s += stepBox('5', ALL, B, 'Put it together, then check the patient: stable or unstable?', 'unstable tachycardia (shock, ischemia, heart failure): synchronized cardioversion');
  const ov = (k, l1, l2) => g({ 'data-ov': k }, `<path d="${RH[k]}" class="ln acid" stroke-width="2.2"/>`) + sumBox(k, B, l1, l2);
  s += ov('af', 'Atrial fibrillation: irregularly irregular, no P waves, fibrillatory baseline', 'rate or rhythm control; anticoagulate by stroke risk (CHA₂DS₂-VASc), not by rhythm');
  s += ov('flutter', 'Atrial flutter: sawtooth waves about 300/min, 2:1 block → regular rate near 150', 'regular narrow tachycardia at 150 = flutter until proven otherwise; ablation curative');
  s += ov('svt', 'SVT (AVNRT/AVRT): regular, narrow, about 180/min, P waves hidden', 'vagal maneuvers, then adenosine; recurrence: ablation');
  s += ov('vt', 'Monomorphic VT: regular, wide (above 120 ms), about 180/min', 'unstable: cardioversion; stable: amiodarone or procainamide; look for scar');
  s += ov('tdp', 'Torsades de pointes: polymorphic VT twisting around the baseline', 'long QT: IV magnesium, correct K⁺, stop QT drugs; unstable: defibrillate');
  s += ov('chb', 'Complete heart block: P waves and slow wide QRS independent (AV dissociation)', 'atropine often fails: transcutaneous or transvenous pacing, then permanent pacemaker');
  s += ov('wenck', 'Mobitz I (Wenckebach): PR lengthens until a P wave is not conducted', 'block in the AV node; usually benign (vagal, inferior MI); Mobitz II needs a pacemaker');
  return pfig({
    id: 'pf-arrhy', title: 'Reading a rhythm strip', tag: 'Stepwise reading · seven rhythm overlays', w: 640, h: 252,
    label: 'Three-second rhythm strip with arrhythmia overlays',
    desc: 'A three-second schematic rhythm strip on ECG paper showing normal sinus rhythm, with steps for rate, regularity, P waves, QRS width and stability, and overlays redrawing the strip for atrial fibrillation, atrial flutter with 2:1 block, supraventricular tachycardia, monomorphic ventricular tachycardia, torsades de pointes, complete heart block and Mobitz I second-degree block.',
    svg: s,
    steps: [
      ['Rate', 'Fast, normal or slow sets the differential.'],
      ['Regularity', 'Regular, regularly irregular, or irregularly irregular.'],
      ['P waves', 'Is atrial activity present, and how does it relate to the QRS?'],
      ['QRS width', 'Narrow complexes come from above the ventricles.'],
      ['Stable?', 'Shock, ischemic chest pain, acute heart failure or reduced consciousness mean electrical therapy now.']
    ],
    overlays: [
      ['af', 'AF', 'Irregularly irregular, no organized atrial activity.'],
      ['flutter', 'Flutter', 'Macro-reentry in the right atrium around the tricuspid valve.'],
      ['svt', 'SVT', 'Reentry through the AV node (AVNRT) or an accessory pathway (AVRT).'],
      ['vt', 'VT', 'Usually scar-related reentry after MI.'],
      ['tdp', 'Torsades', 'Triggered activity from early afterdepolarizations in long QT.'],
      ['chb', 'Complete block', 'No atrial impulse reaches the ventricles; an escape rhythm takes over.'],
      ['wenck', 'Wenckebach', 'Progressive AV nodal fatigue then a dropped beat.']
    ],
    cap: '<b>Overview.</b> Rate, regularity, P waves, QRS width, then the patient. Step through, then overlay a rhythm. Waveforms are schematic.'
  });
}

export const arrhy = () => section({
  id: 'ecg-arrhy', label: 'Section 5', title: 'Arrhythmia recognition: tachycardias and blocks',
  t30: [
    'Read every strip the same way: rate, regularity, P waves, QRS width, then the patient.',
    'Unstable tachycardia (shock, ischemia, acute heart failure, altered consciousness): synchronized cardioversion now.',
    'Wide regular tachycardia = VT until proven otherwise, especially after MI.',
    'Irregularly irregular without P waves = AF; regular narrow at about 150 = flutter with 2:1 block until proven otherwise.',
    'Complete heart block and Mobitz II need pacing; Mobitz I and first-degree block usually do not.'
  ],
  body: card('Mechanisms', ul([
    'Reentry: an impulse circulates around a loop with a slow-conducting limb (AVNRT, flutter, scar VT). Ablating one limb cures it.',
    'Automaticity: cells fire spontaneously faster than the sinus node (focal atrial tachycardia, accelerated idioventricular rhythm), often from ischemia, catecholamines or electrolytes.',
    'Triggered activity: afterdepolarizations. Early ones in long QT cause torsades; delayed ones in digoxin toxicity cause bidirectional VT.',
    'Blocks: conduction fails in the AV node (narrow escape, often responds to atropine) or below it (wide escape, unreliable, needs pacing).'
  ])) + table(['Rhythm', 'Rate', 'Regular?', 'P waves', 'QRS'], [
    ['Sinus tachycardia', '100–150', 'Yes', 'Normal, before each QRS', 'Narrow'],
    ['Atrial fibrillation', 'Variable', 'Irregularly irregular', 'Absent, fibrillatory baseline', 'Narrow'],
    ['Atrial flutter', 'Often 150', 'Usually', 'Sawtooth (II, III, aVF)', 'Narrow'],
    ['AVNRT / AVRT', '150–250', 'Yes', 'Hidden or retrograde', 'Narrow (wide if aberrant)'],
    ['VT', '120–250', 'Yes (monomorphic)', 'Dissociated, if seen', 'Wide']
  ]),
  figs: [arrhyFig()],
  wrong: [
    ['Organized atrial depolarization', 'Atrial fibrillation', 'Multiple wavelets, pulmonary vein triggers', 'Irregularly irregular pulse, stroke risk', 'Anticoagulate by stroke risk, not by rhythm'],
    ['Single AV pathway', 'AVNRT', 'Dual AV-nodal pathways', 'Sudden regular palpitations, neck pounding', 'Adenosine terminates; ablation cures'],
    ['Intact myocardium', 'Monomorphic VT', 'Scar reentry after MI', 'Wide regular tachycardia, may be hemodynamically stable', 'Stability does not exclude VT'],
    ['Normal repolarization', 'Torsades de pointes', 'Long QT + early afterdepolarizations', 'Syncope, polymorphic VT', 'Magnesium; stop QT-prolonging drugs'],
    ['AV conduction intact', 'Complete heart block', 'Fibrosis, ischemia, drugs, Lyme', 'Bradycardia, cannon A waves, syncope', 'Pace; check K⁺ and nodal-blocking drugs']
  ],
  boxes: {
    pearl: ['A regular narrow tachycardia at exactly 150/min is atrial flutter with 2:1 block until proven otherwise: look for flutter waves in II and V1.'],
    pit: ['Giving AV-nodal blockers (verapamil, adenosine) to a wide-complex irregular tachycardia: pre-excited AF can degenerate into VF.'],
    hy: ['Before calling it "bradycardia", check potassium, digoxin, beta-blocker and calcium-channel blocker doses, and thyroid function.']
  },
  case: { title: 'Wide-complex tachycardia', stem: 'A 68-year-old with a prior anterior MI has palpitations. HR 176, BP 112/70, alert. ECG: regular wide QRS (160 ms), no clear P waves.', qa: [
    ['Most likely rhythm?', 'Monomorphic VT (wide, regular, prior infarct scar).'],
    ['Management?', 'Stable: synchronized cardioversion under sedation or an antiarrhythmic (amiodarone or procainamide) with defibrillator pads on; correct K⁺ and Mg²⁺; later ICD evaluation.']
  ] },
  quiz: { title: 'Arrhythmia quiz', qs: [
    { stem: 'Irregularly irregular rhythm with no P waves:', opts: ['Atrial flutter', 'Atrial fibrillation', 'Sinus arrhythmia', 'Mobitz I'], ans: 'b', exp: 'Fibrillatory baseline.' },
    { stem: 'Regular narrow tachycardia at 150/min with sawtooth waves in II:', opts: ['AVNRT', 'Atrial flutter with 2:1 block', 'Sinus tachycardia', 'VT'], ans: 'b', exp: 'Atrial rate about 300.' },
    { stem: 'First drug for stable regular narrow-complex SVT after vagal maneuvers:', opts: ['Amiodarone', 'Adenosine', 'Digoxin', 'Lidocaine'], ans: 'b', exp: 'Blocks the AV node briefly.' },
    { stem: 'Polymorphic VT with a long QT on the baseline ECG. First drug:', opts: ['Amiodarone', 'IV magnesium', 'Procainamide', 'Sotalol'], ans: 'b', exp: 'Torsades; avoid drugs that lengthen QT.' },
    { stem: 'P waves at 80/min, wide QRS at 35/min, no relationship between them:', opts: ['Mobitz I', 'Complete heart block', 'Sinus bradycardia', 'Junctional rhythm'], ans: 'b', exp: 'AV dissociation: pace.' },
    { stem: 'PR lengthens progressively, then a dropped beat:', opts: ['Mobitz I', 'Mobitz II', 'Third-degree block', 'First-degree block'], ans: 'a', exp: 'AV nodal; usually benign.' }
  ] },
  links: '<a href="#ecg-paper">rate and intervals</a>, <a href="../cardio/physiology.html#cardio-ap">action potentials and antiarrhythmics</a>, <a href="../cardio/pharmacology.html">antiarrhythmic drugs</a>',
  sources: [REF.joglar, REF.page, CREF.kusu]
});

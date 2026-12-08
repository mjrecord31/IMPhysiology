// ECG, part B: axis (with calculator) and the main patterns.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, line } from '../../build/author/svg.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';
import { beat } from './beat.mjs';
import { REF } from './refs.mjs';

const r1 = n => Math.round(n * 10) / 10;

// ======================= 3. Axis =======================
function axisFig() {
  const P = 'fax', cx = 200, cy = 196, R = 138;
  const pt = (deg, r = R) => [r1(cx + r * Math.cos(deg * Math.PI / 180)), r1(cy + r * Math.sin(deg * Math.PI / 180))];
  const wedge = (a0, a1, cls, op = 0.16) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `<path d="M${cx} ${cy} L${x0} ${y0} A${R} ${R} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1} ${y1} Z" class="${cls}" fill-opacity="${op}" stroke="none"/>`; };
  let s = wedge(-30, 90, 'horm') + wedge(-90, -30, 'panc') + wedge(90, 180, 'base') + wedge(180, 270, 'acid', 0.1);
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" style="stroke:var(--c-mut)"/>`;
  const LEADS = [['I', 0], ['II', 60], ['III', 120], ['aVF', 90], ['aVL', -30], ['aVR', -150]];
  const spoke = (l, d, cls = '', w = 1.6) => { const [x1, y1] = pt(d), [x2, y2] = pt(d + 180), [lx, ly] = pt(d, R + 22); return line(x2, y2, cx, cy, ` style="stroke:var(--c-mut)" stroke-dasharray="3 4"`) + line(cx, cy, x1, y1, ` class="ln${cls ? ' ' + cls : ''}" style="${cls ? '' : 'stroke:var(--c-ink)'}" stroke-width="${w}"`) + text(lx, ly + 4, l + ' ' + (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + '°', 'sl' + (cls ? ' ' + cls : '')); };
  s += LEADS.map(([l, d]) => spoke(l, d)).join('');
  [[30, 'normal', 'horm'], [-60, 'left', 'panc'], [135, 'right', 'base'], [-135, 'extreme', 'acid']].forEach(([d, l, c]) => { const [x, y] = pt(d, R * 0.62); s += text(x, y + 4, l, 'ss ' + c); });
  const vec = (k, d, lbl, attrs) => { const [x, y] = pt(d, R * 0.85); return g(attrs, `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="ln acid" stroke-width="4" marker-end="url(#${P}-acid)"/>` + (lbl ? text(x + (x > cx ? 8 : -8), y + (y > cy ? 16 : -8), lbl, 'sl acid', x > cx ? 'start' : 'end') : '')); };
  // right-hand quadrant table
  const Q = [['I +', 'aVF +', 'normal (0 to +90°)', 'horm'], ['I +', 'aVF −', 'II + → normal; II − → left', 'panc'], ['I −', 'aVF +', 'right axis', 'base'], ['I −', 'aVF −', 'extreme axis', 'acid']];
  s += text(420, 62, 'Quadrant method', 'sh', 'start');
  Q.forEach(([a, b, c, k], i) => { const y = 90 + i * 34; s += `<rect x="416" y="${y - 16}" width="214" height="28" rx="6" class="${k}" fill-opacity=".14" stroke="none"/>` + text(424, y + 3, a + '  ' + b, 'sl', 'start') + text(626, y + 3, c, 'ss', 'end'); });
  const ALL = 'lad rad ext';
  s += g({ 'data-s': '2' }, spoke('I', 0, 'acid', 4) + spoke('aVF', 90, 'acid', 4));
  s += g({ 'data-s': '3' }, spoke('II', 60, 'acid', 4) + (() => { const [x, y] = pt(-30); return line(cx, cy, x, y, ' class="ln acid" stroke-width="2" stroke-dasharray="6 3"'); })());
  s += vec('', 60, 'axis +60°', { 'data-s': '4', 'data-only': '4' });
  s += g({ 'data-s': '4', 'data-only': '4' }, spoke('aVL', -30, 'base', 4));
  s += stepBox('1', ALL, 366, 'The six limb leads look at the heart from six directions in the frontal plane', 'positive ends: I 0°, II +60°, aVF +90°, III +120°, aVL −30°, aVR −150°');
  s += stepBox('2', ALL, 366, 'Quadrant: is the QRS mostly positive in lead I and in aVF?', 'both positive → normal axis');
  s += stepBox('3', ALL, 366, 'Lead I positive, aVF negative: check lead II', 'II positive → axis 0 to −30° (still normal); II negative → left axis deviation');
  s += stepBox('4', ALL, 366, 'Most isoelectric lead: the axis is perpendicular to it', 'aVL isoelectric and II most positive → axis about +60°');
  s += stepBox('5', ALL, 366, 'Normal adult axis is about −30° to +90°', 'young or thin people sit toward the right end; older or obese toward the left');
  s += vec('', -60, 'about −60°', { 'data-ov': 'lad' }) + sumBox('lad', 366, 'Left axis (−30° to −90°): left anterior fascicular block is the usual cause', 'also inferior MI, LVH, LBBB, ventricular pacing, WPW, hyperkalemia');
  s += vec('', 120, 'about +120°', { 'data-ov': 'rad' }) + sumBox('rad', 366, 'Right axis (+90° to 180°): RV pressure or volume load, or a conduction change', 'RVH, acute PE, COPD, left posterior fascicular block, lateral MI, dextrocardia, lead reversal');
  s += vec('', -150, 'about −150°', { 'data-ov': 'ext' }) + sumBox('ext', 366, 'Extreme axis (−90° to 180°): think ventricular origin first', 'VT, severe hyperkalemia, ventricular pacing, or arm-lead reversal');
  return pfig({
    id: 'pf-axis', prefix: P, title: 'QRS axis: the hexaxial system and the quadrant method', tag: 'Stepwise · deviation overlays', w: 640, h: 420,
    label: 'Hexaxial reference system with axis zones',
    desc: 'A circle with the six frontal leads as spokes at their angles, shaded zones for normal axis from minus 30 to plus 90 degrees, left axis, right axis and extreme axis, a quadrant table using leads I and aVF, and overlays with example vectors for left, right and extreme axis deviation.',
    svg: s,
    steps: [
      ['Hexaxial system', 'Each limb lead is a direction; a wave moving toward a lead’s positive end is upright in that lead.'],
      ['Quadrant', 'Leads I (0°) and aVF (+90°) split the circle into four quadrants.'],
      ['Lead II', 'Lead II separates the normal 0 to −30° range from true left axis deviation.'],
      ['Isoelectric lead', 'An equiphasic QRS means the vector runs at right angles to that lead.'],
      ['Normal range', 'About −30° to +90° in adults.']
    ],
    overlays: [
      ['lad', 'Left axis', 'LAFB: left axis with qR in aVL and rS in II, III, aVF, QRS under 120 ms.'],
      ['rad', 'Right axis', 'A new right axis with tachycardia and hypoxemia: consider pulmonary embolism.'],
      ['ext', 'Extreme', 'A wide-complex tachycardia with extreme axis is VT until proven otherwise.']
    ],
    cap: '<b>Overview.</b> The axis is the average direction of ventricular depolarization. Step through the method, then overlay a deviation.'
  });
}

const axisCard = `<div class="scoregrid"><div class="scorecard" id="axis"><h3>Axis from leads I and aVF</h3>
<div class="calcrow"><label for="ax-i">Net QRS in lead I (mm, R minus S)</label><input id="ax-i" type="number" min="-30" max="30" step="1" value="6"></div>
<div class="calcrow"><label for="ax-f">Net QRS in aVF (mm, R minus S)</label><input id="ax-f" type="number" min="-30" max="30" step="1" value="-5"></div>
<div class="score-out"><div class="smallcaps">Estimated frontal axis</div><div class="score" id="axis-total">-</div><div class="interp" id="axis-interp"></div></div>
<button class="btn-reset" type="button" data-reset="axis">Reset to example</button>
<p class="note">Estimate from the net deflections, treating I and aVF as perpendicular. Good to about ±15°; confirm with the most isoelectric lead.</p></div>
<div class="scorecard"><h3>Fascicular blocks (QRS under 120 ms)</h3><ul class="checklist"><li><b>LAFB:</b> axis −45° to −90°, qR in aVL, rS in II, III and aVF.</li><li><b>LPFB:</b> axis +90° to +180°, rS in I and aVL, qR in III and aVF; exclude RVH and lateral MI first.</li><li><b>Bifascicular:</b> RBBB plus LAFB or LPFB.</li><li>Bifascicular block with syncope: evaluate for intermittent complete heart block (Surawicz 2009).</li></ul></div></div>`;

export const axis = () => section({
  id: 'ecg-axis', label: 'Section 3', title: 'QRS axis',
  t30: [
    'Leads I and aVF: both positive = normal.',
    'I positive, aVF negative: lead II decides (positive = normal to −30°, negative = left axis).',
    'Left axis: LAFB most often; right axis: RV strain, LPFB, lateral MI.',
    'Extreme axis in a wide tachycardia: VT.',
    'A new axis shift matters more than the axis itself.'
  ],
  body: '<div class="grid2">' + card('Causes at a glance', table(['Axis', 'Common causes'], [
    ['Left (−30° to −90°)', 'LAFB, inferior MI, LVH, LBBB, pacing, WPW'],
    ['Right (+90° to 180°)', 'RVH, PE, COPD, LPFB, lateral MI, young thin adult'],
    ['Extreme', 'VT, severe hyperkalemia, pacing, lead reversal']
  ])) + card('Why it matters', ul([
    'Sudden right axis shift with tachycardia and hypoxemia: pulmonary embolism.',
    'New left anterior fascicular block after MI: part of a conduction problem to follow.',
    'Wide QRS tachycardia with extreme axis: treat as VT.',
    'Axis helps classify bundle branch blocks and fascicular blocks.'
  ])) + '</div><p class="note">' + def('Isoelectric lead', 'The lead where the QRS is as positive as it is negative (equiphasic); the mean axis lies at 90° to it.') + ' and the ' + def('hexaxial system', 'The six frontal limb leads drawn as lines through one center at 30° intervals.') + ' are all you need.</p>',
  figs: [axisFig()],
  after: axisCard,
  wrong: [
    ['Both fascicles conduct', 'LAFB', 'Anterior fascicle blocked', 'Left axis, qR aVL, rS inferior', 'Commonest cause of left axis'],
    ['RV pressure normal', 'Acute PE', 'Acute RV strain', 'Right axis shift, S1Q3T3, sinus tachycardia', 'Insensitive but specific clues'],
    ['Normal ventricles', 'LVH', 'Larger LV mass', 'Left axis, tall voltages', 'Check voltage criteria'],
    ['Normal activation', 'VT', 'Ventricular origin', 'Wide QRS, extreme axis', 'Electrical cardioversion if unstable'],
    ['Correct leads', 'Arm reversal', 'Lead I inverted', 'Apparent right/extreme axis', 'Repeat tracing']
  ],
  boxes: {
    pearl: ['Lead I negative with lead II positive and a narrow QRS in a tall young adult may be normal.', 'LAFB alone does not need treatment; with RBBB and syncope it does need evaluation.'],
    pit: ['Calling left axis deviation from lead I and aVF alone without checking lead II.'],
    hy: ['Compare with the old ECG: a new axis shift is the finding.']
  },
  case: { title: 'New right axis', stem: 'A 54-year-old woman 10 days after knee surgery has sudden dyspnea, HR 118, SpO₂ 88%. Her ECG shows a new right axis (+110°) compared with a pre-operative tracing.', qa: [
    ['Interpretation?', 'Acute right axis shift with sinus tachycardia and hypoxemia: acute RV strain, likely pulmonary embolism.'],
    ['Other ECG clues?', 'S1Q3T3, new RBBB, T inversion V1–V4, ST elevation in aVR; all insensitive.']
  ] },
  quiz: { title: 'Axis quiz', qs: [
    { stem: 'Lead I positive, aVF positive:', opts: ['Normal', 'Left', 'Right', 'Extreme'], ans: 'a', exp: '0 to +90°.' },
    { stem: 'Lead I positive, aVF negative, II positive:', opts: ['Left axis', 'Normal (0 to −30°)', 'Right axis', 'Extreme'], ans: 'b', exp: 'Lead II decides.' },
    { stem: 'Commonest cause of left axis deviation:', opts: ['RVH', 'LAFB', 'PE', 'Dextrocardia'], ans: 'b', exp: 'Anterior fascicle.' },
    { stem: 'aVL isoelectric, II most positive:', opts: ['0°', '+60°', '+120°', '−30°'], ans: 'b', exp: '90° from aVL.' },
    { stem: 'Wide tachycardia with extreme axis:', opts: ['SVT with aberrancy', 'VT', 'Sinus tachycardia', 'Artifact'], ans: 'b', exp: 'Ventricular origin.' }
  ] },
  sources: [REF.kligfield, REF.surawicz, REF.hancock]
});

// ======================= 4. Main patterns =======================
const LEADS = ['II', 'V1', 'V3', 'V5'];
const N = [{ r: 1, s: 0.15, q: 0.08, t: 0.3 }, { p: 0.08, r: 0.25, rpos: 0.3, s: 1, spos: 0.6, t: -0.08 }, { r: 0.7, s: 0.7, t: 0.4, st: 0.05 }, { q: 0.1, r: 1.4, s: 0.15, t: 0.35 }];
const PAT = {
  stemi: [{ ...N[0], st: -0.08 }, { ...N[1], st: 0.25, t: 0.25 }, { r: 0.5, s: 0.3, st: 0.5, t: 0.75, tw: 50 }, { ...N[3], r: 1.1, st: 0.25, t: 0.55 }],
  peri: [{ ...N[0], st: 0.18, prd: -0.08 }, { ...N[1], st: 0.04 }, { ...N[2], st: 0.18, prd: -0.06 }, { ...N[3], st: 0.18, prd: -0.08 }],
  hyperk: N.map(o => ({ ...o, p: 0.04, w: 135, t: Math.abs(o.t) * 2.6 + 0.2, tw: 20, tpos: 140, st: 0 })),
  hypok: N.map(o => ({ ...o, st: -0.07, t: 0.08, u: 0.2 })),
  lvh: [{ ...N[0], r: 1.4, t: 0.2 }, { ...N[1], r: 0.12, s: 2.3, t: 0.2 }, { r: 0.6, s: 1.7, t: 0.35 }, { q: 0.1, r: 2.5, s: 0.1, st: -0.15, t: -0.3, tw: 50 }],
  rbbb: [{ ...N[0], w: 130, s: 0.35, sw: 0.2, spos: 0.72 }, { p: 0.08, w: 130, r: 0.3, rpos: 0.22, s: 0.3, spos: 0.42, r2: 0.9, r2pos: 0.74, t: -0.2 }, { w: 130, r: 0.7, rpos: 0.3, s: 0.5, spos: 0.6, r2: 0.3, t: 0.2 }, { q: 0.1, w: 130, r: 1.2, rpos: 0.3, s: 0.45, spos: 0.72, sw: 0.18, t: 0.3 }],
  lbbb: [{ w: 150, r: 0.8, rw: 0.2, t: 0.1 }, { p: 0.08, w: 150, r: 0.08, rpos: 0.2, s: 1.6, spos: 0.5, sw: 0.2, st: 0.25, t: 0.4 }, { w: 150, r: 0.15, rpos: 0.2, s: 1.5, spos: 0.5, sw: 0.2, st: 0.3, t: 0.45 }, { w: 150, r: 0.9, rpos: 0.3, r2: 1.0, r2pos: 0.62, rw: 0.12, st: -0.15, t: -0.35 }],
  wellens: [N[0], { ...N[1], t: 0.12, tpos: 120, t2: -0.25 }, { ...N[2], st: 0, t: 0.25, tpos: 110, t2: -0.4 }, N[3]],
  brugada: [N[0], { p: 0.08, r: 0.2, s: 0.35, spos: 0.5, r2: 0.6, r2pos: 0.88, st: 0.55, t: -0.4, tpos: 150, tw: 50 }, { ...N[2], st: 0.12 }, N[3]]
};
function patternsFig() {
  const X = i => 24 + i * 154, B = 168, xs = 0.22, ys = 46;
  let s = LEADS.map((l, i) => text(X(i) + 70, 30, l, 'sh') + line(X(i), B, X(i) + 141, B, ' style="stroke:var(--line)" stroke-dasharray="2 4"')).join('');
  const ALL = Object.keys(PAT).join(' ');
  s += g({ 'data-ovhide': ALL }, N.map((o, i) => `<path d="${beat(X(i), B, o, xs, ys)}" class="ln" style="stroke:var(--c-ink)" stroke-width="2.2"/>`).join(''));
  const band = (t0, t1) => LEADS.map((_, i) => `<rect x="${X(i) + t0 * xs}" y="44" width="${(t1 - t0) * xs}" height="236" rx="4" class="horm" fill-opacity=".14" stroke="none"/>`).join('');
  s += g({ 'data-s': '1', 'data-only': '1' }, band(15, 100)) + g({ 'data-s': '2', 'data-only': '2' }, band(155, 255)) + g({ 'data-s': '3', 'data-only': '3' }, band(250, 330)) + g({ 'data-s': '4', 'data-only': '4' }, band(330, 520)) + g({ 'data-s': '5', 'data-only': '5' }, band(155, 600));
  s += stepBox('1', ALL, 290, 'P waves: present before every QRS, upright in II, biphasic in V1?', 'tall P (right atrium) or broad notched P (left atrium); absent in AF');
  s += stepBox('2', ALL, 290, 'QRS: width, Q waves, voltage and R-wave progression V1 → V5', 'R grows and S shrinks across the chest; transition about V3–V4');
  s += stepBox('3', ALL, 290, 'ST segment: compare with the PR (or TP) baseline at the J point', 'elevation or depression in contiguous leads, reciprocal change, shape');
  s += stepBox('4', ALL, 290, 'T wave: usually follows the QRS direction (except V1)', 'inversion, peaking, hyperacute broad T, biphasic T');
  s += stepBox('5', ALL, 290, 'QT and U: repolarization length and any extra wave', 'long QT, prominent U (hypokalemia), short QT (hypercalcemia)');
  const ov = (k, l1, l2) => g({ 'data-ov': k }, PAT[k].map((o, i) => `<path d="${beat(X(i), B, o, xs, ys)}" class="ln acid" stroke-width="2.3"/>`).join('')) + sumBox(k, 290, l1, l2);
  s += ov('stemi', 'Anterior STEMI: ST elevation V1–V5 with tall broad (hyperacute) T waves', '≥2 contiguous leads; reciprocal inferior depression supports infarction; reperfuse now');
  s += ov('peri', 'Pericarditis: diffuse concave ST elevation with PR depression', 'no reciprocal change (except aVR and V1); evolves over days; no Q waves');
  s += ov('hyperk', 'Hyperkalemia: tall narrow peaked T, flat P, widening QRS', 'progression to sine wave and arrest: IV calcium first, then shift and remove K⁺');
  s += ov('hypok', 'Hypokalemia: ST sagging, flat T, prominent U waves', 'apparent long "QT" is often QU; replete K⁺ and Mg²⁺');
  s += ov('lvh', 'LVH: deep S in V1, tall R in V5, lateral ST depression and T inversion (strain)', 'Sokolow–Lyon S V1 + R V5/V6 ≥35 mm; Cornell R aVL + S V3 >28 mm (men), >20 mm (women)');
  s += ov('rbbb', 'RBBB: QRS ≥120 ms, rsR′ in V1, broad slurred S in I and V5–V6', 'T inversion in V1–V3 is expected; ST changes elsewhere are not');
  s += ov('lbbb', 'LBBB: QRS ≥120 ms, deep broad QS in V1, broad notched R in V5–V6', 'discordant ST–T is expected; Sgarbossa-type concordant ST change suggests MI');
  s += ov('wellens', 'Wellens pattern: biphasic or deeply inverted T in V2–V3, pain-free', 'critical proximal LAD stenosis: angiography, avoid stress testing');
  s += ov('brugada', 'Brugada type 1: coved ST elevation ≥2 mm with negative T in V1–V2', 'risk of VF; unmasked by fever and sodium-channel blockers (Antzelevitch 2016)');
  return pfig({
    id: 'pf-patterns', title: 'The main ECG patterns, lead by lead', tag: 'Stepwise reading · nine pattern overlays', w: 640, h: 344,
    label: 'Representative beats in leads II, V1, V3 and V5 with pattern overlays',
    desc: 'One normal beat in each of leads II, V1, V3 and V5 with shaded bands for the P wave, QRS, ST segment, T wave and QT, and overlays redrawing the beats for anterior STEMI, pericarditis, hyperkalemia, hypokalemia, left ventricular hypertrophy, right and left bundle branch block, the Wellens pattern and Brugada type 1.',
    svg: s,
    steps: [
      ['P wave', 'Atrial depolarization; best seen in II and V1.'],
      ['QRS', 'Check width first, then Q waves, voltage and R-wave progression.'],
      ['ST segment', 'Measured at the J point against the PR segment.'],
      ['T wave', 'Repolarization normally points the same way as the QRS.'],
      ['QT and U', 'Long QT and U waves link back to drugs and electrolytes.']
    ],
    overlays: [
      ['stemi', 'STEMI', 'New ST elevation at the J point in 2 contiguous leads: ≥1 mm, or in V2–V3 ≥2 mm (men ≥40), ≥2.5 mm (men <40), ≥1.5 mm (women) (Thygesen 2018).'],
      ['peri', 'Pericarditis', 'Diffuse, concave, with PR depression and ST depression in aVR.'],
      ['hyperk', 'Hyperkalemia', 'The ECG is insensitive: a normal ECG does not exclude dangerous hyperkalemia.'],
      ['hypok', 'Hypokalemia', 'U waves and ST depression; raises arrhythmia risk with digoxin and QT drugs.'],
      ['lvh', 'LVH', 'Voltage criteria are specific but insensitive; echo measures mass.'],
      ['rbbb', 'RBBB', 'Can be normal; new RBBB with dyspnea suggests PE.'],
      ['lbbb', 'LBBB', 'Usually means structural heart disease; masks ischemia.'],
      ['wellens', 'Wellens', 'Changes appear when the pain has gone; the artery can re-occlude.'],
      ['brugada', 'Brugada', 'Only the spontaneous coved type 1 is diagnostic; avoid listed drugs.']
    ],
    cap: '<b>Overview.</b> Read each beat in the same order: P, QRS, ST, T, QT. Step through the order, then overlay a pattern to see which leads change.'
  });
}

export const patterns = () => section({
  id: 'ecg-patterns', label: 'Section 4', title: 'The main patterns: ischemia, electrolytes, hypertrophy and blocks',
  t30: [
    'STEMI: new J-point elevation in 2 contiguous leads (≥1 mm; V2–V3 higher thresholds) with reciprocal change.',
    'Pericarditis: diffuse concave ST elevation, PR depression, no reciprocal change.',
    'Hyperkalemia: peaked T → flat P → wide QRS → sine wave; give calcium.',
    'Bundle branch blocks: QRS ≥120 ms; RBBB rsR′ in V1, LBBB broad QS in V1.',
    'Wellens and Brugada are pain-free or fever-unmasked warnings, not normal variants.'
  ],
  body: '<div class="grid2">' + card('STEMI vs mimics', table(['', 'STEMI', 'Pericarditis', 'Early repolarization'], [
    ['Distribution', 'Territory', 'Diffuse', 'Precordial, notched J'],
    ['ST shape', 'Convex or straight', 'Concave', 'Concave'],
    ['Reciprocal ↓', 'Yes', 'Only aVR, V1', 'No'],
    ['PR depression', 'No', 'Yes', 'No'],
    ['Evolution', 'Q waves, T inversion', 'Over days', 'Stable']
  ])) + card('STEMI equivalents', ul([
    'Posterior MI: ST depression V1–V3 with tall R (record V7–V9).',
    'De Winter: up-sloping ST depression with tall symmetric T in V1–V6 (proximal LAD).',
    'New LBBB or paced rhythm with concordant ST changes (modified Sgarbossa).',
    'ST elevation in aVR with diffuse ST depression: left main or 3-vessel disease.',
    'Hyperacute T waves before ST elevation: repeat the ECG every 15–30 minutes.'
  ])) + '</div><p class="note">' + def('Contiguous leads', 'Leads that look at the same wall: for example II, III and aVF, or V2 and V3.') + ' and ' + def('J point', 'The junction between the end of the QRS and the start of the ST segment; ST elevation is measured here.') + ' are defined in the AHA/ACCF/HRS statements (Wagner 2009; Rautaharju 2009). Potassium physiology is on the <a href="../renal/physiology.html#renal-k">nephrology page</a>; AV block and WPW are on the <a href="../cardio/physiology.html#pf-ecg">cardiology ECG figure</a>.<!-- VERIFY: STEMI and LVH voltage thresholds (VERIFY.md #103) --></p>',
  figs: [patternsFig()],
  wrong: [
    ['Coronary flow', 'STEMI', 'Transmural ischemia', 'ST ↑ contiguous leads, reciprocal ↓', 'Door-to-balloon time'],
    ['Pericardium', 'Acute pericarditis', 'Epicardial inflammation', 'Diffuse ST ↑, PR ↓, pleuritic pain', 'NSAID + colchicine'],
    ['K⁺ 3.5–5', 'Hyperkalemia', 'Faster repolarization, slower conduction', 'Peaked T, wide QRS', 'IV calcium first'],
    ['Na⁺ channel', 'Brugada', 'RVOT epicardial current imbalance', 'Coved ST ↑ V1–V2', 'Fever control, avoid Na-channel blockers'],
    ['Normal LV mass', 'LVH with strain', 'Pressure overload, subendocardial ischemia', 'High voltage, lateral ST ↓', 'Hypertension, AS, HCM']
  ],
  boxes: {
    pearl: ['A normal ECG does not exclude an acute MI: repeat it with ongoing pain.', 'In hyperkalemia, calcium stabilizes the membrane within minutes but does not lower K⁺.'],
    pit: ['Calling diffuse ST elevation pericarditis without checking for reciprocal depression and Q waves.', 'Ignoring ST elevation in aVR in a patient with chest pain and diffuse ST depression.'],
    hy: ['Posterior MI and de Winter T waves are STEMI equivalents: call the cath lab.']
  },
  case: { title: 'Weakness on dialysis day', stem: 'A 63-year-old man on hemodialysis missed two sessions. ECG: peaked T waves, absent P waves, QRS 150 ms. K⁺ 7.8 mmol/L.', qa: [
    ['First drug?', 'IV calcium (gluconate or chloride) to stabilize the myocardium, repeated if the ECG does not improve.'],
    ['Then?', 'Insulin with glucose and inhaled β-agonist to shift K⁺, then urgent dialysis to remove it.']
  ] },
  quiz: { title: 'Patterns quiz', qs: [
    { stem: 'Diffuse concave ST elevation with PR depression:', opts: ['STEMI', 'Pericarditis', 'LVH', 'Brugada'], ans: 'b', exp: 'No reciprocal change.' },
    { stem: 'Earliest ECG sign of hyperkalemia:', opts: ['Wide QRS', 'Peaked T waves', 'U waves', 'Long PR'], ans: 'b', exp: 'Then P flattening and QRS widening.' },
    { stem: 'rsR′ in V1 with QRS 130 ms:', opts: ['LBBB', 'RBBB', 'LAFB', 'WPW'], ans: 'b', exp: 'Right bundle.' },
    { stem: 'Pain-free, deeply inverted T in V2–V3 after chest pain:', opts: ['Benign', 'Wellens (proximal LAD)', 'Pericarditis', 'Hypokalemia'], ans: 'b', exp: 'Avoid stress testing.' },
    { stem: 'ST depression V1–V3 with tall R in V2:', opts: ['Anterior ischemia only', 'Posterior STEMI', 'RBBB', 'Normal'], ans: 'b', exp: 'Record V7–V9.' },
    { stem: 'Prominent U waves suggest:', opts: ['Hyperkalemia', 'Hypokalemia', 'Hypercalcemia', 'Pericarditis'], ans: 'b', exp: 'Replete K⁺ and Mg²⁺.' }
  ] },
  sources: [REF.thygesen, REF.wagner, REF.rautaharju, REF.hancock, REF.surawicz, REF.antz]
});

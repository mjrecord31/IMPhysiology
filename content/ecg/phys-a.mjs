// ECG, part A: paper, rate and intervals (with QTc calculator); lead placement and territories.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, line } from '../../build/author/svg.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';
import { strip } from './beat.mjs';
import { REF } from './refs.mjs';

const NORM = { r: 1, s: 0.15, q: 0.08, t: 0.3 };

// ======================= 1. Paper, rate and intervals =======================
function paperFig() {
  const X0 = 40, Y0 = 40, W = 560, H = 216, B = 190, xs = 0.2, ys = 80; // 8 px = 1 mm = 40 ms
  let s = '';
  for (let x = 0; x <= W; x += 8) s += line(X0 + x, Y0, X0 + x, Y0 + H, ` style="stroke:var(--c-art)" stroke-opacity="${x % 40 ? 0.12 : 0.32}"`);
  for (let y = 0; y <= H; y += 8) s += line(X0, Y0 + y, X0 + W, Y0 + y, ` style="stroke:var(--c-art)" stroke-opacity="${y % 40 ? 0.12 : 0.32}"`);
  const ALL = 'fast slow lqt af';
  const ink = ' style="stroke:var(--c-ink)" stroke-width="2"';
  s += g({ 'data-ovhide': ALL }, `<path d="${strip(X0, B, [80, 880, 1680, 2480], NORM, xs, ys, 2800)}" class="ln"${ink}/>`);
  const Rx = st => X0 + (st + 194) * xs; // R peak x for a beat starting at st
  const br = (x1, x2, y, l, cls = '') => line(x1, y, x2, y, ' style="stroke:var(--c-ink)" stroke-width="1.6"') + line(x1, y - 5, x1, y + 5, ' style="stroke:var(--c-ink)"') + line(x2, y - 5, x2, y + 5, ' style="stroke:var(--c-ink)"') + text((x1 + x2) / 2, y - 6, l, 'sl' + cls);
  s += g({ 'data-s': '1', 'data-only': '1' }, `<rect x="${X0 + 8 * 20}" y="${Y0 + 8 * 2}" width="8" height="8" class="ovfill" style="fill-opacity:.5"/><rect x="${X0 + 8 * 25}" y="${Y0 + 8 * 2}" width="40" height="40" class="ovfill" style="fill:none;stroke-width:2.5;stroke-dasharray:none"/>` + text(X0 + 8 * 20 + 4, Y0 + 10, '40 ms', 'ss', 'middle') + text(X0 + 8 * 25 + 46, Y0 + 40, '200 ms · 0.5 mV', 'ss', 'start'));
  s += g({ 'data-s': '2', 'data-only': '2', 'data-ovhide': ALL }, br(Rx(880), Rx(1680), 64, '4 big boxes → 300 / 4 = 75 /min'));
  const b2 = 880;
  s += g({ 'data-s': '3', 'data-only': '3', 'data-ovhide': ALL }, br(X0 + (b2 + 20) * xs, X0 + (b2 + 160) * xs, B + 40, 'PR'));
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': ALL }, br(X0 + (b2 + 160) * xs, X0 + (b2 + 250) * xs, B + 40, 'QRS'));
  s += g({ 'data-s': '5', 'data-only': '5', 'data-ovhide': ALL }, br(X0 + (b2 + 160) * xs, X0 + (b2 + 510) * xs, B + 58, 'QT'));
  s += stepBox('1', ALL, 286, 'Small box 1 mm = 40 ms and 0.1 mV; big box 5 mm = 200 ms and 0.5 mV', 'standard speed 25 mm/s and gain 10 mm/mV: check both before measuring');
  s += stepBox('2', ALL, 286, 'Rate = 300 / big boxes between R waves (or 1,500 / small boxes)', 'sequence 300 · 150 · 100 · 75 · 60 · 50; irregular rhythms: QRS in 10 s × 6');
  s += stepBox('3', ALL, 286, 'PR interval: start of P to start of QRS, normally 120–200 ms', 'long: AV block (see cardiology); short: pre-excitation or junctional rhythm');
  s += stepBox('4', ALL, 286, 'QRS: under 120 ms is narrow; 120 ms or more is wide', 'wide: bundle branch block, ventricular origin, pacing, hyperkalemia, sodium-channel drugs');
  s += stepBox('5', ALL, 286, 'QT: start of QRS to end of T; correct for rate (QTc)', 'quick check: a T wave ending after the midpoint of the RR interval suggests a long QT');
  s += g({ 'data-ov': 'fast' }, `<path d="${strip(X0, B, [40, 440, 840, 1240, 1640, 2040, 2440], { ...NORM, tpos: 120 }, xs, ys, 2800)}" class="ln acid" stroke-width="2"/>`) + sumBox('fast', 286, 'Two big boxes between R waves: 300 / 2 = 150 per minute', 'at 150 think atrial flutter with 2:1 block until proven otherwise');
  s += g({ 'data-ov': 'slow' }, `<path d="${strip(X0, B, [80, 1280, 2480], NORM, xs, ys, 2800)}" class="ln acid" stroke-width="2"/>`) + sumBox('slow', 286, 'Six big boxes between R waves: 300 / 6 = 50 per minute', 'sinus bradycardia: drugs (β-blockers, calcium blockers), hypothyroidism, athletes, sick sinus');
  s += g({ 'data-ov': 'lqt' }, `<path d="${strip(X0, B, [80, 880, 1680, 2480], { ...NORM, tpos: 300, tw: 55 }, xs, ys, 2800)}" class="ln acid" stroke-width="2"/>`) + sumBox('lqt', 286, 'T wave ends well past the middle of the RR interval: long QT', 'QTc above 500 ms (or a rise above 60 ms) marks a high torsades risk (Drew 2010): review drugs, K⁺, Mg²⁺');
  s += g({ 'data-ov': 'af' }, `<path d="${strip(X0, B, [60, 560, 980, 1700, 2080, 2560], { ...NORM, p: 0 }, xs, ys, 2800)}" class="ln acid" stroke-width="2"/>`) + sumBox('af', 286, 'Irregularly irregular RR with no P waves: atrial fibrillation', 'rate from a 10-second strip: QRS count × 6 (here about 6 per 2.8 s ≈ 130 /min)');
  return pfig({
    id: 'pf-paper', title: 'ECG paper: boxes, rate and intervals', tag: 'Stepwise · rate & QT overlays', w: 640, h: 340,
    label: 'ECG grid with a rhythm strip and measured intervals',
    desc: 'An ECG grid of 1 mm small boxes and 5 mm big boxes with a lead II rhythm strip at 75 per minute, brackets for the RR, PR, QRS and QT intervals, and overlays for a rate of 150, a rate of 50, a long QT and atrial fibrillation.',
    svg: s,
    steps: [
      ['Calibration', 'At 25 mm/s each small box is 40 ms and each big box 200 ms; at 10 mm/mV each small box is 0.1 mV.'],
      ['Rate', 'Count big boxes between consecutive R waves and divide 300 by that number.'],
      ['PR interval', 'Atrial depolarization plus the AV-node delay.'],
      ['QRS duration', 'Ventricular depolarization; normal conduction through both bundles is fast and narrow.'],
      ['QT interval', 'Ventricular depolarization plus repolarization; it shortens as heart rate rises, so it is rate-corrected.']
    ],
    overlays: [
      ['fast', 'Rate 150', 'Regular narrow complex at 150: look for flutter waves in II, III, aVF and V1.'],
      ['slow', 'Rate 50', 'Count six big boxes; check for AV block and drugs.'],
      ['lqt', 'Long QT', 'Measure in the lead with the longest QT (often II or V5) and use the tangent method for the T-wave end.'],
      ['af', 'Irregular', 'Box-counting fails with irregular rhythms; count complexes over 10 seconds.']
    ],
    cap: '<b>Overview.</b> Everything on the ECG is a time or a voltage measured on this grid. Step through calibration and intervals, then overlay a rate or rhythm.'
  });
}

const qtcCard = `<div class="scoregrid"><div class="scorecard" id="qtc"><h3>Rate and corrected QT</h3>
<div class="calcrow"><label for="qtc-qt">QT (ms)</label><input id="qtc-qt" type="number" min="200" max="800" step="10" value="440"></div>
<div class="calcrow"><label for="qtc-hr">Heart rate (/min)</label><input id="qtc-hr" type="number" min="20" max="250" step="1" value="90"></div>
<div class="calcrow"><label for="qtc-sex">Sex</label><select id="qtc-sex"><option value="m">Male</option><option value="f">Female</option></select></div>
<div class="calcrow"><label for="qtc-qrs">QRS (ms, optional)</label><input id="qtc-qrs" type="number" min="60" max="250" step="10" placeholder="ms"></div>
<div class="score-out"><div class="smallcaps">QTc Bazett · Fridericia</div><div class="score" id="qtc-total">-</div><div class="interp" id="qtc-interp"></div></div>
<button class="btn-reset" type="button" data-reset="qtc">Reset to example</button>
<p class="note">Bazett QT/√RR over-corrects at fast rates; Fridericia QT/∛RR is preferred above about 90/min. Prolonged: QTc ≥450 ms (men) or ≥460 ms (women) (Rautaharju 2009).<!-- VERIFY: QTc thresholds (VERIFY.md #102) --></p></div>
<div class="scorecard"><h3>Acting on a long QT</h3><ul class="checklist"><li>QTc above 500 ms or a rise of more than 60 ms from baseline: high risk of torsades (Drew 2010).</li><li>Stop or swap QT-prolonging drugs; check the <a href="../pharm/anatomy.html#anat-qt">QT drug map</a>.</li><li>Keep K⁺ about 4 or higher and Mg²⁺ normal.</li><li>Wide QRS: the QT includes the longer depolarization; use the JT interval or a QRS-adjusted QT.</li><li>Torsades: IV magnesium; overdrive pacing or isoproterenol if pause-dependent.</li></ul></div></div>`;

export const paper = () => section({
  id: 'ecg-paper', label: 'Section 1', title: 'ECG paper, rate and intervals',
  t30: [
    'Small box 40 ms / 0.1 mV; big box 200 ms / 0.5 mV (25 mm/s, 10 mm/mV).',
    'Rate = 300 / big boxes; irregular rhythm: complexes in 10 s × 6.',
    'PR 120–200 ms; QRS under 120 ms; QTc under about 450 (men) or 460 (women).',
    'QTc above 500 ms is the action threshold for torsades risk.',
    'Read every ECG in the same order: rate, rhythm, axis, intervals, P–QRS–ST–T.'
  ],
  body: '<div class="grid2">' + card('Normal values (adults)', table(['Measure', 'Normal', 'Abnormal suggests'], [
    ['Rate', '60–100 /min', 'Brady- or tachyarrhythmia'],
    ['P wave', 'under 120 ms, under 2.5 mm in II', 'Atrial enlargement'],
    ['PR', '120–200 ms', 'Long: AV block · short: pre-excitation'],
    ['QRS', 'under 120 ms', 'BBB, ventricular origin, hyperkalemia, Na-channel drugs'],
    ['QTc', 'under about 450 (M) / 460 (F) ms', 'Drugs, low K⁺/Mg²⁺/Ca²⁺, congenital LQTS']
  ])) + card('A systematic read', ul([
    '<b>Rate</b> and <b>rhythm</b>: P before every QRS, QRS after every P?',
    '<b>Axis</b>: leads I and aVF (Section 3).',
    '<b>Intervals</b>: PR, QRS, QT.',
    '<b>Morphology</b>: P, Q waves, R progression V1→V6, ST segments, T waves (Section 4).',
    '<b>Compare</b> with an old ECG; most errors are omissions, not misreads.'
  ])) + '</div><p class="note">' + def('QTc', 'QT corrected for heart rate, usually by Bazett (QT/√RR) or Fridericia (QT/∛RR) with RR in seconds.') + ' and ' + def('RR interval', 'Time between consecutive R waves; 60 / heart rate in seconds.') + ' are calculated below. The conduction system and AV blocks are on the <a href="../cardio/physiology.html#pf-ecg">cardiology ECG figure</a>.</p>',
  figs: [paperFig()],
  after: qtcCard,
  wrong: [
    ['Calibration 25 mm/s', 'Paper speed 50 mm/s', 'Everything looks twice as wide', 'False wide QRS, slow rate', 'Check the printed settings'],
    ['QT adapts to rate', 'Drug-induced long QT', 'hERG (IKr) block', 'QTc above 500, torsades', 'Stop drug, Mg²⁺, K⁺'],
    ['Narrow QRS', 'Wide QRS', 'Slow ventricular spread', 'QRS ≥120 ms', 'BBB vs VT vs hyperkalemia'],
    ['PR 120–200', 'Short PR + delta wave', 'Accessory pathway', 'Pre-excitation', 'Avoid AV-nodal blockers in pre-excited AF'],
    ['Regular sinus', 'Atrial fibrillation', 'Chaotic atrial activity', 'Irregular RR, no P waves', 'Rate from a 10-s count']
  ],
  boxes: {
    pearl: ['A regular narrow tachycardia at exactly about 150 is atrial flutter with 2:1 block until proven otherwise.', 'The QT shortens with rate: never call it long without correcting.'],
    pit: ['Trusting the machine QTc in AF, BBB or with U waves.', 'Missing a long QT because Bazett was used at a slow rate (under-correction is less of a problem than at fast rates).'],
    hy: ['Get a baseline ECG before starting QT-prolonging drugs in inpatients with other risk factors.']
  },
  case: { title: 'Syncope on a new antibiotic', stem: 'A 72-year-old woman on furosemide started levofloxacin and ondansetron 2 days ago and fainted. K⁺ 3.1 mmol/L, Mg²⁺ 1.5 mg/dL. QT 520 ms at a rate of 60.', qa: [
    ['QTc?', 'At 60/min RR = 1 s, so QTc = 520 ms by any formula: markedly prolonged.'],
    ['Plan?', 'Telemetry, stop levofloxacin and ondansetron, replete K⁺ and Mg²⁺, IV magnesium if torsades appears.']
  ] },
  quiz: { title: 'Paper and intervals quiz', qs: [
    { stem: 'Three big boxes between R waves:', opts: ['75', '100', '150', '60'], ans: 'b', exp: '300 / 3.' },
    { stem: 'One small box at standard speed:', opts: ['20 ms', '40 ms', '100 ms', '200 ms'], ans: 'b', exp: '1 mm at 25 mm/s.' },
    { stem: 'Normal PR interval:', opts: ['80–120 ms', '120–200 ms', '200–280 ms', 'under 100 ms'], ans: 'b', exp: 'AV-node delay.' },
    { stem: 'QTc threshold for high torsades risk:', opts: ['400 ms', '440 ms', '500 ms', '600 ms'], ans: 'c', exp: 'Drew 2010.' },
    { stem: 'Rate of an irregular rhythm is best estimated by:', opts: ['300 / big boxes', 'QRS count in 10 s × 6', 'PR interval', 'Machine only'], ans: 'b', exp: 'Box methods assume regularity.' }
  ] },
  sources: [REF.kligfield, REF.rautaharju, REF.drew]
});

// ======================= 2. Lead placement and territories =======================
function leadsFig() {
  let s = '';
  s += `<path d="M196 36 C196 56 186 64 160 70 C120 78 92 88 84 112 L78 372 M264 36 C264 56 274 64 300 70 C340 78 368 88 376 112 L382 372" class="wall"/>`;
  s += line(230, 76, 230, 236, ' style="stroke:var(--c-tisln)" stroke-width="5" stroke-linecap="round"') + text(230, 254, 'sternum', 'ss');
  [[110, '2nd ICS'], [138, '3rd'], [165, '4th ICS'], [192, '5th ICS']].forEach(([y, l]) => { s += `<path d="M100 ${y} C150 ${y - 10} 200 ${y + 2} 230 ${y} C260 ${y + 2} 310 ${y - 10} 362 ${y}" fill="none" style="stroke:var(--c-tisln)" stroke-dasharray="3 4"/>` + text(96, y + 4, l, 'ss', 'end'); });
  [[300, 'MCL'], [338, 'AAL'], [368, 'MAL']].forEach(([x, l]) => { s += line(x, 210, x, 300, ' style="stroke:var(--line)" stroke-dasharray="2 4"') + text(x, 314, l, 'ss'); });
  const el = (x, y, l, cls = 'nerve', dy = -12) => `<circle cx="${x}" cy="${y}" r="7.5" class="${cls}" fill-opacity=".85"/>` + text(x, y + dy, l, 'sl');
  const V = [[218, 165, 'V1'], [242, 165, 'V2'], [271, 179, 'V3'], [300, 192, 'V4'], [338, 194, 'V5'], [368, 196, 'V6']];
  s += V.map(([x, y, l]) => el(x, y, l, 'art', l === 'V1' || l === 'V2' ? -12 : 20)).join('');
  s += el(96, 98, 'RA', 'nerve', -12) + el(364, 98, 'LA', 'nerve', -12) + el(130, 360, 'RL', 'tis', -12) + el(330, 360, 'LL', 'nerve', -12) + text(130, 384, '(ground)', 'ss');
  // territories
  const T = [['Inferior', 'II · III · aVF', 'RCA (or LCx)'], ['Lateral', 'I · aVL · V5–V6', 'LCx or diagonal'], ['Septal', 'V1–V2', 'proximal LAD'], ['Anterior', 'V3–V4', 'LAD'], ['aVR', 'ST ↑ in aVR', 'left main or 3-vessel'], ['Right ventricle', 'V4R', 'proximal RCA'], ['Posterior', 'V7–V9', 'LCx or RCA']];
  T.forEach(([a, b, c], i) => { const y = 64 + i * 44; s += text(432, y, a + ' · ' + b, 'sl', 'start') + text(432, y + 15, c, 'ss', 'start'); });
  const ALL = 'rev high right post';
  s += g({ 'data-s': '1', 'data-only': '1' }, `<path d="M96 98 L364 98 L330 360 Z" fill="none" style="stroke:var(--c-nerve)" stroke-width="2" stroke-dasharray="6 4"/>` + text(230, 290, 'Einthoven triangle', 'sl nerve'));
  s += g({ 'data-s': '2', 'data-only': '2' }, `<rect x="204" y="152" width="52" height="26" rx="8" class="ovfill" style="fill:none"/>`);
  s += g({ 'data-s': '3', 'data-only': '3' }, `<rect x="258" y="166" width="56" height="40" rx="8" class="ovfill" style="fill:none"/>`);
  s += g({ 'data-s': '4', 'data-only': '4' }, `<rect x="324" y="180" width="58" height="30" rx="8" class="ovfill" style="fill:none"/>`);
  s += g({ 'data-s': '5', 'data-only': '5' }, `<rect x="424" y="44" width="210" height="${44 * 7}" rx="10" class="ovfill" style="fill:none"/>`);
  s += stepBox('1', ALL, 394, 'Limb electrodes on the limbs (or limb roots): RA, LA, LL; RL is the ground', 'they build six frontal leads: I, II, III and the augmented aVR, aVL, aVF');
  s += stepBox('2', ALL, 394, 'V1 and V2: 4th intercostal space either side of the sternum', 'find the angle of Louis → 2nd rib → count down to the 4th space');
  s += stepBox('3', ALL, 394, 'V4: 5th intercostal space, midclavicular line; V3 halfway between V2 and V4', 'in women, place V3–V6 under the breast, not on it (Kligfield 2007)');
  s += stepBox('4', ALL, 394, 'V5 and V6: same horizontal level as V4, anterior and midaxillary lines', 'not following the rib up into the axilla');
  s += stepBox('5', ALL, 394, 'Leads that share a territory are "contiguous": read them together', 'ST elevation must appear in two contiguous leads to call a STEMI');
  s += g({ 'data-ov': 'rev' }, `<path d="M104 92 C200 60 260 60 356 92 M356 104 C260 136 200 136 104 104" class="ln acid" stroke-width="2.4"/>`) + sumBox('rev', 394, 'RA/LA reversal: lead I is inverted (negative P, QRS and T) and aVR looks upright', 'mimics dextrocardia; precordial R progression is normal in reversal but not in dextrocardia');
  s += g({ 'data-ov': 'high' }, `<circle cx="218" cy="110" r="7" class="acid"/><circle cx="242" cy="110" r="7" class="acid"/>` + line(218, 118, 218, 156, ' style="stroke:var(--c-acid)" stroke-dasharray="3 3"') + text(258, 106, 'too high', 'sl acid', 'start')) + sumBox('high', 394, 'V1–V2 placed in the 2nd space: rSr′, negative P and T waves in V1–V2', 'mimics incomplete RBBB, septal infarct or Brugada; re-site the electrodes and repeat');
  s += g({ 'data-ov': 'right' }, `<circle cx="160" cy="192" r="7.5" class="acid"/>` + text(160, 214, 'V4R', 'sl acid')) + sumBox('right', 394, 'Right-sided leads: V4R at the right 5th space, midclavicular line', 'record with every inferior STEMI: ST elevation ≥1 mm in V4R means RV infarction (preload-dependent)');
  s += g({ 'data-ov': 'post' }, `<path d="M382 196 L414 196" class="ln acid" stroke-width="2.4" marker-end="url(#fleads-acid)"/>` + text(400, 182, 'V7–V9', 'sl acid')) + sumBox('post', 394, 'Posterior leads V7–V9 at the V6 level: posterior axillary, scapular tip, paraspinal', 'ST depression V1–V3 with tall R waves may be a posterior STEMI; ST ↑ ≥0.5 mm in V7–V9 confirms');
  return pfig({
    id: 'pf-leads', prefix: 'fleads', title: 'Lead placement and the territories they see', tag: 'Stepwise placement · error & extra-lead overlays', w: 640, h: 448,
    label: 'Chest electrode positions and coronary territories',
    desc: 'Front view of the chest with the intercostal spaces and the midclavicular, anterior axillary and midaxillary lines, showing limb electrodes RA, LA, LL and RL and precordial electrodes V1 to V6, a list of lead groups with their coronary territories, and overlays for arm-lead reversal, high V1–V2 placement, right-sided V4R and posterior V7–V9 leads.',
    svg: s,
    steps: [
      ['Limb leads', 'Three electrodes on the limbs form the frontal-plane leads; the right leg electrode is only a reference.'],
      ['V1–V2', 'Counting from the sternal angle avoids the commonest error: placing them too high.'],
      ['V3–V4', 'V4 is placed before V3, which sits midway.'],
      ['V5–V6', 'Same horizontal plane as V4.'],
      ['Territories', 'Group leads by the wall they face; the culprit artery follows the wall.']
    ],
    overlays: [
      ['rev', 'Arm reversal', 'The commonest limb-lead error; suspect it when lead I is entirely negative.'],
      ['high', 'High V1–V2', 'Pseudo-patterns disappear when the electrodes are moved to the 4th space.'],
      ['right', 'V4R', 'RV infarction: avoid nitrates and diuretics; give fluid for hypotension.'],
      ['post', 'V7–V9', 'Posterior MI is a STEMI equivalent.']
    ],
    cap: '<b>Overview.</b> Twelve leads are twelve viewpoints; reliable placement makes them comparable. Step through the electrodes, then overlay a placement error or an extra lead.'
  });
}

export const leads = () => section({
  id: 'ecg-leads', label: 'Section 2', title: 'Lead placement and coronary territories',
  t30: [
    'V1–V2: 4th intercostal space at the sternal edges; V4: 5th space, midclavicular line; V3 between; V5–V6 level with V4.',
    'Inferior II, III, aVF (RCA); lateral I, aVL, V5–V6 (LCx); septal V1–V2 and anterior V3–V4 (LAD).',
    'Arm reversal: lead I upside down, aVR upright.',
    'Add V4R with inferior STEMI and V7–V9 when V1–V3 show ST depression.',
    'Reciprocal changes (opposite wall) make an ST elevation more likely to be infarction.'
  ],
  body: '<div class="grid2">' + card('Reciprocal pairs', table(['ST elevation in', 'Reciprocal depression in'], [
    ['Inferior (II, III, aVF)', 'aVL (often the earliest clue), I'],
    ['High lateral (I, aVL)', 'III, aVF'],
    ['Anterior (V1–V4)', 'Inferior leads (variable)'],
    ['Posterior (V7–V9)', 'V1–V3 (with tall R waves)']
  ])) + card('Placement errors that change diagnoses', ul([
    'RA/LA reversal: negative lead I; mimics dextrocardia.',
    'V1–V2 too high: pseudo-RBBB, pseudo-septal infarct, pseudo-Brugada.',
    'Precordial leads on the breast or too low: poor R-wave progression.',
    'Limb electrodes on the torso (monitoring position) alter axis and inferior voltages.',
    'Always note "right-sided" or "posterior" on extra-lead tracings.'
  ])) + '</div><p class="note">The coronary arteries themselves are drawn on the <a href="../cardio/anatomy.html">cardiology anatomy explorer</a>.</p>',
  figs: [leadsFig()],
  wrong: [
    ['Correct electrodes', 'RA/LA reversal', 'Lead I mirrored', 'Negative P and QRS in I', 'Repeat with correct placement'],
    ['4th intercostal V1–V2', 'High placement', 'Leads look down on the RVOT', 'rSr′, T inversion V1–V2', 'Mimics Brugada'],
    ['RV perfusion', 'RV infarction', 'Proximal RCA occlusion', 'Inferior STEMI + ST ↑ V4R, hypotension', 'Fluids; avoid nitrates'],
    ['Posterior wall', 'Posterior STEMI', 'LCx or RCA occlusion', 'ST ↓ V1–V3, tall R', 'Record V7–V9; reperfuse'],
    ['Left main flow', 'Left main / 3-vessel ischemia', 'Diffuse subendocardial ischemia', 'ST ↑ aVR with widespread ST ↓', 'Urgent cardiology review']
  ],
  boxes: {
    pearl: ['ST depression in aVL can be the first sign of an inferior STEMI.', 'In inferior STEMI, ST elevation in III greater than II suggests RCA rather than LCx.'],
    pit: ['Calling a posterior STEMI "anterior ischemia" because only V1–V3 ST depression is seen.'],
    hy: ['Inferior STEMI with hypotension after nitroglycerin: think RV infarction and give volume.']
  },
  case: { title: 'Inferior STEMI with hypotension', stem: 'A 66-year-old man has ST elevation in II, III and aVF (III greater than II) and ST depression in aVL. BP falls to 78/50 after sublingual nitroglycerin; lungs are clear, JVP raised.', qa: [
    ['Which extra lead?', 'V4R: ST elevation of 1 mm or more indicates right-ventricular infarction from a proximal RCA occlusion.'],
    ['Management?', 'Emergency reperfusion, IV fluid for preload, avoid nitrates and diuretics, watch for AV block.']
  ] },
  quiz: { title: 'Leads quiz', qs: [
    { stem: 'V1 is placed at the:', opts: ['2nd ICS right sternal edge', '4th ICS right sternal edge', '5th ICS midclavicular line', '4th ICS left midaxillary'], ans: 'b', exp: '4th space.' },
    { stem: 'Inferior leads:', opts: ['I, aVL', 'II, III, aVF', 'V1–V2', 'V5–V6'], ans: 'b', exp: 'Usually RCA.' },
    { stem: 'Negative P, QRS and T in lead I with normal R progression:', opts: ['Dextrocardia', 'Arm-lead reversal', 'Lateral MI', 'Hyperkalemia'], ans: 'b', exp: 'Swap RA and LA.' },
    { stem: 'ST depression V1–V3 with tall R waves; next step:', opts: ['V4R', 'V7–V9', 'Repeat in 1 week', 'Echo only'], ans: 'b', exp: 'Posterior STEMI.' },
    { stem: 'Earliest reciprocal change in inferior STEMI:', opts: ['V1', 'aVL', 'aVR', 'V6'], ans: 'b', exp: 'aVL faces the opposite direction.' }
  ] },
  sources: [REF.kligfield, REF.wagner]
});

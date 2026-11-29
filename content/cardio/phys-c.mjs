// Cardiology physiology, part C: hemodynamics & PA catheter (with Fick calculator), shock phenotypes, murmurs.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';
import { scale, smooth, text, line, path, g, r1 } from '../../build/author/svg.mjs';

// ======================= 7. PA catheter =======================
const fy = scale(0, 60, 300, 70);
const PAN = [[40, 'RA'], [180, 'RV'], [320, 'PA'], [460, 'PCWP']];
function wave(x0, shape) { // two beats across a 130-px panel
  const pts = [];
  for (let b = 0; b < 2; b++) shape.forEach(([f, v]) => { if (b === 1 && f === 0) return; pts.push([x0 + 4 + (b + f) * 61, fy(Math.max(0, v))]); });
  return smooth(pts, 0.4);
}
const RA = (m, vA = 3, yD = 1) => [[0, m], [0.1, m + 3], [0.2, m + 0.5], [0.25, m + 1.8], [0.45, m - 3], [0.7, m + vA], [0.85, m - 3 * yD], [1, m]];
const RV = (s, d) => [[0, d], [0.1, d + 1], [0.18, s * 0.8], [0.3, s], [0.45, s * 0.6], [0.55, Math.max(d - 2, 0)], [0.7, d - 1], [0.9, d], [1, d]];
const PA = (s, d) => [[0, d + 1], [0.12, d], [0.2, s * 0.9], [0.3, s], [0.45, (s + d) / 2 + 3], [0.48, (s + d) / 2], [0.52, (s + d) / 2 + 1.5], [0.8, d + 3], [1, d + 1]];
const PW = (m, vA = 3) => [[0, m], [0.15, m + 2], [0.4, m - 1.5], [0.7, m + vA], [0.85, m - 1.5], [1, m]];
function pacFig() {
  let s = '';
  PAN.forEach(([x, l], i) => {
    s += g({ 'data-s': String(i + 1) }, `<rect x="${x}" y="60" width="130" height="250" rx="8" style="fill:var(--blue)" fill-opacity=".07"/>`);
    [0, 20, 40, 60].forEach(v => { s += line(x, fy(v), x + 130, fy(v), ' style="stroke:var(--line)"'); });
    s += text(x + 65, 52, l, 'sh');
  });
  [0, 20, 40, 60].forEach(v => { s += text(34, fy(v) + 4, v, 'ss', 'end'); });
  s += text(14, 185, 'mmHg', 'ss', 'middle', ' transform="rotate(-90 14 185)"');
  const set = (k, ra, rv, pa, pw, nums, cls) => g(k ? { 'data-ov': k } : { 'data-ovhide': 'tamp rvmi mr pe' },
    path(wave(40, ra), 'ln ' + cls, ' stroke-width="2.4"') + path(wave(180, rv), 'ln ' + cls, ' stroke-width="2.4"') + path(wave(320, pa), 'ln ' + cls, ' stroke-width="2.4"') + path(wave(460, pw), 'ln ' + cls, ' stroke-width="2.4"') +
    nums.map((n, i) => text(PAN[i][0] + 65, 330, n, 'sl ' + cls)).join(''));
  s += set('', RA(4), RV(25, 4), PA(25, 10), PW(9), ['2–6', '15–30 / 2–8', '15–30 / 4–12', '6–12'], 'base');
  s += set('tamp', RA(18, 2, 0.15), RV(32, 18), PA(32, 19), PW(18, 2), ['18', '32 / 18', '32 / 19', '18'], 'art');
  s += set('rvmi', RA(16, 4), RV(24, 15), PA(22, 11), PW(9), ['16', '24 / 15', '22 / 11', '9'], 'art');
  s += set('mr', RA(8), RV(45, 8), PA(50, 26), PW(25, 22), ['8', '45 / 8', '50 / 26', 'mean 25, v 47'], 'art');
  s += set('pe', RA(12), RV(55, 12), PA(55, 22), PW(7), ['12', '55 / 12', '55 / 22', '7'], 'art');
  s += text(PAN[0][0] + 65, 72 + 8, 'a  c  v', 'ss') + text(PAN[2][0] + 98, fy(19) - 2, 'notch', 'ss');
  s += g({ 'data-s': '5' }, `<rect x="40" y="344" width="550" height="48" rx="8" class="box"/>` + text(315, 364, 'Fick: CO = VO₂ / (CaO₂ − CvO₂) · CaO₂ ≈ 1.34 × Hb × SaO₂', 'sl') + text(315, 382, 'SVR = 80 × (MAP − RAP) / CO   ·   PVR (Wood units) = (mPAP − PCWP) / CO', 'sl'));
  return pfig({
    id: 'pf-pac', title: 'Pulmonary artery catheter: waveforms and calculations', tag: 'Stepwise · hemodynamic profile overlays', w: 640, h: 400,
    label: 'Pulmonary artery catheter pressure waveforms', desc: 'Right atrial, right ventricular, pulmonary artery and wedge pressure waveforms recorded as the catheter is advanced, with normal values, the Fick and resistance formulas, and overlays for tamponade, right ventricular infarction, severe mitral regurgitation and pulmonary embolism.',
    svg: s,
    steps: [
      ['Right atrium', 'Mean 2–6 mmHg with a, c and v waves and x and y descents. RA pressure ≈ CVP ≈ RV end-diastolic pressure when the tricuspid valve is normal.'],
      ['Right ventricle', 'Systolic 15–30, end-diastolic 2–8 mmHg. Diastolic pressure starts near zero and rises as the RV fills; the diastolic level matches the RA.'],
      ['Pulmonary artery', 'Systolic 15–30, diastolic 4–12 mmHg. The step-up in diastolic pressure (PA diastolic above RV diastolic) and a dicrotic notch identify the PA. Mean PA pressure above 20 mmHg defines pulmonary hypertension.'],
      ['Wedge (PCWP)', 'With the balloon inflated, the catheter sees the pulmonary veins and LA through a static column of blood: mean 6–12 mmHg, approximating LA pressure and (without mitral disease) LVEDP. Read it at end-expiration.'],
      ['Output and resistance', 'Thermodilution or Fick gives cardiac output (normal 4–8 L/min; CI 2.5–4 L/min/m²). SVR 800–1200 dyn·s·cm⁻⁵; PVR is normally under 2 Wood units. Mixed venous O₂ saturation (normally about 65–75%) falls when delivery is inadequate for demand.']
    ],
    overlays: [
      ['tamp', 'Cardiac tamponade', 'The pericardium limits total heart volume: diastolic pressures equalize (RA ≈ RV diastolic ≈ PA diastolic ≈ PCWP, here about 18 mmHg). The x descent is preserved and the y descent blunted because the heart cannot fill in early diastole.'],
      ['rvmi', 'RV infarction', 'High RA pressure with a normal or low PCWP (RA:PCWP ratio high) and low output. The failing RV cannot fill the left heart; give volume cautiously and avoid nitrates.'],
      ['mr', 'Acute severe MR', 'Giant v waves on the wedge tracing reflect regurgitant volume entering a non-dilated LA. The PA tracing can show a reflected v wave; PA pressure rises passively.'],
      ['pe', 'Pulmonary embolism / precapillary PH', 'High PA systolic and diastolic pressures with a normal PCWP: a large gap between PA diastolic and wedge pressure means precapillary disease. RV pressure overload follows.']
    ],
    cap: '<b>Overview.</b> As the catheter floats from RA to wedge position, each chamber has a typical waveform and pressure. Step through, then overlay a hemodynamic profile.'
  });
}

const fickCard = `<div class="scoregrid"><div class="scorecard" id="fick"><h3>Fick cardiac output and SVR</h3>
<div class="calcrow"><label for="fick-hb">Hemoglobin (g/dL)</label><input id="fick-hb" type="number" min="1" step="0.1" value="13"></div>
<div class="calcrow"><label for="fick-sa">Arterial SaO₂ (%)</label><input id="fick-sa" type="number" min="1" max="100" step="1" value="97"></div>
<div class="calcrow"><label for="fick-sv">Mixed venous SvO₂ (%)</label><input id="fick-sv" type="number" min="1" max="100" step="1" value="70"></div>
<div class="calcrow"><label for="fick-bsa">BSA (m²)</label><input id="fick-bsa" type="number" min="0.5" step="0.01" value="1.9"></div>
<div class="calcrow"><label for="fick-vo2">VO₂ (mL/min; blank = 125 × BSA)</label><input id="fick-vo2" type="number" min="50" step="1" placeholder="assumed"></div>
<div class="calcrow"><label for="fick-map">MAP (mmHg)</label><input id="fick-map" type="number" min="10" step="1" value="80"></div>
<div class="calcrow"><label for="fick-rap">RAP / CVP (mmHg)</label><input id="fick-rap" type="number" min="0" step="1" value="6"></div>
<div class="score-out"><div class="smallcaps">Cardiac output · cardiac index · SVR</div><div class="score" id="fick-total">-</div><div class="interp" id="fick-interp"></div></div>
<button class="btn-reset" type="button" data-reset="fick">Reset to example</button>
<p class="note">Assumed VO₂ (125 mL/min/m²) can be badly wrong in sepsis, fever, sedation or paralysis; thermodilution is unreliable with severe TR or intracardiac shunts. Dissolved O₂ is ignored.</p></div>
<div class="scorecard"><h3>Reading the numbers</h3><ul class="checklist"><li>Low output + high SVR + high PCWP: cardiogenic (cold and wet).</li><li>Low output + high SVR + low PCWP: hypovolemic.</li><li>High or normal output + low SVR: distributive.</li><li>SvO₂ falls when delivery falls relative to demand; a high SvO₂ in sepsis can mean impaired extraction.</li><li>The a–v O₂ difference is the denominator: a wide difference means low output.</li></ul></div></div>`;
export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{fick:function(){
  var hb=num('fick-hb'),sa=num('fick-sa')/100,sv=num('fick-sv')/100,bsa=num('fick-bsa'),vo2=num('fick-vo2'),map=num('fick-map'),rap=num('fick-rap');
  if(![hb,sa,sv,bsa].every(isFinite)||sa<=sv){$('fick-total').textContent='-';$('fick-interp').textContent='Enter Hb, SaO2 > SvO2 and BSA.';return;}
  if(!isFinite(vo2))vo2=125*bsa;
  var ca=1.34*hb*sa,cv=1.34*hb*sv,co=vo2/((ca-cv)*10),ci=co/bsa,svr=(isFinite(map)&&isFinite(rap))?80*(map-rap)/co:NaN;
  $('fick-total').textContent=co.toFixed(1)+' L/min · '+ci.toFixed(1)+' · '+(isFinite(svr)?Math.round(svr):'-');
  var t=ci<2.2?tier('high','Low index'):ci<2.5?tier('mid','Borderline'):tier('low','Normal index');
  $('fick-interp').innerHTML=t+' CaO₂ '+ca.toFixed(1)+' and CvO₂ '+cv.toFixed(1)+' mL/dL (a–v difference '+(ca-cv).toFixed(1)+'). '+(isFinite(svr)?'SVR '+(svr>1200?'high':svr<800?'low':'normal')+' (800–1200 dyn·s·cm⁻⁵).':'');
}});
</script>
`;
// The calculator script must run before site.js wires calculators, so it is injected before site.js by the assembler.

// ======================= 8. Shock phenotypes =======================
function shockFig() {
  const rows = [['co', 'Cardiac output'], ['svr', 'SVR'], ['pcwp', 'PCWP (left filling)'], ['cvp', 'CVP / RAP (right filling)'], ['svo2', 'SvO₂']];
  const X = v => 380 + v * 80, Y = i => 80 + i * 46;
  let s = ['↓↓', '↓', 'normal', '↑', '↑↑'].map((l, i) => text(X(i - 2), 56, l, 'sl')).join('');
  rows.forEach(([, l], i) => { s += text(205, Y(i) + 4, l, 'sl', 'end') + `<line x1="${X(-2)}" y1="${Y(i)}" x2="${X(2)}" y2="${Y(i)}" style="stroke:var(--line)" stroke-width="8" stroke-linecap="round"/>` + [-2, -1, 0, 1, 2].map(v => `<circle cx="${X(v)}" cy="${Y(i)}" r="2.5" style="fill:var(--c-mut)"/>`).join(''); });
  const set = (k, vals, label) => g(k ? { 'data-ov': k } : { 'data-ovhide': 'lv rv hypo dist obst' }, vals.map((v, i) => `<circle cx="${X(v)}" cy="${Y(i)}" r="10" class="${k ? 'art' : 'horm'}"/>`).join('') + text(380, 316, label, 'sl' + (k ? ' art' : '')));
  s += set('', [0, 0, 0, 0, 0], 'Normal: CI 2.5–4, SVR 800–1200, PCWP 6–12, RAP 2–6, SvO₂ 65–75%');
  s += set('lv', [-2, 2, 2, 1, -2], 'Cardiogenic (LV): cold and wet');
  s += set('rv', [-2, 1, -1, 2, -2], 'Cardiogenic (RV): high RAP, low or normal PCWP');
  s += set('hypo', [-2, 2, -2, -2, -2], 'Hypovolemic: cold and dry');
  s += set('dist', [1, -2, -1, -1, 1], 'Distributive (resuscitated sepsis): warm, low SVR');
  s += set('obst', [-2, 2, 1, 2, -2], 'Obstructive (tamponade): equalized filling pressures');
  return pfig({
    id: 'pf-shock', title: 'Shock phenotypes at a glance', tag: 'Phenotype overlays', w: 640, h: 330,
    label: 'Hemodynamic profiles of shock', desc: 'Five hemodynamic variables (cardiac output, systemic vascular resistance, wedge pressure, central venous pressure and mixed venous saturation) shown as positions from very low to very high, with overlays for cardiogenic, hypovolemic, distributive and obstructive shock.',
    svg: s,
    overlays: [
      ['lv', 'Cardiogenic (LV)', 'Pump failure: low output, compensatory vasoconstriction (high SVR), high left filling pressure (pulmonary edema), low SvO₂ from high extraction. SCAI stages describe severity.', 'Dots show the direction and size of change from normal.'],
      ['rv', 'Cardiogenic (RV)', 'RV infarction, massive PE or decompensated pulmonary hypertension: high RAP with a normal or low PCWP because the RV cannot fill the left heart.', 'Dots show the direction and size of change from normal.'],
      ['hypo', 'Hypovolemic', 'Low preload on both sides: low RAP and PCWP, low output, high SVR, low SvO₂. Responds to volume (or blood).', 'Dots show the direction and size of change from normal.'],
      ['dist', 'Distributive', 'Vasodilation (sepsis, anaphylaxis, adrenal crisis): low SVR with normal or high output once volume is given. SvO₂ can be normal or high from impaired extraction. Before resuscitation, output may be low.', 'Dots show the direction and size of change from normal.'],
      ['obst', 'Obstructive', 'Tamponade, tension pneumothorax or massive PE block filling or outflow. Tamponade equalizes diastolic pressures; PE raises RAP with a low PCWP. Relieve the obstruction.', 'Dots show the direction and size of change from normal.']
    ],
    cap: '<b>Overview.</b> Four mechanisms of shock produce recognizable hemodynamic patterns. Choose a phenotype to see how each variable moves; mixed shock is common.'
  });
}

// ======================= 9. Murmurs =======================
function murmurFig() {
  const B = 210, S1 = 100, S2 = 330, S1b = 560;
  const tick = (x, l, cls = '') => [0, 1, 2].map(i => line(x + i * 3, B - 22, x + i * 3, B + 22, ' style="stroke:var(--c-ink)" stroke-width="2"')).join('') + text(x + 3, B + 40, l, 'sl' + cls);
  let s = line(60, B, 600, B, ' style="stroke:var(--c-mut)"') + tick(S1, 'S1') + tick(S2, 'S2') + tick(S1b, 'S1');
  s += text((S1 + S2) / 2, 70, 'Systole', 'sh') + text((S2 + S1b) / 2, 70, 'Diastole', 'sh');
  s += `<rect x="${S1}" y="80" width="${S2 - S1}" height="14" rx="3" style="fill:var(--blue)" fill-opacity=".15"/><rect x="${S2}" y="80" width="${S1b - S2}" height="14" rx="3" style="fill:var(--c-mut)" fill-opacity=".15"/>`;
  const shape = (k, pts, lbl, extra = '') => g({ 'data-ov': k }, `<path d="M${pts.map(p => p.join(' ')).join(' L')} Z" class="ovfill" style="fill-opacity:.35"/>` + text(330, 290, lbl, 'sl art') + extra);
  s += shape('as', [[130, B], [215, B - 75], [300, B]], 'Crescendo–decrescendo; RUSB → carotids; late peak = severe');
  s += shape('mr', [[106, B], [106, B - 55], [326, B - 55], [326, B]], 'Holosystolic, apex → axilla');
  s += shape('mvp', [[235, B], [326, B - 55], [326, B]], 'Mid-systolic click, then late systolic murmur', tick(225, 'click', ' art'));
  s += shape('hcm', [[140, B], [225, B - 65], [310, B]], 'Crescendo–decrescendo at LLSB; louder with Valsalva/standing');
  s += shape('ar', [[336, B], [336, B - 60], [520, B]], 'Early diastolic decrescendo, LLSB, leaning forward');
  s += shape('ms', [[372, B], [372, B - 30], [470, B - 12], [520, B - 12], [554, B - 45], [554, B]], 'Opening snap, low rumble, presystolic accentuation', tick(356, 'OS', ' art'));
  s += g({ 'data-ovhide': 'as mr mvp hcm ar ms' }, text(330, 290, 'Normal: only S1 and S2 (choose a murmur)', 'sl'));
  return pfig({
    id: 'pf-murmur', title: 'Murmur timing and shape', tag: 'Murmur overlays', w: 640, h: 310,
    label: 'Timing and shape of common heart murmurs', desc: 'One cardiac cycle from S1 to S2 to the next S1, with overlays drawing the timing and intensity shape of aortic stenosis, mitral regurgitation, mitral valve prolapse, hypertrophic cardiomyopathy, aortic regurgitation and mitral stenosis murmurs.',
    svg: s,
    overlays: [
      ['as', 'Aortic stenosis', 'Ejection murmur that starts after S1 and ends before S2. Severity markers: late-peaking murmur, soft or absent A2, slow-rising carotid pulse. Softer with handgrip (more afterload, less gradient) and louder with squatting or after a long pause.'],
      ['mr', 'Mitral regurgitation', 'Starts with S1 and continues to S2 because the LV exceeds LA pressure throughout systole. Louder with handgrip (more afterload).'],
      ['mvp', 'Mitral valve prolapse', 'A mid-systolic click as the leaflet snaps back, then late systolic MR. Less LV volume (Valsalva, standing) moves the click and murmur earlier; squatting moves them later.'],
      ['hcm', 'Hypertrophic obstructive CM', 'Dynamic LVOT obstruction: louder when the LV gets smaller (Valsalva strain, standing, nitrates, dehydration) and softer with squatting, leg raise or handgrip. The opposite of AS with Valsalva.'],
      ['ar', 'Aortic regurgitation', 'High-pitched decrescendo starting at S2, best heard sitting up and leaning forward in expiration. Louder with handgrip.'],
      ['ms', 'Mitral stenosis', 'An opening snap after S2, then a low-pitched rumble (bell at the apex, left lateral position). Presystolic accentuation needs atrial contraction, so it disappears in AF.']
    ],
    cap: '<b>Overview.</b> Murmurs are classified by timing (systolic vs diastolic), shape and location. Choose a lesion to draw its murmur on the cycle.'
  });
}

export const hemo = () => section({
  id: 'cardio-hemo', label: 'Section 7', title: 'Hemodynamics, the PA catheter, Fick and thermodilution',
  t30: [
    'MAP ≈ CO × SVR (+ RAP); CO = HR × SV.',
    'RA ≈ RV diastolic; PA diastolic ≈ PCWP ≈ LA ≈ LVEDP when the lungs, mitral valve and compliance are normal.',
    'Fick: CO = VO₂ / arteriovenous O₂ content difference.',
    'SvO₂ falls when O₂ delivery falls relative to demand.',
    'Equalized diastolic pressures = tamponade; RA > PCWP = RV failure; giant v = MR; high PA with normal wedge = precapillary PH.'
  ],
  body: '<div class="grid2">' + card('Formulas', '<div class="formula">MAP = DBP + ⅓(SBP − DBP)<br>CO = HR × SV · CI = CO / BSA<br>SVR = 80 × (MAP − RAP) / CO<br>PVR (WU) = (mPAP − PCWP) / CO<br>CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂<br>DO₂ = CO × CaO₂ × 10<br>Cardiac power output = MAP × CO / 451</div>') +
    card('Pitfalls in reading pressures', ul(['Read pressures at end-expiration (intrathoracic pressure closest to zero).', 'High PEEP, mitral stenosis, pulmonary venous disease and a stiff LV all make PCWP diverge from LV volume.', 'Thermodilution underestimates or overestimates output with severe TR and intracardiac shunts; use Fick then.', 'Cardiac power output (MAP × CO / 451, in watts) was the strongest hemodynamic correlate of in-hospital mortality in the SHOCK trial registry.'])) + '</div>' + fickCard,
  figs: [pacFig()],
  wrong: [
    ['Pericardium accommodates filling', 'Tamponade', 'Fixed total cardiac volume', 'Equalized diastolic pressures, pulsus paradoxus, blunted y', 'Pericardiocentesis; avoid diuretics and vasodilators'],
    ['RV pumps into a low-resistance bed', 'RV failure / PE', 'Pressure overload or RV ischemia', 'RA > PCWP, low CI, Kussmaul sign', 'Maintain preload, avoid hypotension and hypoxemia'],
    ['Mitral valve competent', 'Acute MR (papillary rupture)', 'Regurgitation into a small LA', 'Giant v wave, flash pulmonary edema', 'Afterload reduction, IABP, urgent surgery'],
    ['Pulmonary capillaries low pressure', 'Precapillary PH', 'Raised PVR', 'High mPAP, PCWP ≤ 15, PVR > 2 WU', 'Vasoreactivity testing in selected group 1 patients']
  ],
  boxes: {
    pearl: ['A step-up in O₂ saturation from the RA to the PA suggests a left-to-right shunt (for example a VSD); a saturation run localizes it.', 'PA diastolic − PCWP gap > 5 mmHg suggests precapillary pulmonary vascular disease.'],
    pit: ['A "normal" wedge does not exclude left heart congestion if the patient was diuresed or is on high PEEP; interpret trends with the clinical picture.'],
    hy: ['In cardiogenic shock, measure CI, PCWP, RAP and cardiac power output to phenotype LV vs RV vs biventricular failure before choosing MCS.']
  },
  case: { title: 'Hypotension after an inferior MI', stem: 'A 64-year-old with an inferior STEMI is hypotensive (BP 78/50) with clear lungs and a raised JVP. PAC: RA 17, PA 24/12, PCWP 10, CI 1.7.', qa: [
    ['What is the hemodynamic diagnosis?', 'RV infarction: RA pressure higher than PCWP with low output and clear lungs.'],
    ['What helps and what harms?', 'Cautious volume, inotropes if needed, AV synchrony (pace if heart block), early reperfusion; nitrates and diuretics harm. RV mechanical support if refractory.']
  ] },
  quiz: { title: 'Hemodynamics quiz', qs: [
    { stem: 'RA 18, RV 34/18, PA 34/18, PCWP 18 mmHg with hypotension. The most likely diagnosis is:', opts: ['LV failure', 'Cardiac tamponade', 'Pulmonary embolism', 'Hypovolemia'], ans: 'b', exp: 'Equalization of diastolic pressures across the chambers is the signature of tamponade.' },
    { stem: 'A mixed venous saturation of 45% in a patient with normal SaO₂ and Hb means:', opts: ['High output state', 'Low O₂ delivery relative to demand (high extraction)', 'Left-to-right shunt', 'Sepsis with impaired extraction'], ans: 'b', exp: 'Low SvO₂ means tissues extract more O₂ because delivery (usually output) is inadequate.' },
    { stem: 'Hb 10 g/dL, SaO₂ 100%, SvO₂ 60%, VO₂ 250 mL/min. Fick cardiac output is closest to:', opts: ['2.5 L/min', '4.7 L/min', '7.5 L/min', '10 L/min'], ans: 'b', exp: 'CaO₂ − CvO₂ = 1.34 × 10 × (1.0 − 0.6) = 5.36 mL/dL; CO = 250 / (5.36 × 10) ≈ 4.7 L/min.' },
    { stem: 'PA 60/28 (mean 40), PCWP 10, CO 4 L/min. PVR is:', opts: ['2.5 WU', '5 WU', '7.5 WU', '10 WU'], ans: 'c', exp: 'PVR = (40 − 10) / 4 = 7.5 Wood units: precapillary pulmonary hypertension.' },
    { stem: 'Large v waves on the wedge tracing most suggest:', opts: ['Aortic stenosis', 'Acute mitral regurgitation', 'Tricuspid stenosis', 'Hypovolemia'], ans: 'b', exp: 'Regurgitant flow into the LA during systole produces giant v waves, especially when the LA is small and non-compliant (acute MR).' }
  ] },
  sources: ["<i>Braunwald's Heart Disease</i>: cardiac catheterization and hemodynamics.", REF.humbert, REF.fincke]
});

export const shock = () => section({
  id: 'cardio-shock', label: 'Section 8', title: 'Shock phenotypes',
  t30: [
    'Shock = inadequate O₂ delivery for demand; hypotension is common but not required.',
    'Four mechanisms: cardiogenic, hypovolemic, distributive, obstructive; mixed is common.',
    'Bedside: warm vs cold (output), wet vs dry (filling).',
    'Lactate, urine output, mentation and capillary refill track perfusion.',
    'Treat the mechanism: pump, volume, tone or obstruction.'
  ],
  body: '<div class="grid2">' + card('Hemodynamic profiles', table(['Type', 'CO', 'SVR', 'PCWP', 'RAP', 'SvO₂'], [['Cardiogenic LV', '↓', '↑', '↑', '↑/n', '↓'], ['Cardiogenic RV', '↓', '↑', '↓/n', '↑', '↓'], ['Hypovolemic', '↓', '↑', '↓', '↓', '↓'], ['Distributive', '↑/n', '↓', '↓/n', '↓/n', '↑/n'], ['Obstructive (tamponade)', '↓', '↑', '↑ (=RAP)', '↑', '↓'], ['Obstructive (PE)', '↓', '↑', '↓/n', '↑', '↓']])) +
    card('Bedside clues', ul(['Cold extremities, narrow pulse pressure, low urine output: low output', 'Warm, bounding pulses with a wide pulse pressure: distributive', 'JVD + clear lungs: RV failure, tamponade or PE', 'JVD + crackles: LV failure', 'Flat neck veins: hypovolemia or distributive'])) + '</div>',
  figs: [shockFig()],
  wrong: [
    ['Pump meets demand', 'Cardiogenic shock', 'MI, myocarditis, decompensated HF', 'Cold, wet, high lactate', 'Revascularize; inotropes and MCS by phenotype'],
    ['Adequate volume', 'Hypovolemic shock', 'Hemorrhage, GI or renal losses', 'Flat veins, tachycardia', 'Volume or blood; stop the losses'],
    ['Vascular tone', 'Distributive shock', 'Sepsis, anaphylaxis, adrenal crisis, neurogenic', 'Warm, low diastolic BP', 'Vasopressors after volume; epinephrine for anaphylaxis'],
    ['Unobstructed filling and outflow', 'Obstructive shock', 'Tamponade, PE, tension pneumothorax', 'JVD, specific signs', 'Pericardiocentesis, reperfusion, decompression']
  ],
  boxes: {
    pearl: ['Neurogenic shock: hypotension with bradycardia and warm skin after high spinal cord injury.', 'Adrenal crisis can look like septic shock unresponsive to pressors.'],
    pit: ['Septic cardiomyopathy can turn distributive shock into a mixed low-output state; reassess with echo.'],
    hy: ['SCAI shock stages (A–E) standardize cardiogenic shock severity and guide escalation.']
  },
  case: { title: 'Warm or cold?', stem: 'A 55-year-old has fever, BP 82/40, HR 120, warm extremities, bounding pulses and a lactate of 4.2 mmol/L after 2 L of crystalloid.', qa: [
    ['What is the phenotype?', 'Distributive (septic) shock: low diastolic pressure and wide pulse pressure from low SVR.'],
    ['Next step?', 'Norepinephrine to restore tone and MSFP, antibiotics and source control; reassess fluid responsiveness and cardiac function with echo.']
  ] },
  quiz: { title: 'Shock quiz', qs: [
    { stem: 'Low CO, high SVR, low PCWP and low RAP indicate:', opts: ['Cardiogenic shock', 'Hypovolemic shock', 'Septic shock', 'Tamponade'], ans: 'b', exp: 'Both filling pressures are low: inadequate volume.' },
    { stem: 'High RAP, low PCWP and low CO after a massive PE reflect:', opts: ['LV failure', 'RV failure with underfilled LV', 'Hypovolemia', 'Distributive shock'], ans: 'b', exp: 'The RV cannot push blood through the obstructed pulmonary bed; the LV is underfilled.' },
    { stem: 'Which finding suggests neurogenic rather than hypovolemic shock after trauma?', opts: ['Tachycardia', 'Bradycardia with warm skin', 'Cold clammy skin', 'Narrow pulse pressure'], ans: 'b', exp: 'Loss of sympathetic tone gives vasodilation and unopposed vagal tone.' },
    { stem: 'In resuscitated septic shock, SvO₂ is often:', opts: ['Very low', 'Normal or high', 'Unmeasurable', 'Equal to SaO₂'], ans: 'b', exp: 'High output and impaired tissue extraction can keep SvO₂ normal or high despite hypoperfusion.' },
    { stem: 'A patient with cardiogenic shock and a PCWP of 28 is given 2 L of fluid. The most likely result is:', opts: ['Improved output', 'Worse pulmonary edema with little output gain', 'Lower RAP', 'Higher SvO₂'], ans: 'b', exp: 'On the flat part of the Starling curve, volume adds congestion rather than output.' }
  ] },
  sources: [REF.vincent, REF.baran, REF.naidu]
});

export const murmur = () => section({
  id: 'cardio-murmur', label: 'Section 9', title: 'Murmurs and maneuvers',
  t30: [
    'Systolic ejection (AS, HCM, flow) vs holosystolic (MR, TR, VSD) vs diastolic (AR, MS: always pathologic).',
    'Right-sided murmurs get louder with inspiration (more venous return).',
    'Less preload (Valsalva strain, standing) makes most murmurs softer, but HCM louder and MVP earlier.',
    'More afterload (handgrip) makes MR, VSD and AR louder; AS and HCM softer.',
    'Severity is judged by echo, not loudness.'
  ],
  body: '<div class="grid2">' + card('Maneuvers', table(['Maneuver', 'Effect', 'AS', 'HCM', 'MR / VSD / AR', 'MVP'], [['Valsalva strain, standing', '↓ preload', '↓', '↑', '↓', 'Earlier, longer'], ['Squatting', '↑ preload + afterload', '↑', '↓', '↑', 'Later, shorter'], ['Passive leg raise', '↑ preload', '↑', '↓', '↑', 'Later'], ['Handgrip', '↑ afterload', '↓', '↓', '↑', 'Later'], ['Amyl nitrite', '↓ afterload', '↑', '↑', '↓', 'Earlier'], ['Inspiration', '↑ right-heart return', 'Right-sided murmurs ↑ (Carvallo sign)', '', '', '']])) +
    card('Locations', ul(['RUSB (2nd right ICS): AS, radiating to carotids', 'LUSB: pulmonic stenosis, flow murmurs', 'LLSB: TR, VSD, HCM, AR (Erb point)', 'Apex: MR (to axilla), MS (bell, left lateral), S3, S4'])) + '</div>',
  figs: [murmurFig()],
  wrong: [
    ['Leaflets open fully', 'AS (calcific, bicuspid, rheumatic)', 'Outflow gradient', 'Ejection murmur, soft A2', 'Bicuspid valves present younger and with aortopathy'],
    ['Septum thickness normal', 'HCM', 'Dynamic LVOT obstruction with SAM', 'Murmur louder with Valsalva', 'Avoid dehydration, vasodilators and inotropes'],
    ['Leaflets coapt', 'MR', 'Primary (leaflet) or secondary (LV dilation)', 'Holosystolic apical murmur', 'Secondary MR improves with GDMT and CRT'],
    ['Aortic root and cusps normal', 'AR', 'Cusp or root disease', 'Early diastolic murmur, wide pulse pressure', 'Look for aortic dissection with acute AR']
  ],
  boxes: {
    pearl: ['Diastolic murmurs are always pathologic and need an echo.', 'Austin Flint murmur: an apical diastolic rumble from AR jet impinging on the mitral leaflet.'],
    pit: ['A soft AS murmur with a low output can be the most severe; the murmur fades as output falls.'],
    hy: ['Young athlete with a systolic murmur that gets louder on standing: HCM until proven otherwise; echo before clearance.']
  },
  case: { title: 'Murmur that changes on standing', stem: 'A 19-year-old basketball player has exertional presyncope. A harsh systolic murmur at the left sternal border gets louder on standing and softer with squatting.', qa: [
    ['What is the lesion and why does it behave this way?', 'Hypertrophic obstructive cardiomyopathy: a smaller LV cavity on standing increases dynamic LVOT obstruction and systolic anterior motion of the mitral leaflet.'],
    ['What should be avoided?', 'Dehydration, vasodilators and positive inotropes, which shrink the LV or increase the gradient.']
  ] },
  quiz: { title: 'Murmur quiz', qs: [
    { stem: 'Which murmur becomes louder with a Valsalva maneuver?', opts: ['Aortic stenosis', 'Hypertrophic obstructive cardiomyopathy', 'Mitral regurgitation', 'Aortic regurgitation'], ans: 'b', exp: 'Reduced preload shrinks the LV and worsens dynamic obstruction.' },
    { stem: 'Handgrip makes which murmur louder?', opts: ['AS', 'HCM', 'MR', 'MS'], ans: 'c', exp: 'Higher afterload increases regurgitant flow back into the LA.' },
    { stem: 'An opening snap followed by a diastolic rumble at the apex suggests:', opts: ['AR', 'MS', 'TR', 'PS'], ans: 'b', exp: 'Classic rheumatic mitral stenosis.' },
    { stem: 'In mitral valve prolapse, standing up moves the click:', opts: ['Later', 'Earlier', 'Abolishes it', 'No change'], ans: 'b', exp: 'A smaller LV lets the leaflet prolapse earlier in systole.' },
    { stem: 'Which finding indicates severe aortic stenosis?', opts: ['Early-peaking murmur', 'Loud A2', 'Late-peaking murmur with a soft A2 and delayed carotid upstroke', 'Ejection click'], ans: 'c', exp: 'Severe AS prolongs ejection (late peak), and a calcified immobile valve softens A2.' }
  ] },
  sources: ["<i>Braunwald's Heart Disease</i>: physical examination of the heart.", REF.otto]
});

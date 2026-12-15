// Cardiology physiology, part D: intro, neurohormonal activation, pericardium, must-know page, sources.
import { section, pfig, card, ul, table, def, quiz } from '../../build/author/html.mjs';
import { scale, smooth, text, line, path, g, box, r1 } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= intro =======================
export const intro = () => `<section class="section searchable" id="cardio-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#cardio-must">must-know page</a>. Surgical and device anatomy is on the <a href="anatomy.html">cardiology anatomy explorer</a>.</p>
<div class="phys-organs"><a href="#cardio-cycle">Cardiac cycle<span>Wiggers, heart sounds</span></a><a href="#cardio-pv">PV loops<span>Preload, afterload, contractility</span></a><a href="#cardio-starling">Starling &amp; venous return<span>Guyton curves</span></a><a href="#cardio-ap">Action potentials<span>Channels, drug classes</span></a><a href="#cardio-ecg">Conduction &amp; ECG<span>Blocks, pre-excitation</span></a><a href="#cardio-coronary">Coronary flow<span>Supply vs demand</span></a><a href="#cardio-hemo">Hemodynamics<span>PA catheter, Fick</span></a><a href="#cardio-shock">Shock<span>Phenotypes</span></a><a href="#cardio-murmur">Murmurs<span>Maneuvers</span></a><a href="#cardio-raas">Neurohormones<span>RAAS, SNS, NPs</span></a><a href="#cardio-peri">Pericardium<span>Tamponade vs constriction</span></a><a href="#cardio-must">Must-know page<span>Concepts, missed questions</span></a><a href="#cardio-valve">Valves<span>Pressure vs volume load</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards or the CCU.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease, drug or load change on top of normal physiology; the explanation appears under the figure.</li><li>Wide figures scroll sideways on phones.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('preload', 'The load that stretches the myocardium before contraction: end-diastolic volume or wall stress.')}, ${def('afterload', 'Wall stress during ejection; by Laplace, proportional to pressure × radius / wall thickness.')} and ${def('MSFP', 'Mean systemic filling pressure: the pressure in the circulation with no flow, about 7 mmHg; the upstream driver of venous return.')}.</p></div>
</div>
</section>`;

// ======================= 10. Neurohormonal activation =======================
function raasFig() {
  const X = (x, y) => `<g><line x1="${x - 12}" y1="${y - 12}" x2="${x + 12}" y2="${y + 12}" class="xmark"/><line x1="${x - 12}" y1="${y + 12}" x2="${x + 12}" y2="${y - 12}" class="xmark"/></g>`;
  const ar = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln" style="stroke:var(--arrow)" marker-end="url(#fr-k)"/>`;
  let s = '';
  s += g({ 'data-s': '1' }, box(210, 14, 220, 44, ['↓ Cardiac output,', '↓ effective arterial volume'], 'box', 'sl'));
  s += g({ 'data-s': '2' }, box(14, 96, 180, 44, ['Baroreceptors →', '↑ sympathetic tone'], 'box', 'sl') + box(14, 164, 180, 58, ['β₁: HR ↑, contractility ↑', 'α₁: vasoconstriction', 'β₁ (JG cells): renin ↑'], 'box', 'ss') + ar(104, 140, 104, 162));
  s += g({ 'data-s': '3' }, box(240, 96, 160, 40, 'Kidney JG cells: renin', 'box', 'sl') + box(240, 156, 160, 36, 'Angiotensinogen → Ang I', 'box', 'ss') + box(240, 224, 160, 36, 'Angiotensin II', 'box', 'sh') + box(240, 286, 160, 30, 'AT₁ receptor', 'box', 'sl') +
    ar(320, 136, 320, 154) + ar(320, 192, 320, 222) + text(330, 212, 'ACE', 'sl', 'start') + ar(320, 260, 320, 284));
  s += g({ 'data-s': '4' }, box(240, 336, 160, 44, ['Vasoconstriction,', 'hypertrophy, fibrosis'], 'box', 'ss') + ar(320, 316, 320, 334) +
    box(440, 214, 190, 50, ['Aldosterone: Na⁺ retention,', 'K⁺ loss, fibrosis'], 'box', 'ss') + box(440, 276, 190, 32, 'ADH, thirst: water retention', 'box', 'ss') + ar(400, 242, 438, 240) +
    box(14, 330, 200, 50, ['Na⁺ + water retention →', '↑ preload, congestion'], 'box', 'sl'));
  s += g({ 'data-s': '5' }, box(440, 80, 190, 40, ['Stretched atria/ventricles', '→ ANP, BNP'], 'box', 'ss') + box(440, 130, 190, 34, 'Natriuresis, vasodilation', 'box', 'ss') + ar(535, 120, 535, 128) + box(470, 174, 140, 28, 'Neprilysin degrades NPs', 'box', 'ss'));
  s += ar(320, 58, 320, 94) + ar(250, 58, 140, 94) + ar(104, 222, 104, 328);
  s += g({ 'data-ov': 'acei' }, X(320, 207) + text(360, 200, 'ACE inhibitor', 'sl acid', 'start'));
  s += g({ 'data-ov': 'arb' }, X(320, 301) + text(408, 305, 'ARB', 'sl acid', 'start'));
  s += g({ 'data-ov': 'arni' }, X(320, 301) + X(540, 188) + text(408, 305, 'ARNI', 'sl acid', 'start'));
  s += g({ 'data-ov': 'mra' }, X(535, 239) + text(535, 196, 'MRA', 'sl acid', 'middle'));
  s += g({ 'data-ov': 'bb' }, X(104, 118) + text(104, 86, 'β-blocker', 'sl acid', 'middle'));
  s += g({ 'data-ov': 'sglt2' }, `<rect x="440" y="326" width="190" height="54" rx="8" class="ovfill"/>` + text(535, 346, 'SGLT2i: glycosuric natriuresis,', 'ss') + text(535, 362, 'restores tubuloglomerular', 'ss') + text(535, 376, 'feedback', 'ss'));
  return pfig({
    id: 'pf-raas', prefix: 'fr', title: 'Neurohormonal activation in heart failure', tag: 'Stepwise · drug target overlays', w: 640, h: 390,
    label: 'Neurohormonal activation in heart failure', desc: 'Flow diagram: reduced cardiac output activates baroreceptor-mediated sympathetic tone and renal renin release; renin, angiotensin-converting enzyme, angiotensin II, the AT1 receptor, aldosterone and ADH cause salt and water retention and remodeling, opposed by natriuretic peptides that neprilysin degrades. Overlays mark drug targets.',
    svg: s,
    steps: [
      ['The trigger', 'A failing ventricle lowers forward output; the body senses low effective arterial volume (baroreceptors and the kidney), even when total body water is high.'],
      ['Sympathetic activation', 'Unloaded baroreceptors raise sympathetic tone: tachycardia and inotropy (β₁), vasoconstriction (α₁) and renin release. Short-term support; long-term toxicity to myocytes (calcium overload, apoptosis, arrhythmias).'],
      ['Renin–angiotensin system', 'Low renal perfusion and β₁ stimulation release renin; angiotensin II forms via ACE and acts on AT₁ receptors.'],
      ['Effects: retention and remodeling', 'Angiotensin II constricts arterioles (afterload), stimulates aldosterone (Na⁺ retention, K⁺ loss, fibrosis) and ADH (water retention, hyponatremia). Preload rises, congestion follows, and the myocardium remodels.'],
      ['The counter-regulators', 'Stretched myocardium releases ANP and BNP: natriuresis, vasodilation, and inhibition of renin and aldosterone. BNP is the clinical marker of wall stress. Neprilysin degrades natriuretic peptides; inhibiting it raises their effect (and raises BNP but not NT-proBNP).']
    ],
    overlays: [
      ['acei', 'ACE inhibitor', 'Blocks Ang I → Ang II conversion and bradykinin breakdown (cough, angioedema). Lowers afterload and aldosterone; improves survival in HFrEF.'],
      ['arb', 'ARB', 'Blocks the AT₁ receptor directly; no bradykinin effect. Used when ACE inhibitors cause cough.'],
      ['arni', 'ARNI (sacubitril/valsartan)', 'AT₁ blockade plus neprilysin inhibition boosts natriuretic peptides. Do not combine with an ACE inhibitor (angioedema; 36-hour washout). BNP rises on therapy, so follow NT-proBNP.'],
      ['mra', 'Mineralocorticoid receptor antagonist', 'Blocks aldosterone at the receptor: natriuresis, K⁺ retention and less fibrosis. Monitor K⁺ and creatinine.'],
      ['bb', 'β-blocker', 'Blocks chronic sympathetic toxicity and β₁-mediated renin release; evidence-based agents (carvedilol, metoprolol succinate, bisoprolol) improve survival in HFrEF. Start low in euvolemic patients.'],
      ['sglt2', 'SGLT2 inhibitor', 'Glycosuria and natriuresis in the proximal tubule, with restored tubuloglomerular feedback; benefits in HF are seen regardless of diabetes. Expect an early small rise in creatinine.']
    ],
    cap: '<b>Overview.</b> Neurohormonal systems that protect blood pressure in hemorrhage become harmful when the problem is a failing pump. Step through the cascade, then overlay a drug to see where it acts.'
  });
}

// ======================= 11. Pericardium =======================
function periFig() {
  const fyA = scale(0, 30, 170, 60), fyV = scale(0, 40, 340, 220);
  const beat = (x0, w, pts, fy) => pts.map(([f, v]) => [x0 + f * w, fy(v)]);
  const jvp = ({ m, a, x, v, y }) => smooth([0, 1].flatMap(b => beat(300 + b * 160, 160, [[0, m], [0.1, m + a], [0.2, m], [0.3, m + 1], [0.45, m - x], [0.7, m + v], [0.85, m - y], ...(b ? [[1, m]] : [])], fyA)), 0.4);
  const vent = ({ p0, dip, plat, rv }) => { const one = off => [[0, p0 + off], [0.02, 38], [0.12, 38], [0.2, dip + off], [0.3, plat + off], [1, plat + off]]; const mk = off => smooth([0, 1].flatMap(b => beat(300 + b * 160, 160, one(off).filter((_, i) => b === 0 || i > 0), fyV)), 0.25); return path(mk(0), 'ln art', ' stroke-width="2.4"') + path(mk(rv), 'ln base', ' stroke-width="2.4" stroke-dasharray="5 3"'); };
  let s = '';
  s += `<ellipse cx="140" cy="200" rx="92" ry="104" class="wall" style="fill:none;stroke-width:3"/><ellipse cx="140" cy="200" rx="70" ry="82" class="tis"/>` + text(140, 205, 'Heart', 'sl') + text(140, 318, 'Pericardium', 'ss');
  s += g({ 'data-s': '1', 'data-ovhide': 'tamp constr restr' }, `<ellipse cx="140" cy="200" rx="92" ry="104" style="fill:none;stroke:var(--blue)" stroke-width="6" opacity=".6"/>` + text(140, 82, 'Fixed total volume', 'sl'));
  s += g({ 'data-ov': 'tamp' }, `<path d="M48 200 A92 104 0 1 0 232 200 A92 104 0 1 0 48 200 Z M70 200 A70 82 0 1 1 210 200 A70 82 0 1 1 70 200 Z" fill-rule="evenodd" style="fill:var(--c-base)" fill-opacity=".35"/>` + text(140, 90, 'Effusion under pressure', 'sl acid'));
  s += g({ 'data-ov': 'constr' }, `<ellipse cx="140" cy="200" rx="78" ry="90" style="fill:none;stroke:var(--c-tisln)" stroke-width="12"/>` + text(140, 90, 'Thick, rigid pericardium', 'sl acid'));
  s += g({ 'data-ov': 'restr' }, `<ellipse cx="140" cy="200" rx="70" ry="82" style="fill:var(--c-acid)" fill-opacity=".18"/>` + text(140, 90, 'Stiff myocardium, normal pericardium', 'sl acid'));
  s += text(460, 48, 'Right atrial pressure / JVP (mmHg)', 'sl') + text(460, 206, 'LV (solid) and RV (dashed) diastolic pressure', 'sl');
  [0, 10, 20, 30].forEach(vv => { s += line(300, fyA(vv), 620, fyA(vv), ' style="stroke:var(--line)"') + text(294, fyA(vv) + 4, vv, 'ss', 'end'); });
  [0, 20, 40].forEach(vv => { s += line(300, fyV(vv), 620, fyV(vv), ' style="stroke:var(--line)"') + text(294, fyV(vv) + 4, vv, 'ss', 'end'); });
  const OV = 'tamp constr restr';
  s += g({ 'data-s': '2', 'data-ovhide': OV }, path(jvp({ m: 4, a: 3, x: 3, v: 3, y: 3 }), 'ln base', ' stroke-width="2.4"') + text(318, fyA(10), 'x', 'ss') + text(390, fyA(10), 'y', 'ss'));
  s += g({ 'data-s': '3', 'data-ovhide': OV }, vent({ p0: 6, dip: 1, plat: 6, rv: -2 }) + text(460, 366, 'Low diastolic pressures, LV slightly above RV', 'ss'));
  s += g({ 'data-ov': 'tamp' }, path(jvp({ m: 18, a: 2, x: 5, v: 2, y: 0.4 }), 'ln art', ' stroke-width="2.4"') + text(460, fyA(27), 'x preserved, y blunted', 'sl art') + vent({ p0: 18, dip: 18, plat: 18, rv: 0 }) + text(460, 366, 'Diastolic pressures equal; no early dip · pulsus paradoxus', 'sl art'));
  s += g({ 'data-ov': 'constr' }, path(jvp({ m: 18, a: 3, x: 7, v: 3, y: 9 }), 'ln art', ' stroke-width="2.4"') + text(460, fyA(29), 'Steep x and y ("M" or "W")', 'sl art') + vent({ p0: 18, dip: 3, plat: 20, rv: -0.5 }) + text(460, 366, 'Dip-and-plateau, LV = RV · discordant with breathing', 'sl art'));
  s += g({ 'data-ov': 'restr' }, path(jvp({ m: 18, a: 2, x: 4, v: 3, y: 8 }), 'ln art', ' stroke-width="2.4"') + text(460, fyA(29), 'Prominent y descent', 'sl art') + vent({ p0: 20, dip: 4, plat: 24, rv: -7 }) + text(460, 366, 'Dip-and-plateau, LV > RV by ≥ 5 · concordant', 'sl art'));
  return pfig({
    id: 'pf-peri', title: 'Tamponade, constriction and restriction', tag: 'Stepwise · pericardial overlays', w: 640, h: 380,
    label: 'Pericardial physiology and pressure tracings', desc: 'A heart inside the pericardium beside right atrial and simultaneous left and right ventricular diastolic pressure tracings, with overlays for cardiac tamponade, constrictive pericarditis and restrictive cardiomyopathy.',
    svg: s,
    steps: [
      ['A fixed space', 'The pericardium has little acute stretch. When it is full (effusion) or rigid (constriction), the four chambers compete for a fixed total volume: ventricular interdependence.'],
      ['Reading the venous waves', 'The x descent happens during ventricular ejection (heart volume falls); the y descent is early diastolic filling. Tamponade compresses the heart through the whole cycle, so filling occurs mainly during ejection: x is kept and y is lost. Constriction allows brisk early filling until the rigid shell stops it: a steep y.'],
      ['Ventricular filling and respiration', 'In constriction, early filling is rapid and then stops abruptly: dip-and-plateau ("square root sign") with equal LV and RV diastolic pressures. The rigid shell isolates the heart from intrathoracic pressure, so inspiration raises RV and lowers LV filling (discordance) and the JVP fails to fall (Kussmaul sign).']
    ],
    overlays: [
      ['tamp', 'Tamponade', 'Pressurized effusion: equalized diastolic pressures (about 15–20 mmHg), blunted y descent, pulsus paradoxus over 10 mmHg as inspiratory RV filling pushes the septum left. Hypotension and tachycardia; echo shows diastolic RA/RV collapse. Pericardiocentesis; avoid diuretics, vasodilators and positive-pressure ventilation where possible.'],
      ['constr', 'Constrictive pericarditis', 'After cardiac surgery, radiation, TB or recurrent pericarditis. Steep x and y descents, Kussmaul sign, pericardial knock, dip-and-plateau with equal LV and RV pressures, and respiratory discordance. Often presents as right heart failure with ascites. Treated with pericardiectomy.'],
      ['restr', 'Restrictive cardiomyopathy', 'Stiff myocardium (amyloid, sarcoid, hemochromatosis, radiation): dip-and-plateau too, but LV diastolic pressure exceeds RV by at least 5 mmHg and pressures move concordantly with respiration. Biatrial enlargement; BNP usually higher than in constriction.']
    ],
    cap: '<b>Overview.</b> Three conditions limit filling: pressure in the pericardial space (tamponade), a rigid pericardium (constriction) or a stiff myocardium (restriction). Step through the physiology, then compare the tracings.'
  });
}

export const raas = () => section({
  id: 'cardio-raas', label: 'Section 10', title: 'Neurohormonal activation in heart failure',
  t30: [
    'The body reads a failing pump as low effective arterial volume and activates SNS, RAAS and ADH.',
    'Short-term: maintains pressure. Long-term: congestion, hyponatremia, hypokalemia, remodeling, arrhythmia.',
    'Natriuretic peptides are the counter-regulators; neprilysin degrades them.',
    'HFrEF therapy blocks these pathways: ARNI/ACEi/ARB, β-blocker, MRA, plus SGLT2i.',
    'Hyponatremia in HF is a marker of severe neurohormonal activation (ADH).'
  ],
  body: '<div class="grid2">' + card('Mortality-reducing HFrEF therapy and its target', table(['Class', 'Target', 'Watch for'], [['ARNI / ACEi / ARB', 'Angiotensin II (± neprilysin)', 'Hyperkalemia, creatinine rise, hypotension, angioedema'], ['β-blocker', 'Chronic sympathetic activation', 'Bradycardia, decompensation if started when wet'], ['MRA', 'Aldosterone receptor', 'Hyperkalemia, gynecomastia (spironolactone)'], ['SGLT2 inhibitor', 'Proximal tubule Na⁺/glucose', 'Genital infection, euglycemic ketoacidosis, volume depletion']])) +
    card('Why BNP is high', ul(['Wall stress (stretch) drives synthesis in ventricular myocytes', 'Higher in older age and kidney disease; lower in obesity', 'Neprilysin inhibition raises BNP (a substrate) but not NT-proBNP', 'Very high BNP in a patient with a normal EF: think restrictive cardiomyopathy rather than constriction'])) + '</div>',
  figs: [raasFig()],
  wrong: [
    ['Balanced neurohormones', 'Decompensated HF', 'RAAS + SNS + ADH overdrive', 'Edema, hyponatremia, tachycardia', 'Hyponatremia predicts poor prognosis'],
    ['K⁺ excreted by aldosterone', 'Hyperkalemia on therapy', 'ACEi/ARB/ARNI + MRA + CKD', 'Rising K⁺, weakness, ECG changes', 'Do not abandon GDMT reflexively: adjust doses, consider K⁺ binders'],
    ['Water excretion intact', 'Hypervolemic hyponatremia', 'Non-osmotic ADH release', 'Low Na⁺ with edema', 'Fluid restriction, loop diuretics, treat the pump'],
    ['Renal perfusion maintained', 'Cardiorenal syndrome', 'Low output + venous congestion', 'Rising creatinine with diuresis', 'Congestion (high renal venous pressure) often matters more than output']
  ],
  boxes: {
    pearl: ['Sacubitril/valsartan raises BNP but not NT-proBNP: follow NT-proBNP on ARNI therapy.', 'A modest creatinine rise after starting RAAS blockade or SGLT2i reflects hemodynamic GFR change, not injury.'],
    pit: ['Starting a β-blocker in a congested, low-output patient can precipitate shock; start once euvolemic.'],
    hy: ['Do not combine an ACE inhibitor with sacubitril/valsartan; wait 36 hours after the last ACE inhibitor dose.']
  },
  case: { title: 'Low sodium in heart failure', stem: 'A 70-year-old with HFrEF (EF 25%) has worsening edema and a serum sodium of 126 mmol/L. Urine osmolality 480 mOsm/kg; urine Na⁺ 12 mmol/L.', qa: [
    ['What is driving the hyponatremia?', 'Non-osmotic ADH release from low effective arterial volume, plus avid proximal Na⁺ reabsorption (low urine Na⁺) from RAAS activation.'],
    ['What helps?', 'Treat the low-output state and congestion (loop diuretics, GDMT as tolerated), restrict free water; vaptans are a second-line option.']
  ] },
  quiz: { title: 'Neurohormonal quiz', qs: [
    { stem: 'Which hormone is degraded by neprilysin?', opts: ['Angiotensin II', 'Brain natriuretic peptide', 'Aldosterone', 'Renin'], ans: 'b', exp: 'Neprilysin degrades natriuretic peptides (and bradykinin); inhibiting it increases their effect.' },
    { stem: 'Why is NT-proBNP preferred to BNP for monitoring a patient on sacubitril/valsartan?', opts: ['NT-proBNP is cheaper', 'BNP is a neprilysin substrate and rises on therapy', 'BNP is not secreted in HFrEF', 'NT-proBNP is not affected by kidney function'], ans: 'b', exp: 'BNP levels rise when neprilysin is inhibited; NT-proBNP is not a substrate.' },
    { stem: 'Hyponatremia in decompensated HF is mainly due to:', opts: ['Salt wasting', 'Non-osmotic ADH release', 'Primary polydipsia', 'Adrenal insufficiency'], ans: 'b', exp: 'Low effective arterial volume triggers ADH release despite low plasma osmolality.' },
    { stem: 'Which therapy blocks β₁-mediated renin release as well as direct sympathetic effects?', opts: ['Spironolactone', 'Carvedilol', 'Hydralazine', 'Furosemide'], ans: 'b', exp: 'β-blockers reduce renin release from juxtaglomerular cells.' },
    { stem: 'An ACE inhibitor causes cough through accumulation of:', opts: ['Angiotensin II', 'Bradykinin', 'Aldosterone', 'Renin'], ans: 'b', exp: 'ACE also degrades bradykinin; accumulation causes cough and contributes to angioedema.' }
  ] },
  sources: [REF.heid, TEXTS.braun]
});

export const peri = () => section({
  id: 'cardio-peri', label: 'Section 11', title: 'Pericardial physiology: tamponade vs constriction',
  t30: [
    'Tamponade: pressure in the pericardial space → equalized diastolic pressures, pulsus paradoxus, blunted y descent.',
    'Constriction: rigid shell → dip-and-plateau, steep x and y, Kussmaul sign, respiratory discordance.',
    'Restriction: stiff myocardium → dip-and-plateau but LV > RV pressures and concordance.',
    'Speed of accumulation matters more than volume in tamponade.',
    'Tamponade patients are preload-dependent: avoid diuretics and vasodilators.'
  ],
  body: '<div class="grid2">' + card('Distinguishing features', table(['Feature', 'Tamponade', 'Constriction', 'Restriction'], [['y descent', 'Blunted', 'Steep', 'Steep'], ['Pulsus paradoxus', 'Common', 'Uncommon', 'Rare'], ['Kussmaul sign', 'Rare', 'Common', 'Possible'], ['LV vs RV diastolic', 'Equal', 'Equal (within 5)', 'LV > RV by ≥ 5'], ['Respiratory variation', '—', 'Discordant', 'Concordant'], ['Pericardium', 'Effusion', 'Thick ± calcified', 'Normal'], ['BNP', 'Variable', 'Often modestly raised', 'Often high']])) +
    card('Pulsus paradoxus mechanism', `<p>Inspiration lowers intrathoracic pressure and increases RV filling. In tamponade the total heart volume is fixed, so the septum shifts left, LV filling falls, and systolic pressure drops by more than 10 mmHg. Also seen in severe asthma/COPD exacerbations, massive PE and hypovolemic shock.</p>`) + '</div>',
  figs: [periFig()],
  wrong: [
    ['Pericardial pressure near zero', 'Tamponade', 'Effusion under pressure (malignancy, uremia, post-procedure, dissection)', 'Hypotension, JVD, quiet heart, pulsus', 'Pericardiocentesis; type A dissection → surgery, not needle'],
    ['Compliant pericardium', 'Constrictive pericarditis', 'Fibrosis/calcification', 'Ascites, edema, Kussmaul sign, knock', 'Often misdiagnosed as liver disease'],
    ['Compliant myocardium', 'Restrictive cardiomyopathy', 'Infiltration (amyloid)', 'HF with preserved EF, low-voltage ECG with thick walls (amyloid)', 'Pericardiectomy does not help'],
    ['Pericardium smooth', 'Acute pericarditis', 'Inflammation', 'Pleuritic positional pain, rub, diffuse ST elevation with PR depression', 'Colchicine reduces recurrence']
  ],
  boxes: {
    pearl: ['Electrical alternans + sinus tachycardia + low voltage = large effusion with swinging heart.', 'Pericardial knock (constriction) is an early diastolic sound, earlier than an S3.'],
    pit: ['Intubating a patient with tamponade can cause arrest: positive pressure further impairs filling. Drain first when possible.'],
    hy: ['After cardiac surgery, tamponade can be localized (clot compressing one chamber) and lack classic signs; echo and a low threshold for re-exploration.']
  },
  case: { title: 'Ascites with a high JVP', stem: 'A 58-year-old treated with mediastinal radiation 20 years ago has ascites, edema and a JVP that rises on inspiration. Liver tests are mildly abnormal; EF is normal. Catheterization: RA 18 with steep x and y descents, LV and RV diastolic pressures equal with dip-and-plateau, discordant respiratory variation.', qa: [
    ['What is the physiology?', 'Constrictive pericarditis: a rigid pericardium limits late filling and isolates the heart from intrathoracic pressure.'],
    ['Why discordance?', 'Inspiration increases RV filling at the expense of the LV inside a fixed shell: RV systolic pressure rises while LV systolic pressure falls.'],
    ['What is the treatment?', 'Pericardiectomy at an experienced center; radiation-related disease has worse outcomes because the myocardium may also be affected.']
  ] },
  quiz: { title: 'Pericardium quiz', qs: [
    { stem: 'Which finding best distinguishes tamponade from constriction on the RA tracing?', opts: ['Elevated mean pressure', 'Blunted y descent', 'Prominent a wave', 'Large v wave'], ans: 'b', exp: 'Tamponade limits early diastolic filling, blunting y; constriction gives a steep y.' },
    { stem: 'Kussmaul sign is most characteristic of:', opts: ['Tamponade', 'Constrictive pericarditis', 'Acute pericarditis', 'Mitral stenosis'], ans: 'b', exp: 'The rigid pericardium prevents the inspiratory fall in RA pressure.' },
    { stem: 'Simultaneous LV/RV tracings show dip-and-plateau with LV diastolic pressure 8 mmHg above RV and concordant respiratory changes. Diagnosis?', opts: ['Constriction', 'Restrictive cardiomyopathy', 'Tamponade', 'Normal'], ans: 'b', exp: 'Restriction: LV > RV by at least 5 mmHg and concordance; constriction shows equalization and discordance.' },
    { stem: 'Pulsus paradoxus in tamponade results from:', opts: ['Inspiratory increase in LV filling', 'Ventricular interdependence: inspiratory RV filling reduces LV filling', 'Aortic regurgitation', 'Low heart rate'], ans: 'b', exp: 'With fixed total volume, the septum bows left on inspiration.' },
    { stem: 'A hypotensive patient with a large effusion and RA collapse needs:', opts: ['IV furosemide', 'Nitroglycerin', 'Urgent pericardiocentesis with volume support', 'Intubation first'], ans: 'c', exp: 'Relieve the tamponade; volume can help temporarily, while diuretics, vasodilators and positive pressure worsen filling.' }
  ] },
  sources: [TEXTS.braun, TEXTS.boron]
});

// ======================= must-know =======================
export const must = () => `<section class="section searchable" id="cardio-must">
<div class="clinical-label">Final page</div>
<h2>Cardiovascular Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards, a CCU month or a night of cross-cover.</p>
<h3>The 36 highest-yield concepts</h3>
<h4>Cycle and mechanics</h4><ol class="p50" start="1"><li>Valves open and close on pressure gradients; S1 = AV valves close, S2 = semilunar valves close.</li><li>S3 = rapid filling into a dilated or volume-loaded LV; S4 = atrial kick into a stiff LV (never in AF).</li><li>Tachycardia shortens diastole far more than systole: less filling and less LV perfusion.</li><li>PV loop width = SV; ESPVR slope = contractility; EDPVR = compliance.</li><li>Preload ↑ → SV ↑; afterload ↑ → SV ↓ (much more in a failing heart); contractility ↑ → ESV ↓.</li><li>MR has no isovolumic contraction; AR has no isovolumic relaxation.</li></ol>
<h4>Output and the circulation</h4><ol class="p50" start="7"><li>CO = HR × SV; MAP ≈ CO × SVR.</li><li>Venous return = (MSFP − RAP) / RVR; MSFP is about 7 mmHg.</li><li>On the flat part of the Starling curve, fluid adds congestion, not output.</li><li>Positive-pressure ventilation lowers venous return: watch for hypotension at intubation.</li><li>Passive leg raise with a real-time output measure beats CVP for predicting fluid responsiveness.</li><li>Norepinephrine raises MSFP by venoconstriction as well as SVR.</li></ol>
<h4>Electrophysiology</h4><ol class="p50" start="13"><li>Myocyte phase 0 = Na⁺; nodal phase 0 = Ca²⁺; nodal phase 4 = If + T-type Ca²⁺.</li><li>QRS width tracks phase 0 (Na⁺ block widens it); QT tracks phases 2–3 (IKr block lengthens it).</li><li>Hyperkalemia: give calcium first; it restores the threshold gap.</li><li>Torsades: magnesium, correct K⁺, stop QT drugs, raise the heart rate.</li><li>Mobitz I is nodal and usually benign; Mobitz II and wide-escape CHB are infranodal: pace.</li><li>Pre-excited AF: avoid AV-nodal blockers; use procainamide or cardioversion.</li></ol>
<h4>Coronary and hemodynamics</h4><ol class="p50" start="19"><li>LV coronary flow is diastolic; CPP ≈ aortic diastolic − LVEDP.</li><li>The heart extracts most delivered O₂ at rest; increased demand requires increased flow.</li><li>Demand = HR, wall stress (Laplace) and contractility.</li><li>RV infarction: preload-dependent; no nitrates, careful volume.</li><li>Normal: RA 2–6, RV 15–30/2–8, PA 15–30/4–12, PCWP 6–12 mmHg.</li><li>Fick: CO = VO₂ / (CaO₂ − CvO₂); low SvO₂ = delivery inadequate for demand.</li><li>SVR = 80 × (MAP − RAP)/CO; PVR = (mPAP − PCWP)/CO, normally under 2 WU.</li><li>Equalized diastolic pressures = tamponade; RA > PCWP = RV failure; giant v = acute MR.</li></ol>
<h4>Shock, murmurs, neurohormones, pericardium</h4><ol class="p50" start="27"><li>Shock: cardiogenic (cold, wet), hypovolemic (cold, dry), distributive (warm), obstructive (JVD + specific signs).</li><li>Diastolic murmurs are always pathologic.</li><li>Valsalva makes HCM louder and most other murmurs softer; handgrip makes MR, AR and VSD louder.</li><li>Late-peaking AS murmur with a soft A2 and slow carotid upstroke = severe AS.</li><li>Heart failure activates SNS, RAAS and ADH; natriuretic peptides counter-regulate.</li><li>ARNI raises BNP but not NT-proBNP.</li><li>Hyponatremia in HF reflects non-osmotic ADH release.</li><li>Tamponade: blunted y, pulsus paradoxus, equalization; drain, do not diurese.</li><li>Constriction: steep y, Kussmaul sign, discordance; restriction: LV > RV, concordance.</li><li>Intubating tamponade can precipitate arrest.</li></ol>
<h3>One-page summary tables</h3>
<div class="grid2">
<div class="card"><h4>Load changes</h4><div class="tablewrap"><table><thead><tr><th>Change</th><th>EDV</th><th>ESV</th><th>SV</th></tr></thead><tbody><tr><td>Preload ↑</td><td>↑</td><td>≈</td><td>↑</td></tr><tr><td>Afterload ↑</td><td>≈/↑</td><td>↑</td><td>↓</td></tr><tr><td>Contractility ↑</td><td>≈</td><td>↓</td><td>↑</td></tr><tr><td>HFrEF</td><td>↑↑</td><td>↑↑</td><td>↓</td></tr></tbody></table></div></div>
<div class="card"><h4>Hemodynamic signatures</h4><div class="tablewrap"><table><thead><tr><th>Condition</th><th>Key finding</th></tr></thead><tbody><tr><td>Tamponade</td><td>RA ≈ RVd ≈ PAd ≈ PCWP</td></tr><tr><td>RV infarct</td><td>RA ≥ PCWP, low CI</td></tr><tr><td>Acute MR</td><td>Giant v on wedge</td></tr><tr><td>Precapillary PH</td><td>High PA, PCWP ≤ 15, PVR &gt; 2 WU</td></tr><tr><td>Constriction</td><td>Dip-and-plateau, LV = RV</td></tr></tbody></table></div></div>
</div>
${quiz('Most commonly missed board questions', [
  { stem: 'Which intervention increases stroke volume most in a patient with severe HFrEF and high SVR?', opts: ['Phenylephrine', 'Afterload reduction', 'More IV fluid', 'Atropine'], ans: 'b', exp: 'A flat ESPVR makes SV very afterload-sensitive.' },
  { stem: 'A ventilated patient becomes hypotensive when PEEP is raised from 5 to 15. Why?', opts: ['Increased contractility', 'Reduced venous return from higher RAP', 'Increased SVR', 'Bradycardia'], ans: 'b', exp: 'Higher intrathoracic pressure raises RAP and narrows the MSFP–RAP gradient.' },
  { stem: 'The first treatment for torsades de pointes in a stable patient is:', opts: ['Amiodarone', 'IV magnesium', 'Procainamide', 'Adenosine'], ans: 'b', exp: 'Magnesium suppresses early afterdepolarizations; amiodarone and procainamide prolong the QT.' },
  { stem: 'An S4 is absent in which rhythm?', opts: ['Sinus tachycardia', 'Atrial fibrillation', 'First-degree AV block', 'Sinus bradycardia'], ans: 'b', exp: 'S4 requires atrial contraction.' },
  { stem: 'PCWP overestimates LVEDP in:', opts: ['Aortic regurgitation', 'Mitral stenosis', 'Hypovolemia', 'Sepsis'], ans: 'b', exp: 'A gradient across the stenotic mitral valve makes LA (and wedge) pressure higher than LVEDP.' },
  { stem: 'Which drug is most likely to cause a wide-complex tachycardia during exercise because of use-dependence?', opts: ['Flecainide', 'Metoprolol', 'Digoxin', 'Diltiazem'], ans: 'a', exp: 'Class Ic agents block Na⁺ channels more at fast rates.' },
  { stem: 'The main determinant of LV subendocardial perfusion is:', opts: ['Systolic BP', 'Diastolic pressure gradient and diastolic time', 'Heart rate alone', 'Right atrial pressure'], ans: 'b', exp: 'Flow occurs in diastole, driven by aortic diastolic pressure minus LVEDP.' },
  { stem: 'In sepsis after volume resuscitation, the typical profile is:', opts: ['Low CO, high SVR', 'High or normal CO, low SVR', 'Low CO, low SVR, high PCWP', 'Equalized pressures'], ans: 'b', exp: 'Distributive physiology: vasodilation with preserved or high output.' },
  { stem: 'Electrical alternans most suggests:', opts: ['Large pericardial effusion', 'Hyperkalemia', 'Brugada syndrome', 'WPW'], ans: 'a', exp: 'The heart swings within a large effusion, changing the electrical axis beat to beat.' },
  { stem: 'A patient on sacubitril/valsartan has a rising BNP but stable NT-proBNP. This most likely reflects:', opts: ['Worsening HF', 'Neprilysin inhibition', 'Kidney failure', 'Lab error'], ans: 'b', exp: 'BNP is a neprilysin substrate; NT-proBNP is the reliable marker on ARNI.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>When a question gives a change in load or rhythm, ask which curve moves (Starling, venous return, ESPVR, EDPVR) and which point on the loop changes.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating numbers instead of physiology: a "normal" CVP, EF or wedge pressure can coexist with shock, severe MR or a stiff ventricle.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>On rounds, explain the mechanism: "his creatinine rose because venous congestion lowered the renal perfusion gradient" is better than "cardiorenal".</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="cardio-sources"><div class="kicker">Sources</div><h2>Sources for the cardiovascular physiology guide</h2><div class="sourcebox"><ol>
${[REF.otto, REF.heid, REF.kusu, REF.humbert, REF.vincent, REF.baran, REF.naidu, REF.monnet, REF.fincke, TEXTS.guyton, TEXTS.boron, TEXTS.braun, TEXTS.klab].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Pressures, volumes and timings are typical textbook values and vary between sources and patients. DOIs were checked against PubMed.</p></section>`;

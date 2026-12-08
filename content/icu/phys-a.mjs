// Critical care physiology, part A: shock and oxygen delivery; vasopressor and inotrope choice.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox } from '../renal/phys-a.mjs';

const node = (x, y, w, h, l1, l2, cls = 'box') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls}"/>` + text(x, y - (l2 ? 3 : -4), l1, 'sl') + (l2 ? text(x, y + 13, l2, 'ss') : '');
const hi = (k, x, y, w, h) => g({ 'data-ov': k }, `<rect x="${x - w / 2 - 6}" y="${y - h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="14" class="ovfill"/>`);

// ======================= 1. Shock and oxygen delivery =======================
function do2Fig() {
  const P = 'fo';
  const N = { vein: [96, 206], rh: [190, 104], lung: [320, 34], lh: [450, 104], art: [544, 206], tis: [320, 278] };
  const W = 132, H = 44;
  let s = '';
  // circuit arrows
  s += arr(112, 182, 160, 130, P, 'vein') + arr(222, 81, 254, 50, P, 'vein') + arr(386, 50, 418, 81, P, 'art') + arr(482, 128, 528, 182, P, 'art') + arr(520, 230, 400, 270, P, 'art') + arr(240, 272, 124, 230, P, 'vein');
  s += node(...N.vein, W, H, 'Veins', 'preload · CVP · SvO₂') + node(...N.rh, W, H, 'Right heart', 'RV output') + node(...N.lung, W, H, 'Lungs', 'SaO₂ · PaO₂') +
    node(...N.lh, W, H, 'Left heart', 'CO = HR × SV') + node(...N.art, W, H, 'Arterioles', 'SVR → MAP') + node(...N.tis, 150, H, 'Tissue capillaries', 'VO₂ · lactate');
  // steps
  s += g({ 'data-s': '1' }, text(320, 156, 'MAP ≈ CO × SVR (+ CVP)', 'sh') + text(320, 173, 'pressure is a product: one factor can hide another', 'ss'));
  s += g({ 'data-s': '2' }, text(320, 192, 'SV depends on preload · contractility · afterload', 'ss art'));
  s += g({ 'data-s': '3' }, text(320, 218, 'DO₂ = CO × CaO₂ × 10', 'sh') + text(320, 235, 'CaO₂ = 1.34 × Hb × SaO₂ (+ 0.003 × PaO₂)', 'ss'));
  s += g({ 'data-s': '4' }, text(96, 250, 'SvO₂ falls as tissues', 'ss vein') + text(96, 263, 'extract more O₂', 'ss vein'));
  s += g({ 'data-s': '5', 'data-ovhide': 'cyto' }, text(320, 318, 'DO₂ below critical → anaerobic metabolism → lactate', 'sl acid'));
  // overlays: the failing link in each shock type
  s += hi('hypo', ...N.vein, W, H) + g({ 'data-ov': 'hypo' }, xm(150, 160, 8));
  s += sumBox('hypo', 334, 'Hypovolemic: preload lost (bleeding, GI losses, burns): CVP ↓ CO ↓ SVR ↑', 'Treat: stop the loss; blood for hemorrhage, balanced crystalloid otherwise');
  s += hi('cardio', ...N.lh, W, H) + g({ 'data-ov': 'cardio' }, xm(506, 156, 8));
  s += sumBox('cardio', 334, 'Cardiogenic: pump fails (MI, myocarditis, valve): CO ↓ filling pressure ↑', 'Treat: revascularize or fix the lesion; norepinephrine, inotrope, consider MCS');
  s += hi('obst', ...N.rh, W, H) + g({ 'data-ov': 'obst' }, xm(238, 66, 8) + text(190, 142, 'PE · tamponade · tension PTX', 'ss acid'));
  s += sumBox('obst', 334, 'Obstructive: flow blocked into or out of the heart: CVP ↑ CO ↓ SVR ↑', 'Treat: relieve it (lysis or embolectomy, pericardiocentesis, decompression)');
  s += hi('dist', ...N.art, W, H) + g({ 'data-ov': 'dist' }, xm(460, 250, 8));
  s += sumBox('dist', 334, 'Distributive: vasodilation and leak (sepsis, anaphylaxis): SVR ↓ CO normal or ↑', 'Treat: cause (antibiotics, epinephrine, hydrocortisone), fluids, norepinephrine');
  s += hi('cyto', ...N.tis, 150, H) + g({ 'data-ov': 'cyto' }, text(320, 318, 'mitochondria cannot use delivered O₂', 'sl acid'));
  s += sumBox('cyto', 334, 'Cytopathic (sepsis, cyanide, CO): O₂ delivered but not used: SvO₂ ↑ lactate ↑', 'A high SvO₂ with rising lactate is not reassuring; treat the poison or infection');
  return pfig({
    id: 'pf-do2', prefix: P, title: 'Shock is failed oxygen delivery: find the broken link', tag: 'Stepwise · shock-type overlays', w: 640, h: 390,
    label: 'Circulation loop showing where each type of shock fails',
    desc: 'A loop from veins to right heart, lungs, left heart, arterioles and tissue capillaries, with the equations for mean arterial pressure and oxygen delivery, and overlays highlighting the failing link in hypovolemic, cardiogenic, obstructive, distributive and cytopathic shock.',
    svg: s,
    steps: [
      ['Pressure', 'MAP is roughly cardiac output × SVR. A normal blood pressure can hide a low output if SVR rises; a low pressure can coexist with a high output in vasodilatory shock.'],
      ['Output', 'Cardiac output = heart rate × stroke volume; stroke volume depends on preload, contractility and afterload. Tachycardia is the first compensation.'],
      ['Oxygen delivery', 'DO₂ is output times arterial O₂ content. Hemoglobin and saturation matter as much as flow; dissolved O₂ is a small term.'],
      ['Extraction', 'When delivery falls, tissues extract more, so mixed or central venous saturation falls (normal SvO₂ about 65–75%).'],
      ['Lactate', 'Below a critical delivery, extraction cannot keep up and cells switch to anaerobic metabolism. Lactate also rises with adrenergic stimulation, liver failure and drugs, so read it with the exam.']
    ],
    overlays: [
      ['hypo', 'Hypovolemic', 'Low filling pressures, flat IVC, cool peripheries. Responds to volume; in hemorrhage give blood products early.'],
      ['cardio', 'Cardiogenic', 'Cold and wet: high filling pressures, pulmonary edema, low output. Echo early; SCAI stages grade severity.'],
      ['obst', 'Obstructive', 'Distended neck veins with clear lungs, a dilated RV or pericardial effusion on echo. Relieve the obstruction.'],
      ['dist', 'Distributive', 'Warm extremities and bounding pulses once volume is restored; low diastolic pressure. The most common shock on a medical ICU.'],
      ['cyto', 'Cytopathic', 'Oxygen gets there but is not used. Suspect cyanide in smoke inhalation or nitroprusside toxicity; carbon monoxide shows a falsely normal pulse oximeter.']
    ],
    cap: '<b>Overview.</b> Every shock state lowers oxygen delivery relative to demand. Step through the equations, then overlay a shock type to see which link breaks.'
  });
}

export const shock = () => section({
  id: 'icu-shock', label: 'Section 1', title: 'Shock: types, bedside phenotype and first moves',
  t30: [
    'Shock = inadequate tissue oxygen delivery or use; hypotension is common but not required.',
    'MAP ≈ CO × SVR; DO₂ = CO × CaO₂. Find which factor failed.',
    'Four mechanisms: hypovolemic, cardiogenic, obstructive, distributive (plus cytopathic). Mixed shock is common.',
    'Bedside tools: skin and capillary refill, urine output, mentation, lactate, point-of-care echo.',
    'Fluids only help if the heart is preload-responsive: test it (passive leg raise) rather than guess.'
  ],
  body: '<div class="grid2">' + card('Signs of hypoperfusion (three windows)', ul([
    '<b>Skin:</b> mottling, cold extremities, capillary refill longer than about 3 s.',
    '<b>Kidney:</b> urine output under 0.5 mL/kg/h.',
    '<b>Brain:</b> confusion, agitation, obtundation.',
    '<b>Lab:</b> lactate above 2 mmol/L; falling ScvO₂ in low-output states.',
    'MAP below 65 mmHg is the usual trigger to start a vasopressor after initial volume.'
  ])) + card('Bedside phenotype', table(['', 'Extremities', 'JVP / IVC', 'Echo'], [
    ['Hypovolemic', 'Cold', 'Low / collapsing', 'Small, hyperdynamic LV'],
    ['Cardiogenic', 'Cold', 'High / plethoric', 'Poor LV (or RV) function'],
    ['Obstructive', 'Cold', 'High / plethoric', 'Effusion with RA/RV collapse, or dilated RV'],
    ['Distributive', 'Warm (after fluids)', 'Low or normal', 'Normal or hyperdynamic LV']
  ])) + '</div><p class="note">' + def('Fluid responsiveness', 'A rise in stroke volume (often defined as about 10–15%) after a fluid challenge or a passive leg raise; only about half of unstable ICU patients respond.') + ' is tested with a ' + def('passive leg raise', 'Tilting the patient from semi-recumbent to legs-up transfers about 300 mL of venous blood to the heart; a rise in measured stroke volume or output (not blood pressure) predicts fluid responsiveness and is reversible.') + ' or a small bolus with a measured response (Monnet 2015). The full hemodynamic table (PCWP, CVP, SvO₂ by shock type) is on the <a href="../cardio/physiology.html#pf-shock">cardiology shock figure</a>.</p>',
  figs: [do2Fig()],
  wrong: [
    ['Adequate preload', 'Hemorrhage', 'Volume loss → low venous return', 'Tachycardia, flat neck veins, falling Hb (late)', 'Hb is normal early in acute bleeding'],
    ['Contractility', 'Cardiogenic shock (acute MI)', 'Pump failure → low CO, high filling pressure', 'Pulmonary edema, cold extremities, lactate', 'Early revascularization (van Diepen 2017)'],
    ['Unobstructed flow', 'Massive PE', 'RV afterload ↑ → RV fails → LV underfilled', 'Hypotension, dilated RV, high JVP', 'Avoid large fluid boluses: the RV dilates further'],
    ['Vascular tone', 'Septic shock', 'Vasodilation, capillary leak, myocardial depression', 'Warm or cold, lactate ↑, organ dysfunction', 'Norepinephrine first; MAP target 65'],
    ['Mitochondrial O₂ use', 'Cyanide poisoning', 'Cytochrome oxidase blocked', 'Very high lactate, high SvO₂, smoke inhalation', 'Hydroxocobalamin']
  ],
  boxes: {
    pearl: ['Shock index (HR/SBP) above about 1 signals occult shock before the pressure falls.', 'Narrow pulse pressure: low stroke volume; wide pulse pressure with low diastolic: vasodilation.'],
    pit: ['A "normal" blood pressure in a patient on beta-blockers or with chronic hypertension can still be shock.', 'Giving more fluid to an RV that is already failing worsens output.'],
    hy: ['Point-of-care echo in the first hour sorts most undifferentiated shock: look at the LV, the RV, the pericardium and the IVC.']
  },
  case: { title: 'Hypotension after a hip fracture', stem: 'A 78-year-old woman on day 2 after a hip fracture repair is confused, BP 84/50, HR 118, cold hands, JVP 10 cm, clear lungs. Echo: dilated RV with septal flattening, normal LV.', qa: [
    ['Which mechanism?', 'Obstructive shock from a likely massive pulmonary embolism: high venous pressure with an underfilled LV.'],
    ['First moves?', 'Anticoagulate unless contraindicated, norepinephrine for MAP, avoid large boluses, and activate a PE response for systemic thrombolysis or catheter/surgical therapy.']
  ] },
  quiz: { title: 'Shock quiz', qs: [
    { stem: 'MAP is approximately:', opts: ['HR × SV', 'CO × SVR', 'DO₂ × SaO₂', 'CVP − PCWP'], ans: 'b', exp: 'Plus CVP, which is small.' },
    { stem: 'Warm extremities, low diastolic pressure, hyperdynamic LV after fluids:', opts: ['Cardiogenic', 'Hypovolemic', 'Distributive', 'Obstructive'], ans: 'c', exp: 'Low SVR.' },
    { stem: 'Which best predicts fluid responsiveness?', opts: ['CVP of 4', 'Stroke-volume rise after passive leg raise', 'Low blood pressure', 'Dry mucous membranes'], ans: 'b', exp: 'A dynamic test (Monnet 2015).' },
    { stem: 'High lactate with ScvO₂ 88% after a house fire:', opts: ['Hypovolemia', 'Cyanide toxicity', 'Cardiogenic shock', 'Anemia'], ans: 'b', exp: 'Oxygen delivered but not used.' },
    { stem: 'Distended neck veins, clear lungs, hypotension, pericardial effusion:', opts: ['Tamponade', 'Sepsis', 'Hemorrhage', 'LV failure'], ans: 'a', exp: 'Obstructive shock.' }
  ] },
  links: '<a href="../cardio/physiology.html#pf-shock">cardiology: shock hemodynamic profiles</a> · <a href="../devices/anatomy.html">devices: ECMO, Impella, IABP</a> · <a href="../pharm/anatomy.html#anat-pressors">pharmacology: vasopressor body map</a>',
  sources: [REF.vincent, REF.vandiepen, REF.monnet, REF.naidu, TEXTS.marino]
});

// ======================= 2. Vasopressors and inotropes =======================
const DRUGS = [
  ['ne', 'Norepinephrine', [3, 2, 0, 0, 0, 0]],
  ['epi', 'Epinephrine', [3, 3, 2, 0, 0, 0]],
  ['phe', 'Phenylephrine', [3, 0, 0, 0, 0, 0]],
  ['vaso', 'Vasopressin', [0, 0, 0, 0, 3, 0]],
  ['dopa', 'Dopamine', [2, 2, 0, 2, 0, 0]],
  ['dobu', 'Dobutamine', [1, 3, 2, 0, 0, 0]],
  ['mil', 'Milrinone', [0, 0, 0, 0, 0, 3]],
  ['ang', 'Angiotensin II', [0, 0, 0, 0, 0, 3]]
];
const RCOLS = [['α₁', 'constrict'], ['β₁', 'inotropy'], ['β₂', 'dilate'], ['D₁', 'renal'], ['V₁', 'constrict'], ['Other', 'PDE3 · AT₁']];
function pressFig() {
  const P = 'fv';
  const X = i => 236 + i * 66, Y = r => 70 + r * 30;
  let s = RCOLS.map(([a, b], i) => text(X(i), 30, a, 'sh') + text(X(i), 45, b, 'ss')).join('');
  DRUGS.forEach(([, name, v], r) => {
    s += text(176, Y(r) + 4, name, 'sl', 'end') + `<line x1="${X(0) - 24}" y1="${Y(r) + 15}" x2="${X(5) + 24}" y2="${Y(r) + 15}" style="stroke:var(--line)"/>`;
    v.forEach((n, i) => { if (n) s += `<circle cx="${X(i)}" cy="${Y(r)}" r="${3 + n * 3}" class="${i === 2 || (i === 5 && r === 6) ? 'base' : i === 1 ? 'horm' : 'art'}" fill-opacity=".75"/>`; });
  });
  s += text(20, 328, '● size = relative strength at usual doses (schematic). Red: raises SVR · green: raises output · blue: vasodilates.', 'ss', 'start');
  // steps: one column each
  const col = (i, txt, st = i + 1) => g({ 'data-s': String(st), 'data-only': String(st) }, `<rect x="${X(i) - 30}" y="${Y(0) - 18}" width="60" height="${30 * 8 + 6}" rx="8" class="box" style="fill:none;stroke:var(--c-ink);stroke-width:2"/>` + `<rect x="30" y="340" width="580" height="34" rx="8" class="box"/>` + text(320, 362, txt, 'sl'));
  s += col(0, 'α₁: arteriolar constriction raises SVR and MAP; reflex may slow HR');
  s += col(1, 'β₁: contractility and heart rate rise; arrhythmia and O₂ demand rise too');
  s += col(2, 'β₂: vasodilation, bronchodilation, glycogenolysis (epinephrine lactate)');
  s += col(4, 'V₁: non-adrenergic vasoconstriction that still works in acidosis', 4);
  s += col(5, 'Non-adrenergic: milrinone (PDE3 inotrope-dilator), angiotensin II (AT₁)', 5);
  // overlays: scenario → highlight drug rows
  const rows = (k, idx) => g({ 'data-ov': k }, idx.map(r => `<rect x="40" y="${Y(r) - 13}" width="${X(5) + 36 - 40}" height="26" rx="8" class="ovfill"/>`).join(''));
  s += rows('sep', [0, 3, 1]) + sumBox('sep', 340, 'Septic shock: norepinephrine → add vasopressin → epinephrine', 'Dobutamine (or epinephrine) only if output stays low with poor LV function (Evans 2021)');
  s += rows('cs', [0, 5, 6]) + sumBox('cs', 340, 'Cardiogenic: norepinephrine for MAP, then dobutamine or milrinone for output', 'Dopamine caused more arrhythmias than norepinephrine (SOAP II, De Backer 2010)');
  s += rows('rv', [0, 3, 5, 6]) + sumBox('rv', 340, 'RV failure / PE: keep MAP up for RV coronary flow (NE, vasopressin)', 'Inotrope if output stays low; milrinone and dobutamine can drop BP; avoid big fluid loads');
  s += rows('ana', [1]) + sumBox('ana', 340, 'Anaphylaxis: epinephrine IM first; IV infusion if hypotension persists', 'α₁ reverses vasodilation and edema; β₂ opens airways and stabilizes mast cells');
  s += rows('brady', [1, 4]) + sumBox('brady', 340, 'Bradycardia with hypotension: atropine, then epinephrine or dopamine', 'Bridge to pacing; treat hyperkalemia, ischemia or drug toxicity');
  return pfig({
    id: 'pf-press', prefix: P, title: 'Vasopressors and inotropes: receptor map and when to use each', tag: 'Stepwise receptors · clinical-scenario overlays', w: 640, h: 396,
    label: 'Receptor activity of vasopressors and inotropes',
    desc: 'A matrix of eight drugs (norepinephrine, epinephrine, phenylephrine, vasopressin, dopamine, dobutamine, milrinone, angiotensin II) against alpha-1, beta-1, beta-2, dopamine-1, vasopressin-1 and non-adrenergic targets, with circle size showing relative strength, and overlays highlighting the usual choices in septic shock, cardiogenic shock, right ventricular failure, anaphylaxis and bradycardia.',
    svg: s,
    steps: [
      ['α₁', 'Phenylephrine is pure α₁; norepinephrine and high-dose epinephrine are strongly α₁. Pure vasoconstriction can lower cardiac output in a weak heart.'],
      ['β₁', 'Dobutamine and epinephrine are strong β₁ agonists; norepinephrine has moderate β₁ that keeps output up while it raises SVR.'],
      ['β₂', 'Dobutamine and epinephrine dilate skeletal-muscle beds through β₂; epinephrine also raises lactate and glucose through β₂ metabolic effects.'],
      ['V₁', 'Vasopressin acts on V₁ receptors, independent of catecholamine receptors that down-regulate in sepsis and acidosis; it spares catecholamine dose (VASST).'],
      ['Non-adrenergic', 'Milrinone raises cAMP by blocking PDE3 (inotropy plus vasodilation; renally cleared). Angiotensin II acts on AT₁ receptors and is reserved for refractory vasodilatory shock (ATHOS-3).']
    ],
    overlays: [
      ['sep', 'Septic shock', 'Norepinephrine is first-line; add vasopressin rather than escalating norepinephrine indefinitely; epinephrine is the usual third agent.'],
      ['cs', 'Cardiogenic shock', 'Restore perfusion pressure, then output. Escalating inotropes signals the need for mechanical support discussion.'],
      ['rv', 'RV failure / PE', 'The RV is perfused in systole and diastole; systemic hypotension starves it. Keep MAP up and avoid hypoxia, acidosis and overdistension.'],
      ['ana', 'Anaphylaxis', 'Epinephrine is the only first-line drug; antihistamines and steroids are adjuncts.'],
      ['brady', 'Bradycardia', 'Chronotropy needs β₁: epinephrine or dopamine; phenylephrine and vasopressin may slow the heart further.']
    ],
    cap: '<b>Overview.</b> Choose the drug by the variable you need to change: tone (α₁, V₁), output (β₁, PDE3), or both. Step through the receptors, then pick a clinical scenario.'
  });
}

export const pressors = () => section({
  id: 'icu-pressors', label: 'Section 2', title: 'Vasopressor and inotrope choice',
  t30: [
    'Norepinephrine first for most shock, including septic and cardiogenic.',
    'Add vasopressin in septic shock when norepinephrine needs are moderate–high; epinephrine next.',
    'Inotrope (dobutamine, milrinone) only when output is low despite adequate MAP and preload.',
    'Dopamine: more arrhythmias than norepinephrine; avoid as first-line (SOAP II).',
    'Peripheral norepinephrine is acceptable short term through a good proximal IV; watch the site.'
  ],
  body: '<div class="grid2">' + card('Typical starting doses (adult)<!-- VERIFY: pressor dose ranges (VERIFY.md #95) -->', table(['Drug', 'Usual start', 'Notes'], [
    ['Norepinephrine', '0.05–0.1 µg/kg/min (or 5–10 µg/min)', 'Titrate to MAP ≥65'],
    ['Vasopressin', '0.03 units/min, fixed', 'Not titrated like catecholamines'],
    ['Epinephrine', '0.05–0.1 µg/kg/min', 'Lactate and glucose rise'],
    ['Phenylephrine', '0.5–1 µg/kg/min', 'Tachyarrhythmia, or bridge; may drop CO'],
    ['Dobutamine', '2.5–5 µg/kg/min', 'May lower BP; arrhythmia'],
    ['Milrinone', '0.125–0.25 µg/kg/min', 'Renal dosing; hypotension; long half-life']
  ])) + card('Extravasation and lines', ul([
    'Peripheral vasopressors: large proximal vein (antecubital or above), checked often; plan a central line if needs rise or persist.',
    'Extravasation of a vasoconstrictor: stop the infusion, leave the cannula to aspirate, and give local phentolamine per protocol.',
    'Arterial line for titration once a vasopressor is running or BP is unreliable.',
    'Digital or mesenteric ischemia, tachyarrhythmias and hyperglycemia are dose-related harms of every catecholamine.'
  ])) + '</div><p class="note">' + def('Catecholamine-sparing', 'Adding a drug with a different receptor (vasopressin, angiotensin II) or hydrocortisone lets the catecholamine dose fall, reducing arrhythmia and ischemia.') + ' strategies matter more than any single drug: no vasopressor has proven survival superiority over norepinephrine in septic shock.</p>',
  figs: [pressFig()],
  wrong: [
    ['Catecholamine receptor response', 'Refractory vasoplegia', 'Receptor down-regulation, acidosis, relative adrenal insufficiency, NO excess', 'Rising norepinephrine needs', 'Add vasopressin, hydrocortisone; consider angiotensin II or methylene blue'],
    ['Balanced afterload', 'Pure α₁ in a failing LV', 'SVR ↑ → stroke volume ↓', 'MAP up but lactate and urine output worse', 'Switch to an agent with β₁ or add inotrope'],
    ['Normal β response', 'Beta-blocker overdose', 'β receptors occupied', 'Bradycardia, hypotension', 'High-dose insulin, glucagon, epinephrine'],
    ['Sinus rhythm', 'Catecholamine arrhythmia', 'β₁ excess', 'AF, VT on high doses', 'Lower dose, change agent, correct K and Mg'],
    ['Intact vein', 'Extravasation', 'Local vasoconstriction → necrosis', 'Pale, cold, painful site', 'Phentolamine infiltration']
  ],
  boxes: {
    pearl: ['Vasopressin does not need adrenergic receptors, so it works in severe acidosis.', 'Milrinone is renally cleared: accumulation and hypotension in AKI.'],
    pit: ['Escalating a single catecholamine to very high doses instead of adding a second mechanism.', 'Phenylephrine in a patient with low output: MAP looks better while perfusion falls.'],
    hy: ['Rising lactate on epinephrine may be the β₂ metabolic effect, not worsening shock; look at perfusion, not just the number.']
  },
  case: { title: 'Septic shock on rising norepinephrine', stem: 'A 64-year-old man with pneumonia has had 30 mL/kg of crystalloid; norepinephrine is now 0.3 µg/kg/min, MAP 63. Echo shows a hyperdynamic LV.', qa: [
    ['Next drug?', 'Add vasopressin 0.03 units/min (SSC 2021 suggests adding it rather than escalating norepinephrine further, typically at 0.25–0.5 µg/kg/min).'],
    ['Anything else for refractory shock?', 'IV hydrocortisone for ongoing vasopressor need; re-examine source control and antibiotic coverage.']
  ] },
  quiz: { title: 'Vasopressor quiz', qs: [
    { stem: 'First-line vasopressor in septic shock:', opts: ['Dopamine', 'Phenylephrine', 'Norepinephrine', 'Epinephrine'], ans: 'c', exp: 'SSC 2021.' },
    { stem: 'Which drug works independently of adrenergic receptors?', opts: ['Dobutamine', 'Vasopressin', 'Norepinephrine', 'Dopamine'], ans: 'b', exp: 'V₁ receptor.' },
    { stem: 'SOAP II found dopamine, compared with norepinephrine, caused more:', opts: ['Renal failure', 'Arrhythmias', 'Bleeding', 'Hyperglycemia'], ans: 'b', exp: 'And worse outcome in cardiogenic shock subgroup.' },
    { stem: 'Inotrope that is renally cleared and vasodilates:', opts: ['Milrinone', 'Dobutamine', 'Epinephrine', 'Vasopressin'], ans: 'a', exp: 'PDE3 inhibitor.' },
    { stem: 'Drug of choice for anaphylactic shock:', opts: ['Diphenhydramine', 'Methylprednisolone', 'Epinephrine', 'Phenylephrine'], ans: 'c', exp: 'α₁ + β₂.' }
  ] },
  links: '<a href="../pharm/anatomy.html#anat-pressors">pharmacology: vasopressors on the body</a> · <a href="../cardio/physiology.html#pf-shock">cardiology: shock profiles</a>',
  sources: [REF.evans, REF.soap2, REF.vasst, REF.athos, REF.vandiepen]
});

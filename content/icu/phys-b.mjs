// Critical care physiology, part B: ventilator modes, waveforms and asynchrony; sepsis resuscitation timeline.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, text, g, line, path, poly, axes } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';

// ======================= 3. Ventilator modes and waveforms =======================
function modesFig() {
  const fx = scale(0, 9, 80, 620), fp = scale(0, 40, 176, 56), ff = scale(-60, 70, 326, 206);
  const P = poly, ex = (t0, f0, k = 0.28, n = 14) => Array.from({ length: n }, (_, i) => [t0 + (i + 1) * 0.12, -f0 * Math.exp(-(i + 1) * 0.12 / k)]);
  const pP = pts => P(pts.map(([t, v]) => [fx(t), fp(v)])), pF = pts => P(pts.map(([t, v]) => [fx(t), ff(v)]));
  let s = axes({ x0: 80, x1: 620, y0: 56, y1: 176, yt: [0, 10, 20, 30, 40], fy: fp, yl: 'Paw (cmH₂O)' }) + line(80, ff(0), 620, ff(0), ' style="stroke:var(--c-mut)"') + line(80, 206, 80, 326, ' style="stroke:var(--c-mut)"') +
    text(44, 266, 'Flow', 'ss', 'middle', ' transform="rotate(-90 44 266)"') + text(350, 350, 'Time (s)', 'ss');
  [3, 6].forEach(t => { s += line(fx(t), 40, fx(t), 330, ' style="stroke:var(--line)" stroke-dasharray="3 4"'); });
  s += text(fx(1.5), 36, 'Volume control', 'sh') + text(fx(4.5), 36, 'Pressure control', 'sh') + text(fx(7.5), 36, 'Pressure support', 'sh');
  // VC: square flow, rising pressure
  const vcP = [[0, 5], [0.03, 12], [1, 28], [1.08, 10], [1.4, 6], [2, 5], [3, 5]];
  const vcF = [[0, 0], [0, 45], [1, 45], [1, 0], [1, -50], ...ex(1, 50), [3, 0]];
  // PC: square pressure, decelerating flow
  const pcP = [[3, 5], [3.05, 25], [4, 25], [4.08, 8], [4.4, 5], [6, 5]];
  const pcF = [[3, 0], [3, 62], ...Array.from({ length: 8 }, (_, i) => [3 + (i + 1) * 0.125, 62 * Math.exp(-(i + 1) * 0.125 / 0.3)]), [4, 2], [4, -52], ...ex(4, 52), [6, 0]];
  // PSV: patient trigger dip, support until flow falls to ~25% of peak
  const psP = [[6, 5], [6.08, 3.2], [6.14, 15], [6.8, 15], [6.86, 7], [7.2, 5], [9, 5]];
  const psF = [[6, 0], [6.08, 4], [6.14, 50], ...Array.from({ length: 5 }, (_, i) => [6.14 + (i + 1) * 0.13, 50 * Math.exp(-(i + 1) * 0.13 / 0.48)]), [6.8, 12], [6.8, -40], ...ex(6.8, 40, 0.3, 12), [9, 0]];
  const ink = ' style="stroke:var(--c-ink)" stroke-width="2.4"';
  s += path(pP(vcP) + ' ' + pP(pcP).replace('M', 'L') + ' ' + pP(psP).replace('M', 'L'), 'ln', ink);
  s += path(pF(vcF) + ' ' + pF(pcF).replace('M', 'L') + ' ' + pF(psF).replace('M', 'L'), 'ln base', ' stroke-width="2.4"');
  s += text(fx(0.05), fp(5) + 14, 'PEEP 5', 'ss', 'start');
  // steps
  const ALL = 'ineff double starve stiff';
  s += g({ 'data-s': '1', 'data-only': '1' }, `<rect x="${fx(0) + 2}" y="44" width="${fx(3) - fx(0) - 4}" height="290" rx="8" class="box" style="fill:none;stroke:var(--c-ink);stroke-width:2"/>`) + stepBox('1', ALL, 360, 'Volume control: you set VT and a square flow', 'airway pressure is the result and reports resistance and compliance');
  s += g({ 'data-s': '2', 'data-only': '2' }, `<rect x="${fx(3) + 2}" y="44" width="${fx(6) - fx(3) - 4}" height="290" rx="8" class="box" style="fill:none;stroke:var(--c-ink);stroke-width:2"/>`) + stepBox('2', ALL, 360, 'Pressure control: you set the pressure and inspiratory time', 'flow decelerates as the lung fills; tidal volume is the result');
  s += g({ 'data-s': '3', 'data-only': '3' }, `<rect x="${fx(6) + 2}" y="44" width="${fx(9) - fx(6) - 4}" height="290" rx="8" class="box" style="fill:none;stroke:var(--c-ink);stroke-width:2"/>`) + stepBox('3', ALL, 360, 'Pressure support: patient-triggered, set support above PEEP', 'cycles off when flow falls to about 25% of its peak');
  s += g({ 'data-s': '4', 'data-only': '4' }, `<circle cx="${fx(6.08)}" cy="${fp(3.2)}" r="8" class="ovfill" style="fill-opacity:.3"/>`) + stepBox('4', ALL, 360, 'Trigger: a patient effort dips pressure or draws flow', 'the ventilator senses it and delivers or supports a breath');
  s += stepBox('5', ALL, 360, 'Expiration is passive in every mode', 'flow must return to zero before the next breath (see auto-PEEP)');
  s += text(fx(0.15), fp(36), 'pressure = result', 'ss', 'start') + text(fx(4.5), fp(32), 'pressure set', 'ss') + text(fx(7.5), fp(24), 'support set', 'ss');
  s += text(fx(4.6), ff(48), 'VT = result', 'ss base') + text(fx(7.9), ff(30), 'cycles at ~25%', 'ss base') + text(fx(1.5), ff(45) - 8, 'square flow', 'ss base');
  // overlays: asynchrony and mechanics
  const ov = (k, d, cls, lbl) => g({ 'data-ov': k }, path(d, 'ln acid', ' stroke-width="2.8"' + cls) + lbl);
  s += ov('ineff', pP([[4.7, 5], [4.78, 3.6], [4.9, 5]]) + ' ' + pF([[4.7, -8], [4.78, 3], [4.9, -7]]).replace('M', 'M'), '', text(fx(4.8), fp(0) + 16, 'effort, no breath', 'sl acid'));
  s += sumBox('ineff', 360, 'Ineffective triggering: patient effort (pressure dip, flow bump) without a delivered breath', 'Common with auto-PEEP or weak effort: reduce air trapping, adjust the trigger, review sedation');
  s += ov('double', pP([[1, 28], [1.08, 24], [1.12, 30], [2.1, 40], [2.18, 12], [2.5, 6], [3, 5]]) + ' ' + pF([[1, 0], [1.12, 45], [2.1, 45], [2.1, -60], [2.5, -20], [3, 0]]), '', text(fx(1.7), fp(40) - 6, 'stacked breath', 'sl acid', 'start'));
  s += sumBox('double', 360, 'Double triggering: the patient still pulls when the set breath ends → a second breath without exhalation', 'Patient wants more volume or longer inspiration; risk of injurious VT; adjust VT, flow or Ti, or treat drive');
  s += ov('starve', pP([[0.03, 12], [0.35, 13], [0.6, 15], [1, 22]]), '', text(fx(0.55), fp(20) - 8, 'scooped pressure', 'sl acid'));
  s += sumBox('starve', 360, 'Flow starvation: patient demand exceeds the set flow; pressure curve sags inward during VC', 'Increase inspiratory flow, switch to a pressure mode, or address high drive (pain, acidosis, fever)');
  s += ov('stiff', pF([[3, 0], [3, 62], ...Array.from({ length: 8 }, (_, i) => [3 + (i + 1) * 0.125, 62 * Math.exp(-(i + 1) * 0.125 / 0.14)]), [4, 0]]), '', text(fx(3.5), ff(64), 'faster decay = smaller VT', 'sl acid', 'start'));
  s += sumBox('stiff', 360, 'Pressure control with falling compliance: same set pressure, flow decays faster, VT falls', 'In VC the pressure rises instead; in PC watch exhaled VT and minute ventilation alarms');
  return pfig({
    id: 'pf-modes', title: 'Ventilator modes: what you set, what the patient decides', tag: 'Stepwise modes · asynchrony overlays', w: 640, h: 416,
    label: 'Pressure and flow waveforms in volume control, pressure control and pressure support',
    desc: 'Airway pressure and flow over time for one volume-control breath with square flow and rising pressure, one pressure-control breath with square pressure and decelerating flow, and one patient-triggered pressure-support breath that cycles off as flow falls, with overlays for ineffective triggering, double triggering, flow starvation and falling compliance in pressure control.',
    svg: s,
    steps: [
      ['Volume control', 'You set tidal volume and flow; airway pressure is the result and reports resistance and compliance. Guarantees VT but not comfort.'],
      ['Pressure control', 'You set the inspiratory pressure and time; flow decelerates as the lung fills, and VT is the result. Limits pressure but not volume.'],
      ['Pressure support', 'Every breath is triggered by the patient and supported by a set pressure; it ends when flow falls to a set fraction of peak (often about 25%). The patient controls rate, timing and VT.'],
      ['Triggering', 'A patient effort lowers airway pressure or draws flow, which the ventilator senses. In assist-control every effort gets a full set breath; in SIMV only the set number do.'],
      ['Expiration', 'Expiration is passive in every mode; flow should return to zero before the next breath. See the pulmonary page for peak, plateau and auto-PEEP.']
    ],
    overlays: [
      ['ineff', 'Ineffective trigger', 'The commonest asynchrony; associated with longer ventilation (Thille 2006). Look for dips and bumps without a breath.'],
      ['double', 'Double trigger', 'Two breaths back to back without exhalation; the lung receives about twice the set VT.'],
      ['starve', 'Flow starvation', 'A concave pressure curve in volume control means the patient is pulling harder than the ventilator is pushing.'],
      ['stiff', 'Stiffer lung in PC', 'In pressure modes, worsening compliance shows up as falling volume, not rising pressure.']
    ],
    cap: '<b>Overview.</b> Each mode fixes one variable and lets another float. Step through the three modes, then overlay an asynchrony or a change in mechanics.'
  });
}

export const vent = () => section({
  id: 'icu-vent', label: 'Section 3', title: 'Ventilator modes, waveforms and asynchrony',
  t30: [
    'Mode = what triggers the breath, what limits it during inspiration, and what ends it (trigger, target, cycle).',
    'Volume control: set VT, pressure varies. Pressure control: set pressure, VT varies. Pressure support: patient-triggered and flow-cycled.',
    'Lung-protective start: VT 6 mL/kg predicted body weight in ARDS (4–8), plateau ≤30 cmH₂O, lowest driving pressure.',
    'High peak with normal plateau = resistance; both high = compliance (see pulmonary waveforms).',
    'Look at the waveforms for asynchrony before reaching for more sedation.'
  ],
  body: '<div class="grid2">' + card('Common modes', table(['Mode', 'You set', 'Varies', 'Use'], [
    ['AC/VC', 'VT, rate, flow, PEEP, FiO₂', 'Pressure', 'Default for most intubations; ARDS'],
    ['AC/PC', 'Pinsp, Ti, rate, PEEP', 'VT', 'Pressure limit; leaks; comfort'],
    ['PRVC (adaptive)', 'Target VT', 'Pressure adjusted each breath', 'VT guaranteed with decelerating flow'],
    ['PSV / CPAP', 'Support, PEEP', 'Rate, VT, timing', 'Spontaneous breathing trials, weaning'],
    ['SIMV', 'Mandatory rate + support', 'Extra breaths', 'Older weaning mode; not superior']
  ])) + card('First settings after intubation', ul([
    'Predicted body weight: men 50 + 0.91 × (height cm − 152.4); women 45.5 + 0.91 × (height cm − 152.4).',
    'VT 6–8 mL/kg PBW (6 in ARDS, ARDSNet 2000); rate 14–20 to match the pre-intubation minute ventilation in acidosis.',
    'PEEP 5 to start, higher with an FiO₂–PEEP table in ARDS; FiO₂ to SpO₂ about 92–96%.',
    'Check plateau pressure (target ≤30) and driving pressure (lower is better; Amato 2015).',
    'Severe metabolic acidosis: do not under-ventilate; matching the patient’s own compensation prevents a crash.'
  ])) + '</div><p class="note">High-pressure alarm checklist: ' + def('DOPE', 'Displacement of the tube, Obstruction (secretions, kinking, biting), Pneumothorax, Equipment failure; plus stacked breaths (auto-PEEP). Disconnect and bag if the patient is crashing.') + '. A sudden drop in exhaled volume or a low-pressure alarm suggests a leak or extubation.</p>',
  figs: [modesFig()],
  wrong: [
    ['Synchrony', 'Double triggering', 'Neural inspiration longer than set Ti or VT too small for drive', 'Stacked breaths, high exhaled VT', 'Treat drive; adjust VT or Ti'],
    ['Passive exhalation', 'Auto-PEEP', 'Expiratory time too short for airway obstruction', 'Hypotension, missed triggers', 'Lower rate and VT; bronchodilate'],
    ['Compliant lung', 'ARDS', 'Small functional "baby lung"', 'High plateau, hypoxemia', 'Low VT, PEEP, prone positioning'],
    ['Patent airway', 'Mucus plug / kinked tube', 'Resistance ↑', 'Peak ↑, plateau normal', 'Suction, check tube'],
    ['Adequate drive', 'Over-sedation in PSV', 'Weak effort', 'Apnea alarms, low VT', 'Lighten sedation; backup rate']
  ],
  boxes: {
    pearl: ['In pressure modes a falling exhaled VT is the alarm that the lung or airway has worsened.', 'Assist-control gives a full breath for every trigger: tachypnea can cause auto-PEEP and respiratory alkalosis.'],
    pit: ['Using actual body weight for VT in an obese or short patient.', 'Sedating through an asynchrony that a ventilator change would fix.'],
    hy: ['Daily paired spontaneous awakening and breathing trials shorten ventilation; a 30-minute PSV or T-piece trial is the usual test.']
  },
  case: { title: 'Rising peak pressure', stem: 'A ventilated patient with COPD on AC/VC (VT 450 mL, rate 24) becomes hypotensive. Peak 46, plateau 24, expiratory flow does not reach zero.', qa: [
    ['What is happening?', 'High resistance (wide peak–plateau gap) with dynamic hyperinflation (auto-PEEP) reducing venous return.'],
    ['Immediate steps?', 'Disconnect briefly to let the chest empty, then lower the rate and VT to lengthen expiratory time, give bronchodilators, and accept hypercapnia.']
  ] },
  quiz: { title: 'Ventilator quiz', qs: [
    { stem: 'In pressure control, the variable that changes with compliance is:', opts: ['Inspiratory pressure', 'Tidal volume', 'PEEP', 'Inspiratory time'], ans: 'b', exp: 'Pressure is set.' },
    { stem: 'Pressure support breaths end when:', opts: ['A set time passes', 'Flow falls to a fraction of peak', 'A set volume is delivered', 'Pressure reaches 30'], ans: 'b', exp: 'Flow-cycled.' },
    { stem: 'Concave pressure curve during inspiration in volume control:', opts: ['Auto-PEEP', 'Flow starvation', 'Pneumothorax', 'Leak'], ans: 'b', exp: 'Patient demand > set flow.' },
    { stem: 'ARDS tidal volume is based on:', opts: ['Actual weight', 'Predicted body weight', 'Ideal BMI', 'BSA'], ans: 'b', exp: 'From height and sex.' },
    { stem: 'Two breaths delivered back to back without exhalation:', opts: ['Ineffective trigger', 'Double trigger', 'Auto-trigger', 'Leak'], ans: 'b', exp: 'Volume roughly doubles.' }
  ] },
  links: '<a href="../pulm/physiology.html#pf-vent">pulmonary: peak, plateau, driving pressure, auto-PEEP</a> · <a href="../devices/anatomy.html">devices: endotracheal tube, tracheostomy, ECMO</a>',
  sources: [REF.ardsnet, REF.amato, REF.thille, TEXTS.tobin]
});

// ======================= 4. Sepsis: first six hours =======================
function sepsisFig() {
  const P = 'fs';
  const fx = scale(0, 6, 170, 616), L = i => 72 + i * 50;
  let s = line(170, 300, 616, 300, ' style="stroke:var(--c-mut)"') + [0, 1, 2, 3, 4, 5, 6].map(h => line(fx(h), 54, fx(h), 304, ' style="stroke:var(--line)" stroke-dasharray="2 5"') + text(fx(h), 318, h + ' h', 'ss')).join('') + text(393, 336, 'Hours from recognition', 'ss');
  const lanes = ['Recognize, measure', 'Cultures, antibiotics', 'Fluids', 'Vasopressors', 'Reassess'];
  lanes.forEach((l, i) => { s += text(160, L(i) + 4, l, 'sl', 'end'); });
  const bar = (i, t0, t1, cls, lbl, attrs = {}) => g(attrs, `<rect x="${fx(t0)}" y="${L(i) - 11}" width="${Math.max(10, fx(t1) - fx(t0))}" height="22" rx="7" class="${cls}" fill-opacity=".28" stroke-width="1.5"/>` + text(fx(t0) + 8, L(i) + 4, lbl, 'ss', 'start', ' style="fill:var(--c-ink)"'));
  const dot = (i, t, cls) => `<circle cx="${fx(t)}" cy="${L(i)}" r="6" class="${cls}"/>`;
  s += g({ 'data-s': '1' }, bar(0, 0, 2.2, 'horm', 'lactate, assess organs') + dot(0, 3, 'horm') + text(fx(3) + 10, L(0) + 4, 'repeat lactate if > 2', 'ss', 'start'));
  s += g({ 'data-s': '2' }, bar(1, 0, 0.4, 'nerve', '') + bar(1, 0.4, 1, 'art', '') + text(fx(0), L(1) - 16, 'cultures, then antibiotics ≤1 h (shock or likely sepsis)', 'ss', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': 'hf' }, bar(2, 0, 3, 'base', '30 mL/kg crystalloid, within 3 h'));
  s += g({ 'data-s': '4' }, bar(3, 0.6, 6, 'art', 'norepinephrine if MAP < 65; peripheral start OK') + dot(3, 4.7, 'panc'));
  s += g({ 'data-s': '5' }, [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5].map(t => dot(4, t, 'fat')).join('') + text(fx(0.2), L(4) + 22, 'capillary refill, urine output, mentation, lactate, echo / PLR', 'ss', 'start'));
  s += text(fx(4.7), L(3) - 16, 'vasopressin', 'ss panc');
  // overlays
  s += g({ 'data-ov': 'nos' }, bar(1, 1, 3, 'ovfill', 'no shock: ≤3 h') );
  s += sumBox('nos', 346, 'Possible sepsis without shock: rapid assessment, antibiotics within 3 h if concern persists', 'Shock or high likelihood of sepsis: antibiotics within 1 h (Evans 2021)');
  s += g({ 'data-ov': 'hf' }, [0, 0.6, 1.2, 1.8].map(t => bar(2, t, t + 0.35, 'base', '')).join('') + text(fx(2.2), L(2) + 4, 'smaller boluses, reassess after each', 'ss acid', 'start'));
  s += sumBox('hf', 346, 'Fluid-limited patient (HF, ESKD, ARDS): give smaller boluses with a measured response', 'Start norepinephrine early rather than pushing volume into a non-responder');
  s += g({ 'data-ov': 'ref' }, `<rect x="${fx(5.4) - 8}" y="${L(3) - 14}" width="16" height="28" rx="4" class="ovfill"/>` + text(fx(5.4), L(3) + 28, 'hydrocortisone', 'sl acid'));
  s += sumBox('ref', 346, 'Refractory shock: add vasopressin, then epinephrine; hydrocortisone if NE ≥0.25 µg/kg/min for ≥4 h', 'Repeat echo for septic cardiomyopathy; re-look for an undrained source');
  s += g({ 'data-ov': 'src' }, bar(1, 3.2, 6, 'ovfill', 'source control ASAP'));
  s += sumBox('src', 346, 'Source control: drain abscesses, relieve obstruction, remove infected lines or devices', 'Imaging early; antibiotics do not sterilize an undrained collection');
  return pfig({
    id: 'pf-sepbundle', prefix: P, title: 'Sepsis and septic shock: the first six hours', tag: 'Stepwise lanes · clinical-scenario overlays', w: 640, h: 400,
    label: 'Timeline of the first six hours of sepsis care',
    desc: 'Five parallel lanes over six hours: recognition and lactate, cultures then antibiotics within one hour, 30 mL/kg crystalloid within three hours, norepinephrine for MAP below 65 with vasopressin added later, and frequent reassessment, with overlays for possible sepsis without shock, a fluid-limited patient, refractory shock and source control.',
    svg: s,
    steps: [
      ['Recognize', 'Suspect infection plus new organ dysfunction (an acute SOFA rise ≥2). Do not use qSOFA alone as a screening tool. Measure lactate.'],
      ['Cultures and antibiotics', 'Take blood cultures first if it does not delay treatment; give broad antibiotics within 1 hour for shock or likely sepsis.'],
      ['Fluids', 'For hypoperfusion, about 30 mL/kg of balanced crystalloid within the first 3 hours is suggested, with reassessment rather than a fixed volume after that.'],
      ['Vasopressors', 'Norepinephrine for MAP below 65 mmHg; it can start through a good peripheral IV. Add vasopressin when norepinephrine is moderate–high.'],
      ['Reassess', 'Repeat the exam, capillary refill, urine output and lactate; use dynamic tests (passive leg raise, echo) before more fluid. Capillary refill-guided resuscitation was non-inferior to lactate-guided (ANDROMEDA-SHOCK).']
    ],
    overlays: [
      ['nos', 'No shock yet', 'Time pressure depends on severity; the 3-hour window lets you confirm the diagnosis without starving true sepsis of antibiotics.'],
      ['hf', 'Fluid-limited', 'Heart failure is not a reason to withhold fluid from a hypovolemic patient, but each bolus should be tested.'],
      ['ref', 'Refractory shock', 'Catecholamine-sparing strategies and steroids shorten vasopressor time.'],
      ['src', 'Source control', 'Necrotizing soft-tissue infection, cholangitis, obstructed infected kidney and empyema need procedures, not just antibiotics.']
    ],
    cap: '<b>Overview.</b> Sepsis care runs in parallel lanes, not a checklist done in order. Step through the lanes, then overlay a scenario.'
  });
}

export const sepsis = () => section({
  id: 'icu-sepsis', label: 'Section 4', title: 'Sepsis and septic shock: ICU management',
  t30: [
    'Sepsis = life-threatening organ dysfunction from a dysregulated response to infection (SOFA rise ≥2).',
    'Septic shock = vasopressor needed for MAP ≥65 and lactate >2 mmol/L despite adequate fluid.',
    'Antibiotics within 1 hour for shock or likely sepsis; cultures first if quick.',
    'About 30 mL/kg crystalloid for hypoperfusion, then fluid only if it is shown to help.',
    'Norepinephrine first; vasopressin second; hydrocortisone for ongoing vasopressor need.'
  ],
  body: '<div class="grid2">' + card('Sepsis-3 definitions (Singer 2016)', ul([
    '<b>Sepsis:</b> suspected infection plus an acute rise in SOFA of 2 or more points.',
    '<b>Septic shock:</b> sepsis with vasopressors to keep MAP ≥65 mmHg and lactate >2 mmol/L despite adequate volume.',
    'SIRS criteria are no longer part of the definition.',
    'qSOFA (RR ≥22, altered mentation, SBP ≤100) flags risk outside the ICU but is not a screening test on its own (SSC 2021).'
  ])) + card('Adjuncts and what not to do', ul([
    'Balanced crystalloid rather than saline for large volumes; albumin when large volumes of crystalloid have been given.',
    'Hydrocortisone 200 mg/day for ongoing vasopressor requirement.',
    'Red cells at Hb below 7 g/dL in most patients.',
    'Do not use starches; do not use bicarbonate for lactic acidosis with pH ≥7.2.',
    'De-escalate antibiotics daily; procalcitonin can support stopping.'
  ])) + '</div><p class="note">The cellular story (endothelial injury, capillary leak, DIC, mitochondrial dysfunction) is on the <a href="../id/physiology.html#pf-sepsis">infectious-disease sepsis figure</a>.</p>',
  figs: [sepsisFig()],
  wrong: [
    ['Endothelial barrier', 'Capillary leak', 'Glycocalyx shedding, inflammatory mediators', 'Edema, hypovolemia despite positive balance', 'Late fluid overload worsens outcome'],
    ['Vascular tone', 'Vasoplegia', 'NO excess, vasopressin deficiency, receptor down-regulation', 'Low diastolic BP, warm skin', 'Norepinephrine + vasopressin'],
    ['Myocardial function', 'Septic cardiomyopathy', 'Reversible LV/RV depression', 'Low output despite pressors', 'Echo; consider dobutamine or epinephrine'],
    ['Adrenal response', 'Critical illness-related corticosteroid insufficiency', 'Inadequate cortisol action', 'Vasopressor-dependent shock', 'Hydrocortisone'],
    ['Coagulation balance', 'DIC', 'Tissue factor, consumption', 'Low platelets, high INR, bleeding or clotting', 'Treat sepsis; products for bleeding']
  ],
  boxes: {
    pearl: ['Lactate is a marker of severity and a trend to follow, not proof of tissue hypoxia.', 'Each hour of delay to antibiotics in septic shock is associated with higher mortality.'],
    pit: ['Pausing antibiotics to wait for cultures or imaging in a patient in shock.', 'Repeated fluid boluses after the patient has stopped responding.'],
    hy: ['Look for a source that needs a procedure on day 1: imaging guided by the exam, not by habit.']
  },
  case: { title: 'Pyelonephritis with shock', stem: 'A 58-year-old woman with fever, flank pain and confusion: BP 78/40, HR 124, lactate 5.2 mmol/L, creatinine 2.4 mg/dL. Ultrasound shows hydronephrosis with a 9 mm ureteric stone.', qa: [
    ['First hour?', 'Blood and urine cultures, broad antibiotics, 30 mL/kg balanced crystalloid with reassessment, and norepinephrine if MAP stays below 65.'],
    ['What else is time-critical?', 'Source control: urgent decompression of the obstructed infected kidney (nephrostomy or ureteric stent).']
  ] },
  quiz: { title: 'Sepsis quiz', qs: [
    { stem: 'Septic shock requires vasopressors for MAP ≥65 and lactate above:', opts: ['1 mmol/L', '2 mmol/L', '4 mmol/L', '6 mmol/L'], ans: 'b', exp: 'Sepsis-3.' },
    { stem: 'Antibiotic timing for possible septic shock:', opts: ['Within 1 hour', 'Within 3 hours', 'After cultures result', 'Within 6 hours'], ans: 'a', exp: 'SSC 2021.' },
    { stem: 'Second vasopressor usually added in septic shock:', opts: ['Phenylephrine', 'Vasopressin', 'Dopamine', 'Milrinone'], ans: 'b', exp: 'Catecholamine-sparing.' },
    { stem: 'ANDROMEDA-SHOCK compared lactate-guided resuscitation with:', opts: ['Echo-guided', 'Capillary refill time-guided', 'CVP-guided', 'ScvO₂-guided'], ans: 'b', exp: 'Peripheral perfusion.' },
    { stem: 'Hydrocortisone is suggested in septic shock when:', opts: ['Every patient on admission', 'Ongoing vasopressor requirement', 'Only if cortisol is low', 'Never'], ans: 'b', exp: 'No cosyntropin test needed.' }
  ] },
  links: '<a href="../id/physiology.html#pf-sepsis">infectious disease: sepsis pathophysiology</a> · <a href="../pharm/anatomy.html#anat-abx-tox">pharmacology: antimicrobial toxicity</a>',
  sources: [REF.singer, REF.evans, REF.andromeda, REF.vasst]
});

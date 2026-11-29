// Pulmonary physiology, part C: pulmonary circulation, ventilator mechanics, heart–lung interactions, pleural fluid.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, poly, text, line, path, g, box, axes, r1 } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { REF as CREF } from '../cardio/refs.mjs';

// ======================= 7. Pulmonary circulation =======================
function circFig() {
  let s = '';
  s += `<path d="M150 50 C90 60 60 140 60 230 C60 300 80 340 140 350 L230 350 C260 340 270 300 270 230 C270 140 240 60 200 50 Z" class="lum"/>`;
  const band = (n, y0, y1, lbl, rel) => g({ 'data-s': '2' }, `<rect x="60" y="${y0}" width="210" height="${y1 - y0}" style="fill:var(--blue)" fill-opacity="${0.05 + n * 0.05}"/>` + text(165, (y0 + y1) / 2 - 4, lbl, 'sl') + text(165, (y0 + y1) / 2 + 12, rel, 'ss'));
  s += band(1, 50, 130, 'Zone 1 (apex)', 'PA > Pa > Pv: no flow') + band(2, 130, 240, 'Zone 2', 'Pa > PA > Pv: waterfall') + band(3, 240, 350, 'Zone 3 (base)', 'Pa > Pv > PA: continuous flow');
  s += g({ 'data-s': '1' }, box(30, 362, 270, 30, 'mPAP ≈ 14 mmHg · PVR < 2 WU', 'box', 'sl'));
  s += g({ 'data-ov': 'ppv hypov' }, `<rect x="60" y="50" width="210" height="150" class="ovfill"/>` + text(165, 216, 'Zone 1 enlarges: dead space ↑', 'sl acid'));
  // PVR vs lung volume
  const fx = scale(0, 100, 360, 610), fy = scale(0, 100, 330, 60);
  s += axes({ x0: 360, x1: 610, y0: 60, y1: 330, fx, fy, xl: 'Lung volume (RV → TLC)', yl: 'PVR' });
  s += text(fx(8), 346, 'RV', 'ss') + text(fx(45), 346, 'FRC', 'ss') + text(fx(96), 346, 'TLC', 'ss');
  const U = smooth([[8, 92], [20, 60], [35, 36], [45, 30], [60, 36], [75, 52], [90, 80], [96, 94]].map(([x, y]) => [fx(x), fy(y)]), 0.4);
  s += g({ 'data-s': '3' }, path(U, 'ln art', ' stroke-width="3"') + text(fx(14), fy(96), 'extra-alveolar vessels', 'ss', 'start') + text(fx(14), fy(96) + 13, 'narrow at low volume', 'ss', 'start') + text(fx(94), fy(64), 'alveolar vessels', 'ss', 'end') + text(fx(94), fy(64) + 13, 'compressed at high volume', 'ss', 'end') + `<circle cx="${fx(45)}" cy="${fy(30)}" r="5" class="art"/>` + text(fx(45), fy(30) + 20, 'lowest at FRC', 'sl art'));
  s += path(U, 'ln art', ' stroke-width="1.6" opacity=".45"');
  s += g({ 'data-s': '4' }, box(360, 354, 250, 40, ['Low alveolar PO₂ → local', 'vasoconstriction (HPV)'], 'box', 'sl'));
  s += g({ 'data-ov': 'hpvloss' }, box(360, 354, 250, 40, ['HPV blunted: perfusion of', 'unventilated units → shunt'], 'ovfill', 'sl acid'));
  s += g({ 'data-ov': 'alt' }, box(360, 354, 250, 40, ['Global HPV → pulmonary', 'hypertension, RV strain'], 'ovfill', 'sl acid'));
  s += g({ 'data-ov': 'pe' }, box(360, 354, 250, 40, ['Clot obstructs flow → dead', 'space, ↑ PVR, RV failure'], 'ovfill', 'sl acid'));
  return pfig({
    id: 'pf-circ', title: 'Pulmonary circulation: West zones, PVR and hypoxic vasoconstriction', tag: 'Stepwise · overlays', w: 640, h: 400,
    label: 'Pulmonary circulation and pulmonary vascular resistance', desc: 'Left: a lung divided into West zones 1 to 3 by the relation of alveolar, arterial and venous pressures. Right: pulmonary vascular resistance against lung volume, lowest at functional residual capacity, and hypoxic pulmonary vasoconstriction, with overlays for positive-pressure ventilation, hypovolemia, loss of hypoxic vasoconstriction, altitude and pulmonary embolism.',
    svg: s,
    steps: [
      ['A low-pressure, high-flow bed', 'The lungs take the whole cardiac output at a mean pressure of about 14 mmHg. PVR is low and falls further with exercise by recruitment and distension of capillaries.'],
      ['West zones', 'Gravity makes arterial and venous pressures higher at the base. Where alveolar pressure exceeds arterial pressure (zone 1) there is no flow; in zone 2 flow depends on arterial minus alveolar pressure; in zone 3 flow is continuous. A PA catheter tip should sit in zone 3 for a valid wedge.'],
      ['PVR and lung volume', 'Extra-alveolar vessels are pulled open by lung expansion; alveolar capillaries are squeezed by distended alveoli. PVR is therefore lowest near FRC and rises at both extremes (atelectasis and overdistension).'],
      ['Hypoxic pulmonary vasoconstriction', 'Low alveolar PO₂ constricts the local arterioles, diverting blood toward better-ventilated units. It is the main defense of V/Q matching; it also explains pulmonary hypertension at altitude and in chronic hypoxemia.']
    ],
    overlays: [
      ['ppv', 'Positive-pressure ventilation', 'Raised alveolar pressure (high PEEP or tidal volume) converts zone 3 to zone 2 and zone 2 to zone 1: more dead space and higher RV afterload.'],
      ['hypov', 'Hypovolemia', 'Low pulmonary vascular pressures let alveolar pressure dominate: zone 1 enlarges, especially with positive pressure.'],
      ['hpvloss', 'Loss of HPV', 'Sepsis, liver disease (hepatopulmonary syndrome), and vasodilators such as nitroprusside or dihydropyridines blunt HPV, worsening shunt and hypoxemia.'],
      ['alt', 'Altitude / chronic hypoxemia', 'Global alveolar hypoxia constricts the whole bed: pulmonary hypertension (high-altitude pulmonary edema at the extreme; cor pulmonale in COPD and OHS). Supplemental O₂ is a pulmonary vasodilator.'],
      ['pe', 'Pulmonary embolism', 'Mechanical obstruction plus vasoconstrictor mediators raise PVR acutely; a previously normal RV fails at mean pressures far below chronic PH. Unperfused units become dead space.']
    ],
    cap: '<b>Overview.</b> Pulmonary blood flow depends on gravity, alveolar pressure, lung volume and local O₂. Step through, then overlay ventilation, volume and disease effects.'
  });
}

// ======================= 8. Ventilator waveforms =======================
function ventFig() {
  const fx = scale(0, 6, 70, 620), fp = scale(0, 50, 190, 40), ff = scale(-60, 60, 370, 240);
  let s = axes({ x0: 70, x1: 620, y0: 40, y1: 190, yt: [0, 10, 20, 30, 40, 50], fy: fp, yl: 'Paw (cmH₂O)' }) + line(70, ff(0), 620, ff(0), ' style="stroke:var(--c-mut)"') + line(70, 240, 70, 370, ' style="stroke:var(--c-mut)"') + text(36, 305, 'Flow', 'ss', 'middle', ' transform="rotate(-90 36 305)"') + text(345, 390, 'Time (s) · volume control, constant flow, inspiratory pause', 'ss');
  const breath = (t0, { peep = 5, peak = 30, plat = 22, autoT = 0 }) => {
    const ins = [[t0, peep], [t0 + 0.02, peep + (peak - plat) + 1], [t0 + 1, peak], [t0 + 1.05, plat], [t0 + 1.4, plat], [t0 + 1.5, peep + 6 + autoT], [t0 + 2, peep + 1 + autoT], [t0 + 3, peep + autoT]];
    return poly(ins.map(([t, p]) => [fx(t), fp(p)]));
  };
  const flow = (t0, { auto = false } = {}) => {
    const pts = [[t0, 0], [t0, 50], [t0 + 1, 50], [t0 + 1, 0], [t0 + 1.4, 0], [t0 + 1.4, -55]];
    const end = auto ? -12 : 0;
    for (let i = 1; i <= 12; i++) { const t = t0 + 1.4 + i * 0.13; pts.push([t, end + (-55 - end) * Math.exp(-i / (auto ? 4.5 : 3))]); }
    pts.push([t0 + 3, auto ? end : 0]);
    return poly(pts.map(([t, f]) => [fx(t), ff(f)]));
  };
  const N = { peep: 5, peak: 30, plat: 22 };
  s += g({ 'data-s': '1' }, path(flow(0) + ' ' + flow(3).replace('M', 'L'), 'ln base', ' stroke-width="2.6"') + text(fx(0.5), ff(50) - 6, 'constant inspiratory flow', 'sl base'));
  s += path(flow(0) + ' ' + flow(3).replace('M', 'L'), 'ln base', ' stroke-width="1.4" opacity=".4"');
  s += g({ 'data-ovhide': 'res comp' }, path(breath(0, N) + ' ' + breath(3, N).replace('M', 'L'), 'ln', ' style="stroke:var(--c-ink)" stroke-width="2.6"'));
  s += g({ 'data-s': '2', 'data-ovhide': 'res comp' }, `<circle cx="${fx(1)}" cy="${fp(30)}" r="5" class="art"/>` + text(fx(1) + 8, fp(30) - 8, 'Peak (resistance + elastic + PEEP)', 'sl art', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': 'res comp' }, `<circle cx="${fx(1.2)}" cy="${fp(22)}" r="5" class="horm"/>` + text(fx(1.5), fp(22) - 8, 'Plateau (elastic + PEEP)', 'sl horm', 'start'));
  s += g({ 'data-s': '4', 'data-ovhide': 'res comp' }, line(fx(2.5), fp(22), fx(2.5), fp(5), ' style="stroke:var(--c-acid)" stroke-width="2"') + text(fx(2.6), fp(14), 'Driving pressure = Pplat − PEEP', 'sl acid', 'start') + text(fx(2.6), fp(14) + 14, '(17 cmH₂O here)', 'ss', 'start'));
  s += g({ 'data-s': '5' }, text(fx(4.9), ff(-30), 'expiratory flow returns to zero', 'sl base') + text(fx(4.9), ff(-30) + 14, 'before the next breath', 'ss'));
  s += text(fx(0.05), fp(5) + 14, 'PEEP 5', 'ss', 'start');
  const pov = (k, o, lbl) => g({ 'data-ov': k }, path(breath(0, o) + ' ' + breath(3, o).replace('M', 'L'), 'ln acid', ' stroke-width="2.8"') + text(fx(3), 30, lbl, 'sl acid'));
  s += pov('res', { peep: 5, peak: 42, plat: 22 }, 'High resistance: peak ↑, plateau unchanged (gap widens)');
  s += pov('comp', { peep: 5, peak: 42, plat: 34 }, 'Low compliance: peak and plateau both ↑');
  s += g({ 'data-ov': 'auto' }, path(flow(0, { auto: true }) + ' ' + flow(3, { auto: true }).replace('M', 'L'), 'ln acid', ' stroke-width="2.6"') + text(fx(2.95), ff(-12) + 18, 'flow ≠ 0 at end-expiration', 'sl acid', 'end') + text(fx(4.5), 30, 'Expiratory hold: total PEEP > set PEEP (auto-PEEP)', 'sl acid'));
  return pfig({
    id: 'pf-vent', title: 'Ventilator waveforms: peak, plateau, driving pressure and auto-PEEP', tag: 'Stepwise · resistance, compliance & auto-PEEP overlays', w: 640, h: 400,
    label: 'Ventilator pressure and flow waveforms', desc: 'Airway pressure and flow against time for two volume-control breaths with constant inspiratory flow and an inspiratory pause, marking peak and plateau pressure, PEEP and driving pressure, with overlays for high airway resistance, low compliance and auto-PEEP.',
    svg: s,
    steps: [
      ['Constant flow', 'In volume control the ventilator delivers a set tidal volume with a square flow pattern; pressure is the dependent variable that reports the patient’s mechanics.'],
      ['Peak pressure', 'Peak = PEEP + elastic pressure (VT/compliance) + resistive pressure (flow × resistance). It reflects both airways and lung/chest wall stiffness.'],
      ['Plateau pressure', 'An inspiratory pause stops flow, so the resistive component disappears: plateau = PEEP + VT/compliance. It estimates alveolar pressure; keep it at or below about 30 cmH₂O in ARDS.'],
      ['Driving pressure', 'Plateau − PEEP = VT / compliance: tidal volume scaled to the functional lung size. It was the ventilator variable most strongly associated with survival in ARDS trial data.'],
      ['Expiration and auto-PEEP', 'Expiration is passive; flow should return to zero before the next breath. If it does not (high minute ventilation, short expiratory time, obstruction), gas is trapped and an expiratory hold measures intrinsic PEEP.']
    ],
    overlays: [
      ['res', 'High airway resistance', 'Bronchospasm, secretions, a kinked or narrow tube, patient biting: the peak–plateau gap widens while plateau stays the same. Suction, bronchodilate, check the tube.'],
      ['comp', 'Low compliance', 'ARDS, pulmonary edema, pneumothorax, mainstem intubation, abdominal compartment syndrome, chest wall rigidity: peak and plateau rise together. Look for a pneumothorax and tube position first.'],
      ['auto', 'Auto-PEEP (dynamic hyperinflation)', 'Expiratory flow has not reached zero when the next breath starts. Causes hypotension (reduced venous return), barotrauma and missed triggering. Reduce rate and tidal volume, shorten inspiration, treat bronchospasm; in crisis, disconnect briefly to let the chest empty.']
    ],
    cap: '<b>Overview.</b> In volume control, the pressure waveform tells you about the patient. Step through the breath, then overlay a resistance, compliance or air-trapping problem.'
  });
}

// ======================= 9. Heart–lung interactions =======================
function hliFig() {
  const fx = scale(0, 8, 70, 620), fy = scale(40, 140, 330, 190);
  const wave = (mod, base = 1) => {
    const pts = []; const hr = 1.25; // beats per second (75/min)
    for (let t = 0; t <= 8; t += 0.02) {
      const ph = (t * hr) % 1, resp = Math.sin(2 * Math.PI * t / 4); // 15 breaths/min
      const amp = 40 * (1 + mod * resp) * base;
      const p = 80 + (ph < 0.15 ? amp * ph / 0.15 : ph < 0.4 ? amp * (1 - 0.5 * (ph - 0.15) / 0.25) : amp * 0.5 * Math.exp(-(ph - 0.4) * 4));
      pts.push([fx(t), fy(Math.min(140, p))]);
    }
    return poly(pts);
  };
  let s = axes({ x0: 70, x1: 620, y0: 190, y1: 330, yt: [40, 80, 120], fy, yl: 'Arterial (mmHg)' }) + text(345, 350, 'Time (s) · two ventilator breaths', 'ss');
  [0, 4].forEach(t0 => { s += `<rect x="${fx(t0)}" y="186" width="${fx(t0 + 2) - fx(t0)}" height="148" style="fill:var(--blue)" fill-opacity=".07"/>` + text(fx(t0 + 1), 202, 'inspiration', 'ss'); });
  s += g({ 'data-ovhide': 'hypov rv' }, path(wave(0.06), 'ln art', ' stroke-width="2"'));
  s += g({ 'data-s': '1' }, box(30, 30, 280, 74, ['Spontaneous inspiration: ITP ↓', '→ venous return ↑ (RV fills)', '→ LV afterload ↑ (transmural)'], 'box', 'ss'));
  s += g({ 'data-s': '2' }, box(330, 30, 280, 74, ['Positive-pressure inspiration: ITP ↑', '→ venous return ↓, RV afterload ↑', '→ LV afterload ↓'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, text(345, 130, 'Pulse pressure variation = (PPmax − PPmin) / mean PP', 'sl') + text(345, 148, '≥ about 13% predicted fluid responsiveness (sedated, controlled ventilation, sinus rhythm)', 'ss'));
  s += g({ 'data-s': '4', 'data-ovhide': 'hypov rv lv tamp' }, text(345, 172, 'Unreliable with spontaneous breaths, arrhythmia, low tidal volume, open chest, RV failure', 'ss acid'));
  s += g({ 'data-ov': 'hypov' }, path(wave(0.32), 'ln acid', ' stroke-width="2.4"') + text(345, 176, 'Large swings: preload-responsive', 'sl acid'));
  s += g({ 'data-ov': 'rv' }, path(wave(0.25, 0.8), 'ln acid', ' stroke-width="2.4"') + text(345, 176, 'Swings from RV afterload, not preload ("false positive")', 'sl acid'));
  s += g({ 'data-ov': 'lv' }, text(345, 176, 'Failing LV: PPV lowers LV afterload and preload, often improving output', 'sl acid'));
  s += g({ 'data-ov': 'tamp' }, text(345, 176, 'Spontaneous breathing in tamponade: pulsus paradoxus > 10 mmHg', 'sl acid'));
  return pfig({
    id: 'pf-hli', title: 'Heart–lung interactions and pulse pressure variation', tag: 'Stepwise · overlays', w: 640, h: 360,
    label: 'Heart–lung interactions with arterial pressure tracing', desc: 'Summary boxes of how spontaneous and positive-pressure breaths change venous return and ventricular afterload, above an arterial pressure tracing across two ventilator breaths showing pulse pressure variation, with overlays for hypovolemia, right ventricular failure, left ventricular failure and tamponade.',
    svg: s,
    steps: [
      ['Spontaneous breathing', 'Negative intrathoracic pressure pulls venous blood into the chest (more RV filling) but increases the transmural pressure the LV must generate (higher LV afterload). Vigorous efforts in pulmonary edema or airway obstruction worsen LV afterload.'],
      ['Positive-pressure breathing', 'Raised intrathoracic pressure reduces venous return and raises RV afterload (alveolar pressure compresses vessels) but lowers LV afterload. Good for a failing LV; bad for a hypovolemic patient or a failing RV.'],
      ['Pulse pressure variation', 'In a preload-dependent patient, the cyclic fall in venous return during positive-pressure breaths produces a cyclic fall in stroke volume and pulse pressure. A variation above about 13% predicted fluid responsiveness in septic patients on controlled ventilation.'],
      ['When it misleads', 'The test assumes controlled ventilation with adequate tidal volumes and a regular rhythm. Spontaneous breathing, arrhythmia, low tidal volume ventilation, an open chest and RV failure all degrade it.']
    ],
    overlays: [
      ['hypov', 'Hypovolemia', 'Large respiratory swings in pulse pressure: the patient is on the steep part of the Starling curve. Intubation and PPV can unmask profound hypotension.'],
      ['rv', 'RV failure', 'Positive pressure raises RV afterload; pulse pressure varies because the RV cannot cope, not because the patient needs volume. Fluid can worsen RV dilation.'],
      ['lv', 'LV failure', 'PPV and CPAP lower LV afterload and preload: oxygenation and output often improve in cardiogenic pulmonary edema.'],
      ['tamp', 'Tamponade (spontaneous breathing)', 'Inspiration fills the RV at the expense of the LV inside a fixed pericardium: systolic BP falls more than 10 mmHg (pulsus paradoxus).']
    ],
    cap: '<b>Overview.</b> Each breath changes intrathoracic pressure, which changes venous return and ventricular afterload. Step through, then overlay a clinical state.'
  });
}

// ======================= 10. Pleural fluid =======================
function pleuraFig() {
  const P = 'fp';
  const arr = (x1, y1, x2, y2, cls = 'k') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln${cls === 'k' ? '' : ' ' + cls}" style="${cls === 'k' ? 'stroke:var(--arrow)' : ''}" marker-end="url(#${P}-${cls})"/>`;
  let s = '';
  s += `<rect x="30" y="40" width="580" height="70" rx="8" class="tis"/>` + text(320, 62, 'Chest wall: parietal pleura with systemic capillaries', 'sl');
  s += `<rect x="30" y="110" width="580" height="60" style="fill:var(--c-lum)"/>` + text(320, 146, 'Pleural space', 'ss');
  s += `<rect x="30" y="170" width="580" height="130" rx="8" class="lum"/>` + text(320, 260, 'Lung: visceral pleura (pulmonary/bronchial circulation)', 'sl');
  s += g({ 'data-s': '1' }, [120, 220, 320].map(x => `<circle cx="${x}" cy="88" r="10" class="art" fill-opacity=".6"/>` + arr(x, 100, x, 134, 'art')).join('') + text(220, 30, 'Filtration from parietal systemic capillaries', 'sl art'));
  s += g({ 'data-s': '2' }, [460, 540].map(x => `<rect x="${x - 14}" y="78" width="28" height="22" rx="6" class="horm" fill-opacity=".5"/>` + arr(x, 150, x, 104, 'horm')).join('') + text(500, 30, 'Absorbed via stomata → lymphatics', 'sl horm'));
  s += g({ 'data-s': '3' }, box(140, 310, 360, 40, ['Net: a thin film of fluid; lymphatic capacity', 'is large, so effusions need high entry or blocked exit'], 'box', 'ss'));
  s += g({ 'data-s': '4' }, box(60, 356, 520, 38, 'Light: exudate if protein ratio > 0.5, LDH ratio > 0.6, or LDH > ⅔ ULN serum', 'box', 'sl'));
  const ov = (k, l1, l2, cls) => g({ 'data-ov': k }, `<rect x="60" y="184" width="520" height="52" class="ovfill"/>` + text(320, 205, l1, 'sl acid') + text(320, 223, l2, 'ss'));
  s += ov('hf', 'Heart failure: ↑ hydrostatic pressure (mostly via the lung)', 'Transudate; usually bilateral, right ≥ left');
  s += ov('alb', 'Hypoalbuminemia / nephrotic: ↓ oncotic pressure', 'Transudate');
  s += ov('exud', 'Pneumonia, malignancy, TB, PE: ↑ capillary permeability', 'Exudate (high protein and LDH)');
  s += ov('lymph', 'Lymphatic obstruction: malignancy, chylothorax', 'Exudate or chylous (high triglycerides)');
  s += ov('hep', 'Hepatic hydrothorax: ascites crosses diaphragmatic defects', 'Transudate, usually right-sided, sometimes without visible ascites');
  return pfig({
    id: 'pf-pleura', prefix: 'fp', title: 'Pleural fluid formation and Light’s criteria', tag: 'Stepwise · mechanism overlays', w: 640, h: 400,
    label: 'Pleural fluid formation and absorption', desc: 'Cross-section of chest wall, pleural space and lung showing filtration from parietal systemic capillaries and absorption through lymphatic stomata, with overlays for heart failure, hypoalbuminemia, increased permeability, lymphatic obstruction and hepatic hydrothorax.',
    svg: s,
    steps: [
      ['Formation', 'Pleural fluid is filtered mainly from systemic capillaries in the parietal pleura, following Starling forces (hydrostatic minus oncotic pressure).'],
      ['Absorption', 'Fluid leaves through stomata in the parietal pleura into lymphatics (diaphragmatic and mediastinal surfaces), which can increase their flow many-fold.'],
      ['Balance', 'Because lymphatic reserve is large, an effusion means either a large increase in entry (HF, permeability) or impaired exit (lymphatic block), usually both.'],
      ['Transudate vs exudate', "Light's criteria classify fluid as exudate if any of: pleural/serum protein > 0.5, pleural/serum LDH > 0.6, pleural LDH > two-thirds of the upper limit of normal serum LDH. They are sensitive for exudates and can mislabel diuresed HF effusions."]
    ],
    overlays: [
      ['hf', 'Heart failure', 'Raised pulmonary and systemic venous pressure: transudate, typically bilateral. Diuresis concentrates protein, so a treated HF effusion may meet exudative criteria (serum–pleural albumin gradient > 1.2 g/dL or NT-proBNP help).'],
      ['alb', 'Low oncotic pressure', 'Nephrotic syndrome, severe hypoalbuminemia: transudates.'],
      ['exud', 'Increased permeability', 'Parapneumonic effusion and empyema (check pH and glucose; drain if pH < 7.2 or pus), malignancy, TB, PE.'],
      ['lymph', 'Lymphatic obstruction', 'Malignant infiltration of mediastinal nodes or thoracic duct injury (chylothorax: triglycerides > 110 mg/dL).'],
      ['hep', 'Hepatic hydrothorax', 'Ascitic fluid moves through small diaphragmatic defects (negative intrathoracic pressure pulls it up). Chest tubes are avoided where possible because of large protein and fluid losses; treat the portal hypertension (TIPS, transplant).']
    ],
    cap: '<b>Overview.</b> Pleural fluid comes in from the parietal pleura and leaves through lymphatics. Step through the balance and Light’s criteria, then overlay a mechanism.'
  });
}

export const circ = () => section({
  id: 'pulm-circ', label: 'Section 7', title: 'Pulmonary circulation, West zones and hypoxic vasoconstriction',
  t30: [
    'Low-pressure, high-flow circuit: mPAP ≈ 14 mmHg; > 20 mmHg defines pulmonary hypertension.',
    'West zones: alveolar pressure vs arterial and venous pressure; PEEP and hypovolemia expand zone 1.',
    'PVR is lowest at FRC and rises with atelectasis and overdistension.',
    'Hypoxic vasoconstriction protects V/Q matching; sepsis and vasodilators blunt it.',
    'An unprepared RV fails at modest pressures in acute PE.'
  ],
  body: '<div class="grid2">' + card('Pulmonary hypertension groups (hemodynamic)', table(['Type', 'mPAP', 'PCWP', 'PVR', 'Examples'], [['Precapillary', '> 20', '≤ 15', '> 2 WU', 'PAH (group 1), lung disease/hypoxia (3), CTEPH (4)'], ['Isolated postcapillary', '> 20', '> 15', '≤ 2 WU', 'Left heart disease (group 2)'], ['Combined pre- and postcapillary', '> 20', '> 15', '> 2 WU', 'Long-standing left heart disease']])) +
    card('Clinical levers on PVR', ul(['Raise: hypoxia, acidosis, hypercapnia, high PEEP/overdistension, atelectasis, sympathetic surges', 'Lower: oxygen, correcting acidosis, optimal PEEP near FRC, inhaled NO or prostacyclin (selective)', 'Avoid hypotension in RV failure: RV perfusion depends on systemic pressure'])) + '</div>',
  figs: [circFig()],
  wrong: [
    ['Low PVR', 'Pulmonary arterial hypertension', 'Vascular remodeling', 'Exertional dyspnea, syncope, RV failure', 'Right heart cath defines it; vasoreactivity testing in idiopathic PAH'],
    ['Patent vessels', 'Acute PE', 'Obstruction + vasoconstriction', 'Tachycardia, hypoxemia, RV strain', 'RV dysfunction and troponin stratify risk'],
    ['HPV intact', 'Hepatopulmonary syndrome', 'Intrapulmonary vasodilation', 'Platypnea–orthodeoxia, clubbing', 'Bubble echo with late left-sided bubbles'],
    ['Normoxia', 'Chronic hypoxic lung disease', 'Sustained HPV, remodeling', 'Cor pulmonale', 'Long-term O₂ improves survival in severe resting hypoxemia']
  ],
  boxes: {
    pearl: ['A PA catheter wedge is valid only in zone 3; high PEEP can make it read alveolar pressure.'],
    pit: ['Giving large fluid boluses to a failing RV can worsen septal shift and lower LV output.'],
    hy: ['In acute RV failure: correct hypoxemia and acidosis, avoid high PEEP and hypotension, and use pulmonary vasodilators or RV support when needed.']
  },
  case: { title: 'Hypoxemia after starting a vasodilator', stem: 'A patient with COPD and pneumonia is started on IV nicardipine for hypertension. SpO₂ falls from 92% to 85% on the same O₂.', qa: [
    ['What happened?', 'Systemic vasodilators blunt hypoxic pulmonary vasoconstriction, increasing perfusion of poorly ventilated units (more shunt and low V/Q).'],
    ['What helps?', 'Lower the vasodilator or choose another agent, raise FiO₂ cautiously, and improve ventilation of affected units.']
  ] },
  quiz: { title: 'Pulmonary circulation quiz', qs: [
    { stem: 'Pulmonary vascular resistance is lowest at:', opts: ['Residual volume', 'Functional residual capacity', 'Total lung capacity', 'Any volume equally'], ans: 'b', exp: 'Extra-alveolar and alveolar vessel effects balance near FRC.' },
    { stem: 'Hypoxic pulmonary vasoconstriction is blunted by:', opts: ['Hypoxia', 'Sepsis and systemic vasodilators', 'Hypercapnia', 'Acidosis'], ans: 'b', exp: 'Inflammatory mediators and vasodilators impair HPV, worsening V/Q.' },
    { stem: 'In West zone 1:', opts: ['Pa > Pv > PA', 'PA > Pa > Pv', 'Pa > PA > Pv', 'Pv > Pa'], ans: 'b', exp: 'Alveolar pressure exceeds arterial pressure: no flow.' },
    { stem: 'mPAP 35, PCWP 22, PVR 1.5 WU indicates:', opts: ['Precapillary PH', 'Isolated postcapillary PH', 'Combined PH', 'Normal'], ans: 'b', exp: 'High wedge with normal PVR: passive pulmonary venous hypertension from left heart disease.' },
    { stem: 'Why does a previously normal RV fail in massive PE at a mean PA pressure that a PAH patient tolerates?', opts: ['The RV is thin-walled and cannot acutely generate high pressure', 'PE lowers SVR', 'PE causes LV failure first', 'The RV is ischemic only in PAH'], ans: 'a', exp: 'Chronic PAH allows RV hypertrophy; the unconditioned RV dilates and fails acutely.' }
  ] },
  sources: [CREF.humbert, TEXTS.west]
});

export const vent = () => section({
  id: 'pulm-vent', label: 'Section 8', title: 'Ventilator mechanics: peak, plateau, driving pressure, auto-PEEP',
  t30: [
    'Peak − plateau gap = resistance; plateau − PEEP = elastic (driving pressure).',
    'High peak, normal plateau → airways/tube. High peak and plateau → lung, pleura, chest wall or tube position.',
    'ARDS: VT 6 mL/kg predicted body weight, plateau ≤ 30 cmH₂O.',
    'Lower driving pressure was associated with survival in ARDS.',
    'Auto-PEEP: expiratory flow not reaching zero; causes hypotension and missed triggering.'
  ],
  body: '<div class="grid2">' + card('Troubleshooting high pressures', table(['Finding', 'Think of', 'Do'], [['Peak ↑, plateau normal', 'Bronchospasm, secretions, kinked or bitten tube, small ETT', 'Suction, bronchodilator, bite block, check tube'], ['Peak ↑, plateau ↑', 'Pneumothorax, mainstem intubation, atelectasis, edema, ARDS, abdominal distension', 'Exam, CXR/ultrasound, check tube depth'], ['Sudden hypotension, high pressures', 'Tension pneumothorax, auto-PEEP', 'Disconnect briefly, decompress, chest imaging']])) +
    card('Formulas', '<div class="formula">Compliance (static) = VT / (Pplat − PEEP)<br>Driving pressure = Pplat − PEEP<br>Resistance ≈ (Ppeak − Pplat) / inspiratory flow<br>Predicted body weight (men) = 50 + 0.91 × (height cm − 152.4)<br>Predicted body weight (women) = 45.5 + 0.91 × (height cm − 152.4)</div>') + '</div>',
  figs: [ventFig()],
  wrong: [
    ['Low tidal stretch', 'Ventilator-induced lung injury', 'Volutrauma, barotrauma, atelectrauma', 'Worsening ARDS, pneumothorax', 'Use predicted (not actual) body weight for VT'],
    ['Complete exhalation', 'Auto-PEEP in asthma/COPD', 'Short expiratory time, high resistance', 'Hypotension, rising plateau', 'Lower rate and VT; accept hypercapnia'],
    ['Tube above carina', 'Right mainstem intubation', 'One-lung ventilation', 'High pressures, left-sided silence', 'Withdraw tube to 3–5 cm above the carina'],
    ['Pleural space empty', 'Tension pneumothorax', 'Air under pressure', 'High pressures, hypotension, absent breath sounds', 'Immediate decompression']
  ],
  boxes: {
    pearl: ['An inspiratory hold gives plateau pressure; an expiratory hold gives total PEEP (set + auto).'],
    pit: ['Setting tidal volume by actual weight in an obese patient grossly overstretches the lungs.'],
    hy: ['For a sudden desaturation on the ventilator, use DOPE: Displacement, Obstruction, Pneumothorax, Equipment (and breath stacking).']
  },
  case: { title: 'Hypotension after intubation in asthma', stem: 'A 25-year-old intubated for status asthmaticus becomes hypotensive (70/40) a few minutes after being bagged rapidly. Peak pressure 55, plateau 32 cmH₂O.', qa: [
    ['What is happening?', 'Dynamic hyperinflation (auto-PEEP): trapped gas raises intrathoracic pressure, reducing venous return.'],
    ['Immediate step?', 'Briefly disconnect the circuit to let the lungs empty, then ventilate with a low rate, low VT and long expiratory time; exclude pneumothorax.']
  ] },
  quiz: { title: 'Ventilator quiz', qs: [
    { stem: 'Peak pressure rises from 28 to 45 cmH₂O while plateau stays at 22. The most likely cause is:', opts: ['Pneumothorax', 'Mucus plugging of the tube or bronchospasm', 'ARDS worsening', 'Right mainstem intubation'], ans: 'b', exp: 'A wider peak–plateau gap means more resistance.' },
    { stem: 'Driving pressure equals:', opts: ['Peak − PEEP', 'Plateau − PEEP', 'Peak − plateau', 'Plateau − auto-PEEP'], ans: 'b', exp: 'It equals VT divided by respiratory system compliance.' },
    { stem: 'The ARDSNet trial lowered mortality with tidal volumes of:', opts: ['4 mL/kg actual weight', '6 mL/kg predicted body weight', '10 mL/kg predicted body weight', '12 mL/kg actual weight'], ans: 'b', exp: '6 mL/kg PBW with plateau ≤ 30 cmH₂O vs 12 mL/kg.' },
    { stem: 'Auto-PEEP is best detected by:', opts: ['An inspiratory hold', 'Expiratory flow not returning to zero / an expiratory hold', 'High FiO₂', 'Low peak pressure'], ans: 'b', exp: 'Persistent end-expiratory flow indicates trapped gas; an expiratory hold quantifies it.' },
    { stem: 'Peak and plateau pressures both rise suddenly with unilateral absent breath sounds and hypotension. Next step:', opts: ['Increase PEEP', 'Needle or finger decompression for tension pneumothorax', 'Bronchodilator', 'Increase sedation'], ans: 'b', exp: 'Tension pneumothorax is a clinical diagnosis requiring immediate decompression.' }
  ] },
  sources: [REF.ardsnet, REF.amato, REF.matthay]
});

export const hli = () => section({
  id: 'pulm-hli', label: 'Section 9', title: 'Heart–lung interactions',
  t30: [
    'Positive pressure: ↓ venous return, ↑ RV afterload, ↓ LV afterload.',
    'Spontaneous effort: ↑ venous return, ↑ LV afterload (negative pleural pressure).',
    'PPV helps the failing LV and harms the hypovolemic patient and the failing RV.',
    'Pulse pressure variation ≥ about 13% predicts fluid responsiveness only under strict conditions.',
    'Intubation is a hemodynamic event: prepare volume and vasopressors.'
  ],
  body: '<div class="grid2">' + card('Who gets hypotensive with PPV?', ul(['Hypovolemic or vasodilated patients (sepsis, bleeding)', 'RV failure or massive PE (higher RV afterload)', 'Tamponade', 'Severe obstruction with auto-PEEP', 'Patients who lose sympathetic tone with induction drugs'])) +
    card('Who benefits?', ul(['Cardiogenic pulmonary edema: CPAP/NIV lowers LV afterload and preload and improves oxygenation', 'Patients with high work of breathing whose muscles consume a large share of output'])) + '</div>',
  figs: [hliFig()],
  wrong: [
    ['Adequate preload', 'Post-intubation hypotension', 'Loss of venous return + sympathetic tone', 'Hypotension within minutes', 'Pre-load fluid if responsive, have vasopressor ready'],
    ['Normal LV afterload', 'Negative-pressure pulmonary edema', 'Huge negative pleural pressure against an obstructed airway', 'Pink frothy sputum after laryngospasm', 'Supportive; PEEP'],
    ['RV coupled to PVR', 'RV failure on the ventilator', 'High PEEP, hypoxia, acidosis', 'Rising CVP, falling output', 'Lower PEEP, correct gases, pulmonary vasodilators']
  ],
  boxes: {
    pearl: ['CPAP is a "vasodilator" for the LV: it lowers transmural pressure.'],
    pit: ['Using PPV in a spontaneously breathing patient or in AF: the numbers are not valid.'],
    hy: ['Before intubating a patient in shock, resuscitate first and have push-dose or infusion vasopressors ready.']
  },
  case: { title: 'Collapse at intubation', stem: 'A 66-year-old with septic shock (MAP 62 on norepinephrine) is intubated for hypoxemia. MAP falls to 40 after induction and PPV with PEEP 12.', qa: [
    ['Why?', 'Induction drugs remove sympathetic tone and positive pressure reduces venous return in a preload-dependent patient.'],
    ['Response?', 'Increase vasopressor, give fluid if preload responsive, lower PEEP temporarily, exclude tension pneumothorax.']
  ] },
  quiz: { title: 'Heart–lung quiz', qs: [
    { stem: 'Positive-pressure ventilation decreases:', opts: ['RV afterload', 'LV afterload', 'Intrathoracic pressure', 'Alveolar pressure'], ans: 'b', exp: 'Higher intrathoracic pressure lowers the transmural pressure the LV must generate.' },
    { stem: 'Pulse pressure variation is NOT valid in:', opts: ['Sedated sinus rhythm with VT 8 mL/kg', 'Atrial fibrillation', 'Controlled ventilation', 'Septic shock'], ans: 'b', exp: 'Beat-to-beat variability from the arrhythmia swamps the respiratory signal.' },
    { stem: 'CPAP improves cardiogenic pulmonary edema partly by:', opts: ['Raising LV afterload', 'Lowering LV afterload and preload', 'Increasing venous return', 'Increasing heart rate'], ans: 'b', exp: 'Positive intrathoracic pressure unloads the LV.' },
    { stem: 'A cutoff of about 13% in pulse pressure variation was derived in:', opts: ['Spontaneously breathing outpatients', 'Ventilated septic patients', 'Children', 'Patients with AF'], ans: 'b', exp: 'Michard and colleagues studied mechanically ventilated septic patients.' },
    { stem: 'Large inspiratory efforts against an obstructed upper airway can cause:', opts: ['Negative-pressure pulmonary edema', 'Pneumothorax only', 'Hypercalcemia', 'Bradycardia only'], ans: 'a', exp: 'Very negative pleural pressure increases LV afterload and capillary transmural pressure.' }
  ] },
  sources: [REF.michard, TEXTS.westp]
});

export const pleura = () => section({
  id: 'pulm-pleura', label: 'Section 10', title: 'Pleural fluid formation (Starling) and effusions',
  t30: [
    'Fluid enters from parietal systemic capillaries and exits via parietal lymphatics.',
    'Transudate = altered Starling pressures (HF, hypoalbuminemia, cirrhosis).',
    'Exudate = permeability or lymphatic problem (infection, cancer, PE, TB).',
    "Light's criteria: protein ratio > 0.5, LDH ratio > 0.6, LDH > ⅔ ULN.",
    'Complicated parapneumonic effusion (pH < 7.2, glucose low, pus) needs drainage.'
  ],
  body: '<div class="grid2">' + card('Effusion clues', table(['Test', 'Suggests'], [['pH < 7.2, low glucose', 'Complicated parapneumonic/empyema, RA, malignancy, TB, esophageal rupture'], ['Triglycerides > 110 mg/dL', 'Chylothorax'], ['Amylase high', 'Pancreatitis, esophageal rupture'], ['Hematocrit > 50% of blood', 'Hemothorax'], ['Lymphocytes, high ADA', 'TB'], ['Serum–pleural albumin gradient > 1.2', 'Transudate despite Light exudate (diuresed HF)']])) +
    card('Pleural pressure basics', ul(['Pleural pressure is negative at FRC (about −5 cmH₂O), more negative at the apex', 'Pneumothorax: lung recoils inward, chest wall springs outward', 'Re-expansion pulmonary edema can follow rapid drainage of a large, long-standing effusion'])) + '</div>',
  figs: [pleuraFig()],
  wrong: [
    ['Balanced Starling forces', 'HF effusion', 'High venous pressure', 'Bilateral transudate', 'Diuresis; tap if atypical (unilateral, fever, pain)'],
    ['Sterile pleural space', 'Empyema', 'Bacterial invasion', 'Fever, loculations, pH < 7.2', 'Drainage + antibiotics; intrapleural tPA/DNase for loculations'],
    ['Intact lymphatics', 'Malignant effusion', 'Lymphatic block + pleural metastasis', 'Recurrent exudate', 'IPC or pleurodesis for symptom control'],
    ['Intact diaphragm', 'Hepatic hydrothorax', 'Ascites tracking through defects', 'Right transudate in cirrhosis', 'Avoid chest tubes; TIPS or transplant']
  ],
  boxes: {
    pearl: ['A transudate that is unilateral, left-sided or painful deserves a search for another cause (PE, infection).'],
    pit: ["Diuresed HF effusions often meet Light's exudate criteria; check the serum–pleural albumin gradient."],
    hy: ['Use ultrasound for every thoracentesis: fewer pneumothoraces and finds loculations.']
  },
  case: { title: 'Fever and an effusion', stem: 'A 60-year-old with pneumonia has a moderate left effusion. Pleural pH 7.05, glucose 30 mg/dL, LDH 1400 U/L; Gram stain negative.', qa: [
    ['What is the physiology?', 'Bacterial and neutrophil metabolism consumes glucose and produces acid: a complicated parapneumonic effusion.'],
    ['Management?', 'Chest tube drainage with antibiotics; intrapleural fibrinolytic/DNase or surgery if loculated and failing to drain.']
  ] },
  quiz: { title: 'Pleural quiz', qs: [
    { stem: 'Pleural fluid normally enters the pleural space mainly from:', opts: ['Visceral pulmonary capillaries', 'Parietal systemic capillaries', 'Bronchial veins only', 'The peritoneum'], ans: 'b', exp: 'Parietal pleural capillaries are systemic, with higher hydrostatic pressure.' },
    { stem: "Which result meets Light's exudate criteria?", opts: ['Pleural/serum protein 0.4', 'Pleural/serum LDH 0.7', 'Pleural LDH 1/2 of serum ULN', 'Glucose 100 mg/dL'], ans: 'b', exp: 'LDH ratio > 0.6 is one of the three criteria.' },
    { stem: 'A right-sided transudative effusion in a cirrhotic patient without much ascites is most likely:', opts: ['Malignant', 'Hepatic hydrothorax', 'Empyema', 'Chylothorax'], ans: 'b', exp: 'Ascites crosses small diaphragmatic defects into the chest.' },
    { stem: 'Pleural fluid pH 7.0 with pneumonia means:', opts: ['Uncomplicated effusion', 'Complicated effusion needing drainage', 'Transudate', 'Lab error only'], ans: 'b', exp: 'pH < 7.2 predicts need for drainage.' },
    { stem: 'A diuresed HF patient has a borderline exudate by protein. Best next test:', opts: ['Repeat Light criteria', 'Serum–pleural albumin gradient (> 1.2 g/dL supports transudate)', 'Pleural biopsy', 'CT'], ans: 'b', exp: 'The albumin gradient corrects for diuretic concentration.' }
  ] },
  sources: [REF.light, REF.roberts, TEXTS.west]
});

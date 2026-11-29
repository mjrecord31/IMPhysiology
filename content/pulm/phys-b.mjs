// Pulmonary physiology, part B: mechanics & loops, PFT/DLCO patterns, control of breathing (+ sleep).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, poly, text, line, path, g, box, axes, r1 } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= 4. Mechanics =======================
function mechFig() {
  // left: static P–V curve of the respiratory system
  const px = scale(0, 40, 60, 300), pv = scale(0, 110, 330, 60);
  const sig = (a, b, c, d) => P => a + b / (1 + Math.exp(-(P - c) / d));
  const pvc = f => smooth(Array.from({ length: 41 }, (_, i) => [px(i), pv(Math.min(108, f(i)))]), 0.3);
  let s = axes({ x0: 60, x1: 300, y0: 60, y1: 330, xt: [0, 10, 20, 30, 40], yt: [0, 50, 100], fx: px, fy: pv, xl: 'Airway / distending pressure (cmH₂O)', yl: 'Volume (% TLC)' });
  s += text(180, 44, 'Static pressure–volume curve', 'sh');
  const NP = sig(10, 88, 16, 4.5);
  s += g({ 'data-s': '1' }, path(pvc(NP), 'ln base', ' stroke-width="3"') + text(px(18), pv(50), 'steep = compliant', 'sl base', 'start'));
  s += path(pvc(NP), 'ln base', ' stroke-width="1.6" opacity=".5"');
  s += g({ 'data-s': '2' }, `<rect x="${px(27)}" y="${pv(108)}" width="${px(40) - px(27)}" height="${pv(85) - pv(108)}" class="ovfill"/>` + text(px(33), pv(80), 'overdistension', 'ss') + `<rect x="${px(0)}" y="${pv(30)}" width="${px(9) - px(0)}" height="${pv(5) - pv(30)}" class="ovfill"/>` + text(px(4.5), pv(2), 'collapse', 'ss'));
  s += g({ 'data-ov': 'obstr' }, path(pvc(sig(22, 78, 10, 3.6)), 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(px(21), pv(32), 'Emphysema: high', 'ss acid', 'start') + text(px(21), pv(32) + 13, 'compliance, big TLC', 'ss acid', 'start'));
  s += g({ 'data-ov': 'restr' }, path(pvc(sig(8, 55, 20, 7)), 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(px(39), pv(72), 'Fibrosis: stiff, small', 'ss acid', 'end'));
  // right: flow–volume loop
  const vx = scale(0, 7, 600, 370), fy = scale(-8, 10, 340, 60); // volume axis: TLC on the left
  s += text(485, 44, 'Flow–volume loop', 'sh');
  s += line(370, fy(0), 610, fy(0), ' style="stroke:var(--c-mut)"') + line(vx(6.5), 60, vx(6.5), 340, ' style="stroke:var(--c-mut)" stroke-dasharray="2 4"');
  s += text(vx(6.5), 354, 'TLC', 'ss', 'middle') + text(600, 354, 'RV', 'ss', 'end') + text(485, 372, 'Volume →  (exhaled left to right)', 'ss') + text(612, fy(8), 'Expiration', 'ss', 'end') + text(612, fy(-6.5), 'Inspiration', 'ss', 'end');
  const loop = ({ tlc, rv, peak, scoop = 0, insp, expFlat, inspFlat }) => {
    const ex = [[tlc, 0], [tlc - 0.15 * (tlc - rv) * 0.4, (expFlat || peak) * 0.9], [tlc - 0.1 * (tlc - rv), expFlat || peak]];
    for (let i = 1; i <= 6; i++) { const f = i / 6, vol = (tlc - 0.1 * (tlc - rv)) - f * 0.9 * (tlc - rv); let fl = (expFlat ? Math.min(expFlat, peak) : peak) * (1 - f); if (scoop) fl = peak * Math.pow(1 - f, 1 + scoop); if (expFlat && fl > expFlat) fl = expFlat; ex.push([vol, fl]); }
    const ins = []; for (let i = 0; i <= 10; i++) { const f = i / 10, vol = rv + f * (tlc - rv); let fl = -insp * Math.sin(Math.PI * f); if (inspFlat) fl = Math.max(fl, -inspFlat); ins.push([vol, fl]); }
    return smooth(ex.map(([v, f]) => [vx(v), fy(f)]), 0.3) + ' ' + smooth(ins.map(([v, f]) => [vx(v), fy(f)]), 0.35).replace('M', 'L');
  };
  const N = { tlc: 6.5, rv: 1.5, peak: 8, insp: 6 };
  const OVK = 'obstr restr fixed vext vint';
  s += g({ 'data-s': '3 4', 'data-ovhide': OVK }, path(loop(N), 'ln base', ' stroke-width="3"'));
  s += g({ 'data-s': '3', 'data-ovhide': OVK }, text(vx(5.6), fy(8.6), 'PEF (effort-dependent)', 'sl base', 'middle') + text(vx(3.2), fy(4.6), 'effort-independent descent', 'ss', 'start'));
  s += g({ 'data-s': '4', 'data-ovhide': OVK }, text(vx(4), fy(-7.2), 'inspiratory limb (U-shaped)', 'ss'));
  s += path(loop(N), 'ln base', ' stroke-width="1.4" opacity=".45"');
  const ov = (k, o, lbl) => g({ 'data-ov': k }, path(loop(o), 'ln acid', ' stroke-width="3"') + text(485, 88, lbl, 'sl acid'));
  s += ov('obstr', { tlc: 7.6, rv: 3.2, peak: 4.5, scoop: 1.6, insp: 5 }, 'Obstruction: scooped, large volumes');
  s += ov('restr', { tlc: 4.4, rv: 1.2, peak: 7, insp: 5 }, 'Restriction: small, tall, narrow');
  s += ov('fixed', { tlc: 6.5, rv: 1.5, peak: 8, insp: 6, expFlat: 2.6, inspFlat: 2.6 }, 'Fixed obstruction: both limbs flat');
  s += ov('vext', { tlc: 6.5, rv: 1.5, peak: 8, insp: 6, inspFlat: 2.4 }, 'Variable extrathoracic: flat inspiration');
  s += ov('vint', { tlc: 6.5, rv: 1.5, peak: 8, insp: 6, expFlat: 2.8 }, 'Variable intrathoracic: flat expiration');
  return pfig({
    id: 'pf-mech', title: 'Compliance, resistance and flow–volume loops', tag: 'Stepwise · obstructive, restrictive & upper-airway overlays', w: 640, h: 380,
    label: 'Respiratory pressure–volume curve and flow–volume loop', desc: 'Left: static pressure–volume curve of the respiratory system with zones of collapse and overdistension. Right: flow–volume loop from total lung capacity to residual volume, with overlays for obstruction, restriction, and fixed or variable upper-airway obstruction.',
    svg: s,
    steps: [
      ['Compliance', 'Compliance = ΔV/ΔP, the slope of the pressure–volume curve. It is highest in the middle of the curve; elastic recoil and surfactant determine its shape.'],
      ['Collapse and overdistension', 'At low volume, alveoli collapse (needing pressure to reopen); near the top, the curve flattens and more pressure adds little volume while stretching the lung. Lung-protective ventilation aims for the steep middle part.'],
      ['Expiratory limb', 'Flow peaks early (effort-dependent), then falls along an effort-independent line: dynamic airway compression limits flow, and the slope reflects elastic recoil and airway resistance.'],
      ['Inspiratory limb', 'Inspiratory flow is effort-dependent throughout and normally forms a U shape. Flattening of one or both limbs localizes upper-airway obstruction.']
    ],
    overlays: [
      ['obstr', 'Obstructive (COPD/asthma)', 'Expiratory flow is reduced and the limb is concave ("scooped") because small airways close early; TLC and RV increase (hyperinflation, air trapping). Emphysema also raises static compliance from loss of elastic recoil.'],
      ['restr', 'Restrictive (fibrosis)', 'Small volumes with preserved or even high flow for the volume (tall, narrow loop): stiff lungs pull airways open. The P–V curve is flat and shifted down (low compliance).'],
      ['fixed', 'Fixed upper-airway obstruction', 'Tracheal stenosis (post-intubation or tracheostomy), goiter compressing the trachea: both inspiratory and expiratory flows are capped. Spirometry ratio can look normal; look at the loop.'],
      ['vext', 'Variable extrathoracic', 'Vocal cord paralysis or dysfunction, extrathoracic tracheomalacia: negative pressure in inspiration narrows the airway, flattening the inspiratory limb.'],
      ['vint', 'Variable intrathoracic', 'Intrathoracic tracheomalacia or a tumor in the lower trachea: positive pleural pressure in expiration narrows it, flattening the expiratory limb.']
    ],
    cap: '<b>Overview.</b> The static curve shows how stiff the lung and chest wall are; the flow–volume loop shows how freely air moves out and in. Step through, then compare patterns.'
  });
}

// ======================= 5. PFT patterns =======================
function pftFig() {
  const bars = ['FEV₁', 'FVC', 'FEV₁/FVC', 'TLC', 'RV', 'DLCO'];
  const X = i => 120 + i * 82, fy = scale(0, 160, 330, 60), W = 46;
  let s = axes({ x0: 90, x1: 600, y0: 60, y1: 330, yt: [0, 40, 80, 120, 160], fy, yl: '% predicted' });
  s += `<line x1="90" y1="${fy(100)}" x2="600" y2="${fy(100)}" style="stroke:var(--c-mut)" stroke-dasharray="2 4"/>` + `<line x1="90" y1="${fy(80)}" x2="600" y2="${fy(80)}" style="stroke:var(--c-acid)" stroke-dasharray="6 4"/>` + text(94, fy(80) - 6, '≈ LLN', 'ss acid', 'start');
  const steps = { 'FEV₁/FVC': '1', 'TLC': '2', 'RV': '2', 'DLCO': '3', 'FEV₁': '4', 'FVC': '1' };
  bars.forEach((b, i) => { s += g({ 'data-s': steps[b] }, `<rect x="${X(i)}" y="${fy(100)}" width="${W}" height="${fy(0) - fy(100)}" rx="4" class="base" fill-opacity=".25"/>`) + text(X(i) + W / 2, 350, b, 'sl'); });
  const set = (k, vals, label, extra = '') => g({ 'data-ov': k }, vals.map((v, i) => `<rect x="${X(i) + 6}" y="${fy(Math.min(v, 158))}" width="${W - 12}" height="${fy(0) - fy(Math.min(v, 158))}" rx="3" class="art" fill-opacity=".75"/>` + text(X(i) + W / 2, fy(Math.min(v, 158)) - 6, v, 'ss')).join('') + text(345, 40, label, 'sl acid') + extra);
  s += set('copd', [45, 82, 57, 122, 158, 50], 'COPD (emphysema): obstruction, air trapping, low DLCO');
  s += set('asthma', [65, 90, 72, 104, 120, 108], 'Asthma: obstruction, normal DLCO, bronchodilator response', `<rect x="${X(0) + 6}" y="${fy(85)}" width="${W - 12}" height="${fy(65) - fy(85)}" rx="3" class="horm" fill-opacity=".55"/>` + text(X(0) + W / 2 + 34, fy(85), 'post-BD', 'ss horm', 'start'));
  s += set('ild', [66, 60, 108, 60, 62, 45], 'ILD: restriction (low TLC) with low DLCO');
  s += set('nmd', [55, 52, 104, 72, 112, 96], 'Neuromuscular/chest wall: low TLC, normal DLCO (corrected)');
  s += set('obese', [86, 84, 101, 90, 96, 106], 'Obesity: mild restriction (↓ ERV), normal or high DLCO');
  s += set('pvd', [98, 97, 100, 98, 100, 52], 'Pulmonary vascular disease: isolated low DLCO');
  s += set('hem', [97, 98, 99, 100, 101, 140], 'Alveolar hemorrhage: high DLCO (CO taken up by blood in alveoli)');
  return pfig({
    id: 'pf-pft', title: 'Reading PFTs: spirometry, volumes and DLCO', tag: 'Stepwise · pattern overlays', w: 640, h: 370,
    label: 'Pulmonary function test patterns', desc: 'Bar chart of FEV1, FVC, FEV1/FVC, TLC, RV and DLCO as percent predicted against the lower limit of normal, with overlays for COPD, asthma, interstitial lung disease, neuromuscular disease, obesity, pulmonary vascular disease and alveolar hemorrhage.',
    svg: s,
    steps: [
      ['Is there obstruction?', 'Look at FEV₁/FVC against its lower limit of normal (LLN, the 5th percentile; many reports use z-scores). Below LLN = obstruction. A low FVC alone does not prove restriction.'],
      ['Is there restriction?', 'Confirm with TLC from lung volumes: TLC below LLN = restriction. RV and RV/TLC rise with air trapping (obstruction) and in some chest wall/neuromuscular disease.'],
      ['How is gas transfer?', 'DLCO (corrected for hemoglobin) reflects alveolar–capillary surface and blood volume. Low in emphysema, ILD and pulmonary vascular disease; high with alveolar hemorrhage, polycythemia, left-to-right shunt, asthma and obesity.'],
      ['Grade severity and reversibility', 'Severity is graded by the FEV₁ z-score or percent predicted; a bronchodilator response is a meaningful rise in FEV₁ or FVC after a bronchodilator (current ERS/ATS standards express it relative to predicted).']
    ],
    overlays: [
      ['copd', 'COPD', 'Low ratio, low FEV₁, high TLC and RV (hyperinflation, air trapping); DLCO low when emphysema predominates.'],
      ['asthma', 'Asthma', 'Obstruction that improves with bronchodilator; DLCO normal or high. Spirometry can be normal between attacks (methacholine challenge if needed).'],
      ['ild', 'Interstitial lung disease', 'Proportional fall in FEV₁ and FVC (normal or high ratio), low TLC and a disproportionately low DLCO.'],
      ['nmd', 'Neuromuscular / chest wall', 'Low TLC with a normal DLCO once corrected for volume (KCO normal or high); RV may be high because expiratory muscles are weak. Measure MIP/MEP and supine FVC.'],
      ['obese', 'Obesity', 'Reduced ERV and FRC; TLC normal or mildly low. DLCO normal or high (more pulmonary blood volume).'],
      ['pvd', 'Pulmonary vascular disease', 'Normal spirometry and volumes with an isolated low DLCO: think pulmonary hypertension or chronic thromboembolic disease (or anemia; correct for Hb).'],
      ['hem', 'Alveolar hemorrhage', 'Blood in the alveoli binds CO, so DLCO rises, sometimes before imaging changes.']
    ],
    cap: '<b>Overview.</b> Interpret in order: ratio → volumes → DLCO. Step through the approach, then overlay a disease pattern (bars show typical % predicted; real reports use LLN and z-scores).'
  });
}

// ======================= 6. Control of breathing =======================
function controlFig() {
  const P = 'fk';
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln" style="stroke:var(--arrow)" marker-end="url(#${P}-k)"/>`;
  let s = '';
  s += box(30, 40, 230, 54, ['Medulla & pons:', 'respiratory rhythm generator'], 'box', 'sl');
  s += g({ 'data-s': '1' }, box(30, 126, 230, 54, ['Central chemoreceptors', '(CSF H⁺ ← PaCO₂)'], 'box', 'sl') + arr(145, 126, 145, 96) + text(150, 204, 'Most of the CO₂ drive; slow to adapt', 'ss', 'middle'));
  s += g({ 'data-s': '2' }, box(30, 222, 230, 54, ['Carotid bodies (CN IX)', 'PaO₂ ↓ (< ≈ 60), H⁺ ↑, CO₂ ↑'], 'box', 'sl') + `<path d="M260 249 C300 220 300 100 262 70" class="ln" style="stroke:var(--arrow);fill:none" marker-end="url(#${P}-k)"/>` + text(150, 296, 'Fast; the only hypoxic sensor', 'ss', 'middle'));
  s += box(30, 316, 230, 44, 'Phrenic nerve → diaphragm', 'box', 'sl') + `<path d="M30 67 C4 140 4 260 30 338" class="ln" style="stroke:var(--arrow);fill:none" marker-end="url(#${P}-k)"/>`;
  // CO₂ response curve
  const fx = scale(35, 60, 360, 610), fy = scale(0, 50, 340, 60);
  s += axes({ x0: 360, x1: 610, y0: 60, y1: 340, xt: [35, 40, 45, 50, 55, 60], yt: [0, 10, 20, 30, 40, 50], fx, fy, xl: 'PaCO₂ (mmHg)', yl: 'Minute ventilation (L/min)' });
  const lin = (x0, y0, slope, from = 35, to = 60) => { const a = Math.max(from, x0), b = to; return `M${r1(fx(a))} ${r1(fy(Math.max(0, y0 + slope * (a - x0))))} L${r1(fx(b))} ${r1(fy(Math.min(50, y0 + slope * (b - x0))))}`; };
  s += g({ 'data-s': '3' }, path(lin(40, 6, 2.2), 'ln base', ' stroke-width="3"') + text(fx(55), fy(40), 'Normal: ≈ 2 L/min per mmHg', 'sl base', 'end'));
  s += path(lin(40, 6, 2.2), 'ln base', ' stroke-width="1.6" opacity=".5"');
  s += g({ 'data-s': '4' }, path(lin(38, 6, 3.6), 'ln horm', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(36), fy(46), 'Hypoxemia steepens the response', 'sl horm', 'start'));
  const ov = (k, d, lbl, x, y) => g({ 'data-ov': k }, path(d, 'ln acid', ' stroke-width="3"') + text(fx(x), fy(y), lbl, 'sl acid', 'start'));
  s += ov('opioid', lin(46, 3, 0.9), 'Opioids: right shift, flatter', 36, 32);
  s += ov('acid', lin(32, 6, 2.2, 35, 50), 'Acidosis: left shift', 36, 32);
  s += ov('chronic', lin(52, 6, 0.8), 'Chronic retention: blunted', 36, 32);
  s += ov('sleep', lin(43, 6, 1.6), 'Sleep: right shift', 36, 32);
  return pfig({
    id: 'pf-control', prefix: 'fk', title: 'Control of breathing and the CO₂ response', tag: 'Stepwise · drive overlays', w: 640, h: 380,
    label: 'Control of breathing and ventilatory response to CO₂', desc: 'Diagram of the brainstem rhythm generator, central and peripheral chemoreceptors and the phrenic nerve, beside the ventilatory response to carbon dioxide with overlays for opioids, metabolic acidosis, chronic hypercapnia and sleep.',
    svg: s,
    steps: [
      ['Central chemoreceptors', 'Near the ventral medulla, they respond to CSF H⁺, which tracks PaCO₂ because CO₂ crosses the blood–brain barrier. They provide most of the steady-state drive and reset over days as CSF bicarbonate adjusts.'],
      ['Peripheral chemoreceptors', 'The carotid bodies respond within seconds to low PaO₂ (strongly below about 60 mmHg), acidemia and high PaCO₂. They are the only sensors of hypoxemia.'],
      ['The CO₂ response curve', 'Ventilation rises roughly linearly with PaCO₂. Sedatives, sleep and chronic retention flatten or shift the line; anxiety, pain and acidemia steepen or shift it left.'],
      ['Hypoxic potentiation', 'Low PaO₂ makes the response to CO₂ steeper (the stimuli multiply), which is why combined hypoxemia and hypercapnia drive ventilation hard.']
    ],
    overlays: [
      ['opioid', 'Opioids & sedatives', 'Depress medullary rhythm generation: slower rate, smaller response to CO₂. Combined with benzodiazepines, alcohol or OSA, the risk of hypercapnic arrest rises.'],
      ['acid', 'Metabolic acidosis', 'Peripheral and central H⁺ drive ventilation at a lower PaCO₂ (Kussmaul breathing). Expected PaCO₂ ≈ 1.5 × HCO₃⁻ + 8 (± 2).'],
      ['chronic', 'Chronic hypercapnia', 'Renal bicarbonate retention buffers CSF pH, so the response to a further rise in PaCO₂ is blunted. Seen in COPD and obesity hypoventilation.'],
      ['sleep', 'Sleep', 'Drive and upper-airway tone fall, especially in REM. Obstructive sleep apnea (airway collapse) and central apnea or Cheyne–Stokes breathing (unstable control, as in HF) emerge here. Obesity hypoventilation adds daytime PaCO₂ > 45 mmHg.']
    ],
    cap: '<b>Overview.</b> Breathing is set by central CO₂/H⁺ sensing with a fast peripheral O₂ and H⁺ backup. Step through the sensors, then shift the CO₂ response curve.'
  });
}

export const mech = () => section({
  id: 'pulm-mech', label: 'Section 4', title: 'Compliance, resistance and flow–volume loops',
  t30: [
    'Compliance = ΔV/ΔP; elastance is its inverse. Emphysema ↑ compliance; fibrosis, edema, ARDS ↓.',
    'Resistance is mostly in medium-sized airways; small airways matter in disease.',
    'Expiratory flow becomes effort-independent: dynamic compression limits it.',
    'Obstruction: scooped loop, big volumes. Restriction: small, tall loop.',
    'Flat inspiratory limb = variable extrathoracic; flat expiratory = variable intrathoracic; both flat = fixed.'
  ],
  body: '<div class="grid2">' + card('Lung volumes', table(['Volume', 'Meaning', 'Changes'], [['TLC', 'Maximal inspiration', '↑ emphysema; ↓ restriction'], ['FRC', 'End of quiet expiration (lung recoil = chest wall recoil)', '↑ hyperinflation; ↓ obesity, ARDS, supine'], ['RV', 'Left after maximal expiration', '↑ air trapping, weak expiratory muscles'], ['ERV', 'FRC − RV', '↓ obesity'], ['VC', 'TLC − RV', '↓ restriction and severe obstruction']])) +
    card('Why FRC matters', ul(['It is the O₂ reservoir during apnea: obese and pregnant patients desaturate quickly at intubation', 'At FRC, inward lung recoil balances outward chest wall recoil', 'PEEP raises end-expiratory volume, keeping alveoli open'])) + '</div>',
  figs: [mechFig()],
  wrong: [
    ['Elastic recoil holds airways open', 'Emphysema', 'Loss of recoil, airway collapse', 'Scooped loop, hyperinflation, low DLCO', 'Pursed-lip breathing raises airway pressure to delay collapse'],
    ['Compliant parenchyma', 'Pulmonary fibrosis', 'Stiff lungs', 'Small volumes, rapid shallow breathing', 'Low DLCO and exertional desaturation'],
    ['Patent upper airway', 'Tracheal stenosis', 'Fixed narrowing after intubation', 'Stridor, both limbs flat', 'Asthma-like symptoms that do not respond to inhalers'],
    ['Stable vocal cords', 'Vocal cord dysfunction', 'Paradoxical adduction in inspiration', 'Inspiratory flattening, normal between episodes', 'Laryngoscopy during symptoms']
  ],
  boxes: {
    pearl: ['Peak flow is effort-dependent; the expiratory descent is not, which is why spirometry is reproducible.'],
    pit: ['A normal FEV₁/FVC does not exclude upper-airway obstruction: look at the loop shape.'],
    hy: ['"Asthma" that never responds to inhalers in someone who was intubated or had a tracheostomy: check a flow–volume loop for tracheal stenosis.']
  },
  case: { title: 'Wheeze after an ICU stay', stem: 'A 52-year-old intubated for 12 days for pneumonia now has progressive exertional dyspnea and "wheeze" unresponsive to inhalers. Flow–volume loop: flattening of both inspiratory and expiratory limbs.', qa: [
    ['What is the lesion?', 'Fixed upper-airway obstruction, most likely post-intubation tracheal stenosis.'],
    ['Next step?', 'CT of the neck and chest airway and bronchoscopy; treatment by dilation, stenting or resection.']
  ] },
  quiz: { title: 'Mechanics quiz', qs: [
    { stem: 'Compliance is increased in:', opts: ['Pulmonary fibrosis', 'Pulmonary edema', 'Emphysema', 'ARDS'], ans: 'c', exp: 'Loss of elastic tissue makes emphysematous lungs more distensible.' },
    { stem: 'Flattening of only the inspiratory limb of the flow–volume loop suggests:', opts: ['Fixed tracheal stenosis', 'Variable extrathoracic obstruction', 'Variable intrathoracic obstruction', 'COPD'], ans: 'b', exp: 'Negative intraluminal pressure during inspiration narrows a floppy extrathoracic airway (vocal cords, upper trachea).' },
    { stem: 'Which volume is the O₂ reservoir during apnea and is reduced in obesity?', opts: ['TLC', 'FRC', 'Tidal volume', 'Dead space'], ans: 'b', exp: 'FRC (largely ERV) shrinks with obesity and supine position, speeding desaturation.' },
    { stem: 'In a restrictive lung disease, the flow–volume loop is typically:', opts: ['Scooped with large volumes', 'Small and tall with preserved flows', 'Flat in both limbs', 'Normal'], ans: 'b', exp: 'Volumes are small but recoil keeps airways open and flows relatively high.' },
    { stem: 'Most airway resistance in healthy lungs is located in the:', opts: ['Alveoli', 'Terminal bronchioles', 'Medium-sized bronchi', 'Alveolar ducts'], ans: 'c', exp: 'The huge total cross-section of small airways makes their combined resistance small in health.' }
  ] },
  sources: [TEXTS.west, REF.stan]
});

export const pft = () => section({
  id: 'pulm-pft', label: 'Section 5', title: 'PFT and DLCO patterns',
  t30: [
    'Ratio below LLN = obstruction; TLC below LLN = restriction (needs lung volumes).',
    'DLCO: low in emphysema, ILD, PVD and anemia; high in hemorrhage, polycythemia, asthma, obesity, L→R shunt.',
    'Isolated low DLCO with normal spirometry: think pulmonary vascular disease.',
    'Low TLC with normal KCO: extraparenchymal (neuromuscular, chest wall, obesity).',
    'Use LLN and z-scores rather than fixed 80% or 0.70 cutoffs where available.'
  ],
  body: '<div class="grid2">' + card('Pattern table', table(['Pattern', 'FEV₁/FVC', 'TLC', 'DLCO'], [['COPD (emphysema)', '↓', '↑', '↓'], ['Asthma', '↓ (reversible)', 'n/↑', 'n/↑'], ['ILD', 'n/↑', '↓', '↓'], ['Neuromuscular / chest wall', 'n', '↓', 'n (KCO ↑)'], ['Obesity', 'n', 'n/↓', 'n/↑'], ['Pulmonary vascular', 'n', 'n', '↓'], ['Mixed', '↓', '↓', 'variable']])) +
    card('DLCO details', ul([`${def('KCO', 'Transfer coefficient: DLCO divided by alveolar volume (VA). Helps separate loss of lung units (normal or high KCO) from a membrane or vascular problem (low KCO).')} = DLCO / VA`, 'Correct DLCO for hemoglobin', 'Carboxyhemoglobin from smoking lowers measured DLCO', 'Pulmonary hypertension and CTEPH lower DLCO with normal spirometry'])) + '</div>',
  figs: [pftFig()],
  wrong: [
    ['Airways patent', 'COPD', 'Small-airway disease + emphysema', 'Low ratio, air trapping', 'Diagnosis needs post-bronchodilator spirometry'],
    ['Normal interstitium', 'ILD', 'Fibrosis/inflammation', 'Restriction, low DLCO', 'Combined fibrosis and emphysema can give near-normal volumes with a very low DLCO'],
    ['Normal respiratory muscles', 'Neuromuscular weakness', 'Weak inspiratory muscles', 'Low TLC, low MIP, supine fall in FVC', 'Supine FVC drop > about 20–25% suggests diaphragm weakness'],
    ['Normal pulmonary vessels', 'Pulmonary hypertension / CTEPH', 'Reduced capillary blood volume', 'Isolated low DLCO', 'V/Q scan screens for CTEPH']
  ],
  boxes: {
    pearl: ['High DLCO: blood in the alveoli, more blood in the lungs (polycythemia, L→R shunt, obesity, asthma).'],
    pit: ['Calling restriction from a low FVC alone: air trapping in obstruction also lowers FVC. Measure TLC.'],
    hy: ['Unexplained dyspnea with normal spirometry and low DLCO deserves an echo for pulmonary hypertension.']
  },
  case: { title: 'Dyspnea with normal spirometry', stem: 'A 48-year-old with systemic sclerosis has exertional dyspnea. Spirometry and TLC are normal; DLCO is 48% predicted (corrected for Hb).', qa: [
    ['What patterns fit?', 'Isolated low DLCO: pulmonary vascular disease (pulmonary arterial hypertension) or early ILD.'],
    ['Next step?', 'Echo for pulmonary hypertension, high-resolution CT for ILD, and right heart catheterization if echo is suggestive.']
  ] },
  quiz: { title: 'PFT quiz', qs: [
    { stem: 'FEV₁/FVC below LLN, TLC 125%, DLCO 45%. The pattern is:', opts: ['Asthma', 'Emphysema-predominant COPD', 'ILD', 'Neuromuscular disease'], ans: 'b', exp: 'Obstruction with hyperinflation and low DLCO.' },
    { stem: 'Which condition increases DLCO?', opts: ['Anemia', 'Emphysema', 'Diffuse alveolar hemorrhage', 'Pulmonary fibrosis'], ans: 'c', exp: 'Intra-alveolar hemoglobin binds CO.' },
    { stem: 'Low TLC with normal DLCO corrected for alveolar volume suggests:', opts: ['Idiopathic pulmonary fibrosis', 'Neuromuscular or chest wall restriction', 'Emphysema', 'Pulmonary hypertension'], ans: 'b', exp: 'The lung itself is normal; the bellows are the problem.' },
    { stem: 'Restriction is confirmed by:', opts: ['Low FVC', 'Low FEV₁', 'Low TLC on lung volumes', 'Low DLCO'], ans: 'c', exp: 'A low FVC can come from air trapping; TLC defines restriction.' },
    { stem: 'An isolated low DLCO with normal spirometry and volumes most suggests:', opts: ['Asthma', 'Pulmonary vascular disease', 'Obesity', 'Vocal cord dysfunction'], ans: 'b', exp: 'Reduced capillary blood volume (PAH, CTEPH) or anemia.' }
  ] },
  sources: [REF.stan, REF.graham, TEXTS.westp]
});

export const control = () => section({
  id: 'pulm-control', label: 'Section 6', title: 'Control of breathing (and sleep-disordered breathing)',
  t30: [
    'Central chemoreceptors sense CSF H⁺ (PaCO₂); carotid bodies sense PaO₂, H⁺ and CO₂.',
    'Hypoxic drive is strong only below a PaO₂ of about 60 mmHg.',
    'Opioids flatten and right-shift the CO₂ response; acidosis left-shifts it.',
    'Chronic hypercapnia blunts the CO₂ response via renal bicarbonate retention.',
    'OSA = upper-airway collapse; central apnea/Cheyne–Stokes = unstable control (HF, opioids, altitude).'
  ],
  body: '<div class="grid2">' + card('Breathing patterns', table(['Pattern', 'Mechanism', 'Seen in'], [['Kussmaul', 'Deep, fast breathing driven by acidemia', 'DKA, other metabolic acidosis'], ['Cheyne–Stokes', 'Crescendo–decrescendo with central apneas; delayed feedback', 'HF, stroke'], ['Biot / ataxic', 'Irregular, brainstem injury', 'Pontine/medullary lesions'], ['Obstructive apnea', 'Effort against a collapsed upper airway', 'Obesity, retrognathia, alcohol, sedatives'], ['Obesity hypoventilation', 'Load + blunted drive; daytime PaCO₂ > 45', 'BMI ≥ 30 without another cause']])) +
    card('Expected compensation', ul(['Metabolic acidosis: PaCO₂ ≈ 1.5 × HCO₃⁻ + 8 (± 2) (Winters)', 'Metabolic alkalosis: PaCO₂ rises about 0.7 per 1 mmol/L HCO₃⁻', 'A PaCO₂ outside the expected range means a second respiratory disorder'])) + '</div>',
  figs: [controlFig()],
  wrong: [
    ['Intact drive', 'Opioid/sedative overdose', 'Medullary depression', 'Bradypnea, hypercapnia', 'Naloxone; capnography during sedation'],
    ['Stable feedback', 'Central sleep apnea / Cheyne–Stokes', 'High loop gain, circulation delay', 'Periodic breathing, HF', 'Treat HF; avoid opioids; specialist PAP'],
    ['Patent upper airway in sleep', 'Obstructive sleep apnea', 'Pharyngeal collapse', 'Snoring, witnessed apneas, hypertension, AF', 'CPAP; screen before surgery'],
    ['Normal daytime PaCO₂', 'Obesity hypoventilation', 'Load + drive', 'Hypercapnia, high HCO₃⁻, cor pulmonale', 'NIV/CPAP; avoid excessive O₂']
  ],
  boxes: {
    pearl: ['A high serum bicarbonate in an obese patient with daytime somnolence is a clue to obesity hypoventilation.'],
    pit: ['Supplemental O₂ can mask hypoventilation on the oximeter; check PaCO₂ or end-tidal CO₂.'],
    hy: ['Patients with known OSA should bring their CPAP to hospital and use it post-operatively, especially with opioids.']
  },
  case: { title: 'Somnolent after surgery', stem: 'A 58-year-old with BMI 44 and untreated OSA is drowsy on post-operative day 1 after receiving IV opioids. SpO₂ 95% on 4 L/min. pH 7.24, PaCO₂ 72, HCO₃⁻ 32.', qa: [
    ['What is the physiology?', 'Opioid depression of the CO₂ response on top of chronic hypercapnia (high HCO₃⁻ suggests obesity hypoventilation), with OSA worsening ventilation in sleep; O₂ keeps SpO₂ normal while PaCO₂ rises.'],
    ['Management?', 'Reduce opioids (naloxone if needed), titrate O₂ to a lower target, and start non-invasive ventilation.']
  ] },
  quiz: { title: 'Control of breathing quiz', qs: [
    { stem: 'The carotid bodies respond most strongly to:', opts: ['PaO₂ below about 60 mmHg', 'High PaO₂', 'Low Hb with normal PaO₂', 'CO poisoning with normal PaO₂'], ans: 'a', exp: 'They sense dissolved PO₂, not content, so anemia and CO poisoning do not stimulate them much.' },
    { stem: 'Expected PaCO₂ for a metabolic acidosis with HCO₃⁻ 12 is about:', opts: ['18 ± 2', '26 ± 2', '34 ± 2', '40'], ans: 'b', exp: 'Winters: 1.5 × 12 + 8 = 26 ± 2.' },
    { stem: 'Cheyne–Stokes respiration is most associated with:', opts: ['Asthma', 'Heart failure', 'Pneumothorax', 'Anemia'], ans: 'b', exp: 'Prolonged circulation time and high chemoreceptor gain destabilize control.' },
    { stem: 'Central chemoreceptors respond directly to:', opts: ['PaO₂', 'CSF H⁺', 'Plasma HCO₃⁻', 'SaO₂'], ans: 'b', exp: 'CO₂ crosses into CSF and is hydrated to H⁺, which the chemoreceptors sense.' },
    { stem: 'Which finding defines obesity hypoventilation syndrome?', opts: ['AHI ≥ 30', 'Daytime PaCO₂ > 45 mmHg in an obese patient without another cause', 'Nocturnal SpO₂ < 90%', 'BMI > 50'], ans: 'b', exp: 'Daytime hypercapnia is required; most patients also have OSA.' }
  ] },
  sources: [TEXTS.west, TEXTS.nunn]
});

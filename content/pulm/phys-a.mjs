// Pulmonary physiology, part A: V/Q and hypoxemia (with A–a calculator), O₂–Hb curve, CO₂ transport.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, text, line, path, g, box, axes, r1 } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';

const arr = (x1, y1, x2, y2, p, cls = 'k', extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="ln${cls === 'k' ? '' : ' ' + cls}" style="${cls === 'k' ? 'stroke:var(--arrow)' : ''}" marker-end="url(#${p}-${cls})"${extra}/>`;

// ======================= 1. V/Q and hypoxemia =======================
function vqFig() {
  const P = 'fv';
  const unit = (cx, lbl, { fluid = false, block = false, thin = false, thick = false } = {}) => {
    let s = `<path d="M${cx} 24 L${cx} 100" class="wall" style="stroke-width:${thin ? 5 : 12}"/>`;
    s += `<circle cx="${cx}" cy="150" r="48" class="lum"/>` + (fluid ? `<circle cx="${cx}" cy="150" r="44" class="base" fill-opacity=".35" style="stroke:none"/>` + text(cx, 154, 'fluid / collapse', 'ss') : text(cx, 154, 'alveolus', 'ss'));
    s += `<rect x="${cx - 80}" y="212" width="80" height="30" rx="6" class="vein" fill-opacity=".55"/><rect x="${cx}" y="212" width="80" height="30" rx="6" class="${fluid ? 'vein' : 'art'}" fill-opacity=".55"/>`;
    if (thick) s += `<path d="M${cx - 46} 200 L${cx + 46} 200" class="wall" style="stroke-width:7"/>`;
    if (block) s += `<line x1="${cx - 12}" y1="215" x2="${cx + 12}" y2="239" class="xmark"/><line x1="${cx - 12}" y1="239" x2="${cx + 12}" y2="215" class="xmark"/>`;
    s += arr(cx - 70, 227, cx + 72, 227, P, 'k') + text(cx, 268, lbl, 'sl');
    return s;
  };
  let s = '';
  s += g({ 'data-s': '1 4 5' }, unit(320, 'Normal V/Q ≈ 1'));
  s += g({ 'data-s': '2 4' }, unit(130, 'High V/Q (dead space)', { block: true }));
  s += g({ 'data-s': '3 4' }, unit(510, 'Shunt (V/Q = 0)', { fluid: true }));
  s += g({ 'data-s': '1' }, text(320, 290, 'PAO₂ ≈ 100, PACO₂ ≈ 40 → end-capillary PO₂ ≈ 100', 'ss'));
  s += g({ 'data-s': '4', 'data-only': '4' }, `<rect x="80" y="300" width="480" height="40" rx="8" class="box"/>` + text(320, 318, 'Mixed arterial blood: low-V/Q and shunt units cannot be offset', 'sl') + text(320, 333, 'by high-V/Q units (the O₂–Hb curve is flat at the top)', 'ss'));
  s += g({ 'data-s': '5', 'data-only': '5' }, `<rect x="80" y="300" width="480" height="40" rx="8" class="box"/>` + text(320, 318, 'A–a gradient = PAO₂ (alveolar gas equation) − PaO₂', 'sl') + text(320, 333, 'Normal ≈ 5–15 mmHg in the young; rises with age', 'ss'));
  const sum = (k, l1, l2, l3) => g({ 'data-ov': k }, `<rect x="40" y="350" width="560" height="46" rx="8" class="ovfill"/>` + text(320, 368, l1, 'sl') + text(320, 386, l2 + '  ·  ' + l3, 'ss'));
  s += g({ 'data-ov': 'hypo' }, text(320, 20, 'Low minute ventilation: PACO₂ ↑ displaces O₂', 'sl acid') + [130, 320, 510].map(x => `<path d="M${x} 24 L${x} 100" style="stroke:var(--c-acid)" stroke-width="3" stroke-dasharray="4 4"/>`).join(''));
  s += sum('hypo', 'Hypoventilation', 'A–a gradient normal; PaCO₂ high', 'Corrects with O₂ (treat the cause)');
  s += g({ 'data-ov': 'fio2' }, text(320, 20, 'Low inspired PO₂ (altitude, low FiO₂)', 'sl acid'));
  s += sum('fio2', 'Low inspired O₂', 'A–a gradient normal; PaCO₂ normal or low', 'Corrects with O₂');
  s += g({ 'data-ov': 'diff' }, [130, 320, 510].map(x => `<path d="M${x - 46} 200 L${x + 46} 200" style="stroke:var(--c-acid)" stroke-width="7"/>`).join('') + text(320, 194, 'thickened alveolar–capillary membrane', 'ss'));
  s += sum('diff', 'Diffusion limitation', 'A–a gradient up, worse with exercise (less transit time)', 'Corrects with O₂');
  s += g({ 'data-ov': 'vq' }, `<path d="M320 24 L320 100" style="stroke:var(--c-acid)" stroke-width="4"/>` + text(380, 60, 'narrowed airway: low V/Q', 'sl acid', 'start'));
  s += sum('vq', 'V/Q mismatch (most common)', 'A–a gradient up', 'Corrects with O₂ (low-V/Q units still get some O₂)');
  s += g({ 'data-ov': 'shunt' }, `<circle cx="510" cy="150" r="56" class="ovfill"/>` + text(510, 92, 'blood bypasses gas exchange', 'sl acid'));
  s += sum('shunt', 'Shunt', 'A–a gradient up; PaO₂ barely rises on 100% O₂', 'Recruit alveoli (PEEP), treat the cause');
  return pfig({
    id: 'pf-vq', prefix: 'fv', title: 'Ventilation–perfusion matching and the five causes of hypoxemia', tag: 'Stepwise · cause overlays', w: 640, h: 400,
    label: 'Lung units with different ventilation–perfusion ratios', desc: 'Three alveolar–capillary units: a high V/Q dead-space unit with blocked perfusion, a normal unit, and a shunt unit filled with fluid, with overlays for the five causes of hypoxemia showing the A–a gradient and response to oxygen.',
    svg: s,
    steps: [
      ['The normal unit', 'Ventilation (about 4 L/min) and perfusion (about 5 L/min) are matched closely enough that alveolar PO₂ is about 100 mmHg and end-capillary blood equilibrates with it within the first third of the capillary transit.'],
      ['Dead space (high V/Q)', 'Ventilated but not perfused: wasted ventilation. PE, low cardiac output and overdistension raise dead space; the effect is a higher PaCO₂ for a given minute ventilation (and a gap between PaCO₂ and end-tidal CO₂).'],
      ['Shunt (V/Q = 0)', 'Perfused but not ventilated: pneumonia, edema, atelectasis, ARDS, intracardiac or pulmonary AV shunts. Blood leaves with venous O₂ content, and extra inspired O₂ cannot reach it.'],
      ['Why mixed blood stays hypoxemic', 'Blood from well-ventilated units is already near 100% saturated, so it cannot carry extra O₂ to make up for poorly ventilated units. CO₂ is different: its dissociation curve is nearly linear, so increased ventilation of good units can clear it.'],
      ['The A–a gradient', 'PAO₂ = FiO₂ × (Patm − 47) − PaCO₂/0.8. At sea level on room air, PAO₂ ≈ 150 − 50 = 100 mmHg. A normal gradient with hypoxemia means hypoventilation or low inspired O₂; an increased gradient means a gas-exchange problem.']
    ],
    overlays: [
      ['hypo', 'Hypoventilation', 'Opioids, sedatives, neuromuscular weakness, obesity hypoventilation, chest wall disease. PaCO₂ rises and PAO₂ falls by the alveolar gas equation; the lungs are normal, so the A–a gradient is normal.'],
      ['fio2', 'Low inspired O₂', 'Altitude or a hypoxic gas mixture. Everything else is normal: normal A–a gradient, and PaCO₂ often low from hypoxic hyperventilation.'],
      ['diff', 'Diffusion limitation', 'Thickened or reduced membrane (ILD, emphysema, PVD). Rarely the main cause at rest; exercise shortens capillary transit time and unmasks it (exertional desaturation).'],
      ['vq', 'V/Q mismatch', 'The commonest cause: COPD, asthma, PE, pneumonia. Supplemental O₂ raises PAO₂ in low-V/Q units, so PaO₂ responds well.'],
      ['shunt', 'Shunt', 'Unventilated alveoli or anatomical shunts. 100% O₂ raises PaO₂ little once the shunt fraction is large (roughly over 30%); treat by reopening alveoli (PEEP, proning) or fixing the cause.']
    ],
    cap: '<b>Overview.</b> Every hypoxemic patient has one or more of five mechanisms. Step through V/Q physiology, then choose a cause to see its A–a gradient and response to oxygen.'
  });
}
const aaCard = `<div class="scoregrid"><div class="scorecard" id="aa"><h3>Alveolar gas equation and A–a gradient</h3>
<div class="calcrow"><label for="aa-fio2">FiO₂ (0.21–1.0)</label><input id="aa-fio2" type="number" min="0.21" max="1" step="0.01" value="0.21"></div>
<div class="calcrow"><label for="aa-patm">Barometric pressure (mmHg)</label><input id="aa-patm" type="number" min="300" max="800" step="1" value="760"></div>
<div class="calcrow"><label for="aa-paco2">PaCO₂ (mmHg)</label><input id="aa-paco2" type="number" min="5" step="1" value="40"></div>
<div class="calcrow"><label for="aa-pao2">PaO₂ (mmHg)</label><input id="aa-pao2" type="number" min="10" step="1" value="62"></div>
<div class="calcrow"><label for="aa-age">Age (years)</label><input id="aa-age" type="number" min="1" step="1" value="50"></div>
<div class="score-out"><div class="smallcaps">PAO₂ · A–a gradient · P/F ratio</div><div class="score" id="aa-total">-</div><div class="interp" id="aa-interp"></div></div>
<button class="btn-reset" type="button" data-reset="aa">Reset to example</button>
<p class="note">Uses water vapor pressure 47 mmHg and respiratory quotient 0.8. The A–a gradient widens on high FiO₂ even in normal lungs, so interpret it on room air where possible.</p></div>
<div class="scorecard"><h3>Using the result</h3><ul class="checklist"><li>Normal gradient + high PaCO₂: hypoventilation.</li><li>Normal gradient + normal or low PaCO₂: low inspired O₂ (altitude).</li><li>High gradient, corrects with O₂: V/Q mismatch or diffusion.</li><li>High gradient, little response to 100% O₂: shunt.</li><li>P/F ratio ≤ 300 with bilateral opacities is part of the ARDS definition.</li></ul></div></div>`;
export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{aa:function(){
  var f=num('aa-fio2'),p=num('aa-patm'),c=num('aa-paco2'),o=num('aa-pao2'),age=num('aa-age');
  if(![f,p,c,o].every(isFinite)||f<0.21||f>1){$('aa-total').textContent='-';$('aa-interp').textContent='Enter FiO₂ 0.21–1.0, pressure, PaCO₂ and PaO₂.';return;}
  var PA=f*(p-47)-c/0.8,g=PA-o,exp=isFinite(age)?age/4+4:null,pf=o/f;
  $('aa-total').textContent=Math.round(PA)+' · '+Math.round(g)+' · '+Math.round(pf);
  var t=(exp!==null&&g>exp+2)?tier('high','Gradient raised'):tier('low','Gradient normal');
  var x=t+' Expected upper limit for age ≈ '+(exp!==null?Math.round(exp):'?')+' mmHg (room air). ';
  x+=g<=(exp||15)+2?(c>45?'Hypoxemia with a normal gradient and high PaCO₂: hypoventilation.':'If hypoxemic with a normal gradient: low inspired O₂ or hypoventilation.'):'Gas-exchange problem: V/Q mismatch, shunt or diffusion limitation.';
  if(f>0.21)x+='<br><span class="subtle">On supplemental O₂ the normal gradient is larger; trend the P/F ratio instead.</span>';
  $('aa-interp').innerHTML=x;
}});
</script>
`;

// ======================= 2. O₂–Hb dissociation =======================
function o2hbFig() {
  const fx = scale(0, 100, 80, 600), fy = scale(0, 100, 340, 40);
  const hill = (p50, n = 2.7, max = 100) => po2 => max * po2 ** n / (po2 ** n + p50 ** n);
  const curve = f => smooth(Array.from({ length: 51 }, (_, i) => [fx(i * 2), fy(f(Math.max(0.01, i * 2)))]), 0.3);
  const N = hill(26.8);
  let s = axes({ x0: 80, x1: 600, y0: 40, y1: 340, xt: [0, 20, 40, 60, 80, 100], yt: [0, 20, 40, 60, 80, 100], fx, fy, xl: 'PO₂ (mmHg)', yl: 'Hb O₂ saturation (%)' });
  s += g({ 'data-s': '1' }, path(curve(N), 'ln art', ' stroke-width="3.2"') + text(fx(14), fy(30), 'Sigmoid: cooperative binding', 'sl art', 'start'));
  s += path(curve(N), 'ln art', ' stroke-width="2" opacity=".5"');
  const dash = (x, y) => `<path d="M${fx(0)} ${fy(y)} L${fx(x)} ${fy(y)} L${fx(x)} ${fy(0)}" style="stroke:var(--c-mut);fill:none" stroke-dasharray="4 4"/>`;
  s += g({ 'data-s': '2' }, dash(26.8, 50) + text(fx(27) + 6, fy(50) + 16, 'P50 ≈ 27 mmHg', 'sl', 'start'));
  s += g({ 'data-s': '3' }, dash(100, 97.5) + `<circle cx="${fx(100)}" cy="${fy(97.5)}" r="6" class="art"/>` + text(fx(96), fy(97.5) - 10, 'Arterial: PO₂ 100, SaO₂ ≈ 97%', 'sl', 'end'));
  s += g({ 'data-s': '4' }, dash(40, 75) + `<circle cx="${fx(40)}" cy="${fy(75)}" r="6" class="vein"/>` + text(fx(42), fy(75) + 24, 'Mixed venous: PO₂ 40, SvO₂ ≈ 75%', 'sl', 'start'));
  s += g({ 'data-s': '5' }, dash(60, 90) + `<circle cx="${fx(60)}" cy="${fy(90)}" r="6" class="horm"/>` + text(fx(62), fy(90) + 24, 'SpO₂ 90% ≈ PaO₂ 60: the knee', 'sl', 'start'));
  const ov = (k, f, lbl, x, y) => g({ 'data-ov': k }, path(curve(f), 'ln acid', ' stroke-width="3" stroke-dasharray="7 4"') + text(fx(x), fy(y), lbl, 'sl acid', 'start'));
  s += ov('right', hill(34), 'Right shift: P50 ↑', 46, 52);
  s += ov('left', hill(19), 'Left shift: P50 ↓', 6, 78);
  s += ov('co', hill(14, 2.7, 55), 'CO: less capacity, left shift', 30, 62);
  s += ov('methb', hill(17, 2.7, 70), 'MetHb: less capacity, left shift', 30, 76);
  s += g({ 'data-ov': 'anemia' }, text(fx(50), fy(30), 'Saturation curve unchanged:', 'sl acid', 'middle') + text(fx(50), fy(30) + 16, 'O₂ CONTENT falls in proportion to Hb', 'sl acid', 'middle'));
  return pfig({
    id: 'pf-o2hb', title: 'Oxygen–hemoglobin dissociation curve', tag: 'Stepwise · shift overlays', w: 640, h: 380,
    label: 'Oxygen–hemoglobin dissociation curve', desc: 'Hemoglobin saturation against PO₂ with P50, arterial and mixed venous points, and overlays for right and left shift, carbon monoxide, methemoglobin and anemia.',
    svg: s,
    steps: [
      ['A sigmoid curve', 'Binding of each O₂ molecule increases hemoglobin\'s affinity for the next (cooperativity), giving an S-shaped curve.'],
      ['P50', 'The PO₂ at which Hb is 50% saturated, normally about 27 mmHg. A higher P50 (right shift) means lower affinity and easier unloading.'],
      ['The flat top', 'Above a PO₂ of about 60–70 mmHg, saturation changes little: loading in the lungs is protected against modest falls in alveolar PO₂.'],
      ['The steep part', 'Tissue PO₂ sits on the steep part, so a small fall in capillary PO₂ releases a lot of O₂. Mixed venous blood normally returns at PO₂ about 40 and saturation about 75%.'],
      ['The knee', 'Below a PaO₂ of about 60 (SpO₂ about 90%), saturation falls steeply: small further drops in PaO₂ produce large falls in O₂ content. This is why SpO₂ targets cluster around 88–92% or higher.']
    ],
    overlays: [
      ['right', 'Right shift', 'Lower affinity: ↑ CO₂, ↑ H⁺ (Bohr effect), ↑ temperature, ↑ 2,3-BPG (anemia, altitude, chronic hypoxemia), exercise. Favors unloading in tissues.'],
      ['left', 'Left shift', 'Higher affinity: alkalosis, hypothermia, ↓ 2,3-BPG (stored blood), fetal Hb. Hb holds on to O₂, impairing tissue delivery.'],
      ['co', 'Carbon monoxide', 'CO binds Hb with far greater affinity than O₂, reducing capacity and shifting the remaining curve left. Standard pulse oximetry reads falsely normal: measure COHb by co-oximetry. Treat with high-flow O₂ (hyperbaric in selected cases).'],
      ['methb', 'Methemoglobin', 'Ferric iron cannot carry O₂ and increases affinity of the remaining sites. SpO₂ tends toward about 85% regardless of PaO₂ ("saturation gap"); chocolate-colored blood. Causes: dapsone, local anesthetics (benzocaine), nitrates; treat with methylene blue (avoid in G6PD deficiency).'],
      ['anemia', 'Anemia', 'PaO₂ and SaO₂ are normal; the problem is content: CaO₂ ≈ 1.34 × Hb × SaO₂. A patient with Hb 6 g/dL and SaO₂ 100% carries less O₂ than one with Hb 14 and SaO₂ 85%.']
    ],
    cap: '<b>Overview.</b> The curve links PO₂ (what the blood gas reports) to saturation (what the pulse oximeter reports) and, with hemoglobin, to O₂ content. Step through, then overlay a shift or a dyshemoglobin.'
  });
}

// ======================= 3. CO₂ transport =======================
function co2Fig() {
  const P = 'fc';
  let s = '';
  s += `<rect x="20" y="40" width="130" height="300" rx="12" class="tis"/>` + text(85, 64, 'Tissue', 'sh') + text(85, 190, 'CO₂ produced', 'sl') + text(85, 206, 'by metabolism', 'ss');
  s += `<rect x="170" y="40" width="450" height="300" rx="12" class="lum"/>` + text(395, 64, 'Capillary', 'sh');
  s += `<ellipse cx="420" cy="200" rx="160" ry="110" class="art" fill-opacity=".12" stroke-width="2"/>` + text(420, 106, 'Red blood cell', 'sl art');
  s += g({ 'data-s': '1' }, arr(150, 196, 268, 196, P) + text(212, 186, 'CO₂', 'ion'));
  s += g({ 'data-s': '2' }, box(276, 176, 120, 40, ['CO₂ + H₂O', '(carbonic anhydrase)'], 'box', 'ss') + arr(396, 196, 430, 196, P) + box(432, 176, 130, 40, 'H₂CO₃ → H⁺ + HCO₃⁻', 'box', 'ss'));
  s += g({ 'data-s': '3' }, arr(530, 216, 560, 280, P) + text(572, 296, 'HCO₃⁻ out', 'ion base', 'middle') + arr(588, 270, 556, 226, P) + text(586, 300, 'Cl⁻ in', 'ion', 'start') + text(612, 330, 'chloride shift (≈ 70% as HCO₃⁻)', 'ss', 'end'));
  s += g({ 'data-s': '4' }, arr(470, 216, 440, 254, P) + box(330, 256, 150, 40, ['H⁺ buffered by Hb', '(deoxy-Hb buffers best)'], 'box', 'ss') + box(300, 128, 170, 34, 'Carbamino-Hb (≈ 20%)', 'box', 'ss'));
  s += g({ 'data-s': '5' }, text(260, 330, 'Dissolved CO₂ (≈ 10%)', 'ss', 'middle'));
  s += g({ 'data-ov': 'haldane' }, `<rect x="170" y="346" width="450" height="40" rx="8" class="ovfill"/>` + text(395, 364, 'In the lung: O₂ binds Hb → H⁺ and CO₂ released (Haldane)', 'sl acid') + text(395, 380, 'the reactions run in reverse and CO₂ is exhaled', 'ss'));
  s += g({ 'data-ov': 'copd' }, `<rect x="170" y="346" width="450" height="40" rx="8" class="ovfill"/>` + text(395, 364, 'High FiO₂ in COPD: loss of hypoxic vasoconstriction (V/Q ↓)', 'sl acid') + text(395, 380, '+ Haldane effect → PaCO₂ rises; target SpO₂ 88–92%', 'ss'));
  s += g({ 'data-ov': 'acetaz' }, `<line x1="324" y1="184" x2="350" y2="210" class="xmark"/><line x1="324" y1="210" x2="350" y2="184" class="xmark"/>` + `<rect x="170" y="346" width="450" height="40" rx="8" class="ovfill"/>` + text(395, 364, 'Acetazolamide inhibits carbonic anhydrase (mainly renal effect):', 'sl acid') + text(395, 380, 'bicarbonaturia → metabolic acidosis → ventilatory stimulus', 'ss'));
  return pfig({
    id: 'pf-co2', prefix: 'fc', title: 'CO₂ transport: bicarbonate, chloride shift and the Haldane effect', tag: 'Stepwise · overlays', w: 640, h: 400,
    label: 'Carbon dioxide transport in blood', desc: 'Carbon dioxide diffusing from tissue into a red cell, conversion by carbonic anhydrase to bicarbonate, the chloride shift, hemoglobin buffering, carbamino compounds and dissolved CO₂, with overlays for the Haldane effect, oxygen in COPD and acetazolamide.',
    svg: s,
    steps: [
      ['CO₂ leaves the tissues', 'Metabolism produces about 200 mL of CO₂ per minute at rest; it diffuses down its gradient into capillary blood and red cells.'],
      ['Carbonic anhydrase', 'Inside red cells, carbonic anhydrase rapidly converts CO₂ and water to carbonic acid, which dissociates into H⁺ and HCO₃⁻.'],
      ['The chloride shift', 'HCO₃⁻ leaves the red cell in exchange for Cl⁻ (band 3). Most CO₂, roughly 70%, travels as plasma bicarbonate.'],
      ['Buffering and carbamino compounds', 'H⁺ is buffered by hemoglobin; deoxyhemoglobin is the better buffer, so unloading O₂ in tissues helps carry CO₂. About 20% binds directly to Hb amino groups as carbamino compounds.'],
      ['Dissolved CO₂', 'About 10% is simply dissolved; it is what PaCO₂ measures. The CO₂ dissociation curve is nearly linear, so ventilation controls PaCO₂ directly.']
    ],
    overlays: [
      ['haldane', 'Haldane effect (lung)', 'Oxygenation of Hb releases H⁺ and carbamino CO₂, driving the reactions in reverse so CO₂ is exhaled. The mirror of the Bohr effect.'],
      ['copd', 'High FiO₂ in COPD', 'O₂-induced hypercapnia is mostly from release of hypoxic pulmonary vasoconstriction (worse V/Q) and the Haldane effect, with a smaller contribution from reduced drive. Titrate O₂ to SpO₂ about 88–92% in patients at risk.'],
      ['acetaz', 'Acetazolamide', 'Carbonic anhydrase inhibition acts mainly in the proximal tubule: bicarbonaturia and a non-gap metabolic acidosis that stimulates ventilation (altitude sickness, central sleep apnea, metabolic alkalosis).']
    ],
    cap: '<b>Overview.</b> CO₂ is carried in three forms. Step through the red-cell chemistry, then overlay what happens in the lung, with oxygen in COPD, or with carbonic anhydrase inhibition.'
  });
}

export const hypox = () => section({
  id: 'pulm-vq', label: 'Section 1', title: 'V/Q matching, the A–a gradient and the five causes of hypoxemia',
  t30: [
    'Five causes: hypoventilation, low inspired O₂, diffusion limitation, V/Q mismatch, shunt.',
    'Normal A–a gradient → hypoventilation or low FiO₂; raised → lung or shunt problem.',
    'Shunt barely responds to 100% O₂; V/Q mismatch responds well.',
    'Dead space raises PaCO₂ for a given ventilation; shunt lowers PaO₂.',
    'PAO₂ = FiO₂ × (Patm − 47) − PaCO₂/0.8 (≈ 100 mmHg on room air at sea level).'
  ],
  body: '<div class="grid2">' + card('Five causes at a glance', table(['Cause', 'A–a', 'PaCO₂', 'Response to O₂', 'Examples'], [['Hypoventilation', 'Normal', '↑', 'Good', 'Opioids, NMD, OHS'], ['Low FiO₂', 'Normal', 'n/↓', 'Good', 'Altitude'], ['Diffusion', '↑', 'n/↓', 'Good', 'ILD, emphysema (exertion)'], ['V/Q mismatch', '↑', 'n/↓/↑', 'Good', 'COPD, asthma, PE'], ['Shunt', '↑', 'n/↓', 'Poor', 'Pneumonia, ARDS, AVM, PFO with RV pressure']])) +
    card('Normal values', ul(['PaO₂ about 80–100 mmHg on room air at sea level (lower with age)', 'PaCO₂ 35–45 mmHg', 'A–a gradient: roughly age/4 + 4 mmHg on room air', `${def('P/F ratio', 'PaO₂ divided by FiO₂. About 400–500 normally; ≤ 300 with bilateral opacities and a compatible cause is consistent with ARDS.')}: normally about 400–500`])) + '</div>' + aaCard,
  figs: [vqFig()],
  wrong: [
    ['Alveoli ventilated', 'Shunt (pneumonia, ARDS)', 'Perfused, unventilated alveoli', 'Refractory hypoxemia, high A–a', 'PEEP and proning recruit units; O₂ alone fails'],
    ['Perfusion reaches ventilated units', 'Pulmonary embolism', 'Dead space + V/Q mismatch from redistributed flow', 'Hypoxemia, tachypnea, low PaCO₂', 'Hypoxemia in PE is mostly V/Q mismatch, not dead space'],
    ['Adequate minute ventilation', 'Hypoventilation', 'Drug, neuromuscular or chest wall failure', 'High PaCO₂, normal A–a', 'O₂ fixes the PaO₂ but hides worsening hypercapnia'],
    ['Thin membrane, long transit time', 'Diffusion limitation', 'ILD, emphysema, PVD', 'Exertional desaturation, low DLCO', 'Walk test shows what resting gases hide']
  ],
  boxes: {
    pearl: ['Platypnea–orthodeoxia (worse sitting up): hepatopulmonary syndrome or an intracardiac shunt.', 'A normal A–a gradient with hypoxemia points away from the lungs.'],
    pit: ['On supplemental O₂ the A–a gradient is larger even in normal lungs; use the P/F ratio to trend.', 'Pulse oximetry can overestimate saturation in darker skin; check arterial gases when it matters.'],
    hy: ['Opioid-induced hypoventilation on O₂: SpO₂ looks fine while PaCO₂ climbs. Watch respiratory rate and mentation, and check a gas.']
  },
  case: { title: 'Hypoxemia that will not correct', stem: 'A 46-year-old with multilobar pneumonia has SpO₂ 86% on 15 L/min non-rebreather. PaO₂ 54 mmHg on FiO₂ close to 1.0, PaCO₂ 34.', qa: [
    ['What is the mechanism?', 'Shunt: blood perfuses consolidated, unventilated alveoli; extra inspired O₂ cannot reach it.'],
    ['What helps physiologically?', 'Recruiting alveoli: positive pressure with PEEP, prone positioning in ARDS, and treating the pneumonia.']
  ] },
  quiz: { title: 'Hypoxemia quiz', qs: [
    { stem: 'A patient on room air at sea level has PaO₂ 45 and PaCO₂ 80 mmHg. The A–a gradient is about:', opts: ['0 mmHg', '5 mmHg', '25 mmHg', '45 mmHg'], ans: 'b', exp: 'PAO₂ = 0.21 × 713 − 80/0.8 ≈ 150 − 100 = 50; A–a ≈ 50 − 45 = 5 mmHg (normal). Hypoventilation explains the hypoxemia.' },
    { stem: 'Which cause of hypoxemia responds least to 100% oxygen?', opts: ['V/Q mismatch', 'Diffusion limitation', 'Shunt', 'Hypoventilation'], ans: 'c', exp: 'Shunted blood never meets alveolar gas, so raising FiO₂ barely changes PaO₂.' },
    { stem: 'A climber at high altitude has hypoxemia with a low PaCO₂. The A–a gradient is most likely:', opts: ['Normal', 'Raised', 'Negative', 'Cannot be calculated'], ans: 'a', exp: 'Low inspired PO₂ lowers PAO₂ and PaO₂ together; the gradient is normal.' },
    { stem: 'Which finding best suggests a diffusion problem?', opts: ['Hypoxemia worse with exercise and a low DLCO', 'High PaCO₂', 'No response to O₂', 'Platypnea'], ans: 'a', exp: 'Shorter capillary transit time in exercise unmasks diffusion limitation.' },
    { stem: 'Dead space ventilation mainly causes:', opts: ['Refractory hypoxemia', 'A higher PaCO₂ for the same minute ventilation', 'Low A–a gradient', 'Polycythemia'], ans: 'b', exp: 'Ventilation of unperfused units does not remove CO₂, so more total ventilation is needed to keep PaCO₂ normal.' }
  ] },
  sources: [TEXTS.west, TEXTS.westp, REF.matthay]
});

export const o2hb = () => section({
  id: 'pulm-o2hb', label: 'Section 2', title: 'Oxygen–hemoglobin dissociation, O₂ content and delivery',
  t30: [
    'CaO₂ ≈ 1.34 × Hb × SaO₂ (+ 0.003 × PaO₂): hemoglobin carries almost all the oxygen.',
    'DO₂ = CO × CaO₂ × 10: output and Hb matter as much as saturation.',
    'Right shift (CO₂, acid, heat, 2,3-BPG) unloads O₂; left shift holds it.',
    'Below a PaO₂ of about 60 (SpO₂ 90%), saturation falls steeply.',
    'CO and MetHb fool the pulse oximeter: use co-oximetry.'
  ],
  body: '<div class="grid2">' + card('O₂ content and delivery', '<div class="formula">CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂ (mL O₂/dL)<br>Example: 1.34 × 15 × 0.98 + 0.3 ≈ 20 mL/dL<br>DO₂ = CO × CaO₂ × 10 ≈ 5 × 20 × 10 = 1000 mL/min<br>VO₂ ≈ 250 mL/min → extraction ≈ 25%</div>') +
    card('Pulse oximetry pitfalls', ul(['CO poisoning: SpO₂ falsely normal', 'MetHb: SpO₂ drifts to about 85%', 'Poor perfusion, motion, nail polish: unreliable signal', 'Skin pigmentation: occult hypoxemia more common; confirm with arterial gas', 'SpO₂ does not reflect ventilation: normal SpO₂ on O₂ can hide hypercapnia'])) + '</div>',
  figs: [o2hbFig()],
  wrong: [
    ['Hb carries O₂', 'Anemia', 'Low content with normal PaO₂ and SaO₂', 'Tachycardia, fatigue, angina', 'O₂ therapy helps little; transfuse when indicated'],
    ['CO not bound', 'Carbon monoxide poisoning', 'Competitive binding, left shift, mitochondrial toxicity', 'Headache, confusion, normal SpO₂', 'COHb on co-oximetry; 100% O₂'],
    ['Fe²⁺ heme', 'Methemoglobinemia', 'Oxidized Fe³⁺', 'Cyanosis, SpO₂ ≈ 85%, saturation gap', 'Methylene blue (not in G6PD deficiency)'],
    ['Normal 2,3-BPG', 'Massive transfusion of stored blood', 'Low 2,3-BPG → left shift', 'Impaired tissue unloading', 'Recovers over hours to days']
  ],
  boxes: {
    pearl: ['Cyanosis needs about 5 g/dL of deoxygenated Hb: easy to see in polycythemia, hard in anemia.', 'Fetal Hb has a left-shifted curve: binds O₂ across the placenta.'],
    pit: ['A normal SpO₂ does not exclude CO poisoning in a fire victim or a family with headaches in winter.'],
    hy: ['When delivery is inadequate, fix the biggest lever: output (CO), hemoglobin, then saturation.']
  },
  case: { title: 'Headache in the whole family', stem: 'A family of four presents in winter with headache and nausea. SpO₂ 99% in all. One is confused.', qa: [
    ['Why is SpO₂ normal?', 'Standard two-wavelength oximeters read carboxyhemoglobin as oxyhemoglobin.'],
    ['What confirms it and what treats it?', 'COHb by co-oximetry; 100% O₂ shortens the half-life, and hyperbaric O₂ is considered for severe cases.']
  ] },
  quiz: { title: 'O₂–Hb quiz', qs: [
    { stem: 'Which shifts the O₂–Hb curve to the left?', opts: ['Fever', 'Acidosis', 'Hypothermia', 'Increased 2,3-BPG'], ans: 'c', exp: 'Cold, alkalosis, low 2,3-BPG, CO and fetal Hb shift the curve left.' },
    { stem: 'Hb 7 g/dL, SaO₂ 98%, PaO₂ 95. Arterial O₂ content is closest to:', opts: ['5 mL/dL', '9 mL/dL', '14 mL/dL', '20 mL/dL'], ans: 'b', exp: '1.34 × 7 × 0.98 ≈ 9.2 mL/dL plus 0.3 dissolved.' },
    { stem: 'A patient given benzocaine spray has cyanosis, SpO₂ 85% and PaO₂ 280 on O₂. The diagnosis is:', opts: ['Shunt', 'Methemoglobinemia', 'CO poisoning', 'Hypoventilation'], ans: 'b', exp: 'A saturation gap with chocolate-colored blood after an oxidizing drug is methemoglobinemia.' },
    { stem: 'The P50 increases in:', opts: ['Alkalosis', 'Chronic anemia', 'CO poisoning', 'Stored blood transfusion'], ans: 'b', exp: 'Anemia raises 2,3-BPG, right-shifting the curve (higher P50).' },
    { stem: 'Why does SpO₂ fall rapidly once PaO₂ drops below about 60 mmHg?', opts: ['Hb is destroyed', 'The curve becomes steep', 'CO₂ rises', 'Diffusion fails'], ans: 'b', exp: 'Below the knee, small changes in PO₂ cause large changes in saturation.' }
  ] },
  sources: [TEXTS.west, TEXTS.nunn]
});

export const co2 = () => section({
  id: 'pulm-co2', label: 'Section 3', title: 'CO₂ transport and the Haldane effect',
  t30: [
    'About 70% of CO₂ travels as bicarbonate, about 20% as carbamino-Hb, about 10% dissolved.',
    'Carbonic anhydrase in red cells + the chloride shift make bicarbonate transport possible.',
    'Bohr: CO₂ and H⁺ unload O₂. Haldane: O₂ unloads CO₂.',
    'PaCO₂ is set by ventilation: PaCO₂ ∝ VCO₂ / alveolar ventilation.',
    'O₂-induced hypercapnia in COPD is mostly V/Q (loss of HPV) and Haldane, not just "loss of drive".'
  ],
  body: '<div class="grid2">' + card('PaCO₂ and ventilation', '<div class="formula">PaCO₂ ∝ VCO₂ / VA<br>VA = (VT − VD) × RR<br>Dead-space fraction VD/VT ≈ 0.3 normally</div><p class="note">Rapid shallow breathing wastes a larger fraction of each breath on dead space: the same minute ventilation clears less CO₂.</p>') +
    card('Acid–base link', ul(['Acute respiratory acidosis: HCO₃⁻ rises about 1 per 10 mmHg PaCO₂', 'Chronic (renal compensation over days): about 3.5–4 per 10', 'A higher-than-expected HCO₃⁻ means chronic retention or an added metabolic alkalosis'])) + '</div>',
  figs: [co2Fig()],
  wrong: [
    ['Ventilation matches CO₂ production', 'Hypercapnic respiratory failure', 'Low VA (drive, pump, load) or high dead space', 'Somnolence, asterixis, acidosis', 'NIV for COPD exacerbation with acidosis'],
    ['Carbonic anhydrase active', 'CA inhibitor (acetazolamide)', 'Renal bicarbonaturia', 'Non-gap acidosis, paresthesia', 'Used for altitude, CSA, contraction alkalosis'],
    ['Appropriate O₂ titration', 'O₂-induced hypercapnia', 'Loss of HPV + Haldane', 'Rising PaCO₂ and drowsiness on high FiO₂', 'Target SpO₂ 88–92% in at-risk patients']
  ],
  boxes: {
    pearl: ['End-tidal CO₂ is lower than PaCO₂ by the dead-space gap; a widening gap suggests PE or low output.'],
    pit: ['Hyperventilating a patient with chronic CO₂ retention to a "normal" PaCO₂ causes post-hypercapnic metabolic alkalosis.'],
    hy: ['In a COPD exacerbation, give controlled O₂ (Venturi or titrated nasal) and recheck gases within an hour or so.']
  },
  case: { title: 'Drowsy on high-flow oxygen', stem: 'A 72-year-old with COPD arrives by ambulance on 15 L/min O₂, SpO₂ 99%, drowsy. PaCO₂ 88 mmHg, pH 7.21.', qa: [
    ['What happened?', 'High FiO₂ released hypoxic vasoconstriction (worsening V/Q) and, via the Haldane effect, displaced CO₂ from Hb, raising PaCO₂ and causing acute-on-chronic respiratory acidosis.'],
    ['What next?', 'Titrate O₂ to SpO₂ 88–92% and start non-invasive ventilation for the acidosis.']
  ] },
  quiz: { title: 'CO₂ transport quiz', qs: [
    { stem: 'Most CO₂ is transported in blood as:', opts: ['Dissolved CO₂', 'Carbamino-Hb', 'Bicarbonate', 'Carbonic acid'], ans: 'c', exp: 'Roughly 70% travels as plasma bicarbonate after the chloride shift.' },
    { stem: 'The Haldane effect describes:', opts: ['O₂ binding promoting CO₂ release', 'CO₂ promoting O₂ release', 'Chloride entering red cells', 'Hypoxic vasoconstriction'], ans: 'a', exp: 'Oxygenation of Hb lowers its CO₂ and H⁺ binding (the Bohr effect is the converse).' },
    { stem: 'Halving alveolar ventilation at constant CO₂ production will change PaCO₂ from 40 to about:', opts: ['20', '40', '60', '80'], ans: 'd', exp: 'PaCO₂ is inversely proportional to alveolar ventilation.' },
    { stem: 'Rapid shallow breathing raises PaCO₂ mainly by:', opts: ['Increasing CO₂ production', 'Increasing the dead-space fraction', 'Inhibiting carbonic anhydrase', 'Left-shifting the O₂ curve'], ans: 'b', exp: 'A fixed anatomic dead space takes up more of each small breath.' },
    { stem: 'Expected HCO₃⁻ after 5 days of PaCO₂ 60 mmHg (baseline 24) is about:', opts: ['24', '26', '31', '40'], ans: 'c', exp: 'Chronic compensation ≈ 3.5–4 mmol/L per 10 mmHg: 24 + 2 × 3.5 ≈ 31.' }
  ] },
  sources: [TEXTS.west, TEXTS.boron]
});

// Assembles lytes/tools.html: electrolyte and acid–base calculators with two interactive figures.
// Run: node content/lytes/tools.mjs
import { page, writeOut, pfig, card, ul, table, def, quiz } from '../../build/author/html.mjs';
import { scale, text, g, line, poly } from '../../build/author/svg.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';
import { REF } from './refs.mjs';

const row = (id, label, attrs) => `<div class="calcrow"><label for="${id}">${label}</label><input id="${id}" type="number" ${attrs}></div>`;
const sel = (id, label, opts) => `<div class="calcrow"><label for="${id}">${label}</label><select id="${id}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
const out = (id, cap) => `<div class="score-out"><div class="smallcaps">${cap}</div><div class="score" id="${id}-total">-</div><div class="interp" id="${id}-interp"></div></div><button class="btn-reset" type="button" data-reset="${id}">Reset to example</button>`;

// ======================= Gamblegram figure =======================
function gambleFig() {
  const Y = v => 330 - v * 2, X1 = 170, X2 = 300, W = 100;
  const seg = (x, v0, v1, cls, l, attrs = {}) => g(attrs, `<rect x="${x}" y="${Y(v1)}" width="${W}" height="${(v1 - v0) * 2}" class="${cls}" fill-opacity=".35" stroke-width="1.5"/>` + (l ? text(x + W / 2, (Y(v0) + Y(v1)) / 2 + 4, l, 'sl') : ''));
  const anions = (cl, h, ag, attrs, gapCls = 'fat') => g(attrs, seg(X2, 0, cl, 'base', 'Cl⁻ ' + cl) + seg(X2, cl, cl + h, 'horm', 'HCO₃⁻ ' + h) + seg(X2, cl + h, cl + h + ag, gapCls, 'gap ' + ag));
  let s = text(X1 + W / 2, 40, 'Cations', 'sh') + text(X2 + W / 2, 40, 'Anions', 'sh') + seg(X1, 0, 140, 'art', 'Na⁺ 140') + line(150, 330, 420, 330, ' style="stroke:var(--c-mut)"');
  const ALL = 'hag nag alb mix';
  s += anions(104, 24, 12, { 'data-ovhide': ALL });
  s += stepBox('1', ALL, 350, 'Electroneutrality: total cations = total anions', 'sodium dominates the cations; potassium is often left out');
  s += stepBox('2', ALL, 350, 'Measured anions: chloride and bicarbonate', 'together they account for most, but not all, of the anions');
  s += stepBox('3', ALL, 350, 'The gap = Na⁺ − (Cl⁻ + HCO₃⁻): unmeasured anions', 'mostly albumin, plus phosphate, sulfate and organic anions (normal about 8–12)');
  s += stepBox('4', ALL, 350, 'An added acid (H⁺A⁻): H⁺ consumes HCO₃⁻, A⁻ stays', 'HCO₃⁻ falls and the gap rises by about the same amount');
  s += stepBox('5', ALL, 350, 'Lose HCO₃⁻ instead (diarrhea, RTA): Cl⁻ rises to fill the space', 'HCO₃⁻ falls but the gap stays normal: hyperchloremic acidosis');
  s += g({ 'data-s': '3' }, text(X2 + W + 14, Y(134), '← unmeasured', 'ss', 'start'));
  s += anions(104, 12, 24, { 'data-ov': 'hag' }, 'acid') + sumBox('hag', 350, 'High-gap acidosis (DKA): HCO₃⁻ 12, gap 24: Δgap 12 = ΔHCO₃⁻ 12, ratio 1', 'MUDPILES is dated; think GOLDMARK: glycols, oxoproline, L- and D-lactate, methanol, aspirin, renal failure, ketones');
  s += anions(116, 12, 12, { 'data-ov': 'nag' }) + sumBox('nag', 350, 'Normal-gap acidosis (diarrhea): HCO₃⁻ 12, Cl⁻ 116, gap 12', 'Urine anion gap separates GI loss (negative) from renal tubular acidosis (positive)');
  s += anions(110, 24, 6, { 'data-ov': 'alb' }) + sumBox('alb', 350, 'Albumin 1.6 g/dL: normal gap is only about 6 here', 'Add 2.5 to the gap for each 1 g/dL of albumin below 4, or a lactic acidosis can hide');
  s += anions(92, 24, 24, { 'data-ov': 'mix' }, 'acid') + sumBox('mix', 350, 'DKA plus vomiting: gap 24 but HCO₃⁻ still 24: Δgap 12, ΔHCO₃⁻ 0', 'Δ/Δ above 2: a metabolic alkalosis is hiding the acidosis; a normal HCO₃⁻ does not exclude acidosis');
  s += text(440, 120, 'gap = Na − (Cl + HCO₃)', 'sl', 'start') + text(440, 140, 'Δ/Δ = (gap − 12) / (24 − HCO₃)', 'ss', 'start') + text(440, 158, 'corrected gap =', 'ss', 'start') + text(440, 172, 'gap + 2.5 × (4 − albumin)', 'ss', 'start');
  return pfig({
    id: 'pf-gamble', title: 'The anion gap as a picture (Gamblegram)', tag: 'Stepwise · acidosis overlays', w: 640, h: 404,
    label: 'Gamblegram of cations and anions with the anion gap',
    desc: 'Two stacked columns of equal height: sodium 140 on the cation side, and chloride, bicarbonate and the anion gap on the anion side, with overlays for a high anion gap acidosis, a normal gap acidosis, hypoalbuminemia and a mixed high gap acidosis with metabolic alkalosis.',
    svg: s,
    steps: [
      ['Electroneutrality', 'Plasma carries equal positive and negative charge.'],
      ['Measured anions', 'Chloride and bicarbonate are measured on a basic panel.'],
      ['The gap', 'The difference is mainly albumin; low albumin lowers the normal gap.'],
      ['Gap acidosis', 'Organic acids (ketoacids, lactate, toxic-alcohol metabolites) add an unmeasured anion.'],
      ['Non-gap acidosis', 'Bicarbonate lost from gut or kidney is replaced by chloride.']
    ],
    overlays: [
      ['hag', 'High gap', 'Check the osmolal gap and ketones; measure lactate.'],
      ['nag', 'Normal gap', 'GI loss, RTA, saline resuscitation, ureteral diversion, early CKD, carbonic anhydrase inhibitors.'],
      ['alb', 'Low albumin', 'The commonest reason a gap acidosis is missed in hospital.'],
      ['mix', 'Mixed (Δ/Δ)', 'The ratio is a clue, not proof: individual variation is wide (Rastegar 2007).']
    ],
    cap: '<b>Overview.</b> The anion gap is bookkeeping: what is missing from the measured anions. Step through it, then overlay a disorder.'
  });
}

// ======================= Sodium correction figure =======================
function naFig() {
  const fx = scale(0, 48, 90, 610), fy = scale(108, 136, 310, 60);
  const P = pts => poly(pts.map(([t, v]) => [fx(t), fy(v)]));
  let s = line(90, 310, 610, 310, ' style="stroke:var(--c-mut)"') + line(90, 60, 90, 310, ' style="stroke:var(--c-mut)"');
  [0, 6, 12, 24, 36, 48].forEach(h => { s += line(fx(h), 60, fx(h), 314, ' style="stroke:var(--line)" stroke-dasharray="2 5"') + text(fx(h), 328, h + ' h', 'ss'); });
  [110, 115, 120, 125, 130, 135].forEach(v => { s += text(80, fy(v) + 4, v, 'ss', 'end'); });
  s += text(36, 185, 'Serum Na⁺ (mmol/L)', 'ss', 'middle', ' transform="rotate(-90 36 185)"');
  // safe band and limits
  s += `<path d="${P([[0, 112], [24, 116], [48, 120], [48, 128], [24, 120], [0, 112]])} Z" class="horm" fill-opacity=".14" stroke="none"/>`;
  s += g({ 'data-ovhide': 'risk' }, `<path d="${P([[0, 112], [24, 122], [48, 130]])}" class="ln acid" stroke-dasharray="6 4"/>` + text(fx(6), fy(123.5), 'limit +10 in first 24 h', 'ss acid', 'start'));
  s += P([[0, 112], [6, 114], [24, 118], [48, 124]]).replace(/^/, '<path d="') + '" class="ln" style="stroke:var(--c-ink)" stroke-width="2.6"/>';
  s += text(fx(40), fy(115), 'target +4 to +8 per day', 'ss horm');
  const ALL = 'severe over risk';
  s += stepBox('1', ALL, 346, 'Chronic hyponatremia (over 48 h): the brain has adapted', 'it has shed osmoles; raising Na⁺ too fast shrinks cells → osmotic demyelination');
  s += stepBox('2', ALL, 346, 'Aim for a modest daily rise, about 4–8 mmol/L per 24 h', 'enough to reduce risk from hyponatremia, well below the limit');
  s += stepBox('3', ALL, 346, 'Hard limit: about 10 mmol/L in the first 24 h (8 if high risk)', 'then about 8 mmol/L in each further 24 h (Spasovski 2014; Verbalis 2013)');
  s += stepBox('4', ALL, 346, 'Measure Na⁺ every 2–4 h while correcting actively', 'and watch urine output: a brisk dilute diuresis predicts overshoot');
  s += stepBox('5', ALL, 346, 'Formulas estimate one liter at a time; the kidney decides the rest', 'once ADH falls (volume restored, drug stopped) free-water excretion can raise Na⁺ fast');
  s += g({ 'data-ov': 'severe' }, `<path d="${P([[0, 112], [1, 115], [3, 117], [24, 120], [48, 126]])}" class="ln acid" stroke-width="2.8"/>` + text(fx(3) + 8, fy(117) - 8, '3% bolus: +4–6 in hours', 'sl acid', 'start'));
  s += sumBox('severe', 346, 'Severe symptoms (seizure, coma): hypertonic saline bolus to raise Na⁺ by about 4–6 quickly', 'that rise counts toward the daily limit; then slow down for the rest of the day');
  s += g({ 'data-ov': 'over' }, `<path d="${P([[0, 112], [6, 116], [14, 123], [20, 126], [24, 123], [36, 124], [48, 127]])}" class="ln acid" stroke-width="2.8"/>` + text(fx(20) + 8, fy(126) - 8, 'aquaresis: overshoot', 'sl acid', 'start') + text(fx(24) + 8, fy(122.5) + 16, 're-lower: D5W ± desmopressin', 'ss acid', 'start'));
  s += sumBox('over', 346, 'Overcorrection: thiazide stopped, volume restored or cortisol replaced → dilute diuresis', 're-lower with D5W and desmopressin, or start a desmopressin "clamp" pre-emptively in high-risk patients');
  s += g({ 'data-ov': 'risk' }, `<path d="${P([[0, 112], [24, 120], [48, 128]])}" class="ln acid" stroke-width="2.4" stroke-dasharray="6 4"/>` + text(fx(6), fy(121.5), 'limit +8 per 24 h', 'ss acid', 'start'));
  s += sumBox('risk', 346, 'High ODS risk: Na⁺ ≤105, alcohol use, malnutrition, low K⁺, liver disease', 'aim at the lower end (4–6) and do not exceed about 8 mmol/L in any 24 h');
  return pfig({
    id: 'pf-nacorr', title: 'Correcting chronic hyponatremia: speed limits', tag: 'Stepwise · scenario overlays', w: 640, h: 400,
    label: 'Serum sodium over 48 hours of hyponatremia correction',
    desc: 'Serum sodium plotted over 48 hours starting at 112, with a shaded target band of 4 to 8 mmol/L rise per day, a dashed upper limit of 10 mmol/L in the first day, and overlays for an initial hypertonic bolus for severe symptoms, an overcorrection from water diuresis with re-lowering, and the stricter limit for patients at high risk of osmotic demyelination.',
    svg: s,
    steps: [
      ['Adaptation', 'Brain cells lose electrolytes and organic osmolytes within about 48 hours, restoring volume; recovering them takes days.'],
      ['Target', 'A daily rise of about 4–8 mmol/L treats the risk of hyponatremia without approaching the limit.'],
      ['Limit', 'Exceeding about 10 mmol/L in a day (8 if high risk) raises the risk of osmotic demyelination, which appears 2–6 days later.'],
      ['Monitoring', 'Check sodium frequently while giving hypertonic saline or once a diuresis starts.'],
      ['Formula limits', 'The Adrogué–Madias formula assumes a closed system; urine losses make it underestimate the change.']
    ],
    overlays: [
      ['severe', 'Severe symptoms', 'Cerebral edema needs a fast small rise: a few mmol/L is usually enough to stop seizures.'],
      ['over', 'Overcorrection', 'Re-lowering after an overshoot is reasonable practice; act early, not after symptoms.'],
      ['risk', 'High ODS risk', 'Alcohol use, malnutrition, hypokalemia and very low sodium make the brain less tolerant of correction.']
    ],
    cap: '<b>Overview.</b> In chronic hyponatremia, the danger shifts from the low sodium to the speed of correction. Step through the limits, then overlay a scenario.'
  });
}

// ======================= calculators =======================
const abgCard = `<div class="scoregrid"><div class="scorecard" id="abg"><h3>Stepwise acid–base interpreter</h3>
${row('abg-ph', 'pH', 'min="6.5" max="7.9" step="0.01" value="7.22"')}
${row('abg-pco2', 'PaCO₂ (mmHg)', 'min="5" max="150" step="1" value="24"')}
${row('abg-hco3', 'HCO₃⁻ (mmol/L)', 'min="1" max="60" step="1" value="10"')}
${row('abg-na', 'Na⁺ (mmol/L)', 'min="90" max="190" step="1" value="136"')}
${row('abg-cl', 'Cl⁻ (mmol/L)', 'min="50" max="150" step="1" value="100"')}
${row('abg-alb', 'Albumin (g/dL)', 'min="0.5" max="6" step="0.1" value="4.0"')}
${sel('abg-time', 'If respiratory: timing', [['a', 'Acute (hours)'], ['c', 'Chronic (days)']])}
${row('abg-osm', 'Measured osmolality (optional)', 'min="200" max="500" step="1" placeholder="mOsm/kg"')}
${row('abg-glu', 'Glucose (mg/dL, for osmolal gap)', 'min="10" max="3000" step="1" placeholder="mg/dL"')}
${row('abg-bun', 'BUN (mg/dL, for osmolal gap)', 'min="1" max="300" step="1" placeholder="mg/dL"')}
${out('abg', 'Primary disorder · compensation · anion gap')}
<p class="note">Normal values used: pH 7.40, PaCO₂ 40, HCO₃⁻ 24, anion gap 12 (albumin-corrected). Compensation rules after Berend 2014; ranges are approximate.<!-- VERIFY: compensation rules (VERIFY.md #99) --></p></div>
<div class="scorecard"><h3>The six steps</h3><ol><li><b>Acidemia or alkalemia?</b> pH below 7.35 or above 7.45.</li><li><b>Primary process:</b> does HCO₃⁻ or PaCO₂ explain the pH?</li><li><b>Compensation:</b> is the other value where it should be? If not, there is a second disorder.</li><li><b>Anion gap,</b> always, corrected for albumin, even if pH and HCO₃⁻ look normal.</li><li><b>Δ/Δ</b> in a gap acidosis: hidden non-gap acidosis or metabolic alkalosis?</li><li><b>Osmolal gap</b> in an unexplained gap acidosis: toxic alcohols.</li></ol></div></div>`;

const compTable = table(['Primary disorder', 'Expected compensation', 'If outside the range'], [
  ['Metabolic acidosis', 'PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2) — Winters', 'Higher: + respiratory acidosis; lower: + respiratory alkalosis'],
  ['Metabolic alkalosis', 'PaCO₂ rises about 0.7 per 1 mmol/L HCO₃⁻ rise', 'Rarely above about 55 mmHg from compensation alone'],
  ['Respiratory acidosis', 'HCO₃⁻ rises 1 (acute) or about 3.5–4 (chronic) per 10 mmHg PaCO₂', 'Bigger rise: + metabolic alkalosis'],
  ['Respiratory alkalosis', 'HCO₃⁻ falls 2 (acute) or about 4–5 (chronic) per 10 mmHg PaCO₂', 'Bigger fall: + metabolic acidosis']
]);

const naCard = `<div class="scoregrid"><div class="scorecard" id="nacalc"><h3>Sodium: corrected value, expected change per liter, free-water deficit</h3>
${row('na-na', 'Serum Na⁺ (mmol/L)', 'min="95" max="190" step="1" value="118"')}
${row('na-glu', 'Glucose (mg/dL)', 'min="20" max="3000" step="1" value="100"')}
${row('na-wt', 'Weight (kg)', 'min="20" max="300" step="1" value="70"')}
${sel('na-pt', 'Patient', [['0.6', 'Adult man (TBW 0.6)'], ['0.5', 'Adult woman (TBW 0.5)'], ['0.5', 'Older man (TBW 0.5)'], ['0.45', 'Older woman (TBW 0.45)']])}
${sel('na-fl', 'Infusate', [['513', '3% NaCl (513)'], ['154', '0.9% NaCl (154)'], ['130', 'Lactated Ringer’s (130)'], ['77', '0.45% NaCl (77)'], ['0', 'D5W / free water (0)']])}
${row('na-k', 'K⁺ added to infusate (mmol/L)', 'min="0" max="80" step="1" value="0"')}
${row('na-goal', 'Planned change in 24 h (mmol/L)', 'min="1" max="12" step="1" value="6"')}
${out('nacalc', 'TBW · Δ Na⁺ per liter · liters for the planned change')}
<p class="note">Adrogué–Madias: ΔNa⁺ per liter = (infusate Na⁺ + K⁺ − serum Na⁺) / (TBW + 1). It ignores urine and insensible losses, so measure sodium often. Glucose correction: 1.6 (classic) and 2.4 (Hillier 1999) mmol/L per 100 mg/dL above 100.</p></div>
<div class="scorecard"><h3>Rate limits (chronic disorders)<!-- VERIFY: sodium correction limits (VERIFY.md #100) --></h3>${table(['Situation', 'Aim', 'Do not exceed'], [
  ['Hyponatremia, usual risk', '4–8 mmol/L per 24 h', 'about 10 (first 24 h), then 8 per 24 h'],
  ['Hyponatremia, high ODS risk', '4–6 mmol/L per 24 h', '8 in any 24 h'],
  ['Severe symptoms', '+4–6 quickly with 3% saline', 'counts toward the daily limit'],
  ['Chronic hypernatremia', 'about 10 mmol/L per day', 'about 0.5 mmol/L per hour']
])}<p class="note">Severe symptoms: 3% NaCl 150 mL over 20 min, repeated (Spasovski 2014), or 100 mL over 10 min up to three times (Verbalis 2013).</p></div></div>`;

const miscCard = `<div class="scoregrid"><div class="scorecard" id="misc"><h3>Corrected calcium and urine anion gap</h3>
${row('m-ca', 'Total calcium (mg/dL)', 'min="2" max="20" step="0.1" value="7.6"')}
${row('m-alb', 'Albumin (g/dL)', 'min="0.5" max="6" step="0.1" value="2.0"')}
${row('m-una', 'Urine Na⁺ (mmol/L, optional)', 'min="0" max="300" step="1" placeholder="mmol/L"')}
${row('m-uk', 'Urine K⁺ (mmol/L, optional)', 'min="0" max="300" step="1" placeholder="mmol/L"')}
${row('m-ucl', 'Urine Cl⁻ (mmol/L, optional)', 'min="0" max="400" step="1" placeholder="mmol/L"')}
${out('misc', 'Corrected calcium · urine anion gap')}
<p class="note">Corrected Ca = Ca + 0.8 × (4 − albumin). It is an estimate: measure ionized calcium in critical illness, CKD or when the answer changes management. The urine anion gap is unreliable with ketonuria, high urine sodium avidity (volume depletion) or unmeasured anions such as toluene metabolites.</p></div>
<div class="scorecard"><h3>Reading the urine anion gap</h3><ul class="checklist"><li>Uses urine Na⁺ + K⁺ − Cl⁻ as a surrogate for ammonium.</li><li><b>Negative</b> (chloride high, NH₄⁺ high): the kidney is excreting acid → GI bicarbonate loss.</li><li><b>Positive</b> in a non-gap acidosis: low NH₄⁺ → distal (type 1) or type 4 RTA.</li><li>Proximal (type 2) RTA: variable; look for glycosuria with normal glucose, phosphaturia.</li></ul></div></div>`;

const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
abg:function(){
  var ph=num('abg-ph'),pc=num('abg-pco2'),h=num('abg-hco3'),na=num('abg-na'),cl=num('abg-cl'),alb=num('abg-alb'),chronic=$('abg-time').value==='c',osm=num('abg-osm'),glu=num('abg-glu'),bun=num('abg-bun');
  if(![ph,pc,h].every(isFinite)){$('abg-total').textContent='-';$('abg-interp').textContent='Enter pH, PaCO₂ and HCO₃⁻.';return;}
  var hh=24*pc/h,phc=-Math.log10(hh*1e-9),x='',prim='',out=[];
  if(Math.abs(phc-ph)>0.03)x+='<span class="subtle">Values do not fit Henderson–Hasselbalch (calculated pH '+phc.toFixed(2)+'): check for a transcription or sampling error.</span><br>';
  if(ph<7.35){prim=h<22&&!(pc>45&&h>=20)?'Metabolic acidosis':pc>45?'Respiratory acidosis':'Acidemia (mixed)';}
  else if(ph>7.45){prim=h>26&&!(pc<35&&h<=26)?'Metabolic alkalosis':pc<35?'Respiratory alkalosis':'Alkalemia (mixed)';}
  else prim=(h<22&&pc<35)||(h>26&&pc>45)?'Normal pH with abnormal HCO₃⁻ and PaCO₂: mixed disorder (or full chronic compensation)':h<22||h>26||pc<35||pc>45?'Normal pH: mixed disorder likely':'pH, PaCO₂ and HCO₃⁻ all normal';
  x+=tier(prim.indexOf('pH, PaCO')===0?'low':'high',prim)+' ';
  if(prim==='Metabolic acidosis'||(ph<=7.45&&h<22&&pc<40)){var e=1.5*h+8;x+='Winters expected PaCO₂ '+Math.round(e-2)+'–'+Math.round(e+2)+' mmHg: '+(pc>e+2?'<b>measured higher → added respiratory acidosis.</b>':pc<e-2?'<b>measured lower → added respiratory alkalosis.</b>':'appropriate compensation.');}
  else if(prim==='Metabolic alkalosis'){var e2=40+0.7*(h-24);x+='Expected PaCO₂ about '+Math.round(e2-2)+'–'+Math.round(e2+2)+' mmHg: '+(pc>e2+2?'<b>higher → added respiratory acidosis.</b>':pc<e2-2?'<b>lower → added respiratory alkalosis.</b>':'appropriate compensation.');}
  else if(prim==='Respiratory acidosis'){var eh=24+(chronic?3.75:1)*(pc-40)/10;x+='Expected HCO₃⁻ ('+(chronic?'chronic':'acute')+') about '+Math.round(eh)+': '+(h>eh+3?'<b>higher → added metabolic alkalosis.</b>':h<eh-3?'<b>lower → added metabolic acidosis.</b>':'appropriate compensation.');}
  else if(prim==='Respiratory alkalosis'){var el=24-(chronic?4.5:2)*(40-pc)/10;x+='Expected HCO₃⁻ ('+(chronic?'chronic':'acute')+') about '+Math.round(el)+': '+(h>el+3?'<b>higher → added metabolic alkalosis.</b>':h<el-3?'<b>lower → added metabolic acidosis.</b>':'appropriate compensation.');}
  var agTxt='-';
  if(isFinite(na)&&isFinite(cl)){var ag=na-cl-h,agc=isFinite(alb)?ag+2.5*(4-alb):ag;agTxt='AG '+Math.round(ag)+(isFinite(alb)&&alb!==4?' (corr '+Math.round(agc)+')':'');
    x+='<br>'+(agc>12?tier('high','Raised anion gap')+' ':'Anion gap not raised. ');
    if(agc>12){var dd=h<24?(agc-12)/(24-h):Infinity;x+=dd===Infinity?'Gap acidosis with a normal or high HCO₃⁻: <b>concurrent metabolic alkalosis</b>.':'Δ/Δ '+dd.toFixed(1)+': '+(dd<1?'<b>added non-gap acidosis.</b>':dd>2?'<b>added metabolic alkalosis</b> (or chronic respiratory acidosis).':'pure anion-gap acidosis.');}
    else if(h<22)x+='Low HCO₃⁻ with a normal gap: non-gap (hyperchloremic) acidosis or compensation for respiratory alkalosis.';}
  if(isFinite(osm)&&isFinite(na)&&isFinite(glu)&&isFinite(bun)){var co=2*na+glu/18+bun/2.8,og=osm-co;x+='<br>Calculated osmolality '+Math.round(co)+', osmolal gap '+Math.round(og)+': '+(og>10?tier('high','raised')+' consider methanol, ethylene glycol, isopropanol (no acidosis), ethanol, mannitol, propylene glycol.':'not raised.');}
  $('abg-total').textContent=(prim.indexOf('pH, PaCO')===0?'Normal gas':prim.indexOf('Normal pH')===0?'Mixed (normal pH)':prim)+' · '+agTxt;
  $('abg-interp').innerHTML=x;
},
nacalc:function(){
  var na=num('na-na'),glu=num('na-glu'),wt=num('na-wt'),f=parseFloat($('na-pt').value),inf=parseFloat($('na-fl').value),k=num('na-k'),goal=num('na-goal');
  if(![na,wt].every(isFinite)){$('nacalc-total').textContent='-';$('nacalc-interp').textContent='Enter sodium and weight.';return;}
  if(!isFinite(k))k=0;var tbw=f*wt,d=(inf+k-na)/(tbw+1),x='';
  if(isFinite(glu)&&glu>100){x+='Corrected Na⁺ for glucose '+glu+': '+Math.round(na+1.6*(glu-100)/100)+' (×1.6) to '+Math.round(na+2.4*(glu-100)/100)+' (×2.4). ';}
  var lit=isFinite(goal)&&Math.abs(d)>0.05?(na>145?-goal:goal)/d:NaN;
  $('nacalc-total').textContent='TBW '+tbw.toFixed(0)+' L · '+(d>=0?'+':'')+d.toFixed(1)+' per L · '+(isFinite(lit)&&lit>0?lit.toFixed(1)+' L':'n/a');
  if(na<135){x+=tier(na<=120?'high':'mid',na<=120?'Severe hyponatremia':'Hyponatremia')+' One liter of this fluid changes Na⁺ by about '+d.toFixed(1)+' mmol/L. ';
    if(d<=0)x+='This fluid will not raise sodium (it may lower it in SIADH if urine is more concentrated). ';
    else if(isFinite(lit))x+='About '+lit.toFixed(1)+' L would give +'+goal+' mmol/L before urine losses: '+(lit<1?'give it as measured aliquots, ':'')+'recheck Na⁺ every 2–4 h. ';
    if(goal>8)x+='<br>'+tier('high','Above 8 mmol/L/24 h')+' exceeds the limit for high-risk patients; above 10 exceeds the usual first-day limit.';
    if(inf===154)x+='<br><span class="subtle">Isotonic saline raises sodium only in hypovolemia; in SIADH the salt is excreted and water retained.</span>';}
  else if(na>145){var fwd=tbw*(na/140-1);x+=tier('high','Hypernatremia')+' Free-water deficit about '+fwd.toFixed(1)+' L (TBW × (Na/140 − 1)), plus ongoing losses. One liter of this fluid changes Na⁺ by about '+d.toFixed(1)+' mmol/L'+(d>=0?': <b>it will not lower sodium; choose a hypotonic fluid (D5W, 0.45% NaCl).</b>':(isFinite(lit)?'; about '+lit.toFixed(1)+' L lowers it by '+goal+' before losses.':'.'))+' Chronic: lower by about 10 mmol/L per day.';}
  else x+=tier('low','Normal sodium')+' One liter of this fluid changes Na⁺ by about '+d.toFixed(1)+' mmol/L.';
  $('nacalc-interp').innerHTML=x;
},
misc:function(){
  var ca=num('m-ca'),alb=num('m-alb'),una=num('m-una'),uk=num('m-uk'),ucl=num('m-ucl'),x='',t=[];
  if(isFinite(ca)&&isFinite(alb)){var cc=ca+0.8*(4-alb);t.push('Ca '+cc.toFixed(1));x+='Corrected calcium '+cc.toFixed(1)+' mg/dL'+(cc<8.5?' (low).':cc>10.5?' (high).':' (in range).')+' ';}
  if([una,uk,ucl].every(isFinite)){var ug=una+uk-ucl;t.push('UAG '+(ug>0?'+':'')+Math.round(ug));x+='<br>Urine anion gap '+(ug>0?'+':'')+Math.round(ug)+': '+(ug<0?'negative → ammonium excretion intact → GI bicarbonate loss likely.':'positive → low ammonium → consider distal (type 1) or type 4 RTA.');}
  $('misc-total').textContent=t.length?t.join(' · '):'-';$('misc-interp').innerHTML=x||'Enter calcium and albumin, and urine electrolytes if available.';
}});
</script>
`;

const intro = `<section class="section searchable" id="lytes-intro">
<div class="clinical-label">Start here</div>
<h2>Electrolyte and acid–base tools</h2>
<p>Calculators that show their working, next to the two pictures that make them make sense. Enter values from the chart; every interpretation names the rule it used. The physiology behind sodium, potassium and renal acid handling lives on the <a href="../renal/physiology.html#renal-nawater">nephrology page</a>; the RTA types and the original anion gap figure are in <a href="../renal/physiology.html#renal-acidbase">renal acid–base</a>.</p>
<div class="phys-organs"><a href="#lytes-ab">Acid–base<span>Stepwise ABG, Winters, Δ/Δ</span></a><a href="#lytes-na">Sodium<span>Correction rates, per-liter change</span></a><a href="#lytes-misc">Calcium, urine gap<span>Quick checks</span></a><a href="#lytes-sources">Sources<span>Guidelines and reviews</span></a></div>
<div class="callout warn"><b>Calculators support, not replace, judgment.</b> Formulas assume steady state and ignore ongoing losses; re-measure rather than trust a predicted value.</div>
</section>`;

const ab = `<section class="section searchable" id="lytes-ab">
<div class="clinical-label">Tool 1</div>
<h2>Acid–base: anion gap, delta-delta, Winters and compensation</h2>
${abgCard}
<h3>Expected compensation</h3>
${compTable}
${gambleFig()}
<div class="grid2">${card('Raised anion gap: GOLDMARK', ul(['<b>G</b>lycols (ethylene, propylene)', '<b>O</b>xoproline (chronic acetaminophen, malnutrition)', '<b>L</b>-lactate and <b>D</b>-lactate (short bowel)', '<b>M</b>ethanol', '<b>A</b>spirin', '<b>R</b>enal failure', '<b>K</b>etoacidosis (diabetic, alcoholic, starvation)']))}${card('Normal gap', ul(['Diarrhea, fistulas, ureteral diversion', 'Renal tubular acidosis (types 1, 2, 4)', 'Large-volume saline', 'Carbonic anhydrase inhibitors (acetazolamide, topiramate)', 'Early CKD', 'Recovery phase of DKA (ketones lost in urine)']))}</div>
<p class="note">${def('Osmolal gap', 'Measured minus calculated osmolality (2 × Na + glucose/18 + BUN/2.8). A gap above about 10 suggests an unmeasured osmole such as a toxic alcohol; it falls as the alcohol is metabolized, so a normal gap late does not exclude poisoning.')} and ${def('Δ/Δ', 'Change in anion gap divided by change in bicarbonate from normal. Wide individual variation: use it as a prompt to look for a second disorder, not as proof.')} are the two bedside follow-ups to a raised gap.</p>
${quiz('Acid–base check', [
  { stem: 'pH 7.25, HCO₃⁻ 12, PaCO₂ 36:', opts: ['Appropriate compensation', 'Added respiratory acidosis', 'Added respiratory alkalosis', 'Pure respiratory acidosis'], ans: 'b', exp: 'Winters 24–28; 36 is too high.' },
  { stem: 'Na 140, Cl 100, HCO₃⁻ 24, albumin 4, ketones positive. Anion gap:', opts: ['8', '12', '16', '24'], ans: 'c', exp: 'Raised gap with normal HCO₃⁻: hidden metabolic alkalosis.' },
  { stem: 'Albumin 2.0 g/dL, measured gap 10. Corrected gap:', opts: ['10', '12', '15', '20'], ans: 'c', exp: '10 + 2.5 × 2.' },
  { stem: 'Negative urine anion gap in a non-gap acidosis suggests:', opts: ['Distal RTA', 'Diarrhea', 'Type 4 RTA', 'Toluene'], ans: 'b', exp: 'Ammonium excretion intact.' }
])}
<div class="sourcebox"><span class="smallcaps">Sources</span><ol><li>${REF.berend}</li><li>${REF.kraut}</li><li>${REF.rastegar}</li></ol></div>
</section>`;

const na = `<section class="section searchable" id="lytes-na">
<div class="clinical-label">Tool 2</div>
<h2>Sodium: correction rates, infusate effect and free-water deficit</h2>
${naCard}
${naFig()}
<div class="grid2">${card('Before you calculate', ul(['Is it real? Hyperglycemia (translocational) and severe hyperlipidemia or paraproteinemia (pseudohyponatremia on indirect assays).', 'Acute (under 48 h, e.g. marathon, ecstasy, post-operative) or chronic? Chronic unless proven otherwise.', 'Symptoms decide speed: severe symptoms get hypertonic saline now.', 'Volume status and urine osmolality/sodium decide the fluid.', 'Find the reversible cause that will trigger a water diuresis (thiazide, volume depletion, cortisol deficiency, desmopressin).']))}${card('Hypernatremia', ul(['Almost always a water problem: lack of access or thirst plus losses.', 'Free-water deficit estimates the replacement; add ongoing losses.', 'Chronic: lower by about 10 mmol/L per day (Adrogué 2000).', 'Acute (hours, e.g. salt loading): can correct faster.', 'Check urine osmolality: dilute urine with hypernatremia suggests diabetes insipidus.']))}</div>
${quiz('Sodium check', [
  { stem: 'Na 118 chronic, alcohol use disorder, K 2.9. Maximum rise in 24 h:', opts: ['4', '8', '12', '18'], ans: 'b', exp: 'High risk of osmotic demyelination.' },
  { stem: 'Seizing with Na 112:', opts: ['Fluid restriction', '3% saline bolus', 'Tolvaptan', 'Normal saline 1 L/h'], ans: 'b', exp: 'Raise by 4–6 quickly.' },
  { stem: 'Glucose 700, Na 128. Corrected Na (×2.4) about:', opts: ['128', '134', '142', '150'], ans: 'c', exp: '128 + 2.4 × 6 ≈ 142.' },
  { stem: 'Urine output jumps to 400 mL/h with dilute urine on day 1. Risk:', opts: ['Hypokalemia only', 'Overcorrection', 'Cerebral edema', 'Hypernatremia from saline'], ans: 'b', exp: 'Aquaresis: check Na now.' }
])}
<div class="sourcebox"><span class="smallcaps">Sources</span><ol><li>${REF.spasovski}</li><li>${REF.verbalis}</li><li>${REF.adrogue}</li><li>${REF.hypernat}</li><li>${REF.hillier}</li></ol></div>
</section>`;

const misc = `<section class="section searchable" id="lytes-misc">
<div class="clinical-label">Tool 3</div>
<h2>Corrected calcium and urine anion gap</h2>
${miscCard}
<p class="note">Potassium emergencies, the nephron transporters and diuretic sites are covered on the <a href="../renal/physiology.html#renal-k">nephrology potassium section</a> and the <a href="../pharm/anatomy.html#anat-hyperk">hyperkalemia drug map</a>.</p>
</section>`;

const sources = `<section class="section searchable" id="lytes-sources"><div class="kicker">Sources</div><h2>Sources for the electrolyte tools</h2><div class="sourcebox"><ol>
${[REF.berend, REF.kraut, REF.rastegar, REF.spasovski, REF.verbalis, REF.adrogue, REF.hypernat, REF.hillier].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching tools; formulas and thresholds are typical adult values from the cited reviews and guidelines. DOIs were checked against PubMed.</p></section>`;

writeOut('lytes/tools.html', page({
  spec: 'lytes', kind: 'tools', title: 'Electrolyte &amp; Acid–Base Tools · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., Winters, anion gap, 3% saline)',
  topicId: 'topic-tools', topicTitle: 'Electrolyte and acid–base calculators',
  topicSum: 'Stepwise ABG interpreter with anion gap, Δ/Δ, Winters and osmolal gap; sodium correction limits and per-liter infusate change; free-water deficit; corrected calcium; urine anion gap',
  hero: { kicker: 'Electrolytes &amp; acid–base', h1: 'Electrolyte and Acid–Base Tools',
    p: 'The ward calculators in one place, each showing its working: a stepwise blood-gas interpreter (primary disorder, expected compensation, albumin-corrected anion gap, delta-delta, osmolal gap), sodium correction with speed limits and the expected change per liter of any fluid, free-water deficit, corrected calcium and the urine anion gap.',
    chips: ['Stepwise ABG', 'Sodium speed limits', 'Per-liter infusate change', 'Shows its working'] },
  sections: [intro, ab, na, misc, sources, calcScript()]
}));

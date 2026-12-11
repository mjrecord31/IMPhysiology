// Renal physiology, part A: GFR/autoregulation/TGF/RAAS, nephron segments and diuretics, countercurrent and ADH.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, path, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';

export const arr = (x1, y1, x2, y2, p, cls = 'k', extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln${cls === 'k' ? '' : ' ' + cls}" style="${cls === 'k' ? 'stroke:var(--arrow)' : ''}" marker-end="url(#${p}-${cls})"${extra}/>`;
export const tube = (d, w = 12, color = 'var(--c-tisln)', extra = '') => `<path d="${d}" fill="none" style="stroke:${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" data-flow="1"${extra}/>`;
export const xm = (x, y, r = 10) => `<line x1="${x - r}" y1="${y - r}" x2="${x + r}" y2="${y + r}" class="xmark"/><line x1="${x - r}" y1="${y + r}" x2="${x + r}" y2="${y - r}" class="xmark"/>`;
/** Bottom summary box for an overlay (two lines). */
export const sumBox = (k, y, l1, l2, w = 640) => g({ 'data-ov': k }, `<rect x="30" y="${y}" width="${w - 60}" height="46" rx="8" class="ovfill"/>` + text(w / 2, y + 19, l1, 'sl acid') + text(w / 2, y + 36, l2, 'ss'));
/** Bottom step box (hidden while any overlay is shown). */
export const stepBox = (s, ovk, y, l1, l2, w = 640) => g({ 'data-s': s, 'data-only': s, 'data-ovhide': ovk }, `<rect x="30" y="${y}" width="${w - 60}" height="46" rx="8" class="box"/>` + text(w / 2, y + 19, l1, 'sl') + text(w / 2, y + 36, l2, 'ss'));

// ======================= 1. GFR, autoregulation, TGF, RAAS =======================
function gfrFig() {
  const P = 'fg', OVK = 'nsaid acei sglt2 ras obst';
  const aff = 'M40 116 C150 116 232 128 284 166', eff = 'M356 166 C408 128 490 116 600 116';
  let s = '';
  s += `<circle cx="320" cy="236" r="86" class="lum" style="stroke:var(--c-tisln)" stroke-width="3"/>`;
  s += tube('M320 322 L320 360 Q320 380 340 380 L600 380', 12) + text(600, 366, 'Proximal tubule', 'ss', 'end');
  s += tube(aff, 18, 'var(--c-art)') + tube(eff, 11, 'var(--c-art)');
  [[298, 218, 24], [342, 218, 24], [320, 256, 24], [292, 260, 16], [348, 260, 16]].forEach(([x, y, r]) => { s += `<circle cx="${x}" cy="${y}" r="${r}" class="art" fill-opacity=".3" stroke-width="1.5"/>`; });
  s += tube('M214 40 Q320 172 426 40', 12) + `<circle cx="320" cy="106" r="7" class="horm"/>`;
  s += text(60, 100, 'Afferent arteriole', 'sl', 'start') + text(600, 100, 'Efferent arteriole', 'sl', 'end');
  s += text(436, 44, 'Macula densa (DCT)', 'sl', 'start') + text(226, 304, "Bowman's capsule", 'ss', 'end') + text(414, 244, 'Glomerular tuft', 'ss', 'start');
  s += g({ 'data-s': '5' }, `<circle cx="256" cy="150" r="5" class="horm"/><circle cx="268" cy="157" r="5" class="horm"/>`);
  s += text(246, 186, 'JG cells (renin)', 'ss', 'end');
  s += g({ 'data-s': '1' }, arr(346, 282, 380, 306, P) + text(392, 312, 'filtrate ≈ 180 L/day', 'ss', 'start'));
  s += stepBox('1', OVK, 404, 'GFR = Kf × [(PGC − PBS) − (πGC − πBS)]', 'capillary hydrostatic pressure drives filtration; oncotic pressure rises along the capillary');
  s += g({ 'data-s': '2', 'data-ovhide': 'nsaid ras' }, text(60, 150, 'stretch → constricts (myogenic)', 'ss acid', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': 'acei' }, text(600, 150, 'Ang II constricts → holds PGC', 'ss acid', 'end'));
  s += g({ 'data-s': '4', 'data-ovhide': 'sglt2' }, arr(312, 112, 280, 142, P) + text(320, 22, '↑ NaCl at macula densa → adenosine → afferent constricts', 'ss acid'));
  s += stepBox('5', OVK, 404, 'Low perfusion, low distal NaCl or sympathetic tone → renin', 'Ang II: efferent and systemic constriction, aldosterone, thirst, ADH, proximal Na⁺ reabsorption');
  s += g({ 'data-ov': 'nsaid' }, tube(aff, 6, 'var(--c-acid)', ' stroke-dasharray="6 4"') + text(60, 150, 'prostaglandin dilation lost', 'ss acid', 'start'));
  s += sumBox('nsaid', 404, 'NSAID: afferent constriction', 'GFR falls when perfusion depends on prostaglandins (volume depletion, HF, cirrhosis, CKD)');
  s += g({ 'data-ov': 'acei' }, tube(eff, 22, 'var(--c-acid)', ' stroke-opacity=".35"') + text(600, 150, 'efferent dilates → PGC ↓', 'ss acid', 'end'));
  s += sumBox('acei', 404, 'ACE inhibitor / ARB: efferent dilation', 'GFR dips (expected, protective); large falls if renal perfusion is Ang II–dependent');
  s += g({ 'data-ov': 'sglt2' }, `<circle cx="320" cy="106" r="18" class="ovfill"/>` + text(320, 22, 'more NaCl reaches macula densa → afferent tone ↑', 'ss acid'));
  s += sumBox('sglt2', 404, 'SGLT2 inhibitor: TGF restored', 'less proximal Na⁺ reabsorption → afferent constriction → lower glomerular pressure');
  s += g({ 'data-ov': 'ras' }, `<line x1="78" y1="104" x2="78" y2="128" class="xmark"/>` + text(60, 150, 'stenosis: low afferent pressure', 'ss acid', 'start'));
  s += sumBox('ras', 404, 'Renal artery stenosis', 'GFR depends on Ang II efferent tone → AKI on ACE-I/ARB if bilateral or solitary kidney');
  s += g({ 'data-ov': 'obst' }, `<circle cx="320" cy="236" r="80" class="ovfill"/>` + `<line x1="470" y1="370" x2="490" y2="390" class="xmark"/><line x1="470" y1="390" x2="490" y2="370" class="xmark"/>`);
  s += sumBox('obst', 404, 'Obstruction: Bowman\'s space pressure (PBS) ↑', 'net filtration pressure falls; relieve early (bladder scan, catheter, imaging)');
  return pfig({
    id: 'pf-gfr', prefix: P, title: 'Glomerular filtration, autoregulation and tubuloglomerular feedback', tag: 'Stepwise · drug overlays', w: 640, h: 460,
    label: 'Glomerulus with afferent and efferent arterioles and macula densa', desc: 'A glomerulus inside Bowman\'s capsule with the afferent arteriole entering and the efferent arteriole leaving at the vascular pole, the macula densa of the distal tubule between them and renin-secreting juxtaglomerular cells on the afferent arteriole, with overlays for NSAIDs, ACE inhibitors or ARBs, SGLT2 inhibitors, renal artery stenosis and obstruction.',
    svg: s,
    steps: [
      ['Starling forces', 'Filtration is driven by glomerular capillary hydrostatic pressure (PGC), opposed by Bowman\'s space pressure and plasma oncotic pressure, which rises along the capillary as protein-free fluid leaves. About a fifth of renal plasma flow is filtered (filtration fraction ≈ 20%).'],
      ['Afferent arteriole: myogenic response', 'Stretch of the afferent arteriole triggers constriction, so a rise in arterial pressure is not passed on to the glomerulus. Prostaglandins dilate the afferent arteriole and matter most when perfusion is low.'],
      ['Efferent arteriole: angiotensin II', 'Ang II constricts the efferent more than the afferent arteriole, which holds PGC and GFR up when renal blood flow falls (raising the filtration fraction).'],
      ['Tubuloglomerular feedback', 'The macula densa senses NaCl delivery via NKCC2. More NaCl → ATP/adenosine → afferent constriction → GFR falls back toward normal. Less NaCl → afferent dilation and renin release.'],
      ['Renin–angiotensin–aldosterone', 'Renin rises with low afferent pressure (baroreceptor), low macula densa NaCl and β₁ sympathetic stimulation. Ang II and aldosterone restore volume and pressure; this is why the RAAS is up in volume depletion, heart failure and cirrhosis.']
    ],
    overlays: [
      ['nsaid', 'NSAID', 'Loss of prostaglandin-mediated afferent dilation. Harmless in healthy volume-replete kidneys; causes AKI when perfusion is prostaglandin-dependent (volume depletion, HF, cirrhosis, CKD, older age), especially with an ACE-I/ARB and a diuretic.'],
      ['acei', 'ACE-I / ARB', 'Efferent dilation lowers PGC and proteinuria. A small creatinine rise after starting is expected; KDIGO 2024 advises continuing unless creatinine rises by more than 30% within 4 weeks, after checking volume and other causes.'],
      ['sglt2', 'SGLT2 inhibitor', 'Blocking proximal Na⁺–glucose reabsorption increases NaCl at the macula densa, re-activating TGF: afferent constriction lowers glomerular hyperfiltration. An early, modest eGFR dip is expected and kidney outcomes improve (CREDENCE, DAPA-CKD).'],
      ['ras', 'Renal artery stenosis', 'Low pressure beyond the stenosis makes GFR dependent on Ang II efferent constriction. ACE-I/ARB can cause AKI with bilateral disease or a single functioning kidney; flash pulmonary edema is a clue.'],
      ['obst', 'Obstruction', 'Raised tubular and Bowman\'s space pressure opposes filtration. Early relief restores GFR; prolonged obstruction causes lasting damage. Post-obstructive diuresis can follow relief.']
    ],
    cap: '<b>Overview.</b> GFR is set at two "taps": afferent and efferent arteriolar tone. Step through autoregulation and the RAAS, then overlay a drug or lesion to see which tap it turns.'
  });
}

export const gfr = () => section({
  id: 'renal-gfr', label: 'Section 1', title: 'GFR, autoregulation, tubuloglomerular feedback and the RAAS',
  t30: [
    'GFR is about 120 mL/min/1.73 m² in young adults; about 180 L/day is filtered and more than 99% reabsorbed.',
    'Myogenic tone and tubuloglomerular feedback keep GFR stable across a wide range of blood pressure.',
    'Prostaglandins dilate the afferent arteriole (NSAIDs remove this); Ang II constricts the efferent (ACE-I/ARB remove this).',
    'More NaCl at the macula densa → afferent constriction; SGLT2 inhibitors lower glomerular pressure this way.',
    'Creatinine lags behind GFR changes, depends on muscle mass and is partly secreted.'
  ],
  body: '<div class="grid2">' + card('Filtration and clearance', '<div class="formula">Clearance = (U<sub>x</sub> × V) / P<sub>x</sub><br>Filtration fraction = GFR / RPF ≈ 0.2<br>Filtered load = GFR × P<sub>x</sub><br>FE<sub>Na</sub> = (U<sub>Na</sub> × P<sub>Cr</sub>) / (P<sub>Na</sub> × U<sub>Cr</sub>) × 100</div><p class="note">Inulin is the classic GFR marker (filtered, not reabsorbed or secreted). Creatinine is also secreted, so creatinine clearance overestimates GFR, increasingly so as GFR falls.</p>') +
    card('Estimating GFR at the bedside', ul([
      'Estimating equations assume steady state; in AKI, creatinine trails the true GFR.',
      'Low muscle mass (frailty, amputation, cirrhosis) makes creatinine look falsely reassuring; ' + def('cystatin C', 'A low-molecular-weight protein made by all nucleated cells and freely filtered; less dependent on muscle mass than creatinine, but affected by steroids, thyroid disease and inflammation.') + ' helps.',
      'Trimethoprim and cimetidine block creatinine secretion: creatinine rises without a fall in GFR.',
      'KDIGO 2024 recommends combined creatinine–cystatin C eGFR when accuracy matters (for example drug dosing or a borderline CKD diagnosis).',
      'FE<sub>Na</sub> below about 1% suggests a prerenal state but is unreliable on diuretics (use FE<sub>urea</sub>) and in early obstruction or contrast injury.'
    ])) + '</div>',
  figs: [gfrFig()],
  wrong: [
    ['Adequate renal perfusion', 'Prerenal AKI', 'Low effective volume; RAAS and ADH maximally on', 'Bland sediment, low FE<sub>Na</sub>, urea:creatinine ratio up', 'Reversible if perfusion restored before tubular injury'],
    ['Prostaglandin afferent dilation', 'NSAID AKI', 'Afferent constriction in a prostaglandin-dependent kidney', 'Oliguria, rising creatinine, hyperkalemia', '"Triple whammy": NSAID + ACE-I/ARB + diuretic'],
    ['Ang II efferent tone', 'Bilateral renal artery stenosis', 'GFR held up only by efferent constriction', 'AKI after ACE-I/ARB, flash pulmonary edema', 'Asymmetric kidney sizes, abdominal bruit'],
    ['Balanced renal vascular tone', 'Hepatorenal syndrome', 'Splanchnic vasodilation → intense renal vasoconstriction', 'Oliguria, very low urine Na⁺, bland sediment in cirrhosis', 'Functional: kidneys work after transplant'],
    ['Low Bowman\'s space pressure', 'Obstructive uropathy', 'Back-pressure opposes filtration', 'Hydronephrosis, distended bladder, variable urine output', 'Always image or scan the bladder in unexplained AKI']
  ],
  boxes: {
    pearl: ['Filtration fraction rises in volume depletion and HF: efferent constriction filters more of a smaller plasma flow, raising peritubular oncotic pressure and proximal Na⁺ reabsorption.', 'A 50% fall in GFR roughly doubles steady-state creatinine; early in CKD large GFR losses barely move the creatinine.'],
    pit: ['Stopping an ACE-I/ARB or SGLT2 inhibitor for an expected small creatinine rise throws away kidney and heart protection.', 'Creatinine from a day-1 AKI sample underestimates how low GFR already is.'],
    hy: ['Pause NSAIDs, diuretics and RAAS blockers during acute illness with vomiting, diarrhea or poor intake ("sick-day" guidance), then restart when well.']
  },
  case: { title: 'Knee pain and a rising creatinine', stem: 'A 78-year-old on lisinopril and furosemide takes ibuprofen for a week for knee pain. Creatinine rises from 1.0 to 2.6 mg/dL, K⁺ 6.0 mmol/L, urine sediment bland.', qa: [
    ['What is the mechanism?', 'Afferent constriction (NSAID), loss of efferent tone (ACE-I) and reduced volume (diuretic) together drop PGC and GFR: a hemodynamic AKI.'],
    ['Why is the potassium high?', 'Low GFR and low distal Na⁺ delivery, NSAID-induced suppression of renin and ACE-I–induced low aldosterone all reduce K⁺ secretion.']
  ] },
  quiz: { title: 'GFR and autoregulation quiz', qs: [
    { stem: 'Which change most directly lowers glomerular capillary pressure?', opts: ['Afferent dilation', 'Efferent constriction', 'Efferent dilation', 'Increased renal blood flow'], ans: 'c', exp: 'Efferent dilation (ACE-I/ARB) lets blood leave the glomerulus more easily, lowering PGC and GFR.' },
    { stem: 'Increased NaCl delivery to the macula densa causes:', opts: ['Afferent dilation and renin release', 'Afferent constriction', 'Efferent constriction only', 'No change in GFR'], ans: 'b', exp: 'Tubuloglomerular feedback constricts the afferent arteriole (adenosine), returning GFR toward normal.' },
    { stem: 'A patient starts trimethoprim–sulfamethoxazole and creatinine rises from 1.0 to 1.2 mg/dL with a normal cystatin C. The best explanation is:', opts: ['Acute interstitial nephritis', 'Reduced tubular creatinine secretion', 'Prerenal AKI', 'Crystal nephropathy'], ans: 'b', exp: 'Trimethoprim blocks creatinine secretion: creatinine rises without a true fall in GFR.' },
    { stem: 'Which patient is at greatest risk of AKI when an ACE inhibitor is started?', opts: ['Unilateral renal artery stenosis with a normal contralateral kidney', 'Bilateral renal artery stenosis', 'Diabetic kidney disease with albuminuria', 'Essential hypertension'], ans: 'b', exp: 'Bilateral stenosis (or stenosis to a solitary kidney) makes GFR dependent on Ang II efferent tone.' },
    { stem: 'An SGLT2 inhibitor lowers intraglomerular pressure mainly by:', opts: ['Efferent dilation', 'Afferent constriction via tubuloglomerular feedback', 'Lowering plasma oncotic pressure', 'Blocking aldosterone'], ans: 'b', exp: 'More NaCl reaches the macula densa, re-activating TGF and constricting the afferent arteriole.' }
  ] },
  sources: [REF.kdigo24, REF.credence, REF.dapa, TEXTS.brenner, TEXTS.boron]
});

// ======================= 2. Nephron segments and diuretics =======================
function nephFig() {
  const P = 'fn', OVK = 'acetaz sglt2 loop thz ksp';
  let s = '';
  s += `<rect x="20" y="186" width="600" height="194" rx="10" class="tis" fill-opacity=".55"/>` + text(30, 204, 'Medulla', 'ss', 'start') + text(30, 176, 'Cortex', 'ss', 'start');
  s += `<circle cx="92" cy="80" r="30" class="lum" style="stroke:var(--c-tisln)" stroke-width="3"/><circle cx="92" cy="80" r="18" class="art" fill-opacity=".3"/>`;
  const pct = 'M122 80 C140 60 160 100 178 80 C196 60 214 100 228 92 L230 340';
  const loop = 'M230 340 Q230 362 255 362 Q280 362 280 340';
  const tal = 'M280 340 L280 110';
  const dct = 'M280 110 C300 90 320 130 340 108 C360 86 380 130 400 104 L470 104';
  const cd = 'M470 104 L470 370';
  s += g({ 'data-s': '1' }, tube(pct, 13, 'var(--c-horm)', ' stroke-opacity=".75"'));
  s += tube(pct, 9) + tube(loop, 7) + tube(tal, 11) + tube(dct, 9) + tube(cd, 13);
  s += g({ 'data-s': '2' }, tube('M230 190 L230 340', 7, 'var(--c-base)'));
  s += g({ 'data-s': '3' }, tube(tal, 11, 'var(--c-horm)', ' stroke-opacity=".75"'));
  s += g({ 'data-s': '4' }, tube(dct, 9, 'var(--c-horm)', ' stroke-opacity=".75"'));
  s += g({ 'data-s': '5' }, tube(cd, 13, 'var(--c-horm)', ' stroke-opacity=".75"'));
  s += text(156, 40, 'Proximal tubule', 'sl') + text(156, 128, '≈ 65% Na⁺ · NHE3, SGLT2', 'ss');
  s += text(218, 262, 'Thin descending', 'sl', 'end') + text(218, 278, 'water out (AQP1)', 'ss', 'end');
  s += text(292, 232, 'Thick ascending', 'sl', 'start') + text(292, 248, '≈ 25% · NKCC2', 'ss', 'start') + text(292, 264, 'no water', 'ss', 'start');
  s += text(372, 64, 'Distal convoluted', 'sl') + text(372, 80, '≈ 5% · NCC', 'ss');
  s += text(482, 150, 'Collecting duct', 'sl', 'start') + text(482, 166, 'ENaC, ROMK, AQP2', 'ss', 'start') + text(482, 182, 'H⁺ (α-intercalated)', 'ss', 'start');
  s += g({ 'data-s': '1' }, text(156, 146, 'glucose, amino acids, HCO₃⁻, PO₄', 'ss'));
  s += g({ 'data-s': '3' }, text(292, 284, 'Ca²⁺, Mg²⁺ paracellular', 'ss', 'start'));
  s += g({ 'data-s': '4' }, text(372, 140, 'Ca²⁺ (PTH)', 'ss'));
  s += g({ 'data-s': '5' }, text(482, 206, 'aldosterone · ADH', 'ss horm', 'start'));
  s += g({ 'data-ov': 'acetaz' }, xm(200, 86));
  s += sumBox('acetaz', 394, 'Acetazolamide (carbonic anhydrase, proximal)', 'bicarbonaturia → non-gap acidosis; weak natriuretic (distal segments compensate)');
  s += g({ 'data-ov': 'sglt2' }, xm(150, 82));
  s += sumBox('sglt2', 394, 'SGLT2 inhibitor (proximal)', 'glucosuria + mild natriuresis; TGF lowers glomerular pressure');
  s += g({ 'data-ov': 'loop' }, xm(280, 200));
  s += sumBox('loop', 394, 'Loop diuretic (NKCC2, thick ascending limb)', 'most potent; ↓ medullary gradient; Ca²⁺ and Mg²⁺ wasting; hypokalemic alkalosis');
  s += g({ 'data-ov': 'thz' }, xm(352, 104));
  s += sumBox('thz', 394, 'Thiazide (NCC, distal convoluted tubule)', 'Ca²⁺ retention, hyponatremia (impaired dilution), hypokalemia');
  s += g({ 'data-ov': 'ksp' }, xm(470, 250));
  s += sumBox('ksp', 394, 'Amiloride / triamterene (ENaC) · MRAs (aldosterone)', 'K⁺-sparing: lumen less negative → less K⁺ and H⁺ secretion → hyperkalemia');
  return pfig({
    id: 'pf-neph', prefix: P, title: 'Nephron segments: what each one reabsorbs and where diuretics act', tag: 'Stepwise · diuretic overlays', w: 640, h: 450,
    label: 'Nephron schematic with segment transporters and diuretic sites', desc: 'A nephron from glomerulus through proximal tubule, thin descending limb, thick ascending limb, distal convoluted tubule and collecting duct across cortex and medulla, with the share of sodium reabsorbed and key transporters in each segment and overlays marking where each diuretic class acts.',
    svg: s,
    steps: [
      ['Proximal tubule', 'Reabsorbs about two-thirds of filtered Na⁺ and water isosmotically, nearly all glucose and amino acids, most bicarbonate (NHE3 + carbonic anhydrase) and most phosphate. Also secretes organic acids and bases, including most diuretics, into the lumen.'],
      ['Thin descending limb', 'Permeable to water (aquaporin-1), not to NaCl: water leaves into the hypertonic medulla, concentrating the tubular fluid.'],
      ['Thick ascending limb', 'NKCC2 reabsorbs about a quarter of filtered Na⁺; the segment is water-impermeable, so it dilutes the tubular fluid and builds the medullary gradient. K⁺ recycling through ROMK makes the lumen positive, driving paracellular Ca²⁺ and Mg²⁺ reabsorption.'],
      ['Distal convoluted tubule', 'NCC reabsorbs about 5% of Na⁺; still water-impermeable (further dilution). Ca²⁺ reabsorption here is regulated by PTH.'],
      ['Collecting duct', 'Principal cells: ENaC Na⁺ entry (aldosterone) makes the lumen negative and drives K⁺ secretion through ROMK; AQP2 water channels under ADH. α-intercalated cells secrete H⁺; β-intercalated cells secrete HCO₃⁻.']
    ],
    overlays: [
      ['acetaz', 'Acetazolamide', 'Carbonic anhydrase inhibition causes bicarbonaturia and a hyperchloremic metabolic acidosis. Weak diuretic alone because later segments reclaim the extra Na⁺; used for altitude illness, metabolic alkalosis and, in HF, as add-on to loop diuretics.'],
      ['sglt2', 'SGLT2 inhibitor', 'Glucosuria and modest natriuresis. Euglycemic ketoacidosis is a rare but important risk around surgery, fasting or acute illness.'],
      ['loop', 'Loop diuretic', 'Furosemide, bumetanide and torsemide block NKCC2. They must be secreted into the lumen (organic anion transporters), so effect falls with low GFR or hypoalbuminemia. Bartter syndrome mimics a loop diuretic. Ototoxicity at high doses.'],
      ['thz', 'Thiazide', 'Blocking NCC impairs urine dilution, so thiazides (not loops) are the classic diuretic cause of hyponatremia. They increase Ca²⁺ reabsorption (used in calcium stones, may unmask hyperparathyroidism). Gitelman syndrome mimics a thiazide.'],
      ['ksp', 'K⁺-sparing', 'ENaC blockers (amiloride, triamterene; trimethoprim acts similarly) and mineralocorticoid antagonists (spironolactone, eplerenone, finerenone) reduce the lumen-negative voltage, so K⁺ and H⁺ secretion fall. Liddle syndrome (ENaC gain of function) responds to amiloride, not spironolactone.']
    ],
    cap: '<b>Overview.</b> Each segment reabsorbs a set share of filtered Na⁺ with its own transporter. Step along the nephron, then overlay a diuretic to see its site and its electrolyte signature.'
  });
}

export const nephron = () => section({
  id: 'renal-nephron', label: 'Section 2', title: 'Nephron segment transport and diuretic sites',
  t30: [
    'Proximal tubule: about two-thirds of Na⁺ and water, nearly all glucose and amino acids, most HCO₃⁻ and phosphate.',
    'Thick ascending limb (NKCC2, about 25%): water-impermeable diluting segment, builds the medullary gradient, reabsorbs Ca²⁺ and Mg²⁺.',
    'Distal convoluted tubule (NCC, about 5%): thiazide site; PTH-regulated Ca²⁺ reabsorption.',
    'Collecting duct: ENaC + aldosterone → K⁺ and H⁺ secretion; ADH → AQP2 water reabsorption.',
    'Bartter ≈ loop diuretic, Gitelman ≈ thiazide (low Mg²⁺, low urine Ca²⁺), Liddle ≈ ENaC gain (hypertension, low renin and aldosterone).'
  ],
  body: card('Segments, transporters and diuretics', table(['Segment', 'Main transport', 'Filtered Na⁺', 'Drug', 'Signature'], [
    ['Proximal tubule', 'NHE3, SGLT2, NaPi-IIa, carbonic anhydrase', '≈ 65%', 'Acetazolamide, SGLT2 inhibitors', 'Non-gap acidosis (acetazolamide); glucosuria'],
    ['Thick ascending limb', 'NKCC2, ROMK, paracellular Ca²⁺/Mg²⁺', '≈ 25%', 'Loop diuretics', 'Hypokalemic alkalosis, ↑ urine Ca²⁺, ↓ Mg²⁺'],
    ['Distal convoluted tubule', 'NCC, TRPV5 (Ca²⁺)', '≈ 5%', 'Thiazides', 'Hyponatremia, hypokalemia, ↓ urine Ca²⁺'],
    ['Collecting duct', 'ENaC, ROMK, AQP2, H⁺-ATPase', '≈ 2–3%', 'Amiloride, triamterene, MRAs', 'Hyperkalemia, mild acidosis']
  ])) + '<div class="grid2">' + card('Why diuretics stop working', ul([
    'Loop diuretics are protein-bound and secreted by the proximal tubule: low GFR, hypoalbuminemia and competing organic anions (uremia) reduce delivery to NKCC2.',
    'Short-acting loops leave a post-dose period of avid Na⁺ retention ("rebound"); high salt intake cancels them out.',
    'Chronic loop use causes distal tubule hypertrophy: adding a thiazide-type drug (sequential nephron blockade) restores natriuresis at the cost of more K⁺ and Na⁺ loss.',
    'Gut edema slows oral absorption in decompensated HF (furosemide is the most variable; torsemide and bumetanide are more reliably absorbed).'
  ])) + card('Electrolyte fingerprints', ul([
    'Hypokalemia + metabolic alkalosis + normal BP: vomiting, diuretics, Bartter, Gitelman. Urine Cl⁻ separates vomiting (low) from diuretics or tubulopathy (high).',
    'Hypokalemia + alkalosis + hypertension: mineralocorticoid excess (primary aldosteronism, Cushing, Liddle, licorice).',
    'Hypomagnesemia makes hypokalemia refractory (ROMK is disinhibited when intracellular Mg²⁺ falls).'
  ])) + '</div>',
  figs: [nephFig()],
  wrong: [
    ['Proximal reabsorption of HCO₃⁻, glucose, PO₄, amino acids', 'Fanconi syndrome', 'Generalized proximal transport failure (myeloma light chains, tenofovir, ifosfamide)', 'Glucosuria with normal glucose, hypophosphatemia, type 2 RTA', 'Glucosuria with normal blood glucose is a proximal tubule clue'],
    ['NKCC2 in the TAL', 'Bartter syndrome', 'Loss of TAL NaCl transport', 'Hypokalemic alkalosis, high urine Ca²⁺, normal/low BP', 'Looks like chronic loop diuretic use'],
    ['NCC in the DCT', 'Gitelman syndrome', 'Loss of NCC', 'Hypokalemic alkalosis, hypomagnesemia, low urine Ca²⁺', 'Looks like a thiazide; check a diuretic screen'],
    ['Regulated ENaC', 'Liddle syndrome', 'ENaC gain of function', 'Hypertension, hypokalemia, low renin and aldosterone', 'Treat with amiloride or triamterene'],
    ['Aldosterone matched to volume', 'Primary aldosteronism', 'Autonomous aldosterone → ENaC ↑', 'Resistant hypertension, ± hypokalemia, high aldosterone:renin ratio', 'Most patients are normokalemic']
  ],
  boxes: {
    pearl: ['Thiazides lower urine Ca²⁺, loops raise it: thiazides for calcium stones, loops (with saline) for hypercalcemia.', 'Loop diuretics have a threshold: below it, nothing happens. Double the dose rather than giving the same ineffective dose twice.'],
    pit: ['Normal BP and hypokalemic alkalosis with high urine Cl⁻ in a young woman: surreptitious diuretic or vomiting (urine Cl⁻ low) before you diagnose Bartter or Gitelman.'],
    hy: ['Spironolactone plus ACE-I/ARB in CKD or diabetes: check K⁺ and creatinine within about a week of starting or increasing either drug.']
  },
  case: { title: 'Low magnesium and cramps', stem: 'A 24-year-old with cramps has K⁺ 2.9 mmol/L, HCO₃⁻ 31 mmol/L, Mg²⁺ 1.2 mg/dL, normal blood pressure and low 24-hour urine calcium. Diuretic screen negative.', qa: [
    ['Which segment is affected?', 'The distal convoluted tubule (NCC loss): Gitelman syndrome, a "genetic thiazide".'],
    ['Why is urine calcium low?', 'With NCC blocked, the DCT cell\'s lower Na⁺ and voltage changes enhance Ca²⁺ entry via TRPV5, and volume contraction increases proximal Ca²⁺ reabsorption.']
  ] },
  quiz: { title: 'Nephron transport quiz', qs: [
    { stem: 'Which segment reabsorbs most of the filtered sodium?', opts: ['Proximal tubule', 'Thick ascending limb', 'Distal convoluted tubule', 'Collecting duct'], ans: 'a', exp: 'About two-thirds of filtered Na⁺ is reabsorbed proximally.' },
    { stem: 'Which diuretic is most likely to cause hyponatremia?', opts: ['Furosemide', 'Hydrochlorothiazide', 'Acetazolamide', 'Mannitol'], ans: 'b', exp: 'Thiazides impair dilution in the DCT while leaving the medullary gradient intact, so ADH-driven water retention is unopposed.' },
    { stem: 'Hypertension, hypokalemia, and low plasma renin and aldosterone that improve with amiloride but not spironolactone suggest:', opts: ['Primary aldosteronism', 'Liddle syndrome', 'Bartter syndrome', 'Renal artery stenosis'], ans: 'b', exp: 'Liddle syndrome is constitutive ENaC activity independent of aldosterone.' },
    { stem: 'Loop diuretics increase urinary calcium because they:', opts: ['Block TRPV5', 'Abolish the lumen-positive voltage in the TAL', 'Raise PTH', 'Inhibit carbonic anhydrase'], ans: 'b', exp: 'NKCC2 activity and K⁺ recycling create the lumen-positive voltage that drives paracellular Ca²⁺ and Mg²⁺ reabsorption.' },
    { stem: 'Hypokalemia that does not correct despite potassium replacement most often reflects:', opts: ['Hypercalcemia', 'Hypomagnesemia', 'Hyperphosphatemia', 'Metabolic acidosis'], ans: 'b', exp: 'Low intracellular Mg²⁺ releases its block on ROMK, increasing distal K⁺ secretion.' }
  ] },
  sources: [TEXTS.brenner, TEXTS.rose, TEXTS.boron]
});

// ======================= 3. Countercurrent and ADH =======================
function ccFig() {
  const P = 'fk', OVK = 'cdi ndi loopw siadh';
  let s = '';
  [[80, 'horm', '.05', '300'], [150, 'horm', '.11', '600'], [220, 'horm', '.17', '900'], [290, 'horm', '.24', '1200']].forEach(([y, c, o, l]) => {
    s += `<rect x="30" y="${y}" width="580" height="70" class="${c}" fill-opacity="${o}" style="stroke:none"/>` + text(40, y + 40, l, 'ss', 'start');
  });
  s += text(40, 72, 'mOsm/kg', 'ss', 'start');
  s += text(190, 44, 'Thin desc.', 'sl') + text(270, 44, 'TAL', 'sl') + text(400, 44, 'Collecting duct', 'sl') + text(560, 44, 'Vasa recta', 'sl');
  s += tube('M200 60 L200 340 Q200 362 230 362 Q260 362 260 340 L260 60', 12);
  s += tube('M400 60 L400 366', 14);
  s += tube('M545 60 L545 340 Q545 360 560 360 Q575 360 575 340 L575 60', 6, 'var(--c-vein)');
  s += text(184, 76, '300', 'ss', 'end') + text(276, 76, '≈ 100', 'ss', 'start') + text(230, 386, '≈ 1200', 'ss');
  s += g({ 'data-s': '1 4' }, arr(266, 140, 304, 140, P) + arr(266, 230, 304, 230, P) + text(310, 144, 'NaCl', 'ion', 'start') + text(310, 234, 'NaCl', 'ion', 'start'));
  s += g({ 'data-s': '1' }, text(276, 300, 'water-tight', 'ss acid', 'start'));
  s += g({ 'data-s': '2' }, arr(194, 160, 160, 160, P, 'base') + arr(194, 260, 160, 260, P, 'base') + text(154, 164, 'H₂O', 'ion base', 'end') + text(154, 264, 'H₂O', 'ion base', 'end'));
  s += g({ 'data-s': '3' }, arr(394, 320, 356, 320, P) + text(350, 324, 'urea', 'ion', 'end'));
  s += g({ 'data-s': '4', 'data-ovhide': OVK }, arr(408, 170, 446, 170, P, 'base') + arr(408, 260, 446, 260, P, 'base') + text(452, 174, 'H₂O (AQP2)', 'ion base', 'start') + text(452, 264, 'H₂O (AQP2)', 'ion base', 'start') + text(400, 402, 'Urine up to ≈ 1200', 'sl'));
  s += g({ 'data-s': '5' }, text(560, 402, 'exchange, not washout', 'ss'));
  s += g({ 'data-ov': 'cdi' }, text(400, 402, 'Urine ≈ 50–100 (dilute)', 'sl acid'));
  s += sumBox('cdi', 414, 'No ADH (central diabetes insipidus)', 'collecting duct stays water-tight → large dilute urine volume; responds to desmopressin');
  s += g({ 'data-ov': 'ndi' }, text(400, 402, 'Urine dilute despite ADH', 'sl acid') + xm(400, 214));
  s += sumBox('ndi', 414, 'Nephrogenic DI (lithium, hypercalcemia, hypokalemia)', 'V2/AQP2 unresponsive → no response to desmopressin');
  s += g({ 'data-ov': 'loopw' }, xm(260, 186) + text(400, 402, 'Urine ≈ 300 (isosthenuria)', 'sl acid'));
  s += sumBox('loopw', 414, 'Loop diuretic: medullary gradient washed out', 'urine can be neither concentrated nor maximally diluted');
  s += g({ 'data-ov': 'siadh' }, arr(408, 170, 446, 170, P, 'acid') + arr(408, 260, 446, 260, P, 'acid') + text(400, 402, 'Urine concentrated, Posm low', 'sl acid'));
  s += sumBox('siadh', 414, 'SIADH: ADH without an osmotic or volume reason', 'water retained → hyponatremia; urine Na⁺ reflects intake (euvolemic)');
  return pfig({
    id: 'pf-cc', prefix: P, title: 'Countercurrent multiplication, urea recycling and ADH', tag: 'Stepwise · water-disorder overlays', w: 640, h: 470,
    label: 'Loop of Henle and collecting duct in the medullary osmotic gradient', desc: 'The medulla shaded from 300 to about 1200 mOsm per kg with the thin descending limb losing water, the thick ascending limb pumping out sodium chloride without water, urea leaving the inner medullary collecting duct, water leaving the collecting duct through aquaporin-2 under ADH, and the vasa recta loop, with overlays for central and nephrogenic diabetes insipidus, loop diuretic washout and SIADH.',
    svg: s,
    steps: [
      ['The single effect', 'The thick ascending limb pumps NaCl into the interstitium but cannot let water follow. Tubular fluid leaving the loop is dilute (≈ 100 mOsm/kg) and the medulla becomes hypertonic.'],
      ['Descending limb equilibrates', 'Water leaves the thin descending limb into the hypertonic interstitium, so fluid reaching the tip is concentrated. Repeating this along the loop multiplies a small gradient into one of about 300 → 1200 mOsm/kg.'],
      ['Urea recycling', 'Under ADH, urea transporters in the inner medullary collecting duct let urea into the interstitium, where it contributes about half of the inner medullary osmolality. Low-protein diets reduce maximal concentrating ability.'],
      ['ADH sets the final urine', 'ADH (V2 receptor → cAMP → AQP2 insertion) makes the collecting duct water-permeable. Water leaves into the hypertonic medulla and urine can reach about 1200 mOsm/kg. Without ADH, urine stays as dilute as about 50–100 mOsm/kg.'],
      ['Vasa recta', 'Medullary capillaries run in hairpin loops that exchange solute and water passively, so blood flow carries little solute away. High medullary flow (osmotic diuresis, some vasodilators) washes the gradient out.']
    ],
    overlays: [
      ['cdi', 'Central DI', 'Little or no ADH (pituitary surgery, trauma, tumors, idiopathic). Polyuria with dilute urine; hypernatremia when thirst or water access is impaired. Urine osmolality rises substantially with desmopressin.'],
      ['ndi', 'Nephrogenic DI', 'ADH present but ineffective: lithium (AQP2 downregulation), hypercalcemia, hypokalemia, post-obstruction, genetic V2/AQP2 defects. Desmopressin has little effect; thiazides and low-solute diets reduce urine volume.'],
      ['loopw', 'Loop diuretic', 'Blocking NKCC2 abolishes the single effect: the medullary gradient dissipates, so urine tends toward isosmolality. Useful in SIADH (with salt) to stop maximal concentration.'],
      ['siadh', 'SIADH', 'Non-suppressible ADH (malignancy, CNS and lung disease, drugs such as SSRIs, carbamazepine, cyclophosphamide; pain and nausea). Urine osmolality is inappropriately high (above about 100 mOsm/kg) despite low plasma osmolality, with euvolemia and urine Na⁺ above about 30 mmol/L.']
    ],
    cap: '<b>Overview.</b> The loop builds a gradient; ADH decides how much the collecting duct uses it. Step through, then overlay a water-balance disorder.'
  });
}

export const cc = () => section({
  id: 'renal-cc', label: 'Section 3', title: 'Countercurrent concentration, urea and ADH',
  t30: [
    'The thick ascending limb pumps NaCl without water: dilute tubular fluid, hypertonic medulla.',
    'ADH (V2 → AQP2) lets the collecting duct equilibrate with the medulla: urine up to about 1200 mOsm/kg.',
    'Without ADH, urine can be diluted to about 50–100 mOsm/kg.',
    'Urea recycling and countercurrent exchange in the vasa recta preserve the gradient.',
    'Urine volume = solute excreted ÷ urine osmolality: low solute intake limits free-water excretion.'
  ],
  body: '<div class="grid2">' + card('Solute load sets urine volume', '<div class="formula">Urine volume (L/day) = daily solute excretion (mOsm) / urine osmolality (mOsm/kg)<br>Typical diet: 600–900 mOsm/day<br>600 mOsm at a maximally dilute 60 mOsm/kg → about 10 L<br>"Tea and toast": 250 mOsm at 60 mOsm/kg → about 4 L</div><p class="note">This is why low-solute diets (beer potomania, tea-and-toast) cause hyponatremia at modest water intakes, and why extra solute (urea, salt tablets, protein) raises free-water excretion.</p>') +
    card('Polyuria: water or solute?', ul([
      'Polyuria is usually defined as more than about 3 L/day.',
      'Urine osmolality below about 300 mOsm/kg with polyuria: water diuresis (DI, primary polydipsia).',
      'Urine osmolality above about 300 mOsm/kg with polyuria: solute diuresis (glucose, urea after relief of obstruction or high-protein feeds, mannitol, saline).',
      'Plasma Na⁺ helps: high-normal or high in DI, low-normal in primary polydipsia.',
      'A ' + def('copeptin', 'The C-terminal fragment of the ADH precursor, released in equal amounts with ADH and more stable to measure.') + '-based test (hypertonic saline or arginine stimulation) has replaced water deprivation in many centers.'
    ])) + '</div>',
  figs: [ccFig()],
  wrong: [
    ['ADH secretion matched to Posm', 'Central diabetes insipidus', 'Deficient ADH', 'Polyuria, dilute urine, high-normal Na⁺', 'Responds to desmopressin'],
    ['Collecting duct responds to ADH', 'Nephrogenic DI', 'Lithium, hypercalcemia, hypokalemia, genetic', 'Polyuria unresponsive to desmopressin', 'Lithium NDI may persist after stopping'],
    ['ADH suppressed by low Posm', 'SIADH', 'Non-osmotic, non-volume ADH release', 'Hyponatremia, Uosm > 100, UNa > 30, euvolemia', 'Exclude hypothyroidism and adrenal insufficiency first'],
    ['Water intake matched to output', 'Primary polydipsia', 'Intake exceeds maximal excretion', 'Dilute urine, low-normal Na⁺', 'Hyponatremia when intake is very high or solute low'],
    ['Low tubular solute', 'Osmotic diuresis', 'Glucose, urea or mannitol in the tubule', 'Polyuria with Uosm ≈ 300 or more', 'Post-obstructive and hyperglycemic polyuria']
  ],
  boxes: {
    pearl: ['Lithium causes nephrogenic DI through AQP2 downregulation; amiloride reduces lithium entry into principal cells.', 'Tolvaptan (V2 antagonist) causes aquaresis: free water loss without much Na⁺.'],
    pit: ['A patient with known central DI admitted NPO without desmopressin will become severely hypernatremic: keep the replacement going.'],
    hy: ['After pituitary surgery, watch for a triphasic pattern: DI, then SIADH-like antidiuresis, then permanent DI.']
  },
  case: { title: 'Polyuria on lithium', stem: 'A 52-year-old on lithium for 15 years passes 7 L/day of urine. Na⁺ 147 mmol/L, urine osmolality 110 mOsm/kg, and it barely changes after desmopressin.', qa: [
    ['Central or nephrogenic?', 'Nephrogenic: ADH is present (and desmopressin adds nothing) but the collecting duct cannot insert AQP2.'],
    ['What helps physiologically?', 'Less solute (low salt and protein) lowers urine volume; a thiazide causes mild volume contraction and more proximal reabsorption; amiloride limits lithium uptake.']
  ] },
  quiz: { title: 'Concentrating mechanism quiz', qs: [
    { stem: 'Which segment generates the medullary osmotic gradient?', opts: ['Proximal tubule', 'Thin descending limb', 'Thick ascending limb', 'Cortical collecting duct'], ans: 'c', exp: 'NaCl transport without water in the TAL is the "single effect" that is multiplied.' },
    { stem: 'A patient excretes 600 mOsm/day of solute and has a fixed urine osmolality of 300 mOsm/kg. Daily urine volume is about:', opts: ['0.5 L', '1 L', '2 L', '6 L'], ans: 'c', exp: '600 / 300 = 2 L/day.' },
    { stem: 'Polyuria with urine osmolality 450 mOsm/kg after relief of urinary retention is most likely:', opts: ['Central DI', 'Nephrogenic DI', 'Solute (urea and salt) diuresis', 'Primary polydipsia'], ans: 'c', exp: 'Urine osmolality above plasma means solute is driving the polyuria.' },
    { stem: 'Which finding supports SIADH over primary polydipsia in a hyponatremic patient?', opts: ['Urine osmolality 60 mOsm/kg', 'Urine osmolality 450 mOsm/kg', 'Low urine volume', 'Low serum uric acid only'], ans: 'b', exp: 'In polydipsia ADH is appropriately suppressed and urine is maximally dilute (≤ 100).' },
    { stem: 'Loop diuretics help in SIADH because they:', opts: ['Block V2 receptors', 'Wash out the medullary gradient so urine cannot be maximally concentrated', 'Increase ADH clearance', 'Raise plasma oncotic pressure'], ans: 'b', exp: 'Less medullary tonicity means each liter of urine carries away more free water, especially with added salt.' }
  ] },
  sources: [REF.spasovski, TEXTS.rose, TEXTS.brenner]
});

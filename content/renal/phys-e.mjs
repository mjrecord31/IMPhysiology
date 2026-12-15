// Renal physiology, part E (2026-12 core additions): acute kidney injury; nephritic vs nephrotic glomerular disease.
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= 9. Acute kidney injury =======================
function akiFig() {
  const P = 'fak';
  const N = (x, t, s) => ({ x, y: 50, w: 128, h: 58, t, s });
  const brk = (x1, x2, l, cls, st) => g({ 'data-s': st }, `<path d="M${x1} 122 L${x1} 132 L${x2} 132 L${x2} 122" style="fill:none;stroke:var(--c-${cls})" stroke-width="2"/>` + text((x1 + x2) / 2, 150, l, 'sl ' + cls));
  let top = brk(22, 146, 'prerenal', 'base', '1') + brk(176, 460, 'intrinsic (renal)', 'acid', '2') + brk(490, 618, 'postrenal', 'horm', '4');
  top += g({ 'data-s': '5' }, text(84, 236, 'FENa below 1%', 'ss') + text(84, 252, 'bland sediment', 'ss') + text(240, 236, 'RBC casts, protein', 'ss') + text(395, 236, 'muddy brown casts', 'ss') + text(395, 252, 'WBC casts (AIN)', 'ss') + text(554, 236, 'hydronephrosis', 'ss') + text(554, 252, 'on ultrasound', 'ss'));
  return flowFig({
    id: 'pf-aki', P, title: 'Where AKI starts: before, in or after the kidney', tag: 'Stepwise · cause overlays', bottom: 270, top,
    nodes: [N(20, ['Effective', 'circulation']), N(175, ['Glomerulus']), N(330, ['Tubules']), N(488, ['Ureters,', 'bladder']), { x: 330, y: 164, w: 128, h: 44, t: ['Interstitium'], s: '3' }],
    arrows: [[148, 79, 173, 79, 'art'], [303, 79, 328, 79], [458, 79, 486, 79, 'k']],
    ovs: [
      { k: 'hypo', l: 'Low volume', cap: 'Prerenal: the kidney is normal but underperfused; urine is concentrated and sodium-avid.', ring: [16, 46, 136, 66], l1: 'Prerenal: volume loss, diuretics, sepsis, heart failure, cirrhosis', l2: 'BUN:Cr above 20, FENa below 1% (FEurea below 35% on diuretics), reverses with restored perfusion' },
      { k: 'nsaid', l: 'NSAID + ACEi', cap: 'NSAIDs constrict the afferent arteriole; ACE inhibitors and ARBs relax the efferent: together GFR falls.', ring: [[16, 46, 136, 66], [171, 46, 136, 66]], l1: 'NSAID (afferent constriction) + ACEi/ARB (efferent dilation) + diuretic', l2: 'the "triple whammy": stop the drugs, restore volume' },
      { k: 'atn', l: 'ATN', cap: 'Acute tubular injury from ischemia or toxins: sodium wasting and granular casts.', ring: [326, 46, 136, 66], l1: 'ATN: prolonged ischemia, sepsis, contrast, aminoglycosides, myoglobin', l2: 'FENa above 2%, muddy brown granular casts; does not correct with fluid' },
      { k: 'ain', l: 'AIN', cap: 'Allergic interstitial nephritis: drug history, rash, eosinophilia, WBC casts.', ring: [326, 160, 136, 52], l1: 'Acute interstitial nephritis: penicillins, PPIs, NSAIDs, checkpoint inhibitors', l2: 'WBC casts, sterile pyuria, sometimes fever, rash, eosinophilia: stop the drug, consider steroids' },
      { k: 'gn', l: 'GN', cap: 'Glomerulonephritis: blood and protein in urine, RBC casts, often hypertension.', ring: [171, 46, 136, 66], l1: 'Glomerulonephritis: dysmorphic RBCs and RBC casts, proteinuria, hypertension', l2: 'urgent serology and biopsy: see the glomerular section below' },
      { k: 'obst', l: 'Obstruction', cap: 'Postrenal: both kidneys (or a single kidney) must be blocked to raise creatinine.', ring: [484, 46, 136, 66], l1: 'Postrenal: prostate, stones, tumor, blocked catheter, anticholinergics', l2: 'bladder scan and renal ultrasound; relieve the obstruction, watch for post-obstructive diuresis' }
    ],
    notes: [
      ['1', 'Prerenal: low effective perfusion, intact tubules hold on to sodium and water', 'concentrated urine, low urine sodium: reversible if perfusion is restored'],
      ['2', 'Intrinsic: injury to glomeruli, tubules, interstitium or vessels', 'kidney cannot concentrate or hold sodium normally'],
      ['3', 'Tubular (ATN) and interstitial (AIN) injury are the commonest intrinsic causes in hospital', 'ATN: ischemia or toxins; AIN: drug allergy'],
      ['4', 'Postrenal: obstruction raises tubular pressure and stops filtration', 'needs bilateral obstruction (or a single functioning kidney)'],
      ['5', 'Three tests sort most cases: urine sodium (FENa), sediment, ultrasound', 'plus a review of drugs, BP and volume status']
    ],
    steps: [
      ['Prerenal', 'Underperfusion activates RAAS and ADH; tubules reabsorb avidly.'],
      ['Intrinsic', 'Structural injury inside the kidney.'],
      ['Tubules and interstitium', 'Most hospital AKI is ischemic or toxic ATN.'],
      ['Postrenal', 'Obstruction anywhere from the pelvis to the urethra.'],
      ['Sort it', 'FENa, urine microscopy and ultrasound.']
    ],
    label: 'Prerenal, intrinsic and postrenal acute kidney injury',
    desc: 'Boxes for the circulation, glomerulus, tubules, interstitium and ureters and bladder, grouped into prerenal, intrinsic and postrenal causes with typical urine findings, and overlays for hypovolemia, NSAID with ACE inhibitor, acute tubular necrosis, acute interstitial nephritis, glomerulonephritis and obstruction.',
    cap: '<b>Overview.</b> Ask where the problem starts: before, inside or after the kidney. Step through, then overlay a cause.'
  });
}

export const aki = () => section({
  id: 'renal-aki', label: 'Section 9', title: 'Acute kidney injury: prerenal, intrinsic, postrenal',
  t30: [
    'KDIGO AKI: creatinine up ≥0.3 mg/dL (26.5 µmol/L) in 48 h, or ≥1.5× baseline within 7 days, or urine output below 0.5 mL/kg/h for 6 h.',
    'Sort by location: prerenal (perfusion), intrinsic (glomerulus, tubules, interstitium, vessels), postrenal (obstruction).',
    'Urine sodium, urine microscopy and a bladder scan or ultrasound settle most cases.',
    'Stop nephrotoxins and adjust drug doses; creatinine lags behind the real fall in GFR.',
    'Urgent dialysis for refractory acidosis, hyperkalemia, volume overload, uremic complications or dialyzable toxins.'
  ],
  body: card('Core physiology', ul([
    `Creatinine is a late, indirect marker: it rises only after GFR has fallen and takes days to reach a new steady state. In ${def('steady state', 'When creatinine production equals excretion, so the level is stable; equations like eGFR assume it.')} equations do not apply during AKI.`,
    'Prerenal: low effective arterial volume activates RAAS, sympathetic tone and ADH. Tubules are healthy and keep sodium and water, so urine is concentrated with low sodium. Urea is reabsorbed with water, so BUN rises more than creatinine.',
    'ATN: ischemic or toxic injury to tubular cells (especially the proximal tubule and thick ascending limb). Cells slough into the lumen as casts, sodium is lost in the urine and back-leak lowers effective GFR.',
    `FENa = (urine Na × plasma Cr) ÷ (plasma Na × urine Cr) × 100. Diuretics raise urine sodium, so use ${def('FEurea', 'Fractional excretion of urea; below about 35% suggests prerenal physiology even on diuretics.')} instead.`
  ])) + table(['Indication for urgent dialysis', 'Example'], [
    ['Acidosis', 'pH below about 7.1 despite treatment'],
    ['Electrolytes', 'Hyperkalemia not controlled medically'],
    ['Intoxication', 'Dialyzable toxin (lithium, toxic alcohols, salicylate)'],
    ['Overload', 'Pulmonary edema not responding to diuretics'],
    ['Uremia', 'Pericarditis, encephalopathy, uremic bleeding']
  ]),
  figs: [akiFig()],
  wrong: [
    ['RAAS and ADH defend perfusion', 'Prerenal AKI', 'Volume loss, low cardiac output, cirrhosis', 'BUN:Cr above 20, FENa below 1%, bland urine', 'Cardiorenal and hepatorenal states look prerenal but may not respond to fluid'],
    ['Tubular cells reabsorb sodium', 'Acute tubular necrosis', 'Ischemia, sepsis, contrast, aminoglycosides, myoglobin', 'Muddy brown casts, FENa above 2%', 'Recovery often takes 1–3 weeks; avoid further insults'],
    ['Interstitium quiet', 'Acute interstitial nephritis', 'Drug hypersensitivity', 'WBC casts, sterile pyuria, rash', 'PPIs are a common, often missed cause'],
    ['Glomerular barrier intact', 'Glomerulonephritis', 'Immune injury', 'RBC casts, proteinuria, hypertension', 'Rapidly progressive GN needs a biopsy within days'],
    ['Free urine outflow', 'Obstruction', 'Prostate, stones, tumor, catheter', 'Hydronephrosis, distended bladder', 'Post-obstructive diuresis after relief']
  ],
  boxes: {
    pearl: ['Rhabdomyolysis: dipstick positive for blood but no RBCs on microscopy, very high CK.'],
    pit: ['Trusting eGFR during rapidly changing creatinine: equations assume a steady state.'],
    hy: ['Every AKI: review the drug chart (NSAIDs, ACEi/ARB, diuretics, metformin, contrast, vancomycin) and bladder-scan the patient.']
  },
  case: { title: 'Creatinine doubled after surgery', stem: 'A 70-year-old on lisinopril, furosemide and ibuprofen for postoperative pain has creatinine rise from 1.0 to 2.1 mg/dL (88 to 186 µmol/L) over 2 days after vomiting. BUN:Cr 28, urine sodium 12 mmol/L, bland sediment, bladder scan 80 mL.', qa: [
    ['Category and mechanism?', 'Prerenal/hemodynamic AKI: volume loss plus NSAID (afferent constriction), ACE inhibitor (efferent dilation) and diuretic.'],
    ['Management?', 'Stop ibuprofen, hold lisinopril and furosemide, give isotonic fluid, monitor potassium and creatinine; expect improvement within 1–3 days.']
  ] },
  quiz: { title: 'AKI quiz', qs: [
    { stem: 'FENa below 1% with a bland sediment suggests:', opts: ['ATN', 'Prerenal AKI', 'AIN', 'Obstruction'], ans: 'b', exp: 'Tubules are holding sodium.' },
    { stem: 'Muddy brown granular casts indicate:', opts: ['GN', 'ATN', 'AIN', 'Prerenal'], ans: 'b', exp: 'Sloughed tubular cells.' },
    { stem: 'Patient on furosemide with suspected prerenal AKI. Best index:', opts: ['FENa', 'FEurea', 'Urine osmolality alone', 'Serum creatinine'], ans: 'b', exp: 'Diuretics raise urine sodium.' },
    { stem: 'WBC casts and a new rash 10 days after starting a penicillin:', opts: ['ATN', 'AIN', 'Prerenal AKI', 'Membranous nephropathy'], ans: 'b', exp: 'Stop the drug.' },
    { stem: 'Which drug pair constricts the afferent and dilates the efferent arteriole?', opts: ['Furosemide + spironolactone', 'NSAID + ACE inhibitor', 'Metformin + insulin', 'Amlodipine + statin'], ans: 'b', exp: 'Both lower glomerular pressure.' }
  ] },
  links: '<a href="#renal-gfr">GFR and autoregulation</a>, <a href="#renal-dialysis">dialysis modalities</a>, <a href="../renal/pharmacology.html">renal pharmacology</a>',
  sources: [REF.kellum, REF.tandukar, TEXTS.brenner]
});

// ======================= 10. Nephritic vs nephrotic =======================
function glomFig() {
  const P = 'fgl';
  let extra = text(320, 34, 'capillary lumen (blood)', 'ss');
  let endo = ''; for (let x = 120; x < 520; x += 40) endo += `<rect x="${x}" y="56" width="32" height="12" rx="4" class="art" fill-opacity=".35" stroke-opacity=".6"/>`;
  extra += g({ 'data-s': '1' }, endo + text(110, 62, 'endothelium', 'ss', 'end') + text(110, 76, '(fenestrated)', 'ss', 'end'));
  extra += g({ 'data-s': '2' }, `<rect x="120" y="76" width="400" height="22" rx="4" class="tis"/>` + text(320, 91, 'glomerular basement membrane (type IV collagen)', 'ss'));
  let feet = ''; for (let x = 122; x < 510; x += 24) feet += `<rect x="${x}" y="104" width="18" height="16" rx="7" class="horm" fill-opacity=".4" stroke-opacity=".6"/>`;
  extra += g({ 'data-s': '3' }, feet + `<path d="M120 124 C240 150 400 150 520 124" style="fill:none;stroke:var(--c-horm)" stroke-width="10" stroke-opacity=".35"/>` + text(110, 112, 'podocyte', 'ss', 'end') + text(110, 126, 'foot processes', 'ss', 'end') + text(320, 168, 'slit diaphragms (nephrin) between foot processes', 'ss'));
  extra += g({ 'data-s': '4' }, `<rect x="540" y="44" width="84" height="84" rx="10" class="base" fill-opacity=".14" stroke-opacity=".7"/>` + text(582, 82, 'mesangium', 'sl') + text(582, 98, '(IgA site)', 'ss'));
  extra += text(320, 194, 'urinary (Bowman) space', 'ss');
  extra += g({ 'data-s': '5' }, text(160, 222, 'nephrotic: barrier leaks protein', 'sl horm') + text(430, 222, 'nephritic: inflammation lets blood through', 'sl acid'));
  return flowFig({
    id: 'pf-glom', P, title: 'The filtration barrier and where each disease hits', tag: 'Stepwise · disease overlays', bottom: 240, extra,
    ovs: [
      { k: 'mcd', l: 'Minimal change', cap: 'Podocyte foot processes flatten (effacement) without deposits: heavy selective proteinuria.', ring: [116, 100, 408, 26], l1: 'Minimal change disease and FSGS: podocyte injury, foot processes efface', l2: 'nephrotic; MCD responds to steroids; FSGS can be primary, genetic or secondary (obesity, HIV)' },
      { k: 'memb', l: 'Membranous', cap: 'Subepithelial immune deposits (anti-PLA2R in most primary cases).', ring: [116, 94, 408, 16], l1: 'Membranous nephropathy: subepithelial deposits, anti-PLA2R antibodies', l2: 'nephrotic adults; high clot risk (renal vein thrombosis); screen for cancer, hepatitis B, lupus' },
      { k: 'dm', l: 'Diabetic', cap: 'GBM thickening and mesangial expansion: albuminuria rising over years.', ring: [[116, 72, 408, 30], [536, 40, 92, 92]], l1: 'Diabetic: GBM thickening, mesangial expansion (Kimmelstiel–Wilson nodules)', l2: 'albuminuria first; ACEi/ARB, SGLT2 inhibitor, finerenone, GLP-1 RA' },
      { k: 'gbm', l: 'Anti-GBM', cap: 'Antibodies against type IV collagen give linear IgG along the GBM.', ring: [116, 72, 408, 30], l1: 'Anti-GBM disease: linear IgG on the GBM; lung hemorrhage in Goodpasture syndrome', l2: 'rapidly progressive GN: plasma exchange, steroids, cyclophosphamide' },
      { k: 'anca', l: 'ANCA', cap: 'Pauci-immune necrotizing GN with crescents: few or no deposits.', ring: [116, 50, 408, 24], l1: 'ANCA vasculitis: pauci-immune necrotizing crescentic GN (MPO or PR3)', l2: 'rapidly progressive; sinus, lung and skin clues; normal complement' },
      { k: 'iga', l: 'IgA', cap: 'Mesangial IgA deposits; hematuria a few days after an upper respiratory infection.', ring: [536, 40, 92, 92], l1: 'IgA nephropathy: mesangial IgA; hematuria 1–3 days after a URI', l2: 'commonest GN worldwide; normal complement; IgA vasculitis if systemic' },
      { k: 'psgn', l: 'Post-infectious', cap: 'Subepithelial "humps" 1–3 weeks after a streptococcal infection; low C3.', ring: [[116, 94, 408, 16], [116, 50, 408, 24]], l1: 'Post-infectious GN: subepithelial humps 1–3 weeks after infection, low C3', l2: 'also low C3: lupus (low C3 and C4), C3 glomerulopathy, cryoglobulinemia' }
    ],
    steps: [
      ['Endothelium', 'Fenestrated cells let plasma through but hold back cells.'],
      ['GBM', 'A collagen mesh with negative charge restricts albumin.'],
      ['Podocytes', 'Foot processes and slit diaphragms are the final size barrier.'],
      ['Mesangium', 'Supports capillary loops and clears deposits; IgA and diabetes expand it.'],
      ['Two patterns', 'Barrier leak (nephrotic) vs inflammation and breakage (nephritic).']
    ],
    label: 'Layers of the glomerular filtration barrier with glomerular disease overlays',
    desc: 'Cross-section of the glomerular capillary wall showing fenestrated endothelium, the glomerular basement membrane, podocyte foot processes with slit diaphragms and the mesangium, with overlays for minimal change disease and FSGS, membranous nephropathy, diabetic kidney disease, anti-GBM disease, ANCA vasculitis, IgA nephropathy and post-infectious glomerulonephritis.',
    cap: '<b>Overview.</b> Podocyte injury causes protein leak; inflammation of the capillary wall causes bleeding into the urine. Step through, then overlay a disease.'
  });
}

export const glom = () => section({
  id: 'renal-glom', label: 'Section 10', title: 'Glomerular disease: nephritic vs nephrotic',
  t30: [
    'Nephrotic: proteinuria above 3.5 g/day, low albumin, edema, high lipids and a high clot risk; usually a podocyte problem.',
    'Nephritic: blood (dysmorphic RBCs, RBC casts), hypertension, rising creatinine, less protein; inflammation of the capillary wall.',
    'Complement sorts nephritic causes: low in post-infectious GN, lupus, C3 glomerulopathy and cryoglobulinemia; normal in IgA, ANCA and anti-GBM.',
    'Rapidly progressive GN (creatinine rising over days with active sediment) is an emergency: serology and biopsy now.',
    'Treat proteinuria with RAAS blockade (and SGLT2 inhibitors where indicated) plus the disease-specific therapy.'
  ],
  body: card('Core physiology', ul([
    'Filtration crosses three layers: fenestrated endothelium, the glomerular basement membrane and podocyte slit diaphragms. Size and charge keep albumin in the blood.',
    'Nephrotic: podocyte injury or deposits under the podocyte breach the barrier. Albumin is lost; the liver raises lipoprotein production; urinary loss of antithrombin and other proteins makes blood clot more easily; edema comes from low oncotic pressure and primary sodium retention.',
    'Nephritic: immune deposits or antibodies inflame the capillary wall. Neutrophils and complement break the wall, so red cells leak (deformed as they pass the tubules). GFR falls and sodium retention causes hypertension and edema.',
    'Crescents form when breaks in the capillary wall let fibrin and cells pour into Bowman space: the hallmark of rapidly progressive GN.'
  ])) + table(['Feature', 'Nephrotic', 'Nephritic'], [
    ['Proteinuria', 'Above 3.5 g/day', 'Usually below 3.5 g/day'],
    ['Urine sediment', 'Fatty casts, oval fat bodies', 'Dysmorphic RBCs, RBC casts'],
    ['Blood pressure', 'Normal or high', 'High'],
    ['Classic causes', 'MCD, FSGS, membranous, diabetes, amyloid', 'IgA, post-infectious, lupus, ANCA, anti-GBM'],
    ['Complication', 'Thrombosis, infection, hyperlipidemia', 'AKI, fluid overload']
  ]),
  figs: [glomFig()],
  wrong: [
    ['Podocytes intact', 'Minimal change disease', 'Podocyte effacement', 'Sudden nephrotic syndrome, normal biopsy on light microscopy', 'Commonest in children; NSAIDs and lymphoma in adults'],
    ['No subepithelial deposits', 'Membranous nephropathy', 'Anti-PLA2R antibodies', 'Nephrotic adult; renal vein thrombosis', 'Follow PLA2R titres to monitor'],
    ['GBM unrecognized by antibodies', 'Anti-GBM disease', 'Autoantibody to type IV collagen', 'RPGN ± lung hemorrhage', 'Plasma exchange'],
    ['Small vessels quiet', 'ANCA vasculitis', 'Neutrophil activation', 'RPGN, sinusitis, lung nodules or hemorrhage', 'Normal complement'],
    ['Complement controlled', 'Post-infectious GN', 'Immune complexes after infection', 'Cola urine, edema, low C3', 'Usually resolves in weeks']
  ],
  boxes: {
    pearl: ['Hematuria at the same time as a URI suggests IgA; 1–3 weeks later suggests post-streptococcal GN.'],
    pit: ['Treating nephrotic edema without thinking about clotting: membranous nephropathy with very low albumin may need anticoagulation.'],
    hy: ['Urine microscopy by you, not just the lab: RBC casts change the workup and the urgency.']
  },
  case: { title: 'Hemoptysis and rising creatinine', stem: 'A 28-year-old has hemoptysis, creatinine rising from 1.1 to 3.4 mg/dL (97 to 300 µmol/L) in 5 days, RBC casts and normal C3 and C4.', qa: [
    ['Differential?', 'Pulmonary–renal syndrome: anti-GBM disease or ANCA vasculitis (sometimes both).'],
    ['Immediate actions?', 'Send anti-GBM and ANCA serology, urgent biopsy, start high-dose steroids and plan plasma exchange if anti-GBM is likely, without waiting for results.']
  ] },
  quiz: { title: 'Glomerular disease quiz', qs: [
    { stem: 'Which is a nephrotic, not nephritic, feature?', opts: ['RBC casts', 'Proteinuria above 3.5 g/day with oval fat bodies', 'Low C3 with cola urine', 'Crescents'], ans: 'b', exp: 'Barrier leak.' },
    { stem: 'Anti-PLA2R antibodies are found in:', opts: ['IgA nephropathy', 'Primary membranous nephropathy', 'MCD', 'ANCA vasculitis'], ans: 'b', exp: 'Subepithelial deposits.' },
    { stem: 'Glomerulonephritis with low C3 and low C4:', opts: ['IgA nephropathy', 'Lupus nephritis', 'ANCA vasculitis', 'Anti-GBM'], ans: 'b', exp: 'Classical pathway consumption.' },
    { stem: 'Why are patients with nephrotic syndrome prone to clots?', opts: ['High platelets', 'Urinary loss of antithrombin and other anticoagulant proteins', 'Low fibrinogen', 'Vitamin K excess'], ans: 'b', exp: 'Plus higher clotting factor synthesis.' },
    { stem: 'Linear IgG staining along the GBM:', opts: ['Anti-GBM disease', 'Post-streptococcal GN', 'IgA nephropathy', 'Diabetic nephropathy'], ans: 'a', exp: 'Antibody to type IV collagen.' }
  ] },
  links: '<a href="#renal-aki">acute kidney injury</a>, <a href="../rheum/physiology.html">vasculitis</a>, <a href="../id/physiology.html">complement</a>',
  sources: [REF.kdigogn, REF.kdigo24, TEXTS.brenner]
});

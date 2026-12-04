// Dermatology physiology, part A: skin structure and blistering levels; wound healing.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { scale, smooth, text, g, path, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const r1 = n => Math.round(n * 10) / 10;
/** wavy horizontal band (filled) from x0 to x1 between top and bottom functions */
function bandPath(x0, x1, top, bot, step = 4) {
  const t = [], b = [];
  for (let x = x0; x <= x1; x += step) { t.push([x, top(x)]); b.unshift([x, bot(x)]); }
  return 'M' + t.concat(b).map(([x, y]) => r1(x) + ' ' + r1(y)).join(' L') + ' Z';
}

// ======================= 1. Skin structure and split levels =======================
function skinFig() {
  const P = 'fs', OVK = 'ad pemph bp ten ssss';
  const X0 = 50, X1 = 420;
  const basal = x => 176 + 6 * Math.sin(x / 14);
  let s = '';
  // layers (left: diagram, right: labels at x 460+)
  s += path(bandPath(X0, X1, () => 40, () => 70), 'fat', ' fill-opacity=".35" stroke-width="1"');                // stratum corneum
  s += path(bandPath(X0, X1, () => 70, () => 86), 'panc', ' fill-opacity=".25" stroke-width="1"');               // granular
  s += path(bandPath(X0, X1, () => 86, basal), 'tis', '');                                                        // spinous
  s += path(bandPath(X0, X1, basal, () => 330), 'lum', '');                                                       // dermis
  // corneocyte bricks
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const x = X0 + 4 + i * 42 + (row % 2) * 20; if (x + 36 > X1) continue; s += `<rect x="${x}" y="${43 + row * 9}" width="36" height="6" rx="2" class="fat" fill-opacity=".7" stroke-width=".5"/>`; }
  // basal cells
  for (let x = X0 + 8; x < X1; x += 16) s += `<circle cx="${x}" cy="${r1(basal(x) - 6)}" r="6" class="horm" fill-opacity=".45" stroke-width="1"/>`;
  // spinous cells
  for (let row = 0; row < 3; row++) for (let x = X0 + 14 + (row % 2) * 12; x < X1 - 8; x += 26) s += `<ellipse cx="${x}" cy="${100 + row * 22}" rx="11" ry="8" class="tis" stroke-width="1"/>`;
  // basement membrane
  s += path('M' + Array.from({ length: (X1 - X0) / 4 + 1 }, (_, i) => { const x = X0 + i * 4; return r1(x) + ' ' + r1(basal(x) + 1); }).join(' L'), 'ln nerve', ' stroke-width="2.5"');
  // dermis: collagen, vessel loop
  s += path('M80 230 C140 210 200 250 260 226 C320 204 370 240 416 224', 'ln', ' style="stroke:var(--c-tisln)" stroke-width="1.5"');
  s += path('M80 290 C140 270 200 310 260 286 C320 264 370 300 416 284', 'ln', ' style="stroke:var(--c-tisln)" stroke-width="1.5"');
  s += path('M200 320 L200 210 C200 190 226 190 226 210 L226 320', 'ln art', ' stroke-width="3"');
  // step highlights
  s += g({ 'data-s': '1' }, `<rect x="${X0}" y="38" width="${X1 - X0}" height="34" rx="4" class="ovfill" style="fill:var(--c-fat);stroke:var(--c-fat)"/>` + text(446, 50, 'Stratum corneum', 'sl', 'start') + text(446, 65, 'corneocytes + lipid mortar', 'ss', 'start'));
  s += g({ 'data-s': '2' }, arr(436, 170, 436, 46, P, 'horm') + text(446, 136, 'Basal → corneum:', 'sl', 'start') + text(446, 151, 'about 4 weeks', 'ss', 'start') + '<!-- VERIFY: epidermal transit time about 4 weeks (VERIFY.md #83) -->');
  s += g({ 'data-s': '3' }, [[150, 108], [176, 108], [250, 130], [276, 130]].map(([x, y]) => `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}" style="stroke:var(--c-acid)" stroke-width="3"/>`).join('') + text(446, 96, 'Desmosomes', 'sl', 'start') + text(446, 111, 'desmogleins 1 and 3', 'ss', 'start'));
  s += g({ 'data-s': '4' }, text(446, 184, 'Basement membrane', 'sl', 'start') + text(446, 199, 'hemidesmosomes: BP180, BP230', 'ss', 'start') + text(446, 213, 'anchoring fibrils: collagen VII', 'ss', 'start'));
  s += g({ 'data-s': '5' }, text(446, 254, 'Dermis', 'sl', 'start') + text(446, 269, 'collagen, elastin, vessels, nerves;', 'ss', 'start') + text(446, 283, 'feeds the avascular epidermis', 'ss', 'start'));
  // overlays: split levels
  const split = (k, y, w = 3) => `<path d="M${X0 + 70} ${y} L${X1 - 70} ${y}" style="stroke:var(--c-acid)" stroke-width="${w}" stroke-dasharray="8 4"/>`;
  s += g({ 'data-ov': 'ad' }, `<rect x="${X0}" y="38" width="${X1 - X0}" height="34" rx="4" class="ovfill"/>` + [100, 180, 260, 340].map(x => arr(x, 74, x, 22, P, 'base')).join('') + text(235, 18, 'water out, allergens and microbes in', 'ss acid'));
  s += sumBox('ad', 350, 'Atopic dermatitis: defective barrier (filaggrin loss-of-function, low ceramides)', 'transepidermal water loss rises; allergens enter and drive type 2 inflammation (IL-4, IL-13)');
  s += g({ 'data-ov': 'pemph' }, split('pemph', 160) + text(250, 152, 'suprabasal split (acantholysis)', 'sl acid'));
  s += sumBox('pemph', 350, 'Pemphigus vulgaris: IgG against desmoglein 3 (± 1) → cells fall apart above the basal layer', 'flaccid blisters, erosions, painful mouth ulcers; Nikolsky sign positive (Murrell 2020)');
  s += g({ 'data-ov': 'bp' }, split('bp', 190, 4) + text(250, 206, 'subepidermal split (whole epidermis lifts)', 'sl acid'));
  s += sumBox('bp', 350, 'Bullous pemphigoid: IgG against BP180/BP230 at the basement membrane', 'tense blisters on itchy urticarial plaques in older adults; mucosa usually spared');
  s += g({ 'data-ov': 'ten' }, `<rect x="${X0 + 40}" y="40" width="${X1 - X0 - 80}" height="140" rx="6" class="ovfill"/>` + split('ten', 190, 4) + text(250, 120, 'full-thickness keratinocyte death', 'sl acid'));
  s += sumBox('ten', 350, 'SJS/TEN: cytotoxic T cells kill keratinocytes (granulysin, FasL) → whole epidermis sloughs', 'skin pain, mucosal erosions, positive Nikolsky; SJS <10%, TEN >30% body surface detached');
  s += g({ 'data-ov': 'ssss' }, split('ssss', 78) + text(250, 30, 'subcorneal split (granular layer)', 'sl acid'));
  s += sumBox('ssss', 350, 'Staphylococcal scalded skin: exfoliative toxin cleaves desmoglein 1', 'very superficial peeling; mucosa spared (desmoglein 3 compensates); mainly children and renal failure');
  return pfig({
    id: 'pf-skin', prefix: P, title: 'Epidermis, basement membrane and where blisters split', tag: 'Stepwise · split-level overlays', w: 640, h: 400,
    label: 'Layers of the epidermis and dermis with blister split levels', desc: 'Cross-section of the stratum corneum as bricks and mortar, the granular and spinous layers held by desmosomes, the basal layer on the basement membrane, and the dermis with collagen and a capillary loop, with overlays for the barrier defect of atopic dermatitis and the split levels of staphylococcal scalded skin, pemphigus, bullous pemphigoid and toxic epidermal necrolysis.',
    svg: s,
    steps: [
      ['Barrier', 'The stratum corneum is flattened dead corneocytes in a lipid matrix: it keeps water in and microbes and allergens out.'],
      ['Turnover', 'Basal cells divide and move upward, flattening and losing their nuclei; in psoriasis the journey is shortened to days.'],
      ['Cell–cell adhesion', 'Desmosomes link keratinocytes; desmoglein 1 dominates in the upper epidermis and desmoglein 3 in the lower epidermis and mucosa.'],
      ['Basement membrane', 'Hemidesmosomes and anchoring fibrils fix the epidermis to the dermis; targets of pemphigoid and epidermolysis bullosa acquisita.'],
      ['Dermis', 'Collagen gives strength; the vascular plexus nourishes the epidermis and regulates heat loss.']
    ],
    overlays: [
      ['ad', 'Atopic barrier', 'Emollients repair the barrier; this is why they are first-line in eczema.'],
      ['pemph', 'Pemphigus', 'The higher the split, the more fragile the blister: pemphigus blisters rupture easily.'],
      ['bp', 'Pemphigoid', 'A split below the whole epidermis gives a thick, tense roof.'],
      ['ten', 'SJS/TEN', 'Functionally an acute skin failure: managed like a burn.'],
      ['ssss', 'SSSS', 'Toxin-mediated: skin cultures from the blister are often negative; culture the source.']
    ],
    cap: '<b>Overview.</b> Each level of the skin has its own glue. Step through the layers, then overlay a disease to see where it splits.'
  });
}

export const barrier = () => section({
  id: 'derm-barrier', label: 'Section 1', title: 'Skin structure, barrier and blistering',
  t30: [
    'Stratum corneum = bricks (corneocytes) and mortar (lipids): the water and microbial barrier.',
    'Desmoglein 1 (upper epidermis) and 3 (lower epidermis, mucosa) hold keratinocytes together.',
    'Pemphigus: intraepidermal split, flaccid blisters, mucosal erosions.',
    'Pemphigoid: subepidermal split, tense blisters, older adults.',
    'SJS/TEN: full-thickness epidermal death; skin pain and mucosal involvement are red flags.'
  ],
  body: '<div class="grid2">' + card('Functions of skin', ul([
    'Barrier to water loss, chemicals, microbes and UV.',
    'Thermoregulation through dermal blood flow and sweating.',
    'Immune surveillance (Langerhans cells, resident T cells).',
    'Vitamin D synthesis (UVB converts 7-dehydrocholesterol).',
    'Sensation: touch, pain, temperature, itch.'
  ])) + card('Blistering disease at a glance', table(['', 'Split', 'Target', 'Clue'], [
    ['SSSS', 'Subcorneal', 'Desmoglein 1 (toxin)', 'No mucosa'],
    ['Pemphigus foliaceus', 'Subcorneal', 'Desmoglein 1 (IgG)', 'Crusted scaly erosions'],
    ['Pemphigus vulgaris', 'Suprabasal', 'Desmoglein 3 ± 1', 'Mouth first'],
    ['Bullous pemphigoid', 'Subepidermal', 'BP180, BP230', 'Tense, itchy, elderly'],
    ['SJS/TEN', 'Full-thickness necrosis', 'Drug-specific T cells', 'Skin pain, mucosa']
  ])) + '</div><p class="note">' + def('Nikolsky sign', 'Lateral pressure on apparently normal skin shears off the epidermis; seen when the epidermis is fragile (pemphigus, SJS/TEN, SSSS).') + ' and ' + def('direct immunofluorescence', 'Perilesional skin stained for bound IgG, IgA and C3: intercellular "chicken-wire" in pemphigus, linear at the basement membrane in pemphigoid.') + ' separate the autoimmune blistering diseases.</p>',
  figs: [skinFig()],
  wrong: [
    ['Filaggrin-rich barrier', 'Atopic dermatitis', 'Barrier defect + type 2 inflammation', 'Itch, flexural eczema, Staph colonization', 'Emollients first'],
    ['Desmoglein adhesion', 'Pemphigus vulgaris', 'Anti-Dsg3 IgG', 'Oral erosions, flaccid blisters', 'Rituximab-based therapy (Murrell 2020)'],
    ['Basement membrane', 'Bullous pemphigoid', 'Anti-BP180/230 IgG', 'Tense blisters, pruritus, elderly', 'Associated with DPP-4 inhibitors, neurologic disease'],
    ['Viable epidermis', 'SJS/TEN', 'Drug-specific cytotoxic T cells', 'Skin pain, mucosal erosions, sloughing', 'Stop the drug; burn-unit care'],
    ['Intact Dsg1', 'SSSS', 'Exfoliative toxin', 'Tender erythema, superficial peeling', 'Treat the staphylococcal source']
  ],
  boxes: {
    pearl: ['Mucosal involvement points to pemphigus vulgaris or SJS/TEN, not pemphigoid or SSSS.'],
    pit: ['Biopsying the center of an old blister: take the edge of a fresh blister plus perilesional skin for DIF.'],
    hy: ['Painful skin and mucosal erosions days to weeks after starting a new drug: stop it and assess for SJS/TEN today.']
  },
  case: { title: 'Itchy tense blisters in a nursing-home resident', stem: 'An 84-year-old man with Parkinson disease, on sitagliptin, has months of itchy urticarial plaques and now tense blisters on the thighs. The mouth is normal.', qa: [
    ['Most likely diagnosis and split level?', 'Bullous pemphigoid: subepidermal split at the basement membrane (BP180/BP230).'],
    ['What confirms it?', 'Biopsy of a fresh blister edge plus perilesional DIF (linear IgG/C3); serum BP180/BP230 antibodies.']
  ] },
  quiz: { title: 'Skin structure quiz', qs: [
    { stem: 'Pemphigus vulgaris targets:', opts: ['BP180', 'Desmoglein 3', 'Collagen VII', 'Filaggrin'], ans: 'b', exp: 'Desmoglein 3 (± 1).' },
    { stem: 'Why does SSSS spare the mouth?', opts: ['Mucosa lacks desmosomes', 'Desmoglein 3 in mucosa compensates for cleaved desmoglein 1', 'Toxin cannot reach mucosa', 'Saliva neutralizes the toxin'], ans: 'b', exp: 'Desmoglein compensation.' },
    { stem: 'A tense blister reflects a split:', opts: ['Subcorneal', 'Suprabasal', 'Subepidermal', 'Within the fat'], ans: 'c', exp: 'The roof is the whole epidermis.' },
    { stem: 'Filaggrin loss-of-function is linked to:', opts: ['Psoriasis', 'Atopic dermatitis', 'Pemphigoid', 'Vitiligo'], ans: 'b', exp: 'Barrier defect.' },
    { stem: 'Direct immunofluorescence specimens should be sent in:', opts: ['Formalin', 'Michel medium or saline', 'Alcohol', 'Dry container at room temperature for a week'], ans: 'b', exp: 'Formalin destroys the antigens.' }
  ] },
  sources: [REF.murrell, TEXTS.bolognia]
});

// ======================= 2. Wound healing =======================
function healFig() {
  const P = 'fw', OVK = 'dm steroid hypox nutr';
  // log-like time axis: 0 h → 1 year
  const T = [[0.02, 'hours'], [1, '1 d'], [3, '3 d'], [7, '1 wk'], [21, '3 wk'], [60, '2 mo'], [365, '1 y']];
  const fx = d => 90 + (Math.log10(d) - Math.log10(0.02)) / (Math.log10(365) - Math.log10(0.02)) * 510;
  const fy = scale(0, 100, 330, 50);
  let s = `<line x1="90" y1="330" x2="600" y2="330" style="stroke:var(--c-mut)" stroke-width="1.2"/><line x1="90" y1="50" x2="90" y2="330" style="stroke:var(--c-mut)" stroke-width="1.2"/>`;
  T.forEach(([d, l]) => { s += `<line x1="${r1(fx(d))}" y1="330" x2="${r1(fx(d))}" y2="335" style="stroke:var(--c-mut)" stroke-width="1.2"/>` + text(fx(d), 348, l, 'ss'); });
  s += text(345, 366, 'Time after injury (log scale)', 'ss') + text(40, 190, 'Activity', 'ss', 'middle', ' transform="rotate(-90 40 190)"');
  const hump = (a, peak, b, h, cls) => path(smooth([[fx(a), fy(0)], [fx(peak), fy(h)], [fx(b), fy(0)]], 0.4), 'ln ' + cls, ' stroke-width="3"');
  const strength = smooth([[fx(3), fy(2)], [fx(7), fy(8)], [fx(21), fy(25)], [fx(60), fy(55)], [fx(365), fy(80)]], 0.35);
  s += g({ 'data-s': '1 2 3 4 5', 'data-ovhide': OVK }, hump(0.02, 0.1, 1, 60, 'art') + hump(0.3, 2, 7, 85, 'acid') + hump(3, 10, 40, 75, 'horm') + hump(14, 60, 365, 45, 'base'));
  s += g({ 'data-s': '1' }, text(fx(0.1), fy(64), 'Hemostasis', 'sl art'));
  s += g({ 'data-s': '2' }, text(fx(2), fy(89), 'Inflammation', 'sl acid'));
  s += g({ 'data-s': '3' }, text(fx(10), fy(79), 'Proliferation', 'sl horm'));
  s += g({ 'data-s': '4' }, text(fx(120), fy(52), 'Remodeling', 'sl base'));
  s += g({ 'data-s': '5', 'data-ovhide': OVK }, path(strength, 'ln', ' style="stroke:var(--c-ink)" stroke-width="2.5" stroke-dasharray="6 4"') + text(fx(365) - 4, fy(84), 'tensile strength (max ≈ 80%)', 'ss', 'end') + '<!-- VERIFY: scar strength plateaus at about 80% of unwounded skin (VERIFY.md #84) -->');
  s += stepBox('1', OVK, 380, 'Platelets and fibrin seal the wound', 'platelet-derived growth factors start the cascade');
  s += stepBox('2', OVK, 380, 'Neutrophils clear bacteria; macrophages direct repair', 'macrophages switch from inflammatory to reparative signaling');
  s += stepBox('3', OVK, 380, 'Granulation tissue: angiogenesis, fibroblasts lay down collagen III', 're-epithelialization from edges and adnexa; myofibroblasts contract the wound');
  s += stepBox('4', OVK, 380, 'Collagen III replaced by cross-linked collagen I', 'scar flattens and pales over months; never regains normal skin');
  s += stepBox('5', OVK, 380, 'Strength is low in the first weeks', 'why sutures are removed with care and heavy loading is delayed');
  const ov = (k, lines, lbl) => g({ 'data-ov': k }, hump(0.3, 2, 7, 85, 'acid') + hump(3, 10, 40, 75, 'horm') + lines + text(fx(30), fy(96), lbl, 'sl acid'));
  s += ov('dm', hump(1, 6, 40, 70, 'acid') + xm(fx(10), fy(60), 8), 'prolonged inflammation');
  s += sumBox('dm', 380, 'Diabetes: neutrophil dysfunction, microvascular disease, neuropathy (unnoticed trauma)', 'inflammation persists, angiogenesis and granulation fail: chronic foot ulcers');
  s += ov('steroid', hump(0.3, 2, 7, 35, 'acid') + hump(3, 14, 60, 40, 'horm'), 'blunted inflammation');
  s += sumBox('steroid', 380, 'Glucocorticoids suppress inflammation and fibroblast collagen synthesis', 'delayed healing and weak scars; vitamin A partly counteracts (surgical teaching)');
  s += ov('hypox', hump(3, 14, 60, 35, 'horm'), 'too little O₂');
  s += sumBox('hypox', 380, 'Hypoxia (arterial disease, smoking, edema, pressure): fibroblasts and killing need oxygen', 'collagen hydroxylation and neutrophil oxidative killing are oxygen-dependent');
  s += ov('nutr', hump(3, 14, 60, 40, 'horm'), 'poor collagen');
  s += sumBox('nutr', 380, 'Protein, vitamin C and zinc deficiency', 'vitamin C is a cofactor for prolyl and lysyl hydroxylase (collagen cross-links); scurvy reopens old scars');
  return pfig({
    id: 'pf-heal', prefix: P, title: 'Phases of wound healing', tag: 'Stepwise · impaired-healing overlays', w: 640, h: 436,
    label: 'Overlapping phases of wound healing over time', desc: 'Four overlapping curves on a logarithmic time axis from hours to a year: hemostasis in the first hours, inflammation over days, proliferation peaking at about ten days and remodeling over months, with a dashed tensile strength curve rising toward about eighty percent of normal skin, and overlays for diabetes, glucocorticoids, hypoxia and malnutrition.',
    svg: s,
    steps: [
      ['Hemostasis', 'Vasoconstriction, platelet plug and fibrin clot: a scaffold rich in growth factors.'],
      ['Inflammation', 'Neutrophils in the first days, then macrophages, which orchestrate everything that follows.'],
      ['Proliferation', 'Granulation tissue fills the defect, keratinocytes migrate across it and myofibroblasts pull the edges together.'],
      ['Remodeling', 'Collagen is reorganized and cross-linked for a year or more.'],
      ['Strength', 'A scar is weakest early and never reaches the strength of uninjured skin (Gurtner 2008).']
    ],
    overlays: [
      ['dm', 'Diabetes', 'Offloading, glucose control, vascular assessment, infection control.'],
      ['steroid', 'Steroids', 'Chronic steroid users have fragile skin and slow healing.'],
      ['hypox', 'Hypoxia', 'Check pulses and ABI before blaming the wound dressing.'],
      ['nutr', 'Nutrition', 'Albumin is a poor marker; assess intake and weight loss.']
    ],
    cap: '<b>Overview.</b> Healing runs in overlapping phases. Step through them, then overlay a factor that stalls healing.'
  });
}

export const wound = () => section({
  id: 'derm-wound', label: 'Section 2', title: 'Wound healing',
  t30: [
    'Hemostasis → inflammation → proliferation → remodeling, overlapping in time.',
    'Macrophages are essential; neutrophils are not strictly required in clean wounds.',
    'Primary intention: edges apposed; secondary intention: fills by granulation and contraction.',
    'Partial-thickness wounds re-epithelialize from adnexa; full-thickness wounds heal from the edges only.',
    'Chronic wounds stall in inflammation: ischemia, pressure, infection, diabetes, malnutrition, steroids.'
  ],
  body: '<div class="grid2">' + card('Primary, secondary and delayed closure', ul([
    '<b>Primary</b>: edges sutured; small scar; risk of trapping infection.',
    '<b>Secondary</b>: left open to granulate and contract (contaminated wounds, abscess cavities, pressure injuries).',
    '<b>Delayed primary</b>: closed after a few days once infection is controlled.',
    'Moist (not wet) wound beds re-epithelialize faster than dry scabs.'
  ])) + card('Abnormal scars', table(['', 'Extent', 'Course'], [
    ['Hypertrophic', 'Within the wound', 'Often improves over months'],
    ['Keloid', 'Beyond the wound edge', 'Persists, recurs after excision; more common in darker skin'],
    ['Contracture', 'Shortens across joints', 'Burns, thin grafts'],
    ['Marjolin ulcer', 'Squamous cell carcinoma in a chronic wound or scar', 'Biopsy non-healing scars']
  ])) + '</div>',
  figs: [healFig()],
  wrong: [
    ['Adequate perfusion', 'Arterial ulcer', 'Ischemia', 'Painful punched-out ulcer, absent pulses', 'Check ABI; revascularize'],
    ['Venous return', 'Venous ulcer', 'Venous hypertension, edema', 'Medial malleolus, hemosiderin, edema', 'Compression once arterial disease excluded'],
    ['Protective sensation', 'Neuropathic (diabetic) ulcer', 'Unnoticed repetitive pressure', 'Plantar callus and ulcer', 'Offloading'],
    ['Pressure relief', 'Pressure injury', 'Ischemia at bony prominence', 'Sacrum, heels, ischium', 'Reposition, support surface'],
    ['Controlled bioburden', 'Infected wound', 'Bacterial invasion', 'Spreading erythema, pain, odor', 'Debride, treat infection']
  ],
  boxes: {
    pearl: ['Vitamin C is required for collagen hydroxylation: scurvy causes poor healing and bleeding gums.'],
    pit: ['Compression bandaging an ulcer before checking the ABI can cause limb ischemia.'],
    hy: ['A non-healing wound for months, or a changing ulcer edge: biopsy to exclude malignancy or vasculitis/pyoderma gangrenosum.']
  },
  case: { title: 'Dehiscence after laparotomy', stem: 'On day 6 after laparotomy, a patient on long-term prednisone with weight loss has salmon-colored fluid from the wound, which then opens.', qa: [
    ['Which healing phase failed?', 'Proliferation: collagen synthesis and granulation were inadequate when the wound depended on early matrix strength.'],
    ['Contributing physiology?', 'Glucocorticoids, malnutrition, possibly infection and raised intra-abdominal pressure.']
  ] },
  quiz: { title: 'Wound healing quiz', qs: [
    { stem: 'The cell most essential for orchestrating repair:', opts: ['Neutrophil', 'Macrophage', 'Eosinophil', 'Mast cell'], ans: 'b', exp: 'Macrophages direct the transition to repair.' },
    { stem: 'Early granulation tissue collagen is mainly:', opts: ['Type I', 'Type III', 'Type IV', 'Type VII'], ans: 'b', exp: 'Replaced by type I during remodeling.' },
    { stem: 'Vitamin C deficiency impairs:', opts: ['Platelet aggregation', 'Collagen hydroxylation and cross-linking', 'Neutrophil chemotaxis only', 'Keratinocyte division only'], ans: 'b', exp: 'Prolyl and lysyl hydroxylase cofactor.' },
    { stem: 'A scar beyond the original wound margin is:', opts: ['Hypertrophic', 'Keloid', 'Atrophic', 'Contracture'], ans: 'b', exp: 'Keloids grow beyond the wound.' },
    { stem: 'Before compression therapy for a leg ulcer, check:', opts: ['Albumin', 'Ankle–brachial index', 'ESR', 'Wound swab'], ans: 'b', exp: 'Exclude arterial disease.' }
  ] },
  sources: [REF.gurtner, TEXTS.bolognia]
});

/* IM Pharmacology Atlas: renal scenes (nephron = diuretic sites along the tubule). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr;

  ART.nephron = function () {
    var o = '';
    o += t(380, 24, 'Each diuretic blocks Na⁺ entry at one segment; what reaches the next segment decides the effect', 'pa-h', 'middle');
    /* glomerulus */
    o += s('glom', '<circle class="o-glom" cx="78" cy="96" r="34"/><path class="o-art" d="M20,70 C40,72 50,80 56,86 M20,124 C40,120 50,112 56,106"/>' + t(78, 150, 'Glomerulus', 'pa-ts', 'middle'), 'Glomerulus');
    /* tubule path: PCT -> descending limb -> loop -> TAL -> DCT -> CD */
    o += s('pct', p('pct', '<path class="o-tube pct" d="M112,96 C160,80 200,110 240,96 C280,82 300,104 320,112"/>') + t(214, 54, 'Proximal tubule', 'pa-lbl', 'middle') + t(214, 140, '≈65% of filtered Na⁺', 'pa-ts', 'middle') +
      p('ca', rec(176, 96, 'CA', 'enz', true)) + p('sglt2', rec(262, 92, 'SGLT2', 'tr', true)), 'Proximal convoluted tubule');
    o += s('tdl', p('tdl', '<path class="o-tube thin" d="M320,112 C330,180 332,260 336,350"/>') + t(316, 246, 'Thin descending\nlimb (water out)', 'pa-ts', 'end'), 'Thin descending limb');
    o += s('tal', p('tal', '<path class="o-tube tal" d="M336,350 C344,386 380,386 388,350 L398,150"/>') + t(412, 330, 'Thick ascending limb', 'pa-lbl') + t(412, 348, '≈25% of Na⁺', 'pa-ts') +
      p('nkcc2', rec(394, 250, 'NKCC2', 'tr')), 'Thick ascending limb');
    o += s('md', '<circle class="o-md" cx="400" cy="128" r="8"/>' + t(408, 178, 'macula densa', 'pa-ts'), 'Macula densa');
    o += s('dct', p('dct', '<path class="o-tube dct" d="M398,150 C430,96 500,90 540,112"/>') + t(500, 62, 'Distal tubule', 'pa-lbl', 'middle') + t(500, 158, '≈5% of Na⁺', 'pa-ts', 'middle') +
      p('ncc', rec(470, 104, 'NCC', 'tr', true)), 'Distal convoluted tubule');
    o += s('cd', p('cd', '<path class="o-tube cd" d="M540,112 C600,120 640,150 650,200 L660,420"/>') + t(632, 232, 'Collecting duct', 'pa-lbl', 'end') + t(632, 250, '≈2–3% of Na⁺', 'pa-ts', 'end') +
      p('enac', rec(654, 280, 'ENaC', 'tr')) + p('mr', '<circle class="o-target nuc" cx="712" cy="300" r="14"/>' + t(712, 305, 'MR', 'pa-node-t', 'middle')) +
      p('v2', rec(662, 380, 'V2', 'gpcr')), 'Collecting duct principal cell');
    o += p('aldo', t(560, 340, 'aldosterone → MR →\nmore ENaC (K⁺ and H⁺ lost)', 'pa-ts'));
    o += arr('M660,420 L660,440') + t(600, 436, 'urine', 'pa-ts');
    /* consequences */
    o += t(24, 352, 'Delivery effect: blocking an early segment\nfloods the later ones with Na⁺. The collecting\nduct then swaps Na⁺ for K⁺ and H⁺, so loop\nand thiazide diuretics cause hypokalemia and\nmetabolic alkalosis.', 'pa-ts');
    return { vb: '0 0 760 450', title: 'Nephron: where each diuretic acts',
      desc: 'A nephron from glomerulus to collecting duct. Proximal tubule with carbonic anhydrase and SGLT2 (about 65% of filtered sodium); thin descending limb; thick ascending limb with NKCC2 (about 25%); macula densa; distal convoluted tubule with NCC (about 5%); collecting duct principal cell with ENaC, the mineralocorticoid receptor and the V2 receptor (2–3%).',
      svg: o,
      hooks: { ca: [150, 184, 174, 112], sglt2: [262, 176, 262, 108], osm: [282, 300, 330, 240], nkcc2: [470, 262, 404, 252], ncc: [470, 196, 470, 120], enac: [580, 300, 646, 282], mr: [712, 250, 712, 286], v2: [600, 400, 654, 384], urea: [282, 300, 330, 240] } };
  };

  /* hyperkalemia: stabilise (myocyte membrane), shift (Na/K-ATPase), remove (gut binders, kidney) */
  ART.gutk = function () {
    var o = '', pill = H.pill, box = H.box, ion = H.ion;
    o += t(380, 24, 'Hyperkalemia: stabilise the membrane, shift K⁺ into cells, then remove it', 'pa-h', 'middle');
    o += t(135, 50, '1  Stabilise', 'pa-lbl', 'middle') + t(380, 50, '2  Shift into cells', 'pa-lbl', 'middle') + t(625, 50, '3  Remove', 'pa-lbl', 'middle');
    o += '<g transform="translate(0,16)">';
    /* 1: cardiac myocyte */
    o += s('myocyte', box(24, 64, 222, 236, 'o-cell') + t(135, 88, 'Cardiac myocyte', 'pa-ts', 'middle') +
      t(135, 124, 'K⁺ ↑ → resting potential\nless negative', 'pa-ts', 'middle') +
      p('ecg', pill(135, 182, 170, 'peaked T, wide QRS', 'warn')) +
      p('memb', pill(70, 244, 54, 'Ca²⁺', 'mol') + arr('M98,244 L124,244') + rec(135, 244, '', 'ch') + t(152, 249, 'Na⁺ channel', 'pa-ts')), 'Cardiac myocyte membrane');
    /* 2: muscle / liver cell with the pump */
    o += s('kcell', box(268, 64, 224, 236, 'o-cell') + t(380, 286, 'Skeletal muscle and liver cells', 'pa-ts', 'middle') +
      p('nka', rec(380, 64, '', 'tr') + t(396, 70, 'Na⁺/K⁺-ATPase', 'pa-ts') + ion(300, 52, 'K⁺') + '<path class="pa-arr" d="M312,54 C350,54 378,62 382,140" marker-end="url(#ipa-mk-arr)"/>' + ion(384, 160, 'K⁺')) +
      p('ins', rec(330, 230, '', 'gpcr') + t(318, 235, 'insulin R', 'pa-ts', 'end') + arr('M334,214 C340,180 360,130 374,82')) +
      p('b2r', rec(430, 230, '', 'gpcr') + t(442, 235, 'β2 R', 'pa-ts') + arr('M426,214 C420,180 400,130 388,82')), 'Muscle and liver cells');
    /* 3: gut lumen and kidney */
    o += s('colon', box(514, 64, 222, 150, 'o-gutbox') + t(625, 88, 'Colon lumen', 'pa-ts', 'middle') +
      p('bind', pill(625, 132, 190, 'binder: K⁺ in ⇄ Na⁺, Ca²⁺ or H⁺ out', 'mol') + t(625, 176, 'binder is not absorbed;\nK⁺ leaves in stool', 'pa-ts', 'middle')), 'Colon');
    o += s('kidney', p('nkcc2', pill(690, 262, 110, 'urine K⁺ loss', 'fac')), 'Kidney');
    o += '</g>';
    o += p('hd', t(690, 396, 'dialysis if refractory', 'pa-ts', 'middle'));
    return { vb: '0 0 760 412', title: 'Hyperkalemia: stabilise, shift, remove',
      desc: 'Three steps of hyperkalemia treatment. Left: a raised potassium makes the cardiac resting potential less negative, giving peaked T waves and a wide QRS; calcium restores the membrane threshold. Middle: insulin and beta-2 agonists drive the sodium–potassium ATPase on muscle and liver cells, shifting potassium into cells. Right: potassium binders in the colon exchange potassium for sodium, calcium or hydrogen and carry it out in stool; the kidney excretes potassium, helped by loop diuretics; dialysis removes it when other measures fail.',
      svg: o,
      hooks: { memb: [70, 382, 70, 274], kshift: [320, 382, 330, 262], b2k: [446, 382, 430, 262], gut: [590, 382, 590, 230], nkcc2: [690, 358, 690, 292] } };
  };

  /* CKD progression: glomerular haemodynamics (afferent/efferent), tubuloglomerular feedback, MR-driven fibrosis */
  ART.glom = function () {
    var o = '', pill = H.pill, box = H.box, node = H.node;
    o += t(380, 24, 'CKD: lower glomerular pressure, then calm inflammation and fibrosis', 'pa-h', 'middle');
    o += s('aff', p('aff tgf', '<path class="o-art" d="M70,190 L306,190" style="stroke-width:12"/>') + t(150, 172, 'afferent arteriole', 'pa-ts', 'middle'), 'Afferent arteriole');
    o += s('eff', p('eff', '<path class="o-art" d="M454,190 L700,190" style="stroke-width:7"/>') + t(640, 172, 'efferent arteriole', 'pa-ts', 'middle'), 'Efferent arteriole');
    o += s('glom', p('pgc', '<circle class="o-glom" cx="380" cy="190" r="74"/>') + t(380, 186, 'glomerular', 'pa-ts', 'middle') + t(380, 202, 'pressure', 'pa-ts', 'middle'), 'Glomerulus');
    o += p('alb', pill(380, 84, 150, 'albuminuria', 'warn') + arr('M380,116 L380,100'));
    o += p('ang2', pill(560, 100, 118, 'angiotensin II', 'mol') + arr('M560,114 L560,180'));
    o += p('at1 eff', rec(560, 190, '', 'gpcr') + t(574, 222, 'AT1: constricts efferent', 'pa-ts'));
    /* proximal tubule and macula densa */
    o += s('pct', p('sglt2 pct', '<path class="o-tube" d="M380,264 C380,320 320,340 200,340"/>' + rec(250, 336, '', 'tr') + t(250, 372, 'SGLT2 (proximal tubule)', 'pa-ts', 'middle')), 'Proximal tubule');
    o += s('md', p('tgf md', '<circle class="o-md" cx="130" cy="250" r="12"/>' + t(146, 280, 'macula densa', 'pa-ts') + '<path class="pa-arr dash" d="M130,236 L130,204" marker-end="url(#ipa-mk-arr)"/>' + t(150, 226, 'more Na⁺ sensed:\nafferent constricts', 'pa-ts')), 'Macula densa');
    o += p('tgf', '<path class="pa-arr dash" d="M200,340 C160,336 136,300 132,266" marker-end="url(#ipa-mk-arr)"/>');
    /* MR-driven inflammation and fibrosis */
    o += s('kfibro', box(470, 290, 270, 110, 'o-cell') + t(605, 312, 'Podocytes, mesangial cells, fibroblasts', 'pa-ts', 'middle') +
      p('mr', rec(570, 350, '', 'nuc') + t(588, 346, 'MR overactivation:', 'pa-ts') + t(588, 362, 'inflammation, fibrosis', 'pa-ts')), 'Kidney cells: inflammation and fibrosis');
    return { vb: '0 0 760 420', title: 'Glomerulus: targets of the kidney-protective drugs',
      desc: 'The afferent arteriole brings blood into the glomerulus and the efferent arteriole leaves it; their balance sets glomerular pressure, which drives albuminuria and nephron loss. Angiotensin II constricts the efferent arteriole through AT1 receptors. In the proximal tubule SGLT2 reabsorbs sodium with glucose; when it is blocked, more sodium reaches the macula densa, which constricts the afferent arteriole (tubuloglomerular feedback). Overactive mineralocorticoid receptors in kidney cells drive inflammation and fibrosis.',
      svg: o,
      hooks: { ace: [670, 100, 620, 100], at1: [560, 262, 560, 206], sglt2: [250, 404, 250, 352], mr: [410, 350, 562, 350] } };
  };

  /* CKD-mineral and bone disorder */
  ART.mineral = function () {
    var o = '', pill = H.pill, box = H.box;
    o += t(380, 24, 'CKD–mineral bone disorder: phosphate, vitamin D and parathyroid hormone', 'pa-h', 'middle');
    o += s('intestine', box(24, 64, 200, 150, 'o-gutbox') + t(124, 88, 'Gut', 'pa-lbl', 'middle') +
      p('caabs', pill(124, 124, 160, 'Ca²⁺ absorption', 'mol')) + p('pabs', pill(124, 176, 160, 'PO₄ absorption', 'mol')), 'Gut');
    o += s('ptg', box(254, 64, 240, 150, 'o-horm') + t(374, 88, 'Parathyroid', 'pa-lbl', 'middle') +
      p('casr', rec(310, 150, 'CaSR', 'gpcr', true)) + p('vdr', rec(440, 150, 'VDR', 'nuc', true)) + p('pth', t(374, 198, 'PTH secretion', 'pa-ts', 'middle')), 'Parathyroid gland');
    o += s('kidney', box(254, 270, 240, 130, 'o-kid') + t(374, 294, 'Failing kidney', 'pa-lbl', 'middle') +
      p('pex', pill(374, 330, 200, 'PO₄ excretion ↓', 'warn')) + p('calcitriol', pill(374, 370, 200, 'calcitriol made ↓', 'warn')), 'Kidney');
    o += s('bonevasc', box(560, 64, 180, 336, 'o-adr') + t(650, 88, 'Bone and vessels', 'pa-lbl', 'middle') +
      p('pth bonet', t(650, 150, 'PTH ↑ → high-turnover\nbone disease', 'pa-ts', 'middle')) + p('pex calc', t(650, 260, 'high PO₄ ×\nCa²⁺ → vascular\ncalcification', 'pa-ts', 'middle')), 'Bone and vessels');
    o += p('pth', arr('M494,130 L558,130') + t(526, 120, 'PTH', 'pa-ts', 'middle'));
    o += p('calcitriol', '<path class="pa-arr dash" d="M254,370 C180,370 124,320 124,214" marker-end="url(#ipa-mk-arr)"/>' + '<path class="pa-arr dash" d="M478,352 C540,320 540,170 456,152" marker-end="url(#ipa-mk-arr)"/>' + t(28, 392, 'less calcitriol: less gut\nCa²⁺ absorbed, more PTH', 'pa-ts'));
    o += p('pex', arr('M494,330 C530,330 540,260 558,250'));
    return { vb: '0 0 760 420', title: 'CKD–mineral bone disorder: drug targets',
      desc: 'In chronic kidney disease the failing kidney excretes less phosphate and makes less calcitriol. Less calcitriol means less calcium absorbed from the gut and less vitamin D receptor signalling in the parathyroid, so parathyroid hormone rises; high phosphate and low calcium sensed by the calcium-sensing receptor push it higher. High PTH causes high-turnover bone disease, and a high calcium–phosphate product drives vascular calcification. Phosphate binders act in the gut, active vitamin D on the VDR, and calcimimetics on the calcium-sensing receptor.',
      svg: o,
      hooks: { pbind: [124, 240, 124, 190], casr: [300, 240, 310, 166], vdr: [446, 240, 440, 166] } };
  };
})();

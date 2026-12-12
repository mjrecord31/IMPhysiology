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
      hooks: { ca: [150, 184, 174, 112], sglt2: [262, 176, 262, 108], osm: [282, 300, 330, 240], nkcc2: [470, 262, 404, 252], ncc: [470, 196, 470, 120], enac: [580, 300, 646, 282], mr: [712, 250, 712, 286], v2: [600, 400, 654, 384] } };
  };
})();

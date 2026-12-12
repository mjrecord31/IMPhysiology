/* IM Pharmacology Atlas: endocrine scenes (dm = organs of glucose control; thyroid = axis, follicular cell and periphery;
   hpa = adrenal steroidogenesis and receptors; bone = remodelling unit). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;
  function dash(d) { return '<path class="pa-arr dash" d="' + d + '" marker-end="url(#ipa-mk-arr)"/>'; }

  ART.dm = function () {
    var o = '';
    o += t(380, 24, 'Type 2 diabetes: each drug class works on a different organ', 'pa-h', 'middle');
    o += s('bcell', box(24, 50, 220, 176, 'o-horm') + t(134, 72, 'Pancreatic β-cell', 'pa-lbl', 'middle') +
      p('katp', rec(80, 170, 'KATP', 'ch', true)) + p('glp1r', rec(180, 170, 'GLP-1R', 'gpcr', true)) + p('ins', pill(134, 106, 120, 'insulin release', 'out')), 'Pancreatic beta cell');
    o += s('gutinc', box(270, 50, 220, 126, 'o-gutbox') + t(380, 72, 'Gut L cells and plasma', 'pa-lbl', 'middle') +
      p('glp1', pill(330, 112, 70, 'GLP-1', 'mol')) + p('dpp4', node(440, 112, 22, 'DPP-4', 'enz') + inh('M418,112 L368,112')) + t(330, 150, 'half-life ~2 min', 'pa-ts', 'middle'), 'Gut incretins');
    o += p('glp1', arr('M296,118 C250,130 214,158 194,168'));
    o += s('brain', box(516, 50, 220, 126, 'o-ner') + t(626, 72, 'Brain', 'pa-lbl', 'middle') +
      p('glp1b', rec(580, 120, '', 'gpcr') + t(596, 124, 'satiety ↑, intake ↓', 'pa-ts')), 'Brain appetite centres');
    o += s('liver', box(24, 260, 220, 150, 'o-liv') + t(134, 282, 'Liver', 'pa-lbl', 'middle') +
      p('hgo', pill(134, 330, 150, 'gluconeogenesis', 'mol') + t(134, 368, 'hepatic glucose output', 'pa-ts', 'middle')), 'Liver');
    o += s('musclefat', box(270, 260, 220, 150, 'o-cell') + t(380, 282, 'Muscle and fat', 'pa-lbl', 'middle') +
      p('insr', rec(320, 336, 'INSR', 'tr', true)) + p('ppar', rec(430, 336, 'PPARγ', 'nuc', true)) + t(380, 394, 'GLUT4: glucose uptake', 'pa-ts', 'middle'), 'Muscle and adipose tissue');
    o += s('kidney', box(516, 260, 220, 150, 'o-kid') + t(626, 282, 'Kidney (proximal tubule)', 'pa-lbl', 'middle') +
      p('sglt2', rec(600, 336, 'SGLT2', 'tr', true)) + t(626, 392, 'glucose and Na⁺ to urine', 'pa-ts', 'middle'), 'Kidney');
    return { vb: '0 0 760 466', title: 'Glucose control: targets of the diabetes drugs',
      desc: 'Six organs. The pancreatic beta cell releases insulin when ATP closes KATP channels and when GLP-1 acts on its receptor. Gut L cells release GLP-1, which DPP-4 inactivates within minutes. GLP-1 also acts in the brain to increase satiety. The liver makes glucose by gluconeogenesis. Muscle and fat take up glucose through insulin receptors and GLUT4; PPAR-gamma controls insulin sensitivity. The proximal tubule reabsorbs glucose through SGLT2.',
      svg: o,
      hooks: { katp: [80, 243, 80, 186], glp1: [196, 243, 180, 186], tirz: [640, 243, 582, 136], dpp4: [440, 200, 440, 134], liv: [134, 440, 134, 344], insr: [320, 440, 320, 352], ppar: [440, 440, 430, 352], sglt2: [600, 440, 600, 352] } };
  };

  ART.thyroid = function () {
    var o = '';
    o += t(380, 24, 'Thyroid: make less hormone, replace it, or block its effects', 'pa-h', 'middle');
    o += s('hypopit', p('tsh', pill(100, 76, 80, 'TRH', 'mol') + arr('M100,90 L100,118') + pill(100, 134, 80, 'TSH', 'mol') + arr('M140,140 C170,150 190,160 196,170')) + t(100, 56, 'Hypothalamus, pituitary', 'pa-ts', 'middle'), 'Hypothalamus and pituitary');
    o += s('follicle', box(200, 60, 330, 260, 'o-horm') + t(365, 82, 'Thyroid follicular cell', 'pa-lbl', 'middle') +
      p('nis', rec(200, 196, '', 'tr') + t(214, 228, 'NIS', 'pa-ts') + H.ion(160, 196, 'I⁻') + arr('M172,196 L190,196')) +
      p('tpo', node(320, 160, 24, 'TPO', 'enz') + t(312, 112, 'TPO oxidises iodide, couples T4 and T3', 'pa-ts', 'middle')) +
      '<circle class="o-colloid" cx="450" cy="170" r="44"/>' + t(450, 166, 'colloid', 'pa-ts', 'middle') + t(450, 182, '(thyroglobulin)', 'pa-ts', 'middle') +
      p('t4', pill(450, 282, 110, 'T4 ≫ T3 out', 'out')), 'Thyroid follicular cell');
    o += p('t4', arr('M506,282 L556,282') + t(100, 168, 'T4 feeds back on TSH', 'pa-ts', 'middle'));
    o += s('periph', box(560, 60, 176, 260, 'o-cell') + t(648, 82, 'Peripheral tissues', 'pa-lbl', 'middle') +
      p('dio', node(620, 140, 22, 'DIO', 'enz') + t(646, 128, 'T4 → T3', 'pa-ts')) +
      p('tr', rec(620, 240, '', 'nuc') + t(634, 210, 'TR', 'pa-ts')) +
      p('b1', rec(700, 240, '', 'gpcr') + t(696, 210, 'β1', 'pa-ts', 'end') + t(648, 298, 'tremor, tachycardia', 'pa-ts', 'middle')), 'Peripheral tissues');
    return { vb: '0 0 760 420', title: 'Thyroid axis: targets of the thyroid drugs',
      desc: 'TRH from the hypothalamus releases TSH, which drives the thyroid follicular cell. Iodide enters through the sodium–iodide symporter (NIS); thyroid peroxidase (TPO) oxidises it and couples iodinated tyrosines into T4 and T3 on thyroglobulin in the colloid. The gland releases mostly T4, which feeds back to suppress TSH. In tissues, deiodinases convert T4 to active T3, which acts on nuclear thyroid hormone receptors; adrenergic beta-1 receptors mediate tremor and tachycardia in thyrotoxicosis.',
      svg: o,
      hooks: { tpo: [320, 356, 320, 184], nis: [140, 356, 196, 212], tr: [620, 356, 620, 256], b1: [704, 388, 700, 256] } };
  };

  ART.hpa = function () {
    var o = '';
    o += t(380, 24, 'Adrenal axis: replace, suppress or block cortisol and aldosterone', 'pa-h', 'middle');
    o += s('pit', p('acth', pill(120, 70, 90, 'ACTH', 'mol') + arr('M120,84 L120,118')) + t(176, 74, 'pituitary', 'pa-ts'), 'Pituitary corticotroph');
    o += s('adrenal', box(30, 120, 340, 220, 'o-adr') + t(200, 142, 'Adrenal cortex', 'pa-lbl', 'middle') +
      t(46, 178, 'zona glomerulosa', 'pa-ts') + p('aldo', pill(300, 178, 110, 'aldosterone', 'mol')) +
      t(46, 222, 'zona fasciculata', 'pa-ts') +
      pill(90, 270, 100, 'cholesterol', 'mol') + arr('M140,270 L172,270') + p('cyp', node(196, 270, 22, '11β', 'enz')) + arr('M218,270 L252,270') + p('cort', pill(300, 270, 90, 'cortisol', 'mol')) +
      t(196, 312, 'CYP11B1: last step to cortisol', 'pa-ts', 'middle'), 'Adrenal cortex');
    o += p('cort', arr('M346,266 C400,250 450,236 492,228') + dash('M300,254 C300,180 200,90 168,74') + t(232, 104, 'feedback', 'pa-ts'));
    o += p('aldo', arr('M356,174 C470,150 600,170 646,206'));
    o += s('gctissue', box(420, 120, 316, 220, 'o-cell') + t(578, 142, 'Target tissues', 'pa-lbl', 'middle') +
      p('gr', rec(500, 230, '', 'nuc') + t(516, 226, 'GR', 'pa-ts') + t(500, 280, 'anti-inflammatory,\nglucose ↑, bone loss', 'pa-ts', 'middle')) +
      p('mr', rec(650, 230, '', 'nuc') + t(666, 226, 'MR', 'pa-ts') + t(650, 280, 'Na⁺ retained,\nK⁺ lost', 'pa-ts', 'middle')), 'Glucocorticoid and mineralocorticoid target tissues');
    return { vb: '0 0 760 450', title: 'Adrenal axis: steroid drug targets',
      desc: 'ACTH from the pituitary drives the adrenal cortex. The zona glomerulosa makes aldosterone; the zona fasciculata turns cholesterol into cortisol, with 11-beta-hydroxylase (CYP11B1) as the last step. Cortisol feeds back to suppress ACTH. In tissues, cortisol acts on glucocorticoid receptors (anti-inflammatory and metabolic effects) and aldosterone on mineralocorticoid receptors (sodium retention, potassium loss).',
      svg: o,
      hooks: { gr: [500, 396, 500, 246], mr: [650, 396, 650, 246], cyp: [196, 396, 196, 292] } };
  };

  ART.bone = function () {
    var o = '';
    o += t(380, 24, 'Osteoporosis: slow resorption or build new bone', 'pa-h', 'middle');
    o += t(180, 80, 'Resorption', 'pa-lbl', 'middle') + t(520, 80, 'Formation', 'pa-lbl', 'middle');
    o += s('bonematrix', box(24, 300, 712, 84, 'o-bone', 4) + '<path class="o-pit" d="M130,300 C140,326 210,326 222,300"/>' +
      t(380, 370, 'mineralised bone with osteocytes', 'pa-ts', 'middle'), 'Bone matrix');
    o += s('osteoclast', p('ocl', node(178, 262, 36, 'osteoclast', 'enz')) + p('rank', rec(214, 222, '', 'tr') + t(198, 210, 'RANK', 'pa-ts', 'end')), 'Osteoclast');
    o += p('rankl', pill(330, 196, 70, 'RANKL', 'mol') + arr('M296,200 L224,218'));
    o += s('osteoblast', p('obl', node(440, 262, 36, 'osteoblast', 'anti') + arr('M414,236 L362,208')) + p('pth1r', rec(440, 218, '', 'gpcr') + t(456, 210, 'PTH1R', 'pa-ts')), 'Osteoblast');
    o += s('osteocyte', p('sost', node(610, 338, 12, '', 'enz') + t(628, 343, 'osteocyte', 'pa-ts') + arr('M610,324 L610,268') + pill(610, 252, 96, 'sclerostin', 'mol') + inh('M562,256 L480,262') + t(520, 290, 'blocks Wnt', 'pa-ts', 'middle')), 'Osteocyte');
    return { vb: '0 0 760 400', title: 'Bone remodelling: osteoporosis drug targets',
      desc: 'Osteoclasts resorb bone when RANKL, made by osteoblasts, binds RANK on osteoclast precursors. Osteoblasts form bone; intermittent PTH acting on PTH1R stimulates them, and sclerostin from osteocytes inside the bone blocks Wnt signalling in osteoblasts.',
      svg: o,
      hooks: { bp: [130, 130, 168, 226], rankl: [330, 130, 330, 182], pth1r: [480, 130, 444, 204], sost: [640, 130, 612, 238] } };
  };
})();

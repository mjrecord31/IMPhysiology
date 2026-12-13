/* IM Pharmacology Atlas: batch-5a scenes.
   htnemerg = beta-blockers, central sympatholytics and IV agents for hypertensive emergency; tgscene = triglycerides and rare lipid disorders;
   cfsmoke = cystic fibrosis, COPD add-ons and smoking cessation; igascene = IgA nephropathy; renanemia = anemia of CKD;
   appetite = obesity pharmacotherapy; gutglu = acarbose, pramlintide and rescue glucagon; bone2 = SERMs, vitamin D and calcium;
   endotgt = targeted endocrine therapies (type 1 diabetes delay, thyroid eye disease, CAH). Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box, ion = H.ion;

  /* three-column frame helpers: columns at x = 24, 274, 524 */
  function head(txt) { return t(380, 24, txt, 'pa-h', 'middle'); }
  function links() { return arr('M254,150 L274,150') + arr('M504,150 L524,150'); }

  ART.htnemerg = function () {
    var o = head('Beta-blockers, central agents and IV drugs for hypertensive emergency');
    o += s('brainsym', box(24, 50, 230, 250, 'o-ner') + t(139, 72, 'Brainstem', 'pa-lbl', 'middle') +
      p('a2', node(139, 150, 24, 'α2', 'enz')) + t(139, 214, 'α2 agonists cut', 'pa-ts', 'middle') + t(139, 230, 'sympathetic outflow', 'pa-ts', 'middle'), 'Brainstem');
    o += s('heartbb', box(274, 50, 230, 250, 'o-cell') + t(389, 72, 'Heart and kidney', 'pa-lbl', 'middle') +
      p('b1', rec(389, 170, 'β1', 'gpcr')) + t(389, 236, 'slower rate, less force,', 'pa-ts', 'middle') + t(389, 252, 'less renin release', 'pa-ts', 'middle'), 'Heart and kidney');
    o += s('artnp', box(524, 50, 212, 250, 'o-vwall') + t(630, 72, 'Arteriole smooth muscle', 'pa-lbl', 'middle') +
      p('no', node(584, 150, 22, 'NO', 'enz')) + arr('M606,150 L654,150') + node(680, 150, 22, 'sGC', 'enz') +
      t(630, 198, 'NO → cGMP: vasodilation', 'pa-ts', 'middle') + p('a1', rec(630, 244, 'α1', 'gpcr')), 'Arteriole smooth muscle');
    o += links();
    return { vb: '0 0 760 316', title: 'Beta-blockers, central agents and hypertensive emergency drugs',
      desc: 'Left: in the brainstem, alpha-2 agonists reduce sympathetic outflow. Middle: beta-1 receptors on the heart and the renin-releasing cells of the kidney; blocking them slows the rate, reduces force and lowers renin. Right: in arteriolar smooth muscle, nitric oxide (NO) activates soluble guanylate cyclase (sGC) to make cGMP and relax the vessel; alpha-1 receptors constrict it.',
      svg: o,
      hooks: { a2: [139, 104, 139, 126], b1iv: [338, 112, 381, 156], b1: [447, 112, 397, 156], no: [584, 104, 584, 128] } };
  };

  ART.tgscene = function () {
    var o = head('Triglycerides and rare lipid disorders');
    o += s('adipo', box(24, 50, 230, 250, 'o-fatbox') + t(139, 72, 'Adipocyte', 'pa-lbl', 'middle') +
      p('hca2', rec(139, 150, 'HCA2', 'gpcr')) + t(139, 214, 'less lipolysis, so less', 'pa-ts', 'middle') + t(139, 230, 'fatty acid reaches the liver', 'pa-ts', 'middle'), 'Adipocyte');
    o += s('hepvldl', box(274, 50, 230, 250, 'o-liv') + t(389, 72, 'Hepatocyte', 'pa-lbl', 'middle') +
      p('mtp', node(338, 150, 24, 'MTP', 'enz')) + p('pparf', node(454, 150, 26, 'PPARα', 'enz')) +
      t(389, 214, 'VLDL assembly and', 'pa-ts', 'middle') + t(389, 230, 'fatty acid oxidation', 'pa-ts', 'middle'), 'Hepatocyte');
    o += s('plasmatg', box(524, 50, 212, 250, 'o-vbox') + t(630, 72, 'Plasma', 'pa-lbl', 'middle') +
      p('tg', pill(630, 130, 100, 'VLDL / TG', 'mol')) + t(630, 172, 'LPL clears triglyceride', 'pa-ts', 'middle') +
      p('lpl', node(584, 212, 20, 'LPL', 'enz')) + inh('M654,212 L608,212') + p('angptl3', node(680, 212, 24, 'ANG3', 'enz')), 'Plasma');
    o += links();
    return { vb: '0 0 760 316', title: 'Triglyceride and rare lipid drug targets',
      desc: 'Left: in the adipocyte, the HCA2 receptor reduces lipolysis, so less fatty acid reaches the liver. Middle: in the hepatocyte, microsomal triglyceride transfer protein (MTP) assembles VLDL, and PPAR-alpha drives fatty acid oxidation. Right: in plasma, lipoprotein lipase (LPL) clears triglyceride from VLDL; ANGPTL3 (ANG3) inhibits LPL and endothelial lipase.',
      svg: o,
      hooks: { hca2: [139, 104, 139, 134], mtp: [338, 104, 338, 126], pparf: [456, 104, 454, 124], tg: [630, 96, 630, 117], angptl3: [680, 268, 680, 236] } };
  };

  ART.cfsmoke = function () {
    var o = head('Cystic fibrosis, COPD add-ons and smoking cessation');
    o += s('cfepi', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Airway epithelial cell', 'pa-lbl', 'middle') +
      p('cftr', rec(139, 150, 'CFTR', 'gpcr')) + ion(186, 130, 'Cl⁻') +
      t(139, 214, 'correctors fold it;', 'pa-ts', 'middle') + t(139, 230, 'a potentiator opens it', 'pa-ts', 'middle'), 'Airway epithelial cell');
    o += s('asmcopd', box(274, 50, 230, 250, 'o-vwall') + t(389, 72, 'Airway muscle, immune cells', 'pa-lbl', 'middle') +
      p('pde3', node(336, 150, 22, 'PDE3', 'enz')) + p('pde4c', node(442, 150, 22, 'PDE4', 'enz')) + pill(389, 150, 44, 'cAMP', 'mol') +
      t(389, 198, 'more cAMP: bronchodilation,', 'pa-ts', 'middle') + t(389, 214, 'less inflammation', 'pa-ts', 'middle') +
      p('ador', rec(450, 256, 'AdoR', 'gpcr')), 'Airway smooth muscle and immune cells');
    o += s('vtareward', box(524, 50, 212, 250, 'o-ner') + t(630, 72, 'Brain reward pathway', 'pa-lbl', 'middle') +
      p('a4b2', rec(602, 150, 'α4β2', 'gpcr')) + arr('M618,150 L660,150') + node(686, 150, 20, 'DA', 'enz') +
      t(630, 214, 'nicotinic receptor drives', 'pa-ts', 'middle') + t(630, 230, 'dopamine release and craving', 'pa-ts', 'middle'), 'Brain reward pathway');
    return { vb: '0 0 760 316', title: 'Cystic fibrosis, COPD and smoking-cessation drug targets',
      desc: 'Left: the CFTR chloride channel in the airway epithelial cell; correctors help the mutant protein fold and reach the surface and a potentiator holds it open. Middle: in airway smooth muscle and immune cells, phosphodiesterases 3 and 4 (PDE3, PDE4) break down cAMP; blocking them relaxes the airway and damps inflammation; adenosine receptors (AdoR) are a second theophylline target. Right: in the brain reward pathway, the alpha-4 beta-2 nicotinic receptor drives dopamine (DA) release and craving.',
      svg: o,
      hooks: { cftr: [139, 104, 139, 134], pde34: [389, 104, 389, 137], ador: [360, 270, 440, 258], a4b2: [602, 104, 602, 134] } };
  };

  ART.igascene = function () {
    var o = head('IgA nephropathy: from gut to glomerulus');
    o += s('peyer', box(24, 50, 230, 250, 'o-gutbox') + t(139, 72, 'Gut lymphoid tissue (ileum)', 'pa-lbl', 'middle') +
      p('tcell', node(139, 150, 26, 'B/T', 'anti')) + t(139, 214, 'makes galactose-deficient', 'pa-ts', 'middle') + t(139, 230, 'IgA1 (Gd-IgA1)', 'pa-ts', 'middle'), 'Gut lymphoid tissue');
    o += s('mesang', box(274, 50, 230, 250, 'o-kid') + t(389, 72, 'Mesangium', 'pa-lbl', 'middle') +
      pill(389, 124, 120, 'IgA complexes', 'mol') + p('cfb', node(350, 196, 22, 'fB', 'enz')) + arr('M372,196 L414,196') + node(438, 196, 22, 'C3', 'enz') +
      t(389, 284, 'alternative complement pathway', 'pa-ts', 'middle'), 'Mesangium');
    o += s('podoet', box(524, 50, 212, 250, 'o-cell') + t(630, 72, 'Podocyte, mesangial cell', 'pa-lbl', 'middle') +
      p('eta', rec(584, 170, 'ETA', 'gpcr')) + p('at1', rec(676, 170, 'AT1', 'gpcr')) +
      t(630, 240, 'proteinuria and scarring', 'pa-ts', 'middle'), 'Podocyte and mesangial cell');
    o += links();
    return { vb: '0 0 760 316', title: 'IgA nephropathy drug targets',
      desc: 'Left: gut-associated lymphoid tissue in the ileum makes galactose-deficient IgA1. Middle: IgA immune complexes lodge in the mesangium and activate the alternative complement pathway through factor B (fB) and C3. Right: endothelin type A (ETA) and angiotensin II type 1 (AT1) receptors on podocytes and mesangial cells drive proteinuria and scarring.',
      svg: o,
      hooks: { 'h-bud': [139, 104, 139, 122], cfb: [350, 248, 350, 220], era: [560, 108, 582, 152], dera: [630, 130, 630, 170], at1: [702, 108, 678, 152] } };
  };

  ART.renanemia = function () {
    var o = head('Anemia of CKD: oxygen sensing, EPO and iron');
    o += s('pertub', box(24, 50, 230, 250, 'o-kid') + t(139, 72, 'Kidney EPO-producing cell', 'pa-lbl', 'middle') +
      p('phd', node(106, 150, 22, 'PHD', 'enz')) + inh('M130,150 L166,150') + node(192, 150, 22, 'HIF', 'enz') +
      t(139, 214, 'HIF switches on the EPO gene;', 'pa-ts', 'middle') + t(139, 230, 'failing kidneys make too little', 'pa-ts', 'middle'), 'Kidney EPO-producing cell');
    o += s('marrowck', box(274, 50, 230, 250, 'o-cell') + t(389, 72, 'Marrow erythroid progenitor', 'pa-lbl', 'middle') +
      p('epor', rec(389, 150, 'EPO-R', 'gpcr')) + t(389, 214, 'survives and matures', 'pa-ts', 'middle') + t(389, 230, 'into red cells', 'pa-ts', 'middle'), 'Marrow erythroid progenitor');
    o += s('ironck', box(524, 50, 212, 250, 'o-vbox') + t(630, 72, 'Iron supply', 'pa-lbl', 'middle') +
      node(584, 150, 22, 'Hep', 'warn') + p('tf', pill(676, 150, 62, 'Tf–Fe', 'mol')) +
      t(630, 214, 'hepcidin traps iron in gut', 'pa-ts', 'middle') + t(630, 230, 'and macrophages', 'pa-ts', 'middle'), 'Iron supply');
    o += links();
    return { vb: '0 0 760 316', title: 'Anemia of CKD drug targets',
      desc: 'Left: in the kidney EPO-producing cell, prolyl hydroxylase (PHD) marks hypoxia-inducible factor (HIF) for destruction; when HIF survives it switches on the erythropoietin gene, but failing kidneys make too little. Middle: erythropoietin acts on its receptor (EPO-R) on marrow erythroid progenitors, which survive and mature into red cells. Right: hepcidin (Hep) traps iron in the gut and macrophages, limiting transferrin-bound iron (Tf-Fe) for the marrow.',
      svg: o,
      hooks: { phd: [106, 104, 106, 126], epor: [389, 104, 389, 134], tf: [676, 104, 676, 136] } };
  };

  ART.appetite = function () {
    var o = head('Obesity: appetite circuits and fat absorption');
    o += s('arcuate', box(24, 50, 712, 200, 'o-ner') + t(380, 72, 'Hypothalamus and brainstem: appetite circuits', 'pa-lbl', 'middle') +
      p('pomc', node(130, 160, 30, 'POMC', 'anti')) + arr('M160,160 L282,160') + p('mc4r', rec(300, 160, 'MC4R', 'gpcr')) +
      p('glp1r glp1b', rec(470, 160, 'GLP-1R', 'gpcr')) + p('ne', node(642, 160, 24, 'NE', 'enz')) +
      t(130, 226, 'POMC neurons signal fullness', 'pa-ts', 'middle') + t(470, 226, 'GLP-1 signals satiety', 'pa-ts', 'middle') + t(642, 226, 'noradrenaline cuts appetite', 'pa-ts', 'middle'), 'Hypothalamus and brainstem');
    o += s('gutob', box(24, 270, 712, 180, 'o-gutbox') + t(380, 292, 'Gut lumen: fat digestion', 'pa-lbl', 'middle') +
      p('lipase', node(300, 370, 28, 'Lipase', 'enz')) + arr('M328,370 L420,370') + pill(490, 370, 120, 'fat absorbed', 'mol') +
      t(380, 426, 'blocked lipase: undigested fat leaves in the stool', 'pa-ts', 'middle'), 'Gut lumen');
    return { vb: '0 0 760 470', title: 'Obesity drug targets',
      desc: 'Top: appetite circuits in the hypothalamus and brainstem. POMC neurons signal fullness through the melanocortin-4 receptor (MC4R); GLP-1 receptors signal satiety; noradrenaline (NE) release cuts appetite. Bottom: in the gut lumen, pancreatic and gastric lipases digest dietary fat so it can be absorbed; when lipase is blocked, undigested fat leaves in the stool.',
      svg: o,
      hooks: { pomc: [130, 104, 130, 130], mc4r: [300, 104, 300, 145], glp1: [414, 104, 464, 145], tirz: [526, 104, 476, 145], ne: [642, 104, 642, 136], lipase: [300, 314, 300, 342] } };
  };

  ART.gutglu = function () {
    var o = head('Acarbose, pramlintide and glucagon');
    o += s('brushb', box(24, 50, 230, 250, 'o-gutbox') + t(139, 72, 'Small-intestine brush border', 'pa-lbl', 'middle') +
      p('agluc', node(139, 150, 28, 'α-gluc', 'enz')) + t(139, 214, 'starch and sucrose are', 'pa-ts', 'middle') + t(139, 230, 'split into glucose here', 'pa-ts', 'middle'), 'Small-intestine brush border');
    o += s('stomamy', box(274, 50, 230, 250, 'o-horm') + t(389, 72, 'Brainstem and stomach', 'pa-lbl', 'middle') +
      p('amyr', rec(389, 150, 'AMY-R', 'gpcr')) + t(389, 214, 'slower gastric emptying,', 'pa-ts', 'middle') + t(389, 230, 'less glucagon, satiety', 'pa-ts', 'middle'), 'Brainstem and stomach');
    o += s('livgluc', box(524, 50, 212, 250, 'o-liv') + t(630, 72, 'Liver', 'pa-lbl', 'middle') +
      p('glr', rec(630, 150, 'GCGR', 'gpcr')) + t(630, 214, 'glycogen broken down', 'pa-ts', 'middle') + t(630, 230, 'to glucose', 'pa-ts', 'middle'), 'Liver');
    return { vb: '0 0 760 316', title: 'Acarbose, amylin analogue and glucagon targets',
      desc: 'Left: alpha-glucosidase enzymes on the small-intestine brush border split starch and sucrose into glucose for absorption. Middle: amylin receptors (AMY-R) in the brainstem slow gastric emptying, suppress glucagon after meals and promote satiety. Right: the glucagon receptor (GCGR) on liver cells drives glycogen breakdown to glucose.',
      svg: o,
      hooks: { agluc: [139, 104, 139, 122], amyr: [389, 104, 389, 134], glr: [630, 104, 630, 134] } };
  };

  ART.bone2 = function () {
    var o = head('Osteoporosis: SERMs, vitamin D and calcium');
    o += s('skinliv', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Vitamin D activation', 'pa-lbl', 'middle') +
      p('d25', pill(139, 142, 124, 'D3 → 25-OH D', 'mol')) + arr('M139,156 L139,180') + pill(139, 198, 124, '1,25-(OH)₂ D', 'mol') +
      t(139, 244, 'skin or diet, then liver,', 'pa-ts', 'middle') + t(139, 260, 'then kidney', 'pa-ts', 'middle'), 'Vitamin D activation');
    o += s('gutca', box(274, 50, 230, 250, 'o-gutbox') + t(389, 72, 'Gut: calcium absorption', 'pa-lbl', 'middle') +
      p('caab', node(389, 150, 24, 'Ca²⁺', 'enz')) + t(389, 214, 'needs vitamin D; citrate', 'pa-ts', 'middle') + t(389, 230, 'absorbs without stomach acid', 'pa-ts', 'middle'), 'Gut: calcium absorption');
    o += s('osteoer', box(524, 50, 212, 250, 'o-bone') + t(630, 72, 'Bone', 'pa-lbl', 'middle') +
      p('er', rec(630, 150, 'ER', 'gpcr')) + t(630, 214, 'estrogen-like in bone:', 'pa-ts', 'middle') + t(630, 230, 'less resorption', 'pa-ts', 'middle'), 'Bone');
    o += links();
    return { vb: '0 0 760 316', title: 'SERM, vitamin D and calcium targets',
      desc: 'Left: vitamin D3 from skin or diet is converted to 25-hydroxyvitamin D in the liver and then to active 1,25-dihydroxyvitamin D in the kidney. Middle: the gut absorbs calcium, which needs vitamin D; calcium citrate is absorbed without stomach acid. Right: in bone, estrogen receptor (ER) activation reduces bone resorption.',
      svg: o,
      hooks: { d25: [139, 102, 139, 129], caab: [389, 104, 389, 126], er: [630, 104, 630, 134] } };
  };

  ART.endotgt = function () {
    var o = head('Targeted endocrine therapies');
    o += s('isletatt', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Pancreatic islet', 'pa-lbl', 'middle') +
      p('cd3', node(92, 150, 24, 'T', 'anti')) + arr('M116,150 L158,150') + node(184, 150, 22, 'β', 'enz') +
      t(139, 214, 'autoreactive T cells', 'pa-ts', 'middle') + t(139, 230, 'destroy β cells', 'pa-ts', 'middle'), 'Pancreatic islet');
    o += s('orbit', box(274, 50, 230, 250, 'o-fatbox') + t(389, 72, 'Orbital fibroblast', 'pa-lbl', 'middle') +
      p('igf1r', rec(356, 150, 'IGF-1R', 'gpcr')) + rec(424, 150, 'TSHR', 'gpcr') +
      t(389, 214, 'fat and muscle swell:', 'pa-ts', 'middle') + t(389, 230, 'proptosis, double vision', 'pa-ts', 'middle'), 'Orbital fibroblast');
    o += s('pitcrh', box(524, 50, 212, 250, 'o-horm') + t(630, 72, 'Pituitary corticotroph', 'pa-lbl', 'middle') +
      p('crf1', rec(590, 150, 'CRF1', 'gpcr')) + arr('M606,150 L650,150') + pill(688, 150, 62, 'ACTH', 'mol') +
      t(630, 214, 'less ACTH: less adrenal', 'pa-ts', 'middle') + t(630, 230, 'androgen excess', 'pa-ts', 'middle'), 'Pituitary corticotroph');
    return { vb: '0 0 760 316', title: 'Targeted endocrine drug targets',
      desc: 'Left: in the pancreatic islet, autoreactive T cells destroy insulin-making beta cells. Middle: on orbital fibroblasts, the IGF-1 receptor and TSH receptor (TSHR) signal together, and orbital fat and muscle swell, causing proptosis and double vision. Right: on pituitary corticotrophs, the corticotropin-releasing factor type 1 receptor (CRF1) drives ACTH; less ACTH means less adrenal androgen excess in congenital adrenal hyperplasia.',
      svg: o,
      hooks: { cd3: [92, 104, 92, 126], igf1r: [356, 104, 356, 134], crf1: [590, 104, 590, 134] } };
  };
})();

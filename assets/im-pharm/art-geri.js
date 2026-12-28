/* IM Pharmacology Atlas: geriatrics scenes.
   geribeers = where the Beers drug classes act; gerikid = kidney function and renally cleared drugs.
   Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, node = H.node, box = H.box;
  function head(txt) { return t(380, 24, txt, 'pa-h', 'middle'); }
  function cap(x, y, a, b) { return t(x, y, a, 'pa-ts', 'middle') + (b ? t(x, y + 16, b, 'pa-ts', 'middle') : ''); }
  /* a 3 × 2 grid of panels, 232 wide: centres at x 140, 380, 620; tops at y 50 and 260 */
  var X = [24, 264, 504], CX = [140, 380, 620], Y = [50, 260];
  function panel(id, col, row, cls, title, inner, a, b) {
    return s(id, box(X[col], Y[row], 232, 190, cls) + t(CX[col], Y[row] + 22, title, 'pa-lbl', 'middle') + inner + cap(CX[col], Y[row] + 150, a, b), title);
  }

  ART.geribeers = function () {
    var o = head('Beers drug classes: where they act in an older adult');
    o += panel('gbrgaba', 0, 0, 'o-ner', 'Brain: GABA-A synapse', p('ggaba-a', rec(140, 128, 'GABA-A', 'ch')), 'more inhibition: sedation,', 'slower reactions, falls');
    o += panel('gbrach', 1, 0, 'o-ner', 'Muscarinic receptors', p('gm1', rec(380, 128, 'M1–M3', 'gpcr')), 'less acetylcholine signal: confusion,', 'retention, constipation');
    o += panel('gbrda', 2, 0, 'o-ner', 'Brain: dopamine D2', p('gd2', rec(620, 128, 'D2', 'gpcr')), 'D2 block: parkinsonism, sedation;', 'more stroke and death in dementia');
    o += panel('gbcell', 0, 1, 'o-horm', 'Pancreatic β cell', p('gkatp', rec(140, 338, 'K-ATP', 'ch')), 'channel closed: insulin released', 'even when glucose is low');
    o += panel('gkidpg', 1, 1, 'o-kid', 'Kidney and stomach', p('gcox', node(380, 342, 24, 'COX', 'enz')), 'prostaglandins keep kidney flow', 'and protect the stomach lining');
    o += panel('gparie', 2, 1, 'o-gutbox', 'Gastric parietal cell', p('gpump', rec(620, 338, 'H⁺/K⁺ pump', 'ch')), 'acid secretion; long-term block', 'linked to infection and fractures');
    return { vb: '0 0 760 470', title: 'Beers drug classes and their targets',
      desc: 'Six panels. Top left: GABA-A receptors in the brain, where benzodiazepines and Z-drugs increase inhibition, causing sedation and falls. Top middle: muscarinic receptors in the brain, bladder and gut, blocked by anticholinergic drugs, causing confusion, retention and constipation. Top right: dopamine D2 receptors blocked by antipsychotics, causing parkinsonism and sedation and raising stroke and death in dementia. Bottom left: the ATP-sensitive potassium channel of the pancreatic beta cell, closed by sulfonylureas, releasing insulin even when glucose is low. Bottom middle: cyclooxygenase in the kidney and stomach, blocked by NSAIDs. Bottom right: the proton pump of the gastric parietal cell, blocked by proton pump inhibitors.',
      svg: o,
      hooks: { 'ggaba-a': [140, 94, 140, 112], gm1: [380, 94, 380, 112], gd2: [620, 94, 620, 112], gkatp: [140, 304, 140, 322], gcox: [380, 304, 380, 318], gpump: [620, 304, 620, 322] } };
  };

  ART.gerikid = function () {
    var o = head('The aging kidney and drugs it clears');
    o += panel('gglom', 0, 0, 'o-kid', 'Aging glomerulus', p('ggfr', node(140, 132, 28, 'GFR', 'warn')), 'GFR falls with age; low muscle', 'mass keeps creatinine "normal"');
    o += panel('gcoag', 1, 0, 'o-vwall', 'Coagulation', p('gxa', node(330, 132, 22, 'Xa/IIa', 'enz')) + p('gat', node(430, 132, 22, 'AT', 'enz')), 'DOACs block Xa or thrombin;', 'LMWH works through antithrombin');
    o += panel('gnerve', 2, 0, 'o-ner', 'Nerve terminal', p('ga2d', rec(620, 128, 'α2δ', 'ch')), 'less calcium entry and', 'transmitter release');
    o += panel('gliver', 0, 1, 'o-horm', 'Liver', p('gmito', node(140, 342, 24, 'Mito', 'enz')), 'less glucose made', 'between meals');
    o += panel('gheart', 1, 1, 'o-vwall', 'Cardiac myocyte', p('gnka', rec(380, 338, 'Na⁺/K⁺ ATPase', 'ch')), 'pump inhibited: more calcium,', 'slower AV node');
    o += s('gclear', box(X[2], Y[1], 232, 190, 'o-cell') + t(CX[2], Y[1] + 22, 'Dose by clearance', 'pa-lbl', 'middle') +
      t(620, 318, 'estimate CrCl', 'pa-ts', 'middle') + t(620, 336, '(Cockcroft–Gault)', 'pa-ts', 'middle') + cap(620, 410, 'start low, go slow;', 'recheck with illness'), 'Dose by clearance');
    return { vb: '0 0 760 470', title: 'Kidney function and renally cleared drugs in older adults',
      desc: 'Six panels. Top left: the aging glomerulus, where GFR falls with age while low muscle mass keeps serum creatinine normal. Top middle: coagulation, where DOACs block factor Xa or thrombin and low-molecular-weight heparin acts through antithrombin. Top right: a nerve terminal, where gabapentinoids bind the alpha-2-delta calcium channel subunit. Bottom left: the liver, where metformin lowers glucose output through mitochondria. Bottom middle: the cardiac myocyte, where digoxin inhibits the sodium–potassium ATPase. Bottom right: a reminder to dose by estimated creatinine clearance with the Cockcroft–Gault equation, start low and recheck with illness.',
      svg: o,
      hooks: { gxa: [330, 94, 330, 110], gat: [430, 94, 430, 110], ga2d: [620, 94, 620, 112], gmito: [140, 304, 140, 318], gnka: [380, 304, 380, 322] } };
  };
})();

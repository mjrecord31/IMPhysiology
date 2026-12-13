/* IM Pharmacology Atlas: critical care scenes, part 2.
   shocksteroid = glucocorticoid and mineralocorticoid actions in septic shock. Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, node = H.node, box = H.box;

  ART.shocksteroid = function () {
    var o = '';
    o += t(380, 24, 'Corticosteroids in septic shock', 'pa-h', 'middle');
    o += s('adrshock', box(24, 50, 230, 250, 'o-horm') + t(139, 72, 'Adrenal axis', 'pa-lbl', 'middle') +
      node(139, 150, 30, 'cortisol', 'enz') + t(139, 206, 'critical illness can leave', 'pa-ts', 'middle') +
      t(139, 222, 'too little cortisol action', 'pa-ts', 'middle') + t(139, 238, 'for the degree of stress', 'pa-ts', 'middle'), 'Adrenal axis in shock');
    o += arr('M254,150 L274,150');
    o += s('vsmshock', box(274, 50, 230, 250, 'o-vwall') + t(389, 72, 'Vascular smooth muscle', 'pa-lbl', 'middle') +
      p('gr', node(389, 150, 24, 'GR', 'enz')) + t(389, 200, 'more α1 receptors and', 'pa-ts', 'middle') +
      t(389, 216, 'catecholamine response;', 'pa-ts', 'middle') + t(389, 240, 'less NO and inflammation', 'pa-ts', 'middle'), 'Vascular smooth muscle');
    o += arr('M504,150 L524,150');
    o += s('cdshock', box(524, 50, 212, 250, 'o-cell') + t(630, 72, 'Collecting duct', 'pa-lbl', 'middle') +
      p('mr', rec(630, 150, 'MR', 'gpcr')) + t(630, 206, 'sodium and water', 'pa-ts', 'middle') + t(630, 222, 'retention', 'pa-ts', 'middle'), 'Collecting duct');
    return { vb: '0 0 760 316', title: 'Corticosteroids in septic shock',
      desc: 'Left: in critical illness the adrenal axis may give too little cortisol action for the degree of stress. Middle: glucocorticoids acting on the glucocorticoid receptor (GR) in vascular smooth muscle restore alpha-1 receptor expression and the response to catecholamines, and reduce nitric oxide and inflammation. Right: mineralocorticoids act on the mineralocorticoid receptor (MR) in the collecting duct, retaining sodium and water.',
      svg: o,
      hooks: { gr: [389, 104, 389, 124], mr: [630, 104, 630, 134] } };
  };
})();

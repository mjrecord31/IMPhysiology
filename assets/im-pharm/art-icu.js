/* IM Pharmacology Atlas: critical care scene (pressor = vascular smooth muscle and cardiomyocyte receptors for vasopressors and
   inotropes, plus a receptor-profile table). Sedation reuses the neuro synapse scene. Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.pressor = function () {
    var o = '';
    o += t(380, 24, 'Shock: squeeze the vessels, or push the heart', 'pa-h', 'middle');
    o += s('vsm', box(24, 50, 346, 250, 'o-cell') + t(197, 72, 'Arteriolar smooth muscle', 'pa-lbl', 'middle') +
      p('a1r', rec(70, 130, 'α1', 'gpcr', true)) + p('v1', rec(190, 130, 'V1', 'gpcr', true)) + p('at1', rec(300, 130, 'AT1', 'gpcr', true)) +
      pill(197, 272, 230, 'Ca²⁺ ↑ → vasoconstriction, SVR ↑', 'out'), 'Arteriolar smooth muscle');
    o += s('cmyo', box(400, 50, 336, 250, 'o-horm') + t(568, 72, 'Cardiomyocyte', 'pa-lbl', 'middle') +
      p('b1', rec(470, 130, 'β1', 'gpcr', true)) + p('pde3', node(680, 130, 20, 'PDE3', 'enz')) + t(656, 96, 'breaks down cAMP', 'pa-ts', 'middle') +
      pill(568, 272, 250, 'cAMP ↑ → contractility, heart rate ↑', 'out'), 'Cardiomyocyte');
    o += s('rprof', t(40, 336, 'Receptor profile', 'pa-lbl') +
      t(40, 360, 'Norepinephrine: α1 +++, β1 ++', 'pa-ts') + t(40, 380, 'Epinephrine: α1 +++, β1 +++, β2 ++', 'pa-ts') +
      t(40, 400, 'Phenylephrine: α1 only', 'pa-ts') + t(40, 420, 'Dopamine: D1 → β1 → α1 as dose rises', 'pa-ts') +
      t(400, 360, 'Vasopressin: V1 (catecholamine-independent)', 'pa-ts') + t(400, 380, 'Angiotensin II: AT1', 'pa-ts') +
      t(400, 400, 'Dobutamine: β1 +++, β2 +', 'pa-ts') + t(400, 420, 'Milrinone: PDE3 inhibition (no receptor)', 'pa-ts'), 'Receptor profile of vasoactive drugs');
    return { vb: '0 0 760 440', title: 'Vasopressors and inotropes: receptor targets',
      desc: 'Left: arteriolar smooth muscle constricts when alpha-1 adrenergic, vasopressin V1 or angiotensin AT1 receptors raise intracellular calcium, increasing systemic vascular resistance. Right: in the cardiomyocyte, beta-1 receptors raise cAMP, increasing contractility and heart rate; phosphodiesterase 3 breaks cAMP down. Bottom: receptor profile of each vasoactive drug.',
      svg: o,
      hooks: { a1r: [70, 176, 70, 146], v1: [190, 176, 190, 146], at1: [300, 176, 300, 146], b1: [470, 176, 470, 146], pde3: [680, 186, 680, 150], adr: [570, 130, 478, 130] } };
  };
})();

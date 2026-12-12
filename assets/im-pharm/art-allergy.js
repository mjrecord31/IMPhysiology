/* IM Pharmacology Atlas: allergy scenes (mast = mast cell degranulation and the receptors of anaphylaxis;
   kinin = contact system and bradykinin in hereditary angioedema). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.mast = function () {
    var o = '';
    o += t(380, 24, 'Anaphylaxis: mast cell mediators and the receptors that fight back', 'pa-h', 'middle');
    o += pill(140, 52, 80, 'allergen', 'warn') + arr('M140,66 L140,84');
    o += s('mastc', '<circle class="o-cell" cx="140" cy="200" r="100"/>' + rec(140, 100, '', 'gpcr') + t(160, 96, 'IgE–FcεRI', 'pa-ts') +
      '<g class="o-ves"><circle cx="96" cy="150" r="9"/><circle cx="190" cy="150" r="9"/><circle cx="80" cy="200" r="9"/><circle cx="204" cy="196" r="9"/></g>' +
      pill(140, 172, 136, 'histamine, tryptase', 'mol') + pill(140, 210, 136, 'leukotrienes, PGD2', 'mol') +
      p('gr', node(140, 256, 16, 'GR', 'enz')) + t(140, 288, 'late-phase genes', 'pa-ts', 'middle'), 'Mast cell');
    o += s('targets', box(380, 50, 356, 310, 'o-cell') + t(558, 72, 'Target tissues', 'pa-lbl', 'middle') +
      p('a1r adr', rec(400, 100, '', 'gpcr') + t(418, 104, 'α1 vessels: constrict, less leak', 'pa-ts')) +
      p('b2 adr', rec(400, 145, '', 'gpcr') + t(418, 149, 'β2 airway: dilate; mast cell: stabilise', 'pa-ts')) +
      p('b1 adr', rec(400, 190, '', 'gpcr') + t(418, 194, 'β1 heart: rate and contractility', 'pa-ts')) +
      p('glr', rec(400, 235, '', 'gpcr') + t(418, 239, 'glucagon R heart: cAMP without β', 'pa-ts')) +
      p('h1', rec(400, 280, '', 'gpcr') + t(418, 284, 'H1 vessels, skin, airway: leak, itch', 'pa-ts')) +
      p('h2', rec(400, 325, '', 'gpcr') + t(418, 329, 'H2 vessels, stomach: flushing, acid', 'pa-ts')), 'Target tissues and receptors');
    o += arr('M236,180 C290,170 330,160 384,150');
    o += t(40, 390, 'Tryptase peaks 1–2 h after onset; a biphasic reaction can follow hours later.', 'pa-ts');
    return { vb: '0 0 760 410', title: 'Anaphylaxis: mast cell mediators and drug targets',
      desc: 'Left: allergen cross-links IgE bound to FcεRI on a mast cell, which releases histamine, tryptase, leukotrienes and prostaglandin D2; glucocorticoid receptors act on late-phase gene transcription. Right: target tissue receptors. Alpha-1 receptors constrict vessels and reduce leak; beta-2 receptors dilate the airway and stabilise mast cells; beta-1 receptors raise heart rate and contractility; glucagon receptors raise cardiac cAMP without beta receptors; H1 receptors mediate leak, itch and bronchospasm; H2 receptors mediate flushing and gastric acid.',
      svg: o,
      hooks: { adr: [310, 145, 392, 145], glr: [310, 235, 392, 235], h1: [310, 280, 392, 280], h2: [310, 325, 392, 325], gr: [140, 336, 140, 272] } };
  };

  ART.kinin = function () {
    var o = '';
    o += t(380, 24, 'Hereditary angioedema: too much bradykinin', 'pa-h', 'middle');
    o += s('contact', box(24, 50, 420, 270, 'o-cell') + t(40, 72, 'Plasma contact system', 'pa-lbl') +
      node(80, 140, 26, 'FXIIa', 'enz') + arr('M106,140 L176,140') + p('kal', node(210, 140, 32, 'kallikrein', 'enz')) + arr('M242,140 L312,140') +
      pill(370, 140, 110, 'bradykinin', 'warn') + pill(300, 250, 70, 'HMWK', 'mol') + arr('M316,236 L354,156') +
      p('c1', node(110, 250, 28, 'C1-INH', 'anti') + inh('M100,224 L86,170') + inh('M130,228 L190,170')) +
      node(380, 250, 20, 'ACE', 'enz') + arr('M380,154 L380,228') + t(380, 290, 'degrades bradykinin', 'pa-ts', 'middle'), 'Plasma contact system');
    o += s('endo2', box(470, 50, 266, 270, 'o-ner') + t(603, 72, 'Endothelium', 'pa-lbl', 'middle') +
      p('b2r', rec(470, 140, '', 'gpcr') + t(486, 144, 'B2 receptor', 'pa-ts')) + arr('M478,160 L560,210') +
      pill(612, 220, 120, 'vascular leak', 'out') + t(603, 262, 'swelling of skin, gut wall', 'pa-ts', 'middle') + t(603, 280, 'and larynx; no urticaria', 'pa-ts', 'middle'), 'Endothelium');
    o += arr('M426,140 L462,140');
    o += t(40, 350, 'HAE types 1 and 2: low C1-INH level or function (C4 low). ACE-inhibitor angioedema: bradykinin is not broken down.', 'pa-ts');
    o += t(40, 370, 'Neither responds to epinephrine, antihistamines or steroids the way histamine angioedema does.', 'pa-ts');
    return { vb: '0 0 760 390', title: 'Hereditary angioedema: kallikrein–bradykinin pathway',
      desc: 'Left: in plasma, activated factor XII (FXIIa) converts prekallikrein to kallikrein, which cleaves high-molecular-weight kininogen (HMWK) to release bradykinin. C1 esterase inhibitor (C1-INH) normally inhibits both FXIIa and kallikrein. Angiotensin-converting enzyme (ACE) degrades bradykinin. Right: bradykinin acts on endothelial B2 receptors, causing vascular leak and swelling of skin, gut wall and larynx without urticaria.',
      svg: o,
      hooks: { c1: [110, 300, 110, 278], kal: [250, 196, 226, 168], b2r: [580, 110, 478, 134] } };
  };
})();

/* IM Pharmacology Atlas: oncology scenes, part 2.
   cellcycle = the cell cycle with DNA, nucleotide synthesis, topoisomerases and the mitotic spindle (cytotoxic chemotherapy);
   signal = a cancer cell with receptor tyrosine kinases, BCR-ABL, BTK, BCL-2, CDK4/6, PARP and tumour angiogenesis (targeted therapy);
   hormonc = hypothalamic–pituitary–gonadal axis, adrenal CYP17, aromatase and the androgen and estrogen receptors (hormonal therapy).
   Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.cellcycle = function () {
    var o = '';
    o += t(380, 24, 'Cytotoxic chemotherapy: where each class hits the cell cycle', 'pa-h', 'middle');
    o += s('cycle', '<circle class="o-cyc" cx="230" cy="250" r="150"/>' +
      p('g1', t(160, 180, 'G1', 'pa-lbl', 'middle')) + p('sphase', t(300, 180, 'S phase', 'pa-lbl', 'middle')) + p('g2', t(300, 330, 'G2', 'pa-lbl', 'middle')) + p('mphase', t(160, 330, 'M (mitosis)', 'pa-lbl', 'middle')) +
      t(230, 244, 'cell cycle', 'pa-ts', 'middle') + t(230, 262, '(G0 cells resist most drugs)', 'pa-ts', 'middle'), 'The cell cycle');
    o += s('nuc2', box(420, 50, 316, 190, 'o-cell') + t(578, 72, 'Nucleus: DNA and its synthesis', 'pa-lbl', 'middle') +
      p('nucsyn', pill(540, 104, 140, 'nucleotide synthesis', 'mol')) + arr('M540,118 L540,150') +
      p('dna', '<path class="o-dna" d="M450,170 C480,150 520,190 550,170 C580,150 620,190 650,170 M450,190 C480,170 520,210 550,190 C580,170 620,210 650,190"/>') +
      p('topo', node(700, 180, 22, 'Topo', 'enz')), 'Nucleus: DNA');
    o += s('spindle', box(420, 260, 316, 190, 'o-ner') + t(578, 282, 'Mitotic spindle', 'pa-lbl', 'middle') +
      p('tub', '<path class="o-tub" d="M470,360 L578,320 L686,360 M470,360 L578,400 L686,360 M470,360 L686,360"/>') +
      node(470, 360, 10, '', 'enz') + node(686, 360, 10, '', 'enz') + t(578, 430, 'microtubules pull chromosomes apart', 'pa-ts', 'middle'), 'Mitotic spindle');
    return { vb: '0 0 760 470', title: 'Cytotoxic chemotherapy targets in the cell cycle',
      desc: 'Left: the cell cycle runs G1, S (DNA synthesis), G2 and M (mitosis); resting G0 cells resist most drugs. Top right: in the nucleus, nucleotide synthesis feeds DNA replication; alkylating agents and platinums cross-link DNA, antimetabolites block nucleotide synthesis in S phase, and topoisomerase inhibitors trap the enzyme on DNA, causing strand breaks. Bottom right: in mitosis, microtubules of the spindle pull chromosomes apart; taxanes freeze microtubules and vinca alkaloids stop them forming.',
      svg: o,
      hooks: { alkyl: [440, 128, 466, 168], plat: [440, 128, 466, 168], antimet: [672, 104, 612, 104], anthra: [560, 226, 684, 194], topo1: [690, 226, 700, 202], taxane: [578, 310, 578, 324], vinca: [578, 310, 578, 324] } };
  };

  ART.signal = function () {
    var o = '';
    o += t(380, 24, 'Targeted therapy: block the signal the cancer depends on', 'pa-h', 'middle');
    o += s('vegfv', box(24, 50, 180, 400, 'o-vbox') + t(114, 72, 'Tumour blood vessel', 'pa-lbl', 'middle') +
      p('vegf', pill(114, 200, 70, 'VEGF', 'mol')) + rec(114, 260, 'VEGFR', 'gpcr', true) + t(114, 320, 'new vessels feed', 'pa-ts', 'middle') + t(114, 336, 'the tumour', 'pa-ts', 'middle'), 'Tumour blood vessel');
    o += s('ccell', box(230, 50, 506, 400, 'o-cell') + t(483, 72, 'Cancer cell', 'pa-lbl', 'middle') +
      p('egfr', rec(300, 110, 'EGFR', 'gpcr', true)) + p('her2', rec(380, 110, 'HER2', 'gpcr', true)) +
      arr('M300,126 L330,190') + arr('M380,126 L350,190') + node(340, 210, 24, 'RAS', 'enz') + arr('M340,234 L340,268') + t(340, 286, 'growth signals', 'pa-ts', 'middle') +
      p('bcrabl', node(510, 180, 30, 'BCR-ABL', 'warn')) + t(510, 230, 'CML fusion kinase', 'pa-ts', 'middle') +
      p('btk', node(620, 150, 26, 'BTK', 'enz')) + t(620, 196, 'B-cell receptor', 'pa-ts', 'middle') + t(620, 212, 'signalling', 'pa-ts', 'middle') +
      box(400, 290, 310, 140, 'o-nuc2') + t(690, 420, 'Nucleus', 'pa-ts', 'end') +
      p('cdk46', node(460, 370, 28, 'CDK4/6', 'enz')) + t(460, 416, 'G1 → S', 'pa-ts', 'middle') +
      p('parp', node(570, 370, 26, 'PARP', 'enz')) + t(570, 416, 'DNA repair', 'pa-ts', 'middle') +
      p('bcl2', node(290, 380, 26, 'BCL-2', 'enz')) + t(290, 426, 'blocks apoptosis', 'pa-ts', 'middle') + t(660, 356, 'BRCA-mutant', 'pa-ts', 'middle') + t(660, 372, 'cells need PARP', 'pa-ts', 'middle'), 'Cancer cell signalling');
    return { vb: '0 0 760 470', title: 'Targeted cancer therapy: kinases, receptors and survival proteins',
      desc: 'Left: tumour cells release VEGF, which acts on VEGF receptors in blood vessels to drive new vessel growth. Right: in the cancer cell, the EGFR and HER2 receptor tyrosine kinases send growth signals through RAS; BCR-ABL is the fusion kinase of chronic myeloid leukaemia; BTK carries B-cell receptor signalling in B-cell cancers; BCL-2 blocks apoptosis. In the nucleus, CDK4/6 moves the cell from G1 into S phase, and PARP repairs DNA, which BRCA-mutant cells depend on.',
      svg: o,
      hooks: { vegf: [114, 150, 114, 186], egfr: [270, 170, 294, 122], her2: [420, 160, 386, 122], bcrabl: [510, 124, 510, 150], btk: [620, 104, 620, 124], cdk46: [460, 316, 460, 342], parp: [600, 316, 574, 344], bcl2: [290, 330, 290, 354] } };
  };

  ART.hormonc = function () {
    var o = '';
    o += t(380, 24, 'Hormonal therapy: starve hormone-driven cancers', 'pa-h', 'middle');
    o += s('hpg', box(24, 50, 230, 400, 'o-ner') + t(139, 72, 'Hypothalamus and pituitary', 'pa-lbl', 'middle') +
      pill(139, 110, 90, 'GnRH', 'mol') + arr('M139,124 L139,170') + p('gnrh', rec(139, 186, 'GnRH-R', 'gpcr', true)) +
      node(139, 260, 30, 'Pit', 'enz') + arr('M139,290 L139,330') + pill(139, 346, 90, 'LH, FSH', 'mol') +
      t(139, 390, 'continuous agonist down-', 'pa-ts', 'middle') + t(139, 406, 'regulates the receptor', 'pa-ts', 'middle'), 'Hypothalamus and pituitary');
    o += arr('M184,346 L290,346');
    o += s('gonad', box(290, 50, 210, 190, 'o-horm') + t(395, 72, 'Testis, ovary and adrenal', 'pa-lbl', 'middle') +
      t(395, 110, 'testosterone (testis)', 'pa-ts', 'middle') + t(395, 128, 'estrogen (premenopausal ovary)', 'pa-ts', 'middle') +
      p('cyp17', node(395, 186, 26, 'CYP17', 'enz')) + t(395, 228, 'adrenal and tumour androgens', 'pa-ts', 'middle'), 'Testis, ovary and adrenal');
    o += s('fat', box(290, 260, 210, 190, 'o-fatbox') + t(395, 282, 'Fat (postmenopausal)', 'pa-lbl', 'middle') +
      pill(395, 320, 100, 'androgens', 'mol') + arr('M395,334 L395,356') + p('arom', node(395, 378, 22, 'Arom', 'enz')) + arr('M395,400 L395,418') + t(395, 436, 'estrogen', 'pa-ts', 'middle'), 'Peripheral aromatase');
    o += arr('M500,140 L530,140') + arr('M500,400 L530,360');
    o += s('pca', box(530, 50, 206, 190, 'o-cell') + t(633, 72, 'Prostate cancer cell', 'pa-lbl', 'middle') +
      p('ar', rec(633, 140, 'androgen receptor', 'nuc', true)) + t(633, 98, 'drives PSA and growth', 'pa-ts', 'middle'), 'Prostate cancer cell');
    o += s('bca', box(530, 260, 206, 190, 'o-cell') + t(633, 282, 'Breast cancer cell', 'pa-lbl', 'middle') +
      p('er', rec(633, 350, 'estrogen receptor', 'nuc', true)) + t(633, 304, 'ER-positive growth', 'pa-ts', 'middle'), 'Breast cancer cell');
    return { vb: '0 0 760 470', title: 'Hormonal therapy targets in prostate and breast cancer',
      desc: 'Left: hypothalamic GnRH acts on pituitary GnRH receptors to release LH and FSH; continuous GnRH agonists down-regulate the receptor and antagonists block it. Middle top: LH drives testosterone from the testis and estrogen from the premenopausal ovary; CYP17 makes adrenal and tumour androgens. Middle bottom: after menopause, aromatase in fat converts androgens to estrogen. Right: androgens act on the androgen receptor in prostate cancer cells and estrogen on the estrogen receptor in breast cancer cells.',
      svg: o,
      hooks: { gnrh: [210, 230, 150, 196], cyp17: [460, 160, 420, 180], arom: [460, 378, 418, 378], ar: [600, 214, 626, 156], er: [580, 420, 626, 366], serd: [690, 420, 642, 366] } };
  };
})();

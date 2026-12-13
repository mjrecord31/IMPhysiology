/* IM Pharmacology Atlas: dermatology scenes.
   pilo = acne (pilosebaceous unit); adskin = atopic dermatitis (type 2 inflammation and itch);
   psoskin = psoriasis (IL-23/IL-17 axis and keratinocytes). Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, pill = H.pill, node = H.node, box = H.box;

  ART.pilo = function () {
    var o = '';
    o += t(380, 24, 'Acne: the four steps in the pilosebaceous unit', 'pa-h', 'middle');
    o += s('sebgland', box(24, 50, 350, 190, 'o-plaque2') + t(199, 72, 'Sebaceous gland', 'pa-lbl', 'middle') +
      p('sebgl', node(90, 150, 28, 'Seb', 'anti')) + p('ar', rec(226, 150, 'AR', 'gpcr')) +
      arr('M278,150 L240,150') + pill(320, 150, 84, 'androgens', 'mol') + t(199, 218, 'androgens drive sebum production', 'pa-ts', 'middle'), 'Sebaceous gland');
    o += s('follicdm', box(400, 50, 336, 190, 'o-vwall') + t(568, 72, 'Follicle: comedone', 'pa-lbl', 'middle') +
      '<path class="o-tub" d="M520,86 L520,196 M616,86 L616,196"/>' + p('rar', box(526, 92, 84, 40, 'o-horm', 8)) + t(568, 116, 'plug', 'pa-ts', 'middle') +
      t(568, 222, 'abnormal keratinisation plugs the follicle', 'pa-ts', 'middle'), 'Follicle and comedone');
    o += s('cacnes', box(24, 260, 350, 190, 'o-gutbox') + t(199, 282, 'Cutibacterium acnes', 'pa-lbl', 'middle') +
      p('cacnes', box(100, 340, 30, 12, 'o-cell', 6) + box(150, 360, 30, 12, 'o-cell', 6) + box(200, 336, 30, 12, 'o-cell', 6) + box(250, 356, 30, 12, 'o-cell', 6)) +
      t(199, 410, 'bacteria feed on sebum in the', 'pa-ts', 'middle') + t(199, 426, 'plugged, oxygen-poor follicle', 'pa-ts', 'middle'), 'Cutibacterium acnes');
    o += s('acneinfl', box(400, 260, 336, 190, 'o-horm') + t(568, 282, 'Inflammation', 'pa-lbl', 'middle') +
      p('infl', node(500, 350, 26, 'PMN', 'anti')) + t(540, 346, 'TLR2, IL-1β,', 'pa-ts') + t(540, 362, 'neutrophils', 'pa-ts') +
      t(568, 420, 'papules, pustules, nodules, scars', 'pa-ts', 'middle'), 'Inflammation');
    return { vb: '0 0 760 470', title: 'Acne drug targets',
      desc: 'Top left: sebaceous gland cells (sebocytes) make sebum under androgen stimulation through the androgen receptor (AR). Top right: abnormal keratinisation plugs the follicle, forming a comedone. Bottom left: Cutibacterium acnes multiplies on sebum in the plugged, oxygen-poor follicle. Bottom right: bacterial products trigger TLR2, IL-1 beta and neutrophil inflammation, giving papules, pustules, nodules and scars.',
      svg: o,
      hooks: { sebgl: [90, 104, 90, 122], ar: [226, 104, 226, 134], rar: [680, 112, 612, 112], cacnes: [199, 306, 199, 334] } };
  };

  ART.adskin = function () {
    var o = '', i, cells = '';
    o += t(380, 24, 'Atopic dermatitis: barrier, type 2 inflammation and itch', 'pa-h', 'middle');
    for (i = 0; i < 6; i++) cells += box(44 + i * 70, 90, 62, 40, 'o-cell', 6);
    o += s('epiad', box(24, 50, 712, 120, 'o-vwall') + t(250, 72, 'Epidermis', 'pa-lbl', 'middle') + cells +
      t(250, 152, 'filaggrin loss: dry, leaky skin', 'pa-ts', 'middle') +
      p('jak', node(560, 126, 20, 'JAK', 'enz')) + t(590, 122, 'JAK–STAT signalling', 'pa-ts') + t(590, 138, 'in skin and immune cells', 'pa-ts'), 'Epidermis');
    o += s('dermad', box(24, 190, 712, 260, 'o-horm') + t(380, 212, 'Dermis: type 2 inflammation', 'pa-lbl', 'middle') +
      p('calcin', node(110, 262, 16, 'CaN', 'enz')) + p('tcell', node(110, 320, 30, 'Th2', 'anti')) + p('gr', node(110, 378, 16, 'GR', 'enz')) +
      arr('M140,312 L262,264') + arr('M142,320 L262,322') + arr('M140,330 L262,390') +
      p('il13', pill(300, 262, 70, 'IL-13', 'mol')) + pill(300, 322, 70, 'IL-4', 'mol') + p('il31', pill(300, 390, 70, 'IL-31', 'mol')) +
      arr('M336,266 L418,286') + arr('M336,320 L418,296') + p('il4', rec(430, 290, 'IL-4Rα', 'gpcr')) +
      t(452, 294, 'barrier loss, IgE, eosinophils', 'pa-ts') +
      arr('M336,390 L418,390') + p('il31r', rec(430, 390, 'IL-31RA', 'gpcr')) + t(452, 394, 'sensory nerve: itch', 'pa-ts') +
      p('pde4', node(670, 380, 20, 'PDE4', 'enz')) + t(670, 420, 'immune-cell cAMP', 'pa-ts', 'middle'), 'Dermis');
    return { vb: '0 0 760 470', title: 'Atopic dermatitis drug targets',
      desc: 'Top: the epidermis loses filaggrin and becomes dry and leaky; cytokine receptors in skin and immune cells signal through JAK-STAT. Bottom: in the dermis, type 2 helper T cells (Th2), which need calcineurin (CaN) to make cytokines and are switched off through the glucocorticoid receptor (GR), release IL-13, IL-4 and IL-31. IL-4 and IL-13 act through the IL-4 receptor alpha, driving barrier loss, IgE and eosinophils; IL-31 acts on its receptor on sensory nerves to cause itch. Phosphodiesterase 4 (PDE4) breaks down cAMP in immune cells.',
      svg: o,
      hooks: { jak: [560, 96, 560, 106], calcin: [96, 230, 108, 246], gr: [196, 420, 126, 384], il13: [300, 230, 300, 249], il4r: [430, 236, 430, 274],
        il31r: [540, 430, 440, 402], pde4: [670, 336, 670, 358] } };
  };

  ART.psoskin = function () {
    var o = '', i, j, k = '';
    o += t(380, 24, 'Psoriasis: the IL-23/IL-17 axis and the keratinocyte', 'pa-h', 'middle');
    o += s('dcpso', box(24, 50, 350, 190, 'o-horm') + t(199, 72, 'Dendritic cell', 'pa-lbl', 'middle') +
      node(80, 150, 28, 'DC', 'anti') + arr('M106,140 L168,112') + arr('M106,160 L168,184') +
      p('tnf', pill(200, 110, 60, 'TNF', 'mol')) + p('il23', pill(200, 186, 60, 'IL-23', 'mol')), 'Dendritic cell');
    o += arr('M374,186 L416,160');
    o += s('th17', box(400, 50, 336, 190, 'o-cell') + t(540, 72, 'Th17 cell', 'pa-lbl', 'middle') +
      rec(430, 150, 'IL-23R', 'gpcr') + p('tyk2', node(490, 150, 18, 'TYK2', 'enz')) + arr('M508,150 L558,150') +
      node(590, 150, 28, 'Th17', 'anti') + p('pde4', node(690, 124, 16, 'PDE4', 'enz')) +
      arr('M590,178 L590,196') + p('il17', pill(590, 214, 70, 'IL-17', 'mol')), 'Th17 cell');
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) k += box(560 + j * 40, 312 + i * 30, 34, 24, 'o-cell', 4);
    o += s('kerpso', box(24, 260, 712, 190, 'o-vwall') + t(300, 282, 'Epidermis: keratinocyte overgrowth', 'pa-lbl', 'middle') +
      p('vdrskin', node(160, 360, 20, 'VDR', 'enz')) + p('ahr', node(300, 360, 20, 'AhR', 'enz')) + p('nuc', node(440, 360, 20, 'DNA', 'enz')) +
      t(300, 410, 'these slow keratinocyte growth and scaling', 'pa-ts', 'middle') + k + t(640, 420, 'thick, scaly plaque', 'pa-ts', 'middle'), 'Epidermis');
    return { vb: '0 0 760 470', title: 'Psoriasis drug targets',
      desc: 'Top left: dermal dendritic cells release TNF and IL-23. Top right: IL-23 acts on its receptor on Th17 cells and signals through TYK2, driving the Th17 cell to release IL-17; phosphodiesterase 4 (PDE4) in immune cells regulates cytokine production. Bottom: IL-17 drives keratinocytes to overgrow, forming a thick, scaly plaque; the vitamin D receptor (VDR), the aryl hydrocarbon receptor (AhR) and DNA synthesis in keratinocytes are targets that slow keratinocyte growth and scaling.',
      svg: o,
      hooks: { tnf: [296, 110, 232, 110], il23: [296, 186, 232, 186], tyk2: [490, 104, 490, 130], pde4: [680, 84, 690, 108], il17: [690, 214, 626, 214],
        vdrskin: [160, 314, 160, 340], ahr: [300, 314, 300, 340], nuc: [440, 314, 440, 340] } };
  };
})();

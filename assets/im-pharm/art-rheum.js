/* IM Pharmacology Atlas: rheumatology scenes (immune = antigen presentation, T and B cells, cytokines and the synovial target cell;
   urate = purine breakdown, renal urate handling and the gouty joint). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.immune = function () {
    var o = '';
    o += t(380, 24, 'Rheumatoid arthritis: from antigen presentation to joint damage', 'pa-h', 'middle');
    o += s('apc', box(24, 56, 186, 200, 'o-cell') + t(117, 78, 'Antigen-presenting cell', 'pa-lbl', 'middle') +
      p('tlr', '<circle class="o-nuc" cx="90" cy="160" r="32"/>' + t(90, 156, 'endosome', 'pa-ts', 'middle') + t(90, 172, 'TLR7/9', 'pa-ts', 'middle')) +
      rec(210, 116, '', 'gpcr') + t(196, 120, 'MHC', 'pa-ts', 'end') + p('cd80', rec(210, 196, '', 'gpcr') + t(196, 200, 'CD80/86', 'pa-ts', 'end')), 'Antigen-presenting cell');
    o += s('tcell', box(240, 56, 200, 200, 'o-ner') + t(340, 78, 'T cell', 'pa-lbl', 'middle') +
      rec(240, 116, '', 'gpcr') + t(256, 120, 'TCR', 'pa-ts') + p('cd80', rec(240, 196, '', 'gpcr') + t(256, 200, 'CD28', 'pa-ts')) +
      p('nuc', pill(352, 168, 150, 'nucleotide synthesis', 'mol')) + t(352, 196, 'clonal expansion', 'pa-ts', 'middle'), 'T cell');
    o += s('bcellr', box(480, 56, 256, 150, 'o-horm') + t(608, 78, 'B cell → plasma cell', 'pa-lbl', 'middle') +
      p('cd20', rec(530, 140, 'CD20', 'gpcr', true)) + pill(654, 140, 120, 'autoantibodies', 'out') + t(654, 172, 'RF, anti-CCP', 'pa-ts', 'middle'), 'B cell');
    o += s('macro', box(24, 300, 186, 180, 'o-gutbox') + t(117, 322, 'Macrophage', 'pa-lbl', 'middle') +
      p('il23', pill(150, 352, 70, 'IL-23', 'mol')) + p('tnf', pill(150, 392, 70, 'TNF', 'mol')) + p('il6', pill(150, 432, 70, 'IL-6', 'mol')) +
      t(40, 396, 'also', 'pa-ts') + t(40, 412, 'IL-1β', 'pa-ts'), 'Macrophage');
    o += p('il23', '<path class="pa-arr" d="M186,344 C240,320 290,290 310,260" marker-end="url(#ipa-mk-arr)"/>');
    o += p('il17', '<path class="pa-arr" d="M440,236 C490,250 530,268 560,274" marker-end="url(#ipa-mk-arr)"/>' + pill(598, 276, 70, 'IL-17', 'mol') +
      arr('M634,280 C670,286 690,292 698,300'));
    o += p('tnf', arr('M186,392 L410,392')) + p('il6', arr('M186,432 L410,432'));
    o += s('synov', box(420, 310, 316, 170, 'o-cell') + t(560, 330, 'Synovial fibroblast', 'pa-lbl', 'middle') +
      p('tnf', rec(420, 392, '', 'gpcr') + t(434, 396, 'TNFR', 'pa-ts')) + p('il6', rec(420, 432, '', 'gpcr') + t(434, 436, 'IL-6R', 'pa-ts')) +
      p('il17', rec(704, 310, 'IL-17R', 'gpcr')) +
      p('jak', node(512, 432, 20, 'JAK', 'enz') + arr('M472,432 L490,432') + arr('M532,432 L566,426')) +
      '<path class="pa-arr" d="M470,390 C530,388 580,394 610,406" marker-end="url(#ipa-mk-arr)"/>' + arr('M704,342 L690,404') +
      pill(640, 420, 140, 'inflammation, erosion', 'out'), 'Synovial fibroblast and joint');
    return { vb: '0 0 760 500', title: 'Rheumatoid arthritis: targets of DMARDs and biologics',
      desc: 'Top: an antigen-presenting cell shows antigen on MHC to the T-cell receptor; the second signal is CD80/86 on the antigen-presenting cell binding CD28 on the T cell. Endosomal toll-like receptors 7 and 9 sense nucleic acids. Activated T cells need nucleotide synthesis to expand. B cells (CD20 positive) become plasma cells making rheumatoid factor and anti-CCP. Bottom: macrophages release TNF, IL-6, IL-23 and IL-1 beta. IL-23 sustains Th17 cells, which make IL-17. TNF, IL-6 and IL-17 act on synovial fibroblasts; IL-6 signals through JAK kinases. The result is synovitis and joint erosion.',
      svg: o,
      hooks: { tlr: [90, 232, 90, 194], cd80: [225, 232, 225, 212], nuc: [352, 106, 352, 154], cd20: [560, 188, 536, 158],
        il23: [256, 282, 296, 266], tnf: [300, 380, 300, 392], il6: [300, 452, 300, 432], jak: [520, 364, 514, 410], il17: [690, 240, 680, 286] } };
  };

  ART.urate = function () {
    var o = '';
    o += t(380, 24, 'Gout: make less urate, excrete more, or calm the crystal inflammation', 'pa-h', 'middle');
    o += s('purine', box(24, 50, 336, 220, 'o-liv') + t(192, 72, 'Liver: purine breakdown', 'pa-lbl', 'middle') +
      pill(100, 104, 110, 'hypoxanthine', 'mol') + arr('M100,118 L100,138') + p('xo', node(100, 160, 22, 'XO', 'enz')) + t(132, 164, 'xanthine oxidase', 'pa-ts') +
      arr('M100,182 L100,206') + pill(100, 222, 96, 'uric acid', 'out') +
      p('uricase', arr('M148,222 L188,222') + node(222, 222, 30, 'uricase', 'enz') + arr('M252,222 L272,222') + pill(312, 222, 76, 'allantoin', 'mol') + t(222, 182, 'absent in humans', 'pa-ts', 'middle')), 'Purine breakdown to uric acid');
    o += s('pt', box(24, 300, 336, 150, 'o-kid') + t(192, 322, 'Kidney: proximal tubule', 'pa-lbl', 'middle') +
      t(44, 384, 'urine', 'pa-ts') + H.ion(110, 380, 'U') + arr('M122,380 L174,380') + p('urat1', rec(190, 380, 'URAT1', 'tr', true)) + arr('M200,380 L260,380') + t(270, 384, 'blood', 'pa-ts') +
      t(192, 344, 'most filtered urate is reabsorbed', 'pa-ts', 'middle'), 'Proximal tubule urate transport');
    o += s('joint', box(400, 50, 336, 400, 'o-cell') + t(568, 72, 'Joint: the gout flare', 'pa-lbl', 'middle') +
      '<path class="o-xtal" d="M520,98 l22,10 M528,112 l20,-14 M540,96 l14,18 M556,104 l18,6 M566,94 l6,20"/>' + t(600, 110, 'MSU crystals', 'pa-ts') +
      arr('M548,120 L556,140') + p('nlrp3 gr', node(560, 170, 28, 'NLRP3', 'enz')) + t(596, 174, 'inflammasome', 'pa-ts') +
      arr('M560,198 L560,224') + p('il1', pill(560, 240, 70, 'IL-1β', 'mol')) + arr('M560,254 L560,288') +
      p('pmn', node(560, 318, 28, 'PMN', 'anti')) + t(596, 298, 'neutrophil influx', 'pa-ts') +
      arr('M560,346 L560,380') + pill(560, 396, 150, 'pain, swelling, heat', 'out'), 'Gouty joint');
    return { vb: '0 0 760 470', title: 'Gout: targets of urate-lowering and anti-inflammatory drugs',
      desc: 'Top left: in the liver, xanthine oxidase converts hypoxanthine to xanthine and xanthine to uric acid. Most mammals break uric acid down to soluble allantoin with uricase, but humans lack the enzyme. Bottom left: the proximal tubule reabsorbs most filtered urate through URAT1. Right: monosodium urate crystals in the joint activate the NLRP3 inflammasome in macrophages, which releases IL-1 beta; neutrophils flood in and the joint becomes painful, swollen and hot.',
      svg: o,
      hooks: { xo: [50, 160, 78, 160], uricase: [222, 288, 222, 252], urat1: [190, 428, 190, 396], il1: [680, 240, 596, 240],
        gr: [474, 226, 536, 184], tub: [680, 318, 588, 318], cox: [460, 300, 532, 312] } };
  };
})();

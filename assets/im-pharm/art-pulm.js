/* IM Pharmacology Atlas: pulmonary scenes (airway = bronchial wall plus the type 2 inflammation cascade; pv = pulmonary arterial
   smooth muscle pathways in PAH plus the fibroblast in IPF). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, pill = H.pill, node = H.node, box = H.box;

  ART.airway = function () {
    var o = '';
    o += t(380, 24, 'Airway: relax the smooth muscle, then switch off the inflammation behind it', 'pa-h', 'middle');
    /* bronchus in cross-section */
    o += s('airway', '<circle class="o-vwall" cx="180" cy="262" r="132"/>' + t(180, 116, 'Bronchus (cross-section)', 'pa-lbl', 'middle'), 'Bronchial wall');
    o += s('asm', p('asm', '<circle class="o-sm" cx="180" cy="262" r="96"/>') + t(108, 186, 'smooth muscle', 'pa-ts', 'end'), 'Airway smooth muscle');
    o += s('epith', '<circle class="o-epi" cx="180" cy="262" r="58"/><circle class="o-lumen" cx="180" cy="262" r="48"/>' + t(180, 266, 'lumen', 'pa-ts', 'middle'), 'Airway epithelium and lumen');
    o += p('b2', rec(276, 262, '', 'gpcr') + t(290, 250, 'β2', 'pa-ts'));
    o += p('m3', rec(84, 262, '', 'gpcr') + t(70, 250, 'M3', 'pa-ts', 'end'));
    o += p('cyslt', rec(248, 194, '', 'gpcr') + t(264, 186, 'CysLT1', 'pa-ts'));
    o += p('gr', rec(180, 320, '', 'nuc') + t(196, 344, 'GR', 'pa-ts'));
    o += p('pde4', node(122, 330, 15, '', 'enz') + t(140, 318, 'PDE4', 'pa-ts'));
    o += s('vagus', p('m3', '<path class="o-nerve" d="M20,150 C60,180 70,220 76,250"/>' + t(20, 140, 'vagus: ACh', 'pa-ts')), 'Vagal nerve');
    /* type 2 inflammation */
    o += s('th2', p('tslp', pill(440, 70, 110, 'TSLP, IL-33', 'mol')) + arr('M496,70 L530,70') + pill(590, 70, 110, 'Th2, ILC2', 'fac') +
      t(440, 104, 'alarmins from epithelium', 'pa-ts', 'middle'), 'Type 2 inflammatory cells');
    o += p('il5', arr('M576,84 L536,166') + pill(520, 180, 70, 'IL-5', 'mol') + arr('M556,180 L626,180'));
    o += s('eos', p('il5 eos', node(656, 180, 26, 'Eos', 'anti') + t(690, 214, 'eosinophilic\ninflammation', 'pa-ts', 'middle')), 'Eosinophil');
    o += p('il4', '<path class="pa-arr" d="M604,84 C620,150 600,230 556,256" marker-end="url(#ipa-mk-arr)"/>' + pill(500, 262, 110, 'IL-4, IL-13', 'mol') + t(500, 290, 'mucus, airway reactivity', 'pa-ts', 'middle'));
    o += p('ige', arr('M556,266 L618,266') + t(640, 252, 'B cell', 'pa-ts', 'middle') + pill(656, 270, 60, 'IgE', 'mol') + arr('M656,284 L656,312'));
    o += s('mast', p('ige mast', node(656, 340, 26, 'Mast', 'enz')), 'Mast cell');
    o += p('cyslt', pill(500, 370, 170, 'leukotrienes, histamine', 'out') + arr('M628,344 L586,362') + '<path class="pa-arr" d="M415,366 C330,360 300,250 262,206" marker-end="url(#ipa-mk-arr)"/>');
    return { vb: '0 0 760 476', title: 'Airway: targets of inhaled drugs and asthma biologics',
      desc: 'Left: a bronchus in cross-section. Airway smooth muscle carries beta-2 receptors (relaxation), M3 muscarinic receptors fed by the vagus (constriction) and CysLT1 leukotriene receptors (constriction). Inhaled glucocorticoids act on glucocorticoid receptors in the epithelium and inflammatory cells; PDE4 in neutrophils drives COPD inflammation. Right: the type 2 cascade. Epithelial alarmins TSLP and IL-33 activate Th2 cells and ILC2s, which release IL-5 (eosinophils) and IL-4 and IL-13 (mucus, IgE class switching). IgE arms mast cells, which release leukotrienes and histamine that constrict the airway.',
      svg: o,
      hooks: { b2: [282, 420, 278, 278], m3: [84, 420, 84, 278], gr: [180, 420, 180, 336], cyslt: [340, 210, 258, 198], pde4: [130, 448, 122, 346],
        tslp: [380, 140, 410, 84], il5: [520, 222, 520, 194], il4r: [420, 318, 446, 274], ige: [716, 236, 672, 262] } };
  };

  ART.pv = function () {
    var o = '';
    o += t(380, 24, 'PAH: three vasodilator pathways and a growth signal; IPF: the fibroblast', 'pa-h', 'middle');
    /* endothelium and smooth muscle */
    o += s('pvendo', box(24, 50, 420, 76, 'o-cell') + t(234, 70, 'Pulmonary artery endothelium', 'pa-ts', 'middle') +
      p('et1', pill(100, 102, 70, 'ET-1 ↑', 'warn')) + p('no', pill(234, 102, 70, 'NO ↓', 'mol')) + p('pgi2', pill(368, 102, 74, 'PGI₂ ↓', 'mol')), 'Pulmonary artery endothelium');
    o += s('pasmc', box(24, 190, 420, 200, 'o-horm') + t(234, 380, 'Pulmonary artery smooth muscle', 'pa-ts', 'middle'), 'Pulmonary artery smooth muscle cell');
    o += p('et1 eta', arr('M100,116 L100,172') + rec(100, 190, '', 'gpcr') + t(116, 186, 'ETA', 'pa-ts') + t(100, 250, 'constriction,\nproliferation', 'pa-ts', 'middle'));
    o += p('no sgc', arr('M234,116 L234,226') + node(234, 250, 24, 'sGC', 'enz') + t(270, 236, 'cGMP', 'pa-ts'));
    o += p('pde5', node(300, 316, 20, 'PDE5', 'enz') + inh2('M282,304 L256,268'));
    o += p('pgi2 ip', arr('M368,116 L368,172') + rec(368, 190, '', 'gpcr') + t(384, 186, 'IP', 'pa-ts') + t(380, 250, 'cAMP:\nrelaxation', 'pa-ts', 'middle'));
    o += p('act', rec(408, 330, '', 'tr') + t(400, 312, 'ActRIIA', 'pa-ts', 'end'));
    /* lung interstitium */
    o += s('fibro', box(480, 50, 256, 340, 'o-lung') + t(608, 74, 'Lung interstitium (IPF)', 'pa-lbl', 'middle'), 'Lung interstitium');
    o += p('rtk', rec(590, 230, '', 'tr') + t(560, 186, 'PDGFR, FGFR,\nVEGFR', 'pa-ts', 'middle'));
    o += p('tgf', pill(690, 130, 76, 'TGF-β', 'mol') + arr('M686,144 L662,198'));
    o += s('fibroblast', p('rtk tgf fb', node(640, 230, 34, 'fibroblast', 'enz')), 'Fibroblast');
    o += p('fb', arr('M648,264 L656,314') + pill(660, 330, 140, 'collagen, scarring', 'out') + t(660, 364, 'FVC falls', 'pa-ts', 'middle'));
    return { vb: '0 0 760 446', title: 'Pulmonary vessels and interstitium: PAH and IPF drug targets',
      desc: 'Left: in pulmonary arterial hypertension the endothelium makes too much endothelin-1 and too little nitric oxide and prostacyclin. In the smooth muscle, endothelin acts on ETA receptors (constriction and proliferation), nitric oxide stimulates soluble guanylate cyclase to make cGMP, which PDE5 breaks down, and prostacyclin acts on IP receptors to raise cAMP. Activin signalling through ActRIIA drives vascular proliferation. Right: in idiopathic pulmonary fibrosis, growth factor receptors (PDGF, FGF, VEGF) and TGF-beta activate fibroblasts that lay down collagen.',
      svg: o,
      hooks: { era: [52, 160, 94, 178], sgc: [160, 420, 222, 270], pde5: [300, 420, 300, 336], prost: [414, 156, 374, 180], activin: [440, 420, 414, 346], nint: [530, 290, 572, 244], pirf: [560, 110, 650, 128] } };
    function inh2(d) { return H.inh(d); }
  };
})();

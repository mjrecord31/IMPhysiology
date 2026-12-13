/* IM Pharmacology Atlas: scenes for the batch-4 additions.
   tbcell = Mycobacterium tuberculosis targets; parasite = malaria (blood and liver stages), helminths and the RSV F protein;
   tcellact = T-cell activation (transplant immunosuppression); alkali = acidosis of CKD and alkali therapy;
   sle = lupus and ANCA vasculitis targets; myocard = sarcomere, transthyretin amyloid and inflammation;
   pitpara = pituitary (prolactin, GH) and parathyroid replacement; gonadal = sex-hormone replacement;
   liverbile = PBC and MASH nuclear-receptor drugs; eoe = eosinophilic esophagitis.
   Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.tbcell = function () {
    var o = '';
    o += t(380, 24, 'Tuberculosis: where the drugs act on the mycobacterium', 'pa-h', 'middle');
    o += s('mtbwall', box(24, 50, 350, 190, 'o-cell') + t(160, 72, 'Cell wall', 'pa-lbl', 'middle') +
      '<path class="o-myelin" d="M44,98 L250,98"/><path class="o-tub" d="M44,116 L250,116"/><path class="o-tub" d="M44,134 L250,134"/>' +
      t(262, 102, 'mycolic acids', 'pa-ts') + t(262, 120, 'arabinogalactan', 'pa-ts') + t(262, 138, 'peptidoglycan', 'pa-ts') +
      p('inha', node(100, 196, 20, 'InhA', 'enz')) + t(100, 232, 'activated by KatG', 'pa-ts', 'middle') +
      p('emb', node(220, 196, 20, 'EmbB', 'enz')) + t(220, 232, 'arabinosyl transferase', 'pa-ts', 'middle'), 'Mycobacterial cell wall');
    o += s('mtbcore', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'Transcription and translation', 'pa-lbl', 'middle') +
      p('rnap', node(470, 150, 20, 'RNAP', 'enz')) + t(470, 196, 'rpoB: RNA polymerase', 'pa-ts', 'middle') +
      arr('M492,150 L612,150') + t(553, 142, 'mRNA', 'pa-ts', 'middle') +
      p('s50', node(640, 150, 24, '50S', 'enz')) + t(640, 196, '23S rRNA', 'pa-ts', 'middle'), 'Transcription and translation');
    o += s('mtbenergy', box(24, 260, 350, 190, 'o-cell') + t(199, 282, 'Energy: ATP synthase and respiration', 'pa-lbl', 'middle') +
      '<path class="o-tub" d="M44,330 L354,330"/>' + p('atps', rec(120, 330, 'ATP synthase', 'tr')) +
      t(290, 354, 'releases NO', 'pa-ts', 'middle') + p('nitro', node(290, 388, 20, 'NO', 'warn')), 'Mycobacterial energy metabolism');
    o += s('phago', box(400, 260, 336, 190, 'o-horm') + t(568, 282, 'Macrophage phagosome (acidic)', 'pa-lbl', 'middle') +
      '<ellipse class="o-cell" cx="568" cy="344" rx="70" ry="22"/>' + t(568, 348, 'M. tuberculosis', 'pa-ts', 'middle') +
      p('pza', pill(568, 398, 140, 'pyrazinoic acid', 'mol')) + t(568, 432, 'works at low pH on slow-growing bacilli', 'pa-ts', 'middle'), 'Macrophage phagosome');
    return { vb: '0 0 760 470', title: 'Tuberculosis drug targets in Mycobacterium tuberculosis',
      desc: 'Top left: the waxy mycobacterial cell wall has layers of mycolic acids, arabinogalactan and peptidoglycan; the enzyme InhA builds mycolic acids (isoniazid must first be activated by the bacterial catalase-peroxidase KatG), and EmbB, an arabinosyl transferase, builds arabinogalactan. Top right: RNA polymerase (the rpoB gene product) transcribes DNA to messenger RNA, which the 50S ribosomal subunit (23S rRNA) translates. Bottom left: ATP synthase in the bacterial membrane makes energy, and nitroimidazoles release nitric oxide inside the bacillus. Bottom right: inside the acidic macrophage phagosome, pyrazinoic acid, the active form of pyrazinamide, works at low pH on slow-growing bacilli.',
      svg: o,
      hooks: { inha: [100, 160, 100, 176], emb: [220, 160, 220, 176], rnap: [470, 104, 470, 130], s50: [640, 104, 640, 126],
        atps: [120, 408, 120, 346], nitro: [290, 436, 290, 410], pza: [680, 316, 630, 384] } };
  };

  ART.parasite = function () {
    var o = '';
    o += t(380, 24, 'Malaria, worms and RSV: drug and antibody targets', 'pa-h', 'middle');
    o += s('rbcstage', box(24, 50, 470, 240, 'o-cell') + t(190, 72, 'Malaria blood stage', 'pa-lbl', 'middle') +
      '<circle class="o-plaque2" cx="190" cy="176" r="88"/>' + '<ellipse class="o-horm" cx="190" cy="178" rx="62" ry="44"/>' +
      node(190, 156, 15, 'FV', 'enz') + p('dhfr', node(160, 198, 15, 'DHFR', 'enz')) + p('cytb', node(222, 198, 15, 'bc1', 'enz')) +
      arr('M206,150 L304,124') + p('hemoz', pill(380, 120, 150, 'haem → hemozoin', 'mol')) + t(380, 148, 'parasite detoxifies haem', 'pa-ts', 'middle') +
      arr('M206,162 L304,186') + p('artem', pill(380, 190, 150, 'iron-activated radicals', 'warn')) + t(380, 218, 'endoperoxide bridge', 'pa-ts', 'middle'), 'Malaria parasite in a red cell');
    o += s('liverstage', box(520, 50, 216, 240, 'o-liv') + t(628, 72, 'Liver stage', 'pa-lbl', 'middle') +
      p('hypno', node(628, 160, 24, 'Hz', 'anti')) + t(628, 206, 'dormant hypnozoites', 'pa-ts', 'middle') +
      t(628, 222, '(P. vivax, P. ovale)', 'pa-ts', 'middle') + t(628, 254, 'cause relapses', 'pa-ts', 'middle'), 'Liver hypnozoites');
    o += s('helminth', box(24, 310, 350, 160, 'o-gutbox') + t(199, 330, 'Worms (helminths)', 'pa-lbl', 'middle') +
      p('glucl', rec(70, 400, 'Glu-Cl', 'tr')) + t(70, 450, 'flaccid paralysis', 'pa-ts', 'middle') +
      p('btub', node(196, 400, 20, 'β-tub', 'enz')) + t(196, 440, 'no glucose uptake', 'pa-ts', 'middle') +
      p('trpm', node(318, 400, 20, 'Ca²⁺', 'warn')) + t(318, 440, 'spastic paralysis', 'pa-ts', 'middle'), 'Helminth nerve, muscle and gut cells');
    o += s('rsvx', box(400, 310, 336, 160, 'o-vbox') + t(568, 330, 'Respiratory syncytial virus', 'pa-lbl', 'middle') +
      '<circle class="o-cell" cx="490" cy="404" r="34"/>' + p('rsvf', rec(490, 362, '', 'gpcr')) + t(490, 408, 'RSV', 'pa-ts', 'middle') +
      t(560, 392, 'prefusion F protein', 'pa-ts') + t(560, 408, 'fuses virus to the cell', 'pa-ts'), 'RSV F protein');
    return { vb: '0 0 760 480', title: 'Malaria, helminth and RSV targets',
      desc: 'Top left: the malaria parasite inside a red cell digests haemoglobin in its food vacuole (FV) and detoxifies the released haem by polymerising it to hemozoin; haem iron also activates the endoperoxide bridge of artemisinins into damaging radicals; the parasite needs dihydrofolate reductase (DHFR) and its mitochondrial cytochrome bc1 complex. Top right: in P. vivax and P. ovale, dormant liver hypnozoites cause relapses. Bottom left: in worms, glutamate-gated chloride channels (flaccid paralysis), beta-tubulin (needed for glucose uptake) and calcium influx (spastic paralysis) are drug targets. Bottom right: the prefusion F protein of respiratory syncytial virus fuses the virus to the host cell.',
      svg: o,
      hooks: { hemoz: [380, 90, 380, 107], artem: [380, 254, 380, 204], cytb: [150, 278, 222, 214], hypno: [628, 110, 628, 136],
        glucl: [70, 358, 70, 384], btub: [196, 358, 196, 380], trpm: [318, 358, 318, 380], rsvf: [560, 452, 504, 368] } };
  };

  ART.tcellact = function () {
    var o = '';
    o += t(380, 24, 'T-cell activation: the three signals transplant drugs block', 'pa-h', 'middle');
    o += s('apcx', box(24, 50, 170, 400, 'o-horm') + t(109, 72, 'Antigen-presenting cell', 'pa-lbl', 'middle') +
      rec(186, 150, '', 'tr') + t(100, 154, 'MHC + antigen', 'pa-ts', 'middle') +
      p('cd80', rec(186, 310, '', 'tr')) + t(100, 314, 'CD80/86', 'pa-ts', 'middle'), 'Antigen-presenting cell');
    o += s('tcellx', p('tdep', box(220, 50, 516, 400, 'o-cell')) + t(478, 72, 'T cell', 'pa-lbl', 'middle') +
      p('tcr', rec(228, 150, 'TCR', 'gpcr', true)) + t(236, 186, 'signal 1', 'pa-ts') +
      p('cd28', rec(228, 310, 'CD28', 'gpcr', true)) + t(236, 346, 'signal 2', 'pa-ts') +
      arr('M240,150 L292,150') + p('calcin', node(320, 150, 26, 'CaN', 'enz')) + t(320, 196, 'calcineurin', 'pa-ts', 'middle') +
      arr('M346,150 L392,150') + node(416, 150, 22, 'NFAT', 'mol') + arr('M438,150 L476,150') +
      box(476, 100, 120, 110, 'o-bone') + t(536, 118, 'Nucleus', 'pa-ts', 'middle') + p('il2g', pill(536, 160, 96, 'IL-2 gene', 'mol')) +
      arr('M596,150 L684,150') + t(640, 142, 'IL-2', 'pa-ts', 'middle') + p('cd25', rec(700, 150, 'IL-2R', 'gpcr', true)) +
      t(690, 230, 'signal 3', 'pa-ts', 'end') + arr('M700,166 L700,282') + p('mtor', node(700, 310, 24, 'mTOR', 'enz')) +
      p('gr', node(360, 250, 20, 'GR', 'enz')) + t(388, 254, 'cytokine genes', 'pa-ts') +
      p('impdh', node(450, 330, 24, 'IMPDH', 'enz')) + t(420, 334, 'guanosine', 'pa-ts', 'end') + t(420, 350, 'synthesis', 'pa-ts', 'end') +
      arr('M680,326 L620,398') + arr('M462,352 L510,398') + pill(560, 410, 150, 'clonal expansion', 'mol'), 'T cell');
    return { vb: '0 0 760 470', title: 'T-cell activation and transplant immunosuppressants',
      desc: 'Left: an antigen-presenting cell shows antigen on MHC and carries the co-stimulatory molecules CD80 and CD86. Right: in the T cell, signal 1 (the T-cell receptor) activates calcineurin, which dephosphorylates NFAT so it enters the nucleus and switches on the interleukin-2 (IL-2) gene; signal 2 is CD28 binding CD80/86; signal 3 is IL-2 acting on its receptor (CD25) and, through mTOR, driving the cell cycle. The glucocorticoid receptor (GR) switches off cytokine genes, and inosine monophosphate dehydrogenase (IMPDH) supplies guanosine for DNA in proliferating lymphocytes. Together these lead to clonal expansion. Depleting antibodies remove T cells altogether.',
      svg: o,
      hooks: { calcin: [320, 104, 320, 124], cd80: [109, 362, 180, 318], cd25: [700, 94, 700, 132], mtor: [672, 380, 694, 334],
        impdh: [540, 300, 472, 322], gr: [360, 294, 360, 272], tdep: [300, 420, 240, 440] } };
  };

  ART.alkali = function () {
    var o = '';
    o += t(380, 24, 'Metabolic acidosis of CKD and oral alkali', 'pa-h', 'middle');
    o += s('gutalkx', box(24, 50, 170, 230, 'o-gutbox') + t(109, 72, 'Gut', 'pa-lbl', 'middle') +
      p('gutalk', pill(109, 130, 140, 'bicarbonate or citrate', 'mol')) + t(109, 172, 'absorbed', 'pa-ts', 'middle'), 'Gut absorption of alkali');
    o += arr('M194,140 L214,140');
    o += s('livalk', box(214, 50, 160, 230, 'o-liv') + t(294, 72, 'Liver', 'pa-lbl', 'middle') +
      p('livcit', node(294, 140, 24, 'citrate', 'enz')) + t(294, 186, 'metabolised to', 'pa-ts', 'middle') + t(294, 202, 'bicarbonate', 'pa-ts', 'middle'), 'Liver citrate metabolism');
    o += arr('M374,140 L394,140');
    o += s('bloodalk', box(394, 50, 160, 230, 'o-vbox') + t(474, 72, 'Blood', 'pa-lbl', 'middle') +
      p('hco3', node(474, 140, 26, 'HCO₃⁻', 'mol')) + t(474, 196, 'retained acid:', 'pa-ts', 'middle') +
      t(474, 212, 'bone buffering,', 'pa-ts', 'middle') + t(474, 228, 'muscle wasting', 'pa-ts', 'middle'), 'Blood bicarbonate');
    o += arr('M554,140 L574,140');
    o += s('ckdkid', box(574, 50, 162, 230, 'o-cell') + t(655, 72, 'CKD kidney', 'pa-lbl', 'middle') +
      node(655, 126, 24, 'NH₄⁺', 'warn') + t(655, 166, 'less acid excreted', 'pa-ts', 'middle') +
      p('ucit', pill(655, 208, 120, 'urine citrate', 'mol')) + t(655, 242, 'binds calcium:', 'pa-ts', 'middle') + t(655, 258, 'fewer stones', 'pa-ts', 'middle'), 'CKD kidney and urine');
    return { vb: '0 0 760 296', title: 'CKD acidosis and alkali therapy',
      desc: 'From left to right: oral sodium bicarbonate or citrate is absorbed from the gut; the liver metabolises citrate to bicarbonate; in the blood, bicarbonate buffers the acid that the failing kidney cannot excrete (retained acid otherwise is buffered by bone and drives muscle protein breakdown); the CKD kidney makes less ammonium, so less acid leaves in the urine, and citrate filtered into the urine binds calcium and lowers stone risk.',
      svg: o,
      hooks: { hco3: [474, 98, 474, 114], livcit: [294, 98, 294, 116] } };
  };

  ART.sle = function () {
    var o = '';
    o += t(380, 24, 'Lupus and ANCA vasculitis: drug targets', 'pa-h', 'middle');
    o += s('pdc', box(24, 50, 350, 190, 'o-horm') + t(199, 72, 'Plasmacytoid dendritic cell', 'pa-lbl', 'middle') +
      '<path class="o-ab" d="M60,166 L60,152 L51,142 M60,152 L69,142"/>' +
      p('tlr', rec(110, 150, 'TLR7/9', 'gpcr')) + arr('M124,150 L192,150') + pill(230, 150, 70, 'IFN-α', 'mol') +
      arr('M266,150 L310,150') + p('ifnar', rec(326, 150, 'IFNAR', 'gpcr')) + t(199, 222, 'type I interferon signature', 'pa-ts', 'middle'), 'Plasmacytoid dendritic cell');
    o += s('bcellsle', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'B cell', 'pa-lbl', 'middle') +
      pill(436, 150, 56, 'BAFF', 'mol') + arr('M464,150 L490,150') + p('baff', rec(504, 150, 'BAFF-R', 'gpcr')) +
      p('cd20', rec(600, 150, 'CD20', 'gpcr')) + node(690, 150, 22, 'PC', 'anti') + t(690, 190, 'plasma cell', 'pa-ts', 'middle') +
      t(568, 222, 'autoantibodies (anti-dsDNA)', 'pa-ts', 'middle'), 'B cell');
    o += s('glomln', box(24, 260, 350, 220, 'o-vwall') + t(199, 282, 'Glomerulus (lupus nephritis)', 'pa-lbl', 'middle') +
      t(90, 326, 'immune complexes', 'pa-ts', 'middle') + '<circle class="o-plaque2" cx="90" cy="372" r="34"/>' +
      '<g class="o-dots"><circle cx="78" cy="360" r="4"/><circle cx="100" cy="366" r="4"/><circle cx="86" cy="384" r="4"/></g>' +
      t(190, 320, 'podocyte', 'pa-ts', 'middle') + p('podo', node(190, 350, 20, 'Pod', 'anti')) +
      p('impdh', node(250, 380, 20, 'IMPDH', 'enz')) + p('dna', node(330, 380, 20, 'DNA', 'enz')) + t(290, 344, 'proliferating cells', 'pa-ts', 'middle'), 'Glomerulus in lupus nephritis');
    o += s('anca', box(400, 260, 336, 220, 'o-vwall') + t(568, 282, 'ANCA vasculitis', 'pa-lbl', 'middle') +
      node(470, 360, 30, 'PMN', 'anti') + '<path class="o-ab" d="M436,342 L436,330 L428,321 M436,330 L444,321"/>' +
      p('c5ar', rec(514, 360, 'C5aR1', 'gpcr')) + arr('M594,360 L528,360') + pill(624, 360, 56, 'C5a', 'mol') +
      t(624, 410, 'neutrophil activation,', 'pa-ts', 'middle') + t(624, 426, 'vessel injury', 'pa-ts', 'middle'), 'Neutrophil in ANCA vasculitis');
    return { vb: '0 0 760 500', title: 'Lupus and ANCA vasculitis targets',
      desc: 'Top left: in lupus, immune complexes carrying nucleic acid trigger TLR7 and TLR9 in plasmacytoid dendritic cells, which pour out type I interferon (IFN-alpha) that acts on the interferon receptor (IFNAR). Top right: B-cell activating factor (BAFF) keeps autoreactive B cells alive through its receptor; B cells carry CD20 and mature into plasma cells that make autoantibodies such as anti-dsDNA. Bottom left: in lupus nephritis, immune complexes deposit in the glomerulus, podocytes are injured, and immune cells proliferate (needing IMPDH for guanosine and intact DNA). Bottom right: in ANCA vasculitis, antibody-primed neutrophils are activated further by complement C5a through the C5a receptor (C5aR1), injuring small vessels.',
      svg: o,
      hooks: { tlr: [110, 104, 110, 136], ifnar: [326, 104, 326, 136], baff: [504, 104, 504, 136], cd20: [614, 104, 600, 136],
        calcin: [170, 420, 186, 368], impdh: [220, 456, 246, 400], alkyl: [330, 428, 330, 402], c5ar: [514, 456, 514, 394] } };
  };

  ART.myocard = function () {
    var o = '';
    o += t(380, 24, 'Cardiomyopathy, transthyretin amyloid and cardiac inflammation', 'pa-h', 'middle');
    o += s('sarc', box(24, 50, 350, 190, 'o-cell') + t(199, 72, 'Sarcomere (hypertrophic cardiomyopathy)', 'pa-lbl', 'middle') +
      '<path class="o-tub" d="M44,120 L354,120 M44,200 L354,200"/>' + t(352, 114, 'actin', 'pa-ts', 'end') +
      '<path class="o-bridge" d="M90,160 L310,160"/>' + t(200, 178, 'myosin', 'pa-ts', 'middle') +
      p('myosin', node(130, 140, 9, '', 'enz') + node(250, 140, 9, '', 'enz') + node(170, 182, 9, '', 'enz') + node(290, 182, 9, '', 'enz')) +
      t(199, 226, 'too many active cross-bridges: hypercontraction', 'pa-ts', 'middle'), 'Sarcomere');
    o += s('livttr', box(400, 50, 336, 190, 'o-liv') + t(568, 72, 'Liver: TTR made in hepatocytes', 'pa-lbl', 'middle') +
      pill(462, 140, 84, 'TTR gene', 'mol') + arr('M504,140 L548,140') + p('ttrmrna', pill(598, 140, 96, 'TTR mRNA', 'mol')) +
      arr('M646,140 L684,140') + node(704, 140, 16, 'TTR', 'enz') + t(598, 184, 'silencers degrade the mRNA', 'pa-ts', 'middle'), 'Liver transthyretin production');
    o += s('ttrblood', box(24, 260, 350, 190, 'o-vbox') + t(199, 282, 'Blood and myocardium: TTR', 'pa-lbl', 'middle') +
      p('ttr4', node(80, 340, 9, '', 'enz') + node(100, 340, 9, '', 'enz') + node(80, 360, 9, '', 'enz') + node(100, 360, 9, '', 'enz')) +
      t(90, 396, 'stable tetramer', 'pa-ts', 'middle') + arr('M118,350 L168,350') + t(143, 336, 'splits', 'pa-ts', 'middle') +
      node(190, 340, 9, '', 'warn') + node(200, 366, 9, '', 'warn') + t(196, 396, 'misfolded', 'pa-ts', 'middle') + arr('M216,354 L262,354') +
      '<path class="o-vwf" d="M272,340 L352,340 M272,356 L352,356 M272,372 L352,372"/>' + t(312, 396, 'amyloid fibrils', 'pa-ts', 'middle') +
      t(199, 430, 'fibrils stiffen the ventricle (HFpEF)', 'pa-ts', 'middle'), 'Transthyretin in blood and myocardium');
    o += s('inflam', box(400, 260, 336, 190, 'o-horm') + t(568, 282, 'Pericardium and plaque: inflammation', 'pa-lbl', 'middle') +
      p('pmn', node(470, 360, 26, 'PMN', 'anti')) + t(470, 404, 'microtubules', 'pa-ts', 'middle') +
      p('nlrp3', node(580, 360, 24, 'NLRP3', 'enz')) + arr('M604,360 L652,360') + p('il1', pill(686, 360, 64, 'IL-1β', 'mol')) +
      t(568, 432, 'recurrent pericarditis, coronary disease', 'pa-ts', 'middle'), 'Cardiac inflammation');
    return { vb: '0 0 760 470', title: 'Cardiomyopathy, ATTR amyloid and inflammation targets',
      desc: 'Top left: in hypertrophic cardiomyopathy the sarcomere has too many myosin heads forming cross-bridges with actin, causing hypercontraction. Top right: the liver makes transthyretin (TTR) from its gene through TTR messenger RNA; silencers degrade that messenger RNA. Bottom left: TTR circulates as a stable tetramer; when it splits into monomers they misfold and deposit as amyloid fibrils that stiffen the ventricle. Bottom right: in the pericardium and coronary plaque, neutrophils (which depend on microtubules) and the NLRP3 inflammasome release interleukin-1 beta, driving recurrent pericarditis and coronary inflammation.',
      svg: o,
      hooks: { myosin: [100, 96, 128, 132], ttrmrna: [598, 100, 598, 126], ttr4: [150, 306, 102, 332], tub: [470, 312, 470, 334], il1: [686, 312, 686, 346] } };
  };

  ART.pitpara = function () {
    var o = '';
    o += t(380, 24, 'Pituitary tumours and hypoparathyroidism: drug targets', 'pa-h', 'middle');
    o += s('antpit', box(24, 50, 350, 400, 'o-horm') + t(199, 72, 'Anterior pituitary', 'pa-lbl', 'middle') +
      pill(199, 112, 190, 'hypothalamic signals', 'mol') + inh('M150,126 L114,166') + inh('M248,126 L284,166') +
      t(118, 140, 'dopamine', 'pa-ts', 'end') + t(282, 140, 'somatostatin', 'pa-ts') +
      p('d2r', rec(110, 182, '', 'gpcr')) + node(110, 226, 28, 'PRL', 'anti') + t(110, 270, 'lactotroph', 'pa-ts', 'middle') +
      p('sstr', rec(290, 182, '', 'gpcr')) + node(290, 226, 28, 'GH', 'anti') + t(290, 270, 'somatotroph', 'pa-ts', 'middle') +
      t(199, 350, 'Dopamine (D2) restrains prolactin;', 'pa-ts', 'middle') + t(199, 366, 'somatostatin (SSTR2/5) restrains GH.', 'pa-ts', 'middle') +
      t(199, 398, 'Excess GH raises liver IGF-1:', 'pa-ts', 'middle') + t(199, 414, 'acromegaly.', 'pa-ts', 'middle'), 'Anterior pituitary');
    o += arr('M318,220 L448,166');
    o += s('livgh', box(400, 50, 336, 190, 'o-liv') + t(568, 72, 'Liver: GH receptor', 'pa-lbl', 'middle') +
      p('ghr', rec(460, 150, 'GH-R', 'gpcr')) + arr('M476,150 L566,150') + pill(610, 150, 80, 'IGF-1', 'mol') +
      t(610, 190, 'drives tissue growth', 'pa-ts', 'middle'), 'Liver growth hormone receptor');
    o += s('hypopara', box(400, 260, 336, 190, 'o-bone') + t(568, 282, 'Hypoparathyroidism', 'pa-lbl', 'middle') +
      p('pth1r', rec(460, 356, 'PTH1R', 'gpcr')) + arr('M476,350 L536,350') + node(560, 350, 22, '1α-OH', 'enz') +
      arr('M582,350 L636,350') + t(610, 340, 'calcitriol', 'pa-ts', 'middle') + p('vdr', node(660, 350, 22, 'VDR', 'enz')) +
      t(568, 422, 'raises calcium; less urine calcium loss', 'pa-ts', 'middle'), 'Parathyroid hormone replacement');
    return { vb: '0 0 760 470', title: 'Pituitary and parathyroid drug targets',
      desc: 'Left: in the anterior pituitary, hypothalamic dopamine acting on D2 receptors restrains prolactin from lactotrophs, and somatostatin acting on SSTR2 and SSTR5 restrains growth hormone (GH) from somatotrophs. Top right: GH acts on the liver GH receptor to make insulin-like growth factor 1 (IGF-1); excess GH causes acromegaly. Bottom right: in hypoparathyroidism, parathyroid hormone acting on the PTH1 receptor would normally switch on renal 1-alpha-hydroxylase to make calcitriol, which acts on the vitamin D receptor (VDR); replacing PTH raises calcium and lowers urine calcium loss.',
      svg: o,
      hooks: { d2r: [110, 306, 110, 280], sstr: [290, 306, 290, 280], ghr: [460, 104, 460, 136], pth1r: [460, 310, 460, 342], vdr: [660, 310, 660, 328] } };
  };

  ART.gonadal = function () {
    var o = '';
    o += t(380, 24, 'Sex-hormone replacement: axis and target tissues', 'pa-h', 'middle');
    o += s('hpgrep', box(24, 50, 230, 400, 'o-horm') + t(139, 72, 'Hypothalamus and pituitary', 'pa-lbl', 'middle') +
      p('nk3r', rec(70, 140, 'NK3R', 'gpcr')) + node(204, 140, 24, 'GnRH', 'enz') + arr('M204,164 L204,202') + node(204, 226, 24, 'LH/FSH', 'enz') +
      t(139, 300, 'KNDy neurons: without', 'pa-ts', 'middle') + t(139, 316, 'estrogen, neurokinin B', 'pa-ts', 'middle') + t(139, 332, 'drives hot flushes', 'pa-ts', 'middle') +
      t(139, 384, 'exogenous testosterone', 'pa-ts', 'middle') + t(139, 400, 'suppresses LH/FSH:', 'pa-ts', 'middle') + t(139, 416, 'low sperm count', 'pa-ts', 'middle'), 'Hypothalamus and pituitary');
    o += arr('M228,220 L342,156') + arr('M228,234 L342,294');
    o += s('gonads', box(274, 50, 200, 400, 'o-cell') + t(374, 72, 'Gonads', 'pa-lbl', 'middle') +
      node(374, 150, 30, 'Testis', 'anti') + t(374, 198, 'testosterone', 'pa-ts', 'middle') +
      node(374, 300, 30, 'Ovary', 'anti') + t(374, 348, 'estradiol, progesterone', 'pa-ts', 'middle'), 'Testis and ovary');
    o += arr('M404,150 L516,140') + arr('M404,296 L516,252') + arr('M404,310 L516,356');
    o += s('hrtarg', box(494, 50, 242, 400, 'o-vwall') + t(615, 72, 'Target tissues', 'pa-lbl', 'middle') +
      p('ar', rec(530, 140, 'AR', 'gpcr')) + t(550, 136, 'muscle, bone, libido', 'pa-ts') + t(550, 152, 'marrow: haematocrit ↑', 'pa-ts') +
      p('er', rec(530, 250, 'ER', 'gpcr')) + t(550, 246, 'bone, vagina, vasomotor', 'pa-ts') + t(550, 262, 'liver (oral): clotting ↑', 'pa-ts') +
      p('pr', rec(530, 360, 'PR', 'gpcr')) + t(550, 356, 'endometrium: protects', 'pa-ts') + t(550, 372, 'against hyperplasia', 'pa-ts'), 'Hormone target tissues');
    return { vb: '0 0 760 470', title: 'Sex-hormone replacement targets',
      desc: 'Left: hypothalamic GnRH drives pituitary LH and FSH; KNDy neurons carrying the neurokinin 3 receptor (NK3R) are over-active without estrogen and drive hot flushes; exogenous testosterone suppresses LH and FSH and lowers sperm count. Middle: the testis makes testosterone and the ovary estradiol and progesterone. Right: the androgen receptor (AR) acts on muscle, bone, libido and marrow (raising haematocrit); the estrogen receptor (ER) acts on bone, vagina and the vasomotor centre, and oral estrogen passing the liver raises clotting factors; the progesterone receptor (PR) protects the endometrium from hyperplasia.',
      svg: o,
      hooks: { ar: [640, 104, 538, 132], er: [640, 214, 530, 234], pr: [640, 324, 530, 344], nk3r: [100, 100, 72, 124] } };
  };

  ART.liverbile = function () {
    var o = '';
    o += t(380, 24, 'PBC and MASH: nuclear-receptor and metabolic drugs', 'pa-h', 'middle');
    o += s('hepnr', box(24, 50, 350, 190, 'o-liv') + t(199, 72, 'Hepatocyte nuclear receptors', 'pa-lbl', 'middle') +
      p('fxr', node(82, 150, 26, 'FXR', 'enz')) + t(82, 196, 'less bile acid', 'pa-ts', 'middle') + t(82, 212, 'synthesis', 'pa-ts', 'middle') +
      p('ppar', node(199, 150, 26, 'PPAR', 'enz')) + t(199, 196, 'less bile acid,', 'pa-ts', 'middle') + t(199, 212, 'anti-inflammatory', 'pa-ts', 'middle') +
      p('thrb', node(316, 150, 26, 'THR-β', 'enz')) + t(316, 196, 'burns', 'pa-ts', 'middle') + t(316, 212, 'liver fat', 'pa-ts', 'middle'), 'Hepatocyte nuclear receptors');
    o += s('cholang', box(400, 50, 336, 190, 'o-gutbox') + t(568, 72, 'Bile duct (cholangiocyte)', 'pa-lbl', 'middle') +
      p('chol', pill(500, 124, 96, 'bile acids', 'mol')) + p('bileflow', '<path class="o-tube thin" d="M430,170 L720,170"/>') +
      t(568, 206, 'bicarbonate umbrella; less toxic bile', 'pa-ts', 'middle'), 'Bile duct');
    o += s('mashx', box(24, 260, 350, 190, 'o-vwall') + t(199, 282, 'MASH: steatosis to fibrosis', 'pa-lbl', 'middle') +
      '<circle class="o-plaque2" cx="70" cy="340" r="14"/><circle class="o-plaque2" cx="100" cy="362" r="10"/><circle class="o-plaque2" cx="68" cy="374" r="9"/>' +
      t(85, 406, 'steatosis', 'pa-ts', 'middle') + arr('M126,355 L184,355') + node(210, 355, 20, 'infl', 'warn') +
      t(210, 406, 'inflammation', 'pa-ts', 'middle') + arr('M232,355 L274,355') + p('stell', node(300, 355, 22, 'HSC', 'anti')) +
      t(300, 396, 'stellate cell', 'pa-ts', 'middle') + t(300, 412, '→ fibrosis', 'pa-ts', 'middle'), 'MASH liver');
    o += s('glpmash', box(400, 260, 336, 190, 'o-horm') + t(568, 282, 'Weight loss: GLP-1 receptor', 'pa-lbl', 'middle') +
      p('glp1r', rec(470, 360, 'GLP-1R', 'gpcr')) + t(500, 352, 'brain: satiety', 'pa-ts') + t(500, 368, 'pancreas: insulin', 'pa-ts') +
      t(568, 426, 'weight loss improves MASH', 'pa-ts', 'middle'), 'GLP-1 receptor');
    return { vb: '0 0 760 470', title: 'PBC and MASH drug targets',
      desc: 'Top left: hepatocyte nuclear receptors: farnesoid X receptor (FXR) and PPARs lower bile acid synthesis (PPARs are also anti-inflammatory), and thyroid hormone receptor beta (THR-beta) increases burning of liver fat. Top right: in the bile duct, hydrophilic bile acids keep a protective bicarbonate umbrella over cholangiocytes and make bile less toxic. Bottom left: metabolic dysfunction-associated steatohepatitis (MASH) progresses from fat droplets (steatosis) to inflammation and to fibrosis made by hepatic stellate cells. Bottom right: GLP-1 receptors in brain and pancreas promote satiety and insulin release; the resulting weight loss improves MASH.',
      svg: o,
      hooks: { fxr: [82, 104, 82, 124], ppar: [199, 104, 199, 124], thrb: [316, 104, 316, 124], 'h-udca': [650, 120, 600, 166], glp1: [470, 312, 470, 340] } };
  };

  ART.eoe = function () {
    var o = '', i;
    o += t(380, 24, 'Eosinophilic esophagitis: type 2 inflammation', 'pa-h', 'middle');
    var cells = '';
    for (i = 0; i < 6; i++) cells += box(44 + i * 70, 100, 62, 50, 'o-cell', 6);
    o += s('eomuc', box(24, 50, 460, 330, 'o-vwall') + t(254, 72, 'Esophageal mucosa', 'pa-lbl', 'middle') + cells +
      t(44, 170, 'squamous epithelium', 'pa-ts') +
      p('tcell', node(100, 250, 26, 'Th2', 'anti')) + arr('M126,250 L196,250') + t(161, 240, 'IL-4, IL-13', 'pa-ts', 'middle') +
      p('il4', rec(212, 250, 'IL-4Rα', 'gpcr')) + arr('M226,238 L300,156') + t(330, 212, 'eotaxin-3', 'pa-ts', 'middle') +
      arr('M336,222 L386,264') + node(404, 282, 24, 'Eos', 'warn') +
      t(254, 350, 'eosinophils infiltrate: dysphagia, food impaction', 'pa-ts', 'middle'), 'Esophageal mucosa');
    o += s('eostom', box(504, 50, 232, 330, 'o-gutbox') + t(620, 72, 'Stomach acid', 'pa-lbl', 'middle') +
      p('parietal', node(610, 170, 30, 'Parietal', 'anti')) + p('pump', rec(664, 170, 'H⁺/K⁺', 'tr')) +
      t(620, 250, 'PPIs also damp', 'pa-ts', 'middle') + t(620, 266, 'esophageal eosinophilia', 'pa-ts', 'middle'), 'Stomach parietal cell');
    return { vb: '0 0 760 396', title: 'Eosinophilic esophagitis drug targets',
      desc: 'Left: in eosinophilic esophagitis, food antigens activate type 2 helper T cells (Th2) in the esophageal mucosa; they release interleukin-4 and interleukin-13, which act through the IL-4 receptor alpha on the squamous epithelium to release eotaxin-3, drawing in eosinophils that cause dysphagia and food impaction. Right: the stomach parietal cell proton pump (H+/K+ ATPase); proton pump inhibitors also damp esophageal eosinophilia.',
      svg: o,
      hooks: { il4r: [212, 318, 212, 292], 'h-bud': [100, 196, 100, 222], 'h-pump': [664, 120, 664, 152] } };
  };
})();

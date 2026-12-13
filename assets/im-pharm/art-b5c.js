/* IM Pharmacology Atlas: batch-5c scenes.
   redcell = ineffective erythropoiesis, iron overload and PNH complement; adctce = antibody–drug conjugates, T-cell engagers,
   etoposide and bleomycin; rasraf = ALK, KRAS, BRAF/MEK and VEGFR; gutwall2 = gut opioid receptors, 5-HT3 and GLP-2;
   copper = Wilson disease; nose = allergic rhinitis and urticaria; rosface = rosacea; hairmite = alopecia areata, tinea and scabies;
   pustule = pustular psoriasis, hidradenitis and neutrophilic dermatoses. Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, pill = H.pill, node = H.node, box = H.box;
  function head(txt) { return t(380, 24, txt, 'pa-h', 'middle'); }
  function cap(x, y, a, b) { return t(x, y, a, 'pa-ts', 'middle') + (b ? t(x, y + 16, b, 'pa-ts', 'middle') : ''); }

  ART.redcell = function () {
    var o = head('Ineffective erythropoiesis, iron overload and PNH');
    o += s('erythprec', box(24, 50, 350, 190, 'o-bone') + t(199, 72, 'Erythroid precursor (marrow)', 'pa-lbl', 'middle') +
      p('actr', pill(130, 140, 110, 'TGF-β ligands', 'mol')) + arr('M186,140 L232,140') + node(270, 140, 26, 'SMAD', 'enz') +
      cap(199, 204, 'ligand signalling stalls late', 'red-cell maturation'), 'Erythroid precursor');
    o += s('ironcell', box(400, 50, 336, 190, 'o-liv') + t(568, 72, 'Iron-overloaded tissue', 'pa-lbl', 'middle') +
      p('fe', node(568, 150, 26, 'Fe', 'warn')) + cap(568, 204, 'transfusion iron builds up in heart,', 'liver and endocrine glands'), 'Iron-overloaded tissue');
    o += s('pnhrbc', box(24, 260, 712, 190, 'o-vbox') + t(380, 282, 'PNH red cell: no CD55 or CD59 to block complement', 'pa-lbl', 'middle') +
      p('cfb', node(160, 370, 24, 'fB', 'enz')) + arr('M184,370 L354,370') + p('c3', node(380, 370, 24, 'C3', 'enz')) + arr('M404,370 L574,370') +
      p('c5', node(600, 370, 24, 'C5', 'enz')) + cap(160, 414, 'amplifies C3', '') + cap(380, 414, 'coats cells: spleen hemolysis', '') +
      cap(600, 414, 'MAC: lysis in vessels', ''), 'PNH red cell');
    return { vb: '0 0 760 470', title: 'Ineffective erythropoiesis, iron overload and PNH drug targets',
      desc: 'Top left: in the marrow, TGF-beta superfamily ligands signal through SMAD proteins and stall late red-cell maturation. Top right: iron from repeated transfusion builds up in the heart, liver and endocrine glands. Bottom: in paroxysmal nocturnal hemoglobinuria, red cells lack the complement regulators CD55 and CD59. Complement factor B (fB) drives the alternative pathway that amplifies C3; C3 coats red cells so the spleen removes them (extravascular hemolysis); C5 forms the membrane attack complex that lyses cells in the vessels (intravascular hemolysis).',
      svg: o,
      hooks: { actr: [130, 104, 130, 128], fe: [568, 104, 568, 124], cfb: [160, 318, 160, 346], c3i: [380, 318, 380, 346], c5: [600, 318, 600, 346] } };
  };

  ART.adctce = function () {
    var o = head('Antibody–drug conjugates, T-cell engagers and DNA-breaking chemotherapy');
    o += s('tumoradc', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Tumour cell: ADC', 'pa-lbl', 'middle') +
      p('adcag', rec(139, 140, 'surface antigen', 'gpcr')) + arr('M139,170 L139,192') + pill(139, 206, 84, 'payload', 'mol') +
      cap(139, 250, 'antibody delivers a toxin', 'inside the cell'), 'Tumour cell: ADC');
    o += s('tcesyn', box(274, 50, 230, 250, 'o-horm') + t(389, 72, 'T-cell engager', 'pa-lbl', 'middle') +
      node(312, 150, 30, 'T cell', 'enz') + p('tce', pill(389, 150, 64, 'CD3 × Ag', 'mol')) + node(466, 150, 30, 'Tumour', 'warn') +
      cap(389, 214, 'bridges a T cell to the tumour', 'cell, which the T cell kills'), 'T-cell engager');
    o += s('nucleus2', box(524, 50, 212, 250, 'o-cell') + t(630, 72, 'Tumour cell nucleus', 'pa-lbl', 'middle') +
      p('topo2', node(580, 150, 28, 'Topo II', 'enz')) + p('bleo', node(684, 150, 24, 'DNA', 'warn')) +
      cap(630, 214, 'DNA strand breaks', 'trigger cell death'), 'Tumour cell nucleus');
    return { vb: '0 0 760 316', title: 'Antibody–drug conjugate, T-cell engager, etoposide and bleomycin targets',
      desc: 'Left: an antibody–drug conjugate binds a tumour surface antigen, is taken into the cell and releases its toxic payload. Middle: a bispecific T-cell engager binds CD3 on a T cell and an antigen on a tumour cell, bridging them so the T cell kills the tumour cell. Right: in the tumour cell nucleus, topoisomerase II (Topo II) cuts and rejoins DNA; blocking the rejoining step, or direct oxidative cutting of DNA, leaves strand breaks that trigger cell death.',
      svg: o,
      hooks: { adc: [139, 104, 139, 124], tce: [389, 104, 389, 137], topo2: [580, 104, 580, 122], bleo: [684, 104, 684, 126] } };
  };

  ART.rasraf = function () {
    var o = head('Driver oncogenes and tumour blood supply');
    o += s('rassig', box(24, 50, 480, 250, 'o-cell') + t(264, 72, 'Tumour cell: growth signalling', 'pa-lbl', 'middle') +
      p('alk', rec(80, 160, 'ALK', 'gpcr')) + arr('M104,160 L156,160') + p('kras', node(180, 160, 22, 'KRAS', 'enz')) + arr('M202,160 L266,160') +
      p('braf', node(290, 160, 22, 'BRAF', 'enz')) + arr('M312,160 L368,160') + p('mek', node(390, 160, 22, 'MEK', 'enz')) + arr('M412,160 L452,160') +
      t(472, 164, 'ERK', 'pa-ts', 'middle') + cap(264, 236, 'a mutation or fusion locks the pathway on;', 'each step is a drug target'), 'Tumour growth signalling');
    o += s('endovegf', box(524, 50, 212, 250, 'o-vwall') + t(630, 72, 'Tumour blood vessel', 'pa-lbl', 'middle') +
      p('vegf', rec(630, 160, 'VEGFR', 'gpcr')) + cap(630, 236, 'VEGF drives new vessels', 'to feed the tumour'), 'Tumour blood vessel');
    return { vb: '0 0 760 316', title: 'ALK, KRAS, BRAF, MEK and VEGFR drug targets',
      desc: 'Left: in the tumour cell, growth signals pass from receptor tyrosine kinases such as ALK through KRAS, BRAF and MEK to ERK. An ALK gene fusion, a KRAS G12C mutation or a BRAF V600 mutation locks the pathway on. Right: VEGF acting on VEGF receptors on endothelial cells drives new blood vessels that feed the tumour.',
      svg: o,
      hooks: { alk: [80, 104, 80, 144], kras: [180, 104, 180, 138], braf: [330, 104, 300, 140], vegf: [630, 104, 630, 144] } };
  };

  ART.gutwall2 = function () {
    var o = head('Gut opioid receptors, 5-HT3 and GLP-2');
    o += s('gutmu', box(24, 50, 230, 250, 'o-gutbox') + t(139, 72, 'Gut wall: opioid receptors', 'pa-lbl', 'middle') +
      p('mug', rec(96, 170, 'μ', 'gpcr')) + p('kd', rec(190, 170, 'κ / δ', 'gpcr')) +
      cap(139, 236, 'μ activation slows transit', 'and dries stool'), 'Gut wall opioid receptors');
    o += s('entneur', box(274, 50, 230, 250, 'o-ner') + t(389, 72, 'Enteric neuron', 'pa-lbl', 'middle') +
      p('ht3', rec(389, 150, '5-HT3', 'ch')) + cap(389, 214, 'serotonin speeds transit', 'and causes urgency'), 'Enteric neuron');
    o += s('villus', box(524, 50, 212, 250, 'o-gutbox') + t(630, 72, 'Intestinal villus', 'pa-lbl', 'middle') +
      p('glp2r', rec(630, 150, 'GLP-2R', 'gpcr')) + cap(630, 214, 'GLP-2 grows villi and', 'boosts absorption'), 'Intestinal villus');
    return { vb: '0 0 760 316', title: 'Gut opioid receptor, 5-HT3 and GLP-2 drug targets',
      desc: 'Left: mu-opioid receptors in the gut wall slow transit and dry the stool; kappa and delta opioid receptors also modulate gut function. Middle: serotonin acting on 5-HT3 receptors of enteric neurons speeds transit and causes urgency. Right: GLP-2 acting on its receptor in the small intestine grows the villi and increases absorption.',
      svg: o,
      hooks: { pamora: [86, 104, 96, 154], eluxa: [190, 128, 190, 154], ht3: [389, 104, 389, 134], glp2: [630, 104, 630, 134] } };
  };

  ART.copper = function () {
    var o = head('Wilson disease: copper in and copper out');
    o += s('enteroc', box(24, 50, 230, 250, 'o-gutbox') + t(139, 72, 'Gut cell (enterocyte)', 'pa-lbl', 'middle') +
      p('mt', node(139, 150, 26, 'MT', 'enz')) + cap(139, 214, 'metallothionein traps copper;', 'the cell is shed into stool'), 'Enterocyte');
    o += s('hepcu', box(274, 50, 230, 250, 'o-liv') + t(389, 72, 'Hepatocyte', 'pa-lbl', 'middle') +
      node(389, 150, 26, 'ATP7B', 'warn') + cap(389, 214, 'faulty ATP7B: copper cannot', 'leave in bile and builds up'), 'Hepatocyte');
    o += s('bloodcu', box(524, 50, 212, 250, 'o-vbox') + t(630, 72, 'Blood and urine', 'pa-lbl', 'middle') +
      p('cu', pill(630, 150, 84, 'free Cu', 'mol')) + arr('M630,166 L630,196') + t(630, 214, 'urine', 'pa-ts', 'middle') +
      cap(630, 248, 'chelators bind copper', 'for urinary excretion'), 'Blood and urine');
    o += arr('M254,150 L274,150') + arr('M504,150 L524,150');
    return { vb: '0 0 760 316', title: 'Wilson disease drug targets',
      desc: 'Left: in the gut cell, metallothionein (MT) traps dietary copper, which is lost in stool when the cell is shed. Middle: in Wilson disease the hepatocyte copper pump ATP7B does not work, so copper cannot leave in bile and builds up. Right: free copper in the blood can be bound by chelators and excreted in urine.',
      svg: o,
      hooks: { mt: [139, 104, 139, 124], cu: [630, 104, 630, 137] } };
  };

  ART.nose = function () {
    var o = head('Allergic rhinitis and chronic urticaria');
    o += s('nasalmuc', box(24, 50, 230, 250, 'o-vwall') + t(139, 72, 'Nasal mucosa', 'pa-lbl', 'middle') +
      p('grn', node(84, 176, 22, 'GR', 'enz')) + p('h1', rec(190, 176, 'H1', 'gpcr')) +
      cap(139, 240, 'inflammation, congestion,', 'itch and sneezing'), 'Nasal mucosa');
    o += s('mastcsu', box(274, 50, 230, 250, 'o-cell') + t(389, 72, 'Mast cell', 'pa-lbl', 'middle') +
      rec(330, 150, 'FcεRI', 'gpcr') + arr('M354,150 L418,150') + p('btk2', node(444, 150, 24, 'BTK', 'enz')) +
      cap(389, 214, 'IgE or autoantibody signals', 'through BTK to degranulate'), 'Mast cell');
    o += s('treg', box(524, 50, 212, 250, 'o-horm') + t(630, 72, 'Immune tolerance', 'pa-lbl', 'middle') +
      p('treg', node(630, 150, 26, 'Treg', 'enz')) + cap(630, 214, 'regulatory T cells and', 'blocking IgG4 antibody'), 'Immune tolerance');
    return { vb: '0 0 760 316', title: 'Allergic rhinitis and chronic urticaria drug targets',
      desc: 'Left: in the nasal mucosa, glucocorticoid receptors (GR) control inflammation and histamine H1 receptors drive itch, sneezing and congestion. Middle: in the mast cell, IgE or autoantibody acting on the high-affinity IgE receptor (FcεRI) signals through Bruton tyrosine kinase (BTK) to release histamine. Right: allergen immunotherapy builds tolerance through regulatory T cells and blocking IgG4 antibody.',
      svg: o,
      hooks: { grn: [96, 104, 84, 152], h1: [196, 128, 190, 160], btk2: [430, 104, 444, 126], treg: [630, 104, 630, 124] } };
  };

  ART.rosface = function () {
    var o = head('Rosacea: mites, vessels and inflammation');
    o += s('demodex', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Demodex mites', 'pa-lbl', 'middle') +
      p('glucl', node(139, 150, 26, 'Mite', 'warn')) + cap(139, 214, 'more mites in rosacea', 'skin trigger inflammation'), 'Demodex mites');
    o += s('facevess', box(274, 50, 230, 250, 'o-vwall') + t(389, 72, 'Facial blood vessels', 'pa-lbl', 'middle') +
      p('a2', rec(389, 150, 'α2', 'gpcr')) + cap(389, 214, 'α2 activation constricts', 'vessels and reduces redness'), 'Facial blood vessels');
    o += s('roseinf', box(524, 50, 212, 250, 'o-horm') + t(630, 72, 'Papules and pustules', 'pa-lbl', 'middle') +
      p('dna', node(630, 150, 26, 'PMN', 'enz')) + cap(630, 214, 'neutrophils release', 'reactive oxygen species'), 'Papules and pustules');
    return { vb: '0 0 760 316', title: 'Rosacea drug targets',
      desc: 'Left: Demodex mites are more numerous in rosacea skin and trigger inflammation. Middle: alpha-2 receptors on facial blood vessels constrict them when activated, reducing redness. Right: in papules and pustules, neutrophils (PMN) release reactive oxygen species.',
      svg: o,
      hooks: { glucl: [139, 104, 139, 124], a2: [389, 104, 389, 134], dna: [630, 104, 630, 124] } };
  };

  ART.hairmite = function () {
    var o = head('Alopecia areata, tinea and scabies');
    o += s('hairfoll', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Hair follicle (alopecia areata)', 'pa-lbl', 'middle') +
      node(84, 150, 22, 'T', 'enz') + arr('M106,150 L166,150') + p('jak', node(192, 150, 24, 'JAK', 'enz')) +
      cap(139, 214, 'IFN-γ and IL-15 signal via JAK;', 'T cells attack the follicle'), 'Hair follicle');
    o += s('tineask', box(274, 50, 230, 250, 'o-gutbox') + t(389, 72, 'Dermatophyte (tinea)', 'pa-lbl', 'middle') +
      p('sqle', node(389, 150, 26, 'SQLE', 'enz')) + cap(389, 214, 'squalene epoxidase', 'in fungal ergosterol synthesis'), 'Dermatophyte');
    o += s('scabmite', box(524, 50, 212, 250, 'o-horm') + t(630, 72, 'Scabies mite', 'pa-lbl', 'middle') +
      p('navmite', node(576, 176, 22, 'Na⁺', 'enz')) + p('glucl', node(676, 176, 22, 'GluCl', 'enz')) +
      cap(630, 230, 'mite nerve channels:', 'blocked, the mite is paralysed'), 'Scabies mite');
    return { vb: '0 0 760 316', title: 'Alopecia areata, tinea and scabies drug targets',
      desc: 'Left: in alopecia areata, T cells attack the hair follicle, driven by interferon-gamma and IL-15 signalling through Janus kinases (JAK). Middle: dermatophytes need squalene epoxidase (SQLE) to make ergosterol. Right: the scabies mite depends on nerve sodium channels and glutamate-gated chloride channels (GluCl); drugs that disrupt them paralyse and kill it.',
      svg: o,
      hooks: { jak: [192, 104, 192, 126], sqle: [389, 104, 389, 124], navmite: [576, 104, 576, 154], glucl: [676, 130, 676, 154] } };
  };

  ART.pustule = function () {
    var o = head('Pustular psoriasis, hidradenitis and neutrophilic skin disease');
    o += s('gpp', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Generalised pustular psoriasis', 'pa-lbl', 'middle') +
      p('il36', rec(139, 150, 'IL-36R', 'gpcr')) + cap(139, 214, 'unchecked IL-36 signalling', 'floods skin with neutrophils'), 'Generalised pustular psoriasis');
    o += s('hsfoll', box(274, 50, 230, 250, 'o-horm') + t(389, 72, 'Hidradenitis suppurativa', 'pa-lbl', 'middle') +
      p('tnf', node(334, 150, 24, 'TNF', 'enz')) + p('il17', node(446, 150, 24, 'IL-17', 'enz')) +
      cap(389, 214, 'blocked follicles rupture;', 'TNF and IL-17 drive abscesses'), 'Hidradenitis suppurativa');
    o += s('neutro2', box(524, 50, 212, 250, 'o-vbox') + t(630, 72, 'Neutrophil', 'pa-lbl', 'middle') +
      p('mpo', node(630, 150, 26, 'MPO', 'enz')) + cap(630, 214, 'myeloperoxidase makes', 'toxic oxidants'), 'Neutrophil');
    return { vb: '0 0 760 316', title: 'Pustular psoriasis, hidradenitis and neutrophilic dermatosis drug targets',
      desc: 'Left: in generalised pustular psoriasis, unchecked IL-36 receptor signalling floods the skin with neutrophils. Middle: in hidradenitis suppurativa, blocked hair follicles rupture and TNF and IL-17 drive painful abscesses and tunnels. Right: neutrophil myeloperoxidase (MPO) makes toxic oxidants.',
      svg: o,
      hooks: { il36: [139, 104, 139, 134], tnf: [334, 104, 334, 126], il17: [446, 104, 446, 126], mpo: [630, 104, 630, 124] } };
  };
})();

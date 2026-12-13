/* IM Pharmacology Atlas: batch-5b scenes.
   virus2 = hepatitis B, HIV capsid, CMV, mpox and SARS-CoV-2 targets; fungus2 = dermatophytes and mucosal Candida;
   painpath = analgesic targets; mood2 = rapid-acting and newer antidepressants and anxiolytics; muscvmat = muscarinic antipsychotic
   and VMAT2 inhibitors; motorn = ALS, SMA and spasticity; aqp4 = neuromyelitis optica. Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, pill = H.pill, node = H.node, box = H.box;
  function head(txt) { return t(380, 24, txt, 'pa-h', 'middle'); }

  ART.virus2 = function () {
    var o = head('Hepatitis B, HIV capsid, CMV, mpox and SARS-CoV-2');
    o += s('hbvcell', box(24, 50, 350, 190, 'o-liv') + t(199, 72, 'Hepatocyte: hepatitis B', 'pa-lbl', 'middle') +
      pill(84, 156, 76, 'cccDNA', 'mol') + arr('M122,156 L150,156') + pill(192, 156, 76, 'pgRNA', 'mol') + arr('M230,156 L262,156') +
      p('hbvpol', node(292, 156, 24, 'Pol', 'enz')) + t(199, 214, 'reverse transcription makes new viral DNA;', 'pa-ts', 'middle') + t(199, 230, 'cccDNA persists in the nucleus', 'pa-ts', 'middle'), 'Hepatocyte: hepatitis B');
    o += s('hivcap', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'CD4 T cell: HIV', 'pa-lbl', 'middle') +
      p('capsid', node(480, 156, 26, 'CA', 'enz')) + arr('M506,156 L590,156') + node(620, 156, 24, 'Nuc', 'enz') +
      t(568, 214, 'the capsid carries the genome to the', 'pa-ts', 'middle') + t(568, 230, 'nucleus and shapes new virions', 'pa-ts', 'middle'), 'CD4 T cell: HIV');
    o += s('cmvcell', box(24, 260, 350, 190, 'o-cell') + t(199, 282, 'Infected cell: cytomegalovirus', 'pa-lbl', 'middle') +
      p('ul97', node(70, 360, 24, 'UL97', 'enz')) + p('dnapol', node(199, 360, 24, 'UL54', 'enz')) + p('term', node(328, 360, 24, 'Term', 'enz')) +
      t(70, 400, 'kinase', 'pa-ts', 'middle') + t(199, 400, 'DNA polymerase', 'pa-ts', 'middle') + t(328, 400, 'terminase', 'pa-ts', 'middle') +
      t(199, 432, 'UL97 activates ganciclovir', 'pa-ts', 'middle'), 'Infected cell: cytomegalovirus');
    o += s('poxcov', box(400, 260, 336, 190, 'o-vbox') + t(568, 282, 'Mpox and SARS-CoV-2', 'pa-lbl', 'middle') +
      p('vp37', node(486, 360, 24, 'VP37', 'enz')) + p('rdrpm', node(650, 360, 24, 'RdRp', 'enz')) +
      t(486, 400, 'envelope for spread', 'pa-ts', 'middle') + t(650, 400, 'RNA copying', 'pa-ts', 'middle') +
      t(568, 432, 'molnupiravir seeds errors into copies', 'pa-ts', 'middle'), 'Mpox and SARS-CoV-2');
    return { vb: '0 0 760 470', title: 'Hepatitis B, HIV capsid, CMV, mpox and SARS-CoV-2 drug targets',
      desc: 'Top left: in the hepatocyte, hepatitis B covalently closed circular DNA (cccDNA) persists in the nucleus and is transcribed to pregenomic RNA (pgRNA), which the viral polymerase (Pol) reverse-transcribes into new DNA. Top right: in the CD4 T cell, the HIV capsid (CA) carries the genome to the nucleus (Nuc) and later shapes new virions. Bottom left: in a cytomegalovirus-infected cell, the UL97 kinase activates ganciclovir, the UL54 DNA polymerase copies viral DNA, and the terminase complex (Term) packages it. Bottom right: the mpox envelope protein VP37 lets virus spread, and the SARS-CoV-2 RNA-dependent RNA polymerase (RdRp) copies RNA; molnupiravir seeds errors into the copies.',
      svg: o,
      hooks: { hbvpol: [292, 100, 292, 132], capsid: [480, 100, 480, 130], ul97: [70, 304, 70, 336], dnapol: [199, 304, 199, 336], pyro: [262, 330, 220, 348], term: [316, 304, 326, 336],
        vp37: [486, 308, 486, 336], rdrpm: [650, 308, 650, 336] } };
  };

  ART.fungus2 = function () {
    var o = head('Dermatophytes and mucosal Candida');
    o += s('dermhyph', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'Dermatophyte (skin, nails)', 'pa-lbl', 'middle') +
      p('sqle', node(139, 150, 26, 'SQLE', 'enz')) + t(139, 214, 'squalene epoxidase: blocked,', 'pa-ts', 'middle') + t(139, 230, 'toxic squalene builds up', 'pa-ts', 'middle'), 'Dermatophyte');
    o += s('candmemb', box(274, 50, 230, 250, 'o-gutbox') + t(389, 72, 'Candida cell membrane', 'pa-lbl', 'middle') +
      p('erg', pill(389, 150, 104, 'ergosterol', 'mol')) + t(389, 214, 'polyenes bind ergosterol', 'pa-ts', 'middle') + t(389, 230, 'and open pores', 'pa-ts', 'middle'), 'Candida cell membrane');
    o += s('cyp51f', box(524, 50, 212, 250, 'o-horm') + t(630, 72, 'Ergosterol synthesis', 'pa-lbl', 'middle') +
      p('cyp51', node(630, 150, 28, 'CYP51', 'enz')) + t(630, 214, 'lanosterol to ergosterol', 'pa-ts', 'middle') + t(630, 230, '(14α-demethylase)', 'pa-ts', 'middle'), 'Ergosterol synthesis');
    o += arr('M254,150 L274,150') + arr('M524,150 L504,150');
    return { vb: '0 0 760 316', title: 'Superficial antifungal drug targets',
      desc: 'Left: in dermatophytes, squalene epoxidase (SQLE) is an early step in ergosterol synthesis; blocking it lets toxic squalene build up. Middle: ergosterol in the Candida cell membrane, which polyenes bind to open pores. Right: lanosterol 14-alpha-demethylase (CYP51), a later step in ergosterol synthesis.',
      svg: o,
      hooks: { sqle: [139, 104, 139, 124], erg: [389, 104, 389, 137], cyp51: [630, 104, 630, 122] } };
  };

  ART.painpath = function () {
    var o = head('Analgesic targets: tissue, nerve, spinal cord and brain');
    o += s('injury', box(24, 50, 350, 190, 'o-horm') + t(199, 72, 'Injured or inflamed tissue', 'pa-lbl', 'middle') +
      p('cox1 pmn', node(84, 150, 26, 'COX-1', 'enz')) + p('cox2 pmn', node(190, 150, 26, 'COX-2', 'enz')) + arr('M216,150 L262,150') + pill(306, 150, 76, 'PGs', 'mol') +
      t(199, 214, 'prostaglandins sensitise nerves', 'pa-ts', 'middle') + t(199, 230, 'and drive inflammation', 'pa-ts', 'middle'), 'Injured or inflamed tissue');
    o += s('nervepain', box(400, 50, 336, 190, 'o-ner') + t(568, 72, 'Peripheral nerve ending', 'pa-lbl', 'middle') +
      p('navl', rec(568, 150, 'Na⁺ channel', 'ch')) + t(568, 214, 'sodium channels fire', 'pa-ts', 'middle') + t(568, 230, 'pain signals', 'pa-ts', 'middle'), 'Peripheral nerve ending');
    o += s('spinal', box(24, 260, 350, 190, 'o-ner') + t(199, 282, 'Spinal cord and brainstem', 'pa-lbl', 'middle') +
      p('mu2', rec(100, 360, 'μ', 'gpcr')) + p('snrt sert net', node(250, 360, 30, '5-HT/NE', 'enz')) +
      t(100, 412, 'μ-opioid receptor', 'pa-ts', 'middle') + t(250, 412, 'reuptake: descending', 'pa-ts', 'middle') + t(250, 428, 'inhibition', 'pa-ts', 'middle'), 'Spinal cord and brainstem');
    o += s('brainap', box(400, 260, 336, 190, 'o-cell') + t(568, 282, 'Brain', 'pa-lbl', 'middle') +
      p('apap', node(568, 360, 28, 'APAP', 'enz')) + t(568, 412, 'central COX inhibition and descending', 'pa-ts', 'middle') + t(568, 428, 'serotonin pathways (not fully understood)', 'pa-ts', 'middle'), 'Brain');
    return { vb: '0 0 760 470', title: 'Analgesic drug targets',
      desc: 'Top left: in injured or inflamed tissue, cyclooxygenase 1 and 2 (COX-1, COX-2) make prostaglandins (PGs), which sensitise nerves and drive inflammation. Top right: voltage-gated sodium channels in peripheral nerve endings fire pain signals. Bottom left: in the spinal cord and brainstem, mu-opioid receptors and the serotonin and noradrenaline reuptake transporters of descending inhibitory pathways modulate pain. Bottom right: acetaminophen (APAP) acts centrally, by COX inhibition in the brain and descending serotonin pathways; its mechanism is not fully understood.',
      svg: o,
      hooks: { cox: [84, 100, 84, 124], cox2: [190, 100, 190, 124], navl: [568, 100, 568, 134], mu2: [100, 308, 100, 344], snri: [250, 308, 250, 330], apap: [568, 308, 568, 332] } };
  };

  ART.mood2 = function () {
    var o = head('Rapid-acting and newer antidepressants and anxiolytics');
    o += s('glusyn', box(24, 50, 350, 190, 'o-ner') + t(199, 72, 'Glutamate synapse', 'pa-lbl', 'middle') +
      p('nmda', rec(120, 150, 'NMDA', 'ch')) + arr('M140,150 L206,150') + pill(272, 150, 120, 'new synapses', 'mol') +
      t(199, 214, 'NMDA block triggers a glutamate burst', 'pa-ts', 'middle') + t(199, 230, 'and rapid synapse growth', 'pa-ts', 'middle'), 'Glutamate synapse');
    o += s('gabaexs', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'GABA-A receptors', 'pa-lbl', 'middle') +
      p('gabaex', rec(568, 150, 'GABA-A', 'ch')) + t(568, 214, 'neurosteroids boost synaptic', 'pa-ts', 'middle') + t(568, 230, 'and tonic (extrasynaptic) inhibition', 'pa-ts', 'middle'), 'GABA-A receptors');
    o += s('sersyn', box(24, 260, 350, 190, 'o-horm') + t(199, 282, 'Serotonin synapse', 'pa-lbl', 'middle') +
      p('sert2', node(84, 360, 24, 'SERT', 'enz')) + p('ht1a', rec(196, 360, '5-HT1A', 'gpcr')) + p('htmult', rec(300, 360, '5-HT3/7', 'gpcr')) +
      t(199, 428, 'reuptake block plus receptor actions', 'pa-ts', 'middle'), 'Serotonin synapse');
    o += s('h1brain', box(400, 260, 336, 190, 'o-ner') + t(568, 282, 'Histamine H1 (arousal)', 'pa-lbl', 'middle') +
      p('h1', rec(568, 360, 'H1', 'gpcr')) + t(568, 412, 'H1 blockade: sedation', 'pa-ts', 'middle') + t(568, 428, 'and short-term anxiolysis', 'pa-ts', 'middle'), 'Histamine H1');
    return { vb: '0 0 760 470', title: 'Rapid-acting and newer antidepressant targets',
      desc: 'Top left: at the glutamate synapse, blocking NMDA receptors triggers a glutamate burst and rapid growth of new synapses. Top right: neurosteroids enhance synaptic and extrasynaptic GABA-A receptors, increasing tonic inhibition. Bottom left: at the serotonin synapse, the serotonin transporter (SERT), the 5-HT1A receptor and other serotonin receptors such as 5-HT3 and 5-HT7. Bottom right: histamine H1 receptors maintain arousal; blocking them sedates.',
      svg: o,
      hooks: { nmdaa: [120, 100, 120, 134], gabaex: [568, 100, 568, 134], multim: [84, 308, 84, 336], ht1a: [196, 308, 196, 344], h1: [568, 308, 568, 344] } };
  };

  ART.muscvmat = function () {
    var o = head('Muscarinic antipsychotic and VMAT2 inhibitors');
    o += s('mbrain', box(24, 50, 230, 250, 'o-ner') + t(139, 72, 'Brain: M1 and M4 receptors', 'pa-lbl', 'middle') +
      p('m14', rec(139, 150, 'M1/M4', 'gpcr')) + t(139, 214, 'M4 activation damps', 'pa-ts', 'middle') + t(139, 230, 'striatal dopamine release', 'pa-ts', 'middle'), 'Brain muscarinic receptors');
    o += s('mgut', box(274, 50, 230, 250, 'o-gutbox') + t(389, 72, 'Gut, bladder, glands', 'pa-lbl', 'middle') +
      p('mperiph', rec(389, 150, 'M2/M3', 'gpcr')) + t(389, 214, 'trospium blocks these', 'pa-ts', 'middle') + t(389, 230, 'but stays out of the brain', 'pa-ts', 'middle'), 'Peripheral muscarinic receptors');
    o += s('vmatn', box(524, 50, 212, 250, 'o-ner') + t(630, 72, 'Dopamine nerve terminal', 'pa-lbl', 'middle') +
      p('vmat2', node(630, 150, 28, 'VMAT2', 'enz')) + t(630, 214, 'less dopamine packed', 'pa-ts', 'middle') + t(630, 230, 'into vesicles', 'pa-ts', 'middle'), 'Dopamine nerve terminal');
    return { vb: '0 0 760 316', title: 'Muscarinic antipsychotic and VMAT2 inhibitor targets',
      desc: 'Left: M1 and M4 muscarinic receptors in the brain; M4 activation damps striatal dopamine release. Middle: M2 and M3 muscarinic receptors in the gut, bladder and glands, which trospium blocks without entering the brain. Right: in the dopamine nerve terminal, vesicular monoamine transporter 2 (VMAT2) packs dopamine into vesicles.',
      svg: o,
      hooks: { m14: [139, 104, 139, 134], vmat2: [630, 104, 630, 122] } };
  };

  ART.motorn = function () {
    var o = head('ALS, SMA and spasticity');
    o += s('mnals', box(24, 50, 230, 250, 'o-ner') + t(139, 72, 'Motor neuron (ALS)', 'pa-lbl', 'middle') +
      p('glut', node(70, 184, 20, 'Glu', 'enz')) + p('ros', node(139, 184, 20, 'ROS', 'warn')) + p('sod1', node(208, 184, 22, 'SOD1', 'enz')) +
      t(139, 240, 'excitotoxicity, oxidative', 'pa-ts', 'middle') + t(139, 256, 'stress, misfolded SOD1', 'pa-ts', 'middle'), 'Motor neuron');
    o += s('smncell', box(274, 50, 230, 250, 'o-cell') + t(389, 72, 'SMN2 gene (SMA)', 'pa-lbl', 'middle') +
      p('smn2', pill(389, 130, 132, 'SMN2 pre-mRNA', 'mol')) + arr('M389,144 L389,172') + pill(389, 188, 132, 'full-length SMN', 'mol') +
      t(389, 236, 'splicing modifiers keep exon 7', 'pa-ts', 'middle'), 'SMN2 gene');
    o += s('spinint', box(524, 50, 212, 250, 'o-ner') + t(630, 72, 'Spinal cord: spasticity', 'pa-lbl', 'middle') +
      p('gabab', rec(590, 150, 'GABA-B', 'gpcr')) + p('a2', rec(680, 150, 'α2', 'gpcr')) +
      t(630, 214, 'less excitatory input', 'pa-ts', 'middle') + t(630, 230, 'to motor neurons', 'pa-ts', 'middle'), 'Spinal cord');
    return { vb: '0 0 760 316', title: 'ALS, SMA and spasticity drug targets',
      desc: 'Left: in the motor neuron in ALS, glutamate (Glu) excitotoxicity, reactive oxygen species (ROS) and misfolded SOD1 protein contribute to cell death. Middle: in spinal muscular atrophy, the SMN2 gene usually skips exon 7; splicing modifiers keep exon 7 so more full-length SMN protein is made. Right: in the spinal cord, GABA-B and alpha-2 receptors reduce excitatory input to motor neurons, easing spasticity.',
      svg: o,
      hooks: { glut: [72, 100, 70, 164], ros: [139, 130, 139, 164], sod1: [208, 100, 208, 162], smn2: [389, 96, 389, 117], gabab: [576, 104, 590, 134], a2: [678, 104, 680, 134] } };
  };

  ART.aqp4 = function () {
    var o = head('Neuromyelitis optica: antibody and complement');
    o += s('bcellnm', box(24, 50, 230, 250, 'o-cell') + t(139, 72, 'B cell', 'pa-lbl', 'middle') +
      p('cd19', rec(139, 150, 'CD19', 'gpcr')) + t(139, 214, 'B cells and plasmablasts', 'pa-ts', 'middle') + t(139, 230, 'make AQP4 antibody', 'pa-ts', 'middle'), 'B cell');
    o += s('plasmanm', box(274, 50, 230, 250, 'o-horm') + t(389, 72, 'Plasmablast', 'pa-lbl', 'middle') +
      p('il6', rec(389, 150, 'IL-6R', 'gpcr')) + t(389, 214, 'IL-6 keeps plasmablasts', 'pa-ts', 'middle') + t(389, 230, 'alive and making antibody', 'pa-ts', 'middle'), 'Plasmablast');
    o += s('astro', box(524, 50, 212, 250, 'o-ner') + t(630, 72, 'Astrocyte', 'pa-lbl', 'middle') +
      pill(580, 170, 70, 'AQP4', 'mol') + arr('M615,170 L648,170') + p('c5', node(672, 170, 22, 'C5', 'enz')) +
      t(630, 230, 'antibody plus complement', 'pa-ts', 'middle') + t(630, 246, 'destroy astrocytes', 'pa-ts', 'middle'), 'Astrocyte');
    o += arr('M254,150 L274,150') + arr('M504,150 L524,150');
    return { vb: '0 0 760 316', title: 'Neuromyelitis optica drug targets',
      desc: 'Left: B cells, which carry CD19, and the plasmablasts they become make antibody against aquaporin-4 (AQP4). Middle: IL-6 acting on its receptor keeps plasmablasts alive and making antibody. Right: AQP4 antibody binds astrocytes and activates complement through C5, destroying them.',
      svg: o,
      hooks: { cd19: [139, 104, 139, 134], il6: [389, 104, 389, 134], c5: [672, 104, 672, 148] } };
  };

})();

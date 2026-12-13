/* IM Pharmacology Atlas: neurology and psychiatry scenes, part 2.
   seizure = excitatory synapse (Na channel, α2δ Ca channel subunit, SV2A, GABA-A, GABA transaminase);
   trigem = trigeminovascular system (CGRP, 5-HT1B/1D/1F, cortical spreading depression);
   nigro = levodopa from gut to striatum (AADC, COMT, MAO-B, D2, NMDA);
   cholin = cortical cholinergic synapse and amyloid plaque; nmj = neuromuscular junction in myasthenia gravis (AChE, AChR,
   complement, FcRn); ms = immune trafficking in multiple sclerosis (lymph node egress, B cells, α4 integrin, the CNS);
   mono = monoamine synapse (SERT, NET, DAT, α2 autoreceptor, 5-HT2, histamine H1); dapath = dopamine pathways, 5-HT2A and lithium.
   Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.seizure = function () {
    var o = '';
    o += t(380, 24, 'Seizures: calm the excitatory synapse or boost inhibition', 'pa-h', 'middle');
    o += s('szpre', box(40, 50, 420, 170, 'o-ner') + t(250, 72, 'Excitatory (glutamate) terminal', 'pa-lbl', 'middle') +
      arr('M60,120 L110,120') + t(62, 150, 'action\npotential', 'pa-ts') +
      p('nav', rec(140, 120, 'Na⁺ channel', 'ch', true)) + p('a2d', rec(250, 120, 'Ca²⁺ ch. (α2δ)', 'ch', true)) +
      p('sv2a', '<g class="o-ves"><circle cx="350" cy="130" r="14"/><circle cx="392" cy="150" r="14"/></g>' + t(371, 192, 'vesicles (SV2A)', 'pa-ts', 'middle')) +
      arr('M260,150 L330,170'), 'Excitatory presynaptic terminal');
    o += s('szpost', box(40, 256, 420, 170, 'o-cell') + t(250, 412, 'Postsynaptic neuron', 'pa-lbl', 'middle') +
      rec(130, 256, 'AMPA / NMDA', 'ch') + p('gaba', rec(280, 256, 'GABA-A', 'ch')) + p('cat', rec(392, 256, 'T-type Ca²⁺', 'ch')) +
      t(130, 320, 'Na⁺, Ca²⁺ in: excite', 'pa-ts', 'middle') + t(280, 320, 'Cl⁻ in: inhibit', 'pa-ts', 'middle') + t(392, 320, 'thalamic bursts', 'pa-ts', 'middle'), 'Postsynaptic neuron');
    o += s('szgaba', box(490, 50, 246, 376, 'o-horm') + t(613, 72, 'Inhibitory GABA neuron and glia', 'pa-lbl', 'middle') +
      pill(613, 110, 96, 'glutamate', 'mol') + arr('M613,124 L613,150') + node(613, 172, 20, 'GAD', 'enz') + arr('M613,192 L613,214') +
      pill(613, 230, 70, 'GABA', 'mol') + arr('M613,244 L613,272') + p('gabat', node(613, 296, 22, 'GABA-T', 'enz')) + arr('M613,318 L613,340') +
      t(613, 356, 'succinic semialdehyde', 'pa-ts', 'middle') + t(613, 396, 'more GABA → more inhibition', 'pa-ts', 'middle'), 'GABA synthesis and breakdown');
    return { vb: '0 0 760 440', title: 'Antiseizure drug targets at the synapse',
      desc: 'Top left: an excitatory glutamate terminal. Voltage-gated sodium channels carry the action potential and sustain repetitive firing; voltage-gated calcium channels with their alpha-2-delta subunit let calcium in to trigger release; synaptic vesicles carry the protein SV2A. Bottom left: the postsynaptic neuron has excitatory AMPA and NMDA glutamate channels and inhibitory GABA-A chloride channels; low-threshold T-type calcium channels drive the thalamic burst firing behind absence seizures. Right: GABA is made from glutamate by glutamic acid decarboxylase (GAD) and broken down by GABA transaminase (GABA-T).',
      svg: o,
      hooks: { nav: [140, 196, 140, 136], a2d: [250, 196, 250, 136], sv2a: [404, 98, 384, 132], gaba: [280, 232, 280, 242], cat: [392, 232, 392, 242], vpa: [690, 250, 634, 292] } };
  };

  ART.trigem = function () {
    var o = '';
    o += t(380, 24, 'Migraine: the trigeminovascular system', 'pa-h', 'middle');
    o += s('cortex', box(24, 50, 230, 150, 'o-ner') + t(139, 72, 'Cortex and brainstem', 'pa-lbl', 'middle') +
      p('csd', '<path class="o-wave" d="M44,130 C64,100 84,160 104,130 C124,100 144,160 164,130 C184,100 204,160 224,130"/>') +
      t(139, 168, 'spreading depression (aura)', 'pa-ts', 'middle') + t(139, 186, 'and brainstem activation', 'pa-ts', 'middle'), 'Cortex and brainstem');
    o += arr('M254,126 L300,126');
    o += s('tgnerve', box(300, 50, 220, 200, 'o-ner') + t(410, 72, 'Trigeminal nerve ending', 'pa-lbl', 'middle') +
      p('ht1d', rec(340, 120, '5-HT1D', 'gpcr', true)) + p('ht1f', rec(400, 120, '5-HT1F', 'gpcr', true)) +
      '<g class="o-ves"><circle cx="460" cy="130" r="12"/><circle cx="470" cy="170" r="12"/></g>' + t(420, 214, 'releases CGRP', 'pa-ts', 'middle') +
      inh('M340,150 L420,190', ''), 'Trigeminal sensory nerve ending');
    o += arr('M476,250 L530,300');
    o += p('cgrp', pill(500, 278, 64, 'CGRP', 'mol'));
    o += s('mening', box(300, 300, 436, 150, 'o-vbox') + t(518, 322, 'Meningeal artery and dura', 'pa-lbl', 'middle') +
      p('cgrpr', rec(560, 370, 'CGRP receptor', 'gpcr', true)) + p('ht1b', rec(680, 370, '5-HT1B', 'gpcr', true)) +
      t(400, 370, 'vasodilation,', 'pa-ts', 'middle') + t(400, 388, 'neurogenic inflammation,', 'pa-ts', 'middle') + t(400, 406, 'pain signalling', 'pa-ts', 'middle'), 'Meningeal blood vessel');
    o += t(600, 100, 'Acute: triptans, gepants,', 'pa-ts', 'middle') + t(600, 118, 'lasmiditan, NSAIDs', 'pa-ts', 'middle') + t(600, 150, 'Prevention: CGRP mAbs,', 'pa-ts', 'middle') + t(600, 168, 'atogepant, topiramate,', 'pa-ts', 'middle') + t(600, 186, 'β-blockers, amitriptyline,', 'pa-ts', 'middle') + t(600, 204, 'botulinum toxin', 'pa-ts', 'middle');
    return { vb: '0 0 760 470', title: 'Migraine drug targets in the trigeminovascular system',
      desc: 'Left: cortical spreading depression (the aura) and brainstem activation start the attack. Middle: the trigeminal sensory nerve ending carries serotonin 5-HT1D and 5-HT1F receptors that inhibit release, and stores calcitonin gene-related peptide (CGRP). Bottom: CGRP released onto the meningeal artery binds the CGRP receptor, causing vasodilation, neurogenic inflammation and pain signalling; the artery also carries 5-HT1B receptors that constrict it.',
      svg: o,
      hooks: { trip: [680, 440, 680, 386], ditan: [400, 252, 400, 136], cgrpmab: [500, 236, 500, 266], gepant: [560, 440, 560, 386], prev: [139, 230, 139, 140] } };
  };

  ART.nigro = function () {
    var o = '';
    o += t(380, 24, 'Parkinson disease: replace or mimic striatal dopamine', 'pa-h', 'middle');
    o += s('pdgut', box(24, 50, 250, 380, 'o-gutbox') + t(149, 72, 'Gut and blood (periphery)', 'pa-lbl', 'middle') +
      pill(149, 110, 90, 'levodopa', 'mol') + arr('M149,124 L149,160') +
      p('ddc', node(90, 190, 24, 'AADC', 'enz')) + arr('M134,180 L114,186') + t(90, 236, '→ dopamine', 'pa-ts', 'middle') + t(90, 252, '(nausea, hypotension)', 'pa-ts', 'middle') +
      p('comt', node(210, 190, 24, 'COMT', 'enz')) + arr('M164,180 L186,186') + t(210, 236, '→ 3-O-methyldopa', 'pa-ts', 'middle') +
      t(149, 360, 'large neutral amino acid', 'pa-ts', 'middle') + t(149, 376, 'transporter: protein meals', 'pa-ts', 'middle') + t(149, 392, 'compete with levodopa', 'pa-ts', 'middle'), 'Gut and peripheral blood');
    o += '<path class="o-fluid" d="M290,50 L290,430"/>' + t(298, 444, 'blood–brain barrier', 'pa-ts');
    o += arr('M274,110 L340,110');
    o += s('striatum', box(306, 50, 430, 380, 'o-ner') + t(521, 72, 'Nigrostriatal synapse', 'pa-lbl', 'middle') +
      box(330, 90, 200, 140, 'o-cell') + t(430, 110, 'Substantia nigra terminal', 'pa-ts', 'middle') +
      p('da', node(380, 160, 22, 'AADC', 'enz')) + arr('M402,160 L440,160') + pill(482, 160, 76, 'dopamine', 'mol') +
      p('maob', node(640, 160, 26, 'MAO-B', 'enz')) + t(640, 204, 'glia: breaks down', 'pa-ts', 'middle') + t(640, 220, 'dopamine', 'pa-ts', 'middle') + arr('M520,170 L612,166') +
      box(330, 280, 380, 120, 'o-cell') + t(520, 300, 'Striatal neuron', 'pa-ts', 'middle') +
      p('d2r', rec(420, 280, 'D1 / D2', 'gpcr', true)) + p('nmdap', rec(600, 280, 'NMDA', 'ch', true)) + arr('M482,176 L440,244'), 'Nigrostriatal dopamine synapse');
    return { vb: '0 0 760 460', title: 'Parkinson disease drug targets',
      desc: 'Left: levodopa taken by mouth is converted in the periphery to dopamine by aromatic L-amino acid decarboxylase (AADC), causing nausea and hypotension, or to 3-O-methyldopa by catechol-O-methyltransferase (COMT). It crosses the blood-brain barrier on the large neutral amino acid transporter, where dietary protein competes. Right: in surviving substantia nigra terminals AADC makes dopamine, which acts on striatal D1 and D2 receptors and is broken down by monoamine oxidase B (MAO-B) in glia. Striatal NMDA glutamate receptors contribute to dyskinesia.',
      svg: o,
      hooks: { ldopa: [560, 118, 396, 152], ddc: [90, 300, 90, 214], comt: [210, 300, 210, 214], maob: [690, 110, 652, 140], d2r: [420, 350, 420, 296], nmdap: [600, 350, 600, 296] } };
  };

  ART.cholin = function () {
    var o = '';
    o += t(380, 24, 'Alzheimer disease: acetylcholine, glutamate and amyloid', 'pa-h', 'middle');
    o += s('chsyn', box(24, 50, 400, 380, 'o-ner') + t(224, 72, 'Cortical cholinergic synapse', 'pa-lbl', 'middle') +
      box(60, 90, 330, 110, 'o-cell') + t(225, 110, 'Basal forebrain terminal (lost early)', 'pa-ts', 'middle') +
      '<g class="o-ves"><circle cx="150" cy="160" r="13"/><circle cx="200" cy="170" r="13"/><circle cx="250" cy="160" r="13"/></g>' +
      pill(225, 230, 50, 'ACh', 'mol') + p('ache', node(330, 230, 24, 'AChE', 'enz')) + arr('M252,230 L304,230') +
      box(60, 270, 330, 140, 'o-cell') + t(225, 396, 'Cortical neuron', 'pa-ts', 'middle') +
      rec(130, 270, 'ACh receptors', 'gpcr') + p('nmdad', rec(300, 270, 'NMDA', 'ch')) +
      t(300, 336, 'excess glutamate:', 'pa-ts', 'middle') + t(300, 352, 'excitotoxic Ca²⁺ entry', 'pa-ts', 'middle'), 'Cortical cholinergic synapse');
    o += s('plaque', box(450, 50, 286, 380, 'o-horm') + t(593, 72, 'Amyloid plaque and tau', 'pa-lbl', 'middle') +
      pill(593, 110, 100, 'APP', 'mol') + arr('M593,124 L593,150') + t(593, 166, 'β- and γ-secretase', 'pa-ts', 'middle') + arr('M593,176 L593,200') +
      p('abeta', '<g class="o-plq"><circle cx="560" cy="250" r="30"/><circle cx="610" cy="268" r="24"/><circle cx="582" cy="292" r="18"/></g>') +
      t(593, 340, 'Aβ protofibrils and plaque', 'pa-ts', 'middle') + t(593, 370, 'tau tangles follow', 'pa-ts', 'middle') + t(593, 386, 'and track symptoms', 'pa-ts', 'middle'), 'Amyloid plaque');
    return { vb: '0 0 760 450', title: 'Dementia drug targets',
      desc: 'Left: basal forebrain cholinergic terminals, lost early in Alzheimer disease, release acetylcholine (ACh), which acetylcholinesterase (AChE) breaks down in the cleft. The cortical neuron has acetylcholine receptors and NMDA glutamate receptors; excess glutamate drives excitotoxic calcium entry. Right: amyloid precursor protein (APP) is cut by beta- and gamma-secretase into amyloid-beta, which forms protofibrils and plaques; tau tangles follow and track symptoms.',
      svg: o,
      hooks: { ache: [370, 168, 340, 212], nmdad: [300, 376, 300, 286], abeta: [680, 214, 630, 254] } };
  };

  ART.nmj = function () {
    var o = '';
    o += t(380, 24, 'Myasthenia gravis: the neuromuscular junction', 'pa-h', 'middle');
    o += s('mnerve', box(24, 50, 340, 130, 'o-ner') + t(194, 72, 'Motor nerve terminal', 'pa-lbl', 'middle') +
      '<g class="o-ves"><circle cx="140" cy="130" r="13"/><circle cx="190" cy="140" r="13"/><circle cx="240" cy="130" r="13"/></g>', 'Motor nerve terminal');
    o += pill(194, 206, 50, 'ACh', 'mol') + p('achenmj', node(290, 206, 22, 'AChE', 'enz')) + arr('M220,206 L266,206');
    o += s('endplate', box(24, 236, 340, 200, 'o-sm2') + t(194, 422, 'Muscle end-plate', 'pa-lbl', 'middle') +
      p('achr', rec(110, 236, 'AChR', 'ch', true) + rec(200, 236, '', 'ch')) +
      p('c5', node(280, 290, 20, 'MAC', 'warn')) + t(280, 330, 'complement (C5b-9)', 'pa-ts', 'middle') + t(280, 346, 'destroys the folds', 'pa-ts', 'middle') +
      '<path class="o-ab" d="M110,280 l-10,-14 M110,280 l10,-14 M110,280 l0,18"/>' + t(110, 320, 'anti-AChR IgG', 'pa-ts', 'middle'), 'Muscle end-plate');
    o += s('fcrnc', box(400, 50, 336, 180, 'o-vbox') + t(568, 72, 'Endothelial cell: IgG recycling', 'pa-lbl', 'middle') +
      p('fcrn', rec(500, 140, 'FcRn', 'gpcr', true)) + t(500, 196, 'rescues IgG from', 'pa-ts', 'middle') + t(500, 212, 'lysosomes (long half-life)', 'pa-ts', 'middle') +
      t(650, 130, 'IgG returned', 'pa-ts', 'middle') + t(650, 146, 'to blood', 'pa-ts', 'middle') + arr('M520,140 L610,140'), 'Endothelial FcRn');
    o += s('bcellmg', box(400, 256, 336, 180, 'o-cell') + t(568, 278, 'B cells and plasma cells', 'pa-lbl', 'middle') +
      p('cd20', node(480, 340, 26, 'CD20', 'anti')) + arr('M506,340 L590,340') + node(626, 340, 26, 'PC', 'enz') + t(626, 390, 'autoantibody', 'pa-ts', 'middle') + t(480, 390, 'B cell', 'pa-ts', 'middle') +
      p('gr', t(568, 420, 'steroids and steroid-sparing drugs dampen this arm', 'pa-ts', 'middle')), 'B cells and plasma cells');
    return { vb: '0 0 760 450', title: 'Myasthenia gravis drug targets',
      desc: 'Top left: the motor nerve terminal releases acetylcholine (ACh), which acetylcholinesterase (AChE) breaks down in the cleft. Bottom left: on the muscle end-plate, IgG autoantibodies bind the acetylcholine receptor (AChR), block it, cross-link it for removal and fix complement; the membrane attack complex (C5b-9) destroys the junctional folds. Top right: the neonatal Fc receptor (FcRn) in endothelial cells rescues IgG from lysosomal breakdown, giving IgG its long half-life. Bottom right: CD20-positive B cells give rise to antibody-secreting plasma cells.',
      svg: o,
      hooks: { achenmj: [320, 160, 300, 196], c5: [280, 376, 280, 310], fcrn: [420, 100, 490, 128], cd20: [480, 296, 480, 314] } };
  };

  ART.ms = function () {
    var o = '';
    o += t(380, 24, 'Multiple sclerosis: stop autoreactive cells reaching the CNS', 'pa-h', 'middle');
    o += s('lnode', box(24, 50, 220, 200, 'o-horm') + t(134, 72, 'Lymph node', 'pa-lbl', 'middle') +
      p('cd20', node(90, 140, 24, 'B', 'anti')) + node(160, 140, 24, 'T', 'enz') + t(90, 186, 'CD20⁺ B cell', 'pa-ts', 'middle') + t(160, 186, 'T cell', 'pa-ts', 'middle') +
      p('s1pgrad', rec(226, 150, 'S1P₁', 'gpcr', true)) + t(134, 226, 'exit follows the S1P gradient', 'pa-ts', 'middle'), 'Lymph node');
    o += arr('M244,150 L300,150');
    o += s('msblood', box(300, 50, 200, 200, 'o-vbox') + t(400, 72, 'Blood', 'pa-lbl', 'middle') +
      node(370, 140, 22, 'T', 'enz') + p('nuc', node(440, 140, 22, 'DNA', 'enz')) + t(400, 196, 'activated cells divide', 'pa-ts', 'middle') + t(400, 212, '(pyrimidine synthesis)', 'pa-ts', 'middle'), 'Blood');
    o += arr('M400,250 L400,290');
    o += s('msbbb', box(300, 290, 200, 150, 'o-vwall') + t(400, 312, 'Blood–brain barrier', 'pa-lbl', 'middle') +
      p('traffic', rec(400, 370, 'α4β1 → VCAM-1', 'gpcr', true)) + t(400, 420, 'adhesion and entry', 'pa-ts', 'middle'), 'Blood-brain barrier endothelium');
    o += arr('M500,365 L540,365');
    o += s('cns', box(540, 50, 196, 390, 'o-ner') + t(638, 72, 'Brain and spinal cord', 'pa-lbl', 'middle') +
      '<path class="o-myelin" d="M580,150 L700,150 M580,190 L640,190"/>' + t(638, 230, 'demyelinating plaque', 'pa-ts', 'middle') +
      p('nrf2', node(638, 300, 26, 'Nrf2', 'enz')) + t(638, 346, 'oxidative stress and', 'pa-ts', 'middle') + t(638, 362, 'immune activation', 'pa-ts', 'middle'), 'Central nervous system');
    return { vb: '0 0 760 460', title: 'Multiple sclerosis disease-modifying therapy targets',
      desc: 'Left: in the lymph node, CD20-positive B cells and T cells are activated; they leave by following the sphingosine-1-phosphate (S1P) gradient through the S1P1 receptor. Middle: activated lymphocytes divide in the blood, which needs pyrimidine synthesis, then bind the blood-brain barrier through alpha-4-beta-1 integrin (VLA-4) on VCAM-1 and enter the brain. Right: in the brain and spinal cord they cause demyelinating plaques; Nrf2 signalling controls the response to oxidative stress.',
      svg: o,
      hooks: { cd20: [90, 100, 90, 116], 's1pms': [214, 100, 224, 134], 'h-a4b7': [400, 260, 400, 356], nrf2: [638, 410, 638, 326], dhodh: [470, 100, 446, 124] } };
  };

  ART.mono = function () {
    var o = '';
    o += t(380, 24, 'Depression: raise synaptic serotonin and noradrenaline', 'pa-h', 'middle');
    o += s('monopre', box(40, 50, 440, 170, 'o-ner') + t(260, 72, 'Serotonin and noradrenaline terminal', 'pa-lbl', 'middle') +
      '<g class="o-ves"><circle cx="160" cy="150" r="13"/><circle cx="185" cy="115" r="13"/></g>' +
      p('mao', node(250, 130, 22, 'MAO', 'enz')) +
      p('sert', rec(300, 190, 'SERT', 'tr', true)) + p('net', rec(370, 190, 'NET', 'tr', true)) + p('dat', rec(440, 190, 'DAT', 'tr', true)) +
      p('a2auto', rec(80, 190, 'α2 auto', 'gpcr', true)), 'Monoamine presynaptic terminal');
    o += t(260, 242, 'cleft: 5-HT, NE (and dopamine)', 'pa-ts', 'middle') + arr('M300,226 L300,210') + arr('M370,226 L370,210');
    o += s('monopost', box(40, 260, 440, 170, 'o-cell') + t(260, 416, 'Postsynaptic neuron', 'pa-lbl', 'middle') +
      rec(110, 260, '5-HT1A', 'gpcr') + p('ht2', rec(220, 260, '5-HT2', 'gpcr')) + p('h1', rec(320, 260, 'H1', 'gpcr')) + p('musc', rec(410, 260, 'M1', 'gpcr')) +
      t(260, 340, 'weeks of adaptation: receptor down-regulation,', 'pa-ts', 'middle') + t(260, 356, 'neuroplasticity (BDNF)', 'pa-ts', 'middle'), 'Postsynaptic neuron');
    o += s('monoside', box(510, 50, 226, 380, 'o-horm') + t(623, 72, 'Off-target receptors', 'pa-lbl', 'middle') +
      t(523, 104, 'H1: sedation, weight gain', 'pa-ts') + t(523, 124, 'M1: dry mouth, constipation,', 'pa-ts') + t(523, 140, 'urinary retention, confusion', 'pa-ts') +
      t(523, 160, 'α1: orthostatic hypotension', 'pa-ts') + t(523, 180, 'cardiac Na⁺ channel: QRS', 'pa-ts') + t(523, 196, 'widening (TCA overdose)', 'pa-ts') +
      t(523, 230, 'Serotonin syndrome:', 'pa-ts') + t(523, 246, 'clonus, hyperthermia,', 'pa-ts') + t(523, 262, 'agitation when serotonergic', 'pa-ts') + t(523, 278, 'drugs are combined', 'pa-ts'), 'Off-target receptors and toxicity');
    return { vb: '0 0 760 450', title: 'Antidepressant targets at the monoamine synapse',
      desc: 'Top: the presynaptic terminal releases serotonin (5-HT), noradrenaline (NE) and dopamine. Reuptake transporters SERT, NET and DAT clear them from the cleft; monoamine oxidase (MAO) breaks them down inside the terminal; presynaptic alpha-2 autoreceptors reduce release. Bottom: postsynaptic 5-HT1A, 5-HT2, histamine H1 and muscarinic M1 receptors; clinical benefit follows weeks of receptor adaptation and neuroplasticity. Right: off-target histamine, muscarinic, alpha-1 and cardiac sodium-channel effects explain side effects; combining serotonergic drugs causes serotonin syndrome.',
      svg: o,
      hooks: { sert: [300, 116, 300, 176], snri: [370, 116, 370, 176], ndri: [440, 116, 440, 176], mirt: [96, 112, 84, 176], tca: [320, 380, 320, 292], maoi: [250, 196, 250, 152] } };
  };

  ART.dapath = function () {
    var o = '';
    o += t(380, 24, 'Psychosis and bipolar disorder: dopamine pathways and lithium', 'pa-h', 'middle');
    o += s('dapw', box(24, 50, 470, 400, 'o-ner') + t(259, 72, 'Dopamine pathways from the midbrain', 'pa-lbl', 'middle') +
      node(90, 260, 28, 'VTA', 'enz') + node(90, 380, 28, 'SN', 'enz') + node(90, 140, 28, 'Hyp', 'enz') +
      arr('M118,252 L300,200') + p('d2lim', rec(320, 196, 'D2', 'gpcr', true)) + t(420, 190, 'mesolimbic:', 'pa-ts', 'middle') + t(420, 206, 'psychosis (benefit)', 'pa-ts', 'middle') +
      arr('M118,268 L300,290') + rec(320, 294, '', 'gpcr') + t(420, 288, 'mesocortical:', 'pa-ts', 'middle') + t(420, 304, 'negative symptoms', 'pa-ts', 'middle') +
      arr('M118,380 L300,380') + p('d2ns', rec(320, 380, 'D2', 'gpcr', true)) + t(420, 374, 'nigrostriatal:', 'pa-ts', 'middle') + t(420, 390, 'EPS, tardive dyskinesia', 'pa-ts', 'middle') +
      arr('M118,140 L300,120') + p('d2ti', rec(320, 116, 'D2', 'gpcr', true)) + t(420, 110, 'tuberoinfundibular:', 'pa-ts', 'middle') + t(420, 126, 'prolactin rises', 'pa-ts', 'middle') +
      p('ht2a', pill(200, 430, 220, '5-HT2A blockade frees dopamine', 'mol')), 'Dopamine pathways');
    o += s('lithium', box(520, 50, 216, 400, 'o-horm') + t(628, 72, 'Lithium', 'pa-lbl', 'middle') +
      p('imp', node(628, 130, 28, 'IMPase', 'enz')) + t(628, 176, 'inositol recycling', 'pa-ts', 'middle') +
      p('gsk', node(628, 230, 28, 'GSK-3', 'enz')) + t(628, 276, 'neuroprotective signalling', 'pa-ts', 'middle') +
      box(548, 300, 160, 130, 'o-kid') + t(628, 322, 'Kidney', 'pa-ts', 'middle') + p('likid', rec(628, 370, 'ENaC (CD)', 'ch', true)) +
      t(628, 412, 'Li⁺ enters: nephrogenic DI', 'pa-ts', 'middle'), 'Lithium targets');
    return { vb: '0 0 760 470', title: 'Antipsychotic and mood stabiliser targets',
      desc: 'Left: dopamine neurons from the ventral tegmental area (VTA), substantia nigra (SN) and hypothalamus form four pathways. Blocking D2 receptors in the mesolimbic pathway treats psychosis; blocking them in the nigrostriatal pathway causes extrapyramidal symptoms and tardive dyskinesia, and in the tuberoinfundibular pathway raises prolactin. The mesocortical pathway relates to negative symptoms. Serotonin 5-HT2A blockade by second-generation drugs frees dopamine release in the striatum and cortex. Right: lithium inhibits inositol monophosphatase (IMPase) and glycogen synthase kinase-3 (GSK-3); in the kidney it enters collecting-duct cells through ENaC and causes nephrogenic diabetes insipidus.',
      svg: o,
      hooks: { fga: [230, 300, 312, 208], sga: [230, 300, 312, 208], cloz: [230, 300, 312, 208], li: [700, 100, 650, 118] } };
  };
})();

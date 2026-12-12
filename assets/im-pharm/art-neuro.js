/* IM Pharmacology Atlas: neuro scene (synapse = presynaptic α2 autoreceptor, postsynaptic GABA-A, NMDA and μ-opioid receptors,
   the reward circuit and hepatic ethanol metabolism). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.synapse = function () {
    var o = '';
    o += t(380, 24, 'Synapse: opioid, GABA, glutamate and adrenergic targets', 'pa-h', 'middle');
    o += s('presyn', box(40, 50, 400, 140, 'o-ner') + t(240, 72, 'Presynaptic terminal', 'pa-lbl', 'middle') +
      '<g class="o-ves"><circle cx="230" cy="124" r="13"/><circle cx="264" cy="142" r="13"/><circle cx="298" cy="120" r="13"/><circle cx="332" cy="142" r="13"/></g>' +
      t(282, 172, 'neurotransmitter vesicles', 'pa-ts', 'middle') + p('a2', rec(70, 190, 'α2', 'gpcr')), 'Presynaptic terminal');
    o += t(205, 222, 'cleft', 'pa-ts', 'middle');
    o += s('postsyn', box(40, 240, 400, 170, 'o-cell') +
      p('gaba', rec(150, 240, 'GABA-A', 'ch', true)) + p('nmda', rec(260, 240, 'NMDA', 'ch', true)) + p('mu', rec(370, 240, 'μ (MOR)', 'gpcr', true)) +
      t(150, 402, 'Cl⁻ in', 'pa-ts', 'middle') + t(260, 402, 'Na⁺, Ca²⁺ in', 'pa-ts', 'middle'), 'Postsynaptic neuron');
    o += s('reward', box(470, 50, 266, 180, 'o-horm') + t(603, 72, 'Reward circuit', 'pa-lbl', 'middle') +
      node(530, 140, 26, 'VTA', 'enz') + arr('M556,140 L650,140') + node(680, 140, 26, 'NAc', 'enz') + t(603, 126, 'dopamine', 'pa-ts', 'middle') +
      t(603, 196, 'opioids and alcohol raise', 'pa-ts', 'middle') + t(603, 212, 'dopamine in the NAc', 'pa-ts', 'middle'), 'Mesolimbic reward circuit');
    o += s('etoh', box(470, 250, 266, 200, 'o-liv') + t(603, 272, 'Liver: ethanol metabolism', 'pa-lbl', 'middle') +
      pill(522, 304, 72, 'ethanol', 'mol') + arr('M558,304 L584,304') + node(604, 304, 18, 'ADH', 'enz') + arr('M604,322 L604,338') +
      pill(604, 352, 108, 'acetaldehyde', 'warn') + arr('M604,365 L604,384') + p('aldh', node(604, 404, 20, 'ALDH', 'enz')) + arr('M624,404 L652,404') + t(656, 408, 'acetate', 'pa-ts'), 'Hepatic ethanol metabolism');
    return { vb: '0 0 760 470', title: 'Synapse: targets of opioid, alcohol-use and sedative drugs',
      desc: 'Left: a synapse. The presynaptic terminal carries alpha-2 adrenergic autoreceptors that reduce noradrenaline release. The postsynaptic membrane carries GABA-A chloride channels (inhibitory), NMDA glutamate channels (excitatory, sodium and calcium) and mu-opioid receptors (G-protein coupled, inhibitory). Top right: the mesolimbic reward circuit from the ventral tegmental area (VTA) to the nucleus accumbens (NAc); opioids and alcohol raise dopamine release there. Bottom right: the liver oxidises ethanol to acetaldehyde with alcohol dehydrogenase (ADH) and acetaldehyde to acetate with aldehyde dehydrogenase (ALDH).',
      svg: o,
      hooks: { a2: [110, 120, 72, 174], gaba: [150, 300, 150, 256], nmda: [260, 300, 260, 256], mu: [370, 300, 370, 256], aldh: [520, 404, 584, 404] } };
  };
})();

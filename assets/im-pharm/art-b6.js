/* IM Pharmacology Atlas: batch-6 scenes.
   arousal = ADHD and insomnia targets; gramneg = resistant gram-negative and urinary antibiotics; cdhpsc = H. pylori and C. difficile;
   prostate = BPH, overactive bladder and erectile dysfunction; hrsplanch = hepatorenal syndrome; plasmac = myeloma;
   myeloblast = AML and APL. Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, pill = H.pill, node = H.node, box = H.box;
  function head(txt) { return t(380, 24, txt, 'pa-h', 'middle'); }
  function cap(x, y, a, b) { return t(x, y, a, 'pa-ts', 'middle') + (b ? t(x, y + 16, b, 'pa-ts', 'middle') : ''); }

  ART.arousal = function () {
    var o = head('ADHD and insomnia: attention, sleep and wake signals');
    o += s('catsyn', box(24, 50, 350, 190, 'o-ner') + t(199, 72, 'Prefrontal catecholamine synapse', 'pa-lbl', 'middle') +
      p('dat', node(110, 144, 24, 'DAT', 'enz')) + p('netp', node(270, 144, 24, 'NET', 'enz')) +
      cap(199, 204, 'reuptake transporters clear', 'dopamine and noradrenaline'), 'Prefrontal catecholamine synapse');
    o += s('a2pfc', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'Prefrontal pyramidal neuron', 'pa-lbl', 'middle') +
      p('a2', rec(568, 144, 'α2A', 'gpcr')) + cap(568, 204, 'α2A activation strengthens', 'prefrontal network signalling'), 'Prefrontal pyramidal neuron');
    o += s('gabasl', box(24, 260, 350, 190, 'o-horm') + t(199, 282, 'Sleep: GABA-A receptors', 'pa-lbl', 'middle') +
      p('gabaz', rec(199, 354, 'GABA-A (α1)', 'ch')) + cap(199, 414, 'more chloride entry', 'quiets arousal circuits'), 'Sleep: GABA-A receptors');
    o += s('orexin', box(400, 260, 336, 190, 'o-ner') + t(568, 282, 'Hypothalamus: wake signals', 'pa-lbl', 'middle') +
      p('ox', rec(500, 354, 'OX1R/OX2R', 'gpcr')) + p('ht2a', rec(650, 354, '5-HT2A/H1', 'gpcr')) +
      cap(568, 414, 'orexin, serotonin and histamine', 'keep the brain awake'), 'Hypothalamus: wake signals');
    return { vb: '0 0 760 470', title: 'ADHD and insomnia drug targets',
      desc: 'Top left: in the prefrontal cortex, the dopamine transporter (DAT) and noradrenaline transporter (NET) clear catecholamines from the synapse. Top right: alpha-2A receptors on prefrontal pyramidal neurons strengthen network signalling when activated. Bottom left: GABA-A receptors containing the alpha-1 subunit let chloride in and quiet arousal circuits. Bottom right: in the hypothalamus, orexin receptors (OX1R, OX2R) and serotonin 5-HT2A and histamine H1 receptors maintain wakefulness.',
      svg: o,
      hooks: { dat: [110, 104, 110, 120], net2: [270, 104, 270, 120], a2: [568, 104, 568, 128], gabaz: [199, 308, 199, 338], ox: [500, 308, 500, 338], ht2a: [650, 308, 650, 338] } };
  };

  ART.gramneg = function () {
    var o = head('Resistant gram-negative and urinary antibiotics');
    o += s('gnbac', box(24, 50, 230, 250, 'o-gutbox') + t(139, 72, 'Gram-negative bacterium', 'pa-lbl', 'middle') +
      p('blac', node(80, 170, 24, 'β-lac', 'warn')) + p('pbp3', node(196, 170, 24, 'PBP3', 'enz')) +
      cap(139, 236, 'β-lactamases destroy β-lactams;', 'PBPs build the cell wall'), 'Gram-negative bacterium');
    o += s('ironup', box(274, 50, 230, 250, 'o-cell') + t(389, 72, 'Bacterial iron uptake', 'pa-lbl', 'middle') +
      p('fe3', rec(389, 170, 'Fe transporter', 'ch')) + cap(389, 236, 'the drug enters like', 'an iron-carrying siderophore'), 'Bacterial iron uptake');
    o += s('bladderu', box(524, 50, 212, 250, 'o-kid') + t(630, 72, 'Bladder urine', 'pa-lbl', 'middle') +
      p('nfur', node(580, 180, 22, 'Ribo', 'enz')) + p('mura', node(684, 180, 22, 'MurA', 'enz')) +
      cap(630, 236, 'high urine levels,', 'little in blood or kidney'), 'Bladder urine');
    return { vb: '0 0 760 316', title: 'Resistant gram-negative and urinary antibiotic targets',
      desc: 'Left: gram-negative bacteria make beta-lactamases that destroy beta-lactam antibiotics; penicillin-binding protein 3 (PBP3) builds the cell wall. Middle: bacterial iron transporters take up iron-carrying siderophores, a route cefiderocol uses to enter. Right: in bladder urine, nitrofurantoin damages ribosomes and other bacterial targets, and fosfomycin blocks the MurA enzyme at the first step of cell-wall synthesis; both reach high levels in urine but little in blood.',
      svg: o,
      hooks: { blac: [80, 104, 80, 146], pbp3: [196, 128, 196, 146], fe3: [389, 104, 389, 154], nfur: [596, 104, 580, 158], mura: [680, 132, 684, 158] } };
  };

  ART.cdhpsc = function () {
    var o = head('H. pylori and C. difficile');
    o += s('stomhp', box(24, 50, 330, 250, 'o-gutbox') + t(189, 72, 'Stomach: H. pylori', 'pa-lbl', 'middle') +
      p('kpump', node(96, 170, 26, 'H⁺/K⁺', 'enz')) + p('lumen hpyl', node(260, 170, 24, 'Hp', 'warn')) +
      cap(189, 236, 'acid suppression lets antibiotics', 'work against H. pylori'), 'Stomach: H. pylori');
    o += s('colcd', box(374, 50, 362, 250, 'o-gutbox') + t(555, 72, 'Colon: C. difficile', 'pa-lbl', 'middle') +
      p('rnap', node(436, 170, 24, 'RNAP', 'enz')) + p('dala wall', node(555, 170, 24, 'Wall', 'enz')) + p('tcdb', pill(674, 170, 76, 'toxin B', 'mol')) +
      cap(555, 236, 'spore-forming bacterium; toxins', 'injure the colon lining'), 'Colon: C. difficile');
    return { vb: '0 0 760 316', title: 'H. pylori and C. difficile drug targets',
      desc: 'Left: in the stomach, the parietal-cell proton pump (H+/K+ ATPase) makes acid; suppressing it lets antibiotics work against Helicobacter pylori (Hp). Right: in the colon, Clostridioides difficile needs RNA polymerase (RNAP) and its cell wall, and releases toxin B, which injures the colon lining.',
      svg: o,
      hooks: { kpump: [96, 104, 96, 144], 'h-bismuth': [260, 104, 260, 146], rnap: [436, 104, 436, 146], dala: [555, 130, 555, 146], tcdb: [674, 104, 674, 157] } };
  };

  ART.prostate = function () {
    var o = head('BPH, overactive bladder and erectile dysfunction');
    o += s('prostsm', box(24, 50, 230, 250, 'o-horm') + t(139, 72, 'Prostate', 'pa-lbl', 'middle') +
      p('a1', rec(84, 170, 'α1A', 'gpcr')) + p('srd5a', node(196, 170, 24, '5αR', 'enz')) +
      cap(139, 236, 'smooth muscle tone and', 'DHT-driven gland growth'), 'Prostate');
    o += s('detrusor', box(274, 50, 230, 250, 'o-kid') + t(389, 72, 'Bladder detrusor muscle', 'pa-lbl', 'middle') +
      p('m3b', rec(330, 170, 'M3', 'gpcr')) + p('b3', rec(450, 170, 'β3', 'gpcr')) +
      cap(389, 236, 'M3 contracts the bladder;', 'β3 relaxes it to store urine'), 'Bladder detrusor muscle');
    o += s('penis', box(524, 50, 212, 250, 'o-vwall') + t(630, 72, 'Corpus cavernosum', 'pa-lbl', 'middle') +
      p('pde5', node(630, 170, 26, 'PDE5', 'enz')) + cap(630, 236, 'PDE5 breaks down cGMP', 'and ends erection'), 'Corpus cavernosum');
    return { vb: '0 0 760 316', title: 'BPH, overactive bladder and erectile dysfunction drug targets',
      desc: 'Left: in the prostate, alpha-1A receptors set smooth-muscle tone, and 5-alpha-reductase (5αR) makes dihydrotestosterone (DHT), which drives gland growth. Middle: in the bladder detrusor muscle, M3 muscarinic receptors contract the bladder and beta-3 receptors relax it so it can store urine. Right: in the corpus cavernosum, PDE5 breaks down cGMP and ends an erection.',
      svg: o,
      hooks: { a1: [80, 104, 84, 154], srd5a: [196, 128, 196, 146], m3b: [330, 104, 330, 154], b3: [450, 128, 450, 154], pde5: [630, 104, 630, 144] } };
  };

  ART.hrsplanch = function () {
    var o = head('Hepatorenal syndrome: splanchnic vessels, volume and kidney');
    o += s('splart', box(24, 50, 230, 250, 'o-vwall') + t(139, 72, 'Splanchnic arteries', 'pa-lbl', 'middle') +
      p('v1', rec(90, 170, 'V1', 'gpcr')) + p('splanch', node(196, 170, 24, 'NO', 'enz')) +
      cap(139, 236, 'portal hypertension dilates', 'splanchnic arteries'), 'Splanchnic arteries');
    o += s('plasmavol', box(274, 50, 230, 250, 'o-vbox') + t(389, 72, 'Circulating volume', 'pa-lbl', 'middle') +
      p('alb', pill(389, 170, 90, 'albumin', 'mol')) + cap(389, 236, 'effective arterial volume', 'is low despite ascites'), 'Circulating volume');
    o += s('kidhrs', box(524, 50, 212, 250, 'o-kid') + t(630, 72, 'Kidney', 'pa-lbl', 'middle') +
      node(630, 170, 26, 'GFR', 'warn') + cap(630, 236, 'renal vessels constrict;', 'the kidney itself is intact'), 'Kidney');
    o += arr('M254,170 L274,170') + arr('M504,170 L524,170');
    return { vb: '0 0 760 316', title: 'Hepatorenal syndrome drug targets',
      desc: 'Left: in cirrhosis, portal hypertension and nitric oxide (NO) dilate the splanchnic arteries; vasopressin V1 receptors constrict them. Middle: effective arterial blood volume is low despite ascites; albumin expands it. Right: the kidney responds with intense renal vasoconstriction and the glomerular filtration rate (GFR) falls, although the kidney itself is structurally intact.',
      svg: o,
      hooks: { v1t: [90, 104, 90, 154], 'h-sst': [200, 128, 196, 146], alb: [389, 104, 389, 157] } };
  };

  ART.plasmac = function () {
    var o = head('Multiple myeloma: protein handling, cereblon and surface targets');
    o += s('plasmacell', box(24, 50, 350, 250, 'o-bone') + t(199, 72, 'Myeloma (plasma) cell', 'pa-lbl', 'middle') +
      p('psm', node(90, 176, 30, 'PSM', 'enz')) + p('crbn', node(200, 176, 24, 'CRBN', 'enz')) + p('cd38', rec(306, 176, 'CD38', 'gpcr')) +
      cap(199, 242, 'misfolded antibody overloads the cell;', 'cereblon and CD38 are drug targets'), 'Myeloma cell');
    o += s('bmniche', box(400, 50, 336, 250, 'o-cell') + t(568, 72, 'T cell meets myeloma cell', 'pa-lbl', 'middle') +
      node(480, 170, 28, 'T cell', 'enz') + arr('M508,170 L536,170') + p('tce', rec(568, 170, 'BCMA', 'gpcr')) + arr('M600,170 L628,170') + node(656, 170, 28, 'MM', 'warn') +
      cap(568, 236, 'BCMA on myeloma cells is the', 'target of T-cell engagers and CAR T'), 'T cell meets myeloma cell');
    return { vb: '0 0 760 316', title: 'Multiple myeloma drug targets',
      desc: 'Left: myeloma plasma cells make large amounts of antibody protein; the proteasome (PSM) clears misfolded protein, cereblon (CRBN) is the target of immunomodulatory drugs, and CD38 sits on the cell surface. Right: B-cell maturation antigen (BCMA) on myeloma (MM) cells is the target of T-cell engagers and CAR T cells, which bring T cells to kill them.',
      svg: o,
      hooks: { psm: [106, 104, 90, 146], crbn: [200, 134, 200, 152], cd38: [306, 104, 306, 160], tce: [568, 104, 568, 154] } };
  };

  ART.myeloblast = function () {
    var o = head('AML and APL: epigenetics, mutant enzymes, apoptosis and differentiation');
    o += s('myelobl', box(24, 50, 350, 190, 'o-bone') + t(199, 72, 'AML blast: DNA methylation', 'pa-lbl', 'middle') +
      p('dnmt', node(199, 144, 26, 'DNMT', 'enz')) + cap(199, 204, 'hypermethylation silences', 'differentiation genes'), 'AML blast: DNA methylation');
    o += s('amlmut', box(400, 50, 336, 190, 'o-cell') + t(568, 72, 'AML blast: mutant signalling', 'pa-lbl', 'middle') +
      p('flt3', rec(500, 144, 'FLT3', 'gpcr')) + p('idh', node(646, 144, 24, 'IDH1', 'warn')) +
      cap(568, 204, 'FLT3 drives growth; mutant IDH', 'makes 2-HG and blocks maturation'), 'AML blast: mutant signalling');
    o += s('amlmito', box(24, 260, 350, 190, 'o-cell') + t(199, 282, 'AML blast: mitochondria', 'pa-lbl', 'middle') +
      p('bcl2', node(199, 354, 26, 'BCL-2', 'enz')) + cap(199, 414, 'BCL-2 blocks apoptosis', 'in leukemic stem cells'), 'AML blast: mitochondria');
    o += s('aplcell', box(400, 260, 336, 190, 'o-horm') + t(568, 282, 'APL: PML-RARA fusion', 'pa-lbl', 'middle') +
      p('rara', node(510, 354, 26, 'RARA', 'enz')) + p('pml', node(630, 354, 26, 'PML', 'enz')) +
      cap(568, 414, 'the fusion protein freezes', 'cells at the promyelocyte stage'), 'APL: PML-RARA fusion');
    return { vb: '0 0 760 470', title: 'AML and APL drug targets',
      desc: 'Top left: in AML blasts, DNA methyltransferase (DNMT) hypermethylates and silences differentiation genes. Top right: mutant FLT3 receptor drives growth, and mutant IDH1 makes 2-hydroxyglutarate (2-HG), which blocks maturation. Bottom left: BCL-2 on mitochondria blocks apoptosis in leukemic stem cells. Bottom right: in acute promyelocytic leukemia (APL), the PML-RARA fusion protein, made of RARA and PML parts, freezes cells at the promyelocyte stage.',
      svg: o,
      hooks: { dnmt: [199, 104, 199, 118], flt3: [500, 104, 500, 128], idh: [646, 104, 646, 120], bcl2: [199, 308, 199, 328], rara: [510, 308, 510, 328], pml: [630, 308, 630, 328] } };
  };
})();

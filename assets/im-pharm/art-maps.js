/* IM Pharmacology Atlas: signature pathway maps (larger scenes that put every class of a dense area on one pathway).
   mapHF = heart failure neurohormonal loops; mapCoag = platelet plus coagulation cascade, fibrinolysis and reversal;
   mapDM = glucose–insulin axis; mapAir = asthma and COPD airway.
   Groups carry data-v="<view>" so the map's view tabs can dim everything outside the chosen view. Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;
  function V(v, inner) { return '<g data-v="' + v + '">' + inner + '</g>'; }

  ART.mapHF = function () {
    var o = '';
    o += t(490, 24, 'Heart failure: three harmful loops, one protective loop, and the kidney', 'pa-h', 'middle');
    o += V('raas', s('m-raas', box(20, 50, 310, 420, 'o-kid') + t(175, 72, 'Renin–angiotensin–aldosterone', 'pa-lbl', 'middle') +
      pill(120, 104, 130, 'renin (kidney)', 'mol') + arr('M120,118 L120,136') + pill(120, 150, 120, 'angiotensin I', 'mol') + arr('M120,164 L120,186') +
      p('ace', node(120, 210, 22, 'ACE', 'enz')) + arr('M120,232 L120,254') + p('ang2', pill(120, 270, 124, 'angiotensin II', 'mol')) + arr('M120,284 L120,312') +
      p('at1', rec(120, 330, '', 'gpcr') + t(134, 318, 'AT1', 'pa-ts')) + t(120, 372, 'vasoconstriction,', 'pa-ts', 'middle') + t(120, 388, 'remodelling', 'pa-ts', 'middle') +
      p('brady', arr('M142,210 L192,210') + pill(248, 210, 100, 'bradykinin', 'mol') + t(250, 184, 'ACE degrades it', 'pa-ts', 'middle')) +
      p('aldo', arr('M130,330 L196,330') + pill(250, 330, 100, 'aldosterone', 'mol')) + arr('M250,344 L250,384') +
      p('mr', rec(250, 400, '', 'nuc') + t(250, 436, 'MR: Na⁺ retention,', 'pa-ts', 'middle') + t(250, 452, 'fibrosis', 'pa-ts', 'middle')), 'Renin–angiotensin–aldosterone system'));
    o += V('heart', s('m-heart', box(350, 50, 280, 280, 'o-heart') + t(490, 72, 'Heart: sympathetic drive', 'pa-lbl', 'middle') +
      p('sns', pill(490, 104, 170, 'sympathetic nerves', 'mol') + arr('M490,118 L490,136') + pill(490, 150, 130, 'norepinephrine', 'mol') + arr('M470,164 L408,196')) +
      p('b1', rec(400, 220, 'β1', 'gpcr', true)) + p('if', rec(500, 220, 'If (SA node)', 'ch', true)) + p('nak', node(595, 220, 18, 'NKA', 'enz')) +
      pill(490, 300, 250, 'rate, contractility, renin, remodelling', 'out'), 'Heart and sympathetic nervous system'));
    o += V('np', s('m-np', box(650, 50, 310, 280, 'o-ner') + t(805, 72, 'Natriuretic peptides and cGMP', 'pa-lbl', 'middle') +
      p('np', pill(730, 104, 110, 'BNP, ANP', 'mol') + t(730, 130, 'from the stretched heart', 'pa-ts', 'middle') + arr('M730,138 L730,156') + rec(730, 172, '', 'gpcr') + t(746, 176, 'NPR-A', 'pa-ts')) +
      p('nep', arr('M786,100 L848,106') + node(880, 110, 28, 'NEP', 'enz') + t(880, 196, 'neprilysin', 'pa-ts', 'middle')) +
      p('no', pill(700, 240, 56, 'NO', 'mol')) + arr('M728,240 L776,240') + p('sgc', node(800, 240, 22, 'sGC', 'enz')) + arr('M822,240 L846,240') +
      p('np sgc', pill(880, 240, 66, 'cGMP', 'out')) + arr('M740,188 C800,200 850,214 872,226') +
      t(805, 316, 'vasodilation, natriuresis, less fibrosis', 'pa-ts', 'middle'), 'Natriuretic peptide and nitric oxide pathways'));
    o += V('kidney', s('m-kid', box(350, 350, 610, 120, 'o-gutbox') + t(655, 372, 'Kidney: sodium and water', 'pa-lbl', 'middle') +
      p('sglt2', rec(420, 410, 'SGLT2', 'tr', true)) + t(436, 414, 'PCT: glucose, Na⁺', 'pa-ts') +
      p('nkcc2', rec(620, 410, 'NKCC2', 'tr', true)) + t(636, 414, 'loop: Na⁺-K⁺-2Cl⁻', 'pa-ts') +
      pill(860, 420, 170, 'natriuresis, decongestion', 'out'), 'Kidney sodium handling'));
    o += pill(490, 520, 560, 'Unchecked: congestion, remodelling, arrhythmia and death', 'warn');
    return { vb: '0 0 980 550', title: 'Heart failure map: where guideline-directed therapy acts',
      desc: 'Left: renin converts angiotensinogen to angiotensin I; ACE makes angiotensin II and degrades bradykinin; angiotensin II acts on AT1 receptors (vasoconstriction, remodelling) and releases aldosterone, which acts on mineralocorticoid receptors (sodium retention, fibrosis). Centre: sympathetic nerves release norepinephrine onto beta-1 receptors; the funny current (If) sets sinus rate; the sodium–potassium ATPase sets intracellular sodium and calcium. Right: the stretched heart releases BNP and ANP, which act through NPR-A to make cGMP; neprilysin degrades them; nitric oxide makes cGMP through soluble guanylate cyclase. Bottom: SGLT2 in the proximal tubule and NKCC2 in the loop of Henle reabsorb sodium.',
      svg: o,
      hooks: { ace: [50, 210, 98, 210], at1: [50, 330, 112, 330], mr: [306, 400, 258, 400], arni: [880, 166, 880, 138], b1: [395, 262, 400, 236], 'if': [500, 262, 500, 236],
        nak: [595, 262, 595, 238], no: [700, 280, 700, 253], sgc: [800, 280, 800, 262], sglt2: [420, 452, 420, 426], nkcc2: [620, 452, 620, 426] } };
  };

  ART.mapCoag = function () {
    var o = '';
    o += t(490, 24, 'Clotting: the platelet plug (arterial) and the fibrin clot (venous)', 'pa-h', 'middle');
    o += V('platelet', s('m-plt', box(20, 50, 380, 400, 'o-cell') + t(210, 72, 'Platelet activation', 'pa-lbl', 'middle') +
      p('cox1', node(80, 110, 22, 'COX-1', 'enz')) + arr('M102,110 L142,110') + p('txa2', pill(180, 110, 64, 'TXA2', 'mol')) +
      p('adp', pill(80, 180, 60, 'ADP', 'mol')) + arr('M110,180 L140,180') + p('p2y12', rec(150, 180, 'P2Y12', 'gpcr', true)) +
      p('thr', pill(80, 250, 76, 'thrombin', 'mol')) + arr('M118,250 L140,250') + p('par1', rec(150, 250, 'PAR-1', 'gpcr', true)) +
      p('pde3', node(80, 330, 20, 'PDE3', 'enz') + t(106, 334, 'breaks down cAMP (brake)', 'pa-ts')) +
      '<path class="pa-arr" d="M212,112 C250,120 270,140 280,156" marker-end="url(#ipa-mk-arr)"/>' + arr('M160,184 L262,184') + '<path class="pa-arr" d="M160,248 C220,240 250,220 270,206" marker-end="url(#ipa-mk-arr)"/>' +
      node(310, 184, 34, 'active', 'anti') + arr('M310,218 L310,240') + p('gp', rec(310, 256, '', 'gpcr') + t(326, 252, 'GP IIb/IIIa', 'pa-ts')) +
      arr('M310,272 L310,346') + p('fbg', pill(310, 362, 120, 'fibrinogen bridges', 'mol')) + pill(310, 420, 110, 'platelet plug', 'out'), 'Platelet activation'));
    o += V('cascade', s('m-casc', box(420, 50, 540, 400, 'o-gutbox') + t(690, 72, 'Coagulation cascade', 'pa-lbl', 'middle') +
      box(440, 86, 150, 124, 'o-liv') + t(515, 104, 'Liver', 'pa-ts', 'middle') + p('vkor vkdf', node(515, 138, 22, 'VKOR', 'enz') + t(515, 178, 'γ-carboxylates\nII, VII, IX, X', 'pa-ts', 'middle')) +
      pill(680, 104, 96, 'TF–VIIa', 'mol') + pill(860, 104, 96, 'IXa–VIIIa', 'mol') + arr('M700,118 L748,150') + arr('M840,118 L776,150') +
      p('xa', node(760, 170, 26, 'Xa', 'enz')) + arr('M760,196 L760,234') + p('iia', node(760, 260, 26, 'IIa', 'enz')) + t(740, 302, 'thrombin', 'pa-ts', 'end') +
      arr('M760,286 L760,326') + p('fibrin', pill(760, 340, 110, 'fibrin clot', 'out')) +
      p('at', node(600, 260, 24, 'AT', 'anti') + t(600, 300, 'antithrombin', 'pa-ts', 'middle')) + p('at-xa', inh('M620,246 L736,180')) + p('at-iia', inh('M624,260 L732,260')), 'Coagulation cascade'));
    o += V('lysis', s('m-lys', p('plasmin', node(890, 340, 22, 'plasmin', 'enz') + inh('M868,340 L818,340')) + p('plg', arr('M890,384 L890,364') + pill(890, 400, 100, 'plasminogen', 'mol')) +
      t(890, 432, 'fibrinolysis', 'pa-ts', 'middle'), 'Fibrinolysis'));
    o += t(490, 486, 'Thrombin also activates platelets through PAR-1: the two systems amplify each other.', 'pa-ts', 'middle');
    return { vb: '0 0 980 500', title: 'Coagulation and platelet map: where every antithrombotic acts',
      desc: 'Left: platelets are activated by thromboxane A2 (made by COX-1), ADP on P2Y12 receptors and thrombin on PAR-1 receptors, and held back by cAMP, which PDE3 breaks down. Active platelets expose GP IIb/IIIa, which binds fibrinogen bridges to form the platelet plug. Right: the liver gamma-carboxylates factors II, VII, IX and X using vitamin K epoxide reductase (VKOR). Tissue factor–VIIa and IXa–VIIIa activate factor X; Xa converts prothrombin to thrombin (IIa), which turns fibrinogen into fibrin. Antithrombin inhibits Xa and IIa. Plasmin, made from plasminogen, dissolves fibrin.',
      svg: o,
      hooks: { cox1: [80, 146, 80, 132], p2y12: [150, 216, 150, 196], par1: [150, 286, 150, 266], pde3: [80, 372, 80, 350], gp: [226, 316, 302, 262],
        vkor: [515, 236, 515, 210], at: [600, 334, 600, 284], atx: [482, 262, 576, 260], xa: [880, 170, 786, 170], iia: [880, 260, 786, 260],
        tpa: [740, 404, 838, 400], txa: [890, 300, 890, 318],
        prot: [482, 262, 576, 260], pcc: [515, 236, 515, 210], idaru: [880, 260, 786, 260], andex: [880, 170, 786, 170] } };
  };

  ART.mapDM = function () {
    var o = '';
    o += t(490, 24, 'Type 2 diabetes: the glucose–insulin axis', 'pa-h', 'middle');
    o += V('panc', s('m-panc', box(20, 50, 290, 200, 'o-horm') + t(165, 72, 'Pancreatic islet', 'pa-lbl', 'middle') +
      p('katp', rec(80, 130, 'KATP', 'ch', true)) + p('glp1r', rec(200, 130, 'GLP-1R', 'gpcr', true)) +
      p('ins', pill(140, 222, 130, 'insulin release', 'out')) + t(276, 112, 'α-cell:', 'pa-ts', 'middle') + t(276, 128, 'glucagon ↓', 'pa-ts', 'middle'), 'Pancreatic islet'));
    o += V('panc', s('m-gut', box(340, 50, 300, 170, 'o-gutbox') + t(490, 72, 'Gut after a meal', 'pa-lbl', 'middle') +
      p('glp1', pill(420, 110, 96, 'GLP-1, GIP', 'mol')) + p('dpp4', node(560, 170, 22, 'DPP-4', 'enz') + inh('M540,160 L456,122')) + t(420, 144, 'incretins', 'pa-ts', 'middle'), 'Gut incretins'));
    o += p('glp1', arr('M372,116 L314,140'));
    o += V('brain', s('m-brain', box(670, 50, 290, 170, 'o-ner') + t(815, 72, 'Brain', 'pa-lbl', 'middle') +
      p('glp1b', rec(740, 130, 'GLP-1R', 'gpcr', true)) + t(760, 134, 'satiety ↑, intake ↓,', 'pa-ts') + t(760, 150, 'gastric emptying ↓', 'pa-ts'), 'Brain appetite centres'));
    o += p('glp1b', arr('M468,100 C560,86 640,92 728,120'));
    o += s('m-glu', node(490, 310, 46, 'glucose', 'big') + t(490, 372, 'plasma glucose', 'pa-ts', 'middle'), 'Plasma glucose');
    o += V('liver', s('m-liv', box(20, 290, 290, 180, 'o-liv') + t(165, 312, 'Liver', 'pa-lbl', 'middle') +
      p('hgo', pill(150, 380, 160, 'glucose output', 'mol')) + t(150, 352, 'gluconeogenesis, glycogenolysis', 'pa-ts', 'middle'), 'Liver'));
    o += V('liver', s('m-mus', box(670, 290, 290, 180, 'o-cell') + t(815, 312, 'Muscle and fat', 'pa-lbl', 'middle') +
      p('insr', rec(740, 380, 'INSR', 'tr', true)) + p('ppar', rec(850, 380, 'PPARγ', 'nuc', true)) + t(815, 452, 'GLUT4 glucose uptake', 'pa-ts', 'middle'), 'Muscle and adipose tissue'));
    o += V('kidney', s('m-kid', box(340, 410, 300, 120, 'o-kid') + t(490, 432, 'Kidney', 'pa-lbl', 'middle') +
      p('sglt2', rec(420, 470, 'SGLT2', 'tr', true)) + t(436, 474, 'reabsorbs filtered', 'pa-ts') + t(436, 490, 'glucose and Na⁺', 'pa-ts'), 'Kidney proximal tubule'));
    o += arr('M232,380 L446,326') + arr('M536,320 L716,392') + arr('M478,356 L478,404') + arr('M502,404 L502,358');
    o += p('ins', '<path class="pa-arr" d="M96,236 C40,270 40,350 68,378" marker-end="url(#ipa-mk-bar)"/>' + '<path class="pa-arr" d="M206,222 C420,200 640,250 720,378" marker-end="url(#ipa-mk-arr)"/>');
    return { vb: '0 0 980 550', title: 'Type 2 diabetes map: every class on the glucose–insulin axis',
      desc: 'Top: after a meal the gut releases the incretins GLP-1 and GIP, which DPP-4 breaks down within minutes. In the islet, closing KATP channels and GLP-1 receptor signalling release insulin, and GLP-1 lowers glucagon from alpha cells; in the brain GLP-1 increases satiety and slows gastric emptying. Centre: plasma glucose. The liver adds glucose by gluconeogenesis and glycogenolysis, which insulin suppresses. Muscle and fat take glucose up through insulin receptors and GLUT4; PPAR-gamma sets insulin sensitivity. The kidney filters glucose and reabsorbs it through SGLT2.',
      svg: o,
      hooks: { katp: [80, 174, 80, 146], glp1: [200, 174, 200, 146], dpp4: [600, 200, 578, 182], tirz: [740, 182, 740, 146], liv: [150, 430, 150, 393],
        insr: [740, 426, 740, 396], ppar: [850, 426, 850, 396], sglt2: [420, 512, 420, 486] } };
  };

  ART.mapAir = function () {
    var o = '';
    o += t(490, 24, 'Asthma and COPD: airway tone and airway inflammation', 'pa-h', 'middle');
    o += V('tone', s('m-asm', box(20, 50, 420, 270, 'o-cell') + t(230, 72, 'Airway smooth muscle', 'pa-lbl', 'middle') +
      p('b2', pill(100, 104, 100, 'epinephrine', 'mol') + arr('M100,118 L100,130')) + p('m3', pill(220, 104, 96, 'vagus: ACh', 'mol') + arr('M220,118 L220,130')) + p('cyslt', pill(340, 104, 104, 'leukotrienes', 'mol') + arr('M340,118 L340,130')) +
      p('b2', rec(100, 150, '', 'gpcr') + t(114, 154, 'β2', 'pa-rec-t')) + p('m3', rec(220, 150, '', 'gpcr') + t(234, 154, 'M3', 'pa-rec-t')) + p('cyslt', rec(340, 150, '', 'gpcr') + t(354, 154, 'CysLT1', 'pa-rec-t')) +
      p('asm', pill(230, 290, 330, 'relax (β2) or constrict (M3, CysLT1, H1)', 'out')), 'Airway smooth muscle'));
    o += V('infl', s('m-cells', box(20, 340, 420, 190, 'o-gutbox') + t(230, 362, 'Inflammatory cells', 'pa-lbl', 'middle') +
      p('gr', rec(100, 420, 'GR', 'nuc', true)) + p('pde4', node(220, 420, 18, 'PDE4', 'enz') + t(220, 392, 'neutrophil', 'pa-ts', 'middle')) +
      p('eos', node(340, 420, 22, 'Eos', 'anti') + t(340, 392, 'eosinophil', 'pa-ts', 'middle')), 'Inflammatory cells in the airway wall'));
    o += V('infl', s('m-t2', box(470, 50, 490, 480, 'o-ner') + t(715, 72, 'Type 2 inflammation', 'pa-lbl', 'middle') +
      pill(580, 104, 170, 'allergen, virus, smoke', 'warn') + arr('M580,118 L580,146') +
      p('tslp', pill(580, 160, 170, 'epithelium: TSLP, IL-33', 'mol')) + arr('M620,174 L688,222') + node(710, 244, 32, 'Th2/ILC2', 'enz') +
      arr('M686,264 L604,316') + p('il5', pill(580, 330, 64, 'IL-5', 'mol')) + arr('M580,344 L580,394') + p('eos', node(580, 420, 24, 'Eos', 'anti')) +
      arr('M738,262 L808,306') + p('il4', pill(830, 320, 110, 'IL-4, IL-13', 'mol')) + t(830, 296, 'mucus, FeNO', 'pa-ts', 'middle') + arr('M830,334 L830,402') + node(830, 428, 26, 'B cell', 'enz') +
      arr('M830,454 L830,476') + p('ige', pill(830, 492, 60, 'IgE', 'mol') + arr('M800,492 L670,492') + node(646, 492, 22, 'Mast', 'enz')) +
      t(540, 470, 'mast cell: leukotrienes,', 'pa-ts', 'middle') + t(540, 486, 'histamine', 'pa-ts', 'middle'), 'Type 2 inflammatory cascade'));
    return { vb: '0 0 980 550', title: 'Airway map: inhalers, oral add-ons and biologics',
      desc: 'Left top: airway smooth muscle relaxes through beta-2 receptors and constricts through M3 receptors (vagal acetylcholine) and CysLT1 receptors (leukotrienes). Left bottom: inflammatory cells: glucocorticoid receptors switch off inflammatory genes; PDE4 drives neutrophilic inflammation; eosinophils. Right: the type 2 cascade. Allergens, viruses and smoke make the epithelium release TSLP and IL-33, which activate Th2 cells and ILC2s. IL-5 drives eosinophils; IL-4 and IL-13 drive mucus, FeNO and B-cell IgE; IgE arms mast cells, which release leukotrienes and histamine.',
      svg: o,
      hooks: { b2: [100, 200, 100, 166], m3: [220, 200, 220, 166], cyslt: [340, 200, 340, 166], gr: [100, 474, 100, 436], pde4: [220, 474, 220, 438],
        tslp: [770, 200, 640, 172], il5: [660, 330, 612, 330], il4r: [830, 366, 830, 333], ige: [730, 456, 812, 484] } };
  };
})();

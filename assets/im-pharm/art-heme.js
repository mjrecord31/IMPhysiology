/* IM Pharmacology Atlas: haematology scenes (coag = coagulation cascade with antithrombin and the liver vitamin K cycle). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, node = H.node, pill = H.pill, arr = H.arr, inh = H.inh, box = H.box;

  ART.coag = function () {
    var o = '';
    o += t(380, 24, 'Coagulation: factor Xa and thrombin are the two choke points', 'pa-h', 'middle');
    /* liver and the vitamin K cycle */
    o += s('liver', box(18, 48, 210, 168, 'o-liv') + t(123, 70, 'Liver (hepatocyte)', 'pa-lbl', 'middle') +
      p('vkor', node(70, 132, 26, 'VKORC1', 'enz')) +
      pill(166, 106, 90, 'vit K (red.)', 'mol') + pill(166, 160, 90, 'vit K epoxide', 'mol') +
      '<path class="pa-arr" d="M166,120 L166,146" marker-end="url(#ipa-mk-arr)"/>' + arr('M124,160 C104,160 94,150 90,148') + arr('M90,114 C96,108 108,106 120,106') +
      t(123, 196, 'γ-carboxylates II, VII, IX, X\n(and proteins C, S)', 'pa-ts', 'middle'), 'Liver: vitamin K cycle');
    o += p('vkdf', arr('M228,140 C250,140 262,168 276,180', 'vk') + t(236, 128, 'II VII IX X', 'pa-ts'));
    /* injured vessel wall with tissue factor */
    o += s('endo', '<path class="o-vwall" d="M18,404 L742,404 L742,426 L18,426 Z"/><path class="o-injury" d="M250,404 l20,-8 l20,8 l20,-8 l20,8"/>' +
      t(300, 442, 'Injured endothelium exposes tissue factor (TF)', 'pa-ts', 'middle'), 'Vessel wall: tissue factor');
    /* initiation */
    o += p('tf', pill(262, 370, 96, 'TF : VIIa', 'fac')) + arr('M292,357 L328,320');
    /* amplification: tenase */
    o += p('ixa', pill(300, 196, 96, 'IXa : VIIIa', 'fac')) + arr('M300,210 C300,240 312,262 330,272');
    o += t(196, 226, 'intrinsic\ntenase', 'pa-ts');
    /* factor Xa */
    o += p('xa', node(352, 296, 30, 'Xa : Va', 'enz big'));
    o += t(318, 342, 'prothrombinase', 'pa-ts', 'end');
    o += pill(350, 220, 56, 'X', 'mol') + arr('M350,234 L350,262');
    /* prothrombin to thrombin */
    o += pill(470, 230, 110, 'prothrombin (II)', 'mol') + arr('M384,290 C430,284 450,262 464,246');
    o += p('iia', node(520, 300, 32, 'Thrombin', 'enz big'));
    o += arr('M478,244 C490,262 500,270 506,276');
    /* fibrin */
    o += pill(620, 210, 104, 'fibrinogen', 'mol') + arr('M548,288 C580,270 604,240 614,226');
    o += s('clot', p('fibrin', '<path class="o-fibrin" d="M600,320 l120,24 M604,348 l114,-30 M630,310 l40,64 M690,312 l-30,60"/><g class="o-rbc"><ellipse cx="640" cy="338" rx="10" ry="6"/><ellipse cx="690" cy="350" rx="10" ry="6"/></g>') +
      t(680, 302, 'fibrin clot', 'pa-ts', 'middle'), 'Fibrin clot');
    o += arr('M552,306 C574,318 588,326 598,330', 'iia');
    /* thrombin feedback and platelets */
    o += p('feedback', '<path class="pa-arr dash" d="M498,276 C470,170 400,150 352,180" marker-end="url(#ipa-mk-arr)"/>' + t(420, 150, 'feedback: activates V, VIII, XI', 'pa-ts'));
    o += s('platelet', p('plt par', '<ellipse class="o-plt" cx="548" cy="402" rx="36" ry="12"/>') + t(592, 390, 'platelets (PAR-1)', 'pa-ts'), 'Platelet: thrombin receptor');
    o += arr('M520,330 L536,388', 'iia');
    /* antithrombin */
    o += s('at', p('at', node(150, 300, 30, 'AT', 'anti')) + t(150, 348, 'antithrombin', 'pa-ts', 'middle'), 'Antithrombin');
    o += p('at-xa', inh('M182,294 L318,294', 'at'));
    o += p('at-iia', inh('M150,352 L150,392 L490,392 L490,336', 'at'));
    return { vb: '0 0 760 450', title: 'Coagulation: targets of the anticoagulants',
      desc: 'The liver makes vitamin K-dependent factors II, VII, IX and X through the VKORC1 vitamin K cycle. On the injured vessel wall, tissue factor with factor VIIa starts the cascade; IXa with VIIIa amplifies it; factor Xa with Va (prothrombinase) converts prothrombin to thrombin; thrombin turns fibrinogen into fibrin, activates platelets through PAR-1 and feeds back on V, VIII and XI. Antithrombin inhibits Xa and thrombin.',
      svg: o,
      hooks: { vkor: [70, 236, 70, 158], xa: [420, 352, 366, 320], iia: [560, 250, 536, 274], at: [80, 300, 120, 300], atx: [250, 262, 250, 292] } };
  };

  /* platelet: three activating loops (TXA2, ADP-P2Y12, thrombin-PAR-1), cAMP brake (PDE3), final common receptor GP IIb/IIIa */
  ART.platelet = function () {
    var o = '', rec = H.rec, ion = H.ion;
    o += t(380, 24, 'Platelet activation: three amplifying loops, one final common receptor', 'pa-h', 'middle');
    /* vessel wall */
    o += s('endo', '<path class="o-vwall" d="M18,414 L742,414 L742,436 L18,436 Z"/><path class="o-injury" d="M230,414 l20,-8 l20,8 l20,-8 l20,8 l20,-8 l20,8"/>' +
      t(380, 454, 'Injured vessel wall exposes collagen and von Willebrand factor', 'pa-ts', 'middle'), 'Vessel wall: collagen and von Willebrand factor');
    /* the platelet */
    o += s('platelet', box(200, 70, 360, 300, 'o-plt', 60) + t(290, 104, 'Activated platelet', 'pa-lbl', 'middle') +
      p('cox1', pill(290, 140, 120, 'arachidonic acid', 'mol') + '<path class="pa-arr" d="M290,154 L290,174" marker-end="url(#ipa-mk-arr)"/>' + node(290, 200, 24, 'COX-1', 'enz')) +
      p('txa2', '<path class="pa-arr" d="M290,224 L290,244" marker-end="url(#ipa-mk-arr)"/>' + pill(290, 262, 70, 'TXA₂', 'mol') + arr('M254,262 L218,262') + rec(200, 262, '', 'gpcr') + t(212, 300, 'TP receptor', 'pa-ts')) +
      p('pde3 camp', node(400, 214, 24, 'PDE3', 'enz') + t(400, 256, 'breaks down cAMP,\nthe platelet brake', 'pa-ts', 'middle')) +
      p('gpib', rec(330, 370, '', 'tr') + t(346, 400, 'GPIb, GPVI', 'pa-ts')) + arr('M330,412 L330,388'), 'Platelet');
    /* membrane receptors and their agonists */
    o += p('p2y12 adp', rec(410, 70, '', 'gpcr') + pill(330, 40, 60, 'ADP', 'mol') + arr('M360,44 L398,60') + t(410, 112, 'P2Y12', 'pa-ts', 'middle'));
    o += p('par1 thr', rec(500, 70, '', 'gpcr') + pill(596, 40, 84, 'thrombin', 'mol') + arr('M556,44 L512,60') + t(500, 112, 'PAR-1', 'pa-ts', 'middle'));
    o += p('act', '<path class="pa-arr dash" d="M440,232 C490,240 520,238 544,232" marker-end="url(#ipa-mk-arr)"/>' + t(500, 210, 'loops converge', 'pa-ts', 'middle'));
    /* GP IIb/IIIa and the fibrinogen bridge to a neighbouring platelet */
    o += p('gp fbg', rec(560, 228, '', 'tr') + '<path class="o-fibrin" d="M568,228 L652,228"/>' + t(610, 214, 'fibrinogen', 'pa-ts', 'middle'));
    o += s('aggregate', '<ellipse class="o-plt" cx="704" cy="228" rx="46" ry="70"/>' + rec(660, 228, '', 'tr') + t(704, 324, 'neighbouring\nplatelet', 'pa-ts', 'middle'), 'Platelet aggregate');
    return { vb: '0 0 760 466', title: 'Platelet: targets of the antiplatelet drugs',
      desc: 'Inside the platelet, cyclooxygenase-1 turns arachidonic acid into thromboxane A2, which acts on TP receptors of the same and neighbouring platelets. ADP acts on the P2Y12 receptor and thrombin on the PAR-1 receptor at the surface. Phosphodiesterase 3 breaks down cAMP, which normally keeps the platelet at rest. All these signals switch on the glycoprotein IIb/IIIa receptor, which binds fibrinogen and bridges to a neighbouring platelet. GPIb and GPVI attach the platelet to von Willebrand factor and collagen at the injured vessel wall.',
      svg: o,
      hooks: { cox1: [110, 200, 266, 200], p2y12: [410, 140, 410, 86], par1: [500, 160, 500, 86], pde3: [400, 330, 400, 274], gp: [600, 352, 566, 246] } };
  };

  /* fibrinolysis (top) and anticoagulant reversal (bottom) */
  ART.lysis = function () {
    var o = '', rows = [
      ['rev-hep', 320, 'Heparin (UFH, LMWH)', 'binds heparin: UFH fully, LMWH partly'],
      ['rev-warf', 360, 'Warfarin (low II, VII, IX, X)', 'PCC now; vitamin K restores synthesis'],
      ['rev-dabi', 400, 'Dabigatran', 'antibody fragment binds dabigatran'],
      ['rev-xa', 440, 'Apixaban, rivaroxaban, edoxaban', 'decoy Xa binds the drug (or 4F-PCC)']];
    o += t(380, 22, 'Fibrinolysis, and how each anticoagulant is reversed', 'pa-h', 'middle');
    o += s('endo', '<path class="o-vwall" d="M18,230 L742,230 L742,244 L18,244 Z"/>' + t(18, 262, 'Endothelium releases tPA and PAI-1', 'pa-ts'), 'Endothelium');
    o += p('tpa', pill(120, 140, 80, 'tPA', 'fac') + arr('M120,228 L120,156'));
    o += p('pai', pill(250, 190, 74, 'PAI-1', 'anti') + inh('M216,182 L162,150'));
    o += p('plg', pill(280, 90, 116, 'plasminogen', 'mol'));
    o += p('plasmin', arr('M338,90 L406,90') + node(438, 90, 30, 'plasmin', 'enz big'));
    o += p('tpa', '<path class="pa-arr" d="M162,136 C250,132 352,122 370,96" marker-end="url(#ipa-mk-arr)"/>' + t(304, 140, 'activates (on fibrin)', 'pa-ts', 'middle'));
    o += p('a2ap', pill(440, 190, 120, 'α2-antiplasmin', 'anti') + inh('M440,176 L440,124'));
    o += s('clot', p('fibrin', '<path class="o-fibrin" d="M540,70 l100,20 M546,100 l94,-28 M566,62 l34,60 M616,62 l-24,62"/><g class="o-rbc"><ellipse cx="580" cy="88" rx="9" ry="5"/><ellipse cx="622" cy="98" rx="9" ry="5"/></g>') +
      t(590, 146, 'fibrin clot', 'pa-ts', 'middle'), 'Fibrin clot');
    o += p('plasmin', arr('M470,90 L532,88'));
    o += p('fdp', pill(680, 190, 120, 'FDPs, D-dimer', 'out') + arr('M626,124 L668,174'));
    o += t(380, 292, 'Reversal: match the antidote to the drug', 'pa-lbl', 'middle');
    rows.forEach(function (r) { o += p(r[0], pill(150, r[1], 220, r[2], 'mol') + t(500, r[1] + 4, r[3], 'pa-ts')); });
    return { vb: '0 0 760 466', title: 'Fibrinolysis and anticoagulant reversal',
      desc: 'Top: endothelium releases tissue plasminogen activator, which converts plasminogen to plasmin on the fibrin surface; plasmin cleaves fibrin into degradation products including D-dimer. PAI-1 inhibits tPA and alpha-2-antiplasmin inhibits plasmin. Bottom: reversal agents matched to each anticoagulant: protamine for heparin, vitamin K plus four-factor prothrombin complex concentrate for warfarin, idarucizumab for dabigatran, and andexanet alfa or 4F-PCC for factor Xa inhibitors.',
      svg: o,
      hooks: { tpa: [110, 92, 120, 126], txa: [200, 50, 246, 77], prot: [432, 320, 262, 320], pcc: [432, 360, 262, 360], idaru: [432, 400, 262, 400], andex: [432, 440, 262, 440] } };
  };
})();

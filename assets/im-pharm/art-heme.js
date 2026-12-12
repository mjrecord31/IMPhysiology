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
})();

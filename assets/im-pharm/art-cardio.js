/* IM Pharmacology Atlas: cardiovascular scenes (bp = hypertension, hf = HFrEF neurohormonal map). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, node = H.node, pill = H.pill, arr = H.arr, inh = H.inh, box = H.box;

  /* ===================================================================== blood pressure = CO x SVR */
  ART.bp = function () {
    var o = '';
    o += t(380, 26, 'Blood pressure = cardiac output × systemic vascular resistance', 'pa-h', 'middle');
    /* heart (cardiac output) */
    o += s('heart', p('heart cardiac b1',
      '<path class="o-heart" d="M110,92 C96,74 66,80 68,106 C70,132 98,154 114,170 C132,150 156,128 152,104 C148,80 122,76 110,92 Z"/>' +
      rec(118, 124, '', 'b1')) +
      p('ndhp-heart', '<circle class="o-node" cx="96" cy="112" r="6"/>' + t(70, 198, 'SA/AV node L-type Ca²⁺', 'pa-ts')), 'Heart: cardiac output');
    o += t(110, 66, 'Heart (CO)', 'pa-lbl', 'middle');
    o += t(140, 140, 'β1', 'pa-ts');
    /* arteriole and smooth muscle cell */
    o += s('arteriole', p('arteriole vsmc',
      '<path class="o-vwall" d="M250,74 L520,74 L520,96 L250,96 Z M250,154 L520,154 L520,176 L250,176 Z"/><rect class="o-lumen" x="250" y="96" width="270" height="58"/>' +
      '<g class="o-rbc"><ellipse cx="300" cy="125" rx="10" ry="6"/><ellipse cx="372" cy="118" rx="10" ry="6"/><ellipse cx="450" cy="130" rx="10" ry="6"/></g>'), 'Arteriole: resistance');
    o += t(385, 66, 'Arteriole wall (SVR)', 'pa-lbl', 'middle');
    o += s('vsmc', p('vsmc', box(262, 192, 246, 64, 'o-cell')) +
      p('ltcc', rec(300, 192, 'L-type Ca²⁺', 'ch')) + p('a1', rec(386, 192, 'α1', 'gpcr')) + p('at1 at1-v', rec(450, 192, 'AT1', 'gpcr')) +
      p('direct', '<circle class="o-target" cx="485" cy="236" r="9"/>') +
      t(385, 244, 'Ca²⁺ → contraction', 'pa-ts', 'middle'), 'Vascular smooth muscle cell');
    /* RAAS chain along the bottom */
    o += s('liver', box(24, 338, 120, 44, 'o-liv') + t(84, 356, 'Liver', 'pa-ts', 'middle') + t(84, 372, 'angiotensinogen', 'pa-ts', 'middle'), 'Liver: angiotensinogen');
    o += s('jga', p('renin', node(200, 360, 24, 'Renin', 'enz')) + t(200, 400, 'JG cells', 'pa-ts', 'middle'), 'Juxtaglomerular cells: renin');
    o += arr('M146,360 L174,360') + pill(270, 360, 70, 'Ang I', 'mol') + arr('M226,360 L234,360');
    o += s('lungs', p('ace', node(352, 360, 24, 'ACE', 'enz')) + t(352, 448, 'lung endothelium', 'pa-ts', 'middle'), 'Lung endothelium: ACE');
    o += arr('M306,360 L326,360') + p('ang2', pill(440, 360, 72, 'Ang II', 'mol')) + arr('M378,360 L402,360');
    o += p('brady', pill(200, 440, 116, 'bradykinin ↑', 'warn') + '<path class="pa-arr dash" d="M334,378 L262,426"/>');
    o += t(24, 470, 'ACE also breaks down bradykinin: cough and angioedema with ACE inhibitors', 'pa-ts');
    o += arr('M440,344 L450,232', 'ang2');
    o += s('adrenal', p('aldo', box(500, 338, 108, 44, 'o-adr') + t(554, 356, 'Adrenal', 'pa-ts', 'middle') + t(554, 372, 'aldosterone', 'pa-ts', 'middle')), 'Adrenal cortex: aldosterone');
    o += arr('M478,360 L496,360');
    /* kidney distal nephron */
    o += s('dct', p('ncc', box(560, 92, 180, 60, 'o-tub') + rec(604, 122, 'NCC', 'tr') + t(680, 116, 'Distal', 'pa-ts', 'middle') + t(680, 132, 'tubule', 'pa-ts', 'middle')), 'Distal convoluted tubule: NCC');
    o += s('cd', p('mr enac', box(560, 186, 180, 70, 'o-tub') + rec(604, 220, 'ENaC', 'tr') + rec(676, 220, 'MR', 'nuc')) + t(650, 274, 'Collecting duct', 'pa-ts', 'middle'), 'Collecting duct: ENaC and mineralocorticoid receptor');
    o += arr('M608,350 C640,330 660,290 670,258', 'aldo');
    o += t(650, 78, 'Kidney (volume)', 'pa-lbl', 'middle');
    o += pill(672, 420, 150, 'Na⁺, water retained', 'out');
    o += '<path class="pa-arr dash" d="M650,282 L660,406"/>';
    return { vb: '0 0 760 480', title: 'Hypertension: where each class lowers blood pressure',
      desc: 'Heart with beta-1 receptors and nodal L-type calcium channels; an arteriole and its smooth muscle cell with L-type calcium channels, alpha-1 and AT1 receptors; the renin–angiotensin–aldosterone chain from liver angiotensinogen through renin, ACE in the lung and angiotensin II to the adrenal; and the distal nephron with NCC, ENaC and the mineralocorticoid receptor.',
      svg: o,
      hooks: { ace: [352, 412, 352, 386], at1: [500, 284, 452, 210], ltcc: [228, 284, 298, 210], ndhp: [70, 240, 96, 118], ncc: [650, 172, 606, 124], mr: [716, 290, 678, 232],
        enac: [580, 290, 604, 236], a1: [362, 284, 388, 210], direct: [596, 308, 490, 240], b1: [190, 120, 124, 124] } };
  };

  /* ===================================================================== HFrEF: neurohormonal and haemodynamic targets */
  ART.hf = function () {
    var o = '';
    o += t(380, 24, 'HFrEF: block the harmful loops, boost the helpful one, unload the volume', 'pa-h', 'middle');
    /* central failing heart */
    o += s('heart', p('heart',
      '<path class="o-heart big" d="M380,150 C360,122 316,128 318,166 C320,202 354,230 380,254 C406,230 440,202 442,166 C444,128 400,122 380,150 Z"/>' +
      '<path class="o-lv" d="M392,168 C414,172 420,204 396,230 C382,214 376,186 392,168 Z"/>') +
      t(380, 274, 'Dilated LV, low EF', 'pa-ts', 'middle'), 'Failing heart');
    /* SA node If */
    o += s('sanode', p('if', '<circle class="o-node" cx="352" cy="152" r="8"/>') + t(352, 126, 'SA node (If)', 'pa-ts', 'middle'), 'Sinoatrial node: funny current');
    /* SNS -> beta1 */
    o += s('sns', p('sns', box(24, 50, 150, 52, 'o-ner') + t(99, 72, 'Sympathetic', 'pa-ts', 'middle') + t(99, 88, 'nerves (NE)', 'pa-ts', 'middle')), 'Sympathetic nervous system');
    o += p('b1', rec(322, 198, 'β1', 'gpcr', true) + arr('M174,80 C240,90 290,150 312,186', 'sns'));
    o += t(24, 124, 'Tachycardia, myocyte\ntoxicity, arrhythmia', 'pa-ts warn');
    /* myocyte Na/K ATPase */
    o += s('myocyte', p('nak', box(470, 172, 130, 60, 'o-cell') + rec(492, 202, '', 'tr')) + t(554, 198, 'Na⁺/K⁺-ATPase', 'pa-ts', 'middle') + t(554, 216, 'myocyte', 'pa-ts', 'middle'), 'Cardiac myocyte: sodium–potassium ATPase');
    /* natriuretic peptides and neprilysin */
    o += s('np', p('np', box(586, 46, 154, 68, 'o-horm') + t(663, 66, 'BNP, ANP', 'pa-ts', 'middle') + t(663, 82, 'from stretched heart', 'pa-ts', 'middle') + t(663, 100, 'vasodilation, natriuresis', 'pa-ts good', 'middle')), 'Natriuretic peptides');
    o += arr('M442,150 C500,110 540,88 584,80');
    o += p('nep', node(690, 152, 20, 'NEP', 'enz')) + inh('M690,132 L690,118', 'nep');
    o += t(690, 190, 'neprilysin breaks\ndown the peptides', 'pa-ts', 'middle');
    /* RAAS */
    o += s('raas', p('raas', box(24, 318, 150, 52, 'o-adr') + t(99, 340, 'Renin → Ang I', 'pa-ts', 'middle') + t(99, 356, '(kidney, liver)', 'pa-ts', 'middle')), 'Renin–angiotensin system');
    o += p('ace', node(212, 344, 20, 'ACE', 'enz')) + arr('M174,344 L190,344');
    o += p('ang2', pill(282, 344, 70, 'Ang II', 'mol')) + arr('M232,344 L246,344');
    o += p('at1', rec(336, 326, 'AT1', 'gpcr', true)) + arr('M318,340 L326,334', 'ang2');
    o += p('aldo', pill(282, 404, 96, 'aldosterone', 'mol')) + arr('M282,358 L282,390', 'ang2');
    o += p('mr', rec(360, 414, 'MR', 'nuc', true)) + arr('M330,404 L350,408', 'aldo');
    o += t(24, 398, 'Vasoconstriction,\nNa⁺ retention, fibrosis', 'pa-ts warn');
    /* kidney: SGLT2 and NKCC2 */
    o += s('kidney', box(470, 330, 124, 96, 'o-tub') + t(532, 416, 'Kidney', 'pa-ts', 'middle') + p('sglt2', rec(500, 370, 'SGLT2', 'tr')) + p('nkcc2', rec(564, 370, 'NKCC2', 'tr')), 'Kidney tubule');
    /* NO - sGC - cGMP */
    o += s('vsmc', p('sgc', box(620, 330, 120, 70, 'o-cell') + node(648, 364, 18, 'sGC', 'enz') + t(704, 360, 'cGMP ↑', 'pa-ts', 'middle') + t(704, 376, 'relaxation', 'pa-ts', 'middle')) +
      t(680, 418, 'vascular smooth muscle', 'pa-ts', 'middle') + p('no', pill(648, 450, 50, 'NO', 'mol') + arr('M648,436 L648,384')), 'Vascular smooth muscle: NO–sGC–cGMP');
    o += p('lungcong', '<path class="o-fluid" d="M24,446 l150,0"/>' + t(24, 464, 'Congestion: lungs, legs', 'pa-ts warn'));
    return { vb: '0 0 760 474', title: 'HFrEF: neurohormonal map and the GDMT targets',
      desc: 'A dilated failing heart in the centre. Left: sympathetic nerves acting on beta-1 receptors and the renin–angiotensin–aldosterone chain acting on AT1 and mineralocorticoid receptors. Right: natriuretic peptides degraded by neprilysin, the myocyte sodium–potassium ATPase, and the nitric oxide–soluble guanylate cyclase–cGMP pathway in vascular smooth muscle. The sinoatrial node funny current sits on the heart. Below: kidney SGLT2 and NKCC2.',
      svg: o,
      hooks: { b1: [236, 214, 316, 204], ace: [212, 296, 212, 324], at1: [400, 308, 344, 320], mr: [420, 446, 368, 420], nep: [690, 230, 690, 172], arni: [608, 152, 670, 152], sglt2: [488, 300, 500, 354],
        nkcc2: [572, 300, 564, 354], no: [580, 450, 622, 450], sgc: [702, 300, 656, 350], if: [262, 152, 344, 152], nak: [530, 262, 494, 218] } };
  };
})();

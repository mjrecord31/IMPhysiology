/* IM Pharmacology Atlas: hematology scenes, part 2.
   erythro = iron absorption and transport, hepcidin, marrow DNA synthesis (B12, folate) and the EPO receptor;
   benignheme = sickle red cell (HbS polymer, HbF, P-selectin), the tenase complex (factor VIII bridge), endothelial vWF and the
   platelet GPIb–vWF bond in TTP; immheme = splenic Fcγ receptors, B cells, megakaryocyte TPO receptor, complement on the red
   cell (PNH) and JAK2 in myeloproliferative neoplasms. Original schematic artwork; not to scale. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.erythro = function () {
    var o = '';
    o += t(380, 24, 'Making red cells: iron, B12, folate and erythropoietin', 'pa-h', 'middle');
    o += s('enterocyte', box(24, 50, 220, 230, 'o-gutbox') + t(134, 72, 'Duodenal enterocyte', 'pa-lbl', 'middle') +
      pill(134, 106, 90, 'dietary Fe', 'mol') + p('dmt1', rec(134, 146, '', 'tr') + t(150, 150, 'DMT1', 'pa-ts')) + arr('M134,156 L134,196') +
      p('fpn', rec(226, 220, 'ferroportin', 'tr', true)) + arr('M150,214 L210,218') + t(134, 260, 'absorbs ~1–2 mg/day', 'pa-ts', 'middle'), 'Duodenal enterocyte');
    o += s('hepc', box(24, 300, 220, 150, 'o-liv') + t(134, 322, 'Liver: hepcidin', 'pa-lbl', 'middle') +
      t(134, 350, 'inflammation and iron', 'pa-ts', 'middle') + t(134, 366, 'raise hepcidin, which', 'pa-ts', 'middle') + t(134, 382, 'degrades ferroportin', 'pa-ts', 'middle') +
      inh('M180,300 L222,240', ''), 'Liver hepcidin');
    o += arr('M244,220 L300,220');
    o += s('plasmafe', box(300, 50, 190, 400, 'o-vbox') + t(395, 72, 'Plasma', 'pa-lbl', 'middle') +
      p('tf', node(395, 220, 30, 'Tf-Fe', 'enz')) + t(395, 270, 'transferrin carries', 'pa-ts', 'middle') + t(395, 286, 'iron to the marrow', 'pa-ts', 'middle') +
      t(395, 340, 'IV iron bypasses the', 'pa-ts', 'middle') + t(395, 356, 'gut and hepcidin block', 'pa-ts', 'middle'), 'Plasma transferrin');
    o += arr('M490,220 L520,220');
    o += s('erythroblast', box(520, 50, 216, 400, 'o-bone') + t(628, 72, 'Marrow erythroblast', 'pa-lbl', 'middle') +
      p('epor', rec(540, 140, 'EPO-R', 'gpcr', true)) + t(560, 144, '← EPO (kidney)', 'pa-ts') +
      node(628, 220, 22, 'Hb', 'warn') + t(628, 260, 'haem from iron', 'pa-ts', 'middle') +
      p('dnasyn', node(628, 330, 30, 'DNA', 'enz')) + t(628, 380, 'thymidine synthesis needs', 'pa-ts', 'middle') + t(628, 396, 'folate and B12; lack of either', 'pa-ts', 'middle') + t(628, 412, 'gives megaloblasts', 'pa-ts', 'middle'), 'Marrow erythroblast');
    return { vb: '0 0 760 470', title: 'Erythropoiesis: iron, B12, folate and EPO targets',
      desc: 'Left: duodenal enterocytes absorb dietary iron through DMT1 and export it through ferroportin; liver hepcidin, raised by inflammation and iron stores, degrades ferroportin and blocks absorption. Middle: plasma transferrin carries iron to the marrow; intravenous iron bypasses the gut and the hepcidin block. Right: the marrow erythroblast responds to erythropoietin (EPO) from the kidney through its receptor, uses iron to make haemoglobin, and needs folate and vitamin B12 for DNA (thymidine) synthesis; lack of either gives megaloblasts.',
      svg: o,
      hooks: { dmt1: [80, 176, 120, 146], tf: [395, 150, 395, 190], b12: [690, 280, 650, 312], folate: [570, 280, 606, 312], epor: [600, 110, 548, 132] } };
  };

  ART.benignheme = function () {
    var o = '';
    o += t(380, 24, 'Sickle cell disease, hemophilia, von Willebrand disease and TTP', 'pa-h', 'middle');
    o += s('sicklerbc', box(24, 50, 350, 190, 'o-cell') + t(199, 72, 'Sickle red cell', 'pa-lbl', 'middle') +
      '<path class="o-sickle" d="M70,170 C90,110 170,104 196,150 C170,134 110,140 96,182 Z"/>' + t(130, 210, 'HbS polymerises when', 'pa-ts', 'middle') + t(130, 226, 'deoxygenated', 'pa-ts', 'middle') +
      p('hbf', pill(300, 104, 110, 'more HbF', 'mol')) + t(300, 132, 'blocks polymer', 'pa-ts', 'middle') +
      p('psel', rec(290, 196, '', 'gpcr') + t(306, 200, 'P-selectin', 'pa-ts')) + t(290, 230, 'adhesion, vaso-occlusion', 'pa-ts', 'middle'), 'Sickle red cell and endothelium');
    o += s('tenase', box(400, 50, 336, 190, 'o-horm') + t(568, 72, 'Tenase complex (hemophilia)', 'pa-lbl', 'middle') +
      p('f9', node(470, 150, 24, 'IXa', 'enz')) + p('f8', '<path class="o-bridge" d="M494,150 L586,150"/>' + t(540, 140, 'VIIIa', 'pa-ts', 'middle')) + node(610, 150, 24, 'X', 'enz') +
      arr('M634,150 L680,150') + node(704, 150, 20, 'Xa', 'enz') + t(568, 206, 'hemophilia A: no VIII; B: no IX', 'pa-ts', 'middle'), 'Tenase complex');
    o += s('endovwf', box(24, 260, 350, 190, 'o-vwall') + t(199, 282, 'Endothelial cell', 'pa-lbl', 'middle') +
      p('v2', rec(90, 360, 'V2', 'gpcr', true)) + arr('M100,360 L170,360') + '<rect class="o-wpb" x="176" y="340" width="70" height="40" rx="18"/>' + t(211, 400, 'Weibel–Palade body', 'pa-ts', 'middle') +
      arr('M246,360 L300,360') + t(320, 340, 'vWF +', 'pa-ts', 'middle') + t(320, 356, 'factor VIII', 'pa-ts', 'middle'), 'Endothelial von Willebrand factor stores');
    o += s('ttp', box(400, 260, 336, 190, 'o-plaque2') + t(568, 282, 'TTP: platelet–vWF bond', 'pa-lbl', 'middle') +
      '<path class="o-vwf" d="M430,330 L700,330"/>' + t(568, 318, 'ultra-large vWF multimers (no ADAMTS13)', 'pa-ts', 'middle') +
      p('gp1b', rec(520, 346, '', 'gpcr') + node(520, 392, 22, 'Plt', 'anti')) + t(560, 396, 'GPIb binds vWF A1', 'pa-ts') + t(568, 436, 'microthrombi: anemia, low platelets', 'pa-ts', 'middle'), 'TTP microthrombi');
    return { vb: '0 0 760 470', title: 'Sickle cell disease, bleeding disorders and TTP: drug targets',
      desc: 'Top left: sickle haemoglobin (HbS) polymerises when deoxygenated; fetal haemoglobin (HbF) blocks the polymer, and P-selectin on endothelium and platelets mediates adhesion and vaso-occlusion. Top right: in the tenase complex factor VIIIa bridges factor IXa and factor X so X is activated; hemophilia A lacks factor VIII and hemophilia B factor IX. Bottom left: endothelial cells store von Willebrand factor (vWF) and factor VIII in Weibel-Palade bodies, released through the V2 receptor. Bottom right: in thrombotic thrombocytopenic purpura (TTP), absent ADAMTS13 leaves ultra-large vWF multimers that capture platelets through GPIb, forming microthrombi.',
      svg: o,
      hooks: { hbf: [300, 160, 300, 118], psel: [200, 180, 282, 190], f8: [540, 100, 540, 144], fconc: [470, 104, 470, 128], v2: [90, 300, 90, 346], gp1b: [440, 370, 512, 350] } };
  };

  ART.immheme = function () {
    var o = '';
    o += t(380, 24, 'Immune cytopenias, complement and myeloproliferative neoplasms', 'pa-h', 'middle');
    o += s('spleen', box(24, 50, 350, 190, 'o-horm') + t(199, 72, 'Spleen: antibody-coated platelets', 'pa-lbl', 'middle') +
      node(90, 150, 22, 'Plt', 'anti') + '<path class="o-ab" d="M112,150 l12,-10 M112,150 l12,10 M112,150 l18,0"/>' +
      p('fcgr', rec(170, 150, 'FcγR', 'gpcr')) + node(240, 150, 32, 'Mφ', 'enz') + t(240, 206, 'macrophage destroys', 'pa-ts', 'middle') +
      p('cd20', node(330, 150, 22, 'B', 'anti')) + t(330, 196, 'makes', 'pa-ts', 'middle') + t(330, 212, 'antibody', 'pa-ts', 'middle'), 'Spleen and B cells');
    o += s('mk', box(400, 50, 336, 190, 'o-bone') + t(568, 72, 'Marrow megakaryocyte', 'pa-lbl', 'middle') +
      p('tpor', rec(470, 150, 'TPO-R', 'gpcr', true)) + node(560, 150, 34, 'MK', 'enz') + arr('M594,150 L650,150') + t(690, 154, 'platelets', 'pa-ts', 'middle') +
      p('gr', t(600, 230, 'steroids damp both arms', 'pa-ts', 'middle')), 'Marrow megakaryocyte');
    o += s('pnh', box(24, 260, 350, 190, 'o-cell') + t(199, 282, 'PNH red cell: no CD55/CD59', 'pa-lbl', 'middle') +
      node(110, 360, 30, 'RBC', 'warn') + node(220, 330, 18, 'C3', 'enz') + arr('M238,330 L264,340') + p('c5', node(290, 360, 22, 'C5', 'enz')) +
      arr('M290,382 L200,400') + t(200, 424, 'MAC: intravascular hemolysis', 'pa-ts', 'middle'), 'PNH red cell and complement');
    o += s('mpn', box(400, 260, 336, 190, 'o-bone') + t(568, 282, 'Myeloproliferative neoplasm cell', 'pa-lbl', 'middle') +
      rec(470, 350, 'EPO-R / TPO-R', 'gpcr', true) + p('jak2', node(570, 350, 28, 'JAK2', 'warn')) + arr('M598,350 L650,350') + node(684, 350, 26, 'STAT', 'enz') +
      t(568, 410, 'V617F: signalling without cytokine', 'pa-ts', 'middle') + t(568, 426, '(PV, ET, myelofibrosis)', 'pa-ts', 'middle'), 'Myeloproliferative neoplasm');
    return { vb: '0 0 760 470', title: 'Immune thrombocytopenia, PNH and myeloproliferative neoplasm targets',
      desc: 'Top left: in immune thrombocytopenia antibody-coated platelets are captured by Fc-gamma receptors on splenic macrophages and destroyed; B cells make the antibody. Top right: the marrow megakaryocyte makes platelets in response to thrombopoietin through its receptor; glucocorticoids reduce both destruction and antibody production. Bottom left: in paroxysmal nocturnal hemoglobinuria (PNH) red cells lack the complement regulators CD55 and CD59, so complement activation through C3 and C5 forms the membrane attack complex and causes intravascular hemolysis. Bottom right: in myeloproliferative neoplasms the JAK2 V617F mutation signals through STAT without cytokine (polycythemia vera, essential thrombocythemia, myelofibrosis).',
      svg: o,
      hooks: { fcgr: [170, 106, 170, 134], syk: [240, 104, 240, 118], cd20: [330, 104, 330, 128], tpor: [470, 210, 470, 166], gr: [690, 190, 640, 222], c5: [330, 310, 300, 346], jak2: [570, 300, 570, 322] } };
  };
})();

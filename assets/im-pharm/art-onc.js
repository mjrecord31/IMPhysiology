/* IM Pharmacology Atlas: oncology supportive-care scenes (ici = immune checkpoints and immune-related adverse events;
   emesis = chemotherapy-induced nausea pathways; marrow = haematopoietic growth factor receptors). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.ici = function () {
    var o = '';
    o += t(380, 24, 'Immune checkpoints: release the brakes on T cells', 'pa-h', 'middle');
    o += s('iapc', box(24, 56, 176, 190, 'o-cell') + t(112, 78, 'Antigen-presenting cell', 'pa-lbl', 'middle') + t(112, 100, '(lymph node: priming)', 'pa-ts', 'middle') +
      rec(200, 130, '', 'gpcr') + t(186, 134, 'MHC', 'pa-ts', 'end') + p('ctla4', rec(200, 190, '', 'gpcr') + t(186, 194, 'B7', 'pa-ts', 'end')), 'Antigen-presenting cell');
    o += s('tnaive', box(230, 56, 190, 190, 'o-ner') + t(325, 78, 'T cell', 'pa-lbl', 'middle') +
      rec(230, 130, '', 'gpcr') + t(246, 134, 'TCR', 'pa-ts') + p('ctla4', rec(230, 190, '', 'gpcr') + t(246, 186, 'CD28 (go)', 'pa-ts') + t(246, 202, 'CTLA-4 (stop)', 'pa-ts')), 'T cell during priming');
    o += s('teff', box(24, 280, 220, 180, 'o-ner') + t(134, 302, 'Effector T cell', 'pa-lbl', 'middle') +
      rec(244, 340, '', 'gpcr') + t(230, 344, 'TCR', 'pa-ts', 'end') + p('pd1', rec(244, 400, '', 'gpcr') + t(232, 382, 'PD-1', 'pa-ts', 'end')), 'Effector T cell in the tumour');
    o += s('tumor', box(274, 280, 200, 180, 'o-plaque') + t(374, 302, 'Tumour cell', 'pa-lbl', 'middle') +
      rec(274, 340, '', 'gpcr') + t(290, 344, 'MHC I', 'pa-ts') + p('pdl1', rec(274, 400, '', 'gpcr') + t(286, 382, 'PD-L1', 'pa-ts')), 'Tumour cell');
    o += s('irae', box(450, 56, 286, 190, 'o-horm') + t(593, 78, 'Immune-related adverse events', 'pa-lbl', 'middle') +
      t(466, 104, 'skin, colon, liver, lung', 'pa-ts') + t(466, 122, 'thyroid, pituitary, adrenal, β-cell', 'pa-ts') + t(466, 140, 'heart, muscle, nerve (rare, severe)', 'pa-ts') +
      p('gr', node(494, 192, 18, 'T', 'anti')) + t(520, 188, 'autoreactive T cells', 'pa-ts') + t(520, 204, 'attack normal tissue', 'pa-ts'), 'Organs affected by immune-related adverse events');
    o += t(620, 330, 'Grade 1: continue', 'pa-ts', 'middle') + t(620, 350, 'Grade 2: hold ICI, consider steroids', 'pa-ts', 'middle') +
      t(620, 370, 'Grade 3–4: stop, high-dose steroids', 'pa-ts', 'middle') + t(620, 390, 'steroid-refractory: infliximab,', 'pa-ts', 'middle') + t(620, 406, 'mycophenolate, others', 'pa-ts', 'middle');
    return { vb: '0 0 760 480', title: 'Immune checkpoints and immune-related adverse events',
      desc: 'Top left: priming in the lymph node. The T-cell receptor recognises antigen on MHC; CD28 binding B7 is the go signal, and CTLA-4 competes for B7 as a stop signal. Bottom left: in the tumour, PD-1 on the effector T cell binds PD-L1 on the tumour cell and switches the T cell off. Top right: when checkpoints are blocked, autoreactive T cells can attack skin, colon, liver, lung, endocrine glands and, rarely, heart, muscle and nerve. Bottom right: management by grade.',
      svg: o,
      hooks: { ctla4: [340, 234, 238, 204], pd1: [134, 430, 236, 404], pdl1: [400, 430, 282, 404], gr: [600, 232, 506, 204] } };
  };

  ART.emesis = function () {
    var o = '';
    o += t(380, 24, 'Nausea and vomiting: block each input to the vomiting centre', 'pa-h', 'middle');
    o += s('brainstem', box(24, 50, 446, 240, 'o-ner') + t(247, 72, 'Brainstem', 'pa-lbl', 'middle') +
      box(44, 100, 290, 100, 'o-cell') + t(190, 120, 'area postrema (chemoreceptor trigger zone)', 'pa-ts', 'middle') +
      p('d2', rec(90, 160, 'D2', 'gpcr')) + p('nk1', rec(190, 160, 'NK1', 'gpcr')) + p('ht3', rec(290, 160, '5-HT3', 'ch')) +
      arr('M334,150 L368,150') + node(400, 150, 30, 'NTS', 'enz') + arr('M400,180 L400,214') + pill(400, 230, 96, 'vomiting', 'out'), 'Brainstem vomiting centre');
    o += s('ecgut', box(24, 310, 446, 120, 'o-gutbox') + t(247, 332, 'Gut: enterochromaffin cells', 'pa-lbl', 'middle') +
      pill(120, 380, 150, 'chemo injures EC cells', 'warn') + arr('M196,380 L222,380') + pill(290, 380, 120, 'serotonin, SP', 'mol') + arr('M350,380 L378,380') +
      p('ht3', rec(394, 380, '', 'ch')) + '<path class="pa-arr" d="M406,370 C452,330 456,220 432,170" marker-end="url(#ipa-mk-arr)"/>' + t(460, 300, 'vagus', 'pa-ts', 'end'), 'Gut enterochromaffin cells and vagal afferents');
    o += s('timing', box(494, 50, 242, 380, 'o-cell') + t(615, 72, 'After chemotherapy', 'pa-lbl', 'middle') +
      t(510, 104, 'Acute (0–24 h):', 'pa-ts') + t(510, 120, 'mostly serotonin', 'pa-ts') + t(510, 150, 'Delayed (day 2–5):', 'pa-ts') + t(510, 166, 'mostly substance P', 'pa-ts') +
      t(510, 200, 'Highly emetogenic:', 'pa-ts') + t(510, 216, '5-HT3 RA + NK1 RA', 'pa-ts') + t(510, 232, '+ dexamethasone', 'pa-ts') + t(510, 248, '+ olanzapine', 'pa-ts') +
      p('gr', pill(615, 330, 170, 'corticosteroid effect', 'mol')) + t(615, 358, '(mechanism uncertain)', 'pa-ts', 'middle'), 'Timing of chemotherapy-induced nausea');
    return { vb: '0 0 760 450', title: 'Chemotherapy-induced nausea and vomiting: antiemetic targets',
      desc: 'Left top: the area postrema, the chemoreceptor trigger zone outside the blood–brain barrier, carries dopamine D2, neurokinin-1 (substance P) and serotonin 5-HT3 receptors and signals to the vomiting centre in the nucleus tractus solitarius (NTS). Left bottom: chemotherapy injures gut enterochromaffin cells, which release serotonin and substance P onto 5-HT3 receptors on vagal afferents running to the NTS. Right: acute nausea is mostly serotonin-driven, delayed nausea mostly substance P-driven; highly emetogenic regimens combine four drugs.',
      svg: o,
      hooks: { d2: [90, 236, 90, 176], nk1: [190, 236, 190, 176], ht3: [290, 236, 290, 176], gr: [615, 400, 615, 344] } };
  };

  ART.marrow = function () {
    var o = '';
    o += t(380, 24, 'Bone marrow: growth factors push each lineage', 'pa-h', 'middle');
    o += s('bm', box(24, 50, 500, 340, 'o-bone') + t(274, 72, 'Bone marrow', 'pa-lbl', 'middle') +
      node(80, 220, 28, 'HSC', 'anti') + arr('M108,220 L150,220') + node(180, 220, 28, 'CMP', 'enz') +
      arr('M204,206 L322,118') + arr('M208,220 L320,220') + arr('M204,234 L322,322'), 'Bone marrow');
    o += s('neut', p('gcsfr', rec(330, 110, 'G-CSF R', 'gpcr', true)) + arr('M340,110 L392,110') + node(424, 110, 26, 'PMN', 'anti') + t(456, 114, 'neutrophils', 'pa-ts'), 'Neutrophil lineage');
    o += s('ery', p('epor', rec(330, 220, 'EPO-R', 'gpcr', true)) + arr('M340,220 L392,220') + node(424, 220, 26, 'RBC', 'warn') + t(456, 224, 'red cells', 'pa-ts'), 'Erythroid lineage');
    o += s('mega', p('tpor', rec(330, 326, 'TPO-R (c-Mpl)', 'gpcr', true)) + arr('M340,326 L392,326') + node(424, 326, 26, 'MK', 'enz') + t(424, 370, 'platelets', 'pa-ts', 'middle'), 'Megakaryocyte lineage');
    o += s('epokid', box(548, 50, 188, 150, 'o-kid') + t(642, 72, 'Kidney', 'pa-lbl', 'middle') + t(642, 100, 'senses O₂, makes EPO', 'pa-ts', 'middle') +
      p('epor', pill(642, 140, 70, 'EPO', 'mol')) + t(642, 180, 'falls in CKD', 'pa-ts', 'middle'), 'Kidney erythropoietin production');
    o += s('tpoliv', box(548, 240, 188, 150, 'o-liv') + t(642, 262, 'Liver', 'pa-lbl', 'middle') + t(642, 290, 'makes TPO', 'pa-ts', 'middle') +
      p('tpor', pill(642, 330, 70, 'TPO', 'mol')), 'Liver thrombopoietin production');
    o += arr('M606,140 C560,160 400,190 342,212') + arr('M606,328 L452,326');
    return { vb: '0 0 760 410', title: 'Bone marrow: targets of haematopoietic growth factors',
      desc: 'Haematopoietic stem cells (HSC) give rise to common myeloid progenitors (CMP), which become neutrophils under G-CSF, red cells under erythropoietin (EPO) and megakaryocytes and platelets under thrombopoietin (TPO, through the c-Mpl receptor). The kidney senses oxygen and makes EPO; EPO falls in chronic kidney disease. The liver makes TPO.',
      svg: o,
      hooks: { gcsfr: [330, 156, 330, 126], epor: [330, 262, 330, 236], tpor: [330, 368, 330, 342] } };
  };
})();

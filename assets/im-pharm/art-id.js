/* IM Pharmacology Atlas: infectious disease scenes (bug = bacterial cell and its drug targets; fungus = fungal cell;
   virus = HIV life cycle plus influenza, SARS-CoV-2, HCV and herpesvirus targets). Original schematic artwork. */
(function () {
  'use strict';
  var ART = window.IMPHARM_ART, H = ART._h, t = H.t, s = H.s, p = H.p, rec = H.rec, arr = H.arr, inh = H.inh, pill = H.pill, node = H.node, box = H.box;

  ART.bug = function () {
    var o = '';
    o += t(380, 24, 'Bacterium: wall, membrane, ribosome, DNA and folate', 'pa-h', 'middle');
    o += s('om', '<rect class="o-om" x="130" y="46" width="400" height="350" rx="80"/>', 'Outer membrane (Gram-negative bacteria)');
    o += s('bwall', p('wall', '<rect class="o-vwall" x="140" y="56" width="380" height="330" rx="70"/>'), 'Peptidoglycan cell wall');
    o += s('bmemb', p('memb', '<rect class="o-cell" x="154" y="70" width="352" height="302" rx="58"/>'), 'Cytoplasmic membrane');
    o += s('pgsynth', p('pbp', rec(147, 140, '', 'enz') + t(164, 144, 'PBP', 'pa-ts')) +
      p('dala', pill(226, 196, 98, 'D-Ala-D-Ala', 'mol') + arr('M188,186 C170,176 160,164 154,154')), 'Peptidoglycan cross-linking');
    o += s('folate', p('fol', pill(220, 108, 56, 'PABA', 'mol') + arr('M248,108 L272,108') + pill(300, 108, 50, 'DHF', 'mol') + arr('M325,108 L352,108') +
      pill(380, 108, 50, 'THF', 'mol')) + t(300, 136, 'folate → DNA bases', 'pa-ts', 'middle'), 'Folate synthesis');
    o += s('ribo', p('s50', node(430, 212, 30, '50S', 'enz')) + p('s30', node(430, 258, 22, '30S', 'enz')) +
      '<path class="o-dna" d="M384,276 L480,276"/>' + t(430, 174, 'ribosome', 'pa-ts', 'middle') + t(486, 280, 'mRNA', 'pa-ts'), 'Ribosome');
    o += s('bdna', p('dna', '<ellipse class="o-dna" cx="296" cy="296" rx="70" ry="40"/>' + t(296, 300, 'chromosome', 'pa-ts', 'middle')) +
      p('gyr', node(366, 296, 16, 'Gyr', 'enz')) + p('rnap', node(296, 336, 16, 'RNAP', 'enz')), 'Bacterial chromosome');
    o += t(736, 486, 'dashed line: outer membrane (Gram −)', 'pa-ts', 'end');
    return { vb: '0 0 760 500', title: 'Bacterium: targets of the antibacterial classes',
      desc: 'A bacterial cell. Penicillin-binding proteins (PBPs) cross-link peptidoglycan in the cell wall; vancomycin binds the D-Ala-D-Ala end of the wall precursor. Gram-negative bacteria add an outer membrane. Inside, the folate pathway makes tetrahydrofolate from PABA through dihydrofolate; the ribosome has 30S and 50S subunits reading mRNA; the chromosome is kept untangled by DNA gyrase and topoisomerase IV and transcribed by RNA polymerase. The cytoplasmic membrane is the target of daptomycin.',
      svg: o,
      hooks: { pbp: [70, 110, 140, 140], dala: [70, 230, 176, 200], memb: [70, 320, 158, 320], fol: [640, 90, 406, 108], s50: [640, 180, 460, 210],
        s30: [640, 262, 452, 258], gyr: [640, 344, 382, 300], rnap: [420, 456, 300, 352], dna: [200, 456, 240, 318] } };
  };

  ART.fungus = function () {
    var o = '';
    o += t(380, 24, 'Fungal cell: wall, ergosterol membrane and nucleic acids', 'pa-h', 'middle');
    o += s('fwall', p('glucan', '<rect class="o-fwall" x="140" y="56" width="380" height="310" rx="60"/>') + t(330, 50, 'β-glucan and chitin wall', 'pa-ts', 'middle'), 'Fungal cell wall');
    o += s('fmemb', p('erg', '<rect class="o-cell" x="154" y="70" width="352" height="282" rx="50"/>' +
      '<path class="o-erg" d="M160,226 l8,0 M160,240 l8,0 M160,254 l8,0 M160,268 l8,0 M160,282 l8,0"/>') + t(176, 260, 'ergosterol', 'pa-ts'), 'Fungal cell membrane');
    o += p('glucan', rec(147, 110, '', 'enz') + t(164, 114, 'glucan synthase', 'pa-ts'));
    o += s('sterol', pill(254, 160, 96, 'lanosterol', 'mol') + arr('M302,160 L326,160') + p('cyp51', node(350, 160, 22, 'CYP51', 'enz')) +
      t(350, 128, '14α-demethylase', 'pa-ts', 'middle') + arr('M350,182 L350,198') + p('erg', pill(350, 212, 96, 'ergosterol', 'mol') + arr('M302,218 C250,228 210,236 172,244')), 'Ergosterol synthesis');
    o += s('fnuc', p('fc', '<circle class="o-nuc" cx="300" cy="300" r="38"/>' + t(300, 296, 'DNA', 'pa-ts', 'middle') + t(300, 312, 'RNA', 'pa-ts', 'middle') +
      pill(430, 300, 96, '5-FC → 5-FU', 'mol') + arr('M382,300 L340,300') + rec(513, 300, '', 'tr') + arr('M570,300 L524,300') + t(574, 288, '5-FC', 'pa-ts')), 'Nucleus and nucleic acid synthesis');
    o += t(330, 392, 'cytosine deaminase (fungal only) converts 5-FC to 5-FU', 'pa-ts', 'middle');
    return { vb: '0 0 760 440', title: 'Fungal cell: targets of the antifungal classes',
      desc: 'A fungal cell. The cell wall is made of beta-glucan and chitin; glucan synthase in the membrane builds it. The membrane contains ergosterol instead of cholesterol. Ergosterol is made from lanosterol by lanosterol 14-alpha-demethylase (CYP51). Flucytosine (5-FC) enters through a cytosine permease and is converted by fungal cytosine deaminase to 5-fluorouracil, which disrupts DNA and RNA synthesis.',
      svg: o,
      hooks: { glucan: [70, 90, 140, 110], erg: [70, 250, 158, 250], cyp51: [640, 160, 374, 160], fc: [430, 416, 430, 314] } };
  };

  ART.virus = function () {
    var o = '';
    o += t(380, 24, 'Viruses: each drug class blocks one step of replication', 'pa-h', 'middle');
    /* HIV in a CD4 T cell */
    o += s('cd4', box(24, 86, 426, 384, 'o-cell') + t(237, 108, 'CD4 T cell: HIV life cycle', 'pa-lbl', 'middle') +
      node(110, 58, 18, 'HIV', 'anti') + arr('M110,78 L110,134'), 'CD4 T cell infected by HIV');
    o += p('rt', pill(110, 150, 84, 'viral RNA', 'mol') + arr('M152,150 L186,150') + node(210, 150, 22, 'RT', 'enz') + arr('M232,150 L270,150') + pill(300, 150, 56, 'DNA', 'mol'));
    o += s('hivnuc', '<ellipse class="o-nuc" cx="300" cy="262" rx="84" ry="50"/>' + p('int', node(300, 240, 18, 'IN', 'enz') + arr('M300,163 L300,220')) +
      t(300, 290, 'provirus in host DNA', 'pa-ts', 'middle'), 'Nucleus: integrated provirus');
    o += p('prot', arr('M256,306 C230,330 200,340 186,348') + pill(170, 362, 96, 'Gag-Pol', 'mol') + arr('M170,375 L170,392') +
      node(170, 412, 18, 'PR', 'enz') + arr('M188,412 L244,412') + pill(300, 412, 110, 'mature virion', 'out'));
    /* other viruses */
    o += s('flu', box(470, 50, 266, 110, 'o-gutbox') + t(486, 70, 'Influenza', 'pa-lbl') +
      t(486, 104, 'neuraminidase', 'pa-ts') + p('na', node(610, 100, 16, 'NA', 'enz')) + t(486, 140, 'cap endonuclease', 'pa-ts') + p('pa', node(610, 136, 16, 'PA', 'enz')), 'Influenza virus');
    o += s('cov', box(470, 172, 266, 100, 'o-gutbox') + t(486, 192, 'SARS-CoV-2', 'pa-lbl') +
      t(486, 222, 'RNA polymerase', 'pa-ts') + p('rdrp', node(610, 218, 16, 'RdRp', 'enz')) + t(486, 256, 'main protease', 'pa-ts') + p('mpro', node(610, 252, 16, 'Mpro', 'enz')), 'SARS-CoV-2');
    o += s('hcv', box(470, 284, 266, 92, 'o-gutbox') + t(486, 304, 'Hepatitis C', 'pa-lbl') +
      p('ns', node(506, 344, 18, 'NS3', 'enz') + node(554, 344, 18, 'NS5A', 'enz') + node(602, 344, 18, 'NS5B', 'enz')), 'Hepatitis C virus');
    o += s('hsv', box(470, 388, 266, 82, 'o-gutbox') + t(486, 408, 'Herpesviruses', 'pa-lbl') +
      t(486, 440, 'viral DNA polymerase', 'pa-ts') + p('dnapol', node(626, 436, 16, 'pol', 'enz')), 'Herpes simplex and varicella-zoster virus');
    return { vb: '0 0 760 486', title: 'Viruses: targets of the antiviral classes',
      desc: 'Left: HIV in a CD4 T cell. Reverse transcriptase (RT) copies viral RNA into DNA; integrase (IN) inserts it into host DNA as a provirus; the Gag-Pol polyprotein is cut by HIV protease (PR) to make a mature virion. Right: influenza neuraminidase releases new virions and its PA cap-dependent endonuclease starts viral mRNA synthesis; SARS-CoV-2 uses an RNA-dependent RNA polymerase (RdRp) and a main protease (Mpro, 3CL protease); hepatitis C replicates with the NS3/4A protease, NS5A and the NS5B polymerase; herpesviruses copy their genome with a viral DNA polymerase.',
      svg: o,
      hooks: { rt: [90, 206, 200, 170], int: [90, 268, 282, 244], prot: [64, 412, 152, 412], na: [690, 100, 626, 100], pa: [690, 136, 626, 136],
        rdrp: [690, 218, 626, 218], mpro: [690, 252, 626, 252], ns: [690, 344, 620, 344], dnapol: [700, 436, 642, 436] } };
  };
})();

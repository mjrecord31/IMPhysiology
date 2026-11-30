// ID physiology, part A: innate vs adaptive immunity, complement (ID framing), hypersensitivity.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

export const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;
export const lines = (x, y, ls, cls = 'ss', gap = 15) => ls.map((t, i) => text(x, y + i * gap, t, cls)).join('');

// ======================= 1. Immunity =======================
function immFig() {
  const P = 'fi', OVK = 'neut asplenia hiv hypog tcell';
  const X = [14, 140, 266, 392, 518];
  const B = [['Barriers', 'skin, mucosa, acid'], ['Recognition', 'PRRs (TLRs) on'], ['Innate effectors', 'neutrophils,'], ['Presentation', 'dendritic cells'], ['Adaptive', 'T and B cells,']];
  const B2 = ['flora, mucus', 'macrophages, DCs', 'complement, NK', 'to lymph node', 'memory'];
  const T = ['seconds', 'minutes–hours', 'hours', 'days', '5–14 days'];
  const D = [['Breaks: burns, lines,', 'catheters, mucositis'], ['PAMPs → cytokines', '(TNF, IL-1, IL-6)'], ['Phagocytosis, NETs,', 'opsonins, fever'], ['MHC II → CD4 help;', 'MHC I → CD8 killing'], ['Antibody: IgM → IgG;', 'cytotoxic T cells']];
  let s = '';
  X.forEach((x, i) => {
    s += g({ 'data-s': String(i + 1) }, `<rect x="${x}" y="50" width="112" height="62" rx="8" class="box"/>` + text(x + 56, 72, B[i][0], 'sl') + text(x + 56, 88, B[i][1], 'ss') + text(x + 56, 102, B2[i], 'ss') + lines(x + 56, 190, D[i]));
    s += text(x + 56, 150, T[i], 'ss horm');
    if (i < 4) s += arr(x + 113, 81, x + 125, 81, P);
  });
  s += `<line x1="20" y1="134" x2="620" y2="134" style="stroke:var(--c-mut)" stroke-width="1.2" marker-end="url(#${P}-k)"/>` + text(620, 124, 'time', 'ss', 'end');
  s += g({ 'data-ov': 'neut' }, ring(266, 50, 112, 62));
  s += sumBox('neut', 244, 'Neutropenia (ANC < 500/µL): bacteria and molds', 'fever may be the only sign; little pus or infiltrate; empiric antipseudomonal therapy');
  s += g({ 'data-ov': 'asplenia' }, ring(266, 50, 112, 62) + ring(392, 50, 112, 62));
  s += sumBox('asplenia', 244, 'Asplenia: no splenic filter for opsonized encapsulated bacteria', 'pneumococcus, meningococcus, Hib, Capnocytophaga; babesia and malaria worse');
  s += g({ 'data-ov': 'hiv' }, ring(392, 50, 112, 62) + ring(518, 50, 112, 62));
  s += sumBox('hiv', 244, 'HIV: progressive CD4 loss', 'opportunistic infections appear at falling CD4 thresholds (PJP, toxoplasma, MAC, CMV)');
  s += g({ 'data-ov': 'hypog' }, ring(518, 50, 112, 62));
  s += sumBox('hypog', 244, 'Hypogammaglobulinemia (CVID, CLL, myeloma, rituximab)', 'recurrent sinopulmonary infections with encapsulated bacteria; immunoglobulin replacement');
  s += g({ 'data-ov': 'tcell' }, ring(392, 50, 112, 62) + ring(518, 50, 112, 62));
  s += sumBox('tcell', 244, 'T-cell suppression (transplant, high-dose steroids, biologics)', 'intracellular pathogens: herpesviruses, TB, fungi, Listeria, Nocardia, PJP');
  return pfig({
    id: 'pf-immune', prefix: P, title: 'Innate and adaptive immunity over time', tag: 'Stepwise · immune-defect overlays', w: 640, h: 300,
    label: 'Timeline of host defense from barriers to adaptive immunity', desc: 'Five stages on a timeline: barriers, pathogen recognition by pattern-recognition receptors, innate effectors including neutrophils and complement, antigen presentation by dendritic cells, and adaptive T and B cell responses with memory, with overlays for neutropenia, asplenia, HIV, hypogammaglobulinemia and T-cell suppression.',
    svg: s,
    steps: [
      ['Barriers', 'Skin, mucosa, gastric acid, mucociliary clearance and normal flora stop most pathogens. Every line, catheter and tube is a breach.'],
      ['Recognition', 'Pattern-recognition receptors (TLRs and others) on macrophages and dendritic cells detect conserved microbial molecules and release cytokines.'],
      ['Innate effectors', 'Neutrophils arrive within hours; complement opsonizes and lyses; NK cells kill infected cells. Fever and acute-phase proteins rise.'],
      ['Antigen presentation', 'Dendritic cells carry antigen to lymph nodes: MHC II peptides activate CD4 helper cells, MHC I peptides activate CD8 cytotoxic cells.'],
      ['Adaptive response and memory', 'B cells make IgM then class-switch to IgG; cytotoxic T cells kill infected cells. Memory gives faster responses on re-exposure (the basis of vaccination).']
    ],
    overlays: [
      ['neut', 'Neutropenia', 'Risk rises steeply as the ANC falls below 500/µL and with longer duration. Inflammatory signs are muted.'],
      ['asplenia', 'Asplenia', 'The spleen clears poorly opsonized bacteria and makes IgM. Fever in an asplenic patient is an emergency (see hematology).'],
      ['hiv', 'HIV', 'CD4 depletion weakens help for both cellular and antibody responses.'],
      ['hypog', 'Low antibody', 'Encapsulated organisms and enteroviruses; check immunoglobulins in recurrent pneumonia or sinusitis.'],
      ['tcell', 'T-cell defects', 'Intracellular organisms; reactivation of latent infections (TB, hepatitis B, herpesviruses, strongyloides) before starting immunosuppression.']
    ],
    cap: '<b>Overview.</b> Host defense unfolds in layers over time. Step through, then overlay an immune defect to see which infections it predicts.'
  });
}

export const immunity = () => section({
  id: 'id-immunity', label: 'Section 1', title: 'Innate and adaptive immunity: matching the defect to the infection',
  t30: [
    'Barriers → pattern recognition → innate effectors (hours) → antigen presentation → adaptive immunity (days).',
    'Neutropenia: bacteria (including Pseudomonas) and molds.',
    'Asplenia and antibody defects: encapsulated bacteria.',
    'T-cell defects: viruses, mycobacteria, fungi, intracellular bacteria.',
    'Screen for latent infections (TB, HBV, strongyloides) before immunosuppression.'
  ],
  body: '<div class="grid2">' + card('Defect → typical organisms', table(['Defect', 'Organisms'], [
    ['Neutropenia', 'Gram-negatives incl. Pseudomonas, S. aureus, Candida, Aspergillus'],
    ['Asplenia', 'Pneumococcus, meningococcus, Hib, Capnocytophaga, Babesia'],
    ['Antibody (CVID, CLL, rituximab)', 'Encapsulated bacteria, Giardia, enteroviruses'],
    ['T cell (HIV, transplant, steroids)', 'PJP, CMV, HSV/VZV, TB, Cryptococcus, Listeria, Nocardia, Toxoplasma'],
    ['Terminal complement / C5 inhibitors', 'Neisseria'],
    ['Barrier (lines, burns, mucositis)', 'S. aureus, coagulase-negative staphylococci, Candida, gut flora']
  ])) + card('HIV CD4 thresholds for prophylaxis (typical)', ul([
    'Below about 200 cells/µL: Pneumocystis prophylaxis.',
    'Below about 100 cells/µL with positive Toxoplasma IgG: Toxoplasma prophylaxis.',
    'MAC prophylaxis is generally not needed when ART is started promptly.',
    'Thresholds and recommendations change: follow the current DHHS opportunistic infection guidelines.'
  ])) + '</div>',
  figs: [immFig()],
  wrong: [
    ['Intact neutrophil count', 'Febrile neutropenia', 'Chemotherapy, marrow failure', 'Fever with few localizing signs', 'Empiric antipseudomonal β-lactam'],
    ['Splenic filtration', 'Post-splenectomy sepsis', 'Encapsulated bacteremia', 'Rapid shock, purpura, DIC', 'Antibiotics within the hour'],
    ['Antibody production', 'CVID', 'B-cell differentiation failure', 'Recurrent sinopulmonary infections, bronchiectasis', 'Low IgG, poor vaccine responses'],
    ['CD4 help', 'Advanced HIV', 'CD4 depletion', 'Opportunistic infections', 'Start ART; avoid IRIS by timing per guidance'],
    ['Latency control', 'Reactivation on immunosuppression', 'T-cell suppression (TNF inhibitors, steroids)', 'TB, HBV flare, strongyloides hyperinfection', 'Screen before starting']
  ],
  boxes: {
    pearl: ['A neutropenic patient may have pneumonia without infiltrate or a UTI without pyuria: there are no neutrophils to show.'],
    pit: ['Ignoring strongyloides before steroids in patients from endemic areas: hyperinfection can be fatal.'],
    hy: ['Vaccinate before planned immunosuppression or splenectomy; live vaccines are contraindicated once significantly immunosuppressed.']
  },
  case: { title: 'Fever after chemotherapy', stem: 'A 54-year-old 10 days after chemotherapy for AML has temperature 38.6 °C, ANC 100/µL, normal chest film and a clean-appearing central line site.', qa: [
    ['Why is the exam unrevealing?', 'Without neutrophils there is little inflammation: no pus, infiltrate or pyuria.'],
    ['Physiological rationale for empiric therapy?', 'Gram-negative bacteremia (including Pseudomonas) can progress to shock within hours in profound neutropenia.']
  ] },
  quiz: { title: 'Immunity quiz', qs: [
    { stem: 'Recurrent Neisseria infections suggest a deficiency of:', opts: ['C3', 'C5–C9', 'IgA', 'CD4 cells'], ans: 'b', exp: 'The membrane attack complex is critical for killing Neisseria.' },
    { stem: 'An asplenic patient is most at risk from:', opts: ['Pneumocystis', 'Streptococcus pneumoniae', 'Candida', 'CMV'], ans: 'b', exp: 'Encapsulated bacteria.' },
    { stem: 'Which defect most predicts invasive aspergillosis?', opts: ['Prolonged neutropenia', 'IgA deficiency', 'Asplenia', 'C2 deficiency'], ans: 'a', exp: 'Neutrophils are central to mold defense.' },
    { stem: 'CD8 T cells recognize antigen presented on:', opts: ['MHC I', 'MHC II', 'Antibody', 'Complement'], ans: 'a', exp: 'MHC I on all nucleated cells.' },
    { stem: 'Before starting a TNF inhibitor, screen for:', opts: ['Latent TB and hepatitis B', 'H. pylori', 'Lyme disease', 'Influenza'], ans: 'a', exp: 'Reactivation risk.' }
  ] },
  links: '<a href="../heme/anatomy.html#anat-splenectomy">hematology: splenectomy and asplenia</a>',
  sources: [TEXTS.janeway, TEXTS.mandell, TEXTS.dhhs]
});

// ======================= 2. Complement (ID framing) =======================
function compFig() {
  const P = 'fc', OVK = 'hae early c3 mac consume';
  let s = '';
  s += g({ 'data-s': '1' }, box(20, 30, 190, 46, ['Classical', 'C1q, C4, C2 (antibody)'], 'box', 'ss') + box(230, 30, 180, 46, ['Lectin', 'MBL (microbial sugars)'], 'box', 'ss') + box(430, 30, 190, 46, ['Alternative', 'C3, factor B, properdin'], 'box', 'ss'));
  s += arr(115, 78, 290, 114, P) + arr(320, 78, 320, 112, P) + arr(525, 78, 350, 114, P);
  s += g({ 'data-s': '2' }, box(200, 116, 240, 46, ['C3 → C3b', 'opsonization (the central step)'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, box(20, 196, 190, 46, ['C3b on microbes', '→ phagocytosis'], 'box', 'ss') + arr(240, 164, 120, 192, P));
  s += g({ 'data-s': '3' }, box(230, 196, 180, 46, ['C3a, C5a', 'chemotaxis, anaphylatoxin'], 'box', 'ss') + arr(320, 164, 320, 192, P));
  s += g({ 'data-s': '4' }, box(430, 196, 190, 46, ['C5b–9 (MAC)', 'lyses Neisseria'], 'box', 'ss') + arr(400, 164, 520, 192, P));
  s += g({ 'data-s': '5' }, box(20, 262, 190, 40, ['C1-INH regulates C1', 'and kallikrein (bradykinin)'], 'box', 'ss') + `<path d="M20 282 L8 282 L8 53 L16 53" fill="none" style="stroke:var(--c-acid)" stroke-width="2.2" marker-end="url(#${P}-acid)"/>`);
  s += g({ 'data-ov': 'hae' }, xm(115, 282, 10));
  s += sumBox('hae', 318, 'Hereditary angioedema: C1-INH deficiency → bradykinin excess', 'swelling without urticaria, abdominal attacks, airway risk; C4 low; antihistamines do not work');
  s += g({ 'data-ov': 'early' }, ring(20, 30, 190, 46));
  s += sumBox('early', 318, 'Early classical deficiency (C1q, C2, C4)', 'poor immune-complex clearance → SLE-like disease; some pyogenic infections');
  s += g({ 'data-ov': 'c3' }, xm(320, 139, 10));
  s += sumBox('c3', 318, 'C3 deficiency (or consumption)', 'severe recurrent pyogenic infections; immune-complex glomerulonephritis');
  s += g({ 'data-ov': 'mac' }, xm(525, 219, 10));
  s += sumBox('mac', 318, 'Terminal (C5–C9) deficiency or C5 inhibitor drugs', 'recurrent or unusual-serogroup Neisseria meningitidis and gonococcal infections');
  s += g({ 'data-ov': 'consume' }, ring(20, 30, 190, 46) + ring(200, 116, 240, 46));
  s += sumBox('consume', 318, 'Consumption: low C3/C4', 'SLE, cryoglobulinemia (HCV), post-infectious GN (C3), infective endocarditis-associated GN');
  return pfig({
    id: 'pf-idcomp', prefix: P, title: 'Complement in host defense and its deficiencies', tag: 'Stepwise · deficiency overlays', w: 640, h: 376,
    label: 'Complement pathways and deficiencies', desc: 'Classical, lectin and alternative pathways converge on C3 to opsonize microbes, release chemotactic C3a and C5a and form the membrane attack complex, with C1 inhibitor regulating C1 and kallikrein, and overlays for hereditary angioedema, early classical deficiency, C3 deficiency, terminal complement deficiency and consumption.',
    svg: s,
    steps: [
      ['Three triggers', 'Antibody (classical), microbial sugars (lectin) and spontaneous C3 activation (alternative).'],
      ['C3: the hub', 'C3b coats microbes; C3 deficiency is the most severe for pyogenic infection.'],
      ['Opsonization and inflammation', 'C3b drives phagocytosis; C3a and C5a recruit neutrophils and cause mast cell degranulation.'],
      ['Lysis', 'The membrane attack complex is essential for killing Neisseria, much less for most other bacteria.'],
      ['Regulation', 'C1 inhibitor controls the classical pathway and the contact (kallikrein–bradykinin) system.']
    ],
    overlays: [
      ['hae', 'HAE', 'Bradykinin-mediated swelling; low C4 between attacks is a good screen. ACE inhibitors cause a similar bradykinin angioedema without complement abnormality.'],
      ['early', 'C1q / C2 / C4', 'C2 deficiency is the commonest inherited complement deficiency; SLE risk.'],
      ['c3', 'C3', 'Pneumococcus, Haemophilus, staphylococci from infancy.'],
      ['mac', 'C5–C9', 'Consider in a second episode of meningococcal disease or uncommon serogroups. Patients on eculizumab or ravulizumab have the same risk (see hematology).'],
      ['consume', 'Consumption', 'Low complement in acute GN points to SLE, cryoglobulinemia, post-infectious GN or endocarditis.']
    ],
    cap: '<b>Overview.</b> Complement opsonizes, inflames and lyses. Step through, then overlay a deficiency and its infection pattern. The hematologic diseases (PNH, aHUS) are on the hematology page.'
  });
}

export const complement = () => section({
  id: 'id-complement', label: 'Section 2', title: 'Complement in host defense',
  t30: [
    'C3 is the hub: C3 deficiency causes severe pyogenic infections.',
    'C5–C9 deficiency (or C5-inhibitor drugs) → recurrent Neisseria.',
    'Early classical (C1q, C2, C4) deficiency → SLE-like disease.',
    'C1-INH deficiency → hereditary angioedema (bradykinin), low C4.',
    'Low C3/C4 in GN: SLE, cryoglobulinemia, post-infectious GN, endocarditis.'
  ],
  body: '<div class="grid2">' + card('Complement tests', ul([
    'CH50 screens the classical pathway (C1–C9); AH50 screens the alternative pathway.',
    'An absent CH50 suggests an inherited deficiency; low C3 and C4 together suggest consumption.',
    'Low C4 with normal C3 between attacks: hereditary angioedema.'
  ])) + card('Bradykinin vs histamine angioedema', table(['', 'Histamine (mast cell)', 'Bradykinin'], [
    ['Urticaria, itch', 'Yes', 'No'],
    ['Onset', 'Minutes', 'Hours'],
    ['Response to epinephrine, antihistamines, steroids', 'Yes', 'Poor'],
    ['Causes', 'Allergy, anaphylaxis', 'HAE, ACE inhibitors']
  ])) + '</div>',
  figs: [compFig()],
  wrong: [
    ['C1-INH restrains kallikrein', 'Hereditary angioedema', 'Bradykinin excess', 'Recurrent swelling, abdominal pain, laryngeal edema', 'C1-INH concentrate, icatibant'],
    ['MAC forms', 'Terminal complement deficiency', 'C5–C9 defect', 'Recurrent meningococcal disease', 'Vaccinate'],
    ['Immune complexes cleared', 'Early classical deficiency', 'C1q, C2, C4 loss', 'SLE-like disease', 'Check CH50'],
    ['Complement not consumed', 'Infective endocarditis GN', 'Immune complexes', 'Hematuria, low C3', 'Treat the endocarditis']
  ],
  boxes: {
    pearl: ['ACE-inhibitor angioedema can start years after the drug was started.'],
    pit: ['Treating bradykinin angioedema only with antihistamines and steroids: they do not work; protect the airway.'],
    hy: ['A second episode of meningococcal disease warrants a CH50.']
  },
  case: { title: 'Second meningococcal infection', stem: 'A 24-year-old has meningococcal meningitis for the second time in three years. He is otherwise well.', qa: [
    ['What test?', 'CH50 (and AH50): terminal complement deficiency is likely.'],
    ['Why Neisseria specifically?', 'The membrane attack complex is uniquely important for killing Neisseria.']
  ] },
  quiz: { title: 'Complement quiz', qs: [
    { stem: 'Swelling of lips and gut without urticaria and a low C4:', opts: ['Anaphylaxis', 'Hereditary angioedema', 'Urticarial vasculitis', 'Serum sickness'], ans: 'b', exp: 'C1-INH deficiency.' },
    { stem: 'Recurrent pneumococcal sepsis from infancy with absent C3:', opts: ['C3 deficiency', 'C9 deficiency', 'C1-INH deficiency', 'HIV'], ans: 'a', exp: 'C3 is central to opsonization.' },
    { stem: 'Which drug class can cause bradykinin angioedema?', opts: ['β-blockers', 'ACE inhibitors', 'Statins', 'SSRIs'], ans: 'b', exp: 'ACE degrades bradykinin.' },
    { stem: 'Glomerulonephritis with low C3 two weeks after a sore throat:', opts: ['IgA nephropathy', 'Post-streptococcal GN', 'Anti-GBM disease', 'Minimal change'], ans: 'b', exp: 'Post-infectious GN consumes C3.' },
    { stem: 'CH50 screens:', opts: ['The alternative pathway', 'The classical pathway C1–C9', 'C1-INH only', 'Antibody levels'], ans: 'b', exp: 'Total hemolytic complement (classical).' }
  ] },
  links: '<a href="../heme/physiology.html#heme-complement">hematology: complement in PNH and aHUS</a>',
  sources: [TEXTS.janeway, TEXTS.mandell]
});

// ======================= 3. Hypersensitivity =======================
function hyperFig() {
  const P = 'fy', OVK = 'anaph drug serum sjs dress';
  const panel = (x, y, title, ls, sid) => g({ 'data-s': sid }, `<rect x="${x}" y="${y}" width="296" height="118" rx="12" class="tis" fill-opacity=".5"/>` + text(x + 148, y + 22, title, 'sh') + lines(x + 148, y + 44, ls));
  let s = '';
  s += panel(16, 14, 'Type I: IgE / mast cell', ['Allergen cross-links IgE → histamine,', 'tryptase, leukotrienes', 'Minutes: urticaria, angioedema,', 'bronchospasm, anaphylaxis', 'Test: tryptase (acute), skin test'], '1');
  s += panel(328, 14, 'Type II: antibody vs cell', ['IgG/IgM bind cell or matrix antigens', '→ complement, phagocytosis', 'Hemolytic transfusion reaction,', 'AIHA, anti-GBM, drug cytopenias', 'Test: DAT, specific antibodies'], '2');
  s += panel(16, 146, 'Type III: immune complexes', ['Complexes deposit in vessels,', 'glomeruli, joints → complement', 'Serum sickness, lupus nephritis,', 'post-infectious GN, vasculitis', 'Test: low C3/C4, biopsy'], '3');
  s += panel(328, 146, 'Type IV: T cell, delayed', ['Sensitized T cells release cytokines', 'or kill (48–72 h, or weeks for drugs)', 'Contact dermatitis, TB skin test,', 'DRESS, SJS/TEN', 'Test: patch test (selected)'], '4');
  s += stepBox('5', OVK, 280, 'Timing is the clue: minutes (I), days (II–III), 2–3 days to weeks (IV)', 'a single drug can cause more than one type (penicillin: I, II, III and IV)');
  s += g({ 'data-ov': 'anaph' }, ring(16, 14, 296, 118));
  s += sumBox('anaph', 280, 'Anaphylaxis: IM epinephrine first', 'tryptase within a few hours supports mast cell activation; biphasic reactions occur');
  s += g({ 'data-ov': 'drug' }, ring(16, 14, 296, 118) + ring(328, 14, 296, 118) + ring(16, 146, 296, 118) + ring(328, 146, 296, 118));
  s += sumBox('drug', 280, 'Drug allergy spans all four types', 'many "penicillin allergies" are not; assessment and delabeling widen options');
  s += g({ 'data-ov': 'serum' }, ring(16, 146, 296, 118));
  s += sumBox('serum', 280, 'Serum sickness (and serum sickness-like reactions)', '1–2 weeks after exposure: fever, rash, arthralgia; low complement in true serum sickness');
  s += g({ 'data-ov': 'sjs' }, ring(328, 146, 296, 118));
  s += sumBox('sjs', 280, 'SJS/TEN: cytotoxic T-cell keratinocyte death', 'mucosal involvement, skin detachment; stop the culprit (allopurinol, anticonvulsants, sulfonamides)');
  s += g({ 'data-ov': 'dress' }, ring(328, 146, 296, 118));
  s += sumBox('dress', 280, 'DRESS: drug rash with eosinophilia and systemic symptoms', '2–8 weeks after starting; fever, facial edema, liver, kidney, lung involvement');
  return pfig({
    id: 'pf-hyper', prefix: P, title: 'Hypersensitivity types I–IV', tag: 'Stepwise · reaction overlays', w: 640, h: 338,
    label: 'Four types of hypersensitivity', desc: 'Four panels: type I IgE and mast cell reactions, type II antibodies against cells or matrix, type III immune complex deposition and type IV delayed T-cell reactions, each with mechanism, examples and tests, with overlays for anaphylaxis, drug allergy, serum sickness, SJS/TEN and DRESS.',
    svg: s,
    steps: [
      ['Type I', 'Pre-formed IgE on mast cells; re-exposure cross-links it within minutes.'],
      ['Type II', 'Antibodies against fixed antigens on cells or basement membranes.'],
      ['Type III', 'Soluble antigen–antibody complexes deposit and activate complement.'],
      ['Type IV', 'T cells, not antibodies; delayed onset.'],
      ['Timing', 'Ask when the reaction began relative to exposure: this predicts the type and the risk on re-exposure.']
    ],
    overlays: [
      ['anaph', 'Anaphylaxis', 'Multisystem: skin, airway, circulation, gut. Epinephrine reverses vasodilation and bronchospasm.'],
      ['drug', 'Drug allergy', 'Low-risk penicillin allergy histories can often be delabeled with direct oral challenge per local protocol.'],
      ['serum', 'Serum sickness', 'Classic after antitoxins and monoclonal antibodies; serum sickness-like reactions after some antibiotics.'],
      ['sjs', 'SJS/TEN', 'HLA associations (e.g. HLA-B*58:01 with allopurinol, HLA-B*15:02 with carbamazepine in some populations).'],
      ['dress', 'DRESS', 'Viral reactivation (HHV-6) and prolonged course; anticonvulsants, allopurinol, sulfonamides, vancomycin.']
    ],
    cap: '<b>Overview.</b> Four mechanisms, four time courses. Step through, then overlay a clinical reaction.'
  });
}

export const hyper = () => section({
  id: 'id-hyper', label: 'Section 3', title: 'Hypersensitivity reactions and drug allergy',
  t30: [
    'I: IgE, minutes. II: antibody vs cells. III: immune complexes. IV: T cells, delayed.',
    'Anaphylaxis: IM epinephrine first; tryptase helps confirm.',
    'Serum sickness 1–2 weeks after exposure; low complement.',
    'SJS/TEN and DRESS are T-cell mediated: stop the culprit, never rechallenge.',
    'Most labeled penicillin allergies are not true IgE allergy.'
  ],
  body: '<div class="grid2">' + card('Severe cutaneous adverse reactions', table(['Feature', 'SJS/TEN', 'DRESS'], [
    ['Onset after drug', 'About 4–28 days', 'About 2–8 weeks'],
    ['Skin', 'Painful, blistering, detachment', 'Morbilliform, facial edema'],
    ['Mucosa', 'Prominent', 'Less common'],
    ['Systemic', 'Fluid loss, infection', 'Eosinophilia, hepatitis, nephritis, pneumonitis'],
    ['Common drugs', 'Allopurinol, anticonvulsants, sulfonamides, NSAIDs', 'Anticonvulsants, allopurinol, sulfonamides, vancomycin']
  ])) + card('Penicillin allergy physiology', ul([
    'IgE sensitization wanes over years: most patients lose it after about a decade.',
    'Cross-reactivity with cephalosporins depends mainly on side chains, not the β-lactam ring.',
    'Non-severe, non-IgE histories (benign rash long ago) are often suitable for direct challenge per local protocol.',
    def('Delabeling', 'Removing an inaccurate allergy label after risk assessment and, when appropriate, testing or challenge.') + ' improves antibiotic choices.'
  ])) + '</div>',
  figs: [hyperFig()],
  wrong: [
    ['Tolerance to allergen', 'Anaphylaxis', 'IgE cross-linking on mast cells', 'Urticaria, hypotension, wheeze', 'IM epinephrine 0.3–0.5 mg'],
    ['Red cells ignored by antibodies', 'Acute hemolytic transfusion reaction', 'ABO IgM', 'Fever, back pain, dark urine', 'Stop transfusion'],
    ['Complexes cleared', 'Serum sickness', 'Immune complex deposition', 'Fever, rash, arthralgia, low C3', 'Remove antigen'],
    ['Drug tolerated by T cells', 'SJS/TEN', 'Cytotoxic T cells', 'Mucositis, epidermal detachment', 'Burn-unit care'],
    ['Drug tolerated', 'DRESS', 'T cells, viral reactivation', 'Eosinophilia, organ injury', 'Prolonged steroid taper']
  ],
  boxes: {
    pearl: ['Anaphylaxis can occur without skin findings; hypotension alone after exposure counts.'],
    pit: ['β-blocked patients may resist epinephrine; glucagon is the classic adjunct.'],
    hy: ['Document the actual reaction, timing and severity, not just "allergic to penicillin".']
  },
  case: { title: 'Rash 3 weeks after a new drug', stem: 'A 60-year-old started allopurinol 3 weeks ago. She has fever, facial swelling, a widespread rash, eosinophils 2,500/µL and ALT 400 U/L.', qa: [
    ['Which hypersensitivity type?', 'Type IV (T-cell) reaction: DRESS.'],
    ['Why stop and never rechallenge?', 'T-cell memory makes re-exposure dangerous; reactions can be faster and more severe.']
  ] },
  quiz: { title: 'Hypersensitivity quiz', qs: [
    { stem: 'Which is a type III reaction?', opts: ['Contact dermatitis', 'Serum sickness', 'Anaphylaxis', 'AIHA'], ans: 'b', exp: 'Immune complex disease.' },
    { stem: 'Tryptase is most useful for confirming:', opts: ['SJS', 'Anaphylaxis', 'Serum sickness', 'DRESS'], ans: 'b', exp: 'Mast cell degranulation.' },
    { stem: 'First drug for anaphylaxis:', opts: ['IV diphenhydramine', 'IM epinephrine', 'Hydrocortisone', 'Famotidine'], ans: 'b', exp: 'Epinephrine reverses the life-threatening features.' },
    { stem: 'HLA-B*58:01 is associated with severe reactions to:', opts: ['Allopurinol', 'Penicillin', 'Vancomycin', 'Aspirin'], ans: 'a', exp: 'SJS/TEN and DRESS.' },
    { stem: 'A TB skin test reaction is type:', opts: ['I', 'II', 'III', 'IV'], ans: 'd', exp: 'Delayed T-cell response at 48–72 h.' }
  ] },
  sources: [TEXTS.janeway, TEXTS.mandell]
});

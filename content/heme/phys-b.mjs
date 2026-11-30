// Hematology physiology, part B: fibrinolysis, iron and hepcidin, hemolysis (with reticulocyte index calculator).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring } from './phys-a.mjs';

// ======================= 4. Fibrinolysis =======================
function fibFig() {
  const P = 'ff', OVK = 'txa lytic dic apl';
  let s = '';
  s += g({ 'data-s': '1' }, box(20, 50, 160, 46, ['Endothelium', 'releases tPA'], 'box', 'ss'));
  s += g({ 'data-s': '2' }, box(230, 50, 190, 46, ['Plasminogen → plasmin', '(bound to fibrin)'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, box(470, 50, 150, 46, ['Fibrin → FDPs', 'and D-dimer'], 'box', 'ss'));
  s += arr(182, 73, 226, 73, P) + arr(422, 73, 466, 73, P);
  s += g({ 'data-s': '4' }, box(20, 160, 160, 46, ['PAI-1', 'inhibits tPA'], 'box', 'ss') + box(230, 160, 190, 46, ['α₂-antiplasmin', 'inhibits free plasmin'], 'box', 'ss') + arr(100, 158, 100, 100, P, 'acid') + arr(325, 158, 325, 100, P, 'acid'));
  s += g({ 'data-s': '3 5' }, box(470, 160, 150, 46, ['D-dimer needs', 'cross-linked fibrin'], 'box', 'ss'));
  s += stepBox('5', OVK, 226, 'D-dimer: sensitive, not specific', 'useful to rule out VTE at low pretest probability; raised by age, pregnancy, cancer, infection, surgery');
  s += g({ 'data-ov': 'txa' }, xm(325, 73, 10));
  s += sumBox('txa', 226, 'Tranexamic acid: lysine analog blocks plasminogen binding to fibrin', 'reduces bleeding in trauma, postpartum hemorrhage, menorrhagia, dental work');
  s += g({ 'data-ov': 'lytic' }, ring(20, 50, 160, 46));
  s += sumBox('lytic', 226, 'Thrombolytics (alteplase, tenecteplase) supply tPA', 'used in stroke, high-risk PE and some MI; bleeding risk, including intracranial');
  s += g({ 'data-ov': 'dic' }, ring(470, 50, 150, 46));
  s += sumBox('dic', 226, 'DIC: secondary fibrinolysis of widespread fibrin', 'very high D-dimer with low fibrinogen and platelets');
  s += g({ 'data-ov': 'apl' }, ring(230, 50, 190, 46));
  s += sumBox('apl', 226, 'Acute promyelocytic leukemia: hyperfibrinolysis + DIC', 'life-threatening bleeding: start ATRA as soon as APL is suspected');
  return pfig({
    id: 'pf-fib', prefix: P, title: 'Fibrinolysis and D-dimer', tag: 'Stepwise · drug overlays', w: 640, h: 286,
    label: 'Fibrinolytic pathway', desc: 'Endothelial tPA converts fibrin-bound plasminogen to plasmin, which breaks fibrin into degradation products and D-dimer, with PAI-1 and alpha-2-antiplasmin as inhibitors, and overlays for tranexamic acid, thrombolytics, DIC and acute promyelocytic leukemia.',
    svg: s,
    steps: [
      ['tPA release', 'Endothelial cells release tissue plasminogen activator; it works best when bound to fibrin together with plasminogen, keeping lysis local.'],
      ['Plasmin', 'Plasminogen bound to lysine sites on fibrin is converted to plasmin, which digests fibrin.'],
      ['Degradation products', 'Breakdown of cross-linked fibrin (factor XIIIa) yields D-dimer; fibrinogen breakdown yields FDPs but not D-dimer.'],
      ['Brakes', 'PAI-1 inhibits tPA; α₂-antiplasmin rapidly inactivates free plasmin. PAI-1 rises in obesity, sepsis and pregnancy.'],
      ['Using D-dimer', 'A negative D-dimer helps exclude VTE when pretest probability is low; a positive result needs imaging.']
    ],
    overlays: [
      ['txa', 'Tranexamic acid', 'Competitive lysine analog. Dose-adjust in kidney disease (renally cleared); seizures at high doses.'],
      ['lytic', 'Thrombolytics', 'Exogenous plasminogen activators. The ASH 2020 VTE guideline recommends thrombolysis for PE with hemodynamic compromise.'],
      ['dic', 'DIC', 'Fibrin forms everywhere and is lysed: D-dimer very high.'],
      ['apl', 'APL', 'Promyelocytes express annexin II and tissue factor: hyperfibrinolysis and DIC. A hematologic emergency.']
    ],
    cap: '<b>Overview.</b> Clots are built and dismantled at the same time. Step through, then overlay a drug or disease.'
  });
}

export const fib = () => section({
  id: 'heme-fib', label: 'Section 4', title: 'Fibrinolysis, D-dimer and antifibrinolytics',
  t30: [
    'tPA converts fibrin-bound plasminogen to plasmin; plasmin digests fibrin.',
    'D-dimer comes only from cross-linked fibrin: sensitive, not specific.',
    'PAI-1 and α₂-antiplasmin restrain lysis.',
    'Tranexamic acid blocks plasminogen binding to fibrin.',
    'APL causes hyperfibrinolysis with DIC: start ATRA on suspicion.'
  ],
  body: '<div class="grid2">' + card('D-dimer in practice', ul([
    'Use it only after estimating pretest probability; a negative result in a low-probability patient makes VTE unlikely.',
    'Age-adjusted thresholds improve specificity in older adults.',
    'Commonly raised without VTE: older age, pregnancy, cancer, infection, recent surgery, trauma, DIC, liver disease.'
  ])) + card('Thrombosis vs bleeding balance', ul([
    'Fibrinogen is an acute-phase reactant; low fibrinogen means consumption (DIC), dilution or production failure.',
    'Thrombolysis contraindications all reflect bleeding risk (recent surgery, intracranial disease, active bleeding).',
    def('Hyperfibrinolysis', 'Excessive plasmin activity that breaks down clots faster than they form; seen in APL, cirrhosis, trauma and after cardiopulmonary bypass.') + ' is targeted by antifibrinolytics.'
  ])) + '</div>',
  figs: [fibFig()],
  wrong: [
    ['Balanced lysis', 'DIC', 'Consumption and secondary fibrinolysis', 'Oozing, low fibrinogen, high D-dimer', 'Treat cause'],
    ['Local plasmin activity', 'APL', 'Annexin II, TF expression', 'Severe bleeding at diagnosis', 'ATRA immediately'],
    ['Normal PAI-1', 'Obesity/metabolic syndrome', 'High PAI-1', 'Reduced fibrinolysis, VTE risk', 'Contributes to thrombosis risk'],
    ['Normal clot breakdown', 'Trauma-induced coagulopathy', 'Hyperfibrinolysis, dilution', 'Bleeding after major trauma', 'Early TXA in major trauma']
  ],
  boxes: {
    pearl: ['A normal D-dimer in DIC argues against the diagnosis.'],
    pit: ['Ordering D-dimer in a high-probability patient: a negative result does not exclude PE; go to imaging.'],
    hy: ['After thrombolysis, neurological change means intracranial hemorrhage until proven otherwise: stop the infusion and image.']
  },
  case: { title: 'Gum bleeding and bruises', stem: 'A 34-year-old has gum bleeding, bruising, WBC 2.1 × 10⁹/L with abnormal promyelocytes, platelets 22 × 10⁹/L, fibrinogen 80 mg/dL and very high D-dimer.', qa: [
    ['Mechanism of bleeding?', 'APL: hyperfibrinolysis plus DIC with consumption of fibrinogen and platelets.'],
    ['Why start ATRA before confirmation?', 'ATRA differentiates promyelocytes and rapidly improves the coagulopathy; early hemorrhagic death is the main risk.']
  ] },
  quiz: { title: 'Fibrinolysis quiz', qs: [
    { stem: 'D-dimer is derived from:', opts: ['Fibrinogen', 'Cross-linked fibrin', 'Plasminogen', 'Platelets'], ans: 'b', exp: 'Requires factor XIIIa cross-linking before plasmin cleavage.' },
    { stem: 'Tranexamic acid works by:', opts: ['Inhibiting thrombin', 'Blocking plasminogen binding to fibrin', 'Activating PAI-1', 'Replacing fibrinogen'], ans: 'b', exp: 'Lysine analog.' },
    { stem: 'Which leukemia is classically associated with DIC and hyperfibrinolysis?', opts: ['CLL', 'APL', 'CML', 'ALL'], ans: 'b', exp: 'Acute promyelocytic leukemia.' },
    { stem: 'Free plasmin is rapidly inhibited by:', opts: ['PAI-1', 'α₂-antiplasmin', 'Antithrombin', 'Protein C'], ans: 'b', exp: 'α₂-antiplasmin.' },
    { stem: 'A negative D-dimer is most useful in:', opts: ['High-probability PE', 'Low-probability PE', 'Postoperative patients', 'Pregnancy'], ans: 'b', exp: 'It rules out VTE when pretest probability is low.' }
  ] },
  sources: [REF.ortel, TEXTS.hoffmanHem]
});

// ======================= 5. Iron =======================
function ironFig() {
  const P = 'fi', OVK = 'ida acd hh ckd achlor';
  let s = '';
  s += `<rect x="20" y="40" width="90" height="250" rx="10" class="lum"/>` + text(65, 58, 'Gut lumen', 'ss');
  s += `<rect x="120" y="40" width="180" height="250" rx="12" class="tis" fill-opacity=".7"/>` + text(210, 58, 'Duodenal enterocyte', 'sl');
  s += `<rect x="310" y="40" width="100" height="250" rx="10" class="art" fill-opacity=".12" style="stroke:none"/>` + text(360, 58, 'Plasma', 'ss');
  s += g({ 'data-s': '1' }, `<circle cx="120" cy="110" r="9" class="base"/>` + arr(70, 110, 108, 110, P) + text(66, 100, 'Fe³⁺ → Fe²⁺', 'ss', 'end') + text(132, 114, 'Dcytb, DMT1', 'ss', 'start') + text(210, 160, 'ferritin (stored, shed)', 'ss'));
  s += g({ 'data-s': '2 4' }, `<circle cx="300" cy="200" r="10" class="horm"/>` + text(288, 204, 'ferroportin', 'ss', 'end'));
  s += g({ 'data-s': '2' }, arr(312, 200, 340, 200, P, 'horm') + text(360, 222, 'transferrin', 'ion horm') + text(360, 238, '(Fe³⁺, hephaestin)', 'ss'));
  s += g({ 'data-s': '3' }, box(440, 120, 180, 46, ['Macrophages recycle', 'iron from old red cells'], 'box', 'ss') + arr(438, 143, 412, 143, P, 'horm'));
  s += g({ 'data-s': '3' }, box(440, 210, 180, 46, ['Marrow uses most', 'plasma iron for Hb'], 'box', 'ss') + arr(412, 233, 438, 233, P, 'horm'));
  s += g({ 'data-s': '4' }, box(440, 30, 180, 46, ['Liver: hepcidin', 'binds ferroportin → degraded'], 'box', 'ss') + arr(440, 60, 312, 194, P, 'acid'));
  s += stepBox('5', OVK, 306, 'Hepcidin ↑: iron stores, inflammation (IL-6). Hepcidin ↓: erythropoiesis, hypoxia', 'low hepcidin opens ferroportin; high hepcidin traps iron in enterocytes and macrophages');
  s += sumBox('ida', 306, 'Iron deficiency: hepcidin low, absorption maximal, but losses exceed intake', 'ferritin low (< about 30 ng/mL is strongly suggestive), transferrin saturation low');
  s += g({ 'data-ov': 'ida' }, ring(440, 210, 180, 46));
  s += sumBox('acd', 306, 'Anemia of inflammation: IL-6 → hepcidin ↑ → ferroportin blocked', 'iron trapped in macrophages: ferritin normal or high, saturation low');
  s += g({ 'data-ov': 'acd' }, ring(440, 30, 180, 46) + xm(300, 200, 10));
  s += sumBox('hh', 306, 'Hereditary hemochromatosis (HFE C282Y): inappropriately low hepcidin', 'unrestrained absorption: high saturation, then high ferritin; liver, heart, pancreas, joints');
  s += g({ 'data-ov': 'hh' }, xm(530, 53, 10));
  s += sumBox('ckd', 306, 'CKD: hepcidin ↑ (reduced clearance, inflammation) + EPO ↓', 'oral iron poorly absorbed; IV iron often needed alongside ESAs');
  s += g({ 'data-ov': 'ckd' }, ring(440, 30, 180, 46));
  s += sumBox('achlor', 306, 'Achlorhydria, celiac disease, bariatric bypass', 'less reduction of Fe³⁺ and bypassed or damaged duodenum → poor absorption');
  s += g({ 'data-ov': 'achlor' }, xm(120, 110, 9));
  return pfig({
    id: 'pf-iron', prefix: P, title: 'Iron absorption, recycling and hepcidin', tag: 'Stepwise · disease overlays', w: 640, h: 366,
    label: 'Duodenal iron absorption and hepcidin regulation', desc: 'Dietary ferric iron is reduced and taken up by DMT1 into the duodenal enterocyte, stored as ferritin or exported by ferroportin to transferrin in plasma, with macrophage recycling, marrow use and liver hepcidin degrading ferroportin, and overlays for iron deficiency, anemia of inflammation, hemochromatosis, CKD and achlorhydria or malabsorption.',
    svg: s,
    steps: [
      ['Uptake', 'In the duodenum, Dcytb reduces Fe³⁺ to Fe²⁺, which enters through DMT1. Heme iron is absorbed by a separate route. Acid helps reduction.'],
      ['Export', 'Ferroportin exports iron to plasma, where it is oxidized (hephaestin) and carried by transferrin. Iron left in the enterocyte is shed with the cell.'],
      ['Recycling dominates', 'Macrophages recycle iron from senescent red cells: daily recycled iron far exceeds dietary absorption of about 1–2 mg.'],
      ['Hepcidin', 'Liver hepcidin binds ferroportin and causes its degradation, shutting iron export from gut and macrophages (Ganz 2013).'],
      ['Regulation', 'Iron stores and inflammation raise hepcidin; erythropoietic demand (erythroferrone) and hypoxia lower it.']
    ],
    overlays: [
      ['ida', 'Iron deficiency', 'Usually blood loss (GI, menstrual) or malabsorption. In men and postmenopausal women, investigate the GI tract.'],
      ['acd', 'Inflammation', 'Functional iron deficiency: plenty of iron in stores, little available to marrow. Ferritin rises as an acute-phase reactant.'],
      ['hh', 'Hemochromatosis', 'HFE mutations blunt hepcidin. Transferrin saturation rises first; phlebotomy removes iron.'],
      ['ckd', 'CKD', 'Hepcidin is high; IV iron bypasses the gut block.'],
      ['achlor', 'Poor absorption', 'PPIs, atrophic gastritis, celiac disease, gastric bypass. Oral iron on alternate days may improve absorption because each dose raises hepcidin.']
    ],
    cap: '<b>Overview.</b> Body iron is controlled at the point of entry by one hormone. Step through, then overlay a disorder.'
  });
}

export const iron = () => section({
  id: 'heme-iron', label: 'Section 5', title: 'Iron metabolism and hepcidin',
  t30: [
    'There is no regulated iron excretion: absorption (duodenum) is the control point.',
    'Hepcidin degrades ferroportin, blocking export from gut and macrophages.',
    'Iron deficiency: low ferritin, low saturation. Inflammation: normal/high ferritin, low saturation.',
    'Hemochromatosis: low hepcidin, high saturation first, then high ferritin.',
    'Iron deficiency without an obvious cause in men and postmenopausal women needs GI evaluation.'
  ],
  body: '<div class="grid2">' + card('Iron studies', table(['', 'Iron deficiency', 'Inflammation', 'Hemochromatosis'], [
    ['Ferritin', 'Low', 'Normal / high', 'High (later)'],
    ['Transferrin saturation', 'Low', 'Low', 'High (early)'],
    ['TIBC (transferrin)', 'High', 'Low / normal', 'Low / normal'],
    ['Hepcidin', 'Low', 'High', 'Low']
  ])) + card('Oral vs IV iron', ul([
    'Oral iron is limited by hepcidin: each dose raises hepcidin for about a day, so alternate-day dosing may absorb as well with fewer side effects.',
    'IV iron is preferred when absorption is impaired (inflammatory bowel disease, bariatric surgery, CKD on ESAs), losses are high or time is short.',
    'Reticulocytes rise within about a week of effective iron; hemoglobin follows over weeks.'
  ])) + '</div>',
  figs: [ironFig()],
  wrong: [
    ['Absorption matches loss', 'Iron deficiency anemia', 'Blood loss or malabsorption', 'Microcytic anemia, low ferritin, pica', 'Look for the source'],
    ['Hepcidin tracks iron stores', 'Hemochromatosis', 'HFE mutation', 'High saturation, liver disease, diabetes, arthropathy', 'Phlebotomy'],
    ['Iron available to marrow', 'Anemia of inflammation', 'IL-6 → hepcidin', 'Normocytic or microcytic anemia, high ferritin', 'Treat inflammation'],
    ['Erythropoiesis uses iron efficiently', 'Thalassemia trait', 'Globin chain imbalance', 'Microcytosis out of proportion to anemia, normal ferritin', 'Mentzer index'],
    ['Normal duodenum', 'Celiac disease', 'Villous atrophy', 'Iron deficiency refractory to oral iron', 'Check tTG-IgA']
  ],
  boxes: {
    pearl: ['Ferritin is an acute-phase reactant: a "normal" ferritin in an inflamed patient does not exclude iron deficiency.'],
    pit: ['Treating microcytosis with iron in thalassemia trait causes iron overload without benefit.'],
    hy: ['Iron-deficiency anemia in an older adult is GI cancer until shown otherwise: arrange endoscopy.']
  },
  case: { title: 'Rheumatoid arthritis and anemia', stem: 'A 60-year-old with active rheumatoid arthritis has Hb 10.1 g/dL, MCV 82 fL, ferritin 380 ng/mL, transferrin saturation 10%, CRP high.', qa: [
    ['Mechanism?', 'IL-6 raises hepcidin, which degrades ferroportin and traps iron in macrophages: anemia of inflammation.'],
    ['Could iron deficiency coexist?', 'Yes; ferritin is raised by inflammation. Soluble transferrin receptor or a response to IV iron can help.']
  ] },
  quiz: { title: 'Iron quiz', qs: [
    { stem: 'Hepcidin reduces plasma iron by:', opts: ['Blocking DMT1', 'Degrading ferroportin', 'Increasing ferritin synthesis', 'Inhibiting transferrin'], ans: 'b', exp: 'Ferroportin is internalized and degraded.' },
    { stem: 'High transferrin saturation with normal ferritin in a young man suggests:', opts: ['Iron deficiency', 'Early hemochromatosis', 'Anemia of inflammation', 'Thalassemia'], ans: 'b', exp: 'Saturation rises before stores accumulate.' },
    { stem: 'Which lowers hepcidin?', opts: ['IL-6', 'Iron overload', 'Increased erythropoiesis', 'Infection'], ans: 'c', exp: 'Erythroferrone from erythroblasts suppresses hepcidin.' },
    { stem: 'Ferritin 8 ng/mL means:', opts: ['Iron stores absent', 'Inflammation', 'Hemochromatosis', 'Liver disease'], ans: 'a', exp: 'Very low ferritin is specific for iron deficiency.' },
    { stem: 'Iron is absorbed mainly in the:', opts: ['Stomach', 'Duodenum', 'Terminal ileum', 'Colon'], ans: 'b', exp: 'Duodenum and proximal jejunum.' }
  ] },
  links: '<a href="../gi/physiology.html">GI: absorption</a>',
  sources: [REF.ganz, TEXTS.hoffmanHem]
});

// ======================= 6. Hemolysis =======================
function hemolFig() {
  const P = 'fl', OVK = 'waiha cold maha g6pd pnh hs';
  let s = text(165, 30, 'Extravascular (spleen, liver)', 'sh') + text(475, 30, 'Intravascular', 'sh');
  const col = (x, rows, sids) => rows.map((r, i) => g({ 'data-s': sids[i] }, box(x, 44 + i * 58, 270, 42, r, 'box', 'ss'))).join('') + [0, 1, 2].map(i => arr(x + 135, 86 + i * 58, x + 135, 100 + i * 58, P)).join('');
  s += col(30, [['Antibody-coated, rigid or misshapen cells', '(IgG, spherocytes, Heinz bodies)'], ['Macrophages engulf red cells'], ['Heme → unconjugated bilirubin', 'LDH ↑, haptoglobin ↓ (often modest)'], ['Splenomegaly, gallstones (pigment)']], ['1', '1', '1 3', '1']);
  s += col(340, [['Complement lysis, shear, toxins', '(IgM, MAHA, PNH, oxidants)'], ['Free hemoglobin in plasma'], ['Haptoglobin binds Hb (↓↓); LDH ↑↑', 'free Hb scavenges nitric oxide'], ['Hemoglobinuria, later hemosiderinuria']], ['2', '2', '2 3', '2 4']);
  s += stepBox('5', OVK, 290, 'Marrow response: reticulocytes ↑ within days (unless marrow is suppressed)', 'folate demand rises; parvovirus B19 can cause an aplastic crisis in chronic hemolysis');
  s += sumBox('waiha', 290, 'Warm AIHA: IgG, DAT IgG (± C3), spherocytes', 'extravascular (spleen); lymphoma, CLL, SLE, drugs; steroids first line');
  s += g({ 'data-ov': 'waiha' }, ring(30, 44, 270, 42));
  s += sumBox('cold', 290, 'Cold agglutinin disease: IgM fixes complement (DAT C3)', 'C3b-coated cells cleared in the liver; acrocyanosis; Mycoplasma, EBV, lymphoma');
  s += g({ 'data-ov': 'cold' }, ring(340, 44, 270, 42) + ring(30, 102, 270, 42));
  s += sumBox('maha', 290, 'MAHA: schistocytes from shear (TTP, HUS, DIC, valves, malignant HTN)', 'DAT negative; check platelets, ADAMTS13, renal function');
  s += g({ 'data-ov': 'maha' }, ring(340, 44, 270, 42));
  s += sumBox('g6pd', 290, 'G6PD deficiency: oxidant stress (infection, dapsone, primaquine, rasburicase, fava)', 'Heinz bodies, bite cells; enzyme can read normal during hemolysis (young cells)');
  s += g({ 'data-ov': 'g6pd' }, ring(340, 44, 270, 42) + ring(30, 44, 270, 42));
  s += sumBox('pnh', 290, 'PNH: loss of CD55/CD59 → complement lysis', 'intravascular hemolysis, thrombosis (unusual sites), cytopenias; flow cytometry');
  s += g({ 'data-ov': 'pnh' }, ring(340, 44, 270, 42));
  s += sumBox('hs', 290, 'Hereditary spherocytosis: membrane protein defect', 'spherocytes trapped in the spleen; DAT negative; splenectomy can help');
  s += g({ 'data-ov': 'hs' }, ring(30, 102, 270, 42));
  return pfig({
    id: 'pf-hemol', prefix: P, title: 'Extravascular vs intravascular hemolysis', tag: 'Stepwise · cause overlays', w: 640, h: 346,
    label: 'Two pathways of red cell destruction with laboratory markers', desc: 'Extravascular hemolysis by splenic and hepatic macrophages producing unconjugated bilirubin and LDH, and intravascular hemolysis releasing free hemoglobin that binds haptoglobin and appears in the urine, with a marrow-response note and overlays for warm and cold autoimmune hemolysis, microangiopathic hemolysis, G6PD deficiency, PNH and hereditary spherocytosis.',
    svg: s,
    steps: [
      ['Extravascular', 'Most hemolysis: macrophages in spleen and liver remove antibody-coated, rigid or abnormally shaped cells. Bilirubin and LDH rise; haptoglobin falls modestly.'],
      ['Intravascular', 'Cells lyse in the circulation (complement, mechanical shear, toxins). Free hemoglobin is released.'],
      ['Haptoglobin and LDH', 'Haptoglobin binds free hemoglobin and is cleared, so it falls sharply. LDH (from red cells) rises; free hemoglobin consumes nitric oxide (smooth muscle dystonia, pulmonary hypertension).'],
      ['Urine', 'When haptoglobin is saturated, hemoglobin is filtered (dark urine, dipstick positive for blood without red cells); tubular cells store it, shedding hemosiderin days later.'],
      ['Marrow response', 'A healthy marrow raises reticulocyte output within days; a low count suggests concurrent marrow failure, deficiency or parvovirus.']
    ],
    overlays: [
      ['waiha', 'Warm AIHA', 'IgG antibodies at body temperature; spherocytes on the smear. Secondary causes include CLL, lymphoma, SLE and drugs.'],
      ['cold', 'Cold agglutinin', 'IgM binds at cooler temperatures in the extremities and fixes complement; most cells are cleared in the liver (C3b), some lyse intravascularly.'],
      ['maha', 'MAHA', 'Mechanical fragmentation; the platelet count and organ involvement point to TTP, HUS or DIC.'],
      ['g6pd', 'G6PD', 'X-linked; NADPH deficiency leaves red cells unable to handle oxidant stress. Test 2–3 months after an acute episode if the first test is normal.'],
      ['pnh', 'PNH', 'Somatic PIGA mutation removes GPI-anchored complement regulators (Brodsky 2014). Complement inhibitors control intravascular hemolysis.'],
      ['hs', 'Spherocytosis', 'Spectrin, ankyrin or band 3 defects; high MCHC, positive EMA-binding test.']
    ],
    cap: '<b>Overview.</b> Where red cells die determines which labs move. Step through both pathways, then overlay a cause.'
  });
}

const rpiCard = `<div class="scoregrid"><div class="scorecard" id="rpi"><h3>Corrected reticulocyte count and reticulocyte production index</h3>
<div class="calcrow"><label for="rpi-ret">Reticulocytes (%)</label><input id="rpi-ret" type="number" min="0" max="60" step="0.1" value="9"></div>
<div class="calcrow"><label for="rpi-hct">Hematocrit (%)</label><input id="rpi-hct" type="number" min="5" max="70" step="1" value="30"></div>
<div class="score-out"><div class="smallcaps">Corrected retic % · maturation factor · RPI</div><div class="score" id="rpi-total">-</div><div class="interp" id="rpi-interp"></div></div>
<button class="btn-reset" type="button" data-reset="rpi">Reset to example</button>
<p class="note">Corrected reticulocytes = retic % × Hct / 45. Maturation factor by hematocrit: ≥ 40% → 1.0, 30–39% → 1.5, 20–29% → 2.0, &lt; 20% → 2.5 (reticulocytes released early stay longer in the blood). Many labs now report absolute reticulocyte counts, which avoid the correction.</p></div>
<div class="scorecard"><h3>Using the result</h3><ul class="checklist"><li>RPI above about 2: marrow is responding (hemolysis or blood loss).</li><li>RPI below about 2 with anemia: production problem (iron, B₁₂/folate, EPO, marrow).</li><li>A low RPI in known hemolysis: think parvovirus B19, folate deficiency or marrow involvement.</li></ul></div></div>`;
export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{rpi:function(){
  var r=num('rpi-ret'),h=num('rpi-hct');
  if(![r,h].every(isFinite)||h<=0){$('rpi-total').textContent='-';$('rpi-interp').textContent='Enter reticulocyte % and hematocrit.';return;}
  var c=r*h/45,m=h>=40?1:h>=30?1.5:h>=20?2:2.5,i=c/m;
  $('rpi-total').textContent=c.toFixed(1)+'% · '+m+' · '+i.toFixed(1);
  $('rpi-interp').innerHTML=(i>=2?tier('low','Adequate marrow response')+' Consistent with hemolysis or recovery from blood loss.':tier('high','Inadequate response')+' Consider a production problem (iron, B₁₂/folate, EPO, marrow).');
}});
</script>
`;

export const hemolysis = () => section({
  id: 'heme-hemolysis', label: 'Section 6', title: 'Hemoglobin breakdown and hemolysis',
  t30: [
    'Hemolysis labs: LDH ↑, unconjugated bilirubin ↑, haptoglobin ↓, reticulocytes ↑.',
    'Intravascular: very low haptoglobin, hemoglobinuria, hemosiderinuria, very high LDH.',
    'DAT positive: immune (IgG warm, C3 cold). DAT negative: MAHA, enzyme, membrane, PNH.',
    'Schistocytes + low platelets: TTP, HUS, DIC until proven otherwise.',
    'G6PD: oxidant trigger, bite cells and Heinz bodies; avoid rasburicase and dapsone.'
  ],
  body: '<div class="grid2">' + card('Smear clues', table(['Cell', 'Suggests'], [
    ['Spherocytes', 'Warm AIHA, hereditary spherocytosis'],
    ['Schistocytes', 'TTP, HUS, DIC, mechanical valves'],
    ['Bite cells, Heinz bodies', 'G6PD deficiency, oxidant drugs'],
    ['Agglutination', 'Cold agglutinins'],
    ['Sickle cells', 'Sickle cell disease']
  ])) + card('Sickle cell disease physiology', ul([
    'HbS polymerizes when deoxygenated; dehydration, acidosis, cold and hypoxia promote sickling.',
    'Vaso-occlusion (pain, acute chest syndrome, stroke, splenic infarction) and chronic hemolysis (low NO, pulmonary hypertension).',
    'Functional asplenia by childhood: encapsulated organism sepsis risk, vaccinate.',
    'Hydroxyurea raises HbF, which does not polymerize.'
  ])) + '</div>' + rpiCard,
  figs: [hemolFig()],
  wrong: [
    ['Red cells tolerated by immune system', 'Warm AIHA', 'IgG autoantibody', 'Spherocytes, DAT IgG', 'Look for CLL, lymphoma, SLE'],
    ['Smooth flow in microvessels', 'MAHA (TTP/HUS)', 'Shear across microthrombi', 'Schistocytes, thrombocytopenia', 'Urgent ADAMTS13'],
    ['NADPH protects against oxidants', 'G6PD deficiency', 'Oxidant drug or infection', 'Acute intravascular hemolysis', 'Bite cells'],
    ['GPI-anchored regulators present', 'PNH', 'PIGA mutation', 'Hemolysis, thrombosis, cytopenias', 'Flow cytometry'],
    ['Deformable red cell membrane', 'Hereditary spherocytosis', 'Spectrin/ankyrin defect', 'Splenomegaly, gallstones', 'High MCHC']
  ],
  boxes: {
    pearl: ['Dark urine with a positive blood dipstick and no red cells on microscopy: hemoglobinuria or myoglobinuria.'],
    pit: ['Testing G6PD activity during acute hemolysis can be falsely normal because reticulocytes have more enzyme.'],
    hy: ['Rasburicase is contraindicated in G6PD deficiency (hemolysis, methemoglobinemia): test before giving it when possible.']
  },
  case: { title: 'Dark urine after an antibiotic', stem: 'A 28-year-old man of Mediterranean ancestry develops dark urine and jaundice 2 days after starting dapsone. Hb falls from 14 to 9 g/dL; the smear shows bite cells.', qa: [
    ['Mechanism?', 'G6PD deficiency: without NADPH, glutathione cannot be regenerated, so oxidant stress denatures hemoglobin (Heinz bodies) and damages membranes.'],
    ['Why is the urine dark?', 'Intravascular hemolysis saturates haptoglobin; free hemoglobin is filtered.']
  ] },
  quiz: { title: 'Hemolysis quiz', qs: [
    { stem: 'Which finding best indicates intravascular hemolysis?', opts: ['Spherocytes', 'Hemosiderinuria', 'Splenomegaly', 'High MCHC'], ans: 'b', exp: 'Filtered hemoglobin is stored and shed by tubular cells.' },
    { stem: 'DAT positive for C3 only, worse in winter, with acrocyanosis:', opts: ['Warm AIHA', 'Cold agglutinin disease', 'PNH', 'G6PD'], ans: 'b', exp: 'IgM fixes complement then dissociates.' },
    { stem: 'Reticulocytes 9%, Hct 30%. The reticulocyte production index is about:', opts: ['1.5', '3', '4', '6'], ans: 'c', exp: 'Corrected = 9 × 30/45 = 6%; maturation factor 1.5; RPI = 4.' },
    { stem: 'Hemolysis with thrombosis in the hepatic veins:', opts: ['Hereditary spherocytosis', 'PNH', 'Warm AIHA', 'G6PD deficiency'], ans: 'b', exp: 'PNH causes thrombosis at unusual sites.' },
    { stem: 'Free hemoglobin causes smooth muscle dystonia (dysphagia, erectile dysfunction) because it:', opts: ['Raises calcium', 'Scavenges nitric oxide', 'Blocks acetylcholine', 'Lowers potassium'], ans: 'b', exp: 'NO depletion.' }
  ] },
  sources: [REF.brodsky, REF.zheng, TEXTS.williamsHem]
});

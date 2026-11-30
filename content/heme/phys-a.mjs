// Hematology physiology, part A: hematopoiesis, coagulation (cell-based), platelets.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

export const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;
export const lines = (x, y, arrL, cls = 'ss', gap = 16, anchor = 'middle') => arrL.map((t, i) => text(x, y + i * gap, t, cls, anchor)).join('');

// ======================= 1. Hematopoiesis =======================
function hemFig() {
  const P = 'fh', OVK = 'aplastic mds jak2 ckd mega';
  const node = (x, y, l, sub, sid) => g({ 'data-s': sid }, box(x - 46, y, 92, 38, sub ? [l, sub] : l, 'box', 'ss'));
  let s = '';
  s += node(320, 24, 'Stem cell', 'self-renews', '1');
  s += node(220, 104, 'Myeloid', 'progenitor', '2') + node(532, 104, 'Lymphoid', 'progenitor', '2');
  s += node(112, 184, 'MEP', '', '3 4') + node(322, 184, 'GMP', '', '5');
  const leaves = [[60, 'Red cells', 'EPO', '3'], [165, 'Platelets', 'TPO', '4'], [270, 'Neutrophils', 'G-CSF', '5'], [375, 'Monocytes', 'M-CSF', '5'], [480, 'B cells', '', '2'], [585, 'T cells', '', '2']];
  leaves.forEach(([x, l, c, sid]) => { s += node(x, 268, l, c, sid); });
  s += arr(306, 62, 236, 102, P) + arr(334, 62, 520, 102, P) + arr(204, 142, 124, 182, P) + arr(236, 142, 310, 182, P);
  s += arr(100, 222, 66, 266, P) + arr(124, 222, 160, 266, P) + arr(310, 222, 276, 266, P) + arr(334, 222, 370, 266, P) + arr(520, 142, 486, 266, P) + arr(544, 142, 580, 266, P);
  s += g({ 'data-s': '3', 'data-only': '3' }, text(60, 330, 'kidney, hypoxia (HIF)', 'ss horm', 'start'));
  s += g({ 'data-s': '4', 'data-only': '4' }, text(120, 330, 'liver; cleared by platelets', 'ss horm', 'start'));
  s += g({ 'data-ov': 'aplastic' }, ring(274, 24, 92, 38));
  s += sumBox('aplastic', 344, 'Aplastic anemia: stem cell failure (immune, drugs, viruses, PNH overlap)', 'pancytopenia, empty marrow, low reticulocytes');
  s += g({ 'data-ov': 'mds' }, ring(174, 104, 92, 38) + ring(66, 184, 92, 38) + ring(276, 184, 92, 38));
  s += sumBox('mds', 344, 'Myelodysplastic syndromes: clonal, ineffective myelopoiesis', 'cytopenias with a cellular, dysplastic marrow; older adults; risk of AML');
  s += g({ 'data-ov': 'jak2' }, ring(14, 268, 92, 38) + ring(119, 268, 92, 38));
  s += sumBox('jak2', 344, 'Myeloproliferative neoplasms (JAK2 V617F, CALR, MPL)', 'cytokine-independent signaling: PV (red cells), ET (platelets), myelofibrosis');
  s += g({ 'data-ov': 'ckd' }, xm(60, 287, 9));
  s += sumBox('ckd', 344, 'CKD anemia: EPO deficiency (+ hepcidin-driven iron restriction)', 'normocytic, low reticulocytes; ESAs and iron; see the renal page');
  s += sumBox('mega', 344, 'B₁₂ / folate deficiency: impaired DNA synthesis in all lineages', 'macrocytosis, hypersegmented neutrophils, ineffective erythropoiesis (high LDH)');
  s += g({ 'data-ov': 'mega' }, ring(274, 24, 92, 38));
  return pfig({
    id: 'pf-hemato', prefix: P, title: 'Hematopoiesis and growth factors', tag: 'Stepwise · marrow overlays', w: 640, h: 400,
    label: 'Hematopoietic lineage tree with growth factors', desc: 'A stem cell gives rise to myeloid and lymphoid progenitors; the myeloid branch splits into megakaryocyte–erythroid and granulocyte–monocyte progenitors that produce red cells (erythropoietin), platelets (thrombopoietin), neutrophils (G-CSF) and monocytes, with overlays for aplastic anemia, myelodysplasia, myeloproliferative neoplasms, CKD anemia and megaloblastic anemia.',
    svg: s,
    steps: [
      ['Stem cell', 'A small pool of hematopoietic stem cells self-renews and produces all blood lineages. Failure of this pool causes aplastic anemia.'],
      ['Commitment', 'Progenitors commit to myeloid or lymphoid fates; lymphoid cells mature in marrow (B) and thymus (T).'],
      ['Erythropoietin', 'Peritubular kidney cells make EPO in response to hypoxia (HIF signaling). EPO keeps erythroid precursors alive; red cell output can rise several-fold. Reticulocytes appear within days.'],
      ['Thrombopoietin', 'TPO is made constitutively by the liver and cleared by binding to platelets and megakaryocytes: fewer platelets leave more free TPO to drive production.'],
      ['G-CSF and the neutrophil pool', 'G-CSF drives neutrophil production and release. A large marginated pool explains rapid rises with steroids, epinephrine or exercise (demargination).']
    ],
    overlays: [
      ['aplastic', 'Aplastic anemia', 'Immune destruction of stem cells (most), drugs, viruses, radiation. Pancytopenia with a hypocellular marrow; small PNH clones are common.'],
      ['mds', 'MDS', 'Clonal stem cell disorder with dysplasia and ineffective hematopoiesis; macrocytosis is common. Risk of transformation to AML.'],
      ['jak2', 'MPN (JAK2)', 'Activating mutations make EPO and TPO receptor signaling constitutive. Thrombosis (including unusual sites such as splanchnic veins) is the main early risk.'],
      ['ckd', 'CKD anemia', 'Inappropriately low EPO for the hemoglobin, plus iron restriction from hepcidin. HIF stabilizers and ESAs act on this pathway.'],
      ['mega', 'Megaloblastic', 'B₁₂ or folate deficiency slows DNA synthesis: large cells, intramedullary destruction (high LDH, high indirect bilirubin), sometimes pancytopenia. B₁₂ deficiency also causes neurological disease.']
    ],
    cap: '<b>Overview.</b> One stem cell pool, several growth factors. Step through the tree, then overlay a marrow disorder.'
  });
}

export const hemato = () => section({
  id: 'heme-hemato', label: 'Section 1', title: 'Hematopoiesis, growth factors and the reticulocyte response',
  t30: [
    'EPO (kidney, hypoxia) drives red cells; TPO (liver, cleared by platelets) drives platelets; G-CSF drives neutrophils.',
    'Reticulocytes tell you whether the marrow is responding: high in hemolysis and bleeding, low in production failure.',
    'Pancytopenia: think marrow (aplasia, infiltration, MDS, B₁₂/folate) or spleen (sequestration).',
    'JAK2, CALR or MPL mutations make growth-factor signaling constitutive in MPNs.',
    'Steroids, epinephrine and exercise raise neutrophils by demargination within hours.'
  ],
  body: '<div class="grid2">' + card('Anemia by mechanism', table(['Mechanism', 'Reticulocytes', 'Examples'], [
    ['Underproduction', 'Low', 'Iron, B₁₂/folate deficiency, CKD, marrow failure, inflammation'],
    ['Destruction (hemolysis)', 'High', 'AIHA, MAHA, G6PD, spherocytosis, PNH'],
    ['Blood loss', 'High (after days)', 'GI, gynecologic, trauma'],
    ['Sequestration', 'Variable', 'Hypersplenism (portal hypertension)']
  ])) + card('Red cell indices', ul([
    'Microcytic: iron deficiency, thalassemia trait, anemia of inflammation (late), sideroblastic.',
    'Normocytic: CKD, inflammation, early iron deficiency, marrow infiltration, acute bleeding, hemolysis (retics high).',
    'Macrocytic: B₁₂/folate deficiency, alcohol, liver disease, hypothyroidism, MDS, drugs (hydroxyurea, methotrexate), reticulocytosis.',
    def('RDW', 'Red cell distribution width: variation in red cell size. Rises early in iron deficiency and in mixed deficiencies.') + ' rises early in iron deficiency.'
  ])) + '</div>',
  figs: [hemFig()],
  wrong: [
    ['Stem cells replenish all lines', 'Aplastic anemia', 'Immune or toxic stem cell loss', 'Pancytopenia, empty marrow', 'Check for PNH clone'],
    ['EPO matches oxygen delivery', 'Anemia of CKD', 'Low EPO, hepcidin-driven iron restriction', 'Normocytic anemia, low retics', 'Replete iron before ESAs'],
    ['Cytokine-dependent signaling', 'Polycythemia vera', 'JAK2 V617F', 'High Hct, pruritus after bathing, splenomegaly, thrombosis', 'EPO low (unlike secondary erythrocytosis)'],
    ['Normal DNA synthesis', 'B₁₂ deficiency', 'Pernicious anemia, metformin, PPI, bariatric surgery', 'Macrocytosis, neuropathy, glossitis', 'Methylmalonic acid and homocysteine both high'],
    ['Clonal stability', 'MDS', 'Clonal dysplasia', 'Cytopenias, macrocytosis, older age', 'Transfusion-dependent anemia common']
  ],
  boxes: {
    pearl: ['Folate deficiency raises homocysteine only; B₁₂ deficiency raises homocysteine and methylmalonic acid.'],
    pit: ['Treating B₁₂ deficiency with folate alone can correct the anemia while neurological damage progresses.'],
    hy: ['Erythrocytosis with low EPO suggests polycythemia vera; with high EPO, look for hypoxia, OSA, testosterone, SGLT2 inhibitors or an EPO-secreting tumor.']
  },
  case: { title: 'Itching after a shower', stem: 'A 62-year-old has Hct 58%, platelets 620 × 10⁹/L, splenomegaly and itching after hot showers. EPO is low.', qa: [
    ['Mechanism?', 'Clonal JAK2 V617F signaling drives red cell production independent of EPO, which is suppressed: polycythemia vera.'],
    ['Main risk?', 'Thrombosis, arterial and venous, including splanchnic veins.']
  ] },
  quiz: { title: 'Hematopoiesis quiz', qs: [
    { stem: 'Where is erythropoietin mainly produced?', opts: ['Liver', 'Kidney', 'Bone marrow', 'Spleen'], ans: 'b', exp: 'Peritubular interstitial cells of the kidney, in response to hypoxia.' },
    { stem: 'TPO levels in immune thrombocytopenia are usually:', opts: ['Very high', 'Normal or only mildly raised', 'Undetectable', 'Same as in aplastic anemia'], ans: 'b', exp: 'Megakaryocyte mass is preserved and binds TPO; in aplasia TPO is very high.' },
    { stem: 'Neutrophilia within hours of prednisone is due to:', opts: ['New production', 'Demargination and reduced egress to tissues', 'Infection', 'Splenic release'], ans: 'b', exp: 'The marginated pool shifts into circulation.' },
    { stem: 'Erythrocytosis with a low EPO level suggests:', opts: ['Sleep apnea', 'Polycythemia vera', 'Testosterone use', 'Renal cell carcinoma'], ans: 'b', exp: 'Secondary causes raise EPO.' },
    { stem: 'Macrocytosis with high methylmalonic acid suggests:', opts: ['Folate deficiency', 'B₁₂ deficiency', 'Alcohol', 'MDS'], ans: 'b', exp: 'MMA rises only in B₁₂ deficiency.' }
  ] },
  links: '<a href="../renal/physiology.html#renal-gfr">renal: EPO and CKD</a>',
  sources: [TEXTS.hoffmanHem, TEXTS.williamsHem]
});

// ======================= 2. Coagulation =======================
function coagFig() {
  const P = 'fk', OVK = 'warf hep doac hemo dic liver';
  const panel = (x, title, ls, sid) => g({ 'data-s': sid }, `<rect x="${x}" y="36" width="190" height="190" rx="12" class="tis" fill-opacity=".55"/>` + text(x + 95, 58, title, 'sh') + lines(x + 95, 86, ls));
  let s = '';
  s += panel(20, 'Initiation', ['TF-bearing cell', '(fibroblast, monocyte)', 'TF–VIIa → Xa, IXa', 'Xa–Va → a little', 'thrombin'], '1');
  s += panel(225, 'Amplification', ['Thrombin activates', 'platelets', 'V → Va, VIII → VIIIa', '(released from vWF)', 'XI → XIa'], '2');
  s += panel(430, 'Propagation', ['Activated platelet', 'IXa–VIIIa (tenase) → Xa', 'Xa–Va (prothrombinase)', '→ thrombin burst', 'fibrinogen → fibrin'], '3');
  s += arr(212, 130, 222, 130, P) + arr(417, 130, 427, 130, P);
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': OVK }, box(20, 240, 600, 56, ['PT/INR: VII (+ X, V, II, fibrinogen) — warfarin, liver, vitamin K', 'aPTT: XII, XI, IX, VIII (+ common) — heparin, hemophilia, lupus anticoagulant'], 'box', 'ss'));
  s += g({ 'data-s': '5', 'data-only': '5', 'data-ovhide': OVK }, box(20, 240, 600, 56, ['Brakes: antithrombin (IIa, Xa), protein C + S (inactivate Va, VIIIa), TFPI (TF–VIIa–Xa)', 'thrombomodulin turns thrombin into a protein C activator on intact endothelium'], 'box', 'ss'));
  s += g({ 'data-ov': 'warf' }, ring(20, 36, 190, 190));
  s += sumBox('warf', 310, 'Warfarin: vitamin K–dependent II, VII, IX, X (and proteins C, S)', 'INR rises first (VII has the shortest half-life); early protein C fall → skin necrosis risk');
  s += g({ 'data-ov': 'hep' }, ring(430, 36, 190, 190));
  s += sumBox('hep', 310, 'Heparins work through antithrombin', 'UFH: IIa and Xa (aPTT, anti-Xa); LMWH: mostly Xa; fondaparinux: Xa only');
  s += g({ 'data-ov': 'doac' }, xm(520, 150, 10));
  s += sumBox('doac', 310, 'DOACs: direct Xa (apixaban, rivaroxaban, edoxaban) or IIa (dabigatran)', 'PT/aPTT unreliable for level; use drug-specific assays; renal clearance matters');
  s += g({ 'data-ov': 'hemo' }, xm(470, 134, 10));
  s += sumBox('hemo', 310, 'Hemophilia A (VIII) or B (IX): tenase fails on the platelet', 'initiation works but no thrombin burst: aPTT long, PT normal; joint and muscle bleeds');
  s += g({ 'data-ov': 'dic' }, ring(20, 36, 600, 190));
  s += sumBox('dic', 310, 'DIC: widespread TF exposure (sepsis, trauma, APL, obstetric)', 'factors and platelets consumed: PT ↑, fibrinogen ↓, platelets ↓, D-dimer ↑↑');
  s += sumBox('liver', 310, 'Liver disease: pro- and anticoagulants both fall ("rebalanced")', 'INR overstates bleeding risk; VIII and vWF are high; thrombosis still occurs');
  return pfig({
    id: 'pf-coag', prefix: P, title: 'Cell-based model of coagulation', tag: 'Stepwise · anticoagulant overlays', w: 640, h: 366,
    label: 'Initiation, amplification and propagation of coagulation', desc: 'Three panels: initiation on a tissue-factor–bearing cell producing a small amount of thrombin, amplification on platelets activating cofactors, and propagation with tenase and prothrombinase complexes generating a thrombin burst and fibrin, with lab-test and natural-anticoagulant panels and overlays for warfarin, heparins, direct oral anticoagulants, hemophilia, DIC and liver disease.',
    svg: s,
    steps: [
      ['Initiation', 'Injury exposes tissue factor on cells outside the vessel. TF–VIIa activates X and IX; Xa with Va generates a small amount of thrombin (Hoffman &amp; Monroe 2001).'],
      ['Amplification', 'That thrombin activates platelets, releases VIII from von Willebrand factor and activates V, VIII and XI: the stage is set on the platelet surface.'],
      ['Propagation', 'On activated platelets, IXa–VIIIa (tenase) makes Xa, and Xa–Va (prothrombinase) produces a burst of thrombin that converts fibrinogen to fibrin, cross-linked by XIIIa.'],
      ['The tests are test-tube artifacts', 'PT starts with TF (VII); aPTT starts with contact factors (XII, XI). They map onto the cascade, not the body: XII deficiency prolongs the aPTT without bleeding.'],
      ['Natural anticoagulants', 'Antithrombin, the protein C/S system and TFPI keep clotting local. Deficiencies (and factor V Leiden resistance to protein C) cause thrombophilia.']
    ],
    overlays: [
      ['warf', 'Warfarin', 'Blocks vitamin K epoxide reductase. Full anticoagulant effect takes days as II and X fall; bridging is used when immediate anticoagulation is needed. Vitamin K and prothrombin complex concentrate reverse it.'],
      ['hep', 'Heparins', 'Accelerate antithrombin. Protamine fully reverses UFH, partially LMWH. HIT is an antibody to PF4–heparin complexes causing thrombocytopenia and thrombosis (ASH 2018).'],
      ['doac', 'DOACs', 'Direct inhibitors of Xa or thrombin. Specific reversal agents exist (andexanet for Xa inhibitors, idarucizumab for dabigatran); dabigatran is dialyzable.'],
      ['hemo', 'Hemophilia', 'X-linked; carriers can bleed. Mixing study corrects (unlike an inhibitor). Acquired hemophilia (autoantibody to VIII) presents with large soft tissue bleeds in older adults.'],
      ['dic', 'DIC', 'Thrombin generation outstrips control: microthrombi and consumption bleeding. Treat the cause; replace selectively when bleeding.'],
      ['liver', 'Liver disease', 'Low factors and low anticoagulants (protein C, antithrombin) with high VIII and vWF. Prophylactic plasma to "correct" the INR before procedures is not supported.']
    ],
    cap: '<b>Overview.</b> Coagulation happens on cell surfaces in three overlapping phases. Step through, then overlay a drug or disease to see where it acts.'
  });
}

export const coag = () => section({
  id: 'heme-coag', label: 'Section 2', title: 'Coagulation: the cell-based model, lab tests and anticoagulants',
  t30: [
    'Initiation (TF–VIIa) → amplification (platelets, cofactors) → propagation (tenase, prothrombinase) → thrombin burst.',
    'PT/INR: VII + common pathway (warfarin, liver, vitamin K). aPTT: XII, XI, IX, VIII + common (heparin, hemophilia).',
    'Mixing study corrects → factor deficiency; does not correct → inhibitor (lupus anticoagulant, factor antibody).',
    'Antithrombin, proteins C/S and TFPI are the brakes.',
    'Liver disease rebalances hemostasis: INR does not predict procedural bleeding well.'
  ],
  body: '<div class="grid2">' + card('Isolated prolonged clotting times', table(['Pattern', 'Think of'], [
    ['PT only', 'Warfarin, vitamin K deficiency, early liver disease, VII deficiency'],
    ['aPTT only', 'Heparin, hemophilia A/B, vWD (low VIII), XI or XII deficiency, lupus anticoagulant'],
    ['Both', 'DIC, liver disease, high-dose anticoagulants, II, V, X or fibrinogen deficiency'],
    ['Neither, but bleeding', 'Platelet dysfunction, vWD, XIII deficiency, vascular causes']
  ])) + card('Anticoagulant monitoring and reversal', table(['Drug', 'Monitor', 'Reversal'], [
    ['Warfarin', 'INR', 'Vitamin K, 4-factor PCC'],
    ['UFH', 'aPTT or anti-Xa', 'Protamine'],
    ['LMWH', 'Anti-Xa (renal failure, obesity, pregnancy)', 'Protamine (partial)'],
    ['Xa inhibitors', 'Drug-calibrated anti-Xa', 'Andexanet alfa or PCC'],
    ['Dabigatran', 'Dilute thrombin time', 'Idarucizumab; dialysis']
  ])) + '</div>',
  figs: [coagFig()],
  wrong: [
    ['Tenase on platelets', 'Hemophilia A/B', 'VIII or IX deficiency', 'Hemarthroses, muscle bleeds, aPTT ↑', 'Mixing study corrects'],
    ['Local thrombin generation', 'DIC', 'Systemic TF exposure', 'Bleeding and thrombosis, low fibrinogen', 'APL, sepsis, amniotic fluid, trauma'],
    ['Vitamin K recycling', 'Warfarin or vitamin K deficiency', 'Low II, VII, IX, X', 'INR ↑, bleeding', 'Malnutrition, antibiotics, cholestasis'],
    ['Heparin–PF4 tolerated', 'Heparin-induced thrombocytopenia', 'IgG to PF4–heparin activates platelets', 'Platelet fall 5–10 days after heparin, thrombosis', 'Stop all heparin; non-heparin anticoagulant'],
    ['Phospholipid-dependent tests normal', 'Antiphospholipid syndrome', 'Antibodies to phospholipid–protein complexes', 'aPTT ↑ but thrombosis, pregnancy loss', 'DOACs inferior in high-risk APS']
  ],
  boxes: {
    pearl: ['A prolonged aPTT with thrombosis, not bleeding: lupus anticoagulant.', 'Factor VIII is an acute-phase reactant and is made by endothelium: high in liver disease, low in DIC.'],
    pit: ['In HIT, giving warfarin before platelets recover can cause venous limb gangrene (protein C falls first).'],
    hy: ['Before procedures in cirrhosis, measure fibrinogen and platelets rather than chasing the INR.']
  },
  case: { title: 'Bleeding after dental extraction', stem: 'A 24-year-old man has prolonged bleeding after a tooth extraction. aPTT 52 s (normal up to 35), PT normal, platelets normal. aPTT corrects with 1:1 mixing.', qa: [
    ['Where is the defect?', 'Intrinsic factors (VIII, IX, XI) or vWF (carrier of VIII); mixing correction implies deficiency, not an inhibitor.'],
    ['Next tests?', 'Factor VIII, IX and XI levels and von Willebrand studies.']
  ] },
  quiz: { title: 'Coagulation quiz', qs: [
    { stem: 'Which factor\'s fall explains the early INR rise on warfarin?', opts: ['II', 'VII', 'IX', 'X'], ans: 'b', exp: 'Factor VII has the shortest half-life (about 6 hours).' },
    { stem: 'Isolated prolonged aPTT that does not correct on mixing, with a history of thrombosis:', opts: ['Hemophilia A', 'Lupus anticoagulant', 'Vitamin K deficiency', 'Factor VII deficiency'], ans: 'b', exp: 'An inhibitor that prolongs phospholipid-dependent tests in vitro but is prothrombotic.' },
    { stem: 'Platelet count falls by 60% on day 7 of heparin with a new DVT. Next step:', opts: ['Continue heparin', 'Switch to LMWH', 'Stop all heparin and start a non-heparin anticoagulant', 'Transfuse platelets'], ans: 'c', exp: 'High-probability HIT: stop heparin including LMWH and flushes (ASH 2018).' },
    { stem: 'In the cell-based model, the thrombin burst occurs on:', opts: ['Endothelial cells', 'Tissue factor–bearing fibroblasts', 'Activated platelets', 'Red cells'], ans: 'c', exp: 'Tenase and prothrombinase assemble on the activated platelet surface.' },
    { stem: 'Which test best reflects heparin effect in a patient with a lupus anticoagulant?', opts: ['aPTT', 'Anti-Xa level', 'PT', 'Bleeding time'], ans: 'b', exp: 'The baseline aPTT is already prolonged.' }
  ] },
  sources: [REF.hoffman, REF.cuker, REF.ortel, TEXTS.hoffmanHem]
});

// ======================= 3. Platelets =======================
function pltFig() {
  const P = 'fp', OVK = 'asa p2y12 gp vwd bss glanz uremia';
  const plt = (x, y, r = 18, cls = 'horm') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}" fill-opacity=".35" stroke-width="1.5"/>`;
  let s = '';
  s += text(320, 36, 'Vessel lumen (flow →)', 'ss');
  s += `<rect x="20" y="300" width="80" height="22" rx="6" class="tis"/><rect x="330" y="300" width="290" height="22" rx="6" class="tis"/>` + text(60, 316, 'endothelium', 'ss') + text(560, 316, 'endothelium', 'ss');
  s += `<path d="M100 330 C140 322 180 338 220 328 C260 320 300 336 330 328" fill="none" style="stroke:var(--c-tisln)" stroke-width="4"/>` + text(214, 352, 'exposed subendothelial collagen', 'ss');
  s += g({ 'data-s': '1' }, plt(150, 270) + `<path d="M150 288 L150 322" style="stroke:var(--c-art)" stroke-width="3"/>` + text(150, 230, 'GPIb–vWF', 'sl') + text(150, 246, 'tethers platelet', 'ss'));
  s += g({ 'data-s': '2' }, plt(260, 268, 20) + `<path d="M250 250 L240 238 M270 250 L282 238 M278 268 L294 268" style="stroke:var(--c-horm)" stroke-width="2"/>` + text(262, 306, 'GPVI–collagen: activation', 'ss'));
  s += g({ 'data-s': '3' }, arr(276, 250, 330, 180, P, 'horm') + arr(260, 246, 260, 160, P, 'horm') + text(340, 176, 'ADP → P2Y12', 'ion horm', 'start') + text(254, 150, 'TXA₂ (COX-1)', 'ion horm', 'end'));
  s += g({ 'data-s': '4' }, plt(430, 272) + plt(470, 250) + plt(510, 272) + plt(470, 292) + `<path d="M446 266 L456 258 M486 258 L496 266 M452 284 L460 288 M488 288 L496 282" style="stroke:var(--c-ink)" stroke-width="2"/>` + text(470, 206, 'GPIIb/IIIa–fibrinogen', 'sl') + text(470, 222, 'bridges platelets', 'ss'));
  s += g({ 'data-s': '5' }, text(470, 120, 'Activated surface hosts', 'sl') + text(470, 136, 'tenase + prothrombinase', 'ss'));
  s += g({ 'data-ov': 'asa' }, `<line x1="232" y1="140" x2="252" y2="160" class="xmark"/><line x1="232" y1="160" x2="252" y2="140" class="xmark"/>`);
  s += sumBox('asa', 362, 'Aspirin: irreversible COX-1 acetylation → no TXA₂ for the platelet\'s life', 'effect lasts about 7–10 days (platelet lifespan)');
  s += g({ 'data-ov': 'p2y12' }, xm(380, 172, 9));
  s += sumBox('p2y12', 362, 'P2Y12 inhibitors (clopidogrel, prasugrel, ticagrelor, cangrelor)', 'block ADP amplification; clopidogrel needs CYP2C19 activation');
  s += g({ 'data-ov': 'gp' }, xm(470, 270, 10));
  s += sumBox('gp', 362, 'GPIIb/IIIa inhibitors (eptifibatide, tirofiban)', 'block the final common aggregation step; IV only');
  s += g({ 'data-ov': 'vwd' }, xm(150, 305, 9));
  s += sumBox('vwd', 362, 'von Willebrand disease: low or dysfunctional vWF', 'mucosal bleeding; VIII may be low; desmopressin releases stored vWF (type 1)');
  s += g({ 'data-ov': 'bss' }, `<circle cx="150" cy="270" r="26" class="ovfill"/>`);
  s += sumBox('bss', 362, 'Bernard–Soulier: GPIb deficiency', 'giant platelets, thrombocytopenia, no adhesion to vWF');
  s += g({ 'data-ov': 'glanz' }, `<circle cx="470" cy="270" r="44" class="ovfill"/>`);
  s += sumBox('glanz', 362, 'Glanzmann thrombasthenia: GPIIb/IIIa deficiency', 'normal count and size; no aggregation with any agonist except ristocetin');
  s += sumBox('uremia', 362, 'Uremic platelet dysfunction', 'impaired adhesion and aggregation in advanced kidney failure: dialysis, desmopressin, correct anemia');
  s += g({ 'data-ov': 'uremia' }, `<circle cx="150" cy="270" r="26" class="ovfill"/><circle cx="470" cy="270" r="44" class="ovfill"/>`);
  return pfig({
    id: 'pf-plt', prefix: P, title: 'Platelet adhesion, activation and aggregation', tag: 'Stepwise · antiplatelet and disorder overlays', w: 640, h: 418,
    label: 'Platelets adhering to exposed collagen and aggregating', desc: 'A gap in the endothelium exposes collagen; a platelet tethers through GPIb to von Willebrand factor, another is activated by collagen through GPVI and releases ADP and thromboxane, and an aggregate forms through GPIIb/IIIa and fibrinogen, with overlays for aspirin, P2Y12 inhibitors, GPIIb/IIIa inhibitors, von Willebrand disease, Bernard–Soulier syndrome, Glanzmann thrombasthenia and uremia.',
    svg: s,
    steps: [
      ['Adhesion', 'At arterial shear, GPIb on platelets binds von Willebrand factor stuck to exposed collagen, slowing and tethering the platelet.'],
      ['Activation', 'GPVI binding to collagen (and thrombin through PAR receptors) activates the platelet: shape change, granule release, phosphatidylserine exposure.'],
      ['Amplification', 'Released ADP (P2Y12) and newly made thromboxane A₂ (COX-1) recruit and activate nearby platelets.'],
      ['Aggregation', 'Activated GPIIb/IIIa binds fibrinogen (and vWF), bridging platelets into a plug.'],
      ['Link to coagulation', 'The activated platelet surface is where tenase and prothrombinase assemble for the thrombin burst.']
    ],
    overlays: [
      ['asa', 'Aspirin', 'Irreversible; new platelets restore function, about 10% per day.'],
      ['p2y12', 'P2Y12', 'Clopidogrel is a prodrug (CYP2C19); ticagrelor is reversible and does not need activation.'],
      ['gp', 'GPIIb/IIIa', 'Potent; can cause acute thrombocytopenia.'],
      ['vwd', 'vWD', 'The commonest inherited bleeding disorder: heavy menstrual bleeding, epistaxis, bleeding after dental work.'],
      ['bss', 'Bernard–Soulier', 'Large platelets on the smear; ristocetin aggregation absent.'],
      ['glanz', 'Glanzmann', 'Severe mucocutaneous bleeding with a normal platelet count.'],
      ['uremia', 'Uremia', 'Multifactorial (uremic toxins, anemia, vWF dysfunction). Bleeding improves with dialysis, desmopressin and correcting anemia.']
    ],
    cap: '<b>Overview.</b> Adhesion, activation, amplification, aggregation. Step through, then overlay a drug or disorder at its target.'
  });
}

export const plt = () => section({
  id: 'heme-plt', label: 'Section 3', title: 'Platelets: adhesion, activation, aggregation and antiplatelet drugs',
  t30: [
    'GPIb–vWF adhesion → GPVI activation → ADP/TXA₂ amplification → GPIIb/IIIa–fibrinogen aggregation.',
    'Aspirin (COX-1, irreversible), P2Y12 inhibitors (ADP), GPIIb/IIIa inhibitors (final step).',
    'Platelet-type bleeding is mucocutaneous (epistaxis, gums, menorrhagia, petechiae); factor-type is deep (joints, muscles).',
    'vWD is the commonest inherited bleeding disorder.',
    'Uremia impairs platelet function: dialysis and desmopressin help.'
  ],
  body: '<div class="grid2">' + card('Thrombocytopenia by mechanism', table(['Mechanism', 'Examples'], [
    ['Decreased production', 'Marrow failure, B₁₂/folate, alcohol, chemotherapy'],
    ['Increased destruction (immune)', 'ITP, drug-induced, HIT (thrombotic), post-transfusion purpura'],
    ['Consumption', 'DIC, TTP, HUS'],
    ['Sequestration', 'Hypersplenism'],
    ['Spurious', 'EDTA clumping: repeat in citrate']
  ])) + card('TTP physiology', ul([
    'Severe ADAMTS13 deficiency (usually an autoantibody) leaves ultra-large vWF multimers uncleaved: platelet-rich microthrombi.',
    'Microangiopathic hemolysis with schistocytes and thrombocytopenia; organ ischemia (brain, heart, kidney less than in HUS).',
    'ISTH 2020 recommends ADAMTS13 testing and pretest probability assessment (e.g. PLASMIC or French score).',
    'Platelet transfusion is generally avoided unless there is life-threatening bleeding.'
  ])) + '</div>',
  figs: [pltFig()],
  wrong: [
    ['Adequate vWF', 'von Willebrand disease', 'Quantitative (type 1, 3) or qualitative (type 2) vWF defect', 'Mucocutaneous bleeding', 'Desmopressin for type 1'],
    ['ADAMTS13 cleaves vWF', 'TTP', 'Anti-ADAMTS13 antibody', 'MAHA, thrombocytopenia, neurological symptoms', 'Plasma exchange urgently'],
    ['Platelets ignore heparin', 'HIT', 'PF4–heparin antibodies activate platelets', 'Thrombocytopenia with thrombosis', 'Not a bleeding disorder'],
    ['Peripheral survival normal', 'ITP', 'Autoantibodies, impaired production', 'Isolated thrombocytopenia, petechiae', 'Diagnosis of exclusion'],
    ['Normal platelet function', 'Uremic bleeding', 'Uremic toxins, anemia', 'Oozing at access sites', 'Desmopressin, dialysis']
  ],
  boxes: {
    pearl: ['Petechiae suggest platelet problems; hemarthroses suggest factor problems.', 'Large platelets on the smear: increased turnover (ITP) or Bernard–Soulier.'],
    pit: ['Platelet clumping in EDTA tubes gives a falsely low count; check the smear and repeat in citrate.'],
    hy: ['Stopping clopidogrel early after a coronary stent risks stent thrombosis: involve cardiology before procedures.']
  },
  case: { title: 'Confusion, anemia and low platelets', stem: 'A 38-year-old woman has confusion, platelets 12 × 10⁹/L, Hb 8.1 g/dL, schistocytes, LDH 1,400 U/L and creatinine 1.3 mg/dL.', qa: [
    ['Mechanism?', 'TTP: severe ADAMTS13 deficiency leaves ultra-large vWF multimers that capture platelets into microthrombi.'],
    ['Why is urgent action needed before ADAMTS13 returns?', 'Untreated TTP is often fatal; plasma exchange (with immunosuppression) starts on clinical suspicion.']
  ] },
  quiz: { title: 'Platelet quiz', qs: [
    { stem: 'Which receptor mediates initial platelet adhesion under high shear?', opts: ['GPIIb/IIIa', 'GPIb', 'P2Y12', 'PAR-1'], ans: 'b', exp: 'GPIb binds vWF.' },
    { stem: 'Normal platelet count, absent aggregation to ADP, collagen and epinephrine:', opts: ['Bernard–Soulier', 'Glanzmann thrombasthenia', 'vWD', 'Aspirin'], ans: 'b', exp: 'GPIIb/IIIa is required for all agonist-induced aggregation.' },
    { stem: 'Aspirin\'s antiplatelet effect lasts about:', opts: ['6 hours', '24 hours', '7–10 days', '1 month'], ans: 'c', exp: 'Irreversible COX-1 inhibition for the platelet lifespan.' },
    { stem: 'Severe ADAMTS13 deficiency causes:', opts: ['HUS', 'TTP', 'DIC', 'ITP'], ans: 'b', exp: 'Ultra-large vWF multimers persist.' },
    { stem: 'Best physiological treatment for uremic bleeding before a biopsy:', opts: ['Platelet transfusion', 'Desmopressin', 'Vitamin K', 'Fresh frozen plasma'], ans: 'b', exp: 'Desmopressin releases vWF from endothelium.' }
  ] },
  sources: [REF.zheng, REF.cuker, TEXTS.williamsHem]
});

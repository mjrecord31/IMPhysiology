// Hematology physiology, part E (2026-12 core additions): sickle cell disease and thalassemia; transfusion medicine.
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= 9. Hemoglobinopathies =======================
function hbFig() {
  const P = 'fhb';
  const N = (x, y, t, s, h = 50) => ({ x, y, w: 140, h, t, s });
  const extra = text(20, 26, 'Sickle cell disease (abnormal hemoglobin)', 'sh', 'start') + text(20, 156, 'Thalassemia (too little of one globin chain)', 'sh', 'start');
  return flowFig({
    id: 'pf-hb', P, title: 'Hemoglobinopathies: wrong hemoglobin vs too little of it', tag: 'Stepwise · complication and treatment overlays', bottom: 244, extra,
    nodes: [
      N(20, 40, ['HbS: β6 Glu → Val'], '1'), N(180, 40, ['Low O₂, acidosis,', 'dehydration'], '1'), N(340, 40, ['HbS polymer:', 'rigid sickle cell'], '1'),
      N(500, 34, ['Vaso-occlusion'], '2', 34), N(500, 74, ['Hemolysis'], '2', 34),
      N(20, 170, ['α or β globin', 'gene defect'], '3'), N(180, 170, ['Unpaired chains', 'precipitate'], '3'), N(340, 170, ['Ineffective', 'erythropoiesis'], '4'), N(500, 170, ['Low hepcidin,', 'iron overload'], '5')
    ],
    arrows: [[160, 65, 178, 65, 'k', '1'], [320, 65, 338, 65, 'k', '1'], [480, 58, 498, 52, 'acid', '2'], [480, 72, 498, 90, 'acid', '2'],
      [160, 195, 178, 195, 'k', '3'], [320, 195, 338, 195, 'k', '4'], [480, 195, 498, 195, 'k', '5']],
    ovs: [
      { k: 'hu', l: 'Hydroxyurea', cap: 'Raises fetal hemoglobin, which dilutes HbS and blocks polymer formation.', ring: [176, 36, 308, 58], l1: 'Hydroxyurea raises HbF, which interrupts HbS polymerization', l2: 'fewer pain crises and acute chest episodes; monitor counts; also lowers neutrophils' },
      { k: 'acs', l: 'Acute chest', cap: 'New infiltrate with fever, chest pain or hypoxemia: a leading cause of death in SCD.', ring: [496, 30, 148, 42], l1: 'Acute chest syndrome: new infiltrate + fever, chest pain or hypoxemia', l2: 'antibiotics, oxygen, incentive spirometry, pain control; transfusion (exchange if severe)' },
      { k: 'stroke', l: 'Stroke, spleen', cap: 'Vaso-occlusion in large cerebral arteries and the spleen.', ring: [496, 30, 148, 42], l1: 'Stroke (cerebral vasculopathy) and splenic infarction (autosplenectomy)', l2: 'exchange transfusion for stroke; vaccines and penicillin prophylaxis in children' },
      { k: 'hemo', l: 'Hemolysis', cap: 'Free hemoglobin scavenges nitric oxide: pulmonary hypertension, leg ulcers, gallstones.', ring: [496, 70, 148, 42], l1: 'Chronic hemolysis: anemia, reticulocytosis, pigment gallstones, leg ulcers', l2: 'nitric oxide scavenging → pulmonary hypertension; parvovirus B19 → aplastic crisis' },
      { k: 'trait', l: 'Thal trait', cap: 'Microcytosis with a normal or high red-cell count and normal iron studies.', ring: [16, 166, 148, 58], l1: 'Thalassemia trait: low MCV, normal or high RBC count, little or no anemia', l2: 'β-trait: HbA₂ raised; α-trait: normal electrophoresis. Do not give iron' },
      { k: 'major', l: 'Iron overload', cap: 'Transfusion and low hepcidin both load iron: heart, liver and endocrine damage.', ring: [496, 166, 148, 58], l1: 'Iron overload: transfusions + low hepcidin (high gut absorption)', l2: 'heart failure, cirrhosis, diabetes, hypogonadism: chelation, monitor ferritin and MRI T2*' }
    ],
    steps: [
      ['HbS polymerizes', 'A single amino acid change makes deoxygenated HbS stick together, deforming the red cell.'],
      ['Two consequences', 'Rigid cells block small vessels (pain, organ infarction) and break early (hemolysis).'],
      ['Chain imbalance', 'In thalassemia one globin chain is underproduced; the partner chain has nothing to pair with.'],
      ['Ineffective erythropoiesis', 'Precipitated chains kill red-cell precursors in the marrow; the marrow expands.'],
      ['Iron loading', 'Erythroferrone from the expanded marrow suppresses hepcidin; transfusions add more iron.']
    ],
    label: 'Sickle cell disease and thalassemia pathophysiology',
    desc: 'Two pathways: hemoglobin S polymerizes when deoxygenated, causing vaso-occlusion and hemolysis; in thalassemia a globin gene defect leaves unpaired chains that precipitate, causing ineffective erythropoiesis, low hepcidin and iron overload. Overlays cover hydroxyurea, acute chest syndrome, stroke and splenic infarction, chronic hemolysis, thalassemia trait and iron overload.',
    cap: '<b>Overview.</b> Sickle cell disease is a structural hemoglobin problem; thalassemia is a quantity problem. Step through, then overlay a complication.'
  });
}

export const hbpath = () => section({
  id: 'heme-hbpath', label: 'Section 9', title: 'Sickle cell disease and thalassemia',
  t30: [
    'Sickle cell: HbS polymerizes when deoxygenated → rigid cells → vaso-occlusion and hemolysis.',
    'Triggers: hypoxia, acidosis, dehydration, cold, infection.',
    'Acute chest syndrome, stroke, splenic sequestration and infection kill: treat early and aggressively.',
    'Thalassemia: too little α or β chain; unpaired chains destroy precursors (ineffective erythropoiesis).',
    'Microcytosis with a normal or high red-cell count and normal iron = thalassemia trait; do not give iron.'
  ],
  body: card('Core physiology', ul([
    'HbS (β6 glutamate → valine) forms long polymers when it gives up oxygen. Cells become rigid, sticky and dehydrated. Polymerization is slowed by HbF and accelerated by low pH, low oxygen and high HbS concentration.',
    'Vaso-occlusion involves sickled cells, adhesion molecules on endothelium, neutrophils and platelets, which is why anti-adhesion and anti-inflammatory strategies help.',
    `Hemolysis releases free hemoglobin that scavenges nitric oxide (vasoconstriction, pulmonary hypertension). The spleen infarcts in childhood (${def('functional asplenia', 'Loss of splenic function despite a spleen being present, leaving patients at risk of encapsulated bacteria such as pneumococcus.')}), so encapsulated bacteria are a lifelong threat.`,
    'Thalassemia: α-thalassemia depends on how many of 4 α genes are lost (1 silent, 2 trait, 3 HbH disease, 4 hydrops). β-thalassemia ranges from trait to transfusion-dependent major. Ineffective erythropoiesis expands the marrow (bone deformity, extramedullary hematopoiesis) and suppresses hepcidin.'
  ])) + table(['Test', 'Iron deficiency', 'Thalassemia trait', 'Anemia of inflammation'], [
    ['MCV', 'Low', 'Very low for the Hb', 'Normal or low'],
    ['RBC count', 'Low', 'Normal or high', 'Low'],
    ['Ferritin', 'Low', 'Normal', 'Normal or high'],
    ['RDW', 'High', 'Normal or mildly high', 'Normal'],
    ['Electrophoresis', 'Normal', 'HbA₂ raised in β-trait', 'Normal']
  ]),
  figs: [hbFig()],
  wrong: [
    ['HbA stays soluble', 'Vaso-occlusive crisis', 'HbS polymerization + adhesion', 'Severe pain in bones, chest, abdomen', 'Opioids within an hour of arrival; fluids, oxygen if hypoxemic'],
    ['Pulmonary microcirculation patent', 'Acute chest syndrome', 'Infection, fat embolism, infarction', 'Fever, chest pain, new infiltrate, hypoxemia', 'Transfusion for severe or worsening disease'],
    ['Spleen filters bacteria', 'Functional asplenia', 'Repeated splenic infarction', 'Pneumococcal sepsis', 'Fever in SCD is an emergency'],
    ['Balanced globin synthesis', 'β-thalassemia major', 'Absent β chains', 'Severe anemia from infancy, marrow expansion', 'Transfusion + chelation; gene therapy options'],
    ['Hepcidin limits absorption', 'Iron overload', 'Transfusion, low hepcidin', 'Heart failure, cirrhosis, diabetes', 'Chelation; cardiac MRI T2*']
  ],
  boxes: {
    pearl: ['Hemoglobin falling with low reticulocytes in SCD: parvovirus B19 aplastic crisis.'],
    pit: ['Treating microcytosis with iron without checking ferritin: thalassemia trait does not need iron and can be harmed by it long-term.'],
    hy: ['Sickle cell pain: give the first opioid dose quickly; undertreatment and delay are common.']
  },
  case: { title: 'Chest pain in sickle cell disease', stem: 'A 22-year-old with HbSS is admitted with leg pain. On day 2 he develops fever 38.6 °C, chest pain, SpO₂ 89% and a new right lower lobe infiltrate. Hb 7.1 g/dL (baseline 8.5).', qa: [
    ['Diagnosis?', 'Acute chest syndrome.'],
    ['Management?', 'Oxygen, antibiotics covering atypical organisms, incentive spirometry, careful fluids, pain control and transfusion (simple, or exchange if worsening), with hematology involvement.']
  ] },
  quiz: { title: 'Hemoglobinopathy quiz', qs: [
    { stem: 'HbS polymerization is promoted by:', opts: ['High HbF', 'Hypoxia and acidosis', 'Hyperoxia', 'Alkalosis'], ans: 'b', exp: 'Deoxygenation drives polymer formation.' },
    { stem: 'Hydroxyurea helps sickle cell disease mainly by:', opts: ['Raising HbF', 'Chelating iron', 'Lowering platelets', 'Killing bacteria'], ans: 'a', exp: 'HbF interrupts polymers.' },
    { stem: 'MCV 64 fL, RBC 6.1 × 10¹²/L, ferritin normal, HbA₂ raised:', opts: ['Iron deficiency', 'β-thalassemia trait', 'α-thalassemia trait', 'Anemia of inflammation'], ans: 'b', exp: 'Raised HbA₂.' },
    { stem: 'Fever in an adult with SCD is dangerous mainly because of:', opts: ['Hyperviscosity', 'Functional asplenia', 'Thrombocytosis', 'Iron overload'], ans: 'b', exp: 'Encapsulated organisms.' },
    { stem: 'Why do non-transfused patients with β-thalassemia still load iron?', opts: ['High dietary iron', 'Low hepcidin from expanded erythropoiesis', 'Kidney failure', 'Liver disease'], ans: 'b', exp: 'Erythroferrone suppresses hepcidin.' }
  ] },
  links: '<a href="#heme-hemolysis">hemolysis</a>, <a href="#heme-iron">iron and hepcidin</a>, <a href="pharmacology.html">hydroxyurea and chelators</a>',
  sources: [REF.kato, REF.taher, REF.ganz, TEXTS.williamsHem]
});

// ======================= 10. Transfusion =======================
function txFig() {
  const P = 'ftx';
  const X = i => 40 + i * 145;
  let extra = `<line x1="30" y1="120" x2="616" y2="120" style="stroke:var(--c-mut)" stroke-width="1.5" marker-end="url(#${P}-k)"/>`;
  ['minutes to hours', 'within 6 hours', '3–14 days', '2–30 days'] .forEach((l, i) => { extra += text(X(i) + 60, 140, l, 'ss'); });
  const tile = (i, y, l1, l2, cls, st) => g({ 'data-s': st }, `<rect x="${X(i)}" y="${y}" width="130" height="50" rx="8" class="${cls}" fill-opacity=".14" stroke-opacity=".7"/>` + text(X(i) + 65, y + 21, l1, 'sl') + text(X(i) + 65, y + 37, l2, 'ss'));
  extra += tile(0, 50, 'Acute hemolytic', 'ABO mismatch', 'acid', '1') + tile(0, 160, 'Allergic,', 'anaphylaxis', 'horm', '2');
  extra += tile(1, 50, 'TRALI', 'donor antibodies', 'acid', '3') + tile(1, 160, 'TACO', 'volume overload', 'vein', '3') + tile(1, 220, 'Febrile', 'non-hemolytic', 'base', '2');
  extra += tile(0, 220, 'Septic', 'contaminated unit', 'acid', '4');
  extra += tile(2, 50, 'Delayed', 'hemolytic', 'horm', '5') + tile(3, 160, 'TA-GVHD', 'donor T cells', 'acid', '5');
  return flowFig({
    id: 'pf-tx', P, title: 'Transfusion reactions on a timeline', tag: 'Stepwise · reaction overlays', bottom: 290, extra,
    ovs: [
      { k: 'ahtr', l: 'Hemolytic', cap: 'ABO-incompatible red cells are destroyed by complement within minutes.', ring: [X(0) - 4, 46, 138, 58], l1: 'Acute hemolytic: fever, back pain, hypotension, dark urine, DIC within minutes', l2: 'stop the transfusion, check patient ID and unit, send DAT and hemolysis labs; usually a labelling error' },
      { k: 'trali', l: 'TRALI', cap: 'Donor anti-HLA or anti-HNA antibodies activate recipient neutrophils in the lung.', ring: [X(1) - 4, 46, 138, 58], l1: 'TRALI: hypoxemia, bilateral infiltrates within 6 h; fever, often low BP', l2: 'non-cardiogenic edema, BNP not raised; supportive care; report to the blood bank' },
      { k: 'taco', l: 'TACO', cap: 'Too much volume too fast in a patient with heart or kidney disease.', ring: [X(1) - 4, 156, 138, 58], l1: 'TACO: dyspnea, hypertension, raised JVP, high BNP', l2: 'slow the rate, transfuse one unit at a time, give a diuretic' },
      { k: 'allergic', l: 'Allergic', cap: 'Hives from plasma proteins; anaphylaxis in IgA-deficient patients with anti-IgA.', ring: [X(0) - 4, 156, 138, 58], l1: 'Allergic: hives (pause, antihistamine, may restart); anaphylaxis: stop, epinephrine', l2: 'recurrent anaphylaxis: check IgA level; use washed or IgA-deficient products' },
      { k: 'fnhtr', l: 'Febrile', cap: 'Cytokines from donor white cells; a diagnosis of exclusion.', ring: [X(1) - 4, 216, 138, 58], l1: 'Febrile non-hemolytic: fever or chills without hemolysis', l2: 'exclude hemolysis and sepsis first; leukoreduction lowers the risk' },
      { k: 'dhtr', l: 'Delayed', cap: 'An anamnestic antibody response destroys transfused cells days later.', ring: [X(2) - 4, 46, 138, 58], l1: 'Delayed hemolytic: falling Hb, jaundice, positive DAT 3–14 days later', l2: 'new alloantibody (often Kidd); record it so future units are antigen-negative' }
    ],
    steps: [
      ['Minutes', 'Acute hemolysis (ABO) and anaphylaxis start within minutes: stay with the patient for the first 15 minutes.'],
      ['Mild reactions', 'Hives and febrile reactions are common and usually benign once hemolysis is excluded.'],
      ['Lung within 6 hours', 'TRALI and TACO both cause hypoxemia; TACO is volume overload, TRALI is immune lung injury.'],
      ['Sepsis', 'High fever and hypotension during or soon after the unit: bacterial contamination, most often of platelets (stored at room temperature).'],
      ['Days later', 'Delayed hemolysis from alloantibodies; TA-GVHD in immunocompromised recipients (prevented by irradiation).']
    ],
    label: 'Timeline of transfusion reactions',
    desc: 'A timeline from minutes to weeks after transfusion showing acute hemolytic, allergic and septic reactions within minutes to hours, TRALI, TACO and febrile reactions within 6 hours, delayed hemolytic reactions at 3 to 14 days and transfusion-associated graft-versus-host disease at 2 to 30 days, with overlays for each main reaction.',
    cap: '<b>Overview.</b> Time of onset is the first clue to the type of reaction. Step through, then pick a reaction.'
  });
}

export const transfusion = () => section({
  id: 'heme-transfusion', label: 'Section 10', title: 'Transfusion medicine and reactions',
  t30: [
    'Red cells: a restrictive threshold of Hb below 7 g/dL for most hospitalized adults (7.5 for cardiac surgery, 8 with orthopedic surgery or existing heart disease) (AABB 2023).',
    'One unit of red cells raises Hb by about 1 g/dL in an average adult; reassess after each unit.',
    'Any reaction: stop the transfusion, check vital signs, check patient identity against the unit, call the blood bank.',
    'Hypoxemia within 6 hours: TACO (high BP, high BNP, diuretic) vs TRALI (often low BP, fever, normal BNP).',
    'Irradiated products prevent TA-GVHD in high-risk recipients; leukoreduced products cut febrile reactions and CMV transmission.'
  ],
  body: card('Core physiology', ul([
    'ABO antibodies are naturally occurring IgM that fix complement, so ABO mismatch causes intravascular hemolysis within minutes. Most fatal reactions are caused by identification errors.',
    'Plasma must be ABO-compatible with the recipient\'s red cells (AB plasma is the universal plasma donor); red cells must be compatible with the recipient\'s plasma (O negative is the universal red-cell donor).',
    'Stored blood: potassium leaks from cells and citrate anticoagulant binds calcium. Massive transfusion can cause hyperkalemia, hypocalcemia, hypothermia and dilutional coagulopathy, so use balanced ratios and replace calcium.',
    `Alloimmunization: exposure to foreign red-cell antigens (Rh, Kell, Kidd) creates antibodies. Kidd antibodies fade below detection and return quickly (${def('anamnestic response', 'A rapid, stronger secondary antibody response on re-exposure to an antigen.')}), causing delayed hemolysis.`
  ])) + table(['Product', 'Typical indication', 'Key point'], [
    ['Red cells', 'Symptomatic anemia, Hb below threshold, bleeding', 'Restrictive thresholds are safe for most patients'],
    ['Platelets', 'Below 10 × 10⁹/L prophylactically; higher before procedures or with bleeding', 'Not for TTP or HIT unless life-threatening bleeding'],
    ['Plasma', 'Bleeding with multiple factor deficiency, massive transfusion', 'Not first-line for warfarin reversal when PCC is available'],
    ['Cryoprecipitate', 'Low fibrinogen with bleeding', 'Fibrinogen, factor VIII, vWF, XIII'],
    ['Special products', 'Irradiated (TA-GVHD risk), washed (IgA deficiency, recurrent reactions)', 'Order early for at-risk patients']
  ]),
  figs: [txFig()],
  wrong: [
    ['ABO-compatible unit', 'Acute hemolytic reaction', 'IgM anti-A/B + complement', 'Fever, back pain, hypotension, hemoglobinuria, DIC', 'Stop the transfusion; most are ID errors'],
    ['Donor plasma free of anti-leukocyte antibodies', 'TRALI', 'Donor anti-HLA/HNA antibodies prime neutrophils', 'Hypoxemia, infiltrates, fever, hypotension within 6 h', 'Normal BNP; supportive care'],
    ['Volume matched to cardiac reserve', 'TACO', 'Too much volume too fast', 'Hypertension, high BNP, pulmonary edema', 'Slow rate, diuretic'],
    ['IgA present', 'Anaphylaxis', 'Anti-IgA in IgA-deficient recipient', 'Hypotension, wheeze within minutes', 'Epinephrine; washed products later'],
    ['Donor T cells removed by recipient', 'TA-GVHD', 'Engraftment in immunocompromised recipient', 'Rash, diarrhea, pancytopenia', 'Usually fatal: prevent with irradiation']
  ],
  boxes: {
    pearl: ['Fever during a transfusion is acute hemolysis or sepsis until proven otherwise; febrile non-hemolytic reaction is a diagnosis of exclusion.'],
    pit: ['Treating hypoxemia after transfusion with diuretics without thinking of TRALI: low BP and normal BNP point away from TACO.'],
    hy: ['Massive transfusion: give calcium, warm products, and balance plasma and platelets with red cells.']
  },
  case: { title: 'Dyspnea after two units', stem: 'An 82-year-old with heart failure (EF 35%) receives two units of red cells over 2 hours for Hb 6.8 g/dL. Three hours later: dyspnea, BP 182/96, SpO₂ 86%, raised JVP, bilateral crackles, BNP higher than baseline.', qa: [
    ['TACO or TRALI?', 'TACO: hypertension, raised JVP and rising BNP in a patient with poor cardiac reserve.'],
    ['Treatment and prevention?', 'Stop or slow transfusion, sit up, oxygen, IV diuretic. Next time: one unit at a time over longer, with a diuretic if needed.']
  ] },
  quiz: { title: 'Transfusion quiz', qs: [
    { stem: 'Hb threshold for red-cell transfusion in most stable hospitalized adults:', opts: ['10 g/dL', '9 g/dL', '7 g/dL', '5 g/dL'], ans: 'c', exp: 'AABB 2023 restrictive threshold.' },
    { stem: 'Hypoxemia 2 h after plasma, BP 84/50, fever, normal BNP:', opts: ['TACO', 'TRALI', 'Allergic reaction', 'Delayed hemolysis'], ans: 'b', exp: 'Immune lung injury.' },
    { stem: 'Anaphylaxis to transfusion in a patient with recurrent sinus infections suggests:', opts: ['IgA deficiency with anti-IgA', 'Kidd antibodies', 'ABO error', 'Bacterial contamination'], ans: 'a', exp: 'Use washed or IgA-deficient products.' },
    { stem: 'Falling Hb, jaundice and positive DAT 7 days after transfusion:', opts: ['TRALI', 'Delayed hemolytic reaction', 'TA-GVHD', 'Febrile reaction'], ans: 'b', exp: 'Anamnestic alloantibody, often Kidd.' },
    { stem: 'TA-GVHD is prevented by:', opts: ['Leukoreduction alone', 'Irradiation', 'Washing', 'Slower infusion'], ans: 'b', exp: 'Irradiation stops donor T-cell proliferation.' }
  ] },
  links: '<a href="#heme-coag">coagulation</a>, <a href="#heme-hemolysis">hemolysis</a>, <a href="../icu/physiology.html">shock and massive bleeding</a>',
  sources: [REF.carson, TEXTS.williamsHem]
});

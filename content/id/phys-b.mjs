// ID physiology, part B: antimicrobial targets and resistance, sepsis pathophysiology.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring, lines } from './phys-a.mjs';

// ======================= 4. Antimicrobial targets =======================
function abxFig() {
  const P = 'fa', OVK = 'blac mrsa vre efflux mut';
  let s = '';
  s += `<rect x="40" y="30" width="560" height="270" rx="60" class="tis" fill-opacity=".45" style="stroke:var(--c-tisln)" stroke-width="6"/>` + `<rect x="52" y="42" width="536" height="246" rx="52" fill="none" style="stroke:var(--c-tisln)" stroke-width="2" stroke-dasharray="5 4"/>`;
  s += g({ 'data-s': '1' }, box(70, 54, 210, 52, ['Cell wall: β-lactams bind PBPs;', 'vancomycin binds D-Ala-D-Ala'], 'box', 'ss'));
  s += g({ 'data-s': '2' }, box(380, 54, 200, 52, ['Membrane: daptomycin', '(Gram+), polymyxins (Gram−)'], 'box', 'ss'));
  s += g({ 'data-s': '3' }, `<ellipse cx="320" cy="168" rx="34" ry="18" class="horm" fill-opacity=".35"/><ellipse cx="320" cy="196" rx="24" ry="13" class="horm" fill-opacity=".55"/>` + text(372, 162, '50S: macrolides, clindamycin,', 'ss', 'start') + text(372, 176, 'linezolid, chloramphenicol', 'ss', 'start') + text(352, 204, '30S: aminoglycosides, tetracyclines', 'ss', 'start'));
  s += g({ 'data-s': '4' }, `<path d="M110 180 C110 140 200 140 200 180 C200 220 110 220 110 180 Z" fill="none" style="stroke:var(--c-ink)" stroke-width="2"/>` + lines(155, 236, ['DNA: fluoroquinolones (gyrase,', 'topo IV); metronidazole (damage);', 'rifampin (RNA polymerase)']));
  s += g({ 'data-s': '5' }, box(380, 228, 190, 46, ['Folate: sulfonamide (DHPS) +', 'trimethoprim (DHFR)'], 'box', 'ss'));
  s += stepBox('5', OVK, 316, 'Bactericidal vs bacteriostatic matters less than getting the drug to the site at enough concentration', 'think penetration: CSF, bone, prostate, abscesses, biofilm on devices');
  s += g({ 'data-ov': 'blac' }, ring(70, 54, 210, 52));
  s += sumBox('blac', 316, 'β-lactamases hydrolyze the ring: ESBL (cephalosporins), carbapenemases (KPC, NDM, OXA-48)', 'β-lactamase inhibitors restore activity against some; carbapenems for ESBL');
  s += g({ 'data-ov': 'mrsa' }, xm(175, 80, 10));
  s += sumBox('mrsa', 316, 'MRSA: PBP2a (mecA) has low affinity for most β-lactams', 'vancomycin, daptomycin, linezolid; ceftaroline binds PBP2a');
  s += g({ 'data-ov': 'vre' }, xm(250, 92, 9));
  s += sumBox('vre', 316, 'VRE: D-Ala-D-Lac replaces D-Ala-D-Ala (vanA)', 'vancomycin cannot bind; linezolid or daptomycin');
  s += g({ 'data-ov': 'efflux' }, `<rect x="40" y="30" width="560" height="270" rx="60" class="ovfill"/>`);
  s += sumBox('efflux', 316, 'Efflux pumps and porin loss (Pseudomonas, Acinetobacter)', 'less drug inside the cell; often several classes at once');
  s += g({ 'data-ov': 'mut' }, xm(155, 180, 10));
  s += sumBox('mut', 316, 'Target mutation: gyrase/topoisomerase (fluoroquinolones), rpoB (rifampin)', 'rifampin is never used alone because resistance emerges quickly');
  return pfig({
    id: 'pf-abx', prefix: P, title: 'Antibiotic targets and resistance mechanisms', tag: 'Stepwise · resistance overlays', w: 640, h: 376,
    label: 'Bacterial cell with antibiotic targets', desc: 'A bacterial cell with the cell wall (beta-lactams, vancomycin), membrane (daptomycin, polymyxins), 30S and 50S ribosomal subunits, DNA and RNA synthesis (fluoroquinolones, metronidazole, rifampin) and folate synthesis (sulfonamides, trimethoprim), with overlays for beta-lactamases, MRSA, VRE, efflux and porin loss, and target mutation.',
    svg: s,
    steps: [
      ['Cell wall', 'β-lactams (penicillins, cephalosporins, carbapenems, monobactams) inactivate penicillin-binding proteins; vancomycin binds the D-Ala-D-Ala end of peptidoglycan precursors.'],
      ['Membrane', 'Daptomycin depolarizes Gram-positive membranes (inactivated by surfactant, so not for pneumonia); polymyxins disrupt the Gram-negative outer membrane.'],
      ['Ribosome', '30S: aminoglycosides (bactericidal, synergy) and tetracyclines. 50S: macrolides, clindamycin (toxin suppression), linezolid, chloramphenicol.'],
      ['Nucleic acids', 'Fluoroquinolones inhibit gyrase and topoisomerase IV; rifampin blocks RNA polymerase; metronidazole damages DNA in anaerobes.'],
      ['Folate', 'Sulfonamides and trimethoprim block sequential steps in bacterial folate synthesis (synergy in TMP-SMX).']
    ],
    overlays: [
      ['blac', 'β-lactamases', 'ESBL producers resist third-generation cephalosporins; carbapenemase producers resist carbapenems and need newer agents chosen with ID input.'],
      ['mrsa', 'MRSA', 'Altered target, not enzyme: β-lactamase inhibitors do not help.'],
      ['vre', 'VRE', 'Mostly Enterococcus faecium; colonization is common in hospitalized patients.'],
      ['efflux', 'Efflux / porins', 'Pseudomonas combines low permeability, efflux and inducible AmpC, so resistance can develop during therapy.'],
      ['mut', 'Target mutation', 'Single-step mutations explain rapid resistance to fluoroquinolones and rifampin.']
    ],
    cap: '<b>Overview.</b> Each class hits one bacterial process; each resistance mechanism defeats one of them. Step through targets, then overlay a resistance mechanism.'
  });
}

export const abx = () => section({
  id: 'id-abx', label: 'Section 4', title: 'Antimicrobial mechanisms and resistance',
  t30: [
    'Cell wall (β-lactams, vancomycin), membrane (daptomycin, polymyxins), ribosome (30S, 50S), DNA/RNA (FQ, rifampin, metronidazole), folate (TMP-SMX).',
    'Resistance: enzymes (β-lactamases), altered target (PBP2a, VanA, gyrase), efflux and porins.',
    'Daptomycin does not work in the lung (surfactant).',
    'Time above MIC drives β-lactams; peak/MIC drives aminoglycosides; AUC/MIC drives vancomycin and FQs.',
    'Source control (drain, remove device) often matters more than the drug.'
  ],
  body: '<div class="grid2">' + card('Pharmacodynamics', table(['Pattern', 'Drugs', 'Dosing logic'], [
    ['Time above MIC', 'β-lactams', 'Frequent dosing or extended infusions'],
    ['Peak : MIC', 'Aminoglycosides', 'Once-daily high dose'],
    ['AUC : MIC', 'Vancomycin, fluoroquinolones', 'AUC-guided vancomycin dosing']
  ])) + card('Penetration and spectrum gaps', ul([
    'CSF: high-dose β-lactams, vancomycin (variable), metronidazole, TMP-SMX; poor for first-generation cephalosporins and clindamycin.',
    'No anaerobic activity: aztreonam, aminoglycosides; anaerobes: metronidazole, β-lactam/β-lactamase inhibitors, carbapenems.',
    'No atypical activity: β-lactams; atypicals: macrolides, doxycycline, fluoroquinolones.',
    'Enterococci are intrinsically resistant to cephalosporins.'
  ])) + '</div>',
  figs: [abxFig()],
  wrong: [
    ['β-lactam reaches PBP intact', 'ESBL / carbapenemase producers', 'Enzymatic hydrolysis', 'Failure of cephalosporins or carbapenems', 'Ask for susceptibilities; ID input'],
    ['PBPs bind β-lactams', 'MRSA', 'PBP2a', 'Persistent bacteremia on cefazolin', 'Vancomycin, daptomycin'],
    ['D-Ala-D-Ala terminus', 'VRE', 'vanA/vanB', 'Enterococcal bacteremia not clearing', 'Linezolid, daptomycin'],
    ['Drug accumulates in cell', 'Multidrug-resistant Pseudomonas', 'Efflux, porin loss, AmpC', 'Resistance during therapy', 'Source control, susceptibility-guided therapy'],
    ['Surfactant absent', 'Daptomycin pneumonia failure', 'Inactivation by surfactant', 'Persistent MRSA pneumonia', 'Use vancomycin or linezolid']
  ],
  boxes: {
    pearl: ['Clindamycin or linezolid are added in toxin-mediated disease (necrotizing fasciitis, toxic shock) to suppress toxin synthesis.'],
    pit: ['Treating a positive urine culture without symptoms (asymptomatic bacteriuria) breeds resistance and C. difficile.'],
    hy: ['Narrow to the culture result and set a stop date: shorter courses are as effective for many common infections.']
  },
  case: { title: 'Persistent bacteremia on cefazolin', stem: 'A patient with S. aureus bacteremia on cefazolin is still bacteremic on day 4. Susceptibilities show oxacillin resistance.', qa: [
    ['Mechanism?', 'PBP2a (mecA) binds most β-lactams poorly: MRSA.'],
    ['Beyond changing the drug?', 'Look for and remove the source (line, abscess, endocarditis, vertebral osteomyelitis); echocardiography for all S. aureus bacteremia.']
  ] },
  quiz: { title: 'Antimicrobial quiz', qs: [
    { stem: 'Daptomycin should not be used for:', opts: ['MRSA bacteremia', 'VRE bacteremia', 'MRSA pneumonia', 'Skin infection'], ans: 'c', exp: 'Surfactant inactivates it.' },
    { stem: 'Vancomycin resistance in enterococci results from:', opts: ['β-lactamase', 'D-Ala-D-Lac precursors', 'Efflux', 'PBP2a'], ans: 'b', exp: 'vanA/vanB alter the binding site.' },
    { stem: 'Which drug has no anaerobic activity?', opts: ['Metronidazole', 'Aztreonam', 'Piperacillin-tazobactam', 'Meropenem'], ans: 'b', exp: 'Aztreonam covers only aerobic Gram-negatives.' },
    { stem: 'Aminoglycoside killing depends mainly on:', opts: ['Time above MIC', 'Peak : MIC', 'Trough only', 'Protein binding'], ans: 'b', exp: 'Concentration-dependent killing.' },
    { stem: 'Which organisms are intrinsically resistant to cephalosporins?', opts: ['Enterococci', 'E. coli', 'Streptococci', 'MSSA'], ans: 'a', exp: 'Low-affinity PBPs.' }
  ] },
  sources: [TEXTS.mandell]
});

// ======================= 5. Sepsis =======================
function sepsisFig() {
  const P = 'fs', OVK = 'shock dic ards heart late';
  const row = (y, l1, l2, sid) => g({ 'data-s': sid }, box(150, y, 340, 44, [l1, l2], 'box', 'ss'));
  let s = '';
  s += row(16, 'Infection: PAMPs (LPS, lipoproteins) and DAMPs', 'recognized by TLRs on immune and endothelial cells', '1');
  s += row(78, 'Cytokines (TNF, IL-1, IL-6), complement, coagulation', 'tissue factor → thrombin; anticoagulant pathways down', '2');
  s += row(140, 'Endothelial injury', 'glycocalyx shedding, leak, NO-mediated vasodilation', '3');
  s += row(202, 'Vasoplegia + capillary leak + microcirculatory failure', '± septic cardiomyopathy; lactate rises', '4');
  s += row(264, 'Organ dysfunction', 'AKI, ARDS, encephalopathy, liver, coagulopathy', '5');
  [62, 124, 186, 248].forEach(y => { s += arr(320, y, 320, y + 14, P); });
  s += g({ 'data-s': '4' }, text(500, 226, 'MAP ↓', 'sl acid', 'start') + text(500, 242, 'lactate ↑', 'ss acid', 'start'));
  s += g({ 'data-ov': 'shock' }, ring(150, 202, 340, 44));
  s += sumBox('shock', 322, 'Septic shock (Sepsis-3): vasopressors for MAP ≥ 65 and lactate > 2 mmol/L despite fluids', 'hospital mortality above 40% in the derivation data (Singer 2016)');
  s += g({ 'data-ov': 'dic' }, ring(150, 78, 340, 44));
  s += sumBox('dic', 322, 'Sepsis-induced coagulopathy and DIC', 'low platelets, rising PT, microthrombi in organs; see hematology');
  s += g({ 'data-ov': 'ards' }, ring(150, 264, 340, 44));
  s += sumBox('ards', 322, 'ARDS: leaky alveolar capillaries', 'protein-rich edema, shunt, low compliance; see pulmonary');
  s += g({ 'data-ov': 'heart' }, ring(150, 202, 340, 44));
  s += sumBox('heart', 322, 'Septic cardiomyopathy', 'reversible LV and RV dysfunction; may need an inotrope once filled and on vasopressors');
  s += g({ 'data-ov': 'late' }, ring(150, 78, 340, 44));
  s += sumBox('late', 322, 'Immune suppression later in sepsis', 'secondary infections, viral reactivation (CMV, HSV) in prolonged critical illness');
  return pfig({
    id: 'pf-sepsis', prefix: P, title: 'Sepsis: from infection to organ dysfunction', tag: 'Stepwise · complication overlays', w: 640, h: 382,
    label: 'Sepsis cascade', desc: 'Infection releases microbial and damage signals that trigger cytokines, complement and coagulation, injure the endothelium, cause vasoplegia, capillary leak and microcirculatory failure with rising lactate, and lead to organ dysfunction, with overlays for septic shock, coagulopathy, ARDS, septic cardiomyopathy and late immune suppression.',
    svg: s,
    steps: [
      ['Recognition', 'Pattern-recognition receptors detect microbial products and damaged-cell signals.'],
      ['A dysregulated host response', 'Cytokines, complement and coagulation amplify each other; natural anticoagulants (protein C, antithrombin) fall.'],
      ['Endothelium', 'The glycocalyx sheds; vessels leak and inducible nitric oxide synthase dilates them.'],
      ['Circulation fails', 'Distributive shock with leak and impaired microcirculation; lactate rises from hypoperfusion and adrenergic glycolysis.'],
      ['Organ dysfunction', 'Sepsis-3 defines sepsis as life-threatening organ dysfunction (SOFA increase ≥ 2) caused by a dysregulated host response to infection (Singer 2016).']
    ],
    overlays: [
      ['shock', 'Septic shock', 'Profound circulatory and cellular abnormalities: vasopressors for MAP ≥ 65 mmHg and lactate > 2 mmol/L without hypovolemia.'],
      ['dic', 'Coagulopathy', 'Consumption of platelets and factors with microvascular thrombosis.'],
      ['ards', 'ARDS', 'One of the commonest organ failures in sepsis.'],
      ['heart', 'Cardiomyopathy', 'Low EF may be masked by low afterload; usually recovers.'],
      ['late', 'Immunoparalysis', 'Survivors of the early phase are vulnerable to nosocomial infections.']
    ],
    cap: '<b>Overview.</b> Sepsis is the host response gone wrong. Step down the cascade, then overlay a complication.'
  });
}

export const sepsis = () => section({
  id: 'id-sepsis', label: 'Section 5', title: 'Sepsis pathophysiology',
  t30: [
    'Sepsis-3: life-threatening organ dysfunction (SOFA ≥ 2) from a dysregulated host response to infection.',
    'Septic shock: vasopressors for MAP ≥ 65 and lactate > 2 mmol/L despite adequate fluids.',
    'qSOFA (RR ≥ 22, altered mentation, SBP ≤ 100) flags risk outside the ICU; it is not a diagnosis.',
    'Endothelial injury drives leak and vasoplegia; septic cardiomyopathy can coexist.',
    'Early antimicrobials and source control; fluids and vasopressors restore perfusion.'
  ],
  body: '<div class="grid2">' + card('Why lactate rises', ul([
    'Tissue hypoperfusion (anaerobic metabolism).',
    'Epinephrine-driven aerobic glycolysis (β₂) even with adequate perfusion.',
    'Reduced hepatic clearance.',
    'So lactate is a risk marker and a trend to follow, not purely a measure of oxygen debt.'
  ])) + card('Surviving Sepsis Campaign 2021 (physiology-linked points)', ul([
    'Norepinephrine is the first-line vasopressor.',
    'Target an initial MAP of 65 mmHg.',
    'Antimicrobials immediately (ideally within 1 hour) when shock is likely; balanced crystalloids preferred.',
    'Dynamic measures of fluid responsiveness are suggested over static ones (see pulmonary heart–lung section).'
  ]) + '<p class="note">Summarized from Evans 2021; check the full guideline for strength of each recommendation.</p>') + '</div>',
  figs: [sepsisFig()],
  wrong: [
    ['Vascular tone', 'Vasoplegia', 'NO, vasopressin deficiency, adrenergic hyporesponsiveness', 'Hypotension despite fluids', 'Norepinephrine; add vasopressin'],
    ['Barrier function', 'Capillary leak', 'Glycocalyx shedding', 'Edema, ARDS, intra-abdominal hypertension', 'Avoid excessive fluid'],
    ['Coagulation balance', 'Sepsis-induced coagulopathy', 'TF-driven thrombin generation', 'Thrombocytopenia, purpura fulminans', 'Treat infection'],
    ['Adrenal response', 'Relative adrenal insufficiency', 'HPA dysfunction', 'Vasopressor-dependent shock', 'Hydrocortisone in refractory shock']
  ],
  boxes: {
    pearl: ['Sepsis-3 dropped SIRS from the definition because SIRS lacked specificity.'],
    pit: ['A normal lactate does not exclude septic shock in the making; repeat it.'],
    hy: ['Find the source: lines, urine, lungs, abdomen, skin, joints, valves, spine; drain what can be drained.']
  },
  case: { title: 'Pyelonephritis and falling BP', stem: 'A 68-year-old with obstructive pyelonephritis has MAP 58 mmHg after 2 L of crystalloid and lactate 4.1 mmol/L.', qa: [
    ['Does she meet septic shock criteria?', 'Yes: vasopressors will be needed to keep MAP ≥ 65 and lactate is above 2 mmol/L despite fluids.'],
    ['What fixes the physiology fastest?', 'Antibiotics plus source control: decompression of the obstructed kidney (nephrostomy or stent).']
  ] },
  quiz: { title: 'Sepsis quiz', qs: [
    { stem: 'Sepsis-3 defines sepsis by:', opts: ['Two SIRS criteria', 'Organ dysfunction from a dysregulated host response', 'Positive blood cultures', 'Lactate > 4'], ans: 'b', exp: 'SOFA increase of 2 or more.' },
    { stem: 'Which is NOT a qSOFA criterion?', opts: ['RR ≥ 22', 'Altered mentation', 'SBP ≤ 100', 'Temperature > 38 °C'], ans: 'd', exp: 'Temperature is not part of qSOFA.' },
    { stem: 'First-line vasopressor in septic shock:', opts: ['Dopamine', 'Phenylephrine', 'Norepinephrine', 'Epinephrine'], ans: 'c', exp: 'Surviving Sepsis 2021.' },
    { stem: 'Vasodilation in sepsis is driven largely by:', opts: ['Inducible nitric oxide', 'Excess vasopressin', 'High catecholamines alone', 'Hypercalcemia'], ans: 'a', exp: 'iNOS-derived NO.' },
    { stem: 'Lactate can be high in sepsis without hypoperfusion because of:', opts: ['β₂-driven aerobic glycolysis', 'Hypercapnia', 'Hyperkalemia', 'Hypoglycemia'], ans: 'a', exp: 'Adrenergic stimulation increases glycolysis.' }
  ] },
  links: '<a href="../cardio/physiology.html#cardio-shock">cardiology: shock states</a> · <a href="../heme/physiology.html#heme-coag">hematology: DIC</a>',
  sources: [REF.singer, REF.evans, TEXTS.mandell]
});

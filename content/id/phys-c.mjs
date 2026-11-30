// ID physiology, part C: HIV life cycle and ART targets, fever.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring } from './phys-a.mjs';

// ======================= 6. HIV =======================
function hivFig() {
  const P = 'fv', OVK = 'ccr5 fusion rt insti pi capsid';
  const virion = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" class="art" fill-opacity=".25" stroke-width="1.5"/><path d="M${x - 4} ${y - 7} L${x + 4} ${y - 7} L${x + 6} ${y + 7} L${x - 6} ${y + 7} Z" class="art" fill-opacity=".55" stroke-width="1"/>`;
  let s = '';
  s += `<rect x="130" y="40" width="440" height="250" rx="40" class="tis" fill-opacity=".45" style="stroke:var(--c-tisln)" stroke-width="3"/>` + text(350, 62, 'CD4 T cell', 'sl');
  s += `<rect x="380" y="110" width="160" height="120" rx="40" class="lum" style="stroke:var(--c-tisln)" stroke-width="2"/>` + text(460, 128, 'nucleus', 'ss');
  s += g({ 'data-s': '1' }, virion(76, 150) + arr(94, 150, 128, 150, P) + text(76, 186, 'gp120 → CD4', 'ss') + text(76, 200, '+ CCR5 / CXCR4;', 'ss') + text(76, 214, 'gp41 fusion', 'ss'));
  s += g({ 'data-s': '2' }, box(160, 130, 150, 46, ['Reverse transcription', 'RNA → DNA'], 'box', 'ss') + arr(312, 153, 376, 160, P));
  s += g({ 'data-s': '3' }, text(460, 166, 'Integrase: proviral DNA', 'ss') + text(460, 182, 'inserted into host genome', 'ss') + text(460, 206, '(latent reservoir)', 'ss horm'));
  s += g({ 'data-s': '4' }, arr(420, 232, 360, 284, P) + virion(330, 316, 15) + text(250, 320, 'assembly, budding', 'ss', 'end'));
  s += g({ 'data-s': '5' }, arr(348, 316, 410, 316, P) + virion(430, 316, 15) + text(452, 320, 'protease → mature virion', 'ss', 'start'));
  s += g({ 'data-ov': 'ccr5' }, xm(110, 150, 9));
  s += sumBox('ccr5', 350, 'CCR5 antagonist (maraviroc): only for CCR5-tropic virus', 'needs a tropism assay first');
  s += g({ 'data-ov': 'fusion' }, xm(110, 150, 9));
  s += sumBox('fusion', 350, 'Attachment/fusion inhibitors (fostemsavir, ibalizumab, enfuvirtide)', 'mainly for highly treatment-experienced patients');
  s += g({ 'data-ov': 'rt' }, ring(160, 130, 150, 46));
  s += sumBox('rt', 350, 'NRTIs (chain terminators) and NNRTIs (allosteric RT inhibitors)', 'tenofovir and emtricitabine/lamivudine also suppress hepatitis B');
  s += g({ 'data-ov': 'insti' }, xm(410, 172, 10));
  s += sumBox('insti', 350, 'Integrase inhibitors (bictegravir, dolutegravir, cabotegravir)', 'backbone of most first-line regimens: potent, high resistance barrier');
  s += g({ 'data-ov': 'pi' }, xm(380, 316, 9));
  s += sumBox('pi', 350, 'Protease inhibitors (darunavir, boosted)', 'boosters (ritonavir, cobicistat) inhibit CYP3A4: many drug interactions');
  s += g({ 'data-ov': 'capsid' }, ring(160, 130, 150, 46) + ring(380, 110, 160, 120));
  s += sumBox('capsid', 350, 'Capsid inhibitor (lenacapavir): blocks several steps', 'long-acting option for multidrug-resistant HIV and prevention');
  return pfig({
    id: 'pf-hiv', prefix: P, title: 'HIV life cycle and antiretroviral targets', tag: 'Stepwise · drug class overlays', w: 640, h: 410,
    label: 'HIV replication in a CD4 T cell', desc: 'An HIV virion attaches to CD4 and a coreceptor, fuses, reverse-transcribes its RNA into DNA, integrates into the host genome, then new virions assemble, bud and mature through protease, with overlays for CCR5 antagonists, attachment and fusion inhibitors, reverse transcriptase inhibitors, integrase inhibitors, protease inhibitors and capsid inhibitors.',
    svg: s,
    steps: [
      ['Entry', 'gp120 binds CD4, then a coreceptor (CCR5 or CXCR4); gp41 drives membrane fusion.'],
      ['Reverse transcription', 'Error-prone reverse transcriptase copies viral RNA into DNA: high mutation rate and resistance.'],
      ['Integration', 'Integrase inserts proviral DNA into the host genome. Resting infected cells form a latent reservoir that ART does not clear.'],
      ['Assembly and budding', 'Viral proteins and RNA assemble at the membrane and bud.'],
      ['Maturation', 'Protease cleaves polyproteins to make infectious virions.']
    ],
    overlays: [
      ['ccr5', 'CCR5 antagonist', 'Blocks the host coreceptor; CXCR4-using virus escapes.'],
      ['fusion', 'Entry inhibitors', 'Different steps of attachment and fusion.'],
      ['rt', 'RT inhibitors', 'Most regimens include two NRTIs; check HBV status before stopping them (flare risk).'],
      ['insti', 'INSTIs', 'Divalent cations (antacids, iron, calcium) reduce absorption: separate doses.'],
      ['pi', 'Protease inhibitors', 'Boosted PIs raise levels of many drugs (statins, steroids such as inhaled fluticasone, anticoagulants).'],
      ['capsid', 'Capsid inhibitor', 'Acts at uncoating, nuclear import and assembly.']
    ],
    cap: '<b>Overview.</b> Every step of the life cycle is a drug target. Step through, then overlay a class. Regimen choice follows the current DHHS guidelines.'
  });
}

export const hiv = () => section({
  id: 'id-hiv', label: 'Section 6', title: 'HIV life cycle and antiretroviral targets',
  t30: [
    'Entry (CD4 + CCR5/CXCR4) → reverse transcription → integration → assembly → maturation.',
    'First-line ART usually: integrase inhibitor + NRTI backbone (per current DHHS guidance).',
    'Integrated provirus in resting cells is the latent reservoir: ART suppresses but does not cure.',
    'Undetectable = untransmittable for sexual transmission.',
    'Boosted regimens (ritonavir, cobicistat) cause major CYP3A4 drug interactions.'
  ],
  body: '<div class="grid2">' + card('Interactions to check every time', ul([
    'Boosters: inhaled or injected corticosteroids (Cushing syndrome), statins, DOACs, many antiarrhythmics.',
    'Rifampin lowers levels of most INSTIs, PIs and NNRTIs.',
    'INSTIs: separate from polyvalent cations.',
    'Tenofovir disoproxil: kidney (proximal tubule) and bone effects; tenofovir alafenamide fewer.'
  ])) + card('Immune reconstitution (IRIS)', ul([
    'As CD4 cells recover on ART, the immune response to an existing infection can paradoxically worsen it (TB, cryptococcus, MAC).',
    'Timing of ART after some opportunistic infections (e.g. cryptococcal meningitis) is delayed to reduce IRIS risk; follow current guidance.'
  ])) + '</div>',
  figs: [hivFig()],
  wrong: [
    ['CD4 count stable', 'Advanced HIV', 'Progressive CD4 loss', 'Opportunistic infections, wasting', 'Start ART'],
    ['Drug pressure without escape', 'Resistance', 'RT error rate + incomplete adherence', 'Rising viral load on ART', 'Genotype'],
    ['HBV suppressed', 'HBV flare after stopping tenofovir', 'Loss of HBV suppression', 'Hepatitis, liver failure', 'Keep HBV-active drugs'],
    ['Immune quiet', 'IRIS', 'Recovering response to existing pathogen', 'Worsening symptoms after ART start', 'Usually continue ART']
  ],
  boxes: {
    pearl: ['Fluticasone plus a boosted regimen can cause iatrogenic Cushing syndrome and adrenal suppression.'],
    pit: ['Never stop tenofovir-containing ART abruptly in HBV co-infection.'],
    hy: ['Offer HIV testing routinely; PrEP and post-exposure prophylaxis prevent infection.']
  },
  case: { title: 'Cushing features on an inhaler', stem: 'A man on a darunavir/ritonavir regimen develops moon facies and striae after starting a fluticasone inhaler.', qa: [
    ['Mechanism?', 'Ritonavir inhibits CYP3A4, so fluticasone accumulates to systemic glucocorticoid levels.'],
    ['Risk when stopping?', 'Adrenal suppression: taper and consider an alternative steroid not metabolized by CYP3A4.']
  ] },
  quiz: { title: 'HIV quiz', qs: [
    { stem: 'Which enzyme inserts proviral DNA into the host genome?', opts: ['Reverse transcriptase', 'Integrase', 'Protease', 'Polymerase II'], ans: 'b', exp: 'Integrase.' },
    { stem: 'A tropism assay is required before:', opts: ['Dolutegravir', 'Maraviroc', 'Tenofovir', 'Darunavir'], ans: 'b', exp: 'Maraviroc works only for CCR5-tropic virus.' },
    { stem: 'Which drug lowers levels of most antiretrovirals?', opts: ['Rifampin', 'Azithromycin', 'Amoxicillin', 'Metformin'], ans: 'a', exp: 'Potent enzyme inducer.' },
    { stem: 'Why does ART not cure HIV?', opts: ['Resistance is universal', 'Latent integrated provirus in resting cells', 'CD4 cells cannot recover', 'Antibodies neutralize drugs'], ans: 'b', exp: 'The latent reservoir.' },
    { stem: 'Stopping which drug can cause a hepatitis flare in co-infected patients?', opts: ['Dolutegravir', 'Tenofovir', 'Darunavir', 'Maraviroc'], ans: 'b', exp: 'It also suppresses HBV.' }
  ] },
  sources: [TEXTS.dhhs, TEXTS.mandell]
});

// ======================= 7. Fever =======================
function feverFig() {
  const P = 'fe', OVK = 'apyr hyperth steroid elderly drugf';
  let s = '';
  s += g({ 'data-s': '1' }, box(20, 30, 180, 46, ['Microbes / inflammation', 'PAMPs, tissue injury'], 'box', 'ss'));
  s += g({ 'data-s': '1' }, box(230, 30, 180, 46, ['Macrophages', 'IL-1, IL-6, TNF'], 'box', 'ss') + arr(202, 53, 226, 53, P));
  s += g({ 'data-s': '2' }, box(440, 30, 180, 46, ['Hypothalamic endothelium', 'COX-2 → PGE₂'], 'box', 'ss') + arr(412, 53, 436, 53, P));
  s += g({ 'data-s': '3' }, box(400, 120, 220, 46, ['Preoptic set point ↑', '(e.g. 37 → 39 °C)'], 'box', 'ss') + arr(530, 78, 510, 116, P));
  s += g({ 'data-s': '4' }, box(120, 120, 240, 46, ['Feels cold: vasoconstriction,', 'shivering, behavior → body temp rises'], 'box', 'ss') + arr(398, 143, 364, 143, P));
  s += g({ 'data-s': '5' }, box(120, 200, 240, 46, ['Set point falls: vasodilation,', 'sweating ("the fever breaks")'], 'box', 'ss') + arr(240, 168, 240, 196, P));
  s += g({ 'data-ov': 'apyr' }, xm(530, 53, 10));
  s += sumBox('apyr', 266, 'Antipyretics (acetaminophen, NSAIDs) block PGE₂ synthesis', 'the set point falls; they treat discomfort, not the infection');
  s += sumBox('hyperth', 266, 'Hyperthermia is not fever: set point is normal, heat gain > loss', 'heat stroke, NMS, serotonin syndrome, malignant hyperthermia, thyroid storm: antipyretics fail; cool actively');
  s += g({ 'data-ov': 'hyperth' }, xm(510, 143, 10));
  s += sumBox('steroid', 266, 'Glucocorticoids and immunosuppressants blunt fever', 'serious infection may present without fever');
  s += g({ 'data-ov': 'steroid' }, ring(230, 30, 180, 46));
  s += sumBox('elderly', 266, 'Older adults often mount lower fevers', 'delirium, falls or functional decline may be the presentation');
  s += g({ 'data-ov': 'elderly' }, ring(400, 120, 220, 46));
  s += sumBox('drugf', 266, 'Drug fever', 'β-lactams, anticonvulsants, sulfonamides; patient looks well, relative bradycardia, resolves after stopping');
  s += g({ 'data-ov': 'drugf' }, ring(20, 30, 180, 46));
  return pfig({
    id: 'pf-fever', prefix: P, title: 'Fever: a regulated rise in set point', tag: 'Stepwise · overlays', w: 640, h: 326,
    label: 'Pathway from pyrogens to fever', desc: 'Microbial products and inflammation stimulate macrophages to release IL-1, IL-6 and TNF, which induce COX-2 and prostaglandin E2 in hypothalamic endothelium, raising the preoptic set point so that vasoconstriction and shivering raise body temperature, and later the set point falls with sweating, with overlays for antipyretics, hyperthermia, glucocorticoids, older adults and drug fever.',
    svg: s,
    steps: [
      ['Pyrogens', 'Exogenous pyrogens (microbial products) trigger endogenous pyrogens: IL-1, IL-6, TNF.'],
      ['PGE₂', 'Cytokines induce COX-2 in hypothalamic vascular endothelium; prostaglandin E₂ acts on the preoptic area.'],
      ['New set point', 'The thermostat is reset upward: normal body temperature now feels cold.'],
      ['Heat conservation', 'Vasoconstriction, shivering (rigors) and seeking warmth raise temperature to the new set point.'],
      ['Defervescence', 'When pyrogens fall, the set point drops: the patient feels hot, vasodilates and sweats.']
    ],
    overlays: [
      ['apyr', 'Antipyretics', 'Fever itself is rarely harmful at usual levels; antipyretics are for comfort or high metabolic demand.'],
      ['hyperth', 'Hyperthermia', 'Different mechanism, different treatment: external cooling, remove the cause, specific antidotes (dantrolene for malignant hyperthermia).'],
      ['steroid', 'Steroids', 'Lower cytokine production and PGE₂.'],
      ['elderly', 'Older adults', 'A rise from baseline may matter more than a fixed cutoff.'],
      ['drugf', 'Drug fever', 'A diagnosis of exclusion; eosinophilia or rash may accompany it.']
    ],
    cap: '<b>Overview.</b> Fever is the body defending a higher set point. Step through, then compare it with hyperthermia and with blunted fever.'
  });
}

export const fever = () => section({
  id: 'id-fever', label: 'Section 7', title: 'Fever physiology',
  t30: [
    'Pyrogens → IL-1, IL-6, TNF → COX-2 → PGE₂ → higher hypothalamic set point.',
    'Rigors are the body heating itself to the new set point.',
    'Hyperthermia (heat stroke, NMS, serotonin syndrome, malignant hyperthermia) is not fever: antipyretics do not work.',
    'Steroids, immunosuppression and older age blunt fever.',
    'Each 1 °C rise raises metabolic rate and heart rate.'
  ],
  body: '<div class="grid2">' + card('Fever vs hyperthermia', table(['', 'Fever', 'Hyperthermia'], [
    ['Set point', 'Raised', 'Normal'],
    ['Skin early on', 'Cool, vasoconstricted, shivering', 'Hot, often flushed or dry'],
    ['Antipyretics', 'Lower temperature', 'Ineffective'],
    ['Treatment', 'Treat cause; antipyretic for comfort', 'Active cooling; remove cause']
  ])) + card('Clues in the pattern', ul([
    'Relative bradycardia: drug fever, typhoid, Legionella, some viral infections, β-blockers.',
    'Fever with a new murmur, embolic signs or a device: blood cultures and echocardiography (endocarditis).',
    'Fever after a new drug with eosinophilia: drug reaction (see hypersensitivity).',
    'Neutropenic fever is an emergency regardless of how well the patient looks.'
  ])) + '</div>',
  figs: [feverFig()],
  wrong: [
    ['Set point 37 °C', 'Fever', 'PGE₂-driven set point rise', 'Chills, rigors, then sweats', 'Find the source'],
    ['Heat loss matches production', 'Heat stroke', 'Overwhelmed heat dissipation', 'Temperature > 40 °C, CNS dysfunction', 'Rapid cooling'],
    ['Normal muscle metabolism', 'Malignant hyperthermia', 'RYR1 calcium release after volatile anesthetics/succinylcholine', 'Rigidity, hypercapnia, hyperthermia', 'Dantrolene'],
    ['Dopamine tone', 'Neuroleptic malignant syndrome', 'D2 blockade', 'Rigidity, fever, autonomic instability, high CK', 'Stop drug; supportive care']
  ],
  boxes: {
    pearl: ['Shaking rigors raise the likelihood of bacteremia.'],
    pit: ['Treating hyperthermia from serotonin syndrome or NMS with acetaminophen and waiting.'],
    hy: ['In immunosuppressed or older patients, think infection even without fever.']
  },
  case: { title: 'Fever, rigidity and a new antipsychotic', stem: 'A 40-year-old started haloperidol 3 days ago and now has temperature 40.5 °C, lead-pipe rigidity, labile BP and CK 18,000 U/L.', qa: [
    ['Fever or hyperthermia?', 'Hyperthermia from neuroleptic malignant syndrome: muscle heat production with impaired central regulation, not a PGE₂ set-point rise.'],
    ['Will acetaminophen help?', 'Little: stop the drug, cool, hydrate (rhabdomyolysis), and consider specific therapy.']
  ] },
  quiz: { title: 'Fever quiz', qs: [
    { stem: 'Which mediator directly raises the hypothalamic set point?', opts: ['Histamine', 'PGE₂', 'Bradykinin', 'Serotonin'], ans: 'b', exp: 'Prostaglandin E₂ on the preoptic area.' },
    { stem: 'Antipyretics work in fever because they:', opts: ['Kill bacteria', 'Inhibit COX and PGE₂', 'Block IL-1 receptors', 'Increase sweating directly'], ans: 'b', exp: 'Lower PGE₂, lowering the set point.' },
    { stem: 'Which is hyperthermia rather than fever?', opts: ['Pneumonia', 'Heat stroke', 'Endocarditis', 'Pyelonephritis'], ans: 'b', exp: 'Normal set point, overwhelmed heat loss.' },
    { stem: 'Rigors occur because:', opts: ['The set point has risen above body temperature', 'Body temperature exceeds the set point', 'PGE₂ falls', 'Sweating fails'], ans: 'a', exp: 'Shivering generates heat to reach the new set point.' },
    { stem: 'Dantrolene treats:', opts: ['Drug fever', 'Malignant hyperthermia', 'Viral fever', 'Septic shock'], ans: 'b', exp: 'Blocks RYR1 calcium release.' }
  ] },
  sources: [TEXTS.mandell, TEXTS.janeway]
});

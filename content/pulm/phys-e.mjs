// Pulmonary physiology, part E (2026-12 core additions): pulmonary embolism and the right ventricle; ARDS.
import { section, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g } from '../../build/author/svg.mjs';
import { flowFig } from '../shared/flow.mjs';
import { REF, TEXTS } from './refs.mjs';

// ======================= 11. Pulmonary embolism =======================
function peFig() {
  const P = 'fpe';
  const N = (x, t, s) => ({ x, y: 40, w: 124, h: 54, t, s });
  let top = g({ 'data-s': '1' }, `<rect x="298" y="56" width="26" height="22" rx="8" class="acid" fill-opacity=".85"/>` + text(311, 112, 'clot', 'sl acid'));
  top += g({ 'data-s': '3' }, `<ellipse cx="150" cy="190" rx="70" ry="44" class="vein" fill-opacity=".14"/>` + text(150, 186, 'RV dilates', 'sl') + text(150, 202, 'septum bows left', 'ss') +
    `<ellipse cx="290" cy="190" rx="44" ry="34" class="art" fill-opacity=".14"/>` + text(290, 186, 'LV', 'sl') + text(290, 202, 'underfilled', 'ss') + `<path d="M222 176 C232 186 232 196 222 206" style="fill:none;stroke:var(--c-acid)" stroke-width="4"/>`);
  top += g({ 'data-s': '4' }, `<path d="M360 190 C400 150 470 150 500 180 C530 210 470 236 420 222" style="fill:none;stroke:var(--c-acid)" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#${P}-acid)"/>` + text(470, 250, 'low BP → less RV coronary flow', 'ss acid') + text(470, 266, '→ RV ischemia → lower output', 'ss acid'));
  top += g({ 'data-s': '5' }, text(560, 118, 'dead space + shunt', 'ss') + text(560, 132, '→ hypoxemia', 'ss'));
  return flowFig({
    id: 'pf-pe', P, title: 'Pulmonary embolism: an afterload problem for the right ventricle', tag: 'Stepwise · risk and treatment overlays', bottom: 284, top,
    nodes: [N(20, ['Right', 'ventricle']), N(170, ['Pulmonary', 'arteries']), N(330, ['Lung', 'capillaries']), N(496, ['Left', 'ventricle'])],
    arrows: [[144, 67, 168, 67, 'vein'], [294, 67, 328, 67, 'vein'], [454, 67, 494, 67, 'art']],
    ovs: [
      { k: 'high', l: 'High risk', cap: 'Shock or sustained hypotension from PE: reperfusion now.', ring: [[16, 36, 132, 62], [76, 142, 264, 96]], l1: 'High-risk PE: hypotension or shock from RV failure', l2: 'systemic thrombolysis unless contraindicated; otherwise surgical or catheter clot removal' },
      { k: 'inter', l: 'Intermediate', cap: 'RV dysfunction on imaging and/or raised troponin, normotensive.', ring: [16, 36, 132, 62], l1: 'Intermediate risk: normotensive but RV dilated on CT or echo, troponin raised', l2: 'anticoagulate and monitor closely; rescue reperfusion if the patient deteriorates' },
      { k: 'fluid', l: 'Too much fluid', cap: 'Large fluid boluses distend the failing RV and worsen septal shift.', ring: [76, 142, 264, 96], l1: 'Large fluid boluses overdistend the RV and push the septum further into the LV', l2: 'cautious fluid only; norepinephrine to keep coronary perfusion of the RV' },
      { k: 'lysis', l: 'Thrombolysis', cap: 'Lowering clot burden lowers RV afterload quickly; bleeding risk is the trade-off.', ring: [292, 50, 38, 34], l1: 'Thrombolysis or clot removal lowers pulmonary vascular resistance', l2: 'faster RV recovery at the cost of major bleeding (including intracranial)' },
      { k: 'pfo', l: 'PFO', cap: 'High right-sided pressure can open a patent foramen ovale: shunt and paradoxical emboli.', ring: [[16, 36, 132, 62], [492, 36, 132, 62]], l1: 'Patent foramen ovale opens under high right atrial pressure', l2: 'right-to-left shunt (refractory hypoxemia) and risk of paradoxical stroke' }
    ],
    notes: [
      ['1', 'Clot from the deep veins lodges in the pulmonary arteries', 'mechanical obstruction plus vasoconstrictors released from platelets'],
      ['2', 'Pulmonary vascular resistance rises: the thin-walled RV faces a sudden afterload', 'the RV handles volume well but pressure badly'],
      ['3', 'The RV dilates and the septum bows into the LV', 'LV filling falls, so cardiac output and BP fall (ventricular interdependence)'],
      ['4', 'Low aortic pressure and high RV wall stress cause RV ischemia: a downward spiral', 'troponin and BNP rise; shock is the end point'],
      ['5', 'Gas exchange: dead space in blocked areas, overperfusion and shunt elsewhere', 'hypoxemia with a high A–a gradient; often low PaCO₂ from hyperventilation']
    ],
    steps: [
      ['Embolus', 'Most PEs come from deep veins of the legs or pelvis.'],
      ['Afterload', 'The RV is built for low pressure.'],
      ['Interdependence', 'Both ventricles share the septum and pericardium.'],
      ['RV ischemia', 'Hypotension cuts RV coronary flow when demand is highest.'],
      ['Hypoxemia', 'V/Q mismatch and sometimes shunt through a PFO.']
    ],
    label: 'Right ventricular failure from pulmonary embolism',
    desc: 'Right ventricle, pulmonary arteries with a clot, lung capillaries and left ventricle in series, with steps showing right ventricular dilation, septal shift, left ventricular underfilling, the right ventricular ischemia spiral and hypoxemia, and overlays for high-risk and intermediate-risk PE, fluid overload, thrombolysis and patent foramen ovale.',
    cap: '<b>Overview.</b> PE kills through right ventricular failure. Step through, then choose a risk or treatment overlay.'
  });
}

export const pe = () => section({
  id: 'pulm-pe', label: 'Section 11', title: 'Pulmonary embolism and the right ventricle',
  t30: [
    'PE raises pulmonary vascular resistance; death comes from right ventricular failure, not hypoxemia.',
    'Risk drives treatment: hypotension = high risk (reperfuse); RV strain or troponin = intermediate; neither = low (consider outpatient care).',
    'Clinical probability first (Wells or Geneva); D-dimer only to rule out in low or intermediate probability; CT pulmonary angiography to confirm.',
    'In shock from PE: cautious fluid, norepinephrine, then thrombolysis or clot removal.',
    'Anticoagulate on suspicion unless bleeding risk is high; usually a DOAC.'
  ],
  body: card('Core physiology', ul([
    'The right ventricle is a thin, compliant chamber designed for low-pressure flow. A sudden rise in afterload makes it dilate rather than generate more pressure.',
    `${def('Ventricular interdependence', 'The two ventricles share the septum and pericardium, so a dilated RV compresses the LV.')}: the dilated RV shifts the septum and squeezes the LV, so stroke volume and BP fall.`,
    'The RV is perfused during both systole and diastole, driven by aortic pressure minus RV pressure. Hypotension plus high RV pressure starves it, which is why norepinephrine helps.',
    'Hypoxemia comes from V/Q mismatch (blood diverted to fewer lung units), low mixed venous oxygen when cardiac output falls, and shunt through a patent foramen ovale.'
  ])) + table(['Finding', 'What it reflects'], [
    ['Sinus tachycardia', 'Commonest ECG finding'],
    ['S1Q3T3, RBBB, T inversion V1–V4', 'RV strain (insensitive)'],
    ['RV:LV ratio above 1 on CT, McConnell sign on echo', 'RV dilation and dysfunction'],
    ['Raised troponin, BNP', 'RV injury and stretch: intermediate risk'],
    ['Hypotension', 'High risk: reperfusion']
  ]),
  figs: [peFig()],
  wrong: [
    ['Low pulmonary vascular resistance', 'Acute PE', 'Mechanical obstruction and vasoconstriction', 'Tachycardia, dyspnea, pleuritic pain', 'Normal SpO₂ does not exclude PE'],
    ['RV handles low afterload', 'Acute RV failure', 'Sudden pressure overload', 'Raised JVP, hypotension, RV dilation', 'RV:LV ratio above 1 on CT'],
    ['Balanced ventricular filling', 'Septal shift', 'RV dilation', 'Low LV output', 'Avoid big fluid boluses'],
    ['Adequate RV coronary flow', 'RV ischemia', 'Hypotension + high RV wall stress', 'Troponin rise, shock', 'Norepinephrine maintains perfusion'],
    ['Closed foramen ovale', 'Right-to-left shunt', 'High right atrial pressure', 'Refractory hypoxemia, paradoxical stroke', 'Bubble echo']
  ],
  boxes: {
    pearl: ['D-dimer is only useful to exclude PE when clinical probability is low or intermediate; age-adjusted cut-offs help in older adults.'],
    pit: ['Giving liters of fluid to the hypotensive PE patient: the RV dilates further and output falls.'],
    hy: ['Pregnancy, cancer and recent surgery change both the probability and the choice of anticoagulant.']
  },
  case: { title: 'Collapse after a flight', stem: 'A 54-year-old collapses 3 days after a long-haul flight. HR 128, BP 84/50, SpO₂ 88% on air, JVP raised. Bedside echo: dilated RV, septal flattening.', qa: [
    ['Risk category and why the BP is low?', 'High-risk PE: RV failure with septal shift lowers LV filling and output.'],
    ['Treatment?', 'Heparin, cautious fluid (small bolus at most), norepinephrine, and systemic thrombolysis if no contraindication; surgical or catheter clot removal if lysis is contraindicated or fails.']
  ] },
  quiz: { title: 'PE quiz', qs: [
    { stem: 'The main cause of death in massive PE is:', opts: ['Hypoxemia', 'Right ventricular failure', 'Pulmonary infarction', 'Arrhythmia from hypokalemia'], ans: 'b', exp: 'Sudden afterload on the RV.' },
    { stem: 'Why can large fluid boluses worsen shock in PE?', opts: ['They dilute clotting factors', 'They dilate the RV and push the septum into the LV', 'They cause pulmonary edema', 'They lower PaCO₂'], ans: 'b', exp: 'Ventricular interdependence.' },
    { stem: 'Normotensive PE with RV dilation on CT and raised troponin:', opts: ['Low risk', 'Intermediate risk', 'High risk', 'Not PE'], ans: 'b', exp: 'Anticoagulate and monitor; rescue reperfusion if worse.' },
    { stem: 'Best use of D-dimer:', opts: ['Confirm PE in high probability', 'Exclude PE in low or intermediate probability', 'Grade severity', 'Monitor treatment'], ans: 'b', exp: 'High sensitivity, low specificity.' },
    { stem: 'Refractory hypoxemia and a new stroke in a patient with PE suggest:', opts: ['ARDS', 'Paradoxical embolism through a PFO', 'Fat embolism only', 'Heparin-induced thrombocytopenia'], ans: 'b', exp: 'Right-to-left shunt.' }
  ] },
  links: '<a href="#pulm-vq">V/Q and hypoxemia</a>, <a href="#pulm-hli">heart–lung interactions</a>, <a href="../heme/physiology.html">coagulation</a>',
  sources: [REF.escpe, TEXTS.westp]
});

// ======================= 12. ARDS =======================
function ardsFig() {
  const P = 'far';
  const N = (x, y, t, s, cls) => ({ x, y, w: 180, h: 54, t, s, cls });
  let top = g({ 'data-s': '5' }, text(320, 268, '"baby lung": only a small part of the lung is open, so normal tidal volumes overstretch it', 'ss acid'));
  return flowFig({
    id: 'pf-ards', P, title: 'ARDS: from injury to stiff, shunting lungs', tag: 'Stepwise · treatment overlays', bottom: 284, top,
    nodes: [
      N(20, 40, ['Insult (sepsis,', 'pneumonia, aspiration)'], '1'),
      N(230, 40, ['Alveolar–capillary', 'barrier injury'], '1'),
      N(440, 40, ['Protein-rich edema', 'fills alveoli'], '2'),
      N(440, 150, ['Surfactant loss,', 'alveolar collapse'], '3'),
      N(230, 150, ['Shunt and', 'low compliance'], '4'),
      N(20, 150, ['Repair or', 'fibrosis'], '5')
    ],
    arrows: [[200, 67, 228, 67, 'acid', '1'], [410, 67, 438, 67, 'acid', '2'], [530, 94, 530, 148, 'acid', '3'], [440, 177, 412, 177, 'acid', '4'], [230, 177, 202, 177, 'k', '5']],
    ovs: [
      { k: 'lowvt', l: 'Low VT', cap: 'Lung-protective ventilation lowers stretch injury and mortality (ARDSNet).', ring: [226, 146, 188, 62], l1: 'Tidal volume 6 mL/kg predicted body weight, plateau pressure 30 cmH₂O or less', l2: 'ARDSNet: mortality fell from 39.8% to 31.0%; keep driving pressure low' },
      { k: 'peep', l: 'PEEP', cap: 'PEEP keeps recruited alveoli open, cutting shunt and repeated collapse.', ring: [436, 146, 188, 62], l1: 'PEEP holds collapsed alveoli open: less shunt, less cyclic collapse', l2: 'too much PEEP overdistends open units and lowers venous return' },
      { k: 'prone', l: 'Prone', cap: 'Proning makes lung inflation more even and improves V/Q matching.', ring: [226, 146, 188, 62], l1: 'Prone position at least 16 h/day when PaO₂/FiO₂ is below 150', l2: 'PROSEVA: 28-day mortality 16.0% vs 32.8%' },
      { k: 'fluid', l: 'Fluids', cap: 'Leaky capillaries: extra fluid becomes lung water.', ring: [436, 36, 188, 62], l1: 'Capillaries leak: a conservative fluid strategy once shock resolves', l2: 'more ventilator-free days without more kidney failure' },
      { k: 'ecmo', l: 'ECMO', cap: 'VV-ECMO rests the lung in severe refractory hypoxemia at experienced centres.', ring: [226, 146, 188, 62], l1: 'Refractory hypoxemia despite optimal ventilation and proning', l2: 'refer early for VV-ECMO assessment' }
    ],
    notes: [
      ['1', 'Direct (pneumonia, aspiration) or indirect (sepsis, pancreatitis, trauma, transfusion) injury', 'inflammation damages endothelium and alveolar epithelium'],
      ['2', 'Protein-rich fluid floods the alveoli: non-cardiogenic edema', 'bilateral opacities not explained by heart failure or overload'],
      ['3', 'Surfactant is diluted and its cells injured: alveoli collapse, especially in dependent zones', 'collapsed units stay perfused'],
      ['4', 'Shunt causes hypoxemia that responds poorly to oxygen; compliance falls', 'dead space also rises, so PaCO₂ climbs'],
      ['5', 'Over days to weeks: repair, or proliferation and fibrosis', 'ventilator settings must protect the small open lung']
    ],
    steps: [
      ['Injury', 'Direct lung or systemic insult.'],
      ['Edema', 'Leaky capillaries flood alveoli with protein-rich fluid.'],
      ['Collapse', 'Surfactant dysfunction and edema weight cause atelectasis.'],
      ['Shunt, stiff lung', 'Perfused but unventilated alveoli: hypoxemia; fewer open units: low compliance.'],
      ['Repair or fibrosis', 'The "baby lung" must not be overstretched.']
    ],
    label: 'Pathophysiology of acute respiratory distress syndrome',
    desc: 'Flow from an insult such as sepsis, pneumonia or aspiration to alveolar–capillary barrier injury, protein-rich alveolar edema, surfactant loss and collapse, shunt and low compliance, and repair or fibrosis, with overlays for low tidal volume ventilation, PEEP, prone positioning, conservative fluids and ECMO.',
    cap: '<b>Overview.</b> ARDS is a leaky, collapsing lung with only a small part still open. Step through, then pick a treatment.'
  });
}

export const ards = () => section({
  id: 'pulm-ards', label: 'Section 12', title: 'ARDS: leaky capillaries, shunt and the baby lung',
  t30: [
    'ARDS: acute (within 1 week) bilateral opacities with hypoxemia not fully explained by heart failure or fluid overload.',
    'Severity by PaO₂/FiO₂ on PEEP 5 or more: mild 200–300, moderate 100–200, severe 100 or less; the 2024 global definition also allows SpO₂/FiO₂ and high-flow oxygen.',
    'Shunt: hypoxemia responds poorly to extra oxygen but improves with PEEP and proning.',
    'Protect the lung: tidal volume 6 mL/kg predicted body weight, plateau 30 or less, low driving pressure.',
    'Prone for severe hypoxemia; conservative fluids once shock is controlled; treat the cause.'
  ],
  body: card('Core physiology', ul([
    'The alveolar–capillary barrier has two layers: endothelium and alveolar epithelium. Inflammation (neutrophils, cytokines, complement) damages both, so protein-rich fluid floods the airspaces.',
    `Edema and surfactant failure collapse dependent alveoli. They remain perfused, causing ${def('shunt', 'Blood passing through lung that is not ventilated; it does not pick up oxygen no matter how high the FiO₂.')}, while ventilated units get overdistended.`,
    'Compliance is low because fewer alveoli are open, not because each one is stiff. This is the "baby lung", which is why tidal volume is set by predicted body weight.',
    'Ventilator-induced lung injury: overstretch (volutrauma), repeated opening and closing (atelectrauma) and inflammation (biotrauma). Lung protection limits all three.'
  ])) + table(['Setting', 'Target', 'Why'], [
    ['Tidal volume', '6 mL/kg predicted body weight (4–8)', 'Less overstretch'],
    ['Plateau pressure', '30 cmH₂O or less', 'Limits alveolar stretch'],
    ['Driving pressure', 'Plateau − PEEP, ideally 15 or less', 'Best single predictor of risk (Amato 2015)'],
    ['PEEP', 'Higher in moderate–severe ARDS', 'Recruits units, cuts shunt'],
    ['PaCO₂', 'Allow it to rise (permissive hypercapnia) if pH is acceptable', 'Price of lung protection']
  ]),
  figs: [ardsFig()],
  wrong: [
    ['Intact alveolar–capillary barrier', 'Non-cardiogenic pulmonary edema', 'Inflammatory injury', 'Bilateral opacities, hypoxemia', 'Exclude heart failure: echo, BNP'],
    ['Surfactant keeps alveoli open', 'Atelectasis and shunt', 'Surfactant dysfunction', 'Hypoxemia unresponsive to FiO₂', 'PEEP and proning recruit units'],
    ['Normal number of open units', 'Low compliance', '"Baby lung"', 'High plateau pressure', 'Scale tidal volume to predicted body weight'],
    ['Gentle ventilation', 'Ventilator-induced lung injury', 'Volutrauma, atelectrauma', 'Pneumothorax, worsening ARDS', 'Low VT, limit plateau and driving pressure'],
    ['Normal dead space', 'Hypercapnia', 'Microvascular thrombosis, overdistension', 'Rising PaCO₂', 'Permissive hypercapnia']
  ],
  boxes: {
    pearl: ['Set tidal volume on predicted body weight (height and sex), never actual weight.'],
    pit: ['Calling hypoxemia after large-volume resuscitation "ARDS" without checking for fluid overload or heart failure.'],
    hy: ['Proning early in moderate–severe ARDS is one of the few interventions that lowers mortality.']
  },
  case: { title: 'Pancreatitis and falling oxygen', stem: 'A 46-year-old with severe pancreatitis is intubated on day 2. PaO₂/FiO₂ 110 on PEEP 10. Bilateral opacities, normal LV function. Height 175 cm (male); tidal volume set at 700 mL, plateau 34 cmH₂O.', qa: [
    ['Diagnosis and severity?', 'Moderate ARDS from an indirect (pancreatic) insult.'],
    ['Ventilator changes?', 'Predicted body weight ≈ 70 kg, so tidal volume ≈ 420 mL (6 mL/kg), keep plateau 30 or less, titrate PEEP, accept higher PaCO₂, and prone if PaO₂/FiO₂ stays below 150.']
  ] },
  quiz: { title: 'ARDS quiz', qs: [
    { stem: 'Main mechanism of hypoxemia in ARDS:', opts: ['Hypoventilation', 'Shunt', 'Diffusion limitation', 'Low inspired oxygen'], ans: 'b', exp: 'Perfused, collapsed alveoli.' },
    { stem: 'Tidal volume in ARDS is based on:', opts: ['Actual body weight', 'Predicted body weight', 'Ideal compliance', 'Plateau pressure only'], ans: 'b', exp: 'Lung size follows height and sex.' },
    { stem: 'PaO₂/FiO₂ 140 on PEEP 8 is:', opts: ['Mild', 'Moderate', 'Severe', 'Not ARDS'], ans: 'b', exp: '100–200.' },
    { stem: 'Prone positioning in PROSEVA was used for:', opts: ['All ventilated patients', 'Severe ARDS with PaO₂/FiO₂ below 150', 'COPD', 'Cardiogenic edema'], ans: 'b', exp: 'Long sessions, at least 16 h.' },
    { stem: 'Driving pressure equals:', opts: ['Peak − plateau', 'Plateau − PEEP', 'PEEP − auto-PEEP', 'Peak − PEEP'], ans: 'b', exp: 'Tidal volume divided by compliance.' }
  ] },
  links: '<a href="#pulm-vent">ventilator mechanics</a>, <a href="#pulm-vq">shunt and V/Q</a>, <a href="../icu/physiology.html">ICU ventilator modes and ECMO</a>',
  sources: [REF.ardsnet, REF.matthay, REF.proseva, REF.amato, REF.eolia, TEXTS.west]
});

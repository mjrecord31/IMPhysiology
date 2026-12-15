// Pulmonary physiology, part D: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';
import { REF as CREF } from '../cardio/refs.mjs';

export const intro = () => `<section class="section searchable" id="pulm-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#pulm-must">must-know page</a>. Surgical and procedural anatomy is on the <a href="anatomy.html">pulmonary anatomy explorer</a>; cardiac hemodynamics are on the <a href="../cardio/physiology.html#cardio-hemo">cardiology page</a>.</p>
<div class="phys-organs"><a href="#pulm-vq">Hypoxemia<span>V/Q, A–a gradient</span></a><a href="#pulm-o2hb">O₂–Hb curve<span>Content, delivery</span></a><a href="#pulm-co2">CO₂ transport<span>Haldane, bicarbonate</span></a><a href="#pulm-mech">Mechanics<span>Compliance, loops</span></a><a href="#pulm-pft">PFTs<span>Patterns, DLCO</span></a><a href="#pulm-control">Control of breathing<span>Chemoreceptors, sleep</span></a><a href="#pulm-circ">Pulmonary circulation<span>Zones, HPV</span></a><a href="#pulm-vent">Ventilator<span>Peak, plateau, auto-PEEP</span></a><a href="#pulm-hli">Heart–lung<span>PPV, PPV%</span></a><a href="#pulm-pleura">Pleural fluid<span>Starling, Light</span></a><a href="#pulm-must">Must-know page<span>Concepts, missed questions</span></a><a href="#pulm-pe">PE<span>RV failure, risk</span></a><a href="#pulm-ards">ARDS<span>Shunt, baby lung</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards or in the ICU.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease, drug or ventilator problem on top of normal physiology.</li><li>Two inline calculators: the alveolar gas equation (this page) and Fick output (cardiology).</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('FRC', 'Functional residual capacity: lung volume at the end of a quiet breath, where inward lung recoil balances outward chest wall recoil.')}, ${def('HPV', 'Hypoxic pulmonary vasoconstriction: local arteriolar constriction in response to low alveolar PO₂, diverting blood to better-ventilated lung.')} and ${def('driving pressure', 'Plateau pressure minus PEEP; equals tidal volume divided by respiratory system compliance.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="pulm-must">
<div class="clinical-label">Final page</div>
<h2>Pulmonary Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards, an ICU month or a night on call.</p>
<h3>The 36 highest-yield concepts</h3>
<h4>Gas exchange</h4><ol class="p50" start="1"><li>Five causes of hypoxemia: hypoventilation, low FiO₂, diffusion, V/Q mismatch, shunt.</li><li>PAO₂ = FiO₂ × (Patm − 47) − PaCO₂/0.8; ≈ 100 mmHg on room air at sea level.</li><li>Normal A–a gradient with hypoxemia → hypoventilation or low FiO₂.</li><li>Shunt barely responds to 100% O₂; V/Q mismatch does.</li><li>Dead space raises PaCO₂ for a given minute ventilation.</li><li>Diffusion limitation shows up with exercise.</li></ol>
<h4>Oxygen and CO₂ carriage</h4><ol class="p50" start="7"><li>CaO₂ ≈ 1.34 × Hb × SaO₂; DO₂ = CO × CaO₂ × 10.</li><li>Right shift (CO₂, H⁺, heat, 2,3-BPG) unloads O₂; left shift holds it.</li><li>Below SpO₂ ≈ 90% (PaO₂ ≈ 60) saturation falls steeply.</li><li>CO → falsely normal SpO₂; MetHb → SpO₂ ≈ 85%. Use co-oximetry.</li><li>About 70% of CO₂ travels as bicarbonate (chloride shift).</li><li>O₂-induced hypercapnia in COPD: loss of HPV + Haldane; target 88–92%.</li></ol>
<h4>Mechanics and PFTs</h4><ol class="p50" start="13"><li>Compliance ↑ in emphysema; ↓ in fibrosis, edema, ARDS.</li><li>Flat inspiratory limb = variable extrathoracic; flat expiratory = variable intrathoracic; both = fixed.</li><li>Ratio below LLN = obstruction; restriction needs a low TLC.</li><li>Isolated low DLCO → pulmonary vascular disease or anemia.</li><li>High DLCO → alveolar hemorrhage, polycythemia, L→R shunt, asthma, obesity.</li><li>FRC is the O₂ reservoir in apnea; small in obesity and pregnancy.</li></ol>
<h4>Control and circulation</h4><ol class="p50" start="19"><li>Central chemoreceptors sense CSF H⁺; carotid bodies sense PaO₂ (strongly below ≈ 60).</li><li>Winters: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2.</li><li>Opioids flatten and right-shift the CO₂ response.</li><li>mPAP > 20 mmHg = pulmonary hypertension; PVR > 2 WU = precapillary component.</li><li>HPV protects V/Q matching; sepsis and vasodilators blunt it.</li><li>PVR is lowest at FRC.</li></ol>
<h4>Ventilator, heart–lung, pleura</h4><ol class="p50" start="25"><li>Peak − plateau = resistance; plateau − PEEP = driving pressure.</li><li>ARDS: VT 6 mL/kg predicted body weight, plateau ≤ 30.</li><li>Auto-PEEP: expiratory flow does not reach zero; hypotension; disconnect and lengthen expiration.</li><li>High peak + plateau suddenly: pneumothorax, mainstem intubation, plugging of a whole lung.</li><li>PPV ↓ venous return, ↑ RV afterload, ↓ LV afterload.</li><li>Pulse pressure variation ≥ about 13% predicts fluid responsiveness only under controlled conditions.</li><li>CPAP/NIV helps cardiogenic pulmonary edema by unloading the LV.</li><li>Pleural fluid comes from parietal systemic capillaries and leaves via lymphatics.</li><li>Light: exudate if protein ratio > 0.5, LDH ratio > 0.6, or LDH > ⅔ ULN.</li><li>Parapneumonic effusion with pH < 7.2 or pus needs drainage.</li><li>Diuresed HF effusions can look exudative; use the albumin gradient.</li><li>Ultrasound-guided thoracentesis reduces pneumothorax.</li></ol>
<h3>One-page summary tables</h3>
<div class="grid2">
<div class="card"><h4>Hypoxemia</h4><div class="tablewrap"><table><thead><tr><th>Cause</th><th>A–a</th><th>O₂ response</th></tr></thead><tbody><tr><td>Hypoventilation</td><td>Normal</td><td>Good</td></tr><tr><td>Low FiO₂</td><td>Normal</td><td>Good</td></tr><tr><td>Diffusion</td><td>↑</td><td>Good</td></tr><tr><td>V/Q mismatch</td><td>↑</td><td>Good</td></tr><tr><td>Shunt</td><td>↑</td><td>Poor</td></tr></tbody></table></div></div>
<div class="card"><h4>Ventilator pressures</h4><div class="tablewrap"><table><thead><tr><th>Pattern</th><th>Cause</th></tr></thead><tbody><tr><td>Peak ↑, plateau =</td><td>Resistance: bronchospasm, secretions, tube</td></tr><tr><td>Peak ↑, plateau ↑</td><td>Compliance: PTX, mainstem, edema, ARDS</td></tr><tr><td>Flow ≠ 0 at end-expiration</td><td>Auto-PEEP</td></tr></tbody></table></div></div>
</div>
${quiz('Most commonly missed board questions', [
  { stem: 'A patient with opioid overdose has PaO₂ 50 and PaCO₂ 75 on room air. The A–a gradient is:', opts: ['Raised', 'Normal', 'Negative', 'Cannot be judged'], ans: 'b', exp: 'PAO₂ ≈ 150 − 75/0.8 ≈ 56; A–a ≈ 56 − 50 = 6 mmHg (normal). Hypoventilation alone explains the hypoxemia.' },
  { stem: 'Which finding best distinguishes shunt from V/Q mismatch?', opts: ['High A–a gradient', 'Poor response of PaO₂ to 100% O₂', 'Low PaCO₂', 'Tachypnea'], ans: 'b', exp: 'Both raise the gradient; only shunt resists supplemental O₂.' },
  { stem: 'A smoker in a house fire has SpO₂ 100% but is confused. Next test:', opts: ['ABG with co-oximetry', 'CT head', 'Repeat pulse oximetry', 'Chest X-ray'], ans: 'a', exp: 'COHb is invisible to standard oximetry.' },
  { stem: 'FEV₁/FVC normal, TLC 65%, DLCO/VA normal. Most likely:', opts: ['IPF', 'Neuromuscular weakness or chest wall disease', 'Emphysema', 'PAH'], ans: 'b', exp: 'Restriction with normal gas transfer per unit volume points outside the lung.' },
  { stem: 'Expected PaCO₂ in metabolic acidosis with HCO₃⁻ 10:', opts: ['15 ± 2', '23 ± 2', '30 ± 2', '40'], ans: 'b', exp: '1.5 × 10 + 8 = 23.' },
  { stem: 'Plateau pressure rises from 24 to 36 cmH₂O suddenly after a CVC is placed. First thought:', opts: ['Bronchospasm', 'Pneumothorax', 'Secretions', 'Leak'], ans: 'b', exp: 'Compliance problem after a procedure near the pleura.' },
  { stem: 'Driving pressure in ARDS is:', opts: ['Peak − plateau', 'Plateau − PEEP', 'PEEP − auto-PEEP', 'Peak − PEEP'], ans: 'b', exp: 'Plateau − PEEP = VT/compliance.' },
  { stem: 'Isolated low DLCO in a patient with scleroderma suggests:', opts: ['Asthma', 'Pulmonary arterial hypertension', 'Obesity', 'Upper-airway obstruction'], ans: 'b', exp: 'Pulmonary vascular disease reduces capillary blood volume.' },
  { stem: 'Hepatic hydrothorax is best managed by:', opts: ['Chest tube', 'Pleurodesis', 'Treating portal hypertension (diuretics, TIPS, transplant)', 'Thoracotomy'], ans: 'c', exp: 'Chest tubes cause large protein and fluid losses and infection.' },
  { stem: 'Why does high FiO₂ worsen hypercapnia in some COPD patients?', opts: ['O₂ toxicity', 'Release of HPV and the Haldane effect', 'Increased CO₂ production', 'Bronchospasm'], ans: 'b', exp: 'Both raise PaCO₂ more than reduced drive does.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>For any gas question: compute PAO₂ and the A–a gradient first, then ask whether PaCO₂ fits the ventilation.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Treating the pulse oximeter instead of the patient: normal SpO₂ on oxygen can hide hypoventilation, CO poisoning or low content (anemia).</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>On rounds, name the mechanism: "hypoxemic from shunt through the consolidated lower lobe, so PEEP and proning, not more O₂".</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="pulm-sources"><div class="kicker">Sources</div><h2>Sources for the pulmonary physiology guide</h2><div class="sourcebox"><ol>
${[REF.stan, REF.graham, REF.ardsnet, REF.amato, REF.matthay, REF.proseva, REF.escpe, REF.michard, REF.light, REF.roberts, CREF.humbert, TEXTS.west, TEXTS.westp, TEXTS.nunn, TEXTS.boron].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Values such as pressures, volumes and thresholds are typical textbook values and vary between sources and patients. DOIs were checked against PubMed.</p></section>`;

// Critical care: ventilation modes compared on the same patient (AC, SIMV, PSV, CPAP, NIV bilevel S/T, APRV, HFNC), plus decoder and comparison tables.
import { pfig, card, table, ul, def } from '../../build/author/html.mjs';
import { scale, text, g } from '../../build/author/svg.mjs';
import { sumBox, stepBox } from '../renal/phys-a.mjs';

const X = scale(0, 10.5, 110, 620);
const E = [0.6, 1.9, 3.1, 8.3, 9.3]; // the same patient's inspiratory efforts in every mode; apneic from ~3 s to ~8 s
const VB = 214, PEEP = 314, D = 0.9;
const CLS = { A: 'art', T: 'art', M: 'art', S: 'base', U: 'vein', R: 'horm' };

const hump = ([t, k, h]) => {
  const x0 = X(t), x1 = X(t + D), H = 92 * h;
  return `<path d="M${x0} ${VB} C ${x0 + 12} ${VB - H * 1.33}, ${x1 - 12} ${VB - H * 1.33}, ${x1} ${VB} Z" class="${CLS[k]}" style="fill-opacity:${k === 'U' ? .3 : .38}" stroke-width="1.6"/>` +
    text(X(t + D / 2), VB - H - 5, k, 'sl');
};
const ptrace = (br, { base = PEEP, hi = 266, ps = 284 } = {}) => {
  let d = `M${X(0)} ${base}`;
  for (const [t, k] of br) {
    const lv = 'ATM'.includes(k) ? hi : k === 'S' ? ps : null;
    if (lv) d += ` L${X(t)} ${base} L${X(t) + 4} ${lv} L${X(t + D)} ${lv} L${X(t + D) + 5} ${base}`;
    else if (k === 'U') d += ` L${X(t)} ${base} L${X(t) + 5} ${base + 4} L${X(t + 0.5)} ${base}`;
  }
  return `<path d="${d} L${X(10.5)} ${base}" class="ln" style="stroke:var(--c-ink)" stroke-width="2.2" fill="none"/>`;
};

export function cmpFig() {
  const P = 'fvc', OVK = 'ac simv psv cpap niv aprv hfnc';
  let s = '';
  // lanes
  s += text(100, 74, 'Patient', 'ss', 'end') + text(100, 87, 'effort', 'ss', 'end');
  s += text(100, 160, 'Breath', 'ss', 'end') + text(100, 173, 'volume', 'ss', 'end');
  s += text(100, 286, 'Airway', 'ss', 'end') + text(100, 299, 'pressure', 'ss', 'end');
  s += `<line x1="${X(0)}" y1="${VB}" x2="${X(10.5)}" y2="${VB}" style="stroke:var(--c-mut)"/>` + `<line x1="${X(0)}" y1="${PEEP + 8}" x2="${X(10.5)}" y2="${PEEP + 8}" style="stroke:var(--c-mut)"/>`;
  s += E.map(t => `<path d="M${X(t)} 90 l-7 -14 h14 z" class="nerve" style="fill:var(--c-nerve,currentColor);fill-opacity:.7"/>`).join('');
  s += `<rect x="${X(3.4)}" y="62" width="${X(8.1) - X(3.4)}" height="32" rx="8" class="box" style="fill:none" stroke-dasharray="4 4"/>` + text(X(5.75), 82, 'no effort: sedated or apneic', 'ss');
  s += text(365, 30, 'A patient-triggered full · T timed (machine) · S supported · U unassisted · R release', 'ss');
  // steps
  s += g({ 'data-s': '2', 'data-only': '2', 'data-ovhide': OVK }, text(X(1.25), 112, '▲ effort = TRIGGER (or a timer if none)', 'sl acid'));
  s += g({ 'data-s': '3', 'data-only': '3', 'data-ovhide': OVK }, text(X(5.25), 160, 'TARGET: a set volume, a set pressure, or nothing', 'sl acid'));
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': OVK }, text(X(5.25), 250, 'CYCLE: time, volume, or falling flow ends the breath', 'sl acid'));
  s += g({ 'data-s': '5', 'data-only': '5', 'data-ovhide': OVK }, `<rect x="${X(3.4)}" y="100" width="${X(8.1) - X(3.4)}" height="226" rx="10" class="ovfill" style="fill-opacity:.25"/>` + text(X(5.75), 200, 'BACKUP: does the', 'sl acid') + text(X(5.75), 217, 'ventilator breathe here?', 'sl acid'));
  s += stepBox('1', OVK, 346, 'The same patient on every mode', 'five breathing efforts, then a five-second apnea; pick a mode to see how the ventilator answers');
  s += stepBox('2', OVK, 346, 'Trigger: who starts the breath?', 'the patient\'s effort (pressure or flow trigger) or the machine\'s timer when no effort comes');
  s += stepBox('3', OVK, 346, 'Target (limit): what is controlled during the breath?', 'volume (VC), pressure (PC, pressure support) or nothing beyond a baseline (CPAP)');
  s += stepBox('4', OVK, 346, 'Cycle: what ends inspiration?', 'a set volume or time (mandatory breaths) or flow decay (pressure support)');
  s += stepBox('5', OVK, 346, 'Backup: what happens when the patient stops breathing?', 'mandatory modes keep breathing; spontaneous modes alarm');
  const M = (k, br, extra, l1, l2, opt) => g({ 'data-ov': k }, br.map(hump).join('') + ptrace(br, opt) + extra) + sumBox(k, 346, l1, l2);
  const full = (t, k = 'A') => [t, k, 1];
  s += M('ac', [full(0.6), full(1.9), full(3.1), full(7.1, 'T'), full(8.3), full(9.3)], text(X(7.55), 230, 'backup (timed)', 'ss acid'),
    'Assist-control (VC or PC): every effort gets a full set breath', 'plus timed breaths at the set rate if the patient stops · most support, least work · tachypnea → auto-PEEP');
  s += M('simv', [full(0.6, 'M'), [1.9, 'S', .55], [3.1, 'S', .5], full(4.6, 'T'), full(8.3, 'M'), [9.3, 'S', .55]], '',
    'SIMV: a set number of full breaths; extra efforts get only pressure support', 'breath size varies breath to breath · slowest weaning in trials (Esteban 1995)');
  s += M('psv', [[0.6, 'S', .75], [1.9, 'S', .6], [3.1, 'S', .8], [8.3, 'S', .7], [9.3, 'S', .65]], text(X(5.75), 250, 'no breaths → apnea alarm', 'sl acid'),
    'Pressure support (PSV): every breath is the patient\'s, boosted by a set pressure', 'patient sets rate, size and timing · flow-cycled · no backup rate (apnea ventilation only on alarm)');
  s += M('cpap', E.map(t => [t, 'U', .32]), text(X(5.75), 282, 'constant pressure, no breaths delivered', 'ss'),
    'CPAP: one continuous pressure; the patient does all the breathing', 'raises lung volume and oxygenation · gives no tidal support · no backup', { base: 300 });
  s += M('niv', [[0.6, 'S', .7], [1.9, 'S', .55], [3.1, 'S', .75], full(7.1, 'T'), [8.3, 'S', .65], [9.3, 'S', .6]], text(X(1.25), 258, 'IPAP', 'ss', 'start') + text(X(1.25), 330, 'EPAP', 'ss', 'start'),
    'Noninvasive bilevel (BPAP S/T) by mask: pressure support + backup rate', 'IPAP − EPAP = support · EPAP = PEEP · works like PSV plus a backup rate · mask fit matters');
  s += g({ 'data-ov': 'aprv' }, [...E.map(t => [t, 'U', .28]), [4.0, 'R', .8], [6.6, 'R', .8]].map(hump).join('') +
    `<path d="M${X(0)} 266 L${X(4.0)} 266 L${X(4.0) + 4} 318 L${X(4.5)} 318 L${X(4.5) + 4} 266 L${X(6.6)} 266 L${X(6.6) + 4} 318 L${X(7.1)} 318 L${X(7.1) + 4} 266 L${X(10.5)} 266" class="ln" style="stroke:var(--c-ink)" stroke-width="2.2" fill="none"/>` +
    text(X(2.1), 258, 'P-high (long)', 'ss') + text(X(4.25), 334, 'release', 'ss')) +
    sumBox('aprv', 346, 'APRV: long high pressure with brief releases; patient breathes on top', 'releases do the CO₂ clearance · open-lung strategy · center-dependent; evidence mixed');
  s += M('hfnc', E.map(t => [t, 'U', .34]), `<path d="M${X(0)} 308 H${X(10.5)}" class="ln" style="stroke:var(--c-ink)" stroke-dasharray="6 5" stroke-width="2" fill="none"/>` + text(X(5.75), 298, 'no set pressure (small flow-dependent PEEP)', 'ss'),
    'High-flow nasal cannula (HFNC): heated, humidified high flow; not a ventilator mode', 'you set flow and FiO₂ · washes out dead space, modest PEEP · patient does all the work', { base: 308 });
  return pfig({
    id: 'pf-ventcmp', prefix: P, title: 'Ventilation modes compared: the same patient on each mode', tag: 'Stepwise · mode overlays', w: 640, h: 400,
    label: 'One patient\'s breathing efforts with an apneic pause, and the breaths each ventilation mode delivers in response',
    desc: 'The top lane shows five patient inspiratory efforts with a five-second apnea in the middle. The middle lane shows the size of each delivered breath, labelled A for a patient-triggered full breath, T for a timed machine breath, S for a pressure-supported breath, U for an unassisted breath and R for an APRV release; the bottom lane shows airway pressure. Overlays show assist-control (full breath for every effort plus a backup breath in the apnea), SIMV (some full breaths, the rest supported), pressure support (supported breaths and nothing during apnea), CPAP (flat pressure, small unassisted breaths), noninvasive bilevel S/T (supported breaths plus a backup breath), APRV (high pressure with brief releases) and high-flow nasal cannula (no set pressure).',
    svg: s,
    steps: [
      ['Same patient, every mode', 'This patient makes five breathing efforts and then stops for about five seconds. Comparing how each mode answers the same efforts, and the same apnea, is the fastest way to tell the modes apart.'],
      ['Trigger', 'A breath starts either because the patient made an effort (pressure or flow trigger) or because the machine\'s timer ran out. Modes with a set rate can start breaths by time; purely spontaneous modes cannot.'],
      ['Target', 'During the breath the ventilator controls either a volume (VC, so pressure varies), a pressure (PC or pressure support, so volume varies) or only a baseline pressure (CPAP).'],
      ['Cycle', 'Mandatory breaths end after a set volume or time. Pressure-support breaths end when inspiratory flow falls to a fraction of its peak, so the patient sets the timing.'],
      ['Backup', 'Assist-control, SIMV and bilevel S/T keep delivering timed breaths when the patient stops. Pressure support, CPAP and high-flow do not: they rely on the patient\'s own drive.']
    ],
    overlays: [
      ['ac', 'AC (VC/PC)', 'Assist-control: every effort triggers a full set breath (set volume in VC, set pressure and time in PC), and the set rate is a floor. The usual starting mode after intubation and in ARDS. A patient breathing fast gets a full breath every time, so watch for auto-PEEP and respiratory alkalosis.'],
      ['simv', 'SIMV', 'Synchronized intermittent mandatory ventilation: the set number of full breaths is synchronized to efforts; additional efforts get only pressure support (or none). Breath size varies from breath to breath. In Esteban 1995 it was the slowest way to wean.'],
      ['psv', 'PSV', 'Pressure support: every breath is patient-triggered and boosted by a set pressure, ending when flow falls. Comfortable and used for weaning and spontaneous breathing trials. There is no set rate: apnea triggers an alarm and backup ventilation.'],
      ['cpap', 'CPAP', 'Continuous positive airway pressure: one constant pressure, no support for each breath. Used on the ventilator for breathing trials and by mask for cardiogenic pulmonary edema and obstructive sleep apnea.'],
      ['niv', 'NIV (BPAP S/T)', 'Noninvasive bilevel ventilation by mask: IPAP during inspiration, EPAP (equal to PEEP) during expiration, with a backup rate in S/T mode. First-line for hypercapnic COPD exacerbation (Brochard 1995; ERS/ATS 2017) and helpful in cardiogenic pulmonary edema.'],
      ['aprv', 'APRV', 'Airway pressure release ventilation: a long high pressure (P-high) with brief, timed releases (T-low) that clear CO₂, while the patient breathes spontaneously throughout. An open-lung rescue strategy in some centers; settings and evidence vary.'],
      ['hfnc', 'HFNC', 'High-flow nasal cannula: heated, humidified gas at high flow with a set FiO₂. It is oxygen therapy, not ventilation: no breaths are delivered. It washes out dead space and adds a little PEEP. In FLORALI (2015) it gave more ventilator-free days than mask oxygen or NIV in hypoxemic, non-hypercapnic failure.']
    ],
    cap: '<b>Overview.</b> Modes differ in only four things: what starts the breath, what is controlled during it, what ends it, and whether the machine breathes when the patient does not. Step through those, then pick a mode.'
  });
}

export const cmpDecoder = () => card('Decode the names', table(['Term', 'Meaning'], [
  ['<b>AC</b> (A/C, CMV)', 'Assist-control: full set breath for every trigger, plus a set minimum rate.'],
  ['<b>VC</b> / <b>PC</b>', 'Volume control (set VT and flow) / pressure control (set pressure and inspiratory time).'],
  ['<b>PRVC</b> (VC+, AutoFlow)', 'Adaptive pressure control: the ventilator adjusts pressure breath by breath to reach a target VT.'],
  ['<b>SIMV</b>', 'Set number of mandatory breaths synchronized to effort; other breaths supported or unassisted.'],
  ['<b>PSV</b> / <b>PS</b>', 'Pressure support: patient-triggered, pressure-targeted, flow-cycled.'],
  ['<b>PEEP</b> / <b>CPAP</b>', 'Pressure held at end-expiration / one continuous pressure with no added breath support.'],
  ['<b>IPAP</b> / <b>EPAP</b>', 'Noninvasive inspiratory and expiratory pressures; IPAP − EPAP is the pressure support.'],
  ['<b>BPAP</b> (BiPAP, BiLevel)', 'Noninvasive bilevel pressure; S = spontaneous, S/T = with backup rate. "BiPAP" is a brand name.'],
  ['<b>APRV</b>', 'Airway pressure release ventilation: long P-high with brief releases.'],
  ['<b>HFNC</b>', 'High-flow nasal cannula: heated, humidified oxygen at high flow; not a ventilator mode.'],
  ['<b>PAV</b> / <b>NAVA</b>', 'Proportional assist / neurally adjusted ventilatory assist: support in proportion to the patient\'s effort or diaphragm signal.']
], 'compact'));

export const cmpTables = () =>
  // VERIFY: typical setting ranges in this table (docs/VERIFY.md row 133)
  '<h3>Modes side by side</h3>' + table(['Mode', 'Trigger', 'Target (limit)', 'Cycle', 'Backup if apnea', 'Patient work', 'Best for', 'Watch for'], [
    ['<b>AC / VC</b>', 'Patient or timer', 'Volume (set flow)', 'Volume / time', 'Yes (set rate)', 'Lowest', 'Most new intubations; ARDS (VT 6 mL/kg PBW)', 'Rising peak/plateau; flow starvation; auto-PEEP if tachypneic'],
    ['<b>AC / PC</b>', 'Patient or timer', 'Pressure', 'Time', 'Yes', 'Low', 'Pressure-limited ventilation; leaks; comfort', 'VT falls when compliance falls or resistance rises; VT can rise with strong efforts'],
    ['<b>PRVC</b> (adaptive)', 'Patient or timer', 'Pressure adjusted to target VT', 'Time', 'Yes', 'Low', 'VT guarantee with decelerating flow', 'Strong efforts → machine lowers support'],
    ['<b>SIMV</b> (+PS)', 'Patient or timer', 'Volume or pressure (mandatory); PS for others', 'Mixed', 'Yes (set rate)', 'Variable', 'Rarely first choice now', 'Slow weaning; extra work on unsupported breaths'],
    ['<b>PSV</b>', 'Patient only', 'Pressure', 'Flow (≈25% of peak)', 'No (apnea alarm)', 'Moderate', 'Comfort; weaning; breathing trials', 'Apnea with sedation; VT varies; leaks delay cycling'],
    ['<b>CPAP</b> (vent)', 'Patient only', 'Baseline pressure only', 'Patient', 'No', 'Full', 'Spontaneous breathing trials', 'No tidal support'],
    ['<b>APRV</b>', 'Timer (releases); patient breathes freely', 'P-high', 'Time (T-high/T-low)', 'Releases continue', 'Variable', 'Rescue oxygenation (center-specific)', 'Large VT during releases; hypercapnia; hemodynamics'],
    ['<b>NIV: BPAP S/T</b>', 'Patient or backup timer', 'IPAP over EPAP', 'Flow or time', 'Yes (S/T)', 'Moderate', 'Hypercapnic COPD; cardiogenic edema; obesity hypoventilation', 'Mask leak, aspiration, delayed intubation; needs a protected, alert patient'],
    ['<b>NIV: CPAP mask</b>', 'Patient', 'Constant pressure', 'Patient', 'No', 'Full', 'Cardiogenic pulmonary edema; OSA', 'No CO₂ help in hypercapnia'],
    ['<b>HFNC</b>', 'None (continuous flow)', 'Flow and FiO₂', 'None', 'No', 'Full', 'Hypoxemic, non-hypercapnic failure; post-extubation support', 'Masks worsening; delayed intubation (reassess often)']
  ], 'compact') +
  '<h3>Which one when</h3>' + table(['Situation', 'Usual choice', 'Why'], [
    ['Just intubated, any cause', 'AC (VC or PC)', 'Full support while sedated; set rate prevents apnea.'],
    ['ARDS', 'AC/VC with VT 6 mL/kg PBW, plateau ≤30, PEEP by table; prone if severe', 'Lung-protective ventilation (ARDSNet). APRV and ECMO are rescue options in experienced centers.'],
    ['Asthma or COPD on the ventilator', 'AC/VC, low rate, short inspiration', 'Longest expiratory time to limit auto-PEEP; accept hypercapnia.'],
    ['Awake, triggering, improving', 'PSV, then a breathing trial', 'Patient controls timing; trial on low PS or T-piece (once daily is as good as more, Esteban 1995).'],
    ['Hypercapnic COPD exacerbation, alert', 'NIV bilevel', 'Reduced intubation and mortality (Brochard 1995); ERS/ATS strong recommendation.'],
    ['Cardiogenic pulmonary edema', 'CPAP or bilevel by mask', 'PEEP lowers preload and afterload and recruits flooded alveoli.'],
    ['Hypoxemic failure without hypercapnia', 'HFNC (NIV with caution)', 'FLORALI: more ventilator-free days and lower 90-day mortality with HFNC than NIV.'],
    ['Unable to protect airway, vomiting, shock, or failing NIV/HFNC', 'Intubate → AC', 'Noninvasive support only buys time in the right patient.']
  ], 'compact');

export const cmpWrong = [
  ['Mandatory breath for every trigger', 'Breath stacking on AC', 'Rapid triggering (pain, acidosis, anxiety) → full VT each time', 'Auto-PEEP, alkalosis, hypotension', 'Treat drive; consider PSV or PC; sedation if needed'],
  ['Patient drive present', 'Apnea on PSV or CPAP', 'Sedation or opioids remove drive; no set rate', 'Apnea alarm, falling minute ventilation', 'Switch to AC; lighten sedation'],
  ['Sealed mask', 'NIV failure', 'Leak, agitation, secretions, worsening disease', 'No improvement in pH or work of breathing in 1–2 h', 'Intubate; do not delay']
];
export const cmpQuiz = { stem: 'A patient on pressure support becomes apneic after a fentanyl bolus. Why does the ventilator not deliver breaths?', opts: ['PSV is volume-cycled', 'PSV has no set (backup) rate', 'PEEP is too high', 'The trigger is too sensitive'], ans: 'b', exp: 'Every PSV breath must be patient-triggered; switch to assist-control.' };

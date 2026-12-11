// Critical care physiology, part D: mechanical circulatory and respiratory support compared (IABP, Impella, RV support, TandemHeart, VA/VV-ECMO, ECPELLA, durable LVAD).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { arr, tube, sumBox, stepBox } from '../renal/phys-a.mjs';
import { REF, TEXTS } from './refs.mjs';

// Layout: the circulation in series as a loop. Top row RA → RV → PA/lungs → LA; LA ↓ LV; bottom row LV → aorta → body → back to RA.
const NODES = {
  ra: [40, 70, 'Right atrium', '(venae cavae)'], rv: [180, 70, 'Right', 'ventricle'], lung: [320, 70, 'PA → lungs', '(gas exchange)'], la: [460, 70, 'Left atrium', ''],
  body: [40, 196, 'Body', '(organs)'], ao: [250, 196, 'Aorta and', 'arteries'], lv: [460, 196, 'Left', 'ventricle']
};
const W = 90, H = 44;
const node = k => { const [x, y, a, b] = NODES[k]; return box(x, y, W, H, b ? [a, b] : a, 'box', 'ss'); };

function mcsFig() {
  const P = 'fmcs', OVK = 'iabp imp rv tandem vaecmo ecpella vvecmo lvad';
  const dev = (d, cls = 'var(--c-horm)') => tube(d, 6, cls, ' stroke-dasharray="10 6" fill="none"');
  const chip = (x, y, lines, w = 116) => box(x - w / 2, y - 15, w, 30, lines, 'box', 'ss');
  let s = '';
  // normal circulation in series
  s += Object.keys(NODES).map(node).join('');
  s += arr(130, 92, 178, 92, P, 'vein') + arr(270, 92, 318, 92, P, 'vein') + arr(410, 92, 458, 92, P, 'art') + arr(505, 114, 505, 194, P, 'art');
  s += arr(460, 218, 342, 218, P, 'art') + arr(250, 218, 132, 218, P, 'art') + arr(85, 196, 85, 116, P, 'vein');
  s += text(320, 30, 'The circulation is two pumps in series: right heart → lungs → left heart → body', 'ss');
  s += g({ 'data-s': '2', 'data-ovhide': OVK }, text(320, 268, 'Every device answers: where does it DRAIN blood from, and where does it RETURN it?', 'sl'));
  s += g({ 'data-s': '3', 'data-only': '3', 'data-ovhide': OVK }, chip(230, 155, ['pump +', 'OXYGENATOR'], 110) + text(230, 186, '= "ECMO"', 'ss'));
  s += g({ 'data-s': '4', 'data-only': '4', 'data-ovhide': OVK }, arr(400, 150, 466, 196, P, 'acid') + text(395, 145, 'LV: unloaded or loaded?', 'ss acid', 'end'));
  s += stepBox('1', OVK, 330, 'Normal: right heart and left heart pump in series', 'whatever one side pumps must pass through the lungs before the other side can pump it');
  s += stepBox('2', OVK, 330, 'Name the drain and the return', 'that decides which chamber is bypassed, which is unloaded, and whether the device can work without the heart');
  s += stepBox('3', OVK, 330, 'Is there an oxygenator in the circuit?', 'yes = ECMO (gas exchange); no = a pump only, so the patient\'s own lungs must work');
  s += stepBox('4', OVK, 330, 'What happens to the left ventricle?', 'draining LV or LA unloads it; returning blood to the aorta against the LV raises its afterload');
  s += stepBox('5', OVK, 330, 'Then: how much flow, and for how long', 'IABP < 1 L/min augmentation · Impella and ECMO several L/min · durable LVAD for years');
  const M = (k, inner, l1, l2) => g({ 'data-ov': k }, inner) + sumBox(k, 330, l1, l2);
  // IABP: balloon in the aorta, no drain or return
  s += M('iabp', `<ellipse cx="295" cy="252" rx="36" ry="6" class="horm" style="fill:var(--c-horm);fill-opacity:.55;stroke:var(--c-horm)"/>` + chip(295, 155, ['IABP balloon', 'in the aorta']) + arr(295, 170, 295, 192, P, 'horm') + text(295, 272, 'balloon in descending aorta', 'ss') + text(560, 292, 'diastole: inflates → coronary perfusion ↑ · systole: deflates → afterload ↓', 'ss', 'end'),
    'IABP: counterpulsation, no pump flow', 'needs the patient\'s own rhythm and LV · modest support · no oxygenator');
  // Impella CP / 5.5: LV → aorta across the aortic valve
  s += M('imp', dev('M470 196 Q 470 150 400 150 Q 330 150 330 194', 'var(--c-art)') + chip(400, 150, ['Impella', 'LV → aorta']) + text(505, 268, 'LV unloaded', 'sl acid'),
    'Impella (LV): axial pump across the aortic valve', 'drains the LV, returns to the ascending aorta · unloads the LV · no oxygenator');
  // RV support: RA → PA
  s += M('rv', dev('M110 114 Q 110 155 225 155 Q 340 155 350 116', 'var(--c-vein)') + chip(225, 155, ['Impella RP /', 'ProtekDuo']) + text(225, 268, 'RV bypassed', 'sl acid'),
    'Percutaneous RV support: RA (or IVC) → pulmonary artery', 'bypasses a failing RV · LV must still work · an oxygenator can be added (ProtekDuo)');
  // TandemHeart: LA (transseptal) → femoral artery
  s += M('tandem', dev('M480 114 Q 480 150 390 155 Q 300 160 300 194', 'var(--c-art)') + chip(390, 155, ['TandemHeart', 'LA → artery']) + text(505, 268, 'LA and LV unloaded', 'sl acid'),
    'TandemHeart: left atrium (transseptal) → femoral artery', 'bypasses the LV · requires a transseptal puncture · oxygenator can be added');
  // VA-ECMO: RA → pump + oxygenator → aorta (retrograde)
  const va = dev('M110 114 Q 110 155 190 155 Q 265 155 270 194', 'var(--c-art)') + chip(190, 155, ['pump +', 'oxygenator']);
  s += M('vaecmo', va + arr(380, 232, 446, 232, P, 'acid') + text(505, 268, 'LV afterload ↑', 'sl acid') + text(320, 268, 'heart AND lungs bypassed', 'ss'),
    'VA-ECMO: vein → pump + oxygenator → artery', 'full heart-lung support · retrograde aortic flow raises LV afterload (LV distension, pulmonary edema)');
  // ECPELLA
  s += M('ecpella', va + dev('M470 196 Q 470 150 420 150 Q 360 150 350 194', 'var(--c-horm)') + chip(420, 150, ['Impella', 'vents the LV'], 100),
    'ECPELLA (ECMELLA): VA-ECMO plus an Impella', 'ECMO supplies flow and oxygen; the Impella unloads the LV that ECMO loads');
  // VV-ECMO: RA → oxygenator → RA
  s += M('vvecmo', dev('M55 114 Q 55 165 172 165', 'var(--c-vein)') + dev('M240 150 Q 240 108 134 108', 'var(--c-art)') + chip(230, 165, ['oxygenator', 'vein → vein']) + text(330, 268, 'oxygenated blood still goes through the patient\'s own heart', 'ss'),
    'VV-ECMO: vein → oxygenator → vein', 'gas exchange only · NO circulatory support · the patient\'s heart must pump the oxygenated blood');
  // Durable LVAD
  s += M('lvad', dev('M500 240 Q 500 290 400 290 Q 300 290 300 242', 'var(--c-art)') + chip(400, 290, ['LVAD (surgical)', 'apex → aorta'], 130) + text(556, 262, 'driveline to', 'ss', 'start') + text(556, 275, 'controller', 'ss', 'start'),
    'Durable LVAD: LV apex → ascending aorta', 'surgically implanted · months to years (bridge or destination) · continuous flow: often no palpable pulse');
  return pfig({
    id: 'pf-mcs', prefix: P, title: 'ECMO and mechanical circulatory support compared: where each device drains and returns', tag: 'Stepwise · device overlays', w: 640, h: 390,
    label: 'The circulation as two pumps in series, with each support device drawn as a bypass between chambers',
    desc: 'Boxes show the right atrium, right ventricle, pulmonary artery and lungs, left atrium, left ventricle, aorta and body connected in a loop. Overlays draw each device as a dashed bypass: IABP as a balloon in the aorta; Impella from LV to aorta; Impella RP or ProtekDuo from right atrium to pulmonary artery; TandemHeart from left atrium to femoral artery; VA-ECMO from right atrium through a pump and oxygenator to the aorta, raising LV afterload; ECPELLA adding an Impella to vent the LV; VV-ECMO from vein through an oxygenator back to vein; and a durable LVAD from LV apex to ascending aorta.',
    svg: s,
    steps: [
      ['Two pumps in series', 'The right heart pumps through the lungs into the left heart, which pumps to the body. Support for one side only helps if the other side and the lungs can handle the flow.'],
      ['Drain and return', 'Every device is a bypass. Its drain site is the chamber it unloads; its return site is where the blood re-enters. Everything between the two is bypassed.'],
      ['Oxygenator or not', 'An oxygenator in the circuit makes it ECMO. VV-ECMO only replaces the lungs; VA-ECMO replaces heart and lungs. Impella, TandemHeart and LVADs are pumps only unless an oxygenator is spliced in.'],
      ['The LV question', 'Draining the LV or LA (Impella, TandemHeart, LVAD) unloads it: lower filling pressures and wall stress. Peripheral VA-ECMO returns blood up the aorta against the LV, so a weak LV may not open its valve, distends, and floods the lungs.'],
      ['Flow and time', 'IABP adds well under 1 L/min. Percutaneous pumps and ECMO deliver several litres per minute for days to weeks. A durable LVAD is surgically implanted for months to years.']
    ],
    overlays: [
      ['iabp', 'IABP', 'Intra-aortic balloon pump: a balloon in the descending aorta inflates in diastole (raises coronary perfusion) and deflates just before systole (lowers afterload). It moves no blood itself, so it needs a working LV and a reasonably regular rhythm. IABP-SHOCK II (2012) showed no 30-day mortality benefit in infarct-related cardiogenic shock.'],
      ['imp', 'Impella (LV)', 'A microaxial pump placed retrograde across the aortic valve: drains the LV and ejects into the ascending aorta, directly unloading the LV. Sizes range from percutaneous (CP) to surgical (5.5). DanGer Shock (2024): lower 180-day mortality in STEMI cardiogenic shock, with more bleeding, limb ischemia and kidney replacement.'],
      ['rv', 'RV support', 'Percutaneous RV support moves blood from the RA or IVC into the pulmonary artery (Impella RP; ProtekDuo through a jugular dual-lumen cannula, which can also take an oxygenator). Used for RV failure after MI, LVAD implant or transplant. The LV and lungs must be able to handle the flow.'],
      ['tandem', 'TandemHeart', 'A centrifugal pump draws oxygenated blood from the left atrium via a transseptal cannula and returns it to a femoral artery, bypassing the LV. Needs an intact atrial septum puncture and experienced operators.'],
      ['vaecmo', 'VA-ECMO', 'Venoarterial ECMO drains venous blood, oxygenates it and pumps it into the arterial system: full heart and lung support, and the only option during cardiac arrest (ECPR). Peripheral femoral return raises LV afterload, and with recovering LV output can cause differential (north–south) hypoxia. ECLS-SHOCK (2023): no 30-day mortality benefit in infarct-related shock, with more bleeding and vascular complications.'],
      ['ecpella', 'ECPELLA', 'VA-ECMO plus an Impella ("ECMELLA"): ECMO provides flow and gas exchange; the Impella vents the loaded LV. Other ways to vent include an IABP, atrial septostomy or a surgical LV vent.'],
      ['vvecmo', 'VV-ECMO', 'Venovenous ECMO drains venous blood, oxygenates it and returns it to the venous side. It replaces the lungs only; the patient\'s own heart must pump. For severe ARDS when lung-protective ventilation fails (CESAR 2009 for referral; EOLIA 2018 for early ECMO). Recirculation lowers its efficiency.'],
      ['lvad', 'Durable LVAD', 'A surgically implanted continuous-flow pump from the LV apex to the ascending aorta, powered through a driveline. For advanced heart failure as a bridge to transplant or as destination therapy. Pulse may be absent: use a Doppler MAP. MOMENTUM 3 (2019) established the fully magnetically levitated centrifugal pump.']
    ],
    cap: '<b>Overview.</b> Device names are confusing; their plumbing is not. Step through the questions, then pick a device to see what it drains, where it returns, and what it does to the left ventricle.'
  });
}

export const mcs = () => section({
  id: 'icu-mcs', label: 'Section 5', title: 'ECMO and mechanical circulatory support: how each device works and how they differ',
  intro: '<p>IABP, Impella, TandemHeart, VA-ECMO, VV-ECMO and LVADs are often discussed together, but they do different jobs. Four questions separate them: where the device drains blood, where it returns it, whether it adds oxygen, and what it does to the left ventricle.</p>',
  t30: [
    'ECMO = pump + oxygenator. VV-ECMO replaces the lungs only; VA-ECMO replaces heart and lungs.',
    'VV-ECMO gives no blood-pressure support: the patient\'s heart must pump the oxygenated blood.',
    'Impella and TandemHeart are pumps that unload the left side; IABP only augments (no pump flow).',
    'Peripheral VA-ECMO raises LV afterload: watch for LV distension and pulmonary edema; vent it if needed (ECPELLA).',
    'In infarct-related shock, routine IABP (IABP-SHOCK II) and routine VA-ECMO (ECLS-SHOCK) did not lower mortality; Impella in selected STEMI shock did (DanGer Shock), at the cost of more complications.'
  ],
  body: '<div class="grid2">' + card('Decode the names', table(['Term', 'Meaning'], [
    ['<b>MCS</b>', 'Mechanical circulatory support: any device that adds blood flow or reduces cardiac work.'],
    ['<b>ECMO / ECLS</b>', 'Extracorporeal membrane oxygenation / life support: an external pump plus a membrane oxygenator.'],
    ['<b>VV</b> vs <b>VA</b>', 'Drain from a vein, return to a <b>vein</b> (lungs only) or to an <b>artery</b> (heart and lungs).'],
    ['<b>ECPR</b>', 'VA-ECMO started during cardiac arrest.'],
    ['<b>ECCO₂R</b>', 'Low-flow venovenous circuit that mainly removes CO₂, not enough for oxygenation.'],
    ['<b>VAD</b>', 'Ventricular assist device: <b>LVAD</b>, <b>RVAD</b> or <b>BiVAD</b>; temporary (percutaneous or surgical) or durable (implanted).'],
    ['<b>Counterpulsation</b>', 'IABP timing: inflate in diastole, deflate in systole.'],
    ['<b>Venting</b>', 'Any way of unloading the LV during VA-ECMO (Impella, IABP, septostomy, surgical vent).']
  ], 'compact')) + card('Physiology that separates them', ul([
    '<b>Series vs parallel:</b> VA-ECMO runs <i>in parallel</i> with the heart (part of the venous return skips it). Impella, TandemHeart and LVADs run <i>in series</i> with the left heart (blood still crosses the lungs first), so a failing RV or lungs limit them.',
    '<b>Preload dependence:</b> every pump can only move the blood it receives. Hypovolemia, tamponade or RV failure cause "suction events" and low flow.',
    '<b>Afterload:</b> axial and centrifugal pump flow falls as the pressure they pump against rises; hypertension reduces device output.',
    '<b>Oxygen:</b> on VV-ECMO, arterial saturation depends on ECMO flow relative to cardiac output; on femoral VA-ECMO, blood ejected by a recovering LV may carry poorly oxygenated blood to the heart and brain (' + def('differential hypoxia', 'Also called north–south or harlequin syndrome: in femoral VA-ECMO with lung failure, the upper body receives blood ejected by the native LV (deoxygenated) while the lower body receives oxygenated ECMO flow. Monitor a right radial arterial gas.') + ').'
  ])) + '</div>' +
  // VERIFY: device flow ranges and durations below are approximate manufacturer/review figures (docs/VERIFY.md row 131)
  '<h3>Devices side by side</h3>' + table(['Device', 'Drains from → returns to', 'Oxygenator', 'Support (approx.)', 'Effect on LV', 'Needs', 'Typical use', 'Main risks'], [
    ['<b>IABP</b>', 'None (balloon in descending aorta)', 'No', 'Augments; under 1 L/min', 'Afterload ↓ modestly', 'Own LV output and a trigger (ECG or pressure)', 'Mechanical complications of MI, bridge, high-risk PCI', 'Limb ischemia, bleeding, poor tracking with tachyarrhythmia'],
    ['<b>Impella</b> (CP, 5.5)', 'LV → ascending aorta', 'No', 'About 3–6 L/min by size', 'Unloads', 'Adequate RV and lungs; no LV thrombus; no severe AS or mechanical AV', 'Cardiogenic shock (selected STEMI), high-risk PCI, ECMO venting', 'Hemolysis, bleeding, limb ischemia, migration'],
    ['<b>Impella RP / ProtekDuo</b>', 'RA/IVC → pulmonary artery', 'Optional (ProtekDuo)', 'Several L/min', 'Indirect (fills the LV)', 'Working LV', 'Acute RV failure', 'Hemolysis, bleeding, malposition'],
    ['<b>TandemHeart</b>', 'LA (transseptal) → femoral artery', 'Optional', 'About 4 L/min', 'Unloads LA and LV', 'Transseptal access; working RV', 'Cardiogenic shock, high-risk PCI', 'Cannula migration into RA (desaturation), septal shunt'],
    ['<b>VA-ECMO</b>', 'Vein (RA) → artery (femoral or central)', 'Yes', 'Full flow, several L/min', '<b>Afterload ↑</b>', 'Perfusion team; anticoagulation', 'Refractory cardiogenic shock, ECPR, massive PE', 'LV distension, limb ischemia, bleeding, stroke, differential hypoxia'],
    ['<b>ECPELLA</b>', 'VA-ECMO + Impella', 'Yes', 'Full flow', 'Unloaded by the Impella', 'Both systems', 'VA-ECMO with LV distension or pulmonary edema', 'Sum of both (hemolysis, bleeding)'],
    ['<b>VV-ECMO</b>', 'Vein → vein (femoral–jugular, or one dual-lumen jugular cannula)', 'Yes', 'Gas exchange only', 'None', 'Adequate native cardiac output', 'Severe ARDS, bridge to lung transplant', 'Recirculation, bleeding, circuit thrombosis'],
    ['<b>ECCO₂R</b>', 'Vein → vein, low flow', 'Yes (small)', 'CO₂ removal only', 'None', 'Native oxygenation adequate', 'Hypercapnic failure (investigational in most settings)', 'Bleeding, hemolysis'],
    ['<b>Durable LVAD</b>', 'LV apex → ascending aorta', 'No', 'Full LV output; months to years', 'Unloads', 'Adequate RV; surgical candidate', 'Advanced HF: bridge to transplant or destination', 'Driveline infection, GI bleeding, stroke, pump thrombosis, RV failure']
  ], 'compact') +
  '<h3>Which one when</h3>' + table(['Problem', 'Device usually considered', 'Why'], [
    ['Cardiogenic shock, LV failure, lungs OK', 'Impella or TandemHeart (selected), VA-ECMO if profound', 'Unload the LV and raise output; choose by shock stage, RV function and access.'],
    ['Cardiogenic shock with severe hypoxemia, or biventricular failure', 'VA-ECMO (± LV vent)', 'Only VA-ECMO supports both circulation and gas exchange.'],
    ['Refractory cardiac arrest with a reversible cause', 'ECPR (VA-ECMO)', 'Restores flow while the cause is treated.'],
    ['Massive PE with collapse', 'VA-ECMO', 'Bypasses the obstructed RV and lungs while clot is treated.'],
    ['Isolated RV failure (RV MI, after LVAD)', 'Impella RP / ProtekDuo, or VA-ECMO', 'Bypass the RV; an LV-only device would empty the LV.'],
    ['Severe ARDS despite lung-protective ventilation, heart OK', 'VV-ECMO', 'Replaces gas exchange; VA support is not needed.'],
    ['ARDS with septic cardiomyopathy and shock', 'VA- or hybrid VVA-ECMO (specialist decision)', 'Needs both oxygenation and flow.'],
    ['Mechanical complication of MI (VSD, acute MR) awaiting surgery', 'IABP or Impella', 'Afterload reduction lowers regurgitant or shunt flow.'],
    ['Chronic stage D heart failure', 'Durable LVAD (or transplant)', 'Long-term support at home.']
  ], 'compact') +
  '<div class="grid2">' + card('What changes for the internist', ul([
    '<b>Blood pressure:</b> with continuous-flow devices (LVAD, Impella, VA-ECMO) the pulse may be narrow or absent; measure a mean pressure (arterial line or Doppler).',
    '<b>Anticoagulation:</b> nearly all need heparin or an alternative; bleeding is the commonest complication; watch for heparin-induced thrombocytopenia and acquired von Willebrand deficiency.',
    '<b>Hemolysis:</b> rising LDH, plasma free hemoglobin and dark urine suggest pump malposition or thrombosis.',
    '<b>Limbs:</b> large femoral cannulas need distal perfusion checks (and often a distal perfusion catheter).',
    '<b>Right radial gas</b> on femoral VA-ECMO shows what the brain and coronaries receive.',
    '<b>Kidneys:</b> CRRT can be connected to an ECMO circuit (see the renal dialysis section).'
  ])) + card('LVAD patient in the ED', ul([
    'Listen for the pump hum; check the controller for alarms and flow.',
    'Use a Doppler MAP and the center\'s target range <!-- VERIFY: LVAD MAP target ranges are center-specific -->.',
    'Low flow: think hypovolemia, RV failure, tamponade, arrhythmia or pump thrombosis.',
    'GI bleeding (angiodysplasia, acquired von Willebrand) and driveline infection are common.',
    'If the patient is unresponsive with no perfusion, follow the center\'s LVAD arrest protocol and call the VAD team early <!-- VERIFY: compressions guidance per AHA 2017 VAD statement not checked -->.'
  ])) + '</div>',
  figs: [mcsFig()],
  wrong: [
    ['LV ejects against aortic pressure', 'LV distension on VA-ECMO', 'Retrograde arterial flow raises afterload; weak LV cannot open the aortic valve', 'Loss of arterial pulsatility, pulmonary edema, smoke in the LV on echo', 'Reduce ECMO flow if possible, add inotrope, or vent (Impella, IABP, septostomy)'],
    ['Native lungs oxygenate LV output', 'Differential hypoxia', 'Recovering LV ejects deoxygenated blood to the arch vessels', 'Low right radial SaO₂, normal femoral SaO₂', 'Improve ventilation, or convert to VAV or central return'],
    ['VV circuit returns to the venous side', 'Recirculation', 'Return jet is drawn straight back into the drainage cannula', 'Low patient SaO₂ despite high ECMO flow; drainage blood looks red', 'Reposition cannulas, adjust flow'],
    ['LV-only device needs RV output', 'RV failure on Impella or LVAD', 'Device empties the LV faster than the RV can fill it', 'Rising CVP, low device flow, suction alarms', 'Inotrope, pulmonary vasodilator, RV support'],
    ['Smooth pump flow', 'Hemolysis or pump thrombosis', 'Shear from malposition or clot', 'LDH ↑, free Hb ↑, dark urine, power spikes (LVAD)', 'Check position by echo; intensify anticoagulation; device exchange']
  ],
  boxes: {
    pearl: ['VV-ECMO cannot treat shock from heart failure; VA-ECMO can.', 'The IABP is the only device here that does not move blood itself.'],
    pit: ['Assuming a patient on VV-ECMO has circulatory support.', 'Reading a femoral arterial gas on VA-ECMO: it reflects ECMO blood, not what the brain gets.'],
    hy: ['When VA-ECMO flow is high and the arterial line goes flat, look at the LV with echo before increasing flow.']
  },
  case: { title: 'Cold and wet after an anterior STEMI', stem: 'A 59-year-old man with an anterior STEMI is in shock after PCI: BP 78/50 on norepinephrine and dobutamine, lactate 6 mmol/L, PCWP 30 mmHg, CVP 10 mmHg, SpO₂ 95% on 6 L.', qa: [
    ['Which side has failed, and are the lungs working?', 'Left-sided failure (high PCWP, modest CVP) with adequate oxygenation, so a left-sided pump is reasonable.'],
    ['Which device fits?', 'A transvalvular LV pump (Impella) unloads the LV in series with a working RV; DanGer Shock supports this in selected STEMI shock. Escalate to VA-ECMO if the RV fails, oxygenation fails or he arrests.'],
    ['Twelve hours later the CVP is 22 mmHg and Impella flow falls.', 'RV failure: the LV pump has outrun the RV. Add RV support (Impella RP / ProtekDuo) or convert to VA-ECMO with LV venting.']
  ] },
  quiz: { title: 'ECMO and MCS quiz', qs: [
    { stem: 'Which device provides gas exchange but no circulatory support?', opts: ['VA-ECMO', 'VV-ECMO', 'Impella CP', 'IABP'], ans: 'b', exp: 'VV-ECMO returns blood to the venous side; the patient\'s heart must pump it.' },
    { stem: 'Femoral VA-ECMO: right radial SaO₂ 82%, femoral SaO₂ 99%. The problem is:', opts: ['Recirculation', 'Differential hypoxia', 'Oxygenator failure', 'Hemolysis'], ans: 'b', exp: 'The native LV is ejecting poorly oxygenated blood into the arch.' },
    { stem: 'Which device increases LV afterload?', opts: ['Impella', 'Peripheral VA-ECMO', 'TandemHeart', 'IABP'], ans: 'b', exp: 'Retrograde aortic return pushes against the LV; the others unload it.' },
    { stem: 'An IABP works by:', opts: ['Pumping blood from the LV to the aorta', 'Inflating in diastole and deflating before systole', 'Oxygenating venous blood', 'Draining the left atrium'], ans: 'b', exp: 'Counterpulsation; no blood is pumped by the device.' },
    { stem: 'A patient on an LV Impella develops rising CVP and falling device flow. Most likely:', opts: ['LV thrombus', 'RV failure', 'Aortic regurgitation', 'Recirculation'], ans: 'b', exp: 'An LV-only pump depends on the RV to fill it.' },
    { stem: 'Severe ARDS with normal biventricular function, PaO₂/FiO₂ 60 despite prone positioning. Best extracorporeal option:', opts: ['VA-ECMO', 'VV-ECMO', 'IABP', 'Impella'], ans: 'b', exp: 'Lungs-only failure → VV-ECMO (EOLIA, CESAR).' }
  ] },
  links: '<a href="../devices/anatomy.html">devices: IABP, Impella, VA-ECMO, TandemHeart anatomy</a> · <a href="../pulm/anatomy.html">pulmonary: VV-ECMO cannula configurations</a> · <a href="../cardio/physiology.html#pf-shock">cardiology: shock hemodynamics</a> · <a href="../renal/physiology.html#renal-dialysis">renal: CRRT and dialysis modalities</a>',
  sources: [REF.saeed, REF.naidu, REF.vandiepen, REF.iabp2, REF.danger, REF.eclsShock, REF.cesar, REF.eolia, REF.momentum, TEXTS.marino]
});

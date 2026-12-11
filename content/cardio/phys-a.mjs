// Cardiology physiology, part A: cardiac cycle (Wiggers), pressure–volume loops, Frank–Starling/venous return.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';
import { scale, smooth, poly, text, line, path, g, axes, r1, tracer } from '../../build/author/svg.mjs';

// ======================= 1. Cardiac cycle (Wiggers) =======================
function wiggers() {
  const fx = scale(0, 0.8, 100, 610), fy = scale(0, 200, 230, 30), fv = scale(40, 130, 318, 258);
  const P = pts => smooth(pts.map(([t, p]) => [fx(t), fy(p)]), 0.35);
  const V = pts => smooth(pts.map(([t, p]) => [fx(t), fv(p)]), 0.35);
  const ao = [[0, 82], [0.05, 80], [0.09, 100], [0.15, 119], [0.22, 115], [0.28, 105], [0.30, 98], [0.315, 102], [0.36, 99], [0.5, 92], [0.65, 86], [0.8, 82]];
  const lv = [[0, 10], [0.025, 42], [0.05, 81], [0.09, 104], [0.15, 122], [0.22, 116], [0.28, 104], [0.30, 95], [0.33, 55], [0.36, 18], [0.38, 6], [0.42, 3], [0.5, 4], [0.68, 7], [0.74, 11], [0.8, 10]];
  const la = [[0, 9], [0.03, 11], [0.1, 5], [0.2, 8], [0.3, 11], [0.37, 14], [0.42, 6], [0.5, 6], [0.68, 7], [0.74, 12], [0.8, 9]];
  const vol = [[0, 120], [0.05, 120], [0.1, 98], [0.2, 62], [0.3, 50], [0.38, 50], [0.44, 85], [0.5, 103], [0.68, 108], [0.76, 120], [0.8, 120]];
  const bands = [[1, 0, 0.05, 'IVC'], [2, 0.05, 0.30, 'Ejection'], [3, 0.30, 0.38, 'IVR'], [4, 0.38, 0.5, 'Rapid filling'], [5, 0.5, 0.68, 'Diastasis'], [6, 0.68, 0.8, 'Atrial kick']];
  let s = '';
  bands.forEach(([n, a, b, l]) => { s += g({ 'data-s': n }, `<rect x="${r1(fx(a))}" y="22" width="${r1(fx(b) - fx(a))}" height="392" style="fill:var(--blue)" fill-opacity=".08"/>` + text((fx(a) + fx(b)) / 2, 430, l, 'ss')); });
  [[0, 'MC'], [0.05, 'AO'], [0.30, 'AC'], [0.38, 'MO']].forEach(([t, l]) => { s += line(fx(t), 24, fx(t), 414, ' style="stroke:var(--c-mut)" stroke-dasharray="3 4"') + text(fx(t), 18, l, 'ss'); });
  s += axes({ x0: 100, x1: 610, y0: 30, y1: 230, yt: [0, 40, 80, 120, 160, 200], fy, yl: 'Pressure (mmHg)' });
  s += line(100, 318, 100, 258, ' style="stroke:var(--c-mut)"') + text(92, 262, '130', 'ss', 'end') + text(92, 320, '40', 'ss', 'end') + text(52, 292, 'LV vol (mL)', 'ss', 'middle', ' transform="rotate(-90 52 292)"');
  // normal curves
  s += g({ 'data-ovhide': 'as ar' }, path(P(ao), 'ln', ' style="stroke:var(--c-ink)"') + text(fx(0.16), fy(119) - 8, 'Aortic', 'sl'));
  s += g({ 'data-ovhide': 'as ar' }, path(P(lv), 'ln art') + text(fx(0.12), fy(116) - 4, 'LV', 'sl art', 'end'));
  s += g({ 'data-ovhide': 'mr ms' }, path(P(la), 'ln panc') + text(fx(0.6), fy(7) - 8, 'LA', 'sl panc'));
  s += g({ 'data-ovhide': 'as ar mr ms tachy' }, path(V(vol), 'ln base') + text(fx(0.34), fv(50) - 6, 'ESV ≈ 50', 'ss') + text(fx(0.78), fv(120) - 6, 'EDV ≈ 120', 'ss', 'end'));
  s += g({ 'data-ov': 'as ar mr ms tachy' }, text(355, 292, 'Volume changes for valve lesions: see the pressure–volume loops below', 'ss'));
  // ECG
  const fe = scale(-1, 1, 378, 348);
  const ecg = [[0, 0], [0.004, -0.15], [0.012, 1], [0.022, -0.3], [0.03, 0], [0.18, 0], [0.24, 0.35], [0.30, 0], [0.64, 0], [0.68, 0.18], [0.72, 0], [0.8, 0]];
  s += path(poly(ecg.filter(p => p[0] <= 0.03).map(([t, v]) => [fx(t), fe(v)])) + ' ' + smooth(ecg.filter(p => p[0] >= 0.03).map(([t, v]) => [fx(t), fe(v)]), 0.3).replace('M', 'L'), 'ln', ' style="stroke:var(--c-ink)" stroke-width="1.6"');
  s += text(92, 366, 'ECG', 'ss', 'end') + text(fx(0.015), 342, 'QRS', 'ss') + text(fx(0.24), 342, 'T', 'ss') + text(fx(0.68), 342, 'P', 'ss');
  // sounds
  const snd = (t, lbl, cls = '') => g({}, [0, 1, 2, 3].map(i => line(fx(t) + i * 3, 396, fx(t) + i * 3, 412, ` style="stroke:var(--c-ink)" stroke-width="1.6"`)).join('') + text(fx(t) + 5, 392, lbl, 'ss' + cls));
  s += text(92, 408, 'Sounds', 'ss', 'end') + snd(0.015, 'S1') + snd(0.30, 'S2');
  s += g({ 'data-ov': 'hf' }, snd(0.44, 'S3') + snd(0.75, 'S4'));
  // ---- overlays
  const asLV = [[0, 14], [0.025, 45], [0.05, 82], [0.1, 150], [0.17, 185], [0.24, 165], [0.29, 120], [0.31, 85], [0.34, 40], [0.38, 10], [0.45, 7], [0.68, 11], [0.74, 18], [0.8, 14]];
  const asAo = [[0, 80], [0.05, 78], [0.12, 92], [0.22, 112], [0.29, 100], [0.31, 96], [0.33, 98], [0.5, 90], [0.8, 80]];
  const band = (top, bot, t0, t1) => { const T = top.filter(p => p[0] >= t0 && p[0] <= t1), B = bot.filter(p => p[0] >= t0 && p[0] <= t1).reverse(); return path(poly(T.concat(B).map(([t, p]) => [fx(t), fy(p)])) + 'Z', 'ovfill'); };
  s += g({ 'data-ov': 'as' }, band(asLV, asAo, 0.1, 0.29) + path(P(asAo), 'ln', ' style="stroke:var(--c-ink)"') + path(P(asLV), 'ln art') + text(fx(0.17), fy(185) - 6, 'LV ≈ 185', 'sl art') + text(fx(0.24), fy(108) + 18, 'Aortic: slow, small rise', 'ss') +
    path(`M${fx(0.06)} 412 L${fx(0.16)} 396 L${fx(0.27)} 412 Z`, 'ovfill'));
  const arAo = [[0, 48], [0.05, 46], [0.1, 110], [0.15, 158], [0.22, 148], [0.29, 118], [0.30, 110], [0.32, 113], [0.4, 85], [0.55, 63], [0.7, 52], [0.8, 48]];
  const arLV = [[0, 26], [0.02, 38], [0.05, 47], [0.1, 114], [0.15, 161], [0.22, 150], [0.28, 124], [0.30, 106], [0.34, 40], [0.38, 13], [0.45, 15], [0.6, 19], [0.74, 24], [0.8, 26]];
  s += g({ 'data-ov': 'ar' }, path(P(arAo), 'ln', ' style="stroke:var(--c-ink)"') + path(P(arLV), 'ln art') + text(fx(0.6), fy(63) - 8, 'Aortic diastolic falls (wide pulse pressure)', 'ss') +
    path(`M${fx(0.305)} 396 L${fx(0.32)} 396 L${fx(0.6)} 412 L${fx(0.305)} 412 Z`, 'ovfill'));
  const mrLA = [[0, 10], [0.03, 16], [0.08, 26], [0.2, 38], [0.33, 45], [0.38, 42], [0.45, 15], [0.6, 12], [0.74, 16], [0.8, 12]];
  s += g({ 'data-ov': 'mr' }, path(P(mrLA), 'ln panc') + text(fx(0.33), fy(45) - 8, 'Giant v wave', 'sl panc') + path(`M${fx(0.02)} 396 L${fx(0.3)} 396 L${fx(0.3)} 412 L${fx(0.02)} 412 Z`, 'ovfill'));
  const msLA = [[0, 24], [0.03, 26], [0.1, 20], [0.3, 24], [0.37, 28], [0.45, 24], [0.6, 22], [0.74, 30], [0.8, 25]];
  s += g({ 'data-ov': 'ms' }, band(msLA, lv, 0.38, 0.8) + path(P(msLA), 'ln panc') + text(fx(0.55), fy(24) - 8, 'LA > LV all diastole', 'sl panc') +
    line(fx(0.35), 396, fx(0.35), 412, ' style="stroke:var(--c-acid)" stroke-width="2"') + text(fx(0.35), 392, 'OS', 'ss') + path(`M${fx(0.37)} 396 L${fx(0.38)} 396 L${fx(0.55)} 408 L${fx(0.68)} 408 L${fx(0.78)} 396 L${fx(0.8)} 412 L${fx(0.37)} 412 Z`, 'ovfill'));
  s += g({ 'data-ov': 'tachy' }, `<rect x="${fx(0.42)}" y="24" width="${fx(0.8) - fx(0.42)}" height="386" class="ovfill"/>` + text((fx(0.42) + fx(0.8)) / 2, 120, 'At 120/min the cycle is 500 ms:', 'sl') + text((fx(0.42) + fx(0.8)) / 2, 136, 'this part of diastole is lost', 'sl'));
  return pfig({
    id: 'pf-wiggers', title: 'The cardiac cycle (Wiggers diagram)', tag: 'Stepwise · valve overlays', w: 640, h: 440,
    label: 'Wiggers diagram of the cardiac cycle', desc: 'Aortic, left ventricular and left atrial pressure, left ventricular volume, ECG and heart sounds over one cardiac cycle at about 75 beats per minute, with valve events marked: mitral closure, aortic opening, aortic closure and mitral opening.',
    svg: s,
    steps: [
      ['Isovolumic contraction', 'The QRS starts ventricular contraction. As soon as LV pressure exceeds LA pressure the mitral valve closes (S1). Both valves are shut, so volume is constant while pressure climbs steeply until it exceeds aortic diastolic pressure (about 80 mmHg).'],
      ['Ejection', 'The aortic valve opens and the stroke volume (about 70 mL) leaves the ventricle, fastest in early systole. LV and aortic pressures rise together; late in ejection, momentum carries blood forward even as LV pressure falls just below aortic pressure.'],
      ['Isovolumic relaxation', 'The aortic valve closes (S2, dicrotic notch). Both valves are shut again; LV pressure falls rapidly at constant volume (end-systolic volume, about 50 mL). Relaxation is active and ATP-dependent (SERCA calcium reuptake), so ischemia slows it.'],
      ['Rapid filling', 'When LV pressure drops below LA pressure the mitral valve opens and blood stored in the atrium during systole (the v wave) rushes in: the y descent. Most ventricular filling happens here. An S3 at the end of rapid filling is normal in the young and a sign of volume overload or a dilated LV in adults.'],
      ['Diastasis', 'Pressures in LA and LV equalize and filling slows to a trickle. This is the part of diastole that shortens most as heart rate rises.'],
      ['Atrial systole', 'The P wave triggers atrial contraction, the a wave, adding about 15–20% of filling at rest and more in a stiff ventricle. An S4 means atrial contraction into a non-compliant LV; it cannot occur in atrial fibrillation.']
    ],
    overlays: [
      ['as', 'Aortic stenosis', 'LV systolic pressure far exceeds aortic pressure (the shaded gradient). The aortic pulse rises slowly to a late, low peak (parvus et tardus). Crescendo–decrescendo systolic murmur; LV hypertrophy and a stiff LV make the atrial kick important.'],
      ['ar', 'Aortic regurgitation', 'Blood leaks back into the LV in diastole: aortic diastolic pressure falls and LV diastolic pressure rises, giving a wide pulse pressure. Early diastolic decrescendo murmur. The LV dilates to accommodate the regurgitant volume.'],
      ['mr', 'Mitral regurgitation', 'In systole the LV ejects backward into the LA as well as forward, producing a large LA v wave (seen as a giant v on the wedge tracing). Holosystolic murmur from S1 to S2.'],
      ['ms', 'Mitral stenosis', 'LA pressure stays above LV pressure through diastole (shaded gradient). Opening snap after S2, then a low-pitched diastolic rumble with presystolic accentuation in sinus rhythm. Tachycardia shortens diastole and raises the gradient further.'],
      ['tachy', 'Tachycardia', 'Systole shortens little; diastole shortens a lot. Filling time and coronary perfusion time (mostly diastolic for the LV) fall, which is why tachycardia decompensates mitral stenosis, diastolic dysfunction and coronary disease.'],
      ['hf', 'S3 and S4', 'S3 at the end of rapid filling (volume overload, dilated LV; normal in the young and in pregnancy). S4 with atrial contraction into a stiff LV (hypertension, hypertrophy, ischemia).']
    ],
    cap: '<b>Overview.</b> One cycle at about 75 beats per minute (800 ms). Press <b>Next</b> or <b>Play</b> to step through the six phases, or choose a valve overlay. MC/AO/AC/MO mark mitral closure, aortic opening, aortic closure and mitral opening.'
  });
}

// ======================= 2. Pressure–volume loops =======================
const fV = scale(0, 260, 80, 600), fP = scale(0, 200, 360, 30);
const XY = (v, p) => [fV(v), fP(Math.min(p, 198))];
function loop({ edv, edp, esv, esp, ao, peak, minp = 4, slantC = 0, slantR = 0 }) {
  const sv = edv - esv;
  const A = XY(edv, edp), B = XY(edv - slantC, ao), C = XY(esv, esp), D = XY(esv + slantR, minp);
  const ej = smooth([B, XY(edv - slantC - 0.25 * (sv - slantC), peak - 4), XY(edv - 0.55 * sv, peak), XY(esv + 0.12 * sv, esp + 10), C], 0.45);
  const fill = smooth([D, XY(esv + slantR + 0.3 * (edv - esv - slantR), minp + 1), XY(esv + 0.75 * (edv - esv), edp * 0.55 + minp * 0.3), A], 0.45);
  return { A, B, C, D, fill, ivc: `M${A[0]} ${A[1]} L${r1(B[0])} ${r1(B[1])}`, ej, ivr: `M${r1(C[0])} ${r1(C[1])} L${r1(D[0])} ${r1(D[1])}`, full: `M${A[0]} ${A[1]} L${r1(B[0])} ${r1(B[1])} ` + ej.replace(/^M[^C]+/, '') + ` L${r1(D[0])} ${r1(D[1])} ` + fill.replace(/^M[^C]+/, '') };
}
const edpvr = (a, b, from = 20, to = 245) => smooth(Array.from({ length: 24 }, (_, i) => { const vv = from + (to - from) * i / 23; return XY(vv, a * (Math.exp(b * (vv - 20)) - 1)); }).filter(p => p[1] > 30), 0.5);
const espvr = (ees, v0 = 10, vmax = 90) => `M${r1(fV(v0))} ${r1(fP(0))} L${r1(fV(Math.min(vmax, v0 + 198 / ees)))} ${r1(fP(Math.min(198, ees * (vmax - v0))))}`;
function pvLoops() {
  const OVK = 'pre after contr as ar ms mr hfref hfpef';
  const N = loop({ edv: 120, edp: 8, esv: 50, esp: 100, ao: 80, peak: 122 });
  let s = axes({ x0: 80, x1: 600, y0: 30, y1: 360, xt: [0, 50, 100, 150, 200, 250], yt: [0, 50, 100, 150, 200], fx: fV, fy: fP, xl: 'LV volume (mL)', yl: 'LV pressure (mmHg)' });
  s += g({ 'data-s': '5' }, path(espvr(2.75), 'ln', ' style="stroke:var(--c-mut)" stroke-dasharray="6 4"') + text(fV(62), fP(165), 'ESPVR (contractility)', 'ss', 'end') +
    path(edpvr(0.6, 0.0266), 'ln', ' style="stroke:var(--c-mut)" stroke-dasharray="6 4"') + text(fV(232), fP(60), 'EDPVR (compliance)', 'ss', 'end'));
  s += path(N.full, 'ln', ' style="stroke:var(--c-ink)" stroke-width="1.4" opacity=".55"');
  s += g({ 'data-ovhide': OVK }, tracer(N.full + ' Z', 3));
  s += g({ 'data-s': '1', 'data-ovhide': OVK }, path(N.fill, 'ln base', ' stroke-width="4"') + text(fV(92), fP(4) - 8, 'Filling', 'sl base'));
  s += g({ 'data-s': '2', 'data-ovhide': OVK }, path(N.ivc, 'ln horm', ' stroke-width="4"') + text(fV(126), fP(45), 'Isovolumic contraction', 'sl horm', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': OVK }, path(N.ej, 'ln art', ' stroke-width="4"') + text(fV(85), fP(122) - 10, 'Ejection', 'sl art'));
  s += g({ 'data-s': '4', 'data-ovhide': OVK }, path(N.ivr, 'ln nerve', ' stroke-width="4"') + text(fV(44), fP(55), 'Isovolumic relaxation', 'sl nerve', 'end'));
  [[N.A, 'A · mitral closes', 8, -4], [N.B, 'B · aortic opens', 8, -4], [N.C, 'C · aortic closes', -8, -6], [N.D, 'D · mitral opens', -8, -6]].forEach(([p, l, dx, dy]) => { s += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="4" style="fill:var(--c-ink)"/>` + text(p[0] + dx, p[1] + dy, l, 'ss', dx > 0 ? 'start' : 'end'); });
  s += g({ 'data-s': '6', 'data-ovhide': OVK }, `<path d="${N.full} Z" style="fill:var(--blue)" fill-opacity=".14"/>` + line(fV(50), fP(150), fV(120), fP(150), ' style="stroke:var(--c-ink)"') + line(fV(50), fP(146), fV(50), fP(154), ' style="stroke:var(--c-ink)"') + line(fV(120), fP(146), fV(120), fP(154), ' style="stroke:var(--c-ink)"') + text(fV(85), fP(150) - 8, 'Stroke volume 70 mL · EF ≈ 58%', 'sl') + text(fV(85), fP(60), 'Area = stroke work', 'ss'));
  const ov = (k, o, extra = '') => g({ 'data-ov': k }, path(loop(o).full + ' Z', 'ln art', ' stroke-width="3" style="fill:var(--c-acid)" fill-opacity=".08"') + tracer(loop(o).full + ' Z', 3, 'art') + extra);
  s += ov('pre', { edv: 150, edp: 13, esv: 55, esp: 106, ao: 80, peak: 128 }, text(fV(150) + 8, fP(13) - 4, 'EDV ↑ → SV ↑', 'sl art', 'start'));
  s += ov('after', { edv: 125, edp: 9, esv: 70, esp: 160, ao: 115, peak: 168 }, text(fV(70) - 8, fP(160) - 6, 'ESV ↑ along the ESPVR → SV ↓', 'sl art', 'end'));
  s += ov('contr', { edv: 120, edp: 8, esv: 35, esp: 100, ao: 80, peak: 126 }, path(espvr(4), 'ln art', ' stroke-dasharray="6 4"') + text(fV(45) - 6, fP(150), 'Steeper ESPVR', 'sl art', 'end'));
  s += ov('as', { edv: 110, edp: 16, esv: 45, esp: 140, ao: 80, peak: 195 }, text(fV(80), fP(195) - 2 + 18, 'LV systolic ≈ 190+', 'sl art'));
  s += ov('ar', { edv: 210, edp: 18, esv: 80, esp: 105, ao: 50, peak: 160, slantR: 18 }, text(fV(210) + 8, fP(18) + 4, 'Large EDV, wide loop', 'sl art', 'start') + text(fV(96) + 4, fP(40), 'No true isovolumic relaxation', 'ss', 'start'));
  s += ov('ms', { edv: 85, edp: 5, esv: 40, esp: 95, ao: 75, peak: 104 }, text(fV(62), fP(5) + 30, 'Small, underfilled LV', 'sl art'));
  s += ov('mr', { edv: 170, edp: 16, esv: 55, esp: 95, ao: 70, peak: 118, slantC: 22 }, text(fV(170) + 8, fP(16) - 4, 'No true isovolumic contraction', 'sl art', 'start'));
  s += ov('hfref', { edv: 220, edp: 22, esv: 165, esp: 100, ao: 75, peak: 108 }, path(espvr(0.65, 10, 245), 'ln art', ' stroke-dasharray="6 4"') + text(fV(200), fP(108) - 12, 'Flat ESPVR, EF ≈ 25%', 'sl art'));
  s += ov('hfpef', { edv: 110, edp: 24, esv: 45, esp: 130, ao: 85, peak: 138 }, path(edpvr(1.5, 0.0315, 20, 140), 'ln art', ' stroke-dasharray="6 4"') + text(fV(110) + 8, fP(24) + 4, 'Steep EDPVR: high EDP, normal EF', 'sl art', 'start'));
  return pfig({
    id: 'pf-pv', title: 'Pressure–volume loops', tag: 'Stepwise · load, contractility & valve overlays', w: 640, h: 400,
    label: 'Left ventricular pressure–volume loop', desc: 'Left ventricular pressure against volume over one beat, with the end-systolic and end-diastolic pressure–volume relations, and overlays for changes in preload, afterload and contractility, valve lesions and heart failure.',
    svg: s,
    steps: [
      ['Filling (D → A)', 'The mitral valve opens at low pressure and the LV fills along its end-diastolic pressure–volume relation. Volume rises from about 50 to 120 mL with only a few mmHg of pressure change in a compliant ventricle.'],
      ['Isovolumic contraction (A → B)', 'The mitral valve closes at end-diastolic volume (point A, the preload). Pressure rises vertically at constant volume until it exceeds aortic diastolic pressure.'],
      ['Ejection (B → C)', 'The aortic valve opens and volume falls as blood is ejected. The pressure the ventricle works against during ejection is the afterload; end-systolic pressure approximates it.'],
      ['Isovolumic relaxation (C → D)', 'The aortic valve closes at end-systolic volume, and pressure falls vertically back to the atrial level before the mitral valve opens again.'],
      ['The two boundaries', 'Every end-systolic point lies on the ESPVR, whose slope (Ees) is a load-independent index of contractility. Every end-diastolic point lies on the curvilinear EDPVR, which describes compliance: a stiffer ventricle has a steeper EDPVR.'],
      ['Stroke volume, EF and work', 'Loop width = stroke volume (EDV − ESV); EF = SV/EDV (70/120 ≈ 58%). The loop area is external stroke work. Changing one variable moves the loop in predictable ways: use the overlays.']
    ],
    overlays: [
      ['pre', 'Preload ↑', 'More filling moves point A right along the EDPVR; the ventricle ejects to roughly the same ESPVR, so stroke volume rises (Frank–Starling). Volume loading, venoconstriction, AV fistula.'],
      ['after', 'Afterload ↑', 'A higher pressure to eject against: the aortic valve opens later, ejection stops at a higher end-systolic pressure on the same ESPVR, so ESV rises and stroke volume falls. Hypertension, vasopressors. In a failing heart the stroke volume penalty is much larger.'],
      ['contr', 'Contractility ↑', 'The ESPVR steepens: the ventricle ejects to a smaller ESV at the same pressure, increasing stroke volume and EF. Inotropes, sympathetic stimulation.'],
      ['as', 'Aortic stenosis', 'Very high LV systolic pressure to open a narrowed valve; the loop is tall. Concentric hypertrophy stiffens the LV, so EDP rises at a normal or small EDV.'],
      ['ar', 'Aortic regurgitation', 'Regurgitant flow fills the LV throughout diastole, including during relaxation, so there is no true isovolumic relaxation. EDV is large, the loop is wide, and stroke volume (forward + regurgitant) is high.'],
      ['ms', 'Mitral stenosis', 'The LV is protected but underfilled: small EDV, low LV pressures, small stroke volume. The problem is upstream (high LA pressure).'],
      ['mr', 'Mitral regurgitation', 'Blood leaves into the low-pressure LA as soon as the LV contracts, so there is no true isovolumic contraction. EDV is large; EF can look normal even when the LV is failing.'],
      ['hfref', 'HFrEF', 'Reduced contractility flattens the ESPVR: the loop shifts right with a large ESV and EDV, low EF and high filling pressure. Afterload reduction gives a large stroke volume gain here.'],
      ['hfpef', 'HFpEF', 'A stiff ventricle with a steep EDPVR: filling pressure is high at a normal EDV, and EF is preserved. Tachycardia and loss of the atrial kick are poorly tolerated.']
    ],
    cap: '<b>Overview.</b> A normal loop runs counter-clockwise: filling, isovolumic contraction, ejection, isovolumic relaxation. Step through it, or overlay a change in load, contractility or a valve lesion (the normal loop stays faint for comparison).'
  });
}

// ======================= 3. Frank–Starling & venous return =======================
function starling() {
  const fx = scale(0, 14, 90, 600), fy = scale(0, 10, 340, 40);
  const curve = f => smooth(Array.from({ length: 29 }, (_, i) => { const x = i * 0.5; return [fx(x), fy(Math.max(0, Math.min(9.8, f(x))))]; }), 0.5);
  const cardiac = (pl, k, sh = 0.5) => x => pl * (1 - Math.exp(-(x + sh) / k));
  const vr = (msfp, rvr = 1) => x => Math.max(0, (msfp - x) / rvr);
  const meet = (f1, f2) => { let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; (f1(m) - f2(m) > 0) ? hi = m : lo = m; } return [lo, f1(lo)]; };
  const vrLine = (msfp, rvr = 1) => `M${r1(fx(0))} ${r1(fy(Math.min(9.8, msfp / rvr)))} L${r1(fx(msfp))} ${r1(fy(0))}`;
  const dot = ([x, y], cls = 'art', lbl = '') => `<circle cx="${r1(fx(x))}" cy="${r1(fy(y))}" r="6" class="${cls}"/>` + (lbl ? text(fx(x) + 10, fy(y) - 8, lbl, 'sl ' + cls, 'start') : '');
  const C0 = cardiac(7.5, 2.2), V0 = vr(7);
  let s = axes({ x0: 90, x1: 600, y0: 40, y1: 340, xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 2, 4, 6, 8, 10], fx, fy, xl: 'Right atrial pressure (mmHg)', yl: 'Cardiac output / venous return (L/min)' });
  s += g({ 'data-s': '1 4' }, path(curve(C0), 'ln art', ' stroke-width="3"') + text(fx(10.5), fy(7.5) - 8, 'Cardiac function curve', 'sl art'));
  s += g({ 'data-s': '2 4' }, path(vrLine(7), 'ln base', ' stroke-width="3"') + text(fx(5.6), fy(1.4) - 4, 'Venous return', 'sl base', 'start') + text(fx(7), fy(0) - 8, 'MSFP ≈ 7', 'ss', 'start'));
  s += g({ 'data-s': '3' }, dot(meet(C0, V0), 'horm', 'Operating point: RAP ≈ 2, CO ≈ 5'));
  s += g({ 'data-s': '4' }, text(fx(11), fy(8.6), 'Plateau: more filling adds little', 'ss') + text(fx(1.2), fy(9.3), 'RAP below ≈ 0: veins collapse,', 'ss', 'start') + text(fx(1.2), fy(9.3) + 14, 'venous return stops rising', 'ss', 'start'));
  const ov = (k, f, v, msfp, rvr, lbl, extraTxt = '') => g({ 'data-ov': k }, (f ? path(curve(f), 'ln art', ' stroke-dasharray="7 4" stroke-width="3"') : '') + (msfp ? path(vrLine(msfp, rvr), 'ln base', ' stroke-dasharray="7 4" stroke-width="3"') : '') + dot(meet(f || C0, v || V0), 'acid', lbl) + extraTxt);
  s += ov('hf', cardiac(4.5, 4, 0), vr(12), 12, 1, 'RAP ≈ 8, CO ≈ 4', text(fx(12.2), fy(4.6), 'HF curve', 'ss art'));
  s += ov('ino', cardiac(9.5, 2.0), null, null, null, 'Inotrope: CO ↑, RAP ↓');
  s += ov('vol', null, vr(10), 10, 1, 'Volume: RAP ↑, CO ↑');
  s += ov('vaso', null, vr(5, 0.8), 5, 0.8, 'Venodilation/sepsis: MSFP ↓');
  s += ov('bleed', null, vr(4), 4, 1, 'Hemorrhage: CO ↓');
  return pfig({
    id: 'pf-starling', title: 'Frank–Starling and venous return (Guyton)', tag: 'Stepwise · volume, inotrope & failure overlays', w: 640, h: 380,
    label: 'Cardiac function and venous return curves', desc: 'Cardiac output against right atrial pressure for the heart (Frank–Starling curve) and venous return against right atrial pressure for the circulation, with the operating point where they cross, and overlays for heart failure, inotropes, volume, venodilation and hemorrhage.',
    svg: s,
    steps: [
      ['The heart: Frank–Starling', 'More stretch (higher filling pressure) gives a stronger contraction and more output, because sarcomeres move toward optimal overlap and myofilament calcium sensitivity rises. The curve is steep at low filling pressures and flattens at high ones.'],
      ['The circulation: venous return', 'Flow back to the heart = (mean systemic filling pressure − RAP) / resistance to venous return. MSFP (about 7 mmHg) is the pressure in the circulation with no flow and depends on stressed blood volume and venous tone. Raising RAP reduces venous return.'],
      ['The operating point', 'In steady state, cardiac output equals venous return, so the circulation runs where the two curves cross. Anything that changes CO must move one curve or the other.'],
      ['The limits', 'On the flat part of the Starling curve, extra volume raises filling pressure (and edema) with little gain in output. Below an RAP of about 0, great veins collapse and venous return cannot rise further.']
    ],
    overlays: [
      ['hf', 'Heart failure', 'A depressed, flat cardiac function curve. The kidneys retain salt and water, raising MSFP so output is maintained at the cost of a high RAP: congestion. Diuretics move left along the flat curve with little loss of output.'],
      ['ino', 'Inotrope', 'The cardiac function curve shifts up: output rises and RAP falls on the same venous return curve.'],
      ['vol', 'Volume load', 'Higher stressed volume raises MSFP and shifts the venous return line right: RAP and output both rise (preload responsiveness) as long as the heart is on the steep part of its curve.'],
      ['vaso', 'Venodilation / sepsis', 'Venous capacitance rises, so stressed volume and MSFP fall; resistance to venous return may also fall. Output falls unless volume or venoconstriction (norepinephrine) restores MSFP.'],
      ['bleed', 'Hemorrhage', 'Loss of stressed volume lowers MSFP: venous return and output fall at a lower RAP. Sympathetic venoconstriction partly restores MSFP early on.']
    ],
    cap: '<b>Overview.</b> Two curves share axes: what the heart will pump at a given right atrial pressure, and what the circulation will return at that pressure. Step through, then shift one curve with an overlay.'
  });
}

export const cycle = () => section({
  id: 'cardio-cycle', label: 'Section 1', title: 'The cardiac cycle',
  t30: [
    'Valves open and close passively on pressure gradients: mitral closes when LV &gt; LA, aortic opens when LV &gt; aorta, and the reverse in diastole.',
    'Two isovolumic phases (contraction and relaxation) have constant volume and fast pressure change; ejection and filling move the volume.',
    'S1 = mitral and tricuspid closure; S2 = aortic and pulmonic closure; S3 = rapid filling into a large or volume-loaded LV; S4 = atrial kick into a stiff LV.',
    'Most LV filling is early and passive; the atrial kick adds about 15–20% at rest and much more in a stiff ventricle.',
    'Tachycardia steals diastole, which is when the LV fills and is perfused.'
  ],
  body: '<div class="grid2">' +
    card('Normal pressures (mmHg)', table(['Site', 'Pressure'], [['RA (mean)', '2–6'], ['RV', '15–30 / 2–8'], ['PA', '15–30 / 4–12'], ['PCWP (≈ LA, mean)', '6–12'], ['LV', '100–140 / 3–12'], ['Aorta', '100–140 / 60–90']])) +
    card('Venous and atrial waves', ul([
      `<b>a</b>: atrial contraction (absent in AF; cannon a waves when the atrium contracts against a closed tricuspid valve, as in AV dissociation)`,
      `<b>c</b>: tricuspid bulging into the atrium in isovolumic contraction`,
      `<b>x descent</b>: atrial relaxation and descent of the AV ring during ejection`,
      `<b>v</b>: atrial filling against a closed AV valve (large in TR or MR)`,
      `<b>y descent</b>: AV valve opens and the atrium empties (blunted in tamponade, steep in constriction)`
    ]) + '<p class="note">Splitting of S2: P2 follows A2 more on inspiration (more RV filling). Paradoxical splitting (widens in expiration) in LBBB or severe AS; fixed splitting in ASD.</p>') + '</div>',
  figs: [wiggers()],
  wrong: [
    ['Aortic valve opens widely', 'Aortic stenosis', 'Fixed outflow obstruction → pressure overload, concentric LVH, subendocardial ischemia', 'Angina, syncope, HF; soft single S2, delayed carotid upstroke', 'Murmur gets softer, not louder, as the valve becomes critical and output falls'],
    ['Aortic valve seals in diastole', 'Aortic regurgitation', 'Volume and pressure overload → eccentric hypertrophy', 'Wide pulse pressure, bounding pulses, early diastolic murmur', 'Acute severe AR has a short murmur and no wide pulse pressure (no time to dilate)'],
    ['Mitral valve seals in systole', 'Mitral regurgitation', 'Systolic ejection into the LA → LA and pulmonary congestion', 'Holosystolic murmur to the axilla, giant v wave', 'EF overstates LV function: an EF of 60% may already be abnormal in severe MR'],
    ['Mitral valve opens widely', 'Mitral stenosis', 'LA → LV gradient → high LA pressure, pulmonary hypertension, AF', 'Opening snap, diastolic rumble, AF, hemoptysis', 'Shorter S2–OS interval = higher LA pressure = more severe'],
    ['Diastole long enough to fill and perfuse', 'Tachycardia', 'Diastolic time falls disproportionately', 'Pulmonary edema in MS or HFpEF; demand ischemia', 'Rate control is a hemodynamic therapy in MS and HFpEF']
  ],
  boxes: {
    pearl: ['S4 needs atrial contraction: never in atrial fibrillation.', 'Pulsus parvus et tardus = severe AS; bisferiens pulse = AR (± AS) or HCM.'],
    pit: ['A loud murmur is not a severe lesion: severe AS with low output can be soft. Grade severity by echo.', 'In acute severe MR or AR the murmur can be short or absent because pressures equalize quickly.'],
    hy: ['New AF in a patient with MS or HFpEF often precipitates pulmonary edema: loss of the atrial kick plus a fast rate.']
  },
  case: { title: 'Breathless with a fast heart rate', stem: 'A 34-year-old woman, 28 weeks pregnant, presents with orthopnea and hemoptysis. HR 128 in atrial fibrillation. There is a loud S1, an early diastolic snap and a low-pitched apical rumble.', qa: [
    ['What is the physiology?', 'Mitral stenosis: LA pressure must stay above LV pressure through diastole to fill the LV. Pregnancy raises volume and heart rate; AF removes the atrial kick and shortens diastole, so the transmitral gradient and LA pressure climb, causing pulmonary edema.'],
    ['What hemodynamic lever helps most?', 'Slowing the heart rate (beta-blocker or rate control) to lengthen diastole, with cautious diuresis. Anticoagulation is indicated for MS with AF.'],
    ['What does a short S2–opening snap interval mean?', 'High LA pressure opens the valve earlier after S2: more severe stenosis.']
  ] },
  quiz: { title: 'Cardiac cycle quiz', qs: [
    { stem: 'In which phase of the cycle does most left ventricular filling occur in a healthy young adult at rest?', opts: ['Isovolumic relaxation', 'Rapid (early) filling', 'Diastasis', 'Atrial systole'], ans: 'b', exp: 'Most filling is early and passive, after the mitral valve opens and the stored LA volume empties (y descent). The atrial kick adds about 15–20% at rest.' },
    { stem: 'A patient with long-standing hypertension has an extra sound just before S1, heard best with the bell at the apex. It disappears when she develops atrial fibrillation. What is it?', opts: ['S3', 'S4', 'Opening snap', 'Ejection click'], ans: 'b', exp: 'An S4 is atrial contraction into a stiff, hypertrophied LV, so it requires organized atrial activity and is lost in AF.' },
    { stem: 'During which phase are both the mitral and aortic valves closed while LV pressure rises?', opts: ['Ejection', 'Isovolumic contraction', 'Isovolumic relaxation', 'Rapid filling'], ans: 'b', exp: 'Between mitral closure (LV > LA) and aortic opening (LV > aorta), volume is constant and pressure rises steeply.' },
    { stem: 'Which finding best indicates severe, chronic aortic regurgitation?', opts: ['Narrow pulse pressure', 'Wide pulse pressure with low diastolic pressure', 'Delayed carotid upstroke', 'Opening snap'], ans: 'b', exp: 'Regurgitation drains the aorta in diastole (low diastolic pressure) while a large stroke volume raises systolic pressure. Delayed upstroke is AS; opening snap is MS.' },
    { stem: 'Why does tachycardia precipitate pulmonary edema in mitral stenosis?', opts: ['It raises afterload', 'It shortens diastole, increasing the transmitral gradient and LA pressure', 'It causes mitral regurgitation', 'It lowers LV contractility'], ans: 'b', exp: 'Flow across a fixed stenotic orifice needs time; shorter diastole means a higher gradient (and LA pressure) to deliver the same volume.' }
  ] },
  sources: ['Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>; Boron &amp; Boulpaep, <i>Medical Physiology</i>: cardiac cycle chapters.', "<i>Braunwald's Heart Disease</i>: physical examination and valvular heart disease chapters."]
});

export const pv = () => section({
  id: 'cardio-pv', label: 'Section 2', title: 'Pressure–volume loops: preload, afterload and contractility',
  t30: [
    'The loop width is stroke volume; its corners are the four valve events.',
    'Preload = end-diastolic volume (wall stretch); afterload = the pressure (wall stress) the ventricle ejects against; contractility = the slope of the ESPVR.',
    'Raise preload → bigger SV; raise afterload → smaller SV; raise contractility → smaller ESV and bigger SV.',
    'Valve lesions have signature shapes: MR and AR remove an isovolumic phase.',
    'HFrEF flattens the ESPVR; HFpEF steepens the EDPVR.'
  ],
  body: '<div class="grid2">' +
    card('Definitions that matter at the bedside', ul([
      `${def('Preload', 'The load that stretches the myocardium before contraction: end-diastolic volume (or wall stress). Filling pressures are imperfect surrogates because they also depend on compliance.')}: EDV; estimated by LVEDP or PCWP, which also reflect compliance`,
      `${def('Afterload', 'Wall stress during ejection. By the Laplace relation, stress ∝ pressure × radius / wall thickness, so a dilated thin-walled ventricle faces more afterload at the same blood pressure.')}: wall stress during ejection, ∝ pressure × radius / wall thickness (Laplace)`,
      `${def('Contractility', 'Intrinsic strength of contraction independent of load; the slope of the end-systolic pressure–volume relation (Ees).')}: ESPVR slope, load-independent`,
      'EF = SV / EDV: depends on load as well as contractility'
    ])) +
    card('Why afterload reduction helps a failing heart', '<p>With a flat ESPVR, end-systolic volume is very sensitive to pressure: a small drop in afterload produces a large rise in stroke volume, often without lowering blood pressure much (output rises as resistance falls). A normal heart barely changes its SV with the same drop.</p><p class="note">This is the physiology behind vasodilators in acute HFrEF, IABP and Impella unloading, and the danger of vasopressors in cardiogenic shock without support.</p>') + '</div>',
  figs: [pvLoops()],
  wrong: [
    ['Contractility maintains SV', 'HFrEF', 'Loss of myocytes or function → flat ESPVR; remodeling dilates the LV', 'Low EF, high filling pressures, S3', 'SV is afterload-sensitive: vasodilators raise output'],
    ['Compliant LV fills at low pressure', 'HFpEF', 'Stiff LV (hypertrophy, fibrosis, aging, amyloid) → steep EDPVR', 'Pulmonary edema with normal EF; flash edema with hypertension or AF', 'Small changes in volume cause large changes in pressure'],
    ['Outflow is unobstructed', 'Aortic stenosis', 'Pressure overload → concentric hypertrophy', 'Tall loop; syncope with vasodilation', 'Preload dependence: avoid excessive diuresis and venodilators'],
    ['AV valves are competent', 'Mitral regurgitation', 'Low-impedance leak into the LA', 'Large EDV, EF overestimates function', 'Afterload reduction increases forward flow']
  ],
  boxes: {
    pearl: ['Ees (ESPVR slope) is the textbook load-independent measure of contractility; EF is load-dependent.', 'MR: no isovolumic contraction. AR: no isovolumic relaxation.'],
    pit: ['"Normal EF" does not mean normal systolic function in MR or with a small, hypertrophied ventricle.', 'PCWP estimates LVEDP, not LV volume: a stiff ventricle has high pressure at low volume.'],
    hy: ['Nitroprusside or nitroglycerin in hypertensive pulmonary edema works by cutting afterload and preload, not by diuresis.']
  },
  case: { title: 'Hypotension after a vasopressor', stem: 'A 66-year-old man with an EF of 20% and cardiogenic shock has a cardiac index of 1.6 L/min/m² and SVR 1900 dyn·s/cm⁵. Norepinephrine is started; his MAP rises from 58 to 70 mmHg but urine output falls and lactate rises.', qa: [
    ['What happened on the pressure–volume loop?', 'Raising afterload on a flat ESPVR moved end-systole to a larger ESV, so stroke volume fell even though pressure rose.'],
    ['What would increase stroke volume?', 'Afterload reduction (if pressure allows), an inodilator, or mechanical unloading such as an Impella or IABP, which lowers the pressure the LV ejects against.'],
    ['Why might a vasopressor still be needed?', 'To keep coronary and organ perfusion pressure above a floor while other therapy improves output; the goal is the lowest pressure that perfuses.']
  ] },
  quiz: { title: 'Pressure–volume loop quiz', qs: [
    { stem: 'On a PV loop, the width of the loop represents:', opts: ['Ejection fraction', 'Stroke volume', 'Stroke work', 'Contractility'], ans: 'b', exp: 'Width = EDV − ESV = stroke volume. The area is stroke work; contractility is the ESPVR slope.' },
    { stem: 'Which loop has no true isovolumic contraction phase?', opts: ['Aortic stenosis', 'Aortic regurgitation', 'Mitral regurgitation', 'Mitral stenosis'], ans: 'c', exp: 'In MR the LV starts ejecting into the low-pressure LA as soon as it contracts, so volume falls before the aortic valve opens.' },
    { stem: 'An intra-aortic balloon pump lowers aortic pressure during systole. On the PV loop this mainly:', opts: ['Steepens the ESPVR', 'Lowers end-systolic pressure and ESV, increasing SV', 'Shifts the EDPVR left', 'Increases EDV'], ans: 'b', exp: 'Lower afterload lets the ventricle eject to a smaller ESV on the same ESPVR, so SV increases.' },
    { stem: 'A patient with HFpEF has a PCWP of 28 mmHg with a normal LV volume. The best explanation is:', opts: ['Reduced contractility', 'A steep EDPVR (low compliance)', 'Mitral stenosis', 'Low afterload'], ans: 'b', exp: 'A stiff ventricle produces high diastolic pressure at normal volume: a steep end-diastolic pressure–volume relation.' },
    { stem: 'Which is the most load-independent index of LV contractility?', opts: ['Ejection fraction', 'Cardiac output', 'Slope of the ESPVR', 'LVEDP'], ans: 'c', exp: 'End-systolic elastance (ESPVR slope) changes with inotropic state but is relatively independent of preload and afterload.' },
    { stem: 'In chronic severe aortic regurgitation, compared with normal, the PV loop shows:', opts: ['Small EDV, tall loop', 'Large EDV, wide loop, no true isovolumic relaxation', 'Small EDV, small loop', 'Large ESV with flat ESPVR only'], ans: 'b', exp: 'Diastolic regurgitation enlarges EDV and total SV; the LV keeps filling from the aorta during relaxation.' }
  ] },
  sources: ['Boron &amp; Boulpaep, <i>Medical Physiology</i>; Klabunde RE, <i>Cardiovascular Physiology Concepts</i>.', "<i>Braunwald's Heart Disease</i>: ventricular mechanics and heart failure pathophysiology chapters."]
});

export const starlingSec = () => section({
  id: 'cardio-starling', label: 'Section 3', title: 'Frank–Starling, venous return and cardiac output',
  t30: [
    'Cardiac output = HR × SV; SV depends on preload, afterload and contractility.',
    'Frank–Starling: more stretch → more force, up to a plateau.',
    'Venous return depends on (mean systemic filling pressure − RAP) / venous resistance: the heart cannot pump what does not come back.',
    'Steady state is where the cardiac function and venous return curves cross.',
    'On the flat part of the curve, more fluid adds congestion, not output.'
  ],
  body: '<div class="grid2">' +
    card('Determinants of cardiac output', table(['Variable', 'Raised by', 'Lowered by'], [['Heart rate', 'Sympathetic tone, fever, hypovolemia', 'β-blockers, vagal tone, conduction disease'], ['Preload', 'Volume, venoconstriction, leg raise', 'Venodilators, diuresis, PPV, hemorrhage'], ['Afterload', 'Vasoconstriction, AS, hypertension', 'Vasodilators, sepsis, IABP'], ['Contractility', 'Catecholamines, inotropes, ↑Ca²⁺', 'Ischemia, acidosis, β-blockers, sepsis']])) +
    card('Preload responsiveness', ul([
      'A patient is "fluid responsive" if SV rises (often ≥10–15%) with more preload: they are on the steep part of the Starling curve.',
      'Passive leg raise transfers about 300 mL of venous blood centrally and is reversible: a self-test of the curve.',
      'Static pressures (CVP) predict fluid responsiveness poorly; dynamic tests are better.'
    ])) + '</div>',
  figs: [starling()],
  wrong: [
    ['Heart works on the steep part of its curve', 'Decompensated HF', 'Flat curve + salt retention → high MSFP and RAP', 'Edema, JVD, high filling pressures', 'Diuresis lowers RAP with little loss of output'],
    ['Venous tone keeps MSFP', 'Distributive shock', 'Venodilation and capillary leak → low MSFP', 'Low CVP, warm or cool extremities', 'Norepinephrine raises MSFP (venoconstriction) as well as arterial tone'],
    ['Volume fills the circulation', 'Hemorrhage', 'Loss of stressed volume', 'Tachycardia, narrow pulse pressure', 'Early hematocrit may be normal']
  ],
  boxes: {
    pearl: ['Mean systemic filling pressure is about 7 mmHg; it is the upstream pressure driving venous return.', 'Positive-pressure ventilation raises RAP and reduces venous return; hypovolemic patients become hypotensive on intubation.'],
    pit: ['A high CVP does not mean a full patient: it may reflect a failing RV, tamponade or high intrathoracic pressure.'],
    hy: ['Use a passive leg raise with a real-time output measure before giving repeated fluid boluses in shock.']
  },
  case: { title: 'Hypotension after intubation', stem: 'A 58-year-old with pneumonia and septic shock is intubated. Blood pressure falls from 96/60 to 72/40 within minutes of starting positive-pressure ventilation with PEEP 10.', qa: [
    ['What happened to venous return?', 'Positive intrathoracic pressure raises RAP, narrowing the gradient from MSFP to RAP, while sedatives venodilate and lower MSFP: venous return and output fall.'],
    ['What helps?', 'Restore the gradient: fluid if preload responsive, a vasopressor that venoconstricts (norepinephrine), and the lowest effective PEEP.']
  ] },
  quiz: { title: 'Starling and venous return quiz', qs: [
    { stem: 'Venous return is driven by the difference between:', opts: ['Arterial and venous pressure', 'Mean systemic filling pressure and right atrial pressure', 'PCWP and RAP', 'MAP and CVP'], ans: 'b', exp: 'VR = (MSFP − RAP) / resistance to venous return.' },
    { stem: 'Giving more fluid to a patient on the flat part of the Frank–Starling curve will most likely:', opts: ['Increase SV substantially', 'Raise filling pressure with little increase in SV', 'Lower RAP', 'Increase contractility'], ans: 'b', exp: 'On the plateau, extra preload mainly raises pressure (congestion).' },
    { stem: 'Which intervention shifts the cardiac function curve upward?', opts: ['IV fluid', 'Dobutamine', 'Positive end-expiratory pressure', 'Furosemide'], ans: 'b', exp: 'Inotropes raise the cardiac function curve; fluid shifts the venous return curve.' },
    { stem: 'Norepinephrine in septic shock raises cardiac output partly by:', opts: ['Reducing afterload', 'Venoconstriction increasing mean systemic filling pressure', 'Reducing heart rate', 'Increasing venous capacitance'], ans: 'b', exp: 'α-mediated venoconstriction converts unstressed to stressed volume, raising MSFP and venous return.' },
    { stem: 'Which best predicts fluid responsiveness in a ventilated patient?', opts: ['A single CVP value', 'Increase in stroke volume with a passive leg raise', 'Urine output', 'Lactate'], ans: 'b', exp: 'Dynamic tests (passive leg raise with a real-time output measure) outperform static pressures.' }
  ] },
  sources: ['Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>: cardiac output, venous return and their regulation.', REF.monnet]
});

export const figsA = { wiggers, pvLoops, starling };

// Cardiology physiology, part B: action potentials, conduction & ECG, coronary flow.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';
import { scale, smooth, poly, text, line, path, g, axes, r1 } from '../../build/author/svg.mjs';

// ======================= 4. Action potentials =======================
function apFig() {
  const fyL = scale(-100, 40, 300, 50), fxL = scale(0, 400, 80, 320);
  const fxR = scale(0, 800, 390, 620);
  const L = pts => smooth(pts.map(([t, v]) => [fxL(t), fyL(v)]), 0.35);
  const R = pts => smooth(pts.map(([t, v]) => [fxR(t), fyL(v)]), 0.35);
  const lin = (pts, fx) => poly(pts.map(([t, v]) => [fx(t), fyL(v)]));
  let s = axes({ x0: 80, x1: 320, y0: 50, y1: 300, yt: [-100, -80, -60, -40, -20, 0, 20, 40], fy: fyL, yl: 'Membrane potential (mV)' });
  s += line(390, 300, 620, 300, ' style="stroke:var(--c-mut)"') + line(390, 50, 390, 300, ' style="stroke:var(--c-mut)"');
  s += text(200, 40, 'Ventricular myocyte (fast response)', 'sh') + text(505, 40, 'SA node (slow response)', 'sh');
  s += text(200, 322, '≈ 300 ms', 'ss') + text(505, 322, 'two beats ≈ 840 ms', 'ss');
  const VN = 'nab kb hyperk', SN = 'nodal symp';
  // ventricular phases
  s += g({ 'data-s': '1', 'data-ovhide': VN }, path(lin([[0, -90], [40, -90]], fxL) + ' M' + fxL(320) + ' ' + fyL(-89) + ' L' + fxL(400) + ' ' + fyL(-90), 'ln base', ' stroke-width="3"') + text(fxL(18), fyL(-90) - 8, '4', 'sh') + text(fxL(360), fyL(-90) + 18, 'IK1 holds −90 mV', 'ss'));
  s += g({ 'data-s': '2', 'data-ovhide': VN }, path(lin([[40, -90], [43, 25]], fxL), 'ln art', ' stroke-width="3"') + text(fxL(36), fyL(-20), '0', 'sh', 'end') + text(fxL(50), fyL(-62), 'INa in', 'sl art', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': VN }, path(lin([[43, 25], [52, 5]], fxL), 'ln horm', ' stroke-width="3"') + text(fxL(56), fyL(30), '1 · Ito', 'sl horm', 'start'));
  s += g({ 'data-s': '4', 'data-ovhide': VN }, path(L([[52, 5], [100, 3], [180, -5], [230, -15]]), 'ln panc', ' stroke-width="3"') + text(fxL(140), fyL(3) - 10, '2 · plateau', 'sl panc') + text(fxL(140), fyL(-30), 'ICa-L in ≈ IKs out', 'ss'));
  s += g({ 'data-s': '5', 'data-ovhide': VN }, path(L([[230, -15], [270, -50], [300, -80], [320, -89]]), 'ln nerve', ' stroke-width="3"') + text(fxL(282), fyL(-40), '3 · IKr, IKs out', 'sl nerve', 'start'));
  // SA node
  s += line(390, fyL(-40), 620, fyL(-40), ' style="stroke:var(--c-mut)" stroke-dasharray="4 4"') + text(618, fyL(-40) - 6, 'threshold ≈ −40', 'ss', 'end');
  s += g({ 'data-s': '6', 'data-ovhide': SN }, path(R([[0, -60], [120, -52], [250, -40]]) + ' ' + R([[420, -60], [560, -52], [670, -40]]), 'ln base', ' stroke-width="3"') + text(fxR(330), fyL(-80), 'Phase 4: If (HCN) + ICa-T', 'sl base'));
  s += g({ 'data-s': '7', 'data-ovhide': SN }, path(R([[250, -40], [270, -15], [290, 8]]) + ' ' + R([[290, 8], [330, -10], [390, -55], [420, -60]]) + ' ' + R([[670, -40], [690, -15], [710, 8]]) + ' ' + R([[710, 8], [750, -10], [800, -45]]), 'ln art', ' stroke-width="3"') + text(fxR(280), fyL(18), '0 · ICa-L', 'sl art', 'end') + text(fxR(360), fyL(-10), '3 · IK', 'sl art', 'start'));
  // overlays
  const full = pts => L(pts);
  s += g({ 'data-ov': 'nab' }, path(L([[0, -90], [40, -90], [52, 8], [60, 3], [100, 2], [180, -5], [230, -15], [270, -50], [300, -80], [320, -89], [400, -90]]), 'ln art', ' stroke-width="3"') + text(fxL(60), fyL(30), 'Slower phase 0 (wider QRS)', 'sl art', 'start'));
  s += g({ 'data-ov': 'kb' }, path(L([[0, -90], [40, -90], [43, 25], [52, 5], [120, 3], [230, -3], [290, -15], [330, -50], [360, -80], [380, -89], [400, -90]]), 'ln art', ' stroke-width="3"') + text(fxL(250), fyL(10), 'Longer AP (QT ↑)', 'sl art', 'start'));
  s += g({ 'data-ov': 'hyperk' }, path(L([[0, -75], [40, -75], [44, 15], [52, 0], [100, -2], [170, -12], [200, -30], [240, -65], [260, -74], [400, -75]]), 'ln art', ' stroke-width="3"') + text(fxL(120), fyL(-75) + 18, 'Resting potential −75 mV', 'sl art'));
  s += g({ 'data-ov': 'nodal' }, path(R([[0, -62], [200, -52], [380, -40], [400, -10], [420, 5], [460, -15], [520, -60], [680, -54], [800, -47]]), 'ln art', ' stroke-width="3"') + text(fxR(200), fyL(-52) + 22, 'Flatter phase 4: slower rate', 'sl art'));
  s += g({ 'data-ov': 'symp' }, path(R([[0, -58], [100, -48], [160, -40], [180, -15], [200, 10], [240, -10], [300, -58], [380, -48], [450, -40], [470, -15], [490, 10], [530, -10], [590, -58], [700, -48], [800, -40]]), 'ln art', ' stroke-width="3"') + text(fxR(400), fyL(-70), 'Steeper phase 4: faster rate', 'sl art'));
  void full;
  return pfig({
    id: 'pf-ap', title: 'Action potentials, ion channels and drug targets', tag: 'Stepwise · drug & electrolyte overlays', w: 640, h: 340,
    label: 'Ventricular and sinoatrial node action potentials', desc: 'A ventricular myocyte action potential with phases 0 to 4 and the main ionic currents, beside two sinoatrial node action potentials with spontaneous phase 4 depolarization, with overlays for sodium and potassium channel blockers, hyperkalemia and autonomic effects on the SA node.',
    svg: s,
    steps: [
      ['Phase 4: resting potential', 'The inward-rectifier K⁺ current (IK1) holds the ventricular myocyte near the K⁺ equilibrium potential, about −90 mV. Serum K⁺ sets this: hyperkalemia makes it less negative.'],
      ['Phase 0: rapid upstroke', 'Fast Na⁺ channels open and Na⁺ rushes in: a steep upstroke that determines conduction velocity and QRS width. Class I antiarrhythmics block these channels.'],
      ['Phase 1: early repolarization', 'Na⁺ channels inactivate and a transient outward K⁺ current (Ito) produces the notch.'],
      ['Phase 2: plateau', 'Inward Ca²⁺ through L-type channels balances outward K⁺ (IKs). The Ca²⁺ entering triggers Ca²⁺ release from the sarcoplasmic reticulum (calcium-induced calcium release), coupling excitation to contraction. The long plateau gives a long refractory period that prevents tetany.'],
      ['Phase 3: repolarization', 'Delayed rectifier K⁺ currents (IKr, IKs) return the cell to rest. The duration of phases 2–3 is the QT interval on the ECG. IKr (hERG) is the channel blocked by most QT-prolonging drugs.'],
      ['SA node phase 4: the pacemaker', 'Nodal cells have no stable rest. The funny current (If, through HCN channels, activated by hyperpolarization) and T-type Ca²⁺ current slowly depolarize the cell to threshold. Ivabradine blocks If; the slope of phase 4 sets the heart rate.'],
      ['SA node phases 0 and 3, and autonomic tone', 'The nodal upstroke is carried by L-type Ca²⁺, not Na⁺, so it is slow (and AV-nodal conduction is slow). Sympathetic tone (β₁, cAMP) steepens phase 4; vagal tone (ACh, IKACh) hyperpolarizes and flattens it. Adenosine acts through the same K⁺ current.']
    ],
    overlays: [
      ['nab', 'Na⁺ channel block (class I)', 'Slower phase 0 upstroke slows conduction and widens the QRS. Use-dependent: more block at faster rates. Ic agents (flecainide) are dangerous in structural heart disease; TCA overdose widens the QRS by the same mechanism (treat with sodium bicarbonate).'],
      ['kb', 'K⁺ channel block (class III)', 'Blocking IKr delays repolarization: longer action potential and QT. Sotalol, dofetilide and amiodarone; many non-cardiac drugs block IKr too. Early afterdepolarizations from a long QT can trigger torsades de pointes.'],
      ['hyperk', 'Hyperkalemia', 'High extracellular K⁺ depolarizes the resting potential, inactivating some Na⁺ channels: slower upstroke and conduction (wide QRS, long PR) and faster repolarization (peaked T waves). Calcium stabilizes the membrane by restoring the threshold gap.'],
      ['nodal', 'β-blocker, CCB or ivabradine', 'β-blockers and non-dihydropyridine CCBs flatten phase 4 and slow the nodal upstroke (L-type Ca²⁺); ivabradine blocks If. Heart rate falls; AV-node conduction slows (except ivabradine).'],
      ['symp', 'Sympathetic stimulation', 'β₁ stimulation raises cAMP: more If and L-type Ca²⁺ current, a steeper phase 4 and a faster rate, plus faster AV conduction and stronger contraction.']
    ],
    cap: '<b>Overview.</b> Fast-response myocytes (left) depend on Na⁺ for their upstroke; slow-response nodal cells (right) depend on Ca²⁺ and depolarize spontaneously. Step through the phases, then overlay drugs or potassium.'
  });
}

// ======================= 5. Conduction system & ECG =======================
function stripPath(x0, base, events, totalMs = 3200, k = 350 / 3200, amp = 34) {
  const G = (t, c, sd, a) => a * Math.exp(-((t - c) ** 2) / (2 * sd * sd));
  const pts = [];
  for (let t = 0; t <= totalMs; t += 4) {
    let v = 0;
    for (const e of events) {
      if (e.p !== undefined) v += G(t, e.p + 45, 20, 0.15);
      if (e.q !== undefined) {
        const q = e.q;
        if (e.wide) v += G(t, q + 50, 22, 0.75) + G(t, q + 105, 22, 0.8) + G(t, q + 330, 50, -0.25);
        else {
          if (e.delta) v += G(t, q - 10, 22, 0.35);
          v += G(t, q + 10, 5, -0.1) + G(t, q + 40, 9, 1) + G(t, q + 62, 8, -0.25) + G(t, q + 310, 45, 0.28);
        }
      }
    }
    pts.push([x0 + t * k, base - v * amp]);
  }
  return poly(pts);
}
function ecgFig() {
  let s = '';
  // heart schematic
  s += path('M60 60 C40 90 40 150 55 190 C70 260 120 320 150 330 C190 310 230 250 235 180 C238 120 220 70 180 55 C150 45 120 50 100 55 C85 50 70 52 60 60 Z', 'tis');
  s += line(150, 150, 150, 320, ' style="stroke:var(--c-tisln)" stroke-width="2"') + line(55, 150, 235, 150, ' style="stroke:var(--c-tisln)" stroke-width="1.5" stroke-dasharray="4 3"');
  s += text(95, 110, 'RA', 'ss') + text(195, 110, 'LA', 'ss') + text(110, 240, 'RV', 'ss') + text(195, 240, 'LV', 'ss');
  s += g({ 'data-s': '1' }, `<path d="M60 60 C40 90 40 150 55 150 L235 150 C238 120 220 70 180 55 C150 45 120 50 100 55 C85 50 70 52 60 60 Z" style="fill:var(--c-horm)" fill-opacity=".22"/><circle cx="80" cy="78" r="9" class="horm"/>` + text(94, 82, 'SA node', 'sl', 'start'));
  s += g({ 'data-s': '2' }, '<circle cx="140" cy="142" r="8" class="nerve"/>' + text(140, 132, 'AV node', 'sl', 'end'));
  s += g({ 'data-s': '3' }, path('M140 150 L150 175 M150 175 C140 220 120 260 100 290 M150 175 C165 215 185 255 205 285 M150 175 C160 205 175 230 190 245', 'ln nerve', ' stroke-width="3"') +
    path('M100 290 l-12 10 M100 290 l2 14 M205 285 l12 10 M205 285 l-2 14 M190 245 l14 4', 'ln nerve', ' stroke-width="1.6"') + text(176, 172, 'His', 'ss', 'start') + text(96, 310, 'Right bundle', 'ss', 'middle') + text(214, 318, 'Left bundle', 'ss', 'middle'));
  s += g({ 'data-s': '4' }, `<path d="M55 150 C70 260 120 320 150 330 C190 310 230 250 235 150 Z" style="fill:var(--c-art)" fill-opacity=".16"/>` + text(150, 350, 'Ventricles repolarize', 'sl'));
  // big beat (0–600 ms)
  const fx = t => 280 + t * 0.55, base = 165, A = 70;
  const big = (t0, t1, f) => { const pts = []; for (let t = t0; t <= t1; t += 2) pts.push([fx(t), base - f(t) * A]); return poly(pts); };
  const G = (t, c, sd, a) => a * Math.exp(-((t - c) ** 2) / (2 * sd * sd));
  const fP = t => G(t, 50, 22, 0.15), fQRS = t => G(t, 170, 5, -0.1) + G(t, 200, 9, 1) + G(t, 222, 8, -0.25), fT = t => G(t, 430, 45, 0.28);
  s += text(445, 28, 'One beat (paper speed exaggerated)', 'sl');
  s += line(280, base, 610, base, ' style="stroke:var(--c-mut)" stroke-dasharray="2 4"');
  s += g({ 'data-s': '1' }, path(big(0, 110, fP), 'ln horm', ' stroke-width="3"') + text(fx(50), base - 24, 'P', 'sh'));
  s += g({ 'data-s': '2' }, path(big(110, 160, () => 0), 'ln nerve', ' stroke-width="3"') + text(fx(135), base + 22, 'PR segment', 'ss'));
  s += g({ 'data-s': '3' }, path(big(160, 250, fQRS), 'ln art', ' stroke-width="3"') + text(fx(200), base - 78, 'QRS', 'sh'));
  s += g({ 'data-s': '4' }, path(big(250, 600, fT), 'ln base', ' stroke-width="3"') + text(fx(430), base - 30, 'T', 'sh') + text(fx(300), base + 22, 'ST', 'ss'));
  const cal = (t0, t1, y, l) => line(fx(t0), y, fx(t1), y, ' style="stroke:var(--c-ink)"') + line(fx(t0), y - 5, fx(t0), y + 5, ' style="stroke:var(--c-ink)"') + line(fx(t1), y - 5, fx(t1), y + 5, ' style="stroke:var(--c-ink)"') + text((fx(t0) + fx(t1)) / 2, y + 16, l, 'ss');
  s += g({ 'data-s': '5' }, cal(0, 160, 205, 'PR 120–200 ms') + cal(160, 250, 238, 'QRS &lt; 120 ms') + cal(160, 520, 268, 'QT (correct for rate)'));
  // rhythm strips
  s += text(445, 300, 'Rhythm strip (3.2 s)', 'sl');
  const OV = 'avb1 mob1 mob2 chb lbbb wpw';
  const nsr = [0, 800, 1600, 2400].map(t => ({ p: t + 40, q: t + 200 }));
  s += g({ 'data-ovhide': OV }, path(stripPath(270, 345, nsr), 'ln', ' style="stroke:var(--c-ink)" stroke-width="1.6"') + text(445, 380, 'Normal sinus rhythm, 75/min', 'ss'));
  const st = (k, ev, lbl) => g({ 'data-ov': k }, path(stripPath(270, 345, ev), 'ln art', ' stroke-width="1.8"') + text(445, 380, lbl, 'sl art'));
  s += st('avb1', [0, 800, 1600, 2400].map(t => ({ p: t, q: t + 320 })), 'PR 320 ms, every P conducts');
  s += st('mob1', [{ p: 0, q: 160 }, { p: 800, q: 1040 }, { p: 1600, q: 1920 }, { p: 2400 }], 'PR lengthens, then a P is not conducted');
  s += st('mob2', [{ p: 0, q: 180 }, { p: 800, q: 980 }, { p: 1600 }, { p: 2400, q: 2580 }], 'Constant PR, sudden dropped QRS');
  s += st('chb', [0, 700, 1400, 2100, 2800].map(t => ({ p: t + 20 })).concat([150, 1650].map(t => ({ q: t, wide: true }))), 'P and QRS independent; slow wide escape');
  s += st('lbbb', [0, 800, 1600, 2400].map(t => ({ p: t + 40, q: t + 200, wide: true })), 'Wide notched QRS, discordant T');
  s += st('wpw', [0, 800, 1600, 2400].map(t => ({ p: t + 80, q: t + 200, delta: true })), 'Short PR, delta wave');
  return pfig({
    id: 'pf-ecg', title: 'Conduction system and the genesis of the ECG', tag: 'Stepwise · block & pre-excitation overlays', w: 640, h: 400,
    label: 'Cardiac conduction system and ECG waveform', desc: 'Schematic heart showing the sinoatrial node, atrioventricular node, His bundle and bundle branches beside one ECG beat whose P wave, PR segment, QRS and T wave build up step by step, with a rhythm strip below showing AV blocks, left bundle branch block and pre-excitation.',
    svg: s,
    steps: [
      ['SA node fires, atria depolarize: P wave', 'The impulse starts in the SA node high in the right atrium and spreads through both atria. A normal sinus P wave is upright in II and inverted in aVR.'],
      ['AV node delay: PR segment', 'The AV node conducts slowly (Ca²⁺-dependent cells), giving the atria time to finish filling the ventricles. Vagal tone, β-blockers, CCBs, digoxin and adenosine slow it further.'],
      ['His–Purkinje: QRS', 'Rapid conduction down the His bundle, bundle branches and Purkinje fibers depolarizes both ventricles almost simultaneously, giving a narrow QRS. Block in a bundle branch makes one ventricle depolarize late, cell to cell: a wide QRS.'],
      ['Ventricular repolarization: ST and T', 'The ST segment is the plateau (all cells depolarized); the T wave is repolarization. Ischemia, electrolytes and drugs change both.'],
      ['Intervals', 'PR 120–200 ms (AV conduction); QRS under 120 ms (ventricular activation); QT from QRS onset to T end, corrected for heart rate (QTc). Measure them before starting QT-prolonging drugs.']
    ],
    overlays: [
      ['avb1', 'First-degree AV block', 'PR over 200 ms with every P conducted: slow AV-nodal conduction (vagal tone, drugs, degeneration). Usually benign on its own.'],
      ['mob1', 'Mobitz I (Wenckebach)', 'Progressive PR prolongation until a P wave fails to conduct. Usually AV-nodal, often vagal or drug-related, and usually benign; it improves with atropine.'],
      ['mob2', 'Mobitz II', 'Constant PR with an unexpectedly dropped QRS: block below the AV node (His–Purkinje). Can progress abruptly to complete block; pacing is indicated. Atropine does not help and can worsen the block ratio.'],
      ['chb', 'Third-degree (complete) block', 'Atria and ventricles beat independently (AV dissociation); a junctional or ventricular escape keeps the ventricles going. Wide, slow escape means infranodal block. Cannon a waves appear in the JVP.'],
      ['lbbb', 'Left bundle branch block', 'The LV depolarizes late through the septum and myocardium: QRS ≥ 120 ms, broad notched R in I, aVL, V5–V6 with discordant ST-T. Causes dyssynchrony (the target of CRT) and hides ischemic ST changes (use Sgarbossa criteria).'],
      ['wpw', 'Pre-excitation (WPW)', 'An accessory pathway bypasses the AV node: short PR and a slurred delta wave. In atrial fibrillation with pre-excitation, AV-nodal blockers (adenosine, β-blockers, CCBs, digoxin) can accelerate conduction down the pathway; use procainamide or cardioversion.']
    ],
    cap: '<b>Overview.</b> Each part of the beat corresponds to part of the conduction system. Step through the beat, then overlay a conduction problem on the rhythm strip.'
  });
}

// ======================= 6. Coronary flow =======================
function coronaryFig() {
  const fx = scale(0, 0.8, 70, 300);
  const fyA = scale(0, 1.1, 160, 60), fyB = scale(0, 1.1, 310, 210);
  const A = pts => smooth(pts.map(([t, v]) => [fx(t), fyA(v)]), 0.4), B = pts => smooth(pts.map(([t, v]) => [fx(t), fyB(v)]), 0.4);
  let s = text(185, 30, 'Phasic coronary flow', 'sh') + text(495, 30, 'Autoregulation and reserve', 'sh');
  s += g({ 'data-s': '1' }, `<rect x="${fx(0)}" y="50" width="${fx(0.3) - fx(0)}" height="270" style="fill:var(--blue)" fill-opacity=".09"/>` + text((fx(0) + fx(0.3)) / 2, 334, 'Systole', 'ss') + text((fx(0.3) + fx(0.8)) / 2, 334, 'Diastole', 'ss'));
  s += line(70, 160, 300, 160, ' style="stroke:var(--c-mut)"') + line(70, 310, 300, 310, ' style="stroke:var(--c-mut)"');
  s += g({ 'data-s': '1' }, path(A([[0, 0.25], [0.04, 0.05], [0.1, 0.15], [0.2, 0.2], [0.3, 0.18], [0.34, 0.9], [0.4, 1], [0.55, 0.75], [0.7, 0.6], [0.8, 0.45]]), 'ln art', ' stroke-width="3"') + text(72, 56, 'Left coronary: mostly in diastole', 'sl art', 'start'));
  s += g({ 'data-s': '2' }, path(B([[0, 0.5], [0.1, 0.55], [0.2, 0.6], [0.3, 0.55], [0.36, 0.7], [0.5, 0.62], [0.8, 0.5]]), 'ln base', ' stroke-width="3"') + text(72, 204, 'Right coronary: systole and diastole', 'sl base', 'start'));
  s += g({ 'data-s': '3', 'data-ovhide': 'lvedp' }, `<rect x="66" y="344" width="240" height="40" rx="8" class="box"/>` + text(186, 360, 'CPP ≈ aortic diastolic − LVEDP', 'sl') + text(186, 376, 'e.g. 80 − 8 = 72 mmHg', 'ss'));
  s += g({ 'data-ov': 'lvedp' }, `<rect x="66" y="344" width="240" height="40" rx="8" class="ovfill"/>` + text(186, 360, 'CPP ≈ 60 − 30 = 30 mmHg', 'sl art') + text(186, 376, 'Low diastolic BP + high LVEDP', 'ss'));
  // autoregulation
  const px = scale(0, 160, 370, 620), py = scale(0, 4.4, 320, 60);
  s += axes({ x0: 370, x1: 620, y0: 60, y1: 320, xt: [0, 40, 80, 120, 160], fx: px, fy: py, xl: 'Perfusion pressure (mmHg)' }) + text(356, 190, 'Flow', 'ss', 'middle', ' transform="rotate(-90 356 190)"');
  const rest = [[0, 0], [30, 0.45], [55, 0.92], [80, 1], [120, 1.03], [140, 1.08], [160, 1.6]];
  s += g({ 'data-s': '4' }, path(smooth(rest.map(([p, f]) => [px(p), py(f)]), 0.4), 'ln art', ' stroke-width="3"') + text(px(100), py(1) + 18, 'Resting flow held constant', 'sl art'));
  s += g({ 'data-s': '5' }, path(`M${px(0)} ${py(0)} L${px(100)} ${py(4)}`, 'ln horm', ' stroke-width="3"') + text(px(102), py(4) + 4, 'Maximal', 'sl horm', 'start') + text(px(102), py(4) + 18, 'vasodilation', 'sl horm', 'start') +
    `<line x1="${px(100)}" y1="${py(1.05)}" x2="${px(100)}" y2="${py(3.9)}" class="ln" style="stroke:var(--c-ink)" stroke-dasharray="3 3"/>` + text(px(104), py(2.5), 'Flow reserve', 'sl', 'start'));
  s += g({ 'data-ov': 'sten' }, path(`M${px(0)} ${py(0)} L${px(140)} ${py(1.5)}`, 'ln art', ' stroke-width="3" stroke-dasharray="7 4"') + text(px(160), py(1.9), 'Distal to a stenosis:', 'sl art', 'end') + text(px(160), py(1.9) + 14, 'little or no reserve left', 'sl art', 'end'));
  s += g({ 'data-ov': 'hypo' }, `<circle cx="${px(35)}" cy="${py(0.55)}" r="7" class="acid"/>` + text(px(40), py(0.55) + 22, 'Below the autoregulatory range:', 'sl art', 'start') + text(px(40), py(0.55) + 36, 'flow falls with pressure', 'sl art', 'start'));
  s += g({ 'data-ov': 'tachy' }, `<rect x="${fx(0.55)}" y="50" width="${fx(0.8) - fx(0.55)}" height="270" class="ovfill"/>` + text(fx(0.675), 186, 'Diastole', 'sl art') + text(fx(0.675), 200, 'lost at', 'sl art') + text(fx(0.675), 214, 'high rates', 'sl art'));
  return pfig({
    id: 'pf-coronary', title: 'Coronary flow, perfusion pressure and autoregulation', tag: 'Stepwise · ischemia overlays', w: 640, h: 400,
    label: 'Phasic coronary flow and coronary autoregulation', desc: 'Left: left and right coronary blood flow over the cardiac cycle, showing that left coronary flow occurs mainly in diastole. Right: coronary flow against perfusion pressure, flat over the autoregulatory range, with the maximal vasodilation line and flow reserve; overlays for stenosis, tachycardia, high LVEDP and hypotension.',
    svg: s,
    steps: [
      ['The LV is perfused in diastole', 'Systolic contraction compresses intramyocardial vessels, especially in the subendocardium, so left coronary flow is mostly diastolic.'],
      ['The RV is perfused throughout the cycle', 'RV pressure is low, so right coronary flow continues in systole. RV ischemia occurs when RV pressure rises (pulmonary hypertension, PE) or aortic pressure falls.'],
      ['Coronary perfusion pressure', 'The driving pressure for LV perfusion is aortic diastolic pressure minus LV end-diastolic pressure. Hypotension and a high LVEDP both reduce it; the subendocardium suffers first.'],
      ['Autoregulation', 'Arterioles dilate and constrict (metabolic signals such as adenosine and NO, plus myogenic tone) to hold resting flow nearly constant over a broad range of perfusion pressure. The heart extracts most of the oxygen delivered even at rest, so it can only meet higher demand by increasing flow.'],
      ['Coronary flow reserve', 'The gap between resting flow and flow at maximal vasodilation. A stenosis uses up reserve: distal arterioles dilate at rest to keep flow normal, leaving nothing for exercise. This is the basis of stress testing and FFR.']
    ],
    overlays: [
      ['sten', 'Epicardial stenosis', 'Distal arterioles are already maximally dilated to preserve resting flow, so reserve is exhausted: angina with exertion or tachycardia. Vasodilator stress (adenosine) can steal flow toward normal territories.'],
      ['tachy', 'Tachycardia', 'Diastole shortens more than systole, cutting LV perfusion time while demand rises. This is why rate control relieves angina and why tachycardia causes demand ischemia (type 2 MI).'],
      ['lvedp', 'High LVEDP, low diastolic BP', 'In decompensated HF or shock, low aortic diastolic pressure and high LVEDP shrink the perfusion gradient; subendocardial ischemia worsens pump function in a spiral.'],
      ['hypo', 'Hypotension', 'Below the lower limit of autoregulation, flow falls passively with pressure: global subendocardial ischemia in shock even with normal coronaries.']
    ],
    cap: '<b>Overview.</b> Myocardial oxygen supply depends on flow; demand depends on heart rate, wall stress and contractility. Step through, then overlay a stenosis, tachycardia or low perfusion pressure.'
  });
}

export const ap = () => section({
  id: 'cardio-ap', label: 'Section 4', title: 'Action potentials, ion channels and antiarrhythmic targets',
  t30: [
    'Myocytes: Na⁺ upstroke (fast), Ca²⁺ plateau, K⁺ repolarization. Nodal cells: Ca²⁺ upstroke (slow) and spontaneous phase 4.',
    'Phase 0 slope → conduction velocity and QRS width; phase 2–3 duration → QT.',
    'Serum K⁺ sets the resting potential; hyperkalemia depolarizes it and slows conduction.',
    'Vaughan Williams: I Na⁺ block, II β-block, III K⁺ block, IV Ca²⁺ block.',
    'Sympathetic tone speeds and vagal tone slows phase 4 in the SA node.'
  ],
  body: '<div class="grid2">' + card('Antiarrhythmic classes', table(['Class', 'Target', 'ECG effect', 'Examples'], [['Ia', 'Na⁺ (moderate) + K⁺', 'QRS ↑, QT ↑', 'Procainamide'], ['Ib', 'Na⁺ (fast on/off)', 'Little at normal rates', 'Lidocaine, mexiletine'], ['Ic', 'Na⁺ (slow off)', 'QRS ↑↑', 'Flecainide, propafenone'], ['II', 'β-receptors', 'HR ↓, PR ↑', 'Metoprolol, esmolol'], ['III', 'K⁺ (IKr)', 'QT ↑', 'Amiodarone, sotalol, dofetilide'], ['IV', 'L-type Ca²⁺ (nodal)', 'HR ↓, PR ↑', 'Verapamil, diltiazem'], ['Other', 'A1 receptor / Na⁺-K⁺ ATPase / If', 'Transient AV block / AV slowing / HR ↓', 'Adenosine / digoxin / ivabradine']])) +
    card('Electrolytes on the ECG', ul(['<b>Hyperkalemia</b>: peaked T → PR ↑, P flattens → wide QRS → sine wave', '<b>Hypokalemia</b>: flat T, U waves, apparent long QT (QU); arrhythmia risk with digoxin', '<b>Hypercalcemia</b>: short QT; <b>hypocalcemia</b>: long QT (long ST segment)', '<b>Hypomagnesemia</b>: long QT, torsades; give Mg²⁺ first in torsades'])) + '</div>',
  figs: [apFig()],
  wrong: [
    ['IKr repolarizes the ventricle', 'Long QT / torsades', 'Congenital channelopathy or drug block of IKr → early afterdepolarizations', 'Syncope, polymorphic VT with twisting axis', 'IV magnesium; correct K⁺; stop the drug; overdrive pacing or isoproterenol'],
    ['Resting potential set by K⁺', 'Hyperkalemia', 'Depolarized membrane, Na⁺ channel inactivation', 'Peaked T, wide QRS, bradycardia, sine wave', 'IV calcium first (membrane), then shift (insulin, β-agonist), then remove K⁺'],
    ['Na⁺ channels drive conduction', 'Sodium-channel blocker toxicity', 'TCA, class Ic, cocaine → slow conduction', 'Wide QRS, terminal R in aVR, VT', 'Sodium bicarbonate'],
    ['Na⁺-K⁺ ATPase sets intracellular Na⁺', 'Digoxin toxicity', 'Pump inhibition → Ca²⁺ overload (afterdepolarizations) + vagal AV block', 'Nausea, visual change, bidirectional VT, atrial tachycardia with block', 'Digoxin immune Fab; acute toxicity raises K⁺']
  ],
  boxes: {
    pearl: ['Use-dependence: class Ic drugs block more at fast heart rates, which is why they can cause wide-complex tachycardia during exercise.', 'Adenosine works through the same K⁺ current as acetylcholine; dipyridamole potentiates it and theophylline/caffeine blunt it.'],
    pit: ['Do not give AV-nodal blockers for AF with a wide, irregular, very fast rhythm that could be pre-excited.', 'Correct the QT for heart rate; a "long QT" at a heart rate of 40 may be normal after correction.'],
    hy: ['Before starting a QT-prolonging drug, check K⁺, Mg²⁺ and a baseline QTc; avoid stacking QT-prolonging drugs.']
  },
  case: { title: 'Wide QRS after an overdose', stem: 'A 24-year-old is brought in after ingesting amitriptyline. HR 128, BP 84/50, QRS 150 ms with a tall terminal R wave in aVR.', qa: [
    ['What channel is blocked?', 'Fast Na⁺ channels: phase 0 slows and the QRS widens, as with class I antiarrhythmics.'],
    ['What is the antidote and why does it work?', 'Sodium bicarbonate: the sodium load overcomes the block and alkalinization reduces drug binding to the channel.']
  ] },
  quiz: { title: 'Action potential quiz', qs: [
    { stem: 'Which current is primarily responsible for phase 0 of the SA node action potential?', opts: ['Fast Na⁺ current', 'L-type Ca²⁺ current', 'Funny current (If)', 'IK1'], ans: 'b', exp: 'Nodal upstrokes are carried by L-type Ca²⁺ channels, so they are slow and sensitive to CCBs. If drives phase 4.' },
    { stem: 'Ivabradine lowers heart rate by blocking:', opts: ['β₁ receptors', 'L-type Ca²⁺ channels', 'HCN channels (If)', 'IKr'], ans: 'c', exp: 'Ivabradine blocks the funny current, flattening phase 4 without affecting contractility or AV conduction.' },
    { stem: 'A patient with K⁺ 7.8 mmol/L has peaked T waves and a QRS of 160 ms. The first drug should be:', opts: ['Insulin with glucose', 'IV calcium', 'Sodium polystyrene sulfonate', 'Furosemide'], ans: 'b', exp: 'Calcium stabilizes the myocardial membrane within minutes; shifting and removal follow.' },
    { stem: 'Which drug is most likely to cause torsades de pointes?', opts: ['Lidocaine', 'Dofetilide', 'Metoprolol', 'Diltiazem'], ans: 'b', exp: 'Dofetilide is a pure IKr blocker (class III) that prolongs the QT and requires in-hospital initiation with QT monitoring.' },
    { stem: 'Flecainide is avoided after myocardial infarction because:', opts: ['It prolongs the QT dramatically', 'It increased mortality in post-MI patients (proarrhythmia from slowed conduction)', 'It causes pulmonary fibrosis', 'It blocks β-receptors'], ans: 'b', exp: 'In CAST, class Ic drugs increased mortality after MI, likely from conduction slowing promoting re-entry in scarred myocardium.' }
  ] },
  sources: ["<i>Braunwald's Heart Disease</i>: genesis of cardiac arrhythmias and antiarrhythmic drugs chapters.", 'Boron &amp; Boulpaep, <i>Medical Physiology</i>: cardiac electrophysiology.']
});

export const ecg = () => section({
  id: 'cardio-ecg', label: 'Section 5', title: 'Conduction system and ECG genesis',
  t30: [
    'SA node → atria (P) → AV node delay (PR) → His–Purkinje (QRS) → repolarization (T).',
    'The AV node is the slowest point and the target of rate control; His–Purkinje is the fastest.',
    'Mobitz I is usually nodal and benign; Mobitz II is infranodal and needs a pacemaker.',
    'Bundle branch block = one ventricle activated late, cell to cell: QRS ≥ 120 ms.',
    'Pre-excitation: short PR + delta wave; avoid AV-nodal blockers in pre-excited AF.'
  ],
  body: '<div class="grid2">' + card('Where is the block?', table(['Feature', 'AV node', 'Infranodal (His–Purkinje)'], [['Pattern', 'Mobitz I, 1° block', 'Mobitz II, 3° block with wide escape'], ['QRS', 'Usually narrow', 'Often wide (bundle disease)'], ['Atropine / exercise', 'Improves', 'No help, may worsen'], ['Causes', 'Vagal tone, drugs, inferior MI', 'Degeneration, anterior MI, TAVR, infiltrative'], ['Pacing', 'Usually not needed unless symptomatic', 'Indicated']])) +
    card('Blood supply to the conduction system', ul(['SA node: RCA in most people', 'AV node: the artery supplying the posterior descending (RCA in right-dominant circulations), so inferior MI causes nodal block that often recovers', 'Bundle branches: largely LAD septal perforators, so anterior MI causes infranodal block with a worse prognosis'])) + '</div>',
  figs: [ecgFig()],
  wrong: [
    ['AV node conducts every impulse', 'AV block', 'Nodal (vagal, drugs, ischemia) or infranodal (degeneration)', 'Bradycardia, syncope, cannon a waves', 'Infranodal block: pace; nodal block: treat cause'],
    ['Both bundles conduct', 'LBBB / RBBB', 'Delayed activation of one ventricle', 'Wide QRS; LBBB causes LV dyssynchrony', 'New LBBB with chest pain: use Sgarbossa criteria, not reflex activation'],
    ['Single AV connection', 'WPW', 'Accessory pathway pre-excites the ventricle', 'Delta wave, orthodromic AVRT', 'Pre-excited AF: procainamide or cardioversion'],
    ['Organized atrial activity', 'Atrial fibrillation', 'Chaotic atrial activation; irregular AV conduction', 'Irregularly irregular, no P waves, loss of atrial kick', 'Stroke risk drives anticoagulation decisions']
  ],
  boxes: {
    pearl: ['Inferior MI → AV-nodal block (often transient); anterior MI → infranodal block (often permanent).', 'Alternating bundle branch block = infranodal disease: pacing indicated.'],
    pit: ['2:1 AV block cannot be classified as Mobitz I or II from the strip alone; a wide QRS suggests infranodal block.'],
    hy: ['After TAVR, new LBBB or high-grade AV block is common because the valve frame sits next to the left bundle; monitor and consider pacing.']
  },
  case: { title: 'Syncope with bifascicular block', stem: 'A 78-year-old with RBBB and left anterior fascicular block has two episodes of sudden syncope without prodrome. Telemetry shows intermittent 2:1 AV block with a wide QRS.', qa: [
    ['Where is the conduction disease?', 'Below the AV node: only one fascicle is left, and intermittent failure produces high-grade block.'],
    ['What is the treatment?', 'A permanent pacemaker; atropine would not help infranodal block.']
  ] },
  quiz: { title: 'ECG genesis quiz', qs: [
    { stem: 'The PR interval mainly reflects conduction through the:', opts: ['SA node', 'AV node', 'Bundle branches', 'Purkinje fibers'], ans: 'b', exp: 'The AV-node delay makes up most of the PR interval.' },
    { stem: 'Which finding favors Mobitz II over Mobitz I?', opts: ['Progressive PR prolongation', 'Improvement with atropine', 'Constant PR before a dropped beat with a wide QRS', 'Occurs during sleep'], ans: 'c', exp: 'Mobitz II has a constant PR and is infranodal; a wide QRS supports His–Purkinje disease.' },
    { stem: 'A patient with WPW develops AF with a rate of 240 and wide, varying QRS complexes. Which drug is appropriate?', opts: ['Adenosine', 'Diltiazem', 'Procainamide', 'Digoxin'], ans: 'c', exp: 'Procainamide slows the accessory pathway; AV-nodal blockers can increase pathway conduction and precipitate VF. Unstable patients need cardioversion.' },
    { stem: 'Complete heart block after an inferior MI is most often due to:', opts: ['Infranodal block from LAD occlusion', 'AV-nodal ischemia from RCA occlusion', 'Hyperkalemia', 'Digoxin'], ans: 'b', exp: 'The AV nodal artery usually arises from the RCA; inferior MI block is usually nodal with a narrow escape and often resolves.' },
    { stem: 'In LBBB, which ventricle depolarizes last?', opts: ['Right', 'Left', 'Both at once', 'Neither'], ans: 'b', exp: 'Activation travels down the right bundle first, then crosses the septum to the LV slowly, cell to cell.' }
  ] },
  sources: ["<i>Braunwald's Heart Disease</i>: electrocardiography chapter.", REF.kusu]
});

export const coronary = () => section({
  id: 'cardio-coronary', label: 'Section 6', title: 'Coronary flow, oxygen supply and demand',
  t30: [
    'The heart extracts most delivered O₂ at rest; more demand must be met by more flow.',
    'LV flow is mainly diastolic and the subendocardium is most vulnerable.',
    'CPP ≈ aortic diastolic pressure − LVEDP.',
    'Demand: heart rate, wall stress (preload, afterload) and contractility.',
    'A stenosis consumes flow reserve before it limits resting flow.'
  ],
  body: '<div class="grid2">' + card('Supply vs demand levers', table(['', 'Increase', 'Decrease'], [['Supply', 'Diastolic time, diastolic BP, Hb, SaO₂, vasodilation', 'Tachycardia, hypotension, high LVEDP, anemia, hypoxemia, stenosis, spasm'], ['Demand', 'Tachycardia, hypertension, LV dilation, inotropes', 'β-blockers, nitrates (preload), afterload reduction']])) +
    card('Anti-anginal physiology', ul(['β-blockers: lower rate and contractility, lengthen diastole', 'Nitrates: venodilation lowers preload and wall stress; dilate epicardial vessels and collaterals', 'CCBs: lower afterload; non-DHP agents lower rate; treat vasospasm', 'Ranolazine: inhibits late Na⁺ current, reducing Ca²⁺ overload and diastolic wall tension'])) + '</div>',
  figs: [coronaryFig()],
  wrong: [
    ['Reserve meets exercise demand', 'Stable angina', 'Fixed stenosis exhausts reserve', 'Exertional angina relieved by rest', 'Stress testing finds the territory without reserve'],
    ['Supply matches demand', 'Type 2 MI', 'Demand ↑ or supply ↓ without plaque rupture', 'Troponin rise with tachycardia, anemia, hypotension', 'Treat the cause, not with reflex catheterization'],
    ['Plaque stable', 'Type 1 MI / ACS', 'Plaque rupture → thrombus', 'Rest pain, ST changes', 'Antiplatelet + anticoagulant, revascularization'],
    ['Vascular tone normal', 'Vasospastic angina', 'Epicardial spasm', 'Rest angina, transient ST elevation', 'CCBs and nitrates; avoid non-selective β-blockers']
  ],
  boxes: {
    pearl: ['Most myocardial O₂ supply problems are solved by flow, not extraction.', 'RV infarction: preload-dependent; avoid nitrates and diuretics.'],
    pit: ['Treating a "troponin leak" in sepsis with heparin and catheterization ignores the physiology of demand ischemia.'],
    hy: ['In aortic stenosis with angina, high LV wall stress and low diastolic perfusion cause ischemia even with normal coronaries.']
  },
  case: { title: 'Chest pain with anemia', stem: 'A 72-year-old with known stable CAD presents with melena, Hb 6.8 g/dL, HR 118 and ST depression in V4–V6. Troponin is mildly elevated.', qa: [
    ['What is the mechanism?', 'Demand-supply mismatch: tachycardia shortens diastole and raises demand while anemia lowers O₂ content: a type 2 MI.'],
    ['What fixes it?', 'Treat the bleed, transfuse to an appropriate threshold and control heart rate as resuscitation allows; anticoagulation would worsen the cause.']
  ] },
  quiz: { title: 'Coronary flow quiz', qs: [
    { stem: 'Left ventricular coronary flow occurs mainly during:', opts: ['Isovolumic contraction', 'Ejection', 'Diastole', 'Atrial systole only'], ans: 'c', exp: 'Systolic compression limits flow, especially subendocardially.' },
    { stem: 'Coronary perfusion pressure for the LV is best estimated by:', opts: ['MAP − CVP', 'Aortic diastolic pressure − LVEDP', 'Systolic BP − PCWP', 'MAP − ICP'], ans: 'b', exp: 'The LV is perfused in diastole against the back-pressure of the LV cavity.' },
    { stem: 'Which change increases myocardial oxygen demand?', opts: ['Bradycardia', 'Lower afterload', 'LV dilation', 'β-blockade'], ans: 'c', exp: 'A larger radius raises wall stress (Laplace) and therefore O₂ demand.' },
    { stem: 'Nitrates relieve angina mainly by:', opts: ['Raising heart rate', 'Reducing preload and wall stress', 'Increasing contractility', 'Raising diastolic BP'], ans: 'b', exp: 'Venodilation lowers LV volume and wall stress; epicardial and collateral dilation helps supply.' },
    { stem: 'Why are nitrates dangerous in right ventricular infarction?', opts: ['They raise afterload', 'The RV is preload-dependent', 'They cause bradycardia', 'They increase LVEDP'], ans: 'b', exp: 'An ischemic RV needs adequate filling; venodilation can cause profound hypotension.' }
  ] },
  sources: ['Klabunde RE, <i>Cardiovascular Physiology Concepts</i>: coronary circulation.', "<i>Braunwald's Heart Disease</i>: coronary blood flow and myocardial ischemia."]
});

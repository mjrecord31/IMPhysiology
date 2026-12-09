// Cardiovascular, pulmonary and renal patient diagrams.
import { fromAtlas, flow, table, P, A, C, E, R, Ln, T, Tm, tube, tubes, arrow, carrow, blank, rules, box, smooth, INK, MID, LIGHT, esc } from './lib.mjs';
import { outline, ORG } from './body.mjs';

const panelTitle = (x, y, s) => T(x, y, esc(s), { size: 15, weight: 700 });

// ======================= CARDIOVASCULAR =======================
export const heartAnatomy = () => fromAtlas('cardio', 'normal');
export const coronary = () => fromAtlas('cardio', 'normal-coronary');
export const chambers = () => fromAtlas('cardio', 'normal-cong', {
  add: [['Right atrium', 210, 220], ['Right ventricle', 210, 320], ['Left atrium', 470, 220], ['Left ventricle', 470, 320], ['Lungs', 340, 45, 'R'], ['Body (organs)', 380, 425, 'R']]
});
export const conduction = () => fromAtlas('cardio', 'normal', {
  dropLabels: ['pv2', 'laa', 'paS', 'aortaS', 'avLeaf', 'tv', 'mv', 'ivcS'],
  extra: C(240, 112, 7, { sw: 2.2 }) + C(326, 242, 6, { sw: 2.2 }) +
    P('M240 112 C262 150 290 200 326 242', { sw: 2, dash: '4 4' }) + P('M326 242 L338 262 L338 300', { sw: 3 }) +
    P('M338 300 C330 340 334 390 380 428', { sw: 2.4 }) + P('M340 300 C352 336 372 380 396 424', { sw: 2.4 }),
  add: [['Sinus (SA) node', 240, 112], ['AV node', 326, 242], ['His bundle', 338, 280], ['Right bundle branch', 336, 360], ['Left bundle branch', 372, 380]]
});
export const aorta = () => fromAtlas('cardio', 'normal-arch');
// arteries and veins as hollow, tapering tubes (aorta widest, foot and wrist vessels narrowest) so narrowing, clots or aneurysms can be drawn inside
const side = (segs, f) => segs.map(([d, w]) => [d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${f(+x)} ${y}`), w]);
const both = segs => [...segs, ...side(segs, x => 680 - x)];
const ART = [
  ['M334 266 L334 242 C334 218 362 218 362 242 L350 446', 16],                       // ascending aorta, arch, descending aorta
  ['M338 226 L328 212', 10], ['M328 214 L326 160 L324 116', 8], ['M352 226 L354 160 L356 116', 8],     // brachiocephalic, carotids
  ['M360 232 C380 214 410 210 428 224 L448 300 L458 346', 7], ['M458 346 L472 420 L484 462', 5], ['M458 346 L458 420 L466 462', 5],   // left subclavian → brachial → radial / ulnar
  ['M328 214 C300 206 270 210 252 224 L232 300 L222 346', 7], ['M222 346 L208 420 L196 462', 5], ['M222 346 L222 420 L214 462', 5],  // right
  ['M348 340 L328 352', 6], ['M348 382 L304 386', 6], ['M348 382 L378 386', 6],                        // gut artery, renal arteries
  ...both([['M348 444 L306 482', 11], ['M306 482 L300 560 L298 640', 9], ['M298 640 L292 700 L282 792', 5], ['M298 640 L304 700 L304 792', 5]]).map(([d, w]) => [d.replace(/^M332 444/, 'M348 444'), w])
];
const VEN = [
  ['M332 232 L332 300', 14], ['M332 300 L332 446', 16],                                              // superior and inferior vena cava
  ['M330 232 L320 150 L318 112', 8], ['M336 232 L350 150 L354 112', 8],                                // jugular veins
  ['M332 232 C304 218 274 212 256 222 L238 300 L228 346 L214 420 L202 462', 7], ['M334 232 C366 218 404 212 424 222 L442 300 L452 346 L466 420 L478 462', 7],
  ['M228 346 C236 320 244 300 252 270', 5],
  ...both([['M332 444 L298 484', 12], ['M298 484 L294 560 L292 640', 10], ['M292 640 L286 700 L276 792', 6], ['M292 640 L298 700 L300 792', 6], ['M300 500 C306 560 312 640 314 720 L312 790', 5]]).map(([d, w]) => [d.replace(/^M348 444/, 'M332 444'), w])
];
export const arteries = () => ({ w: 680, h: 880, body: outline() + tubes(ART, { wall: 1.5 }), labels: [
  ['Carotid artery', 326, 160], ['Aortic arch', 346, 226], ['Brachial artery', 232, 300], ['Radial artery', 208, 420], ['Aorta', 348, 330, 'R'], ['Renal artery', 374, 386],
  ['Iliac artery', 320, 470], ['Femoral artery', 300, 560], ['Popliteal artery', 298, 640, 'L'], ['Tibial arteries', 286, 760], ['Foot pulses (dorsalis pedis)', 396, 780]] });
export const veins = () => ({ w: 680, h: 880, body: outline() + tubes(VEN, { wall: 1.5 }), labels: [
  ['Jugular vein', 320, 160], ['Superior vena cava', 332, 262, 'L'], ['Arm veins', 238, 300], ['Inferior vena cava', 332, 380, 'R'], ['Iliac vein', 312, 470],
  ['Femoral vein (deep)', 294, 560], ['Great saphenous (superficial)', 380, 600, 'R'], ['Popliteal vein', 292, 640, 'L'], ['Calf veins', 286, 740]] });
export function dvt() {
  const Y = 180;
  const legR = 'M232 40 C226 140 232 240 246 330 C252 380 248 420 254 470 C258 520 262 560 266 590 C254 610 240 628 248 646 L318 650 C322 630 312 610 310 590 C312 520 318 440 316 380 C318 300 320 200 324 40';
  const legL = 'M448 40 C454 140 448 240 434 330 C428 380 432 420 426 470 C422 520 418 560 414 590 C426 610 440 628 432 646 L362 650 C358 630 368 610 370 590 C368 520 362 440 364 380 C362 300 360 200 356 40';
  const deep = x => [[`M${x} 30 C${x - 2} 140 ${x + 2} 240 ${x + 4} 330`, 15], [`M${x + 4} 330 C${x + 6} 380 ${x + 4} 420 ${x + 2} 460 C${x} 500 ${x - 4} 540 ${x - 6} 590`, 10],
    [`M${x + 4} 440 C${x + 10} 480 ${x + 14} 530 ${x + 14} 590`, 8]];
  let legs = A(legR, { sw: 2.2, fill: 'none' }) + A(legL, { sw: 2.2, fill: 'none' });
  legs += tubes([...deep(276), ['M306 30 C308 160 302 300 306 420 C308 500 302 560 300 610', 5]], { wall: 1.5 });
  legs += tubes([...deep(392).map(([d, w]) => [d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${784 - x} ${y}`), w]), ['M374 30 C372 160 378 300 374 420 C372 500 378 560 380 610', 5]], { wall: 1.5 });
  let s = `<g transform="translate(0 ${Y})">${legs}</g>`;
  // lungs with the pulmonary arteries, where a clot from the leg lodges
  s += A('M330 40 C300 30 268 54 264 100 C260 140 268 158 288 160 C310 162 328 150 330 130 Z', { sw: 1.8 }) + A('M350 40 C380 30 412 54 416 100 C420 140 412 158 392 160 C370 162 352 150 350 130 Z', { sw: 1.8 });
  s += tubes([['M340 176 L340 120', 12], ['M340 122 C326 112 312 104 300 100', 8], ['M340 122 C354 112 368 104 380 100', 8], ['M302 100 C292 92 284 80 280 66', 5], ['M302 100 C292 112 286 126 284 140', 5],
    ['M378 100 C388 92 396 80 400 66', 5], ['M378 100 C388 112 394 126 396 140', 5]]);
  s += carrow(268, Y + 420, 190, Y + 160, 280, 150, { dash: '6 5' });
  s += T(276, Y + 678, 'Right leg', { size: 12, fill: MID }) + T(404, Y + 678, 'Left leg', { size: 12, fill: MID });
  return { w: 680, h: Y + 700, body: s, labels: [['Lungs', 268, 110, 'L'], ['Lung arteries (embolism lodges here)', 396, 130, 'R'], ['Path a clot can travel', 196, Y + 200, 'L'],
    ['Deep vein (femoral)', 278, Y + 200], ['Superficial vein', 306, Y + 300, 'R'], ['Deep vein (popliteal)', 282, Y + 360, 'L'], ['Calf veins (clots often start here)', 276, Y + 520, 'L'],
    ['Pulmonary artery', 340, 160, 'R'], ['Swelling, pain, warmth', 430, Y + 470, 'R']] };
}
export const hfPathway = () => flow([
  { id: 'cause', x: 60, y: 30, w: 560, h: 92, title: 'What weakened or stiffened my heart' },
  { id: 'pump', x: 60, y: 160, w: 260, h: 110, title: 'Heart pumps less well', note: 'weak (reduced EF) or stiff (preserved EF)' },
  { id: 'ef', x: 360, y: 160, w: 260, h: 110, title: 'My ejection fraction (EF)' },
  { id: 'kid', x: 60, y: 310, w: 260, h: 110, title: 'Kidneys hold on to salt and water' },
  { id: 'back', x: 360, y: 310, w: 260, h: 110, title: 'Fluid backs up' },
  { id: 'lung', x: 360, y: 460, w: 125, h: 120, title: 'Lungs: short of breath' },
  { id: 'legs', x: 495, y: 460, w: 125, h: 120, title: 'Legs and belly: swelling' },
  { id: 'meds', x: 60, y: 460, w: 260, h: 120, title: 'My medicines and what they do' },
  { id: 'daily', x: 60, y: 620, w: 560, h: 170, title: 'Every day: weigh myself, limit salt, take medicines, watch for warning signs', note: 'Call if weight rises by ____ in ____ days, or breathing gets worse' }
], [['cause', 'pump'], ['pump', 'kid'], ['kid', 'back'], ['back', 'lung'], ['back', 'legs'], ['meds', 'pump', { dash: '5 4', from: [190, 460], to: [190, 270] }], ['pump', 'ef', { dash: '5 4' }]]);
export const bp = () => flow([
  { id: 'co', x: 40, y: 40, w: 280, h: 110, title: 'Heart: how much it pumps', note: 'heart rate × amount per beat' },
  { id: 'svr', x: 360, y: 40, w: 280, h: 110, title: 'Arteries: how tight they are', note: 'resistance to flow' },
  { id: 'bp', x: 170, y: 200, w: 340, h: 92, title: 'Blood pressure', note: 'top number ____ / bottom number ____', bold: true, lines: 0 },
  { id: 'kid', x: 40, y: 340, w: 190, h: 118, title: 'Kidneys: salt and water' },
  { id: 'nerv', x: 245, y: 340, w: 190, h: 118, title: 'Nerves: stress, pain' },
  { id: 'horm', x: 450, y: 340, w: 190, h: 118, title: 'Hormones (renin, aldosterone)' },
  { id: 'harm', x: 40, y: 500, w: 560, h: 100, title: 'High pressure over years strains the heart, brain, kidneys and eyes' },
  { id: 'me', x: 40, y: 640, w: 600, h: 150, title: 'My plan: home readings, salt, activity, weight, medicines', note: 'My goal blood pressure: ________' }
], [['co', 'bp'], ['svr', 'bp'], ['kid', 'bp'], ['nerv', 'bp'], ['horm', 'bp'], ['bp', 'harm', { from: [510, 246], to: [600, 550], via: [668, 420] }]], {
  extra: ''
});

// ======================= PULMONARY =======================
export const lungAnatomy = () => fromAtlas('pulm', 'normal-airway', { dropLabels: ['bi'] });
export const bronchialTree = () => fromAtlas('pulm', 'normal-airway', { drop: ['heartA', 'rul', 'rml', 'rll', 'lul', 'ling', 'lll'],
  add: [['Right main bronchus', 300, 150], ['Lobar bronchi', 400, 190, 'R'], ['Smaller bronchioles', 280, 300, 'L']] });
export const pleura = () => fromAtlas('pulm', 'normal-pleura', { add: [['Pleural space', 268, 220, 'L']] });
function grape(cx, cy, r, n = 7) {
  let s = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; s += C(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.62, { sw: 1.4 }); }
  return s + C(cx, cy, r * 0.6, { sw: 1.4 });
}
export function alveolus() {
  let s = tube('M340 20 L340 120 M340 120 C320 150 280 170 250 210 M340 120 C360 150 400 170 430 210', 12);
  s += tube('M250 210 L232 250 M250 210 L274 250 M430 210 L408 250 M430 210 L452 254', 6);
  s += grape(226, 284, 22) + grape(282, 286, 20) + grape(404, 286, 20) + grape(460, 292, 24);
  // magnified alveolus with capillary net
  s += R(150, 340, 380, 280, { rx: 14, sw: 1.2, dash: '6 4' }) + Ln(460, 316, 470, 340, { sw: 1, dash: '4 3' });
  s += C(340, 480, 100, { sw: 2 }) + C(340, 480, 88, { sw: 1, dash: '3 4', stroke: MID });
  s += P('M232 420 C270 380 320 372 360 380 C410 392 444 430 448 480 C452 536 414 584 352 592 C290 600 236 560 230 500', { sw: 7, stroke: INK }) + P('M232 420 C270 380 320 372 360 380 C410 392 444 430 448 480 C452 536 414 584 352 592 C290 600 236 560 230 500', { sw: 4.2, stroke: '#fff' });
  for (const [x, y] of [[262, 400], [400, 396], [446, 492], [380, 588], [268, 566]]) s += E(x, y, 6, 3.5, { sw: 1.2 });
  s += E(280, 520, 10, 7, { sw: 1.2 }) + E(402, 456, 9, 6, { sw: 1.2 });
  return { w: 680, h: 640, body: s, labels: [['Bronchiole', 250, 210], ['Alveolar sacs', 226, 284], ['Alveoli (air sacs)', 460, 292], ['Airway (trachea)', 340, 60, 'R'],
    ['Air space', 340, 480, 'R'], ['Capillary', 448, 470], ['Red blood cell', 262, 400], ['Alveolar wall (type I cell)', 300, 568, 'L'], ['Surfactant cell (type II)', 402, 456]] };
}
export function gasExchange() {
  let s = C(340, 200, 150, { sw: 2.2 }) + T(340, 140, 'Air sac (alveolus)', { size: 13, fill: MID });
  s += P('M110 390 L570 390 M110 470 L570 470', { sw: 2.4 }) + T(190, 460, 'Blood in', { size: 12, fill: MID }) + T(495, 460, 'Blood out', { size: 12, fill: MID });
  s += arrow(160, 430, 220, 430) + arrow(470, 430, 520, 430);
  for (const x of [260, 330, 400]) s += E(x, 430, 18, 11, { sw: 1.6 });
  s += arrow(290, 250, 290, 378, { sw: 2.6, head: 12 }) + T(276, 300, 'O₂', { size: 18, weight: 700, anchor: 'end' });
  s += arrow(400, 380, 400, 252, { sw: 2.6, head: 12 }) + T(414, 300, 'CO₂', { size: 18, weight: 700, anchor: 'start' });
  s += Ln(190, 350, 490, 350, { sw: 1, dash: '4 3', stroke: MID });
  return { w: 680, h: 490, body: s, labels: [['Oxygen moves into blood', 290, 320], ['Carbon dioxide leaves blood', 400, 320], ['Thin wall (alveolus + capillary)', 340, 350, 'R'], ['Capillary wall', 560, 390, 'R'], ['Red blood cell', 400, 430, 'R']] };
}
function airwayX(cx, cy, r, o = {}) {
  let s = C(cx, cy, r, { sw: 2 });
  s += o.muscle ? C(cx, cy, r - 10, { sw: 4 }) : C(cx, cy, r - 10, { sw: 1.4, dash: '3 3' });
  s += C(cx, cy, o.lumen, { sw: 1.8 });
  if (o.mucus) s += P(`M${cx - o.lumen * 0.6} ${cy + 4} C${cx - 10} ${cy - 10} ${cx + 8} ${cy + 12} ${cx + o.lumen * 0.5} ${cy - 2}`, { sw: 1.6 });
  return s;
}
export function copd() {
  let s = panelTitle(200, 34, 'Healthy lungs') + panelTitle(480, 34, 'COPD');
  s += airwayX(200, 140, 70, { lumen: 44 }) + airwayX(480, 140, 70, { lumen: 20, muscle: true, mucus: true });
  s += grape(200, 380, 34, 8);
  s += C(480, 380, 64, { sw: 1.8 }) + C(452, 350, 26, { sw: 1.2 }) + P('M470 330 L490 360 M500 400 L520 420 M436 400 L452 416', { sw: 1.4 });
  s += T(200, 248, 'Open airway', { size: 12, fill: MID }) + T(480, 248, 'Narrow, swollen, mucus', { size: 12, fill: MID });
  s += T(200, 470, 'Many small elastic air sacs', { size: 12, fill: MID }) + T(480, 470, 'Walls broken: big floppy sacs', { size: 12, fill: MID });
  return { w: 680, h: 490, body: s, labels: [['Airway lining', 200, 70], ['Airway opening', 200, 140], ['Thickened wall', 480, 80], ['Mucus', 480, 146], ['Air sacs (alveoli)', 200, 380], ['Damaged air sacs (emphysema)', 480, 380]] };
}
export function asthma() {
  let s = panelTitle(200, 34, 'Normal airway') + panelTitle(480, 34, 'During an asthma flare');
  s += airwayX(200, 170, 100, { lumen: 66 }) + airwayX(480, 170, 100, { lumen: 26, muscle: true, mucus: true });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += Ln(480 + Math.cos(a) * 82, 170 + Math.sin(a) * 82, 480 + Math.cos(a) * 96, 170 + Math.sin(a) * 96, { sw: 3 }); }
  s += T(200, 304, 'Relaxed muscle, thin lining', { size: 12, fill: MID }) + T(480, 304, 'Tight muscle, swelling, mucus', { size: 12, fill: MID });
  return { w: 680, h: 320, body: s, labels: [['Smooth muscle', 200, 80], ['Lining (mucosa)', 200, 108], ['Open airway', 200, 170], ['Tightened muscle', 480, 76], ['Swollen lining', 480, 120], ['Mucus plug', 480, 172]] };
}
export function pulmCirc() {
  return flow([
    { id: 'body', x: 40, y: 600, w: 600, h: 90, title: 'Body: organs use oxygen', note: 'blood returns low in oxygen', lines: 1 },
    { id: 'ra', x: 40, y: 420, w: 160, h: 90, title: 'Right atrium', lines: 1 },
    { id: 'rv', x: 40, y: 250, w: 160, h: 90, title: 'Right ventricle', lines: 1 },
    { id: 'lungs', x: 220, y: 30, w: 240, h: 150, title: 'Lungs', note: 'blood picks up oxygen, drops carbon dioxide', lines: 2, bold: true },
    { id: 'la', x: 480, y: 250, w: 160, h: 90, title: 'Left atrium', lines: 1 },
    { id: 'lv', x: 480, y: 420, w: 160, h: 90, title: 'Left ventricle', lines: 1 }
  ], [['body', 'ra', { from: [120, 600], to: [120, 510] }], ['ra', 'rv'], ['rv', 'lungs', { label: 'pulmonary artery', via: [120, 110] }], ['lungs', 'la', { label: 'pulmonary veins', via: [560, 110] }], ['la', 'lv'], ['lv', 'body', { from: [560, 510], to: [560, 600], label: 'aorta' }]],
  { h: 720, extra: R(240, 300, 200, 220, { rx: 10, sw: 1.2, dash: '5 4' }) + T(340, 326, 'Pulmonary hypertension or a clot', { size: 12, weight: 600 }) + T(340, 344, '(what happens to the right heart?)', { size: 11, fill: MID, italic: true }) + rules(256, 380, 168, 5, 26) });
}

// ======================= RENAL =======================
export function kidney() {
  const outer = 'M330 60 C230 50 160 130 160 250 C160 380 240 450 330 440 C380 434 400 400 392 360 C384 330 360 320 360 290 C360 260 384 240 392 210 C402 160 390 70 330 60 Z';
  let s = A(outer, { sw: 2.4 }) + P('M326 82 C246 76 186 140 186 250 C186 360 250 420 326 416', { sw: 1.2, dash: '4 3', stroke: MID });
  const pyr = [[220, 150, -40], [200, 220, -80], [202, 290, -100], [228, 362, -140], [282, 404, -170], [282, 102, -10]];
  for (const [x, y, rot] of pyr) s += `<path d="M-22 -26 L22 -26 L0 26 Z" transform="translate(${x} ${y}) rotate(${rot + 90})" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  s += A('M340 160 C300 170 280 200 290 250 C280 300 300 330 340 340 C360 320 366 300 366 280 L400 270 L400 230 L366 220 C366 200 360 178 340 160 Z', { sw: 1.8 });
  s += tube('M400 250 C440 260 450 320 444 440', 10) + tube('M392 214 L520 200', 12) + tube('M392 290 L520 300', 14);
  return { w: 680, h: 480, body: s, labels: [['Capsule', 170, 250], ['Cortex (outer layer)', 192, 190], ['Medulla (pyramids)', 200, 220], ['Calyx', 300, 220, 'L'], ['Renal pelvis', 330, 250, 'R'], ['Renal artery', 470, 204], ['Renal vein', 470, 298], ['Ureter (to bladder)', 446, 400]] };
}
export function nephron() {
  // one continuous hollow tubule from Bowman's capsule to the collecting duct; the glomerular tuft is drawn inside the capsule
  let s = Ln(60, 236, 620, 236, { sw: 1.2, dash: '6 5', stroke: MID }) + T(70, 226, 'Cortex', { size: 12, fill: MID, anchor: 'start' }) + T(70, 256, 'Medulla', { size: 12, fill: MID, anchor: 'start' });
  s += tubes([['area', 'M150 132 A50 50 0 1 0 250 132 A50 50 0 1 0 150 132 Z'],
    ['M236 168 C272 186 292 130 318 150 C344 170 306 198 336 208 C360 216 368 190 374 210 L374 236', 16],
    ['M374 234 L374 430 C374 454 384 464 398 464', 10], ['M396 464 C412 464 424 452 424 430 L424 236', 14],
    ['M424 238 C428 198 458 202 464 178 C470 154 442 136 468 120 C488 108 508 120 528 112', 16],
    ['M532 50 L532 480', 24]], { wall: 2 });
  s += tubes([['M138 100 L182 104', 10], ['M182 104 C154 118 156 152 178 152 C198 152 192 124 200 124 C208 124 204 160 224 158 C246 156 246 118 218 104', 6], ['M218 104 C238 80 258 60 282 42', 8]]);
  return { w: 680, h: 500, body: s, labels: [['Afferent arteriole (blood in)', 150, 101, 'L'], ['Glomerulus (filter)', 178, 150, 'L'], ["Bowman's capsule", 160, 168, 'L'], ["Bowman's space (filtrate)", 230, 170, 'L'], ['Efferent arteriole (out)', 262, 52, 'R'],
    ['Proximal tubule', 318, 150, 'R'], ['Loop of Henle', 398, 464, 'R'], ['Thin descending limb', 374, 360, 'L'], ['Thick ascending limb', 424, 360, 'R'], ['Distal tubule', 466, 120, 'R'], ['Collecting duct (to ureter)', 532, 420, 'R']] };
}
export function glomerulus() {
  let s = C(260, 220, 140, { sw: 2.4 }) + C(260, 220, 126, { sw: 1, dash: '3 3', stroke: MID });
  for (const [x, y, r] of [[230, 170, 34], [292, 168, 30], [222, 238, 32], [292, 236, 34], [256, 286, 28]]) s += P(`M${x - r} ${y} C${x - r} ${y - r * 1.2} ${x + r} ${y - r * 1.2} ${x + r} ${y} C${x + r} ${y + r * 1.1} ${x - r * 0.4} ${y + r} ${x - r * 0.2} ${y + 8}`, { sw: 5 }) + P(`M${x - r} ${y} C${x - r} ${y - r * 1.2} ${x + r} ${y - r * 1.2} ${x + r} ${y} C${x + r} ${y + r * 1.1} ${x - r * 0.4} ${y + r} ${x - r * 0.2} ${y + 8}`, { sw: 2.2, stroke: '#fff' });
  s += tube('M80 120 C140 120 180 110 214 130', 14) + tube('M300 120 C330 90 360 60 420 60', 10) + tube('M380 300 C430 330 470 360 520 360', 18);
  // inset: filtration barrier (below the capsule)
  s += R(200, 470, 180, 110, { rx: 10, sw: 1.2, dash: '5 4' }) + T(290, 600, 'Filtration barrier (magnified)', { size: 11, fill: MID, italic: true });
  s += R(220, 486, 140, 22, { rx: 2, sw: 1.4 }) + [230, 254, 278, 302, 326].map(x => R(x, 492, 10, 10, { rx: 5, sw: 1 })).join('') + R(220, 518, 140, 16, { rx: 2, sw: 1.4 });
  for (let x = 224; x < 356; x += 18) s += P(`M${x} 542 L${x} 556 C${x} 566 ${x + 12} 566 ${x + 12} 556 L${x + 12} 542`, { sw: 1.4 });
  return { w: 680, h: 610, body: s, labels: [['Afferent arteriole', 150, 120], ['Capillary loops', 230, 170], ['Bowman\'s space', 300, 330, 'L'], ['Efferent arteriole', 380, 66], ['To proximal tubule', 470, 350], ['Endothelium (pores)', 350, 497, 'R'], ['Basement membrane', 350, 526, 'R'], ['Podocyte foot processes', 350, 556, 'R']] };
}
export const ckd = () => flow([
  { id: 'cause', x: 40, y: 30, w: 600, h: 90, title: 'What is damaging my kidneys', note: 'diabetes, high blood pressure, other: ________' },
  { id: 'neph', x: 40, y: 160, w: 290, h: 110, title: 'Filters (nephrons) are lost', lines: 2 },
  { id: 'egfr', x: 350, y: 160, w: 290, h: 110, title: 'Kidney function (eGFR) falls', lines: 2 },
  { id: 'eff', x: 40, y: 310, w: 600, h: 110, title: 'What builds up or goes wrong', note: 'fluid, potassium, acid, waste; anemia; bone health; blood pressure' },
  { id: 'plan', x: 40, y: 640, w: 600, h: 140, title: 'Protecting my kidneys', note: 'blood pressure, sugar, kidney-protecting medicines, avoid NSAIDs, dose checks' }
], [['cause', 'neph'], ['neph', 'egfr'], ['egfr', 'eff', { from: [495, 270], to: [495, 310] }]], { extra: table(40, 450, [110, 330, 160], 26, 6, ['Stage', 'eGFR (mL/min/1.73 m²)', 'My result'], [[0, 0, 'G1'], [1, 0, 'G2'], [2, 0, 'G3a / G3b'], [3, 0, 'G4'], [4, 0, 'G5'], [5, 0, 'Albumin in urine']].map(([r, c, t]) => [r, c, t])) });
export function dialysis() {
  let s = panelTitle(190, 30, 'Hemodialysis') + panelTitle(500, 30, 'Peritoneal dialysis');
  s += A('M60 120 C80 100 160 100 200 116 L320 160 C330 166 326 184 314 184 L196 160 C150 160 90 170 66 160 Z', { sw: 2 });
  s += P('M150 132 C170 128 190 136 214 140', { sw: 3.2 }) + C(196, 138, 5, { sw: 1.4 });
  s += P('M170 128 C170 200 120 240 130 300', { sw: 2.2 }) + P('M222 142 C230 210 260 250 250 300', { sw: 2.2, dash: '6 4' });
  s += R(100, 300, 180, 160, { rx: 10, sw: 2 }) + R(174, 316, 32, 128, { rx: 14, sw: 1.6 });
  for (let x = 180; x <= 200; x += 6) s += Ln(x, 324, x, 436, { sw: 0.9, stroke: MID });
  s += T(190, 480, 'Machine and filter (dialyzer)', { size: 12, fill: MID });
  s += A('M430 80 C410 140 400 220 410 300 C420 360 440 400 500 410 C560 400 580 360 590 300 C600 220 590 140 570 80 Z', { sw: 2.2, fill: 'none' });
  s += A('M440 240 C450 200 550 200 560 240 C566 300 540 340 500 344 C460 340 436 300 440 240 Z', { sw: 1.4, dash: '4 3' });
  s += P('M470 330 C470 380 450 420 420 440 L380 470', { sw: 3 }) + R(330, 450, 60, 80, { rx: 8, sw: 1.8 }) + R(500, 450, 50, 70, { rx: 8, sw: 1.8 }) + P('M380 470 C420 490 470 490 500 480', { sw: 1.4, dash: '5 4' });
  return { w: 680, h: 540, body: s, labels: [['Arm', 110, 140], ['Fistula or graft (access)', 196, 138], ['Blood to machine', 150, 220], ['Cleaned blood returns', 248, 240], ['Dialyzer (filter)', 190, 380],
    ['Belly lining (peritoneum)', 500, 236], ['PD catheter', 470, 360], ['Fresh fluid bag', 360, 490], ['Drain bag', 525, 485]] };
}
export const raas = () => flow([
  { id: 'low', x: 40, y: 30, w: 280, h: 86, title: 'Low blood pressure or low salt', lines: 1 },
  { id: 'kid', x: 360, y: 30, w: 280, h: 86, title: 'Kidney releases renin', lines: 1 },
  { id: 'agt', x: 360, y: 156, w: 280, h: 86, title: 'Angiotensinogen (from liver) → angiotensin I', lines: 1 },
  { id: 'a2', x: 360, y: 282, w: 280, h: 86, title: 'ACE (lungs) → angiotensin II', lines: 1, bold: true },
  { id: 'vc', x: 40, y: 420, w: 180, h: 110, title: 'Blood vessels tighten' },
  { id: 'ald', x: 250, y: 420, w: 180, h: 110, title: 'Adrenal: aldosterone' },
  { id: 'adh', x: 460, y: 420, w: 180, h: 110, title: 'Thirst and ADH' },
  { id: 'up', x: 40, y: 580, w: 600, h: 80, title: 'Salt and water kept, blood pressure rises', lines: 1 },
  { id: 'med', x: 40, y: 700, w: 600, h: 100, title: 'Where medicines act', note: 'ACE inhibitor ____  ARB ____  aldosterone blocker ____', dashed: true }
], [['low', 'kid'], ['kid', 'agt'], ['agt', 'a2'], ['a2', 'vc'], ['a2', 'ald'], ['a2', 'adh'], ['vc', 'up'], ['ald', 'up'], ['adh', 'up'], ['up', 'low', { dash: '5 4', from: [40, 620], to: [40, 116], via: [10, 360] }]]);
export function fluid() {
  let s = R(80, 60, 520, 300, { rx: 8, sw: 2.2 }) + Ln(427, 60, 427, 360, { sw: 2 }) + Ln(557, 60, 557, 360, { sw: 1.4, dash: '6 4' });
  s += T(253, 96, 'Inside cells', { size: 15, weight: 700 }) + T(253, 118, 'about two-thirds of body water', { size: 12, fill: MID }) + T(492, 96, 'Between cells', { size: 13, weight: 700 }) + T(578, 96, 'Blood', { size: 13, weight: 700 });
  for (let i = 0; i < 6; i++) s += C(150 + (i % 3) * 100, 190 + Math.floor(i / 3) * 90, 32, { sw: 1.4 });
  s += C(578, 240, 7, { sw: 1.2 }) + C(578, 270, 7, { sw: 1.2 }) + C(578, 210, 7, { sw: 1.2 });
  s += arrow(30, 420, 30, 370) + T(120, 420, 'In: drinks, food, IV fluids', { size: 13, anchor: 'start', weight: 600 });
  s += arrow(650, 370, 650, 420) + T(560, 420, 'Out: urine, sweat, breath, stool', { size: 13, anchor: 'end', weight: 600 });
  s += table(40, 450, [120, 120, 120, 120, 120], 30, 6, ['Date', 'In (mL)', 'Out (mL)', 'Weight', 'Notes']);
  return { w: 680, h: 680, body: s, labels: [] };
}
export function electrolytes() {
  const fish = (x, y) => {
    let s = Ln(x, y, x + 240, y, { sw: 1.8 }) + Ln(x + 80, y - 34, x + 80, y + 34, { sw: 1.8 }) + Ln(x + 160, y - 34, x + 160, y + 34, { sw: 1.8 }) + Ln(x + 240, y, x + 270, y - 34, { sw: 1.8 }) + Ln(x + 240, y, x + 270, y + 34, { sw: 1.8 });
    s += T(x + 40, y - 16, 'Na', { size: 11, fill: LIGHT }) + T(x + 120, y - 16, 'Cl', { size: 11, fill: LIGHT }) + T(x + 200, y - 16, 'BUN', { size: 11, fill: LIGHT }) + T(x + 40, y + 26, 'K', { size: 11, fill: LIGHT }) + T(x + 120, y + 26, 'HCO₃', { size: 11, fill: LIGHT }) + T(x + 200, y + 26, 'Cr', { size: 11, fill: LIGHT }) + T(x + 290, y + 4, 'Glu', { size: 11, fill: LIGHT, anchor: 'start' });
    return s;
  };
  let s = T(40, 30, 'Basic metabolic panel (fill in each day)', { size: 14, weight: 700, anchor: 'start' });
  s += fish(40, 100) + fish(360, 100) + fish(40, 210) + fish(360, 210) + T(40, 60, 'Date ______', { size: 11, anchor: 'start', fill: MID }) + T(360, 60, 'Date ______', { size: 11, anchor: 'start', fill: MID }) + T(40, 170, 'Date ______', { size: 11, anchor: 'start', fill: MID }) + T(360, 170, 'Date ______', { size: 11, anchor: 'start', fill: MID });
  s += table(40, 290, [130, 130, 120, 220], 34, 9, ['Electrolyte', 'Normal range (your lab)', 'My result', 'What it does / what changes it'],
    [[0, 0, 'Sodium (Na)'], [1, 0, 'Potassium (K)'], [2, 0, 'Chloride (Cl)'], [3, 0, 'Bicarbonate (HCO₃)'], [4, 0, 'Calcium (Ca)'], [5, 0, 'Magnesium (Mg)'], [6, 0, 'Phosphate (PO₄)'], [7, 0, 'Creatinine'], [8, 0, 'Glucose']]);
  return { w: 680, h: 640, body: s, labels: [] };
}

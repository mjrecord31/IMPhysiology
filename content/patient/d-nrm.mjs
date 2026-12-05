// Neurology, rheumatology, musculoskeletal, dermatology, geriatrics and general internal medicine patient diagrams.
import { fromAtlas, flow, table, P, A, C, E, R, Ln, T, Tm, tube, arrow, carrow, blank, rules, box, INK, MID, LIGHT, esc } from './lib.mjs';
import { body, outline, ORG, organsAll, skeleton, bone, NERVES, lines } from './body.mjs';

const panel = (x, y, s, o = {}) => T(x, y, esc(s), { size: o.size || 15, weight: 700 });
const g = (tx, ty, s, inner) => `<g transform="translate(${tx} ${ty}) scale(${s})">${inner}</g>`;
const noteBox = (x, y, w, h, title, n = 3) => R(x, y, w, h, { rx: 10, sw: 1.4 }) + T(x + 20, y + 26, esc(title), { size: 13, weight: 600, anchor: 'start' }) + rules(x + 20, y + 58, w - 40, n, 26);

// ======================= NEUROLOGY =======================
const BRAIN = 'M170 260 C150 180 200 100 300 84 C380 70 470 90 520 150 C560 200 560 260 530 300 C520 330 490 340 460 336 L440 360 C420 372 380 368 360 350 C320 356 280 352 250 340 C210 340 180 310 170 260 Z';
export function brain() {
  let s = A(BRAIN, { sw: 2.4 });
  s += P('M330 86 C320 140 300 190 312 250', { sw: 2 }) + P('M230 270 C280 250 350 250 420 266', { sw: 2.2 }) + P('M420 266 C440 220 470 200 520 200', { sw: 1.4, dash: '5 4', stroke: MID });
  s += P('M210 150 C230 170 220 200 240 220 M380 110 C390 140 370 160 390 190 M460 130 C450 160 480 180 470 210', { sw: 1.2, stroke: MID });
  s += A('M440 340 C440 300 500 290 520 310 C540 330 520 370 480 372 C458 372 444 360 440 340 Z', { sw: 1.8 });
  for (let i = 0; i < 4; i++) s += P(`M${450 + i * 4} ${320 + i * 12} C${480} ${314 + i * 12} ${500} ${318 + i * 12} ${520 - i * 4} ${322 + i * 12}`, { sw: 1, stroke: MID });
  s += tube('M380 350 C384 380 390 410 392 440', 26);
  return { w: 680, h: 470, body: s, labels: [['Frontal lobe', 230, 180], ['Parietal lobe', 410, 140], ['Occipital lobe', 520, 230], ['Temporal lobe', 300, 300], ['Central sulcus', 318, 180], ['Lateral (Sylvian) fissure', 280, 258], ['Cerebellum', 490, 340], ['Brainstem', 390, 420]] };
}
export function cranialNerves() {
  let s = A('M262 70 C236 90 236 170 262 200 C290 220 390 220 418 200 C444 170 444 90 418 70 C390 54 290 54 262 70 Z', { sw: 1.4, dash: '6 4', stroke: LIGHT });
  s += tube('M340 220 C340 300 340 360 340 440', 40) + Ln(340, 70, 340, 200, { sw: 1, dash: '4 4', stroke: MID });
  s += E(300, 120, 14, 30, { sw: 1.4 }) + E(380, 120, 14, 30, { sw: 1.4 });
  const N = [[110, 'I'], [150, 'II'], [195, 'III'], [215, 'IV'], [240, 'V'], [262, 'VI'], [282, 'VII'], [300, 'VIII'], [330, 'IX'], [350, 'X'], [370, 'XI'], [395, 'XII']];
  const pts = [];
  N.forEach(([y, n], i) => {
    const xL = 340 - (i < 2 ? 40 : 22), xR = 340 + (i < 2 ? 40 : 22);
    s += P(`M${xL} ${y} C${xL - 40} ${y - 4} ${xL - 80} ${y + 6} ${xL - 110} ${y + 2}`, { sw: 1.8 }) + P(`M${xR} ${y} C${xR + 40} ${y - 4} ${xR + 80} ${y + 6} ${xR + 110} ${y + 2}`, { sw: 1.8 });
    s += T(340, y + 4, n, { size: 10, weight: 700, fill: MID });
    pts.push([n, xL - 110, y + 2]);
  });
  const fn = ['Smell (olfactory)', 'Vision (optic)', 'Eye movement, pupil (oculomotor)', 'Eye movement (trochlear)', 'Face feeling, chewing (trigeminal)', 'Eye moves outward (abducens)', 'Face muscles, taste (facial)', 'Hearing, balance (vestibulocochlear)', 'Swallow, taste (glossopharyngeal)', 'Voice, heart, gut (vagus)', 'Shoulder shrug (accessory)', 'Tongue movement (hypoglossal)'];
  return { w: 680, h: 480, body: s, labels: pts.map(([n, x, y], i) => [n + ' ' + fn[i], x, y, 'L']), gutter: 200 };
}
export function strokeWS() {
  const t = fromAtlas('neuro', 'territories');
  return { w: t.w, h: t.h, body: t.body, labels: t.labels };
}
export function willis() {
  let s = A('M200 60 C140 100 120 220 160 320 C200 400 280 430 340 430 C400 430 480 400 520 320 C560 220 540 100 480 60 Z', { sw: 1.4, dash: '6 5', stroke: LIGHT });
  const ring = 'M310 150 L370 150 L400 200 L392 250 L288 250 L280 200 Z';
  s += tube(ring, 8);
  s += tube('M310 150 L280 80 M370 150 L400 80', 8) + tube('M280 200 L190 190 M400 200 L490 190', 10) + tube('M288 250 L230 320 M392 250 L450 320', 8);
  s += tube('M340 250 L340 360', 12) + tube('M340 360 L310 430 M340 360 L370 430', 9) + tube('M280 200 L276 150 M400 200 L404 150', 12).replace(/x/, 'x');
  return { w: 680, h: 460, body: s, labels: [['Anterior cerebral artery', 290, 100], ['Anterior communicating', 340, 150, 'R'], ['Middle cerebral artery', 200, 190], ['Internal carotid artery', 280, 200, 'L'], ['Posterior communicating', 396, 226], ['Posterior cerebral artery', 450, 316], ['Basilar artery', 340, 310], ['Vertebral arteries', 318, 410]] };
}
export function spinalCord() {
  let s = C(340, 230, 150, { sw: 2.2 }) + C(340, 230, 136, { sw: 1, dash: '4 4', stroke: MID });
  s += A('M340 120 C300 110 260 120 240 150 C222 180 270 200 290 220 C270 240 220 270 240 310 C260 340 300 350 340 340 C380 350 420 340 440 310 C460 270 410 240 390 220 C410 200 458 180 440 150 C420 120 380 110 340 120 Z', { sw: 2 });
  s += C(340, 230, 6, { sw: 1.4 });
  s += P('M250 160 C220 148 190 146 160 150', { sw: 3 }) + P('M250 300 C220 312 190 314 160 310', { sw: 3 }) + E(180, 148, 16, 11, { sw: 1.6 }) + P('M164 150 C150 200 150 260 160 310', { sw: 2 });
  s += P('M430 160 C460 148 490 146 520 150', { sw: 3 }) + P('M430 300 C460 312 490 314 520 310', { sw: 3 }) + E(500, 148, 16, 11, { sw: 1.6 });
  return { w: 680, h: 420, body: s, labels: [['Grey matter (nerve cells)', 290, 230], ['White matter (pathways)', 400, 150], ['Central canal', 340, 230, 'R'], ['Dorsal root (sensation in)', 210, 154], ['Dorsal root ganglion', 500, 148], ['Ventral root (movement out)', 210, 306], ['Spinal nerve', 154, 250], ['Meninges and spinal fluid', 460, 330]] };
}
export const pns = () => ({ w: 680, h: 880, body: outline() + ORG.brain() + lines(NERVES, 1.8), labels: [['Brain', 340, 74], ['Spinal cord', 340, 300], ['Brachial plexus', 262, 226], ['Median nerve', 226, 420], ['Ulnar nerve', 216, 466], ['Intercostal nerves', 290, 290], ['Sciatic nerve', 302, 540], ['Peroneal nerve', 308, 720, 'R'], ['Tibial nerve', 288, 720, 'L']] });
export const ans = () => flow([
  { id: 'brain', x: 200, y: 20, w: 280, h: 80, title: 'Brain and brainstem', bold: true, lines: 0 },
  { id: 'sym', x: 30, y: 140, w: 300, h: 100, title: 'Sympathetic: “fight or flight”', note: 'adrenaline, norepinephrine', lines: 0 },
  { id: 'par', x: 350, y: 140, w: 300, h: 100, title: 'Parasympathetic: “rest and digest”', note: 'acetylcholine (vagus nerve)', lines: 0 }
], [['brain', 'sym'], ['brain', 'par']], { extra: table(30, 280, [160, 230, 230], 40, 9, ['Organ', 'Sympathetic', 'Parasympathetic'],
  [[0, 0, 'Pupils'], [1, 0, 'Heart rate'], [2, 0, 'Airways'], [3, 0, 'Blood vessels'], [4, 0, 'Gut'], [5, 0, 'Bladder'], [6, 0, 'Sweat glands'], [7, 0, 'Blood sugar'], [8, 0, 'My symptoms']]) + noteBox(30, 700, 620, 110, 'Why this matters for me (dizziness on standing, sweating, gut, bladder)', 2) });
export function synapse() {
  let s = tube('M100 60 C200 80 240 140 280 180', 20) + A('M260 160 C300 140 380 150 400 200 C410 240 360 260 330 250 C300 244 270 220 260 160 Z', { sw: 2.2 });
  for (const [x, y] of [[320, 190], [350, 210], [300, 210], [370, 186], [340, 230]]) s += C(x, y, 9, { sw: 1.4 });
  s += A('M180 330 C240 290 440 290 520 330 L520 420 L180 420 Z', { sw: 2.2 });
  for (const x of [260, 300, 340, 380, 420]) s += R(x - 8, 290 + (x === 340 ? 4 : 6), 16, 12, { rx: 3, sw: 1.4 });
  for (const [x, y] of [[300, 266], [330, 274], [366, 270], [404, 278], [352, 260]]) s += C(x, y, 3, { fill: INK, sw: 1 });
  return { w: 680, h: 450, body: s, labels: [['Axon (nerve fibre)', 160, 82], ['Nerve ending', 390, 200], ['Vesicles (stored chemical)', 320, 190], ['Neurotransmitter', 330, 274], ['Synaptic gap', 230, 280, 'L'], ['Receptors', 420, 300], ['Next nerve or muscle cell', 470, 380]] };
}

// ======================= RHEUMATOLOGY / MSK =======================
export const joint = () => fromAtlas('rheum', 'normal-knee', { relabel: { 'Common peroneal n.': 'Peroneal nerve' } });
function synovial(o = {}) {
  let s = A('M200 40 L200 180 C200 230 250 250 340 250 C430 250 480 230 480 180 L480 40 Z', { sw: 2.2 }) + A('M200 460 L200 320 C200 290 250 280 340 280 C430 280 480 290 480 320 L480 460 Z', { sw: 2.2 });
  s += P('M206 196 C220 236 270 242 340 242 C410 242 460 236 474 196', { sw: 6, stroke: LIGHT }) + P('M206 312 C230 290 280 288 340 288 C400 288 450 290 474 312', { sw: 6, stroke: LIGHT });
  s += P('M190 150 C150 200 150 330 190 370 M490 150 C530 200 530 330 490 370', { sw: 2.2 });
  s += P('M196 170 C170 210 170 310 196 350 M484 170 C510 210 510 310 484 350', { sw: 1.2, dash: '4 3', stroke: MID });
  if (o.ra) {
    s += A('M196 200 C150 220 140 300 196 330 C230 310 236 280 220 262 C238 250 236 220 196 200 Z', { sw: 2 }) + A('M484 200 C530 220 540 300 484 330 C450 310 444 280 460 262 C442 250 444 220 484 200 Z', { sw: 2 });
    s += P('M250 246 l8 -10 l8 10 M410 246 l8 -10 l8 10', { sw: 1.6 }) + P('M232 286 l8 10 l8 -10', { sw: 1.6 });
  }
  return s;
}
export const synovialJoint = () => ({ w: 680, h: 480, body: synovial(), labels: [['Bone', 340, 120, 'R'], ['Cartilage', 300, 240], ['Joint space (synovial fluid)', 340, 266, 'L'], ['Synovial lining', 176, 260], ['Joint capsule', 520, 260], ['Ligament', 510, 180]] });
export function ra() {
  let s = panel(170, 30, 'Healthy joint') + panel(510, 30, 'Rheumatoid arthritis');
  s += g(0, 40, 0.5, synovial()) + g(340, 40, 0.5, synovial({ ra: true }));
  return { w: 680, h: 300, body: s, labels: [['Inflamed lining (pannus)', 440, 180], ['Cartilage loss', 465, 160], ['Bone erosion', 460, 190], ['Normal lining', 100, 170], ['Smooth cartilage', 150, 162]] };
}
export const inflamPath = () => flow([
  { id: 'trig', x: 40, y: 30, w: 600, h: 80, title: 'Trigger: genes + environment (smoking, infection)', lines: 1 },
  { id: 'tol', x: 160, y: 150, w: 360, h: 80, title: 'Immune system loses tolerance (autoimmunity)', bold: true, lines: 1 },
  { id: 't', x: 40, y: 270, w: 190, h: 110, title: 'T cells activated' },
  { id: 'b', x: 245, y: 270, w: 190, h: 110, title: 'B cells: autoantibodies', note: 'RF, anti-CCP, ANA' },
  { id: 'cy', x: 450, y: 270, w: 190, h: 110, title: 'Cytokines', note: 'TNF, IL-6, IL-17' },
  { id: 'tis', x: 40, y: 420, w: 600, h: 100, title: 'Tissue inflamed: joints, skin, kidneys, lungs, vessels', lines: 1 },
  { id: 'drug', x: 40, y: 560, w: 600, h: 220, title: 'Where my treatment acts', dashed: true }
], [['trig', 'tol'], ['tol', 't'], ['tol', 'b'], ['tol', 'cy'], ['t', 'tis', { from: [135, 380], to: [135, 420] }], ['b', 'tis'], ['cy', 'tis', { from: [545, 380], to: [545, 420] }]]);
export function connective() {
  let s = '';
  const items = [[60, 'Bone', 'hard, mineral'], [220, 'Cartilage', 'smooth, cushioning'], [380, 'Tendon / ligament', 'strong collagen cords'], [540, 'Skin and vessels', 'flexible collagen, elastin']];
  for (const [x, t, n] of items) { s += R(x - 50, 40, 160, 150, { rx: 10, sw: 1.6 }) + T(x + 30, 66, esc(t), { size: 13, weight: 700 }) + T(x + 30, 84, esc(n), { size: 11, fill: MID, italic: true }); }
  s += E(90, 140, 40, 26, { sw: 1.8 }) + E(90, 140, 22, 12, { sw: 1, dash: '3 3' });
  s += P('M210 150 C230 120 270 120 290 150', { sw: 6, stroke: LIGHT }) + P('M210 160 C230 130 270 130 290 160', { sw: 1.6 });
  for (let i = 0; i < 5; i++) s += P(`M${380} ${110 + i * 9} C${400} ${104 + i * 9} ${430} ${116 + i * 9} ${460} ${110 + i * 9}`, { sw: 1.6 });
  s += P('M530 120 C550 100 570 160 590 130 C610 100 620 150 640 140', { sw: 1.6 }) + P('M530 150 C550 130 570 180 590 160 C610 130 620 180 640 170', { sw: 1.2, stroke: MID });
  s += table(40, 230, [190, 220, 190], 36, 7, ['Condition', 'Tissues affected', 'My notes'], [[0, 0, 'Lupus (SLE)'], [1, 0, 'Scleroderma'], [2, 0, 'Sjögren syndrome'], [3, 0, 'Myositis'], [4, 0, 'Vasculitis'], [5, 0, 'Ehlers-Danlos / Marfan'], [6, 0, 'Other']]);
  s += noteBox(40, 540, 600, 200, 'Questions for my rheumatology visit', 5);
  return { w: 680, h: 760, body: s, labels: [] };
}
export const skeletal = () => ({ w: 680, h: 880, body: outline({ sw: 1 }) + skeleton(), labels: [['Skull', 340, 50], ['Collarbone (clavicle)', 290, 190], ['Breastbone (sternum)', 340, 230, 'R'], ['Ribs', 290, 250], ['Spine (vertebrae)', 340, 400, 'R'], ['Upper arm (humerus)', 244, 270], ['Forearm (radius, ulna)', 222, 400], ['Pelvis (hip bone)', 290, 460], ['Thigh bone (femur)', 300, 570], ['Kneecap (patella)', 380, 650], ['Shin (tibia)', 384, 730], ['Hand bones', 466, 500]] });
export function muscles() {
  let s = outline();
  const M = (d) => A(d, { sw: 1.4 });
  s += M('M322 170 C300 178 270 186 256 200 C280 210 310 208 334 200 Z') + M('M358 170 C380 178 410 186 424 200 C400 210 370 208 346 200 Z');
  s += M('M262 198 C246 206 236 230 240 254 C252 240 262 220 266 204 Z') + M('M418 198 C434 206 444 230 440 254 C428 240 418 220 414 204 Z');
  s += M('M282 206 C300 200 330 204 336 214 L336 260 C320 268 296 266 282 254 C276 238 276 220 282 206 Z') + M('M398 206 C380 200 350 204 344 214 L344 260 C360 268 384 266 398 254 C404 238 404 220 398 206 Z');
  s += M('M240 260 C232 286 230 310 236 330 C246 314 252 290 250 266 Z') + M('M440 260 C448 286 450 310 444 330 C434 314 428 290 430 266 Z');
  s += M('M312 270 L336 270 L336 400 L314 400 C308 360 308 310 312 270 Z') + M('M368 270 L344 270 L344 400 L366 400 C372 360 372 310 368 270 Z');
  for (const y of [300, 330, 360]) s += Ln(312, y, 368, y, { sw: 1, stroke: MID });
  s += M('M262 500 C262 540 268 600 290 636 C306 600 314 540 312 500 Z') + M('M418 500 C418 540 412 600 390 636 C374 600 366 540 368 500 Z');
  s += M('M266 668 C262 700 266 740 280 770 C292 740 296 700 290 668 Z') + M('M414 668 C418 700 414 740 400 770 C388 740 384 700 390 668 Z');
  return { w: 680, h: 880, body: s, labels: [['Trapezius', 300, 184], ['Deltoid (shoulder)', 248, 226], ['Pectoralis (chest)', 306, 236], ['Biceps (upper arm)', 242, 300], ['Abdominal muscles (core)', 340, 330, 'R'], ['Quadriceps (front of thigh)', 290, 570], ['Calf / shin muscles', 278, 720], ['Hip flexors and glutes', 410, 480]] };
}
export function spine() {
  let s = '';
  const seg = [[60, 7, 'C'], [190, 12, 'T'], [470, 5, 'L']];
  let y = 40; const pts = {};
  const xs = t => 340 + 30 * Math.sin((t - 40) / 700 * Math.PI * 2.1);
  for (let i = 0; i < 24; i++) {
    const h = i < 7 ? 18 : i < 19 ? 22 : 28, w = i < 7 ? 38 : i < 19 ? 46 : 58, x = xs(y);
    s += R(x - w / 2, y, w, h, { rx: 4, sw: 1.6 }) + P(`M${x + w / 2} ${y + h / 2} L${x + w / 2 + 34} ${y + h / 2 + 10}`, { sw: 5, stroke: INK }) + P(`M${x + w / 2} ${y + h / 2} L${x + w / 2 + 34} ${y + h / 2 + 10}`, { sw: 2.6, stroke: '#fff' });
    if (i === 3) pts.c = [x, y + h / 2]; if (i === 12) pts.t = [x, y + h / 2]; if (i === 21) pts.l = [x, y + h / 2];
    if (i === 19) pts.disc = [x, y + h + 3];
    y += h + 6; if (i < 23) s += R(x - w / 2 + 3, y - 5, w - 6, 4, { rx: 2, sw: 1, fill: '#e2e2e2' });
  }
  s += A(`M${xs(y) - 30} ${y + 4} C${xs(y) - 40} ${y + 60} ${xs(y) - 10} ${y + 110} ${xs(y) + 20} ${y + 130} C${xs(y) + 40} ${y + 90} ${xs(y) + 30} ${y + 40} ${xs(y) + 30} ${y + 4} Z`, { sw: 1.8 });
  s += P(`M${xs(60) + 28} 50 L${xs(400) + 34} 400`, { sw: 1, dash: '4 4', stroke: MID });
  return { w: 680, h: Math.round(y + 160), body: s, labels: [['Cervical spine (neck, C1–C7)', ...pts.c], ['Thoracic spine (mid-back, T1–T12)', ...pts.t], ['Lumbar spine (low back, L1–L5)', ...pts.l], ['Disc (cushion)', ...pts.disc], ['Sacrum and tailbone', xs(y), y + 60], ['Spinous process', pts.t[0] + 50, pts.t[1] + 10, 'R'], ['Spinal canal (nerves)', pts.l[0] + 30, pts.l[1], 'R']] };
}
export function osteoporosis() {
  const bone2 = (x, holes) => { let s = R(x, 60, 150, 260, { rx: 30, sw: 2.2 }) + R(x + 16, 76, 118, 228, { rx: 20, sw: 1, stroke: MID });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { const cx = x + 36 + i * 17, cy = 100 + j * 30; s += holes ? E(cx, cy, 6 + ((i * 7 + j * 3) % 5), 9 + ((i + j) % 4) * 2, { sw: 1.2 }) : E(cx, cy, 3, 5, { sw: 1 }); } return s; };
  let s = panel(225, 40, 'Healthy bone') + panel(455, 40, 'Osteoporosis') + bone2(150, false) + bone2(380, true);
  return { w: 680, h: 340, body: s, labels: [['Outer shell (cortex)', 150, 200], ['Dense inner mesh', 190, 160], ['Thin, porous inner mesh', 488, 160], ['Thinner shell', 530, 200]] };
}
export function fracture() {
  let s = '';
  const st = [['1. Bleeding and clot', 'days'], ['2. Soft callus', '2–3 weeks'], ['3. Hard callus', '6–12 weeks'], ['4. Remodelling', 'months–years']];
  st.forEach(([t, d], i) => {
    const x = 20 + i * 165;
    s += T(x + 75, 30, esc(t), { size: 13, weight: 700 }) + T(x + 75, 48, esc(d), { size: 11, fill: MID, italic: true });
    s += R(x + 50, 70, 50, 140, { rx: 10, sw: 2 }) + R(x + 50, 230, 50, 140, { rx: 10, sw: 2 });
    if (i === 0) s += E(x + 75, 220, 46, 22, { sw: 1.4, dash: '3 3' });
    if (i === 1) s += E(x + 75, 220, 44, 26, { sw: 1.6 }) + P(`M${x + 40} 220 l70 0`, { sw: 1, stroke: MID, dash: '3 3' });
    if (i === 2) s += E(x + 75, 220, 38, 22, { sw: 2.4 });
    if (i === 3) s = s + R(x + 50, 200, 50, 40, { rx: 0, sw: 0, stroke: '#fff' }) + Ln(x + 50, 196, x + 50, 244, { sw: 2 }) + Ln(x + 100, 196, x + 100, 244, { sw: 2 });
    if (i < 3) s += P(`M${x + 50} 214 l12 -6 l12 8 l12 -8 l14 6`, { sw: 1.6 });
  });
  return { w: 680, h: 400, body: s, labels: [] };
}

// ======================= DERMATOLOGY =======================
export const skin = () => fromAtlas('derm', 'normal-skin');
export const skinLayers = () => fromAtlas('derm', 'normal-skin', { keepLabels: ['epi', 'derm', 'fat', 'fascia', 'mus'], relabel: { Epidermis: 'Epidermis (outer layer)', Dermis: 'Dermis (strength, vessels, nerves)', 'Subcutaneous fat': 'Subcutaneous fat (padding)' } });
export function pressureStages() {
  let s = '', labels = [];
  ['pi-1', 'pi-2', 'pi-3', 'pi-4'].forEach((id, i) => {
    const v = fromAtlas('derm', id, { keepLabels: [] }), x = (i % 2) * 340, y = Math.floor(i / 2) * 300;
    s += g(x + 10, y + 30, 0.47, v.body) + T(x + 170, y + 22, 'Stage ' + (i + 1), { size: 14, weight: 700 }) ;
  });
  return { w: 680, h: 600, body: s, labels };
}
export function abcde() {
  let s = '';
  const rows = [['A', 'Asymmetry', 'one half unlike the other'], ['B', 'Border', 'ragged, notched or blurred edge'], ['C', 'Colour', 'several shades or uneven colour'], ['D', 'Diameter', 'larger than 6 mm (pencil eraser)'], ['E', 'Evolving', 'changing size, shape or colour; bleeding']];
  rows.forEach(([L, t, n], i) => {
    const y = 30 + i * 120;
    s += C(60, y + 46, 28, { sw: 2.2 }) + T(60, y + 54, L, { size: 24, weight: 700 }) + T(110, y + 40, t, { size: 16, weight: 700, anchor: 'start' }) + T(110, y + 60, esc(n), { size: 12, fill: MID, anchor: 'start' });
    s += C(400, y + 46, 30, { sw: 1.8 }) + T(400, y + 96, 'common mole', { size: 10, fill: MID });
    const w = { A: 'M520 56 C560 40 580 60 570 80 C590 110 540 120 520 100 C500 90 500 70 520 56 Z', B: 'M500 70 l14 -16 l10 10 l14 -12 l12 18 l14 6 l-8 18 l10 16 l-18 8 l-10 14 l-14 -10 l-18 4 l-4 -18 l-12 -12 Z', C: 'M510 50 C550 40 580 60 576 86 C572 112 540 118 516 106 C496 94 494 62 510 50 Z', D: 'M490 76 C490 40 590 40 590 76 C590 112 490 112 490 76 Z', E: 'M520 56 C560 40 580 60 570 80 C590 110 540 120 520 100 C500 90 500 70 520 56 Z' }[L];
    s += `<g transform="translate(0 ${y - 30})">` + A(w, { sw: 1.8 }) + (L === 'C' ? E(530, 76, 12, 10, { sw: 1, fill: '#bbb' }) + E(556, 90, 9, 8, { sw: 1, fill: '#666' }) : '') + (L === 'E' ? P('M600 70 l20 0 m-6 -6 l6 6 l-6 6', { sw: 1.6 }) + E(650 - 10, 76, 16, 22, { sw: 1.6, dash: '3 3' }) : '') + '</g>';
    s += T(540, y + 104, 'warning sign', { size: 10, fill: MID }) + Ln(20, y + 108, 660, y + 108, { sw: 0.6, stroke: LIGHT });
  });
  return { w: 680, h: 630, body: s, labels: [] };
}

// ======================= GERIATRICS =======================
export const frailty = () => flow([
  { id: 'age', x: 40, y: 30, w: 600, h: 80, title: 'Ageing + chronic illness + inactivity', lines: 1 },
  { id: 'mus', x: 40, y: 150, w: 190, h: 110, title: 'Muscle loss (sarcopenia)' },
  { id: 'nut', x: 245, y: 150, w: 190, h: 110, title: 'Poor appetite, weight loss' },
  { id: 'energy', x: 450, y: 150, w: 190, h: 110, title: 'Low energy, slow walking' },
  { id: 'frail', x: 160, y: 300, w: 360, h: 80, title: 'Frailty: less reserve to handle stress', bold: true, lines: 1 },
  { id: 'out', x: 40, y: 420, w: 600, h: 100, title: 'Risks: falls, hospital stays, delirium, losing independence', lines: 1 },
  { id: 'act', x: 40, y: 560, w: 600, h: 230, title: 'What helps: strength exercise, protein, review medicines, social contact, treat illness early' }
], [['age', 'mus'], ['age', 'nut'], ['age', 'energy'], ['mus', 'frail'], ['nut', 'frail'], ['energy', 'frail'], ['frail', 'out'], ['out', 'mus', { dash: '5 4', from: [40, 470], to: [40, 205], via: [12, 340] }]]);
export const falls = () => flow([
  { id: 'in', x: 40, y: 30, w: 190, h: 150, title: 'Inner causes', note: 'weak legs, balance, vision, dizziness, feet, memory' },
  { id: 'med', x: 245, y: 30, w: 190, h: 150, title: 'Medicines', note: 'sleep pills, BP pills, many medicines' },
  { id: 'env', x: 450, y: 30, w: 190, h: 150, title: 'Home', note: 'rugs, stairs, lighting, bathroom' },
  { id: 'fall', x: 200, y: 230, w: 280, h: 80, title: 'Fall', bold: true, lines: 0 },
  { id: 'inj', x: 40, y: 360, w: 290, h: 110, title: 'Injury: fracture, head injury' },
  { id: 'fear', x: 350, y: 360, w: 290, h: 110, title: 'Fear of falling → less activity → weaker' }
], [['in', 'fall'], ['med', 'fall'], ['env', 'fall'], ['fall', 'inj'], ['fall', 'fear'], ['fear', 'in', { dash: '5 4', from: [640, 415], to: [230, 105], via: [660, 200] }]], { extra: R(40, 510, 600, 280, { rx: 10, sw: 1.4 }) + T(60, 536, 'My fall-prevention checklist', { size: 13, weight: 600, anchor: 'start' }) +
  ['Strength and balance exercise', 'Medicine review', 'Eye check, good glasses', 'Grab bars, night lights, remove rugs', 'Proper shoes, foot care', 'Vitamin D / bone health', 'Medical alert device'].map((w, i) => box(60, 554 + i * 32, 16) + T(86, 567 + i * 32, esc(w), { size: 13, anchor: 'start' })).join('') });
export function polypharmacy() {
  let s = C(340, 300, 70, { sw: 2.4 }) + T(340, 296, 'Me', { size: 16, weight: 700 }) + T(340, 316, '___ medicines', { size: 12, fill: MID }) + T(20, 30, 'More medicines? Continue on the back.', { size: 11, fill: MID, italic: true, anchor: 'start' });
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 - Math.PI / 2, x = 340 + Math.cos(a) * 230, y = 300 + Math.sin(a) * 230;
    s += Ln(340 + Math.cos(a) * 70, 300 + Math.sin(a) * 70, x - Math.cos(a) * 88 * Math.abs(Math.cos(a)), y - Math.sin(a) * 40, { sw: 1.4 });
    s += R(x - 88, y - 40, 176, 80, { rx: 10, sw: 1.6 }) + T(x - 76, y - 18, 'Medicine:', { size: 11, anchor: 'start', fill: MID }) + blank(x - 76, y - 2, 152) + T(x - 76, y + 16, 'For:', { size: 11, anchor: 'start', fill: MID }) + blank(x - 48, y + 20, 124);
  }
  s += R(40, 590, 600, 200, { rx: 10, sw: 1.4 }) + T(60, 616, 'Questions: Do I still need it? Do any interact? Side effects? Can a dose be lower?', { size: 12, weight: 600, anchor: 'start' }) + rules(60, 650, 560, 5, 26);
  return { w: 680, h: 810, body: s, labels: [] };
}
export function functional() {
  const adl = ['Bathing', 'Dressing', 'Eating', 'Toileting', 'Moving bed to chair', 'Continence'];
  const iadl = ['Using the phone', 'Shopping', 'Cooking', 'Housework', 'Transport / driving', 'Medicines', 'Money'];
  const head = ['Activity', 'Independent', 'Needs help', 'Dependent', 'Notes'], cols = [190, 90, 90, 90, 160];
  let s = T(40, 24, 'Basic activities (ADLs)', { size: 14, weight: 700, anchor: 'start' }) + table(40, 36, cols, 30, adl.length, head, adl.map((a, i) => [i, 0, a]));
  s += T(40, 290, 'Instrumental activities (IADLs)', { size: 14, weight: 700, anchor: 'start' }) + table(40, 302, cols, 30, iadl.length, head, iadl.map((a, i) => [i, 0, a]));
  s += noteBox(40, 560, 600, 220, 'Mobility aids, home support, goals', 5);
  return { w: 680, h: 800, body: s, labels: [], noNotes: true };
}

// ======================= GENERAL INTERNAL MEDICINE =======================
export const generalAnatomy = () => ({ w: 680, h: 880, body: outline() + organsAll(), labels: [['Brain', 340, 74], ['Thyroid', 340, 156, 'R'], ['Windpipe (trachea)', 340, 186, 'L'], ['Right lung', 290, 270], ['Left lung', 400, 280], ['Heart', 362, 270], ['Liver', 300, 350], ['Stomach', 384, 352], ['Spleen', 404, 338], ['Kidneys (behind)', 300, 384], ['Intestines', 340, 424, 'R'], ['Bladder', 340, 474]] });
export function organSystems() {
  const sys = [['Nervous', ORG.brain(), 340, 74], ['Respiratory', ORG.lungR() + ORG.lungL() + ORG.trachea(), 340, 260], ['Cardiovascular', ORG.heart(), 362, 270], ['Digestive', ORG.liver() + ORG.stomach() + ORG.intestine(), 340, 390], ['Urinary', ORG.kidneys() + ORG.bladder(), 340, 430], ['Endocrine', ORG.thyroid(), 340, 156]];
  let s = '';
  const cell = (i, inner, cx, cy) => { const x = (i % 3) * 220 + 10, y = Math.floor(i / 3) * 340 + 10; return `<g transform="translate(${x + 100 - 340 * 0.3} ${y + 8}) scale(0.3)">${outline({ sw: 1.6 })}${inner}</g>`; };
  sys.forEach(([t, inner, cx, cy], i) => { const x = (i % 3) * 220 + 10, y = Math.floor(i / 3) * 340 + 10; s += R(x, y, 200, 320, { rx: 12, sw: 1.4 }) + cell(i, inner, cx, cy) + T(x + 100, y + 296, esc(t), { size: 14, weight: 700 }) ; });
  return { w: 680, h: 690, body: s, labels: [] };
}
export function timeline() {
  let s = Ln(60, 80, 620, 80, { sw: 2.4 });
  for (let i = 0; i < 7; i++) { const x = 60 + i * 93.3; s += C(x, 80, 8, { sw: 2 }) + T(x, 54, 'Day ' + (i + 1), { size: 12, weight: 600 }) + blank(x - 40, 112, 80) + T(x, 128, 'date', { size: 9, fill: LIGHT }); }
  s += table(40, 160, [120, 160, 160, 160], 44, 7, ['', 'What happened', 'Tests / procedures', 'Medicines changed'], [[0, 0, 'Arrival'], [1, 0, 'Day 2'], [2, 0, 'Day 3'], [3, 0, 'Day 4'], [4, 0, 'Day 5'], [5, 0, 'Discharge plan'], [6, 0, 'Follow-up']]);
  s += R(40, 540, 600, 250, { rx: 10, sw: 1.4 }) + T(60, 566, 'Going home', { size: 13, weight: 600, anchor: 'start' });
  ['New medicines explained', 'Follow-up appointment booked', 'Tests still pending', 'Warning signs to return', 'Who to call with questions'].forEach((w, i) => { s += box(60, 584 + i * 38, 16) + T(86, 597 + i * 38, esc(w), { size: 13, anchor: 'start' }) + blank(320, 598 + i * 38, 300); });
  return { w: 680, h: 810, body: s, labels: [], noNotes: true };
}
export function symptomMap() {
  let s = A(body(-150, 40, 0.82), { sw: 2, fill: 'none' }) + A(body(130, 40, 0.82), { sw: 2, fill: 'none' });
  s += T(129, 30, 'Front', { size: 14, weight: 700 }) + T(409, 30, 'Back', { size: 14, weight: 700 });
  return { w: 680, h: 780, body: s, labels: [] };
}
export function medSchedule() {
  const cols = [150, 90, 70, 70, 70, 70, 100];
  let s = table(20, 20, cols, 44, 12, ['Medicine and dose', 'What it is for', 'Morning', 'Midday', 'Evening', 'Bedtime', 'Notes']);
  s += R(20, 620, 620, 170, { rx: 10, sw: 1.4 }) + T(40, 646, 'Allergies, pharmacy phone, who to call', { size: 13, weight: 600, anchor: 'start' }) + rules(40, 680, 580, 4, 26);
  return { w: 680, h: 810, body: s, labels: [], noNotes: true };
}
export const mechanismBlank = () => flow([
  { id: 'cause', x: 40, y: 30, w: 600, h: 100, title: 'Cause or trigger' },
  { id: 'organ', x: 180, y: 170, w: 320, h: 100, title: 'What happens in the organ', bold: true },
  { id: 'a', x: 40, y: 310, w: 290, h: 130, title: 'Effect 1' },
  { id: 'b', x: 350, y: 310, w: 290, h: 130, title: 'Effect 2' },
  { id: 'sym', x: 40, y: 480, w: 600, h: 120, title: 'Symptoms I notice' },
  { id: 'tx', x: 40, y: 640, w: 600, h: 150, title: 'Where treatment acts', dashed: true }
], [['cause', 'organ'], ['organ', 'a'], ['organ', 'b'], ['a', 'sym', { from: [185, 440], to: [185, 480] }], ['b', 'sym', { from: [495, 440], to: [495, 480] }], ['sym', 'tx']]);
export function questions() {
  const q = ['What is my main problem?', 'What do I need to do?', 'Why is it important for me to do this?', 'What tests am I having, and when will I get results?', 'What are my treatment options?', 'What side effects should I watch for?', 'When should I call or come back?'];
  let s = '';
  q.forEach((t, i) => { const y = 20 + i * 108; s += T(40, y + 18, (i + 1) + '. ' + esc(t), { size: 14, weight: 600, anchor: 'start' }) + rules(56, y + 48, 584, 3, 24); });
  return { w: 680, h: 790, body: s, labels: [], noNotes: true };
}

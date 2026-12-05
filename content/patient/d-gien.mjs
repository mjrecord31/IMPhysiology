// Gastroenterology, endocrine, hematology and infectious-disease patient diagrams.
import { fromAtlas, flow, table, P, A, C, E, R, Ln, T, Tm, tube, arrow, carrow, blank, rules, INK, MID, LIGHT, esc } from './lib.mjs';
import { outline, ORG, lymphNodes, lymphDucts } from './body.mjs';

const panel = (x, y, s) => T(x, y, esc(s), { size: 15, weight: 700 });
const noteBox = (x, y, w, h, title, n = 3) => R(x, y, w, h, { rx: 10, sw: 1.4 }) + T(x + 20, y + 26, esc(title), { size: 13, weight: 600, anchor: 'start' }) + rules(x + 20, y + 58, w - 40, n, 26);

// ======================= GASTROENTEROLOGY =======================
export const esophagus = () => fromAtlas('gi', 'normal', { only: ['esophagus', 'stomach'], keepLabels: ['esophagus', 'stomach'],
  add: [['Upper sphincter (throat)', 340, 18], ['Lower sphincter (LES)', 340, 92], ['Diaphragm', 300, 84, 'L']],
  extra: Ln(250, 84, 430, 84, { sw: 1.6, dash: '8 5', stroke: MID }) });
export const stomach = () => fromAtlas('gi', 'normal', { only: ['esophagus', 'stomach', 'duodenalCLoop'], keepLabels: ['esophagus', 'stomach', 'duodenalCLoop'],
  add: [['Fundus', 410, 110], ['Body of stomach', 440, 180], ['Antrum', 380, 240]] });
export const liver = () => fromAtlas('gi', 'normal-portal', { dropLabels: ['kidneyL', 'lrv'], drop: ['kidneyL', 'lrv'] });
export const biliary = () => fromAtlas('gi', 'normal', { only: ['liver', 'cbd', 'papilla', 'duodenalCLoop', 'pancreas'], keepLabels: ['liver', 'cbd', 'papilla', 'duodenalCLoop', 'pancreas'],
  extra: A('M262 146 C286 140 300 160 296 186 C292 206 276 214 266 206 C256 196 252 166 262 146 Z', { sw: 1.8 }) + P('M266 206 C258 210 252 200 248 196', { sw: 2.2 }) + P('M246 128 L230 100 M246 128 L262 102', { sw: 2.2 }),
  add: [['Gallbladder', 280, 176, 'R'], ['Cystic duct', 254, 200], ['Hepatic ducts', 246, 112]] });
export const pancreas = () => fromAtlas('gi', 'normal', { only: ['pancreas', 'duodenalCLoop', 'cbd', 'papilla', 'stomach'], keepLabels: ['pancreas', 'duodenalCLoop', 'papilla', 'cbd'],
  extra: P('M490 286 C440 290 360 292 300 296 C276 296 256 290 240 284', { sw: 1.8, dash: '6 4' }),
  add: [['Pancreatic duct', 380, 292, 'R'], ['Head', 270, 300, 'L'], ['Tail', 480, 284]] });
export const smallBowel = () => fromAtlas('gi', 'normal', { only: ['stomach', 'duodenalCLoop', 'jejunum', 'pancreas'], keepLabels: ['duodenalCLoop', 'jejunum', 'stomach'],
  add: [['Ileum (end of small bowel)', 400, 420]] });
export const colon = () => fromAtlas('gi', 'normal-lower');
export function giBleed() {
  const b = fromAtlas('gi', 'normal', { only: ['esophagus', 'stomach', 'duodenalCLoop', 'jejunum', 'liver', 'pancreas'], keepLabels: [] });
  const lw = fromAtlas('gi', 'normal-lower', { keepLabels: [] });
  let s = `<g transform="translate(70 30) scale(0.8)">${b.body}</g>` + `<g transform="translate(70 440) scale(0.8)">${lw.body}</g>`;
  s += Ln(80, 360, 620, 360, { sw: 1.8, dash: '10 6' }) + T(600, 350, 'Upper GI', { size: 13, weight: 700, anchor: 'end' }) + T(600, 380, 'Lower GI', { size: 13, weight: 700, anchor: 'end' });
  s += T(340, 410, 'Ligament of Treitz (dividing line)', { size: 11, fill: MID, italic: true });
  return { w: 680, h: 800, body: s, labels: [['Esophagus', 342, 50], ['Stomach', 390, 160], ['Duodenum', 230, 230, 'L'], ['Colon', 300, 560, 'R'], ['Rectum', 360, 760]] };
}
export const cirrhosis = () => flow([
  { id: 'cause', x: 40, y: 30, w: 600, h: 90, title: 'What injured my liver', note: 'alcohol, fatty liver, hepatitis B/C, other: ________' },
  { id: 'scar', x: 180, y: 160, w: 320, h: 92, title: 'Scarring (fibrosis → cirrhosis)', bold: true, lines: 1 },
  { id: 'func', x: 40, y: 300, w: 290, h: 150, title: 'Liver works less well', note: 'jaundice, bleeding, confusion (toxins), low protein' },
  { id: 'press', x: 350, y: 300, w: 290, h: 150, title: 'Pressure backs up (portal hypertension)', note: 'fluid in belly, varices, big spleen' },
  { id: 'plan', x: 40, y: 500, w: 600, h: 120, title: 'My plan', note: 'no alcohol, salt limit, medicines, liver cancer and varices screening' },
  { id: 'warn', x: 40, y: 660, w: 600, h: 130, title: 'Call right away if', note: 'vomiting blood, black stool, fever with belly pain, confusion', dashed: true }
], [['cause', 'scar'], ['scar', 'func'], ['scar', 'press']]);
export const portalHtn = () => fromAtlas('gi', 'normal-portal', { drop: ['kidneyL', 'lrv'], dropLabels: ['kidneyL', 'lrv'],
  relabel: { Spleen: 'Spleen (enlarges)', Liver: 'Scarred liver (blocks flow)' },
  extra: P('M470 336 C458 318 482 306 470 288 C458 270 482 258 470 240 C460 224 478 214 470 200', { sw: 3.2 }) + P('M180 444 C220 436 240 452 280 444 C320 436 340 452 380 444 C420 436 440 452 480 444', { sw: 1.6, dash: '6 4' }),
  add: [['Varices (swollen veins)', 470, 260, 'R'], ['Ascites (fluid in belly)', 230, 444, 'L']] });

// ======================= ENDOCRINE =======================
export const thyroid = () => fromAtlas('endo', 'normal-neck', { keepLabels: ['lobeR', 'lobeL', 'isthmus', 'trachea', 'thyCart', 'cricoid', 'carotidL', 'ijR', 'ptSR', 'ptIR', 'rlnR'],
  relabel: { 'Sup. parathyroid': 'Parathyroid glands', 'Inf. parathyroid': 'Parathyroid (lower)', 'Right RLN': 'Voice nerve (RLN)', 'Thyroid cartilage': "Adam's apple (thyroid cartilage)", 'Int. jugular vein': 'Jugular vein' } });
export const pituitary = () => fromAtlas('endo', 'normal-sella');
export const hpAxis = () => flow([
  { id: 'hyp', x: 200, y: 30, w: 280, h: 90, title: 'Hypothalamus (brain)', bold: true, lines: 1 },
  { id: 'pit', x: 200, y: 170, w: 280, h: 90, title: 'Pituitary gland', bold: true, lines: 1 },
  { id: 'thy', x: 20, y: 330, w: 150, h: 120, title: 'Thyroid', note: 'TSH → T4/T3' },
  { id: 'adr', x: 180, y: 330, w: 150, h: 120, title: 'Adrenal', note: 'ACTH → cortisol' },
  { id: 'gon', x: 340, y: 330, w: 150, h: 120, title: 'Ovaries / testes', note: 'LH, FSH' },
  { id: 'oth', x: 500, y: 330, w: 160, h: 120, title: 'Growth, milk, water', note: 'GH, prolactin, ADH' },
  { id: 'fb', x: 40, y: 520, w: 600, h: 120, title: 'Feedback: hormones signal back to slow the brain and pituitary', dashed: true },
  { id: 'me', x: 40, y: 680, w: 600, h: 120, title: 'Which part of my axis is affected?' }
], [['hyp', 'pit', { label: 'releasing hormones' }], ['pit', 'thy'], ['pit', 'adr'], ['pit', 'gon'], ['pit', 'oth']]);
export const adrenal = () => fromAtlas('endo', 'normal-adrenal', { relabel: { 'Right adrenal': 'Right adrenal (cortex + medulla)', 'Left adrenal': 'Left adrenal gland', 'Inf. phrenic vein': 'Phrenic vein', 'R adrenal vein': 'Adrenal vein' } });
export const diabetesWS = () => flow([
  { id: 'food', x: 40, y: 30, w: 280, h: 96, title: 'Food → sugar (glucose) in blood', lines: 1 },
  { id: 'panc', x: 360, y: 30, w: 280, h: 96, title: 'Pancreas makes insulin', lines: 1 },
  { id: 'key', x: 180, y: 170, w: 320, h: 100, title: 'Insulin is the key that lets sugar into cells', bold: true, lines: 1 },
  { id: 't1', x: 40, y: 320, w: 290, h: 130, title: 'Type 1: little or no insulin made' },
  { id: 't2', x: 350, y: 320, w: 290, h: 130, title: 'Type 2: cells resist insulin, pancreas tires' },
  { id: 'harm', x: 40, y: 490, w: 600, h: 100, title: 'High sugar over years harms eyes, kidneys, nerves, heart, feet' }
], [['food', 'key'], ['panc', 'key'], ['key', 't1'], ['key', 't2']], { extra: table(40, 620, [150, 150, 150, 150], 32, 5, ['My numbers', 'Goal', 'Last result', 'Date'], [[0, 0, 'A1c'], [1, 0, 'Fasting sugar'], [2, 0, 'Blood pressure'], [3, 0, 'Kidney (urine albumin)'], [4, 0, 'Eye / foot exam']]) });
export const insulin = () => flow([
  { id: 'eat', x: 40, y: 30, w: 600, h: 80, title: 'After a meal: blood sugar rises', lines: 1 },
  { id: 'beta', x: 40, y: 150, w: 280, h: 110, title: 'Beta cells release insulin', note: 'lowers sugar' },
  { id: 'alpha', x: 360, y: 150, w: 280, h: 110, title: 'Alpha cells release glucagon', note: 'raises sugar when fasting' },
  { id: 'mus', x: 40, y: 310, w: 180, h: 120, title: 'Muscle takes up sugar' },
  { id: 'fat', x: 250, y: 310, w: 180, h: 120, title: 'Fat stores energy' },
  { id: 'liv', x: 460, y: 310, w: 180, h: 120, title: 'Liver stores or releases sugar' },
  { id: 'norm', x: 180, y: 480, w: 320, h: 80, title: 'Blood sugar back to normal', bold: true, lines: 1 },
  { id: 'q', x: 40, y: 610, w: 600, h: 170, title: 'How my medicines help this system' }
], [['eat', 'beta'], ['beta', 'mus'], ['beta', 'fat'], ['beta', 'liv'], ['alpha', 'liv', { dash: '5 4' }], ['mus', 'norm'], ['fat', 'norm'], ['liv', 'norm']]);
export const calcium = () => flow([
  { id: 'low', x: 220, y: 30, w: 240, h: 80, title: 'Blood calcium low', lines: 1 },
  { id: 'pth', x: 220, y: 150, w: 240, h: 90, title: 'Parathyroid glands release PTH', bold: true, lines: 1 },
  { id: 'bone', x: 30, y: 300, w: 190, h: 130, title: 'Bone releases calcium' },
  { id: 'kid', x: 245, y: 300, w: 190, h: 130, title: 'Kidney keeps calcium, activates vitamin D' },
  { id: 'gut', x: 460, y: 300, w: 190, h: 130, title: 'Gut absorbs more (vitamin D)' },
  { id: 'up', x: 200, y: 480, w: 280, h: 90, title: 'Calcium back to normal', note: 'PTH then falls (feedback)', lines: 1 },
  { id: 'me', x: 40, y: 610, w: 600, h: 170, title: 'My calcium, vitamin D, PTH and kidney results' }
], [['low', 'pth'], ['pth', 'bone'], ['pth', 'kid'], ['bone', 'up'], ['kid', 'up'], ['gut', 'up']]);
export const thyroidReg = () => flow([
  { id: 'hyp', x: 200, y: 30, w: 280, h: 80, title: 'Hypothalamus: TRH', lines: 1 },
  { id: 'pit', x: 200, y: 150, w: 280, h: 80, title: 'Pituitary: TSH', bold: true, lines: 1 },
  { id: 'thy', x: 200, y: 270, w: 280, h: 80, title: 'Thyroid: T4 and T3', bold: true, lines: 1 },
  { id: 'body', x: 200, y: 390, w: 280, h: 90, title: 'Body: energy, heart rate, temperature', lines: 1 },
  { id: 'hypo', x: 40, y: 530, w: 290, h: 130, title: 'Underactive (hypothyroid)', note: 'TSH high, T4 low' },
  { id: 'hyper', x: 350, y: 530, w: 290, h: 130, title: 'Overactive (hyperthyroid)', note: 'TSH low, T4 high' },
  { id: 'me', x: 40, y: 690, w: 600, h: 110, title: 'My TSH ____  Free T4 ____  Dose ____' }
], [['hyp', 'pit'], ['pit', 'thy'], ['thy', 'body'], ['thy', 'pit', { dash: '5 4', from: [480, 300], to: [480, 190], via: [600, 245], label: 'feedback' }], ['thy', 'hyp', { dash: '5 4', from: [200, 300], to: [200, 70], via: [60, 185] }]]);

// ======================= HEMATOLOGY =======================
export function marrow() {
  let s = A('M80 160 C60 120 100 80 140 100 C180 90 200 140 240 150 L460 150 C500 140 520 90 560 100 C600 80 640 120 610 160 C640 200 600 250 560 230 C520 240 500 200 460 210 L240 210 C200 200 180 240 140 230 C100 250 60 200 80 160 Z', { sw: 2.2 });
  s += P('M150 168 C200 168 220 176 260 176 L440 176 C480 176 500 168 540 168', { sw: 1.4, dash: '4 4', stroke: MID });
  for (let x = 120; x < 580; x += 26) s += P(`M${x} ${130 + (x % 3) * 6} l10 12 l10 -12`, { sw: 1, stroke: LIGHT });
  // magnified marrow
  s += R(120, 270, 440, 300, { rx: 14, sw: 1.4, dash: '6 4' }) + Ln(340, 214, 340, 270, { sw: 1, dash: '4 3' });
  const cells = [[200, 340, 18], [260, 320, 14], [320, 350, 16], [400, 330, 22], [470, 360, 14], [220, 430, 14], [300, 440, 26], [380, 430, 14], [450, 450, 18], [520, 420, 12], [260, 510, 16], [360, 510, 12], [440, 520, 16]];
  for (const [x, y, r] of cells) s += C(x, y, r, { sw: 1.4 }) + C(x + r * 0.2, y - r * 0.1, r * 0.4, { sw: 1, fill: '#e8e8e8' });
  s += E(300, 440, 26, 22, { sw: 2 }) + E(170, 500, 22, 12, { sw: 1.6, dash: '3 3' }) + P('M140 300 C200 290 240 300 300 296 C360 290 420 300 540 292', { sw: 5 }) + P('M140 300 C200 290 240 300 300 296 C360 290 420 300 540 292', { sw: 2.6, stroke: '#fff' });
  return { w: 680, h: 600, body: s, labels: [['Hard outer bone (cortex)', 140, 100], ['Marrow cavity', 340, 176, 'R'], ['Spongy bone', 120, 136], ['Stem cells', 260, 320], ['Developing blood cells', 400, 330], ['Megakaryocyte (makes platelets)', 300, 440], ['Fat cell', 170, 500], ['Blood vessel (sinusoid)', 480, 296]] };
}
export const hematopoiesis = () => flow([
  { id: 'stem', x: 220, y: 30, w: 240, h: 76, title: 'Blood stem cell (marrow)', bold: true, lines: 1 },
  { id: 'my', x: 60, y: 160, w: 250, h: 76, title: 'Myeloid line', lines: 1 },
  { id: 'ly', x: 370, y: 160, w: 250, h: 76, title: 'Lymphoid line', lines: 1 },
  { id: 'rbc', x: 20, y: 300, w: 140, h: 120, title: 'Red cells', note: 'carry oxygen' },
  { id: 'plt', x: 170, y: 300, w: 140, h: 120, title: 'Platelets', note: 'stop bleeding' },
  { id: 'gran', x: 20, y: 450, w: 290, h: 110, title: 'Neutrophils, monocytes, eosinophils, basophils', note: 'fight infection' },
  { id: 'b', x: 370, y: 300, w: 120, h: 120, title: 'B cells', note: 'antibodies' },
  { id: 't', x: 500, y: 300, w: 120, h: 120, title: 'T cells', note: 'direct defence' },
  { id: 'nk', x: 370, y: 450, w: 250, h: 110, title: 'NK cells', note: 'destroy infected cells' },
  { id: 'me', x: 40, y: 610, w: 600, h: 180, title: 'My blood counts: Hgb ____  WBC ____  Platelets ____', note: 'Which line is affected in my condition?' }
], [['stem', 'my'], ['stem', 'ly'], ['my', 'rbc'], ['my', 'plt'], ['my', 'gran', { from: [185, 236], to: [165, 450], via: [330, 340] }], ['ly', 'b'], ['ly', 't'], ['ly', 'nk', { from: [495, 236], to: [495, 450], via: [645, 340] }]]);
export const clotting = () => flow([
  { id: 'inj', x: 200, y: 20, w: 280, h: 70, title: 'Blood vessel injury', bold: true, lines: 0 },
  { id: 'plt', x: 200, y: 120, w: 280, h: 86, title: 'Platelets stick and clump (platelet plug)', lines: 1 },
  { id: 'tf', x: 40, y: 250, w: 270, h: 96, title: 'Tissue factor pathway (extrinsic)', note: 'factor VII · PT/INR', lines: 1 },
  { id: 'con', x: 370, y: 250, w: 270, h: 96, title: 'Contact pathway (intrinsic)', note: 'XII, XI, IX, VIII · PTT', lines: 1 },
  { id: 'com', x: 180, y: 390, w: 320, h: 86, title: 'Common pathway: X → V → thrombin (II)', bold: true, lines: 1 },
  { id: 'fib', x: 180, y: 510, w: 320, h: 86, title: 'Fibrinogen → fibrin mesh (stable clot)', lines: 1 },
  { id: 'lys', x: 40, y: 630, w: 290, h: 160, title: 'Clot breakdown (fibrinolysis)', note: 'plasmin, D-dimer' },
  { id: 'drug', x: 350, y: 630, w: 290, h: 160, title: 'Where my blood thinner acts', dashed: true }
], [['inj', 'plt'], ['plt', 'tf'], ['plt', 'con'], ['tf', 'com'], ['con', 'com'], ['com', 'fib'], ['fib', 'lys']]);
export const anemia = () => flow([
  { id: 'low', x: 200, y: 20, w: 280, h: 80, title: 'Hemoglobin is low', note: 'my Hgb: ____', lines: 0, bold: true },
  { id: 'mcv', x: 200, y: 140, w: 280, h: 80, title: 'Cell size (MCV): ____', lines: 0 },
  { id: 'sm', x: 20, y: 270, w: 200, h: 170, title: 'Small cells', note: 'iron deficiency, thalassemia, chronic disease' },
  { id: 'nl', x: 240, y: 270, w: 200, h: 170, title: 'Normal size', note: 'blood loss, kidney disease, marrow, hemolysis' },
  { id: 'lg', x: 460, y: 270, w: 200, h: 170, title: 'Large cells', note: 'B12, folate, liver, thyroid, alcohol, medicines' },
  { id: 'retic', x: 40, y: 480, w: 600, h: 100, title: 'Is the marrow responding? Reticulocytes: ____', lines: 1 }
], [['low', 'mcv'], ['mcv', 'sm'], ['mcv', 'nl'], ['mcv', 'lg']], { extra: table(40, 610, [200, 130, 130, 140], 30, 6, ['Test', 'Result', 'Normal', 'Date'], [[0, 0, 'Ferritin'], [1, 0, 'Iron saturation'], [2, 0, 'B12 / folate'], [3, 0, 'Reticulocytes'], [4, 0, 'Creatinine'], [5, 0, 'Other']]) });
export const iron = () => flow([
  { id: 'diet', x: 40, y: 30, w: 280, h: 90, title: 'Iron from food', note: 'meat, beans, greens', lines: 1 },
  { id: 'gut', x: 360, y: 30, w: 280, h: 90, title: 'Absorbed in duodenum', note: 'helped by vitamin C; blocked by hepcidin', lines: 1 },
  { id: 'tf', x: 200, y: 170, w: 280, h: 86, title: 'Carried in blood by transferrin', bold: true, lines: 1 },
  { id: 'mar', x: 40, y: 310, w: 280, h: 100, title: 'Bone marrow: makes hemoglobin' },
  { id: 'store', x: 360, y: 310, w: 280, h: 100, title: 'Stored in liver (ferritin)' },
  { id: 'rbc', x: 40, y: 450, w: 280, h: 100, title: 'Old red cells recycled by spleen' },
  { id: 'loss', x: 360, y: 450, w: 280, h: 100, title: 'Iron lost: bleeding, periods', dashed: true },
  { id: 'me', x: 40, y: 600, w: 600, h: 190, title: 'My iron plan (pills, IV iron, finding the cause)' }
], [['diet', 'gut'], ['gut', 'tf'], ['tf', 'mar'], ['tf', 'store'], ['mar', 'rbc'], ['rbc', 'tf', { dash: '5 4', from: [320, 470], to: [340, 256], via: [340, 380] }]]);
export function hemoglobin() {
  let s = E(200, 200, 120, 60, { sw: 2.2 }) + E(200, 200, 60, 24, { sw: 1.4, dash: '4 3' }) + T(200, 300, 'Red blood cell (side and top view)', { size: 12, fill: MID });
  s += E(200, 380, 120, 20, { sw: 2 }) + P('M100 380 C140 366 260 366 300 380', { sw: 1.2, stroke: MID });
  const sub = [[400, 150], [490, 150], [400, 240], [490, 240]];
  for (const [x, y] of sub) s += C(x, y, 46, { sw: 2 }) + `<path d="M${x - 12} ${y - 8} l12 -8 l12 8 l0 14 l-12 8 l-12 -8 Z" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + C(x, y + 3, 4, { fill: INK, sw: 1 });
  s += T(445, 320, 'Hemoglobin: 4 chains, each with heme + iron', { size: 12, fill: MID });
  return { w: 680, h: 410, body: s, labels: [['Cell membrane', 120, 175], ['Central dip (biconcave)', 200, 200], ['Alpha chain', 490, 120, 'R'], ['Beta chain', 530, 160, 'R'], ['Heme group', 490, 236, 'R'], ['Iron atom', 490, 243, 'R']] };
}

// ======================= INFECTIOUS DISEASE =======================
export const immune = () => ({ w: 680, h: 880, body: outline() + ORG.thyroid() + ORG.spleen() + lymphNodes() + lymphDucts() +
  A('M334 196 C324 190 322 210 330 220 C336 226 344 226 350 220 C358 210 356 190 346 196 Z', { sw: 1.4 }) + C(334, 116, 6, { sw: 1.4 }) + C(346, 116, 6, { sw: 1.4 }) +
  P('M300 500 L300 640', { sw: 4, stroke: LIGHT }) + E(340, 420, 34, 22, { sw: 1.2, dash: '4 3' }),
  labels: [['Tonsils and adenoids', 334, 116], ['Lymph nodes (neck)', 312, 160], ['Thymus', 340, 208, 'R'], ['Armpit lymph nodes', 262, 240], ['Spleen', 404, 338], ['Gut lymph tissue (Peyer patches)', 340, 420, 'R'], ['Groin lymph nodes', 302, 508], ['Bone marrow (makes immune cells)', 300, 580], ['Lymph vessels', 228, 340]] });
export const lymphatic = () => fromAtlas('heme', 'node-regions', { relabel: { 'Waldeyer ring': 'Tonsils (Waldeyer ring)', 'Mediastinal / hilar': 'Chest (mediastinal)', 'Para-aortic': 'Belly (para-aortic)' } });
export const inflammation = () => flow([
  { id: 'trig', x: 40, y: 30, w: 600, h: 80, title: 'Trigger: germ, injury, or immune mistake', lines: 1 },
  { id: 'alarm', x: 180, y: 150, w: 320, h: 86, title: 'Alarm signals released (cytokines)', bold: true, lines: 1 },
  { id: 'v', x: 40, y: 280, w: 190, h: 120, title: 'Vessels widen and leak' },
  { id: 'c', x: 245, y: 280, w: 190, h: 120, title: 'White cells rush in' },
  { id: 'r', x: 450, y: 280, w: 190, h: 120, title: 'Fever and tiredness' },
  { id: 'signs', x: 40, y: 440, w: 600, h: 100, title: 'Redness · warmth · swelling · pain · loss of function', lines: 1 },
  { id: 'heal', x: 40, y: 580, w: 290, h: 200, title: 'Healing: inflammation settles' },
  { id: 'chr', x: 350, y: 580, w: 290, h: 200, title: 'Chronic: keeps going and damages tissue', dashed: true }
], [['trig', 'alarm'], ['alarm', 'v'], ['alarm', 'c'], ['alarm', 'r'], ['v', 'signs', { from: [135, 400], to: [135, 440] }], ['c', 'signs'], ['r', 'signs', { from: [545, 400], to: [545, 440] }], ['signs', 'heal', { from: [185, 540], to: [185, 580] }], ['signs', 'chr', { from: [495, 540], to: [495, 580] }]]);
export const sepsis = () => flow([
  { id: 'inf', x: 40, y: 30, w: 600, h: 86, title: 'Infection', note: 'lung, urine, skin, belly, blood, other: ________', lines: 0 },
  { id: 'over', x: 160, y: 160, w: 360, h: 90, title: 'Body overreacts to the infection', bold: true, lines: 1 },
  { id: 'v', x: 40, y: 300, w: 290, h: 120, title: 'Vessels leak and relax: low blood pressure' },
  { id: 'o', x: 350, y: 300, w: 290, h: 120, title: 'Organs get less oxygen' },
  { id: 'org', x: 40, y: 460, w: 600, h: 120, title: 'Organs affected: kidneys, lungs, brain (confusion), liver, clotting' },
  { id: 'tx', x: 40, y: 620, w: 600, h: 170, title: 'Treatment: antibiotics fast, IV fluids, find and control the source, support organs' }
], [['inf', 'over'], ['over', 'v'], ['over', 'o'], ['v', 'org', { from: [185, 420], to: [185, 460] }], ['o', 'org', { from: [495, 420], to: [495, 460] }], ['org', 'tx']]);
export const vaccine = () => flow([
  { id: 'vac', x: 200, y: 30, w: 280, h: 86, title: 'Vaccine: harmless piece or copy of a germ', bold: true, lines: 1 },
  { id: 'apc', x: 200, y: 160, w: 280, h: 86, title: 'Immune cells show it to the lymph node', lines: 1 },
  { id: 'b', x: 40, y: 300, w: 290, h: 120, title: 'B cells make antibodies' },
  { id: 't', x: 350, y: 300, w: 290, h: 120, title: 'T cells learn to find infected cells' },
  { id: 'mem', x: 160, y: 460, w: 360, h: 100, title: 'Memory cells stay for months to years', bold: true, lines: 1 },
  { id: 'fast', x: 40, y: 600, w: 600, h: 90, title: 'If the real germ comes: faster, stronger response', lines: 1 },
  { id: 'me', x: 40, y: 720, w: 600, h: 80, title: 'My vaccines due: ________________', lines: 0 }
], [['vac', 'apc'], ['apc', 'b'], ['apc', 't'], ['b', 'mem'], ['t', 'mem'], ['mem', 'fast']]);

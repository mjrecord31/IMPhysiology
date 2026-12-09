// Gastroenterology patient diagrams, drawn by hand for printing and drawing on.
// Every hollow organ (ducts, gallbladder, esophagus, stomach, bowel) is a connected tube with a real lumen,
// so a clinician can sketch stones, strictures, ulcers, tumours or bleeding inside it.
// Anterior view throughout: the patient's right is on the viewer's left.
import { P, A, C, Ln, T, tubes, along, INK, MID, PAPER, esc } from './lib.mjs';

const W = 740;
const note = (x, y, s, o = {}) => T(x, y, esc(s), { size: 11, fill: MID, italic: true, ...o });

// ---------- shared outlines ----------
/** liver seen from the front: bulky right lobe (viewer's left), falciform ligament, tapering left lobe */
const LIVER = 'M170 80 C240 44 420 40 500 62 C550 76 575 100 566 124 C548 142 480 160 420 176 C380 186 350 194 330 202 L300 210 C270 222 230 246 196 256 C166 262 148 246 146 210 C142 160 140 110 170 80 Z';
const FALCIFORM = 'M392 46 C384 90 376 140 370 182';
/** pancreas: head in the duodenal C-loop, uncinate process, neck, body and tail */
const PANCREAS = 'M296 398 C330 392 362 396 384 404 C410 406 432 398 460 386 C500 370 560 350 598 354 C620 358 618 394 596 406 C566 422 520 438 480 448 C450 456 428 462 414 470 C398 484 388 514 362 532 C332 542 300 538 292 520 C286 490 286 430 296 398 Z';
/** duodenum: bulb (D1), descending (D2), horizontal (D3), ascending (D4) to the duodenojejunal flexure */
const DUODENUM = 'M404 370 L320 370 C278 370 262 388 262 424 L262 528 C262 556 278 566 310 566 L470 566 C500 566 512 552 512 524 L512 520 C512 504 528 498 560 498';
const pylorus = (x, y, h) => Ln(x, y - h, x, y + h, { sw: 3.2 });

// intrahepatic, hepatic, cystic and common bile ducts + gallbladder + pancreatic duct: one connected system
const BILE = [
  // right hepatic duct and its branches
  ['M318 198 C300 184 280 172 260 164', 11], ['M260 164 C236 154 212 146 192 128', 8], ['M262 164 C240 172 214 186 192 204', 8], ['M262 166 C258 146 254 124 246 104', 7],
  ['M192 128 C182 118 176 108 172 96', 6], ['M194 204 C182 212 172 220 164 226', 6],
  // left hepatic duct and its branches
  ['M326 198 C352 180 380 162 410 146', 11], ['M410 146 C446 128 486 112 526 102', 8], ['M412 146 C412 124 414 100 418 80', 7], ['M470 122 C478 136 490 148 504 154', 6],
  // common hepatic duct → common bile duct (passes behind D1, through the pancreatic head to the ampulla)
  ['M322 196 L322 270', 14], ['M322 268 C324 300 328 340 326 380 C324 420 312 456 296 480', 16],
  // gallbladder (fundus, body, neck/Hartmann pouch) and cystic duct
  ['area', 'M300 254 C312 262 306 278 296 290 C284 312 270 336 256 348 C238 362 214 352 214 330 C214 306 236 284 256 270 C272 258 288 248 300 254 Z'],
  ['M298 258 C304 248 312 250 316 260 C318 266 320 272 322 278', 9],
  // main pancreatic duct, tail → head, joining the bile duct at the ampulla
  ['M598 380 C560 388 520 400 480 412 C440 424 400 440 360 452 C330 462 310 470 296 480', 8]
];

export function biliary() {
  let s = A(LIVER, { sw: 1.8 }) + P(FALCIFORM, { sw: 1.2, stroke: MID, dash: '5 4' });
  s += A(PANCREAS, { sw: 1.6 });
  s += tubes(BILE);
  s += tubes([[DUODENUM, 46, 'butt']], { wall: 2 }) + pylorus(404, 370, 26);
  s += tubes([['M302 480 L276 482', 12]]);                          // ampulla opening as a papilla into the duodenal lumen
  s += note(470, 612, 'to the small bowel →') + note(412, 360, '← from the stomach', { anchor: 'start' });
  return {
    w: W, h: 620, body: s, gutter: 120,
    labels: [
      ['Liver', 176, 100, 'L'], ['Bile ducts inside the liver', 192, 128, 'L'], ['Right hepatic duct', 268, 170, 'L'],
      ['Gallbladder', 236, 330, 'L'], ['Duodenum', 242, 470, 'L'], ['Ampulla (major papilla)', 278, 482, 'L'],
      ['Left hepatic duct', 452, 128, 'R'], ['Common hepatic duct', 322, 230, 'R'], ['Cystic duct', 314, 258, 'R'],
      ['Common bile duct', 326, 330, 'R'], ['Pancreatic duct', 540, 397, 'R'], ['Pancreas', 580, 366, 'R'],
      ['Pylorus (stomach outlet)', 404, 350, 'R']
    ]
  };
}

// ======================= whole digestive tract (one shared layout) =======================
// 800 × 960 canvas. Groups are drawn back to front: small bowel behind the transverse colon, as in the body.
const TW = 800, TH = 960;
const ESO = 'M428 8 L432 158';
const ESO_CUT = 'M428 8 L428 14';
const STOM = 'M418 150 C424 116 474 98 516 108 C566 120 594 168 592 230 C590 292 566 342 514 364 C474 382 424 376 394 364 L364 354 L364 318 C388 320 408 312 422 290 C436 266 440 220 434 186 C430 170 424 160 418 150 Z';
const DUO = 'M374 336 L304 336 C280 336 266 351 266 375 L266 462 C266 488 280 496 304 496 L424 496 C448 496 456 484 456 462 L456 440';
const JEJ = 'M456 444 C456 404 494 400 512 434 C530 470 548 540 556 600 C562 640 540 650 510 650 L300 650 C266 650 262 697 300 697 L540 697 C578 697 578 745 540 745 L290 745 C262 745 252 778 236 779';
const COLON = 'M186 812 L186 400 C186 324 262 314 276 376 C312 540 500 600 566 376 C582 314 636 320 636 400 L636 770 C636 832 596 852 548 842 C500 832 470 796 432 806 C406 814 400 836 400 858';
const RECTUM = 'M400 852 L400 912', ANUS = 'M400 908 L400 950', CECUM = 'M186 790 L186 830', APPX = 'M196 852 C204 884 226 898 248 902';
const RUGAE = ['M470 150 C490 200 470 250 500 300', 'M510 140 C530 190 510 250 540 300', 'M550 170 C566 220 548 270 566 300', 'M440 330 C470 340 490 330 520 336'];
const haustra = (d, w, o = {}) => along(d, 30).map(p => [1, -1].map(sg => Ln(p.x + p.nx * sg * (w / 2), p.y + p.ny * sg * (w / 2), p.x + p.nx * sg * (w / 2 - 9), p.y + p.ny * sg * (w / 2 - 9), { sw: 1.2, stroke: o.stroke || MID })).join('')).join('');
function tract({ upper = INK, colon = INK, treitz = false } = {}) {
  const dimU = upper !== INK, dimC = colon !== INK;
  let s = '';
  s += P('M150 128 C230 70 370 78 414 112', { sw: 1.4, stroke: MID }) + P('M448 110 C520 58 620 70 664 126', { sw: 1.4, stroke: MID });   // diaphragm
  s += tubes([[ESO, 26], [ESO_CUT, 26, 'butt'], ['area', STOM], [DUO, 40], ['M456 440 L456 446', 34], [JEJ, 28]], { stroke: upper });
  if (!dimU) s += RUGAE.map(d => P(d, { sw: 1, stroke: MID })).join('') + Ln(364, 314, 364, 324, { sw: 4 }) + Ln(364, 348, 364, 358, { sw: 4 });
  s += tubes([[COLON, 50], [CECUM, 60], [RECTUM, 60], [ANUS, 18, 'butt'], [APPX, 12]], { stroke: colon });
  if (!dimC) s += haustra('M186 780 L186 400 C186 324 262 314 276 376 C312 540 500 600 566 376 C582 314 636 320 636 400 L636 770 C636 832 596 852 548 842', 50);
  s += tubes([['M248 779 L211 780', 26, 'butt']], { stroke: dimU ? upper : INK }) + Ln(211, 766, 201, 772, { sw: 1.8 }) + Ln(211, 794, 201, 788, { sw: 1.8 });   // ileocecal valve lips
  if (treitz) s += Ln(456, 420, 478, 384, { sw: 3, dash: '5 4' });
  return s;
}
const ghostNote = (x, y, s) => note(x, y, s);

export function esophagusFull() {
  let s = P('M210 470 C290 420 370 430 404 454', { sw: 1.6 }) + P('M446 452 C500 410 600 412 660 470', { sw: 1.6 });       // diaphragm with hiatus
  s += tubes([['M422 20 L422 76', 46, 'butt'], ['M422 72 L426 500', 32],
    ['area', 'M418 498 C424 468 474 454 516 462 C566 472 600 520 600 590 C600 630 594 660 586 690 L424 690 C436 620 440 560 418 498 Z']]);
  s += `<rect x="370" y="684" width="240" height="14" fill="${PAPER}"/>` + Ln(378, 690, 590, 690, { sw: 1.4, stroke: MID, dash: '6 5' });
  s += [86, 476].map(y => Ln(402, y, 402, y + 14, { sw: 4 }) + Ln(442, y, 442, y + 14, { sw: 4 })).join('');   // sphincters
  s += note(490, 712, 'stomach continues below');
  return { w: TW, h: 730, body: s, gutter: 120, labels: [
    ['Throat (pharynx)', 400, 44, 'L'], ['Upper sphincter', 402, 93, 'L'], ['Esophagus (food pipe)', 410, 260, 'L'], ['Lower sphincter (LES)', 402, 483, 'L'],
    ['Diaphragm', 300, 436, 'L'], ['Opening in the diaphragm (hiatus)', 446, 452, 'R'], ['Where esophagus meets stomach', 432, 520, 'R'], ['Stomach', 540, 580, 'R'], ['Inner lining (mucosa)', 424, 300, 'R']
  ] };
}

export function stomachFull() {
  // the stomach alone, larger: esophagus in, duodenum out
  const S = 'M392 150 C400 100 470 76 526 88 C600 104 640 170 638 260 C636 360 600 452 520 486 C462 510 392 500 350 482 L300 462 L300 410 C334 410 364 396 386 364 C410 330 418 260 410 210 C406 186 400 168 392 150 Z';
  let s = tubes([['M398 8 L404 160', 34], ['M398 8 L398 16', 34, 'butt'], ['area', S], ['M310 436 L230 436 C200 436 186 452 186 482 L186 640', 48, 'butt']]);
  s += ['M470 150 C500 220 470 290 510 370', 'M520 130 C550 200 520 280 560 370', 'M580 170 C600 240 580 320 600 380', 'M380 450 C430 466 480 460 530 450'].map(d => P(d, { sw: 1, stroke: MID })).join('');
  s += Ln(300, 406, 300, 420, { sw: 4.5 }) + Ln(300, 452, 300, 466, { sw: 4.5 });
  s += note(186, 664, 'duodenum continues →', { anchor: 'start' });
  return { w: TW, h: 680, body: s, gutter: 120, labels: [
    ['Esophagus', 400, 40, 'L'], ['Cardia (where food enters)', 404, 150, 'L'], ['Lesser curvature', 410, 250, 'L'], ['Angular notch', 386, 364, 'L'],
    ['Pylorus (outlet valve)', 300, 436, 'L'], ['Duodenal bulb', 240, 436, 'L'], ['Duodenum', 186, 560, 'L'],
    ['Fundus', 540, 92, 'R'], ['Body', 600, 240, 'R'], ['Greater curvature', 636, 300, 'R'], ['Stomach folds (rugae)', 560, 330, 'R'], ['Antrum', 470, 490, 'R']
  ] };
}

export function smallBowelFull() {
  return { w: TW, h: TH, gutter: 120, body: tract({ colon: '#b5b5b5' }), labels: [
    ['Esophagus', 430, 60, 'L'], ['Pylorus', 364, 336, 'L'], ['Duodenum', 266, 420, 'L'], ['Ileum (last part)', 300, 745, 'L'], ['Ileocecal valve', 214, 780, 'L'], ['Colon (shown faint)', 186, 600, 'L'],
    ['Stomach', 560, 220, 'R'], ['Duodenojejunal flexure', 456, 440, 'R'], ['Jejunum (first part)', 540, 650, 'R'], ['Small bowel loops', 560, 697, 'R']
  ] };
}

export function colonFull() {
  return { w: TW, h: TH, gutter: 120, body: tract({ upper: '#b5b5b5' }), labels: [
    ['Hepatic flexure', 196, 350, 'L'], ['Ascending colon', 186, 560, 'L'], ['Ileocecal valve', 214, 780, 'L'], ['Cecum', 186, 826, 'L'], ['Appendix', 236, 900, 'L'], ['Anal canal', 400, 936, 'L'],
    ['Splenic flexure', 626, 350, 'R'], ['Transverse colon', 480, 560, 'R'], ['Haustra (pouches)', 650, 600, 'R'], ['Descending colon', 636, 680, 'R'], ['Sigmoid colon', 540, 846, 'R'], ['Rectum', 400, 884, 'R'], ['Small bowel (faint)', 520, 697, 'R']
  ] };
}

export function giBleedFull() {
  let s = tract({ treitz: true });
  return { w: TW, h: TH, gutter: 120, body: s, labels: [
    ['Esophagus', 430, 60, 'L'], ['Duodenum', 266, 420, 'L'], ['Ascending colon', 186, 560, 'L'], ['Small bowel', 300, 697, 'L'], ['Rectum', 400, 884, 'L'],
    ['Stomach (upper GI)', 560, 220, 'R'], ['Treitz ligament (upper | lower GI)', 470, 396, 'R'], ['Transverse colon (lower GI)', 480, 560, 'R'], ['Descending colon', 636, 700, 'R'], ['Sigmoid colon', 540, 846, 'R']
  ] };
}

// ======================= liver, portal system, TIPS, pancreas =======================
const IVC = 'M330 6 L330 84';
const HV = [['M326 76 C290 90 240 112 196 146', 13], ['M232 116 C220 100 206 90 190 84', 8], ['M330 80 C326 110 322 140 318 166', 11], ['M336 74 C370 78 410 86 452 98', 12], ['M410 88 C418 74 426 62 434 54', 7]];
const PV = [['M402 392 C386 330 362 260 346 214', 22], ['M348 212 C310 200 268 196 226 196', 15], ['M232 196 C212 200 196 212 180 228', 10], ['M240 196 C236 184 232 172 228 162', 9],
  ['M346 214 C380 196 410 180 446 160', 14], ['M440 162 C470 150 500 132 528 112', 9], ['M420 176 C424 154 428 132 430 112', 8]];
const HA = [['M470 380 C440 350 400 300 372 232', 6], ['M374 234 C340 222 300 214 260 212', 4], ['M374 234 C400 214 430 196 460 180', 4]];
const DUCT = [['M326 210 L326 330', 12], ['area', 'M300 254 C312 262 306 278 296 290 C284 312 270 336 256 348 C238 362 214 352 214 330 C214 306 236 284 256 270 C272 258 288 248 300 254 Z'], ['M298 258 C304 248 312 250 316 260 C320 270 322 276 326 282', 8]];
function liverBase({ tips = false } = {}) {
  let s = tubes([[IVC, 28], ...HV]);
  s += P(LIVER, { sw: 2 }) + P(FALCIFORM, { sw: 1.2, stroke: MID, dash: '5 4' });
  s += tubes(PV) + tubes(DUCT) + tubes(HA, { wall: 1.4 });
  if (tips) {
    const d = 'M262 198 C258 170 252 140 246 116';
    s += tubes([[d, 14]], { wall: 2.2 }) + along(d, 9).map((p, i) => Ln(p.x + p.nx * 7, p.y + p.ny * 7, p.x - p.nx * 7 + (i % 2 ? 4 : -4) * p.ny, p.y - p.ny * 7 - (i % 2 ? 4 : -4) * p.nx, { sw: 1, stroke: MID })).join('');
  }
  return s;
}
export function liverFull() {
  return { w: W, h: 420, gutter: 120, body: liverBase() + note(346, 16, '↑ to the heart', { anchor: 'start' }), labels: [
    ['Inferior vena cava (IVC)', 330, 30, 'L'], ['Right lobe', 170, 200, 'L'], ['Hepatic veins (blood out)', 232, 116, 'L'], ['Gallbladder', 236, 330, 'L'], ['Bile duct', 326, 300, 'L'],
    ['Left lobe', 520, 90, 'R'], ['Falciform ligament', 384, 110, 'R'], ['Portal vein branches', 446, 160, 'R'], ['Hepatic artery', 452, 362, 'R'], ['Portal vein (blood in from gut)', 396, 370, 'R']
  ] };
}
export function tipsFull() {
  return { w: W, h: 420, gutter: 120, body: liverBase({ tips: true }), labels: [
    ['Inferior vena cava (IVC)', 330, 30, 'L'], ['Hepatic vein', 220, 128, 'L'], ['TIPS stent (shunt)', 256, 160, 'L'], ['Liver', 170, 220, 'L'], ['Gallbladder', 236, 330, 'L'],
    ['Portal vein branch', 300, 200, 'R'], ['Portal vein (blood in from gut)', 396, 370, 'R'], ['Hepatic artery', 452, 362, 'R']
  ] };
}

const LIVER2 = 'M170 80 C240 44 380 40 440 62 C470 74 482 100 470 126 C450 150 400 168 360 184 L300 210 C270 222 230 246 196 256 C166 262 148 246 146 210 C142 160 140 110 170 80 Z';
export function portalFull() {
  const ghost = '#b5b5b5';
  let s = tubes([['M552 4 L552 190', 26], ['M552 4 L552 10', 26, 'butt'], ['area', 'M540 182 C552 150 606 146 632 180 C652 208 648 266 616 296 C586 322 526 326 478 318 L478 294 C508 290 528 272 536 244 C542 222 544 200 540 182 Z']], { stroke: ghost });
  s += note(600, 236, 'stomach', { fill: '#8a8a8a' });
  s += tubes([[IVC, 28], ...HV.slice(0, 4)]);
  s += P(LIVER2, { sw: 2 }) + P('M392 48 C386 90 380 140 374 186', { sw: 1.2, stroke: MID, dash: '5 4' });
  s += A('M666 250 C700 246 724 282 722 330 C720 380 696 410 668 404 C648 400 656 370 650 340 C644 300 640 256 666 250 Z', { sw: 1.8 });   // spleen
  s += tubes([...PV.slice(0, 5), ['M346 214 C376 198 400 186 430 172', 12],
    ['M402 392 C398 460 394 540 392 640', 18], ['M394 470 C360 480 330 500 300 520', 7], ['M392 540 C430 550 460 570 486 600', 7],
    ['M402 392 C470 392 560 372 652 336', 16], ['M512 382 C520 460 528 560 534 650', 10],
    ['M424 386 C456 330 500 262 538 204', 7], ['M538 204 C540 160 540 110 542 60', 4], ['M566 204 C564 160 564 110 562 60', 4]]);
  s += tubes([['M394 192 C360 300 300 460 262 600', 5]]) + C(258, 612, 10, { sw: 1.6 }) + Ln(250, 612, 266, 612, { sw: 1.2 });
  s += note(392, 680, 'from the intestines', { anchor: 'middle' }) + note(534, 680, 'from the rectum', { anchor: 'middle' });
  return { w: 880, h: 700, gutter: 120, body: s, labels: [
    ['Inferior vena cava (IVC)', 330, 30, 'L'], ['Hepatic veins (blood out)', 232, 116, 'L'], ['Liver', 172, 200, 'L'], ['Portal vein (main)', 372, 300, 'L'], ['Vein to belly button', 316, 420, 'L'],
    ['Belly button (umbilicus)', 250, 612, 'L'], ['Superior mesenteric vein', 396, 560, 'R'],
    ['Esophagus: varices form here', 552, 90, 'R'], ['Left gastric vein', 486, 290, 'R'], ['Splenic vein', 600, 356, 'R'],
    ['Spleen (enlarges)', 700, 300, 'R'], ['Inferior mesenteric vein', 522, 480, 'R']
  ] };
}

export function pancreasFull() {
  const ghost = '#b5b5b5';
  let s = P(LIVER, { sw: 1.6, stroke: ghost }) + note(250, 110, 'liver', { fill: '#8a8a8a' });
  s += A(PANCREAS, { sw: 1.8 });
  s += tubes([['M322 200 L322 270', 14], ['M322 268 C324 300 328 340 326 380 C324 420 312 456 296 480', 16], ...BILE.slice(-3)]);
  s += tubes([[DUODENUM, 46, 'butt']], { wall: 2 }) + pylorus(404, 370, 26) + tubes([['M302 480 L276 482', 12]]);
  return { w: W, h: 620, gutter: 120, body: s, labels: [
    ['Gallbladder', 236, 330, 'L'], ['Duodenum', 242, 470, 'L'], ['Ampulla (major papilla)', 278, 482, 'L'], ['Head', 350, 440, 'L'], ['Uncinate process', 330, 525, 'L'],
    ['Common bile duct', 326, 330, 'R'], ['Neck', 430, 440, 'R'], ['Body', 520, 420, 'R'], ['Main pancreatic duct', 560, 392, 'R'], ['Tail (toward spleen)', 600, 372, 'R']
  ] };
}

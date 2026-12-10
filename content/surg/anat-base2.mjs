// Head-and-neck and spine base primitives (viewBox 680 × 460). Original schematic geometry.
// neck: frontal anterior neck (patient's right on the viewer's left). spine: midsagittal T11–sacrum, anterior on the viewer's left.
const M = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (680 - +x) + ' ' + y);
const lobe = 'M324 198 C302 190 286 210 288 236 C290 264 308 280 326 270 Z';
const ijv = 'M266 112 C260 200 260 300 268 446';
const cca = 'M292 446 L292 176 M292 176 C286 150 282 130 280 106 M292 176 C298 150 302 130 304 110';
const scm = 'M224 34 L244 30 L326 346 L302 352 Z';
const rln = 'M318 446 C318 370 320 290 322 204';
const accN = 'M246 118 C226 200 206 262 182 330';
const VB = { T11: 26, T12: 76, L1: 126, L2: 176, L3: 226, L4: 276, L5: 326 };
const vb = {}; for (const [k, y] of Object.entries(VB)) {
  vb['v' + k] = { type: 'rect', x: 250, y, w: 80, h: 38, rx: 5 };
  vb['d' + k] = { type: 'rect', x: 253, y: y + 38, w: 74, h: 12, rx: 4 };
  vb['sp' + k] = { type: 'area', d: `M386 ${y + 6} L446 ${y + 14} C452 ${y + 18} 452 ${y + 26} 446 ${y + 30} L386 ${y + 30} Z` };
  vb['lam' + k] = { type: 'rect', x: 374, y: y + 2, w: 14, h: 32, rx: 3 };
}
export const base2 = {
  // ---------------- neck ----------------
  jawN: { type: 'area', d: 'M214 14 C214 64 254 104 300 112 L380 112 C426 104 466 64 466 14 Z' },
  neckN: { type: 'area', d: 'M258 96 C258 180 248 256 200 316 L146 346 L146 452 L534 452 L534 346 L480 316 C432 256 422 180 422 96 Z' },
  scmR: { type: 'area', d: scm }, scmL: { type: 'area', d: M(scm) },
  clavN: { d: 'M326 352 C276 342 216 344 158 356 ' + M('M326 352 C276 342 216 344 158 356'), w: 7 },
  notchN: { d: 'M314 360 C326 374 354 374 366 360', w: 3 },
  hyoid: { d: 'M304 124 C320 118 360 118 376 124', w: 5 },
  thyroidCart: { type: 'area', d: 'M312 132 L368 132 L362 168 L340 180 L318 168 Z' },
  ctMembrane: { d: 'M326 187 L354 187', w: 5 },
  cricoid: { type: 'rect', x: 322, y: 192, w: 36, h: 12, rx: 4 },
  trachea: { d: 'M340 204 L340 446', w: 28 },
  rings: { d: [220, 236, 252, 268, 284, 300, 316, 332, 348, 364, 380, 396, 412, 428].map(y => `M327 ${y} L353 ${y}`).join(' '), w: 2 },
  thyR: { type: 'area', d: lobe }, thyL: { type: 'area', d: M(lobe) },
  isthmus: { type: 'rect', x: 324, y: 222, w: 32, h: 18, rx: 6 },
  parathy: { type: 'area', d: ['M298 214', 'M300 262', 'M382 214', 'M380 262'].map(m => { const [x, y] = m.slice(1).split(' ').map(Number); return `M${x - 5} ${y} a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z`; }).join(' ') },
  ijvR: { d: ijv, w: 10 }, ijvL: { d: M(ijv), w: 10 },
  ccaR: { d: cca, w: 6 }, ccaL: { d: M(cca), w: 6 },
  rlnR: { d: rln, w: 2.5 }, rlnL: { d: M(rln), w: 2.5 },
  accR: { d: accN, w: 2.5 },
  nodesN: { type: 'area', d: [[252, 150], [250, 206], [252, 262], [230, 300], [214, 250]].map(([x, y]) => `M${x - 6} ${y} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z`).join(' ') },
  // neck procedures
  trachFlange: { type: 'rect', x: 294, y: 254, w: 92, h: 12, rx: 5 },
  trachTube: { d: 'M340 262 L340 330', w: 16 },
  trachCuff: { type: 'area', d: 'M324 300 C324 292 356 292 356 300 L356 330 C356 338 324 338 324 330 Z' },
  trachTies: { d: 'M294 260 C262 250 238 236 226 222 M386 260 C418 250 442 236 454 222', w: 2.5 },
  thyHematoma: { type: 'area', d: 'M296 190 C270 220 280 296 340 306 C400 296 410 220 384 190 C364 180 316 180 296 190 Z' },
  kocher: { d: 'M286 318 C318 332 362 332 394 318', w: 3 },
  pthAdenoma: { type: 'circle', x: 300, y: 264, r: 10 },
  pthScar: { d: 'M310 318 C326 326 354 326 370 318', w: 3 },
  stoma: { type: 'circle', x: 340, y: 346, r: 13 },
  stomaTrachea: { d: 'M340 346 L340 446', w: 28 },
  neopharynx: { d: 'M352 112 C356 180 358 260 356 446', w: 10 },
  lpVoice: { d: 'M340 340 L352 336', w: 4 },
  ndScar: { d: 'M250 104 C246 190 262 280 330 330', w: 3 },
  ndDrain: { d: 'M226 290 C210 320 196 350 186 400', w: 4 },
  cricTube: { d: 'M340 187 L340 240', w: 12 },
  cricIncision: { d: 'M316 187 L364 187', w: 4 },
  // ---------------- spine ----------------
  backSkin: { d: 'M498 0 C512 150 512 300 492 452', w: 3 },
  aortaS: { d: 'M200 0 L200 290', w: 16 },
  iliacS: { d: 'M200 290 C196 320 190 350 184 380', w: 10 },
  ...vb,
  sacrum: { type: 'area', d: 'M252 378 L330 376 C350 404 356 432 350 452 L262 452 C256 430 250 404 252 378 Z' },
  duraS: { type: 'area', d: 'M340 0 L372 0 L372 380 C372 400 360 410 356 410 C350 410 340 400 340 380 Z' },
  cordS: { d: 'M356 0 L356 150 C356 162 354 170 356 176', w: 11 },
  caudaS: { d: 'M350 176 L348 400 M354 176 L353 404 M358 176 L358 404 M362 176 L363 400', w: 1.5 },
  rootL5: { d: 'M350 318 C338 332 334 350 336 372', w: 3 },
  // spine procedures
  hniaL45: { type: 'area', d: 'M326 314 C344 310 354 320 350 332 C346 340 334 338 326 332 Z' },
  laminotomy: { type: 'rect', x: 372, y: 300, w: 18, h: 14, rx: 2 },
  spineScar: { d: 'M500 296 L506 344', w: 3 },
  cesDisc: { type: 'area', d: 'M326 364 C356 356 374 368 370 386 C364 398 340 394 326 380 Z' },
  bladderS: { type: 'area', d: 'M140 424 C140 400 176 392 198 404 C212 418 206 448 178 452 C154 454 140 442 140 424 Z' },
  screws: { d: 'M424 296 L282 296 M424 346 L282 346', w: 5 },
  rod: { d: 'M424 288 L424 356', w: 7 },
  cage: { type: 'rect', x: 268, y: 316, w: 44, h: 10, rx: 2 },
  wedgeL1: { type: 'area', d: 'M250 142 L330 128 L330 164 L250 164 Z' },
  cement: { type: 'area', d: 'M262 150 C280 138 312 136 320 146 C322 158 304 162 282 160 C270 160 262 156 262 150 Z' },
  kyphoNeedle: { d: 'M486 104 L306 146', w: 3 },
  cementLeak: { type: 'circle', x: 336, y: 146, r: 4 },
  esiNeedle: { d: 'M504 320 L378 320', w: 3 },
  esiInject: { type: 'area', d: 'M372 306 C380 304 384 312 384 322 C384 332 378 336 372 334 Z' },
  mets: { type: 'area', d: 'M256 80 C290 74 322 80 346 92 C352 104 346 116 330 118 C300 118 268 116 256 108 Z' },
  mscc: { type: 'area', d: 'M330 84 C346 86 360 94 362 104 C360 114 346 118 330 116 Z' },
  msccRod: { d: 'M424 30 L424 160 M424 46 L290 46 M424 146 L290 146', w: 5 },
  rtFieldS: { type: 'area', d: 'M236 56 L470 56 L470 136 L236 136 Z' }
};

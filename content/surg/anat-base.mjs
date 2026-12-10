// Breast and vascular surgery anatomy base primitives (viewBox 680 × 460). Original schematic geometry.
// Frames: breast (frontal upper torso; the operated left breast and axilla are on the viewer's right),
// legs (frontal infrarenal aorta to ankles; patient's right leg on the viewer's left).
const M = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (680 - +x) + ' ' + y);
const circ = (x, y, r) => `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;

const breastR = 'M186 236 C186 186 236 164 278 172 C320 182 328 252 302 292 C274 324 208 314 188 274 C184 262 184 248 186 236 Z';
const legR = 'M206 186 C226 176 326 178 336 198 L330 262 C326 300 318 336 314 360 C310 384 306 412 304 444 L264 444 C260 412 254 384 250 360 C240 318 222 262 206 186 Z';
const R = {
  ciaR: 'M340 120 L302 166', eiaR: 'M302 166 L290 204', iiaR: 'M302 166 L312 196', cfaR: 'M290 204 L288 228',
  sfaR: 'M288 228 C284 270 278 310 272 342', pfaR: 'M288 228 C276 248 262 266 250 292', poplR: 'M272 342 L270 374',
  atR: 'M270 374 C262 392 262 420 270 444', ptR: 'M270 374 C278 394 286 420 292 444', perR: 'M270 382 C274 404 278 424 280 440',
  cfvR: 'M300 196 L300 230', fvR: 'M300 230 C296 270 290 310 282 344', gsvR: 'M302 212 C314 262 322 320 318 360 C314 398 304 426 298 446'
};

const raw = {
  // ---------------- breast ----------------
  torsoB: { type: 'area', d: 'M176 64 C236 44 300 38 340 38 C380 38 444 44 504 64 L520 130 L518 452 L162 452 L160 130 Z' },
  armB: { type: 'area', d: 'M504 64 C548 76 586 106 610 156 L642 262 L604 274 L574 184 C562 158 542 140 520 132 Z' },
  clavB: { d: 'M330 74 C290 66 240 64 196 72 M350 74 C390 66 440 64 484 72', w: 6 },
  sternumB: { type: 'rect', x: 330, y: 80, w: 20, h: 200, rx: 6 },
  ribsB: { d: 'M206 120 C250 112 300 112 330 118 M350 118 C380 112 430 112 474 120 M200 170 C250 162 300 162 330 168 M350 168 C380 162 430 162 480 170', w: 2 },
  pecL: { type: 'area', d: 'M352 96 L500 90 L560 142 L524 168 C480 186 404 194 352 194 Z' },
  pecMinor: { type: 'area', d: 'M452 128 L500 116 L508 184 L472 192 Z' },
  breastR: { type: 'area', d: breastR },
  breastL: { type: 'area', d: M(breastR) },
  nippleR: { type: 'circle', x: 246, y: 248, r: 6 },
  nippleL: { type: 'circle', x: 434, y: 248, r: 6 },
  axV: { d: 'M630 218 C590 186 548 162 506 152 C464 144 420 142 384 146', w: 8 },
  axA: { d: 'M630 232 C592 204 552 180 510 168 C470 160 430 158 392 160', w: 5 },
  ima: { d: 'M362 90 L362 300', w: 3 },
  nodesI: { type: 'area', d: 'CIRC:528,206,7;540,230,6' },
  nodesII: { type: 'area', d: 'CIRC:484,186,6' },
  nodesIII: { type: 'area', d: 'CIRC:446,156,6' },
  sentinel: { type: 'circle', x: 528, y: 206, r: 9 },
  tumorL: { type: 'circle', x: 462, y: 204, r: 12 },
  // breast procedures
  bcsCavity: { type: 'area', d: 'M440 200 C440 180 486 178 488 202 C490 224 446 228 440 200 Z' },
  bcsClips: { d: 'M446 196 L452 190 M478 192 L484 198 M462 224 L462 216', w: 3 },
  bcsScar: { d: 'M446 176 C458 170 474 170 486 176', w: 3 },
  rtField: { type: 'area', d: 'M372 150 L520 150 L520 320 L372 320 Z' },
  tracer: { d: 'M424 236 L426 238 M444 238 L446 240 M430 262 L432 264 M442 256 L444 258', w: 3 },
  slnbScar: { d: 'M514 192 C524 188 536 190 544 196', w: 3 },
  slnbPath: { d: 'M438 240 C468 232 500 220 526 208', w: 2 },
  mastScar: { d: 'M378 258 C410 246 470 236 512 226', w: 3 },
  mastDrain: { d: 'M500 270 C514 290 520 320 520 340 L540 380', w: 4 },
  chestWallL: { d: 'M372 300 C410 296 460 286 506 268', w: 2 },
  armSwell: { type: 'area', d: 'M512 120 C560 128 604 162 626 210 L660 268 L598 286 L568 196 C556 170 536 150 512 140 Z' },
  expander: { type: 'area', d: 'M384 236 C384 196 420 180 452 182 C488 186 500 224 492 256 C480 282 404 282 384 236 Z' },
  expPort: { type: 'circle', x: 444, y: 210, r: 6 },
  diepFlap: { type: 'area', d: M(breastR) },
  diepPedicle: { d: 'M362 170 C380 180 400 196 414 212', w: 3 },
  diepDonor: { d: 'M214 432 C280 446 400 446 466 432', w: 3 },
  BREAST_END: null,
  // ---------------- legs ----------------
  legR: { type: 'area', d: legR },
  legL: { type: 'area', d: M(legR) },
  pelvisV: { d: 'M210 150 C260 120 420 120 470 150', w: 3 },
  inguinalR: { d: 'M212 182 L326 206', w: 2 },
  inguinalL: { d: M('M212 182 L326 206'), w: 2 },
  kneeLine: { d: 'M246 356 L318 356 M362 356 L434 356', w: 1.5 },
  aortaV: { d: 'M340 18 L340 120', w: 16 },
  renalsV: { d: 'M340 34 L296 30 M340 34 L384 30', w: 5 },
  ciaR: { d: R.ciaR, w: 10 }, ciaL: { d: M(R.ciaR), w: 10 },
  iiaR: { d: R.iiaR, w: 5 }, iiaL: { d: M(R.iiaR), w: 5 },
  eiaR: { d: R.eiaR, w: 8 }, eiaL: { d: M(R.eiaR), w: 8 },
  cfaR: { d: R.cfaR, w: 8 }, cfaL: { d: M(R.cfaR), w: 8 },
  sfaR: { d: R.sfaR, w: 6 }, sfaL: { d: M(R.sfaR), w: 6 },
  pfaR: { d: R.pfaR, w: 5 }, pfaL: { d: M(R.pfaR), w: 5 },
  poplR: { d: R.poplR, w: 6 }, poplL: { d: M(R.poplR), w: 6 },
  tibR: { d: R.atR + ' ' + R.ptR + ' ' + R.perR, w: 3 }, tibL: { d: M(R.atR + ' ' + R.ptR + ' ' + R.perR), w: 3 },
  cfvR: { d: R.cfvR, w: 8 }, cfvL: { d: M(R.cfvR), w: 8 },
  fvR: { d: R.fvR, w: 5 }, fvL: { d: M(R.fvR), w: 5 },
  gsvR: { d: R.gsvR, w: 3 }, gsvL: { d: M(R.gsvR), w: 3 },
  // vascular procedures
  aaaSac: { type: 'area', d: 'M340 42 C366 44 378 70 376 86 C374 106 358 118 340 118 C322 118 306 106 304 86 C302 70 314 44 340 42 Z' },
  aaaGraft: { d: 'M340 42 L340 116', w: 18 },
  lapScar: { d: 'M332 14 L332 130', w: 3 },
  abfGraft: { d: 'M340 46 L340 96 C328 124 304 166 290 212 M340 96 C352 124 376 166 390 212', w: 9 },
  groinScars: { d: 'M278 214 L300 220 M402 214 L380 220', w: 3 },
  sfaOccR: { d: 'M286 250 C282 280 278 310 274 334', w: 7 },
  fpGraft: { d: 'M292 222 C312 270 306 334 274 374', w: 6 },
  sfaStenL: { type: 'area', d: 'M392 276 C400 274 404 282 404 290 L400 304 C394 306 388 300 388 292 Z' },
  sfaStentL: { d: 'M394 262 C398 284 402 304 404 320', w: 11 },
  bkaGhostR: { type: 'area', d: 'M252 384 L314 384 C310 404 306 424 304 444 L264 444 C260 424 256 404 252 384 Z' },
  bkaStumpR: { d: 'M252 384 C262 396 304 396 314 384', w: 3 },
  ampLevels: { d: M('M216 236 L326 236') + ' ' + M('M248 384 L316 384') + ' ' + M('M262 438 L306 438'), w: 2 },
  evltCath: { d: 'M318 360 C322 320 314 262 304 218', w: 4 },
  evltAbl: { d: 'M318 358 C322 320 314 264 306 226', w: 6 },
  ehit: { type: 'circle', x: 302, y: 214, r: 6 },
  psaSac: { type: 'area', d: 'M268 214 C260 200 272 186 284 190 C296 196 294 214 288 222 C282 228 272 224 268 214 Z' },
  psaNeck: { d: 'M286 214 L290 216', w: 3 },
  psaNeedle: { d: 'M220 168 L276 206', w: 3 },
  stenosisSFA: { type: 'circle', x: 280, y: 300, r: 5 }
};

// The breast frame is drawn on a wide canvas, then compressed horizontally so the arm clears the right label gutter.
export const sx = x => Math.round((130 + (x - 160) * 0.85) * 10) / 10;
const scaleD = d => d.startsWith('CIRC:')
  ? d.slice(5).split(';').map(c => { const [x, y, r] = c.split(',').map(Number); return circ(sx(x), y, r); }).join(' ')
  : d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => sx(+x) + ' ' + y);
export const BREAST_IDS = [];
export const base = {};
let inBreast = true;
for (const [k, val] of Object.entries(raw)) {
  if (k === 'BREAST_END') { inBreast = false; continue; }
  if (!inBreast) { base[k] = val; continue; }
  BREAST_IDS.push(k);
  const o = { ...val };
  if (o.d) o.d = scaleD(o.d);
  if (o.type === 'circle') o.x = sx(o.x);
  if (o.type === 'rect') { o.x = sx(o.x); o.w = Math.round(o.w * 0.85); }
  base[k] = o;
}

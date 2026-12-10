// Dermatology anatomy base primitives (viewBox 680 × 460). Original schematic geometry.
// One frame: "skin", a vertical cross-section of skin (surface at the top) from epidermis down to
// muscle and the bone of a pressure point. Tissue bands are generated from boundary functions so
// that each procedure can cut its own defect (biopsy hole, Mohs saucer, ulcer crater, graft bed).
const X0 = 150, X1 = 530, STEP = 4;
const r1 = n => Math.round(n * 10) / 10;
const SURF = 96;
const epiBot = x => 116 + 4 * Math.sin(x / 9);           // rete ridges
const dermBot = x => 230 + 3 * Math.sin(x / 37);
const FAT_BOT = 330, MUS_TOP = 336, MUS_BOT = 400;

/** defect windows: [x0, x1, depth, bevel]; returns the lowest cut surface at x (or SURF where intact). */
const cutAt = (wins, x) => wins.reduce((y, [a, b, d, bev]) => {
  if (x < a || x > b) return y;
  const ramp = bev ? Math.min(1, (x - a) / bev, (b - x) / bev) : 1;
  return Math.max(y, SURF + (d - SURF) * ramp);
}, SURF);

function xs(wins) {
  const set = new Set();
  for (let x = X0; x <= X1; x += STEP) set.add(x);
  wins.forEach(([a, b, , bev]) => [a, b, a + bev, b - bev, a - 0.5, b + 0.5].forEach(x => x >= X0 && x <= X1 && set.add(r1(x))));
  return [...set].sort((p, q) => p - q);
}
/** a tissue band between top(x) and bot(x), with any defect pushing the top down (clamped to the bottom). */
function band(top, bot, wins) {
  const X = xs(wins);
  const t = X.map(x => [x, Math.min(Math.max(top(x), cutAt(wins, x)), bot(x))]);
  const b = X.slice().reverse().map(x => [x, Math.max(bot(x), Math.min(Math.max(top(x), cutAt(wins, x)), bot(x)))]);
  return 'M' + t.concat(b).map(([x, y]) => r1(x) + ' ' + r1(y)).join(' L') + ' Z';
}
function tissue(suffix, wins) {
  return {
    ['epi' + suffix]: { type: 'area', d: band(() => SURF, epiBot, wins) },
    ['derm' + suffix]: { type: 'area', d: band(epiBot, dermBot, wins) },
    ['fat' + suffix]: { type: 'area', d: band(dermBot, () => FAT_BOT, wins) },
    ['mus' + suffix]: { type: 'area', d: band(() => MUS_TOP, () => MUS_BOT, wins) }
  };
}
/** defects per procedure */
export const DEFECT = {
  '': [],
  Shave: [[236, 334, 128, 30]],
  Punch: [[392, 414, 262, 0]],
  Pi2: [[250, 430, 120, 14]],
  Pi3: [[262, 418, 286, 26]],
  Pi4: [[270, 410, 410, 22]],
  Graft: [[168, 292, 140, 8], [370, 510, 234, 4]],   // STSG donor (left) and recipient bed (right)
  Full: [[330, 470, 236, 0]],                         // FTSG recipient bed
  Mohs: [[276, 404, 176, 52]]                         // first Mohs layer (saucer, beveled)
};

export const base = {
  ...Object.assign({}, ...Object.entries(DEFECT).map(([k, w]) => tissue(k, w))),
  fascia: { d: `M${X0} 333 L${X1} 333`, w: 3 },
  bone: { type: 'area', d: 'M168 456 C210 414 290 404 340 404 C390 404 470 414 512 456 Z' },
  // adnexa, vessels, nerve
  fol: { d: 'M220 96 L232 212', w: 4 },
  folBulb: { type: 'circle', x: 233, y: 218, r: 7 },
  folDeep: { d: 'M226 142 L232 212', w: 4 },
  folDeep2: { d: 'M266 142 L270 212', w: 4 },
  sweat: { d: 'M470 96 L470 196 C452 200 454 216 470 216 C488 216 486 200 470 200', w: 3 },
  plexSup: { d: `M${X0} 134 C250 128 430 138 ${X1} 132`, w: 3 },
  plexDeep: { d: `M${X0} 222 C250 216 430 228 ${X1} 222`, w: 4 },
  veinDeep: { d: `M${X0} 240 C250 236 430 246 ${X1} 240`, w: 4 },
  perf: { d: 'M300 334 C300 300 296 260 300 222', w: 3 },
  nerve: { d: 'M150 300 C230 292 300 236 360 126', w: 2.5 },
  // lesions
  tumorSup: { type: 'area', d: 'M248 96 C250 80 322 80 324 96 C310 108 262 108 248 96 Z' },
  tumorSupGone: { type: 'area', d: 'M248 96 C250 80 322 80 324 96 C310 108 262 108 248 96 Z' },
  tumorMel: { type: 'area', d: 'M318 96 L362 96 C362 122 352 146 340 150 C328 146 318 122 318 96 Z' },
  tumorBcc: { type: 'area', d: 'M300 96 L382 96 C384 118 398 132 392 152 C388 170 402 186 394 198 C386 208 372 204 366 190 C360 172 346 166 334 170 C318 174 308 158 310 140 C312 122 298 112 300 96 Z' },
  // instruments and procedure marks
  blade: { d: 'M190 70 L240 98 L340 104', w: 4 },
  punchTool: { d: 'M390 34 L390 90 M416 34 L416 90 M378 34 L428 34', w: 3 },
  punchSuture: { d: 'M384 98 C386 84 420 84 422 98', w: 2 },
  exMargin: { d: 'M268 96 L304 304 L376 304 L412 96', w: 3 },
  exMarks: { type: 'staple', d: 'M268 90 L318 90 M362 90 L412 90' },
  mohs1: { d: 'M276 96 C300 186 380 186 404 96', w: 3 },
  mohs2: { d: 'M360 162 C362 214 404 220 410 170', w: 3 },
  // grafts
  stsg: { type: 'area', d: 'M374 216 h28 v16 h-28 Z M408 216 h30 v16 h-30 Z M444 216 h28 v16 h-28 Z M478 216 h28 v16 h-28 Z' },
  ftsg: { type: 'area', d: 'M332 98 L468 98 L468 234 L332 234 Z' },
  bolster: { type: 'rect', x: 326, y: 66, w: 148, h: 24, rx: 8 },
  tieOver: { d: 'M330 78 L314 112 M470 78 L486 112', w: 2 },
  // infection
  cellulitis: { type: 'area', d: 'M240 210 C240 140 300 118 340 118 C380 118 440 140 440 210 C440 270 390 296 340 296 C290 296 240 270 240 210 Z' },
  abscess: { type: 'area', d: 'M282 214 C282 176 398 176 398 214 C398 256 282 256 282 214 Z' },
  incision: { type: 'staple', d: 'M316 96 L364 96' },
  drainPath: { d: 'M340 178 L340 66', w: 3 },
  pack: { d: 'M340 100 C330 130 352 150 336 170 C322 190 352 200 340 214', w: 3 },
  // pressure injury
  surface: { type: 'rect', x: 150, y: 70, w: 380, h: 18, rx: 4 },
  erythema: { type: 'area', d: 'M258 98 C262 84 418 84 422 98 C420 150 260 150 258 98 Z' },
  blister: { type: 'area', d: 'M300 96 C304 72 376 72 380 96 Z' },
  slough: { type: 'area', d: 'M300 270 C310 290 370 290 380 270 C380 282 300 282 300 270 Z' },
  dtiDeep: { type: 'area', d: 'M248 404 C270 338 410 338 432 404 Z' },
  dtiSkin: { type: 'area', d: 'M296 97 L384 97 L384 112 L296 112 Z' },
  // negative pressure
  foam: { type: 'area', d: 'M266 98 L289 283 L391 283 L414 98 Z' },
  drape: { d: 'M232 92 L448 92', w: 3 },
  npwtTube: { d: 'M340 92 C340 60 420 40 528 40', w: 6 },
  // curettage and cautery; cryotherapy
  curette: { d: 'M196 30 L262 104', w: 4 },
  curetteLoop: { type: 'circle', x: 268, y: 112, r: 8, w: 3 },
  edcChar: { type: 'area', d: 'M238 124 C270 132 304 132 332 124 L332 132 C304 140 270 140 238 132 Z' },
  cryoBall: { type: 'area', d: 'M232 96 C232 156 340 156 340 96 Z' },
  cryoNozzle: { d: 'M286 20 L286 66', w: 8 },
  cryoSpray: { d: 'M286 66 L262 88 M286 66 L286 90 M286 66 L310 88', w: 2 },
  // biopsy for blistering disease; epidermoid cyst excision
  punchHE: { d: 'M368 76 L368 200 L392 200 L392 76', w: 2 },
  punchDIF: { d: 'M440 92 L440 200 L464 200 L464 92', w: 2 },
  epCyst: { type: 'area', d: 'M290 170 C290 132 390 132 390 170 C390 210 290 210 290 170 Z' },
  cystPunctum: { d: 'M340 96 L340 134', w: 3 },
  cystMargin: { d: 'M272 96 L280 224 L400 224 L408 96', w: 3 },
  cystMarks: { type: 'staple', d: 'M272 90 L318 90 M362 90 L408 90' }
};

// Obstetric anatomy base primitives (viewBox 680 × 460). Original schematic geometry.
// preg: midsagittal term pregnancy, anterior on the viewer's left. uterusF: frontal uterus and adnexa (patient's right on the viewer's left).
const M = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (680 - +x) + ' ' + y);
const uterusP = 'M300 46 C392 46 440 124 440 206 C440 288 392 348 330 358 C256 362 170 300 166 206 C164 118 214 46 300 46 Z';
const tubeF = 'M296 150 C270 140 240 136 214 146 C196 154 186 170 190 186';
const ovaryF = 'M206 196 C194 188 196 170 212 172 C226 174 230 194 218 200 Z';
const utA = 'M250 330 C270 310 290 296 306 290 C310 260 308 210 300 170';
const ureter = 'M236 40 C246 140 256 240 270 300 C278 330 300 350 322 372';
const iia = 'M300 20 L262 90 L250 200 L250 330';
export const base = {
  // ---------------- sagittal term pregnancy ----------------
  skinP: { d: 'M238 0 C170 50 140 140 146 230 C150 310 176 372 214 412 L232 452', w: 3 },
  spineP: { type: 'area', d: 'M466 0 L512 0 L512 260 C520 300 516 360 492 410 C480 430 462 444 446 452 L420 452 C446 420 470 380 472 320 L466 260 Z' },
  discsP: { d: [40, 90, 140, 190, 240].map(y => `M466 ${y} L512 ${y}`).join(' '), w: 3 },
  aortaP: { d: 'M458 0 L458 250', w: 8 },
  ivcP: { d: 'M446 0 L446 250', w: 13 },
  uterusP: { type: 'area', d: uterusP },
  lusP: { d: 'M214 300 C240 336 280 356 318 360', w: 4 },
  placentaP: { type: 'area', d: 'M346 60 C404 84 436 140 436 206 L414 206 C414 150 392 104 340 80 Z' },
  fetusP: { type: 'area', d: 'M262 108 C320 92 384 136 386 196 C388 240 360 262 320 262 C276 262 236 230 230 186 C226 150 236 118 262 108 Z' },
  headP: { type: 'circle', x: 300, y: 302, r: 42 },
  cordP: { d: 'M414 150 C380 170 350 196 340 230', w: 4 },
  cervixP: { type: 'area', d: 'M300 354 L340 356 L352 394 L318 398 Z' },
  vaginaP: { d: 'M336 396 C346 420 352 440 356 452', w: 9 },
  bladderP: { type: 'area', d: 'M214 364 C236 352 280 358 292 378 C296 398 264 410 236 406 C214 402 204 384 214 364 Z' },
  pubisP: { type: 'area', d: 'M188 398 L210 392 L218 432 L196 438 Z' },
  rectumP: { d: 'M404 360 C392 392 386 420 386 452', w: 14 },
  // procedures
  pfannen: { d: 'M178 360 C182 372 190 380 200 386', w: 4 },
  hystTomy: { d: 'M226 312 C244 330 262 340 282 346', w: 4 },
  bladderFlap: { d: 'M220 344 C236 356 256 360 276 362', w: 2 },
  epiCath: { d: 'M544 204 L526 200 L522 150', w: 3 },
  epiSpace: { type: 'area', d: 'M516 140 L526 140 L526 222 L516 222 Z' },
  previaP: { type: 'area', d: 'M240 318 C270 346 314 362 350 356 L344 340 C312 344 280 334 256 310 Z' },
  previaLow: { d: 'M346 60 C404 84 436 140 436 206', w: 2 },
  accretaP: { type: 'area', d: 'M216 304 C232 330 256 346 282 354 L276 372 C250 368 222 348 206 322 Z' },
  accretaInvade: { type: 'area', d: 'M226 340 C240 356 258 364 276 368 L266 384 C246 382 230 372 220 358 Z' },
  scarP: { d: 'M220 318 C238 336 258 346 280 352', w: 2 },
  compress: { type: 'area', d: 'M430 130 L474 130 L474 250 L430 250 Z' },
  tiltArrow: { d: 'M420 210 C380 196 340 192 296 196 M310 186 L294 196 L310 206', w: 4 },
  pmcdIncision: { d: 'M180 120 L176 350', w: 4 },
  // ---------------- frontal uterus and adnexa ----------------
  pelvisF: { type: 'area', d: 'M150 60 C190 30 260 20 340 20 C420 20 490 30 530 60 C520 150 480 230 440 270 L420 440 L260 440 L240 270 C200 230 160 150 150 60 Z' },
  aortaF: { d: 'M340 0 L340 12 L300 20 M340 12 L380 20', w: 8 },
  iiaF: { d: iia + ' ' + M(iia), w: 5 },
  utArtF: { d: utA + ' ' + M(utA), w: 3 },
  ureterF: { d: ureter + ' ' + M(ureter), w: 3 },
  bladderF: { type: 'area', d: 'M266 378 C266 352 414 352 414 378 C414 410 380 428 340 428 C300 428 266 410 266 378 Z' },
  uterusF: { type: 'area', d: 'M296 150 C296 120 384 120 384 150 L384 240 C384 270 370 290 356 300 L324 300 C310 290 296 270 296 240 Z' },
  cavityF: { type: 'area', d: 'M318 156 L362 156 L346 250 L334 250 Z' },
  cervixF: { type: 'rect', x: 322, y: 298, w: 36, h: 34, rx: 8 },
  vaginaF: { type: 'rect', x: 316, y: 330, w: 48, h: 110, rx: 6 },
  tubeR: { d: tubeF, w: 4 }, tubeL: { d: M(tubeF), w: 4 },
  ovaryR: { type: 'area', d: ovaryF }, ovaryL: { type: 'area', d: M(ovaryF) },
  // procedures
  ectopic: { type: 'area', d: 'M236 134 C230 122 248 116 256 124 C264 134 256 148 244 148 C238 146 236 140 236 134 Z' },
  hemoperit: { type: 'area', d: 'M240 270 C230 250 250 236 290 240 L300 300 C280 314 250 300 240 270 Z' },
  salpingect: { d: 'M296 150 C292 146 290 144 288 144', w: 3 },
  bakri: { type: 'area', d: 'M314 160 C314 140 366 140 366 160 L360 240 C356 252 324 252 320 240 Z' },
  bakriStem: { d: 'M340 250 L340 440', w: 5 },
  bakriPack: { type: 'rect', x: 322, y: 340, w: 36, h: 60, rx: 4 },
  uaeCath: { d: 'M380 0 L380 20 L418 90 L430 200 L430 330 C410 310 390 296 374 290', w: 3 },
  uaeCoils: { type: 'area', d: 'M366 290 C376 286 382 290 380 300 C376 306 366 304 366 296 Z ' + 'M294 290 C304 286 310 290 308 300 C304 306 294 304 294 296 Z' },
  cuffF: { d: 'M318 300 C330 310 350 310 362 300', w: 4 },
  ureterRisk: { type: 'circle', x: 296, y: 316, r: 12 },
  ureterRiskL: { type: 'circle', x: 384, y: 316, r: 12 },
  pmLaparotomy: { d: 'M340 60 L340 120', w: 3 }
};

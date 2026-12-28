// Geriatrics, part D (2026-12): mobility aids and home safety, with three interactive pictures:
// a device line-up (click each device), a cane-fitting figure with a height slider, and a bathroom with its safety equipment.
import { section, card, ul, table, pfig } from '../../build/author/html.mjs';
import { REF, NODOI } from './refs.mjs';

const at = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const r1 = n => Math.round(n * 10) / 10;
// a clickable part: transparent hit box first (it takes the hover outline), then the drawing
const hot = (info, [x, y, w, h], inner, extra = '') => `<g class="hot" data-info="${at(info)}"${extra}><rect class="hitb" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${inner}</g>`;
const T = (x, y, s, cls = 'ss', a = 'middle', ex = '') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}"${ex}>${s}</text>`;

// ======================= Figure 1: the device line-up =======================
const FL = 318; // floor
const SLOT = [68, 192, 316, 440, 568];
function aidsFig() {
  const cane = `<path class="dv" d="M70 312V146Q70 126 88 126H98"/><rect class="dvr" x="84" y="121" width="20" height="10" rx="4"/>` +
    [250, 262, 274].map(y => `<circle class="dvh" cx="70" cy="${y}" r="2.2"/>`).join('') + `<rect class="dvr" x="64" y="306" width="12" height="12" rx="3"/>`;
  const quad = `<path class="dv" d="M192 296V146Q192 126 210 126H220"/><rect class="dvr" x="206" y="121" width="20" height="10" rx="4"/>` +
    `<rect class="dvf" x="170" y="294" width="46" height="8" rx="3"/>` +
    [[176, 170], [188, 186], [198, 200], [210, 214]].map(([a, b]) => `<path class="dv thin" d="M${a} 302L${b} 314"/><rect class="dvr" x="${b - 4}" y="312" width="8" height="6" rx="2"/>`).join('');
  const walker = `<path class="dv" d="M300 172V294M334 172V312M300 172H334M300 238H334"/><rect class="dvr" x="312" y="166" width="26" height="10" rx="4"/>` +
    `<circle class="dvw" cx="300" cy="306" r="12"/><circle class="dvh" cx="300" cy="306" r="2.5"/><rect class="dvr" x="326" y="311" width="18" height="7" rx="3"/>`;
  const rollator = `<path class="dv" d="M418 292L424 182L458 162M458 162L464 292M424 182H458"/><rect class="dvr" x="452" y="155" width="24" height="10" rx="4"/>` +
    `<path class="dv thin" d="M474 162q10 10 0 20"/><rect class="dvf" x="420" y="224" width="44" height="8" rx="3"/><rect class="dvb" x="424" y="238" width="36" height="22" rx="3"/>` +
    `<circle class="dvw" cx="416" cy="304" r="14"/><circle class="dvw" cx="466" cy="304" r="14"/><circle class="dvh" cx="416" cy="304" r="2.5"/><circle class="dvh" cx="466" cy="304" r="2.5"/>`;
  const chair = `<circle class="dvw" cx="582" cy="270" r="48"/><circle class="dvw thin" cx="582" cy="270" r="40"/><circle class="dvh" cx="582" cy="270" r="3"/>` +
    `<path class="dv" d="M528 240H596M598 240L604 168H618M538 212H594M544 212V240M530 240L526 296"/><rect class="dvf" x="530" y="232" width="66" height="8" rx="3"/>` +
    `<circle class="dvw" cx="526" cy="306" r="11"/><path class="dv" d="M526 286H508"/><path class="dv thin" d="M556 246L548 260"/>`;
  const box = i => [SLOT[i] - 60, 100, 120, 226];
  const devs = [
    ['Single-point cane', 'one hand, light', cane, 'Single-point cane|Least support. Widens the base of support and gives touch feedback from the ground; it can unload a weak or painful leg. For mild one-sided problems (knee or hip arthritis, mild imbalance). Handle at the wrist crease; held in the hand opposite the bad leg. Check the rubber tip for wear.'],
    ['Quad cane', 'broader base', quad, 'Quad cane|Four short legs give a wider base and it stands up by itself, which helps after a stroke when one hand is needed to stand up. More stable but slower and heavier than a single-point cane; all four feet must be on the floor before weight is put through it, so it is awkward on stairs.'],
    ['Walker', 'two front wheels', walker, 'Front-wheeled walker|Both arms share the load, giving much more stability and weight support than a cane. Front wheels let it glide without lifting; rear glides add friction for control. Good for weakness or poor balance in both legs and after hip or knee surgery. Same height rule (wrist crease). Hard on stairs and in small bathrooms; it needs more attention than a cane.'],
    ['Rollator', '4 wheels · seat', rollator, 'Rollator (four-wheeled walker)|Four wheels, hand brakes, a seat and a basket. Best for people with reasonable balance but limited endurance (heart failure, COPD) who need to stop and rest. It rolls easily, so it gives less weight support than a two-wheeled walker. Lock both brakes before sitting, and never push it while someone sits on it. Needs hand strength and the understanding to use the brakes.'],
    ['Wheelchair', 'seated mobility', chair, 'Wheelchair|For people who cannot walk safely or far enough. Self-propelled chairs have large rear wheels with hand rims; transport chairs have small wheels and need a helper; a lower seat lets someone propel with one arm and one leg after a stroke. A pressure-redistributing cushion protects the skin. Lock the brakes and swing the footrests away before every transfer. Keep walking short distances with therapy if possible.']
  ];
  const g = devs.map(([n, s, art, info], i) => `<g data-s="${i + 1}">` + hot(info, box(i), art) + T(SLOT[i], 342, n, 'sh') + T(SLOT[i], 358, s) + '</g>').join('');
  const OV = [
    ['oa', 0, 'Knee OA, one side', 'One painful knee: a cane in the opposite hand unloads it.'],
    ['hemi', 1, 'Stroke, one side', 'One-sided weakness: a quad cane stands alone and gives a wider base.'],
    ['both', 2, 'Both legs weak', 'Needs both arms to lean on: a front-wheeled walker.'],
    ['endur', 3, 'Heart failure / COPD', 'Steady but short of breath: a rollator with a seat to rest on.'],
    ['nowalk', 4, 'Cannot walk safely', 'Unsafe or too slow to walk far: a wheelchair for distance.']
  ];
  const ovs = OV.map(([k, i, , line]) => `<g data-ov="${k}"><rect class="ovring" x="${SLOT[i] - 62}" y="96" width="124" height="272" rx="12"/>` +
    T(SLOT[i], 112, '✓ best fit', 'sl okt') + T(320, 386, line, 'sl') + '</g>').join('');
  const svg = T(320, 30, 'Choose the least device that makes walking safe', 'sh') +
    `<path class="ln" d="M40 66H600" stroke="var(--arrow)" marker-end="url(#faids-k)" marker-start="url(#faids-k)"/>` +
    T(40, 56, 'Least support, fastest', 'ss', 'start') + T(600, 56, 'Most support, slowest', 'ss', 'end') +
    `<path class="floor" d="M16 ${FL}H624"/>` + g + ovs;
  return pfig({
    id: 'pf-aids', title: 'Mobility aids: click a device', tag: 'Clickable devices · patient overlays', w: 640, h: 400, svg, prefix: 'faids',
    steps: [
      ['Cane', 'The lightest aid: widens the base of support and unloads one leg. One free hand remains.'],
      ['Quad cane', 'A wider base that stands by itself. More stable, slower, awkward on stairs.'],
      ['Front-wheeled walker', 'Both arms bear weight. Much more stable; the front wheels let it glide instead of being lifted.'],
      ['Rollator', 'Four wheels, brakes and a seat: for endurance more than weight support. Lock the brakes before sitting.'],
      ['Wheelchair', 'For distance or when walking is unsafe. A cushion protects the skin; brakes on before every transfer.']
    ],
    overlays: OV.map(([k, , l, line]) => [k, l, line]),
    label: 'Mobility aids from least to most support',
    desc: 'Five mobility aids drawn side by side from least to most support: a single-point cane, a quad cane with four short feet, a front-wheeled walker with front wheels and rear glides, a rollator with four wheels, brakes, a seat and a basket, and a wheelchair with large rear wheels, hand rims, small front casters and footrests. Each device can be selected for its uses, fitting and pitfalls. Patient overlays mark the best fit for one-sided knee arthritis, one-sided weakness after a stroke, weakness in both legs, limited endurance and inability to walk safely.',
    cap: '<b>Click or tab to any device</b> for who it suits, how to fit it and what goes wrong. Step through the line-up, or pick a patient to see the best fit.'
  });
}

// ======================= Figure 2: fitting a cane (height slider) =======================
// Schematic geometry: elbow flexion grows about 3° per cm the handle sits above the wrist crease (about 22° when level).
// Kept as one function so the server render and the browser update are identical.
function geom(off) {
  var L1 = 58, L2 = 76, SX = 230, SY = 96, WR = 216, FLR = 318, PX = 1.75;
  var flex = Math.max(0, Math.min(75, 22.5 + 3 * off));
  var yH = WR - off * PX;
  var th = (180 - flex) * Math.PI / 180;
  var d = Math.sqrt(L1 * L1 + L2 * L2 - 2 * L1 * L2 * Math.cos(th));
  var stoop = 0, dy = yH - SY, dx;
  if (d * d - dy * dy < 144) { dx = 12; stoop = dy - Math.sqrt(Math.max(0, d * d - 144)); dy -= stoop; } else dx = Math.sqrt(d * d - dy * dy);
  var sy = SY + stoop, hx = SX + dx, a = Math.atan2(dy, dx);
  var b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  var ex = SX + L1 * Math.cos(a - b), ey = sy + L1 * Math.sin(a - b);
  var verdict = flex < 15 ? 'low' : flex > 30 ? 'high' : 'ok';
  var ang = Math.PI - Math.min(90, flex) / 90 * Math.PI;
  return { flex: flex, yH: yH, hx: hx, sx: SX, sy: sy, ex: ex, ey: ey, stoop: stoop, floor: FLR, verdict: verdict,
    nx: 510 + 62 * Math.cos(ang), ny: 176 - 62 * Math.sin(ang) };
}
const F0 = 8; // start too tall, so the first move teaches something
const VERD = { low: ['Too short', 'Arm straight: the patient stoops and leans'], ok: ['Correct fit', 'Elbow bent about 15–30°'], high: ['Too tall', 'Elbow bent sharply: the shoulder hikes up'] };
function fitArt(G) {
  const R = r1;
  return {
    arm: `M${G.sx} ${R(G.sy)}L${R(G.ex)} ${R(G.ey)}L${R(G.hx)} ${R(G.yH)}`,
    cane: `M${R(G.hx)} ${R(G.yH)}V${G.floor - 10}`,
    grip: [R(G.hx - 10), R(G.yH - 5)],
    tip: R(G.hx - 6),
    holes: [0, 12, 24].map(k => R(G.floor - 70 + k))
  };
}
function fitFig() {
  const G = geom(F0), A = fitArt(G), V = VERD[G.verdict];
  const arcPt = f => { const a = Math.PI - f / 90 * Math.PI; return [r1(510 + 70 * Math.cos(a)), r1(176 - 70 * Math.sin(a))]; };
  const [b1x, b1y] = arcPt(15), [b2x, b2y] = arcPt(30);
  const body = `<g id="fit-body" data-s="1" transform="translate(0 ${r1(G.stoop)})">` +
    `<circle class="dvf" cx="200" cy="62" r="20"/><path class="skin" d="M172 92H228L222 206H178Z"/>` +
    `<path class="limb" d="M170 98L166 216"/><ellipse class="dvf" cx="166" cy="224" rx="6" ry="9"/></g>` +
    `<path class="limb" d="M189 206L187 312M211 206L213 312"/><ellipse class="dvf" cx="183" cy="314" rx="12" ry="5"/><ellipse class="dvf" cx="217" cy="314" rx="12" ry="5"/>`;
  const wrist = hot('Wrist crease|With shoes on, standing upright and arms relaxed at the sides, the top of the cane or walker should line up with the wrist crease (the greater trochanter is a similar landmark). Measure with the patient\'s usual shoes.', [120, 200, 70, 34],
    `<circle class="mark" cx="166" cy="216" r="5"/>`, ' data-s="2"') +
    `<path class="guide" d="M150 216H330"/>` + T(140, 220, 'Wrist crease', 'sl', 'end');
  const arm = `<path id="fit-arm" class="limb" data-s="4" d="${A.arm}"/>`;
  const cane = `<g id="fit-cane" data-s="3 5">` +
    hot('Handle|An offset handle puts the hand over the shaft, so weight goes straight down. Grip it with the elbow slightly bent, about 15–30°.', [248, 170, 64, 30], `<rect id="fit-grip" class="dvr" x="${A.grip[0]}" y="${A.grip[1]}" width="22" height="10" rx="4"/>`) +
    `<path id="fit-shaft" class="dv" d="${A.cane}"/>` +
    hot('Push-button adjuster|Most aluminium canes adjust in steps with a spring button. Make sure the button clicks fully through the hole before use.', [262, 236, 40, 40], A.holes.map((y, k) => `<circle class="dvh fit-hole" cx="${r1(G.hx)}" cy="${y}" r="2.4" data-k="${k}"/>`).join('')) +
    hot('Rubber tip|The ferrule grips the floor. Replace it when the tread is worn smooth or the metal shows through; a worn tip slides on wet floors.', [250, 296, 64, 26], `<rect id="fit-tip" class="dvr" x="${A.tip}" y="${G.floor - 12}" width="12" height="12" rx="3"/>`) + '</g>';
  const gauge = `<g data-s="3 4">` + T(510, 64, 'Elbow flexion', 'sh') +
    `<path class="gtrack" d="M440 176A70 70 0 0 1 580 176"/><path class="gband" d="M${b1x} ${b1y}A70 70 0 0 1 ${b2x} ${b2y}"/>` +
    T(430, 194, '0°', 'ss') + T(590, 194, '90°', 'ss') + T(438, 140, '15–30°', 'ss okt', 'end') +
    `<path id="fit-needle" class="needle" d="M510 176L${r1(G.nx)} ${r1(G.ny)}"/><circle class="dvh" cx="510" cy="176" r="5"/>` +
    `<text id="fit-deg" x="510" y="214" class="sh big" text-anchor="middle">${Math.round(G.flex)}°</text>` +
    `<text id="fit-v" x="510" y="244" class="sh v-${G.verdict}" text-anchor="middle">${V[0]}</text>` +
    `<text id="fit-v2" x="510" y="262" class="ss" text-anchor="middle">${V[1]}</text></g>`;
  const ovs = `<g data-ov="side"><path class="limb bad" d="M189 206L187 312"/>` + T(110, 290, 'Painful right knee', 'sl', 'end') + T(200, 344, 'Cane goes in the opposite (left) hand', 'sl') + T(200, 360, 'and moves forward with the bad leg', 'ss') + '</g>' +
    `<g data-ov="wrong"><path class="ghost" d="M150 230V308"/><rect class="ghostf" x="140" y="226" width="20" height="8" rx="3"/>` + T(110, 260, '✗ Same side', 'sl badt', 'end') + T(200, 344, 'Same-side cane: the body leans onto the bad leg', 'sl') + T(200, 360, 'and the base of support narrows', 'ss') + '</g>' +
    `<g data-ov="stairs"><path class="dv thin" d="M440 384H480V370H520V356H560V342H600"/>` + T(520, 300, 'Up with the good leg', 'sl okt') + T(520, 316, 'Down with the cane and bad leg', 'sl') + T(200, 344, 'Stairs: use the rail and the cane together', 'sl') + '</g>' +
    `<g data-ov="gait">` + T(520, 300, '1 · cane + weak leg', 'sl') + T(520, 318, '2 · strong leg steps through', 'sl') + T(200, 344, 'Cane and the weak leg move together', 'sl') + T(200, 360, 'then the strong leg steps past', 'ss') + '</g>';
  const svg = body + `<path class="floor" d="M60 ${FL}H360"/>` + wrist + cane + arm + gauge + ovs;
  return pfig({
    id: 'pf-fit', title: 'Fit the cane: drag the height', tag: 'Height slider · use and stairs overlays', w: 640, h: 400, svg, prefix: 'ffit',
    steps: [
      ['Stand tall', 'Usual shoes on, standing upright, arms relaxed at the sides.'],
      ['Find the landmark', 'The wrist crease (or the greater trochanter) marks where the handle should sit.'],
      ['Set the height', 'Adjust the push-button until the handle is level with the wrist crease. Try the slider below.'],
      ['Check the elbow', 'Gripping the handle, the elbow should bend about 15–30°. Straight means too short; sharply bent means too tall.'],
      ['Walk with it', 'Cane in the hand opposite the weak or painful leg; the cane and that leg move forward together.']
    ],
    overlays: [
      ['side', 'Which hand?', 'Hold the cane opposite the bad leg: it widens the base and shifts load off that leg.'],
      ['wrong', 'Wrong side', 'A cane on the same side makes the patient lean toward the painful leg.'],
      ['stairs', 'Stairs', 'Up with the good, down with the bad: lead up with the strong leg, lead down with the cane and weak leg.'],
      ['gait', 'Walking pattern', 'Two-point pattern: cane and weak leg together, then the strong leg.']
    ],
    label: 'Fitting a cane to the wrist crease and checking elbow flexion',
    desc: 'A standing person holds a single-point cane in the left hand. A dashed line marks the height of the wrist crease with the arm relaxed. The cane handle, push-button adjuster and rubber tip can be selected. A slider below the figure raises or lowers the handle: the arm bends to reach it, and a gauge on the right shows elbow flexion against the target band of 15 to 30 degrees, with a written verdict of too short, correct or too tall. Overlays show which hand to use, the wrong side, the stair rule and the walking pattern.',
    cap: '<b>Move the slider</b> under the picture to set the cane height and watch the elbow. Click the handle, adjuster, tip or wrist crease for details.'
  }).replace('<div class="pcap"', `<div class="fitctl" data-fit><label for="fit-range">Handle height versus wrist crease</label><input id="fit-range" type="range" min="-12" max="12" step="1" value="${F0}" aria-valuetext="${F0} cm above the wrist crease"><output for="fit-range" id="fit-out">+${F0} cm</output>` +
    `<span class="fit-pre" role="group" aria-label="Preset heights"><button type="button" data-v="-8">Too short</button><button type="button" data-v="0">Correct</button><button type="button" data-v="10">Too tall</button></span><small class="fit-note">Schematic: the angle shows the direction of change, not a measurement.</small></div><div class="pcap"`);
}
const fitScript = () => `<script>(function(){
var geom=${geom.toString()};
var VERD=${JSON.stringify(VERD)};
var f=document.getElementById('pf-fit');if(!f)return;var r=document.getElementById('fit-range'),o=document.getElementById('fit-out'),$=function(i){return document.getElementById(i)};
var R=function(n){return Math.round(n*10)/10};
function set(v){var G=geom(v),V=VERD[G.verdict];
 $('fit-arm').setAttribute('d','M'+G.sx+' '+R(G.sy)+'L'+R(G.ex)+' '+R(G.ey)+'L'+R(G.hx)+' '+R(G.yH));
 $('fit-shaft').setAttribute('d','M'+R(G.hx)+' '+R(G.yH)+'V'+(G.floor-10));
 $('fit-grip').setAttribute('x',R(G.hx-10));$('fit-grip').setAttribute('y',R(G.yH-5));$('fit-tip').setAttribute('x',R(G.hx-6));
 f.querySelectorAll('.fit-hole').forEach(function(h){h.setAttribute('cx',R(G.hx));});
 $('fit-body').setAttribute('transform','translate(0 '+R(G.stoop)+')');
 $('fit-needle').setAttribute('d','M510 176L'+R(G.nx)+' '+R(G.ny));
 $('fit-deg').textContent=Math.round(G.flex)+'°';
 var t=$('fit-v');t.textContent=V[0];t.setAttribute('class','sh v-'+G.verdict);$('fit-v2').textContent=V[1];
 var s=(v>0?'+':'')+v+' cm';o.textContent=s+' · '+V[0];r.setAttribute('aria-valuetext',(v?Math.abs(v)+' cm '+(v<0?'below':'above')+' the wrist crease':'level with the wrist crease')+': '+V[0]);}
r.addEventListener('input',function(){set(+r.value)});
f.querySelectorAll('.fit-pre button').forEach(function(b){b.addEventListener('click',function(){r.value=b.dataset.v;set(+b.dataset.v)})});
set(+r.value);
function place(){var c=f.querySelector('.fitctl'),w=f.querySelector('.pfig-svgwrap');if(c&&w&&w.nextSibling!==c)w.parentNode.insertBefore(c,w.nextSibling);}
if(document.readyState==='complete')place();else addEventListener('load',place);})();</script>`;

// ======================= Figure 3: the bathroom =======================
function homeFig() {
  const toilet = hot('Raised toilet seat with arms|Adds height so the hips stay above the knees when sitting and standing; the arms give something to push up from. Useful after hip surgery, with weak thighs or arthritic knees. Fit it securely and check the height against the patient.', [52, 196, 126, 48],
    `<rect class="dvx" x="68" y="222" width="94" height="14" rx="5"/><path class="dv" d="M60 268V206H82M170 268V206H148"/>`, ' data-s="1" data-ovhide="haz"');
  const toiletBase = `<rect class="dvf" x="84" y="150" width="62" height="66" rx="5"/><path class="dvf" d="M74 238L90 318H140L156 238Z"/><rect class="dvf" x="72" y="236" width="86" height="6" rx="3"/>`;
  const gbT = hot('Grab bar beside the toilet|A bar fixed into the wall studs takes full body weight; towel rails, soap dishes and toilet-roll holders do not. Placement is best set by an occupational therapist.', [176, 176, 84, 30],
    `<path class="bar" d="M184 190H252"/><circle class="dvh" cx="184" cy="190" r="4"/><circle class="dvh" cx="252" cy="190" r="4"/>`, ' data-s="1 4" data-ovhide="haz"');
  const night = hot('Night light|Most falls in the bathroom happen at night on the way to the toilet. A motion or plug-in night light lights the path; a bedside commode or urinal helps with urgency.', [258, 276, 36, 34],
    `<rect class="dvx" x="268" y="284" width="16" height="20" rx="4"/>`, ' data-s="5"');
  const reach = hot('Reacher|A long-handled grabber picks things up without bending: useful after hip replacement and with poor balance. An occupational therapist can also supply a sock aid and long-handled sponge.', [222, 196, 44, 124],
    `<path class="dv thin" d="M236 316L252 214"/><path class="dv thin" d="M249 222l10 -4M252 214l-6 -8M252 214l6 -8"/>`, ' data-s="5"');
  const tub = `<rect class="dvf" x="330" y="236" width="282" height="82" rx="8"/><path class="dv thin" d="M336 244H606"/>`;
  const bench = hot('Tub transfer bench|Straddles the tub wall: sit down outside the tub, then slide across and lift the legs over, so no one has to step over the tub wall. Use with a hand-held shower and non-slip strips in the tub.', [296, 196, 136, 124],
    `<rect class="dvx" x="304" y="214" width="116" height="12" rx="4"/><path class="dv" d="M312 226V318M326 226V236M392 226V236M410 226V236M410 214V176"/>`, ' data-s="2" data-ovhide="haz"');
  const gbInfo = 'Grab bars at the tub|A vertical bar at the entry steadies the step in and out; a horizontal bar along the wall helps when sitting and standing. Fix into studs or with rated anchors.';
  const gbTub = hot(gbInfo, [338, 114, 28, 96], `<path class="bar" d="M352 124V200"/><circle class="dvh" cx="352" cy="124" r="4"/><circle class="dvh" cx="352" cy="200" r="4"/>`, ' data-s="4" data-ovhide="haz"') +
    hot(gbInfo, [504, 192, 94, 24], `<path class="bar" d="M512 204H588"/><circle class="dvh" cx="512" cy="204" r="4"/><circle class="dvh" cx="588" cy="204" r="4"/>`, ' data-s="4" data-ovhide="haz"');
  const shower = hot('Hand-held shower|A shower head on a hose lets the person wash while seated on the bench and keeps the water where it is wanted. Set the water heater to a safe temperature to avoid scalds.', [446, 64, 54, 176],
    `<path class="dv thin" d="M470 70V170"/><rect class="dvx" x="462" y="78" width="16" height="26" rx="5"/><path class="hose" d="M470 104C452 150 500 190 486 236"/>`, ' data-s="3" data-ovhide="haz"');
  const labels = `<g data-ovhide="haz">` + T(115, 140, 'Raised seat, arms', 'sl') + T(218, 172, 'Grab bar', 'sl') + T(230, 262, 'Reacher', 'sl', 'end') + T(276, 342, 'Night light', 'sl') +
    T(352, 106, 'Grab bars', 'sl') + T(322, 342, '↑ Transfer bench', 'sl', 'start') + T(486, 92, 'Hand-held shower', 'sl', 'start') + '</g>';
  const haz = `<g data-ov="haz"><rect class="dvf" x="72" y="230" width="86" height="6" rx="3"/><path class="bad bar" d="M188 190H248"/><path class="towel" d="M196 190V220H240V190"/>` +
    `<rect class="rug" x="176" y="320" width="120" height="10" rx="2"/>` +
    T(115, 140, '✗ Low seat, nothing to push on', 'sl badt') + T(218, 172, '✗ Towel rail', 'sl badt') + T(236, 350, '✗ Loose rug', 'sl badt') + T(470, 186, '✗ Stepping over the tub wall', 'sl badt') +
    T(470, 284, '✗ Standing in a wet tub', 'sl badt') + '</g>';
  const nightOv = `<g data-ov="night">` + [[-1, -1], [0, -1.2], [1, -1], [1.3, 0], [-1.3, 0]].map(([dx, dy]) => `<path class="ray" d="M${276 + dx * 14} ${294 + dy * 14}l${dx * 12} ${dy * 12}"/>`).join('') +
    `<path class="path" d="M290 330C230 350 160 344 120 322"/>` + T(206, 376, 'Lit path from the bed to the toilet', 'sl okt') + T(470, 284, 'Commode or urinal by the bed if urgency', 'sl') + '</g>';
  const svg = `<rect class="wall" x="16" y="16" width="608" height="302"/><rect class="flr" x="16" y="318" width="608" height="66"/>` +
    toiletBase + toilet + gbT + reach + night + tub + bench + gbTub + shower + labels + haz + nightOv;
  return pfig({
    id: 'pf-home', title: 'Bathroom safety: click the equipment', tag: 'Clickable equipment · hazard overlays', w: 640, h: 400, svg, prefix: 'fhome',
    steps: [
      ['Toilet', 'A raised seat with arms and a grab bar make sitting and standing safer.'],
      ['Getting into the tub', 'A transfer bench means no one steps over the tub wall.'],
      ['Washing seated', 'A hand-held shower lets the person wash while sitting on the bench.'],
      ['Grab bars', 'Bars fixed into the wall take body weight; towel rails do not.'],
      ['Light and reach', 'A night light lights the way to the toilet; a reacher avoids bending.']
    ],
    overlays: [
      ['haz', 'Hazards', 'The same bathroom without equipment: low seat, towel rail, loose rug, stepping over the tub wall.'],
      ['night', 'Night-time', 'Night-time toileting is a common time to fall: light the path and bring the toilet closer.']
    ],
    label: 'A bathroom fitted with safety equipment',
    desc: 'A bathroom seen from the front. On the left, a toilet with a raised seat and armrests and a grab bar on the wall beside it; a reacher leans on the wall and a night light is plugged in near the floor. On the right, a bathtub with a transfer bench straddling the tub wall, a vertical grab bar at the entry, a horizontal grab bar along the wall and a hand-held shower on a slide bar. Each item can be selected. A hazards overlay removes the equipment and marks a low toilet seat, a towel rail used as a grab bar, a loose rug and stepping over the tub wall; a night-time overlay shows a lit path to the toilet.',
    cap: '<b>Click or tab to any piece of equipment</b> for what it does and who needs it. Overlay the hazards to see the same room without it.'
  });
}

export const mob = () => section({
  id: 'geri-mob', label: 'Section 9', title: 'Mobility aids and home safety',
  t30: [
    'Most people with a cane or walker were never taught to use it, and many devices are the wrong height or worn out: check the device at every visit.',
    'Choose by need: one arm for balance → cane; both arms to bear weight → walker; endurance → rollator with a seat; unsafe to walk → wheelchair.',
    'Fit: the handle sits at the wrist crease with the arms relaxed; the elbow bends about 15–30° when gripping.',
    'A cane goes in the hand opposite the weak or painful leg and moves with that leg. Stairs: up with the good, down with the bad.',
    'Order physical therapy to choose, fit and train, and occupational therapy for bathroom and home equipment.'
  ],
  body: '<div class="grid2">' + card('Choosing a device', ul([
    'Ask: does the patient need one arm (balance, one painful leg) or both arms (weight bearing, poor balance in both legs)?',
    'Then: is the problem balance, strength or endurance? Endurance points to a rollator with a seat.',
    'Check cognition, vision and hand strength: rollator brakes and walkers both need attention.',
    'Look at the home: stairs, narrow doors and small bathrooms limit walkers and wheelchairs.',
    'A device does not replace treatment: strength and balance exercise and the fall work-up still apply.'
  ])) + card('Ordering it (US)', ul([
    'Write the device, the diagnosis, the mobility limitation it addresses and how long it is needed.',
    'Ask physical therapy to choose and fit the device and teach its use; ask occupational therapy about bathroom and home equipment.',
    'Medicare Part B covers canes, walkers and wheelchairs as durable medical equipment for use at home; power wheelchairs and scooters need a documented face-to-face mobility examination. <!-- VERIFY: current CMS DME coverage and the face-to-face requirement for power mobility devices -->',
    'Grab bars, raised toilet seats and bath benches are often not covered; a bedside commode usually is. <!-- VERIFY: Medicare coverage of bathroom safety equipment versus commodes -->',
    'In hospital: if the patient walks with a device at home, have it (or a matched one) at the bedside from day 1.'
  ])) + '</div>' +
    card('Device by device', table(['Device', 'Gives', 'Best for', 'Fit and use', 'What goes wrong'], [
      ['Single-point cane', 'Wider base, touch feedback, unloads one leg', 'One-sided arthritis, mild imbalance', 'Handle at wrist crease; opposite hand; moves with the bad leg', 'Wrong height or side; worn tip; borrowed from a relative'],
      ['Quad cane', 'Wider base; stands by itself', 'One-sided weakness after stroke', 'All four feet on the floor before loading; opposite hand, like a cane', 'Slow; trips on the base; awkward on stairs'],
      ['Crutches', 'Arms bear weight and propel', 'Short-term non-weight-bearing in fitter patients', 'Weight on the hands, not the armpits', 'High energy cost; armpit pressure can injure nerves; few frail older adults manage them'],
      ['Front-wheeled walker', 'Both arms bear weight; glides', 'Weakness or poor balance in both legs; after hip or knee surgery', 'Handles at wrist crease; step into the frame, not behind it', 'Pushed too far ahead; trouble in small rooms and on stairs'],
      ['Rollator', 'Wheels, brakes, a seat to rest', 'Good balance, poor endurance (heart failure, COPD)', 'Lock both brakes before sitting', 'Rolls away if brakes are off; less weight support; someone pushed while seated on it'],
      ['Wheelchair', 'Seated mobility for distance', 'Cannot walk safely or far enough', 'Pressure cushion; brakes on and footrests away before transfers', 'Pressure injury; loss of remaining walking ability if used for everything']
    ])),
  figs: [aidsFig(), fitFig(), homeFig()],
  after: fitScript(),
  wrong: [
    ['Device height matches the arm', 'Cane or walker too tall or too short', 'Borrowed or never adjusted', 'Stooping, shoulder pain, unsteady gait', 'Measure to the wrist crease at every visit'],
    ['Cane opposite the bad leg', 'Cane on the same side', 'Narrow base, trunk leans onto the painful leg', 'More pain and instability', 'Opposite hand, moving with the bad leg'],
    ['Walking with attention to spare', 'Falls with the device', 'Devices need attention and strength; dual tasking in dementia', 'Trips on the walker or quad-cane base', 'PT training; simplest device that is safe'],
    ['Rollator parked with brakes on', 'Rollator rolls away when sitting', 'Brakes not locked; poor hand strength or understanding', 'Fall backwards onto the floor', 'Lock both brakes; choose a two-wheeled walker if unable'],
    ['Skin tolerates short sitting', 'Pressure injury in a wheelchair user', 'Long sitting without cushion or weight shifts', 'Sacral or ischial ulcer', 'Pressure-redistributing cushion; regular weight shifts']
  ],
  boxes: {
    pearl: ['Watch the patient walk into the room with the device: height, side, tip and technique take 30 seconds to check.'],
    pit: ['Telling a patient to "use a walker" without a PT referral: many end up with the wrong device, the wrong height and no training.'],
    hy: ['Up with the good, down with the bad: the strong leg leads going up stairs; the cane and weak leg lead going down.']
  },
  case: { title: 'The borrowed cane', stem: 'A 79-year-old woman with right knee osteoarthritis has fallen twice. She walks with her late husband\'s cane, held in her right hand; with it she has to raise her shoulder to reach the handle.', qa: [
    ['What is wrong with the device?', 'It is too tall (the handle should be at her wrist crease, with the elbow bent about 15–30°) and in the wrong hand: it belongs in the left hand, moving with the right leg.'],
    ['What else?', 'A physical therapy referral to fit the cane and train gait and stairs, a check of the rubber tip, and the full fall work-up: drugs, orthostatic blood pressure, vision, feet and footwear, home hazards, and strength and balance exercise.']
  ] },
  quiz: { title: 'Mobility aids quiz', qs: [
    { stem: 'With the patient standing in shoes, arms relaxed, the cane handle should line up with the:', opts: ['Elbow', 'Wrist crease', 'Fingertips', 'Iliac crest'], ans: 'b', exp: 'Wrist crease; the elbow then bends about 15–30° when gripping.' },
    { stem: 'Painful right knee. The cane goes in the:', opts: ['Right hand', 'Left hand', 'Either hand', 'Dominant hand'], ans: 'b', exp: 'Opposite hand, advanced with the painful leg.' },
    { stem: 'Climbing stairs with a cane, which leads?', opts: ['The weak leg', 'The cane', 'The strong leg', 'Both feet together'], ans: 'c', exp: 'Up with the good, down with the bad.' },
    { stem: 'Heart failure: good balance, but has to stop and rest after 50 metres. Best device:', opts: ['Single-point cane', 'Rollator with a seat', 'Quad cane', 'Axillary crutches'], ans: 'b', exp: 'Endurance problem: a rollator with a seat and brakes.' },
    { stem: 'Before sitting on a rollator seat, the patient should:', opts: ['Push it against the wall only', 'Lock both brakes', 'Fold the seat', 'Turn it sideways'], ans: 'b', exp: 'Unlocked rollators roll away.' }
  ] },
  links: '<a href="#geri-falls">falls and frailty</a> · <a href="#geri-immob">immobility and pressure injury</a> · <a href="#geri-periop">hip fracture and surgery</a>',
  sources: [NODOI.bradley, NODOI.vanhook, REF.bateni, REF.wgfalls]
});

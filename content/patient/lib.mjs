// Patient Education Diagrams: black-and-white drawing toolkit.
// Every diagram is a function returning { w, h, body, labels } where body is SVG markup (line art, no colour)
// and labels are [text, anchorX, anchorY, side?]. The page composer turns labels into blank write-in lines
// (page 1) and printed labels (page 2, the clinician's key).
import { loadAnatomy } from '../../build/lib.mjs';
import { smooth, poly, r1 } from '../../build/author/svg.mjs';
export { smooth, poly, r1 };

export const INK = '#1a1a1a', MID = '#555', LIGHT = '#9a9a9a', PAPER = '#ffffff';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export { esc };

// ---------- primitives ----------
export const P = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 1.8}" stroke-linecap="${o.cap || 'round'}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.extra || ''}/>`;
export const A = (d, o = {}) => P(d, { fill: PAPER, ...o });                                  // closed outline with white fill
export const C = (x, y, r, o = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${o.fill || PAPER}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 1.8}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const E = (x, y, rx, ry, o = {}) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${o.fill || PAPER}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 1.8}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${r1(x)} ${r1(y)})"` : ''}/>`;
export const R = (x, y, w, h, o = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.rx ?? 6}" fill="${o.fill || PAPER}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 1.8}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const Ln = (x1, y1, x2, y2, o = {}) => P(`M${r1(x1)} ${r1(y1)} L${r1(x2)} ${r1(y2)}`, o);
export const T = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.size || 13}" font-weight="${o.weight || 400}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${o.italic ? ' font-style="italic"' : ''}>${s}</text>`;
/** hollow tube along a path (vessel, bowel, airway) */
export const tube = (d, w, o = {}) => P(d, { sw: w + 1.6, stroke: o.stroke || INK }) + P(d, { sw: Math.max(w - 1.6, 0.8), stroke: PAPER });
/** connected hollow tubes: every wall is drawn before every lumen, so branches and junctions open into one another.
 *  segs: [[d, width, cap?]] for a tube, or ['area', d] for a closed sac (gallbladder, bladder) that opens into the tubes.
 *  o.wall = wall thickness (default 1.8) */
export const tubes = (segs, o = {}) => { const wl = o.wall ?? 1.8, ink = o.stroke || INK;
  const outer = ([d, w, cap]) => d === 'area' ? `<path d="${w}" fill="${ink}" stroke="${ink}" stroke-width="${wl * 2}" stroke-linejoin="round"/>` : P(d, { sw: w + wl * 2, stroke: ink, cap });
  const inner = ([d, w, cap]) => d === 'area' ? `<path d="${w}" fill="${PAPER}" stroke="none"/>` : P(d, { sw: Math.max(w, 0.8), stroke: PAPER, cap });
  return segs.map(outer).join('') + segs.map(inner).join(''); };
/** arrow with a filled head */
export function arrow(x1, y1, x2, y2, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = o.head || 9, s = o.sw ?? 1.8;
  const hx = x2 - Math.cos(a) * L, hy = y2 - Math.sin(a) * L;
  const p1 = [hx + Math.sin(a) * L * 0.5, hy - Math.cos(a) * L * 0.5], p2 = [hx - Math.sin(a) * L * 0.5, hy + Math.cos(a) * L * 0.5];
  return Ln(x1, y1, hx, hy, { sw: s, dash: o.dash, stroke: o.stroke }) + `<path d="M${r1(x2)} ${r1(y2)} L${r1(p1[0])} ${r1(p1[1])} L${r1(p2[0])} ${r1(p2[1])} Z" fill="${o.stroke || INK}"/>`;
}
/** curved arrow through a control point */
export function carrow(x1, y1, cx, cy, x2, y2, o = {}) {
  const a = Math.atan2(y2 - cy, x2 - cx), L = o.head || 9;
  const hx = x2 - Math.cos(a) * L, hy = y2 - Math.sin(a) * L;
  const p1 = [hx + Math.sin(a) * L * 0.5, hy - Math.cos(a) * L * 0.5], p2 = [hx - Math.sin(a) * L * 0.5, hy + Math.cos(a) * L * 0.5];
  return P(`M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(hx)} ${r1(hy)}`, { sw: o.sw ?? 1.8, dash: o.dash }) + `<path d="M${r1(x2)} ${r1(y2)} L${r1(p1[0])} ${r1(p1[1])} L${r1(p2[0])} ${r1(p2[1])} Z" fill="${INK}"/>`;
}
/** blank write-in line */
export const blank = (x, y, len, o = {}) => Ln(x, y, x + len, y, { sw: o.sw ?? 1, stroke: o.stroke || MID });
/** ruled lines block */
export const rules = (x, y, w, n, gap = 26) => Array.from({ length: n }, (_, i) => blank(x, y + i * gap, w)).join('');
export const box = (x, y, s = 14) => R(x, y, s, s, { rx: 2, sw: 1.4 });
/** wrap text into lines of at most n characters */
export function wrap(s, n) {
  const out = []; let cur = '';
  for (const w of String(s).split(/\s+/)) { if ((cur + ' ' + w).trim().length > n) { if (cur) out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur); return out;
}
export const Tm = (x, y, s, n, o = {}) => wrap(s, n).map((l, i) => T(x, y + i * (o.lh || (o.size || 13) * 1.3), esc(l), o)).join('');

// ---------- label layout (gutter columns, like the atlas explorers) ----------
/** labels: [text, ax, ay, side?] → [{text, ax, ay, tx, ty, side}] stacked in left/right gutters without overlap. */
export function layout(labels, { w, h, gutter = 128, top = 20, gap = 22 }) {
  const items = labels.map(([text, ax, ay, side]) => ({ text, ax, ay, side: side || (ax < w / 2 ? 'L' : 'R') }));
  for (const side of ['L', 'R']) {
    const col = items.filter(l => l.side === side).sort((a, b) => a.ay - b.ay);
    let prev = -Infinity;
    for (const l of col) { l.ty = Math.max(l.ay, prev + gap, top); prev = l.ty; }
    let over = (col.length ? col[col.length - 1].ty : 0) - (h - 12);
    for (let i = col.length - 1; i >= 0 && over > 0; i--) { col[i].ty -= over; over = i > 0 ? col[i - 1].ty - (col[i].ty - gap) : 0; }
    col.forEach(l => { l.tx = side === 'L' ? gutter : w - gutter; });
  }
  return items;
}
/** render laid-out labels: blank lines (mode 'blank') or printed text (mode 'key'). */
export function drawLabels(items, mode, { lineLen = 112 } = {}) {
  return items.map((l, i) => {
    const edge = l.side === 'L' ? l.tx + 4 : l.tx - 4;
    let s = `<circle cx="${r1(l.ax)}" cy="${r1(l.ay)}" r="2.6" fill="${INK}"/>` + Ln(l.ax, l.ay, edge, l.ty, { sw: 0.9, stroke: MID });
    const x0 = l.side === 'L' ? l.tx - lineLen : l.tx, num = `<text x="${r1(l.side === 'L' ? l.tx - lineLen - 4 : l.tx + lineLen + 4)}" y="${r1(l.ty + 4)}" font-size="9" fill="${LIGHT}" text-anchor="${l.side === 'L' ? 'end' : 'start'}">${i + 1}</text>`;
    if (mode === 'blank') s += blank(x0, l.ty + 3, lineLen, { sw: 1.1, stroke: INK }) + num;
    else s += T(l.side === 'L' ? l.tx : l.tx, l.ty + 1, esc(l.text), { size: 12, anchor: l.side === 'L' ? 'end' : 'start' });
    return s;
  }).join('');
}

// ---------- atlas geometry → line art ----------
const THIN = new Set(['wall', 'bile', 'lead', 'flow', 'pduct', 'urine', 'conduit']);
function drawBase(b, kind, ghosts) {
  const t = b.type || 'path';
  if (kind === 'ghost' || kind === 'ghostOutline') {   /* removed or bypassed structures: hidden, or a light dashed outline on surgery sheets */
    if (!ghosts) return '';
    const g = { sw: 1.3, stroke: MID, dash: '5 4' };
    if (t === 'area') return P(b.d, g);
    if (t === 'rect') return R(b.x, b.y, b.w, b.h, { rx: b.rx || 0, fill: 'none', ...g });
    if (t === 'circle') return C(b.x, b.y, b.r, { fill: 'none', ...g });
    if (t === 'path' && b.d) { const w = b.w || 14; return w >= 6 ? P(b.d, { sw: w + 1.6, stroke: MID, dash: '7 5', cap: 'butt' }) + P(b.d, { sw: Math.max(w - 1.6, 0.8), stroke: PAPER }) : P(b.d, g); }
    return '';
  }
  if (t === 'area') return A(b.d, { sw: 1.6 });
  if (t === 'rect') return R(b.x, b.y, b.w, b.h, { rx: b.rx || 0, sw: 1.6 });
  if (t === 'circle') return b.w ? `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="none" stroke="${INK}" stroke-width="${Math.min(b.w, 2.2)}"/>` : C(b.x, b.y, b.r, { sw: 1.5 });
  if (t === 'point') return C(b.x, b.y, 4, { sw: 1.5 });
  if (t === 'staple') return P(b.d, { sw: 1.2, dash: '5 4', stroke: MID });
  if (t === 'dots') return b.pts.map(p => C(p[0], p[1], b.r, { sw: 1.2 })).join('');
  if (t === 'lams') return Ln(b.x1, b.y1, b.x2, b.y2, { sw: 2 });
  const w = b.w || 14;
  if (w >= 6 && !THIN.has(kind)) return tube(b.d, w);
  return P(b.d, { sw: Math.max(1.3, Math.min(w, 2.4)), dash: ['flow', 'graft'].includes(kind) ? '6 4' : null });
}
/** Trace an atlas anatomy view. opts: only/drop (base ids), keepLabels/dropLabels (targets), keepText/dropText (label text), relabel {old: new}, add (labels), extra (svg) */
export function fromAtlas(spec, viewId, opts = {}) {
  const D = loadAnatomy(spec);
  const v = D.views.find(x => x.id === viewId);
  if (!v) throw new Error('no view ' + spec + ':' + viewId);
  let layers = v.svgLayers;
  if (opts.only) layers = layers.filter(l => opts.only.includes(l.base));
  if (opts.drop) layers = layers.filter(l => !opts.drop.includes(l.base));
  const used = new Set(layers.map(l => l.base));
  let labels = v.labels.filter(l => !l.target || used.has(l.target));
  if (opts.keepLabels) labels = labels.filter(l => opts.keepLabels.includes(l.target));
  if (opts.dropLabels) labels = labels.filter(l => !opts.dropLabels.includes(l.target));
  if (opts.keepText) labels = labels.filter(l => opts.keepText.includes(l.text));
  if (opts.dropText) labels = labels.filter(l => !opts.dropText.includes(l.text));
  const rel = opts.relabel || {};
  const [, , W, H] = (D.viewBox || '0 0 680 460').split(' ').map(Number);
  return {
    w: W, h: H,
    body: (opts.under || '') + layers.map(l => drawBase(D.base[l.base], l.kind, opts.ghosts)).join('') + (opts.extra || ''),
    labels: [...labels.map(l => [rel[l.text] || l.text, l.x, l.y, l.side]), ...(opts.add || [])],
    gutter: 124
  };
}

// ---------- flowcharts ----------
/** nodes: {id, x, y, w, h, title, lines, note}; edges: [from, to, opts]. Titles print on both pages; lines are for writing. */
export function flow(nodes, edges = [], { w = 680, h = 820, extra = '' } = {}) {
  const N = Object.fromEntries(nodes.map(n => [n.id, n]));
  const port = (n, tx, ty) => { // point on the box border toward (tx,ty)
    const cx = n.x + n.w / 2, cy = n.y + n.h / 2, dx = tx - cx, dy = ty - cy;
    const s = Math.min(Math.abs((n.w / 2) / (dx || 1e-6)), Math.abs((n.h / 2) / (dy || 1e-6)));
    return [cx + dx * s, cy + dy * s];
  };
  let s = '';
  for (const [a, b, o = {}] of edges) {
    const na = N[a], nb = N[b];
    const ca = [na.x + na.w / 2, na.y + na.h / 2], cb = [nb.x + nb.w / 2, nb.y + nb.h / 2];
    const p1 = o.from || port(na, ...(o.via || cb)), p2 = o.to || port(nb, ...(o.via || ca));
    s += o.via ? carrow(p1[0], p1[1], o.via[0], o.via[1], p2[0], p2[1], { dash: o.dash }) : arrow(p1[0], p1[1], p2[0], p2[1], { dash: o.dash });
    if (o.label) s += `<rect x="${r1((p1[0] + p2[0]) / 2 - o.label.length * 3.4 - 4)}" y="${r1((p1[1] + p2[1]) / 2 - 11)}" width="${r1(o.label.length * 6.8 + 8)}" height="16" fill="${PAPER}"/>` + T((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 + 1, esc(o.label), { size: 11, italic: true });
  }
  for (const n of nodes) {
    s += R(n.x, n.y, n.w, n.h, { rx: n.round ?? 10, sw: n.bold ? 2.4 : 1.8, dash: n.dashed ? '6 4' : null });
    let y = n.y + 20;
    if (n.title) { s += Tm(n.x + n.w / 2, y, n.title, Math.max(10, Math.floor(n.w / 7.4)), { size: 13, weight: 600 }); y += 17 * Math.max(1, Math.ceil(n.title.length / Math.max(10, Math.floor(n.w / 7.4)))) - 3; }
    if (n.note) { s += Tm(n.x + n.w / 2, y, n.note, Math.max(10, Math.floor(n.w / 6.4)), { size: 11, fill: MID, italic: true }); y += 15; }
    const nl = n.lines ?? Math.max(0, Math.floor((n.y + n.h - y - 8) / 22));
    for (let i = 0; i < nl; i++) s += blank(n.x + 12, y + 14 + i * 22, n.w - 24);
  }
  return { w, h, body: s + extra, labels: [] };
}

// ---------- tables / worksheets ----------
/** table(x, y, colW[], rowH, rows, header[]) with empty cells for writing; cells may contain text */
export function table(x, y, cols, rowH, nRows, header = [], cells = []) {
  const W = cols.reduce((a, b) => a + b, 0), H = rowH * (nRows + (header.length ? 1 : 0));
  let s = R(x, y, W, H, { rx: 4, sw: 1.6 });
  let cx = x; cols.slice(0, -1).forEach(c => { cx += c; s += Ln(cx, y, cx, y + H, { sw: 1 }); });
  for (let i = 1; i < nRows + (header.length ? 1 : 0); i++) s += Ln(x, y + i * rowH, x + W, y + i * rowH, { sw: i === 1 && header.length ? 1.6 : 0.8, stroke: i === 1 && header.length ? INK : MID });
  if (header.length) { let hx = x; header.forEach((t, i) => { s += Tm(hx + cols[i] / 2, y + rowH / 2 + 4 - (t.length > cols[i] / 7 ? 6 : 0), t, Math.floor(cols[i] / 7), { size: 12, weight: 600, lh: 13 }); hx += cols[i]; }); }
  cells.forEach(([r, c, t, o = {}]) => { const tx = x + cols.slice(0, c).reduce((a, b) => a + b, 0); const ty = y + (r + (header.length ? 1 : 0)) * rowH; s += T(tx + (o.center ? cols[c] / 2 : 8), ty + rowH / 2 + 4, esc(t), { size: o.size || 12, anchor: o.center ? 'middle' : 'start', weight: o.weight || 400 }); });
  return s;
}

// ---------- path sampling (absolute M / L / C only) ----------
/** points [{x, y, nx, ny}] every `step` units along a path, with the unit normal at each point */
export function along(d, step = 20) {
  const tok = d.match(/[MLC]|-?\d*\.?\d+/g); let i = 0, cur = [0, 0], cmd = 'M'; const segs = [];
  const num = () => +tok[i++];
  while (i < tok.length) {
    if (/[MLC]/.test(tok[i])) cmd = tok[i++];
    if (cmd === 'M') { cur = [num(), num()]; cmd = 'L'; continue; }
    if (cmd === 'L') { const a = cur, p = [num(), num()]; segs.push(t => [a[0] + (p[0] - a[0]) * t, a[1] + (p[1] - a[1]) * t]); cur = p; continue; }
    if (cmd === 'C') { const a = cur, c1 = [num(), num()], c2 = [num(), num()], b = [num(), num()];
      segs.push(t => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * b[k]); }); cur = b; }
  }
  const pts = []; segs.forEach(f => { for (let k = 0; k < 60; k++) pts.push(f(k / 60)); }); if (segs.length) pts.push(segs[segs.length - 1](1));
  const out = []; let acc = 0;
  for (let k = 1; k < pts.length; k++) {
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], L = Math.hypot(x1 - x0, y1 - y0); if (!L) continue;
    acc += L; if (acc >= step) { acc = 0; out.push({ x: x1, y: y1, nx: -(y1 - y0) / L, ny: (x1 - x0) / L }); }
  }
  return out;
}

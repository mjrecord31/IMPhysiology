// SVG helpers for computed physiology figures.
export const r1 = n => Math.round(n * 10) / 10;

/** Linear scale. */
export const scale = (d0, d1, r0, r1_) => v => r0 + (v - d0) / (d1 - d0) * (r1_ - r0);

/** Smooth path through points (Catmull–Rom → cubic Bézier). tension 0..1 (0.5 default). */
export function smooth(pts, t = 0.5) {
  if (pts.length < 2) return '';
  let d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3];
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}
/** Polyline path. */
export const poly = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join(' L');

export const text = (x, y, s, cls = 'ss', anchor = 'middle', extra = '') => `<text x="${r1(x)}" y="${r1(y)}" class="${cls}" text-anchor="${anchor}"${extra}>${s}</text>`;
export const line = (x1, y1, x2, y2, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${extra}/>`;
export const g = (attrs, inner) => `<g${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join('')}>${inner}</g>`;
export const path = (d, cls, extra = '') => `<path d="${d}" class="${cls}"${extra}/>`;
/** Arrow line with a marker from markers(prefix). */
export const arrow = (x1, y1, x2, y2, prefix, kind = 'k', cls = 'ln', extra = '') =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls}${kind !== 'k' ? ' ' + kind : ''}" style="${kind === 'k' ? 'stroke:var(--arrow);' : ''}" marker-end="url(#${prefix}-${kind})"${extra}/>`;
/** Rounded box with centered 1–2 line label. */
export function box(x, y, w, h, lines, cls = 'box', tcls = 'sl', extra = '') {
  const L = [].concat(lines);
  const t = L.map((s, i) => text(x + w / 2, y + h / 2 + 4 + (i - (L.length - 1) / 2) * 14, s, tcls)).join('');
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="8" class="${cls}"${extra}/>` + t;
}
/** Axes with ticks. */
export function axes({ x0, x1, y0, y1, xt = [], yt = [], xl, yl, fx = v => v, fy = v => v }) {
  let s = line(x0, y1, x1, y1, ' style="stroke:var(--c-mut)" stroke-width="1.2"') + line(x0, y0, x0, y1, ' style="stroke:var(--c-mut)" stroke-width="1.2"');
  xt.forEach(v => { s += line(fx(v), y1, fx(v), y1 + 4, ' style="stroke:var(--c-mut)"') + text(fx(v), y1 + 16, v); });
  yt.forEach(v => { s += line(x0 - 4, fy(v), x0, fy(v), ' style="stroke:var(--c-mut)"') + text(x0 - 7, fy(v) + 4, v, 'ss', 'end'); });
  if (xl) s += text((x0 + x1) / 2, y1 + 32, xl);
  if (yl) s += text(x0 - 34, (y0 + y1) / 2, yl, 'ss', 'middle', ` transform="rotate(-90 ${r1(x0 - 34)} ${r1((y0 + y1) / 2)})"`);
  return s;
}
/** Animated dot that travels along a path (SMIL; paused when motion is off). */
export const tracer = (d, dur = 3, cls = '') => `<circle r="6" class="ptrace${cls ? ' ' + cls : ''}" aria-hidden="true"><animateMotion dur="${dur}s" repeatCount="indefinite" path="${d}"/></circle>`;

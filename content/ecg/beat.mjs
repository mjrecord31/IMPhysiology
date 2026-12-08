// Synthetic ECG complex generator (schematic, original). Amplitudes in mV, times in ms from the start of the beat.
import { poly } from '../../build/author/svg.mjs';

const G = (t, c, sd, a) => a * Math.exp(-((t - c) ** 2) / (2 * sd * sd));
const sig = x => 1 / (1 + Math.exp(-x));

/** Voltage of one beat at time t.
 * o: p (P amplitude), pr (QRS onset, ms), w (QRS width), q, r, s, r2 (second R), rpos/r2pos (fraction of QRS),
 *    st (ST shift), t (T amplitude), t2 (second, later T lobe), tw (T width), tpos (T peak after J), u, prd (PR depression), delta */
export function volt(t, o = {}) {
  const pr = o.pr ?? 160, w = o.w ?? 90, J = pr + w;
  let v = 0;
  if (o.p !== 0) v += G(t, pr - 105, 18, o.p ?? 0.14);
  if (o.prd) v += o.prd * sig((t - (pr - 60)) / 6) * (1 - sig((t - pr) / 4));
  if (o.delta) v += o.delta * Math.max(0, Math.min(1, (t - (pr - 50)) / 50)) * (1 - sig((t - pr - 10) / 3));
  if (o.q) v += G(t, pr + w * 0.12, w * 0.07, -o.q);
  v += G(t, pr + w * (o.rpos ?? 0.38), w * (o.rw ?? 0.11), o.r ?? 1);
  if (o.s) v += G(t, pr + w * (o.spos ?? 0.7), w * (o.sw ?? 0.1), -o.s);
  if (o.r2) v += G(t, pr + w * (o.r2pos ?? 0.82), w * 0.09, o.r2);
  if (o.st) v += o.st * sig((t - J) / 5) * (1 - sig((t - J - (o.tpos ?? 170) - 30) / 25));
  v += G(t, J + (o.tpos ?? 170), o.tw ?? 42, o.t ?? 0.3);
  if (o.t2) v += G(t, J + (o.tpos ?? 170) + 70, 30, o.t2);
  if (o.u) v += G(t, J + (o.tpos ?? 170) + 150, 30, o.u);
  return v;
}
/** SVG path for one beat at (x0, y0): xs px per ms, ys px per mV, len ms. */
export function beat(x0, y0, o = {}, xs = 0.2, ys = 34, len = 640) {
  const pts = [];
  for (let t = 0; t <= len; t += 2) pts.push([x0 + t * xs, y0 - volt(t, o) * ys]);
  return poly(pts);
}
/** a rhythm strip: beats at given start times (ms) */
export function strip(x0, y0, starts, o = {}, xs = 0.2, ys = 34, total = 3000) {
  const pts = [];
  for (let t = 0; t <= total; t += 3) {
    let v = 0; for (const s of starts) if (t >= s - 200 && t < s + 700) v += volt(t - s, typeof o === 'function' ? o(s) : o);
    pts.push([x0 + t * xs, y0 - v * ys]);
  }
  return poly(pts);
}

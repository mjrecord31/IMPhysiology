// Shared builder for stepwise box-and-arrow physiology figures (core physiology additions, 2026-12).
// nodes: [{x,y,w,h,t:[lines],cls?,tcls?,s?}]; arrows: [[x1,y1,x2,y2,kind?,s?]]; ovs: [{k,l,cap,ring:[x,y,w,h]|[[..],..],l1,l2}];
// notes: [[s, l1, l2]] step boxes at the bottom; extra: raw svg placed under the nodes.
import { pfig } from '../../build/author/html.mjs';
import { box, g } from '../../build/author/svg.mjs';
import { arr, sumBox, stepBox } from '../renal/phys-a.mjs';

export function flowFig({ id, P, title, tag, w = 640, bottom, nodes = [], arrows = [], ovs = [], notes = [], extra = '', top = '', steps, label, desc, cap }) {
  const OVK = ovs.map(o => o.k).join(' ');
  let s = extra;
  for (const a of arrows) { const [x1, y1, x2, y2, kind = 'k', st] = a; const el = arr(x1, y1, x2, y2, P, kind); s += st ? g({ 'data-s': st }, el) : el; }
  for (const n of nodes) { const el = box(n.x, n.y, n.w, n.h, n.t, n.cls || 'box', n.tcls || 'sl'); s += n.s ? g({ 'data-s': n.s }, el) : el; }
  s += top;
  for (const [st, l1, l2] of notes) s += stepBox(st, OVK, bottom, l1, l2, w);
  for (const o of ovs) {
    const rings = (Array.isArray(o.ring[0]) ? o.ring : [o.ring]).map(([x, y, rw, rh]) => `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="8" class="ovfill"/>`).join('');
    s += g({ 'data-ov': o.k }, rings) + sumBox(o.k, bottom, o.l1, o.l2, w);
  }
  return pfig({ id, prefix: P, title, tag, w, h: bottom + 56, label, desc, svg: s, steps, overlays: ovs.map(o => [o.k, o.l, o.cap]), cap });
}

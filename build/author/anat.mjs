// Anatomy authoring: compact view definitions → schema v5 objects, with automatic gutter label layout.
// Labels sit in a left gutter (right-aligned at x=124) or right gutter (left-aligned at x=552), sorted by
// anchor height and pushed apart so they never overlap (build/smoke.mjs then measures real text boxes).
export const GUTTER = { L: 124, R: 552, gap: 19, top: 18, bottom: 452, mid: 340 };

export function layoutLabels(raw) {
  const items = raw.map(([text, target, x, y, side]) => ({ text, target: target || undefined, x, y, side: side || (x < GUTTER.mid ? 'L' : 'R') }));
  for (const side of ['L', 'R']) {
    const col = items.filter(l => l.side === side).sort((a, b) => a.y - b.y);
    let prev = -Infinity;
    for (const l of col) { l.ty = Math.max(l.y + 4, prev + GUTTER.gap, GUTTER.top); prev = l.ty; }
    // if the column overflows the bottom, push it back up
    let over = (col.length ? col[col.length - 1].ty : 0) - GUTTER.bottom;
    for (let i = col.length - 1; i >= 0 && over > 0; i--) {
      col[i].ty -= over;
      if (i > 0) over = col[i - 1].ty - (col[i].ty - GUTTER.gap); else over = 0;
      if (over <= 0) break;
    }
  }
  return items.map(l => ({ text: l.text, x: l.x, y: l.y, tx: GUTTER[l.side], ty: Math.round(l.ty), side: l.side, ...(l.target ? { target: l.target } : {}) }));
}

const T = { E: 'early (<30 d)', L: 'late (months–years)', A: 'any time' };
/** v({...}) → schema view. layers: [[base, kind, over?]]; anast: [[x,y,name,type?]]; labels: [[text, target, x, y, side?]];
 *  impl.complications: [[text, 'E'|'L'|'A']] */
export function v(o) {
  const out = {
    id: o.id, name: o.name, category: o.category, title: o.title || o.name, desc: o.desc, caption: o.caption, frame: o.frame, ref: o.ref,
    svgLayers: o.layers.map(([base, kind, over]) => over ? { base, kind, over: true } : { base, kind }),
    anastomoses: (o.anast || []).map(([x, y, name, type]) => type ? { x, y, name, type } : { x, y, name }),
    labels: layoutLabels(o.labels || []),
    texts: o.texts || [], notes: o.notes || [], effects: o.effects || [], table: o.table || {}
  };
  if (o.indication) out.indication = o.indication;
  if (o.impl) out.implications = {
    access: o.impl.access, imaging: o.impl.imaging,
    complications: o.impl.complications.map(([text, t]) => ({ text, timing: T[t] || t })),
    redFlags: o.impl.redFlags, ...(o.impl.tell ? { tellConsultant: o.impl.tell } : {})
  };
  if (o.links) out.links = o.links;
  return out;
}
/** effect helper: ef('p'|'c', x, y, zone, title, text) */
export const ef = (t, x, y, zone, title, text) => ({ t, x, y, zone: zone || null, title, text });

/** declutter(views, rules): drop landmark layers a view does not need.
 *  rules = { baseId: [view ids that keep it] }. Labels pointing at a dropped layer go too (the rest are re-laid out),
 *  and the dropped bases are listed in view.omit so the engine never redraws them from the reference overlay. */
export function declutter(views, rules) {
  for (const vw of views) {
    const drop = Object.keys(rules).filter(b => !rules[b].includes(vw.id) && vw.svgLayers.some(l => l.base === b));
    const omit = Object.keys(rules).filter(b => !rules[b].includes(vw.id));
    if (!omit.length) continue;
    vw.omit = omit;
    if (!drop.length) continue;
    vw.svgLayers = vw.svgLayers.filter(l => !drop.includes(l.base));
    vw.labels = layoutLabels(vw.labels.filter(l => !drop.includes(l.target)).map(l => [l.text, l.target, l.x, l.y, l.side]));
    vw.effects = vw.effects.map(e => drop.includes(e.zone) ? { ...e, zone: null } : e);
  }
  return views;
}

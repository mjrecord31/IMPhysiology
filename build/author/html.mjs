// Authoring helpers: emit the reference's physiology markup (t30, cards, pfig, pbox, pcase, pquiz, sourcebox)
// so new specialties are written as data while the rendered HTML stays identical in structure to the GI pages.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib.mjs';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = s => esc(s).replace(/'/g, '&#x27;');

/** Inline hover definition: def('TLESR', 'Transient …') */
export const def = (term, text) => `<span class="def" data-def="${attr(text)}">${term}</span>`;
export const ul = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
export const card = (h, inner) => `<div class="card"><h4>${h}</h4>${inner}</div>`;
export const table = (head, rows, cls = '') => `<div class="tablewrap"><table class="${cls}"><thead><tr>${head.map(h => '<th>' + h + '</th>').join('')}</tr></thead><tbody>${rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
export const t30 = items => `<details class="t30"><summary>Need to know in 30 seconds</summary><div><ol>${items.map(i => '<li>' + i + '</li>').join('')}</ol></div></details>`;
export const pboxes = ({ pearl, pit, hy }) => '<div class="pgrid">\n' +
  (pearl ? `<div class="pbox pearl"><b class="pk">Board Pearl</b>${ul(pearl)}</div>\n` : '') +
  (pit ? `<div class="pbox pit"><b class="pk">Common Pitfall</b>${ul(pit)}</div>\n` : '') +
  (hy ? `<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b>${ul(hy)}</div>\n` : '') + '</div>';
export const pcase = ({ title, stem, qa }) => `<details class="pcase"><summary>🩺 Clinical case: ${title}</summary><div><p>${stem}</p>${qa.map(([q, a]) => `<details class="reveal"><summary><b>${q}</b></summary><p>${a}</p></details>`).join('')}</div></details>`;
export const wrong = rows => '<h3>When it goes wrong</h3>' + table(['Normal physiology', 'Failure state', 'Pathophysiology', 'Clinical &amp; labs', 'Board pearl'], rows, 'pwrong');

/** Quiz: qs = [{stem, opts:[...], ans:'b', exp}] */
export function quiz(title, qs) {
  return `<div class="pquiz"><div class="pquiz-h"><h3>${title}</h3><span>Score: <span class="score"></span> <button type="button" class="pq-reset">Reset</button></span></div>` +
    qs.map(q => {
      if (!q.opts.some((_, i) => 'abcdefg'[i] === q.ans)) throw new Error('quiz answer not an option: ' + q.stem);
      return `<div class="pq" data-ans="${q.ans}"><p class="stem">${q.stem}</p><div class="opts">` +
        q.opts.map((o, i) => `<button type="button" data-k="${'abcdefg'[i]}">${'ABCDEFG'[i]}. ${o}</button>`).join('') +
        `</div><div class="exp" hidden><b class="v"></b>${q.exp}</div></div>`;
    }).join('') + '</div>';
}

/** Arrowhead markers in the reference's style, prefixed per figure. */
export function markers(p) {
  const m = (id, cls, style = '') => `<marker id="${p}-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${cls}"${style ? ' style="' + style + '"' : ''} /></marker>`;
  return '<defs>' + m('k', 'k', 'fill:var(--arrow)') + ['acid', 'base', 'horm', 'nerve', 'vein', 'bile', 'fat', 'panc', 'art'].map(c => m(c, c)).join('') + '</defs>';
}

/** Interactive figure. steps: [[title, desc]], overlays: [[key, label, caption, legend?]] */
export function pfig({ id, title, tag, w = 640, h = 400, label, desc, svg, steps = [], overlays = [], cap, prefix }) {
  if (!label || !desc) throw new Error('pfig ' + id + ' needs label and desc');
  const ctrl = steps.length ? `<div class="pfig-ctrl"><button type="button" data-act="prev">◀ Back</button><button type="button" data-act="play" aria-pressed="false">▶ Play</button><button type="button" data-act="next">Next ▶</button><button type="button" data-act="reset">Overview</button><span class="pstep-n pfig-tag"></span><span class="pdots" aria-hidden="true"></span></div>` : '';
  const ov = overlays.length ? `<div class="povl" role="group" aria-label="Disease and drug overlays"><span class="lab">Overlay</span><button type="button" data-ov="" aria-pressed="true">Normal</button>` +
    overlays.map(([k, l, c, lg]) => `<button type="button" data-ov="${k}" aria-pressed="false" data-cap="${attr(c)}"${lg ? ` data-legend="${attr(lg)}"` : ''}>${l}</button>`).join('') + '</div>' : '';
  const st = steps.length ? `<script type="application/json" class="psteps">${JSON.stringify(steps.map(([t, d], i) => ({ t: (i + 1) + ' · ' + t, d })))}</script>` : '';
  return `<div class="pfig" id="${id}"><div class="pfig-head"><span class="pfig-title">${title}</span><span class="pfig-tag">${tag}</span></div>` +
    `<div class="pfig-svgwrap"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${attr(label)}"><title>${esc(label)}</title><desc>${esc(desc)}</desc>${markers(prefix || id.replace(/^pf-/, 'f'))}${svg}</svg></div>` +
    ctrl + ov + `<div class="pcap" aria-live="polite">${cap}</div>${st}</div>`;
}

/** One physiology section in the reference order. */
export function section(s) {
  const parts = [`<section class="section searchable" id="${s.id}">`, `<div class="clinical-label">${s.label}</div>`, `<h2>${s.title}</h2>`];
  if (s.intro) parts.push(s.intro);
  if (s.t30) parts.push(t30(s.t30));
  if (s.body) parts.push(s.body);
  (s.figs || []).forEach(f => parts.push(f));
  if (s.after) parts.push(s.after);
  if (s.wrong) parts.push(wrong(s.wrong));
  if (s.boxes) parts.push(pboxes(s.boxes));
  if (s.case) parts.push(pcase(s.case));
  if (s.quiz) parts.push(quiz(s.quiz.title, s.quiz.qs));
  if (s.links) parts.push('<p class="note">Related: ' + s.links + '</p>');
  if (s.sources) parts.push('<div class="sourcebox"><span class="smallcaps">Sources</span><ol>' + s.sources.map(x => '<li>' + x + '</li>').join('') + '</ol></div>');
  parts.push('</section>');
  return parts.join('\n');
}

/** DOI source line. */
export const doi = (d, text) => `<a href="https://doi.org/${d}" rel="noopener" target="_blank">${text}</a>`;

/** Whole page, same shell contract as the ported GI pages. */
export function page({ spec, kind, title, topicId, topicTitle, topicSum, hero, sections, extraHead = '', extraScripts = '', filterPh }) {
  const n = sections.filter(s => /<section class="section/.test(s)).length;
  const inner = `<div class="topic" id="${topicId}" data-spec="${spec}" data-pin="open"><h3 class="topic-head"><button class="topic-toggle" type="button" aria-expanded="false" aria-controls="body-${topicId}"><span class="chev" aria-hidden="true"></span><span class="topic-title">${topicTitle}</span><span class="topic-count">${n} sections</span><span class="topic-sum">${topicSum}</span></button></h3><div class="topic-body" id="body-${topicId}" hidden>
<section class="hero searchable">
<div class="kicker">${hero.kicker}</div>
<h1>${hero.h1}</h1>
<p>${hero.p}</p>
<div class="chips">${hero.chips.map(c => `<span class="chip">${c}</span>`).join('')}<span class="chip warn">Educational summary - verify clinical details</span></div>
</section>
${sections.join('\n')}
</div></div>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<script>try{var t=localStorage.getItem('atlas-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="../assets/site.css">${extraHead}
</head><body data-spec="${spec}" data-page="${kind}" data-root="../"${filterPh ? ` data-filter-ph="${attr(filterPh)}"` : ''}>
<div class="shell"><aside data-shell="aside"></aside><main>
<div data-shell="topbar"></div>

${inner}

<div class="footer" data-shell="footer"></div>
</main></div>
<script src="../assets/manifest.js"></script>
<script src="../assets/site.js"></script>
${extraScripts}</body></html>
`;
}

export function writeOut(rel, s) {
  const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s);
  console.log('wrote', rel, (s.length / 1024).toFixed(0) + ' KB');
}

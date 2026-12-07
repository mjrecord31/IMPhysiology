// No-content-loss proof for the GI port: renders the reference and the port in a browser, expands everything
// (details, quiz explanations, every figure step/overlay/hotspot caption, every anatomy view with both
// annotation layers on, comparison table) and diffs the visible text line by line.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, DIST, serve } from './lib.mjs';

const REF = path.join(ROOT, 'reference/gi-quick-reference');
// Intentional changes (reference line → why). Anything else missing fails the check.
const ALLOWED = new Map([
  ['GI QUICK REFERENCE', 'old-site kicker (CSS uppercase) replaced with "Gastroenterology & hepatology"'],
  ['◀ BACK', 'figure controls restyled to the module-player interface (icon + "Back")'],
  ['▶ PLAY', 'figure controls restyled to the module-player interface (icon + "Play")'],
  ['NEXT ▶', 'figure controls restyled to the module-player interface ("Next" + icon)'],
  ['OVERVIEW', 'step position now shown as "Overview" / "Step n of N" in the controls row (no CSS uppercase)'],
]);

async function collect(pg, url, kind) {
  await pg.goto(url, { waitUntil: 'load' });
  await pg.waitForTimeout(200);
  return pg.evaluate(async kind => {
    const out = [];
    const push = s => { if (s) String(s).split(/\n+/).forEach(l => { l = l.replace(/\s+/g, ' ').trim(); if (l) out.push(l); }); };
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
    document.querySelectorAll('details').forEach(d => d.open = true);
    document.querySelectorAll('.pq .exp').forEach(e => e.hidden = false);
    const topic = document.querySelector('.topic');
    if (kind === 'physiology') {
      push(topic.innerText);
      document.querySelectorAll('.pfig').forEach(f => {
        const sj = f.querySelector('script.psteps'); if (sj) JSON.parse(sj.textContent).forEach(s => { push(s.t); push(s.d); });
        f.querySelectorAll('[data-cap]').forEach(b => push(b.dataset.cap));
        f.querySelectorAll('[data-info]').forEach(b => push(strip(b.dataset.info).replace('|', ' ')));
        f.querySelectorAll('svg text, svg title, svg desc').forEach(t => push(t.textContent));
        f.querySelectorAll('svg[aria-label]').forEach(t => push(t.getAttribute('aria-label')));
      });
      document.querySelectorAll('.def').forEach(d => push(d.dataset.def));
    } else {
      push(topic.innerText);
      const tp = document.getElementById('anat-tog-p'), tc = document.getElementById('anat-tog-c');
      tp.click(); tc.click();
      const showAll = document.getElementById('anat-showall'); if (showAll) showAll.click();
      push(document.querySelector('.anat-table').innerText);
      for (const b of document.querySelectorAll('.anat-btn')) {
        b.click();
        push(document.getElementById('anat-fig').querySelector('figcaption').innerText);
        document.querySelectorAll('#anat-svg text, #anat-svg title').forEach(t => push(t.textContent));
        const st = document.getElementById('anat-svg-title'); if (st) push(st.textContent);
        // the port shows marker text in a hover/focus tooltip instead of a native <title>
        document.querySelectorAll('#anat-svg .anat-mark').forEach(m => { if (m.__tip) push(m.__tip.title + ': ' + m.__tip.text); });
      }
    }
    return out;
  }, kind);
}

export async function run({ browser }) {
  const errors = [], notes = [];
  if (!fs.existsSync(REF)) { notes.push('reference not present; text diff skipped'); return { errors, notes }; }
  const ref = await serve(REF), port = await serve(DIST);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const pg = await ctx.newPage();
  const report = [];
  for (const [refPage, portPage, kind] of [['physiology.html', 'gi/physiology.html', 'physiology'], ['anatomy.html', 'gi/anatomy.html', 'anatomy']]) {
    await pg.evaluate(() => localStorage.clear()).catch(() => {});
    const a = await collect(pg, ref.url + refPage, kind);
    const b = await collect(pg, port.url + portPage, kind);
    const have = new Set(b);
    const missing = [...new Set(a)].filter(l => !have.has(l));
    const isAllowed = l => ALLOWED.has(l.toUpperCase());
    const allowed = missing.filter(isAllowed);
    const lost = missing.filter(l => !isAllowed(l));
    const added = [...new Set(b)].filter(l => !new Set(a).has(l));
    lost.forEach(l => errors.push(portPage + ': missing text: "' + l.slice(0, 140) + '"'));
    notes.push(portPage + ': ' + new Set(a).size + ' unique reference lines, ' + lost.length + ' missing, ' + allowed.length + ' intentional change(s), ' + added.length + ' added');
    report.push('## ' + portPage + '\n\nReference lines: ' + new Set(a).size + ' · Port lines: ' + new Set(b).size + ' · Missing: ' + lost.length + '\n\n' +
      (allowed.length ? 'Intentional changes:\n' + allowed.map(l => '- "' + l + '": ' + ALLOWED.get(l.toUpperCase())).join('\n') + '\n\n' : '') +
      (added.length ? 'Added in the port:\n' + added.map(l => '- ' + l.slice(0, 160)).join('\n') + '\n' : 'Nothing added.\n') +
      (lost.length ? '\nMISSING:\n' + lost.map(l => '- ' + l.slice(0, 160)).join('\n') + '\n' : ''));
  }
  await ctx.close(); ref.close(); port.close();
  fs.writeFileSync(path.join(ROOT, 'qa/PORT_TEXT_DIFF.md'), '# GI port: visible-text diff\n\nGenerated by `build/textdiff.mjs`. Every figure step, overlay caption, hotspot, quiz explanation, `<details>` body and anatomy view (with both annotation layers) is rendered in the reference and in the port, then compared line by line.\n\n' + report.join('\n'));
  return { errors, notes };
}

// Link check over dist/: in-page anchors, cross-page anchors, external URL form (+ optional --online HEAD check).
import fs from 'node:fs';
import path from 'node:path';
import { DIST, pages, loadAnatomy } from './lib.mjs';

export async function run({ online = false } = {}) {
  const errors = [], warnings = [], notes = [];
  const idsOf = {}, html = {};
  for (const p of pages()) {
    const h = fs.readFileSync(path.join(DIST, p.rel), 'utf8'); html[p.rel] = h;
    const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
    // ids created at runtime: anatomy view buttons, explorer elements
    if (p.page === 'anatomy') { const D = loadAnatomy(p.spec); D.views.forEach(v => ids.add('anat-' + v.id)); }
    idsOf[p.rel] = ids;
  }
  const ext = new Set();
  let nInt = 0, nCross = 0;
  for (const p of pages()) {
    for (const m of html[p.rel].matchAll(/href="([^"]*)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (/^https?:/.test(href)) { ext.add(href); continue; }
      if (/^(mailto:|javascript:)/.test(href)) continue;
      const [file, hash] = href.split('#');
      if (!file) { nInt++; if (hash && !idsOf[p.rel].has(hash)) errors.push(p.rel + ': #' + hash + ' has no target'); continue; }
      const target = path.normalize(path.join(path.dirname(p.rel), file));
      nCross++;
      if (!fs.existsSync(path.join(DIST, target))) { errors.push(p.rel + ': link to missing page ' + href); continue; }
      if (hash && idsOf[target] && !idsOf[target].has(hash)) errors.push(p.rel + ': ' + href + ' has no target #' + hash);
    }
  }
  for (const u of ext) {
    try { const x = new URL(u); if (x.hostname === 'doi.org' && !/^\/10\.\d{4,9}\/\S+$/.test(decodeURIComponent(x.pathname))) errors.push('malformed DOI link ' + u); }
    catch { errors.push('malformed URL ' + u); }
  }
  if (online) {
    for (const u of ext) {
      try { const r = await fetch(u, { method: 'HEAD', redirect: 'follow' }); if (r.status >= 400) warnings.push('external ' + r.status + ': ' + u); }
      catch (e) { warnings.push('external unreachable (' + e.cause?.code + '): ' + u); }
    }
  }
  notes.push(nInt + ' in-page links, ' + nCross + ' cross-page links, ' + ext.size + ' external URLs' + (online ? ' (checked online)' : ' (form only; use --online to fetch)'));
  return { errors, warnings, notes };
}

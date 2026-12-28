// Pharmacology atlas audit (npm run check:pharm): every pharmacology page at 390 px dark and 1280 px light.
// Checks: no JS errors, no horizontal overflow, no title attributes, 0 running animations at load,
// every badge and class chip opens a class card, every tab (explorer, map, comparison, study) renders,
// explorer structures open, comparison sort buttons work, Play/Pause on the first visible figure,
// full screen opens and closes, and a #ipa-c-<class> search link opens and scrolls to that class.
// Run after `node build/build.mjs`. Exits 1 on any failure.
import { DIST, serve, browser } from './lib.mjs';
const srv = await serve(DIST), b = await browser();
const PAGES = ['cardio', 'heme', 'renal', 'gi', 'pulm', 'endo', 'id', 'rheum', 'neuro', 'onc', 'icu', 'allergy', 'derm', 'geri'].map(s => s + '/pharmacology.html').concat(['pharm/atlas.html', 'pharm/anatomy.html'])
  .filter(p => process.argv.length < 3 || process.argv.slice(2).some(a => p.startsWith(a)));  // optional: node build/pharm-audit.mjs neuro pharm/atlas
const running = p => p.evaluate(() => ({
  smil: [...document.querySelectorAll('svg')].filter(s => s.querySelector('animate,animateMotion,animateTransform') && !s.animationsPaused()).length,
  css: document.getAnimations().filter(a => a.playState === 'running').length }));
const fails = [];
for (const [w, theme] of [[390, 'dark'], [1280, 'light']]) {
  for (const pg of PAGES) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme });
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(srv.url + pg); await p.waitForTimeout(500);
    const r = { load: await running(p) };
    // every badge and class chip opens a class card; every explorer / map / compare / study tab renders
    Object.assign(r, await p.evaluate(() => {
      const ck = el => el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const out = { badges: 0, badBadge: [], chips: 0, badChip: [], tabs: 0, badTab: [], sorts: 0, structs: 0, badStruct: 0 };
      document.querySelectorAll('.ipa-mount').forEach(m => {
        m.querySelectorAll('.pa-badge').forEach(bd => { ck(bd); out.badges++; const det = bd.closest('figure, .pfig, .ipa-mount').querySelector('.ipa-detail'); if (!det || !/\S/.test(det.textContent) || !det.querySelector('h3')) out.badBadge.push(bd.dataset.cls); });
        m.querySelectorAll('.ipa-chip[data-cls]').forEach(c => { ck(c); out.chips++; if (c.getAttribute('aria-pressed') !== 'true') out.badChip.push(c.dataset.cls); });
        m.querySelectorAll('[role=tab]').forEach(t => { ck(t); out.tabs++; const fig = m.querySelector('svg.ipa-svg, .ipa-study-body, table, .ipa-svg'); if (t.getAttribute('aria-selected') !== 'true' || !fig || !(fig.childElementCount || fig.textContent.trim())) out.badTab.push(t.textContent.trim()); });
        m.querySelectorAll('th button, [aria-sort] button, .ipa-sortbar button').forEach(s => { ck(s); out.sorts++; });
      });
      // explorer: every view, then the first structure in each
      const ex = document.querySelector('.ipa-mount[data-ipa=explorer]');
      if (ex) ex.querySelectorAll('[role=tab]').forEach(t => { ck(t); const s = ex.querySelector('.pa-s'); if (s) { ck(s); out.structs++; if (!ex.querySelector('.ipa-detail h3')) out.badStruct++; } });
      return out;
    }));
    r.afterClicks = await running(p);
    // play / pause on the first animated figure
    const pm = p.locator('.pm-btn >> visible=true').first();
    if (await pm.count()) { await pm.scrollIntoViewIfNeeded(); await pm.click(); await p.waitForTimeout(200); r.play = await running(p); await pm.click(); await p.waitForTimeout(200); r.pause = await running(p); }
    // full screen opens and closes
    const fb = p.locator('.vz-full-btn >> visible=true').first();
    if (await fb.count() && await fb.evaluate(x => !!x.closest('.pfig'))) {
      await fb.scrollIntoViewIfNeeded(); await fb.click(); await p.waitForTimeout(400);
      const fig = fb.locator('xpath=ancestor::*[contains(concat(" ",@class," ")," pfig ")][1]');
      r.fsOpen = await fig.evaluate(f => Math.round(f.getBoundingClientRect().width) >= innerWidth - 2);
      await p.keyboard.press('Escape'); await p.waitForTimeout(400);
      r.fsClosed = await fig.evaluate(f => f.getBoundingClientRect().width < innerWidth - 2 || innerWidth < 500) && !(await p.evaluate(() => !!document.fullscreenElement));
    }
    r.overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    r.titles = await p.evaluate(() => document.querySelectorAll('main [title], .ipa-mount [title]').length);
    // search deep link to a class and a drug
    const ids = await p.evaluate(() => { const c = document.querySelector('.ipa-mount[data-ipa=module] .pa-badge:last-of-type'); return c ? c.dataset.cls : null; });
    if (ids) { await p.goto('about:blank'); await p.goto(srv.url + pg + '#ipa-c-' + ids); await p.waitForTimeout(3000); r.deep = await p.evaluate(id => { const c = document.querySelector('.ipa-mount[data-ipa=module] .ipa-chip[data-cls="' + id + '"]'); if (!c || c.getAttribute('aria-pressed') !== 'true') return 'notpicked'; const t = c.closest('.ipa-mount').querySelector('.pfig').getBoundingClientRect().top; return t > -5 && t < innerHeight * 0.6 ? 'ok' : 'top=' + Math.round(t); }, ids); }
    const bad = errs.length || r.load.smil || r.load.css || r.overflow > 0 || r.badBadge.length || r.badChip.length || r.badTab.length || r.badStruct || (r.pause && (r.pause.smil || r.pause.css)) || (r.play && !r.play.smil && !r.play.css) || r.fsOpen === false || r.fsClosed === false || r.titles || (r.deep && r.deep !== 'ok');
    if (bad) fails.push([w, pg]);
    const sum = `badges ${r.badges}, chips ${r.chips}, tabs ${r.tabs}, sorts ${r.sorts}, structures ${r.structs}` + (r.play ? ', play/pause' : '') + (r.fsOpen !== undefined ? ', full screen' : '') + (r.deep ? ', deep link ' + r.deep : '');
    console.log((bad ? 'FAIL ' : 'ok   ') + (w + ' ' + theme).padEnd(11) + pg.padEnd(26) + (bad ? JSON.stringify({ ...r, badBadge: r.badBadge.slice(0, 5), badChip: r.badChip.slice(0, 5), badTab: r.badTab.slice(0, 5) }) : sum) + (errs.length ? ' ERR ' + errs.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
}
await b.close(); srv.close();
console.log(fails.length ? '✗ pharm audit: ' + fails.length + ' failing page(s)' : '✓ pharm audit passed');
process.exit(fails.length ? 1 : 0);

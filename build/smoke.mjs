// Headless smoke tests + screenshots + browser-measured label geometry + palette contrast.
// Exported run({browser, url}) returns {errors, warnings, notes}; check.mjs orchestrates.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pages, liveSpecs } from './lib.mjs';

const SHOTS = path.join(ROOT, 'qa/screenshots');
const SAMPLE = { gi: 'secretin', cardio: 'wedge', pulm: 'auto-PEEP', renal: 'anion gap', endo: 'cortisol', devices: 'PICC', heme: 'hepcidin', id: 'sepsis', rheum: 'urate', neuro: 'Monro', derm: 'filaggrin', pharm: 'warfarin', icu: 'vasopressin', lytes: 'Winters', ecg: 'Wellens', onc: 'rasburicase', tox: 'clonus', allergy: 'icatibant', geri: 'frailty', surg: 'mastectomy', ob: 'cesarean' };            // one search term per specialty (add as specialties go live)
const WIDTHS = [390, 1440], THEMES = ['light', 'dark'];

export async function run({ browser, url, quick = false }) {
  const errors = [], warnings = [], notes = [];
  fs.mkdirSync(SHOTS, { recursive: true });
  for (const f of fs.readdirSync(SHOTS)) if (f.endsWith('.png')) fs.rmSync(path.join(SHOTS, f));
  const tag = p => p.rel.replace(/\.html$/, '').replace('/', '-');

  for (const p of pages()) {
    for (const w of WIDTHS) for (const theme of THEMES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 1000 }, colorScheme: theme, reducedMotion: 'reduce' });
      const pg = await ctx.newPage();
      const errs = [];
      pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      pg.on('pageerror', e => errs.push(String(e)));
      const at = p.rel + ' @' + w + ' ' + theme;
      await pg.goto(url + p.rel, { waitUntil: 'load' });
      await pg.waitForTimeout(150);
      // patient education gallery: cards render, search filters, the label editor opens and hides a label
      if (p.key === 'patient') {
        const n = await pg.locator('.pd-card').count();
        if (!n) errors.push(at + ': patient gallery rendered no cards');
        await pg.fill('#pd-q', 'kidney'); await pg.waitForTimeout(150);
        const k = await pg.locator('.pd-card').count();
        if (!k || k >= n) errors.push(at + ': patient gallery search did not filter (' + k + ' of ' + n + ')');
        await pg.fill('#pd-q', ''); await pg.waitForTimeout(150);
        await pg.locator('.pd-card [data-act="edit"]').first().click(); await pg.waitForTimeout(300);
        const boxes = pg.locator('#pd-v-list input');
        if (!(await boxes.count())) errors.push(at + ': label editor shows no labels');
        else { await boxes.first().uncheck(); if (!(await pg.locator('#pd-v-fig .pdl-off').count())) errors.push(at + ': unchecking a label did not hide it'); }
        await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
        if (!(await pg.locator('#pd-viewer').isHidden())) errors.push(at + ': label editor did not close on Escape');
      }
      // layout: no horizontal page scroll
      const ov = await pg.evaluate(() => document.scrollingElement.scrollWidth - window.innerWidth);
      if (ov > 1) errors.push(at + ': horizontal page overflow ' + ov + ' px');
      // theme actually applied (dark scheme → dark background)
      const bg = await pg.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const lum = lumOf(bg);
      if (theme === 'dark' ? lum > 0.2 : lum < 0.6) errors.push(at + ': body background ' + bg + ' does not match ' + theme + ' scheme');
      // contrast of key accent pairs
      const pairs = await pg.evaluate(() => { const cs = getComputedStyle(document.body); const g = n => cs.getPropertyValue(n).trim();
        return [['--blue', '--paper'], ['--btnfg', '--btn'], ['--chipfg', '--chip'], ['--blue2', '--paper'], ['--pillactfg', '--pillact']].map(([a, b]) => [a, b, g(a), g(b)]); });
      for (const [a, b, ca, cb] of pairs) {
        const r = await contrast(pg, ca, cb);
        if (r < 4.5) errors.push(at + ': contrast ' + a + ' on ' + b + ' = ' + r.toFixed(2) + ' (< 4.5)');
      }
      await pg.screenshot({ path: path.join(SHOTS, tag(p) + '-' + w + '-' + theme + '.png') });

      const full = w === 1440 && theme === 'light';     // deep interaction tests once per page
      if (full || (!quick && w === 390 && theme === 'dark')) await interact(pg, p, at, errors, notes, full, w, theme);
      if (errs.length) errors.push(at + ': console errors: ' + [...new Set(errs)].slice(0, 5).join(' | '));
      await ctx.close();
    }
  }
  return { errors, warnings, notes };

  async function interact(pg, p, at, errors, notes, full, w, theme) {
    // sidebar nav links reveal their sections
    const navIds = await pg.$$eval('#nav .subnav a[href^="#"]', as => as.map(a => a.getAttribute('href').slice(1)));
    for (const id of navIds.slice(0, full ? 99 : 2)) {
      await pg.click('#nav .subnav a[href="#' + id + '"]');
      await pg.waitForTimeout(40);
      const ok = await pg.evaluate(id => { const el = document.getElementById(id); const r = el.getBoundingClientRect(); return !el.closest('[hidden]') && r.top < innerHeight && r.bottom > 0; }, id);
      if (!ok) errors.push(at + ': nav link #' + id + ' did not reveal its section');
    }
    if (!full) {
      // phone: screenshot first figure / explorer for visual review
      const sel = p.page === 'anatomy' ? '#anat-explorer' : '.pfig';
      const el = await pg.$(sel);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        const shot = path.join(SHOTS, tag(p) + '-' + w + '-' + theme + '-first-' + (p.page === 'anatomy' ? 'explorer' : 'figure') + '.png');
        // very large pages (pharm/atlas) can stall Playwright's element-stability wait; fall back to a clipped page capture
        try { await el.screenshot({ path: shot, timeout: 10000 }); }
        catch (e) {
          const box = await el.boundingBox();
          if (!box) throw e;
          const sy = await pg.evaluate(() => scrollY);
          try {
            await pg.screenshot({ path: shot, timeout: 20000, clip: { x: Math.max(0, box.x), y: Math.max(0, box.y + sy), width: box.width, height: Math.min(box.height, 2000) }, fullPage: true });
            notes.push(at + ': first-figure capture used the clipped-page fallback');
          } catch { notes.push(at + ': first-figure review screenshot skipped (capture timed out; review image only, not a test)'); }
        }
      }
      return;
    }
    // hash deep link
    if (navIds.length) {
      const id = navIds[Math.floor(navIds.length / 2)];
      await pg.goto(url + p.rel + '#' + id); await pg.waitForTimeout(300);
      const top = await pg.evaluate(id => document.getElementById(id).getBoundingClientRect().top, id);
      if (top < -5 || top > 300) errors.push(at + ': deep link #' + id + ' landed at top=' + Math.round(top));
    }
    // theme toggle
    if (await pg.$('[data-theme-set="dark"]')) {
      await pg.click('[data-theme-set="dark"]');
      const dark = await pg.evaluate(() => document.documentElement.dataset.theme === 'dark' && localStorage.getItem('atlas-theme') === 'dark');
      if (!dark) errors.push(at + ': theme toggle did not apply/persist');
      await pg.click('[data-theme-set="auto"]');
    }
    // no native hover tooltips anywhere (title attributes)
    const nt = await pg.$$eval('[title]', es => es.map(e => e.tagName.toLowerCase() + (e.className && e.className.baseVal === undefined ? '.' + String(e.className).split(' ')[0] : '')).slice(0, 5));
    if (nt.length) errors.push(at + ': title attributes (native tooltips): ' + nt.join(', '));
    // pharmacology atlas: starts with nothing running; every class chip, badge, explorer view and structure renders its card
    if (await pg.$('.ipa-mount')) {
      const r = await pg.evaluate(() => {
        const fails = [], ok = s => s && s.trim();
        const running = document.getAnimations().filter(a => a.playState === 'running').length +
          [...document.querySelectorAll('svg')].filter(s => s.querySelector('animate,animateMotion,animateTransform') && !s.animationsPaused()).length;
        for (const m of document.querySelectorAll('.ipa-mount[data-ipa=module]')) {
          const chips = m.querySelectorAll('.ipa-chip'), badges = m.querySelectorAll('.pa-badge');
          if (!chips.length || badges.length !== chips.length) fails.push(m.dataset.mod + ': ' + badges.length + ' badges for ' + chips.length + ' classes');
          for (const c of chips) { c.click(); if (!ok((m.querySelector('.ipa-card h3') || {}).textContent) || m.querySelectorAll('.ipa-ribbon li').length !== 5) fails.push('card ' + c.dataset.cls); }
          for (const b of badges) { b.dispatchEvent(new MouseEvent('click', { bubbles: true })); if (b.getAttribute('aria-pressed') !== 'true' || !m.querySelector('[data-p].on')) fails.push('badge ' + b.dataset.cls); }
        }
        for (const ex of document.querySelectorAll('.ipa-mount[data-ipa=explorer]')) for (const t of ex.querySelectorAll('[role=tab]')) {
          t.click(); if (t.getAttribute('aria-selected') !== 'true') fails.push('tab ' + t.dataset.view);
          for (const st of ex.querySelectorAll('.pa-s')) { st.dispatchEvent(new MouseEvent('click', { bubbles: true })); if (!ok((ex.querySelector('.ipa-card h3') || {}).textContent)) fails.push('structure ' + st.dataset.s); }
        }
        return { fails, running };
      });
      if (r.running) errors.push(at + ': pharmacology atlas started with ' + r.running + ' running animations');
      if (r.fails.length) errors.push(at + ': pharmacology atlas: ' + r.fails.slice(0, 6).join('; '));
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) errors.push(at + ': horizontal overflow after using the pharmacology atlas');
    }
    // motion switch (physiology pages): turns animations off site-wide and back on, and persists
    if (await pg.$('.ux-motion')) {
      const st = () => pg.evaluate(() => [document.documentElement.classList.contains('pm-off'), localStorage.getItem('atlas-motion')]);
      const [off0] = await st();
      await pg.click('.ux-motion'); const [off1, k1] = await st();
      await pg.click('.ux-motion'); const [off2, k2] = await st();
      if (off1 === off0 || k1 !== (off1 ? 'off' : 'on') || off2 !== off0 || k2 !== (off2 ? 'off' : 'on')) errors.push(at + ': motion switch did not toggle/persist');
      const bad = await pg.$$eval('.pfig', fs => fs.filter(f => f.querySelector('.pfx,.psweep,.ptrace,.pfl-dash') && !f.querySelector('.pm-btn')).map(f => f.id));
      if (bad.length) errors.push(at + ': animated figures without a pause button: ' + bad.join(', '));
    }
    // steppers, overlays, hotspots, hormone buttons
    const figs = await pg.$$eval('.pfig[id]:not(.ipa-fig)', fs => fs.map(f => f.id));
    let nSteps = 0, nOv = 0;
    for (const id of figs) {
      const f = '#' + id + ' ';
      const n = await pg.evaluate(id => { const s = document.querySelector('#' + id + ' script.psteps'); return s ? JSON.parse(s.textContent).length : 0; }, id);
      const capText = () => pg.$eval(f + '.pcap', e => e.textContent);
      let prev = await capText();
      for (let i = 1; i <= n; i++) {
        await pg.click(f + '[data-act="next"]');
        const [label, cap, act] = await Promise.all([pg.$eval(f + '.pstep-n', e => e.textContent), capText(), pg.$$eval(f + 'svg [data-s].act', es => es.length)]);
        if (label !== 'Step ' + i + ' of ' + n) errors.push(at + ' #' + id + ': step label "' + label + '" at step ' + i);
        if (cap === prev) errors.push(at + ' #' + id + ': caption did not change at step ' + i);
        if (!act) warnings.push(at + ' #' + id + ': no highlighted element at step ' + i);
        prev = cap; nSteps++;
      }
      if (n) { await pg.click(f + '[data-act="reset"]'); }
      const ovs = await pg.$$eval(f + '.povl button[data-ov]', bs => bs.map(b => b.dataset.ov).filter(Boolean));
      for (const o of ovs) {
        await pg.click(f + '.povl button[data-ov="' + o + '"]');
        const r = await pg.evaluate(([id, o]) => { const fig = document.getElementById(id);
          const shown = [...fig.querySelectorAll('svg [data-ov]')].filter(e => e.dataset.ov.split(' ').includes(o)).every(e => e.classList.contains('show'));
          const any = fig.querySelectorAll('svg [data-ov].show, svg [data-ovhide].hid').length;
          const cap = !!fig.querySelector('.pcap .ovc');
          return { shown, any, cap, pressed: fig.querySelector('.povl button[data-ov="' + o + '"]').getAttribute('aria-pressed') }; }, [id, o]);
        if (!r.shown || !r.any || !r.cap || r.pressed !== 'true') errors.push(at + ' #' + id + ': overlay "' + o + '" toggle failed ' + JSON.stringify(r));
        nOv++;
      }
      if (ovs.length) await pg.click(f + '.povl button[data-ov=""]');
      for (const h of await pg.$$(f + '.hot')) { await h.click(); }
      for (const hb of await pg.$$(f + '.phorm button')) { await hb.click(); }
      if (await pg.$(f + '.hot')) { const c = await capText(); if (!c.trim()) errors.push(at + ' #' + id + ': hotspot left empty caption'); }
    }
    // quizzes: answer all (first wrong where possible), score updates, reset
    // quizzes are folded (optional): each starts closed, then is opened to test it
    const folds = await pg.$$eval('details.pquiz-fold', ds => ds.map(d => d.open));
    if (folds.some(o => o)) errors.push(at + ': a quiz is open by default');
    if (folds.length !== (await pg.$$('.pquiz')).length) errors.push(at + ': quiz not inside a collapsed fold');
    await pg.$$eval('details.pquiz-fold', ds => ds.forEach(d => { d.open = true; }));
    const quizzes = await pg.$$('.pquiz');
    let nQ = 0;
    for (const qz of quizzes) {
      const qs = await qz.$$('.pq');
      for (let i = 0; i < qs.length; i++) {
        const ans = await qs[i].getAttribute('data-ans');
        const pick = i === 0 ? await qs[i].$('.opts button:not([data-k="' + ans + '"])') : await qs[i].$('.opts button[data-k="' + ans + '"]');
        await pick.scrollIntoViewIfNeeded(); await pick.click(); nQ++;
        const st = await qs[i].evaluate(q => ({ exp: !q.querySelector('.exp').hidden, done: q.dataset.done, dis: [...q.querySelectorAll('.opts button')].every(b => b.disabled) }));
        if (!st.exp || !st.done || !st.dis) errors.push(at + ': quiz question did not lock/reveal ' + JSON.stringify(st));
      }
      const score = await qz.$eval('.score', e => e.textContent);
      const want = (qs.length - 1) + ' / ' + qs.length;
      if (score !== want) errors.push(at + ': quiz score "' + score + '" expected "' + want + '"');
      await (await qz.$('.pq-reset')).click();
      const s2 = await qz.$eval('.score', e => e.textContent);
      if (!s2.startsWith('0 / ')) errors.push(at + ': quiz reset failed ("' + s2 + '")');
    }
    // anatomy explorer: every view renders all its labels; modes and switches work; deep link
    if (p.page === 'anatomy') {
      const res = await pg.evaluate(async () => {
        const A = window.AtlasAnatomy, out = [];
        for (const v of A.data.views) { document.getElementById('anat-' + v.id).click();
          const n = document.querySelectorAll('#anat-labels .anat-label').length;
          if (n !== v.labels.length) out.push(v.id + ': ' + n + '/' + v.labels.length + ' labels');
          if ((document.getElementById('anat-name').firstChild||{}).textContent !== v.name) out.push(v.id + ': name not shown');
          const im = document.getElementById('anat-impl');
          if (v.implications && (im.hidden || im.querySelectorAll('dt').length < 4)) out.push(v.id + ': implications block not rendered'); }
        for (const m of ['side', 'overlay', 'diff', 'single']) { document.querySelector('.anat-mode[data-mode="' + m + '"]').click();
          if (document.querySelector('.anat-mode[data-mode="' + m + '"]').getAttribute('aria-pressed') !== 'true') out.push('mode ' + m + ' not pressed'); }
        document.getElementById('anat-' + A.data.views.find(v => v.category !== 'reference').id).click();
        ['anat-tog-p', 'anat-tog-c'].forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-checked') !== 'true') b.click(); });
        if (!document.querySelectorAll('#anat-marks .anat-mark').length) out.push('effect markers not drawn with switches on');
        ['anat-tog-p', 'anat-tog-c'].forEach(id => document.getElementById(id).click());
        return { out, n: A.data.views.length };
      });
      res.out.forEach(e => errors.push(at + ': anatomy ' + e));
      const v = await pg.evaluate(() => window.AtlasAnatomy.data.views[Math.min(6, window.AtlasAnatomy.data.views.length - 1)]);
      await pg.goto(url + p.rel + '#anat-' + v.id); await pg.waitForTimeout(250);
      const name = await pg.$eval('#anat-name', e => (e.firstChild || {}).textContent);
      if (name !== v.name) errors.push(at + ': deep link #anat-' + v.id + ' showed "' + name + '"');
      await (await pg.$('#anat-explorer')).screenshot({ path: path.join(SHOTS, tag(p) + '-' + w + '-' + theme + '-explorer-' + v.id + '.png') });
      notes.push(p.rel + ': ' + res.n + ' anatomy views rendered');
    }
    // global search: own specialty sample term; cross-spec chunk loading on the hub
    const term = p.spec ? SAMPLE[p.spec] : SAMPLE[liveSpecs()[0].id];
    if (term) {
      await pg.click('#gs-q'); await pg.fill('#gs-q', term); await pg.waitForTimeout(p.spec ? 150 : 600);
      const n = await pg.$$eval('#gs-res .gs-item', es => es.length);
      if (!n) errors.push(at + ': search "' + term + '" returned no results');
      await pg.keyboard.press('Escape');
    }
    // figure viewer: zoom in, reset, full screen, Escape; labels per figure and page-wide; table cells
    const bars = await pg.$$('.vz-bar');
    if ((figs.length || p.page === 'anatomy') && !bars.length) errors.push(at + ': no figure zoom toolbar');
    if (bars.length) {
      let zb = bars[0]; for (const x of bars) if (await x.isVisible()) { zb = x; break; } await zb.scrollIntoViewIfNeeded();
      await (await zb.$('.vz-in')).click();
      if ((await zb.$eval('.vz-pct', e => e.textContent)) === '100%') errors.push(at + ': zoom in did nothing');
      await (await zb.$('.vz-reset')).click();
      await (await zb.$('.vz-full-btn')).click();
      if (!(await pg.$('.vz-full'))) errors.push(at + ': full screen did not open');
      await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
      if (await pg.$('.vz-full')) errors.push(at + ': Escape did not close full screen');
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) errors.push(at + ': horizontal overflow after zoom');
      const lb = await zb.$('.lab-btn');
      if (lb) {
        await lb.click();
        if (!(await pg.$$eval('.lbl-hid', x => x.length))) errors.push(at + ': "Hide labels" hid nothing');
        await lb.click();
        if (await pg.$$eval('.lbl-hid', x => x.length)) errors.push(at + ': "Show labels" did not restore labels');
      }
      const bb = await zb.$('.blank-btn');
      if (bb) {
        const vis = () => pg.evaluate(() => { const t = document.querySelector('svg text.lbl-hid, .anat-label.lbl-hid text'); if (!t) return null; const c = getComputedStyle(t); return c.fill + '|' + c.stroke; });
        await lb.click();
        const off = await vis(); if (off && !/rgba\(0, 0, 0, 0\)|transparent/.test(off.split('|')[0])) errors.push(at + ': hidden label still visible: ' + off);
        await bb.click();
        if (!(await pg.evaluate(() => document.documentElement.classList.contains('lbl-blanks')))) errors.push(at + ': Show blanks did not turn on');
        await bb.click(); await lb.click();
        if (await pg.evaluate(() => document.documentElement.classList.contains('lbl-blanks'))) errors.push(at + ': Show blanks did not turn off');
      }
    }
    const glob = await pg.$('.lab-global');
    if (glob) {
      await glob.click();
      const n = await pg.evaluate(() => document.querySelectorAll('.lbl-hid, td.lab-h').length);
      if (!n) errors.push(at + ': page "Hide labels" hid nothing');
      await glob.click();
      if (await pg.evaluate(() => document.querySelectorAll('.lbl-hid, td.lab-h').length)) errors.push(at + ': page "Show all labels" did not restore');
    }
    // "/" focuses search
    await pg.click('main', { position: { x: 5, y: 5 } }).catch(() => {});
    await pg.keyboard.press('/');
    if (await pg.evaluate(() => document.activeElement.id) !== 'gs-q') errors.push(at + ': "/" did not focus search');
    if (figs.length || quizzes.length) notes.push(p.rel + ': ' + figs.length + ' figures, ' + nSteps + ' steps, ' + nOv + ' overlays, ' + nQ + ' quiz questions exercised');
    // full-page screenshots of each figure for review
    for (const id of figs) { const el = await pg.$('#' + id); await el.screenshot({ path: path.join(SHOTS, tag(p) + '-' + w + '-' + theme + '-' + id + '.png') }); }
  }
}

/** Label overlap / out-of-viewBox check with real text metrics (getBBox in SVG user units). */
export async function labels({ browser, url }) {
  const errors = [], notes = [];
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const pg = await ctx.newPage();
  for (const p of pages().filter(p => p.page === 'anatomy')) {
    await pg.goto(url + p.rel, { waitUntil: 'load' });
    const res = await pg.evaluate(() => {
      const A = window.AtlasAnatomy, out = [], vb = A.data.viewBox.split(' ').map(Number), PAD = 2;
      for (const v of A.data.views) {
        document.getElementById('anat-' + v.id).click();
        const boxes = [...document.querySelectorAll('#anat-labels .anat-label text')].map(t => { const b = t.getBBox(); return { t: t.textContent, x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height }; });
        for (const b of boxes) if (b.x0 < vb[0] || b.y0 < vb[1] || b.x1 > vb[2] || b.y1 > vb[3]) out.push(v.id + ': "' + b.t + '" outside viewBox (x ' + b.x0.toFixed(0) + '–' + b.x1.toFixed(0) + ', y ' + b.y0.toFixed(0) + '–' + b.y1.toFixed(0) + ')');
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j];
          if (a.x0 < b.x1 + PAD && b.x0 < a.x1 + PAD && a.y0 < b.y1 + PAD && b.y0 < a.y1 + PAD) out.push(v.id + ': "' + a.t + '" overlaps "' + b.t + '"'); }
      }
      return { out, n: A.data.views.length, font: getComputedStyle(document.querySelector('#anat-labels text') || document.body).fontFamily };
    });
    res.out.forEach(e => errors.push(p.rel + ': label ' + e));
    notes.push(p.rel + ': ' + res.n + ' views label-checked (font stack ' + res.font + ')');
  }
  await ctx.close();
  return { errors, notes };
}

function lumOf(rgb) { const m = rgb.match(/[\d.]+/g).map(Number); const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); }
async function contrast(pg, a, b) {
  const [ra, rb] = await pg.evaluate(([a, b]) => [a, b].map(c => { const d = document.createElement('div'); d.style.color = c; document.body.appendChild(d); const v = getComputedStyle(d).color; d.remove(); return v; }), [a, b]);
  const toRgb = s => { if (s.startsWith('rgb')) return s; const m = s.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/); return m ? 'rgb(' + m.slice(1, 4).map(x => Math.round(x * 255)).join(',') + ')' : s; };
  const la = lumOf(toRgb(ra)), lb = lumOf(toRgb(rb));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

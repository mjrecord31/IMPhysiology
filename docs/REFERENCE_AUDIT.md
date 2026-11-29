# Reference audit: `reference/gi-quick-reference/`

Audited 2026-11-29. Files studied: `physiology.html` (411 KB), `anatomy.html` (414 KB), `index.html` (651 KB, clinical topics, being dropped), `search-index.js` (735 KB).

Everything new reuses these patterns. Where I plan to change something, the change and the reason are listed in **§10 Deviations** and repeated in `ARCHITECTURE.md`.

---

## 1. Overall structure

All three pages share the same skeleton:

```
<head> <style> …46.7 KB, byte-identical on all three pages… </style>
<body><div class="shell">
  <aside> brand · .sidetabs (page links) · #q page filter · "On this page" #nav · status note </aside>
  <main>
    <!-- GS:START --> .gs-wrap (sticky): .pagetabs + global search combobox <!-- GS:END -->
    <div class="topic" id="topic-phys" data-spec="gi" data-pin="open"> …collapsible topic panel… </div>
    <div class="footer">…</div>
  </main></div>
<div id="gi-page" data-page="physiology" hidden></div>   ← tells search which page it is on
<script src="search-index.js"></script>                   ← other pages' entries
<script> …86.7 KB, byte-identical on all three pages… </script>
```

- The **CSS and JS are identical across all three pages** (verified with `diff`). The monolith feature-detects: each block returns early if its root element is missing (`if(!dataEl)return;`, `if(!root)return;`). This makes extraction into `assets/site.css` and `assets/site.js` clean.
- Roughly 40% of the JS (42 calculator functions: `gbs`, `oak`, `meld`, `fib`…) and about 15% of the CSS (`.scorecard`, `.calcrow`, `.caat-*`, `.vid-*`, `.drug-*`, `.mmrc-*`) serve the clinical page or an older pulmonary prototype. They are **out of scope** and won't be carried over. One exception: the physiology page's own stool-osmotic-gap calculator (`#sog`), which is a physiology calculation, like the A–a gradient (see §10).
- The JS is marked with section comments (`// GS JS START`, `// ANAT JS START`, `// PHYS JS START`, `/* ANAT CSS START */`…), which give natural module boundaries.

## 2. Design tokens (CSS custom properties)

The palette is a single `:root` token set with three blocks: light; `prefers-color-scheme: dark` guarded by `:root:not([data-theme="light"])`; and an explicit `:root[data-theme="dark"]`.

```css
:root{
  --blue:#4a6b5d; --blue2:#2f4a40; --teal:#5f7b55; --ink:#1e2622; --muted:#626d66;
  --line:#dde3dc; --paper:#ffffff; --wash:#f5f6f2; --soft:#eef2ec;
  --warn:#fbf5e3; --warnline:#c49a3a; --warnfg:#6e5420;
  --danger:#f9efed; --dangerline:#b05a4f; --ok:#eff5ee; --okline:#b6d0ba;
  --purple:#f3f0f5; --purpleline:#7d6a8c;
  --h3:#3e5d4f; --sub:#5a7366; --body2:#3a4741; --note:#58645d;
  --th:#edf1ea; --thfg:#3a5547; --chip:#e7ede5; --chipfg:#3b5a4b; --chipwarn:#f6edd3;
  --btn:#f8faf7; --btnline:#c3d1c6; --btnfg:#3d6352; --hover:#edf2ec;
  --pill:#fafbf9; --pillact:#ecf3ea; --pillactline:#c1d6c3; --pillactfg:#3f6650;
  --newbg:#f6efcf; --formula:#f3f5f1; --input:#ffffff; --inputline:#c4cfc6;
  --heroA:#ffffff; --heroB:#eef3ec; --side:#2f4239; --sidefg:#dfe9e2; --divider:#34493f;
  --arrow:#889a8e; --rowalt:#f4f7f2; --rowline:#cdd8cf;
  --shadow:0 8px 28px rgba(47,66,57,.08);
}
```

- **Naming quirk:** `--blue`/`--blue2` hold the *accent* (sage green on GI). They are semantic "accent / accent-strong" slots, not literal blue. Kept for compatibility.
- **Specialty re-skin hook already exists.** There is a "pulmonary specialty palette (muted blue)" that overrides about 30 accent tokens on `.spec-pulm, .pulmchip`, again with all three light/dark/forced-dark blocks:

```css
/* ---- pulmonary specialty palette (muted blue) */
.spec-pulm,.pulmchip{--blue:#0b4f8a; --blue2:#123a63; --teal:#0f766e; --h3:#234c6e; … --ok:#edf8f4; --okline:#a8d7c5;}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .spec-pulm,…{--blue:#6fb0d8; …}}
:root[data-theme="dark"] .spec-pulm,…{--blue:#6fb0d8; …}
```

  Neutrals (`--ink`, `--paper`, `--wash`, `--warn*`, `--danger*`) are **not** overridden per specialty, so alert colours stay consistent site-wide. I keep that rule.
- **Figure tokens** are scoped to the physiology topic: `#topic-phys{--c-tis --c-tisln --c-lum --c-acid --c-base --c-bile --c-panc --c-nerve --c-art --c-vein --c-horm --c-fat --c-dim:.18}`, with dark variants.
- **Anatomy tokens** are only partly tokenized: `#anat-explorer{--anat-device --anat-sysvein --anat-mass --anat-ghost-op}` have dark variants, but most anatomy colours are **hard-coded hex in JS** (see §6.3).
- Typography: `"Segoe UI",Arial,sans-serif`, line-height 1.45; h1 32 px, section h2 29 px/800, h3 21 px; `text-wrap:balance` on headings. No web fonts.

## 3. Layout and shell components

| Class family | Role | Excerpt |
|---|---|---|
| `.shell` | 275 px sidebar + fluid main grid; collapses to one column under 980 px | `.shell{display:grid;grid-template-columns:275px minmax(0,1fr)}` |
| `aside` | Sticky full-height dark sidebar (`--side`) | `aside{position:sticky;top:0;height:100vh;background:var(--side)…}` |
| `.brand` + `small` | Site title and subtitle | `<div class="brand">GI Quick Reference<small>Composite clinical prototype</small></div>` |
| `.sidetabs` | Page links in the sidebar (`aria-current="page"`) | `<nav class="sidetabs" aria-label="Site pages"><a href="physiology.html" aria-current="page">…` |
| `.search input#q` | Per-page **filter**: hides non-matching `.searchable` sections | `<input aria-label="Filter this page" id="q" type="search">` |
| `.navtopic / .navrow / .navchev / .subnav` | Expandable topic → section list, chevron button with `aria-expanded` | `<button class="navchev" aria-expanded="true"><span class="chev"></span></button><a class="topic-main" href="#topic-phys">` |
| `.navlabel`, `.navgroup` | Small-caps sidebar headings | — |
| `main` | Safe-area-aware padding | `padding-left:max(34px, env(safe-area-inset-left,0px))` |
| `.gs-wrap` | Sticky top bar: page tabs + global search | `position:sticky;top:0;z-index:60` |
| `.pagetabs` | Pill page tabs, mirrors `.sidetabs` | `<nav class="pagetabs">…<a aria-current="page">` |
| `.topic` / `.topic-toggle` / `.topic-body` | Collapsible topic panel; open state persisted; `data-pin="open"` forces it open and hides the header | `.topic[data-pin="open"]>.topic-head{display:none}` |
| `.spec`, `.spec-head`, `.spec-actions` | Group heading with Expand/Collapse group buttons (`data-expand`/`data-collapse`) | hub pattern from `index.html` |
| `.topic-jumps` | Pill jump links grouped under a small-caps label | hub pattern |
| `.hero` | Gradient intro card: `.kicker`, `h1`, `p`, `.chips` (`.chip`, `.chip.warn`) | see §5 |
| `.section` | White content card per section; `scroll-margin-top` for deep links | `.section{border-radius:14px;padding:24px 26px}` |
| `.clinical-label` / `.kicker` | Small-caps eyebrow above h2 | `<div class="clinical-label">Organ 1</div><h2>Esophagus</h2>` |
| `.grid2 / .grid3 / .pgrid` | Card grids (pgrid = auto-fit 250 px) | — |
| `.card` | Bordered content card (h4, p, ul) | — |
| `.callout(.warn/.danger/.purple)` | Left-border callouts | `<div class="callout warn"><b>Simplified educational schematics…</b></div>` |
| `.tablewrap > table` | Horizontally scrolling bordered tables; `th` uses `--th/--thfg` | — |
| `.btn(.primary)`, `.pill(.action)`, `.flow/.arrow`, `.formula`, `.decision-*` | Generic controls / flow diagrams | — |
| `.sourcebox` | Dashed-top reference list | `<div class="sourcebox"><ol><li><a href="https://doi.org/…" rel="noopener" target="_blank">…` |
| `.footer`, `.hide`, `.note`, `.subtle`, `.smallcaps` | Utilities | — |

Responsive: 980 px (single column; sidebar becomes a static block at the top, not a drawer), 760 px, 600 px, 520 px. `prefers-reduced-motion` disables smooth scroll, chevron transitions, flow animations and the search flash.

## 4. Shell behaviours (JS)

**4.1 Collapsible topics with persistence**
```js
const STORE='pgqr-open-topics';
let openSet=new Set(); try{openSet=new Set(JSON.parse(localStorage.getItem(STORE)||'[]'))}catch(e){}
function setOpen(t,open,save){ t.classList.toggle('open',open);
  t.querySelector('.topic-toggle').setAttribute('aria-expanded',String(open));
  t.querySelector('.topic-body').hidden=!open; … }
topics.forEach(t=>{ setOpen(t,openSet.has(t.id)||t.dataset.pin==='open',false); … });
```
`data-expand="all|<spec>"` and `data-collapse` buttons act on `.topic[data-spec]`.

**4.2 Hash deep links**: `reveal(id, scroll)` opens the enclosing topic, expands its nav entry, and scrolls (smooth unless reduced motion). It is wired to in-page `a[href^="#"]` clicks (with `history.replaceState`), `hashchange`, and the initial `location.hash`.

**4.3 Page filter** (`#q`): substring match on `.searchable` sections; hides non-matching sections and topics; remembers and restores which topics were open before filtering.

**4.4 Active section highlighting**: an `IntersectionObserver` with `rootMargin:'-18% 0px -74% 0px'` toggles `.active` on `#nav .subnav a`.

**4.5 Global search** (`// GS JS START`), a self-contained IIFE:
- **Index**: built live from the DOM on page load (topics, `section.searchable[id]`, h3/h4 headings with their following ≤6 siblings, `.scorecard[id]`, `.pfig[id]` including step text and overlay captions, and every anatomy view from the JSON), then merged with `window.GI_SEARCH` (pre-exported entries for *other* pages). `window.__gsExport()` dumps the current page's entries, so `search-index.js` was generated in a browser.
- **Entry schema**: `{kind:'topic'|'section'|'heading'|'calc'|'fig'|'anat', title, crumb, body, id, w, page}`. `w` is a ranking weight (topic 3, calc 2.2, section/fig/anat 2, heading 1.4).
- **Normalization**: lower-case, strips diacritics, converts sub/superscript digits.
- **Synonyms**: GI-specific `SYN` map (`sbp→'spontaneous bacterial peritonitis'`, `rygb→'gastric bypass'`…).
- **Matching**: all terms must match; terms of three characters or fewer need word boundaries. **Scoring**: title +12, title-prefix +6, crumb +3, body count ≤8, phrase bonuses, then multiplied by `w`. Results are de-duplicated.
- **"Did you mean"**: bounded Levenshtein (≤2) against the index vocabulary.
- **UI**: ARIA combobox (`role="combobox"`, `aria-activedescendant`, `role="listbox"/"option"`), ↑/↓/Enter/Esc, `/` or Ctrl/⌘-K to focus, try-chips, "Show all N results", kind badges (`.gs-badge.k-fig` …).
- **Navigation**: same page → reveal, open matching `<details>`, `<mark class="gs-hit">` highlights, and a `.gs-flash` pulse. Cross page → stashes `{id,q,kind}` in `sessionStorage('gs-pending')` and re-runs the highlight on arrival. Anatomy hits click the view button.
- Page identity: `#gi-page[data-page]` plus a hard-coded `PAGES={clinical:'index.html',physiology:…,anatomy:…}`.

**4.6 Theme**: **No theme toggle exists.** The CSS fully supports `:root[data-theme="light"|"dark"]`, but no script sets it and no `localStorage` key is used for it. See §10.

## 5. Physiology page content pattern

Per organ section (`<section class="section searchable" id="phys-eso">`), in this order:

1. `.clinical-label` ("Organ 1") + `h2`.
2. **30-second summary**:
   ```html
   <details class="t30"><summary>Need to know in 30 seconds</summary><div><ol><li>…</li>×6</ol></div></details>
   ```
   (⚡ prefix and a Show/Hide label come from CSS `::before`/`::after`.)
3. `.grid2` of `.card`s: "Primary functions", "Anatomy that matters", "Neural control" (often with a `.tablewrap` table), hormones note.
4. Inline **definitions**: `<span class="def" data-def="…">TLESR</span>`. JS makes them focusable and shows a shared `#phys-tip` tooltip on hover, focus or tap.
5. One to three **`.pfig` interactive figures** (§5.1).
6. **"When it goes wrong"** table (`table.pwrong`: Normal physiology | Failure state | Pathophysiology | Clinical & labs | Board pearl).
7. `.pgrid` of three **`.pbox`** callouts: `.pearl` (⭐ Board Pearl), `.pit` (🚩 Common Pitfall), `.hy` (🔥 High-Yield Clinical Correlation).
8. **Clinical case**: `<details class="pcase"><summary>🩺 Clinical case: …</summary><div><p>stem</p><details class="reveal"><summary><b>Q</b></summary><p>A</p></details>×3</div></details>`.
9. **`.pquiz`** (§5.2), 4 questions per organ.

Page-level: hero with chips; `#phys-intro` ("How to use", `.phys-organs` jump cards, legend of pbox types); `#phys-50` ("GI Physiology Every IM Resident Should Know": `ol.p50` 2-column numbered list 1–50 grouped by organ h4, summary tables, a 10-question "most commonly missed" quiz, clinical-correlation table); `#phys-sources` (`.sourcebox`: 3 DOIs + 2 textbook/guideline lines + a variability disclaimer).

Inventory: 8 organ sections × (1 t30, 1 case, 1 wrong-table, 4 quiz Q) + 10 summary Q = **42 quiz questions**; **15 figures**; 19 `.def` terms.

### 5.1 `.pfig` stepper figures

```html
<div class="pfig" id="pf-swallow">
 <div class="pfig-head"><span class="pfig-title">Swallowing, peristalsis &amp; sphincters</span><span class="pfig-tag">Stepwise · animated · overlays</span></div>
 <div class="pfig-svgwrap"><svg viewBox="0 0 640 410" role="img" aria-label="…"><title>…</title><desc>…</desc>
   <defs><marker id="fe-acid" …><path class="acid"/></marker>…</defs>
   <g data-s="1">…</g>                     <!-- active on step 1 (space-separated list allowed) -->
   <g data-ovhide="achal scl">…</g>        <!-- hidden while overlay achal or scl is on -->
   <g data-ov="achal">…</g>                <!-- shown only with overlay achal -->
   <g data-only="2">…</g>                  <!-- shown only on step 2 -->
   <g class="hot" data-info="Duodenum|Iron, calcium…">…</g>   <!-- clickable hotspot -->
 </svg></div>
 <div class="pfig-ctrl"><button data-act="prev">◀ Back</button><button data-act="play" aria-pressed="false">▶ Play</button>
   <button data-act="next">Next ▶</button><button data-act="reset">Overview</button>
   <span class="pstep-n pfig-tag"></span><span class="pdots" aria-hidden="true"></span></div>
 <div class="povl" role="group" aria-label="Disease and drug overlays"><span class="lab">Overlay</span>
   <button data-ov="" aria-pressed="true">Normal</button>
   <button data-ov="achal" aria-pressed="false" data-cap="Loss of inhibitory (NO/VIP) myenteric neurons…">Achalasia</button>…</div>
 <div class="pcap" aria-live="polite"><b>Overview.</b> Press <b>Next</b> or <b>Play</b>…</div>
 <script type="application/json" class="psteps">[{"t":"1 · Oral phase (voluntary)","d":"The tongue pushes…"}, …]</script>
</div>
```

- **Step data schema**: an array of `{t: title, d: description}`. Step titles carry their own "N · " prefix.
- **Engine** (`PHYS JS`): `svg.stepping` dims every `[data-s]` to `--c-dim` (.18) and `.act` restores full opacity; `[data-ov]:not(.show){display:none}`; `.hid` for `data-ovhide`; `[data-only]:not(.show2)`. The caption shows the step text, or the hotspot info, plus an `.ovc` block with the active overlay's `data-cap`. Next/Back wrap around. Play runs every 4.2 s (6 s under reduced motion) and toggles a "❚❚ Pause" label; `svg.pauseAnimations()` under reduced motion.
- **Hormone-map variant**: `.phorm` buttons with `data-h` show `[data-h]` elements and dim `[data-hdim]`, and the caption shows `data-info` HTML.
- **Hotspots**: `.hot` elements get `tabindex=0`, `role=button`, Enter/Space activation and a `.sel` stroke highlight; `data-info="Title|description"`.
- **SVG class vocabulary**: `.tis .lum .wall .sph` (tissue), `.sl .ss .sh .ion` (text sizes), substance colours `.acid .base .bile .panc .nerve .horm .art .vein .fat` (fill and stroke; text exempt from stroke), `.ln` line, `.flow` animated dashes, `.inh` inhibition, `.xmark`, `.ovfill` (dashed disease area), `.chan`, `.box`, `.plotbg`, `.hrm-r/g/y/b`. Arrowhead `<marker>`s are generated per figure with a figure prefix (`fe-acid`, `fh-acid`…).
- Accessibility already present: `role="img"`, `<title>`, `<desc>`, `aria-live` caption, buttons with `aria-pressed`. **Gaps:** step dots are `aria-hidden` with no text alternative beyond "Step n of N" (fine); there is no keyboard shortcut for steps (buttons suffice); in a few figures colour alone distinguishes substances, though labels usually accompany them.

### 5.2 `.pquiz`

```html
<div class="pquiz"><div class="pquiz-h"><h3>Esophagus quiz</h3><span>Score: <span class="score"></span> <button class="pq-reset">Reset</button></span></div>
 <div class="pq" data-ans="b"><p class="stem">A 70-year-old man has a stroke…</p>
  <div class="opts"><button data-k="a">A. Oral</button><button data-k="b">B. Pharyngeal</button>…</div>
  <div class="exp" hidden><b class="v"></b>Nasal regurgitation and cough…</div></div>…</div>
```
Engine: the first click locks the question, marks the correct answer `.ok` and the wrong pick `.bad`, reveals `.exp` with "✓ Correct" or "✗ Not quite: the answer is B", and updates "ok / total (n answered)". Reset clears everything. Answer state is not persisted.

## 6. Anatomy explorer

### 6.1 Data schema (`<script type="application/json" id="gi-anatomy-data">`, 266 KB)

```jsonc
{ "version": 4, "viewBox": "0 0 680 460",
  "base": {                                   // 245 named primitives
    "liver":     {"type":"rect","x":136,"y":28,"w":164,"h":100,"rx":38},
    "esophagus": {"d":"M340 14 L340 92","w":14},          // default type "path": stroked tube of width w
    "pouch":     {"type":"area","d":"M…Z"},               // filled shape
    // other types: point (papilla), circle (r, optional ring width w), staple, dots (pts[], r), lams (x1,y1,x2,y2)
  },
  "categories": [{"id":"reference","name":"Reference"}, {"id":"bariatric","name":"Bariatric"}, …11],
  "views": [{                                 // 69 views
    "id":"rygb", "name":"Roux-en-Y gastric bypass", "category":"bariatric",
    "title":"…", "desc":"…", "indication":"Obesity (BMI ≥35…)", "caption":"Nothing is removed: …",
    "frame":"upper",                          // layout family: upper | lower | portal | detail
    "ref":"normal",                           // matching normal-anatomy view
    "svgLayers":[{"base":"liver","kind":"liver"},{"base":"roux","kind":"roux","over":true}, …],
    "anastomoses":[{"x":364,"y":118,"name":"Gastrojejunostomy"}],
    "labels":[{"text":"Common bile duct","x":251,"y":200,"tx":124,"ty":204,"side":"L","target":"cbd"}],
    "texts":[{"x":…,"y":…,"text":"…","anchor":"middle"}],        // plain in-figure text
    "effects":[{"t":"p"|"c","x":338,"y":118,"zone":"pouch","title":"Small pouch: B12","text":"…"}],
    "notes":[{"title":"…","head":["Operation","What is done","Typical use"],"rows":[[…]]}],
    "table":{"papilla":"Yes","limbs":"Roux 75–150 cm; BP 50–150 cm","ercp":"EDGE or laparoscopy-assisted ERCP…"}
  }]
}
```

Stats: **render kinds used** (21): `native liver pancreas bile papilla vein sysvein organ ghost ghostOutline roux rouxArea staple wall device stent pduct collection mass gb cut`. Frames: upper 49, lower 6, portal 6, detail 8. Labels per view: 5–15; left gutter right-aligned at `tx=124`, right gutter left-aligned at `tx=552`. Effects per view: 3–10. Integrity: every `labels[].target` and `svgLayers[].base` exists, and every `ref` resolves (checked with a script). Estimated label boxes: **0 overlaps; 4 labels may clip the left edge** (`ltroux` "Recipient duct (tied)", `ldlt` "Recipient CBD (tied)", `achalasia` "Mucosal entry (clips)", `pegj` "Gastric port (venting)"). This was estimated at 6.4 px/char; the Phase 1 check will measure with `getBBox()` in a real browser.

### 6.2 Explorer UI (static skeleton in HTML, populated by JS)

- `#anat-cattabs`: category tabs `.anat-cattab[aria-pressed]` with a view count in `<small>`.
- `#anat-cats`: one `.anat-group[data-cat]` per category, containing `.anat-btn#anat-<id>` view buttons (ids double as deep-link targets).
- `.anat-seg` compare modes: **Single · Side by side · Overlay normal · Highlight changes** (`.anat-mode[data-mode]`), plus the `#anat-ref` "Compare with" `<select>` (optgroups per category; "Auto: <ref name>").
- `.anat-switches`: two `role="switch"` toggles, **Absorption & physiology** (`.sw-p`, numbered green circles) and **Complications & risks** (`.sw-c`, numbered red squares). They draw coloured zones under the referenced base shape plus numbered markers, and list the items in `.anat-effects`.
- `#anat-modehint` (`aria-live`) explains the current mode or why overlay is disabled (different `frame`).
- `.anat-stage`: two `<figure>`s (reference, hidden unless side-by-side; and main). Each SVG has layered groups `zones → layers → over → anast → labels → marks`, `role="img"` and `aria-labelledby` title + desc. The desc is rebuilt per view and includes the active annotations. The figcaption holds `.anat-name`, `.anat-ind` ("Why it's done:"), `.anat-caption`, `.anat-effects`, and `.anat-notes` (tables).
- `.anat-legend`: static `<li data-key>` swatches; unused keys get `.dim`.
- Below: `#anat-compare` "Papilla access & ERCP approach" table generated from `view.table`, filtered to the current category with a "Show all procedures" toggle, and the selected row highlighted.
- State persisted in `localStorage('gi-anat-ui')`: `{mode,p,c}`. Deep links: `#anat-<viewId>` (hashchange + capture-phase click handler).

### 6.3 Rendering engine details

- `drawLayer` switches on primitive type, then kind. Every layer gets an invisible wide `.anat-halo` stroke so hovering or clicking a label highlights its target (`.hl` → `stroke-opacity:.38`).
- `over:true` draws a paper-coloured "bridge" under a tube so crossings read correctly.
- Ghost = dashed `2 7` at `--anat-ghost-op`; ghostOutline = dashed outline of an area or rect; cut = dashed `6 4`; stent = translucent tube + dashed core; lams = dumbbell.
- Diff mode: layers whose `base|kind` also appear in the reference get `.same` (opacity .16). Overlay mode: reference-only layers drawn as `.anat-outline` (dashed accent).
- **Colours are hard-coded in JS**: `const C={native:'#888780',roux:'#D85A30',bile:'#639922',panc:'#EF9F27',anast:'#7F77DD',liver:'#A47B5B',…}`. Only device, sysvein, mass and ghost opacity have dark-mode tokens.
- Labels: `side==='R'` → `text-anchor:start`, leader line from `(tx∓4, ty−4)` to the anchor `(x,y)`; `.anat-leader` is dashed `3 3` in `--muted`.

## 7. Search index file (`search-index.js`)

`window.GI_SEARCH=[…]`, 735 KB, **731 entries, of which 603 are from the clinical page** (being dropped). Physiology: 79 entries; anatomy: 74. Body text is capped at 6000 characters (1500 for headings).

## 8. Content and tone patterns

- Short declarative clinical prose, arrows (→) for causation, ↑/↓, subscript/superscript Unicode (HCO₃⁻, Ca²⁺), en-dashes for ranges, units given inline.
- Captions follow "what was removed / how flow goes / what it means for access".
- Disclaimers are explicit and modest: chip "Educational summary - verify clinical details"; callout "Simplified educational schematics, not to scale"; source note on variable textbook numbers.
- Sources: DOI links via `https://doi.org/…` with `rel="noopener" target="_blank"`. **All 6 DOIs in the reference were checked against PubMed and resolve to the cited papers** (two titles are paraphrased, not verbatim: Gellért 2025 and Elsharif 2020).

## 9. Cross-page links and external references

- 13 links from physiology to the clinical page (`index.html#topic-gerd`, `#topic-cirr`, `#asc-fluid`…). **These break when the clinical page is dropped** (see the decision in `ARCHITECTURE.md` §9).
- A "Teaching videos ↗" link to an external claude.ai artifact appears in the sidebar and page tabs of every page.

## 10. Deviations I plan (reference vs this project)

| # | Reference | Planned | Why |
|---|---|---|---|
| D1 | No theme toggle (CSS hooks only) | Add Light / Dark / Auto control in the sidebar and top bar, stored in `localStorage('atlas-theme')`, applied by a tiny inline `<head>` script to avoid a flash | Requested; reuses the existing `data-theme` CSS exactly |
| D2 | Palette override via `.spec-pulm` class | Override via `body[data-spec="…"]` with the same three-block pattern | Requested; same mechanism, different selector |
| D3 | Anatomy colours hard-coded in JS | Move to `--k-*` render-kind tokens with dark variants; light values identical to today's hex | Dark-mode requirement; no visual change in light mode |
| D4 | Comparison table hard-wired to `papilla/limbs/ercp` | Table columns declared in each specialty's JSON (`compare.columns`); GI keeps those three keys and its title | Each specialty needs different columns |
| D5 | Effect toggles labelled "Absorption & physiology" | Labels declared per specialty (`effectLabels`); GI keeps its wording | Generalization |
| D6 | Search `SYN` map and `PAGES` map hard-coded for GI | Synonyms per specialty in data; page routing from a site manifest | Multi-specialty |
| D7 | Search index built from the live DOM in the browser and exported by hand | `build/search-index.mjs` drives Playwright to run the same extraction on every built page | Same algorithm, automated |
| D8 | One 735 KB index loaded on every page | Per-specialty index chunks, loaded on first focus of the search box; `--inline` embeds a trimmed index | Page-weight budget (800 KB) across 10 specialties |
| D9 | Sidebar and page tabs are static HTML per page | Rendered by `site.js` from `assets/manifest.js` plus the page's sections, with identical markup and classes | DRY across about 20 pages; the content itself stays static HTML |
| D10 | Clinical calculators, CAAT/COPD/video CSS and JS | Not carried over | Out of scope; dead code |
| D11 | Every anatomy view lacks an "Implications for the internist" block | New `implications` object (access, imaging, complications with timing, red flags) rendered under the caption | New content standard |
| D12 | Stool osmotic gap calculator on the physiology page | **Kept** (it's a physiology calculation, like A–a gradient), styled with the existing `.scorecard` | No content loss |

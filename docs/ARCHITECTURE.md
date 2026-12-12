# Architecture

Static, framework-free site. Plain HTML, CSS and vanilla JS at runtime; Node is used only for build and check scripts. No runtime CDN or network dependency. Look and interaction follow `reference/gi-quick-reference/` (see `REFERENCE_AUDIT.md`). Scope and architecture follow the project brief.

## 1. Repository layout

```
/index.html                          hub: specialty grid, global search, "how to use"
/<spec>/physiology.html              authored content (static HTML sections, inline SVG figures)
/<spec>/anatomy.html                 thin page: hero + <div data-anatomy="<spec>"> mount + sources
/assets/site.css                     tokens, shell, components (extracted from reference, deduplicated)
/assets/specs.css                    per-specialty palettes: body[data-spec="…"] overrides
/assets/site.js                      shell render, theme, topics, hash routing, page filter, nav spy,
                                     global search, stepper/overlays/hotspots, quiz, definitions
/assets/anatomy-engine.js            generic explorer (reference ANAT JS, generalized)
/assets/manifest.js                  window.ATLAS_MANIFEST: specialties, pages, palettes, order (generated)
/data/anatomy/<spec>.json            base primitives, categories, views, compare columns, synonyms
/data/anatomy/shared/<lib>.json      shared view libraries (e.g. mcs.json: ECMO, Impella, IABP)
/data/physiology/<spec>/*.json       optional external step data (only where inline gets unwieldy)
/data/schema/anatomy.schema.json     JSON Schema (documentation + used by our own validator)
/build/build.mjs                     copy → dist, wrap JSON as JS, manifest, search index, --inline
/build/validate.mjs                  schema + referential integrity
/build/labels.mjs                    label overlap / out-of-viewBox check (browser-measured)
/build/smoke.mjs                     Playwright smoke tests + screenshots
/build/links.mjs                     internal anchors, cross-spec links, external URL form
/build/weights.mjs                   page-weight report
/build/textdiff.mjs                  visible-text diff (GI port proof)
/docs/                               REFERENCE_AUDIT, ARCHITECTURE, CONTENT_PLAN, VERIFY
/qa/screenshots/                     smoke-test output (git-ignored except a sampled set)
/dist/                               built output (git-ignored)
/reference/gi-quick-reference/       untouched reference
```

Specialty ids: `gi cardio pulm renal endo heme id rheum neuro devices`.

## 2. Why the pages work offline without fetch

`fetch()` of local JSON fails under `file://` in Chromium. So authored data stays as `.json` (validated, diffable), and the build emits `dist/data/anatomy/<spec>.js` as `window.ATLAS_ANATOMY["gi"]={…}`, loaded with a plain `<script>`. Every page in `dist/` opens straight from disk. During development you work from `dist/` (`npm run build -- --watch`, or `npm run serve` for a tiny Node static server). There are no dev-time dependencies beyond Node.

## 3. Page anatomy (runtime contract)

```html
<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Cardiology physiology · IM Atlas</title>
<script>/* theme bootstrap: reads localStorage('atlas-theme') → html[data-theme] before paint */</script>
<link rel="stylesheet" href="../assets/site.css"><link rel="stylesheet" href="../assets/specs.css">
</head>
<body data-spec="cardio" data-page="physiology">
<div class="shell"><aside data-shell="aside"></aside><main>
  <div data-shell="topbar"></div>                     <!-- page tabs + global search -->
  <div class="topic" id="topic-phys" data-spec="cardio" data-pin="open"> …authored sections… </div>
</main></div>
<script src="../assets/manifest.js"></script>
<script src="../assets/site.js"></script>
</body></html>
```

- **Shell (D9).** `site.js` renders the sidebar (brand, specialty switcher, `.sidetabs`, page filter, "On this page" nav built from `section.searchable[id] > h2`, theme control) and the top bar (`.pagetabs` + global search), using the reference's exact class names and markup. Authored content stays static, so with JS off the content is still readable.
- **Topic wrapper.** The reference's `.topic[data-pin="open"]` wrapper is kept, so topic persistence, the page filter and `reveal()` work unchanged. The specialty pages use one pinned topic per page, as the reference does.
- **Figure tokens.** The reference scopes `--c-*` tokens to `#topic-phys`. They move to `body` level with per-spec additions (`--c-o2`, `--c-co2`, `--c-k`, `--c-na`, `--c-ca`, `--c-lead`, …), so any page can use them.

## 4. Theming

- **Light / Dark / Auto (D1)**: the three-way control writes `html[data-theme="light"|"dark"]`, or removes the attribute for auto. Existing CSS blocks are reused verbatim.
- **Specialty palettes (D2)**: `body[data-spec="x"]` overrides the same ~30 accent tokens the reference's pulmonary palette overrides, in the same three blocks (light, auto-dark, forced dark). Neutrals and alert colours (`--ink --paper --wash --warn* --danger*`) are never overridden. Proposed accents, all muted and clinical:

| Spec | Accent (light / dark) | Note |
|---|---|---|
| gi | sage `#4a6b5d` / `#93bba6` | unchanged from reference |
| cardio | claret `#7a3b47` / `#d79aa5` | |
| pulm | muted blue `#0b4f8a` / `#6fb0d8` | reference's existing pulmonary palette |
| renal | slate teal `#2f6670` / `#8ec4cc` | |
| endo | ochre `#7a5a22` / `#d8b878` | |
| heme | plum `#5e3f6e` / `#b9a0cc` | |
| id | olive `#5a6328` / `#bfc787` | |
| rheum | terracotta `#8a4b32` / `#e0a58b` | |
| neuro | indigo-slate `#3f4a7a` / `#a6b0e0` | |
| devices | graphite `#4a5158` / `#b4bcc4` | |

  Every palette must pass WCAG AA (4.5:1) for `--blue` on `--paper`, `--btnfg` on `--btn` and `--chipfg` on `--chip`, in both schemes. A contrast assertion runs in `npm run check`.
- **Render-kind tokens (D3)**: anatomy kinds become CSS variables on `.anat-svg`: `--k-native --k-ghost --k-graft --k-device --k-fluid --k-flow --k-arterial --k-venous --k-sysvein --k-conduit --k-lead --k-cannula --k-airway --k-urine --k-bile --k-panc --k-pduct --k-roux --k-liver --k-organ --k-mass --k-anast --k-cut --k-phys --k-comp`. GI's light values equal today's hard-coded hex, so the port looks pixel-identical in light mode. Every kind also has a non-colour cue (dash pattern, width, marker or fill pattern) and a legend entry, so colour is never the only cue.

## 5. Anatomy engine and data

`anatomy-engine.js` is the reference ANAT IIFE refactored into `AtlasAnatomy.mount(el, data)`. It builds the same DOM skeleton the reference has in static HTML (category tabs, view buttons, mode segment, compare select, switches, stage with two figures, legend, compare table). Behaviour is unchanged: single / side-by-side / overlay normal / highlight changes, effect zones and numbered markers, label hover/click → halo highlight, `localStorage` UI state (key per spec: `atlas-anat-<spec>`), deep links `#anat-<viewId>`.

**Schema v5** (superset of reference v4; the GI v4 data loads unchanged apart from moving the table column definitions up to the spec level):

```jsonc
{
  "version": 5, "spec": "cardio", "viewBox": "0 0 680 460",
  "imports": ["shared/mcs"],                    // merges a shared library: base ids and view ids are namespaced "mcs.*"
  "effectLabels": {"p": "Physiology changes", "c": "Complications & risks"},
  "compare": {"title": "Access & imaging at a glance", "columns": [{"key":"access","label":"Safe access"}, …]},
  "synonyms": {"tavr": "transcatheter aortic valve", "lvad": "left ventricular assist"},
  "base": { "<id>": {"type": "path|area|rect|circle|point|staple|dots|lams|lead|cannula|coil", …} },
  "categories": [{"id": "valve", "name": "Valve"}],
  "views": [{
    "id", "name", "category", "title", "desc", "indication", "caption", "frame", "ref",
    "svgLayers": [{"base", "kind", "over?"}],
    "anastomoses": [{"x", "y", "name", "type?": "anastomosis|part|tip|port"}],   // device parts reuse this channel
    "labels": [{"text", "x", "y", "tx", "ty", "side": "L|R", "target?"}],
    "texts", "effects", "notes",
    "table": {"<column key>": "…"},
    "implications": {                                                              // new: required for every view
      "access":   ["…"],                      // where you can and can't stick a needle, cath, place a line
      "imaging":  ["…"],                      // what it looks like on CXR/CT/echo, MRI conditional status
      "complications": [{"text": "…", "timing": "early (<30 d)|late|any"}],
      "redFlags": ["…"],                      // call the surgeon or proceduralist now
      "tellConsultant": ["…"]                 // optional: what to have ready
    },
    "links": [{"spec": "endo", "page": "physiology", "id": "endo-insulin", "label": "Incretins & insulin"}],
    "xray?": {"layers": […], "quiz": [{"x", "y", "answer", "choices": […]}]}       // devices "identify on X-ray" mode
  }]
}
```

- **Shared definitions.** ECMO, Impella, IABP and similar live once in `data/anatomy/shared/mcs.json` and are imported by both cardio and pulm. Their views render on the shared library's own frame, so the "Compare with" select only offers same-frame references. The engine already disables overlay and diff across frames (reference behaviour).
- **Devices category** (§10 of the brief) is its own spec (`devices`), using the same engine. Its **"Identify on X-ray" mode** is a fifth compare-mode button. It re-maps the kind tokens to a radiographic look (dark field, radiopaque devices bright, soft tissue grey), hides labels, and asks the user to click each numbered device; reveal shows labels and the implications. GI's NG/PEG views are imported from `gi.json` (`imports: ["gi#feeding"]`), not copied.

## 6. Physiology figures

The reference pattern is kept exactly: inline SVG with `data-s`, `data-ov`, `data-ovhide`, `data-only`, `.hot[data-info]`, `.phorm[data-h]`, an inline `script.psteps` `[{t,d}]` array, and `.povl` buttons with `data-cap`. Additions:

- `data-legend` on each overlay button: a short "what this overlay represents" line, rendered in a new `.povl-legend` row. The brief requires overlay legends.
- Keyboard: ←/→ step when the figure has focus (in addition to the buttons). The figure wrapper gets `tabindex="0"` and `aria-roledescription="interactive figure"`.
- Quizzes: unchanged markup and engine. Options are real `<button>`s, so they're already keyboard-operable.
- Inline calculators that are part of a figure (A–a gradient, stool osmotic gap, anion gap–Δ/Δ) use the reference `.scorecard/.calcrow` styling and a declarative `data-calc` hook, not page-specific global functions.

## 7. Global search

The reference algorithm is ported unchanged: normalization, synonym expansion, word-boundary matching for short terms, the same scoring and weights, Levenshtein "did you mean", combobox ARIA, the `sessionStorage` cross-page highlight handoff, and `/` or ⌘K to focus. Changes:

- **Index generation (D7)**: `build/search-index.mjs` opens every built page in headless Chromium and runs the same extractor the reference uses (`__gsExport`), adding `spec`. Output: `dist/search/<spec>.js` (`window.ATLAS_SEARCH.push(...)`) plus `dist/search/all.js` for the hub.
- **Lazy load (D8)**: the current page's own entries are indexed from the live DOM, as in the reference. Other specialties' chunks load on first focus of the search box, via injected `<script>` tags (works on `file://`).
- **Specialty filter**: a chip row above the results ("All · GI · Cardio · …", with counts), defaulting to All, and the current spec ranked first on ties. The `kind` badges gain `spec` colour dots.
- Routing uses `{spec, page}` from the manifest instead of the hard-coded `PAGES` map.

## 8. Build

`npm run build [-- --inline] [-- --watch]`

1. Validate (fails the build on any error).
2. Copy pages and assets to `dist/`; wrap anatomy JSON as JS; resolve `imports`; write `manifest.js`.
3. Generate the search chunks (Playwright, §7).
4. `--inline`: for every page write `dist-inline/<spec>-<page>.html` with CSS, JS, its own anatomy data and a **trimmed** search index (bodies cut to 600 characters) inlined. Cross-page links are rewritten to the sibling single-file names. This reproduces the reference's self-contained format.

## 9. Decisions on reference conflicts

| Conflict | Resolution |
|---|---|
| Brief says the reference has a theme toggle; it doesn't (CSS hooks only) | Build it (D1), with no visual change to the existing themes |
| Brief describes `data-pin` as "hover/pin info"; in the reference, `data-pin="open"` pins a topic panel open, and hover info is `.hot[data-info]` | Keep the reference semantics; documented in the audit §5.1 |
| Clinical page is dropped, but physiology has 13 links into it | **Decided:** link text kept, `href` removed (done by `build/port/port-gi.mjs`) |
| "Teaching videos ↗" external link in every page's tabs | **Decided:** dropped for now (user, Phase 1) |
| GI physiology contains some management statements inside pearls and case answers | **Decided:** small treatment pearls are fine in physiology pages; keep them brief and secondary to mechanism |
| GI anatomy views have no "Implications for the internist" block | Schema and engine support it; GI backfill is Phase 1b (validator warns until then) |
| Reference sidebar is static HTML | Rendered at runtime with identical markup (D9) |

## 10. Quality checks: `npm run check`

1. `validate.mjs`: hand-written validator driven by `data/schema/anatomy.schema.json`. It checks required fields and types, unique ids, every `svgLayers[].base` and `labels[].target` in base, `ref` resolves to a real view in the same frame family, categories exist, `implications` is present and non-empty (warning for GI until backfilled), `psteps` arrays are well-formed with `t` and `d`, and every overlay button has a matching `[data-ov]` element in its SVG.
2. `labels.mjs`: loads each view in Chromium, measures real label `getBBox()`, and fails on any pairwise overlap (2 px padding) or any box outside the viewBox. A static estimate is not enough, because font metrics differ.
3. `smoke.mjs`: every page at 390 px and 1440 px × light and dark. Checks: no console errors or page errors; sidebar nav links reveal their sections; `#hash` deep links (one section and one anatomy view per page); every stepper Next-ed through all steps with the caption changing; every overlay toggled, with its `[data-ov]` elements visible; every quiz question answered and the score text updating; Reset; search for a sample term per spec returns at least one result in that spec; theme toggle works; no horizontal scroll at 390 px. Screenshots go to `qa/screenshots/<spec>-<page>-<w>-<theme>.png`.
4. `links.mjs`: all `href="#…"` targets exist on the page; cross-page `…html#id` targets exist in the target page; external URLs are well-formed (`https://doi.org/10.` pattern for DOIs). With network access, `--online` does HEAD requests and reports failures as warnings.
5. `weights.mjs`: per-page transfer size (HTML + its CSS, JS and data, excluding lazily loaded search chunks), plus the `--inline` file sizes. Flags anything over 800 KB.
6. `textdiff.mjs` (Phase 1 only): extracts visible `innerText` per section, with all `<details>` opened and every stepper step, overlay caption, quiz explanation and anatomy view rendered, from the reference and the port. Normalizes whitespace, strips clinical-page navigation, and fails on any missing sentence.

## 11. Dependencies

Runtime: none. Dev: **`playwright` only** (pinned to the pre-installed 1.63.0, `devDependency`), required by the smoke, label and search-index steps. JSON Schema validation is hand-written, so no Ajv. I'll ask before adding anything else.

## 12. Implementation notes (Phase 1)

- **Source → dist.** Authored files: `index.html`, `<spec>/*.html`, `assets/site.base.css` (generated from the reference by `npm run port:gi -- --css`, not hand-edited), `assets/site.atlas.css` (hand-written additions), `assets/site.js`, `assets/anatomy-engine.js`, `data/anatomy/*.json`, `site.config.json`. `npm run build` writes `dist/` (CSS concatenated, JSON wrapped as JS, manifest generated, hub grid injected, search chunks generated). `--inline` also writes `dist-inline/`.
- **Specialty status** lives in `site.config.json` (`live` | `planned`). Planned specialties show in the hub and sidebar but have no pages; flipping to `live` makes build, validate and check require their pages.
- **Playwright.** The pre-installed 1.63.0 is used (`node_modules` may be a symlink to the global install in this environment; `npm install` works elsewhere).
- **Label check** measures with the browser's fallback font when Segoe UI is absent (Linux CI). Margins are a few px, so a view that passes here can still be tight on Windows. The 4 labels flagged by the static estimate in the audit pass with real metrics.

## 13. Authoring new specialties (Phase 2)

New specialties are written as data and generated, not hand-written HTML/JSON:

- `build/author/html.mjs`: helpers that emit the reference's physiology markup exactly (`section`, `t30`, `pfig`, `quiz`, `pboxes`, `pcase`, `wrong`, `page`). Quiz answers are checked at author time.
- `build/author/svg.mjs`: computed figures (smooth curves, axes, boxes). The Wiggers diagram, PV loops, Starling/venous-return and action potentials are generated from physiologic keypoints, so overlays stay consistent.
- `build/author/anat.mjs`: compact anatomy view definitions (`v()`, `ef()`) with automatic gutter label layout (19 px pitch, verified by the browser label check).
- Sources live in `content/<spec>/refs.mjs`, each DOI resolved to a PMID before use.
- `npm run author` regenerates `cardio/physiology.html`, `cardio/anatomy.html`, `data/anatomy/cardio.json` and the shared `data/anatomy/shared/mcs.json`.
- Shared libraries (`data/anatomy/shared/*.json`) namespace their own ids (`mcs-…`), carry no comparison columns (the importing specialty's apply) and merge their reference views into the host's Reference category. Host views may reuse imported primitives (cardio PCI/TAVR access and EVAR use the `mcs-body` frame).
- Engine change: rect primitives are filled by their render kind (GI rects only use `liver`/`ghostOutline`, so GI is unchanged; the text diff confirms).

### Figure size controls (added after Phase 6)
`assets/site.js` adds a "Size" toolbar to every physiology figure (`.pfig`), the anatomy explorer stage (`#anat-stage`) and each identify-on-X-ray case (`.xr-case`): smaller / bigger (25% steps, 40–400%), "Fit to screen" and "Full screen". Zoomed figures scroll inside their own frame, so the page never scrolls sideways. Full screen is a fixed overlay (works on iOS, where the Fullscreen API is unavailable for non-video elements); it fits the figure to the screen, keeps step, overlay and caption controls below it, and closes with the button or Escape. `build/smoke.mjs` checks the controls on every page at both widths and themes.

### Click-to-hide labels
Anatomy labels (`.anat-label`) and physiology figure text toggle a `lbl-hid` class on click (anatomy labels also on Enter/Space; they are focusable buttons with `aria-pressed`). Hidden labels render as a solid bar (stroke over transparent fill) and reveal on a second click. The Size toolbar adds "Hide labels" / "Show labels (n)" for the whole figure. Anatomy hidden labels are remembered per view while the page is open (`AtlasAnatomy.labels` API: `hideAll`, `showAll`, `count`). Hovering an anatomy label still highlights its structure; clicking also flashes the highlight. The smoke test exercises hide-all and show-all on every page.

## Interface update (template: GI Quick Reference, December 2026)

The viewer and table interface now follows the GI Quick Reference template (same markup conventions as its `UX` and `LAB` modules); no clinical content changed.

- **Diagram toolbar** (`.vz-bar`, above every `.pfig-svgwrap`, `.anat-scroll` and X-ray case): hint text, −/100%/+, Reset, Hide labels, Full screen. Ctrl/⌘ + scroll, trackpad or touch pinch, double-click (zoom in at the point, again to reset), drag to pan when zoomed, +/−/0 keys when the diagram has focus. Full screen uses the Fullscreen API plus a CSS fallback; a pending request is undone if Escape arrives first.
- **Labels**: click any label to hide it (grey bar, click to show). The toolbar button hides or shows all labels in that diagram; the page-wide **Hide labels** button in the top bar hides every diagram label and every table answer cell.
- **Tables**: click any body cell except the first column to hide it (hatched) for self-testing; click again to show. The anatomy comparison table and calculators are excluded (their rows are links).
- **Theme**: Auto / Light / Dark moved from the sidebar to the top bar, next to the page-wide label button.
- **Physiology figures as module players** (runtime upgrade in `PHYS JS`, no markup change): NORMAL / DISEASE / SIDE-BY-SIDE / ALL-IN-ONE modes (side by side clones the SVG for the normal panel; all-in-one cross-fades `data-ov` and `data-ovhide` layers with a slider and a Transform button), Labels All/Off, Restart, Back, Play, Next, 0.5×/1×/2× speed, a step counter, the caption as a highlighted "now" box and a numbered, clickable step list. Overlay chips are lettered with a CSS counter.

### Hidden labels and "Show blanks" (December 2026)
Clicking a label (diagram text, anatomy label or table cell) hides it completely: the text, halo and leader line become transparent, but the spot stays clickable so a second click brings it back. Every diagram toolbar has a **Show blanks / Hide blanks** toggle (`html.lbl-blanks`, remembered in `localStorage` key `atlas-blanks`) that marks hidden labels with grey bars instead. Hide/Show labels, the page-wide label button and the player's Labels All/Off still restore everything. Mouse focus on labels draws no outline; keyboard focus underlines the label.

### Decluttered anatomy frames (December 2026)
`declutter(views, rules)` in `build/author/anat.mjs` drops landmark layers a view does not need (ribs only on the chest-drain and pleural views, clavicles only where a line or generator is judged against them, spine only for tube position) and removes their labels. Dropped bases are listed in `view.omit`, and the engine's "Normal anatomy" overlay skips them so they do not come back as outlines. Used by the devices and cardiology explorers.

## Patient Education Diagrams (`patient-diagrams.html`)

Black-and-white anatomy diagrams for counseling and teaching. Anatomy only (no flowcharts or worksheets), plus a Lines, Tubes & Drains category traced from the device views of the atlas (`d-ltd.mjs`, labels reworded in plain language). Each printed sheet is the title plus the figure filling a Letter page; orientation follows the figure's shape.

- **Source:** `content/patient/catalog.mjs` lists every diagram (id, title, category, description, keywords, topics) and points to a drawing in `d-crr.mjs`, `d-gien.mjs` or `d-nrm.mjs`. Drawings either trace an atlas anatomy view in line art (`fromAtlas`) or are original SVG built with the primitives in `lib.mjs` / `body.mjs`.
- **Generate:** `npm run patient-diagrams` (`build/patient-diagrams.mjs`; `--force`, `--only=id,id`, `--preview` → `qa/patient/`). Writes to `assets/patient-diagrams/`:
  `pdf/<id>.pdf` and `pdf/<id>-unlabeled.pdf`, `thumbnails/<id>.png`, `svg/<id>.js` (vector source for the label editor, a script so it loads from `file://`), `metadata/diagrams.js` (`const patientDiagrams`), `categories/categories.js` (categories, collections, featured topics). Re-rendering is skipped when a diagram's page HTML is unchanged.
- **Adding a diagram without code:** PDF + thumbnail + one object in `metadata/custom-diagrams.js` (never overwritten; same id replaces a built-in). No HTML edits.
- **Page:** `assets/patient-diagrams.js` builds everything from the data arrays: category chips + Favorites, condition chips, collections, instant AND search over title/category/system/keywords/description/topics, per-card Labels on/off for the PDF actions, Open / Download / Print, favorites and the last 10 used (localStorage, guarded), URL hash state (`#cat=…&view=id`).
- **Label editor:** opening a diagram shows the SVG with one checkbox per label (or click the label in the figure). Hidden labels are removed or left as blank write-in lines. "Print this version" prints only that figure, full page, via a print stylesheet.
- **Extension points for the roadmap:** `PatientDiagrams.registerAction({id,label,order,isAvailable,run})` adds a card button; `PatientDiagrams.on('use', fn)` and the DOM event `patientdiagram:use` report opens, downloads and prints. A future "Draw online" annotation layer can sit on the same `svg/<id>.js` source and export PNG/PDF without changing the gallery; physiology worksheets can return as a separate catalog type with their own filter.
- **Build:** `pages()` includes the page (smoke, links and weights cover it, plus a gallery smoke test). The data scripts carry `data-external`, so single-file builds keep them, and the asset folder, as files next to the HTML.

## IM Pharmacology Atlas (`<spec>/pharmacology.html`, `pharm/atlas.html`)

One data set and one engine drive twelve specialty pharmacology pages and the combined atlas, which holds every system on one page.

**Files (`assets/im-pharm/`)**
- `data-core.js`: defines `window.IMPHARM` and `IMPHARM.add()`. The schema is in its header comment.
- `data-<system>.js`: modules, classes, drugs and structures for one system. Duplicate ids throw an error.
- `data-maps.js`: the signature maps and the comparison tables.
- `data-gi.js` and `art-gi.js` are GENERATED by `node build/port/port-gi-pharm.mjs [gi-repo]` from the GI Quick Reference pharmacology atlas (also writes `content/pharm/gi-mods.json` and the scoped `.ipa-gi` block with `--gi-*` colour tokens at the end of `im-pharm-atlas.css`). GI classes that already exist (5-HT3, NK1, D2 antiemetics, H2 blockers, glucocorticoids, MRAs, loop diuretics, methotrexate, anti-TNF, JAK inhibitors) are reused and get the GI uses merged in. Edit the GI source or the port script, not the generated files.
- A drug has one home class (`cls`) and may list other classes in `also` (metoclopramide: antiemetic and prokinetic); `IMPHARM.link()` lists it under each, and deep links open it under a class that has a module on the current page.
- Maps may give a view its own `vb` (viewBox crop) and `cap` (caption), and a `toggle` (two-state switch that adds a class to the artwork, e.g. healthy vs inflamed mucosa). Static management flowcharts (`FLOWS` in the generator) use `.ipa-flow` with `data-go` drug chips.
- `art-core.js`, `art-<system>.js`, `art-maps.js`: original SVG scenes as `ART.<scene>()`. Each returns `{ svg, hooks }`, where a hook is a badge position plus a leader-line target.
- `im-pharm-anim.js`: particle animations. `MAP[scene]` lists the streams and each class's effect on them (block, less, more, new or restore); `SCENE[scene]` covers the explorer views. Every animation follows the site motion system: paused at load, controlled by the per-figure Play button and Play all.
- `im-pharm-atlas.js`: the engine. Boot order: module → map → compare → explorer → finder → study.
- `im-pharm-atlas.css`: styles. Every colour is a theme variable.

**Page generator:** `content/pharm/pharmacology.mjs`.
- `PAGES` sets each page's modules, explorer views, maps, comparisons and references.
- `refs.mjs` builds DOI references with `R(doi, text)`. Every DOI is checked against PubMed; anything unverified goes in `docs/VERIFY.md`.
- Sections are written as `<div class="ipa-mount" data-ipa="…">`:

| `data-ipa` | Attribute | What renders |
|---|---|---|
| `finder` | | Search by drug, class, target or effect |
| `explorer` | `data-views` | Anatomy views, with structures that open the classes acting there |
| `map` | `data-map` | Signature map: view tabs, class badges, Without/With drug animation |
| `compare` | `data-cmp` | Sortable table; stacked cards with a sort bar below 760 px |
| `module` | `data-mod` | Class chips, the mechanism figure with badges, and class cards (drug chips, chain, pearl, board point, check question) |
| `study` | `data-mods` | Flashcards (each class's `q`, `pearl` and `board`) and generated multiple-choice questions, filterable by system. "Known" cards are kept in `localStorage` (`ipa-study-known`) |

**Deep links:** `#ipa-c-<class>`, `#ipa-d-<drug>` and `#ipa-s-<structure>` open the right module or explorer view and scroll to it. A link to a class that lives on another page sends you to that class's home page. Global search entries use these ids.

**Adding content:**
- A drug is one line in its system's `drugs` table.
- A class needs a hook in its module's scene, plus an animation effect if it appears on a map. `check:pharm` fails if a badge does not open a card.
- Run `node content/pharm/pharmacology.mjs`, then the build, then `npm run check:pharm`.

**Audit:** `npm run check:pharm` (`build/pharm-audit.mjs`, about 3 minutes) runs every pharmacology page at 390 px dark and 1280 px light. It checks:
- no JS errors, no horizontal overflow, no `title` attributes
- 0 running animations at load
- every badge, chip, tab, explorer structure and sort control works
- Play/Pause, full screen open and close, and a search deep link

# Items to verify

Anything not confirmed against a primary source is listed here and marked in the source with `<!-- VERIFY: … -->`. Remove a row only after it has been checked.

## Verified (Phase 0)

The reference DOIs were checked via PubMed on 2026-11-29. Each resolves to the cited paper.

| DOI | PMID | Note |
|---|---|---|
| 10.1111/nmo.14058 | 33373111 | Chicago Classification v4.0 ✔ |
| 10.1016/j.cgh.2022.01.025 | 35123084 | AGA GERD clinical practice update ✔ |
| 10.1016/j.jhep.2021.12.022 | 35120736 | Baveno VII ✔ |
| 10.1007/s11695-024-07459-z | 39671059 | ✔. The reference title is paraphrased (actual: "Understanding the Role of Different ERCP Techniques in Post-Roux-en-Y Gastric Bypass Patients…"). Fix on port? |
| 10.1097/MCG.0000000000001949 | 38019046 | ✔ |
| 10.1007/s12328-020-01201-9 | 32809134 | ✔. The reference title is paraphrased (actual: "After you Roux, what do you do? A systematic review…"). Fix on port? |

## Open

| # | Where | Item |
|---|---|---|
| 1 | CONTENT_PLAN, all specialties | Every planned guideline and review citation: DOI, authors, year, title to be resolved at the start of each phase |
| 2 | GI port | Clinical content in the reference was not re-verified in Phase 0 (it's being ported as is). Spot-check of numeric values planned during the Phase 1 text diff |
| 3 | gi/physiology.html #pf-swallow | Step 5 ("Clearance and the antireflux barrier") highlights no SVG element (reference behaviour, ported unchanged). Consider tagging the LES/crura with `data-s="5"` |
| 4 | Reference DOIs | Two source titles are paraphrased (Gellért 2025, Elsharif 2020); kept verbatim in the port for the no-loss diff. Fix to exact titles? |

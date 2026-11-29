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

## Phase 1b: GI "Implications for the internist" (69 views)

Verified via PubMed on 2026-11-29 and cited in the anatomy sources section:

| Claim | Source |
|---|---|
| Band slippage: phi angle >58°, "O" sign, air-fluid level above the band | Swenson DW et al., AJR 2014;203:10-16, doi:10.2214/AJR.13.11650 (PMID 24951191) |
| Ileocolonoscopy ~6 months after ileocolic resection to grade recurrence and step up therapy | De Cruz P et al. (POCER), Lancet 2015;385:1406-17, doi:10.1016/S0140-6736(14)61908-5 (PMID 25542620) |
| LAMS removal protocols vary (~4 wk pseudocyst, ~6 wk WON); about half of LAMS bleeds occur in week 1 | Ahmad W et al., Scand J Gastroenterol 2020;55:242-7, doi:10.1080/00365521.2019.1710246 (PMID 31942808) |

Corrected during verification: the LAMS text originally said "commonly within about 4 weeks" and implied dwell time drives bleeding; now reflects protocol variation and early procedural bleeding.

Standard teaching stated without a specific citation (written conservatively with "about"/"often"; add references if you want them cited):

| # | View(s) | Statement |
|---|---|---|
| 5 | rygb, sleeve | Persistent tachycardia (e.g. >120/min) may be the only sign of a bariatric leak |
| 6 | gtube, irg, surgg, pegj, rygbg | Gastrostomy tract matures over roughly the first 4 weeks; do not blindly reinsert before then |
| 7 | ostomy, lar | High stoma output threshold about 1.5–2 L/day |
| 8 | ng | Confirm NG position on X-ray before first use; consider gastrostomy beyond about 4–6 weeks |
| 9 | fundo | LINX is MRI-conditional with model-specific limits |
| 10 | esoph | Head of bed 30–45° after esophagectomy |

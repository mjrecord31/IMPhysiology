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

## Phase 2: Cardiology

Verified via PubMed on 2026-11-29 (DOI → PMID round-trip) and cited in `content/cardio/refs.mjs`: Otto 2021 (VHD, PMID 33332150), Heidenreich 2022 (HF, 35363499), Kusumoto 2019 (bradycardia, 30586772), Humbert 2022 (PH, 36017548), Vincent & De Backer 2013 (shock, 24171518), Naidu 2022 (SCAI update, 35115207), Baran 2019 (SCAI, 31104355), Monnet & Teboul 2015 (PLR, 25658678), Fincke 2004 (cardiac power, 15261929), Wilson 2021 (AHA IE prevention, 33853363), Isselbacher 2022 (aortic, 36322642), Stout 2019 (ACHD, 30586767), Chung 2023 (physiologic pacing, 37283271), Glikson 2021 (ESC pacing, 34455430), Saeed 2023 (ISHLT MCS, 37245143), Indik 2017 (HRS MRI/CIED, 28502708), Mehra 2023 (ARIES-HM3, 37950897).

Claims checked against abstracts: cardiac power output = MAP × CO / 451 and strongest hemodynamic correlate of mortality in the SHOCK registry (Fincke; no threshold is given in the abstract, so none is stated); aspirin omission non-inferior with fewer bleeds on a fully magnetically levitated LVAD (ARIES-HM3); AHA 2021 reaffirms the 2007 highest-risk categories (Wilson).

Removed during verification: a cardiac power output threshold ("below about 0.6 W") and an oxygen step-up percentage for shunts, neither confirmable from the sources at hand.

Standard teaching stated without a specific citation (worded with "about"; add references if wanted):

| # | Where | Statement |
|---|---|---|
| 11 | anatomy mcs-iabp | IABP tip about 2–3 cm below the top of the aortic arch, roughly at the carina on CXR |
| 12 | anatomy mcs-impella | Impella inlet about 3.5–4 cm below the aortic valve |
| 13 | anatomy normal-coronary | Right-dominant circulation in about 70–80% |
| 14 | anatomy tavr | Conduction block more frequent with self-expanding valves |
| 15 | anatomy laao, lvad (table) | Endocarditis prophylaxis for LAAO devices and LVADs is not explicit in the AHA abstract; stated as "practice varies / follow the device team" |
| 16 | anatomy transplant | Denervated heart resting rate about 90–110/min; reduce adenosine dose |
| 17 | anatomy fontan | Typical Fontan CVP about 10–15 mmHg |
| 18 | physiology | Normal pressures, CO/CI, SVR, SvO₂ ranges (textbook values) |
| 19 | anatomy mvr | Mechanical mitral INR goal about 3.0 (2020 ACC/AHA VHD guideline; check exact wording) |

## Phase 3: Pulmonary & critical care

Verified via PubMed on 2026-11-29 (DOI → PMID round-trip), cited in `content/pulm/refs.mjs`: Stanojevic 2022 (PFT interpretation, PMID 34949706), Graham 2017 (DLCO, 28049168), Rusch 2009 (IASLC node map, 19357537), Roberts 2023 (BTS pleural, 37433578), ARDSNet 2000 (10793162), Amato 2015 (driving pressure, 25693014), Matthay 2024 (ARDS definition, 37487152), Light 1972 (4642731), EOLIA 2018 (29791822), LIBERATE 2018 (29787288), NETT 2003 (12759479), AMPLE 2017 (29164255), Michard 2000 (10903232).

Checked against abstracts: ARDSNet 6 mL/kg PBW with plateau ≤ 30 cmH₂O; driving pressure most strongly associated with survival (Amato); pulse pressure variation 13% threshold in ventilated septic patients (Michard). Light 1972 has no PubMed abstract; the three criteria are stated as canonically taught.

Standard teaching stated without a specific citation:

| # | Where | Statement |
|---|---|---|
| 20 | physiology | Normal A–a gradient ≈ age/4 + 4 on room air; CO₂ carriage ≈ 70/20/10% |
| 21 | physiology | Shunt fraction above roughly 30% makes PaO₂ unresponsive to O₂ |
| 22 | physiology | Acute/chronic respiratory acidosis HCO₃⁻ compensation (1 and 3.5–4 per 10 mmHg) |
| 23 | anatomy pnx-space | Air–fluid level drop of about 2 cm suggests bronchopleural fistula |
| 24 | anatomy trach | Tract maturity about one week; cuff pressure about 20–30 cmH₂O |
| 25 | anatomy nodes | EBUS/EUS station reach (varies by operator and center) |
| 26 | anatomy ebv | Pneumothorax as the most common serious early complication (LIBERATE cited; rate not stated) |
| 27 | anatomy pleura | Chylothorax triglycerides > 110 mg/dL; serum–pleural albumin gradient > 1.2 g/dL |

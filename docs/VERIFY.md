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

## Phase 4: Nephrology

Verified via PubMed on 2026-11-30 (DOI → PMID round-trip) and cited in `content/renal/refs.mjs`: KDIGO 2024 CKD (PMID 38490803), Lok 2020 KDOQI vascular access (32778223), KDIGO 2017 CKD-MBD update (30675420), Crabtree 2019 ISPD catheter (31028108), Chadban 2020 KDIGO transplant candidate (32301874), Adrogué & Madias 2000 (10824078), Palmer 2015 potassium (24721891), Spasovski 2014 hyponatremia (24569125), DAPA-CKD (32970396), CREDENCE (30990260).

Checked against sources: continue ACE-I/ARB unless creatinine rises > 30% within 4 weeks, and consider alkali when HCO₃⁻ is persistently < 18 mmol/L (KDIGO 2024); hyponatremia thresholds of urine osmolality ≤ 100 mOsm/kg and urine Na⁺ > 30 mmol/L, and correction limits of 10 mmol/L in the first 24 h and 8 mmol/L per later 24 h (Spasovski); infusate formula (Adrogué–Madias).

Standard teaching stated without a specific citation (worded with "about"; add references if wanted):

| # | Where | Statement |
|---|---|---|
| 28 | physiology renal-nephron | Share of filtered Na⁺ by segment (≈ 65 / 25 / 5 / 2–3%) |
| 29 | physiology renal-cc | Maximal urine osmolality ≈ 1200, minimal ≈ 50–100 mOsm/kg; urea ≈ half of inner medullary osmolality; polyuria > 3 L/day |
| 30 | physiology renal-nawater | Glucose correction 1.6–2.4 mmol/L per 100 mg/dL; TBW fractions; (UNa + UK)/PNa > 1 rule |
| 31 | physiology renal-acidbase | Albumin correction 2.5 per g/dL; Winters 1.5 × HCO₃⁻ + 8 ± 2; metabolic alkalosis 0.7 per 1 mmol/L; Δ/Δ cut-offs; urine Cl⁻ < 20; net acid ≈ 1 mmol/kg/day |
| 32 | physiology renal-k | 98% of K⁺ intracellular; hold insulin below K⁺ about 3.3 in DKA |
| 33 | physiology renal-mineral | Corrected Ca = Ca + 0.8 × (4 − albumin); 40–45% albumin-bound |
| 34 | physiology renal-dialysis, anatomy pd-cath | PD peritonitis: effluent WBC > 100/µL with > 50% neutrophils (ISPD peritonitis guideline, not yet cited) |
| 35 | anatomy kidney-tx | Graft usually right iliac fossa; ureteric stent removed after a few weeks; pancreas thrombosis the main cause of early pancreas graft loss (spk) |
| 36 | anatomy rc-avf, bc-avf | Steal more common with brachial-based access, diabetes, PAD; juxta-anastomotic stenosis as commonest cause of RC non-maturation |
| 37 | anatomy tunneled-cvc | Tip at the cavoatrial junction or upper RA (check exact KDOQI wording) |
| 38 | anatomy spc | Mature track can begin to close within hours of dislodgement |

## Phase 5: Endocrinology

Verified via PubMed on 2026-11-30 (DOI → PMID round-trip) and cited in `content/endo/refs.mjs`: Ross 2016 ATA hyperthyroidism (PMID 27521067), Haugen 2016 ATA nodules/DTC (26462967), Umpierrez 2024 hyperglycemic crises consensus (39052901), Bilezikian 2022 PHPT workshop (36245251), Wilhelm 2016 AAES PHPT (27532368), Bornstein 2016 adrenal insufficiency (26760044), Lenders 2014 pheochromocytoma (24893135), Nieman 2008 Cushing (18334580), Fleseriu 2016 hypopituitarism (27736313), Funder 2016 primary aldosteronism (26934393), Melmed 2011 hyperprolactinemia (21296991).

Checked against the abstract only (full text not available here); confirm against the full documents:

| # | Where | Statement |
|---|---|---|
| 39 | physiology endo-dka | 2024 DKA/HHS criteria: glucose ≥ 200 or known diabetes, β-OHB ≥ 3.0, pH < 7.3 and/or HCO₃⁻ < 18; HHS glucose ≥ 600, effective osmolality > 300 (total > 320) |
| 40 | physiology endo-calcium | Fifth Workshop surgical criteria for asymptomatic PHPT (age < 50, osteoporosis/fracture, stones or reduced kidney function, Ca²⁺ > 1 mg/dL above normal) |

Standard teaching stated without a specific citation:

| # | Where | Statement |
|---|---|---|
| 41 | physiology endo-thyroid | About 80% of circulating T3 from peripheral conversion |
| 42 | physiology endo-adrenal | 21-OH deficiency > 90% of CAH |
| 43 | physiology endo-dka | K⁺ threshold of about 3.3–3.5 before insulin; euglycemic DKA glucose "below about 250" |
| 44 | physiology endo-calcium | PTH curve set point near the middle of the normal ionized Ca²⁺ range (axis values schematic); FHH Ca:Cr clearance ratio below about 0.01 |
| 45 | physiology endo-water | Osmotic threshold about 280–285 mOsm/kg; thirst threshold higher; pregnancy lowers threshold by several mOsm/kg |
| 46 | anatomy focused-ptx | Intraoperative PTH fall used to confirm cure (criteria vary by center; no threshold stated) |
| 47 | anatomy transsphenoidal | Delayed hyponatremia around a week after surgery |

Build change: the search index embedded in single-file pages now keeps 240 characters of body text per entry (was 600) so every standalone file stays under the 800 KB limit as specialties are added. The full site's search is unchanged.

## Phase 10 (built early): Lines, tubes, drains & devices

Verified via PubMed on 2026-11-30 and cited in `content/devices/refs.mjs`: Godoy 2012 ICU chest radiography Part 1 (PMID 22357994) and Part 2 (22357995), ASA central venous access 2020 (31821240), ASPEN safe enteral nutrition practices 2017 (27815525). BTS pleural 2023 reused from the pulmonary page.

Checked against abstracts: ASPEN recommends radiographic confirmation of blindly placed tubes and advises against auscultation (abstract is general; confirm the exact recommendation wording in the full text).

Standard teaching stated without a specific citation:

| # | Where | Statement |
|---|---|---|
| 48 | anatomy ett | ETT tip about 3–5 cm above the carina with the head neutral; flexion moves it down, extension up; carina at about T4–T5 |
| 49 | anatomy ng | Tip and side port well beyond the GE junction; four-point film check |
| 50 | anatomy ij-cvc, sc-cvc, picc, port | Tip in the lower SVC / cavoatrial junction |
| 51 | anatomy femoral | Higher infection and thrombosis rates for femoral lines "in many studies" |
| 52 | anatomy chest-tube | Last side hole must be inside the chest wall; apical for air, basal for fluid |
| 53 | anatomy minnesota | Gastric balloon confirmed below the diaphragm before full inflation; scissors at the bedside |
| 54 | anatomy icd | A magnet suspends tachy therapies but not pacing on most ICDs (manufacturer-specific) |
| 55 | anatomy picc | Avoid PICCs in advanced CKD (vein preservation; KDOQI 2019 cited on the renal page) |

## Phase 6: Hematology

Verified via PubMed on 2026-11-30 and cited in `content/heme/refs.mjs`: Ganz 2013 (PMID 24137020), Cairo & Bishop 2004 (15384972), Brodsky 2014 PNH (25237200), Ortel 2020 ASH VTE treatment (33007077), Zheng 2020 ISTH TTP (32914582), Cuker 2018 ASH HIT (30482768), Kaufman 2020 SIR IVC filters (32919823).

| # | Where | Item |
|---|---|---|
| 56 | refs | Hoffman & Monroe 2001 (Thromb Haemost 85:958, PMID 11434702): PubMed lists no DOI, so it is linked by PMID. The candidate DOI 10.1055/s-0037-1615947 did not resolve to it via PubMed. |
| 57 | physiology heme-tls | Cairo–Bishop laboratory and clinical TLS thresholds are not stated on the page; the page points to the paper. |
| 58 | physiology heme-hemolysis | RPI maturation factors (1.0 / 1.5 / 2.0 / 2.5 by hematocrit band) are standard teaching |
| 59 | physiology heme-iron | Ferritin below about 30 ng/mL strongly suggests iron deficiency; dietary absorption about 1–2 mg/day; alternate-day oral iron |
| 60 | physiology heme-coag, heme-plt | Factor VII half-life about 6 hours; aspirin effect 7–10 days; about a third of platelets pooled in the spleen |
| 61 | physiology heme-complement | TTP ADAMTS13 "usually below 10%" (ISTH 2020 abstract does not state the threshold) |
| 62 | anatomy splenectomy | Vaccinate at least 2 weeks before elective splenectomy (CDC/ACIP; linked as guidance, not cited) |
| 63 | anatomy ivc-filter-comp | Filter tilt "> 15°" as a retrieval-difficulty marker |

## Phase 7: Infectious disease

Verified via PubMed on 2026-11-30 and cited in `content/id/refs.mjs`: Singer 2016 Sepsis-3 (PMID 26903338), Evans 2021 Surviving Sepsis (34605781), Baddour 2015 AHA endocarditis (26373316), Kusumoto 2017 HRS lead extraction (28919379), Osmon 2013 IDSA PJI (23223583), Berbari 2015 IDSA vertebral osteomyelitis (26229122), Darouiche 2006 epidural abscess (17093252). DHHS ART guidelines cited as a living-document link.

Checked against abstracts: Sepsis-3 definitions, SOFA ≥ 2, septic shock criteria (vasopressors for MAP ≥ 65 and lactate > 2 mmol/L without hypovolemia), qSOFA components and the > 40% mortality figure.

Not confirmable from abstracts (no abstract for Evans 2021, Kusumoto 2017, Darouiche 2006); verify against full text:

| # | Where | Statement |
|---|---|---|
| 64 | physiology id-sepsis | SSC 2021: norepinephrine first line, MAP 65, antimicrobials within 1 hour when shock likely, balanced crystalloids, dynamic measures |
| 65 | anatomy device index | HRS 2017: complete system removal for CIED infection |
| 66 | anatomy discitis | IDSA 2015: biopsy when cultures negative; hold antibiotics only if stable and neurologically intact |

Standard teaching stated without a specific citation:

| # | Where | Statement |
|---|---|---|
| 67 | physiology id-immunity | HIV prophylaxis thresholds (PJP < 200, toxoplasma < 100) — pointed to current DHHS OI guidance |
| 68 | physiology id-hyper | IM epinephrine 0.3–0.5 mg; SJS/TEN onset 4–28 days, DRESS 2–8 weeks; HLA-B*58:01 and HLA-B*15:02 associations |
| 69 | physiology id-abx | PK/PD patterns; daptomycin inactivated by surfactant; ceftaroline binds PBP2a |
| 70 | anatomy dneck | Retropharyngeal space to about the upper thoracic level; danger space to the diaphragm |
| 71 | anatomy perinephric | Consider abscess if pyelonephritis is not improving after about 3 days |

## Phase 8: Rheumatology

Verified via PubMed on 2026-11-30 and cited in `content/rheum/refs.mjs`: FitzGerald 2020 ACR gout (PMID 32391934), Parvizi 2018 ICM PJI definition (29551303), Humphrey 2023 ACR GIOP (37845798), Jennette 2013 Chapel Hill nomenclature (23045170), Margaretten 2007 septic arthritis (17405973).

Checked against abstracts: ACR 2020 gout strong recommendations (ULT indications, allopurinol first line incl. CKD, low starting doses, treat to < 6 mg/dL, 3–6 months prophylaxis, flare options); Margaretten likelihood ratios (WBC ≥ 25,000 LR 2.9, > 50,000 LR 7.7, > 100,000 LR 28, PMN ≥ 90% LR 3.4); ICM 2018 synovial WBC > 3,000/µL and PMN > 80%, two positive cultures or sinus tract as major criteria; ACR 2022 GIOP scope (> 3 months, ≥ 2.5 mg/day) and assessment.

Standard teaching stated without a specific citation:

| # | Where | Statement |
|---|---|---|
| 72 | physiology rheum-joint | Synovial fluid category cut-offs (2,000 / 50,000) |
| 73 | physiology rheum-urate | About 90% of filtered urate reabsorbed; kidney about 2/3, gut about 1/3 of excretion; HLA-B*58:01 testing advice (ACR 2020 full text) |
| 74 | physiology rheum-bone | Denosumab rebound fractures; romosozumab one-year course |
| 75 | physiology rheum-cytokine | Biologic safety signals (TB with anti-TNF, IBD with IL-17, JAK warnings) |
| 76 | anatomy knee-aspiration | Superolateral approach description; anticoagulation generally acceptable for knee aspiration |
| 77 | anatomy tha, tka | PJI timing categories (early within about 3 months) |
| 78 | physiology neuro-auto (pf-mk step 5, body note) | BTF 4th edition: ICP treatment threshold about 22 mmHg, CPP target about 60–70 mmHg (full-text wording) |
| 79 | physiology neuro-auto | Autoregulation plateau "roughly 50–150 mmHg" (textbook value; varies and is debated) |
| 80 | physiology neuro-csf | CSF production about 500 mL/day, volume about 150 mL; adult LP opening pressure roughly 10–25 cmH₂O |
| 81 | anatomy evd, vp-shunt, dbs, vns | EVD leveling at tragus/EAM per Fried 2016; programmable-valve MRI reset and DBS/VNS MRI conditions are manufacturer-specific |
| 82 | anatomy cas | Higher periprocedural stroke with stenting than CEA in older patients (trial summary per ESVS 2023) |
| 83 | physiology derm-barrier (pf-skin step 2) | Epidermal transit basal layer to stratum corneum about 4 weeks (textbook value; varies by site) |
| 84 | physiology derm-wound (pf-heal step 5) | Scar tensile strength plateaus at about 80% of unwounded skin |
| 85 | physiology derm-burns (pf-burn step 5) | Resuscitation formula wording and urine-output targets per ISBI 2016 full text |
| 86 | physiology derm-drug (pf-drug) | Latency ranges: AGEP within about 1–2 days, morbilliform 1–2 weeks, SJS/TEN about 4–28 days, DRESS 2–8 weeks; SCORTEN thresholds checked against the abstract |
| 87 | physiology derm-pressure (pf-press) | Pressure–time curve is schematic (Reswick–Rogers style), not a validated threshold |
| 88 | anatomy excision, stsg, ftsg, punch | Excisional biopsy margins of 1–3 mm for suspected melanoma; SLNB wording per ASCO/SSO 2018; donor-site healing about 2 weeks; bolster about 1 week; suture removal timing |
| 89 | anatomy pharm steroids | PJP prophylaxis threshold (prednisone ≥20 mg/day for ≥4 weeks with another immunosuppressant); HPA-axis suppression after about ≥20 mg/day for ≥3 weeks; bone protection at ≥2.5 mg/day for ≥3 months (ACR GIOP 2022 full text) |
| 90 | anatomy pharm analgesia | Acetaminophen maximum daily dose (4 g; about 2–3 g in liver disease, heavy alcohol use or low weight) per current labeling |
| 91 | anatomy pharm diuretics | Loop equivalence (furosemide 40 mg PO ≈ 20 mg IV ≈ torsemide 20 mg ≈ bumetanide 1 mg) and oral furosemide bioavailability about 50% (variable 10–100%); spot urine Na <50–70 mEq/L at 2 h as poor response (HFA 2019 position statement wording) |
| 92 | anatomy pharm diabetes | Insulin onset/peak/duration ranges in the insulin profile table (labeling values) |
| 93 | anatomy pharm anticoag | DOAC renal-clearance percentages (dabigatran ~80%, rivaroxaban ~33%, apixaban ~27%, edoxaban ~50%) and renal dose-reduction cut-offs per labeling |
| 94 | anatomy pharm pressors | Vasopressin add-on and hydrocortisone at norepinephrine ≥0.25 µg/kg/min for ≥4 h (SSC 2021 full-text wording) |
| 95 | physiology icu-pressors | Typical adult starting doses for norepinephrine, vasopressin, epinephrine, phenylephrine, dobutamine and milrinone (labeling / ICU references) |
| 96 | physiology icu-sepsis (pf-sepbundle) | SSC 2021 wording: antibiotics ≤1 h for possible shock or high likelihood of sepsis, ≤3 h for possible sepsis without shock; 30 mL/kg within 3 h (weak recommendation); vasopressin at NE 0.25–0.5 µg/kg/min; hydrocortisone 200 mg/day at NE ≥0.25 µg/kg/min for ≥4 h; peripheral vasopressor start |
| 97 | physiology icu-shock | Passive leg raise transfers about 300 mL; fluid-response threshold about 10–15% stroke-volume rise; about half of unstable patients respond (Monnet 2015 full text) |
| 98 | physiology icu-vent | Pressure support cycles at about 25% of peak flow (default varies by ventilator) |
| 99 | tools lytes-ab | Compensation rules: metabolic alkalosis PaCO₂ +0.7 per HCO₃⁻; respiratory acidosis HCO₃⁻ +1 acute / +3.5–4 chronic per 10 mmHg; respiratory alkalosis −2 acute / −4–5 chronic per 10 mmHg (Berend 2014 full text); osmolal gap threshold about 10 |
| 100 | tools lytes-na | Correction limits (Verbalis 2013: 4–8 minimum, 10–12 limit, 8 high risk; Spasovski 2014: 10 first 24 h then 8); 3% saline bolus regimens; hypernatremia ≤10 mmol/L/day and 0.5 mmol/L/h; TBW fractions 0.6/0.5/0.5/0.45 |
| 101 | tools lytes-misc | Corrected calcium 0.8 × (4 − albumin); urine anion gap interpretation limits |
| 102 | physiology ecg-paper | QTc limits ≥450 (men) / ≥460 (women), ≤390 short (Rautaharju 2009 full text); QRS-adjusted QT formula (QT − (QRS − 100)) is one of several published adjustments |
| 103 | physiology ecg-patterns, ecg-leads | STEMI J-point thresholds per Thygesen 2018; Sokolow–Lyon ≥35 mm and Cornell >28/>20 mm (Hancock 2009); V4R ≥1 mm; V7–V9 ≥0.5 mm; Brugada type 1 ≥2 mm coved (Antzelevitch 2016) |
| 104 | physiology onc-tls | Cairo–Bishop adult thresholds (uric acid ≥8, K ≥6, phosphate ≥4.5 mg/dL, Ca ≤7 mg/dL), 25% change rule and Howard 2011 modification; venetoclax ramp-up; allopurinol start 1–2 days before therapy |
| 105 | physiology onc-mscc | Thoracic predominance; ~20% present with MSCC as first cancer sign; dexamethasone 10 mg then 4 mg q6h; >48 h paraplegia unlikely to recover (Lawton 2019 full text) |
| 106 | physiology onc-irae | ASCO 2021 grade-based steroid doses (grade 2: 0.5–1 mg/kg/day; grade 3: 1–2 mg/kg/day), taper ≥4–6 weeks, colitis grade 3 = ≥7 stools over baseline; infliximab avoided in hepatitis |
| 107 | physiology onc-hcm | Stewart 2005 proportions (PTHrP ~80%, osteolytic ~20%); calcitonin tachyphylaxis ~48 h; zoledronic acid nadir 2–4 days |
| 108 | physiology onc-fn | G-CSF primary prophylaxis at ~20% FN risk; stop vancomycin at 48 h if cultures negative; empiric antifungal at 4–7 days; vancomycin indications list (Freifeld 2011) |
| 109 | physiology tox-apap | US treatment line 150 µg/mL at 4 h with 4-h half-life and 25% margin below the original Rumack–Matthew line; Dart 2023 high-risk line drawn at 300 µg/mL at 4 h; NAC most effective within 8 h; µmol/L conversion 6.62 |
| 110 | physiology all-ana | IM epinephrine 0.01 mg/kg of 1 mg/mL, max 0.5 mg adult, repeat every 5–15 min; tryptase peak ~1–2 h |
| 111 | physiology all-drug | Latency windows (SJS/TEN 4–28 days, DRESS 2–8 weeks, serum sickness 1–3 weeks); cephalosporin cross-reactivity depends on side-chain similarity; PEN-FAST moderate/high split at 3/4+ |
| 112 | physiology all-angio | ACE-inhibitor angioedema can start years into therapy; acquired C1-INH deficiency with low C1q; HAE attack duration 2–5 days; icatibant evidence in ACE-inhibitor angioedema mixed |
| 113 | physiology geri-* | Orthostatic hypotension definition (≥20/≥10 within 3 min); Fried weight-loss threshold 10 lb; specific Beers 2023 drug examples (nitrofurantoin, glyburide, PPIs); hip fracture one-year mortality statement |
| 114 | anatomy (all specs) | Frequency ratings (1–4) on every procedure view are teaching judgements of how often a hospital internist meets each procedure, not incidence data (content/freq.mjs) |
| 115 | renal native-biopsy, ras-stent | Most post-biopsy bleeds evident within 8–12 h; atherosclerotic RAS stenting no better than medical therapy for most patients (ASTRAL, CORAL; not cited on page); FMD treated with balloon angioplasty alone |
| 116 | pulm thoracentesis, ebus | Diagnostic tap 50–60 mL; therapeutic tap stop at ~1–1.5 L; Light's criteria cut-offs; routine post-tap CXR not needed if asymptomatic; pH < 7.2 chest-tube threshold; EBUS 21–22 G needles |
| 117 | cardio af-ablation, pericardiocentesis | Anticoagulation ≥2 months after ablation then by CHA₂DS₂-VASc; atrio-esophageal fistula at 1–6 weeks; internal mammary artery ~1–2 cm from the sternal edge; drain removal at <25–50 mL/day |
| 118 | neuro lp, thrombectomy | Cord ends L1–L2; Tuffier's line ~L4; adult opening pressure ~10–25 cm H₂O; thrombectomy standard ≤6 h and up to 24 h with perfusion selection |
| 119 | devices pa-cath, tvp | PA catheter tip within ~2 cm of the hilum; RBBB risk with existing LBBB during PA catheter insertion |
| 120 | heme node-biopsy; id spine-biopsy; rheum pji-spacer, shoulder-injection; endo thyroid-fna; derm edc, cryo | FNA alone usually insufficient for lymphoma; ~6-week vertebral osteomyelitis course and 1–2 week antibiotic pause before biopsy; spacer antibiotics (vancomycin + aminoglycoside); posterior glenohumeral landmark (2 cm below, 1 cm medial to posterolateral acromion); 25–27 G thyroid FNA; Bethesda categories; ED&C healing 2–6 weeks; cryo blister healing 1–3 weeks |
| 121 | anatomy round 2 (cardio pci-stent, lead-extraction; pulm bal, nav-bronch; renal avf-angioplasty, ureteroscopy; neuro coiling, itb-pump; devices lij-cvc, ilr) | DAPT duration (often 6–12 months); complete system removal for CIED infection; stones < ~5 mm usually pass; declot within ~48 h; vasospasm days 3–14 and nimodipine 21 days; coiling vs clipping outcome statement (ISAT, not cited); loop recorder ~3-year battery |
| 122 | anatomy round 2 (heme iliac-stent, tj-liver-biopsy; id laminectomy, prevert-abscess; rheum hip-aspiration, dhs; endo thyroid-rfa, apoplexy; derm bullous-biopsy, cyst-excision) | Epidural abscess antibiotics ~6–8 weeks; hip fracture surgery within 36–48 h; RFA volume reduction over 6–12 months and two benign cytologies before ablation; hydrocortisone 100 mg IV in apoplexy; Michel's medium for DIF |
| 123 | surg frequency ratings (all 13 procedure views) | Ratings are editorial estimates of how often an internist meets each procedure, not from a cited source |
| 124 | surg breast views | Blue-dye effects (blue-green urine, transient falsely low SpO₂, rare anaphylaxis); expander ports usually magnetic/MR unsafe, permanent implants generally MR conditional; BIA-ALCL linked to textured implants; ALND nerve-injury list (long thoracic, thoracodorsal, intercostobrachial). Lyman 2017 (SLNB) and Ferguson 2016 (arm precautions) were checked on PubMed |
| 125 | surg vascular views | AAA repair threshold "about 5.5 cm in men, lower in women" (cf. Wanhainen 2019 / Chaikof 2018); open vs EVAR early mortality and reintervention statement; vein vs prosthetic patency; femoral pseudoaneurysm management (thrombin injection, surgery indications); EHIT duplex timing |
| 126 | surg head-and-neck views (tracheostomy, thyroidectomy, parathyroidectomy, laryngectomy, neck-dissection, cricothyroidotomy) | Tracheostomy below the isthmus and first-week displacement risk; tracheo-innominate fistula sentinel bleed; PTH < ~15 pg/mL predicting hypocalcemia (Orloff 2018 abstract, checked); hungry bone syndrome description; chyle leak usually left-sided; frequency ratings (editorial) |
| 127 | surg spine views (microdiscectomy, cauda-equina, spinal-fusion, kyphoplasty, epidural-steroid, mscc) | Conus at about L1; L4–5 disc compresses L5 root; ESI transient hyperglycemia and particulate-steroid risk; Patchell 2005 ambulation result (checked: 84% vs 57%); frequency ratings (editorial) |
| 128 | ob views (all) | Supine hypotension after ~20 weeks; uterine artery crossing ~1–2 cm lateral to cervix; perimortem cesarean if no ROSC by ~4 min (Jeejeebhoy 2015); PPH ≥1,000 mL (ACOG PB 183, checked); severe BP ≥160/110 (ACOG PB 222); methotrexate precautions; frequency ratings (editorial) |
| 129 | renal-dialysis pf-modality figure and modality tables | Typical IHD 3–4 h, SLED/PIRRT 6–12 h schedules; HDF ~4 h 3×/week and HDF/CONVINCE mortality result (checked: HR 0.77); IHD vs CRRT no survival difference and KDIGO CRRT preference for unstable patients / acute brain injury (Lameire & Kellum 2013 summary, checked); pre- vs post-dilution trade-offs (Tandukar 2019, checked); K⁺ ≈6.5 with ECG change threshold (editorial) |
| 130 | renal-dialysis "What changes for the internist" and wrong-turns rows | CRRT 20–25 mL/kg/h delivered, prescribing higher to cover downtime (ATN 2008, RENAL 2009 checked; downtime allowance editorial); RICH citrate vs heparin filter life and bleeding (checked); citrate accumulation signs (total:ionized Ca ratio, no threshold given); CRRT phosphate/Mg loss, hypothermia and antibiotic under-dosing (textbook) |
| 131 | icu-mcs pf-mcs figure and devices table | Approximate device support (IABP < 1 L/min; Impella ~3–6 L/min by size; TandemHeart ~4 L/min); Impella contraindications (LV thrombus, severe AS, mechanical AV); trial results checked (IABP-SHOCK II 39.7% vs 41.3%; ECLS-SHOCK 47.8% vs 49.0%; DanGer Shock HR 0.74 with more complications and KRT; MOMENTUM 3; CESAR; EOLIA) |
| 132 | icu-mcs LVAD-in-ED card | LVAD MAP target range (center-specific); arrest/compressions guidance (AHA VAD statement not checked) |
| 133 | icu-vent pf-ventcmp figure and modes tables | PSV cycle at ~25% of peak flow (typical default, editorial); APRV description and "evidence mixed" (not sourced); HFNC adds modest flow-dependent PEEP (textbook); NIV and HFNC trial results checked (Brochard 1995 intubation 26% vs 74%; FLORALI); Esteban 1995 SIMV slowest (checked) |
| 134 | pharmacology atlas, cardio data (assets/im-pharm/data-cardio.js) | Trials checked on PubMed (PARADIGM-HF, DAPA-HF, EMPEROR-Reduced, RALES ~30% mortality reduction, A-HeFT, SHIFT, VICTORIA, DIG, ALLHAT, SPRINT, DOSE 2.5× arm, CLICK, TRANSFORM-HF); textbook or label values not individually sourced: ACEi creatinine rise up to ~30% acceptable, digoxin level ~0.5–0.9 ng/mL, bumetanide 1 mg ≈ furosemide 40 mg oral, spot urine Na < 50–70 mmol/L ~2 h after a loop dose, SGLT2 hold 3 days (ertugliflozin 4) before surgery (FDA label), 36-h ACEi washout before ARNI (label) |
| 135 | pharmacology atlas, heme data (data-heme.js) | AF trials checked (RE-LY, ROCKET AF, ARISTOTLE, ENGAGE AF); label values: apixaban 2-of-3 dose reduction, rivaroxaban 20 mg with evening meal, edoxaban CrCl > 95 caution, fondaparinux weight tiers and CrCl < 30 contraindication, enoxaparin 1 mg/kg q12h and q24h when CrCl < 30; protamine ~1 mg per 100 units UFH and ~60% LMWH reversal (textbook); CHEST vitamin K threshold INR > 10 without bleeding (Stevens 2021 / earlier CHEST editions — confirm wording) |
| 136 | pharmacology atlas, renal data (data-renal.js) and nephron scene | Segment shares of filtered Na⁺ (≈65 / 25 / 5 / 2–3%, textbook approximations); ADVOR acetazolamide 500 mg IV daily (checked); CLOROTIC (checked); mannitol osmolal gap > ~20 mOsm/kg as accumulation signal (textbook, not sourced) |
| 137 | pharmacology atlas pages | Link to the GI pharmacology atlas not added yet: its public URL could not be verified from this environment (planned for stage 2) |
| 138 | pharmacology atlas, cardio stage 2 (antiarrhythmics, antianginals, lipids in data-cardio.js) | Trials checked on PubMed (CAST, IMPROVE-IT, FOURIER, ODYSSEY OUTCOMES, ORION-10/11, CLEAR Outcomes, REDUCE-IT, CTT 2010) and guidelines (Virani 2023, Grundy 2018, Joglar 2023). Approximate LDL reductions per class (statin 30–50%+, ezetimibe ~20%, PCSK9 mAb 50–60%, inclisiran ~50%, bempedoic acid ~20%), adenosine 6/12 mg, nitrate-free interval 10–12 h, PDE5 washout 24/48 h, procainamide QRS-stop rule (~50%) and icosapent TG cut (~20%) are textbook/label values not re-checked line by line; inclisiran cardiovascular outcome-trial status not verified |
| 139 | pharmacology atlas, heme stage 2 (antiplatelets, lysis and reversal in data-heme.js; platelet and lysis scenes) | Trials checked on PubMed (CURE, TRITON-TIMI 38, PLATO, ATT 2009, ASPREE, TRA 2°P, NINDS, PEITHO, CRASH-2, HALT-IT, Sarode 2013, RE-VERSE AD, ANNEXA-4, ANNEXA-I) and Rao 2025 ACS guideline. Label/textbook values not re-checked line by line: aspirin 75–100 mg, idarucizumab 5 g, andexanet ~90% anti-Xa fall, TXA benefit within ~3 h, factor VII half-life ~6 h, platelet life 7–10 days, protamine risk factors, ticagrelor with aspirin ≤ 100 mg |
| 140 | pharmacology atlas, renal stage 2 (water, hyperkalemia, CKD, CKD-MBD in data-renal.js; gutk, glom and mineral scenes) | Trials and guidelines checked on PubMed (Spasovski 2014, SALT, TEMPO 3:4, HARMONIZE, OPAL-HK, DAPA-CKD, EMPA-KIDNEY, CREDENCE, FIDELIO-DKD, FIGARO-DKD, Ketteler 2017 KDIGO CKD-MBD, EVOLVE). Textbook/label values not re-checked line by line: Na⁺ correction limit 8–10 mmol/L/24 h, insulin K⁺ fall 0.6–1 mmol/L, calcium protection 30–60 min, CaCl 3× elemental Ca, patiromer 3-h separation, ~98% K⁺ intracellular, finerenone 4-week K⁺ check, SZC onset ~1 h |
| 141 | pharmacology atlas, pulmonary data (data-pulm.js; airway and pv scenes) | Guidelines and trials checked on PubMed (GINA 2021 summary, GOLD 2023 summary, IMPACT, ETHOS, MENSA, QUEST, NAVIGATOR, BOREAS, ESC/ERS PH 2022, AMBITION, STELLAR, INPULSIS, ASCEND). Thresholds and textbook values not re-checked line by line: COPD ICS eosinophil cut-offs 100/300 per µL, anti-IL-5 eosinophil ≥ 150–300, SABA > 2×/week, roflumilast FEV1 < 50%, LAMA vs LABA exacerbation advantage, ~50% exacerbation reduction (anti-IL-5), FVC decline halved, riociguat 24-h PDE5i washout, dosing intervals of biologics |
| 142 | pharmacology atlas, endocrine data (data-endo.js; dm, thyroid, hpa and bone scenes) | Guidelines and trials checked on PubMed (ADA Standards 2025 §9, LEADER, SELECT, SURMOUNT-1, EMPA-REG OUTCOME, FLOW, ATA 2016 and 2014, Bornstein 2016, Fleseriu 2021, Eastell 2019, HORIZON, FREEDOM, Neer 2001, ARCH). UKPDS 34 not cited: its PubMed record has no DOI. Textbook/label values not re-checked line by line: A1c reductions per class, weight loss ranges, metformin eGFR thresholds, steroid potency ratios, 3-week HPA suppression rule, levothyroxine 1.6 µg/kg and 25–30% pregnancy increase, fracture reduction percentages, bisphosphonate drug holiday 3–5 years |
| 143 | pharmacology atlas, infectious disease data (data-id.js; bug, fungus and virus scenes) | Guidelines and trials checked on PubMed (IDSA MRSA 2011, candidiasis 2016, aspergillosis 2016, influenza 2018, IAS-USA 2022, MERINO). Label and textbook items not re-checked line by line: carbapenem–valproate interaction, ertapenem spectrum, daptomycin–surfactant, linezolid myelosuppression timing, fluoroquinolone boxed warnings, isavuconazole QT shortening, INSTI/OCT2 creatinine effect, nirmatrelvir renal dose band (eGFR 30–60), remdesivir 3-day outpatient course, baloxavir PA I38T, sofosbuvir–amiodarone bradycardia, ganciclovir activation by UL97. Spectrum and dosing vary with local susceptibility: verify locally. | open |
| 144 | pharmacology atlas, rheumatology data (data-rheum.js; immune and urate scenes) | Guidelines and trials checked on PubMed (ACR RA 2021, EULAR RA 2022, ORAL Surveillance, ACR gout 2020, CARES). Not re-checked line by line: hydroxychloroquine ≤ 5 mg/kg/day and screening schedule, leflunomide cholestyramine washout, JAK inhibitor regulatory positioning, allopurinol starting dose ≤ 100 mg/day, HLA-B*58:01 populations, low-dose colchicine regimen (1.2 mg then 0.6 mg), pegloticase urate-check rule, "~6.8 mg/dL" urate solubility. | open |
| 145 | pharmacology atlas, neuro and addiction data (data-neuro.js; synapse scene) | Guidelines checked on PubMed (CDC opioid 2022, ASAM alcohol withdrawal 2020, APA alcohol use disorder 2018, Jonas 2014). Not re-checked line by line: 50 MME naloxone threshold wording, intranasal naloxone 4 mg and IV 0.04–0.4 mg titration, naltrexone 7–10 days opioid-free, acamprosate CrCl ≤ 30 contraindication, lofexidine labeling, metronidazole disulfiram-like reaction (evidence is weak; stated as "said to"). | open |
| 146 | pharmacology atlas, oncology data (data-onc.js; ici, emesis and marrow scenes; tls and hcm modules reuse urate and bone) | Guidelines and trials checked on PubMed (ASCO irAE 2021, ASCO antiemetics 2020, ASCO WBC growth factors 2015, Coiffier TLS 2008, Endocrine Society hypercalcemia of malignancy 2023, KEYNOTE-024). Not re-checked line by line: G-CSF 20% febrile-neutropenia threshold wording, ESA Hb thresholds (CKD 10–11.5, chemotherapy < 10 g/dL), carboplatin AUC ≥ 4 NK1 indication, olanzapine 5–10 mg days 1–4, metoclopramide 12-week boxed warning, calcitonin tachyphylaxis 48–72 h, febrile neutropenia definition, irAE grading summary. | open |
| 147 | pharmacology atlas, critical care data (data-icu.js; pressor scene; sedation reuses synapse) | Guidelines and trials checked on PubMed (Surviving Sepsis 2021, SOAP II, VASST, ATHOS-3, PADIS 2018, SEDCOM, MENDS2). Not re-checked line by line: vasopressin 0.03 U/min and the SSC 0.25–0.5 µg/kg/min add-on range, norepinephrine starting range, dobutamine 2–20 µg/kg/min, propofol 1.1 kcal/mL, propofol infusion syndrome features, receptor-profile "+" grades (textbook convention). | open |
| 148 | pharmacology atlas, allergy data (data-allergy.js; mast and kinin scenes) | Guidelines and trials checked on PubMed (WAO anaphylaxis 2020, anaphylaxis practice parameter 2023, WAO/EAACI HAE 2021, FAST-3, HELP). Not re-checked line by line: IM epinephrine 0.5 mg adult / 0.01 mg/kg and 0.3/0.15 mg auto-injector doses, tryptase peak timing, glucocorticoids and biphasic reactions wording, lanadelumab interval, icatibant 30 mg, ecallantide boxed warning. Newer HAE agents (e.g. FXIIa antibody, oral on-demand kallikrein inhibitor) not included pending verification. | open |
| 149 | pharmacology atlas, DOAC vs warfarin dashboard (data-maps.js `compare.doac`) | Kidney clearance (dabigatran ~80%, rivaroxaban ~35%, apixaban ~27%, edoxaban ~50%) and half-lives (warfarin ~40 h, dabigatran 12–17 h, rivaroxaban 5–13 h, apixaban ~12 h, edoxaban 10–14 h) are standard textbook and labeling values, not re-checked against each label. Edoxaban CrCl > 95 mL/min caution and andexanet being off-label for edoxaban (US) to confirm against current labeling. |
| 150 | pharmacology atlas, glucose-lowering dashboard (data-maps.js `compare.glucose`) | Efficacy and weight ranks follow the ADA Standards of Care pharmacologic table as remembered; confirm against the current year's table. Tirzepatide MACE now cites SURPASS-CVOT (NEJM 2025, PubMed 41406444: non-inferior to dulaglutide, HR 0.92); HF and kidney entries still "under study". |
| 151 | pharmacology atlas, β-blocker dashboard (data-maps.js `compare.bb`) | Elimination route, lipid solubility and niche uses are standard pharmacology; not checked drug by drug against labeling. |
| 152 | pharmacology atlas, asthma biologic dashboard and airway map (data-maps.js `compare.bio`, `maps.airway`) | Dosing intervals and the "other indications" column (mepolizumab COPD, benralizumab EGPA, tezepelumab nasal polyps, omalizumab food allergy, dupilumab COPD) change with new approvals; confirm against current US labeling. |
| 153 | pharmacology atlas, gastroenterology (data-gi.js, art-gi.js; generated by build/port/port-gi-pharm.mjs) | Ported from the GI Quick Reference pharmacology atlas (classes, drug notes, structures, IBD comparison fields), which carries no VERIFY markers. New here and not checked line by line: the five-step "mechanism" phrases written for the GI classes (MECH in the port script), and the GI uses merged into shared classes (5-HT3, NK1, D2 antiemetics, H2 blockers, glucocorticoids, MRAs, loop diuretics, methotrexate, anti-TNF, JAK inhibitors). IBD comparison table: confirm doses and CD/UC indications against the 2025 ACG guidelines and current labeling. |
| 154 | gastroenterology pharmacology, cirrhosis management maps (pharmacology.mjs `FLOWS.cirrhosis`) | Thresholds and doses (SAAG ≥ 1.1, spironolactone:furosemide 100:40 to 400:160, albumin 6–8 g/L removed, Baveno VII CSPH cut-offs and pre-emptive TIPS criteria, PMN ≥ 250, albumin 1.5 then 1 g/kg, lactulose and rifaximin dosing, protein 1.2–1.5 g/kg) are carried over from the GI site; sources AASLD 2021 ascites guidance, Baveno VII and AASLD/EASL 2014 HE guideline were confirmed on PubMed, but each number was not re-read against the full texts. |
| 155 | neurology and psychiatry pharmacology, part 2 (data-neuro2.js, art-neuro2.js: seizure, migraine, Parkinson, dementia, myasthenia, MS, antidepressants, antipsychotics and lithium) | Class cards are standard pharmacology written from the cited guidelines and trials (Glauser 2016, ESETT, AHS 2021, Armstrong 2020, Clarity AD, TRAILBLAZER-ALZ 2, MG consensus 2020, ADAPT, OPERA, Cipriani 2018, APA 2020, CANMAT/ISBD 2018), not line-checked against labeling. Recent approvals to confirm in current US labeling: nipocalimab and rozanolixizumab indications (AChR vs MuSK), zilucoplan, ublituximab, zavegepant, lecanemab SC maintenance, donanemab stopping rule; clozapine ANC monitoring rules (REMS changes); citalopram dose caps; MAOI washout intervals. |
| 156 | hematology pharmacology, part 2 (data-heme2.js, art-heme2.js: anemia, sickle cell and bleeding disorders, ITP/PNH/MPN) | Standard pharmacology written from Camaschella 2015, Stabler 2013, MSH 1995, HAVEN 3, HERCULES, ASH ITP 2019 and COMFORT-I; not line-checked against labeling. Confirm: crizanlizumab regulatory status (confirmatory trial negative; EU authorisation withdrawn) and voxelotor market withdrawal in 2024; emicizumab dosing intervals; the activated-PCC interaction threshold; ferritin cut-off (30 ng/mL) and PV haematocrit target (45%); fedratinib, pacritinib and momelotinib indications. |
| 157 | oncology pharmacology, part 2 (data-onc2.js, art-onc2.js: cytotoxics, targeted therapy, hormonal therapy) | Standard oncology pharmacology from ESC 2022 cardio-oncology, IRIS, FLAURA, Slamon 2001, PALOMA-2, EBCTCG 2015 and LATITUDE; regimens and doses deliberately omitted. Indications move quickly: confirm current US labeling for trastuzumab deruxtecan (HER2-low), elacestrant, asciminib, pirtobrutinib, adjuvant ribociclib and abemaciclib, PARP inhibitor indications, and darolutamide/apalutamide settings. GnRH agonist flare duration (1–2 weeks) and tamoxifen duration (5–10 years) as remembered. |
| 158 | batch-4 pharmacology (data-more.js, art-more.js: tuberculosis; antimalarials, anthelmintics and RSV antibodies; transplant immunosuppression; alkali; lupus and ANCA vasculitis; cardiomyopathy and ATTR amyloid; pituitary and parathyroid; sex hormones; PBC and MASH; EoE) | Standard pharmacology written from the cited guidelines and trials (Nahid 2016, Ashley 2018, MELODY, ELITE-Symphony, de Brito-Ashurst 2009, EULAR SLE 2023, BLISS-LN, TULIP-2, AURORA 1, ADVOCATE, EXPLORER-HCM, ATTR-ACT, COLCOT, LoDoCo2, ICAP, Endocrine Society 2011 and 2018, TRAVERSE, NAMS 2022, DEVOTE, RESPONSE, ELATIVE, MAESTRO-NASH); not line-checked against labeling. Confirm against current labeling: US market status of obeticholic acid after 2025; vutrisiran ATTR-CM indication; obinutuzumab lupus nephritis indication; elinzanetant approval; semaglutide MASH indication; fezolinetant liver-injury warning and monitoring schedule; acoramidis tolerability wording; the ~10% weight-loss figure for MASH fibrosis (structure `glpmash`). |
| 159 | dermatology pharmacology (data-derm.js, art-derm.js: acne, atopic dermatitis, psoriasis) | Standard pharmacology written from AAD acne 2024, AAD atopic dermatitis 2023 (topical) and 2024 (systemic), SOLO 1 and 2, lebrikizumab phase 3, AAD-NPF biologics 2019 and POETYK PSO-1; not line-checked against labeling. Confirm: nemolizumab indications; roflumilast topical indications; tapinarof atopic dermatitis indication; tralokinumab and lebrikizumab dosing intervals. |
| 160 | critical care pharmacology, part 2 (data-icu2.js, art-icu2.js: corticosteroids in septic shock) | Written from Surviving Sepsis 2021, ADRENAL and APROCCHSS; no doses stated on the card. Confirm against current guidance: the vasopressor threshold for starting hydrocortisone and the course length and taper. |
| 161 | batch-5a pharmacology (data-b5a.js, art-b5a.js: beta-blockers, central agents and hypertensive emergency; triglycerides and HoFH; cystic fibrosis, COPD add-ons and smoking cessation; IgA nephropathy; anemia of CKD; obesity; acarbose, pramlintide and glucagon; SERMs, vitamin D and calcium; teplizumab, teprotumumab and crinecerfont) | Standard pharmacology written from the cited guidelines and trials (2017 ACC/AHA, PROMINENT, AIM-HIGH, Cuchel 2013, ELIPSE-HoFH, SEQUOIA-HCM, Middleton 2019, ENHANCE, EAGLES, PROTECT, ALIGN, NefIgArd, APPLAUSE-IgAN, ASCEND-D, CONQUER, COR-I, Clément 2020, STOP-NIDDM, MORE, VITAL, Herold 2019, OPTIC, CAHtalyst); not line-checked against labeling. Confirm: aficamten US approval and labeling; iptacopan C3 glomerulopathy and IgAN full-approval status; daprodustat US marketing status; sparsentan and atrasentan REMS requirements; setmelanotide, teplizumab and crinecerfont age limits. |
| 162 | batch-5b pharmacology (data-b5b.js, art-b5b.js, art-neuro2.js seizure T-type channel: hepatitis B, CMV, lenacapavir, tecovirimat and molnupiravir; terbinafine, nystatin and itraconazole; tigecycline; analgesics; esketamine, dextromethorphan–bupropion, neurosteroids, multimodal antidepressants, buspirone and hydroxyzine; xanomeline–trospium and VMAT2 inhibitors; ALS, SMA and spasticity; NMOSD; clobazam, cenobamate and ethosuximide) | Standard pharmacology written from the cited guideline and trials; not line-checked against labeling. Confirm: lenacapavir PrEP labeling and dosing interval; current US access route for tecovirimat in mpox; molnupiravir still EUA-only; esketamine monotherapy labeling; brexanolone US availability; inebilizumab approval for IgG4-related disease; lidocaine 5% patch application schedule; tramadol pediatric contraindications. |
| 163 | batch-5c pharmacology (data-b5c.js, art-b5c.js: luspatercept, iron chelators and PNH complement inhibitors; antibody–drug conjugates, T-cell engagers, etoposide and bleomycin; alectinib, sotorasib, dabrafenib–trametinib and lenvatinib; PAMORAs, eluxadoline, alosetron and teduglutide; Wilson disease; intranasal steroids, antihistamines, allergen immunotherapy and remibrutinib; rosacea; alopecia areata JAK inhibitors, permethrin and terbinafine; spesolimab, hidradenitis biologics and dapsone) | Standard pharmacology written from the cited trials and the AASLD 2022 Wilson guidance; not line-checked against labeling. Confirm: remibrutinib US approval and dose; pegcetacoplan C3G/IC-MPGN approval; teclistamab REMS status; ritlecitinib and deuruxolitinib age limits; permethrin application time; spesolimab subcutaneous maintenance labeling; luspatercept first-line MDS labeling (COMMANDS). |
| 164 | batch-6 pharmacology (data-b6.js, art-b6.js: ADHD stimulants, atomoxetine and guanfacine; Z-drugs, orexin antagonists and trazodone; novel β-lactam/β-lactamase inhibitors, aztreonam, cefiderocol, nitrofurantoin and fosfomycin; vonoprazan, bismuth quadruple therapy, fidaxomicin, oral vancomycin and bezlotoxumab; tamsulosin, 5α-reductase inhibitors, antimuscarinics, β3 agonists and PDE5 inhibitors for ED; terlipressin and albumin for hepatorenal syndrome; proteasome inhibitors, IMiDs, anti-CD38 antibodies; hypomethylating agents, FLT3 and IDH1 inhibitors, ATRA and arsenic trioxide) | Standard pharmacology written from the cited trials and guidelines (MTA, AASM 2017, IDSA AMR 2026, IDSA/ESCMID 2011, IDSA/SHEA 2021, ACG 2024, MTOPS, CONFIRM, MAIA, S0777, VIALE-A, RATIFY, ADMIRAL, AGILE, APL0406); not line-checked against labeling. Confirm: bezlotoxumab US availability after discontinuation; vonoprazan H. pylori labeling; DORA scheduling; terlipressin boxed warning and exclusion thresholds; aztreonam–avibactam approval status; cefiderocol and newer BL/BLI indications against the IDSA 2026 guidance (online publication, no volume/pages yet); quizartinib and olutasidenib labeling; lenalidomide REMS details. |
| 165 | core physiology additions (neuro/phys-d.mjs stroke and status epilepticus; renal/phys-e.mjs AKI and nephritic vs nephrotic; pulm/phys-e.mjs PE/RV strain and ARDS; cardio/phys-e.mjs valve disease; heme/phys-e.mjs sickle cell/thalassemia and transfusion; ecg/phys-d.mjs arrhythmia recognition; onc/phys-d.mjs CRS/ICANS; id/phys-e.mjs tuberculosis) | Teaching summaries written from the cited guidelines and trials (AHA/ASA 2026 AIS, AES 2016, ESETT, KDIGO 2021 GN, Kellum 2021, ESC 2019 PE, PROSEVA, ARDSNet, ATS 2023 ARDS, ACC/AHA 2020 VHD, Kato 2018, Taher 2018, AABB 2023, ACC/AHA 2023 AF, ACC/AHA 2015 SVT, ASTCT 2019, ATS/CDC/IDSA 2016 TB, CDC 2020 LTBI, Dorman 2021); not line-checked against full text. Confirm: 2026 AIS thresholds (4.5 h IV thrombolysis window, BP <185/110 before and <180/105 after lysis, permissive 220/120 otherwise); FACTT conservative-fluid statement; AABB transfusion thresholds and transfusion-reaction timing windows; ASTCT CRS oxygen cut-off (≤6 L/min) and ICE scoring; TB regimen details (RIPE 2+4, 4-month rifapentine–moxifloxacin eligibility, 3HP/4R/3HR) and quoted reactivation risks; severe AS/MR intervention thresholds. |
| 166 | geriatrics additions (geri/phys-b.mjs: incontinence, nutrition/sarcopenia/dysphagia, cognition and capacity, perioperative care, immobility and pressure injury; geri/pharmacology.html: data-geri.js, art-geri.js, deprescribing flows in content/pharm/pharmacology.mjs) | Teaching summaries written from the cited sources (Lukacz 2017, Gray 2015, ESPEN 2019, EWGSOP2, AGS 2014 feeding tubes, ASPEN 2020 refeeding, Lancet Commission 2024, Appelbaum 2007, ACS NSQIP/AGS 2016, AGS 2015 postoperative delirium, Covinsky 2011, NPIAP/Edsberg 2016, AGS Beers 2023, STOPP/START v3, Pottie 2018, Farrell 2017, Bjerre 2018); not line-checked against full text. Pottie, Farrell and Bjerre have no DOI in PubMed and are cited by PMID. Confirm: Lancet 2024 "14 modifiable risk factors" list (abstract not in PubMed); ESPEN protein target (≥1 g/kg/day); Beers 2023 wording for sulfonylureas, PPIs (>8 weeks), NSAIDs (CrCl <30), rivaroxaban vs apixaban, warfarin, digoxin >0.125 mg/day and gabapentinoid–opioid combination; apixaban AF dose-reduction criteria, enoxaparin CrCl <30 adjustment and metformin eGFR thresholds against current labels; deprescribing taper steps (25% every 2 weeks for BZRAs; 75/50/25% steps every 1–2 weeks for antipsychotics); hip fracture timing ("early surgery") and NPIAP "do not reverse-stage" wording. |
| 167 | geriatrics mobility aids (geri/phys-d.mjs: device line-up, cane-fitting slider, bathroom safety) | Teaching summary from Bradley 2011 and Van Hook 2003 (Am Fam Physician; no DOI in PubMed, cited by PMID 21842786 and 12725450), Bateni 2005 and the 2022 World Falls Guidelines. Bradley's abstract confirms the wrist-crease height, the contralateral hand and advancing the cane with the opposite leg. Confirm: elbow flexion target of about 15–30°; the slider's elbow angle is a schematic (about 3° per cm of handle height), not a measured relationship; Medicare Part B coverage of canes, walkers and wheelchairs, the face-to-face requirement for power mobility devices, and non-coverage of grab bars, raised toilet seats and bath benches versus coverage of commodes (marked VERIFY in the page). |
| 168 | geriatric assessment tools (geri/tools.mjs → geri/tools.html: FAST, Mini-Cog, AD8, 4AT, PHQ-2, Katz, Lawton, Clinical Frailty Scale v2.0, Timed Up and Go, EWGSOP2 sarcopenia check) | References confirmed in PubMed (Reisberg 1988 and Lawton 1969 have no DOI and are cited by PMID). Item wording is paraphrased; several instruments are copyrighted (AD8 © Washington University, CFS © Dalhousie, Mini-Cog, PHQ). Confirm: FAST stage wording; Medicare hospice dementia criteria quoted in the FAST result (FAST 7 plus a complication in the past 12 months, with the complication list); Mini-Cog 0–5 scoring with a positive screen at 0–2; Katz interpretation bands used (6 full function, 3–5 partly dependent, 0–2 severely dependent); CDC STEADI TUG cut-off of 12 s or more; 4AT score bands (0, 1–3, 4 or more) and item scoring; EWGSOP2 cut-offs (grip <27 kg men / <16 kg women, five chair stands >15 s, gait speed ≤0.8 m/s). |
| 169 | geriatrics sleep (geri/phys-e.mjs: hypnogram figure, sleep-efficiency/sleep-window and STOP-Bang calculators) | Teaching summary from Ohayon 2004, ACP 2016 (Qaseem), AASM 2017 pharmacologic (Sateia), AASM 2021 behavioral (Edinger), Chung 2008 (STOP) and AASM 2025 restless legs (Winkelman), plus Beers 2023; all confirmed in PubMed. Hypnogram traces are schematic. Confirm: STOP-Bang risk bands (0–2, 3–4, 5–8); sleep-restriction rules used in the calculator (5-hour minimum window; ≥90% add 15 min, 85–89% keep, <85% inefficient); Beers 2023 status of orexin receptor antagonists and the doxepin ≤6 mg allowance; drug options for REM sleep behavior disorder in older adults; RLS iron thresholds (ferritin ≤75 ng/mL or TSAT <20%) as quoted from the AASM 2025 abstract. |

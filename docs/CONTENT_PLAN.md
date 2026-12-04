# Content plan

**Legend.** ➕ = my addition beyond the brief's starting list (please veto any you don't want). 🔗 = cross-link to another specialty instead of duplicating. Section ids are `<spec>-<slug>`; anatomy view ids are `anat-<id>`.

**Every physiology section** has: a 30-second summary (`details.t30`), at least one `.pfig` figure, a "When it goes wrong" table, pearl/pitfall/high-yield boxes, a clinical-correlation `<details>` case, a quiz of **4–6** board-style vignettes with explanations, and sources. (The reference has 4 per organ; new sections aim for 5.)

**Every anatomy view** has: name, one-line description, caption (removed / rerouted / added), labeled anastomoses or device parts, a normal-vs-altered toggle (via `ref`), a comparison-table row, effects (physiology and complications), and **Implications for the internist** (access, imaging, complications with timing, red flags).

**Sourcing rule.** The sources listed are what I *plan* to use. No DOI is written into a page until I've resolved it through PubMed or doi.org in that phase. Anything I can't confirm is marked `<!-- VERIFY -->` and listed in `VERIFY.md`. Textbooks are cited by title and edition, without page numbers unless verified.

**Rough size.** About 8–10 physiology sections, 15–25 figures, 40–55 quiz questions and 20–45 anatomy views per specialty.

---

## 1. Gastroenterology & hepatology (port, Phase 1)

**Physiology**: port `physiology.html` 1:1. Sections: intro, esophagus, stomach, small intestine, colon, pancreas, liver, gallbladder & biliary, ENS/motility/hormones, the 50 must-know concepts, sources. All 15 figures, 42 questions, 8 cases and the stool osmotic gap calculator.
- 🔗 Add cross-links only: hepatorenal (portal figure) → `renal-gfr`; bilirubin/hemolysis → `heme-hemolysis`; incretin (hormone map) → `endo-insulin`; bile-acid/vitamin D → `endo-calcium`; GI losses and acid–base table → `renal-acidbase`.
- Post-port enrichment (later, not Phase 1): per-section source lists. The reference has only page-level sources.

**Anatomy**: port all 69 views in 11 categories unchanged. Add `implications` to all 69 (see the open question in the Phase 0 summary). 🔗 Bariatric views → `endo-insulin` / `endo-calcium`; liver transplant → `id` (opportunistic infections, brief); TIPS → `renal` (hepatorenal), `pulm` (hepatopulmonary / portopulmonary ➕ note).

Sources (existing, all verified): Chicago Classification v4.0 (Yadlapati 2021); AGA GERD clinical practice update (Yadlapati 2022); Baveno VII (de Franchis 2022); Gellért 2025 Obes Surg; Gangwani 2024 J Clin Gastroenterol; Elsharif 2020 Clin J Gastroenterol; Sleisenger & Fordtran; Johnson, *Physiology of the GI Tract*; Boron & Boulpaep.

---

## 2. Cardiology (Phase 2)

### Physiology (`cardio/physiology.html`)
| id | Section | Figures (stepper unless noted) | Overlays |
|---|---|---|---|
| cardio-cycle | Cardiac cycle (Wiggers) | Wiggers diagram: 7 phases with LV/LA/aortic pressure, LV volume, ECG, heart sounds, aligned | AS, MS, AR, MR, tachycardia (diastole shortens) |
| cardio-pv | Pressure–volume loops | PV loop builder: ESPVR, EDPVR, Ea; loop stepping through 4 phases | ↑preload, ↑afterload, ↑contractility; AS, AR, MS, MR, HFrEF, HFpEF |
| cardio-starling | Frank–Starling & ventricular function | Starling curves family; ➕ venous return curve intersection (Guyton) | Inotropy, volume, sepsis/vasodilation, HF |
| cardio-ap | Action potentials & ion channels | Ventricular myocyte phases 0–4; SA nodal AP; channel/current table | Drug targets: Na⁺ blockers (IA/IB/IC), β-blockers, K⁺ blockers (III), CCBs; hyperkalemia; long QT |
| cardio-ecg | Conduction system & ECG genesis | Impulse travelling SA → AV → His → bundles → Purkinje, building P-QRS-T; vector/lead view | LBBB, RBBB, AV blocks (1°, Mobitz I/II, 3°), WPW pre-excitation |
| cardio-coronary | Coronary flow & autoregulation | Phasic LV vs RV coronary flow; autoregulation plateau; supply–demand | Fixed stenosis, tachycardia, ↑LVEDP, coronary steal ➕ |
| cardio-hemo | Hemodynamics & the PA catheter | PAC float-through waveforms (RA → RV → PA → wedge); Fick and thermodilution calculator inline (CO = VO₂ / (CaO₂ − CvO₂)); SVR/PVR formulae | Tamponade, RV infarct, severe MR (giant v), PE |
| cardio-shock | Shock phenotypes | Table + interactive "dial" figure: CO, SVR, PCWP, CVP, SvO₂ arrows by phenotype | Cardiogenic (LV/RV), distributive, hypovolemic, obstructive; mixed |
| cardio-murmur | Murmurs & maneuvers | Timing diagram (S1/S2) with murmur shapes; maneuver matrix (Valsalva, squat, handgrip, leg raise, amyl nitrite) | AS vs HCM (Valsalva/squat), MVP click shift |
| cardio-raas | Neurohormonal activation in HF | RAAS + SNS + natriuretic peptides cascade with feedback | Drug targets: ACEi/ARB/ARNI, MRA, β-blocker, SGLT2i ➕ |
| ➕ cardio-peri | Pericardial physiology: tamponade vs constriction | Ventricular interdependence, pulsus paradoxus, Kussmaul, dip-and-plateau | Tamponade, constriction, restrictive CM (🔗 pulm heart–lung) |
| cardio-must | Cardio physiology every IM resident should know | — (summary list, tables, 10-Q missed-questions quiz) | |

### Surgical, device & procedural anatomy (`data/anatomy/cardio.json`)
Frames: `heart` (anterior heart and great vessels), `coronary` (coronary tree), `chest` (device and CXR frame), `aorta` (whole aorta), `cong` (congenital schematic).

| Category | Views |
|---|---|
| Reference | Normal heart & great vessels; coronary anatomy, right-dominant; left-dominant & codominant; normal aorta; normal chest (device frame) |
| Coronary / CABG | LIMA–LAD; SVG grafts (aorto-coronary); radial artery graft; sequential / Y-grafts; ➕ PCI access: radial vs femoral (safe-to-cath notes) |
| Aortic valve | SAVR (mechanical vs bioprosthetic); TAVR transfemoral; TAVR alternative access (transcarotid, subclavian/axillary, transcaval ➕); ➕ valve-in-valve; ➕ Ross procedure |
| Mitral / tricuspid | Mitral repair (ring annuloplasty ± leaflet resection); mitral replacement; TEER (MitraClip/PASCAL); TMVR; ➕ tricuspid TEER (brief) |
| Aorta | Bentall; valve-sparing root (David); hemiarch / total arch; elephant trunk & frozen elephant trunk; EVAR; TEVAR |
| Rhythm devices | Single/dual-chamber pacemaker; ICD (transvenous); CRT (CS lead); leadless pacemaker; subcutaneous ICD; conduction-system pacing (His / LBBAP) lead positions |
| Structural | LAAO (Watchman-type plug); PFO/ASD closure device; ➕ alcohol septal ablation vs myectomy (HCM) |
| Mechanical support (shared `mcs`, 🔗 pulm) | IABP; Impella (axial, LV → aorta); VA-ECMO: femoral and central cannulation + differential hypoxia (Harlequin) overlay; TandemHeart; ➕ LV venting on ECMO (brief); durable LVAD (inflow apex, outflow ascending aorta, driveline) |
| Transplant | Orthotopic heart transplant: bicaval vs biatrial |
| Adult congenital | TOF repair; arterial switch; atrial switch (Mustard/Senning); Glenn; Fontan (lateral tunnel / extracardiac); Rastelli; ➕ coarctation repair |

Internist notes, per view as applicable: which arteries are safe to cath or puncture (a radial artery used as a CABG conduit → no radial lines; LIMA graft → avoid ipsilateral subclavian lines or AV access issues ➕); absent radial pulse after radial harvest is expected; MRI-conditional status by device class; endocarditis risk (prosthetic valve, repaired congenital disease with residual shunt); anticoagulation implications (mechanical valve vs bioprosthesis vs TAVR vs LAAO vs LVAD); LVAD: no palpable pulse, Doppler MAP, driveline infection.

Sources (planned, DOIs to verify): 2020 ACC/AHA valvular heart disease guideline (Otto et al.); 2022 AHA/ACC/HFSA heart failure guideline (Heidenreich et al.); 2022 ACC/AHA aortic disease guideline (Isselbacher et al.); 2018 AHA/ACC adult congenital heart disease guideline (Stout et al.); 2023 HRS/APHRS/LAHRS guideline on cardiac physiologic pacing (Chung et al.); 2021 ESC pacing and CRT guideline (Glikson et al.); 2023 ISHLT MCS guideline (Saeed et al.); SCAI shock classification (Baran 2019; Naidu 2022 update); ELSO guidance on VA-ECMO; *Braunwald's Heart Disease*; Guyton & Hall; Boron & Boulpaep; Klabunde, *Cardiovascular Physiology Concepts* ➕.

---

## 3. Pulmonary & critical care (Phase 3: built)

**As built:** the A–a gradient is an inline calculator inside the hypoxemia section, and sleep-disordered breathing is folded into control of breathing (10 sections + intro, must-know, sources). Anatomy: 26 pulmonary views + 6 shared MCS views (IABP, Impella, VA-ECMO femoral/central, TandemHeart). Sleeve and segmentectomy are drawn on the RUL and LUL respectively; lobectomy variants for other lobes are described in text rather than drawn separately.

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| pulm-vq | V/Q matching & the five causes of hypoxemia | Three-compartment lung (dead space ↔ normal ↔ shunt); stepper through the 5 causes, with the response to 100% O₂ | Shunt, V/Q mismatch, hypoventilation, diffusion limitation, low FiO₂ |
| pulm-aa | A–a gradient | Alveolar gas equation calculator inline in the figure (PAO₂ = FiO₂(Patm − PH₂O) − PaCO₂/R) | Age-expected gradient |
| pulm-o2hb | O₂–Hb dissociation & O₂ content | Curve with P50, DO₂ panel (CaO₂ formula) | Right shift (↑CO₂, ↑H⁺, ↑temp, ↑2,3-BPG), left shift, CO poisoning, methemoglobin, anemia |
| pulm-co2 | CO₂ transport | RBC chloride shift stepper; Haldane effect | Haldane in COPD on high FiO₂ |
| pulm-mech | Compliance, resistance & loops | Pressure–volume (static) and flow–volume loops | Obstructive, restrictive, fixed/variable intra-/extrathoracic upper-airway obstruction |
| pulm-pft | PFT & DLCO patterns | Spirometry / volumes / DLCO pattern table + decision figure | COPD, asthma, ILD, neuromuscular, obesity, PVD, anemia/hemorrhage (DLCO) |
| pulm-control | Control of breathing | Central and peripheral chemoreceptors; CO₂ response curve | Opioids, chronic hypercapnia, metabolic acidosis (Kussmaul) |
| pulm-circ | Pulmonary circulation & HPV | West zones; HPV; PVR vs lung volume U-curve | Pulmonary hypertension groups (brief), altitude, PE |
| pulm-vent | Ventilator mechanics | Pressure/flow/volume waveform stepper (VC vs PC); peak vs plateau; driving pressure; auto-PEEP (expiratory hold) | ↑resistance (bronchospasm, kinked tube), ↓compliance (ARDS, pneumothorax), auto-PEEP |
| pulm-hli | Heart–lung interactions | Spontaneous vs positive-pressure breathing effects on venous return, LV afterload; pulse-pressure variation | Hypovolemia, RV failure, tamponade (🔗 cardio-peri) |
| pulm-pleura | Pleural fluid formation (Starling) | Parietal → pleural space → lymphatics stepper | Transudate (↑hydrostatic, ↓oncotic), exudate (↑permeability, ↓lymphatic drainage) |
| ➕ pulm-sleep | Sleep-disordered breathing physiology (brief) | Upper-airway collapse during sleep; obesity hypoventilation | OSA, CSA/Cheyne–Stokes (🔗 cardio HF) |
| pulm-must | Must-know summary + missed-questions quiz | | |

### Surgical & procedural anatomy
Frames: `airway` (tracheobronchial tree), `lung` (lobes & fissures), `chest` (shared with cardio devices), `mediastinum` (nodal stations), `neck` (trach).

| Category | Views |
|---|---|
| Reference | Lobar & segmental bronchi (right 10 / left 8–10 segments); fissures; IASLC lymph node station map, with EBUS and EUS reach overlay |
| Resection | Wedge; segmentectomy; lobectomy (each lobe as a variant layer); pneumonectomy + post-pneumonectomy space over time; sleeve lobectomy |
| Volume reduction | LVRS; endobronchial valves (with target-lobe atelectasis) |
| Transplant | Single lung; bilateral sequential (bronchial anastomoses, PA/atrial cuff); airway complications (dehiscence, stenosis, malacia) as effects |
| Airway | Surgical tracheostomy vs percutaneous dilatational (tube anatomy: cuff, inner cannula, flange; ➕ tracheostomy vs laryngectomy stoma: "neck breather" airway difference); airway stents (silicone vs metal; tracheal, Y-stent) |
| Pleura | Chest tube (safe triangle, tube position, Seldinger vs blunt dissection); indwelling pleural catheter; pleurodesis; decortication |
| ECMO (shared `mcs`) | VV-ECMO femoral–jugular two-site; dual-lumen single-site cannula (positioning in RA/IVC, recirculation) |
| Other | Whole lung lavage (brief: double-lumen tube isolation) |

Sources (planned): *West's Respiratory Physiology* (12th ed.) and *West's Pulmonary Pathophysiology*; Lumb's *Nunn's Applied Respiratory Physiology* ➕; 2022 ERS/ATS technical standard on interpretive strategies for lung function tests (Stanojevic et al.); 2017 ERS/ATS DLCO standard (Graham et al.); IASLC lymph node map (Rusch et al., J Thorac Oncol 2009); 2023 BTS pleural disease guideline; ELSO guidelines (VV-ECMO); ISHLT consensus on airway complications after lung transplant ➕ (to locate); Guyton & Hall.

---

## 4. Nephrology (Phase 4: built)

**As built:** 8 sections + intro, must-know, sources. Tubuloglomerular feedback and the RAAS are merged into `renal-gfr` (one glomerulus figure with TGF and RAAS steps; NSAID, ACE-I/ARB, SGLT2i, renal artery stenosis and obstruction overlays); hepatorenal syndrome appears in that section's "when it goes wrong" table rather than as an overlay. The anion gap / albumin / Δ–Δ / Winters calculator is inline in `renal-acidbase`. Anatomy: 20 views in 7 categories on three frames (abdomen/pelvis, right arm, neck/chest); a neck/chest reference view was added for the tunneled catheter. Osmotic diuretics are covered in text (countercurrent section) rather than as a nephron overlay.

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| renal-nephron | Nephron segment-by-segment transport | One stepper per segment (PCT, thin limbs, TAL, DCT, CD principal & intercalated) with transporter cells | Diuretic site: acetazolamide, loop, thiazide, amiloride/ENaC, MRA, SGLT2i ➕, osmotic; Bartter/Gitelman/Liddle mimics |
| renal-gfr | GFR & autoregulation | Glomerulus with afferent and efferent arterioles; myogenic + TGF | NSAIDs (afferent constriction), ACEi/ARB (efferent dilation), SGLT2i (TGF restoration), hepatorenal (🔗 GI) |
| renal-tgf | Tubuloglomerular feedback | Macula densa stepper | ↑ distal NaCl, SGLT2i, loop diuretic |
| renal-cc | Countercurrent multiplication & ADH | Loop of Henle multiplier stepper; urea recycling; aquaporin-2 trafficking | Loop diuretic (washout), central vs nephrogenic DI, SIADH |
| renal-nawater | Sodium vs water balance | Two-axis figure: volume (Na⁺ content) vs tonicity (water); effective arterial volume | Hyponatremia phenotypes, HF/cirrhosis (🔗) |
| renal-k | Potassium handling | Internal shift (insulin, β₂, acid–base) and principal-cell secretion (flow, aldosterone, Na⁺ delivery) | Hyperkalemia drugs (ACEi, trimethoprim, heparin, CNI) |
| renal-acidbase | Acid–base | HCO₃⁻ reabsorption (PCT); ammoniagenesis; α-intercalated cell H⁺ secretion; ➕ anion gap / Δ–Δ calculator inline | RTA type 1, 2, 4; GI losses (🔗 GI) |
| renal-mineral | Calcium/phosphate/PTH/FGF23/vitamin D | Hormone loop figure (kidney, gut, bone, parathyroid) | CKD-MBD, hypoparathyroidism, vitamin D deficiency (🔗 endo-calcium) |
| renal-raas | RAAS | Cascade with feedback | ACEi/ARB/MRA/renin inhibitor |
| ➕ renal-dialysis | Dialysis & PD transport physiology | Diffusion vs convection vs ultrafiltration; peritoneal membrane | Disequilibrium, high transporter |
| renal-must | Must-know summary + quiz | | |

### Surgical & access anatomy
| Category | Views |
|---|---|
| Reference | Kidneys, ureters, bladder & retroperitoneal vessels; arm vasculature (access frame) |
| Transplant | Kidney transplant (iliac fossa, external iliac anastomoses, ureteroneocystostomy, ureteral stent; biopsy approach); SPK (pancreas with enteric vs bladder drainage) 🔗 endo |
| Vascular access | Radiocephalic AVF; brachiocephalic AVF; transposed brachiobasilic AVF; forearm loop & upper-arm AV graft; tunneled HD catheter (IJ, tip at cavoatrial junction / RA) 🔗 heme lines |
| Peritoneal dialysis | PD catheter (deep and superficial cuffs, pelvic tip, exit site) |
| Surgery | Partial nephrectomy; radical nephrectomy |
| Urinary diversion | Ileal conduit; orthotopic neobladder; Indiana pouch (continent cutaneous). Metabolic consequences effects: hyperchloremic acidosis, B12, stones |
| Drainage | Percutaneous nephrostomy; double-J ureteral stent; ➕ suprapubic catheter 🔗 devices |

Sources (planned): *Brenner & Rector's The Kidney*; Rose & Post, *Clinical Physiology of Acid-Base and Electrolyte Disorders* ➕; KDOQI 2019 vascular access guideline (Lok et al., AJKD 2020); KDIGO 2017 CKD-MBD update; KDIGO 2024 CKD guideline; ISPD catheter-related recommendations 2019 (Crabtree et al.) ➕; KDIGO 2020 kidney transplant candidate guideline ➕ (to verify relevance); Boron & Boulpaep.

---

## 5. Endocrinology (Phase 5: built)

**As built:** 8 sections + intro, must-know, sources. `endo-calcium` and `endo-water` have their own figures (PTH–Ca²⁺ set-point curve; ADH–osmolality curve) and link to `renal-mineral`, `renal-cc` and `renal-nawater` instead of duplicating them. Effective osmolality / corrected Na⁺ / anion gap calculator is inline in `endo-dka`. Anatomy: 13 views on three frames (anterior neck, adrenal, sagittal sella), including a macroadenoma teaching view; SPK, bariatric and pancreatic views are linked, not duplicated.

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| endo-hp | Hypothalamic–pituitary axes | Axis stepper (CRH-ACTH-cortisol, TRH-TSH-T4, GnRH-LH/FSH, GHRH-GH-IGF-1, dopamine–prolactin) with feedback | Lesion location: primary vs secondary vs tertiary; prolactinoma; stalk effect; Sheehan |
| endo-thyroid | Thyroid hormone synthesis & regulation | Follicular cell stepper: NIS, TPO, thyroglobulin, deiodinases | Graves (TRAb), Hashimoto, iodine excess (Wolff–Chaikoff, Jod-Basedow), amiodarone, thionamide targets, sick euthyroid |
| endo-adrenal | Adrenal cortex zones & steroidogenesis | Steroidogenic pathway map | Enzyme blocks: 21-hydroxylase, 11β-hydroxylase, 17α-hydroxylase; drugs (ketoconazole, metyrapone) |
| endo-catechol | Catecholamines | Synthesis and receptor map | Pheochromocytoma; α before β |
| endo-insulin | Insulin secretion, counter-regulation, fasting vs fed | β-cell K_ATP stepper; incretins (🔗 GI hormone map); fed/fasting fuel flow | Sulfonylurea, GLP-1 RA, SGLT2i, T1DM, T2DM |
| endo-dka | DKA vs HHS | Insulin deficiency → lipolysis/ketogenesis vs hyperosmolar path; K⁺ shift | Euglycemic DKA (SGLT2i) |
| endo-calcium | Calcium homeostasis | Shared with renal-mineral (one definition, 🔗) plus the parathyroid CaSR | Primary/secondary/tertiary HPT, FHH, malignancy (PTHrP) |
| endo-water | Water disorders | 🔗 renal-cc (shared figure, endocrine framing: DI and SIADH) | |
| endo-must | Must-know + quiz | | |

### Surgical anatomy
| Category | Views |
|---|---|
| Reference | Neck: thyroid, parathyroids, RLN, superior laryngeal nerve (external branch); adrenal & venous drainage; sella |
| Thyroid / parathyroid | Total vs hemithyroidectomy (RLN, EBSLN, parathyroid preservation); parathyroidectomy (focused vs 4-gland); ectopic parathyroid sites (thymic, intrathyroidal, retroesophageal, undescended) |
| Adrenal | Left vs right adrenalectomy (left adrenal vein → left renal vein; right → IVC directly); AVS catheter positions |
| Pituitary | Transsphenoidal approach |
| 🔗 Links | GI bariatric views and pancreatectomy/TPIAT (no duplicates); SPK (renal) |

Sources (planned): *Williams Textbook of Endocrinology*; Endocrine Society guidelines (primary aldosteronism; adrenal insufficiency; Cushing syndrome; pheochromocytoma/paraganglioma; hyponatremia via the European joint guideline ➕); 2015 ATA thyroid nodule & DTC guideline (Haugen et al.); 2016 AAES parathyroidectomy guideline (Wilhelm et al.); 2024 hyperglycemic crises consensus report (ADA/EASD/JBDS/AACE/DTS) (to verify authorship and DOI).

---

## 6. Hematology & oncology (Phase 6: built)

**As built:** 8 sections + intro, must-know, sources. Complement is authored here (`heme-complement`) and will be linked from ID rather than duplicated. Reticulocyte production index calculator inline in `heme-hemolysis` (no clinical scoring calculators). Anatomy: 9 views on three frames (upper abdomen/IVC, posterior pelvis, lymph node regions): splenomegaly, splenectomy, partial splenic embolization, IVC filter and its complications, bone marrow biopsy, node regions. Central lines, PICCs and ports live on the devices page and are linked, not duplicated.

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| heme-hemato | Hematopoiesis | Lineage tree with cytokines (EPO, TPO, G-CSF) | Aplasia, MDS, myeloproliferative (JAK2), CKD anemia (EPO) 🔗 renal |
| heme-coag | Coagulation: cell-based model | Initiation → amplification → propagation stepper on TF-bearing cell and platelet; PT/aPTT map | Anticoagulant targets: warfarin, UFH, LMWH, fondaparinux, DOAC Xa/IIa; hemophilia; DIC; liver disease (🔗 GI) |
| heme-plt | Platelet adhesion & aggregation | vWF–GPIb, GPVI, ADP–P2Y12, TXA₂, GPIIb/IIIa stepper | Antiplatelet targets (aspirin, P2Y12, GPIIb/IIIa); vWD; Bernard–Soulier; Glanzmann; uremic platelets 🔗 renal |
| heme-fib | Fibrinolysis | Plasminogen → plasmin; tPA/PAI-1; D-dimer genesis | Tranexamic acid, thrombolytics |
| heme-iron | Iron metabolism & hepcidin | Duodenal absorption (🔗 GI absorption map), ferroportin, hepcidin regulation | Iron deficiency, inflammation, hemochromatosis (HFE) |
| heme-hemolysis | Hemoglobin & hemolysis | Intravascular vs extravascular pathways with lab markers | AIHA (warm/cold), MAHA (TTP/HUS), G6PD, PNH (🔗 complement) |
| heme-complement | Complement in hematologic disease | 🔗 shared with id-complement; heme overlays | PNH, aHUS, cold agglutinin; eculizumab target |
| heme-tls | Tumor lysis physiology | Cell lysis → K⁺, PO₄³⁻, uric acid → Ca²⁺ ↓, AKI | Allopurinol vs rasburicase targets (🔗 rheum-urate) |
| heme-must | Must-know + quiz | | |

### Procedural & device anatomy (lines shared with `devices`)
| Category | Views |
|---|---|
| Reference | Central veins & tip zones (SVC, cavoatrial junction, RA); lymph node regions (brief) |
| Central access | IJ; subclavian; femoral; PICC; tunneled CVC; implanted port; tip position and malposition effects (azygos, contralateral subclavian, IJ looping) |
| Procedures | Bone marrow biopsy site (posterior iliac crest); splenectomy (post-splenectomy implications); IVC filter (infrarenal, retrievable) |

Sources (planned): *Hoffman Hematology*; *Williams Hematology*; Hoffman M, Monroe DM 3rd, "A cell-based model of hemostasis" (Thromb Haemost 2001); ASH VTE guidelines (relevant parts); Ganz T review on hepcidin (to select and verify); Cairo–Bishop TLS definition (Br J Haematol 2004) ➕; ASA 2020 practice guidelines for central venous access; CDC/ACIP asplenia vaccine guidance ➕ (cited as a link only).

---

## 7. Infectious disease & immunology (Phase 7: built)

**As built:** 7 sections + intro, must-know, sources. `id-complement` has its own deficiency-focused figure and links to `heme-complement` for PNH/aHUS. No calculator. Anatomy: 10 views on three frames (sagittal deep neck, frontal retroperitoneum/psoas, sagittal spine) plus a device-infection index section linking to the device views on cardiology, nephrology, hematology and devices pages (prosthetic joint listed without a view).

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| id-immunity | Innate vs adaptive immunity | Timeline stepper: barrier → PRR/TLR → neutrophil/macrophage → DC → T/B activation | Neutropenia, asplenia (🔗 heme), HIV CD4 loss, hypogammaglobulinemia |
| id-complement | Complement pathways | Classical / lectin / alternative → C3 → MAC stepper | C1-INH deficiency, terminal deficiency (Neisseria), C3 consumption |
| id-hyper | Hypersensitivity types I–IV | Four-panel stepper | Drug reactions (anaphylaxis, DRESS/SJS brief), serum sickness |
| id-abx | Antimicrobial mechanism map | Bacterial cell target map: cell wall, ribosome 30S/50S, DNA gyrase, folate, membrane | Resistance: β-lactamase/ESBL/carbapenemase, PBP2a (MRSA), VanA, efflux, target mutation |
| id-sepsis | Sepsis pathophysiology | Host response cascade → endothelium → vasoplegia → organ dysfunction | 🔗 cardio-shock distributive; DIC 🔗 heme |
| id-hiv | HIV life cycle | Attachment → fusion → RT → integration → assembly → maturation | ART class targets: CCR5 antagonist, fusion, NRTI/NNRTI, INSTI, PI, capsid inhibitor ➕ |
| ➕ id-fever | Fever physiology (brief) | Pyrogen → PGE₂ → hypothalamic set point | Antipyretic target; hyperthermia (not fever) contrast |
| id-must | Must-know + quiz | | |

### Anatomy
| Category | Views |
|---|---|
| Spaces & spread | Deep neck spaces (submandibular/Ludwig, parapharyngeal, retropharyngeal, "danger space" → mediastinum); retroperitoneum & psoas (spread from spine, kidney, bowel); spinal epidural space |
| Device infection sites | 🔗 index of device views across specs (CIED pocket and lead, prosthetic valve, LVAD driveline, dialysis catheter, PD exit site, VP shunt, prosthetic joint): no duplicated anatomy, a curated list with ID-specific implications |

Sources (planned): *Janeway's Immunobiology*; *Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases*; Sepsis-3 (Singer et al., JAMA 2016); DHHS adult ART guidelines (cited as a living document link); 2015 AHA infective endocarditis scientific statement (Baddour et al.); 2017 HRS expert consensus on CIED lead management and extraction (Kusumoto et al.); IDSA 2013 prosthetic joint infection guideline (Osmon et al.); IDSA 2015 vertebral osteomyelitis guideline (Berbari et al.) ➕.

---

## 8. Rheumatology (Phase 8: built)

**As built:** 5 sections (the 4 planned plus ➕ `rheum-vasc`, vasculitis by vessel size) + intro, must-know, sources. Anatomy: 9 views on three frames (hip, knee, shoulder): normal hip, total hip, hemiarthroplasty, normal knee, knee aspiration, total knee, normal shoulder, anatomic and reverse shoulder arthroplasty. Shoulder/ankle/wrist aspiration landmarks are mentioned in text only (native hip and shoulder aspiration are image-guided).

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| rheum-joint | Synovial joint & cartilage | Joint stepper: synovium, synovial fluid, cartilage matrix | OA, inflammatory (RA pannus), septic, crystal; synovial fluid table |
| rheum-bone | Bone remodeling (RANKL/OPG) | Osteoblast–osteoclast coupling stepper | Glucocorticoids, denosumab, bisphosphonates, PTH analog, romosozumab; 🔗 endo-calcium |
| rheum-urate | Uric acid metabolism | Purine → xanthine → urate; renal handling (URAT1) | Allopurinol/febuxostat, probenecid, pegloticase, rasburicase (🔗 heme-tls); thiazides/loop raise urate |
| rheum-cytokine | Autoantibody & cytokine map | Immune synapse/cytokine network | Biologic targets: TNF, IL-6, IL-17, IL-23, IL-12/23, JAK, CD20, BLyS, CTLA-4 (abatacept) ➕, IL-1 ➕ |
| rheum-must | Must-know + quiz | | |

### Anatomy
| Category | Views |
|---|---|
| Joint replacement | Total hip (acetabular cup, femoral stem); total knee; shoulder (anatomic vs reverse) |
| Aspiration landmarks | Knee (suprapatellar/lateral approach); ➕ shoulder, ankle, wrist (brief). Arthroplasty: aspiration done by ortho/IR, PJI workup notes |

Sources (planned): *Kelley & Firestein's Textbook of Rheumatology*; 2020 ACR gout guideline (FitzGerald et al.); 2018 ICM definition of periprosthetic joint infection (Parvizi et al.); IDSA 2013 PJI guideline 🔗; 2022 ACR glucocorticoid-induced osteoporosis guideline ➕ (to verify).

---

## 9. Neurology for the internist (Phase 9)

### Physiology
| id | Section | Figures | Overlays |
|---|---|---|---|
| neuro-auto | Cerebral autoregulation & ICP | Autoregulation curve; Monro–Kellie stepper; ICP waveform (P1–P3) ➕ | Chronic hypertension (right shift), TBI (lost plateau), hyperventilation (CO₂) |
| neuro-csf | CSF production & flow | Choroid plexus → ventricles → arachnoid granulations | Obstructive vs communicating hydrocephalus; NPH; IIH |
| neuro-local | Key tracts for localization | Lesion → deficit stepper: corticospinal, dorsal column, spinothalamic, ➕ brainstem crossed signs | Cortical, internal capsule, brainstem, spinal cord syndromes (Brown-Séquard, central, anterior), peripheral |
| neuro-nmj | Neuromuscular junction | Presynaptic Ca²⁺ → ACh release → AChR → AChE stepper | Myasthenia gravis, LEMS, botulism, organophosphate ➕, neostigmine |
| ➕ neuro-herniation | Herniation syndromes (brief) | Subfalcine, uncal, central, tonsillar | |
| neuro-must | Must-know + quiz | | |

### Surgical & device anatomy
| Category | Views |
|---|---|
| Reference | Ventricles & CSF; arterial territories (ACA/MCA/PCA, vertebrobasilar); carotid bifurcation |
| CSF diversion | VP shunt; VA shunt; LP shunt; EVD (tragus leveling, drain height) |
| Vascular | Carotid endarterectomy vs carotid stenting |
| Cranial | Decompressive craniectomy (flap storage, "syndrome of the trephined" ➕) |
| Neuromodulation | DBS (leads + chest IPG); VNS (left vagus, chest generator). MRI implications |

Sources (planned): *Adams and Victor's Principles of Neurology*; Brain Trauma Foundation guidelines, 4th edition (Carney et al. 2017); Neurocritical Care Society EVD guideline (Fried et al. 2016); 2021 AHA/ASA secondary stroke prevention guideline (Kleindorfer et al.); ESVS 2023 carotid guideline (Naylor et al.) ➕; Guyton & Hall.

**As built:** 5 sections (the 4 planned plus ➕ `neuro-herniation`) + intro, must-know, sources; `neuro-auto` has two figures (autoregulation curve, Monro–Kellie pressure–volume curve). Anatomy: 13 views on four frames (coronal head, frontal trunk, lateral right neck, axial territories): ventricles, arterial territories, carotid bifurcation, trunk landmarks, VP, VA and LP shunts, EVD, CEA, CAS, decompressive craniectomy, DBS, VNS. The ICP waveform is described in a step, not drawn. Sources verified via PubMed (6 DOIs); Mollan 2018 (IIH) and Narayanaswami 2021 (MG) added.

---

## 9b. Dermatology (added on request, December 2026)

**As built:** 5 sections (skin barrier and blistering split levels, wound healing, burns and skin failure, drug eruptions with a latency timeline, pressure injury physiology) + intro, must-know, sources; one figure per section. Anatomy: 14 views on one skin cross-section frame whose tissue bands are generated with procedure-specific defects: skin layers, shave and punch biopsy, elliptical excision, Mohs surgery, split- and full-thickness grafts, abscess incision and drainage, pressure injury stages 1–4, deep tissue injury, NPWT. Sources verified via PubMed (9 DOIs): Bastuji-Garin 2000 (SCORTEN), Kardaun 2007 (DRESS), Murrell 2020 (pemphigus), Gurtner 2008 (wound repair), ISBI 2016 (burns), Edsberg 2016 (NPIAP staging), Stevens 2014 (IDSA SSTI), Wong 2018 (ASCO/SSO SLNB), AAD 2012 Mohs AUC. VERIFY #83–88.

---

## 10. Cross-cutting: lines, tubes, drains & devices (Phase 10: built early, on request)

**As built:** 21 views on one `cxr` frame (frontal supine chest and abdomen) in 7 categories, correct positions and common malpositions side by side, plus the 6 shared temporary MCS views imported from `shared/mcs`. Tracheostomy, gastrostomy, nephrostomy, dialysis access and LVAD stay on their specialty pages and are linked from the matching device views. "Identify on X-ray" is a separate section: three radiograph-style cases generated from the same geometry, numbered unknowns with native disclosure answers (keyboard-accessible, work without JavaScript) and a reveal-all button; opening an answer highlights the device. Radial arterial lines and nasal bridles are described in text (not visible on a chest film).

One explorer (`devices/anatomy.html`) linked from every specialty's sidebar. Frame: `cxr` (frontal chest/abdomen schematic) plus imported views.

| Category | Views |
|---|---|
| Enteric | NG/OG (tip in stomach; post-pyloric NJ); ➕ nasal bridle; PEG / PEG-J (🔗 imported from GI, not duplicated); ➕ Minnesota/Sengstaken tube (🔗 GI portal) |
| Urinary | Foley; suprapubic catheter; 🔗 nephrostomy, ureteral stent |
| Thoracic | Chest tube (🔗 pulm); ETT position (tip 3–5 cm above carina; ➕ mainstem intubation effect); tracheostomy (🔗 pulm) |
| Vascular | 🔗 CVC/PICC/port/HD catheter (heme and renal); arterial line (radial, femoral) |
| Cardiac | Pacemaker/ICD/CRT on CXR (🔗 cardio); LVAD and Impella on imaging (🔗 shared mcs); IABP tip (2–3 cm below the top of the arch / at the level of the carina) |
| **Identify on X-ray mode** | Radiograph-style rendering; numbered unknowns; reveal plus implications |

Sources (planned): ACR–SPR–STR practice parameters relevant to line/tube positioning ➕ (to locate); ASGE/ESGE guidance on enteral access ➕; 🔗 sources from the specialty pages.

---

## Cross-link registry (initial)

| From | To | Why |
|---|---|---|
| gi pf-portal (hepatorenal) | renal-gfr | Splanchnic vasodilation → renal vasoconstriction |
| gi bariatric views | endo-insulin, endo-calcium | Incretin, calcium/vitamin D |
| gi pf-horm (GIP/GLP-1) | endo-insulin | Incretin effect |
| gi absorption map (iron) | heme-iron | Duodenal iron, hepcidin |
| gi pf-bili | heme-hemolysis | Unconjugated hyperbilirubinemia |
| gi diarrhea/acid–base table | renal-acidbase | Non-gap acidosis |
| cardio-shock | id-sepsis, pulm-hli | Distributive shock; heart–lung |
| cardio mcs / pulm ECMO | shared `mcs` | One definition |
| renal-mineral ⇄ endo-calcium | shared figure | One definition |
| renal-cc ⇄ endo-water | shared figure | One definition |
| heme-complement ⇄ id-complement | shared figure | One definition |
| heme-tls ⇄ rheum-urate | link | Urate-lowering targets |
| id device-infection index | cardio, renal, neuro, rheum device views | No duplication |
| devices | all line/tube views | Hub |

Shared physiology figures are authored once, in `data/physiology/shared/*.json` (SVG + steps), and embedded by both pages at build time, with a specialty-specific caption intro.

// IM Pharmacology Atlas pages: <spec>/pharmacology.html for each specialty with modules, plus pharm/atlas.html (everything).
// The interactive parts are rendered by assets/im-pharm/im-pharm-atlas.js from assets/im-pharm/data-*.js and art-*.js.
// Run: node content/pharm/pharmacology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';
import fs from 'node:fs';

// GI modules are generated with the GI data (build/port/port-gi-pharm.mjs writes gi-mods.json)
const GIMODS = JSON.parse(fs.readFileSync(new URL('./gi-mods.json', import.meta.url), 'utf8'));

const JS = ['data-core', 'data-cardio', 'data-heme', 'data-renal', 'data-pulm', 'data-endo', 'data-id', 'data-rheum', 'data-neuro', 'data-onc', 'data-icu', 'data-allergy', 'data-gi', 'data-neuro2', 'data-heme2', 'data-onc2', 'data-more', 'data-derm', 'data-icu2', 'data-b5a', 'data-b5b', 'data-b5c', 'data-b6', 'data-geri', 'data-maps', 'art-core', 'art-cardio', 'art-heme', 'art-renal', 'art-pulm', 'art-endo', 'art-id', 'art-rheum', 'art-neuro', 'art-onc', 'art-icu', 'art-allergy', 'art-gi', 'art-neuro2', 'art-heme2', 'art-onc2', 'art-more', 'art-derm', 'art-icu2', 'art-b5a', 'art-b5b', 'art-b5c', 'art-b6', 'art-geri', 'art-maps', 'im-pharm-anim', 'im-pharm-atlas'];
const extraHead = '\n<link rel="stylesheet" href="../assets/im-pharm/im-pharm-atlas.css">';
const extraScripts = JS.map(f => `<script src="../assets/im-pharm/${f}.js"></script>`).join('\n') + '\n';

// module metadata needed for static, searchable section headings (the data files hold the full content)
const MODS = {
  htn: { kicker: 'Cardiovascular', title: 'Hypertension', lede: 'Blood pressure is cardiac output times systemic vascular resistance, and the kidney sets the volume. First-line drugs act on the renin–angiotensin system, the arteriolar calcium channel and distal tubular sodium reabsorption.' },
  hf: { kicker: 'Cardiovascular', title: 'Heart failure with reduced EF (GDMT)', lede: 'Block the harmful neurohormonal loops (β-blocker, ARNI or ACEi/ARB, MRA), add SGLT2 inhibition, and unload volume with loop diuretics. Add-on drugs for selected patients: H-ISDN, ivabradine, vericiguat, digoxin.' },
  arrhythmia: { kicker: 'Cardiovascular', title: 'Antiarrhythmics', lede: 'Vaughan Williams classes map onto the action potential: sodium blockers slow phase 0 and widen the QRS, potassium blockers prolong phase 3 and the QT, and β-blockers, non-DHP calcium blockers, digoxin and adenosine slow the AV node.' },
  angina: { kicker: 'Cardiovascular', title: 'Antianginals', lede: 'Angina is oxygen demand outrunning coronary supply. β-blockers and non-DHP calcium blockers cut rate and contractility, nitrates cut preload, DHP calcium blockers cut afterload and spasm, ranolazine works without changing haemodynamics.' },
  lipids: { kicker: 'Cardiovascular', title: 'Lipid-lowering therapy', lede: 'Statins, ezetimibe, bempedoic acid and PCSK9 inhibition all lower LDL by making the liver express more LDL receptors; icosapent ethyl addresses residual risk with high triglycerides.' },
  anticoag: { kicker: 'Hematology', title: 'Anticoagulants', lede: 'Heparins act through antithrombin; DOACs block factor Xa or thrombin directly; warfarin stops the liver making functional vitamin K-dependent factors.' },
  water: { kicker: 'Renal', title: 'Water balance: hyponatremia and diabetes insipidus', lede: 'Vasopressin inserts aquaporin-2 through the V2 receptor. Vaptans and oral urea raise free-water excretion in SIADH; desmopressin replaces vasopressin in central DI; thiazides paradoxically reduce urine volume in nephrogenic DI.' },
  hyperk: { kicker: 'Renal', title: 'Hyperkalemia', lede: 'Stabilise the cardiac membrane with calcium if the ECG is abnormal, shift potassium into cells with insulin and β2 agonists, then remove it with binders, diuretics or dialysis.' },
  ckd: { kicker: 'Renal', title: 'Slowing CKD progression', lede: 'RAS blockers dilate the efferent arteriole and SGLT2 inhibitors constrict the afferent through tubuloglomerular feedback, lowering glomerular pressure; finerenone adds anti-inflammatory, anti-fibrotic protection in diabetic kidney disease.' },
  mbd: { kicker: 'Renal', title: 'CKD–mineral and bone disorder', lede: 'Phosphate retention and falling calcitriol drive secondary hyperparathyroidism. Phosphate binders, active vitamin D and calcimimetics act at the gut, the vitamin D receptor and the calcium-sensing receptor.' },
  inhalers: { kicker: 'Pulmonary', title: 'Inhaled and oral airway drugs', lede: 'β2 agonists relax airway smooth muscle, muscarinic antagonists block vagal constriction and inhaled corticosteroids switch off eosinophilic inflammation; montelukast and roflumilast are oral add-ons.' },
  biologics: { kicker: 'Pulmonary', title: 'Biologics for asthma and COPD', lede: 'Anti-IgE, anti-IL-5, anti-IL-4Rα and anti-TSLP antibodies cut exacerbations in severe type 2 asthma; eosinophils, FeNO and IgE guide the choice.' },
  pah: { kicker: 'Pulmonary', title: 'Pulmonary arterial hypertension and IPF', lede: 'Endothelin receptor antagonists, PDE5 inhibitors, riociguat, prostacyclin agents and sotatercept target the PAH pathways; nintedanib and pirfenidone slow fibrosis.' },
  diabetes: { kicker: 'Endocrine', title: 'Type 2 diabetes', lede: 'SGLT2 inhibitors and GLP-1 receptor agonists protect the heart and kidney; metformin suppresses hepatic glucose output; sulfonylureas, DPP-4 inhibitors, pioglitazone and insulin act on the β-cell, the incretin system, PPARγ and the insulin receptor.' },
  thyroid: { kicker: 'Endocrine', title: 'Thyroid drugs', lede: 'Thionamides block thyroid peroxidase, radioiodine is trapped by the sodium–iodide symporter, β-blockers treat symptoms and levothyroxine replaces T4.' },
  adrenal: { kicker: 'Endocrine', title: 'Adrenal and glucocorticoid drugs', lede: 'Glucocorticoids and fludrocortisone act on the glucocorticoid and mineralocorticoid receptors; in Cushing syndrome, steroidogenesis inhibitors block cortisol synthesis and mifepristone blocks its receptor.' },
  osteo: { kicker: 'Endocrine', title: 'Osteoporosis', lede: 'Bisphosphonates and denosumab slow osteoclasts; teriparatide, abaloparatide and romosozumab build bone through the osteoblast.' },
  antibac: { kicker: 'Infectious disease', title: 'Antibacterials by target', lede: 'β-lactams and vancomycin attack the wall, daptomycin the membrane, aminoglycosides, tetracyclines, macrolides and linezolid the ribosome, fluoroquinolones and rifamycins the DNA machinery, and TMP-SMX the folate pathway.' },
  antifungal: { kicker: 'Infectious disease', title: 'Antifungals', lede: 'Azoles block ergosterol synthesis, amphotericin binds ergosterol, echinocandins block glucan synthase and flucytosine is turned into 5-FU only inside fungi.' },
  antiviral: { kicker: 'Infectious disease', title: 'Antivirals', lede: 'HIV drugs block reverse transcriptase, integrase and protease; influenza, SARS-CoV-2, HCV and herpesvirus drugs each block one viral enzyme.' },
  dmards: { kicker: 'Rheumatology', title: 'DMARDs and biologics', lede: 'Methotrexate anchors RA treatment; biologics block TNF, IL-6, T-cell co-stimulation or B cells, and JAK inhibitors block cytokine signalling inside the cell. IL-17 and IL-23 blockers treat psoriatic disease and spondyloarthritis.' },
  gout: { kicker: 'Rheumatology', title: 'Gout', lede: 'Colchicine, NSAIDs, steroids or IL-1 blockade settle the flare; xanthine oxidase inhibitors, uricosurics and uricase lower urate.' },
  opioids: { kicker: 'Neurology and addiction', title: 'Opioids and opioid use disorder', lede: 'Full agonists, the partial agonist buprenorphine and the antagonist naloxone all act at the μ receptor; α2 agonists treat the adrenergic symptoms of withdrawal.' },
  alcohol: { kicker: 'Neurology and addiction', title: 'Alcohol withdrawal and alcohol use disorder', lede: 'Benzodiazepines restore GABA tone in withdrawal; naltrexone, acamprosate and disulfiram act on the μ receptor, glutamate signalling and aldehyde dehydrogenase.' },
  ici: { kicker: 'Oncology', title: 'Immune checkpoint inhibitors', lede: 'Anti-CTLA-4 acts during T-cell priming, anti-PD-1 and anti-PD-L1 in the tumour; immune-related adverse events are graded and treated with holding the drug and glucocorticoids.' },
  emesis: { kicker: 'Oncology', title: 'Antiemetics', lede: '5-HT3 and NK1 antagonists, dopamine blockers, olanzapine and dexamethasone each block an input to the vomiting centre.' },
  marrow: { kicker: 'Oncology', title: 'Haematopoietic growth factors', lede: 'G-CSF, erythropoiesis-stimulating agents and thrombopoietin receptor agonists drive the neutrophil, red cell and platelet lineages.' },
  tls: { kicker: 'Oncology', title: 'Tumour lysis syndrome', lede: 'Allopurinol stops new uric acid; rasburicase destroys what is already there.' },
  hcm: { kicker: 'Oncology', title: 'Hypercalcemia of malignancy', lede: 'After IV saline, calcitonin works in hours and bisphosphonates or denosumab over days.' },
  pressors: { kicker: 'Critical care', title: 'Vasopressors and inotropes', lede: 'Norepinephrine, vasopressin, angiotensin II and phenylephrine squeeze arterioles; epinephrine, dobutamine and milrinone push the heart.' },
  sedation: { kicker: 'Critical care', title: 'ICU sedation and analgesia', lede: 'Analgesia first, then light sedation: propofol and dexmedetomidine are preferred to benzodiazepines; ketamine adds analgesia.' },
  anaph: { kicker: 'Allergy', title: 'Anaphylaxis', lede: 'IM epinephrine treats every arm of anaphylaxis; antihistamines, glucocorticoids and glucagon are adjuncts.' },
  hae: { kicker: 'Allergy', title: 'Hereditary angioedema', lede: 'C1-INH, kallikrein inhibitors and icatibant act on the bradykinin pathway, which epinephrine and antihistamines do not reach.' },
  antiplatelet: { kicker: 'Hematology', title: 'Antiplatelet drugs', lede: 'Arterial thrombi are platelet-rich. Aspirin removes the thromboxane loop, P2Y12 inhibitors the ADP loop, vorapaxar the thrombin loop; GP IIb/IIIa inhibitors block the final common receptor and cilostazol raises the cAMP brake.' },
  lysis: { kicker: 'Hematology', title: 'Fibrinolytics, antifibrinolytics and reversal agents', lede: 'Plasminogen activators dissolve clots and tranexamic acid protects them; each anticoagulant has its own antidote: protamine, vitamin K with 4F-PCC, idarucizumab, andexanet alfa.' },
  seizure: { kicker: 'Neurology', title: 'Antiseizure medications', lede: 'Sodium-channel blockers stop repetitive firing, levetiracetam binds the vesicle protein SV2A, gabapentinoids bind the α2δ calcium-channel subunit, benzodiazepines boost GABA-A and valproate acts broadly.' },
  migraine: { kicker: 'Neurology', title: 'Migraine: acute and preventive drugs', lede: 'Triptans and lasmiditan act on serotonin receptors, gepants block the CGRP receptor, CGRP antibodies remove the peptide or its receptor, and older preventives raise the threshold for attacks.' },
  parkinson: { kicker: 'Neurology', title: 'Parkinson disease', lede: 'Levodopa with carbidopa replaces dopamine, agonists stimulate its receptor, MAO-B and COMT inhibitors slow its breakdown and amantadine damps dyskinesia.' },
  dementia: { kicker: 'Neurology', title: 'Alzheimer disease and dementia', lede: 'Cholinesterase inhibitors and memantine treat symptoms; anti-amyloid antibodies clear plaque and modestly slow early disease, at the cost of ARIA.' },
  mg: { kicker: 'Neurology', title: 'Myasthenia gravis', lede: 'Pyridostigmine raises acetylcholine; complement inhibitors, FcRn blockers and rituximab act on the autoimmune attack.' },
  ms: { kicker: 'Neurology', title: 'Multiple sclerosis disease-modifying therapy', lede: 'Anti-CD20 antibodies, S1P modulators, natalizumab, teriflunomide and fumarates each stop autoreactive lymphocytes at a different step on the way to the CNS.' },
  depress: { kicker: 'Psychiatry', title: 'Antidepressants', lede: 'SSRIs, SNRIs, bupropion, mirtazapine, tricyclics and MAOIs raise synaptic monoamines in different ways; their side effects follow the other receptors they hit.' },
  psychosis: { kicker: 'Psychiatry', title: 'Antipsychotics and lithium', lede: 'D2 blockade treats psychosis and causes movement disorders and high prolactin; second-generation drugs add 5-HT2A blockade and metabolic risk; clozapine and lithium have unique roles.' },
  anemia: { kicker: 'Hematology', title: 'Anemia: iron, B12, folate and ESAs', lede: 'Oral iron depends on duodenal transport that hepcidin controls; IV iron bypasses it; B12 and folate restore DNA synthesis; ESAs replace erythropoietin.' },
  bleeddis: { kicker: 'Hematology', title: 'Sickle cell disease, hemophilia, von Willebrand disease and TTP', lede: 'Hydroxyurea raises HbF; factor concentrates and emicizumab restore tenase; desmopressin releases stored vWF; caplacizumab blocks the platelet–vWF bond in TTP.' },
  immheme: { kicker: 'Hematology', title: 'Immune cytopenias, complement and myeloproliferative neoplasms', lede: 'Steroids, IVIG, fostamatinib, rituximab and TPO receptor agonists treat ITP; C5 inhibitors treat PNH; JAK inhibitors treat myelofibrosis and polycythemia vera.' },
  chemo: { kicker: 'Oncology', title: 'Cytotoxic chemotherapy', lede: 'Alkylators, platinums, antimetabolites, topoisomerase inhibitors, taxanes and vinca alkaloids each hit a different step of cell division; their toxicities follow.' },
  targeted: { kicker: 'Oncology', title: 'Targeted cancer therapy', lede: 'BCR-ABL, EGFR, HER2, VEGF, BTK, BCL-2, CDK4/6 and PARP inhibitors block the driver a tumour depends on; test for the target first.' },
  hormonal: { kicker: 'Oncology', title: 'Hormonal therapy for prostate and breast cancer', lede: 'GnRH drugs, abiraterone and androgen receptor inhibitors starve prostate cancer of androgen signalling; tamoxifen, aromatase inhibitors and SERDs do the same for estrogen in breast cancer.' },
  ...GIMODS,
  aml: { kicker: 'Oncology', title: 'AML and APL', lede: 'Hypomethylating agents with venetoclax, FLT3 and IDH1 inhibitors, and ATRA with arsenic for APL.' },
  myeloma: { kicker: 'Oncology', title: 'Multiple myeloma', lede: 'Proteasome inhibitors, lenalidomide-class drugs, anti-CD38 antibodies and BCMA T-cell engagers.' },
  uro: { kicker: 'Urology', title: 'BPH, overactive bladder and erectile dysfunction', lede: 'α1-blockers and 5α-reductase inhibitors; antimuscarinics and β3 agonists; PDE5 inhibitors.' },
  hrs: { kicker: 'Hepatology', title: 'Hepatorenal syndrome', lede: 'Terlipressin or other vasoconstrictors with albumin to restore kidney blood flow in cirrhosis.' },
  cdhp: { kicker: 'Gastroenterology', title: 'H. pylori and C. difficile', lede: 'Vonoprazan and bismuth quadruple therapy; fidaxomicin, oral vancomycin and bezlotoxumab.' },
  antibac2: { kicker: 'Infectious disease', title: 'Resistant gram-negative and urinary antibiotics', lede: 'Newer β-lactamase inhibitor combinations, aztreonam and cefiderocol; nitrofurantoin and fosfomycin for cystitis.' },
  adhdsleep: { kicker: 'Psychiatry', title: 'ADHD and insomnia', lede: 'Stimulants, atomoxetine and guanfacine for ADHD; Z-drugs, orexin antagonists and trazodone for sleep.' },
  neutroder: { kicker: 'Dermatology', title: 'Pustular psoriasis, hidradenitis and dapsone', lede: 'Spesolimab, TNF and IL-17 inhibitors, and dapsone for neutrophilic skin disease.' },
  hairinfest: { kicker: 'Dermatology', title: 'Alopecia areata, tinea and scabies', lede: 'JAK inhibitors for alopecia areata, terbinafine for tinea, and permethrin or ivermectin for scabies.' },
  rosacea: { kicker: 'Dermatology', title: 'Rosacea', lede: 'Ivermectin, metronidazole and brimonidine for papules, pustules and redness.' },
  rhinitis: { kicker: 'Allergy and immunology', title: 'Allergic rhinitis, immunotherapy and chronic urticaria', lede: 'Intranasal steroids, non-sedating antihistamines, allergen immunotherapy and remibrutinib.' },
  wilson: { kicker: 'Hepatology', title: 'Wilson disease', lede: 'Penicillamine and trientine remove copper; zinc blocks its absorption.' },
  gibowel2: { kicker: 'Gastroenterology', title: 'Opioid-induced constipation, IBS-D and short bowel syndrome', lede: 'PAMORAs, eluxadoline, alosetron and teduglutide.' },
  driver2: { kicker: 'Oncology', title: 'ALK, KRAS G12C, BRAF/MEK and lenvatinib', lede: 'Alectinib, sotorasib and dabrafenib–trametinib on the MAPK pathway, and lenvatinib on tumour vessels.' },
  adctce: { kicker: 'Oncology', title: 'Antibody–drug conjugates, T-cell engagers, etoposide and bleomycin', lede: 'Sacituzumab, enfortumab and brentuximab; blinatumomab and teclistamab; and two DNA-breaking chemotherapy drugs.' },
  pnhiron: { kicker: 'Hematology', title: 'Luspatercept, iron chelation and PNH', lede: 'Freeing stalled red-cell maturation, removing transfusion iron, and blocking complement at factor B, C3 or C5.' },
  nmosd: { kicker: 'Neurology', title: 'Neuromyelitis optica spectrum disorder', lede: 'B-cell depletion, IL-6 receptor blockade and C5 inhibition to prevent NMOSD attacks.' },
  motor: { kicker: 'Neurology', title: 'ALS, spinal muscular atrophy and spasticity', lede: 'Riluzole, edaravone, tofersen, nusinersen, risdiplam, baclofen and tizanidine.' },
  psych2: { kicker: 'Psychiatry', title: 'Muscarinic antipsychotic and VMAT2 inhibitors', lede: 'Xanomeline–trospium for schizophrenia and VMAT2 inhibitors for tardive dyskinesia and chorea.' },
  depress2: { kicker: 'Psychiatry', title: 'Rapid-acting and newer antidepressants and anxiolytics', lede: 'Esketamine, dextromethorphan–bupropion, zuranolone, vortioxetine, buspirone and hydroxyzine.' },
  analgesia: { kicker: 'Rheumatology', title: 'Analgesics: NSAIDs, acetaminophen, tramadol and topical drugs', lede: 'Pain targets in tissue, nerve, spinal cord and brain: NSAIDs, celecoxib, lidocaine patch, tramadol, SNRIs and acetaminophen.' },
  fungal2: { kicker: 'Infectious disease', title: 'Dermatophyte and mucosal antifungals', lede: 'Terbinafine for dermatophytes, nystatin for oral and skin Candida, and itraconazole.' },
  antiviral2: { kicker: 'Infectious disease', title: 'Hepatitis B, CMV, HIV prevention, mpox and COVID-19 antivirals', lede: 'Entecavir and tenofovir for hepatitis B, three steps of CMV replication, twice-yearly lenacapavir, tecovirimat and molnupiravir.' },
  endotgt: { kicker: 'Endocrinology', title: 'Targeted endocrine therapies', lede: 'Teplizumab for stage 2 type 1 diabetes, teprotumumab for thyroid eye disease and crinecerfont for congenital adrenal hyperplasia.' },
  osteo2: { kicker: 'Endocrinology', title: 'Osteoporosis: SERMs, vitamin D and calcium', lede: 'Raloxifene acts like estrogen on bone; vitamin D and calcium are the base of care.' },
  dm2: { kicker: 'Endocrinology', title: 'Acarbose, pramlintide and glucagon', lede: 'Slowing carbohydrate digestion, replacing amylin, and rescuing severe hypoglycemia.' },
  obesity: { kicker: 'Endocrinology', title: 'Obesity pharmacotherapy', lede: 'Incretin drugs, phentermine–topiramate, naltrexone–bupropion, orlistat and setmelanotide, placed on appetite circuits and the gut.' },
  ckdanemia: { kicker: 'Nephrology', title: 'Anemia of CKD', lede: 'Iron first, then an ESA or an oral HIF prolyl hydroxylase inhibitor in dialysis patients.' },
  igan: { kicker: 'Nephrology', title: 'IgA nephropathy', lede: 'From gut-made IgA1 to mesangial complement and proteinuria: budesonide, iptacopan, endothelin antagonists and RAS blockade.' },
  cfsmoke: { kicker: 'Pulmonology', title: 'Cystic fibrosis, COPD add-ons and smoking cessation', lede: 'CFTR modulators, ensifentrine, theophylline, varenicline and nicotine replacement.' },
  tgl: { kicker: 'Cardiology', title: 'Triglycerides and rare lipid disorders', lede: 'Fibrates for severe hypertriglyceridemia, niacin, and the LDL-receptor-independent drugs for homozygous familial hypercholesterolemia.' },
  htn2: { kicker: 'Cardiology', title: 'Beta-blockers, central agents and hypertensive emergency', lede: 'Beta-blockers when there is a second indication, central α2 agonists as late add-ons, and titratable IV drugs for hypertensive emergency and aortic dissection.' },
  septicgc: { kicker: 'Critical care', title: 'Corticosteroids in septic shock', lede: 'IV hydrocortisone, with or without fludrocortisone, restores the vascular response to catecholamines when septic shock still needs vasopressors.' },
  acne: { kicker: 'Dermatology', title: 'Acne', lede: 'Retinoids for plugging, benzoyl peroxide and antibiotics for the bacteria, hormonal therapy for sebum, and isotretinoin for all four steps.' },
  atopic: { kicker: 'Dermatology', title: 'Atopic dermatitis', lede: 'Topical steroids and calcineurin inhibitors for flares; IL-4, IL-13 and IL-31 biologics and JAK inhibitors for moderate to severe disease.' },
  psoriasis: { kicker: 'Dermatology', title: 'Psoriasis', lede: 'Topicals for limited disease; methotrexate, apremilast, deucravacitinib and biologics against TNF, IL-17 or IL-23 for extensive disease.' },
  tb: { kicker: 'Infectious disease', title: 'Tuberculosis', lede: 'Isoniazid, rifampin, pyrazinamide and ethambutol each hit a different part of the mycobacterium; bedaquiline, pretomanid and linezolid treat drug-resistant TB.' },
  antipara: { kicker: 'Infectious disease', title: 'Antimalarials, anthelmintics and RSV antibodies', lede: 'Blood-stage antimalarials, hypnozoite killers for radical cure, drugs that paralyse or starve worms, and long-acting antibodies against the RSV F protein.' },
  transplant: { kicker: 'Nephrology', title: 'Transplant immunosuppression', lede: 'Calcineurin inhibitors, antimetabolites, mTOR inhibitors, co-stimulation blockade, steroids and induction antibodies each block a different T-cell signal.' },
  alkali: { kicker: 'Nephrology', title: 'Alkali therapy: bicarbonate and citrate', lede: 'Oral bicarbonate or citrate replaces the alkali the failing kidney cannot regenerate; urinary citrate also prevents stones.' },
  lupus: { kicker: 'Rheumatology', title: 'Lupus and ANCA vasculitis', lede: 'Hydroxychloroquine for all; interferon, BAFF and CD20 biologics; mycophenolate, cyclophosphamide and calcineurin inhibitors for nephritis; avacopan to spare steroids in ANCA vasculitis.' },
  cmp: { kicker: 'Cardiology', title: 'Cardiomyopathy, ATTR amyloid and cardiac inflammation', lede: 'Myosin inhibitors for obstructive HCM, TTR stabilisers and silencers for amyloid cardiomyopathy, colchicine and IL-1 blockers for pericarditis and coronary inflammation.' },
  pituitary: { kicker: 'Endocrine', title: 'Pituitary tumours and hypoparathyroidism', lede: 'Dopamine agonists for prolactinoma, somatostatin analogues and pegvisomant for acromegaly, and PTH replacement or calcitriol for hypoparathyroidism.' },
  sexhorm: { kicker: 'Endocrine', title: 'Sex-hormone replacement and menopause', lede: 'Testosterone for confirmed hypogonadism; estrogen with a progestogen (if there is a uterus) for menopause; NK3 antagonists as a non-hormonal option for hot flushes.' },
  pbcmash: { kicker: 'Hepatology', title: 'PBC and MASH', lede: 'Ursodiol first for PBC, then PPAR or FXR agonists; resmetirom and GLP-1-based weight loss for MASH with fibrosis.' },
  eoe: { kicker: 'Gastroenterology', title: 'Eosinophilic esophagitis', lede: 'PPIs, swallowed topical steroids and dupilumab treat the type 2 inflammation of EoE.' },
  beers: { kicker: 'Geriatrics', title: 'Beers drug classes and safer alternatives', lede: 'Sedatives, anticholinergics, antipsychotics, sulfonylureas, NSAIDs and long-term PPIs: why each harms older adults, and what to use instead (AGS Beers 2023).' },
  gerikid: { kicker: 'Geriatrics', title: 'Kidney function and drug dosing in older adults', lede: 'GFR falls with age while creatinine stays normal: dose DOACs, enoxaparin, gabapentinoids, metformin and digoxin by estimated clearance.' },
  diuretics: { kicker: 'Renal', title: 'Diuretics by nephron segment', lede: 'Each diuretic blocks sodium entry at one segment; potency follows how much sodium that segment reclaims, and side effects follow what the downstream segments do with the extra load.' }
};
// stage 3: signature maps and comparison dashboards (the data lives in data-maps.js)
const MAPS = {
  hf: { kicker: 'Cardiovascular', title: 'Heart failure map: GDMT on RAAS, the sympathetic system and natriuretic peptides', lede: 'Three loops make heart failure worse (RAAS, sympathetic drive, renal sodium retention) and one protects (natriuretic peptides and cGMP). The four pillars block the harmful loops and boost the protective one; choose a view to isolate a loop, or filter to the pillars or the add-ons.' },
  coag: { kicker: 'Hematology', title: 'Coagulation and platelet map', lede: 'Every anticoagulant, antiplatelet, fibrinolytic and reversal agent placed where it acts. Arterial clots are platelet-rich, venous clots fibrin-rich, and thrombin links the two.' },
  dm: { kicker: 'Endocrine', title: 'Type 2 diabetes map: the glucose–insulin axis', lede: 'Gut incretins, the islet, the brain, the liver, muscle and fat, and the kidney each offer a target. Filter to the classes with heart or kidney benefit, weight loss or hypoglycemia risk.' },
  ibd: { kicker: 'Gastroenterology', title: 'IBD map: the inflammatory cascade', lede: 'From barrier breach to lymphocyte homing, with every conventional, biologic and small-molecule therapy placed where it acts. Each view zooms to one part of the cascade; switch between healthy and inflamed mucosa, or filter by therapy type.' },
  airway: { kicker: 'Pulmonary', title: 'Asthma and COPD airway map', lede: 'Bronchodilators act on airway smooth muscle tone; inhaled steroids, roflumilast and the biologics act on inflammation, the biologics on single steps of the type 2 cascade.' }
};
const CMP = {
  doac: { kicker: 'Hematology', title: 'Comparison: DOACs vs warfarin', lede: 'Sort by kidney clearance or half-life to see which drug accumulates in CKD and which wears off fastest.' },
  glucose: { kicker: 'Endocrine', title: 'Comparison: SGLT2 inhibitors vs GLP-1 receptor agonists vs DPP-4 inhibitors', lede: 'Glucose-lowering and weight effects, organ protection and the adverse effects to watch for.' },
  bb: { kicker: 'Cardiovascular', title: 'Comparison: β-blockers', lede: 'Receptor selectivity, vasodilation, elimination and which three drugs carry the HFrEF mortality evidence.' },
  ibd: { kicker: 'Gastroenterology', title: 'Comparison: IBD therapies', lede: 'Target, pathway, route and dosing, place in Crohn disease and ulcerative colitis, speed of onset, monitoring and the adverse effects that matter.' },
  bio: { kicker: 'Pulmonary', title: 'Comparison: biologics for severe asthma', lede: 'Target, dosing interval, the phenotype each fits and its other indications.' }
};
const PAGES = {
  cardio: { maps: ['hf'], cmps: ['bb'], name: 'Cardiology', mods: ['htn', 'hf', 'arrhythmia', 'angina', 'lipids', 'cmp', 'htn2', 'tgl'], views: ['heart', 'hf', 'ap', 'angina', 'lipid', 'cmp', 'htn2', 'tgl', 'body'], refs: ['jones25', 'heid', 'whelton', 'hope', 'hyvet', 'idnt', 'charm', 'ephesus', 'emphasis', 'deliver', 'allhat', 'sprint', 'paradigm', 'dapahf', 'emperor', 'rales', 'aheft', 'shift', 'victoria', 'dig', 'dose', 'transform', 'click', 'ellison', 'joglar', 'cast', 'virani', 'grundy', 'ctt', 'improveit', 'fourier', 'odyssey', 'orion', 'clear', 'reduceit', 'explorer', 'attract', 'colcot', 'lodoco2', 'icap', 'sequoia', 'prominent', 'aimhigh', 'cuchel', 'elipse'], texts: ['label'] },
  heme: { maps: ['coag'], cmps: ['doac'], name: 'Hematology', mods: ['anticoag', 'antiplatelet', 'lysis', 'anemia', 'bleeddis', 'immheme', 'pnhiron'], views: ['coag', 'platelet', 'lysis', 'anemia', 'bleeddis', 'immheme', 'pnhiron', 'body'], refs: ['camaschella', 'stabler', 'msh', 'haven3', 'hercules', 'ashitp', 'comfort1', 'stevens', 'clot', 'tomaselli', 'joglar', 'rely', 'rocket', 'aristotle', 'engage', 'rao', 'att', 'aspree', 'cure', 'triton', 'plato', 'tra2p', 'ninds', 'peitho', 'crash2', 'haltit', 'sarode', 'reverse', 'annexa4', 'annexai', 'medalist', 'believe', 'pegasus', 'applypnh'], texts: ['label'] },
  renal: { name: 'Nephrology', mods: ['diuretics', 'water', 'hyperk', 'ckd', 'mbd', 'transplant', 'alkali', 'igan', 'ckdanemia', 'uro'], views: ['nephron', 'glom', 'hyperk', 'mineral', 'transplant', 'alkali', 'heart', 'igan', 'ckdanemia', 'uro', 'body'], refs: ['ellison', 'dose', 'advor', 'clorotic', 'click', 'transform', 'heid', 'kdigo24', 'spasovski', 'salt', 'tempo', 'harmonize', 'opalhk', 'dapackd', 'empakidney', 'credence', 'fidelio', 'figaro', 'kdigombd', 'evolve', 'elite', 'bicarb', 'protect', 'align', 'nefigard', 'applause', 'ascendd', 'mtops'], texts: ['label'] },
  gi: { maps: ['ibd'], cmps: ['ibd'], flows: ['cirrhosis'], name: 'Gastroenterology', mods: [...Object.keys(GIMODS), 'pbcmash', 'eoe', 'gibowel2', 'wilson', 'cdhp', 'hrs'], views: ['gitrunk', 'gigland', 'giwall', 'giemesis', 'giimmune', 'pbcmash', 'eoe', 'gibowel2', 'wilson', 'cdhp', 'hrs', 'body'], refs: ['acgcd', 'acguc', 'sonic', 'sequence', 'oralsurv', 'baveno7', 'aasldasc', 'aasldhe', 'bassrifax', 'cic23', 'acgibs', 'acghp', 'acgcdi', 'eoedupi', 'confirm', 'seladelpar', 'maestro', 'pbc26', 'elative', 'kodiac', 'thomasmnx', 'lembo', 'steps', 'aasldwilson', 'idsacdi', 'modify', 'phalcon'], texts: ['label'] },
  pulm: { maps: ['airway'], cmps: ['bio'], name: 'Pulmonary', mods: ['inhalers', 'biologics', 'pah', 'cfsmoke'], views: ['airway', 'pv', 'cfsmoke', 'body'], refs: ['gina', 'gold', 'impact', 'ethos', 'mensa', 'quest', 'navigator', 'boreas', 'escph', 'ambition', 'stellar', 'inpulsis', 'ascend', 'middleton', 'enhance', 'eagles'], texts: ['label'] },
  endo: { maps: ['dm'], cmps: ['glucose'], name: 'Endocrine', mods: ['diabetes', 'thyroid', 'adrenal', 'osteo', 'pituitary', 'sexhorm', 'obesity', 'dm2', 'osteo2', 'endotgt'], views: ['dm', 'thyroid', 'hpa', 'bone', 'pituitary', 'sexhorm', 'obesity', 'dm2', 'osteo2', 'endotgt', 'body'], refs: ['ada25', 'surpasscvot', 'leader', 'select', 'surmount', 'empareg', 'flow', 'ata16', 'ata14', 'bornstein', 'fleseriu', 'eastell', 'horizon', 'freedom', 'neer', 'arch', 'devote', 'prl', 'testo', 'traverse', 'nams', 'conquer', 'cori', 'clement', 'stopniddm', 'moretrial', 'vital', 'herold', 'optic', 'cahtalyst'], texts: ['label'] },
  id: { name: 'Infectious disease', mods: ['antibac', 'antifungal', 'antiviral', 'tb', 'antipara', 'antiviral2', 'fungal2', 'antibac2'], views: ['bug', 'fungus', 'virus', 'tb', 'antipara', 'antiviral2', 'fungal2', 'antibac2', 'body'], refs: ['idsamrsa', 'merino', 'pappas', 'patterson', 'gandhi', 'uyeki', 'nahid', 'ashley', 'melody', 'terrault', 'marty', 'avery', 'palm007', 'moveout', 'purpose1', 'idsaamr26', 'credible', 'idsauti'], texts: ['label'] },
  rheum: { name: 'Rheumatology', mods: ['dmards', 'gout', 'lupus', 'analgesia'], views: ['immune', 'urate', 'lupus', 'analgesia', 'body'], refs: ['acrra', 'eularra', 'oralsurv', 'acrgout', 'cares', 'eularsle', 'blissln', 'tulip2', 'aurora', 'advocate', 'precision', 'acroa'], texts: ['label'] },
  neuro: { name: 'Neurology and psychiatry', mods: ['opioids', 'alcohol', 'seizure', 'migraine', 'parkinson', 'dementia', 'mg', 'ms', 'depress', 'psychosis', 'depress2', 'psych2', 'motor', 'nmosd', 'adhdsleep'], views: ['synapse', 'seizure', 'migraine', 'parkinson', 'dementia', 'mg', 'ms', 'depress', 'psychosis', 'depress2', 'psych2', 'motor', 'nmosd', 'adhdsleep', 'body'], refs: ['cdcopioid', 'asamaws', 'reus', 'jonas', 'glauser', 'esett', 'ailani', 'armstrong', 'clarityad', 'trailblazer2', 'mgconsensus', 'adapt', 'opera', 'cipriani', 'apaschizo', 'canmatbd', 'transform2', 'skylark', 'gemini', 'emergent2', 'kinect3', 'bensimon', 'edaraals', 'valor', 'endear', 'firefish', 'nmomentum', 'sakurastar', 'preventnmo', 'krauss', 'caeglauser', 'mta', 'aasmins', 'darido'], texts: ['label'] },
  onc: { name: 'Oncology', mods: ['chemo', 'targeted', 'hormonal', 'ici', 'emesis', 'marrow', 'tls', 'hcm', 'adctce', 'driver2', 'myeloma', 'aml'], views: ['chemo', 'targeted', 'hormonal', 'ici', 'emesis', 'marrow', 'urate', 'bone', 'adctce', 'driver2', 'myeloma', 'aml', 'body'], refs: ['escco', 'iris', 'flaura', 'slamon', 'paloma2', 'ebctcg', 'latitude', 'kn024', 'irae', 'antiemesis', 'gcsf', 'tls', 'hcm', 'ascent', 'ev302', 'echelon1', 'tower', 'majestec1', 'alex', 'codebreak100', 'combiad', 'reflect', 'maia', 's0777', 'viale', 'ratify', 'admiral', 'agile', 'apl0406'], texts: ['label'] },
  icu: { name: 'Critical care', mods: ['pressors', 'septicgc', 'sedation'], views: ['pressor', 'septicgc', 'synapse', 'body'], refs: ['ssc21', 'adrenaltrial', 'aprocchss', 'soap2', 'vasst', 'athos3', 'padis', 'sedcom', 'mends2'], texts: ['label'] },
  derm: { name: 'Dermatology', mods: ['acne', 'atopic', 'psoriasis', 'rosacea', 'hairinfest', 'neutroder'], views: ['acne', 'atopic', 'psoriasis', 'rosacea', 'hairinfest', 'neutroder', 'body'], refs: ['acne', 'adtop', 'adsys', 'solo', 'lebri', 'psobio', 'poetyk', 'braveaa', 'allegro', 'thriveaa1', 'effisayil1', 'pioneer', 'sunshine', 'beheard'], texts: ['label'] },
  geri: { name: 'Geriatrics', flows: ['deprescribe'], mods: ['beers', 'gerikid'], views: ['beers', 'gerikid', 'body'], refs: ['beers', 'stopp3', 'grayach'], texts: ['pottie', 'farrell', 'bjerre', 'label'] },
  allergy: { name: 'Allergy', mods: ['anaph', 'hae', 'rhinitis'], views: ['mast', 'kinin', 'rhinitis', 'body'], refs: ['wao20', 'anaph23', 'haeg', 'fast3', 'help', 'remix'], texts: ['label'] },
};
const ALL = { maps: Object.keys(MAPS), cmps: Object.keys(CMP), name: 'All specialties', mods: Object.keys(MODS), views: ['body', 'heart', 'hf', 'ap', 'angina', 'lipid', 'nephron', 'coag', 'platelet', 'lysis', 'glom', 'hyperk', 'mineral', 'airway', 'pv', 'dm', 'thyroid', 'hpa', 'bone', 'bug', 'fungus', 'virus', 'immune', 'urate', 'synapse', 'ici', 'emesis', 'marrow', 'pressor', 'mast', 'kinin', 'gitrunk', 'gigland', 'giwall', 'giemesis', 'giimmune', 'seizure', 'migraine', 'parkinson', 'dementia', 'mg', 'ms', 'depress', 'psychosis', 'anemia', 'bleeddis', 'immheme', 'chemo', 'targeted', 'hormonal', 'tb', 'antipara', 'transplant', 'alkali', 'lupus', 'cmp', 'pituitary', 'sexhorm', 'pbcmash', 'eoe', 'acne', 'atopic', 'psoriasis', 'septicgc', 'htn2', 'tgl', 'cfsmoke', 'igan', 'ckdanemia', 'obesity', 'dm2', 'osteo2', 'endotgt', 'antiviral2', 'fungal2', 'analgesia', 'depress2', 'psych2', 'motor', 'nmosd', 'pnhiron', 'adctce', 'driver2', 'gibowel2', 'wilson', 'rhinitis', 'rosacea', 'hairinfest', 'neutroder', 'adhdsleep', 'antibac2', 'cdhp', 'hrs', 'uro', 'myeloma', 'aml', 'beers', 'gerikid'], flows: ['cirrhosis', 'deprescribe'],
  refs: [...new Set(Object.values(PAGES).flatMap(p => p.refs))], texts: ['label'] };

const RIBBON = '<ol class="ipa-ribbon ipa-legend" aria-label="How every drug card reads"><li class="r1"><span class="rk"><span class="rn" aria-hidden="true">1</span>Anatomy</span><span class="rv">the organ or cell</span></li><li class="r2"><span class="rk"><span class="rn" aria-hidden="true">2</span>Target</span><span class="rv">receptor, channel or enzyme</span></li><li class="r3"><span class="rk"><span class="rn" aria-hidden="true">3</span>Mechanism</span><span class="rv">what the drug does to it</span></li><li class="r4"><span class="rk"><span class="rn" aria-hidden="true">4</span>Physiologic effect</span><span class="rv">what changes in the body</span></li><li class="r5"><span class="rk"><span class="rn" aria-hidden="true">5</span>Clinical use</span><span class="rv">when we prescribe it</span></li></ol>';

// static management flowcharts (from the GI Quick Reference); drug chips open the drug card
const chip = (id, name) => `<button type="button" class="ipa-dchip" data-go="ipa-d-${id}">${name}</button>`;
const chips = (...a) => ` <span class="ipa-dchips">${a.map(x => chip(...x)).join('')}</span>`;
const FLOWS = {
  deprescribe: { kicker: 'Geriatrics · deprescribing', title: 'Deprescribing: how to taper common drugs',
    lede: 'Stopping a drug is a treatment decision too: agree the goal with the patient, taper slowly, and plan what to watch for. Drug chips open the mechanism card.',
    src: 'Pottie 2018 (benzodiazepine receptor agonists), Farrell 2017 (PPIs), Bjerre 2018 (antipsychotics): Canadian evidence-based deprescribing guidelines; AGS Beers Criteria 2023.',
    cards: [
      ['Benzodiazepines and Z-drugs', [
        ['Offer a taper to every older adult taking one for insomnia, whatever the duration of use.' + chips(['lorazepam', 'Lorazepam'], ['zolpidem', 'Zolpidem'])],
        ['Reduce the dose by about 25% every 2 weeks; use 12.5% steps near the end, or planned drug-free nights.'],
        ['Add cognitive behavioural therapy for insomnia and sleep hygiene: it raises success.'],
        ['Expect temporary rebound insomnia and anxiety; slow the taper rather than stop it.'],
        ['Never stop abruptly after long-term use: withdrawal can cause seizures and delirium.', 1]]],
      ['Proton pump inhibitors', [
        ['Check the indication: keep for Barrett esophagus, severe esophagitis, a past bleeding ulcer, or high-risk NSAID or antiplatelet use.' + chips(['omeprazole', 'Omeprazole'], ['pantoprazole', 'Pantoprazole'])],
        ['For GERD or mild esophagitis treated at least 4 weeks with symptoms resolved: lower the daily dose, or stop and use on demand.'],
        ['Warn about rebound heartburn for a few weeks; an antacid or H2 blocker helps.'],
        ['Review at 4 and 12 weeks; restart only if symptoms return.'],
        ['Alarm symptoms (bleeding, weight loss, dysphagia) need endoscopy, not a PPI restart.', 1]]],
      ['Antipsychotics in dementia or for insomnia', [
        ['Reassess behaviour treated for 3 months or more once symptoms are stable; insomnia alone is not an indication.' + chips(['quetiapine', 'Quetiapine'], ['risperidone', 'Risperidone'])],
        ['Taper in steps (for example to 75%, 50% and 25% of the dose, every 1–2 weeks), then stop.'],
        ['Use non-drug approaches: find pain, constipation, retention, noise or boredom.'],
        ['Monitor for return of distressing symptoms; restart at the lowest dose only if needed.'],
        ['Severe agitation with danger, psychosis or a primary psychiatric disorder: involve psychiatry.', 1]]],
      ['Anticholinergic burden', [
        ['List every drug with anticholinergic effects, including over-the-counter sleep aids and allergy pills.' + chips(['diphenhydramine', 'Diphenhydramine'], ['oxybutynin', 'Oxybutynin'])],
        ['Burden scales add each drug\'s score: the total matters more than any one drug.'],
        ['Swap first: sleep measures for diphenhydramine; mirabegron or bladder training for oxybutynin; sertraline for paroxetine.' + chips(['mirabegron', 'Mirabegron'])],
        ['Taper tricyclics and paroxetine slowly to avoid cholinergic rebound and discontinuation symptoms.'],
        ['New confusion, retention or constipation: look for an anticholinergic first.', 1]]]
    ] },
  cirrhosis: { kicker: 'Gastroenterology · chronic liver disease', title: 'Management maps in cirrhosis',
    lede: 'Four pathways that share the same physiology: portal hypertension drives splanchnic vasodilation, sodium retention, gut bacterial translocation and ammonia shunting. Drug chips open the mechanism card.',
    src: 'AASLD ascites, SBP and HRS guidance 2021; Baveno VII 2022; AASLD/EASL hepatic encephalopathy guideline 2014.',
    cards: [
      ['Ascites', [
        ['Diagnostic paracentesis: SAAG ≥ 1.1 g/dL means portal hypertension; check cell count (SBP) and total protein.'],
        ['Sodium restriction ~2 g (88 mmol)/day. Fluid restriction only if Na &lt; 125 mmol/L.'],
        ['Spironolactone 100 mg + furosemide 40 mg daily; titrate together (100:40) to a maximum of 400:160.' + chips(['spironolactone', 'Spironolactone'], ['furosemide', 'Furosemide'])],
        ['Monitor weight (≤ 0.5 kg/day without edema), Na, K and creatinine. Avoid NSAIDs and ACE inhibitors/ARBs.'],
        ['Refractory ascites: serial large-volume paracentesis with albumin 6–8 g per liter removed (&gt; 5 L), consider TIPS, refer for transplant.', 1]]],
      ['Portal hypertension and varices', [
        ['Clinically significant portal hypertension: HVPG ≥ 10 mmHg or liver stiffness ≥ 25 kPa (Baveno VII).'],
        ['Prevent decompensation with a non-selective β-blocker; carvedilol 6.25 → 12.5 mg/day is preferred.' + chips(['carvedilol', 'Carvedilol'], ['propranolol', 'Propranolol'], ['nadolol', 'Nadolol'])],
        ['Acute variceal bleed: vasoactive drug + ceftriaxone at presentation, restrictive transfusion (Hb 7–8 g/dL), endoscopic band ligation within 12 h.' + chips(['octreotide', 'Octreotide'], ['ceftriaxone', 'Ceftriaxone']), 1],
        ['Pre-emptive TIPS within 72 h for high-risk patients (Child C 10–13, or Child B &gt; 7 with active bleeding at endoscopy).'],
        ['Secondary prophylaxis: non-selective β-blocker + band ligation every 2–4 weeks until eradication.']]],
      ['Hepatic encephalopathy', [
        ['Find and treat the precipitant: infection, GI bleeding, constipation, over-diuresis, hypokalemia, sedatives or opioids.'],
        ['Lactulose, titrated to 2–3 soft bowel movements daily (not to an ammonia level).' + chips(['lactulose', 'Lactulose'])],
        ['Add rifaximin 550 mg twice daily after a recurrence (secondary prophylaxis).' + chips(['rifaximin', 'Rifaximin'])],
        ['Nutrition: do not restrict protein (1.2–1.5 g/kg/day); small frequent meals and a late-evening snack.'],
        ['Recurrent or persistent HE: evaluate for transplant and look for large spontaneous portosystemic shunts.', 1]]],
      ['SBP: prophylaxis and treatment', [
        ['Cirrhosis with GI bleeding: ceftriaxone 1 g/day for up to 7 days.' + chips(['ceftriaxone', 'Ceftriaxone'])],
        ['After an SBP episode: long-term prophylaxis (ciprofloxacin or TMP-SMX; norfloxacin where available).' + chips(['ciprofloxacin', 'Ciprofloxacin'], ['tmpsmxd', 'TMP-SMX'])],
        ['Primary prophylaxis: ascitic protein &lt; 1.5 g/dL plus renal dysfunction, hyponatremia or advanced liver failure.'],
        ['Diagnosis: ascitic PMN ≥ 250 cells/mm³. Treat with a third-generation cephalosporin + albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 (high-risk patients).', 1],
        ['Repeat paracentesis at 48 h if not improving (PMN should fall ≥ 25%); consider secondary peritonitis.']]]
    ] }
};

function sections(P, isAtlas) {
  const out = [];
  const others = isAtlas ? '' : ` The <a href="../pharm/atlas.html">full pharmacology atlas</a> puts every specialty on one page.`;
  out.push(`<section class="section searchable" id="ipa-overview">
<div class="clinical-label">Overview</div>
<h2>How to use this atlas</h2>
<p>Every drug class is shown where it acts and read along the same five steps. Pick a class chip or a blue badge on a diagram to light up its target and open its card; pick a drug in the card for its own note. The anatomy explorer works the other way round: start from an organ or cell and see which classes act there.${others} The <a href="../pharm/anatomy.html">pharmacology body maps</a> cover bedside dosing, monitoring and hold rules.</p>
${RIBBON}
<div class="ipa-mount" data-ipa="finder"></div>
<div class="callout warn"><b>Educational summary. Verify doses and labeling locally.</b> Doses appear only where a standard adult dose exists; check kidney and liver function, interactions and local protocols before prescribing.</div>
</section>`);
  out.push(`<section class="section searchable" id="ipa-explorer">
<div class="clinical-label">Anatomy explorer</div>
<h2>Start from the anatomy</h2>
<p>Choose a view, then select a structure (click, tap, or Tab to it and press Enter). The panel explains what the structure does and lists the drug classes that act there; each opens its mechanism card.</p>
<div class="ipa-mount" data-ipa="explorer" data-views="${P.views.join(',')}"></div>
</section>`);
  for (const id of P.maps || []) {
    const m = MAPS[id];
    out.push(`<section class="section searchable" id="ipa-map-${id}-s">
<div class="clinical-label">${m.kicker} · signature map</div>
<h2>${m.title}</h2>
<p>${m.lede} Use the tabs (arrow keys move between them) and the filter chips; pick a badge or class chip to open its card.</p>
<div class="ipa-mount" data-ipa="map" data-map="${id}"></div>
</section>`);
  }
  for (const id of P.cmps || []) {
    const m = CMP[id];
    out.push(`<section class="section searchable" id="ipa-cmp-${id}">
<div class="clinical-label">${m.kicker} · comparison dashboard</div>
<h2>${m.title}</h2>
<p>${m.lede} Sort with the column headers, or with the sort chips on a narrow screen.</p>
<div class="ipa-mount" data-ipa="compare" data-cmp="${id}"></div>
</section>`);
  }
  for (const id of P.mods) {
    const m = MODS[id];
    out.push(`<section class="section searchable" id="ipa-m-${id}">
<div class="clinical-label">${m.kicker} · mechanism atlas</div>
<h2>${m.title}</h2>
<p>${m.lede}</p>
<div class="ipa-mount" data-ipa="module" data-mod="${id}"></div>
</section>`);
  }
  for (const id of P.flows || []) {
    const f = FLOWS[id];
    out.push(`<section class="section searchable" id="ipa-flow-${id}">
<div class="clinical-label">${f.kicker}</div>
<h2>${f.title}</h2>
<p>${f.lede}</p>
<div class="ipa-flows">
${f.cards.map(([h, steps]) => `<div class="ipa-flow"><h3>${h}</h3><ol>
${steps.map(([t, alert]) => `<li${alert ? ' class="alert"' : ''}>${alert ? '<b class="vh">Escalation: </b>' : ''}${t}</li>`).join('\n')}
</ol></div>`).join('\n')}
</div>
<p class="note ipa-src"><b>Sources:</b> ${f.src}</p>
</section>`);
  }
  out.push(`<section class="section searchable" id="ipa-study">
<div class="clinical-label">Study mode</div>
<h2>Flashcards and questions</h2>
<p>Flashcards come from each class's check-yourself question, high-yield pearl and board point. Questions ask you to name the class from its mechanism or the target of a class, with answer choices from the same system. Filter by system; cards you mark as known are remembered on this device.</p>
<div class="ipa-mount" data-ipa="study" data-mods="${P.mods.join(',')}"></div>
</section>`);
  const li = keys => keys.map(k => '<li>' + REF[k] + '</li>').join('\n');
  const list = isAtlas
    ? Object.values(PAGES).map(p => `<h3>${p.name}</h3><ol>\n${li(p.refs)}\n</ol>`).join('\n') + `<h3>Drug labeling</h3><ol>\n${P.texts.map(k => '<li>' + TEXTS[k] + '</li>').join('\n')}\n</ol>`
    : `<ol>\n${li(P.refs)}\n${P.texts.map(k => '<li>' + TEXTS[k] + '</li>').join('\n')}\n</ol>`;
  out.push(`<section class="section searchable" id="ipa-sources"><div class="kicker">Sources</div><h2>Guidelines and trials${isAtlas ? ' by system' : ''}</h2><div class="sourcebox">
${list}
</div><p class="note">Each DOI was checked against its PubMed record. Drug cards summarise standard practice and these sources; they are not prescribing instructions.</p>
<p class="note ipa-foot"><b>Educational summary. Verify doses and labeling locally.</b></p></section>`);
  return out;
}

for (const [spec, P] of Object.entries(PAGES)) {
  const titles = P.mods.map(m => MODS[m].title);
  writeOut(spec + '/pharmacology.html', page({
    spec, kind: 'pharmacology', title: `${P.name} Pharmacology Atlas · IM Physiology &amp; Anatomy Atlas`, filterPh: 'Filter this page',
    topicId: 'topic-pharm', topicTitle: `${P.name} pharmacology`,
    topicSum: `Visual mechanism atlas: ${titles.join(', ')}. Anatomy → target → mechanism → physiologic effect → clinical use.`,
    hero: { kicker: 'Pharmacology', h1: `${P.name} Pharmacology Atlas`,
      p: `Where each drug class acts, what it does there and why that matters at the bedside, drawn on the anatomy: ${titles.join('; ').toLowerCase()}.`,
      chips: [`${P.mods.length} mechanism map${P.mods.length > 1 ? 's' : ''}`, 'Five-step drug cards', 'Anatomy explorer', 'Keyboard and full screen'] },
    sections: sections(P, false), extraHead, extraScripts
  }));
}
writeOut('pharm/atlas.html', page({
  spec: 'pharm', kind: 'atlas', title: 'IM Pharmacology Atlas · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter this page',
  topicId: 'topic-pharm', topicTitle: 'IM pharmacology atlas',
  topicSum: 'Every specialty on one page: drug finder, whole-body anatomy explorer and all mechanism maps.',
  hero: { kicker: 'Pharmacology', h1: 'Visual IM Pharmacology Atlas',
    p: 'Drug classes drawn where they act, from anatomy to target to mechanism to physiologic effect to clinical use. Each specialty also has its own pharmacology page with just its modules.',
    chips: [`${ALL.mods.length} mechanism maps`, 'Drug finder', 'Whole-body explorer', 'Five-step drug cards'] },
  sections: sections(ALL, true), extraHead, extraScripts
}));

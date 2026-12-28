// Pharmacology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  apl0406: R('10.1056/NEJMoa1300874', 'Lo-Coco F, et al. Retinoic acid and arsenic trioxide for acute promyelocytic leukemia (APL0406). N Engl J Med 2013;369:111'), // 23841729
  agile: R('10.1056/NEJMoa2117344', 'Montesinos P, et al. Ivosidenib and azacitidine in IDH1-mutated acute myeloid leukemia (AGILE). N Engl J Med 2022;386:1519'), // 35443108
  admiral: R('10.1056/NEJMoa1902688', 'Perl AE, et al. Gilteritinib or chemotherapy for relapsed or refractory FLT3-mutated AML (ADMIRAL). N Engl J Med 2019;381:1728'), // 31665578
  ratify: R('10.1056/NEJMoa1614359', 'Stone RM, et al. Midostaurin plus chemotherapy for AML with a FLT3 mutation (RATIFY). N Engl J Med 2017;377:454'), // 28644114
  viale: R('10.1056/NEJMoa2012971', 'DiNardo CD, et al. Azacitidine and venetoclax in previously untreated acute myeloid leukemia (VIALE-A). N Engl J Med 2020;383:617'), // 32786187
  s0777: R('10.1016/S0140-6736(16)31594-X', 'Durie BGM, et al. Bortezomib with lenalidomide and dexamethasone in newly diagnosed myeloma (SWOG S0777). Lancet 2017;389:519'), // 28017406
  maia: R('10.1056/NEJMoa1817249', 'Facon T, et al. Daratumumab plus lenalidomide and dexamethasone for untreated myeloma (MAIA). N Engl J Med 2019;380:2104'), // 31141632
  mtops: R('10.1056/NEJMoa030656', 'McConnell JD, et al. The long-term effect of doxazosin, finasteride, and combination therapy on BPH progression (MTOPS). N Engl J Med 2003;349:2387'), // 14681504
  phalcon: R('10.1053/j.gastro.2022.05.055', 'Chey WD, et al. Vonoprazan triple and dual therapy for Helicobacter pylori infection (pHalcon-HP). Gastroenterology 2022;163:608'), // 35679950
  modify: R('10.1056/NEJMoa1602615', 'Wilcox MH, et al. Bezlotoxumab for prevention of recurrent Clostridium difficile infection (MODIFY I and II). N Engl J Med 2017;376:305'), // 28121498
  idsacdi: R('10.1093/cid/ciab549', 'Johnson S, et al. IDSA/SHEA 2021 focused update guidelines on management of Clostridioides difficile infection in adults. Clin Infect Dis 2021;73:e1029'), // 34164674
  idsauti: R('10.1093/cid/ciq257', 'Gupta K, et al. International clinical practice guidelines for acute uncomplicated cystitis and pyelonephritis in women (IDSA/ESCMID). Clin Infect Dis 2011;52:e103'), // 21292654
  credible: R('10.1016/S1473-3099(20)30796-9', 'Bassetti M, et al. Cefiderocol or best available therapy for carbapenem-resistant gram-negative infections (CREDIBLE-CR). Lancet Infect Dis 2021;21:226'), // 33058795
  idsaamr26: R('10.1093/cid/ciag481', 'Tamma PD, et al. Infectious Diseases Society of America 2026 guidance on the treatment of antimicrobial-resistant gram-negative infections. Clin Infect Dis 2026'), // 42570093
  darido: R('10.1016/S1474-4422(21)00436-1', 'Mignot E, et al. Safety and efficacy of daridorexant in patients with insomnia disorder. Lancet Neurol 2022;21:125'), // 35065036
  aasmins: R('10.5664/jcsm.6470', 'Sateia MJ, et al. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults (AASM). J Clin Sleep Med 2017;13:307'), // 27998379
  mta: R('10.1001/archpsyc.56.12.1073', 'The MTA Cooperative Group. A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder. Arch Gen Psychiatry 1999;56:1073'), // 10591283
  beheard: R('10.1016/S0140-6736(24)00101-6', 'Kimball AB, et al. Efficacy and safety of bimekizumab in patients with moderate-to-severe hidradenitis suppurativa (BE HEARD I and BE HEARD II). Lancet 2024;403:2504'), // 38795716
  sunshine: R('10.1016/S0140-6736(23)00022-3', 'Kimball AB, et al. Secukinumab in moderate-to-severe hidradenitis suppurativa (SUNSHINE and SUNRISE). Lancet 2023;401:747'), // 36746171
  pioneer: R('10.1056/NEJMoa1504370', 'Kimball AB, et al. Two phase 3 trials of adalimumab for hidradenitis suppurativa (PIONEER I and II). N Engl J Med 2016;375:422'), // 27518661
  effisayil1: R('10.1056/NEJMoa2111563', 'Bachelez H, et al. Trial of spesolimab for generalized pustular psoriasis (Effisayil 1). N Engl J Med 2021;385:2431'), // 34936739
  thriveaa1: R('10.1016/j.jaad.2024.06.097', 'King B, et al. Efficacy and safety of deuruxolitinib, an oral selective Janus kinase inhibitor, in adults with alopecia areata (THRIVE-AA1). J Am Acad Dermatol 2024;91:880'), // 39053611
  allegro: R('10.1016/S0140-6736(23)00222-2', 'King B, et al. Efficacy and safety of ritlecitinib in adults and adolescents with alopecia areata (ALLEGRO). Lancet 2023;401:1518'), // 37062298
  braveaa: R('10.1056/NEJMoa2110343', 'King B, et al. Two phase 3 trials of baricitinib for alopecia areata (BRAVE-AA1 and BRAVE-AA2). N Engl J Med 2022;386:1687'), // 35334197
  remix: R('10.1056/NEJMoa2408792', 'Metz M, et al. Remibrutinib in chronic spontaneous urticaria (REMIX-1 and REMIX-2). N Engl J Med 2025;392:984'), // 40043237
  aasldwilson: R('10.1002/hep.32805', 'Schilsky ML, et al. A multidisciplinary approach to the diagnosis and management of Wilson disease: executive summary of the 2022 Practice Guidance on Wilson disease from the AASLD. Hepatology 2023;77:1428'), // 36152019
  steps: R('10.1053/j.gastro.2012.09.007', 'Jeppesen PB, et al. Teduglutide reduces need for parenteral support among patients with short bowel syndrome with intestinal failure (STEPS). Gastroenterology 2012;143:1473'), // 22982184
  lembo: R('10.1056/NEJMoa1505180', 'Lembo AJ, et al. Eluxadoline for irritable bowel syndrome with diarrhea. N Engl J Med 2016;374:242'), // 26789872
  thomasmnx: R('10.1056/NEJMoa0707377', 'Thomas J, et al. Methylnaltrexone for opioid-induced constipation in advanced illness. N Engl J Med 2008;358:2332'), // 18509120
  kodiac: R('10.1056/NEJMoa1310246', 'Chey WD, et al. Naloxegol for opioid-induced constipation in patients with noncancer pain (KODIAC). N Engl J Med 2014;370:2387'), // 24896818
  reflect: R('10.1016/S0140-6736(18)30207-1', 'Kudo M, et al. Lenvatinib versus sorafenib in first-line treatment of patients with unresectable hepatocellular carcinoma (REFLECT). Lancet 2018;391:1163'), // 29433850
  combiad: R('10.1056/NEJMoa1708539', 'Long GV, et al. Adjuvant dabrafenib plus trametinib in stage III BRAF-mutated melanoma (COMBI-AD). N Engl J Med 2017;377:1813'), // 28891408
  codebreak100: R('10.1056/NEJMoa2103695', 'Skoulidis F, et al. Sotorasib for lung cancers with KRAS p.G12C mutation (CodeBreaK 100). N Engl J Med 2021;384:2371'), // 34096690
  alex: R('10.1056/NEJMoa1704795', 'Peters S, et al. Alectinib versus crizotinib in untreated ALK-positive non-small-cell lung cancer (ALEX). N Engl J Med 2017;377:829'), // 28586279
  majestec1: R('10.1056/NEJMoa2203478', 'Moreau P, et al. Teclistamab in relapsed or refractory multiple myeloma (MajesTEC-1). N Engl J Med 2022;387:495'), // 35661166
  tower: R('10.1056/NEJMoa1609783', 'Kantarjian H, et al. Blinatumomab versus chemotherapy for advanced acute lymphoblastic leukemia (TOWER). N Engl J Med 2017;376:836'), // 28249141
  echelon1: R('10.1056/NEJMoa1708984', 'Connors JM, et al. Brentuximab vedotin with chemotherapy for stage III or IV Hodgkin\'s lymphoma (ECHELON-1). N Engl J Med 2018;378:331'), // 29224502
  ev302: R('10.1056/NEJMoa2312117', 'Powles T, et al. Enfortumab vedotin and pembrolizumab in untreated advanced urothelial cancer (EV-302). N Engl J Med 2024;390:875'), // 38446675
  ascent: R('10.1056/NEJMoa2028485', 'Bardia A, et al. Sacituzumab govitecan in metastatic triple-negative breast cancer (ASCENT). N Engl J Med 2021;384:1529'), // 33882206
  applypnh: R('10.1056/NEJMoa2308695', 'Peffault de Latour R, et al. Oral iptacopan monotherapy in paroxysmal nocturnal hemoglobinuria (APPLY-PNH). N Engl J Med 2024;390:994'), // 38477987
  pegasus: R('10.1056/NEJMoa2029073', 'Hillmen P, et al. Pegcetacoplan versus eculizumab in paroxysmal nocturnal hemoglobinuria (PEGASUS). N Engl J Med 2021;384:1028'), // 33730455
  believe: R('10.1056/NEJMoa1910182', 'Cappellini MD, et al. A phase 3 trial of luspatercept in patients with transfusion-dependent β-thalassemia (BELIEVE). N Engl J Med 2020;382:1219'), // 32212518
  medalist: R('10.1056/NEJMoa1908892', 'Fenaux P, et al. Luspatercept in patients with lower-risk myelodysplastic syndromes (MEDALIST). N Engl J Med 2020;382:140'), // 31914241
  caeglauser: R('10.1056/NEJMoa0902014', 'Glauser TA, et al. Ethosuximide, valproic acid, and lamotrigine in childhood absence epilepsy. N Engl J Med 2010;362:790'), // 20200383
  krauss: R('10.1016/S1474-4422(19)30399-0', 'Krauss GL, et al. Safety and efficacy of adjunctive cenobamate (YKP3089) in patients with uncontrolled focal seizures. Lancet Neurol 2020;19:38'), // 31734103
  preventnmo: R('10.1056/NEJMoa1900866', 'Pittock SJ, et al. Eculizumab in aquaporin-4-positive neuromyelitis optica spectrum disorder (PREVENT). N Engl J Med 2019;381:614'), // 31050279
  sakurastar: R('10.1016/S1474-4422(20)30078-8', 'Traboulsee A, et al. Safety and efficacy of satralizumab monotherapy in neuromyelitis optica spectrum disorder (SAkuraStar). Lancet Neurol 2020;19:402'), // 32333898
  nmomentum: R('10.1016/S0140-6736(19)31817-3', 'Cree BAC, et al. Inebilizumab for the treatment of neuromyelitis optica spectrum disorder (N-MOmentum). Lancet 2019;394:1352'), // 31495497
  firefish: R('10.1056/NEJMoa2009965', 'Baranello G, et al. Risdiplam in type 1 spinal muscular atrophy (FIREFISH). N Engl J Med 2021;384:915'), // 33626251
  endear: R('10.1056/NEJMoa1702752', 'Finkel RS, et al. Nusinersen versus sham control in infantile-onset spinal muscular atrophy (ENDEAR). N Engl J Med 2017;377:1723'), // 29091570
  valor: R('10.1056/NEJMoa2204705', 'Miller TM, et al. Trial of antisense oligonucleotide tofersen for SOD1 ALS (VALOR). N Engl J Med 2022;387:1099'), // 36129998
  edaraals: R('10.1016/S1474-4422(17)30115-1', 'Writing Group; Edaravone (MCI-186) ALS 19 Study Group. Safety and efficacy of edaravone in well defined patients with amyotrophic lateral sclerosis: a randomised, double-blind, placebo-controlled trial. Lancet Neurol 2017;16:505'), // 28522181
  bensimon: R('10.1056/NEJM199403033300901', 'Bensimon G, et al. A controlled trial of riluzole in amyotrophic lateral sclerosis. N Engl J Med 1994;330:585'), // 8302340
  kinect3: R('10.1176/appi.ajp.2017.16091037', 'Hauser RA, et al. KINECT 3: a phase 3 randomized, double-blind, placebo-controlled trial of valbenazine for tardive dyskinesia. Am J Psychiatry 2017;174:476'), // 28320223
  emergent2: R('10.1016/S0140-6736(23)02190-6', 'Kaul I, et al. Efficacy and safety of the muscarinic receptor agonist KarXT (xanomeline-trospium) in schizophrenia (EMERGENT-2). Lancet 2024;403:160'), // 38104575
  gemini: R('10.4088/JCP.21m14345', 'Iosifescu DV, et al. Efficacy and safety of AXS-05 (dextromethorphan-bupropion) in patients with major depressive disorder: a phase 3 randomized clinical trial (GEMINI). J Clin Psychiatry 2022;83:21m14345'), // 35649167
  skylark: R('10.1176/appi.ajp.20220785', 'Deligiannidis KM, et al. Zuranolone for the treatment of postpartum depression (SKYLARK). Am J Psychiatry 2023;180:668'), // 37491938
  transform2: R('10.1176/appi.ajp.2019.19020172', 'Popova V, et al. Efficacy and safety of flexibly dosed esketamine nasal spray combined with a newly initiated oral antidepressant in treatment-resistant depression (TRANSFORM-2). Am J Psychiatry 2019;176:428'), // 31109201
  acroa: R('10.1002/acr.24131', 'Kolasinski SL, et al. 2019 American College of Rheumatology/Arthritis Foundation guideline for the management of osteoarthritis of the hand, hip, and knee. Arthritis Care Res (Hoboken) 2020;72:149'), // 31908149
  precision: R('10.1056/NEJMoa1611593', 'Nissen SE, et al. Cardiovascular safety of celecoxib, naproxen, or ibuprofen for arthritis (PRECISION). N Engl J Med 2016;375:2519'), // 27959716
  purpose1: R('10.1056/NEJMoa2407001', 'Bekker LG, et al. Twice-yearly lenacapavir or daily F/TAF for HIV prevention in cisgender women (PURPOSE 1). N Engl J Med 2024;391:1179'), // 39046157
  moveout: R('10.1056/NEJMoa2116044', 'Jayk Bernal A, et al. Molnupiravir for oral treatment of Covid-19 in nonhospitalized patients (MOVe-OUT). N Engl J Med 2022;386:509'), // 34914868
  palm007: R('10.1056/NEJMoa2412439', 'PALM007 Writing Group. Tecovirimat for clade I MPXV infection in the Democratic Republic of Congo. N Engl J Med 2025;392:1484'), // 40239067
  avery: R('10.1093/cid/ciab988', 'Avery RK, et al. Maribavir for refractory cytomegalovirus infections with or without resistance post-transplant: results from a phase 3 randomized clinical trial. Clin Infect Dis 2022;75:690'), // 34864943
  marty: R('10.1056/NEJMoa1706640', 'Marty FM, et al. Letermovir prophylaxis for cytomegalovirus in hematopoietic-cell transplantation. N Engl J Med 2017;377:2433'), // 29211658
  terrault: R('10.1002/hep.29800', 'Terrault NA, et al. Update on prevention, diagnosis, and treatment of chronic hepatitis B: AASLD 2018 hepatitis B guidance. Hepatology 2018;67:1560'), // 29405329
  cahtalyst: R('10.1056/NEJMoa2404656', 'Auchus RJ, et al. Phase 3 trial of crinecerfont in adult congenital adrenal hyperplasia (CAHtalyst). N Engl J Med 2024;391:504'), // 38828955
  optic: R('10.1056/NEJMoa1910434', 'Douglas RS, et al. Teprotumumab for the treatment of active thyroid eye disease (OPTIC). N Engl J Med 2020;382:341'), // 31971679
  herold: R('10.1056/NEJMoa1902226', 'Herold KC, et al. An anti-CD3 antibody, teplizumab, in relatives at risk for type 1 diabetes. N Engl J Med 2019;381:603'), // 31180194
  vital: R('10.1056/NEJMoa1809944', 'Manson JE, et al. Vitamin D supplements and prevention of cancer and cardiovascular disease (VITAL). N Engl J Med 2019;380:33'), // 30415629
  moretrial: R('10.1001/jama.282.7.637', 'Ettinger B, et al. Reduction of vertebral fracture risk in postmenopausal women with osteoporosis treated with raloxifene (MORE). JAMA 1999;282:637'), // 10517716
  stopniddm: R('10.1016/S0140-6736(02)08905-5', 'Chiasson JL, et al. Acarbose for prevention of type 2 diabetes mellitus: the STOP-NIDDM randomised trial. Lancet 2002;359:2072'), // 12086760
  clement: R('10.1016/S2213-8587(20)30364-8', 'Clément K, et al. Efficacy and safety of setmelanotide, an MC4R agonist, in individuals with severe obesity due to LEPR or POMC deficiency. Lancet Diabetes Endocrinol 2020;8:960'), // 33137293
  cori: R('10.1016/S0140-6736(10)60888-4', 'Greenway FL, et al. Effect of naltrexone plus bupropion on weight loss in overweight and obese adults (COR-I). Lancet 2010;376:595'), // 20673995
  conquer: R('10.1016/S0140-6736(11)60205-5', 'Gadde KM, et al. Effects of low-dose, controlled-release, phentermine plus topiramate combination on weight and associated comorbidities (CONQUER). Lancet 2011;377:1341'), // 21481449
  ascendd: R('10.1056/NEJMoa2113379', 'Singh AK, et al. Daprodustat for the treatment of anemia in patients undergoing dialysis (ASCEND-D). N Engl J Med 2021;385:2325'), // 34739194
  applause: R('10.1056/NEJMoa2410316', 'Perkovic V, et al. Alternative complement pathway inhibition with iptacopan in IgA nephropathy (APPLAUSE-IgAN). N Engl J Med 2025;392:531'), // 39453772
  nefigard: R('10.1016/S0140-6736(23)01554-4', 'Lafayette R, et al. Efficacy and safety of a targeted-release formulation of budesonide in patients with primary IgA nephropathy (NefIgArd). Lancet 2023;402:859'), // 37591292
  align: R('10.1056/NEJMoa2409415', 'Heerspink HJL, et al. Atrasentan in patients with IgA nephropathy (ALIGN). N Engl J Med 2025;392:544'), // 39460694
  protect: R('10.1016/S0140-6736(23)02302-4', 'Rovin BH, et al. Efficacy and safety of sparsentan versus irbesartan in patients with IgA nephropathy (PROTECT): 2-year results. Lancet 2023;402:2077'), // 37931634
  eagles: R('10.1016/S0140-6736(16)30272-0', 'Anthenelli RM, et al. Neuropsychiatric safety and efficacy of varenicline, bupropion, and nicotine patch in smokers with and without psychiatric disorders (EAGLES). Lancet 2016;387:2507'), // 27116918
  enhance: R('10.1164/rccm.202306-0944OC', 'Anzueto A, et al. Ensifentrine, a novel phosphodiesterase 3 and 4 inhibitor for the treatment of COPD (ENHANCE trials). Am J Respir Crit Care Med 2023;208:406'), // 37364283
  middleton: R('10.1056/NEJMoa1908639', 'Middleton PG, et al. Elexacaftor–tezacaftor–ivacaftor for cystic fibrosis with a single Phe508del allele. N Engl J Med 2019;381:1809'), // 31697873
  elipse: R('10.1056/NEJMoa2004215', 'Raal FJ, et al. Evinacumab for homozygous familial hypercholesterolemia (ELIPSE HoFH). N Engl J Med 2020;383:711'), // 32813947
  cuchel: R('10.1016/S0140-6736(12)61731-0', 'Cuchel M, et al. Efficacy and safety of a microsomal triglyceride transfer protein inhibitor in patients with homozygous familial hypercholesterolaemia. Lancet 2013;381:40'), // 23122768
  aimhigh: R('10.1056/NEJMoa1107579', 'AIM-HIGH Investigators. Niacin in patients with low HDL cholesterol levels receiving intensive statin therapy. N Engl J Med 2011;365:2255'), // 22085343
  prominent: R('10.1056/NEJMoa2210645', 'Das Pradhan A, et al. Triglyceride lowering with pemafibrate to reduce cardiovascular risk (PROMINENT). N Engl J Med 2022;387:1923'), // 36342113
  sequoia: R('10.1056/NEJMoa2401424', 'Maron MS, et al. Aficamten for symptomatic obstructive hypertrophic cardiomyopathy (SEQUOIA-HCM). N Engl J Med 2024;390:1849'), // 38739079
  adrenaltrial: R('10.1056/NEJMoa1705835', 'Venkatesh B, et al. Adjunctive glucocorticoid therapy in patients with septic shock (ADRENAL). N Engl J Med 2018;378:797'), // 29347874
  aprocchss: R('10.1056/NEJMoa1705716', 'Annane D, et al. Hydrocortisone plus fludrocortisone for adults with septic shock (APROCCHSS). N Engl J Med 2018;378:809'), // 29490185
  acne: R('10.1016/j.jaad.2023.12.017', 'Reynolds RV, et al. Guidelines of care for the management of acne vulgaris. J Am Acad Dermatol 2024;90:1006.e1'), // 38300170
  adtop: R('10.1016/j.jaad.2022.12.029', 'Sidbury R, et al. Guidelines of care for the management of atopic dermatitis in adults with topical therapies. J Am Acad Dermatol 2023;89:e1'), // 36641009
  adsys: R('10.1016/j.jaad.2023.08.102', 'Davis DMR, et al. Guidelines of care for the management of atopic dermatitis in adults with phototherapy and systemic therapies. J Am Acad Dermatol 2024;90:e43'), // 37943240
  solo: R('10.1056/NEJMoa1610020', 'Simpson EL, et al. Two phase 3 trials of dupilumab versus placebo in atopic dermatitis (SOLO 1 and 2). N Engl J Med 2016;375:2335'), // 27690741
  lebri: R('10.1056/NEJMoa2206714', 'Silverberg JI, et al. Two phase 3 trials of lebrikizumab for moderate-to-severe atopic dermatitis. N Engl J Med 2023;388:1080'), // 36920778
  psobio: R('10.1016/j.jaad.2018.11.057', 'Menter A, et al. Joint AAD-NPF guidelines of care for the management and treatment of psoriasis with biologics. J Am Acad Dermatol 2019;80:1029'), // 30772098
  poetyk: R('10.1016/j.jaad.2022.07.002', 'Armstrong AW, et al. Deucravacitinib versus placebo and apremilast in moderate to severe plaque psoriasis (POETYK PSO-1). J Am Acad Dermatol 2023;88:29'), // 35820547
  nahid: R('10.1093/cid/ciw376', 'Nahid P, et al. Official ATS/CDC/IDSA clinical practice guidelines: treatment of drug-susceptible tuberculosis. Clin Infect Dis 2016;63:e147'), // 27516382
  ashley: R('10.1016/S0140-6736(18)30324-6', 'Ashley EA, Pyae Phyo A, Woodrow CJ. Malaria. Lancet 2018;391:1608'), // 29631781
  melody: R('10.1056/NEJMoa2110275', 'Hammitt LL, et al. Nirsevimab for prevention of RSV in healthy late-preterm and term infants (MELODY). N Engl J Med 2022;386:837'), // 35235726
  elite: R('10.1056/NEJMoa067411', 'Ekberg H, et al. Reduced exposure to calcineurin inhibitors in renal transplantation (ELITE-Symphony). N Engl J Med 2007;357:2562'), // 18094377
  bicarb: R('10.1681/ASN.2008111205', 'de Brito-Ashurst I, et al. Bicarbonate supplementation slows progression of CKD and improves nutritional status. J Am Soc Nephrol 2009;20:2075'), // 19608703
  eularsle: R('10.1136/ard-2023-224762', 'Fanouriakis A, et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis 2024;83:15'), // 37827694
  blissln: R('10.1056/NEJMoa2001180', 'Furie R, et al. Two-year, randomized, controlled trial of belimumab in lupus nephritis (BLISS-LN). N Engl J Med 2020;383:1117'), // 32937045
  tulip2: R('10.1056/NEJMoa1912196', 'Morand EF, et al. Trial of anifrolumab in active systemic lupus erythematosus (TULIP-2). N Engl J Med 2020;382:211'), // 31851795
  aurora: R('10.1016/S0140-6736(21)00578-X', 'Rovin BH, et al. Efficacy and safety of voclosporin versus placebo for lupus nephritis (AURORA 1). Lancet 2021;397:2070'), // 33971155
  advocate: R('10.1056/NEJMoa2023386', 'Jayne DRW, et al. Avacopan for the treatment of ANCA-associated vasculitis (ADVOCATE). N Engl J Med 2021;384:599'), // 33596356
  explorer: R('10.1016/S0140-6736(20)31792-X', 'Olivotto I, et al. Mavacamten for treatment of symptomatic obstructive hypertrophic cardiomyopathy (EXPLORER-HCM). Lancet 2020;396:759'), // 32871100
  attract: R('10.1056/NEJMoa1805689', 'Maurer MS, et al. Tafamidis treatment for patients with transthyretin amyloid cardiomyopathy (ATTR-ACT). N Engl J Med 2018;379:1007'), // 30145929
  colcot: R('10.1056/NEJMoa1912388', 'Tardif JC, et al. Efficacy and safety of low-dose colchicine after myocardial infarction (COLCOT). N Engl J Med 2019;381:2497'), // 31733140
  lodoco2: R('10.1056/NEJMoa2021372', 'Nidorf SM, et al. Colchicine in patients with chronic coronary disease (LoDoCo2). N Engl J Med 2020;383:1838'), // 32865380
  icap: R('10.1056/NEJMoa1208536', 'Imazio M, et al. A randomized trial of colchicine for acute pericarditis (ICAP). N Engl J Med 2013;369:1522'), // 23992557
  prl: R('10.1210/jc.2010-1692', 'Melmed S, et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2011;96:273'), // 21296991
  testo: R('10.1210/jc.2018-00229', 'Bhasin S, et al. Testosterone therapy in men with hypogonadism: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2018;103:1715'), // 29562364
  traverse: R('10.1056/NEJMoa2215025', 'Lincoff AM, et al. Cardiovascular safety of testosterone-replacement therapy (TRAVERSE). N Engl J Med 2023;389:107'), // 37326322
  nams: R('10.1097/GME.0000000000002028', 'The 2022 hormone therapy position statement of The North American Menopause Society. Menopause 2022;29:767'), // 35797481
  devote: R('10.1056/NEJMoa1615692', 'Marso SP, et al. Efficacy and safety of degludec versus glargine in type 2 diabetes (DEVOTE). N Engl J Med 2017;377:723'), // 28605603
  elative: R('10.1056/NEJMoa2306185', 'Kowdley KV, et al. Efficacy and safety of elafibranor in primary biliary cholangitis (ELATIVE). N Engl J Med 2024;390:795'), // 37962077
  // hematology and oncology, part 2 (checked against PubMed 2026-12-13; PMID after each)
  camaschella: R('10.1056/NEJMra1401038', 'Camaschella C. Iron-deficiency anemia. N Engl J Med 2015;372:1832'), // 25946282
  stabler: R('10.1056/NEJMcp1113996', 'Stabler SP. Clinical practice. Vitamin B12 deficiency. N Engl J Med 2013;368:149'), // 23301732
  msh: R('10.1056/NEJM199505183322001', 'Charache S, et al. Effect of hydroxyurea on the frequency of painful crises in sickle cell anemia (MSH). N Engl J Med 1995;332:1317'), // 7715639
  haven3: R('10.1056/NEJMoa1803550', 'Mahlangu J, et al. Emicizumab prophylaxis in patients who have hemophilia A without inhibitors (HAVEN 3). N Engl J Med 2018;379:811'), // 30157389
  hercules: R('10.1056/NEJMoa1806311', 'Scully M, et al. Caplacizumab treatment for acquired thrombotic thrombocytopenic purpura (HERCULES). N Engl J Med 2019;380:335'), // 30625070
  ashitp: R('10.1182/bloodadvances.2019000966', 'Neunert C, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv 2019;3:3829'), // 31794604
  comfort1: R('10.1056/NEJMoa1110557', 'Verstovsek S, et al. A double-blind, placebo-controlled trial of ruxolitinib for myelofibrosis (COMFORT-I). N Engl J Med 2012;366:799'), // 22375971
  escco: R('10.1093/eurheartj/ehac244', 'Lyon AR, et al. 2022 ESC guidelines on cardio-oncology. Eur Heart J 2022;43:4229'), // 36017568
  iris: R('10.1056/NEJMoa022457', 'O’Brien SG, et al. Imatinib compared with interferon and low-dose cytarabine for newly diagnosed chronic-phase chronic myeloid leukemia (IRIS). N Engl J Med 2003;348:994'), // 12637609
  flaura: R('10.1056/NEJMoa1713137', 'Soria JC, et al. Osimertinib in untreated EGFR-mutated advanced non-small-cell lung cancer (FLAURA). N Engl J Med 2018;378:113'), // 29151359
  slamon: R('10.1056/NEJM200103153441101', 'Slamon DJ, et al. Use of chemotherapy plus a monoclonal antibody against HER2 for metastatic breast cancer that overexpresses HER2. N Engl J Med 2001;344:783'), // 11248153
  paloma2: R('10.1056/NEJMoa1607303', 'Finn RS, et al. Palbociclib and letrozole in advanced breast cancer (PALOMA-2). N Engl J Med 2016;375:1925'), // 27959613
  ebctcg: R('10.1016/S0140-6736(15)61074-1', 'Early Breast Cancer Trialists’ Collaborative Group (EBCTCG). Aromatase inhibitors versus tamoxifen in early breast cancer: patient-level meta-analysis of the randomised trials. Lancet 2015;386:1341'), // 26211827
  latitude: R('10.1056/NEJMoa1704174', 'Fizazi K, et al. Abiraterone plus prednisone in metastatic, castration-sensitive prostate cancer (LATITUDE). N Engl J Med 2017;377:352'), // 28578607
  // neurology and psychiatry, part 2 (checked against PubMed 2026-12-13; PMID after each)
  glauser: R('10.5698/1535-7597-16.1.48', 'Glauser T, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. Report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr 2016;16:48'), // 26900382
  esett: R('10.1056/NEJMoa1905795', 'Kapur J, et al. Randomized trial of three anticonvulsant medications for status epilepticus (ESETT). N Engl J Med 2019;381:2103'), // 31774955
  ailani: R('10.1111/head.14153', 'Ailani J, et al. The American Headache Society consensus statement: update on integrating new migraine treatments into clinical practice. Headache 2021;61:1021'), // 34160823
  armstrong: R('10.1001/jama.2019.22360', 'Armstrong MJ, Okun MS. Diagnosis and treatment of Parkinson disease: a review. JAMA 2020;323:548'), // 32044947
  clarityad: R('10.1056/NEJMoa2212948', 'van Dyck CH, et al. Lecanemab in early Alzheimer’s disease (Clarity AD). N Engl J Med 2023;388:9'), // 36449413
  trailblazer2: R('10.1001/jama.2023.13239', 'Sims JR, et al. Donanemab in early symptomatic Alzheimer disease: the TRAILBLAZER-ALZ 2 randomized clinical trial. JAMA 2023;330:512'), // 37459141
  mgconsensus: R('10.1212/WNL.0000000000011124', 'Narayanaswami P, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology 2021;96:114'), // 33144515
  adapt: R('10.1016/S1474-4422(21)00159-9', 'Howard JF Jr, et al. Safety, efficacy, and tolerability of efgartigimod in patients with generalised myasthenia gravis (ADAPT). Lancet Neurol 2021;20:526'), // 34146511
  opera: R('10.1056/NEJMoa1601277', 'Hauser SL, et al. Ocrelizumab versus interferon beta-1a in relapsing multiple sclerosis (OPERA I and II). N Engl J Med 2017;376:221'), // 28002679
  cipriani: R('10.1016/S0140-6736(17)32802-7', 'Cipriani A, et al. Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: a systematic review and network meta-analysis. Lancet 2018;391:1357'), // 29477251
  apaschizo: R('10.1176/appi.ajp.2020.177901', 'Keepers GA, et al. The American Psychiatric Association practice guideline for the treatment of patients with schizophrenia. Am J Psychiatry 2020;177:868'), // 32867516
  canmatbd: R('10.1111/bdi.12609', 'Yatham LN, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord 2018;20:97'), // 29536616
  heid: R('10.1161/CIR.0000000000001063', 'Heidenreich PA, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure. Circulation 2022;145:e895'), // 35363499
  whelton: R('10.1161/HYP.0000000000000065', 'Whelton PK, et al. 2017 ACC/AHA guideline for the prevention, detection, evaluation, and management of high blood pressure in adults. Hypertension 2018;71:e13'), // 29133356
  joglar: R('10.1161/CIR.0000000000001193', 'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation. Circulation 2024;149:e1'), // 38033089
  ada: R('10.2337/dc25-S009', 'American Diabetes Association Professional Practice Committee. 9. Pharmacologic approaches to glycemic treatment: Standards of Care in Diabetes—2025. Diabetes Care 2025;48(Suppl 1):S181'), // 39651989
  grundy: R('10.1161/CIR.0000000000000625', 'Grundy SM, et al. 2018 AHA/ACC guideline on the management of blood cholesterol. Circulation 2019;139:e1082'), // 30586774
  stopp3: R('10.1007/s41999-023-00777-y', 'O\'Mahony D, et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med 2023;14:625'), // 37256475
  grayach: R('10.1001/jamainternmed.2014.7663', 'Gray SL, et al. Cumulative use of strong anticholinergics and incident dementia: a prospective cohort study. JAMA Intern Med 2015;175:401'), // 25621434
  beers: R('10.1111/jgs.18372', 'American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc 2023;71:2052'), // 37139824
  tomaselli: R('10.1016/j.jacc.2020.04.053', 'Tomaselli GF, et al. 2020 ACC expert consensus decision pathway on management of bleeding in patients on oral anticoagulants. J Am Coll Cardiol 2020;76:594'), // 32680646
  ellison: R('10.1056/NEJMra1703100', 'Ellison DH, Felker GM. Diuretic treatment in heart failure. N Engl J Med 2017;377:1964'), // 29141174
  perazella: R('10.2215/CJN.11290821', 'Perazella MA, Rosner MH. Drug-induced acute kidney injury. Clin J Am Soc Nephrol 2022;17:1220'), // 35273009
  drew: R('10.1161/CIRCULATIONAHA.109.192704', 'Drew BJ, et al. Prevention of torsade de pointes in hospital settings: AHA/ACCF scientific statement. Circulation 2010;121:1047'), // 20142454
  liu: R('10.1186/1710-1492-9-30', 'Liu D, et al. A practical guide to the monitoring and management of the complications of systemic corticosteroid therapy. Allergy Asthma Clin Immunol 2013;9:30'), // 23947590
  dowell: R('10.15585/mmwr.rr7103a1', 'Dowell D, et al. CDC clinical practice guideline for prescribing opioids for pain — United States, 2022. MMWR Recomm Rep 2022;71(3):1'), // 36327391
  kdigo24: R('10.1016/j.kint.2023.10.018', 'KDIGO 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int 2024;105(4S):S117'), // 38490803
  evans: R('10.1097/CCM.0000000000005337', 'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063'), // 34605781
  // pharmacology atlas (checked against PubMed 2026-12-12; PMID after each)
  jones25: R('10.1161/CIR.0000000000001356', 'Jones DW, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults. Circulation 2025;152:e114'), // 40811497
  allhat: R('10.1001/jama.288.23.2981', 'ALLHAT Officers and Coordinators. Major outcomes in high-risk hypertensive patients randomized to ACE inhibitor or calcium channel blocker vs diuretic (ALLHAT). JAMA 2002;288:2981'), // 12479763
  sprint: R('10.1056/NEJMoa1511939', 'SPRINT Research Group. A randomized trial of intensive versus standard blood-pressure control. N Engl J Med 2015;373:2103'), // 26551272
  paradigm: R('10.1056/NEJMoa1409077', 'McMurray JJV, et al. Angiotensin–neprilysin inhibition versus enalapril in heart failure (PARADIGM-HF). N Engl J Med 2014;371:993'), // 25176015
  dapahf: R('10.1056/NEJMoa1911303', 'McMurray JJV, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction (DAPA-HF). N Engl J Med 2019;381:1995'), // 31535829
  emperor: R('10.1056/NEJMoa2022190', 'Packer M, et al. Cardiovascular and renal outcomes with empagliflozin in heart failure (EMPEROR-Reduced). N Engl J Med 2020;383:1413'), // 32865377
  rales: R('10.1056/NEJM199909023411001', 'Pitt B, et al. The effect of spironolactone on morbidity and mortality in patients with severe heart failure (RALES). N Engl J Med 1999;341:709'), // 10471456
  aheft: R('10.1056/NEJMoa042934', 'Taylor AL, et al. Combination of isosorbide dinitrate and hydralazine in blacks with heart failure (A-HeFT). N Engl J Med 2004;351:2049'), // 15533851
  shift: R('10.1016/S0140-6736(10)61198-1', 'Swedberg K, et al. Ivabradine and outcomes in chronic heart failure (SHIFT). Lancet 2010;376:875'), // 20801500
  victoria: R('10.1056/NEJMoa1915928', 'Armstrong PW, et al. Vericiguat in patients with heart failure and reduced ejection fraction (VICTORIA). N Engl J Med 2020;382:1883'), // 32222134
  dig: R('10.1056/NEJM199702203360801', 'Digitalis Investigation Group. The effect of digoxin on mortality and morbidity in patients with heart failure. N Engl J Med 1997;336:525'), // 9036306
  dose: R('10.1056/NEJMoa1005419', 'Felker GM, et al. Diuretic strategies in patients with acute decompensated heart failure (DOSE). N Engl J Med 2011;364:797'), // 21366472
  advor: R('10.1056/NEJMoa2203094', 'Mullens W, et al. Acetazolamide in acute decompensated heart failure with volume overload (ADVOR). N Engl J Med 2022;387:1185'), // 36027559
  clorotic: R('10.1093/eurheartj/ehac689', 'Trullàs JC, et al. Combining loop with thiazide diuretics for decompensated heart failure: the CLOROTIC trial. Eur Heart J 2023;44:411'), // 36423214
  stevens: R('10.1016/j.chest.2021.07.055', 'Stevens SM, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest 2021;160:e545'), // 34352278
  cast: R('10.1056/NEJM199103213241201', 'Echt DS, et al. Mortality and morbidity in patients receiving encainide, flecainide, or placebo: the Cardiac Arrhythmia Suppression Trial. N Engl J Med 1991;324:781'), // 1900101
  virani: R('10.1161/CIR.0000000000001168', 'Virani SS, et al. 2023 AHA/ACC/ACCP/ASPC/NLA/PCNA guideline for the management of patients with chronic coronary disease. Circulation 2023;148:e9'), // 37471501
  grundy: R('10.1161/CIR.0000000000000625', 'Grundy SM, et al. 2018 AHA/ACC multisociety guideline on the management of blood cholesterol. Circulation 2019;139:e1082'), // 30586774
  improveit: R('10.1056/NEJMoa1410489', 'Cannon CP, et al. Ezetimibe added to statin therapy after acute coronary syndromes (IMPROVE-IT). N Engl J Med 2015;372:2387'), // 26039521
  fourier: R('10.1056/NEJMoa1615664', 'Sabatine MS, et al. Evolocumab and clinical outcomes in patients with cardiovascular disease (FOURIER). N Engl J Med 2017;376:1713'), // 28304224
  odyssey: R('10.1056/NEJMoa1801174', 'Schwartz GG, et al. Alirocumab and cardiovascular outcomes after acute coronary syndrome (ODYSSEY OUTCOMES). N Engl J Med 2018;379:2097'), // 30403574
  clear: R('10.1056/NEJMoa2215024', 'Nissen SE, et al. Bempedoic acid and cardiovascular outcomes in statin-intolerant patients (CLEAR Outcomes). N Engl J Med 2023;388:1353'), // 36876740
  reduceit: R('10.1056/NEJMoa1812792', 'Bhatt DL, et al. Cardiovascular risk reduction with icosapent ethyl for hypertriglyceridemia (REDUCE-IT). N Engl J Med 2019;380:11'), // 30415628
  orion: R('10.1056/NEJMoa1912387', 'Ray KK, et al. Two phase 3 trials of inclisiran in patients with elevated LDL cholesterol (ORION-10 and ORION-11). N Engl J Med 2020;382:1507'), // 32187462
  ctt: R('10.1016/S0140-6736(10)61350-5', 'Cholesterol Treatment Trialists\' (CTT) Collaboration. Efficacy and safety of more intensive lowering of LDL cholesterol: a meta-analysis of 170,000 participants in 26 randomised trials. Lancet 2010;376:1670'), // 21067804
  rao: R('10.1161/CIR.0000000000001309', 'Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes. Circulation 2025;151:e771'), // 40014670
  att: R('10.1016/S0140-6736(09)60503-1', 'Antithrombotic Trialists\' (ATT) Collaboration. Aspirin in the primary and secondary prevention of vascular disease: meta-analysis of individual participant data. Lancet 2009;373:1849'), // 19482214
  aspree: R('10.1056/NEJMoa1805819', 'McNeil JJ, et al. Effect of aspirin on cardiovascular events and bleeding in the healthy elderly (ASPREE). N Engl J Med 2018;379:1509'), // 30221597
  cure: R('10.1056/NEJMoa010746', 'Yusuf S, et al. Effects of clopidogrel in addition to aspirin in patients with acute coronary syndromes without ST-segment elevation (CURE). N Engl J Med 2001;345:494'), // 11519503
  triton: R('10.1056/NEJMoa0706482', 'Wiviott SD, et al. Prasugrel versus clopidogrel in patients with acute coronary syndromes (TRITON-TIMI 38). N Engl J Med 2007;357:2001'), // 17982182
  plato: R('10.1056/NEJMoa0904327', 'Wallentin L, et al. Ticagrelor versus clopidogrel in patients with acute coronary syndromes (PLATO). N Engl J Med 2009;361:1045'), // 19717846
  tra2p: R('10.1056/NEJMoa1200933', 'Morrow DA, et al. Vorapaxar in the secondary prevention of atherothrombotic events (TRA 2°P–TIMI 50). N Engl J Med 2012;366:1404'), // 22443427
  ninds: R('10.1056/NEJM199512143332401', 'NINDS rt-PA Stroke Study Group. Tissue plasminogen activator for acute ischemic stroke. N Engl J Med 1995;333:1581'), // 7477192
  peitho: R('10.1056/NEJMoa1302097', 'Meyer G, et al. Fibrinolysis for patients with intermediate-risk pulmonary embolism (PEITHO). N Engl J Med 2014;370:1402'), // 24716681
  crash2: R('10.1016/S0140-6736(10)60835-5', 'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage. Lancet 2010;376:23'), // 20554319
  haltit: R('10.1016/S0140-6736(20)30848-5', 'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in acute gastrointestinal bleeding. Lancet 2020;395:1927'), // 32563378
  sarode: R('10.1161/CIRCULATIONAHA.113.002283', 'Sarode R, et al. Efficacy and safety of a 4-factor prothrombin complex concentrate in patients on vitamin K antagonists presenting with major bleeding. Circulation 2013;128:1234'), // 23935011
  reverse: R('10.1056/NEJMoa1707278', 'Pollack CV Jr, et al. Idarucizumab for dabigatran reversal: full cohort analysis (RE-VERSE AD). N Engl J Med 2017;377:431'), // 28693366
  annexa4: R('10.1056/NEJMoa1814051', 'Connolly SJ, et al. Full study report of andexanet alfa for bleeding associated with factor Xa inhibitors (ANNEXA-4). N Engl J Med 2019;380:1326'), // 30730782
  annexai: R('10.1056/NEJMoa2313040', 'Connolly SJ, et al. Andexanet for factor Xa inhibitor-associated acute intracerebral hemorrhage (ANNEXA-I). N Engl J Med 2024;390:1745'), // 38749032
  spasovski: R('10.1530/EJE-13-1020', 'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1'), // 24569125
  salt: R('10.1056/NEJMoa065181', 'Schrier RW, et al. Tolvaptan, a selective oral vasopressin V2-receptor antagonist, for hyponatremia (SALT-1 and SALT-2). N Engl J Med 2006;355:2099'), // 17105757
  tempo: R('10.1056/NEJMoa1205511', 'Torres VE, et al. Tolvaptan in patients with autosomal dominant polycystic kidney disease (TEMPO 3:4). N Engl J Med 2012;367:2407'), // 23121377
  harmonize: R('10.1001/jama.2014.15688', 'Kosiborod M, et al. Effect of sodium zirconium cyclosilicate on potassium lowering for 28 days among outpatients with hyperkalemia (HARMONIZE). JAMA 2014;312:2223'), // 25402495
  opalhk: R('10.1056/NEJMoa1410853', 'Weir MR, et al. Patiromer in patients with kidney disease and hyperkalemia receiving RAAS inhibitors (OPAL-HK). N Engl J Med 2015;372:211'), // 25415805
  dapackd: R('10.1056/NEJMoa2024816', 'Heerspink HJL, et al. Dapagliflozin in patients with chronic kidney disease (DAPA-CKD). N Engl J Med 2020;383:1436'), // 32970396
  empakidney: R('10.1056/NEJMoa2204233', 'EMPA-KIDNEY Collaborative Group. Empagliflozin in patients with chronic kidney disease. N Engl J Med 2023;388:117'), // 36331190
  credence: R('10.1056/NEJMoa1811744', 'Perkovic V, et al. Canagliflozin and renal outcomes in type 2 diabetes and nephropathy (CREDENCE). N Engl J Med 2019;380:2295'), // 30990260
  fidelio: R('10.1056/NEJMoa2025845', 'Bakris GL, et al. Effect of finerenone on chronic kidney disease outcomes in type 2 diabetes (FIDELIO-DKD). N Engl J Med 2020;383:2219'), // 33264825
  figaro: R('10.1056/NEJMoa2110956', 'Pitt B, et al. Cardiovascular events with finerenone in kidney disease and type 2 diabetes (FIGARO-DKD). N Engl J Med 2021;385:2252'), // 34449181
  kdigombd: R('10.1016/j.kint.2017.04.006', 'Ketteler M, et al. Executive summary of the 2017 KDIGO CKD-MBD guideline update: what\'s changed and why it matters. Kidney Int 2017;92:26'), // 28646995
  evolve: R('10.1056/NEJMoa1205624', 'EVOLVE Trial Investigators. Effect of cinacalcet on cardiovascular disease in patients undergoing dialysis. N Engl J Med 2012;367:2482'), // 23121374
  gina: R('10.1164/rccm.202109-2205PP', 'Reddel HK, et al. Global Initiative for Asthma Strategy 2021: Executive Summary and Rationale for Key Changes. Am J Respir Crit Care Med 2022;205:17'), // 34658302
  gold: R('10.1164/rccm.202301-0106PP', 'Agustí A, et al. Global Initiative for Chronic Obstructive Lung Disease 2023 Report: GOLD Executive Summary. Am J Respir Crit Care Med 2023;207:819'), // 36856433
  ethos: R('10.1056/NEJMoa1916046', 'Rabe KF, et al. Triple Inhaled Therapy at Two Glucocorticoid Doses in Moderate-to-Very-Severe COPD. N Engl J Med 2020;383:35'), // 32579807
  impact: R('10.1056/NEJMoa1713901', 'Lipson DA, et al. Once-Daily Single-Inhaler Triple versus Dual Therapy in Patients with COPD. N Engl J Med 2018;378:1671'), // 29668352
  mensa: R('10.1056/NEJMoa1403290', 'Ortega HG, et al. Mepolizumab treatment in patients with severe eosinophilic asthma. N Engl J Med 2014;371:1198'), // 25199059
  navigator: R('10.1056/NEJMoa2034975', 'Menzies-Gow A, et al. Tezepelumab in Adults and Adolescents with Severe, Uncontrolled Asthma. N Engl J Med 2021;384:1800'), // 33979488
  quest: R('10.1056/NEJMoa1804092', 'Castro M, et al. Dupilumab Efficacy and Safety in Moderate-to-Severe Uncontrolled Asthma. N Engl J Med 2018;378:2486'), // 29782217
  boreas: R('10.1056/NEJMoa2303951', 'Bhatt SP, et al. Dupilumab for COPD with Type 2 Inflammation Indicated by Eosinophil Counts. N Engl J Med 2023;389:205'), // 37272521
  escph: R('10.1093/eurheartj/ehac237', 'Humbert M, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J 2022;43:3618'), // 36017548
  ambition: R('10.1056/NEJMoa1413687', 'Galiè N, et al. Initial Use of Ambrisentan plus Tadalafil in Pulmonary Arterial Hypertension. N Engl J Med 2015;373:834'), // 26308684
  stellar: R('10.1056/NEJMoa2213558', 'Hoeper MM, et al. Phase 3 Trial of Sotatercept for Treatment of Pulmonary Arterial Hypertension. N Engl J Med 2023;388:1478'), // 36877098
  inpulsis: R('10.1056/NEJMoa1402584', 'Richeldi L, et al. Efficacy and safety of nintedanib in idiopathic pulmonary fibrosis. N Engl J Med 2014;370:2071'), // 24836310
  ascend: R('10.1056/NEJMoa1402582', 'King TE, et al. A phase 3 trial of pirfenidone in patients with idiopathic pulmonary fibrosis. N Engl J Med 2014;370:2083'), // 24836312
  leader: R('10.1056/NEJMoa1603827', 'Marso SP, et al. Liraglutide and Cardiovascular Outcomes in Type 2 Diabetes. N Engl J Med 2016;375:311'), // 27295427
  select: R('10.1056/NEJMoa2307563', 'Lincoff AM, et al. Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes. N Engl J Med 2023;389:2221'), // 37952131
  surmount: R('10.1056/NEJMoa2206038', 'Jastreboff AM, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med 2022;387:205'), // 35658024
  empareg: R('10.1056/NEJMoa1504720', 'Zinman B, et al. Empagliflozin, Cardiovascular Outcomes, and Mortality in Type 2 Diabetes. N Engl J Med 2015;373:2117'), // 26378978
  flow: R('10.1056/NEJMoa2403347', 'Perkovic V, et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes. N Engl J Med 2024;391:109'), // 38785209
  ata16: R('10.1089/thy.2016.0229', 'Ross DS, et al. 2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis. Thyroid 2016;26:1343'), // 27521067
  ata14: R('10.1089/thy.2014.0028', 'Jonklaas J, et al. Guidelines for the treatment of hypothyroidism: prepared by the american thyroid association task force on thyroid hormone replacement. Thyroid 2014;24:1670'), // 25266247
  bornstein: R('10.1210/jc.2015-1710', 'Bornstein SR, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab 2016;101:364'), // 26760044
  fleseriu: R('10.1016/S2213-8587(21)00235-7', 'Fleseriu M, et al. Consensus on diagnosis and management of Cushing\'s disease: a guideline update. Lancet Diabetes Endocrinol 2021;9:847'), // 34687601
  eastell: R('10.1210/jc.2019-00221', 'Eastell R, et al. Pharmacological Management of Osteoporosis in Postmenopausal Women: An Endocrine Society* Clinical Practice Guideline. J Clin Endocrinol Metab 2019;104:1595'), // 30907953
  freedom: R('10.1056/NEJMoa0809493', 'Cummings SR, et al. Denosumab for prevention of fractures in postmenopausal women with osteoporosis. N Engl J Med 2009;361:756'), // 19671655
  arch: R('10.1056/NEJMoa1708322', 'Saag KG, et al. Romosozumab or Alendronate for Fracture Prevention in Women with Osteoporosis. N Engl J Med 2017;377:1417'), // 28892457
  neer: R('10.1056/NEJM200105103441904', 'Neer RM, et al. Effect of parathyroid hormone (1-34) on fractures and bone mineral density in postmenopausal women with osteoporosis. N Engl J Med 2001;344:1434'), // 11346808
  horizon: R('10.1056/NEJMoa067312', 'Black DM, et al. Once-yearly zoledronic acid for treatment of postmenopausal osteoporosis. N Engl J Med 2007;356:1809'), // 17476007
  ada25: R('10.2337/dc25-S009', 'American Diabetes Association Professional Practice Committee. 9. Pharmacologic Approaches to Glycemic Treatment: Standards of Care in Diabetes-2025. Diabetes Care 2025;48:S181'), // 39651989
  idsamrsa: R('10.1093/cid/ciq146', 'Liu C, et al. Clinical practice guidelines by the infectious diseases society of america for the treatment of methicillin-resistant Staphylococcus aureus infections in adults and children. Clin Infect Dis 2011;52:e18'), // 21208910
  pappas: R('10.1093/cid/civ933', 'Pappas PG, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis 2016;62:e1'), // 26679628
  patterson: R('10.1093/cid/ciw326', 'Patterson TF, et al. Practice Guidelines for the Diagnosis and Management of Aspergillosis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis 2016;63:e1'), // 27365388
  gandhi: R('10.1001/jama.2022.22246', 'Gandhi RT, et al. Antiretroviral Drugs for Treatment and Prevention of HIV Infection in Adults: 2022 Recommendations of the International Antiviral Society-USA Panel. JAMA 2023;329:63'), // 36454551
  uyeki: R('10.1093/cid/ciy866', 'Uyeki TM, et al. Clinical Practice Guidelines by the Infectious Diseases Society of America: 2018 Update on Diagnosis, Treatment, Chemoprophylaxis, and Institutional Outbreak Management of Seasonal Influenzaa. Clin Infect Dis 2019;68:e1'), // 30566567
  merino: R('10.1001/jama.2018.12163', 'Harris PNA, et al. Effect of Piperacillin-Tazobactam vs Meropenem on 30-Day Mortality for Patients With E coli or Klebsiella pneumoniae Bloodstream Infection and Ceftriaxone Resistance: A Randomized Clinical Trial. JAMA 2018;320:984'), // 30208454
  oralsurv: R('10.1056/NEJMoa2109927', 'Ytterberg SR, et al. Cardiovascular and Cancer Risk with Tofacitinib in Rheumatoid Arthritis. N Engl J Med 2022;386:316'), // 35081280
  cares: R('10.1056/NEJMoa1710895', 'White WB, et al. Cardiovascular Safety of Febuxostat or Allopurinol in Patients with Gout. N Engl J Med 2018;378:1200'), // 29527974
  eularra: R('10.1136/ard-2022-223356', 'Smolen JS, et al. EULAR recommendations for the management of rheumatoid arthritis with synthetic and biological disease-modifying antirheumatic drugs: 2022 update. Ann Rheum Dis 2023;82:3'), // 36357155
  cdcopioid: R('10.15585/mmwr.rr7103a1', 'Dowell D, et al. CDC Clinical Practice Guideline for Prescribing Opioids for Pain - United States, 2022. MMWR Recomm Rep 2022;71:1'), // 36327391
  reus: R('10.1176/appi.ajp.2017.1750101', 'Reus VI, et al. The American Psychiatric Association Practice Guideline for the Pharmacological Treatment of Patients With Alcohol Use Disorder. Am J Psychiatry 2018;175:86'), // 29301420
  jonas: R('10.1001/jama.2014.3628', 'Jonas DE, et al. Pharmacotherapy for adults with alcohol use disorders in outpatient settings: a systematic review and meta-analysis. JAMA 2014;311:1889'), // 24825644
  padis: R('10.1097/CCM.0000000000003299', 'Devlin JW, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU. Crit Care Med 2018;46:e825'), // 30113379
  mends2: R('10.1056/NEJMoa2024922', 'Hughes CG, et al. Dexmedetomidine or Propofol for Sedation in Mechanically Ventilated Adults with Sepsis. N Engl J Med 2021;384:1424'), // 33528922
  acrra: R('10.1002/acr.24596', 'Fraenkel L, et al. 2021 American College of Rheumatology Guideline for the Treatment of Rheumatoid Arthritis. Arthritis Care Res (Hoboken) 2021;73:924'), // 34101387
  asamaws: R('10.1097/ADM.0000000000000668', 'The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. J Addict Med 2020;14:1'), // 32511109
  acrgout: R('10.1002/acr.24180', 'FitzGerald JD, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res (Hoboken) 2020;72:744'), // 32391934
  irae: R('10.1200/JCO.21.01440', 'Schneider BJ, et al. Management of Immune-Related Adverse Events in Patients Treated With Immune Checkpoint Inhibitor Therapy: ASCO Guideline Update. J Clin Oncol 2021;39:4073'), // 34724392
  antiemesis: R('10.1200/JCO.20.01296', 'Hesketh PJ, et al. Antiemetics: ASCO Guideline Update. J Clin Oncol 2020;38:2782'), // 32658626
  gcsf: R('10.1200/JCO.2015.62.3488', 'Smith TJ, et al. Recommendations for the Use of WBC Growth Factors: American Society of Clinical Oncology Clinical Practice Guideline Update. J Clin Oncol 2015;33:3199'), // 26169616
  tls: R('10.1200/JCO.2007.15.0177', 'Coiffier B, et al. Guidelines for the management of pediatric and adult tumor lysis syndrome: an evidence-based review. J Clin Oncol 2008;26:2767'), // 18509186
  hcm: R('10.1210/clinem/dgac621', 'El-Hajj Fuleihan G, et al. Treatment of Hypercalcemia of Malignancy in Adults: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab 2023;108:507'), // 36545746
  kn024: R('10.1056/NEJMoa1606774', 'Reck M, et al. Pembrolizumab versus Chemotherapy for PD-L1-Positive Non-Small-Cell Lung Cancer. N Engl J Med 2016;375:1823'), // 27718847
  ssc21: R('10.1097/CCM.0000000000005337', 'Evans L, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med 2021;49:e1063'), // 34605781
  soap2: R('10.1056/NEJMoa0907118', 'De Backer D, et al. Comparison of dopamine and norepinephrine in the treatment of shock. N Engl J Med 2010;362:779'), // 20200382
  vasst: R('10.1056/NEJMoa067373', 'Russell JA, et al. Vasopressin versus norepinephrine infusion in patients with septic shock. N Engl J Med 2008;358:877'), // 18305265
  athos3: R('10.1056/NEJMoa1704154', 'Khanna A, et al. Angiotensin II for the Treatment of Vasodilatory Shock. N Engl J Med 2017;377:419'), // 28528561
  sedcom: R('10.1001/jama.2009.56', 'Riker RR, et al. Dexmedetomidine vs midazolam for sedation of critically ill patients: a randomized trial. JAMA 2009;301:489'), // 19188334
  wao20: R('10.1016/j.waojou.2020.100472', 'Cardona V, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J 2020;13:100472'), // 33204386
  anaph23: R('10.1016/j.anai.2023.09.015', 'Golden DBK, et al. Anaphylaxis: A 2023 practice parameter update. Ann Allergy Asthma Immunol 2024;132:124'), // 38108678
  haeg: R('10.1111/all.15214', 'Maurer M, et al. The international WAO/EAACI guideline for the management of hereditary angioedema-The 2021 revision and update. Allergy 2022;77:1961'), // 35006617
  fast3: R('10.1016/j.anai.2011.08.015', 'Lumry WR, et al. Randomized placebo-controlled trial of the bradykinin B₂ receptor antagonist icatibant for the treatment of acute attacks of hereditary angioedema: the FAST-3 trial. Ann Allergy Asthma Immunol 2011;107:529'), // 22123383
  help: R('10.1001/jama.2018.16773', 'Banerji A, et al. Effect of Lanadelumab Compared With Placebo on Prevention of Hereditary Angioedema Attacks: A Randomized Clinical Trial. JAMA 2018;320:2108'), // 30480729
  idnt: R('10.1056/NEJMoa011303', 'Lewis EJ, et al. Renoprotective effect of the angiotensin-receptor antagonist irbesartan in patients with nephropathy due to type 2 diabetes. N Engl J Med 2001;345:851'), // 11565517
  hyvet: R('10.1056/NEJMoa0801369', 'Beckett NS, et al. Treatment of hypertension in patients 80 years of age or older. N Engl J Med 2008;358:1887'), // 18378519
  hope: R('10.1056/NEJM200001203420301', 'Heart Outcomes Prevention Evaluation Study Investigators. Effects of an angiotensin-converting-enzyme inhibitor, ramipril, on cardiovascular events in high-risk patients. N Engl J Med 2000;342:145'), // 10639539
  ephesus: R('10.1056/NEJMoa030207', 'Pitt B, et al. Eplerenone, a selective aldosterone blocker, in patients with left ventricular dysfunction after myocardial infarction. N Engl J Med 2003;348:1309'), // 12668699
  emphasis: R('10.1056/NEJMoa1009492', 'Zannad F, et al. Eplerenone in patients with systolic heart failure and mild symptoms. N Engl J Med 2011;364:11'), // 21073363
  deliver: R('10.1056/NEJMoa2206286', 'Solomon SD, et al. Dapagliflozin in Heart Failure with Mildly Reduced or Preserved Ejection Fraction. N Engl J Med 2022;387:1089'), // 36027570
  charm: R('10.1016/s0140-6736(03)14282-1', 'Pfeffer MA, et al. Effects of candesartan on mortality and morbidity in patients with chronic heart failure: the CHARM-Overall programme. Lancet 2003;362:759'), // 13678868
  clot: R('10.1056/NEJMoa025313', 'Lee AY, et al. Low-molecular-weight heparin versus a coumarin for the prevention of recurrent venous thromboembolism in patients with cancer. N Engl J Med 2003;349:146'), // 12853587
  surpasscvot: R('10.1056/NEJMoa2505928', 'Nicholls SJ, et al. Cardiovascular Outcomes with Tirzepatide versus Dulaglutide in Type 2 Diabetes. N Engl J Med 2025;393:2409'), // 41406444
  // GI pharmacology (ported from the GI Quick Reference sources; each DOI resolved to PubMed on 2026-12-12)
  acgcd: R('10.14309/ajg.0000000000003465', "Lichtenstein GR, et al. ACG clinical guideline: management of Crohn's disease in adults. Am J Gastroenterol 2025;120:1225"), // 40701562
  acguc: R('10.14309/ajg.0000000000003463', 'Rubin DT, et al. ACG clinical guideline update: ulcerative colitis in adults. Am J Gastroenterol 2025;120:1187'), // 40701556
  sonic: R('10.1056/NEJMoa0904492', "Colombel JF, et al. Infliximab, azathioprine, or combination therapy for Crohn's disease (SONIC). N Engl J Med 2010;362:1383"), // 20393175
  sequence: R('10.1056/NEJMoa2314585', "Peyrin-Biroulet L, et al. Risankizumab versus ustekinumab for moderate-to-severe Crohn's disease (SEQUENCE). N Engl J Med 2024;391:213"), // 39018531
  baveno7: R('10.1016/j.jhep.2021.12.022', 'de Franchis R, et al. Baveno VII: renewing consensus in portal hypertension. J Hepatol 2022;76:959'), // 35120736
  aasldasc: R('10.1002/hep.31884', 'Biggins SW, et al. Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: 2021 AASLD practice guidance. Hepatology 2021;74:1014'), // 33942342
  aasldhe: R('10.1002/hep.27210', 'Vilstrup H, et al. Hepatic encephalopathy in chronic liver disease: 2014 AASLD/EASL practice guideline. Hepatology 2014;60:715'), // 25042402
  bassrifax: R('10.1056/NEJMoa0907893', 'Bass NM, et al. Rifaximin treatment in hepatic encephalopathy. N Engl J Med 2010;362:1071'), // 20335583
  cic23: R('10.1053/j.gastro.2023.03.214', 'Chang L, et al. AGA–ACG clinical practice guideline: pharmacological management of chronic idiopathic constipation. Gastroenterology 2023;164:1086'), // 37211380
  acgibs: R('10.14309/ajg.0000000000001036', 'Lacy BE, et al. ACG clinical guideline: management of irritable bowel syndrome. Am J Gastroenterol 2021;116:17'), // 33315591
  acghp: R('10.14309/ajg.0000000000002968', 'Chey WD, et al. ACG clinical guideline: treatment of Helicobacter pylori infection. Am J Gastroenterol 2024;119:1730'), // 39626064
  acgcdi: R('10.14309/ajg.0000000000001278', 'Kelly CR, et al. ACG clinical guidelines: prevention, diagnosis, and treatment of Clostridioides difficile infections. Am J Gastroenterol 2021;116:1124'), // 34003176
  eoedupi: R('10.1056/NEJMoa2205982', 'Dellon ES, et al. Dupilumab in adults and adolescents with eosinophilic esophagitis. N Engl J Med 2022;387:2317'), // 36546624
  confirm: R('10.1056/NEJMoa2008290', 'Wong F, et al. Terlipressin plus albumin for the treatment of type 1 hepatorenal syndrome (CONFIRM). N Engl J Med 2021;384:818'), // 33657294
  seladelpar: R('10.1056/NEJMoa2312100', 'Hirschfield GM, et al. A phase 3 trial of seladelpar in primary biliary cholangitis (RESPONSE). N Engl J Med 2024;390:783'), // 38381664
  maestro: R('10.1056/NEJMoa2309000', 'Harrison SA, et al. A phase 3, randomized, controlled trial of resmetirom in NASH with liver fibrosis (MAESTRO-NASH). N Engl J Med 2024;390:497'), // 38324483
  pbc26: R('10.1053/j.gastro.2026.08.025', 'Levy C, et al. AGA/AASLD clinical practice guideline on management of primary biliary cholangitis. Gastroenterology 2026;171:817'), // 42914292
  rely: R('10.1056/NEJMoa0905561', 'Connolly SJ, et al. Dabigatran versus warfarin in patients with atrial fibrillation (RE-LY). N Engl J Med 2009;361:1139'), // 19717844
  rocket: R('10.1056/NEJMoa1009638', 'Patel MR, et al. Rivaroxaban versus warfarin in nonvalvular atrial fibrillation (ROCKET AF). N Engl J Med 2011;365:883'), // 21830957
  aristotle: R('10.1056/NEJMoa1107039', 'Granger CB, et al. Apixaban versus warfarin in patients with atrial fibrillation (ARISTOTLE). N Engl J Med 2011;365:981'), // 21870978
  click: R('10.1056/NEJMoa2110730', 'Agarwal R, et al. Chlorthalidone for hypertension in advanced chronic kidney disease (CLICK). N Engl J Med 2021;385:2507'), // 34739197
  transform: R('10.1001/jama.2022.23924', 'Mentz RJ, et al. Effect of torsemide vs furosemide after discharge on all-cause mortality in patients hospitalized with heart failure (TRANSFORM-HF). JAMA 2023;329:214'), // 36648467
  engage: R('10.1056/NEJMoa1310907', 'Giugliano RP, et al. Edoxaban versus warfarin in patients with atrial fibrillation (ENGAGE AF-TIMI 48). N Engl J Med 2013;369:2093') // 24251359
};
export const TEXTS = {
  gina: 'Global Initiative for Asthma (GINA). <i>Global Strategy for Asthma Management and Prevention</i> (annual report, ginasthma.org).',
  gold: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD). <i>Global Strategy for the Diagnosis, Management, and Prevention of COPD</i> (annual report, goldcopd.org).',
  pottie: 'Pottie K, et al. Deprescribing benzodiazepine receptor agonists: evidence-based clinical practice guideline. Can Fam Physician 2018;64:339 (PMID 29760253; no DOI listed in PubMed).',
  farrell: 'Farrell B, et al. Deprescribing proton pump inhibitors: evidence-based clinical practice guideline. Can Fam Physician 2017;63:354 (PMID 28500192; no DOI listed in PubMed).',
  bjerre: 'Bjerre LM, et al. Deprescribing antipsychotics for behavioural and psychological symptoms of dementia and insomnia: evidence-based clinical practice guideline. Can Fam Physician 2018;64:17 (PMID 29358245; no DOI listed in PubMed).',
  label: 'US prescribing information (FDA labels) for individual drugs: renal dose limits and boxed warnings.'
};

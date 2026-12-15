// Nephrology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  kdigo24: R('10.1016/j.kint.2023.10.018', 'KDIGO 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int 2024;105(4S):S117'), // 38490803
  kellum: R('10.1038/s41572-021-00284-z', 'Kellum JA, et al. Acute kidney injury. Nat Rev Dis Primers 2021;7:52'), // 34267223
  kdigogn: R('10.1016/j.kint.2021.05.021', 'KDIGO 2021 clinical practice guideline for the management of glomerular diseases. Kidney Int 2021;100(4S):S1'), // 34556256
  lok: R('10.1053/j.ajkd.2019.12.001', 'Lok CE, et al. KDOQI clinical practice guideline for vascular access: 2019 update. Am J Kidney Dis 2020;75(4 Suppl 2):S1'), // 32778223
  mbd: R('10.1016/j.kisu.2017.04.001', 'KDIGO 2017 clinical practice guideline update for CKD–mineral and bone disorder (CKD-MBD). Kidney Int Suppl 2017;7:1'), // 30675420
  crabtree: R('10.3747/pdi.2018.00232', 'Crabtree JH, et al. Creating and maintaining optimal peritoneal dialysis access in the adult patient: 2019 update. Perit Dial Int 2019;39:414'), // 31028108
  chadban: R('10.1097/TP.0000000000003136', 'Chadban SJ, et al. KDIGO clinical practice guideline on the evaluation and management of candidates for kidney transplantation. Transplantation 2020;104(4S1):S11'), // 32301874
  adrogue: R('10.1056/NEJM200005253422107', 'Adrogué HJ, Madias NE. Hyponatremia. N Engl J Med 2000;342:1581'), // 10824078
  palmer: R('10.2215/CJN.08580813', 'Palmer BF. Regulation of potassium homeostasis. Clin J Am Soc Nephrol 2015;10:1050'), // 24721891
  spasovski: R('10.1530/EJE-13-1020', 'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1'), // 24569125
  dapa: R('10.1056/NEJMoa2024816', 'Heerspink HJL, et al. Dapagliflozin in patients with chronic kidney disease (DAPA-CKD). N Engl J Med 2020;383:1436'), // 32970396
  kdigoAki: R('10.1186/cc11455', 'Lameire N, Kellum JA; KDIGO AKI Guideline Work Group. Contrast-induced acute kidney injury and renal support for acute kidney injury: a KDIGO summary (Part 2). Crit Care 2013;17:205'), // 23394215
  tandukar: R('10.1016/j.chest.2018.09.004', 'Tandukar S, Palevsky PM. Continuous renal replacement therapy: who, when, why, and how. Chest 2019;155:626'), // 30266628
  atn: R('10.1056/NEJMoa0802639', 'VA/NIH Acute Renal Failure Trial Network (Palevsky PM, et al). Intensity of renal support in critically ill patients with acute kidney injury. N Engl J Med 2008;359:7'), // 18492867
  renalTrial: R('10.1056/NEJMoa0902413', 'RENAL Replacement Therapy Study Investigators (Bellomo R, et al). Intensity of continuous renal-replacement therapy in critically ill patients. N Engl J Med 2009;361:1627'), // 19846848
  rich: R('10.1001/jama.2020.18618', 'Zarbock A, et al. Effect of regional citrate anticoagulation vs systemic heparin anticoagulation during continuous kidney replacement therapy (RICH). JAMA 2020;324:1629'), // 33095849
  convince: R('10.1056/NEJMoa2304820', 'Blankestijn PJ, et al. Effect of hemodiafiltration or hemodialysis on mortality in kidney failure (CONVINCE). N Engl J Med 2023;389:700'), // 37326323
  ispd: R('10.1177/08968608221080586', 'Li PKT, et al. ISPD peritonitis guideline recommendations: 2022 update on prevention and treatment. Perit Dial Int 2022;42:110'), // 35264029
  credence: R('10.1056/NEJMoa1811744', 'Perkovic V, et al. Canagliflozin and renal outcomes in type 2 diabetes and nephropathy (CREDENCE). N Engl J Med 2019;380:2295') // 30990260
};
export const TEXTS = {
  brenner: "<i>Brenner &amp; Rector's The Kidney</i>.",
  rose: 'Rose BD, Post TW. <i>Clinical Physiology of Acid-Base and Electrolyte Disorders</i>.',
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.',
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.',
  campbell: '<i>Campbell-Walsh-Wein Urology</i>.'
};

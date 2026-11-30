// Nephrology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  kdigo24: R('10.1016/j.kint.2023.10.018', 'KDIGO 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int 2024;105(4S):S117'), // 38490803
  lok: R('10.1053/j.ajkd.2019.12.001', 'Lok CE, et al. KDOQI clinical practice guideline for vascular access: 2019 update. Am J Kidney Dis 2020;75(4 Suppl 2):S1'), // 32778223
  mbd: R('10.1016/j.kisu.2017.04.001', 'KDIGO 2017 clinical practice guideline update for CKD–mineral and bone disorder (CKD-MBD). Kidney Int Suppl 2017;7:1'), // 30675420
  crabtree: R('10.3747/pdi.2018.00232', 'Crabtree JH, et al. Creating and maintaining optimal peritoneal dialysis access in the adult patient: 2019 update. Perit Dial Int 2019;39:414'), // 31028108
  chadban: R('10.1097/TP.0000000000003136', 'Chadban SJ, et al. KDIGO clinical practice guideline on the evaluation and management of candidates for kidney transplantation. Transplantation 2020;104(4S1):S11'), // 32301874
  adrogue: R('10.1056/NEJM200005253422107', 'Adrogué HJ, Madias NE. Hyponatremia. N Engl J Med 2000;342:1581'), // 10824078
  palmer: R('10.2215/CJN.08580813', 'Palmer BF. Regulation of potassium homeostasis. Clin J Am Soc Nephrol 2015;10:1050'), // 24721891
  spasovski: R('10.1530/EJE-13-1020', 'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1'), // 24569125
  dapa: R('10.1056/NEJMoa2024816', 'Heerspink HJL, et al. Dapagliflozin in patients with chronic kidney disease (DAPA-CKD). N Engl J Med 2020;383:1436'), // 32970396
  credence: R('10.1056/NEJMoa1811744', 'Perkovic V, et al. Canagliflozin and renal outcomes in type 2 diabetes and nephropathy (CREDENCE). N Engl J Med 2019;380:2295') // 30990260
};
export const TEXTS = {
  brenner: "<i>Brenner &amp; Rector's The Kidney</i>.",
  rose: 'Rose BD, Post TW. <i>Clinical Physiology of Acid-Base and Electrolyte Disorders</i>.',
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.',
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.',
  campbell: '<i>Campbell-Walsh-Wein Urology</i>.'
};

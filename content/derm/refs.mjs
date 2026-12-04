// Dermatology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-04.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  scorten: R('10.1046/j.1523-1747.2000.00061.x', 'Bastuji-Garin S, et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. J Invest Dermatol 2000;115:149'), // 10951229
  kardaun: R('10.1111/j.1365-2133.2006.07704.x', 'Kardaun SH, et al. Variability in the clinical pattern of cutaneous side-effects of drugs with systemic symptoms: does a DRESS syndrome really exist? Br J Dermatol 2007;156:609'), // 17300272
  murrell: R('10.1016/j.jaad.2018.02.021', 'Murrell DF, et al. Diagnosis and management of pemphigus: recommendations of an international panel of experts. J Am Acad Dermatol 2020;82:575'), // 29438767
  gurtner: R('10.1038/nature07039', 'Gurtner GC, et al. Wound repair and regeneration. Nature 2008;453:314'), // 18480812
  isbi: R('10.1016/j.burns.2016.05.013', 'ISBI Practice Guidelines Committee. ISBI practice guidelines for burn care. Burns 2016;42:953'), // 27542292
  edsberg: R('10.1097/WON.0000000000000281', 'Edsberg LE, et al. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs 2016;43:585'), // 27749790
  stevens: R('10.1093/cid/ciu444', 'Stevens DL, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the IDSA. Clin Infect Dis 2014;59:e10'), // 24973422
  wong: R('10.1200/JCO.2017.75.7724', 'Wong SL, et al. Sentinel lymph node biopsy and management of regional lymph nodes in melanoma: ASCO and SSO clinical practice guideline update. J Clin Oncol 2018;36:399'), // 29232171
  mohs: R('10.1016/j.jaad.2012.06.009', 'Ad Hoc Task Force (Connolly SM, et al.). AAD/ACMS/ASDSA/ASMS 2012 appropriate use criteria for Mohs micrographic surgery. J Am Acad Dermatol 2012;67:531') // 22959232
};
export const TEXTS = {
  bolognia: 'Bolognia JL, Schaffer JV, Cerroni L (eds). <i>Dermatology</i>.',
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.'
};

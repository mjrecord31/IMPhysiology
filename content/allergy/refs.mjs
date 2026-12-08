// Allergy and immunology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  shaker: R('10.1016/j.jaci.2020.01.017', 'Shaker MS, et al. Anaphylaxis: a 2020 practice parameter update, systematic review, and GRADE analysis. J Allergy Clin Immunol 2020;145:1082'), // 32001253
  khan: R('10.1016/j.jaci.2022.08.028', 'Khan DA, et al. Drug allergy: a 2022 practice parameter update. J Allergy Clin Immunol 2022;150:1333'), // 36122788
  blumenthal: R('10.1016/S0140-6736(18)32218-9', 'Blumenthal KG, Peter JG, Trubiano JA, Phillips EJ. Antibiotic allergy. Lancet 2019;393:183'), // 30558872
  busse: R('10.1056/NEJMra1808012', 'Busse PJ, Christiansen SC. Hereditary angioedema. N Engl J Med 2020;382:1136'), // 32187470
  trubiano: R('10.1001/jamainternmed.2020.0403', 'Trubiano JA, et al. Development and validation of a penicillin allergy clinical decision rule (PEN-FAST). JAMA Intern Med 2020;180:745') // 32176248
};

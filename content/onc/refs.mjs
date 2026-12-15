// Oncologic emergency references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
import { REF as HEME } from '../heme/refs.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  cairo: HEME.cairo,
  howard: R('10.1056/NEJMra0904569', 'Howard SC, Jones DP, Pui CH. The tumor lysis syndrome. N Engl J Med 2011;364:1844'), // 21561350
  patchell: R('10.1016/S0140-6736(05)66954-1', 'Patchell RA, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet 2005;366:643'), // 16112300
  lawton: R('10.1200/JCO.2018.78.1211', 'Lawton AJ, et al. Assessment and management of patients with metastatic spinal cord compression: a multidisciplinary review. J Clin Oncol 2019;37:61'), // 30395488
  wilson: R('10.1056/NEJMcp067190', 'Wilson LD, Detterbeck FC, Yahalom J. Superior vena cava syndrome with malignant causes. N Engl J Med 2007;356:1862'), // 17476012
  freifeld: R('10.1093/cid/cir073', 'Freifeld AG, et al. Clinical practice guideline for the use of antimicrobial agents in neutropenic patients with cancer: 2010 update by the IDSA. Clin Infect Dis 2011;52:e56'), // 21258094
  taplitz: R('10.1200/JCO.2017.77.6211', 'Taplitz RA, et al. Outpatient management of fever and neutropenia in adults treated for malignancy: ASCO/IDSA guideline update. J Clin Oncol 2018;36:1443'), // 29461916
  klastersky: R('10.1200/JCO.2000.18.16.3038', 'Klastersky J, et al. The MASCC risk index: a multinational scoring system for identifying low-risk febrile neutropenic cancer patients. J Clin Oncol 2000;18:3038'), // 10944139
  schneider: R('10.1200/JCO.21.01440', 'Schneider BJ, et al. Management of immune-related adverse events in patients treated with immune checkpoint inhibitor therapy: ASCO guideline update. J Clin Oncol 2021;39:4073'), // 34724392
  postow: R('10.1056/NEJMra1703481', 'Postow MA, Sidlow R, Hellmann MD. Immune-related adverse events associated with immune checkpoint blockade. N Engl J Med 2018;378:158'), // 29320654
  leedw: R('10.1016/j.bbmt.2018.12.758', 'Lee DW, et al. ASTCT consensus grading for cytokine release syndrome and neurologic toxicity associated with immune effector cells. Biol Blood Marrow Transplant 2019;25:625'), // 30592986
  stewart: R('10.1056/NEJMcp042806', 'Stewart AF. Hypercalcemia associated with cancer. N Engl J Med 2005;352:373') // 15673803
};

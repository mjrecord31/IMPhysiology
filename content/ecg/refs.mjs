// ECG references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
import { REF as PHARM } from '../pharm/refs.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  drew: PHARM.drew,
  kligfield: R('10.1161/CIRCULATIONAHA.106.180200', 'Kligfield P, et al. Recommendations for the standardization and interpretation of the electrocardiogram, part I: the electrocardiogram and its technology (AHA/ACCF/HRS). Circulation 2007;115:1306'), // 17322457
  surawicz: R('10.1161/CIRCULATIONAHA.108.191095', 'Surawicz B, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part III: intraventricular conduction disturbances. Circulation 2009;119:e235'), // 19228822
  rautaharju: R('10.1161/CIRCULATIONAHA.108.191096', 'Rautaharju PM, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part IV: the ST segment, T and U waves, and the QT interval. Circulation 2009;119:e241'), // 19228821
  hancock: R('10.1161/CIRCULATIONAHA.108.191097', 'Hancock EW, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part V: ECG changes associated with cardiac chamber hypertrophy. Circulation 2009;119:e251'), // 19228820
  wagner: R('10.1161/CIRCULATIONAHA.108.191098', 'Wagner GS, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part VI: acute ischemia/infarction. Circulation 2009;119:e262'), // 19228819
  thygesen: R('10.1161/CIR.0000000000000617', 'Thygesen K, et al. Fourth universal definition of myocardial infarction (2018). Circulation 2018;138:e618'), // 30571511
  joglar: R('10.1161/CIR.0000000000001193', 'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation. Circulation 2024;149:e1'), // 38033089
  page: R('10.1161/CIR.0000000000000311', 'Page RL, et al. 2015 ACC/AHA/HRS guideline for the management of adult patients with supraventricular tachycardia. Circulation 2016;133:e506'), // 26399663
  antz: R('10.1016/j.hrthm.2016.05.024', 'Antzelevitch C, et al. J-wave syndromes expert consensus conference report: emerging concepts and gaps in knowledge. Heart Rhythm 2016;13:e295') // 27423412
};

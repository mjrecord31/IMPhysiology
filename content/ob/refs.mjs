// Obstetric references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-10.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  pph: R('10.1097/AOG.0000000000002351', 'Committee on Practice Bulletins–Obstetrics. Practice Bulletin No. 183: Postpartum hemorrhage. Obstet Gynecol 2017;130:e168'), // 28937571
  preeclampsia: R('10.1097/AOG.0000000000003891', 'Gestational hypertension and preeclampsia: ACOG Practice Bulletin No. 222. Obstet Gynecol 2020;135:e237'), // 32443079
  ectopic: R('10.1097/AOG.0000000000002560', 'ACOG Practice Bulletin No. 193: Tubal ectopic pregnancy. Obstet Gynecol 2018;131:e91'), // 29470343
  accreta: R('10.1097/AOG.0000000000002983', 'American College of Obstetricians and Gynecologists; Society for Maternal-Fetal Medicine. Obstetric Care Consensus No. 7: Placenta accreta spectrum. Obstet Gynecol 2018;132:e259'), // 30461695
  jeejeebhoy: R('10.1161/CIR.0000000000000300', 'Jeejeebhoy FM, et al. Cardiac arrest in pregnancy: a scientific statement from the American Heart Association. Circulation 2015;132:1747') // 26443610
};
export const TEXTS = { williams: '<i>Williams Obstetrics</i>.' };

// Breast and vascular surgery references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-10.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  wanhainen: R('10.1016/j.ejvs.2018.09.020', 'Wanhainen A, et al. European Society for Vascular Surgery (ESVS) 2019 clinical practice guidelines on the management of abdominal aorto-iliac artery aneurysms. Eur J Vasc Endovasc Surg 2019;57:8'), // 30528142
  chaikof: R('10.1016/j.jvs.2017.10.044', 'Chaikof EL, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg 2018;67:2'), // 29268916
  conte: R('10.1016/j.jvs.2019.02.016', 'Conte MS, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg 2019;69:3S'), // 31159978
  gerhard: R('10.1161/CIR.0000000000000471', 'Gerhard-Herman MD, et al. 2016 AHA/ACC guideline on the management of patients with lower extremity peripheral artery disease. Circulation 2017;135:e726'), // 27840333
  gloviczki: R('10.1016/j.jvs.2011.01.079', 'Gloviczki P, et al. The care of patients with varicose veins and associated chronic venous diseases: clinical practice guidelines of the SVS and the AVF. J Vasc Surg 2011;53:2S'), // 21536172
  ferguson: R('10.1200/JCO.2015.61.5948', 'Ferguson CM, et al. Impact of ipsilateral blood draws, injections, blood pressure measurements, and air travel on the risk of lymphedema for patients treated for breast cancer. J Clin Oncol 2016;34:691'), // 26644530
  mcgrath: R('10.1111/j.1365-2044.2012.07217.x', 'McGrath BA, et al. Multidisciplinary guidelines for the management of tracheostomy and laryngectomy airway emergencies. Anaesthesia 2012;67:1025'), // 22731935
  orloff: R('10.1089/thy.2017.0309', 'Orloff LA, et al. American Thyroid Association statement on postoperative hypoparathyroidism: diagnosis, prevention, and management in adults. Thyroid 2018;28:830'), // 29848235
  kreinerStenosis: R('10.1016/j.spinee.2012.11.059', 'Kreiner DS, et al. An evidence-based clinical guideline for the diagnosis and treatment of degenerative lumbar spinal stenosis (update). Spine J 2013;13:734'), // 23830297
  kreinerDisc: R('10.1016/j.spinee.2013.08.003', 'Kreiner DS, et al. An evidence-based clinical guideline for the diagnosis and treatment of lumbar disc herniation with radiculopathy. Spine J 2014;14:180'), // 24239490
  patchell: R('10.1016/S0140-6736(05)66954-1', 'Patchell RA, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet 2005;366:643'), // 16112300
  lyman: R('10.1200/JCO.2016.71.0947', 'Lyman GH, et al. Sentinel lymph node biopsy for patients with early-stage breast cancer: ASCO clinical practice guideline update. J Clin Oncol 2017;35:561') // 27937089
};
export const TEXTS = {
  sabiston: '<i>Sabiston Textbook of Surgery</i>.',
  rutherford: "<i>Rutherford's Vascular Surgery and Endovascular Therapy</i>."
};

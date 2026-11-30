// Endocrinology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  ross: R('10.1089/thy.2016.0229', 'Ross DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid 2016;26:1343'), // 27521067
  haugen: R('10.1089/thy.2015.0020', 'Haugen BR, et al. 2015 American Thyroid Association management guidelines for adult patients with thyroid nodules and differentiated thyroid cancer. Thyroid 2016;26:1'), // 26462967
  umpierrez: R('10.2337/dci24-0032', 'Umpierrez GE, et al. Hyperglycemic crises in adults with diabetes: a consensus report (ADA/EASD/JBDS/AACE/DTS). Diabetes Care 2024;47:1257'), // 39052901
  bilezikian: R('10.1002/jbmr.4677', 'Bilezikian JP, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res 2022;37:2293'), // 36245251
  wilhelm: R('10.1001/jamasurg.2016.2310', 'Wilhelm SM, et al. The American Association of Endocrine Surgeons guidelines for definitive management of primary hyperparathyroidism. JAMA Surg 2016;151:959'), // 27532368
  bornstein: R('10.1210/jc.2015-1710', 'Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2016;101:364'), // 26760044
  lenders: R('10.1210/jc.2014-1498', 'Lenders JWM, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2014;99:1915'), // 24893135
  nieman: R('10.1210/jc.2008-0125', 'Nieman LK, et al. The diagnosis of Cushing\'s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2008;93:1526'), // 18334580
  fleseriu: R('10.1210/jc.2016-2118', 'Fleseriu M, et al. Hormonal replacement in hypopituitarism in adults: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2016;101:3888'), // 27736313
  funder: R('10.1210/jc.2015-4061', 'Funder JW, et al. The management of primary aldosteronism: case detection, diagnosis, and treatment: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2016;101:1889'), // 26934393
  melmed: R('10.1210/jc.2010-1692', 'Melmed S, et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab 2011;96:273') // 21296991
};
export const TEXTS = {
  williams: '<i>Williams Textbook of Endocrinology</i>.',
  greenspan: "<i>Greenspan's Basic and Clinical Endocrinology</i>.",
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.',
  rose: 'Rose BD, Post TW. <i>Clinical Physiology of Acid-Base and Electrolyte Disorders</i>.'
};

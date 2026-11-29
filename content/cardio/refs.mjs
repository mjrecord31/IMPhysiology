// Cardiology references. Every DOI here was resolved to its PubMed record (PMID noted) on 2026-11-29.
// Full titles are quoted only where confirmed from the PubMed record; otherwise the guideline is named descriptively.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  otto: R('10.1161/CIR.0000000000000923', 'Otto CM, et al. 2020 ACC/AHA guideline for the management of patients with valvular heart disease. Circulation 2021;143:e72'), // PMID 33332150
  heid: R('10.1161/CIR.0000000000001063', 'Heidenreich PA, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure. Circulation 2022;145:e895'), // 35363499
  kusu: R('10.1161/CIR.0000000000000628', 'Kusumoto FM, et al. 2018 ACC/AHA/HRS guideline on bradycardia and cardiac conduction delay. Circulation 2019;140:e382'), // 30586772
  humbert: R('10.1093/eurheartj/ehac237', 'Humbert M, et al. 2022 ESC/ERS guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J 2022;43:3618'), // 36017548
  vincent: R('10.1056/NEJMra1208943', 'Vincent JL, De Backer D. Circulatory shock (review). N Engl J Med 2013;369:1726'), // 24171518
  naidu: R('10.1016/j.jacc.2022.01.018', 'Naidu SS, et al. SCAI SHOCK stage classification expert consensus update. J Am Coll Cardiol 2022;79:933'), // 35115207
  baran: R('10.1002/ccd.28329', 'Baran DA, et al. SCAI clinical expert consensus statement on the classification of cardiogenic shock. Catheter Cardiovasc Interv 2019;94:29'), // 31104355
  monnet: R('10.1186/s13054-014-0708-5', 'Monnet X, Teboul JL. Passive leg raising and fluid responsiveness (review). Crit Care 2015;19:18'), // 25658678
  fincke: R('10.1016/j.jacc.2004.03.060', 'Fincke R, et al. Cardiac power is the strongest hemodynamic correlate of mortality in cardiogenic shock: a report from the SHOCK trial registry. J Am Coll Cardiol 2004;44:340'), // 15261929
  wilson: R('10.1161/CIR.0000000000000969', 'Wilson WR, et al. Prevention of viridans group streptococcal infective endocarditis: a scientific statement from the American Heart Association. Circulation 2021;143:e963'), // 33853363
  issel: R('10.1161/CIR.0000000000001106', 'Isselbacher EM, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease. Circulation 2022;146:e334'), // 36322642
  stout: R('10.1161/CIR.0000000000000603', 'Stout KK, et al. 2018 AHA/ACC guideline for the management of adults with congenital heart disease. Circulation 2019;139:e698'), // 30586767
  chung: R('10.1016/j.hrthm.2023.03.1538', 'Chung MK, et al. 2023 HRS/APHRS/LAHRS guideline on cardiac physiologic pacing for the avoidance and mitigation of heart failure. Heart Rhythm 2023;20:e17'), // 37283271
  glikson: R('10.1093/eurheartj/ehab364', 'Glikson M, et al. 2021 ESC guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J 2021;42:3427'), // 34455430
  saeed: R('10.1016/j.healun.2022.12.004', 'Saeed D, et al. 2023 ISHLT guidelines for mechanical circulatory support. J Heart Lung Transplant 2023;42:e1'), // 37245143
  indik: R('10.1016/j.hrthm.2017.04.025', 'Indik JH, et al. 2017 HRS expert consensus statement on MRI and radiation exposure in patients with cardiovascular implantable electronic devices. Heart Rhythm 2017;14:e97'), // 28502708
  mehra: R('10.1001/jama.2023.23204', 'Mehra MR, et al. Aspirin and hemocompatibility events with a left ventricular assist device in advanced heart failure: the ARIES-HM3 randomized clinical trial. JAMA 2023;330:2171') // 37950897
};
export const TEXTS = {
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.',
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.',
  braun: "<i>Braunwald's Heart Disease: A Textbook of Cardiovascular Medicine</i>.",
  klab: 'Klabunde RE, <i>Cardiovascular Physiology Concepts</i>.'
};

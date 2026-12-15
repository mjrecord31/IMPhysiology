// Pulmonary & critical care references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-29.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  stan: R('10.1183/13993003.01499-2021', 'Stanojevic S, et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests. Eur Respir J 2022;60:2101499'), // 34949706
  graham: R('10.1183/13993003.00016-2016', 'Graham BL, et al. 2017 ERS/ATS standards for single-breath carbon monoxide uptake in the lung. Eur Respir J 2017;49:1600016'), // 28049168
  rusch: R('10.1097/JTO.0b013e3181a0d82e', 'Rusch VW, et al. The IASLC lung cancer staging project: a proposal for a new international lymph node map. J Thorac Oncol 2009;4:568'), // 19357537
  roberts: R('10.1136/thorax-2022-219784', 'Roberts ME, et al. British Thoracic Society guideline for pleural disease. Thorax 2023;78(Suppl 3):s1'), // 37433578
  ardsnet: R('10.1056/NEJM200005043421801', 'Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med 2000;342:1301'), // 10793162
  amato: R('10.1056/NEJMsa1410639', 'Amato MBP, et al. Driving pressure and survival in the acute respiratory distress syndrome. N Engl J Med 2015;372:747'), // 25693014
  matthay: R('10.1164/rccm.202303-0558WS', 'Matthay MA, et al. A new global definition of acute respiratory distress syndrome. Am J Respir Crit Care Med 2024;209:37'), // 37487152
  escpe: R('10.1093/eurheartj/ehz405', 'Konstantinides SV, et al. 2019 ESC guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J 2020;41:543'), // 31504429
  proseva: R('10.1056/NEJMoa1214103', 'Guérin C, et al. Prone positioning in severe acute respiratory distress syndrome (PROSEVA). N Engl J Med 2013;368:2159'), // 23688302
  light: R('10.7326/0003-4819-77-4-507', 'Light RW, et al. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med 1972;77:507'), // 4642731
  eolia: R('10.1056/NEJMoa1800385', 'Combes A, et al. ECMO for severe acute respiratory distress syndrome (EOLIA). N Engl J Med 2018;378:1965'), // 29791822
  liberate: R('10.1164/rccm.201803-0590OC', 'Criner GJ, et al. Endobronchial valves in heterogeneous emphysema (LIBERATE). Am J Respir Crit Care Med 2018;198:1151'), // 29787288
  nett: R('10.1056/NEJMoa030287', 'National Emphysema Treatment Trial Research Group. Lung-volume-reduction surgery vs medical therapy for severe emphysema. N Engl J Med 2003;348:2059'), // 12759479
  ample: R('10.1001/jama.2017.17426', 'Thomas R, et al. Indwelling pleural catheter vs talc pleurodesis for malignant effusion (AMPLE). JAMA 2017;318:1903'), // 29164255
  michard: R('10.1164/ajrccm.162.1.9903035', 'Michard F, et al. Relation between respiratory changes in arterial pulse pressure and fluid responsiveness in septic patients with acute circulatory failure. Am J Respir Crit Care Med 2000;162:134') // 10903232
};
export const TEXTS = {
  west: "West JB, Luks AM. <i>West's Respiratory Physiology: The Essentials</i>.",
  westp: "West JB. <i>West's Pulmonary Pathophysiology: The Essentials</i>.",
  nunn: "Lumb AB. <i>Nunn's Applied Respiratory Physiology</i>.",
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.',
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.'
};

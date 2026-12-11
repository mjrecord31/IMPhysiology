// Critical care references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
import { REF as CARDIO } from '../cardio/refs.mjs';
import { REF as PULM } from '../pulm/refs.mjs';
import { REF as ID } from '../id/refs.mjs';
import { REF as PHARM } from '../pharm/refs.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  saeed: CARDIO.saeed, eolia: PULM.eolia,
  iabp2: R('10.1056/NEJMoa1208410', 'Thiele H, et al. Intraaortic balloon support for myocardial infarction with cardiogenic shock (IABP-SHOCK II). N Engl J Med 2012;367:1287'), // 22920912
  danger: R('10.1056/NEJMoa2312572', 'Møller JE, et al. Microaxial flow pump or standard care in infarct-related cardiogenic shock (DanGer Shock). N Engl J Med 2024;390:1382'), // 38587239
  eclsShock: R('10.1056/NEJMoa2307227', 'Thiele H, et al. Extracorporeal life support in infarct-related cardiogenic shock (ECLS-SHOCK). N Engl J Med 2023;389:1286'), // 37634145
  cesar: R('10.1016/S0140-6736(09)61069-2', 'Peek GJ, et al. Efficacy and economic assessment of conventional ventilatory support versus ECMO for severe adult respiratory failure (CESAR). Lancet 2009;374:1351'), // 19762075
  momentum: R('10.1056/NEJMoa1900486', 'Mehra MR, et al. A fully magnetically levitated left ventricular assist device: final report (MOMENTUM 3). N Engl J Med 2019;380:1618'), // 30883052
  esteban: R('10.1056/NEJM199502093320601', 'Esteban A, et al. A comparison of four methods of weaning patients from mechanical ventilation. N Engl J Med 1995;332:345'), // 7823995
  brochard: R('10.1056/NEJM199509283331301', 'Brochard L, et al. Noninvasive ventilation for acute exacerbations of chronic obstructive pulmonary disease. N Engl J Med 1995;333:817'), // 7651472
  rochwerg: R('10.1183/13993003.02426-2016', 'Rochwerg B, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J 2017;50:1602426'), // 28860265
  florali: R('10.1056/NEJMoa1503326', 'Frat JP, et al. High-flow oxygen through nasal cannula in acute hypoxemic respiratory failure (FLORALI). N Engl J Med 2015;372:2185'), // 25981908
  vincent: CARDIO.vincent, monnet: CARDIO.monnet, naidu: CARDIO.naidu,
  ardsnet: PULM.ardsnet, amato: PULM.amato, singer: ID.singer, evans: PHARM.evans,
  soap2: R('10.1056/NEJMoa0907118', 'De Backer D, et al. Comparison of dopamine and norepinephrine in the treatment of shock (SOAP II). N Engl J Med 2010;362:779'), // 20200382
  vasst: R('10.1056/NEJMoa067373', 'Russell JA, et al. Vasopressin versus norepinephrine infusion in patients with septic shock (VASST). N Engl J Med 2008;358:877'), // 18305265
  athos: R('10.1056/NEJMoa1704154', 'Khanna A, et al. Angiotensin II for the treatment of vasodilatory shock (ATHOS-3). N Engl J Med 2017;377:419'), // 28528561
  vandiepen: R('10.1161/CIR.0000000000000525', 'van Diepen S, et al. Contemporary management of cardiogenic shock: a scientific statement from the American Heart Association. Circulation 2017;136:e232'), // 28923988
  thille: R('10.1007/s00134-006-0301-8', 'Thille AW, et al. Patient–ventilator asynchrony during assisted mechanical ventilation. Intensive Care Med 2006;32:1515'), // 16896854
  andromeda: R('10.1001/jama.2019.0071', 'Hernández G, et al. Effect of a resuscitation strategy targeting peripheral perfusion status vs serum lactate levels on 28-day mortality among patients with septic shock: the ANDROMEDA-SHOCK randomized clinical trial. JAMA 2019;321:654') // 30772908
};
export const TEXTS = {
  marino: 'Marino PL. <i>Marino’s The ICU Book</i>.',
  tobin: 'Tobin MJ (ed). <i>Principles and Practice of Mechanical Ventilation</i>.'
};

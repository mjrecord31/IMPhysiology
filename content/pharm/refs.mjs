// Pharmacology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  heid: R('10.1161/CIR.0000000000001063', 'Heidenreich PA, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure. Circulation 2022;145:e895'), // 35363499
  whelton: R('10.1161/HYP.0000000000000065', 'Whelton PK, et al. 2017 ACC/AHA guideline for the prevention, detection, evaluation, and management of high blood pressure in adults. Hypertension 2018;71:e13'), // 29133356
  joglar: R('10.1161/CIR.0000000000001193', 'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation. Circulation 2024;149:e1'), // 38033089
  ada: R('10.2337/dc25-S009', 'American Diabetes Association Professional Practice Committee. 9. Pharmacologic approaches to glycemic treatment: Standards of Care in Diabetes—2025. Diabetes Care 2025;48(Suppl 1):S181'), // 39651989
  grundy: R('10.1161/CIR.0000000000000625', 'Grundy SM, et al. 2018 AHA/ACC guideline on the management of blood cholesterol. Circulation 2019;139:e1082'), // 30586774
  beers: R('10.1111/jgs.18372', 'American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc 2023;71:2052'), // 37139824
  tomaselli: R('10.1016/j.jacc.2020.04.053', 'Tomaselli GF, et al. 2020 ACC expert consensus decision pathway on management of bleeding in patients on oral anticoagulants. J Am Coll Cardiol 2020;76:594'), // 32680646
  ellison: R('10.1056/NEJMra1703100', 'Ellison DH, Felker GM. Diuretic treatment in heart failure. N Engl J Med 2017;377:1964'), // 29141174
  perazella: R('10.2215/CJN.11290821', 'Perazella MA, Rosner MH. Drug-induced acute kidney injury. Clin J Am Soc Nephrol 2022;17:1220'), // 35273009
  drew: R('10.1161/CIRCULATIONAHA.109.192704', 'Drew BJ, et al. Prevention of torsade de pointes in hospital settings: AHA/ACCF scientific statement. Circulation 2010;121:1047'), // 20142454
  liu: R('10.1186/1710-1492-9-30', 'Liu D, et al. A practical guide to the monitoring and management of the complications of systemic corticosteroid therapy. Allergy Asthma Clin Immunol 2013;9:30'), // 23947590
  dowell: R('10.15585/mmwr.rr7103a1', 'Dowell D, et al. CDC clinical practice guideline for prescribing opioids for pain — United States, 2022. MMWR Recomm Rep 2022;71(3):1'), // 36327391
  kdigo24: R('10.1016/j.kint.2023.10.018', 'KDIGO 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int 2024;105(4S):S117'), // 38490803
  evans: R('10.1097/CCM.0000000000005337', 'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063') // 34605781
};
export const TEXTS = {
  gina: 'Global Initiative for Asthma (GINA). <i>Global Strategy for Asthma Management and Prevention</i> (annual report, ginasthma.org).',
  gold: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD). <i>Global Strategy for the Diagnosis, Management, and Prevention of COPD</i> (annual report, goldcopd.org).',
  label: 'US prescribing information (FDA labels) for individual drugs: renal dose limits and boxed warnings.'
};

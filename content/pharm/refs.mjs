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
  evans: R('10.1097/CCM.0000000000005337', 'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063'), // 34605781
  // pharmacology atlas (checked against PubMed 2026-12-12; PMID after each)
  jones25: R('10.1161/CIR.0000000000001356', 'Jones DW, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults. Circulation 2025;152:e114'), // 40811497
  allhat: R('10.1001/jama.288.23.2981', 'ALLHAT Officers and Coordinators. Major outcomes in high-risk hypertensive patients randomized to ACE inhibitor or calcium channel blocker vs diuretic (ALLHAT). JAMA 2002;288:2981'), // 12479763
  sprint: R('10.1056/NEJMoa1511939', 'SPRINT Research Group. A randomized trial of intensive versus standard blood-pressure control. N Engl J Med 2015;373:2103'), // 26551272
  paradigm: R('10.1056/NEJMoa1409077', 'McMurray JJV, et al. Angiotensin–neprilysin inhibition versus enalapril in heart failure (PARADIGM-HF). N Engl J Med 2014;371:993'), // 25176015
  dapahf: R('10.1056/NEJMoa1911303', 'McMurray JJV, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction (DAPA-HF). N Engl J Med 2019;381:1995'), // 31535829
  emperor: R('10.1056/NEJMoa2022190', 'Packer M, et al. Cardiovascular and renal outcomes with empagliflozin in heart failure (EMPEROR-Reduced). N Engl J Med 2020;383:1413'), // 32865377
  rales: R('10.1056/NEJM199909023411001', 'Pitt B, et al. The effect of spironolactone on morbidity and mortality in patients with severe heart failure (RALES). N Engl J Med 1999;341:709'), // 10471456
  aheft: R('10.1056/NEJMoa042934', 'Taylor AL, et al. Combination of isosorbide dinitrate and hydralazine in blacks with heart failure (A-HeFT). N Engl J Med 2004;351:2049'), // 15533851
  shift: R('10.1016/S0140-6736(10)61198-1', 'Swedberg K, et al. Ivabradine and outcomes in chronic heart failure (SHIFT). Lancet 2010;376:875'), // 20801500
  victoria: R('10.1056/NEJMoa1915928', 'Armstrong PW, et al. Vericiguat in patients with heart failure and reduced ejection fraction (VICTORIA). N Engl J Med 2020;382:1883'), // 32222134
  dig: R('10.1056/NEJM199702203360801', 'Digitalis Investigation Group. The effect of digoxin on mortality and morbidity in patients with heart failure. N Engl J Med 1997;336:525'), // 9036306
  dose: R('10.1056/NEJMoa1005419', 'Felker GM, et al. Diuretic strategies in patients with acute decompensated heart failure (DOSE). N Engl J Med 2011;364:797'), // 21366472
  advor: R('10.1056/NEJMoa2203094', 'Mullens W, et al. Acetazolamide in acute decompensated heart failure with volume overload (ADVOR). N Engl J Med 2022;387:1185'), // 36027559
  clorotic: R('10.1093/eurheartj/ehac689', 'Trullàs JC, et al. Combining loop with thiazide diuretics for decompensated heart failure: the CLOROTIC trial. Eur Heart J 2023;44:411'), // 36423214
  stevens: R('10.1016/j.chest.2021.07.055', 'Stevens SM, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest 2021;160:e545'), // 34352278
  rely: R('10.1056/NEJMoa0905561', 'Connolly SJ, et al. Dabigatran versus warfarin in patients with atrial fibrillation (RE-LY). N Engl J Med 2009;361:1139'), // 19717844
  rocket: R('10.1056/NEJMoa1009638', 'Patel MR, et al. Rivaroxaban versus warfarin in nonvalvular atrial fibrillation (ROCKET AF). N Engl J Med 2011;365:883'), // 21830957
  aristotle: R('10.1056/NEJMoa1107039', 'Granger CB, et al. Apixaban versus warfarin in patients with atrial fibrillation (ARISTOTLE). N Engl J Med 2011;365:981'), // 21870978
  click: R('10.1056/NEJMoa2110730', 'Agarwal R, et al. Chlorthalidone for hypertension in advanced chronic kidney disease (CLICK). N Engl J Med 2021;385:2507'), // 34739197
  transform: R('10.1001/jama.2022.23924', 'Mentz RJ, et al. Effect of torsemide vs furosemide after discharge on all-cause mortality in patients hospitalized with heart failure (TRANSFORM-HF). JAMA 2023;329:214'), // 36648467
  engage: R('10.1056/NEJMoa1310907', 'Giugliano RP, et al. Edoxaban versus warfarin in patients with atrial fibrillation (ENGAGE AF-TIMI 48). N Engl J Med 2013;369:2093') // 24251359
};
export const TEXTS = {
  gina: 'Global Initiative for Asthma (GINA). <i>Global Strategy for Asthma Management and Prevention</i> (annual report, ginasthma.org).',
  gold: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD). <i>Global Strategy for the Diagnosis, Management, and Prevention of COPD</i> (annual report, goldcopd.org).',
  label: 'US prescribing information (FDA labels) for individual drugs: renal dose limits and boxed warnings.'
};

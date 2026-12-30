// Geriatrics references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  inouye14: R('10.1016/S0140-6736(13)60688-1', 'Inouye SK, Westendorp RG, Saczynski JS. Delirium in elderly people. Lancet 2014;383:911'), // 23992774
  cam: R('10.7326/0003-4819-113-12-941', 'Inouye SK, et al. Clarifying confusion: the Confusion Assessment Method. Ann Intern Med 1990;113:941'), // 2240918
  marcantonio: R('10.1056/NEJMcp1605501', 'Marcantonio ER. Delirium in hospitalized older adults. N Engl J Med 2017;377:1456'), // 29020579
  beers: R('10.1111/jgs.18372', 'American Geriatrics Society 2023 Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc 2023;71:2052'), // 37139824
  fried: R('10.1093/gerona/56.3.m146', 'Fried LP, et al. Frailty in older adults: evidence for a phenotype. J Gerontol A Biol Sci Med Sci 2001;56:M146'), // 11253156
  tinetti: R('10.1001/jama.2009.2024', 'Tinetti ME, Kumar C. The patient who falls: "It\'s always a trade-off". JAMA 2010;303:258'), // 20085954
  lukacz: R('10.1001/jama.2017.12137', 'Lukacz ES, et al. Urinary incontinence in women: a review. JAMA 2017;318:1592'), // 29067433
  grayach: R('10.1001/jamainternmed.2014.7663', 'Gray SL, et al. Cumulative use of strong anticholinergics and incident dementia: a prospective cohort study. JAMA Intern Med 2015;175:401'), // 25621434
  espen: R('10.1016/j.clnu.2018.05.024', 'Volkert D, et al. ESPEN guideline on clinical nutrition and hydration in geriatrics. Clin Nutr 2019;38:10'), // 30005900
  ewgsop2: R('10.1093/ageing/afy169', 'Cruz-Jentoft AJ, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing 2019;48:16'), // 30312372
  agstube: R('10.1111/jgs.12924', 'American Geriatrics Society Ethics Committee and Clinical Practice and Models of Care Committee. American Geriatrics Society feeding tubes in advanced dementia position statement. J Am Geriatr Soc 2014;62:1590'), // 25039796
  refeed: R('10.1002/ncp.10474', 'da Silva JSV, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract 2020;35:178'), // 32115791
  livingston: R('10.1016/S0140-6736(24)01296-0', 'Livingston G, et al. Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. Lancet 2024;404:572'), // 39096926
  appelbaum: R('10.1056/NEJMcp074045', 'Appelbaum PS. Assessment of patients\' competence to consent to treatment. N Engl J Med 2007;357:1834'), // 17978292
  mohanty: R('10.1016/j.jamcollsurg.2015.12.026', 'Mohanty S, et al. Optimal perioperative management of the geriatric patient: a best practices guideline from the American College of Surgeons NSQIP and the American Geriatrics Society. J Am Coll Surg 2016;222:930'), // 27049783
  agsdel: R('10.1111/jgs.13281', 'American Geriatrics Society Expert Panel on Postoperative Delirium in Older Adults. American Geriatrics Society abstracted clinical practice guideline for postoperative delirium in older adults. J Am Geriatr Soc 2015;63:142'), // 25495432
  covinsky: R('10.1001/jama.2011.1556', 'Covinsky KE, Pierluissi E, Johnston CB. Hospitalization-associated disability. JAMA 2011;306:1782'), // 22028354
  edsberg: R('10.1097/WON.0000000000000281', 'Edsberg LE, et al. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs 2016;43:585'), // 27749790
  bateni: R('10.1016/j.apmr.2004.04.023', 'Bateni H, Maki BE. Assistive devices for balance and mobility: benefits, demands, and adverse consequences. Arch Phys Med Rehabil 2005;86:134'), // 15641004
  wgfalls: R('10.1093/ageing/afac205', 'Montero-Odasso M, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing 2022;51:afac205'), // 36178003
  fast: 'Reisberg B. Functional assessment staging (FAST). Psychopharmacol Bull 1988;24:653 (PMID 3249767; no DOI in PubMed)',
  minicog: R('10.1002/1099-1166(200011)15:11<1021::aid-gps234>3.0.co;2-6', 'Borson S, et al. The Mini-Cog: a cognitive "vital signs" measure for dementia screening in multi-lingual elderly. Int J Geriatr Psychiatry 2000;15:1021'), // 11113982
  minicog2: R('10.1046/j.1532-5415.2003.51465.x', 'Borson S, et al. The Mini-Cog as a screen for dementia: validation in a population-based sample. J Am Geriatr Soc 2003;51:1451'), // 14511167
  ad8: R('10.1212/01.wnl.0000172958.95282.2a', 'Galvin JE, et al. The AD8: a brief informant interview to detect dementia. Neurology 2005;65:559'), // 16116116
  fourat: R('10.1093/ageing/afu021', 'Bellelli G, et al. Validation of the 4AT, a new instrument for rapid delirium screening: a study in 234 hospitalised older people. Age Ageing 2014;43:496'), // 24590568
  phq2: R('10.1097/01.MLR.0000093487.78664.3C', 'Kroenke K, Spitzer RL, Williams JBW. The Patient Health Questionnaire-2: validity of a two-item depression screener. Med Care 2003;41:1284'), // 14583691
  katz: R('10.1001/jama.1963.03060120024016', 'Katz S, et al. Studies of illness in the aged. The index of ADL: a standardized measure of biological and psychosocial function. JAMA 1963;185:914'), // 14044222
  lawton: 'Lawton MP, Brody EM. Assessment of older people: self-maintaining and instrumental activities of daily living. Gerontologist 1969;9:179 (PMID 5349366; no DOI in PubMed)',
  cfs: R('10.1503/cmaj.050051', 'Rockwood K, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ 2005;173:489'), // 16129869
  cfs2: R('10.5770/cgj.23.463', 'Rockwood K, Theou O. Using the Clinical Frailty Scale in allocating scarce health care resources. Can Geriatr J 2020;23:210'), // 32904824
  tug: R('10.1111/j.1532-5415.1991.tb01616.x', 'Podsiadlo D, Richardson S. The timed "Up & Go": a test of basic functional mobility for frail elderly persons. J Am Geriatr Soc 1991;39:142'), // 1991946
  ohayon: R('10.1093/sleep/27.7.1255', 'Ohayon MM, Carskadon MA, Guilleminault C, Vitiello MV. Meta-analysis of quantitative sleep parameters from childhood to old age in healthy individuals. Sleep 2004;27:1255'), // 15586779
  qaseem: R('10.7326/M15-2175', 'Qaseem A, et al. Management of chronic insomnia disorder in adults: a clinical practice guideline from the American College of Physicians. Ann Intern Med 2016;165:125'), // 27136449
  sateia: R('10.5664/jcsm.6470', 'Sateia MJ, et al. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med 2017;13:307'), // 27998379
  edinger: R('10.5664/jcsm.8986', 'Edinger JD, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med 2021;17:255'), // 33164742
  chung: R('10.1097/ALN.0b013e31816d83e4', 'Chung F, et al. STOP questionnaire: a tool to screen patients for obstructive sleep apnea. Anesthesiology 2008;108:812'), // 18431116
  rls25: R('10.5664/jcsm.11390', 'Winkelman JW, et al. Treatment of restless legs syndrome and periodic limb movement disorder: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med 2025;21:137'), // 39324694
  stopp3: R('10.1007/s41999-023-00777-y', 'O\'Mahony D, et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med 2023;14:625') // 37256475
};
// PubMed lists no DOI for these; cited by PMID.
export const NODOI = {
  pottie: 'Pottie K, et al. Deprescribing benzodiazepine receptor agonists: evidence-based clinical practice guideline. Can Fam Physician 2018;64:339 (PMID 29760253).',
  farrell: 'Farrell B, et al. Deprescribing proton pump inhibitors: evidence-based clinical practice guideline. Can Fam Physician 2017;63:354 (PMID 28500192).',
  bradley: 'Bradley SM, Hernandez CR. Geriatric assistive devices. Am Fam Physician 2011;84:405 (PMID 21842786).',
  vanhook: 'Van Hook FW, Demonbreun D, Weiss BD. Ambulatory devices for chronic gait disorders in the elderly. Am Fam Physician 2003;67:1717 (PMID 12725450).',
  bjerre: 'Bjerre LM, et al. Deprescribing antipsychotics for behavioural and psychological symptoms of dementia and insomnia: evidence-based clinical practice guideline. Can Fam Physician 2018;64:17 (PMID 29358245).'
};

// Geriatrics references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  inouye14: R('10.1016/S0140-6736(13)60688-1', 'Inouye SK, Westendorp RG, Saczynski JS. Delirium in elderly people. Lancet 2014;383:911'), // 23992774
  cam: R('10.7326/0003-4819-113-12-941', 'Inouye SK, et al. Clarifying confusion: the Confusion Assessment Method. Ann Intern Med 1990;113:941'), // 2240918
  marcantonio: R('10.1056/NEJMcp1605501', 'Marcantonio ER. Delirium in hospitalized older adults. N Engl J Med 2017;377:1456'), // 29020579
  beers: R('10.1111/jgs.18372', 'American Geriatrics Society 2023 Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc 2023;71:2052'), // 37139824
  fried: R('10.1093/gerona/56.3.m146', 'Fried LP, et al. Frailty in older adults: evidence for a phenotype. J Gerontol A Biol Sci Med Sci 2001;56:M146'), // 11253156
  tinetti: R('10.1001/jama.2009.2024', 'Tinetti ME, Kumar C. The patient who falls: "It\'s always a trade-off". JAMA 2010;303:258') // 20085954
};

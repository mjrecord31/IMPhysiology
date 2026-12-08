// Toxicology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
const PM = (id, t) => `<a href="https://pubmed.ncbi.nlm.nih.gov/${id}/" rel="noopener" target="_blank">${t}</a>`;
export const REF = {
  dart: R('10.1001/jamanetworkopen.2023.27739', 'Dart RC, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open 2023;6:e2327739'), // 37552484
  rumack: PM('1134886', 'Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics 1975;55:871 (PMID 1134886; PubMed lists no DOI)'),
  boyer: R('10.1056/NEJMra041867', 'Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med 2005;352:1112'), // 15784664
  bruccoleri: R('10.1007/s13181-015-0483-y', 'Bruccoleri RE, Burns MM. A literature review of the use of sodium bicarbonate for the treatment of QRS widening. J Med Toxicol 2016;12:121'), // 26159649
  boyer12: R('10.1056/NEJMra1202561', 'Boyer EW. Management of opioid analgesic overdose. N Engl J Med 2012;367:146') // 22784117
};
export const TEXTS = { goldfrank: 'Nelson LS, et al (eds). <i>Goldfrank’s Toxicologic Emergencies</i>.' };

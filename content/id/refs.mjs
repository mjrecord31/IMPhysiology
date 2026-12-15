// Infectious disease references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  singer: R('10.1001/jama.2016.0287', 'Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA 2016;315:801'), // 26903338
  evans: R('10.1097/CCM.0000000000005337', 'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063'), // 34605781
  baddour: R('10.1161/CIR.0000000000000296', 'Baddour LM, et al. Infective endocarditis in adults: diagnosis, antimicrobial therapy, and management of complications. Circulation 2015;132:1435'), // 26373316
  kusumoto: R('10.1016/j.hrthm.2017.09.001', 'Kusumoto FM, et al. 2017 HRS expert consensus statement on cardiovascular implantable electronic device lead management and extraction. Heart Rhythm 2017;14:e503'), // 28919379
  nahid: R('10.1093/cid/ciw376', 'Nahid P, et al. Official ATS/CDC/IDSA clinical practice guidelines: treatment of drug-susceptible tuberculosis. Clin Infect Dis 2016;63:e147'), // 27516382
  sterling: R('10.15585/mmwr.rr6901a1', 'Sterling TR, et al. Guidelines for the treatment of latent tuberculosis infection: recommendations from the NTCA and CDC, 2020. MMWR Recomm Rep 2020;69(1):1'), // 32053584
  dorman: R('10.1056/NEJMoa2033400', 'Dorman SE, et al. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis. N Engl J Med 2021;384:1705'), // 33951360
  osmon: R('10.1093/cid/cis803', 'Osmon DR, et al. Diagnosis and management of prosthetic joint infection: IDSA clinical practice guidelines. Clin Infect Dis 2013;56:e1'), // 23223583
  berbari: R('10.1093/cid/civ482', 'Berbari EF, et al. 2015 IDSA clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis 2015;61:e26'), // 26229122
  darouiche: R('10.1056/NEJMra055111', 'Darouiche RO. Spinal epidural abscess. N Engl J Med 2006;355:2012') // 17093252
};
export const TEXTS = {
  janeway: "<i>Janeway's Immunobiology</i>.",
  mandell: '<i>Mandell, Douglas, and Bennett\'s Principles and Practice of Infectious Diseases</i>.',
  dhhs: '<a href="https://clinicalinfo.hiv.gov/en/guidelines" rel="noopener" target="_blank">DHHS Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents with HIV (living document, clinicalinfo.hiv.gov)</a>.'
};

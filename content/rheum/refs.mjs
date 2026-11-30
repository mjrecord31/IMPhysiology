// Rheumatology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  fitzgerald: R('10.1002/acr.24180', 'FitzGerald JD, et al. 2020 American College of Rheumatology guideline for the management of gout. Arthritis Care Res 2020;72:744'), // 32391934
  parvizi: R('10.1016/j.arth.2018.02.078', 'Parvizi J, et al. The 2018 definition of periprosthetic hip and knee infection: an evidence-based and validated criteria. J Arthroplasty 2018;33:1309'), // 29551303
  humphrey: R('10.1002/art.42646', 'Humphrey MB, et al. 2022 American College of Rheumatology guideline for the prevention and treatment of glucocorticoid-induced osteoporosis. Arthritis Rheumatol 2023;75:2088'), // 37845798
  jennette: R('10.1002/art.37715', 'Jennette JC, et al. 2012 revised International Chapel Hill Consensus Conference nomenclature of vasculitides. Arthritis Rheum 2013;65:1'), // 23045170
  margaretten: R('10.1001/jama.297.13.1478', 'Margaretten ME, et al. Does this adult patient have septic arthritis? JAMA 2007;297:1478') // 17405973
};
export const TEXTS = {
  kelley: "<i>Kelley &amp; Firestein's Textbook of Rheumatology</i>.",
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.'
};

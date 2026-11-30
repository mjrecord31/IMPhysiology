// Lines, tubes, drains and devices references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  godoy1: R('10.2214/AJR.10.7226', 'Godoy MCB, et al. Chest radiography in the ICU: Part 1, evaluation of airway, enteric, and pleural tubes. AJR Am J Roentgenol 2012;198:563'), // 22357994
  godoy2: R('10.2214/AJR.11.8124', 'Godoy MCB, et al. Chest radiography in the ICU: Part 2, evaluation of cardiovascular lines and other devices. AJR Am J Roentgenol 2012;198:572'), // 22357995
  asa: R('10.1097/ALN.0000000000002864', 'Practice guidelines for central venous access 2020: an updated report by the American Society of Anesthesiologists Task Force on Central Venous Access. Anesthesiology 2020;132:8'), // 31821240
  aspen: R('10.1177/0148607116673053', 'Boullata JI, et al. ASPEN safe practices for enteral nutrition therapy. JPEN J Parenter Enteral Nutr 2017;41:15') // 27815525
};

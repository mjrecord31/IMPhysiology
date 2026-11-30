// Hematology references. DOIs resolved to PubMed records (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
const PM = (pmid, t) => `<a href="https://pubmed.ncbi.nlm.nih.gov/${pmid}/" rel="noopener" target="_blank">${t}</a>`;
export const REF = {
  hoffman: PM('11434702', 'Hoffman M, Monroe DM 3rd. A cell-based model of hemostasis. Thromb Haemost 2001;85:958 (PMID 11434702; PubMed lists no DOI)'),
  ganz: R('10.1152/physrev.00008.2013', 'Ganz T. Systemic iron homeostasis. Physiol Rev 2013;93:1721'), // 24137020
  cairo: R('10.1111/j.1365-2141.2004.05094.x', 'Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol 2004;127:3'), // 15384972
  brodsky: R('10.1182/blood-2014-02-522128', 'Brodsky RA. Paroxysmal nocturnal hemoglobinuria. Blood 2014;124:2804'), // 25237200
  ortel: R('10.1182/bloodadvances.2020001830', 'Ortel TL, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of DVT and PE. Blood Adv 2020;4:4693'), // 33007077
  zheng: R('10.1111/jth.15006', 'Zheng XL, et al. ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. J Thromb Haemost 2020;18:2486'), // 32914582
  cuker: R('10.1182/bloodadvances.2018024489', 'Cuker A, et al. American Society of Hematology 2018 guidelines for management of VTE: heparin-induced thrombocytopenia. Blood Adv 2018;2:3360'), // 30482768
  kaufman: R('10.1016/j.jvir.2020.06.014', 'Kaufman JA, et al. Society of Interventional Radiology clinical practice guideline for inferior vena cava filters in the treatment of patients with venous thromboembolic disease. J Vasc Interv Radiol 2020;31:1529') // 32919823
};
export const TEXTS = {
  hoffmanHem: '<i>Hoffman Hematology: Basic Principles and Practice</i>.',
  williamsHem: '<i>Williams Hematology</i>.',
  boron: 'Boron &amp; Boulpaep, <i>Medical Physiology</i>.'
};

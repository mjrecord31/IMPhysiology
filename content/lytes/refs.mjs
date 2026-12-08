// Electrolyte and acid–base references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-12-08.
import { doi } from '../../build/author/html.mjs';
import { REF as RENAL } from '../renal/refs.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  adrogue: RENAL.adrogue, spasovski: RENAL.spasovski,
  verbalis: R('10.1016/j.amjmed.2013.07.006', 'Verbalis JG, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med 2013;126(10 Suppl 1):S1'), // 24074529
  hypernat: R('10.1056/NEJM200005183422006', 'Adrogué HJ, Madias NE. Hypernatremia. N Engl J Med 2000;342:1493'), // 10816188
  kraut: R('10.2215/CJN.03020906', 'Kraut JA, Madias NE. Serum anion gap: its uses and limitations in clinical medicine. Clin J Am Soc Nephrol 2007;2:162'), // 17699401
  berend: R('10.1056/NEJMra1003327', 'Berend K, de Vries APJ, Gans ROB. Physiological approach to assessment of acid–base disturbances. N Engl J Med 2014;371:1434'), // 25295502
  hillier: R('10.1016/s0002-9343(99)00055-8', 'Hillier TA, Abbott RD, Barrett EJ. Hyponatremia: evaluating the correction factor for hyperglycemia. Am J Med 1999;106:399'), // 10225241
  rastegar: R('10.1681/ASN.2006121408', 'Rastegar A. Use of the ΔAG/ΔHCO₃⁻ ratio in the diagnosis of mixed acid–base disorders. J Am Soc Nephrol 2007;18:2429') // 17656477
};

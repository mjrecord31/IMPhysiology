// Assembles renal/physiology.html. Run: node content/renal/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
import * as E from './phys-e.mjs';
const sections = [D.intro(), A.gfr(), A.nephron(), A.cc(), B.na(), B.k(), B.ab(), C.ca(), C.dial(), E.aki(), E.glom(), D.must(), D.sources(), B.calcScript()];
writeOut('renal/physiology.html', page({
  spec: 'renal', kind: 'physiology', title: 'Renal Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., anion gap, ADH)',
  topicId: 'topic-phys', topicTitle: 'Renal, electrolyte & acid–base physiology',
  topicSum: 'GFR to dialysis: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Nephrology', h1: 'Renal Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first renal physiology: GFR and autoregulation, nephron segments and diuretics, the countercurrent system and ADH, sodium and water, potassium, acid–base and the RTAs, calcium–phosphate and CKD-MBD, dialysis transport, acute kidney injury and glomerular disease. Interactive figures with drug and disorder overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['10 topics', 'Interactive figures', 'Anion gap calculator', 'Quizzes &amp; cases'] },
  sections
}));

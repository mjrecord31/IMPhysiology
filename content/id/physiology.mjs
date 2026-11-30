// Assembles id/physiology.html. Run: node content/id/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
const sections = [D.intro(), A.immunity(), A.complement(), A.hyper(), B.abx(), B.sepsis(), C.hiv(), C.fever(), D.must(), D.sources()];
writeOut('id/physiology.html', page({
  spec: 'id', kind: 'physiology', title: 'Infectious Disease Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., MRSA, sepsis)',
  topicId: 'topic-phys', topicTitle: 'Infectious disease and immunology physiology',
  topicSum: 'Host defense to fever: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Infectious disease &amp; immunology', h1: 'Infectious Disease Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first infectious disease and immunology: host defense and immune defects, complement, hypersensitivity and drug allergy, antimicrobial targets and resistance, sepsis, the HIV life cycle and antiretroviral targets, and fever. Interactive figures with defect, drug and complication overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['7 topics', 'Interactive figures', 'Resistance overlays', 'Quizzes &amp; cases'] },
  sections
}));

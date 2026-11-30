// Assembles endo/physiology.html. Run: node content/endo/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
const sections = [D.intro(), A.hp(), A.thyroid(), A.adrenal(), B.catechol(), B.insulin(), B.dka(), C.calcium(), C.water(), D.must(), D.sources(), B.calcScript()];
writeOut('endo/physiology.html', page({
  spec: 'endo', kind: 'physiology', title: 'Endocrine Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., cortisol, DKA)',
  topicId: 'topic-phys', topicTitle: 'Endocrine physiology',
  topicSum: 'Pituitary to ADH: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Endocrinology', h1: 'Endocrine Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first endocrine physiology: pituitary axes and feedback, thyroid hormone synthesis, adrenal steroidogenesis, catecholamines, insulin secretion and fuel metabolism, DKA vs HHS, calcium sensing and PTH, and ADH and water. Interactive figures with disease, drug and enzyme-block overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['8 topics', 'Interactive figures', 'Osmolality calculator', 'Quizzes &amp; cases'] },
  sections
}));

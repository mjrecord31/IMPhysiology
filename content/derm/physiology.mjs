// Assembles derm/physiology.html. Run: node content/derm/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.barrier(), A.wound(), B.burns(), B.drug(), B.pressure(), C.must(), C.sources()];
writeOut('derm/physiology.html', page({
  spec: 'derm', kind: 'physiology', title: 'Dermatology Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., pemphigus, DRESS)',
  topicId: 'topic-phys', topicTitle: 'Dermatology physiology for the internist',
  topicSum: 'Skin barrier to pressure injury: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Dermatology', h1: 'Dermatology Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first dermatology for the internist: the skin barrier and where blisters split, wound healing, burn depth and skin failure, the timing of drug eruptions including SJS/TEN and DRESS, and the physiology of pressure injury. Interactive figures with disease and risk-factor overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['5 topics', 'Interactive figures', 'Drug-eruption timeline', 'Quizzes &amp; cases'] },
  sections
}));

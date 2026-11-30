// Assembles rheum/physiology.html. Run: node content/rheum/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.joint(), A.bone(), A.urate(), B.cyto(), B.vasc(), C.must(), C.sources()];
writeOut('rheum/physiology.html', page({
  spec: 'rheum', kind: 'physiology', title: 'Rheumatology Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., urate, RANKL)',
  topicId: 'topic-phys', topicTitle: 'Rheumatology physiology',
  topicSum: 'Joint to vasculitis: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Rheumatology', h1: 'Rheumatology Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first rheumatology: the synovial joint and synovial fluid analysis, bone remodeling and osteoporosis drugs, uric acid and gout, autoantibodies, cytokines and biologic targets, and vasculitis by vessel size. Interactive figures with disease and drug overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['5 topics', 'Interactive figures', 'Biologic target map', 'Quizzes &amp; cases'] },
  sections
}));

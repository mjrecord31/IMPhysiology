// Assembles pulm/physiology.html. Run: node content/pulm/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
import * as E from './phys-e.mjs';
const sections = [D.intro(), A.hypox(), A.o2hb(), A.co2(), B.mech(), B.pft(), B.control(), C.circ(), C.vent(), C.hli(), C.pleura(), E.pe(), E.ards(), D.must(), D.sources(), A.calcScript()];
writeOut('pulm/physiology.html', page({
  spec: 'pulm', kind: 'physiology', title: 'Pulmonary Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., A–a, auto-PEEP)',
  topicId: 'topic-phys', topicTitle: 'Respiratory & critical care physiology',
  topicSum: 'Gas exchange to pleura: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Pulmonary &amp; critical care', h1: 'Respiratory Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first respiratory and critical care physiology: hypoxemia and the A–a gradient, oxygen and CO₂ carriage, lung mechanics and flow–volume loops, PFT patterns, control of breathing, the pulmonary circulation, ventilator waveforms, heart–lung interactions, pleural fluid, pulmonary embolism and ARDS. Interactive figures with disease and ventilator overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['12 topics', 'Interactive figures', 'A–a gradient calculator', 'Quizzes &amp; cases'] },
  sections
}));

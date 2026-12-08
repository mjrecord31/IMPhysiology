// Assembles onc/physiology.html. Run: node content/onc/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.tls(), A.mscc(), A.svc(), B.fn(), B.irae(), B.hcm(), C.must(), C.sources(), C.calcScript()];
writeOut('onc/physiology.html', page({
  spec: 'onc', kind: 'physiology', title: 'Oncologic Emergencies · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., rasburicase, MASCC, PTHrP)',
  topicId: 'topic-phys', topicTitle: 'Oncologic emergencies for the internist',
  topicSum: 'Tumor lysis syndrome, malignant spinal cord compression, SVC syndrome, neutropenic fever with a MASCC calculator, checkpoint-inhibitor toxicity and hypercalcemia of malignancy',
  hero: { kicker: 'Oncology', h1: 'Oncologic Emergencies for the Internal Medicine Resident',
    p: 'The six oncology problems an internist must handle before the oncologist arrives: the tumor lysis lab clock, cord compression, SVC obstruction, febrile neutropenia, immune-related adverse events and hypercalcemia. Interactive figures with treatment overlays, a MASCC calculator, "when it goes wrong" tables, cases and quizzes.',
    chips: ['6 topics', 'Interactive figures', 'MASCC calculator', 'Quizzes &amp; cases'] },
  sections
}));

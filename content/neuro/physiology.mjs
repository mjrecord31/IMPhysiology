// Assembles neuro/physiology.html. Run: node content/neuro/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
const sections = [C.intro(), A.auto(), A.csf(), B.loc(), B.nmj(), B.hern(), D.stroke(), D.seizure(), C.must(), C.sources()];
writeOut('neuro/physiology.html', page({
  spec: 'neuro', kind: 'physiology', title: 'Neurology Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., CPP, myasthenia)',
  topicId: 'topic-phys', topicTitle: 'Neurology physiology for the internist',
  topicSum: 'Autoregulation to herniation: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Neurology', h1: 'Neurology Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first neurology for the internist: cerebral autoregulation, CPP and the Monro–Kellie doctrine, CSF flow and hydrocephalus, the three tracts for localization, the neuromuscular junction, herniation syndromes, acute ischemic stroke and status epilepticus. Interactive figures with lesion, disease and treatment overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['7 topics', 'Interactive figures', 'Localization map', 'Quizzes &amp; cases'] },
  sections
}));

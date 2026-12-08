// Assembles tox/physiology.html. Run: node content/tox/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.toxidromes(), A.apap(), C.must(), C.sources(), C.calcScript()];
writeOut('tox/physiology.html', page({
  spec: 'tox', kind: 'physiology', title: 'Toxicology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., clonus, NAPQI, naloxone)',
  topicId: 'topic-phys', topicTitle: 'Toxicology for the internist',
  topicSum: 'Toxidromes on a body map with antidotes, and acetaminophen poisoning with the treatment line and a calculator',
  hero: { kicker: 'Toxicology', h1: 'Toxicology for the Internal Medicine Resident',
    p: 'Recognize the toxidrome from a head-to-toe examination and manage acetaminophen poisoning with the treatment line. Interactive figures with toxidrome and special-case overlays, an acetaminophen line calculator, cases and quizzes.',
    chips: ['2 topics', 'Body-map toxidromes', 'Acetaminophen calculator', 'Quizzes &amp; cases'] },
  sections
}));

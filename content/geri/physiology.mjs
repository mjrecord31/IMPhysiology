// Assembles geri/physiology.html. Run: node content/geri/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.delirium(), A.falls(), A.rx(), C.must(), C.sources(), C.calcScript()];
writeOut('geri/physiology.html', page({
  spec: 'geri', kind: 'physiology', title: 'Geriatrics · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., CAM, Fried, Beers)',
  topicId: 'topic-phys', topicTitle: 'Geriatrics for the internist',
  topicSum: 'Delirium as vulnerability meeting insult with a CAM tool, falls and frailty, and how aging changes drug handling with Beers-list overlays',
  hero: { kicker: 'Geriatrics', h1: 'Geriatrics for the Internal Medicine Resident',
    p: 'Delirium, falls and medications in older adults: why a frail brain fails with a small insult, how small deficits add up to a fall, and how aging changes what a dose does. Interactive figures with patient and drug overlays, a CAM tool, cases and quizzes.',
    chips: ['3 topics', 'Interactive figures', 'CAM tool', 'Quizzes &amp; cases'] },
  sections
}));

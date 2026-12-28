// Assembles geri/physiology.html. Run: node content/geri/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.delirium(), A.falls(), A.rx(), B.uro(), B.nutr(), B.cog(), B.periop(), B.immob(), C.must(), C.sources(), C.calcScript()];
writeOut('geri/physiology.html', page({
  spec: 'geri', kind: 'physiology', title: 'Geriatrics · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., CAM, Fried, Beers)',
  topicId: 'topic-phys', topicTitle: 'Geriatrics for the internist',
  topicSum: 'Delirium with a CAM tool, falls and frailty, prescribing with Beers overlays, incontinence, nutrition and dysphagia, cognition and capacity, the older surgical patient, and immobility and pressure injury',
  hero: { kicker: 'Geriatrics', h1: 'Geriatrics for the Internal Medicine Resident',
    p: 'Delirium, falls and medications in older adults: why a frail brain fails with a small insult, how small deficits add up to a fall, and how aging changes what a dose does. Then incontinence, weight loss and swallowing, dementia and decision-making capacity, the older adult around surgery, and the harms of bed rest. Interactive figures with patient and drug overlays, a CAM tool, cases and quizzes.',
    chips: ['8 topics', 'Interactive figures', 'CAM tool', 'Quizzes &amp; cases'] },
  sections
}));

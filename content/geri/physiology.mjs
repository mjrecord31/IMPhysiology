// Assembles geri/physiology.html. Run: node content/geri/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
import * as E from './phys-e.mjs';
const sections = [C.intro(), A.delirium(), A.falls(), A.rx(), B.uro(), B.nutr(), B.cog(), B.periop(), B.immob(), D.mob(), E.sleep(), C.must(), C.sources(), C.calcScript()];
writeOut('geri/physiology.html', page({
  spec: 'geri', kind: 'physiology', title: 'Geriatrics · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., CAM, Fried, Beers)',
  topicId: 'topic-phys', topicTitle: 'Geriatrics for the internist',
  topicSum: 'Delirium with a CAM tool, falls and frailty, prescribing with Beers overlays, incontinence, nutrition and dysphagia, cognition and capacity, the older surgical patient, immobility and pressure injury, mobility aids and home safety, and sleep',
  hero: { kicker: 'Geriatrics', h1: 'Geriatrics for the Internal Medicine Resident',
    p: 'Delirium, falls and medications in older adults: why a frail brain fails with a small insult, how small deficits add up to a fall, and how aging changes what a dose does. Then incontinence, weight loss and swallowing, dementia and decision-making capacity, the older adult around surgery, and the harms of bed rest. Finally, mobility aids and the bathroom: which device, how to fit it and how to use it, with pictures you can click and a cane you can adjust. And sleep: how it changes with age, insomnia and CBT-I, which sleep aids to avoid, apnea and restless legs, with a hypnogram and a sleep-window calculator. Interactive figures with patient and drug overlays, a CAM tool, cases and quizzes.',
    chips: ['10 topics', 'Interactive figures', 'CAM tool', 'Quizzes &amp; cases'] },
  sections
}));

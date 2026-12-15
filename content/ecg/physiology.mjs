// Assembles ecg/physiology.html. Run: node content/ecg/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
const sections = [C.intro(), A.paper(), A.leads(), B.axis(), B.patterns(), D.arrhy(), C.must(), C.sources(), C.calcScript()];
writeOut('ecg/physiology.html', page({
  spec: 'ecg', kind: 'physiology', title: 'ECG · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., QTc, V4R, Wellens)',
  topicId: 'topic-phys', topicTitle: 'The 12-lead ECG for the internist',
  topicSum: 'Paper and intervals with a QTc calculator, lead placement and territories, axis with a calculator, and the main patterns: STEMI and mimics, potassium, LVH, bundle branch blocks, Wellens, Brugada',
  hero: { kicker: 'ECG', h1: 'The 12-Lead ECG for the Internal Medicine Resident',
    p: 'A practical ECG guide: measure on the grid, place the electrodes correctly and know what each lead sees, find the axis in seconds, recognize the patterns that change management today, and read rhythm strips for tachycardias and blocks. Interactive tracings with rate, placement-error and pattern overlays, a QTc calculator and an axis calculator.',
    chips: ['5 topics', 'Interactive tracings', 'QTc and axis calculators', 'Quizzes &amp; cases'] },
  sections
}));

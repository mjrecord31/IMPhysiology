// Assembles icu/physiology.html. Run: node content/icu/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
const sections = [C.intro(), A.shock(), A.pressors(), B.vent(), B.sepsis(), D.mcs(), C.must(), C.sources()];
writeOut('icu/physiology.html', page({
  spec: 'icu', kind: 'physiology', title: 'Critical Care Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., vasopressin, PSV, lactate)',
  topicId: 'topic-phys', topicTitle: 'Critical care physiology for the internist',
  topicSum: 'Shock and oxygen delivery, vasopressor choice, ventilator modes and asynchrony, sepsis resuscitation, ECMO and MCS compared: interactive figures, pearls, cases and quizzes',
  hero: { kicker: 'Critical care', h1: 'Critical Care Physiology for the Internal Medicine Resident',
    p: 'Bedside physiology for the medical ICU: shock as failed oxygen delivery, how to choose a vasopressor or inotrope, what each ventilator mode sets and lets float (with asynchrony waveforms), the first six hours of sepsis, and how ECMO and each mechanical circulatory support device differ. Interactive figures with clinical-scenario overlays, "when it goes wrong" tables, cases and quizzes.',
    chips: ['5 topics', 'Interactive figures', 'Scenario overlays', 'Quizzes &amp; cases'] },
  sections
}));

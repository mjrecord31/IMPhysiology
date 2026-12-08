// Assembles allergy/physiology.html. Run: node content/allergy/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as C from './phys-c.mjs';
const sections = [C.intro(), A.anaphylaxis(), A.drug(), A.angio(), C.must(), C.sources(), C.calcScript()];
writeOut('allergy/physiology.html', page({
  spec: 'allergy', kind: 'physiology', title: 'Allergy &amp; Immunology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., tryptase, PEN-FAST, icatibant)',
  topicId: 'topic-phys', topicTitle: 'Allergy and immunology for the internist',
  topicSum: 'Anaphylaxis from mast cell to shock, drug hypersensitivity types with a PEN-FAST calculator, and histaminergic vs bradykinin angioedema',
  hero: { kicker: 'Allergy &amp; immunology', h1: 'Allergy and Immunology for the Internal Medicine Resident',
    p: 'Anaphylaxis, drug allergy and angioedema: what happens in the mast cell and the kinin system, what to give first, and how to remove a false penicillin label safely. Interactive figures with treatment overlays, a PEN-FAST calculator, cases and quizzes.',
    chips: ['3 topics', 'Interactive figures', 'PEN-FAST calculator', 'Quizzes &amp; cases'] },
  sections
}));

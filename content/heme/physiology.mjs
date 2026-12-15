// Assembles heme/physiology.html. Run: node content/heme/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
import * as B from './phys-b.mjs';
import * as C from './phys-c.mjs';
import * as D from './phys-d.mjs';
import * as E from './phys-e.mjs';
const sections = [D.intro(), A.hemato(), A.coag(), A.plt(), B.fib(), B.iron(), B.hemolysis(), C.complement(), C.tls(), E.hbpath(), E.transfusion(), D.must(), D.sources(), B.calcScript()];
writeOut('heme/physiology.html', page({
  spec: 'heme', kind: 'physiology', title: 'Hematology Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., hepcidin, aPTT)',
  topicId: 'topic-phys', topicTitle: 'Hematology physiology',
  topicSum: 'Marrow to tumor lysis: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Hematology &amp; oncology', h1: 'Hematology Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first hematology: hematopoiesis and growth factors, the cell-based model of coagulation and its tests, platelets and antiplatelet drugs, fibrinolysis and D-dimer, iron and hepcidin, hemolysis, complement disorders, tumor lysis, sickle cell disease and thalassemia, and transfusion medicine. Interactive figures with drug and disease overlays, "when it goes wrong" tables, pearls, cases and quizzes.',
    chips: ['10 topics', 'Interactive figures', 'Reticulocyte index calculator', 'Quizzes &amp; cases'] },
  sections
}));

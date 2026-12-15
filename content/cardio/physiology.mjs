// Assembles cardio/physiology.html from the section modules. Run: node content/cardio/physiology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import * as A from './phys-a.mjs';
const parts = await Promise.all(['./phys-b.mjs', './phys-c.mjs', './phys-d.mjs', './phys-e.mjs'].map(p => import(p).catch(e => { if (e.code === 'ERR_MODULE_NOT_FOUND') return {}; throw e; })));
const [B, Cc, D, E] = parts;
const sections = [D.intro?.(), A.cycle(), A.pv(), A.starlingSec(), B.ap?.(), B.ecg?.(), B.coronary?.(), Cc.hemo?.(), Cc.shock?.(), Cc.murmur?.(), D.raas?.(), D.peri?.(), E.valve?.(), D.must?.(), D.sources?.()].filter(Boolean);
writeOut('cardio/physiology.html', page({
  spec: 'cardio', kind: 'physiology', title: 'Cardiology Physiology · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter physiology (e.g., PV loop, Fick)',
  topicId: 'topic-phys', topicTitle: 'Cardiovascular physiology',
  topicSum: 'Cardiac cycle to pericardium: interactive figures, failure states, board pearls, quizzes, must-know concepts',
  hero: { kicker: 'Cardiology', h1: 'Cardiovascular Physiology for the Internal Medicine Resident',
    p: 'Mechanism-first cardiovascular physiology: the cardiac cycle, pressure–volume loops, Starling and venous return, action potentials and the ECG, coronary flow, hemodynamics and the PA catheter, shock, murmurs, neurohormonal activation, the pericardium and valve disease. Interactive step-through figures with disease and drug overlays, "when it goes wrong" tables, board pearls, cases and quizzes.',
    chips: ['12 topics', 'Interactive figures', 'Quizzes &amp; cases', 'Must-know concepts'] },
  sections: Cc.calcScript ? [...sections, Cc.calcScript()] : sections,
  extraScripts: ''
}));

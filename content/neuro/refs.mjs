// Neurology references. Every DOI was resolved to its PubMed record (PMID noted) on 2026-11-30.
import { doi } from '../../build/author/html.mjs';
const R = (d, t) => doi(d, t);
export const REF = {
  carney: R('10.1227/NEU.0000000000001432', 'Carney N, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery 2017;80:6'), // 27654000
  fried: R('10.1007/s12028-015-0224-8', 'Fried HI, et al. The insertion and management of external ventricular drains: an evidence-based consensus statement (Neurocritical Care Society). Neurocrit Care 2016;24:61'), // 26738503
  kleindorfer: R('10.1161/STR.0000000000000375', 'Kleindorfer DO, et al. 2021 guideline for the prevention of stroke in patients with stroke and transient ischemic attack (AHA/ASA). Stroke 2021;52:e364'), // 34024117
  naylor: R('10.1016/j.ejvs.2022.04.011', 'Naylor R, et al. ESVS 2023 clinical practice guidelines on the management of atherosclerotic carotid and vertebral artery disease. Eur J Vasc Endovasc Surg 2023;65:7'), // 35598721
  narayanaswami: R('10.1212/WNL.0000000000011124', 'Narayanaswami P, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology 2021;96:114'), // 33144515
  prabhakaran: R('10.1161/STR.0000000000000513', 'Prabhakaran S, et al. 2026 guideline for the early management of patients with acute ischemic stroke (AHA/ASA). Stroke 2026;57:e316'), // 41582814
  glauser: R('10.5698/1535-7597-16.1.48', 'Glauser T, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults (American Epilepsy Society). Epilepsy Curr 2016;16:48'), // 26900382
  esett: R('10.1056/NEJMoa1905795', 'Kapur J, et al. Randomized trial of three anticonvulsant medications for status epilepticus (ESETT). N Engl J Med 2019;381:2103'), // 31774955
  mollan: R('10.1136/jnnp-2017-317440', 'Mollan SP, et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry 2018;89:1088') // 29903905
};
export const TEXTS = {
  adams: "<i>Adams and Victor's Principles of Neurology</i>.",
  guyton: 'Guyton &amp; Hall, <i>Textbook of Medical Physiology</i>.'
};

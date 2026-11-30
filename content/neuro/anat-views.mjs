// Neurology anatomy views: CSF diversion, carotid procedures, craniectomy, neuromodulation.
import { v, ef } from '../../build/author/anat.mjs';

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });
const CSF = L('neuro', 'physiology', 'neuro-csf', 'CSF flow and hydrocephalus');
const ICP = L('neuro', 'physiology', 'neuro-auto', 'Autoregulation, CPP and ICP');
const DEV = L('id', 'anatomy', 'anat-devices', 'Device-infection index (ID)');

const HEAD = [['skullA', 'wall'], ['skullB', 'wall'], ['brain', 'organ'], ['falx', 'wall'], ['sss', 'vein'], ['latVentR', 'flow'], ['latVentL', 'flow'], ['thirdV', 'flow'], ['monro', 'flow'], ['brainstem', 'organ'], ['sylvian', 'wall'], ['mcaH', 'arterial'], ['acaH', 'arterial']];
const headLabels = [['Skull', 'skullA', 190, 120], ['Right lat. ventricle', 'latVentR', 280, 150], ['Sylvian fissure', 'sylvian', 210, 228], ['MCA', 'mcaH', 230, 244], ['Brainstem', 'brainstem', 330, 420],
  ['Sup. sagittal sinus', 'sss', 346, 50], ['Falx cerebri', 'falx', 340, 100], ['Left lat. ventricle', 'latVentL', 400, 150], ['Foramen of Monro', 'monro', 344, 192], ['Third ventricle', 'thirdV', 346, 230], ['ACA', 'acaH', 336, 270], ['Brain', 'brain', 470, 250]];

const BODY = [['trunk', 'organ'], ['headB', 'organ'], ['ventB', 'flow'], ['clav', 'wall'], ['lungR', 'airway'], ['lungL', 'airway'], ['periton', 'fluid'], ['thecal', 'flow'], ['ijB', 'venous'], ['svc', 'venous'], ['heartB', 'arterial'], ['raB', 'venous'], ['carB', 'arterial'], ['vagusB', 'bile']];
const bodyLabels = [['Lateral ventricles', 'ventB', 310, 56], ['Right IJ vein', 'ijB', 320, 114], ['SVC', 'svc', 324, 180], ['Right atrium', 'raB', 322, 236], ['Peritoneal cavity', 'periton', 260, 400],
  ['Left carotid', 'carB', 350, 130], ['Left vagus nerve', 'vagusB', 368, 180], ['Heart', 'heartB', 380, 260], ['Left lung', 'lungL', 420, 230], ['Lumbar thecal sac', 'thecal', 344, 410]];

const CAR = [['mandible', 'organ'], ['scm', 'wall'], ['ijvC', 'venous'], ['vagusC', 'bile'], ['cca', 'arterial'], ['ica', 'arterial'], ['eca', 'arterial'], ['ecaBr', 'arterial'], ['csinus', 'conduit'], ['hering', 'bile'], ['xii', 'bile']];
const carLabels = [['Sternocleidomastoid', 'scm', 230, 380], ['Internal jugular v.', 'ijvC', 278, 340], ['Vagus nerve (X)', 'vagusC', 304, 400], ['Hypoglossal n. (XII)', 'xii', 250, 194], ['Internal carotid', 'ica', 314, 80], ['Carotid sinus nerve', 'hering', 300, 140],
  ['Mandible', 'mandible', 420, 140], ['External carotid', 'eca', 396, 60], ['ECA branches', 'ecaBr', 436, 210], ['Carotid sinus/bulb', 'csinus', 340, 262], ['Common carotid', 'cca', 346, 400]];

const AX = [['skullAx', 'wall'], ['brainAx', 'organ'], ['acaTerrR', 'pancreas'], ['acaTerrL', 'pancreas'], ['mcaTerrR', 'gb'], ['mcaTerrL', 'gb'], ['pcaTerrR', 'pduct'], ['pcaTerrL', 'pduct'], ['lentic', 'roux'], ['midline', 'wall']];
const axLabels = [['ACA territory', 'acaTerrR', 290, 90], ['MCA territory', 'mcaTerrR', 220, 230], ['PCA territory', 'pcaTerrR', 290, 390],
  ['Lenticulostriate', 'lentic', 360, 230], ['ACA (medial)', 'acaTerrL', 390, 90], ['MCA (lateral)', 'mcaTerrL', 460, 230], ['PCA (occipital)', 'pcaTerrL', 400, 390]];

const SHUNT_ACCESS = 'Do not pump or tap a shunt yourself; neurosurgery decides whether to tap the reservoir (sterile technique)';
const SHUNT_FAIL = 'Shunt malfunction (obstruction, disconnection, fracture): headache, vomiting, drowsiness, falling GCS; in NPH, return of gait and cognitive decline';
const SHUNT_INF = ['Shunt infection: mostly within months of surgery (skin flora: coagulase-negative staphylococci, S. aureus, C. acnes)', 'E'];
const SHUNT_SERIES = 'Shunt series (skull, neck, chest, abdominal X-rays) traces the catheter for breaks or disconnection; CT or rapid MRI for ventricular size compared with previous scans';
const PROGRAMMABLE = 'Programmable valves can be reset by MRI magnets: check the valve setting after MRI (per manufacturer and neurosurgery)';

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'csf', name: 'CSF diversion' }, { id: 'vascular', name: 'Carotid procedures' }, { id: 'cranial', name: 'Cranial surgery' }, { id: 'neuromod', name: 'Neuromodulation' }];

export const views = [
  v({ id: 'normal-ventricles', name: 'Ventricles and CSF spaces (coronal)', category: 'reference', frame: 'head', ref: 'normal-ventricles',
    desc: 'Coronal schematic of the head: skull, brain, falx, superior sagittal sinus, both lateral ventricles joining the third ventricle at the foramen of Monro, brainstem, Sylvian fissure and the middle and anterior cerebral arteries.',
    caption: 'The lateral ventricles drain through the foramina of Monro into the third ventricle. The foramen of Monro is the reference point for ICP and EVD leveling (approximated externally by the tragus or external auditory meatus). The superior sagittal sinus receives CSF through arachnoid granulations.',
    indication: 'Reference anatomy for CSF drains, shunts and craniectomy.', layers: HEAD, labels: headLabels,
    table: T('—', 'CT: ventricular size, midline shift, effacement of sulci and basal cisterns', '—'),
    impl: { access: ['Image before LP if focal deficit, papilledema, reduced consciousness or immunosuppression'], imaging: ['Enlarging temporal horns and rounded third ventricle are early CT signs of hydrocephalus'], complications: [['Baseline anatomy', 'A']], redFlags: ['Headache with vomiting and drowsiness in a patient with ventricular enlargement: acute hydrocephalus'] },
    links: [CSF] }),
  v({ id: 'territories', name: 'Arterial territories (axial)', category: 'reference', frame: 'axial', ref: 'territories',
    desc: 'Axial schematic of the brain with the anterior cerebral artery territory medially in front, the middle cerebral artery territory over the lateral hemisphere, the posterior cerebral artery territory at the back and the deep lenticulostriate territory.',
    caption: 'The ACA supplies the medial frontal and parietal lobes (leg area), the MCA the lateral convexity (face and arm areas, language in the dominant hemisphere), and the PCA the occipital lobe and medial temporal lobe. Small penetrating lenticulostriate branches of the MCA supply the basal ganglia and internal capsule (lacunar strokes). Boundaries vary between people; watershed zones lie between territories.',
    indication: 'Reference anatomy for localizing stroke syndromes.', layers: AX, labels: axLabels,
    effects: [ef('p', 200, 60, 'acaTerrR', 'ACA', 'Contralateral leg weakness, abulia, incontinence.'), ef('p', 480, 110, 'mcaTerrL', 'MCA', 'Contralateral face/arm weakness, aphasia (dominant) or neglect.'), ef('p', 480, 400, 'pcaTerrL', 'PCA', 'Contralateral homonymous hemianopia.'), ef('p', 200, 300, 'lentic', 'Lacunes', 'Pure motor or pure sensory syndromes.')],
    table: T('—', 'CT may be normal early; diffusion MRI shows acute infarction; CTA for large-vessel occlusion', 'Secondary prevention (AHA/ASA 2021)'),
    impl: { access: ['Sudden focal deficit: note last-known-well time and activate the stroke pathway'], imaging: ['Watershed infarcts after hypotension or cardiac surgery lie between territories'], complications: [['Hemorrhagic transformation', 'E'], ['Malignant MCA edema (days 2–5)', 'E']], redFlags: ['Large MCA infarction with declining consciousness: malignant edema, discuss decompression early'] },
    links: [L('neuro', 'physiology', 'neuro-local', 'Localization tracts and syndromes')] }),
  v({ id: 'normal-carotid', name: 'Carotid bifurcation (right, lateral)', category: 'reference', frame: 'carotid', ref: 'normal-carotid',
    desc: 'Lateral schematic of the right neck: the common carotid artery dividing into the internal carotid behind and the external carotid in front with its branches, the carotid bulb and sinus nerve, internal jugular vein, vagus nerve, hypoglossal nerve crossing above the bifurcation, sternocleidomastoid and mandible.',
    caption: 'The bifurcation usually lies around the upper border of the thyroid cartilage. Atherosclerosis concentrates at the bulb and ICA origin where flow separates. The carotid sinus baroreceptor signals through the glossopharyngeal (Hering) nerve. The hypoglossal, vagus and recurrent laryngeal nerves and the marginal mandibular branch of the facial nerve are at risk during endarterectomy.',
    indication: 'Reference anatomy for carotid endarterectomy and stenting.', layers: CAR, labels: carLabels,
    table: T('—', 'Duplex ultrasound screens; CTA or MRA characterizes stenosis', '—'),
    impl: { access: ['Carotid sinus massage can cause bradycardia and asystole: avoid with bruit or recent stroke/TIA'], imaging: ['Duplex stenosis grading uses velocity criteria; confirm with CTA/MRA before intervention'], complications: [['Baseline anatomy', 'A']], redFlags: ['Neck pain, Horner syndrome and stroke in a young patient: carotid dissection'] } }),
  v({ id: 'normal-trunk', name: 'CSF spaces and trunk landmarks', category: 'reference', frame: 'body', ref: 'normal-trunk',
    desc: 'Frontal schematic of head, neck and trunk: lateral ventricles, lumbar thecal sac, right internal jugular vein, superior vena cava and right atrium, left carotid and vagus nerve, lungs, heart and peritoneal cavity.',
    caption: 'Shunts divert CSF from the ventricles (or lumbar thecal sac) to a cavity that absorbs it: the peritoneum most often, the right atrium when the abdomen is unsuitable, occasionally the pleura. Neuromodulation generators sit under the clavicle; the VNS lead wraps the left vagus nerve in the neck.',
    indication: 'Reference anatomy for shunts and implanted stimulators.', layers: BODY, labels: bodyLabels,
    table: T('—', 'Shunt series traces catheters from skull to abdomen', '—'),
    impl: { access: ['Ask about implanted devices before MRI, diathermy or cardioversion'], imaging: ['A device card or operative note identifies the implant and MRI conditions'], complications: [['Baseline anatomy', 'A']], redFlags: ['Any shunted patient with new headache, vomiting or drowsiness: shunt malfunction until proven otherwise'] },
    links: [CSF] }),

  v({ id: 'vp-shunt', name: 'Ventriculoperitoneal (VP) shunt', category: 'csf', frame: 'body', ref: 'normal-trunk',
    desc: 'A ventricular catheter passes through a burr hole into the right lateral ventricle, connects to a valve and reservoir behind the ear, and tubing tunnels under the skin over the neck, chest and abdominal wall into the peritoneal cavity.',
    caption: 'The commonest shunt. The valve sets the opening pressure (fixed or magnetically programmable); the reservoir can be tapped by neurosurgery. Failure is common over a lifetime: proximal obstruction (choroid plexus, debris), disconnection or fracture (often in the neck), distal problems (pseudocyst, peritoneal adhesions) and infection. Overdrainage causes positional headache, slit ventricles or subdural collections.',
    indication: 'Hydrocephalus (congenital, post-hemorrhagic, post-infective, NPH); sometimes IIH.', layers: [...BODY, ['vpTube1', 'device'], ['vpProx', 'device'], ['valve', 'device'], ['vpDist', 'device']],
    anast: [[318, 58, 'Ventricular tip', 'part'], [334, 396, 'Peritoneal tip', 'part']],
    labels: [...keep(bodyLabels, 'raB', 'svc', 'ijB'), ['Valve/reservoir', 'valve', 288, 90], ['Tunneled catheter', 'vpDist', 268, 230]],
    effects: [ef('c', 180, 80, 'vpProx', 'Proximal obstruction', 'Commonest failure; ventricles enlarge.'), ef('c', 180, 320, 'vpDist', 'Fracture or disconnection', 'Calcified tubing in the neck or chest can break.'), ef('c', 470, 400, 'periton', 'Pseudocyst / peritonitis', 'Abdominal pain or distension; infection tracks both ways.')],
    table: T('Peritonitis or abdominal surgery: tell neurosurgery (the distal catheter may need externalizing)', SHUNT_SERIES, 'Neurosurgery follow-up; valve setting after MRI'),
    impl: { access: [SHUNT_ACCESS, PROGRAMMABLE], imaging: [SHUNT_SERIES],
      complications: [['Malfunction (obstruction)', 'A'], SHUNT_INF, ['Overdrainage, subdural hematoma', 'A'], ['Abdominal pseudocyst', 'L'], ['Catheter fracture or migration', 'L']],
      redFlags: [SHUNT_FAIL, 'Fever with abdominal pain in a VP shunt patient: consider shunt infection and peritonitis together'], tell: ['Indication, valve type and setting, date of last revision, current and previous scans'] },
    links: [CSF, DEV] }),
  v({ id: 'va-shunt', name: 'Ventriculoatrial (VA) shunt', category: 'csf', frame: 'body', ref: 'normal-trunk',
    desc: 'The ventricular catheter and valve are as for a VP shunt, but the distal catheter enters the internal jugular vein and ends near the superior vena cava–right atrial junction.',
    caption: 'Used when the peritoneum cannot absorb CSF (adhesions, peritonitis, obesity). Because the catheter is intravascular, infection presents like a line infection with bacteremia; chronic low-grade infection can cause immune-complex "shunt nephritis". Thrombus on the catheter can embolize to the lungs.',
    indication: 'Hydrocephalus when the peritoneal route has failed or is unsuitable.', layers: [...without(BODY, 'periton'), ['vpTube1', 'device'], ['vpProx', 'device'], ['valve', 'device'], ['vaDist', 'device']],
    anast: [[318, 58, 'Ventricular tip', 'part'], [323, 228, 'Atrial tip', 'part']],
    labels: [...keep(bodyLabels, 'periton'), ['Valve/reservoir', 'valve', 288, 90]],
    effects: [ef('c', 180, 250, 'raB', 'Bacteremia / endocarditis', 'Treat as an intravascular device infection.'), ef('c', 480, 330, 'heartB', 'Shunt nephritis', 'Hematuria, proteinuria, low complement.'), ef('c', 180, 150, 'svc', 'Thrombosis / emboli', 'Catheter-related thrombus; pulmonary emboli.')],
    table: T('Bacteremia: blood cultures and consider the shunt as the source', 'Chest X-ray: tip near the cavoatrial junction', 'Neurosurgery; urinalysis if unexplained fever'),
    impl: { access: [SHUNT_ACCESS, 'Avoid placing central lines on the side of the VA catheter without discussion'], imaging: ['Chest X-ray shows the atrial tip; echo if endocarditis suspected'],
      complications: [SHUNT_INF, ['Bacteremia, endocarditis', 'A'], ['Shunt nephritis (glomerulonephritis)', 'L'], ['Catheter thrombosis, pulmonary emboli', 'L'], ['Malfunction', 'A']],
      redFlags: ['Persistent bacteremia in a VA shunt patient: the shunt usually needs removal', 'Low complement with hematuria: shunt nephritis'], tell: ['Organism, duration of bacteremia, echo findings'] },
    links: [CSF, DEV] }),
  v({ id: 'lp-shunt', name: 'Lumboperitoneal (LP) shunt', category: 'csf', frame: 'body', ref: 'normal-trunk',
    desc: 'A catheter in the lumbar thecal sac tunnels around the flank, through a valve, into the peritoneal cavity; no intracranial catheter.',
    caption: 'Used for communicating hydrocephalus and IIH with small ventricles. Avoids brain puncture but overdrains easily (positional headache) and can cause acquired Chiari (tonsillar descent). Not suitable for obstructive hydrocephalus.',
    indication: 'Idiopathic intracranial hypertension; communicating hydrocephalus.', layers: [...BODY, ['lpCath', 'device'], ['lpValve', 'device']],
    anast: [[388, 356, 'Peritoneal tip', 'part']],
    labels: [...keep(bodyLabels, 'raB', 'svc', 'ijB'), ['LP catheter', 'lpCath', 414, 380], ['Valve', 'lpValve', 410, 396]],
    effects: [ef('c', 180, 380, 'thecal', 'Overdrainage', 'Orthostatic headache; acquired tonsillar descent.'), ef('c', 480, 330, 'lpCath', 'Radiculopathy', 'Lumbar catheter irritation.')],
    table: T('LP and spinal anesthesia: discuss with neurosurgery', 'Spine and abdominal X-ray trace the catheter', 'Ophthalmology follow-up in IIH (vision)'),
    impl: { access: ['Spinal anesthesia or LP near the catheter: neurosurgery input first'], imaging: ['Ventricles stay small; vision and papilledema monitor function in IIH'],
      complications: [['Overdrainage, low-pressure headache', 'A'], ['Acquired Chiari (tonsillar descent)', 'L'], ['Obstruction', 'A'], SHUNT_INF, ['Lumbar radiculopathy', 'A']],
      redFlags: ['IIH patient with LP shunt and worsening vision: shunt failure, urgent ophthalmology and neurosurgery'], tell: ['Visual fields and papilledema status'] },
    links: [CSF] }),
  v({ id: 'evd', name: 'External ventricular drain (EVD)', category: 'csf', frame: 'head', ref: 'normal-ventricles',
    desc: 'A catheter passes through a frontal burr hole into the right lateral ventricle near the foramen of Monro; tubing runs to a drip chamber set at a height above a zero line leveled at the tragus, draining into a collection bag. The ventricles are enlarged with intraventricular blood.',
    caption: 'Drains CSF and measures ICP. The zero point is leveled to the foramen of Monro (externally the tragus or external auditory meatus), and the drip chamber height sets the pressure (in cmH₂O or mmHg) at which CSF drains. Moving the patient without re-leveling or clamping changes drainage: too low risks overdrainage (subdural hematoma, upward herniation); too high allows ICP to rise. Infection risk rises with duration and manipulation (Fried 2016).',
    indication: 'Acute hydrocephalus (SAH, intraventricular hemorrhage, posterior fossa mass), ICP monitoring.', layers: [...without(HEAD, 'latVentR', 'latVentL'), ['ventLarge', 'flow'], ['ivh', 'mass'], ['burrEvd', 'ghost'], ['evdCath', 'device'], ['evdTube', 'device'], ['evdChamber', 'device'], ['evdLine2', 'device'], ['evdBag', 'device'], ['zeroLine', 'staple']],
    anast: [[298, 166, 'Catheter tip', 'part']],
    labels: [...keep(headLabels, 'latVentR', 'latVentL', 'skullA'), ['Burr hole', 'burrEvd', 270, 34], ['EVD catheter', 'evdCath', 286, 110], ['Drip chamber', 'evdChamber', 150, 90], ['Zero: tragus level', 'zeroLine', 150, 192], ['Collection bag', 'evdBag', 150, 300], ['Enlarged ventricles', 'ventLarge', 420, 170], ['Intraventricular blood', 'ivh', 306, 180]],
    effects: [ef('c', 210, 400, 'evdBag', 'Overdrainage', 'Chamber too low or patient moved without clamping.'), ef('c', 480, 80, 'evdCath', 'Ventriculitis', 'Fever, falling glucose and rising cells in CSF.'), ef('p', 200, 150, 'zeroLine', 'Level and height', 'Re-level the transducer after every position change.')],
    table: T('Clamp or re-level before moving the patient (per local protocol)', 'CT for ventricular size and catheter position', 'Daily: output, ICP, CSF appearance; samples only per protocol'),
    impl: { access: ['Do not adjust the chamber height or clamp without the neurosurgical/ICU plan', 'Anticoagulation and antiplatelets around insertion and removal: agree with neurosurgery'], imaging: ['CT confirms the tip near the foramen of Monro'],
      complications: [['Tract hemorrhage', 'E'], ['Overdrainage, subdural collection', 'E'], ['Ventriculitis (rises with duration)', 'E'], ['Obstruction by blood or debris', 'E'], ['Accidental dislodgement', 'E']],
      redFlags: ['Sudden stop in output with rising ICP: blocked drain', 'Fever, neck stiffness or cloudy CSF: ventriculitis'], tell: ['Hourly output, set height, ICP trend, CSF results'] },
    links: [ICP, CSF, DEV] }),

  v({ id: 'cea', name: 'Carotid endarterectomy (CEA)', category: 'vascular', frame: 'carotid', ref: 'normal-carotid',
    desc: 'The carotid bifurcation is opened along an arteriotomy from the common into the internal carotid artery, the plaque is removed, and the artery is closed with a patch.',
    caption: 'Removes plaque from the bulb and ICA origin. Most benefit is in recently symptomatic, moderate-to-severe stenosis with surgery done early after the event (ESVS 2023; AHA/ASA 2021). Perioperative issues: stroke, myocardial infarction, cranial nerve injury, neck hematoma (airway threat) and hyperperfusion syndrome. Loss of carotid sinus function causes labile blood pressure.',
    indication: 'Symptomatic carotid stenosis (selected asymptomatic patients).', layers: [...CAR, ['arteriotomy', 'staple'], ['patch', 'graft']],
    labels: [...carLabels, ['Arteriotomy + patch', 'patch', 340, 250]].filter(l => l[1] !== 'csinus'),
    effects: [ef('c', 470, 270, 'patch', 'Neck hematoma', 'Expanding swelling, stridor: airway emergency.'), ef('c', 160, 200, 'xii', 'Cranial nerve injury', 'Tongue deviation (XII), hoarseness (X).'), ef('c', 470, 380, 'cca', 'Hyperperfusion', 'Headache, seizures, hemorrhage after severe stenosis.'), ef('p', 160, 290, 'hering', 'Labile BP', 'Baroreceptor disturbance after surgery.')],
    table: T('Continue antiplatelet and statin; tight BP control after surgery', 'Duplex follow-up for restenosis', 'Antiplatelet, statin, risk-factor control'),
    impl: { access: ['Continue aspirin (antiplatelet) perioperatively unless the surgeon says otherwise'], imaging: ['Duplex surveillance for restenosis or contralateral disease'],
      complications: [['Stroke, TIA', 'E'], ['Myocardial infarction', 'E'], ['Neck hematoma', 'E'], ['Cranial nerve injury (XII, X, marginal mandibular)', 'E'], ['Hyperperfusion syndrome', 'E'], ['Restenosis', 'L']],
      redFlags: ['Expanding neck swelling or stridor after CEA: open the wound and secure the airway (surgical emergency)', 'Severe ipsilateral headache, seizures or confusion after CEA: hyperperfusion, control BP'], tell: ['BP trend, neurological checks, wound swelling'] },
    links: [ICP] }),
  v({ id: 'cas', name: 'Carotid artery stenting (CAS)', category: 'vascular', frame: 'carotid', ref: 'normal-carotid',
    desc: 'A self-expanding stent is placed across the bifurcation from the common into the internal carotid artery over the plaque, with an embolic protection filter in the distal internal carotid artery during the procedure.',
    caption: 'Endovascular alternative to endarterectomy (transfemoral or transcarotid access). Avoids a neck incision and cranial nerve injury; periprocedural stroke risk is higher than CEA in older patients in trials. Stretching the carotid sinus causes bradycardia and hypotension, sometimes for hours. Dual antiplatelet therapy is needed after stenting.',
    indication: 'Carotid stenosis with hostile neck (radiation, previous surgery, high lesion) or high surgical risk.', layers: [...CAR, ['plaque', 'mass'], ['stent', 'device'], ['filter', 'device']],
    anast: [[314, 110, 'Embolic protection filter', 'part']],
    labels: [...keep(carLabels, 'hering'), ['Stent', 'stent', 330, 300], ['Compressed plaque', 'plaque', 318, 240]],
    effects: [ef('c', 470, 300, 'csinus', 'Bradycardia, hypotension', 'Carotid sinus stretch; often transient.'), ef('c', 160, 120, 'filter', 'Embolic stroke', 'Debris released during the procedure.'), ef('c', 470, 400, 'stent', 'In-stent restenosis', 'Duplex surveillance.')],
    table: T('Dual antiplatelet therapy for a period after stenting (per proceduralist)', 'Duplex surveillance of the stent', 'DAPT then single antiplatelet; statin'),
    impl: { access: ['Do not stop dual antiplatelet therapy without discussing with the proceduralist'], imaging: ['Stent across the bifurcation is expected on duplex and CTA'],
      complications: [['Stroke (embolic)', 'E'], ['Bradycardia, hypotension', 'E'], ['Access-site complications', 'E'], ['Hyperperfusion syndrome', 'E'], ['In-stent restenosis', 'L']],
      redFlags: ['Hypotension and bradycardia after CAS: usually carotid sinus reflex, but exclude bleeding and MI'], tell: ['Antiplatelet regimen and start date'] },
    links: [ICP] }),

  v({ id: 'craniectomy', name: 'Decompressive craniectomy', category: 'cranial', frame: 'head', ref: 'normal-ventricles',
    desc: 'A large bone flap over the right hemisphere has been removed, allowing swollen brain to bulge outward beyond the original skull line; the rest of the skull is intact.',
    caption: 'Removing a large flap and opening the dura gives swollen brain room to expand outward instead of herniating. Used for malignant MCA infarction and refractory raised ICP after trauma. The bone flap is stored (frozen, or sometimes in the abdominal wall) and replaced weeks to months later (cranioplasty). Without bone, the brain is unprotected; as swelling settles the scalp sinks, and atmospheric pressure can cause "syndrome of the trephined" (headache, dizziness, motor or cognitive decline, often positional) which improves after cranioplasty.',
    indication: 'Malignant MCA infarction; refractory intracranial hypertension after TBI.', layers: [...without(HEAD, 'skullA'), ['skullA', 'ghost'], ['bulge', 'mass'], ['flapEdge', 'staple']],
    labels: [...keep(headLabels, 'skullA'), ['Removed bone flap', 'skullA', 200, 90], ['Brain bulging out', 'bulge', 176, 160]],
    effects: [ef('c', 200, 400, 'skullA', 'Syndrome of the trephined', 'Sunken flap: positional headache, neurological decline; better after cranioplasty.'), ef('c', 480, 80, 'bulge', 'Hygroma, infection', 'Subdural collections, wound infection, hydrocephalus.'), ef('p', 480, 400, 'brain', 'Room to swell', 'Pressure lowered at the cost of an unprotected brain.')],
    table: T('Helmet when mobilizing; no pressure on the flap side', 'CT: subdural hygroma, hydrocephalus, contusion expansion', 'Cranioplasty planned by neurosurgery'),
    impl: { access: ['Avoid lying the patient on the craniectomy side; mark "no bone flap" on the head and chart', 'Helmet for mobilization and transfers'], imaging: ['Brain beyond the skull line is expected early; sinking later'],
      complications: [['Wound infection, CSF leak', 'E'], ['Subdural hygroma', 'E'], ['Hydrocephalus', 'L'], ['Syndrome of the trephined', 'L'], ['Bone flap resorption or infection after cranioplasty', 'L']],
      redFlags: ['Tense, bulging flap with declining consciousness: rising ICP or hydrocephalus', 'Neurological decline when upright with a sunken flap: syndrome of the trephined'], tell: ['Flap storage site and planned cranioplasty date'] },
    links: [ICP, L('neuro', 'physiology', 'neuro-herniation', 'Herniation syndromes')] }),

  v({ id: 'dbs', name: 'Deep brain stimulation (DBS)', category: 'neuromod', frame: 'body', ref: 'normal-trunk',
    desc: 'Two leads enter through burr holes and end in deep targets on each side (such as the subthalamic nucleus); extension wires run under the scalp behind the ear and down the neck to a pulse generator under the right clavicle.',
    caption: 'Stimulates deep nuclei to treat Parkinson disease, essential tremor and dystonia (also epilepsy and OCD in selected cases). Programming is done by the neurology team. MRI is possible only under specific manufacturer conditions; diathermy is contraindicated. Abrupt loss of stimulation (battery depletion, lead fracture, infection requiring removal) can cause severe symptom rebound, rarely a neuroleptic-malignant-like crisis in Parkinson disease.',
    indication: 'Parkinson disease, essential tremor, dystonia.', layers: [...without(BODY, 'thecal', 'periton'), ['dbsExt', 'device'], ['dbsLeadR', 'device'], ['dbsLeadL', 'device'], ['dbsIpg', 'device']],
    anast: [[330, 66, 'Right lead contacts', 'part'], [350, 66, 'Left lead contacts', 'part']],
    labels: [...keep(bodyLabels, 'periton', 'thecal', 'raB'), ['Extension wire', 'dbsExt', 282, 130], ['Pulse generator', 'dbsIpg', 260, 200]],
    effects: [ef('c', 180, 60, 'dbsLeadR', 'Lead hemorrhage', 'Early complication of insertion.'), ef('c', 180, 300, 'dbsIpg', 'Battery depletion', 'Symptom rebound; check device.'), ef('c', 480, 80, 'dbsExt', 'Erosion / infection', 'Over the connector behind the ear or the generator.')],
    table: T('Turn off stimulation (per device team) before some procedures; bipolar cautery only', 'MRI only under manufacturer conditions', 'Neurology programming visits; battery checks'),
    impl: { access: ['Never use diathermy (therapeutic shortwave or microwave) with DBS', 'Electrocautery and cardioversion: contact the device team; use bipolar where possible'], imaging: ['MRI only if the system and settings meet labeling conditions; check before ordering'],
      complications: [['Intracerebral hemorrhage', 'E'], ['Infection, erosion', 'A'], ['Lead fracture or migration', 'L'], ['Battery depletion: symptom rebound', 'L'], ['Mood or cognitive effects of stimulation', 'A']],
      redFlags: ['Sudden severe return of parkinsonism, fever and rigidity: check the stimulator (battery, failure) and treat as a medical emergency'], tell: ['Device manufacturer, target, last programming settings'] },
    links: [DEV] }),
  v({ id: 'vns', name: 'Vagus nerve stimulator (VNS)', category: 'neuromod', frame: 'body', ref: 'normal-trunk',
    desc: 'A helical electrode is wrapped around the left vagus nerve in the neck and connected by a tunneled lead to a generator under the left clavicle.',
    caption: 'Used for drug-resistant epilepsy (and depression). The left vagus is chosen because the right vagus carries more cardiac (sinoatrial) fibers. Common effects during stimulation are hoarseness, cough and throat discomfort; obstructive sleep apnea can worsen. A magnet held over the generator triggers an extra stimulus (seizure abort) or holds it off.',
    indication: 'Drug-resistant epilepsy; treatment-resistant depression.', layers: [...without(BODY, 'thecal', 'periton'), ['vnsLead', 'device'], ['vnsGen', 'device']],
    anast: [[362, 132, 'Electrode on vagus', 'part']],
    labels: [...keep(bodyLabels, 'periton', 'thecal'), ['VNS lead', 'vnsLead', 384, 150], ['Generator', 'vnsGen', 420, 190]],
    effects: [ef('c', 480, 60, 'vagusB', 'Hoarseness, cough', 'During stimulation; recurrent laryngeal fibers.'), ef('c', 480, 300, 'vnsGen', 'Bradycardia (rare)', 'Mostly at initial testing.'), ef('p', 180, 300, 'vnsLead', 'Magnet', 'Swipe triggers a stimulus; holding stops it.')],
    table: T('Turn off (magnet or programmer) for some procedures; anesthesia aware of possible apnea', 'MRI only under labeling conditions', 'Neurology programming; battery replacement'),
    impl: { access: ['Patients carry a magnet: a swipe triggers stimulation, holding it over the generator stops stimulation'], imaging: ['MRI only under labeling conditions (often specific coils)'],
      complications: [['Hoarseness, cough, dyspnea with stimulation', 'A'], ['Vocal cord palsy', 'E'], ['Infection', 'E'], ['Worsened obstructive sleep apnea', 'A'], ['Bradycardia (rare)', 'E']],
      redFlags: ['Stridor or swallowing difficulty with stimulation: stop with the magnet and contact neurology'], tell: ['Seizure frequency, current settings'] },
    links: [DEV] })
];

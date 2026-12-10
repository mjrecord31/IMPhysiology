// ID anatomy views: infection spaces and routes of spread.
import { v, ef } from '../../build/author/anat.mjs';

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });

const DNECK = [['skinFace', 'wall'], ['skullBase', 'wall'], ['mediastinum', 'organ'], ['heartN', 'organ'], ['vertebraeN', 'wall'], ['cordN', 'bile'], ['prevertSp', 'flow'], ['dangerSp', 'flow'], ['retroSp', 'flow'],
  ['pharynx', 'native'], ['tonsil', 'organ'], ['tongue', 'organ'], ['floorMouth', 'flow'], ['mandible', 'wall'], ['hyoid', 'wall'], ['larynxN', 'airway'], ['tracheaN', 'airway']];
const dneckLabels = [['Tongue', 'tongue', 240, 150], ['Mandible', 'mandible', 200, 206], ['Submandibular space', 'floorMouth', 230, 218], ['Hyoid', 'hyoid', 262, 248], ['Larynx', 'larynxN', 262, 296], ['Trachea', 'tracheaN', 274, 400], ['Mediastinum', 'mediastinum', 260, 380],
  ['Skull base', 'skullBase', 420, 26], ['Palatine tonsil', 'tonsil', 306, 150], ['Pharynx', 'pharynx', 320, 90], ['Retropharyngeal', 'retroSp', 336, 120], ['Danger space', 'dangerSp', 346, 300], ['Prevertebral space', 'prevertSp', 356, 430], ['Cervical vertebrae', 'vertebraeN', 400, 166], ['Spinal cord', 'cordN', 450, 240]];

const RETRO = [['colonAsc', 'native'], ['ileumR', 'native'], ['appendix', 'native'], ['spineR', 'wall'], ['discsR', 'wall'], ['psoasRt', 'organ'], ['psoasLt', 'organ'], ['ivcR', 'venous'], ['aortaR', 'arterial'], ['gerotaRt', 'wall'], ['kidRt', 'organ'], ['kidLt', 'organ'], ['hipJoint', 'wall']];
const retroLabels = [['Right kidney', 'kidRt', 232, 176], ["Gerota's fascia", 'gerotaRt', 196, 220], ['Ascending colon', 'colonAsc', 190, 320], ['Right psoas', 'psoasRt', 290, 300], ['Appendix', 'appendix', 216, 452], ['Hip joint', 'hipJoint', 250, 440],
  ['Aorta', 'aortaR', 346, 60], ['Lumbar spine', 'spineR', 340, 120], ['Left kidney', 'kidLt', 448, 166], ['Left psoas', 'psoasLt', 392, 300], ['Intervertebral disc', 'discsR', 350, 264]];

const SPINE = [['aortaS', 'arterial'], ['vbodies', 'organ'], ['discsS', 'wall'], ['canalAnt', 'wall'], ['epidAnt', 'flow'], ['epidPost', 'flow'], ['dura', 'wall'], ['cordS', 'bile'], ['cauda', 'bile'], ['lamina', 'organ'], ['spinous', 'organ'], ['skinBack', 'wall']];
const spineLabels = [['Aorta', 'aortaS', 150, 80], ['Vertebral body', 'vbodies', 240, 112], ['Disc', 'discsS', 240, 148], ['Anterior epidural', 'epidAnt', 320, 200],
  ['Spinal cord', 'cordS', 359, 120], ['Conus (≈ L1–L2)', 'cordS', 354, 300], ['Cauda equina', 'cauda', 356, 400], ['Dura / thecal sac', 'dura', 384, 60], ['Posterior epidural', 'epidPost', 396, 240], ['Lamina', 'lamina', 440, 184], ['Spinous process', 'spinous', 500, 280], ['Skin of back', 'skinBack', 562, 360]];

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'neck', name: 'Deep neck' }, { id: 'retro', name: 'Retroperitoneum' }, { id: 'spine', name: 'Spine' }];

export const views = [
  v({ id: 'normal-dneck', name: 'Deep neck spaces (sagittal)', category: 'reference', frame: 'dneck', ref: 'normal-dneck',
    desc: 'Sagittal schematic of the tongue, floor of mouth (submandibular space), tonsil, pharynx, larynx and trachea, with the retropharyngeal, danger and prevertebral spaces in front of the cervical spine continuing into the mediastinum.',
    caption: 'Behind the pharynx lie three potential spaces in front of the spine. The retropharyngeal space runs from the skull base to about the upper thoracic level. The danger space, just behind it, runs from the skull base to the diaphragm through the posterior mediastinum: infection here can track straight into the chest. The prevertebral space runs the length of the spine. In front, the submandibular space under the floor of the mouth is the site of Ludwig angina.',
    indication: 'Reference anatomy for deep neck infections.', layers: DNECK, labels: dneckLabels,
    table: T('Airway assessment first in any deep neck infection', 'CT neck with contrast; lateral neck X-ray shows prevertebral widening', '—'),
    impl: { access: ['Avoid blind nasal instrumentation when a retropharyngeal process is suspected'], imaging: ['Prevertebral soft tissue widening on a lateral neck film suggests retropharyngeal disease'], complications: [['Baseline anatomy', 'A']], redFlags: ['Stridor, drooling, trismus, muffled voice or neck stiffness with sore throat: deep neck infection, protect the airway'] } }),
  v({ id: 'ludwig', name: 'Ludwig angina (submandibular space)', category: 'neck', frame: 'dneck', ref: 'normal-dneck',
    desc: 'Bilateral cellulitis of the submandibular and sublingual spaces pushes the tongue upward and backward toward the airway.',
    caption: 'Usually from a lower molar dental infection; mixed oral flora including anaerobes. The space is bounded below by the mylohyoid and fascia, so swelling pushes the tongue up and back: drooling, dysphagia, a woody floor of mouth and airway obstruction that can develop rapidly. It spreads by fascial planes rather than forming a single drainable abscess early.',
    indication: 'Teaching view: airway emergency from dental infection.', layers: [...without(DNECK, 'floorMouth', 'tongue'), ['ludwig', 'collection'], ['tongueUp', 'organ']],
    labels: [...keep(dneckLabels, 'floorMouth', 'tongue'), ['Cellulitis', 'ludwig', 240, 226], ['Tongue pushed up', 'tongueUp', 250, 140]],
    effects: [ef('c', 200, 110, 'tongueUp', 'Airway obstruction', 'Tongue displacement and edema; can progress within hours.'), ef('p', 160, 240, 'ludwig', 'Spread', 'Along fascial planes to parapharyngeal and retropharyngeal spaces and the mediastinum.')],
    table: T('Secure the airway early (often awake fiberoptic intubation or surgical airway)', 'CT neck with contrast', 'Dental source control'),
    impl: { access: ['Airway first: an anesthesia/ENT-led plan; avoid sedation without airway backup'], imaging: ['CT shows gas, fluid and extent; do not lay the patient flat for imaging if the airway is threatened'],
      complications: [['Airway obstruction', 'E'], ['Descending mediastinitis', 'E'], ['Sepsis', 'E']], redFlags: ['Inability to lie flat, stridor or drooling'], tell: ['Airway status and dental source'] } }),
  v({ id: 'peritonsillar', name: 'Peritonsillar abscess', category: 'neck', frame: 'dneck', ref: 'normal-dneck',
    desc: 'A collection between the tonsil capsule and the pharyngeal constrictor, lateral to the tonsil.',
    caption: 'The commonest deep neck abscess in young adults. Severe sore throat, trismus, "hot potato" voice and uvular deviation. Spread laterally into the parapharyngeal space can involve the carotid sheath; internal jugular septic thrombophlebitis (Lemierre syndrome, often Fusobacterium) causes septic lung emboli.',
    indication: 'Teaching view: tonsillar infection and its spread.', layers: [...DNECK, ['periton', 'collection']],
    labels: [...keep(dneckLabels, 'tonsil'), ['Peritonsillar pus', 'periton', 306, 150]],
    effects: [ef('c', 270, 120, 'periton', 'Lateral spread', 'Parapharyngeal space and carotid sheath: Lemierre syndrome.')],
    table: T('Drainage (needle aspiration or incision) plus antibiotics', 'Clinical diagnosis; CT if deep extension suspected', 'Recurrence may prompt tonsillectomy'),
    impl: { access: ['ENT drainage; pain control and hydration'], imaging: ['CT neck if trismus prevents examination or deep spread is suspected'], complications: [['Airway compromise (rare)', 'E'], ['Parapharyngeal spread, Lemierre syndrome', 'E']], redFlags: ['Neck swelling along the jugular vein with fever and pulmonary nodules: Lemierre syndrome'] } }),
  v({ id: 'retropharyngeal', name: 'Retropharyngeal abscess and danger space spread', category: 'neck', frame: 'dneck', ref: 'normal-dneck',
    desc: 'A retropharyngeal collection behind the pharynx with spread down the danger space into the posterior mediastinum.',
    caption: 'In adults, usually after trauma (instrumentation, foreign body), spread from adjacent infection or in immunosuppression. Neck pain and stiffness, odynophagia and fever; widened prevertebral soft tissues on a lateral film. Extension into the danger space can produce descending necrotizing mediastinitis.',
    indication: 'Teaching view: retropharyngeal infection and mediastinitis.', layers: [...DNECK, ['rpAbscess', 'collection'], ['dangerSpread', 'collection']],
    labels: [...keep(dneckLabels, 'retroSp', 'dangerSp'), ['Retropharyngeal pus', 'rpAbscess', 340, 170], ['Danger space spread', 'dangerSpread', 346, 320]],
    effects: [ef('c', 300, 360, 'dangerSpread', 'Descending mediastinitis', 'Chest pain, widened mediastinum, sepsis; requires surgical drainage.')],
    table: T('Airway assessment; surgical drainage', 'CT neck and chest with contrast', 'Repeat imaging if not improving'),
    impl: { access: ['Image the chest as well as the neck'], imaging: ['Gas or fluid tracking below the thoracic inlet: mediastinitis'], complications: [['Airway obstruction', 'E'], ['Descending mediastinitis', 'E'], ['Vertebral osteomyelitis', 'L']], redFlags: ['Chest pain or new mediastinal widening with a neck infection'] } }),
  v({ id: 'normal-retro', name: 'Retroperitoneum and psoas', category: 'reference', frame: 'retro', ref: 'normal-retro',
    desc: 'Frontal schematic of the lumbar spine and discs, both psoas muscles running down to the hips, kidneys within Gerota\'s fascia, aorta, IVC, ascending colon, ileum and appendix.',
    caption: 'The psoas muscles arise from the lumbar vertebrae and discs and run down to the lesser trochanter. Their sheath is next to the spine, kidneys, ureters, colon, appendix and terminal ileum, so infection from any of these can reach it and track down to the groin and hip. The kidneys sit in perinephric fat within Gerota\'s fascia.',
    indication: 'Reference anatomy for retroperitoneal infection.', layers: RETRO, labels: retroLabels,
    table: T('—', 'CT abdomen and pelvis with contrast', '—'),
    impl: { access: ['Psoas sign: pain on hip extension suggests psoas irritation'], imaging: ['CT shows psoas enlargement, fluid or gas'], complications: [['Baseline anatomy', 'A']], redFlags: ['Fever, back or flank pain and a limp or hip flexion: think psoas abscess'] } }),
  v({ id: 'psoas-abscess', name: 'Psoas abscess', category: 'retro', frame: 'retro', ref: 'normal-retro',
    desc: 'An abscess within the right psoas, secondary to an infected lumbar disc, with possible spread to the groin and hip.',
    caption: 'Primary psoas abscess is hematogenous (S. aureus, often in people who inject drugs, diabetes, immunosuppression). Secondary abscess spreads from vertebral osteomyelitis/discitis (S. aureus, TB), Crohn disease, appendicitis, diverticulitis or the kidney (enteric organisms). Treatment combines drainage and pathogen-directed antibiotics; look for the source.',
    indication: 'Teaching view: sources and spread of psoas infection.', layers: [...RETRO, ['discInf', 'collection'], ['psoasAbsc', 'collection']],
    labels: [...keep(retroLabels, 'psoasRt', 'discsR'), ['Psoas abscess', 'psoasAbsc', 296, 300], ['Infected disc', 'discInf', 340, 208], ['Right psoas', 'psoasRt', 270, 400]],
    effects: [ef('c', 240, 300, 'psoasAbsc', 'Sources', 'Spine (most), bowel (Crohn, appendix, diverticula), kidney.'), ef('c', 380, 220, 'discInf', 'Vertebral osteomyelitis', 'MRI the spine; see spine views.')],
    table: T('Blood cultures; CT-guided drainage and culture', 'CT or MRI shows the collection and source', 'Repeat imaging if not improving'),
    impl: { access: ['Percutaneous drainage for most; surgery for complex or enteric-fistula cases'], imaging: ['MRI spine if the abscess abuts the vertebrae'], complications: [['Sepsis', 'E'], ['Septic hip arthritis', 'A'], ['Recurrence if source not controlled', 'L']], redFlags: ['Enteric organisms in the drainage: look for a bowel fistula'] },
    links: [L('id', 'anatomy', 'anat-discitis', 'Vertebral osteomyelitis')] }),
  v({ id: 'perinephric', name: 'Perinephric abscess', category: 'retro', frame: 'retro', ref: 'normal-retro',
    desc: 'Pus fills the perinephric fat within Gerota\'s fascia around the right kidney, here behind an obstructing stone.',
    caption: 'Usually a complication of pyelonephritis with obstruction (stones), diabetes or hematogenous S. aureus spread. Suspect it when pyelonephritis does not respond after several days of appropriate antibiotics. Gerota\'s fascia contains the infection initially; drainage is usually needed.',
    indication: 'Teaching view: complicated pyelonephritis.', layers: [...without(RETRO, 'kidRt'), ['perinephric', 'collection'], ['kidRt', 'organ'], ['stoneR', 'collection']],
    labels: [...keep(retroLabels, 'gerotaRt'), ['Perinephric pus', 'perinephric', 200, 140], ['Obstructing stone', 'stoneR', 262, 182]],
    effects: [ef('c', 180, 260, 'perinephric', 'Non-response', 'Persistent fever beyond about 3 days of therapy: image for abscess or obstruction.')],
    table: T('Drainage (percutaneous) and relief of obstruction', 'CT abdomen with contrast', 'Urology follow-up for stones'),
    impl: { access: ['Decompress obstruction (nephrostomy or stent) and drain the collection'], imaging: ['Ultrasound may miss it; CT is preferred'], complications: [['Sepsis', 'E'], ['Psoas extension', 'E']], redFlags: ['Pyelonephritis not improving after several days'] },
    links: [L('renal', 'anatomy', 'anat-nephrostomy', 'Nephrostomy (renal anatomy)')] }),
  v({ id: 'normal-spine', name: 'Spine and epidural space (sagittal)', category: 'reference', frame: 'spine', ref: 'normal-spine',
    desc: 'Sagittal schematic of thoracolumbar vertebral bodies and discs, the anterior and posterior epidural spaces, dura, spinal cord ending at the conus near L1–L2, cauda equina, laminae, spinous processes and the aorta in front.',
    caption: 'The epidural space lies between the dura and the bone: thin anteriorly, wider posteriorly with fat and a venous plexus, which is why epidural abscesses usually collect posteriorly. Discs in adults are largely avascular; infection usually starts in the vertebral endplate and spreads to the disc and adjacent vertebra.',
    indication: 'Reference anatomy for spinal infection.', layers: SPINE, labels: spineLabels,
    table: T('—', 'MRI with contrast of the whole spine when infection is suspected', '—'),
    impl: { access: ['Lumbar puncture through a suspected epidural abscess risks seeding the CSF'], imaging: ['MRI with gadolinium is the test of choice for vertebral osteomyelitis and epidural abscess'], complications: [['Baseline anatomy', 'A']], redFlags: ['Back pain with fever, new neurological deficit or bacteremia'] } }),
  v({ id: 'discitis', name: 'Vertebral osteomyelitis and discitis', category: 'spine', frame: 'spine', ref: 'normal-spine',
    desc: 'Infection destroys the endplates of two adjacent vertebral bodies and the intervening disc, with a small paraspinal (psoas) collection.',
    caption: 'Usually hematogenous (S. aureus most often), seeding the vascular endplate and spreading to the disc and the next vertebra. Back pain is the main symptom; fever is often absent. The IDSA 2015 guideline recommends blood cultures and MRI, and biopsy when cultures are negative before antibiotics if the patient is stable.',
    indication: 'Teaching view: native vertebral osteomyelitis.', layers: [...SPINE, ['discitis', 'collection'], ['discEndplate', 'collection'], ['psoasS', 'collection']],
    labels: [...keep(spineLabels, 'discsS'), ['Infected disc', 'discitis', 240, 220], ['Paraspinal abscess', 'psoasS', 176, 300]],
    effects: [ef('c', 280, 280, 'discitis', 'Epidural extension', 'Posterior extension compresses the cord or cauda equina.'), ef('p', 120, 240, 'psoasS', 'Psoas spread', 'Paraspinal and psoas abscesses.')],
    table: T('Blood cultures; image-guided biopsy if cultures negative and stable', 'MRI with contrast', 'Clinical and inflammatory marker trends; repeat MRI for non-response'),
    impl: { access: ['Hold antibiotics until cultures or biopsy are obtained only if the patient is stable and neurologically intact (IDSA 2015)'], imaging: ['MRI changes can lag clinical improvement; do not chase the image alone'],
      complications: [['Epidural abscess', 'E'], ['Psoas abscess', 'E'], ['Endocarditis as the source', 'E'], ['Deformity, instability', 'L']], redFlags: ['New weakness, numbness or bladder dysfunction: emergency MRI and surgical review'], tell: ['Blood culture results, neurological examination, echo findings'] } }),
  v({ id: 'epidural-abscess', name: 'Spinal epidural abscess', category: 'spine', frame: 'spine', ref: 'normal-spine',
    desc: 'A posterior epidural collection spans several levels and compresses the thecal sac and cord.',
    caption: 'Risk factors: injection drug use, diabetes, recent spinal procedures or surgery, bacteremia, vertebral osteomyelitis. The classic triad of back pain, fever and neurological deficit is often incomplete. Neurological outcome depends on the deficit at the time of decompression, so diagnosis must be fast (Darouiche 2006).',
    indication: 'Teaching view: spinal emergency.', layers: [...without(SPINE, 'cordS'), ['cordComp', 'bile'], ['sea', 'collection']],
    labels: [...keep(spineLabels, 'epidPost', 'cordS'), ['Epidural abscess', 'sea', 394, 220], ['Compressed cord', 'cordComp', 356, 200]],
    effects: [ef('c', 440, 240, 'sea', 'Cord compression', 'Weakness, sensory level, bowel and bladder dysfunction; ischemia from venous thrombosis.')],
    table: T('Blood cultures; urgent MRI; neurosurgery or spine surgery consultation', 'MRI with contrast of the whole spine (skip lesions)', 'Serial neurological examinations'),
    impl: { access: ['Do not perform a lumbar puncture through the region'], imaging: ['Image the entire spine: multifocal collections occur'],
      complications: [['Paralysis', 'E'], ['Sepsis', 'E'], ['Meningitis', 'E']], redFlags: ['Any new neurological deficit: emergency decompression discussion'], tell: ['Exact neurological findings and their timing'] } }),
  v({ id: 'spine-biopsy', name: 'CT-guided disc and vertebral biopsy', category: 'spine', frame: 'spine', ref: 'normal-spine',
    desc: 'Under CT guidance a needle passes from the back, lateral to the spinal canal, into an infected lumbar disc and the adjacent endplates to obtain tissue for culture and histology. The canal is crossed only in this flat sagittal drawing; the real path is posterolateral or through the pedicle.',
    caption: 'Vertebral osteomyelitis needs a microbiological diagnosis because treatment runs for about 6 weeks. If blood cultures (or Brucella serology where relevant) already identify a likely organism such as S. aureus, biopsy is usually not needed. Otherwise a CT- or fluoroscopy-guided biopsy of the disc and endplate is taken, ideally before antibiotics or after a pause of 1–2 weeks if the patient is stable. Send tissue for aerobic and anaerobic culture, fungal and mycobacterial culture and histology. If the first biopsy is negative, a repeat image-guided or open biopsy is often worthwhile.',
    indication: 'Suspected vertebral osteomyelitis or discitis without an organism from blood cultures; distinguishing infection from tumor or degenerative change.',
    layers: [...without(SPINE, 'discsS'), ['discsS', 'wall'], ['discitis', 'collection'], ['discEndplate', 'collection'], ['spBxNeedle', 'device'], ['spBxTip', 'device']],
    anast: [[534, 314, 'Skin entry (posterolateral)', 'port']],
    labels: [...keep(spineLabels, 'discsS'), ['Infected disc', 'discitis', 240, 220], ['Biopsy needle', 'spBxNeedle', 480, 300], ['Needle tip in disc', 'spBxTip', 268, 220]],
    effects: [ef('p', 250, 250, 'discitis', 'Organism-directed therapy', 'A positive culture lets a 6-week course target the organism instead of broad empirical therapy.'),
      ef('c', 400, 270, 'spBxNeedle', 'Nerve root irritation, bleeding', 'Uncommon; new radicular pain or weakness afterward needs review.'),
      ef('c', 240, 180, 'vbodies', 'False-negative culture', 'More likely after antibiotics; send histology too and consider repeat biopsy.')],
    table: T('Hold antibiotics if stable until tissue is taken (or pause 1–2 weeks); hold anticoagulants per IR', 'MRI with gadolinium shows disc, endplate and epidural involvement; CT plans the route', 'Cultures (including TB and fungal when risk factors), histology; ESR/CRP trend; repeat MRI only if not improving'),
    impl: { access: ['If the patient is septic or neurologically compromised, treat first; do not wait for biopsy', 'Ask for mycobacterial and fungal cultures when risk factors exist (TB exposure, immunosuppression, travel)'], imaging: ['MRI of the whole spine when epidural abscess is suspected; skip lesions occur'],
      complications: [['Bleeding, paraspinal hematoma', 'E'], ['Nerve root injury', 'E'], ['Non-diagnostic sample', 'A']],
      redFlags: ['New leg weakness, numbness or bladder change: epidural abscess or hematoma, urgent MRI and spine surgery'], tell: ['Blood culture results, antibiotic exposure before biopsy, tests requested on the sample'] } }),
];

// Device-infection index: curated links to device views elsewhere (no duplicated anatomy).
export const deviceIndex = [
  ['Pacemaker / ICD (pocket and leads)', 'cardio', 'anat-pm', 'Pocket erosion or bacteremia with a CIED usually means complete system removal (HRS 2017); TEE for lead vegetations.'],
  ['Prosthetic valve (surgical or TAVR)', 'cardio', 'anat-savr', 'Prosthetic valve endocarditis: blood cultures before antibiotics, TEE; early surgical review (AHA 2015).'],
  ['LVAD driveline and pump', 'cardio', 'anat-lvad', 'Driveline exit-site infection is common; deep pump infection needs long courses and VAD team input.'],
  ['Tunneled dialysis catheter', 'renal', 'anat-tunneled-cvc', 'Highest bloodstream infection risk of any dialysis access; tunnel infection requires removal.'],
  ['AV graft', 'renal', 'anat-avg-forearm', 'Graft infection often needs excision; an old thrombosed graft can be an occult source.'],
  ['PD catheter', 'renal', 'anat-pd-cath', 'Cloudy effluent = peritonitis; exit-site and tunnel infections can seed the peritoneum.'],
  ['Central venous catheter / PICC / port', 'devices', 'anat-ij-cvc', 'Catheter-related bloodstream infection: cultures from line and periphery; remove for S. aureus, Candida, Pseudomonas or tunnel infection.'],
  ['Urinary catheter, nephrostomy, stents', 'devices', 'anat-foley', 'Bacteriuria is expected; treat only symptomatic infection, and change long-standing catheters before culture.'],
  ['IVC filter', 'heme', 'anat-ivc-filter', 'Rarely infected; consider with persistent bacteremia and filter thrombus.'],
  ['Prosthetic joint', null, null, 'No view in the atlas. Early (< 3 months), delayed and late hematogenous infections differ in organisms and management (IDSA 2013).']
];

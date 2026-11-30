// Hematology anatomy views.
import { v, ef } from '../../build/author/anat.mjs';

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });

const HABDO = [['liverH', 'liver'], ['stomachH', 'native'], ['aortaH', 'arterial'], ['celiac', 'arterial'], ['splenicA', 'arterial'], ['ivcH', 'venous'], ['portal', 'venous'], ['splenicV', 'venous'],
  ['pancreasH', 'pancreas'], ['spleen', 'organ'], ['kidneyRH', 'organ'], ['kidneyLH', 'organ'], ['renalVRH', 'venous'], ['renalVLH', 'venous'], ['iliacVRH', 'venous'], ['iliacVLH', 'venous']];
const habdoLabels = [['Liver', 'liverH', 220, 90], ['Portal vein', 'portal', 310, 176], ['IVC', 'ivcH', 318, 240], ['Right kidney', 'kidneyRH', 214, 290], ['Right renal vein', 'renalVRH', 270, 278], ['Iliac veins', 'iliacVRH', 296, 420],
  ['Aorta', 'aortaH', 352, 60], ['Stomach', 'stomachH', 392, 120], ['Splenic artery', 'splenicA', 410, 128], ['Spleen', 'spleen', 484, 100], ['Splenic vein', 'splenicV', 410, 190], ['Pancreatic tail', 'pancreasH', 424, 176], ['Left renal vein', 'renalVLH', 400, 268], ['Left kidney', 'kidneyLH', 474, 290]];

const PELVIS = [['l4', 'organ'], ['l5', 'organ'], ['wingL', 'organ'], ['wingR', 'organ'], ['sacrum', 'organ'], ['crestL', 'wall'], ['crestR', 'wall'], ['siL', 'wall'], ['siR', 'wall'], ['hipL', 'organ'], ['hipR', 'organ'],
  ['sciaticL', 'bile'], ['sciaticR', 'bile'], ['sgaL', 'arterial'], ['sgaR', 'arterial'], ['psisL', 'anastP'], ['psisR', 'anastP']].map(([b, k]) => [b, k === 'anastP' ? 'collection' : k]);
const pelvisLabels = [['Iliac crest', 'crestL', 230, 60], ['Left PSIS', 'psisL', 300, 122], ['Left SI joint', 'siL', 322, 180], ['Sup. gluteal artery', 'sgaL', 300, 240], ['Sciatic nerve', 'sciaticL', 284, 340], ['Left hip', 'hipL', 232, 300],
  ['L5 vertebra', 'l5', 340, 66], ['Right PSIS', 'psisR', 380, 122], ['Sacrum', 'sacrum', 340, 200], ['Right hip', 'hipR', 448, 300], ['Right iliac wing', 'wingR', 460, 170]];

const NODES = [['bodyN', 'wall'], ['headN', 'wall'], ['spleenN', 'organ'], ['waldeyer', 'collection'], ['cervR', 'collection'], ['cervL', 'collection'], ['supraR', 'collection'], ['supraL', 'collection'], ['axR', 'collection'], ['axL', 'collection'],
  ['epiR', 'collection'], ['epiL', 'collection'], ['medN', 'collection'], ['paraAo', 'collection'], ['mesN', 'collection'], ['iliacR', 'collection'], ['iliacL', 'collection'], ['ingR', 'collection'], ['ingL', 'collection']];
const nodeLabels = [['Waldeyer ring', 'waldeyer', 340, 70], ['Cervical', 'cervR', 318, 104], ['R supraclavicular', 'supraR', 296, 124], ['Axillary', 'axR', 244, 170], ['Mediastinal / hilar', 'medN', 330, 182], ['Epitrochlear', 'epiR', 210, 262], ['Iliac', 'iliacR', 306, 366], ['Inguinal', 'ingR', 290, 412],
  ['L supraclavicular', 'supraL', 384, 124], ['Spleen', 'spleenN', 408, 254], ['Para-aortic', 'paraAo', 344, 296], ['Mesenteric', 'mesN', 376, 304]];

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'spleen', name: 'Spleen' }, { id: 'ivc', name: 'IVC filters' }, { id: 'marrow', name: 'Marrow' }];

export const views = [
  v({ id: 'normal-habdo', name: 'Spleen, splenic vessels and IVC', category: 'reference', frame: 'habdo', ref: 'normal-habdo',
    desc: 'Frontal schematic of the liver, stomach, spleen, splenic artery and vein, pancreatic tail, portal vein, kidneys, renal veins, IVC and iliac veins.',
    caption: 'The spleen lies in the left upper quadrant under ribs 9–11, against the stomach, left kidney, colon and the tail of the pancreas, which reaches the splenic hilum. The splenic artery runs along the upper pancreas from the celiac trunk; the splenic vein runs behind the pancreas to join the superior mesenteric vein as the portal vein. The renal veins enter the IVC at about L1–L2; the iliac veins join at about L5.',
    indication: 'Reference anatomy for splenic procedures and IVC filters.', layers: HABDO, labels: habdoLabels,
    table: T('—', 'Ultrasound or CT for spleen size; CT venography for IVC anatomy', '—'),
    impl: { access: ['The left renal vein is the usual landmark for infrarenal IVC filter placement'], imaging: ['Splenomegaly on exam: the tip becomes palpable below the left costal margin and moves down with inspiration'], complications: [['Baseline anatomy', 'A']], redFlags: ['Left upper quadrant pain with referred left shoulder pain (Kehr sign) after trauma or in infectious mononucleosis: splenic rupture'] } }),
  v({ id: 'splenomegaly', name: 'Splenomegaly and hypersplenism', category: 'spleen', frame: 'habdo', ref: 'normal-habdo',
    desc: 'An enlarged spleen extends down and across the abdomen toward the right iliac fossa.',
    caption: 'An enlarged spleen grows down and medially toward the umbilicus and right iliac fossa. Causes: portal hypertension (congestion), hemolysis (work hypertrophy), infection, infiltration (myeloproliferative neoplasms, lymphoma, storage disease). Hypersplenism sequesters platelets first, then white cells and red cells.',
    indication: 'Teaching view: causes and effects of splenic enlargement.', layers: [...without(HABDO, 'spleen'), ['spleenBig', 'organ']],
    labels: [...keep(habdoLabels, 'spleen'), ['Enlarged spleen', 'spleenBig', 490, 180]],
    effects: [ef('p', 480, 260, 'spleenBig', 'Sequestration', 'Thrombocytopenia (a third of platelets normally pool in the spleen, more with splenomegaly).'), ef('c', 520, 120, 'spleenBig', 'Rupture and infarction', 'Avoid contact sports with an enlarged spleen (e.g. infectious mononucleosis).')],
    table: T('Platelet transfusions increment poorly in hypersplenism', 'Ultrasound measures length; CT shows infiltration', 'Treat the cause'),
    impl: { access: ['Avoid left upper quadrant procedures without imaging when the spleen is large'], imaging: ['Massive splenomegaly: CML, myelofibrosis, lymphoma, visceral leishmaniasis, malaria, Gaucher disease'], complications: [['Cytopenias from sequestration', 'A'], ['Splenic infarction (left upper quadrant pain)', 'A'], ['Rupture', 'A']], redFlags: ['Sudden left upper quadrant pain with hypotension: rupture'] } }),
  v({ id: 'splenectomy', name: 'Splenectomy', category: 'spleen', frame: 'habdo', ref: 'normal-habdo',
    desc: 'The spleen is removed (usually laparoscopically) with the splenic artery and vein divided at the hilum; an accessory spleen is also sought.',
    caption: 'Splenectomy is done for trauma, refractory immune cytopenias, hereditary spherocytosis, splenic tumors and hypersplenism. The pancreatic tail lies at the hilum and can be injured. Accessory spleens (splenules) are common and, if missed, can cause relapse of ITP. Afterwards, the lifelong risk is overwhelming infection with encapsulated organisms.',
    indication: 'Trauma, refractory ITP or AIHA, hereditary spherocytosis, splenic tumors, hypersplenism.', layers: [...without(HABDO, 'spleen'), ['spleenGone', 'ghostOutline'], ['hilumClips', 'staple'], ['accessory', 'collection']],
    labels: [...keep(habdoLabels, 'spleen'), ['Spleen removed', 'spleenGone', 484, 100], ['Hilar clips', 'hilumClips', 448, 130], ['Accessory spleen', 'accessory', 470, 186]],
    effects: [ef('c', 520, 200, 'accessory', 'Missed accessory spleen', 'Persistent splenic function: Howell–Jolly bodies absent, ITP relapse.'), ef('c', 420, 220, 'pancreasH', 'Pancreatic tail injury', 'Leak or fistula: left upper quadrant collection, high drain amylase.'), ef('p', 540, 80, 'spleenGone', 'Asplenia', 'Thrombocytosis after surgery; Howell–Jolly bodies; lifelong infection risk.')],
    table: T('Vaccinate (ideally ≥ 2 weeks before elective surgery): pneumococcal, meningococcal, Hib; standby antibiotics', 'Howell–Jolly bodies on the smear confirm asplenia', 'Lifelong infection education; vaccine boosters per CDC guidance'),
    impl: { access: ['Follow current CDC/ACIP asplenia vaccine schedules; give an emergency antibiotic supply and education'], imaging: ['Look for residual or accessory splenic tissue if cytopenia relapses'],
      complications: [['Bleeding, pancreatic leak, subphrenic abscess', 'E'], ['Reactive thrombocytosis, portal/splenic vein thrombosis', 'E'], ['Overwhelming post-splenectomy infection (pneumococcus, meningococcus, Hib, Capnocytophaga after dog bites)', 'L'], ['Severe malaria and babesiosis', 'L']],
      redFlags: ['Fever in an asplenic patient: an emergency; blood cultures and immediate antibiotics (sepsis can progress within hours)'], tell: ['Date and indication, vaccination record'] } }),
  v({ id: 'pse', name: 'Partial splenic embolization', category: 'spleen', frame: 'habdo', ref: 'normal-habdo',
    desc: 'A catheter from the femoral artery reaches the splenic artery, and particles infarct part of the splenic parenchyma (usually the lower pole) to reduce sequestration.',
    caption: 'An alternative to splenectomy in hypersplenism (often cirrhosis) or before splenectomy in massive splenomegaly. Infarcting part of the spleen raises platelet counts while preserving immune function. Post-embolization syndrome (pain, fever, ileus) is common; abscess and rupture are uncommon.',
    indication: 'Hypersplenism with thrombocytopenia (cirrhosis), bleeding from splenic trauma.', layers: [...HABDO, ['pseCath', 'cannula'], ['pseInfarct', 'collection']], anast: [[446, 118, 'Catheter tip in splenic artery', 'tip']],
    labels: [...habdoLabels, ['Embolized pole', 'pseInfarct', 490, 166], ['Catheter', 'pseCath', 360, 400]],
    effects: [ef('p', 540, 160, 'pseInfarct', 'Platelets rise', 'Less sequestration within days.'), ef('c', 530, 210, 'pseInfarct', 'Post-embolization syndrome', 'Pain, fever, nausea for days; abscess is uncommon.')],
    table: T('Femoral arterial access; prophylactic antibiotics per protocol', 'Wedge-shaped infarct on CT', 'Platelet count; imaging if fever persists'),
    impl: { access: ['Groin puncture site checks as for any angiography'], imaging: ['Expected: wedge-shaped non-enhancing area; gas within it may be normal early but raises abscess concern later'], complications: [['Post-embolization syndrome', 'E'], ['Splenic abscess', 'E'], ['Portal or splenic vein thrombosis', 'E']], redFlags: ['Persistent fever and pain beyond the first week: abscess'] } }),
  v({ id: 'ivc-filter', name: 'Infrarenal IVC filter', category: 'ivc', frame: 'habdo', ref: 'normal-habdo',
    desc: 'A conical retrievable filter sits in the infrarenal IVC with its apex just below the renal veins and its legs anchored in the cava wall.',
    caption: 'Filters trap emboli from the leg and pelvic veins. They are mainly for patients with acute proximal DVT or PE who cannot be anticoagulated. They do not treat the clot and increase later DVT risk; retrievable filters should be removed once anticoagulation is possible (SIR 2020). The apex has a hook for snare retrieval from the jugular approach.',
    indication: 'Acute VTE with a contraindication to anticoagulation.', layers: [...HABDO, ['filter', 'device'], ['filterHook', 'device']], anast: [[318, 298, 'Filter apex and retrieval hook', 'part']],
    labels: [...keep(habdoLabels, 'ivcH'), ['IVC filter', 'filter', 318, 330], ['Retrieval hook', 'filterHook', 318, 298], ['IVC', 'ivcH', 318, 220]],
    effects: [ef('p', 270, 330, 'filter', 'Traps emboli', 'Prevents large emboli reaching the lungs; does not stop clot formation.'), ef('c', 370, 340, 'filter', 'Long-term risks', 'Recurrent DVT, filter thrombosis, strut perforation, migration, fracture.')],
    table: T('Start anticoagulation as soon as the contraindication resolves', 'Filter below the renal veins on CT or X-ray', 'Plan retrieval: track every filter'),
    impl: { access: ['A filter is not a substitute for anticoagulation; restart anticoagulation when safe'], imaging: ['Filter apex should point toward the heart, centered in the cava; tilt or strut penetration on CT'],
      complications: [['Access-site thrombosis', 'E'], ['Recurrent DVT', 'L'], ['Filter thrombosis / IVC occlusion', 'L'], ['Strut perforation, fracture, migration', 'L'], ['Failed retrieval (tilt, embedding)', 'L']],
      redFlags: ['New bilateral leg swelling with a filter in place: IVC thrombosis'], tell: ['Filter type, date placed, retrieval plan'] },
    links: [L('devices', 'anatomy', 'anat-femoral', 'Femoral lines (devices)')] }),
  v({ id: 'ivc-filter-comp', name: 'IVC filter complications', category: 'ivc', frame: 'habdo', ref: 'ivc-filter',
    desc: 'A tilted filter with one strut penetrating the cava wall and thrombus filling the filter cone.',
    caption: 'Filters left in place accumulate problems: thrombus within the filter, which can extend up to the renal veins or occlude the cava; tilt, which makes retrieval hard; and strut penetration into adjacent structures (aorta, duodenum, vertebra), usually asymptomatic but occasionally painful or bleeding.',
    indication: 'Teaching view: complications of retained filters.', layers: [...HABDO, ['filterClot', 'collection'], ['filterTilt', 'device'], ['strutOut', 'device']],
    labels: [...keep(habdoLabels, 'ivcH'), ['Thrombus in filter', 'filterClot', 318, 340], ['Tilted filter', 'filterTilt', 330, 300], ['Strut through wall', 'strutOut', 296, 358], ['IVC', 'ivcH', 318, 220]],
    effects: [ef('c', 270, 360, 'filterClot', 'Caval thrombosis', 'Bilateral leg swelling; may extend to renal veins (AKI).'), ef('c', 380, 320, 'strutOut', 'Penetration', 'Into duodenum, aorta or vertebra; usually silent on CT.')],
    table: T('Anticoagulate if able; specialist retrieval', 'Tilt > 15° or strut penetration on CT', 'Advanced retrieval at experienced centers'),
    impl: { access: ['Ask whether the filter is still needed at every encounter'], imaging: ['CT venography for suspected filter thrombosis or penetration'], complications: [['IVC thrombosis', 'L'], ['Strut penetration', 'L'], ['Filter fracture and embolization', 'L']], redFlags: ['Flank pain with hematuria or new AKI: thrombus extending into renal veins'] } }),
  v({ id: 'normal-pelvis', name: 'Posterior pelvis (marrow biopsy landmarks)', category: 'reference', frame: 'pelvis', ref: 'normal-pelvis',
    desc: 'Posterior view of the lumbar spine, sacrum, iliac wings with iliac crests, posterior superior iliac spines, sacroiliac joints, hips, superior gluteal arteries and sciatic nerves.',
    caption: 'The posterior superior iliac spine (PSIS) is felt under the skin dimples above the buttocks, at the medial end of the iliac crest. It has thick marrow-rich bone and is away from major vessels and nerves, which run lower through the greater sciatic notch (superior gluteal artery, sciatic nerve). This is why bone marrow aspiration and biopsy are usually done at the PSIS.',
    indication: 'Reference anatomy for bone marrow sampling.', layers: PELVIS, labels: pelvisLabels,
    table: T('—', '—', '—'),
    impl: { access: ['Patient lies prone or lateral decubitus; palpate the PSIS before marking'], imaging: ['CT guidance for obese patients or when landmarks cannot be felt'], complications: [['Baseline anatomy', 'A']], redFlags: ['Severe buttock pain or leg weakness after a procedure in this region: hematoma or nerve injury'] } }),
  v({ id: 'bm-biopsy', name: 'Bone marrow aspiration and trephine biopsy', category: 'marrow', frame: 'pelvis', ref: 'normal-pelvis',
    desc: 'A biopsy needle enters the right posterior superior iliac spine and is directed toward the anterior superior iliac spine within the iliac bone.',
    caption: 'After local anesthetic to the periosteum, the aspirate (liquid marrow for smears, flow cytometry, cytogenetics, molecular tests) and the trephine core (architecture, cellularity, fibrosis, infiltration) are taken through the same skin site. A "dry tap" suggests fibrosis or packed marrow. The sternum is used only for aspiration, never for trephine biopsy.',
    indication: 'Unexplained cytopenias, suspected leukemia, lymphoma or myeloma staging, fever of unknown origin with cytopenias, storage diseases.', layers: [...PELVIS, ['bmNeedle', 'device'], ['bmCore', 'device']], anast: [[386, 116, 'Entry at PSIS', 'port']],
    labels: [...keep(pelvisLabels, 'psisR'), ['Biopsy needle', 'bmNeedle', 420, 60], ['Entry at right PSIS', 'psisR', 380, 122]],
    effects: [ef('c', 420, 200, 'rpHematoma', 'Bleeding', 'Usually minor; retroperitoneal hematoma is rare (thrombocytopenia, anticoagulation, needle through the inner table).'), ef('c', 280, 260, 'sgaL', 'Vessel and nerve injury', 'Rare when the PSIS is used; risk rises with low, lateral punctures.')],
    table: T('Check platelets and anticoagulants; most can proceed with thrombocytopenia with local pressure', 'Not routinely imaged', 'Pressure dressing; check the site'),
    impl: { access: ['Severe thrombocytopenia is usually not a contraindication with adequate pressure; follow local policy for anticoagulants and platelet thresholds'], imaging: ['CT if hip or buttock pain and a falling hemoglobin after the procedure'],
      complications: [['Local pain, bleeding', 'E'], ['Retroperitoneal hematoma (rare)', 'E'], ['Infection (rare)', 'E']], redFlags: ['Hypotension, falling hemoglobin and back or groin pain after biopsy: retroperitoneal bleeding'], tell: ['Which tests were sent from the aspirate and whether the core was adequate'] } }),
  v({ id: 'node-regions', name: 'Lymph node regions', category: 'reference', frame: 'nodes', ref: 'node-regions',
    desc: 'Frontal body outline showing palpable and deep lymph node regions: Waldeyer ring, cervical, supraclavicular, axillary, epitrochlear, mediastinal and hilar, para-aortic, mesenteric, iliac and inguinal, with the spleen.',
    caption: 'Lymphoma staging counts involved regions above and below the diaphragm. The spleen counts as lymphatic tissue. Left supraclavicular (Virchow) nodes drain the thoracic duct and suggest abdominal malignancy; right supraclavicular nodes drain the mediastinum and lungs. Epitrochlear nodes are rarely enlarged and suggest lymphoma, sarcoidosis or infection of the hand.',
    indication: 'Reference for lymphadenopathy and lymphoma staging.', layers: NODES, labels: nodeLabels,
    effects: [ef('c', 420, 140, 'supraL', 'Virchow node', 'Left supraclavicular: abdominal or pelvic malignancy via the thoracic duct.')],
    table: T('Excisional or core biopsy preferred over FNA for suspected lymphoma', 'PET-CT for staging in most lymphomas', '—'),
    impl: { access: ['For suspected lymphoma, obtain enough tissue (excisional or core) for architecture and molecular testing'], imaging: ['PET-CT stages FDG-avid lymphomas and assesses response'], complications: [['Baseline anatomy', 'A']], redFlags: ['Hard, fixed, enlarging or supraclavicular nodes, or nodes with B symptoms (fever, night sweats, weight loss): biopsy'] } })
];

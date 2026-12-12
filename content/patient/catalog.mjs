// Patient Education Diagrams catalog: the single source for every built-in diagram, its category,
// search keywords, featured topics and collections. build/patient-diagrams.mjs renders each entry.
import * as X from './d-crr.mjs';
import * as G from './d-gien.mjs';
import * as N from './d-nrm.mjs';
import * as L from './d-ltd.mjs';
import * as GI from './d-gi.mjs';
import { surgery, surgeryCollections, surgeryGroups } from './d-surg.mjs';

export const SITE = 'IM Physiology & Anatomy Atlas';

export const categories = [
  { name: 'Cardiovascular', system: 'Heart and blood vessels', description: 'Heart, coronary arteries, valves, conduction, aorta and peripheral circulation.' },
  { name: 'Pulmonary', system: 'Lungs and airways', description: 'Airways, alveoli, pleura, gas exchange and common lung diseases.' },
  { name: 'Renal', system: 'Kidneys and urinary tract', description: 'Kidney structure, the nephron, chronic kidney disease, dialysis, fluids and electrolytes.' },
  { name: 'Gastroenterology', system: 'Digestive system and liver', description: 'Esophagus to colon, liver, gallbladder, pancreas, bleeding and cirrhosis.' },
  { name: 'Endocrine', system: 'Hormones and glands', description: 'Thyroid, pituitary, adrenal glands, diabetes and calcium balance.' },
  { name: 'Hematology', system: 'Blood and bone marrow', description: 'Bone marrow, blood cell production, clotting, anemia and iron.' },
  { name: 'Infectious Disease', system: 'Immune system and infection', description: 'Immune organs, lymphatics, inflammation, sepsis and vaccines.' },
  { name: 'Neurology', system: 'Brain and nerves', description: 'Brain, cranial nerves, stroke, spinal cord and the autonomic nervous system.' },
  { name: 'Rheumatology', system: 'Joints and autoimmune disease', description: 'Joints, synovium, rheumatoid arthritis and autoimmune inflammation.' },
  { name: 'Musculoskeletal', system: 'Bones and muscles', description: 'Skeleton, muscles, spine, osteoporosis and fracture healing.' },
  { name: 'Dermatology', system: 'Skin', description: 'Skin layers, pressure injuries and melanoma warning signs.' },
  { name: 'General Internal Medicine', system: 'Whole body', description: 'Whole-body anatomy, organ systems and body outlines.' },
  { name: 'Lines, Tubes & Drains', system: 'Lines, tubes, drains and devices', description: 'Where IV lines, feeding and breathing tubes, drains, catheters, shunts and implanted devices sit in the body.' },
  { name: 'Surgery & Procedures', system: 'Operations and procedures', description: 'Every operation and procedure in the surgical anatomy atlas, traced in the same line-art style: what is removed, rerouted, joined or implanted. Pick a body system to narrow the list.', groups: surgeryGroups.map(g => ({ name: g.name, description: g.description })) }
];
const SYS = Object.fromEntries(categories.map(c => [c.name, c.system]));

const list = [];
/** D(id, title, category, art, description, keywords, {type, topics, starter, prompt}) */
const D = (id, title, category, art, description, keywords = [], o = {}) => list.push({ id, title, category, system: SYS[category], art, description, keywords, type: o.type || 'diagram', topics: o.topics || [], starter: !!o.starter, prompt: o.prompt, group: o.group });

// ---- Cardiovascular (10)
D('heart-anatomy', 'Heart Anatomy', 'Cardiovascular', X.heartAnatomy, 'Four-chamber heart with valves and great vessels.', ['heart', 'valves', 'atrium', 'ventricle', 'aorta'], { starter: true, topics: ['heart-failure', 'cad', 'atrial-fibrillation'] });
D('coronary-circulation', 'Coronary Artery Anatomy', 'Cardiovascular', X.coronary, 'The arteries that feed the heart muscle: left main, LAD, circumflex and right coronary.', ['coronary', 'LAD', 'circumflex', 'RCA', 'heart attack', 'stent'], { starter: true, topics: ['cad'] });
D('cardiac-chambers', 'Cardiac Chambers and Blood Flow', 'Cardiovascular', X.chambers, 'Path of blood through the right heart, lungs, left heart and body.', ['chambers', 'blood flow', 'circulation'], { topics: ['heart-failure'] });
D('cardiac-conduction', 'Cardiac Conduction System', 'Cardiovascular', X.conduction, 'The heart’s electrical wiring: SA node, AV node, His bundle and bundle branches.', ['conduction', 'SA node', 'AV node', 'arrhythmia', 'pacemaker', 'heart block'], { topics: ['atrial-fibrillation'] });
D('aortic-anatomy', 'Aortic Anatomy', 'Cardiovascular', X.aorta, 'Aortic root, arch and the branches to the head and arms.', ['aorta', 'aneurysm', 'dissection', 'arch'], {});
D('peripheral-arteries', 'Peripheral Arterial System', 'Cardiovascular', X.arteries, 'Main arteries of the body and the pulse points.', ['arteries', 'PAD', 'pulses', 'peripheral artery disease', 'claudication'], {});
D('venous-circulation', 'Venous Circulation', 'Cardiovascular', X.veins, 'Main veins returning blood to the heart, deep and superficial.', ['veins', 'venous', 'vena cava', 'varicose'], { topics: ['dvt'] });
D('dvt', 'Deep Vein Thrombosis', 'Cardiovascular', X.dvt, 'Leg veins with a clot and how it can travel to the lungs as a pulmonary embolism.', ['DVT', 'clot', 'pulmonary embolism', 'PE', 'blood thinner', 'anticoagulation'], { topics: ['dvt', 'pe'] });
// ---- Pulmonary (8)
D('lung-anatomy', 'Lung Anatomy', 'Pulmonary', X.lungAnatomy, 'Lobes of both lungs, trachea and main bronchi.', ['lungs', 'lobes', 'trachea', 'bronchi'], { starter: true, topics: ['copd', 'asthma', 'pneumonia'] });
D('bronchial-tree', 'Bronchial Tree', 'Pulmonary', X.bronchialTree, 'Branching airways from the trachea to the lobar bronchi.', ['bronchi', 'airways', 'bronchoscopy'], {});
D('alveolus', 'Alveolus Anatomy', 'Pulmonary', X.alveolus, 'Air sacs at the end of the airways with their capillary network.', ['alveoli', 'air sacs', 'capillary', 'surfactant'], { topics: ['pneumonia'] });
D('gas-exchange', 'Gas Exchange', 'Pulmonary', X.gasExchange, 'Oxygen entering and carbon dioxide leaving the blood across the alveolar wall.', ['oxygen', 'carbon dioxide', 'gas exchange', 'hypoxemia'], { topics: ['copd', 'pneumonia', 'pe'] });
D('copd', 'COPD Explanation', 'Pulmonary', X.copd, 'Healthy versus COPD airways and air sacs.', ['COPD', 'emphysema', 'chronic bronchitis', 'inhalers', 'smoking'], { topics: ['copd'] });
D('asthma', 'Asthma Pathophysiology', 'Pulmonary', X.asthma, 'Normal airway versus an asthma flare.', ['asthma', 'bronchospasm', 'inhaler', 'triggers', 'wheeze'], { topics: ['asthma'] });
D('pleura', 'Pleural Anatomy', 'Pulmonary', X.pleura, 'The lung lining, chest wall lining and the pleural space between them.', ['pleura', 'effusion', 'pneumothorax', 'chest tube'], { topics: ['pneumonia'] });
// ---- Renal (8)
D('kidney-anatomy', 'Kidney Anatomy', 'Renal', X.kidney, 'Kidney cut in half: cortex, medulla, calyces, pelvis, ureter and renal vessels.', ['kidney', 'renal', 'ureter', 'cortex'], { starter: true, topics: ['ckd'] });
D('nephron', 'Nephron Anatomy', 'Renal', X.nephron, 'The kidney’s filtering unit: glomerulus, tubules, loop of Henle and collecting duct.', ['nephron', 'glomerulus', 'tubule', 'loop of Henle'], { starter: true, topics: ['ckd'] });
D('glomerulus', 'Glomerulus Structure', 'Renal', X.glomerulus, 'Capillary loops inside Bowman’s capsule and the three-layer filtration barrier.', ['glomerulus', 'podocyte', 'proteinuria', 'glomerulonephritis'], {});
D('dialysis-overview', 'Dialysis Overview', 'Renal', X.dialysis, 'Hemodialysis and peritoneal dialysis side by side.', ['dialysis', 'hemodialysis', 'peritoneal', 'fistula', 'ESKD'], { topics: ['dialysis', 'ckd'] });
// ---- Gastroenterology (10)
D('esophagus', 'Esophagus', 'Gastroenterology', GI.esophagusFull, 'The swallowing tube, its two sphincters and the diaphragm.', ['esophagus', 'reflux', 'GERD', 'swallowing', 'dysphagia'], {});
D('stomach', 'Stomach', 'Gastroenterology', GI.stomachFull, 'Regions of the stomach and its connection to the duodenum.', ['stomach', 'ulcer', 'gastritis', 'pylorus'], { topics: ['gi-bleeding'] });
D('liver-anatomy', 'Liver Anatomy', 'Gastroenterology', GI.liverFull, 'Liver with the portal vein, hepatic veins and spleen.', ['liver', 'portal vein', 'hepatic vein', 'hepatitis'], { starter: true, topics: ['cirrhosis'] });
D('biliary-tree', 'Biliary Tree', 'Gastroenterology', GI.biliary, 'Bile ducts, gallbladder and the opening into the duodenum.', ['bile duct', 'gallbladder', 'gallstones', 'ERCP', 'jaundice'], {});
D('pancreas', 'Pancreas', 'Gastroenterology', GI.pancreasFull, 'Head, body and tail of the pancreas with the pancreatic and bile ducts.', ['pancreas', 'pancreatitis', 'insulin'], { topics: ['diabetes'] });
D('small-bowel', 'Small Bowel', 'Gastroenterology', GI.smallBowelFull, 'Duodenum, jejunum and ileum, where most digestion and absorption happen.', ['small intestine', 'duodenum', 'jejunum', 'ileum'], {});
D('colon', 'Colon', 'Gastroenterology', GI.colonFull, 'Large intestine from cecum to rectum.', ['colon', 'large intestine', 'colonoscopy', 'rectum'], { topics: ['gi-bleeding'] });
D('gi-bleeding', 'GI Bleeding Localization', 'Gastroenterology', GI.giBleedFull, 'Upper versus lower GI tract, divided at the ligament of Treitz.', ['GI bleed', 'melena', 'hematochezia', 'endoscopy'], { topics: ['gi-bleeding'] });
D('portal-hypertension', 'Portal Hypertension', 'Gastroenterology', GI.portalFull, 'Portal venous system with the effects of raised pressure: varices, ascites and a large spleen.', ['portal hypertension', 'varices', 'ascites', 'TIPS', 'splenomegaly'], { topics: ['cirrhosis', 'gi-bleeding'] });
// ---- Endocrine (8)
D('thyroid-anatomy', 'Thyroid Anatomy', 'Endocrine', G.thyroid, 'Thyroid lobes and isthmus, parathyroid glands, voice nerve and neck landmarks.', ['thyroid', 'parathyroid', 'goiter', 'nodule', 'thyroidectomy'], { starter: true });
D('pituitary', 'Pituitary Gland', 'Endocrine', G.pituitary, 'Pituitary in the sella with the hypothalamus and optic chiasm.', ['pituitary', 'hypothalamus', 'sella', 'adenoma'], {});
D('adrenal', 'Adrenal Glands', 'Endocrine', G.adrenal, 'Adrenal glands on the kidneys with their veins and nearby organs.', ['adrenal', 'cortisol', 'aldosterone', 'adrenaline'], {});
// ---- Hematology (6)
D('bone-marrow', 'Bone Marrow', 'Hematology', G.marrow, 'Long bone with the marrow cavity and the cells inside it.', ['bone marrow', 'biopsy', 'stem cells'], {});
D('hemoglobin', 'Hemoglobin Physiology', 'Hematology', G.hemoglobin, 'Red blood cell shape and the four-chain hemoglobin molecule.', ['hemoglobin', 'red blood cell', 'oxygen', 'heme'], {});
// ---- Infectious Disease (5)
D('immune-system', 'Immune System Anatomy', 'Infectious Disease', G.immune, 'Immune organs: tonsils, thymus, lymph nodes, spleen, gut lymph tissue and marrow.', ['immune system', 'spleen', 'thymus', 'lymph nodes'], {});
D('lymphatic-system', 'Lymphatic System', 'Infectious Disease', G.lymphatic, 'Lymph node regions of the body and the spleen.', ['lymph nodes', 'lymphatic', 'lymphoma', 'swollen glands'], {});
// ---- Neurology (8)
D('brain-anatomy', 'Brain Anatomy', 'Neurology', N.brain, 'Side view of the brain: lobes, cerebellum and brainstem.', ['brain', 'lobes', 'cerebellum', 'brainstem'], { starter: true, topics: ['stroke', 'dementia'] });
D('cranial-nerves', 'Cranial Nerves', 'Neurology', N.cranialNerves, 'The twelve cranial nerves leaving the brainstem and what each does.', ['cranial nerves', 'brainstem', 'facial nerve', 'vagus'], {});
D('stroke-localization', 'Brain Artery Territories (Stroke)', 'Neurology', N.strokeWS, 'Axial brain slice showing the areas supplied by the anterior, middle and posterior cerebral arteries.', ['stroke', 'MCA', 'ACA', 'PCA', 'TIA', 'territories'], { topics: ['stroke'] });
D('cerebral-circulation', 'Cerebral Circulation', 'Neurology', N.willis, 'The arteries at the base of the brain (circle of Willis).', ['circle of Willis', 'carotid', 'basilar', 'aneurysm'], { topics: ['stroke'] });
D('spinal-cord', 'Spinal Cord', 'Neurology', N.spinalCord, 'Cross-section of the spinal cord with nerve roots.', ['spinal cord', 'nerve roots', 'myelopathy', 'radiculopathy'], {});
D('peripheral-nervous-system', 'Peripheral Nervous System', 'Neurology', N.pns, 'Brain, spinal cord and the main nerves of the arms and legs.', ['nerves', 'neuropathy', 'sciatic', 'median nerve'], { topics: ['diabetes'] });
D('synapse', 'Synapse Physiology', 'Neurology', N.synapse, 'Nerve ending, neurotransmitter release and receptors.', ['synapse', 'neurotransmitter', 'dopamine', 'acetylcholine'], { topics: ['dementia'] });
// ---- Rheumatology (5)
D('joint-anatomy', 'Joint Anatomy', 'Rheumatology', N.joint, 'Knee joint with bones, cartilage, menisci and tendons.', ['knee', 'joint', 'cartilage', 'meniscus', 'osteoarthritis'], {});
D('synovial-joint', 'Synovial Joint', 'Rheumatology', N.synovialJoint, 'Generic joint showing cartilage, synovial lining, fluid and capsule.', ['synovium', 'joint fluid', 'arthritis', 'capsule'], {});
D('rheumatoid-arthritis', 'Rheumatoid Arthritis', 'Rheumatology', N.ra, 'Healthy joint versus rheumatoid arthritis.', ['rheumatoid arthritis', 'RA', 'pannus', 'DMARD', 'methotrexate'], {});
// ---- Musculoskeletal (5)
D('skeletal-anatomy', 'Skeletal Anatomy', 'Musculoskeletal', N.skeletal, 'Whole skeleton with the major bones named in plain language.', ['skeleton', 'bones', 'femur', 'pelvis'], { topics: ['osteoporosis'] });
D('muscle-groups', 'Major Muscle Groups', 'Musculoskeletal', N.muscles, 'Front view of the main muscle groups.', ['muscles', 'quadriceps', 'deltoid', 'exercise'], {});
D('spine-anatomy', 'Spine Anatomy', 'Musculoskeletal', N.spine, 'Side view of the spine: cervical, thoracic and lumbar vertebrae, discs and sacrum.', ['spine', 'vertebrae', 'disc', 'back pain', 'lumbar'], { starter: true, topics: ['osteoporosis'] });
D('osteoporosis', 'Osteoporosis Counseling', 'Musculoskeletal', N.osteoporosis, 'Healthy versus osteoporotic bone.', ['osteoporosis', 'DEXA', 'T-score', 'bisphosphonate', 'fracture'], { topics: ['osteoporosis'] });
D('fracture-healing', 'Fracture Healing', 'Musculoskeletal', N.fracture, 'The four stages of bone healing.', ['fracture', 'callus', 'bone healing', 'cast'], { topics: ['osteoporosis'] });
// ---- Dermatology (4)
D('skin-anatomy', 'Skin Anatomy', 'Dermatology', N.skin, 'Skin section with hair follicle, sweat gland, vessels and nerve.', ['skin', 'hair follicle', 'sweat gland', 'dermis'], {});
D('skin-layers', 'Skin Layers', 'Dermatology', N.skinLayers, 'Epidermis, dermis, fat, fascia and muscle.', ['skin layers', 'epidermis', 'dermis', 'subcutaneous'], {});
D('pressure-injury-stages', 'Pressure Injury Stages', 'Dermatology', N.pressureStages, 'Stages 1 to 4 of a pressure injury in cross-section.', ['pressure injury', 'bed sore', 'pressure ulcer', 'wound'], {});
D('melanoma-abcde', 'Melanoma ABCDE Warning Signs', 'Dermatology', N.abcde, 'ABCDE warning signs of melanoma compared with a common mole.', ['melanoma', 'ABCDE', 'mole', 'skin cancer'], {});
// ---- General Internal Medicine (7)
D('general-anatomy', 'General Human Anatomy', 'General Internal Medicine', N.generalAnatomy, 'Front-view body outline with the major organs in place.', ['anatomy', 'organs', 'body'], { starter: true });
D('organ-systems', 'Organ Systems Overview', 'General Internal Medicine', N.organSystems, 'Six organ systems shown on small body outlines.', ['organ systems', 'body systems'], {});
D('symptom-map', 'Body Outline (Front and Back)', 'General Internal Medicine', N.symptomMap, 'Front and back body outlines for marking symptoms, pain or rashes.', ['symptoms', 'pain map', 'body outline'], {});

// ---- Lines, Tubes & Drains (28)
const LTD = 'Lines, Tubes & Drains';
D('breathing-tube', 'Breathing Tube (Endotracheal Tube)', LTD, L.ett, 'Breathing tube through the mouth into the windpipe, with its balloon cuff and tip above where the airway splits.', ['ETT', 'intubation', 'ventilator', 'breathing tube', 'endotracheal'], { topics: ['icu'] });
D('tracheostomy', 'Tracheostomy Tube', LTD, L.trach, 'Tracheostomy tube in the windpipe below the voice box, with neck plate and cuff (side view).', ['tracheostomy', 'trach', 'airway', 'ventilator'], { topics: ['icu'] });
D('ng-tube', 'Nasogastric (NG) Tube', LTD, L.ng, 'Tube from the nose down the esophagus into the stomach, for feeding, medicines or drainage.', ['NG tube', 'nasogastric', 'feeding tube', 'Dobhoff', 'suction'], { topics: ['feeding'] });
D('nj-tube', 'Nasojejunal (NJ) Tube', LTD, L.nj, 'Feeding tube from the nose through the stomach and duodenum into the small bowel.', ['NJ tube', 'nasojejunal', 'post-pyloric', 'feeding tube'], { topics: ['feeding'] });
D('g-tube', 'Gastrostomy Tube (G-tube / PEG)', LTD, L.gtube, 'Feeding tube through the belly wall into the stomach, held by inner and outer bumpers.', ['PEG', 'G-tube', 'gastrostomy', 'feeding tube'], { topics: ['feeding'] });
D('gj-tube', 'Gastrojejunostomy Tube (GJ / PEG-J)', LTD, L.gjtube, 'Stomach tube with an extension into the small bowel: one port vents the stomach, the other feeds.', ['GJ tube', 'PEG-J', 'jejunal extension', 'feeding tube'], { topics: ['feeding'] });
D('j-tube', 'Jejunostomy Tube (J-tube)', LTD, L.jtube, 'Feeding tube placed directly into the small bowel through the belly wall.', ['J-tube', 'jejunostomy', 'feeding tube'], { topics: ['feeding'] });
D('ostomy', 'Ostomies (Ileostomy and Colostomy)', LTD, L.ostomy, 'End ileostomy, loop ileostomy, end colostomy and continent ileostomy, showing how the bowel meets the skin.', ['ostomy', 'stoma', 'ileostomy', 'colostomy', 'bag'], {});
D('tips', 'TIPS Shunt', LTD, GI.tipsFull, 'Stent through the liver connecting the portal vein to a hepatic vein to lower portal pressure.', ['TIPS', 'shunt', 'portal hypertension', 'cirrhosis', 'stent'], { topics: ['cirrhosis'] });
D('central-line-ij', 'Central Line (Neck)', LTD, L.ijLine, 'Central venous catheter entering the jugular vein in the neck, with its tip near the heart.', ['central line', 'CVC', 'internal jugular', 'triple lumen'], { topics: ['icu'] });
D('picc-line', 'PICC Line', LTD, L.picc, 'Peripherally inserted central catheter running from an arm vein to near the heart.', ['PICC', 'IV', 'long-term antibiotics', 'central line'], { topics: ['iv-access'] });
D('port', 'Implanted Port (Port-a-Cath)', LTD, L.port, 'Port under the chest skin with a catheter into the large vein near the heart.', ['port', 'port-a-cath', 'chemotherapy', 'mediport'], { topics: ['iv-access'] });
D('femoral-lines', 'Femoral Lines (Groin)', LTD, L.femoral, 'Central line in the groin vein and arterial line in the groin artery.', ['femoral line', 'arterial line', 'groin', 'central line'], { topics: ['icu'] });
D('dialysis-catheter', 'Tunneled Dialysis Catheter', LTD, L.hdCath, 'Dialysis catheter tunneled under the chest skin into the jugular vein, with cuff and exit site.', ['dialysis catheter', 'tunneled catheter', 'permcath', 'hemodialysis'], { topics: ['dialysis'] });
D('av-fistula', 'AV Fistula (Dialysis Access)', LTD, L.fistula, 'Wrist fistula joining the radial artery to a vein, which grows into the needle site for dialysis.', ['fistula', 'AV fistula', 'dialysis access', 'thrill'], { topics: ['dialysis'] });
D('pd-catheter', 'Peritoneal Dialysis Catheter', LTD, L.pdCath, 'Catheter through the belly wall into the abdominal cavity, with cuffs and a coiled tip.', ['peritoneal dialysis', 'PD catheter', 'Tenckhoff'], { topics: ['dialysis'] });
D('chest-tube', 'Chest Tube', LTD, L.chestTube, 'Tube between the ribs into the space around the lung to drain air or fluid.', ['chest tube', 'pneumothorax', 'pleural drain', 'thoracostomy'], { topics: ['icu'] });
D('pleural-catheter', 'Indwelling Pleural Catheter (PleurX)', LTD, L.ipc, 'Tunneled catheter for draining fluid around the lung at home.', ['PleurX', 'indwelling pleural catheter', 'pleural effusion', 'drain'], {});
D('foley-catheter', 'Urinary (Foley) Catheter', LTD, L.foley, 'Catheter through the urethra into the bladder, held in place by a small balloon.', ['Foley', 'urinary catheter', 'bladder', 'catheter'], {});
D('suprapubic-catheter', 'Suprapubic Catheter', LTD, L.spc, 'Bladder catheter placed through the lower belly wall.', ['suprapubic catheter', 'SPC', 'bladder'], {});
D('nephrostomy', 'Nephrostomy Tube', LTD, L.nephrostomy, 'Tube through the back into a blocked kidney, draining urine to a bag.', ['nephrostomy', 'kidney drain', 'blocked kidney', 'stone'], {});
D('ureteral-stent', 'Ureteral (Double-J) Stent', LTD, L.stent, 'Soft tube inside the ureter from kidney to bladder, curled at both ends, to bypass a blockage.', ['ureteral stent', 'double J', 'JJ stent', 'kidney stone'], {});
D('pacemaker', 'Pacemaker', LTD, L.ppm, 'Pacemaker under the collarbone skin with leads in the right atrium and right ventricle.', ['pacemaker', 'leads', 'heart block', 'device'], { topics: ['atrial-fibrillation'] });
D('icd', 'Implantable Defibrillator (ICD)', LTD, L.icd, 'Defibrillator with a shock coil in the right ventricle.', ['ICD', 'defibrillator', 'shock', 'device'], { topics: ['heart-failure'] });
D('lvad', 'LVAD (Heart Pump)', LTD, L.lvad, 'Left ventricular assist device: pump at the heart tip, outflow tube to the aorta and driveline out through the skin.', ['LVAD', 'heart pump', 'driveline', 'heart failure'], { topics: ['heart-failure'] });
D('ecmo', 'ECMO (Lung Bypass)', LTD, L.ecmo, 'VV-ECMO with a drainage cannula from the groin, pump and oxygenator, and return cannula in the neck.', ['ECMO', 'VV-ECMO', 'cannula', 'oxygenator'], { topics: ['icu'] });
D('vp-shunt', 'VP Shunt', LTD, L.vpShunt, 'Shunt from the brain’s fluid spaces through a valve and under-skin tubing to the belly.', ['VP shunt', 'hydrocephalus', 'shunt', 'NPH'], {});
D('evd', 'External Ventricular Drain (EVD)', LTD, L.evd, 'Drain from the brain’s fluid spaces to a collection system levelled at the ear.', ['EVD', 'ventriculostomy', 'brain drain', 'hydrocephalus'], { topics: ['icu', 'stroke'] });

// ---- Surgery & Procedures: every operation and procedure view in the surgical anatomy atlas (d-surg.mjs)
for (const d of surgery) D(d.id, d.title, 'Surgery & Procedures', d.art, d.description, d.keywords, { group: d.group });

export const diagrams = list;

// Featured patient-education topics: condition → diagrams that explain it (ordered).
const T = (id, name, ids) => ({ id, name, diagrams: ids });
export const topics = [
  T('heart-failure', 'Heart failure', ['heart-failure-pathway', 'heart-anatomy', 'cardiac-chambers', 'lvad', 'icd']),
  T('hypertension', 'Hypertension', ['blood-pressure', 'raas', 'peripheral-arteries', 'kidney-anatomy']),
  T('cad', 'Coronary artery disease', ['coronary-circulation', 'heart-anatomy', 'blood-pressure']),
  T('atrial-fibrillation', 'Atrial fibrillation', ['cardiac-conduction', 'heart-anatomy', 'pacemaker', 'stroke-localization']),
  T('copd', 'COPD', ['copd', 'lung-anatomy', 'gas-exchange', 'vaccine-response']),
  T('asthma', 'Asthma', ['asthma', 'lung-anatomy', 'bronchial-tree']),
  T('pneumonia', 'Pneumonia', ['lung-anatomy', 'alveolus', 'inflammation', 'sepsis', 'pleura']),
  T('diabetes', 'Diabetes', ['diabetes-physiology', 'insulin-regulation', 'pancreas', 'peripheral-nervous-system']),
  T('ckd', 'Chronic kidney disease', ['ckd-template', 'kidney-anatomy', 'nephron', 'electrolytes', 'anemia-evaluation']),
  T('dialysis', 'Dialysis', ['dialysis-overview', 'dialysis-catheter', 'av-fistula', 'pd-catheter', 'kidney-anatomy']),
  T('feeding', 'Feeding tubes', ['ng-tube', 'nj-tube', 'g-tube', 'gj-tube', 'j-tube', 'stomach']),
  T('iv-access', 'IV lines and ports', ['picc-line', 'port', 'central-line-ij', 'venous-circulation']),
  T('icu', 'ICU lines and tubes', ['breathing-tube', 'central-line-ij', 'femoral-lines', 'chest-tube', 'ecmo', 'evd', 'tracheostomy']),
  T('cirrhosis', 'Cirrhosis', ['cirrhosis', 'liver-anatomy', 'portal-hypertension', 'tips']),
  T('gi-bleeding', 'GI bleeding', ['gi-bleeding', 'stomach', 'colon', 'portal-hypertension']),
  T('stroke', 'Stroke', ['stroke-localization', 'brain-anatomy', 'cerebral-circulation']),
  T('dementia', 'Dementia', ['brain-anatomy', 'synapse', 'functional-status', 'falls-physiology']),
  T('dvt', 'Deep vein thrombosis', ['dvt', 'venous-circulation', 'clotting-cascade']),
  T('pe', 'Pulmonary embolism', ['dvt', 'pulmonary-circulation', 'gas-exchange', 'clotting-cascade']),
  T('osteoporosis', 'Osteoporosis', ['osteoporosis', 'spine-anatomy', 'calcium-homeostasis', 'falls-physiology', 'fracture-healing'])
];

export const collections = [
  { id: 'most-common', name: 'Most Common Patient Explanations', description: 'The diagrams used most often at the bedside and in clinic.', diagrams: ['heart-anatomy', 'heart-failure-pathway', 'blood-pressure', 'lung-anatomy', 'copd', 'kidney-anatomy', 'ckd-template', 'diabetes-physiology', 'liver-anatomy', 'brain-anatomy', 'dvt', 'medication-schedule'] },
  { id: 'lines-tubes', name: 'Lines, Tubes & Drains', description: 'Explaining the lines, tubes, drains and devices patients have in hospital and at home.', diagrams: ['picc-line', 'central-line-ij', 'port', 'ng-tube', 'g-tube', 'j-tube', 'foley-catheter', 'chest-tube', 'nephrostomy', 'dialysis-catheter', 'tracheostomy', 'pacemaker'] },
  { id: 'hospital', name: 'Hospital Medicine', description: 'Admissions, discharge teaching and inpatient conditions.', diagrams: ['picc-line', 'central-line-ij', 'foley-catheter', 'ng-tube', 'chest-tube', 'breathing-tube', 'hospital-course', 'patient-questions', 'medication-schedule', 'heart-failure-pathway', 'sepsis', 'gi-bleeding', 'dvt', 'pressure-injury-stages', 'fluid-balance', 'electrolytes', 'stroke-localization', 'falls-physiology'] },
  { id: 'outpatient', name: 'Outpatient Internal Medicine', description: 'Chronic disease counseling for clinic visits.', diagrams: ['blood-pressure', 'diabetes-physiology', 'ckd-template', 'thyroid-regulation', 'osteoporosis', 'copd', 'asthma', 'anemia-evaluation', 'polypharmacy', 'vaccine-response', 'melanoma-abcde', 'patient-questions'] },
  { id: 'cardiology', name: 'Cardiology Essentials', description: 'Heart structure, rhythm, vessels and heart failure.', diagrams: ['heart-anatomy', 'coronary-circulation', 'cardiac-chambers', 'cardiac-conduction', 'heart-failure-pathway', 'blood-pressure', 'aortic-anatomy', 'peripheral-arteries', 'dvt'] },
  { id: 'pulmonary', name: 'Pulmonary Essentials', description: 'Lungs, airways and gas exchange.', diagrams: ['lung-anatomy', 'bronchial-tree', 'alveolus', 'gas-exchange', 'copd', 'asthma', 'pleura', 'pulmonary-circulation'] },
  { id: 'renal', name: 'Renal Essentials', description: 'Kidneys, CKD, dialysis, fluids and electrolytes.', diagrams: ['kidney-anatomy', 'nephron', 'glomerulus', 'ckd-template', 'dialysis-overview', 'raas', 'fluid-balance', 'electrolytes'] },
  { id: 'endocrine', name: 'Endocrinology Essentials', description: 'Glands, hormones, diabetes and calcium.', diagrams: ['thyroid-anatomy', 'thyroid-regulation', 'pituitary', 'hp-axis', 'adrenal', 'diabetes-physiology', 'insulin-regulation', 'calcium-homeostasis'] },
  ...surgeryCollections,
  { id: 'teaching', name: 'Medical Student Teaching Packs', description: 'Physiology blanks for teaching rounds and self-testing.', diagrams: ['nephron', 'raas', 'clotting-cascade', 'hematopoiesis', 'cranial-nerves', 'stroke-localization', 'autonomic-nervous-system', 'electrolytes', 'cardiac-conduction', 'hp-axis', 'disease-mechanism', 'glomerulus'] }
];

// integrity: ids are unique; topics and collections list only diagrams that exist (in catalog order of mention)
const ids = new Set(list.map(d => d.id));
if (ids.size !== list.length) throw new Error('catalog: duplicate id');
for (const c of [...topics, ...collections]) c.diagrams = c.diagrams.filter(id => ids.has(id));

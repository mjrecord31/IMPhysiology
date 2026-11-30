// Rheumatology anatomy views: joint replacements and aspiration.
import { v, ef } from '../../build/author/anat.mjs';

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });

const HIP = [['pelvisH', 'organ'], ['pubis', 'organ'], ['sciaticH', 'bile'], ['femVes', 'arterial'], ['acetab', 'wall'], ['gtroch', 'organ'], ['shaftF', 'organ'], ['neckF', 'organ'], ['headF', 'organ'], ['ltroch', 'organ']];
const hipLabels = [['Greater trochanter', 'gtroch', 210, 290], ['Femoral neck', 'neckF', 280, 290], ['Femoral shaft', 'shaftF', 250, 400], ['Lesser trochanter', 'ltroch', 292, 356],
  ['Ilium', 'pelvisH', 420, 100], ['Acetabulum', 'acetab', 340, 190], ['Femoral head', 'headF', 344, 236], ['Sciatic nerve', 'sciaticH', 440, 220], ['Femoral vessels', 'femVes', 410, 320], ['Pubis', 'pubis', 500, 280]];

const KNEE = [['femurK', 'organ'], ['tibiaK', 'organ'], ['fibulaK', 'organ'], ['suprapat', 'flow'], ['quadTendon', 'wall'], ['patTendon', 'wall'], ['patella', 'organ'], ['cartK', 'native'], ['meniscusL', 'native'], ['meniscusM', 'native'], ['peroneal', 'bile']];
const kneeLabels = [['Lateral condyle', 'femurK', 270, 230], ['Lateral meniscus', 'meniscusL', 270, 270], ['Fibular head', 'fibulaK', 214, 330], ['Common peroneal n.', 'peroneal', 214, 300], ['Tibia', 'tibiaK', 300, 400],
  ['Quadriceps tendon', 'quadTendon', 340, 30], ['Suprapatellar pouch', 'suprapat', 380, 80], ['Patella', 'patella', 350, 160], ['Articular cartilage', 'cartK', 400, 254], ['Medial meniscus', 'meniscusM', 410, 270], ['Patellar tendon', 'patTendon', 340, 230]];

const SH = [['scapula', 'organ'], ['coracoid', 'organ'], ['acromion', 'organ'], ['clavS', 'wall'], ['deltoid', 'wall'], ['humShaft', 'organ'], ['humHead', 'organ'], ['glenoid', 'native'], ['cuff', 'native'], ['axNerve', 'bile']];
const shLabels = [['Deltoid', 'deltoid', 220, 180], ['Humeral head', 'humHead', 300, 200], ['Axillary nerve', 'axNerve', 300, 274], ['Humeral shaft', 'humShaft', 300, 380],
  ['Clavicle', 'clavS', 400, 40], ['Acromion', 'acromion', 360, 66], ['Rotator cuff', 'cuff', 330, 108], ['Coracoid', 'coracoid', 420, 112], ['Glenoid', 'glenoid', 370, 200], ['Scapula', 'scapula', 430, 300]];

const PJI = ['Prosthetic joint infection: early (within about 3 months), delayed, or late hematogenous', 'A'];
const PJI_ACCESS = 'Hot, swollen or newly painful prosthetic joint: involve orthopedics; obtain cultures (aspiration) before antibiotics when the patient is stable';
const PJI_IMAGING = 'Lucency at the bone–implant interface or component migration suggests loosening or infection; compare with previous films';
const BACTEREMIA = 'S. aureus bacteremia in a patient with a prosthetic joint: examine every prosthesis and consider aspiration of any painful one';

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'hip', name: 'Hip' }, { id: 'knee', name: 'Knee' }, { id: 'shoulder', name: 'Shoulder' }];

export const views = [
  v({ id: 'normal-hip', name: 'Hip joint and proximal femur', category: 'reference', frame: 'hip', ref: 'normal-hip',
    desc: 'Frontal schematic of the right hip: acetabulum, femoral head, neck, greater and lesser trochanters and shaft, with the sciatic nerve behind and femoral vessels in front.',
    caption: 'A deep ball-and-socket joint. The femoral head gets most of its blood from retinacular branches running up the neck, so displaced femoral neck fractures disrupt it (avascular necrosis risk), favoring replacement over fixation in older adults. The sciatic nerve passes behind the joint (at risk in posterior dislocation and posterior surgical approaches); the femoral vessels and nerve lie in front.',
    indication: 'Reference anatomy for hip replacement.', layers: HIP, labels: hipLabels,
    table: T('Hip aspiration is image-guided (IR or orthopedics)', 'AP pelvis and lateral hip X-ray', '—'),
    impl: { access: ['Native hip aspiration needs imaging guidance: it is too deep for landmark technique'], imaging: ['Groin pain with normal X-ray in a high-risk patient: MRI for occult fracture or avascular necrosis'], complications: [['Baseline anatomy', 'A']], redFlags: ['Hip pain with fever, inability to bear weight: septic arthritis until proven otherwise (aspirate under imaging)'] } }),
  v({ id: 'tha', name: 'Total hip arthroplasty', category: 'hip', frame: 'hip', ref: 'normal-hip',
    desc: 'The acetabulum is lined by a metal cup with a polyethylene liner and the femoral head and neck are replaced by a prosthetic head on a stem in the femoral canal.',
    caption: 'Both sides of the joint are replaced. The cup is press-fit (often with screws) and the stem is press-fit or cemented. Most patients do very well; problems include dislocation (especially early, and with posterior approaches), periprosthetic fracture, infection, aseptic loosening from wear-particle osteolysis, leg length difference and venous thromboembolism.',
    indication: 'End-stage hip arthritis (OA, inflammatory, avascular necrosis); some femoral neck fractures.', layers: [...without(HIP, 'headF', 'neckF', 'acetab'), ['acetab', 'wall'], ['cup', 'device'], ['liner', 'native'], ['stem', 'device'], ['prosHead', 'device']],
    anast: [[340, 228, 'Bearing surface (head on liner)', 'part']],
    labels: [...keep(hipLabels, 'headF', 'neckF', 'acetab'), ['Acetabular cup', 'cup', 340, 176], ['Polyethylene liner', 'liner', 360, 196], ['Prosthetic head', 'prosHead', 344, 236], ['Femoral stem', 'stem', 252, 380]],
    effects: [ef('c', 400, 300, 'prosHead', 'Dislocation', 'Mostly early; leg shortened and internally rotated after posterior dislocation.'), ef('c', 200, 420, 'stem', 'Periprosthetic fracture / loosening', 'New thigh or groin pain after a fall or years later.'), ef('c', 420, 160, 'cup', 'Infection', 'Early wound problems or late hematogenous seeding (S. aureus bacteremia).')],
    table: T('VTE prophylaxis per surgical protocol; follow hip precautions if given', 'Cup and stem positions; lucent lines suggest loosening', 'Orthopedic follow-up; PJI workup for new pain'),
    impl: { access: [PJI_ACCESS, BACTEREMIA], imaging: [PJI_IMAGING],
      complications: [['Dislocation', 'E'], ['VTE', 'E'], ['Wound complications, early infection', 'E'], ['Periprosthetic fracture', 'A'], PJI, ['Aseptic loosening, osteolysis', 'L']],
      redFlags: ['Sudden pain and leg deformity after a hip replacement: dislocation or fracture', 'Fever with a painful prosthetic hip: aspirate before antibiotics if stable'], tell: ['Date of surgery, approach (if known), any recent bacteremia or wound problems'] },
    links: [L('id', 'anatomy', 'anat-devices', 'Device-infection index (ID)')] }),
  v({ id: 'hemi', name: 'Hip hemiarthroplasty', category: 'hip', frame: 'hip', ref: 'normal-hip',
    desc: 'Only the femoral side is replaced: a large prosthetic head on a stem articulates with the native acetabulum.',
    caption: 'Common for displaced femoral neck fractures in frail older adults. Faster and with lower dislocation risk than total hip replacement in this group; the native acetabular cartilage can wear over years (acetabular erosion), causing groin pain. Medical issues dominate: delirium, VTE, anemia, pneumonia, and secondary fracture prevention.',
    indication: 'Displaced femoral neck fracture in older, lower-demand patients.', layers: [...without(HIP, 'headF', 'neckF'), ['cementMantle', 'collection'], ['stem', 'device'], ['hemiHead', 'device']],
    labels: [...keep(hipLabels, 'headF', 'neckF'), ['Prosthetic head', 'hemiHead', 344, 236], ['Cemented stem', 'stem', 252, 380]],
    effects: [ef('c', 400, 320, 'hemiHead', 'Acetabular erosion', 'Years later: groin pain from wear of native cartilage.'), ef('p', 160, 360, 'stem', 'Osteoporosis treatment', 'A hip fracture is a fragility fracture: start bone protection.')],
    table: T('Delirium prevention, VTE prophylaxis, early mobilization', 'Stem position, cement mantle', 'Osteoporosis treatment and falls prevention'),
    impl: { access: ['Start or refer for osteoporosis treatment after any fragility hip fracture'], imaging: ['Cement mantle around the stem is expected'],
      complications: [['Delirium, pneumonia', 'E'], ['VTE', 'E'], ['Bone cement implantation syndrome (rare, intraoperative)', 'E'], ['Dislocation', 'E'], ['Acetabular erosion', 'L'], PJI],
      redFlags: ['Hypotension and hypoxia during cemented stem insertion: bone cement implantation syndrome'], tell: ['Pre-fracture mobility and cognition'] },
    links: [L('rheum', 'physiology', 'rheum-bone', 'Bone remodeling and osteoporosis drugs')] }),
  v({ id: 'normal-knee', name: 'Knee joint and suprapatellar pouch', category: 'reference', frame: 'knee', ref: 'normal-knee',
    desc: 'Frontal schematic of the right knee: femoral condyles, tibia, fibular head, patella with quadriceps and patellar tendons, menisci, articular cartilage, the suprapatellar pouch and the common peroneal nerve around the fibular neck.',
    caption: 'The suprapatellar pouch communicates with the knee joint and fills with fluid in an effusion; it is the usual target for aspiration. The common peroneal nerve wraps around the fibular neck (foot drop if injured by casts, positioning or surgery).',
    indication: 'Reference anatomy for knee aspiration and replacement.', layers: KNEE, labels: kneeLabels,
    table: T('—', 'Standing AP and lateral X-ray', '—'),
    impl: { access: ['Knee effusion: ballottable patella, bulge sign; ultrasound confirms and guides aspiration'], imaging: ['Weight-bearing films show joint-space narrowing better'], complications: [['Baseline anatomy', 'A']], redFlags: ['Hot swollen knee: aspirate'] } }),
  v({ id: 'knee-aspiration', name: 'Knee aspiration (arthrocentesis)', category: 'knee', frame: 'knee', ref: 'normal-knee',
    desc: 'With the knee extended, a needle enters from the superolateral side under the patella into a distended suprapatellar pouch.',
    caption: 'The superolateral approach enters about a fingerbreadth above and lateral to the upper outer corner of the patella, aiming under the patella into the pouch; medial and lateral mid-patellar approaches are alternatives. Ultrasound improves success with small effusions. Send fluid for cell count with differential, crystals, Gram stain and culture. Avoid passing through cellulitis; prosthetic knees are aspirated by orthopedics.',
    indication: 'Acute monoarthritis, suspected septic or crystal arthritis, symptomatic effusion.', layers: [...without(KNEE, 'suprapat'), ['effusion', 'collection'], ['needleK', 'device']],
    anast: [[284, 104, 'Needle tip in suprapatellar pouch', 'tip']],
    labels: [...keep(kneeLabels, 'suprapat'), ['Effusion (pouch)', 'effusion', 380, 80], ['Aspiration needle', 'needleK', 200, 52]],
    effects: [ef('c', 160, 100, 'needleK', 'Iatrogenic infection', 'Rare; strict asepsis; never through infected skin.'), ef('p', 440, 120, 'effusion', 'What to send', 'Cell count and differential, crystals, Gram stain, culture (blood culture bottles can raise yield).')],
    table: T('Anticoagulation is usually not a contraindication; avoid cellulitic skin', 'Ultrasound to confirm and guide', 'Act on Gram stain, culture and cell count'),
    impl: { access: ['Aseptic technique; therapeutic anticoagulation is generally acceptable for knee aspiration in practice', 'Prosthetic knee: orthopedics or IR'], imaging: ['Ultrasound shows effusion size and best entry point'],
      complications: [['Bleeding, hemarthrosis', 'E'], ['Infection (rare)', 'E'], ['Dry tap', 'E']], redFlags: ['Purulent fluid or WBC > 50,000/µL: treat as septic until cultures return'], tell: ['Fluid appearance, volume and tests sent'] },
    links: [L('rheum', 'physiology', 'rheum-joint', 'Synovial fluid analysis')] }),
  v({ id: 'tka', name: 'Total knee arthroplasty', category: 'knee', frame: 'knee', ref: 'normal-knee',
    desc: 'Metal femoral and tibial components with a polyethylene insert between them, and often a polyethylene patellar button.',
    caption: 'Bone ends are resurfaced: a femoral component caps the condyles, a tibial tray holds a polyethylene insert, and the patella may be resurfaced. Common problems are stiffness (arthrofibrosis), persistent pain, infection, VTE, instability and loosening. Common peroneal nerve palsy is uncommon but important.',
    indication: 'End-stage knee arthritis.', layers: [...without(KNEE, 'cartK', 'meniscusL', 'meniscusM', 'patella'), ['patella', 'organ'], ['patButton', 'native'], ['femComp', 'device'], ['polyInsert', 'native'], ['tibTray', 'device']],
    labels: [...keep(kneeLabels, 'cartK', 'meniscusL', 'meniscusM', 'patella'), ['Femoral component', 'femComp', 270, 230], ['Polyethylene insert', 'polyInsert', 410, 276], ['Tibial tray', 'tibTray', 270, 300], ['Patellar button', 'patButton', 350, 166]],
    effects: [ef('c', 460, 200, 'femComp', 'Prosthetic knee infection', 'Most common in the first 2 years; low synovial thresholds (ICM 2018).'), ef('c', 180, 260, 'peroneal', 'Peroneal nerve palsy', 'Foot drop after surgery; check dorsiflexion.')],
    table: T('VTE prophylaxis; early physiotherapy', 'Component alignment; lucency suggests loosening', 'Orthopedic follow-up; aspirate new effusions with orthopedics'),
    impl: { access: [PJI_ACCESS, BACTEREMIA], imaging: [PJI_IMAGING],
      complications: [['VTE', 'E'], ['Wound problems, early infection', 'E'], ['Stiffness (arthrofibrosis)', 'E'], ['Peroneal nerve palsy', 'E'], PJI, ['Instability, aseptic loosening', 'L']],
      redFlags: ['New warmth, effusion or pain in a replaced knee: suspect infection'], tell: ['Date of surgery, previous revisions, recent bacteremia'] },
    links: [L('id', 'anatomy', 'anat-devices', 'Device-infection index (ID)')] }),
  v({ id: 'normal-shoulder', name: 'Shoulder joint and rotator cuff', category: 'reference', frame: 'shoulder', ref: 'normal-shoulder',
    desc: 'Frontal schematic of the right shoulder: humeral head, glenoid, acromion, clavicle, coracoid, scapula, rotator cuff (supraspinatus), deltoid and the axillary nerve below the humeral head.',
    caption: 'A shallow ball-and-socket joint stabilized mainly by the rotator cuff. The axillary nerve runs below the humeral head (at risk in dislocation, fractures and surgery: deltoid weakness, numbness over the lateral shoulder).',
    indication: 'Reference anatomy for shoulder replacement.', layers: SH, labels: shLabels,
    table: T('Glenohumeral aspiration is usually image-guided', 'AP, axillary and scapular Y views', '—'),
    impl: { access: ['Image-guided aspiration for suspected septic shoulder'], imaging: ['High-riding humeral head on X-ray suggests a massive rotator cuff tear'], complications: [['Baseline anatomy', 'A']], redFlags: ['Shoulder pain with fever, or after injection: septic arthritis'] } }),
  v({ id: 'atsa', name: 'Anatomic total shoulder arthroplasty', category: 'shoulder', frame: 'shoulder', ref: 'normal-shoulder',
    desc: 'A metal humeral head on a stem articulates with a polyethylene glenoid component, reproducing normal anatomy; it relies on an intact rotator cuff.',
    caption: 'For glenohumeral osteoarthritis with a functioning rotator cuff. The glenoid component can loosen over time, and a later cuff failure leads to instability. Infection is often indolent, with Cutibacterium acnes a typical organism.',
    indication: 'Shoulder osteoarthritis with an intact rotator cuff.', layers: [...without(SH, 'humHead', 'glenoid'), ['glenComp', 'native'], ['aTsaStem', 'device'], ['aTsaHead', 'device']],
    labels: [...keep(shLabels, 'humHead', 'glenoid'), ['Prosthetic head', 'aTsaHead', 300, 200], ['Glenoid component', 'glenComp', 370, 200], ['Humeral stem', 'aTsaStem', 304, 330]],
    effects: [ef('c', 440, 220, 'glenComp', 'Glenoid loosening', 'Late pain and clunking.'), ef('c', 260, 120, 'cuff', 'Cuff failure', 'Superior migration of the head, weakness.')],
    table: T('Sling as instructed', 'Component position; lucency around the glenoid', 'Orthopedic follow-up'),
    impl: { access: [PJI_ACCESS], imaging: ['Superior migration of the humeral head suggests cuff failure'], complications: [['Nerve injury (axillary)', 'E'], PJI, ['Glenoid loosening', 'L'], ['Rotator cuff failure, instability', 'L']], redFlags: ['Persistent pain and stiffness with a normal CRP can still be C. acnes infection'] } }),
  v({ id: 'rtsa', name: 'Reverse total shoulder arthroplasty', category: 'shoulder', frame: 'shoulder', ref: 'normal-shoulder',
    desc: 'The ball (glenosphere) is fixed on the glenoid and a cup sits on the humeral stem, reversing the normal anatomy so the deltoid can lift the arm without a functioning rotator cuff.',
    caption: 'Used for cuff tear arthropathy, massive irreparable cuff tears, complex proximal humerus fractures in older adults and revisions. Moving the center of rotation medially and distally lengthens the deltoid lever arm. Specific risks: dislocation, scapular notching, acromial stress fractures and infection.',
    indication: 'Rotator cuff-deficient arthritis; complex proximal humerus fracture in older adults.', layers: [...without(SH, 'humHead', 'glenoid', 'cuff'), ['cuffTorn', 'ghost'], ['baseplate', 'device'], ['glenosphere', 'device'], ['rTsaCup', 'native'], ['rTsaStem', 'device']],
    labels: [...keep(shLabels, 'humHead', 'glenoid', 'cuff'), ['Glenosphere (ball)', 'glenosphere', 366, 190], ['Humeral cup', 'rTsaCup', 324, 200], ['Humeral stem', 'rTsaStem', 310, 340], ['Deficient cuff', 'cuffTorn', 330, 112]],
    effects: [ef('p', 220, 120, 'deltoid', 'Deltoid-powered elevation', 'Medialized center of rotation tensions the deltoid.'), ef('c', 420, 250, 'notching', 'Scapular notching', 'Humeral cup impinging on the scapular neck; seen on X-ray.'), ef('c', 360, 40, 'acromion', 'Acromial stress fracture', 'New top-of-shoulder pain and loss of elevation.')],
    table: T('Avoid combined extension, adduction and internal rotation early (dislocation risk) as instructed', 'Glenosphere and stem position; notching', 'Orthopedic follow-up'),
    impl: { access: [PJI_ACCESS], imaging: ['Inferior scapular notching is common and often stable'], complications: [['Dislocation', 'E'], ['Axillary nerve injury', 'E'], PJI, ['Acromial stress fracture', 'L'], ['Scapular notching', 'L']], redFlags: ['Sudden loss of arm elevation after reverse shoulder replacement: dislocation or acromial fracture'] } })
];

// Obstetric anatomy views: term pregnancy (sagittal) and uterus/adnexa (frontal).
import { v, ef } from '../../build/author/anat.mjs';

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });

const PREG = [['skinP', 'wall'], ['spineP', 'organ'], ['discsP', 'wall'], ['ivcP', 'venous'], ['aortaP', 'arterial'], ['rectumP', 'wall'], ['vaginaP', 'wall'], ['pubisP', 'organ'], ['bladderP', 'fluid'],
  ['uterusP', 'gb'], ['cervixP', 'gb'], ['placentaP', 'pancreas'], ['fetusP', 'organ'], ['headP', 'organ'], ['cordP', 'bile'], ['lusP', 'wall']];
const pregLabels = [['Abdominal wall', 'skinP', 150, 230], ['Fetus', 'fetusP', 260, 180], ['Lower segment', 'lusP', 226, 318], ['Fetal head', 'headP', 280, 300], ['Bladder', 'bladderP', 236, 384], ['Pubic symphysis', 'pubisP', 200, 414],
  ['Uterus', 'uterusP', 330, 52], ['Placenta', 'placentaP', 420, 110], ['Umbilical cord', 'cordP', 380, 172], ['IVC', 'ivcP', 446, 220], ['Aorta', 'aortaP', 458, 240], ['Lumbar spine', 'spineP', 490, 120],
  ['Cervix', 'cervixP', 334, 380], ['Rectum', 'rectumP', 396, 400], ['Vagina', 'vaginaP', 350, 440]];

const UT = [['pelvisF', 'organ'], ['aortaF', 'arterial'], ['iiaF', 'arterial'], ['ureterF', 'urine'], ['bladderF', 'fluid'], ['vaginaF', 'organ'], ['uterusF', 'gb'], ['cervixF', 'gb'], ['utArtF', 'arterial'],
  ['tubeR', 'pduct'], ['tubeL', 'pduct'], ['ovaryR', 'organ'], ['ovaryL', 'organ']];
const utLabels = [['Fallopian tube', 'tubeR', 214, 146], ['Ovary', 'ovaryR', 210, 186], ['Internal iliac a.', 'iiaF', 256, 140], ['Ureter', 'ureterF', 252, 220], ['Uterine artery', 'utArtF', 290, 300], ['Bladder', 'bladderF', 290, 400],
  ['Aorta', 'aortaF', 340, 6], ['Uterus', 'uterusF', 370, 180], ['Cervix', 'cervixF', 356, 316], ['Vagina', 'vaginaF', 360, 400], ['Ureter (left)', 'ureterF', 428, 240], ['Left tube', 'tubeL', 466, 146], ['Left ovary', 'ovaryL', 470, 186]];

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'delivery', name: 'Pregnancy and delivery' }, { id: 'placenta', name: 'Placenta and hemorrhage' }, { id: 'early', name: 'Early pregnancy and gynecology' }];

const PPH = ['Postpartum hemorrhage', 'E'];
const VTE = ['Venous thromboembolism (pregnancy and the puerperium are prothrombotic)', 'A'];

export const views = [
  v({ id: 'normal-pregnancy', name: 'Term pregnancy (sagittal)', category: 'reference', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'Midsagittal schematic at term: the enlarged uterus with the fetus head-down, the placenta on the upper posterior wall, the cervix and lower uterine segment, the bladder and pubic symphysis in front, and the rectum, lumbar spine, inferior vena cava and aorta behind.',
    caption: 'In the supine position the term uterus compresses the inferior vena cava and partly the aorta, cutting venous return and cardiac output (supine hypotension). The lower uterine segment forms in late pregnancy; it is thin and relatively avascular, which is why most cesarean incisions are made there. The bladder sits on the lower segment, so it is at risk during cesarean.',
    indication: 'Reference anatomy for obstetric procedures.', layers: PREG, labels: pregLabels,
    effects: [ef('p', 446, 190, 'ivcP', 'Aortocaval compression', 'Lying supine after about 20 weeks can drop blood pressure: nurse pregnant patients tilted to the left or on their side.'),
      ef('p', 300, 160, 'uterusP', 'Physiology of pregnancy', 'Plasma volume, cardiac output and GFR rise; mild dilutional anemia, respiratory alkalosis and a hypercoagulable state are normal.')],
    table: T('—', 'Ultrasound is the first-line imaging; CT and MRI when needed (shield and justify, do not withhold)', '—'),
    impl: { access: ['Position the patient tilted left when lying down', 'Normal creatinine is lower in pregnancy; a "normal" value may be abnormal'], imaging: ['Do not withhold necessary imaging; discuss with radiology'],
      complications: [['Baseline anatomy', 'A']], redFlags: ['Headache, visual change, epigastric pain or BP ≥160/110 after 20 weeks or postpartum: assess for severe preeclampsia'] } }),

  v({ id: 'cesarean', name: 'Cesarean delivery (low transverse)', category: 'delivery', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'A low transverse (Pfannenstiel) skin incision above the pubis and a transverse incision in the lower uterine segment, after the bladder is reflected down.',
    caption: 'The commonest major operation in many countries. A low transverse uterine incision bleeds less and is less likely to rupture in a later labour than a classical (vertical upper-segment) incision. Risks include hemorrhage, infection (wound, endometritis), bladder or bowel injury and venous thromboembolism. Each cesarean raises the risk of placenta previa and accreta in later pregnancies.',
    indication: 'Obstructed or failed labour, fetal compromise, malpresentation, previous classical incision, placenta previa, maternal request and other indications.',
    layers: [...PREG, ['pfannen', 'staple'], ['bladderFlap', 'flow'], ['hystTomy', 'cut']],
    labels: [...pregLabels, ['Skin incision', 'pfannen', 186, 374], ['Uterine incision', 'hystTomy', 252, 334], ['Bladder reflected', 'bladderFlap', 248, 358]],
    effects: [ef('c', 252, 334, 'hystTomy', 'Hemorrhage and endometritis', 'Fever with uterine tenderness and foul lochia after cesarean: endometritis, needs broad-spectrum antibiotics.'),
      ef('c', 236, 384, 'bladderP', 'Bladder injury', 'Hematuria or reduced urine output after surgery: consider bladder or ureteric injury.')],
    table: T('VTE prophylaxis per risk; urinary catheter early after spinal', 'Ultrasound for retained products or collections; CT for abscess', 'Wound check; contraception and future-birth counselling'),
    impl: { access: ['Mobilise early; most need thromboprophylaxis assessment', 'NSAIDs are commonly used for pain; check renal function and preeclampsia status'], imaging: ['Small fluid collections at the uterine incision are common'],
      complications: [PPH, ['Wound infection, endometritis', 'E'], ['Bladder or bowel injury, ileus', 'E'], VTE, ['Previa or accreta in a later pregnancy', 'L']],
      redFlags: ['Postpartum tachycardia, hypotension or falling hemoglobin: concealed hemorrhage', 'Fever with abdominal pain after cesarean'], tell: ['Type of uterine incision (matters for future labour)'] } }),

  v({ id: 'neuraxial', name: 'Labour epidural and spinal anesthesia', category: 'delivery', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'A catheter passed between lumbar spinous processes lies in the epidural space behind the dura, delivering local anesthetic and opioid for labour analgesia or cesarean anesthesia.',
    caption: 'Epidural analgesia blocks the nerves carrying labour pain. Spinal anesthesia (into the CSF) is used for most planned cesareans. Common effects: hypotension, itching, urinary retention and fever. A post-dural puncture headache (worse upright) follows accidental dural puncture. Epidural hematoma and abscess are rare but disabling; coagulopathy and anticoagulants matter for timing of insertion and catheter removal.',
    indication: 'Labour analgesia; anesthesia for cesarean or instrumental delivery.',
    layers: [...PREG, ['epiSpace', 'fluid'], ['epiCath', 'cannula']],
    labels: [...pregLabels, ['Epidural catheter', 'epiCath', 520, 200], ['Epidural space', 'epiSpace', 520, 160]],
    effects: [ef('c', 520, 200, 'epiCath', 'Post-dural puncture headache', 'Postural headache in the days after neuraxial anesthesia; but exclude preeclampsia, cerebral venous thrombosis and other causes.'),
      ef('c', 520, 180, 'epiSpace', 'Hematoma or abscess', 'Severe back pain, new leg weakness or numbness beyond the expected block: urgent MRI.')],
    table: T('Platelets and anticoagulant timing before insertion and removal', 'MRI if new deficit', 'Anesthesia review for headache or persistent numbness'),
    impl: { access: ['Time anticoagulant doses around insertion and catheter removal per anesthesia'], imaging: ['MRI spine for prolonged or new weakness'],
      complications: [['Hypotension', 'E'], ['Post-dural puncture headache', 'E'], ['Epidural hematoma or abscess (rare)', 'E'], ['Transient nerve palsy (often from labour itself)', 'E']],
      redFlags: ['Leg weakness that persists or returns after the block wears off', 'Headache with neurologic signs or high BP postpartum'] },
    links: [L('surg', 'anatomy', 'anat-epidural-steroid', 'Epidural space (spine)')] }),

  v({ id: 'previa', name: 'Placenta previa', category: 'placenta', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'The placenta is implanted in the lower uterine segment and covers the internal cervical os, so the fetal head cannot descend.',
    caption: 'Presents as painless vaginal bleeding in the second half of pregnancy, or is found on routine ultrasound. Digital vaginal examination is avoided until previa is excluded. Delivery is by cesarean. Previa after a previous cesarean raises the risk of accreta.',
    indication: 'Diagnosis and planning; delivery by cesarean.',
    layers: [...without(PREG, 'placentaP'), ['placentaP', 'ghostOutline'], ['previaP', 'pancreas']],
    labels: [...keep(pregLabels, 'placentaP'), ['Placenta over os', 'previaP', 270, 342], ['Usual placenta site', 'placentaP', 420, 110]],
    effects: [ef('c', 300, 350, 'previaP', 'Antepartum hemorrhage', 'Painless bright red bleeding; can be massive. Do not perform a digital vaginal exam.')],
    table: T('Two large-bore IVs and crossmatch if bleeding; anti-D if Rh-negative', 'Transvaginal ultrasound is safe and accurate', 'Planned cesarean delivery'),
    impl: { access: ['Group and save or crossmatch on admission with bleeding'], imaging: ['Transvaginal ultrasound is safe in previa'],
      complications: [['Antepartum and postpartum hemorrhage', 'A'], ['Preterm delivery', 'A'], ['Accreta (especially after cesarean)', 'A']],
      redFlags: ['Vaginal bleeding after 20 weeks: no digital exam until previa excluded'] } }),

  v({ id: 'accreta', name: 'Placenta accreta spectrum', category: 'placenta', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'The placenta has implanted over a previous cesarean scar in the lower segment and invades the myometrium, reaching toward the bladder.',
    caption: 'Abnormally adherent placenta (accreta, increta, percreta), most strongly linked to previous cesareans with a previa. It does not separate at delivery, so attempting removal causes massive hemorrhage. Planned cesarean hysterectomy with the placenta left in place at a specialist centre with massive transfusion capability is the usual approach (ACOG/SMFM 2018).',
    indication: 'Antenatal diagnosis allows planned delivery.',
    layers: [...without(PREG, 'placentaP'), ['placentaP', 'ghostOutline'], ['scarP', 'staple'], ['accretaP', 'pancreas'], ['accretaInvade', 'mass']],
    labels: [...keep(pregLabels, 'placentaP'), ['Cesarean scar', 'scarP', 230, 326], ['Accreta placenta', 'accretaP', 250, 340], ['Invasion to bladder', 'accretaInvade', 240, 370]],
    effects: [ef('c', 246, 360, 'accretaInvade', 'Massive hemorrhage', 'Plan delivery with blood bank, interventional radiology, urology and ICU available.')],
    table: T('Massive transfusion protocol ready; large-bore access; often arterial line', 'Ultrasound and MRI for planning (absent signs do not exclude it)', 'Cesarean hysterectomy recovery; ICU'),
    impl: { access: ['Expect large blood loss: cell salvage, massive transfusion, tranexamic acid per protocol'], imaging: ['Clinical risk (previous cesarean plus previa) matters even with normal imaging'],
      complications: [['Massive hemorrhage, DIC', 'E'], ['Bladder or ureteric injury', 'E'], ['ICU admission', 'E']],
      redFlags: ['Previa plus previous cesarean: refer to a specialist centre'] } }),

  v({ id: 'arrest-pregnancy', name: 'Cardiac arrest in pregnancy: uterine displacement and resuscitative delivery', category: 'delivery', frame: 'preg', ref: 'normal-pregnancy',
    desc: 'The uterus compresses the IVC and aorta when supine; manual left uterine displacement (pushing the uterus up and to the patient\'s left, shown here as lifting it forward off the vessels) relieves this, and if there is no return of circulation a resuscitative (perimortem) cesarean is performed through a vertical incision.',
    caption: 'In arrest after about 20 weeks, continue high-quality CPR with manual left uterine displacement to relieve aortocaval compression. The AHA 2015 statement recommends preparing for perimortem cesarean delivery and performing it if there is no return of circulation within about 4 minutes of arrest, which helps the mother by emptying the uterus.',
    indication: 'Maternal cardiac arrest with a uterus at or above the umbilicus.',
    layers: [...PREG, ['compress', 'collection'], ['tiltArrow', 'flow'], ['pmcdIncision', 'staple']],
    labels: [...pregLabels, ['IVC compression', 'compress', 440, 150], ['Displace uterus', 'tiltArrow', 300, 196], ['Vertical incision', 'pmcdIncision', 178, 120]],
    effects: [ef('p', 440, 150, 'compress', 'Aortocaval compression', 'Manual left uterine displacement improves venous return during CPR.'),
      ef('c', 178, 240, 'pmcdIncision', 'Timing', 'Call obstetrics and neonatal teams at the start of the arrest so delivery can happen quickly.')],
    table: T('IV access above the diaphragm; continue CPR throughout', '—', 'Maternal and neonatal ICU'),
    impl: { access: ['IV access above the diaphragm', 'Standard defibrillation and drug doses apply'], imaging: ['—'],
      complications: [['Hemorrhage after delivery', 'E']], redFlags: ['Any maternal arrest: call obstetric, anesthesia and neonatal teams immediately'] },
    links: [L('icu', 'physiology', 'icu-shock', 'Shock physiology (ICU)')] }),

  // ---------------- frontal ----------------
  v({ id: 'normal-uterus', name: 'Uterus, tubes, ovaries and pelvic vessels', category: 'reference', frame: 'uterusF', ref: 'normal-uterus',
    desc: 'Frontal schematic of the non-pregnant uterus with fallopian tubes and ovaries, the internal iliac arteries giving off the uterine arteries, the ureters passing under the uterine arteries beside the cervix, and the bladder in front.',
    caption: 'The uterine arteries arise from the internal iliacs and cross over the ureters about 1–2 cm lateral to the cervix ("water under the bridge"): the commonest site of ureteric injury in hysterectomy. Most ectopic pregnancies implant in the fallopian tube, usually the ampulla.',
    indication: 'Reference anatomy for gynecologic and postpartum procedures.', layers: UT, labels: utLabels,
    effects: [ef('p', 296, 300, 'ureterF', 'Water under the bridge', 'The ureter runs beneath the uterine artery beside the cervix, where clamps for hemorrhage can injure it.')],
    table: T('—', 'Pelvic ultrasound (transvaginal) first line', '—'),
    impl: { access: ['Pregnancy test in any person of reproductive potential with abdominal pain, bleeding or before imaging and some drugs'], imaging: ['Transvaginal ultrasound for early pregnancy, adnexal masses and bleeding'],
      complications: [['Baseline anatomy', 'A']], redFlags: ['Positive pregnancy test with pain or bleeding and no intrauterine pregnancy seen: ectopic until proven otherwise'] } }),

  v({ id: 'ectopic', name: 'Tubal ectopic pregnancy and salpingectomy', category: 'early', frame: 'uterusF', ref: 'normal-uterus',
    desc: 'A pregnancy implanted in the right fallopian tube has ruptured, with blood in the pelvis; the tube is removed laparoscopically.',
    caption: 'Pain and bleeding in early pregnancy with no intrauterine pregnancy on ultrasound. Stable patients with small unruptured ectopics may be treated with methotrexate and serial hCG; rupture with hemodynamic instability needs emergency surgery (ACOG 2018). Give anti-D if Rh-negative.',
    indication: 'Tubal ectopic pregnancy not suitable for, or failing, medical treatment; rupture.',
    layers: [...without(UT, 'tubeR'), ['tubeR', 'ghost'], ['ectopic', 'mass'], ['hemoperit', 'collection']],
    labels: [...keep(utLabels, 'tubeR'), ['Tubal ectopic', 'ectopic', 246, 134], ['Hemoperitoneum', 'hemoperit', 260, 270], ['Removed tube', 'tubeR', 214, 146]],
    effects: [ef('c', 246, 134, 'ectopic', 'Rupture', 'Sudden pain, shoulder-tip pain, syncope, tachycardia: hemoperitoneum. Resuscitate and call gynecology.'),
      ef('p', 260, 270, 'hemoperit', 'Methotrexate', 'For selected stable patients: check renal and liver function and blood count first; avoid folate, NSAIDs and alcohol during treatment.')],
    table: T('Two large-bore IVs if unstable; group and crossmatch; anti-D if Rh-negative', 'Transvaginal ultrasound; free fluid on FAST in rupture', 'Serial hCG to zero after methotrexate or salpingotomy'),
    impl: { access: ['Pregnancy test early in any reproductive-age patient with abdominal pain or syncope'], imaging: ['An empty uterus with positive hCG is not a "failed pregnancy" until ectopic is excluded'],
      complications: [['Rupture and hemorrhage', 'E'], ['Persistent trophoblast (follow hCG)', 'E'], ['Recurrence in the other tube', 'L']],
      redFlags: ['Positive pregnancy test with abdominal pain, shoulder-tip pain or hypotension'] } }),

  v({ id: 'pph-balloon', name: 'Postpartum hemorrhage: uterine balloon tamponade', category: 'placenta', frame: 'uterusF', ref: 'normal-uterus',
    desc: 'After delivery a balloon in the uterine cavity is filled with fluid to compress the bleeding surface, with its drainage stem through the cervix and vaginal packing to hold it in place.',
    caption: 'Uterine atony causes most postpartum hemorrhage (ACOG defines PPH as cumulative blood loss of 1,000 mL or more, or bleeding with signs of hypovolemia, within 24 hours). Management runs in parallel: uterine massage, uterotonics, tranexamic acid, examination for trauma and retained tissue, transfusion, then balloon tamponade, embolization or surgery.',
    indication: 'Postpartum hemorrhage from atony not controlled by uterotonics.',
    layers: [...UT, ['bakri', 'fluid'], ['bakriStem', 'cannula'], ['bakriPack', 'collection']],
    labels: [...utLabels, ['Tamponade balloon', 'bakri', 352, 160], ['Drainage stem', 'bakriStem', 344, 420], ['Vaginal packing', 'bakriPack', 348, 370]],
    effects: [ef('c', 340, 200, 'bakri', 'Ongoing bleeding', 'Rising drain output or hemodynamic instability means the balloon is failing: escalate to embolization or surgery.'),
      ef('p', 340, 420, 'bakriStem', 'Monitor', 'Record balloon volume and drain output; keep a urinary catheter in.')],
    table: T('Two large-bore IVs, massive transfusion protocol, fibrinogen and coagulation checks', 'Ultrasound for retained products', 'Hemoglobin, iron; Sheehan syndrome if severe hemorrhage'),
    impl: { access: ['Check fibrinogen early; low fibrinogen predicts severe PPH'], imaging: ['Ultrasound for retained placenta'],
      complications: [['Ongoing hemorrhage, DIC', 'E'], ['Endometritis', 'E'], ['Sheehan syndrome (failure to lactate, hypopituitarism)', 'L']],
      redFlags: ['Tachycardia and hypotension postpartum even when visible blood loss seems small'] } }),

  v({ id: 'uae', name: 'Uterine artery embolization', category: 'placenta', frame: 'uterusF', ref: 'normal-uterus',
    desc: 'A catheter from the femoral artery is passed into the internal iliac and uterine arteries, which are blocked with particles or coils.',
    caption: 'Used for postpartum hemorrhage in stable enough patients when interventional radiology is available, and electively for fibroids. It can preserve fertility compared with hysterectomy. After fibroid embolization, pain, fever and malaise for a few days (post-embolization syndrome) are expected.',
    indication: 'Postpartum hemorrhage refractory to medical treatment; symptomatic fibroids.',
    layers: [...UT, ['uaeCath', 'cannula'], ['uaeCoils', 'device']],
    labels: [...utLabels, ['Catheter', 'uaeCath', 430, 200], ['Embolized arteries', 'uaeCoils', 370, 296]],
    effects: [ef('c', 370, 296, 'uaeCoils', 'Post-embolization syndrome', 'Pain, fever and nausea in the first days; persistent fever beyond this suggests infection or necrosis.')],
    table: T('Groin puncture care', 'CT angiography or angiography', 'Gynecology follow-up'),
    impl: { access: ['Check the groin and leg pulses after the procedure'], imaging: ['Coils visible on X-ray'],
      complications: [['Access-site bleeding', 'E'], ['Post-embolization syndrome', 'E'], ['Uterine necrosis or infection (rare)', 'E'], ['Reduced fertility or ovarian failure (uncommon)', 'L']],
      redFlags: ['Ongoing bleeding after embolization: surgery'] } }),

  v({ id: 'hysterectomy', name: 'Hysterectomy (including peripartum)', category: 'early', frame: 'uterusF', ref: 'normal-uterus',
    desc: 'The uterus and cervix have been removed, leaving a closed vaginal cuff; the ovaries may be kept. The ureters close to the uterine arteries are the structures most at risk.',
    caption: 'Elective hysterectomy (for fibroids, bleeding, prolapse or cancer) is common; peripartum hysterectomy is a life-saving step for uncontrolled hemorrhage or accreta. Ureteric and bladder injuries can present days later with flank pain, fever, ileus or watery vaginal discharge (fistula).',
    indication: 'Fibroids, abnormal bleeding, cancer, prolapse; uncontrolled postpartum hemorrhage; accreta.',
    layers: [...without(UT, 'uterusF', 'cervixF', 'tubeR', 'tubeL'), ['uterusF', 'ghostOutline'], ['cervixF', 'ghostOutline'], ['tubeR', 'ghost'], ['tubeL', 'ghost'], ['cuffF', 'staple'], ['ureterRisk', 'collection'], ['ureterRiskL', 'collection']],
    labels: [...keep(utLabels, 'uterusF', 'cervixF', 'tubeR'), ['Removed uterus', 'uterusF', 370, 180], ['Vaginal cuff', 'cuffF', 356, 304], ['Ureter at risk', 'ureterRisk', 296, 316]],
    effects: [ef('c', 296, 316, 'ureterRisk', 'Ureteric injury', 'Flank pain, fever, rising creatinine or watery vaginal leak after hysterectomy: CT urogram.'),
      ef('c', 340, 304, 'cuffF', 'Cuff complications', 'Vaginal cuff hematoma or abscess; rarely cuff dehiscence.')],
    table: T('VTE prophylaxis; catheter care', 'CT urogram for suspected urinary injury', 'Hormone replacement if ovaries removed before menopause'),
    impl: { access: ['Check whether the ovaries were removed (menopause symptoms, bone health)'], imaging: ['Pelvic collections are common after hysterectomy; correlate clinically'],
      complications: [['Bleeding, infection, cuff hematoma', 'E'], ['Ureteric or bladder injury, fistula', 'E'], VTE, ['Surgical menopause if ovaries removed', 'L']],
      redFlags: ['Continuous watery vaginal discharge after hysterectomy: vesicovaginal or ureterovaginal fistula'] } })
];

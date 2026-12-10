// Endocrine anatomy views.
import { v, ef } from '../../build/author/anat.mjs';
import { SX, SY } from './anat-base.mjs';
const sL = ls => ls.map(([t, id, x, y]) => [t, id, SX(x), SY(y)]);
const sE = (t, x, y, z, a, b) => ef(t, SX(x), SY(y), z, a, b);

const without = (set, ...ids) => set.filter(l => !ids.includes(l[0]));
const keep = (labels, ...targets) => labels.filter(l => !targets.includes(l[1]));
const T = (access, imaging, follow) => ({ access, imaging, follow });

const PTH4 = [['ptSR', 'pancreas'], ['ptSL', 'pancreas'], ['ptIR', 'pancreas'], ['ptIL', 'pancreas']];
const NECK_BASE = [['ijR', 'venous'], ['ijL', 'venous'], ['arch', 'arterial'], ['innom', 'arterial'], ['subclR', 'arterial'], ['carotidR', 'arterial'], ['carotidL', 'arterial'], ['clavR', 'wall'], ['clavL', 'wall'],
  ['thyCart', 'organ'], ['cricoid', 'organ'], ['trachea', 'airway'], ['stAR', 'arterial'], ['stAL', 'arterial'], ['itAR', 'arterial'], ['itAL', 'arterial']];
const GLAND = [['lobeR', 'organ'], ['lobeL', 'organ'], ['isthmus', 'organ']];
const NERVES = [['rlnR', 'bile'], ['rlnL', 'bile'], ['ebslnR', 'bile'], ['ebslnL', 'bile']];
const NECK = [...NECK_BASE, ...GLAND, ...NERVES, ...PTH4];
const neckLabels = [['Int. jugular vein', 'ijR', 240, 60], ['Ext. laryngeal n.', 'ebslnR', 290, 90], ['Sup. thyroid a.', 'stAR', 296, 120], ['Sup. parathyroid', 'ptSR', 306, 178], ['Right thyroid lobe', 'lobeR', 296, 220], ['Inf. parathyroid', 'ptIR', 304, 272], ['Inf. thyroid artery', 'itAR', 250, 320], ['Right RLN', 'rlnR', 300, 360], ['R subclavian artery', 'subclR', 220, 404],
  ['Thyroid cartilage', 'thyCart', 350, 70], ['Cricoid', 'cricoid', 350, 128], ['Common carotid', 'carotidL', 410, 120], ['Left thyroid lobe', 'lobeL', 386, 220], ['Isthmus', 'isthmus', 350, 224], ['Trachea', 'trachea', 346, 320], ['Left RLN', 'rlnL', 384, 360], ['Aortic arch', 'arch', 440, 446]];

const ADR = [['liverA', 'liver'], ['spleen', 'organ'], ['aortaA', 'arterial'], ['renalAR2', 'arterial'], ['renalAL2', 'arterial'], ['ivcA', 'venous'], ['renalVR2', 'venous'], ['renalVL2', 'venous'], ['kidneyRA', 'organ'], ['kidneyLA', 'organ'], ['adrenalRA', 'organ'], ['adrenalLA', 'organ'], ['adrVR', 'venous'], ['phrenicVL', 'venous'], ['adrVL', 'venous']];
const adrLabels = [['Liver', 'liverA', 220, 80], ['Right adrenal', 'adrenalRA', 236, 200], ['R adrenal vein', 'adrVR', 280, 190], ['IVC', 'ivcA', 310, 400], ['Right kidney', 'kidneyRA', 200, 320],
  ['Aorta', 'aortaA', 362, 400], ['Spleen', 'spleen', 540, 170], ['Inf. phrenic vein', 'phrenicVL', 490, 160], ['Left adrenal', 'adrenalLA', 476, 200], ['L adrenal vein', 'adrVL', 466, 250], ['Left renal vein', 'renalVL2', 410, 290], ['Left kidney', 'kidneyLA', 496, 330]];

const SELLA = [['skull', 'wall'], ['brainBase', 'wall'], ['nasal', 'airway'], ['sphenoid', 'airway'], ['sellaFloor', 'wall'], ['dorsum', 'wall'], ['clivus', 'wall'], ['icaSag', 'arterial'], ['hypoth', 'native'], ['chiasm', 'bile'], ['stalk', 'organ'], ['pituitary', 'organ'], ['postPit', 'native']];
const sellaLabels = sL([['Nasal cavity', 'nasal', 200, 258], ['Sphenoid sinus', 'sphenoid', 330, 250], ['Optic chiasm', 'chiasm', 396, 136], ['Anterior pituitary', 'pituitary', 418, 184], ['Hypothalamus', 'hypoth', 480, 104], ['Pituitary stalk', 'stalk', 440, 140], ['Posterior pituitary', 'postPit', 452, 186], ['Sella floor', 'sellaFloor', 432, 210], ['Dorsum sellae', 'dorsum', 468, 160], ['Clivus', 'clivus', 500, 280], ['Internal carotid', 'icaSag', 492, 330]]);

const CA_CHECK = 'Check calcium (and PTH if the protocol uses it) the morning after surgery; ask about perioral or fingertip tingling';
const HEMATOMA = ['Neck swelling with stridor or breathing difficulty after neck surgery: compressive hematoma, open the wound at the bedside and call surgery and anesthesia immediately'];

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'thyroid', name: 'Thyroid' }, { id: 'parathyroid', name: 'Parathyroid' }, { id: 'adrenal', name: 'Adrenal' }, { id: 'pituitary', name: 'Pituitary' }];

export const views = [
  // ---------------- reference ----------------
  v({ id: 'normal-neck', name: 'Thyroid, parathyroids and laryngeal nerves', category: 'reference', frame: 'neck', ref: 'normal-neck',
    desc: 'Frontal schematic of the larynx, trachea, thyroid lobes and isthmus, four parathyroid glands, recurrent and external laryngeal nerves, carotid arteries and internal jugular veins.',
    caption: 'The thyroid lobes lie on either side of the trachea, joined by the isthmus over the second to fourth tracheal rings. The four parathyroid glands sit on the back of the lobes (drawn at the edges here): the superior pair fairly constant near the cricothyroid junction, the inferior pair more variable. The recurrent laryngeal nerves run up in the tracheoesophageal grooves, the right looping under the subclavian artery and the left under the aortic arch, to enter the larynx behind the cricothyroid joint; they supply all intrinsic laryngeal muscles except cricothyroid. The external branch of the superior laryngeal nerve runs with the superior thyroid artery to cricothyroid (voice pitch).',
    indication: 'Reference anatomy for thyroid and parathyroid surgery.', layers: NECK, labels: neckLabels,
    table: T('—', 'Ultrasound for nodules and parathyroid localization', '—'),
    impl: { access: ['Internal jugular cannulation runs lateral to the carotid, away from the thyroid'], imaging: ['Neck ultrasound first for thyroid nodules (ATA risk patterns guide FNA)'], complications: [['Baseline anatomy', 'A']], redFlags: ['New hoarseness with a neck or chest mass: recurrent laryngeal nerve involvement (thyroid cancer, mediastinal or apical lung tumor, aortic aneurysm on the left)'] } }),
  // ---------------- thyroid ----------------
  v({ id: 'total-thyroidectomy', name: 'Total thyroidectomy', category: 'thyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'Both thyroid lobes and the isthmus are removed through a low collar incision, preserving the parathyroid glands, recurrent laryngeal nerves and external laryngeal nerves.',
    caption: 'Each lobe is mobilized by ligating the superior pole vessels close to the gland (to spare the external laryngeal nerve) and the inferior thyroid artery branches close to the gland (to preserve parathyroid blood supply), then lifted off the trachea once the recurrent laryngeal nerve is identified. Parathyroids that are devascularized may be minced and autotransplanted into muscle. Lifelong levothyroxine is needed.',
    indication: 'Thyroid cancer (per ATA risk), Graves disease, large or toxic multinodular goiter.', layers: [...without(NECK, 'lobeR', 'lobeL', 'isthmus'), ['lobeR', 'ghostOutline'], ['lobeL', 'ghostOutline'], ['isthmus', 'ghostOutline'], ['incision', 'cut']],
    labels: [...keep(neckLabels, 'lobeR', 'lobeL', 'isthmus'), ['Removed right lobe', 'lobeR', 296, 220], ['Removed left lobe', 'lobeL', 386, 220], ['Collar incision', 'incision', 390, 316]],
    effects: [ef('c', 280, 290, 'ptIR', 'Hypoparathyroidism', 'Transient hypocalcemia is common in the first days; permanent in a minority.'), ef('c', 312, 330, 'rlnR', 'RLN injury', 'Unilateral: hoarse, breathy voice, aspiration. Bilateral: stridor and airway obstruction after extubation.'), ef('c', 330, 170, 'hematoma', 'Neck hematoma', 'Usually within 24 hours; can compress the airway.'), ef('p', 360, 190, 'trachea', 'Hypothyroid by design', 'Levothyroxine from discharge; TSH goal depends on cancer risk.')],
    table: T(CA_CHECK, 'Thyroid bed empty on ultrasound; thyroglobulin as a cancer marker', 'TSH 6–8 weeks after starting levothyroxine; oncology surveillance per ATA risk'),
    impl: { access: [CA_CHECK, 'Voice and swallow assessment if hoarse'], imaging: ['After cancer surgery, thyroglobulin and neck ultrasound are the surveillance tools (ATA 2015)'],
      complications: [['Neck hematoma', 'E'], ['Hypocalcemia (hypoparathyroidism)', 'E'], ['Recurrent laryngeal nerve palsy', 'E'], ['External laryngeal nerve injury (loss of high pitch)', 'E'], ['Permanent hypoparathyroidism', 'L'], ['Over- or under-replacement of thyroxine', 'L']],
      redFlags: [...HEMATOMA, 'Stridor after extubation: bilateral RLN palsy', 'Tetany, carpopedal spasm or prolonged QT: hypocalcemia'], tell: ['Indication, pathology, parathyroid autotransplant, nerve monitoring findings'] } }),
  v({ id: 'hemithyroidectomy', name: 'Hemithyroidectomy (lobectomy)', category: 'thyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'The right thyroid lobe and isthmus are removed; the left lobe, both left parathyroids and the left recurrent laryngeal nerve are untouched.',
    caption: 'Used for indeterminate nodules, low-risk small cancers and unilateral compressive nodules. Only one recurrent laryngeal nerve is at risk, so bilateral cord palsy cannot occur, and the contralateral parathyroids make permanent hypoparathyroidism very unlikely. Many patients stay euthyroid without levothyroxine; some need it.',
    indication: 'Indeterminate or suspicious unilateral nodule; low-risk differentiated thyroid cancer; unilateral compressive nodule.', layers: [...without(NECK, 'lobeR', 'isthmus'), ['lobeR', 'ghostOutline'], ['isthmus', 'ghostOutline'], ['incision', 'cut']],
    labels: [...keep(neckLabels, 'lobeR', 'isthmus'), ['Removed right lobe', 'lobeR', 296, 220], ['Isthmus divided', 'isthmus', 350, 224]],
    effects: [ef('p', 410, 250, 'lobeL', 'Remaining lobe', 'Often maintains euthyroidism; check TSH at about 6 weeks.'), ef('c', 312, 330, 'rlnR', 'Unilateral RLN risk', 'Hoarseness or weak cough if injured; airway safe because the other cord moves.')],
    table: T('Calcium checks usually not needed (contralateral glands intact)', 'Remaining lobe on ultrasound', 'TSH at about 6 weeks; completion thyroidectomy if pathology requires'),
    impl: { access: ['Voice check if hoarse'], imaging: ['Surveillance ultrasound of the remaining lobe'],
      complications: [['Hematoma', 'E'], ['Unilateral RLN palsy', 'E'], ['Hypothyroidism', 'L']], redFlags: HEMATOMA, tell: ['Final pathology and whether completion surgery is planned'] } }),
  // ---------------- parathyroid ----------------
  v({ id: 'focused-ptx', name: 'Focused parathyroidectomy (single adenoma)', category: 'parathyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'A localized left inferior parathyroid adenoma is removed through a small incision; the other three glands are left in place.',
    caption: 'Most primary hyperparathyroidism is due to one adenoma. When preoperative imaging (ultrasound, sestamibi or 4D-CT) agrees on a single gland, a focused (minimally invasive) approach removes it, usually guided by intraoperative PTH: a large fall after excision suggests no other overactive gland. The remaining glands are suppressed and recover over days to weeks.',
    indication: 'Primary hyperparathyroidism meeting surgical criteria with concordant localization.', layers: [...without(NECK, 'ptIL'), ['adenomaIL', 'ghostOutline'], ['ptIL', 'ghost']],
    anast: [[378, 280, 'Adenoma bed (inferior thyroid artery branch ligated)']],
    labels: [...keep(neckLabels, 'ptIR'), ['Inf. parathyroid', 'ptIR', 304, 272], ['Adenoma removed', 'adenomaIL', 380, 284]],
    effects: [ef('c', 420, 300, 'adenomaIL', 'Transient hypocalcemia / hungry bone', 'Suppressed remaining glands; hungry bone if bone disease is severe (low Ca²⁺, phosphate and Mg²⁺).'), ef('p', 280, 180, 'ptSR', 'Suppressed glands recover', 'PTH normalizes as the remaining glands wake up.')],
    table: T('Calcium check after surgery; vitamin D repletion', 'Localization: ultrasound, sestamibi, 4D-CT (for planning, not diagnosis)', 'Calcium and PTH at about 6 months to confirm cure'),
    impl: { access: [CA_CHECK], imaging: ['Imaging localizes; it does not diagnose: a negative scan does not exclude primary HPT (AAES 2016)'],
      complications: [['Transient hypocalcemia, hungry bone syndrome', 'E'], ['RLN injury (uncommon)', 'E'], ['Persistent disease (missed second gland)', 'E'], ['Recurrence', 'L']],
      redFlags: ['Persistently high Ca²⁺ after surgery: missed multigland disease or ectopic gland'], tell: ['Intraoperative PTH values and pathology'] } }),
  v({ id: 'four-gland', name: 'Bilateral exploration / subtotal parathyroidectomy', category: 'parathyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'All four glands are explored; for hyperplasia, three and a half glands are removed, leaving a small vascularized remnant marked with a clip.',
    caption: 'Bilateral exploration is used when imaging is negative or discordant, and for multigland disease: MEN1, lithium-associated and secondary or tertiary hyperparathyroidism in kidney disease. Subtotal parathyroidectomy leaves about half of one gland on its blood supply; alternatively, total parathyroidectomy with autotransplantation into forearm or neck muscle.',
    indication: 'Multigland hyperplasia (MEN1, tertiary HPT, lithium); non-localizing primary HPT.', layers: [...without(NECK, 'ptSR', 'ptSL', 'ptIR', 'ptIL'), ['ptSL', 'ghostOutline'], ['ptIR', 'ghostOutline'], ['ptIL', 'ghostOutline'], ['ptSR', 'ghostOutline'], ['remnantSR', 'pancreas'], ['remnantClip', 'staple']],
    labels: [...keep(neckLabels, 'ptSR', 'ptIR'), ['Remnant (½ gland)', 'remnantSR', 306, 178], ['Removed gland', 'ptIR', 304, 272], ['Removed glands', 'ptSL', 374, 178]],
    effects: [ef('c', 270, 200, 'remnantSR', 'Hypoparathyroidism', 'Remnant may fail; risk higher than focused surgery.'), ef('c', 410, 180, 'ptSL', 'Recurrence', 'The remnant can regrow in MEN1 or ongoing CKD stimulus.')],
    table: T('Close Ca²⁺ monitoring; in dialysis patients, hungry bone can need IV calcium', 'Clip marks the remnant on imaging', 'Ca²⁺, PTH; recurrence surveillance (MEN1, CKD)'),
    impl: { access: [CA_CHECK, 'Dialysis patients: plan calcium and active vitamin D with the renal team'], imaging: ['Clip at the remnant guides any re-operation'],
      complications: [['Hungry bone syndrome', 'E'], ['Hypoparathyroidism', 'A'], ['RLN injury', 'E'], ['Recurrent hyperparathyroidism', 'L']],
      redFlags: ['Severe hypocalcemia in the first days after parathyroidectomy for renal HPT: hungry bone'], tell: ['Number of glands removed, remnant or autograft site'] } }),
  v({ id: 'ectopic-pth', name: 'Ectopic parathyroid sites', category: 'parathyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'Usual positions of the four glands with common ectopic sites: undescended (high in the neck), intrathyroidal, retroesophageal and thymic or anterior mediastinal.',
    caption: 'Inferior parathyroids descend with the thymus (third pharyngeal pouch) and can stop high near the carotid bifurcation or travel into the thymus and anterior mediastinum. Superior glands (fourth pouch) can drift behind the esophagus. Glands can also lie within the thyroid. Ectopic glands explain many failed explorations; 4D-CT or sestamibi with SPECT helps find them.',
    indication: 'Persistent or recurrent hyperparathyroidism; non-localizing imaging.', layers: [...NECK, ['thymus', 'organ'], ['ectUndesc', 'collection'], ['ectIntra', 'collection'], ['ectRetro', 'collection'], ['ectThymic', 'collection']],
    labels: [...keep(neckLabels, 'arch', 'trachea'), ['Undescended', 'ectUndesc', 296, 64], ['Intrathyroidal', 'ectIntra', 308, 234], ['Retroesophageal', 'ectRetro', 352, 330], ['Thymic', 'ectThymic', 392, 440], ['Thymus', 'thymus', 400, 430]],
    effects: [ef('c', 420, 400, 'ectThymic', 'Missed gland', 'Persistent hypercalcemia after surgery often reflects an ectopic or fifth gland.')],
    table: T('—', '4D-CT, sestamibi SPECT, ultrasound; selective venous sampling in re-operation', 'Re-operation at experienced centers'),
    impl: { access: ['Re-operative neck surgery carries higher nerve and parathyroid risk'], imaging: ['Mediastinal glands may need thoracoscopic removal'], complications: [['Persistent disease after first surgery', 'E']], redFlags: ['Hypercalcemia persisting beyond 6 months after parathyroidectomy: persistent disease'], tell: ['Previous operative notes and all imaging'] } }),
  // ---------------- adrenal ----------------
  v({ id: 'normal-adrenal', name: 'Adrenals and their veins', category: 'reference', frame: 'adrenal', ref: 'normal-adrenal',
    desc: 'Frontal schematic of both adrenal glands on the upper poles of the kidneys, the short right adrenal vein entering the IVC and the left adrenal vein joining the inferior phrenic vein and draining into the left renal vein.',
    caption: 'The right adrenal is pyramidal and tucked behind the IVC and liver; its single vein is very short and enters the posterior IVC directly. The left adrenal is crescentic, near the aorta, pancreas tail and spleen; its vein is longer, joins the inferior phrenic vein and drains into the left renal vein. These differences explain why right adrenal vein sampling is technically harder and why right adrenalectomy risks IVC bleeding.',
    indication: 'Reference anatomy for adrenalectomy and adrenal vein sampling.', layers: ADR, labels: adrLabels,
    table: T('—', 'Adrenal-protocol CT (unenhanced attenuation, washout) characterizes nodules', '—'),
    impl: { access: ['Adrenal nodules are common incidental findings: assess function (cortisol, metanephrines, and aldosterone if hypertensive) and imaging features'], imaging: ['Low unenhanced CT attenuation (lipid-rich) suggests a benign adenoma'], complications: [['Baseline anatomy', 'A']], redFlags: ['Large or growing adrenal mass with heterogeneous imaging: adrenocortical carcinoma until proven otherwise'] } }),
  v({ id: 'right-adx', name: 'Right adrenalectomy', category: 'adrenal', frame: 'adrenal', ref: 'normal-adrenal',
    desc: 'The right adrenal with a tumor is removed, usually laparoscopically or retroperitoneoscopically; the short right adrenal vein is clipped flush with the IVC.',
    caption: 'The liver is retracted and the gland dissected off the IVC. The short, wide right adrenal vein is the critical step: tearing it causes brisk IVC bleeding. In pheochromocytoma, early vein control limits catecholamine surges. After removal of a cortisol-producing adenoma, the contralateral gland is suppressed and needs glucocorticoid cover.',
    indication: 'Aldosterone- or cortisol-producing adenoma, pheochromocytoma, suspicious or large mass.', layers: [...without(ADR, 'adrenalRA', 'adrVR'), ['adrenalRA', 'ghostOutline'], ['adenomaRA', 'ghostOutline'], ['adrVR', 'ghost'], ['adrRClip', 'staple']],
    labels: [...keep(adrLabels, 'adrenalRA', 'adrVR'), ['Removed adrenal', 'adrenalRA', 236, 200], ['Adrenal vein clip', 'adrRClip', 284, 190]],
    effects: [ef('c', 286, 214, 'adrRClip', 'IVC injury', 'Bleeding from the short adrenal vein or IVC.'), ef('p', 200, 150, 'adrenalRA', 'Hormone withdrawal', 'Cortisol adenoma: adrenal insufficiency of the other gland; aldosteronoma: hyperkalemia risk; pheo: hypotension and hypoglycemia.')],
    table: T('Pheo: α-blockade beforehand; cortisol adenoma: perioperative glucocorticoids', 'Empty adrenal bed, clips by the IVC', 'Biochemical cure testing (aldosterone, cortisol, metanephrines)'),
    impl: { access: ['Pheochromocytoma: α-blockade and volume before surgery; watch BP and glucose after tumor removal', 'Cortisol-producing adenoma: steroid cover and taper with testing of HPA recovery'], imaging: ['Clips at the IVC; no gland in the right adrenal bed'],
      complications: [['Bleeding (IVC, adrenal vein)', 'E'], ['Adrenal insufficiency after cortisol adenoma', 'E'], ['Hyperkalemia after aldosteronoma (suppressed contralateral zona glomerulosa)', 'E'], ['Post-pheo hypotension, rebound hypoglycemia', 'E']],
      redFlags: ['Hypotension, vomiting and hyponatremia after adrenalectomy for Cushing: adrenal insufficiency, give hydrocortisone'], tell: ['Tumor type, perioperative steroid plan'] } }),
  v({ id: 'left-adx', name: 'Left adrenalectomy', category: 'adrenal', frame: 'adrenal', ref: 'normal-adrenal',
    desc: 'The left adrenal with an adenoma is removed; the left adrenal vein is clipped near its junction with the left renal vein.',
    caption: 'The spleen and pancreatic tail are mobilized medially. The left adrenal vein is longer, joins the inferior phrenic vein and drains into the left renal vein, so it is controlled close to the renal vein. Pancreatic tail and splenic injuries are the left-sided risks.',
    indication: 'Aldosterone- or cortisol-producing adenoma, pheochromocytoma, suspicious or large mass.', layers: [...without(ADR, 'adrenalLA', 'adrVL'), ['adrenalLA', 'ghostOutline'], ['adenomaLA', 'ghostOutline'], ['adrVL', 'ghost'], ['adrLClip', 'staple']],
    labels: [...keep(adrLabels, 'adrenalLA', 'adrVL'), ['Removed adrenal', 'adrenalLA', 476, 200], ['Adrenal vein clip', 'adrLClip', 466, 262]],
    effects: [ef('c', 540, 240, 'spleen', 'Spleen or pancreatic tail injury', 'Bleeding, pancreatic leak (drain amylase).'), ef('p', 420, 190, 'adrenalLA', 'Cure of aldosteronism', 'BP and K⁺ improve; many still need some antihypertensives.')],
    table: T('As for right adrenalectomy', 'Clips at the left renal vein', 'Biochemical cure testing'),
    impl: { access: ['Stop K⁺ supplements and MRAs after aldosteronoma removal; check K⁺ and creatinine in the first weeks'], imaging: ['Clips near the left renal vein'],
      complications: [['Bleeding', 'E'], ['Pancreatic leak, splenic injury', 'E'], ['Hyperkalemia after aldosteronoma', 'E'], ['Adrenal insufficiency after cortisol adenoma', 'E']],
      redFlags: ['Fever and left upper quadrant collection: pancreatic leak'], tell: ['Tumor type, preoperative K⁺ and BP regimen'] } }),
  v({ id: 'avs', name: 'Adrenal vein sampling (AVS)', category: 'adrenal', frame: 'adrenal', ref: 'normal-adrenal',
    desc: 'Catheters introduced from the femoral vein sample blood from the right adrenal vein (directly off the IVC) and the left adrenal vein (via the left renal vein), with a peripheral IVC sample for comparison.',
    caption: 'AVS shows whether primary aldosteronism is unilateral (surgically curable) or bilateral (treated with MRAs). Cortisol in each sample confirms the catheter was in the adrenal vein (selectivity); aldosterone:cortisol ratios compare the two sides (lateralization). The right vein is short and hard to cannulate, the commonest cause of failed AVS.',
    indication: 'Confirmed primary aldosteronism in a patient who would accept surgery (Funder 2016).', layers: [...ADR, ['avsR', 'cannula'], ['avsL', 'cannula']],
    anast: [[272, 189, 'Right adrenal vein sample', 'tip'], [468, 228, 'Left adrenal vein sample', 'tip'], [302, 420, 'Peripheral (IVC) sample', 'tip']],
    labels: [...keep(adrLabels, 'adrVR', 'adrVL'), ['Right AVS catheter', 'avsR', 300, 250], ['Left AVS catheter', 'avsL', 420, 292]],
    effects: [ef('p', 230, 260, 'adrVR', 'Selectivity and lateralization', 'Adrenal-to-peripheral cortisol confirms position; a much higher aldosterone:cortisol ratio on one side indicates a unilateral source.'), ef('c', 270, 160, 'adrVR', 'Adrenal vein injury', 'Rare: rupture, thrombosis or infarction with flank pain.')],
    table: T('Correct hypokalemia beforehand; MRAs may need adjusting per center protocol', 'Venography confirms catheter position', 'Surgery if lateralized'),
    impl: { access: ['Correct K⁺ before sampling; follow the center\'s protocol for interfering drugs and whether cosyntropin is used'], imaging: ['CT alone misclassifies laterality in a significant share of patients, hence AVS'],
      complications: [['Groin hematoma', 'E'], ['Adrenal vein rupture or thrombosis (rare)', 'E']], redFlags: ['Severe flank or back pain after AVS: adrenal vein injury or hemorrhage'], tell: ['Selectivity and lateralization indices from the report'] } }),
  // ---------------- pituitary ----------------
  v({ id: 'normal-sella', name: 'Sella and pituitary (sagittal)', category: 'reference', frame: 'sella', ref: 'normal-sella',
    desc: 'Sagittal schematic of the nasal cavity, sphenoid sinus, sella turcica with anterior and posterior pituitary, stalk, hypothalamus, optic chiasm, clivus and internal carotid artery.',
    caption: 'The pituitary sits in the sella turcica, a bony cup in the sphenoid bone, directly above the sphenoid sinus. The optic chiasm lies just above and in front of the stalk; the cavernous sinuses with the internal carotid arteries and cranial nerves III, IV, V1, V2 and VI lie on either side. The anterior lobe is glandular (portal blood supply); the posterior lobe is neural tissue releasing ADH and oxytocin.',
    indication: 'Reference anatomy for pituitary tumors and transsphenoidal surgery.', layers: SELLA, labels: sellaLabels,
    table: T('—', 'Pituitary-protocol MRI', '—'),
    impl: { access: ['Upward growth compresses the chiasm (bitemporal field loss); lateral growth enters the cavernous sinus (diplopia)'], imaging: ['Dedicated pituitary MRI with contrast; formal visual fields for macroadenomas'], complications: [['Baseline anatomy', 'A']], redFlags: ['Sudden severe headache, visual loss or ophthalmoplegia with a known adenoma: apoplexy, give hydrocortisone and get urgent imaging'] } }),
  v({ id: 'macroadenoma', name: 'Pituitary macroadenoma', category: 'pituitary', frame: 'sella', ref: 'normal-sella',
    desc: 'An adenoma larger than 1 cm expands the sella and grows upward to compress the optic chiasm and stalk.',
    caption: 'Macroadenomas present with visual loss, headache or hypopituitarism, or as incidental findings. Upward extension compresses the chiasm; stalk compression raises prolactin modestly; compression of normal gland causes deficiencies, typically GH and gonadotropins first, then TSH and ACTH. Prolactinomas are treated medically; most other symptomatic macroadenomas are resected transsphenoidally.',
    indication: 'Teaching view: mass effects of a pituitary tumor.', layers: [...without(SELLA, 'pituitary', 'postPit'), ['adenomaP', 'collection'], ['postPit', 'native']],
    labels: [...keep(sellaLabels, 'pituitary'), ...sL([['Macroadenoma', 'adenomaP', 420, 170]])],
    effects: [sE('c', 396, 110, 'chiasm', 'Chiasm compression', 'Bitemporal hemianopia; check formal visual fields.'), sE('c', 470, 130, 'stalk', 'Stalk effect', 'Mild hyperprolactinemia from interrupted dopamine.'), sE('c', 470, 210, 'adenomaP', 'Hypopituitarism and apoplexy', 'Loss of axes; sudden hemorrhage causes apoplexy.')],
    table: T('Check all axes; hydrocortisone first if ACTH-deficient', 'MRI: size, chiasm contact, cavernous invasion', 'Visual fields, hormone testing'),
    impl: { access: ['Screen all axes (cortisol, free T4, prolactin, IGF-1, gonadal hormones)'], imaging: ['Very large tumors with only mild prolactin rise: request a diluted prolactin (hook effect)'],
      complications: [['Visual loss', 'A'], ['Hypopituitarism', 'A'], ['Apoplexy', 'A']], redFlags: ['Apoplexy: thunderclap headache, visual loss, ophthalmoplegia, hypotension'], tell: ['Hormone panel, visual fields and MRI size'] } }),
  v({ id: 'transsphenoidal', name: 'Endoscopic transsphenoidal surgery', category: 'pituitary', frame: 'sella', ref: 'normal-sella',
    desc: 'An endoscope passes through the nostril and sphenoid sinus, the sella floor is opened and the tumor removed; the defect is repaired, often with a nasoseptal flap.',
    caption: 'The approach goes through the nasal cavity, opens the front wall of the sphenoid sinus and then the floor of the sella. The tumor is removed from below, decompressing the chiasm. The opening is sealed with fat, fascia or a vascularized nasoseptal flap to prevent CSF leak. Water balance and cortisol are the main medical issues afterwards.',
    indication: 'Non-functioning macroadenoma with mass effect; Cushing disease; acromegaly; selected prolactinomas.', layers: [...without(SELLA, 'pituitary'), ['pituitary', 'organ'], ['scope', 'device'], ['sphenoidOpen', 'cut'], ['sellaOpen', 'cut'], ['repair', 'graft'], ['flap', 'graft']],
    labels: [...sellaLabels.filter(l => l[1] !== 'sellaFloor'), ...sL([['Endoscope path', 'scope', 160, 260], ['Sphenoid opened', 'sphenoidOpen', 312, 260], ['Sella repair', 'repair', 432, 214], ['Nasoseptal flap', 'flap', 240, 298]])],
    effects: [sE('c', 470, 230, 'repair', 'CSF leak', 'Clear, salty nasal drip, especially on leaning forward; meningitis risk.'), sE('c', 500, 120, 'stalk', 'DI and SIADH', 'DI in the first days, delayed hyponatremia often around a week after surgery.'), sE('c', 400, 280, 'icaSag', 'Carotid injury (rare)', 'Massive epistaxis intraoperatively.'), sE('p', 380, 150, 'chiasm', 'Vision improves', 'Decompression often improves visual fields.')],
    table: T('No nose blowing, straws or CPAP without surgical approval; steroid cover per protocol', 'Postoperative MRI after healing', 'Na⁺ checks for about 1–2 weeks; reassess all axes'),
    impl: { access: ['Avoid nasal instrumentation (NG tubes, nasal CPAP, nasotracheal intubation) unless the neurosurgeon agrees', 'Glucocorticoid cover until the HPA axis is tested'], imaging: ['Early MRI shows packing and blood; true residual tumor is judged later'],
      complications: [['Diabetes insipidus', 'E'], ['Delayed hyponatremia (SIADH-like)', 'E'], ['Adrenal insufficiency', 'E'], ['CSF leak, meningitis', 'E'], ['Epistaxis, sinusitis', 'A'], ['New hypopituitarism', 'L']],
      redFlags: ['Clear nasal drainage or headache with fever after transsphenoidal surgery: CSF leak or meningitis', 'Polyuria with rising Na⁺: DI; confusion with falling Na⁺ a week later: SIADH phase'], tell: ['Tumor type, intraoperative CSF leak, steroid plan, desmopressin needs'] } }),
  v({ id: 'thyroid-fna', name: 'Thyroid nodule fine-needle aspiration (FNA)', category: 'thyroid', frame: 'neck', ref: 'normal-neck',
    desc: 'A fine needle guided by ultrasound samples a nodule in the right thyroid lobe. Drawn in the plane of the page; in practice the needle enters from the front of the neck, avoiding the carotid artery and jugular vein.',
    caption: 'Ultrasound features (solid, hypoechoic, irregular margins, microcalcifications, taller-than-wide) together with size decide which nodules need FNA, using a risk system such as ACR TI-RADS or the ATA patterns. Check TSH first: a low TSH suggests a hyperfunctioning ("hot") nodule, which is rarely malignant and is assessed with a radionuclide scan rather than FNA. A 25–27-gauge needle is passed several times under local anesthetic or none. Cytology is reported in Bethesda categories I–VI, from non-diagnostic to malignant; the indeterminate categories (III and IV) may go on to molecular testing, repeat FNA or diagnostic lobectomy.',
    indication: 'Thyroid nodule meeting size and ultrasound-risk criteria; suspicious cervical lymph node.',
    layers: [...NECK, ['thyNodule', 'mass'], ['fnaNeedle', 'device']],
    anast: [[308, 250, 'Needle tip in nodule', 'tip']],
    labels: [...neckLabels.filter(l => !['ptIR', 'ptSR'].includes(l[1])), ['Nodule', 'thyNodule', 306, 236], ['FNA needle', 'fnaNeedle', 318, 310]],
    effects: [ef('p', 270, 236, 'thyNodule', 'Bethesda result guides treatment', 'Benign (II): ultrasound follow-up. Indeterminate (III–IV): molecular test, repeat or lobectomy. Suspicious or malignant (V–VI): surgery.'),
      ef('c', 340, 280, 'fnaNeedle', 'Hematoma', 'Small neck hematomas are common and settle with pressure; rapidly enlarging swelling with stridor is an emergency (rare).'),
      ef('c', 270, 180, 'lobeR', 'Non-diagnostic sample', 'Often with cystic nodules; repeat under ultrasound.')],
    table: T('Anticoagulants usually continued for FNA (fine needle); check local policy', 'Ultrasound with a risk-stratification system; TSH first', 'Bethesda category decides follow-up ultrasound, repeat FNA, molecular testing or surgery'),
    impl: { access: ['Check TSH before ordering FNA; if suppressed, get a thyroid scan first'], imaging: ['Neck ultrasound reports nodule size and risk category and looks at the lateral neck nodes'],
      complications: [['Local pain, small hematoma', 'E'], ['Vasovagal reaction', 'E'], ['Large hematoma with airway compromise (rare)', 'E'], ['Non-diagnostic or indeterminate result needing repeat', 'A']],
      redFlags: ['Rapidly enlarging neck swelling, stridor or difficulty swallowing after FNA: airway emergency'], tell: ['Nodule size, ultrasound risk category, TSH, Bethesda category'] } }),
];

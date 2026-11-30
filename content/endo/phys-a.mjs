// Endocrine physiology, part A: hypothalamic–pituitary axes, thyroid, adrenal cortex and steroidogenesis.
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;

// ======================= 1. Hypothalamic–pituitary axes =======================
function hpFig() {
  const P = 'fh', OVK = 'primary secondary stalk prl sheehan';
  let s = '';
  s += box(220, 24, 200, 44, ['Hypothalamus', 'releasing hormones → portal blood'], 'box', 'ss');
  s += box(220, 120, 200, 44, ['Anterior pituitary', 'trophic hormones'], 'box', 'ss');
  s += g({ 'data-s': '1' }, arr(320, 68, 320, 116, P, 'horm') + text(330, 98, 'CRH, TRH, GnRH, GHRH; dopamine (−)', 'ss horm', 'start'));
  const T = [[80, 'Adrenal cortex', 'cortisol', 'ACTH'], [200, 'Thyroid', 'T4 → T3', 'TSH'], [320, 'Gonads', 'sex steroids', 'LH, FSH'], [440, 'Liver', 'IGF-1', 'GH'], [560, 'Breast', 'lactation', 'PRL']];
  T.forEach(([x, a, b, h], i) => {
    s += box(x - 55, 236, 110, 42, [a, b], 'box', 'ss');
    s += g({ 'data-s': i === 4 ? '2 5' : '2' }, arr(320 + (x - 320) * 0.25, 166, x, 230, P) + text(x + (x < 320 ? -6 : x > 320 ? 6 : 8), 206, h, 'ion', x < 320 ? 'end' : 'start'));
  });
  s += g({ 'data-s': '3 4', 'data-only': '3 4' }, ring(25, 236, 110, 42) + ring(145, 236, 110, 42) + ring(265, 236, 110, 42) + ring(385, 236, 110, 42));
  s += g({ 'data-s': '4' }, `<path d="M28 236 C10 160 60 60 214 46" fill="none" style="stroke:var(--c-acid)" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#${P}-acid)"/>` + text(26, 150, '−', 'sh acid', 'start'));
  s += g({ 'data-s': '5', 'data-only': '5' }, ring(505, 236, 110, 42));
  s += stepBox('4', OVK, 296, 'Negative feedback: target hormones suppress the hypothalamus and pituitary', 'measure the trophic and target hormone together to localize the lesion');
  s += stepBox('5', OVK, 296, 'Prolactin is under tonic inhibition by hypothalamic dopamine', 'anything that cuts the stalk or blocks D2 receptors raises prolactin');
  s += g({ 'data-ov': 'primary' }, xm(80, 257, 10));
  s += sumBox('primary', 296, 'Primary (gland) failure: target hormone ↓, trophic hormone ↑', 'e.g. Addison: cortisol low, ACTH high (hyperpigmentation); Hashimoto: T4 low, TSH high');
  s += g({ 'data-ov': 'secondary' }, xm(320, 142, 11));
  s += sumBox('secondary', 296, 'Secondary (pituitary) failure: target ↓ with trophic hormone low or "normal"', 'e.g. low free T4 with a normal TSH is central hypothyroidism: TSH cannot be used to dose levothyroxine');
  s += g({ 'data-ov': 'stalk' }, xm(320, 92, 10));
  s += sumBox('stalk', 296, 'Stalk compression (non-functioning macroadenoma, surgery)', 'dopamine cannot reach lactotrophs → mild prolactin rise; other axes may fall');
  s += g({ 'data-ov': 'prl' }, ring(505, 236, 110, 42));
  s += sumBox('prl', 296, 'Prolactinoma: prolactin suppresses GnRH pulses', 'amenorrhea, galactorrhea, low libido; dopamine agonists shrink most tumors');
  s += g({ 'data-ov': 'sheehan' }, ring(220, 120, 200, 44));
  s += sumBox('sheehan', 296, 'Sheehan syndrome / pituitary apoplexy', 'infarction or hemorrhage → loss of several axes; cortisol replacement first');
  return pfig({
    id: 'pf-hp', prefix: P, title: 'Hypothalamic–pituitary axes and feedback', tag: 'Stepwise · lesion overlays', w: 640, h: 350,
    label: 'Hypothalamus, anterior pituitary and five target glands', desc: 'The hypothalamus sends releasing hormones and dopamine to the anterior pituitary, which secretes ACTH, TSH, LH and FSH, GH and prolactin to the adrenal cortex, thyroid, gonads, liver and breast, with a negative feedback arrow and overlays for primary, secondary and stalk lesions, prolactinoma and Sheehan syndrome.',
    svg: s,
    steps: [
      ['Releasing hormones', 'Hypothalamic neurons release CRH, TRH, GnRH and GHRH into the hypophyseal portal system. Dopamine is the exception: it inhibits prolactin.'],
      ['Trophic hormones', 'Anterior pituitary cells answer with ACTH, TSH, LH and FSH, GH and prolactin, each acting on its target gland or tissue.'],
      ['Target hormones', 'Cortisol, thyroid hormone, sex steroids and IGF-1 are the hormones that act on tissues and that you usually treat or replace.'],
      ['Negative feedback', 'Target hormones suppress their own releasing and trophic hormones. Reading the pair (e.g. TSH with free T4, ACTH with cortisol) tells you whether the gland (primary) or the pituitary/hypothalamus (secondary/tertiary) has failed.'],
      ['Prolactin and dopamine', 'Prolactin is held down tonically by dopamine. Stalk compression, antipsychotics and metoclopramide (D2 blockers) raise it; dopamine agonists lower it.']
    ],
    overlays: [
      ['primary', 'Primary failure', 'Gland failure removes feedback, so the trophic hormone rises: high TSH in primary hypothyroidism, high ACTH in Addison disease (with hyperpigmentation and, because the zona glomerulosa is affected, mineralocorticoid deficiency).'],
      ['secondary', 'Secondary failure', 'Pituitary disease: target hormone low with an inappropriately low or normal trophic hormone. In secondary adrenal insufficiency aldosterone is preserved (RAAS-driven), so hyperkalemia is not a feature.'],
      ['stalk', 'Stalk effect', 'Large non-prolactin tumors compress the stalk; prolactin rises only modestly. Very high prolactin suggests a prolactinoma instead.'],
      ['prl', 'Prolactinoma', 'Hyperprolactinemia suppresses GnRH pulsatility: hypogonadism. Check pregnancy, drugs, hypothyroidism (TRH stimulates prolactin) and kidney function first.'],
      ['sheehan', 'Sheehan / apoplexy', 'Postpartum hemorrhage infarcts the enlarged pituitary (failure to lactate is an early clue); apoplexy is hemorrhage into a tumor with sudden headache and visual loss. Treat cortisol deficiency before thyroid hormone replacement.']
    ],
    cap: '<b>Overview.</b> Five axes, one logic: releasing hormone → trophic hormone → target hormone, with feedback. Step through, then overlay a lesion and read the hormone pair.'
  });
}

export const hp = () => section({
  id: 'endo-hp', label: 'Section 1', title: 'Hypothalamic–pituitary axes and feedback',
  t30: [
    'Interpret every axis as a pair: trophic hormone + target hormone.',
    'Primary failure: target low, trophic high. Secondary/tertiary: target low, trophic low or "normal".',
    'Central hypothyroidism: TSH is useless for monitoring; dose by free T4.',
    'Prolactin is the only pituitary hormone under tonic inhibition (dopamine).',
    'With combined deficiencies, replace cortisol before thyroid hormone.'
  ],
  body: '<div class="grid2">' + card('Reading the hormone pair', table(['Pattern', 'Meaning', 'Example'], [
    ['Target ↓, trophic ↑', 'Primary gland failure', 'Hashimoto, Addison, primary ovarian insufficiency'],
    ['Target ↓, trophic ↓/normal', 'Pituitary or hypothalamic failure', 'Macroadenoma, apoplexy, after cranial irradiation'],
    ['Target ↑, trophic ↓', 'Autonomous gland', 'Graves, toxic nodule, adrenal Cushing'],
    ['Target ↑, trophic ↑/normal', 'Trophic-hormone excess or resistance', 'TSH-oma, Cushing disease, thyroid hormone resistance']
  ])) + card('Bedside pituitary pearls', ul([
    'Bitemporal hemianopia: compression of the optic chiasm from below.',
    'GH excess grows hands, feet, jaw and soft tissue; screen with IGF-1.',
    'Glucocorticoids (oral, inhaled, injected, topical) suppress ACTH: the commonest cause of adrenal insufficiency when stopped.',
    'Posterior pituitary (ADH, oxytocin) is neural tissue; diabetes insipidus after pituitary surgery reflects stalk or hypothalamic injury.',
    def('Hook effect', 'Very high prolactin saturates the two-site immunoassay and reads falsely low; diluting the sample reveals the true level.') + ': a giant prolactinoma can read only mildly high; ask for dilution.'
  ])) + '</div>',
  figs: [hpFig()],
  wrong: [
    ['ACTH drives cortisol', 'Exogenous glucocorticoid withdrawal', 'Suppressed CRH/ACTH and atrophic zona fasciculata', 'Fatigue, hypotension, hyponatremia (no hyperkalemia)', 'Stress-dose steroids for surgery or illness'],
    ['Pituitary intact', 'Pituitary apoplexy', 'Hemorrhage or infarction of an adenoma', 'Thunderclap headache, ophthalmoplegia, visual loss, shock', 'Hydrocortisone immediately'],
    ['Dopamine holds prolactin down', 'Drug-induced hyperprolactinemia', 'D2 blockade (antipsychotics, metoclopramide)', 'Galactorrhea, amenorrhea', 'Usually moderate elevation'],
    ['GH pulses suppressed by glucose', 'Acromegaly', 'GH-secreting adenoma', 'Coarse features, sweating, OSA, diabetes, cardiomyopathy', 'IGF-1 high; GH not suppressed by oral glucose'],
    ['TSH reflects thyroid status', 'Central hypothyroidism', 'Pituitary TSH deficiency', 'Low free T4, low or normal TSH', 'Check other axes; titrate to free T4']
  ],
  boxes: {
    pearl: ['Hyperkalemia points to primary (adrenal) not secondary adrenal insufficiency: aldosterone depends on the RAAS, not ACTH.'],
    pit: ['Starting levothyroxine in untreated adrenal insufficiency can precipitate adrenal crisis by speeding cortisol clearance.'],
    hy: ['Patients on long-term glucocorticoids need stress dosing for surgery, sepsis or severe illness, and should not stop suddenly.']
  },
  case: { title: 'Headache and hypotension after delivery', stem: 'A woman had a 2.5 L postpartum hemorrhage. Weeks later she cannot breastfeed, is fatigued and has Na⁺ 128 mmol/L, K⁺ 4.1 mmol/L, low free T4 with a normal TSH.', qa: [
    ['What is the lesion?', 'Pituitary infarction (Sheehan syndrome) with secondary hypothyroidism, secondary adrenal insufficiency and loss of prolactin.'],
    ['What should be replaced first and why?', 'Hydrocortisone, then levothyroxine: thyroid hormone increases cortisol metabolism and can provoke adrenal crisis.']
  ] },
  quiz: { title: 'Pituitary axes quiz', qs: [
    { stem: 'Low free T4 with a TSH of 1.2 mU/L (normal range) suggests:', opts: ['Primary hypothyroidism', 'Central hypothyroidism', 'Subclinical hypothyroidism', 'Euthyroid state'], ans: 'b', exp: 'A normal TSH is inappropriate when free T4 is low.' },
    { stem: 'Which feature distinguishes primary from secondary adrenal insufficiency?', opts: ['Hyponatremia', 'Hyperkalemia and hyperpigmentation', 'Hypoglycemia', 'Fatigue'], ans: 'b', exp: 'Primary disease removes aldosterone and raises ACTH (melanocortin effect on skin).' },
    { stem: 'A patient starts risperidone and develops galactorrhea. The mechanism is:', opts: ['TRH excess', 'D2 receptor blockade', 'Estrogen excess', 'Pituitary apoplexy'], ans: 'b', exp: 'Dopamine tonically inhibits lactotrophs.' },
    { stem: 'Best screening test for acromegaly:', opts: ['Random GH', 'IGF-1', 'Prolactin', 'MRI'], ans: 'b', exp: 'IGF-1 integrates pulsatile GH secretion.' },
    { stem: 'In combined cortisol and thyroid deficiency, which is replaced first?', opts: ['Levothyroxine', 'Hydrocortisone', 'Either', 'Testosterone'], ans: 'b', exp: 'Thyroid hormone can precipitate adrenal crisis if cortisol is not replaced.' }
  ] },
  sources: [REF.fleseriu, REF.melmed, TEXTS.williams]
});

// ======================= 2. Thyroid =======================
function thyFig() {
  const P = 'ft', OVK = 'graves hashi iodine amio thion sick';
  let s = '';
  s += `<rect x="20" y="40" width="120" height="250" rx="10" class="art" fill-opacity=".12" style="stroke:none"/>` + text(80, 58, 'Blood', 'ss');
  s += `<rect x="150" y="40" width="260" height="250" rx="12" class="tis" fill-opacity=".7"/>` + text(280, 58, 'Follicular cell', 'sl');
  s += `<rect x="420" y="40" width="200" height="250" rx="40" class="lum"/>` + text(520, 58, 'Colloid (thyroglobulin)', 'ss');
  s += g({ 'data-s': '1' }, `<circle cx="150" cy="100" r="9" class="base"/>` + arr(100, 100, 138, 100, P) + text(96, 104, 'I⁻', 'ion', 'end') + text(162, 104, 'NIS (Na⁺/I⁻)', 'ss', 'start'));
  s += g({ 'data-s': '1 5' }, `<circle cx="150" cy="170" r="9" class="horm"/>` + arr(60, 170, 138, 170, P, 'horm') + text(56, 160, 'TSH', 'ion horm', 'end') + text(162, 174, 'TSH receptor', 'ss', 'start'));
  s += g({ 'data-s': '2' }, `<circle cx="410" cy="100" r="9" class="acid"/>` + arr(400, 100, 440, 100, P) + text(400, 84, 'pendrin, TPO', 'ss', 'end') + text(530, 104, 'I⁻ → I⁰ (TPO, H₂O₂)', 'ss'));
  s += g({ 'data-s': '3' }, text(520, 140, 'iodinate Tg: MIT, DIT', 'ss') + text(520, 160, 'couple: DIT+DIT = T4', 'ss') + text(520, 176, 'MIT+DIT = T3', 'ss'));
  s += g({ 'data-s': '4' }, arr(440, 220, 380, 220, P) + text(300, 224, 'endocytosis, proteolysis', 'ss') + arr(160, 250, 100, 250, P, 'horm') + text(96, 240, 'T4 ≫ T3', 'ion horm', 'end'));
  s += stepBox('5', OVK, 300, 'Peripheral deiodinases: D1 and D2 convert T4 → T3 (active); D3 makes reverse T3', 'about 80% of circulating T3 comes from peripheral conversion; TSH feedback is set by pituitary D2');
  s += g({ 'data-ov': 'graves' }, `<circle cx="150" cy="170" r="17" class="ovfill"/>`);
  s += sumBox('graves', 300, 'Graves disease: TSH-receptor stimulating antibodies (TRAb)', 'diffuse goiter, high uptake, orbitopathy, pretibial myxedema; TSH suppressed');
  s += g({ 'data-ov': 'hashi' }, xm(410, 100, 9));
  s += sumBox('hashi', 300, 'Hashimoto thyroiditis: anti-TPO, lymphocytic destruction', 'commonest cause of hypothyroidism in iodine-sufficient regions');
  s += g({ 'data-ov': 'iodine' }, `<circle cx="150" cy="100" r="17" class="ovfill"/>`);
  s += sumBox('iodine', 300, 'Iodine load (contrast, amiodarone): Wolff–Chaikoff vs Jod-Basedow', 'normal gland briefly shuts down organification; autonomous nodules make more hormone');
  s += g({ 'data-ov': 'amio' }, `<circle cx="150" cy="100" r="17" class="ovfill"/>` + ring(420, 40, 200, 250));
  s += sumBox('amio', 300, 'Amiodarone: iodine load, D1 inhibition, destructive thyroiditis', 'hypothyroidism or thyrotoxicosis (type 1 iodine-induced, type 2 destructive)');
  s += g({ 'data-ov': 'thion' }, xm(410, 100, 9));
  s += sumBox('thion', 300, 'Methimazole and PTU block TPO; PTU also blocks peripheral D1', 'PTU preferred in first-trimester pregnancy and thyroid storm; agranulocytosis risk with both');
  s += sumBox('sick', 300, 'Nonthyroidal illness ("sick euthyroid")', 'D1 ↓ and D3 ↑ → low T3, high reverse T3; TSH low-normal; do not treat');
  return pfig({
    id: 'pf-thy', prefix: P, title: 'Thyroid hormone synthesis, release and activation', tag: 'Stepwise · disease and drug overlays', w: 640, h: 356,
    label: 'Thyroid follicular cell between blood and colloid', desc: 'A follicular cell with the sodium–iodide symporter and TSH receptor on the blood side and pendrin and thyroid peroxidase on the colloid side, iodination and coupling on thyroglobulin, endocytosis and release of T4 and T3, and peripheral deiodinases, with overlays for Graves disease, Hashimoto thyroiditis, iodine load, amiodarone, thionamides and nonthyroidal illness.',
    svg: s,
    steps: [
      ['Iodide trapping', 'The sodium–iodide symporter (NIS) concentrates iodide from blood, driven by the Na⁺ gradient and stimulated by TSH. Radioiodine uptake measures this step.'],
      ['Oxidation and organification', 'Pendrin moves iodide into the colloid; thyroid peroxidase (TPO) oxidizes it with H₂O₂ and attaches it to tyrosines on thyroglobulin.'],
      ['Coupling', 'TPO couples iodotyrosines on thyroglobulin: DIT + DIT → T4, MIT + DIT → T3. Hormone is stored in the colloid, several weeks\' supply.'],
      ['Release', 'TSH triggers endocytosis of colloid and proteolysis of thyroglobulin; mostly T4 is released. Destructive thyroiditis dumps stored hormone without new synthesis (low uptake).'],
      ['Peripheral activation', 'Deiodinases convert T4 to active T3 (D1, D2) or inactive reverse T3 (D3). Illness, fasting, glucocorticoids, propranolol, PTU and amiodarone reduce T4 → T3 conversion.']
    ],
    overlays: [
      ['graves', 'Graves', 'TRAb stimulate the TSH receptor: increased synthesis and release, high and diffuse radioiodine uptake. TRAb cross the placenta and can cause neonatal thyrotoxicosis.'],
      ['hashi', 'Hashimoto', 'Autoimmune destruction with anti-TPO antibodies. Can start with a transient thyrotoxic phase (hashitoxicosis) before hypothyroidism.'],
      ['iodine', 'Iodine load', 'Wolff–Chaikoff: a large iodine load transiently inhibits organification in a normal gland (escape follows in days). Jod-Basedow: iodine fuels excess hormone in autonomous nodules or latent Graves.'],
      ['amio', 'Amiodarone', 'Each tablet carries a large iodine load. Type 1 thyrotoxicosis is iodine-induced (nodular gland or latent Graves); type 2 is a destructive thyroiditis. Hypothyroidism is also common.'],
      ['thion', 'Thionamides', 'Block TPO, so new synthesis stops but stored hormone continues to be released for weeks. Check a neutrophil count if fever or sore throat develops (agranulocytosis).'],
      ['sick', 'Nonthyroidal illness', 'Altered deiodination and binding lower T3 (and in severe illness T4) without true hypothyroidism. Avoid thyroid testing in acute illness unless thyroid disease is suspected.']
    ],
    cap: '<b>Overview.</b> Trap, oxidize, couple, store, release, activate. Step through, then overlay a disease or drug to see which step it hits.'
  });
}

export const thyroid = () => section({
  id: 'endo-thyroid', label: 'Section 2', title: 'Thyroid hormone synthesis, regulation and thyrotoxicosis vs hypothyroidism',
  t30: [
    'TSH is the best single test when the pituitary is normal; it moves log-linearly with free T4.',
    'NIS traps iodide, TPO organifies and couples, deiodinases activate T4 to T3.',
    'Thyrotoxicosis with high uptake = new synthesis (Graves, toxic nodule); low uptake = leak or exogenous (thyroiditis, levothyroxine, iodine).',
    'Thionamides block TPO; PTU also blocks peripheral conversion.',
    'Low T3 in sick patients is usually nonthyroidal illness, not hypothyroidism.'
  ],
  body: '<div class="grid2">' + card('Thyrotoxicosis: production or leak?', table(['Cause', 'Uptake', 'Clue'], [
    ['Graves disease', 'High, diffuse', 'TRAb, orbitopathy'],
    ['Toxic multinodular goiter / adenoma', 'High, focal', 'Nodules, older age'],
    ['Subacute (painful) thyroiditis', 'Low', 'Tender gland, high ESR, after viral illness'],
    ['Painless / postpartum thyroiditis', 'Low', 'Within a year of delivery'],
    ['Exogenous levothyroxine', 'Low', 'Low thyroglobulin'],
    ['Iodine-induced, amiodarone', 'Low or variable', 'Recent contrast or drug']
  ])) + card('Hypothyroidism and drug interactions', ul([
    'Levothyroxine absorption falls with iron, calcium, PPIs, bile acid sequestrants and coffee; take it alone on an empty stomach.',
    'Estrogen and pregnancy raise thyroxine-binding globulin: levothyroxine requirements rise in pregnancy.',
    'Biotin supplements interfere with many immunoassays (falsely high T4, falsely low TSH).',
    'Myxedema coma: hypothermia, hypoventilation, hyponatremia and coma in severe hypothyroidism; give glucocorticoid with IV thyroid hormone.'
  ])) + '</div>',
  figs: [thyFig()],
  wrong: [
    ['TSH receptor responds only to TSH', 'Graves disease', 'Stimulating TRAb', 'Goiter, orbitopathy, AF, weight loss', 'Pretibial myxedema is specific'],
    ['Intact follicles', 'Subacute thyroiditis', 'Destructive release of stored hormone', 'Painful gland, low uptake', 'NSAIDs or steroids; β-blocker; thionamides do not help'],
    ['TPO active', 'Hashimoto', 'Autoimmune destruction', 'Hypothyroidism, goiter or atrophy', 'Anti-TPO positive'],
    ['Normal deiodination', 'Nonthyroidal illness', 'D1 ↓, D3 ↑', 'Low T3, high rT3', 'Recheck after recovery'],
    ['Compensated thyrotoxicosis', 'Thyroid storm', 'Thyrotoxicosis plus a trigger (infection, surgery, iodine)', 'Fever, delirium, tachyarrhythmia, heart failure', 'β-blocker, thionamide, then iodine, steroids']
  ],
  boxes: {
    pearl: ['In thyroid storm give the thionamide before iodine, so iodine is not used as substrate for new hormone.'],
    pit: ['Treating a destructive thyroiditis with methimazole: synthesis is already low; give β-blockers and wait.'],
    hy: ['New AF: check TSH. Subclinical hyperthyroidism in older adults raises AF and bone-loss risk.']
  },
  case: { title: 'Palpitations after a CT scan', stem: 'A 74-year-old with a multinodular goiter has a contrast CT. Three weeks later she has new AF, TSH < 0.01 mU/L and high free T4. Radioiodine uptake is low.', qa: [
    ['What happened?', 'Jod-Basedow: the iodine load fuelled autonomous nodules to make excess hormone.'],
    ['Why is uptake low?', 'The body iodide pool is flooded with non-radioactive iodine, which dilutes the tracer.']
  ] },
  quiz: { title: 'Thyroid quiz', qs: [
    { stem: 'Which drug blocks both TPO and peripheral T4 → T3 conversion?', opts: ['Methimazole', 'Propylthiouracil', 'Potassium iodide', 'Levothyroxine'], ans: 'b', exp: 'PTU also inhibits type 1 deiodinase.' },
    { stem: 'Thyrotoxicosis with a tender thyroid and low radioiodine uptake:', opts: ['Graves disease', 'Toxic adenoma', 'Subacute thyroiditis', 'TSH-oma'], ans: 'c', exp: 'Inflammation releases stored hormone; synthesis is suppressed.' },
    { stem: 'Thyrotoxicosis with low thyroglobulin and low uptake suggests:', opts: ['Factitious levothyroxine', 'Painless thyroiditis', 'Graves', 'Struma ovarii'], ans: 'a', exp: 'Exogenous hormone suppresses the gland, so thyroglobulin is low; in thyroiditis it is high.' },
    { stem: 'A critically ill patient has low T3, normal TSH and high reverse T3. Management:', opts: ['Levothyroxine', 'Liothyronine', 'No thyroid treatment; recheck after recovery', 'Methimazole'], ans: 'c', exp: 'Nonthyroidal illness pattern.' },
    { stem: 'Why does levothyroxine dose need to rise in pregnancy?', opts: ['Faster renal clearance only', 'Increased TBG, placental deiodination and volume', 'TRAb', 'Reduced absorption only'], ans: 'b', exp: 'Estrogen raises TBG; placental D3 and expanded volume add to demand.' }
  ] },
  sources: [REF.ross, REF.haugen, TEXTS.williams]
});

// ======================= 3. Adrenal cortex =======================
function adrFig() {
  const P = 'fs', OVK = 'cah21 cah11 cah17 drugs';
  const X = [130, 320, 510], Y = [64, 134, 204, 274, 344];
  const bx = (c, r, l1, l2, sid) => g({ 'data-s': sid }, box(X[c] - 75, Y[r], 150, 34, l2 ? [l1, l2] : l1, 'box', 'ss'));
  let s = text(130, 40, 'Mineralocorticoid (glomerulosa)', 'ss') + text(320, 40, 'Glucocorticoid (fasciculata)', 'ss') + text(510, 40, 'Androgen (reticularis)', 'ss');
  s += bx(0, 0, 'Pregnenolone', '(from cholesterol, StAR)', '1 3') + bx(1, 0, '17-OH pregnenolone', '', '2 4') + bx(2, 0, 'DHEA', '', '4');
  s += bx(0, 1, 'Progesterone', '', '3') + bx(1, 1, '17-OH progesterone', '', '2') + bx(2, 1, 'Androstenedione', '', '4');
  s += bx(0, 2, '11-Deoxycorticosterone', '', '3') + bx(1, 2, '11-Deoxycortisol', '', '2') + bx(2, 2, 'Testosterone', '(→ estradiol)', '4');
  s += bx(0, 3, 'Corticosterone', '', '3') + bx(1, 3, 'Cortisol', '', '2 5');
  s += bx(0, 4, 'Aldosterone', '', '3');
  // horizontal arrows (17α-hydroxylase, 17,20-lyase)
  [0, 1].forEach(r => { s += arr(206, Y[r] + 17, 242, Y[r] + 17, P) + arr(396, Y[r] + 17, 432, Y[r] + 17, P); });
  s += text(224, Y[0] + 10, '17α', 'ss', 'middle') + text(414, Y[0] + 10, '17,20', 'ss', 'middle');
  // vertical arrows
  const vlab = ['3β-HSD', '21-OH', '11β-OH', 'aldo synthase'];
  [0, 1].forEach(c => [0, 1, 2, 3].forEach(r => { if (c === 1 && r === 3) return; s += arr(X[c], Y[r] + 34, X[c], Y[r + 1] - 2, P) + text(X[c] + 6, Y[r] + 52, vlab[r], 'ss', 'start'); }));
  [0, 1].forEach(r => { s += arr(X[2], Y[r] + 34, X[2], Y[r + 1] - 2, P) + text(X[2] + 6, Y[r] + 52, r ? '17β-HSD' : '3β-HSD', 'ss', 'start'); });
  s += stepBox('1', OVK, 396, 'ACTH → StAR moves cholesterol into mitochondria (rate-limiting step)', 'side-chain cleavage makes pregnenolone, the common precursor in all three zones');
  s += stepBox('5', OVK, 396, 'Cortisol feeds back on ACTH: an enzyme block lowers cortisol → ACTH ↑', 'precursors upstream of the block pile up and spill into the open pathways');
  const xX = (c, r) => xm(X[c] - 26, Y[r] + 52, 8);
  s += g({ 'data-ov': 'cah21' }, xX(0, 1) + xX(1, 1) + ring(X[2] - 75, Y[0], 150, Y[2] + 34 - Y[0]));
  s += sumBox('cah21', 396, '21-hydroxylase deficiency (most CAH): cortisol ↓, aldosterone ↓', '17-OH progesterone ↑ → androgens ↑: virilization, salt wasting in severe forms');
  s += g({ 'data-ov': 'cah11' }, xX(0, 2) + xX(1, 2) + ring(X[0] - 75, Y[2], 150, 34));
  s += sumBox('cah11', 396, '11β-hydroxylase deficiency: deoxycorticosterone accumulates', 'mineralocorticoid excess → hypertension, hypokalemia, plus virilization');
  s += g({ 'data-ov': 'cah17' }, xm(224, Y[0] + 17, 8) + xm(224, Y[1] + 17, 8) + ring(X[0] - 75, Y[2], 150, 104));
  s += sumBox('cah17', 396, '17α-hydroxylase deficiency: no cortisol or sex steroids', 'flow diverted to DOC and corticosterone → hypertension, hypokalemia, hypogonadism');
  s += g({ 'data-ov': 'drugs' }, xX(1, 2) + xX(0, 2));
  s += sumBox('drugs', 396, 'Steroidogenesis inhibitors for Cushing (metyrapone, osilodrostat, ketoconazole)', 'metyrapone and osilodrostat block 11β-hydroxylase; ketoconazole blocks several steps');
  return pfig({
    id: 'pf-adr', prefix: P, title: 'Adrenal steroidogenesis and enzyme blocks', tag: 'Stepwise · CAH and drug overlays', w: 640, h: 450,
    label: 'Adrenal steroid synthesis pathway', desc: 'Pathway map from pregnenolone through progesterone, deoxycorticosterone and corticosterone to aldosterone, through 17-hydroxy steps to cortisol, and through DHEA and androstenedione to testosterone, with 3-beta-HSD, 21-hydroxylase, 11-beta-hydroxylase, aldosterone synthase, 17-alpha-hydroxylase and 17,20-lyase steps, and overlays for 21-, 11-beta- and 17-alpha-hydroxylase deficiency and steroidogenesis inhibitor drugs.',
    svg: s,
    steps: [
      ['Common start', 'ACTH stimulates StAR-mediated cholesterol transport and side-chain cleavage to pregnenolone in all zones.'],
      ['Glucocorticoid path (fasciculata)', '17α-hydroxylation, then 3β-HSD, 21-hydroxylase and 11β-hydroxylase make cortisol. ACTH is the main regulator.'],
      ['Mineralocorticoid path (glomerulosa)', 'Without 17α-hydroxylase, the glomerulosa makes deoxycorticosterone, corticosterone and, via aldosterone synthase, aldosterone. Angiotensin II and K⁺ are the main regulators.'],
      ['Androgen path (reticularis)', '17,20-lyase makes DHEA and androstenedione, converted peripherally to testosterone and estrogens. Adrenal androgens matter most in women.'],
      ['Feedback and blocks', 'Low cortisol raises ACTH, which drives the pathway harder: precursors before a block accumulate and are diverted into the open branches.']
    ],
    overlays: [
      ['cah21', '21-OH deficiency', 'More than 90% of congenital adrenal hyperplasia. Classic salt-wasting form presents in neonates with shock and hyperkalemia; non-classic form presents later with hirsutism and irregular menses. 17-OH progesterone is the diagnostic marker.'],
      ['cah11', '11β-OH deficiency', 'Deoxycorticosterone is a weak mineralocorticoid but accumulates enough to cause hypertension and hypokalemia with suppressed renin.'],
      ['cah17', '17α-OH deficiency', 'Rare: hypertension and hypokalemia with absent puberty (no sex steroids).'],
      ['drugs', 'Inhibitors', 'Used to control cortisol in Cushing syndrome. They raise ACTH and upstream precursors (deoxycorticosterone with 11β block: hypokalemia, hypertension, edema). Etomidate also inhibits 11β-hydroxylase.']
    ],
    cap: '<b>Overview.</b> One cholesterol, three zones, three end products. Step through each path, then overlay an enzyme block and follow where the precursors go.'
  });
}

export const adrenal = () => section({
  id: 'endo-adrenal', label: 'Section 3', title: 'Adrenal cortex: steroidogenesis, cortisol and aldosterone',
  t30: [
    'Glomerulosa → aldosterone (Ang II, K⁺); fasciculata → cortisol (ACTH); reticularis → androgens.',
    'Primary adrenal insufficiency loses cortisol and aldosterone (hyperkalemia, hyperpigmentation); secondary loses cortisol only.',
    'Cushing syndrome screening: late-night salivary cortisol, 24-h urine free cortisol or 1-mg dexamethasone suppression.',
    'Primary aldosteronism: aldosterone:renin ratio screen; most patients are normokalemic.',
    '21-hydroxylase deficiency: cortisol ↓, aldosterone ↓, androgens ↑, 17-OH progesterone ↑.'
  ],
  body: '<div class="grid2">' + card('Cortisol physiology at the bedside', ul([
    'Diurnal rhythm: highest on waking, lowest around midnight (loss of the nadir is an early sign of Cushing syndrome).',
    'Cortisol raises glucose, blood pressure (vascular response to catecholamines) and suppresses inflammation; deficiency causes hypotension, hypoglycemia and hyponatremia.',
    'Cortisol binds the mineralocorticoid receptor; the kidney protects it with 11β-HSD2. Licorice blocks 11β-HSD2 (apparent mineralocorticoid excess).',
    'Adrenal crisis: hypotension, vomiting, abdominal pain, hyponatremia, hyperkalemia; give hydrocortisone immediately, test later.'
  ])) + card('Endocrine Society screening tests', table(['Condition', 'Screen', 'Note'], [
    ['Primary adrenal insufficiency', 'Cortisol with ACTH; cosyntropin stimulation', 'Do not delay treatment in crisis (Bornstein 2016)'],
    ['Cushing syndrome', 'Two of: urine free cortisol, late-night salivary cortisol, 1-mg dexamethasone test', 'Exclude exogenous glucocorticoids first (Nieman 2008)'],
    ['Primary aldosteronism', 'Aldosterone:renin ratio', 'Resistant hypertension, hypokalemia, adrenal incidentaloma (Funder 2016)'],
    ['Pheochromocytoma', 'Plasma free or urine fractionated metanephrines', 'See catecholamines (Lenders 2014)']
  ])) + '</div>',
  figs: [adrFig()],
  wrong: [
    ['Intact adrenal cortex', 'Primary adrenal insufficiency', 'Autoimmune, TB, hemorrhage, metastases', 'Hypotension, hyponatremia, hyperkalemia, pigmentation', 'Hydrocortisone + fludrocortisone'],
    ['Cortisol suppressed by feedback', 'Cushing syndrome', 'Pituitary ACTH (most), ectopic ACTH, adrenal tumor, exogenous', 'Central obesity, striae, proximal weakness, hypertension, diabetes, fractures', 'Ectopic ACTH: hypokalemia, rapid onset'],
    ['Aldosterone tracks renin', 'Primary aldosteronism', 'Adenoma or bilateral hyperplasia', 'Resistant hypertension, ± hypokalemia', 'AVS to lateralize before surgery'],
    ['11β-HSD2 protects MR', 'Licorice / apparent mineralocorticoid excess', 'Cortisol activates MR', 'Hypertension, hypokalemia, low renin and aldosterone', 'History of licorice or chewing tobacco'],
    ['Normal 21-OH', 'Non-classic CAH', 'Partial enzyme defect', 'Hirsutism, oligomenorrhea (mimics PCOS)', '17-OH progesterone']
  ],
  boxes: {
    pearl: ['Hyperkalemia + hyponatremia + hypotension: think adrenal crisis and give hydrocortisone before the cortisol result returns.'],
    pit: ['Dexamethasone does not cross-react with cortisol assays; hydrocortisone and prednisolone do. Draw diagnostic cortisol before giving them if you can do so safely.'],
    hy: ['Teach sick-day rules: double or triple oral glucocorticoid during febrile illness and use injectable hydrocortisone when vomiting.']
  },
  case: { title: 'Hypokalemia and resistant hypertension', stem: 'A 48-year-old on three antihypertensives has K⁺ 3.1 mmol/L, high aldosterone and suppressed renin. CT shows a 1.5 cm left adrenal nodule.', qa: [
    ['What is the physiology?', 'Autonomous aldosterone production suppresses renin; ENaC-driven Na⁺ retention causes hypertension and K⁺ wasting.'],
    ['Why is adrenal vein sampling usually needed?', 'Nodules are common and may be non-functioning; sampling shows whether aldosterone excess is unilateral (curable by adrenalectomy) or bilateral (MRA therapy).']
  ] },
  quiz: { title: 'Adrenal quiz', qs: [
    { stem: 'Hypertension, hypokalemia and virilization in a newborn girl suggest:', opts: ['21-hydroxylase deficiency', '11β-hydroxylase deficiency', '17α-hydroxylase deficiency', 'Aldosterone synthase deficiency'], ans: 'b', exp: 'Deoxycorticosterone excess plus androgen excess.' },
    { stem: 'Which finding favors primary over secondary adrenal insufficiency?', opts: ['Hypoglycemia', 'Hyperkalemia', 'Fatigue', 'Low cortisol'], ans: 'b', exp: 'Aldosterone is lost only when the adrenal itself fails.' },
    { stem: 'Chronic licorice ingestion causes hypertension because it:', opts: ['Stimulates renin', 'Inhibits 11β-HSD2', 'Blocks ENaC', 'Increases ACTH'], ans: 'b', exp: 'Cortisol then activates the mineralocorticoid receptor.' },
    { stem: 'Best initial screen for primary aldosteronism:', opts: ['Serum K⁺', 'Aldosterone:renin ratio', 'Adrenal CT', 'Adrenal vein sampling'], ans: 'b', exp: 'Most patients have normal K⁺; CT does not show function.' },
    { stem: 'Hypokalemia, rapid-onset Cushing features and very high ACTH in a smoker suggest:', opts: ['Pituitary adenoma', 'Adrenal adenoma', 'Ectopic ACTH (e.g. small cell lung cancer)', 'Exogenous steroids'], ans: 'c', exp: 'Very high cortisol overwhelms 11β-HSD2 and acts on the MR.' }
  ] },
  sources: [REF.bornstein, REF.nieman, REF.funder, TEXTS.williams]
});

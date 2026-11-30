// Endocrine physiology, part D: intro, must-know page, sources.
import { def, quiz } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="endo-intro">
<div class="clinical-label">Start here</div>
<h2>How to use this physiology guide</h2>
<p>Each section follows the same pattern as the other specialties: <b>Need to know in 30 seconds</b> → core physiology → <b>interactive figures</b> → <b>When it goes wrong</b> table → exam boxes → a clinical case → a quiz. Finish with the <a href="#endo-must">must-know page</a>. Thyroid, parathyroid, adrenal and pituitary surgery are on the <a href="anatomy.html">endocrine anatomy explorer</a>; the kidney side of calcium and water is on the <a href="../renal/physiology.html#renal-mineral">renal page</a>.</p>
<div class="phys-organs"><a href="#endo-hp">Pituitary axes<span>Feedback, lesions</span></a><a href="#endo-thyroid">Thyroid<span>Synthesis, deiodinases</span></a><a href="#endo-adrenal">Adrenal cortex<span>Steroidogenesis, CAH</span></a><a href="#endo-catechol">Catecholamines<span>Pheo, receptors</span></a><a href="#endo-insulin">Insulin<span>β-cell, fed vs fasting</span></a><a href="#endo-dka">DKA vs HHS<span>Ketones, osmolality</span></a><a href="#endo-calcium">Calcium &amp; PTH<span>CaSR, hypercalcemia</span></a><a href="#endo-water">ADH &amp; water<span>SIADH, DI</span></a><a href="#endo-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid3">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Frequently tested facts and mechanisms.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Commonly confused physiology and traps on exams and wards.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Where the physiology changes what you do on the wards.</p></div>
</div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> steps through a process; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons show a disease, drug or enzyme block on top of normal physiology.</li><li>An effective osmolality, corrected Na⁺ and anion gap calculator sits in the DKA section.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>Dotted-underlined terms show a definition on hover, focus or tap, for example ${def('set point', 'The level of a regulated variable at which the controlling hormone is half-maximal; for PTH, the ionized calcium at half-maximal secretion.')}, ${def('trophic hormone', 'A pituitary hormone that stimulates another endocrine gland (ACTH, TSH, LH, FSH).')} and ${def('effective osmolality', 'Osmolality from solutes that do not cross cell membranes freely (sodium salts, glucose); urea is excluded. It determines water movement between cells and ECF.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="endo-must">
<div class="clinical-label">Final page</div>
<h2>Endocrine Physiology Every Internal Medicine Resident Should Know</h2>
<p>A one-page review before boards or an endocrine consult month.</p>
<h3>The 30 highest-yield concepts</h3>
<h4>Axes and thyroid</h4><ol class="p50" start="1"><li>Read hormones in pairs: trophic + target.</li><li>Primary failure: trophic hormone high; secondary: low or inappropriately normal.</li><li>Central hypothyroidism: dose by free T4, not TSH.</li><li>Replace cortisol before thyroid hormone.</li><li>Prolactin is under tonic dopamine inhibition; D2 blockers raise it.</li><li>Thyrotoxicosis + low uptake = thyroiditis, exogenous hormone or iodine.</li><li>PTU blocks TPO and peripheral conversion; thionamide before iodine in storm.</li><li>Nonthyroidal illness: low T3, high reverse T3; do not treat.</li></ol>
<h4>Adrenal and medulla</h4><ol class="p50" start="9"><li>Primary adrenal insufficiency: hyperkalemia and pigmentation; secondary: neither.</li><li>Adrenal crisis: give hydrocortisone first, test later.</li><li>Cushing screen: two of urine free cortisol, late-night salivary cortisol, 1-mg dexamethasone test.</li><li>Primary aldosteronism: aldosterone:renin ratio; most are normokalemic.</li><li>21-OH deficiency: low cortisol and aldosterone, high 17-OH progesterone and androgens.</li><li>11β-OH deficiency: hypertension + virilization.</li><li>PNMT needs cortisol: epinephrine tumors are adrenal.</li><li>Pheo: metanephrines; α-blockade before β-blockade.</li></ol>
<h4>Fuel metabolism</h4><ol class="p50" start="17"><li>Glucose → ATP → K_ATP closure → Ca²⁺ → insulin.</li><li>Sulfonylureas: glucose-independent secretion → hypoglycemia.</li><li>C-peptide high = endogenous insulin; low with high insulin = injected.</li><li>Low insulin + high glucagon → ketogenesis.</li><li>HHS: enough insulin to stop ketosis, not hyperglycemia.</li><li>Effective osmolality = 2 × Na⁺ + glucose/18.</li><li>In DKA, total K⁺ is low even when serum K⁺ is high; replace K⁺ before insulin if low.</li><li>Euglycemic DKA with SGLT2 inhibitors: check ketones.</li></ol>
<h4>Calcium and water</h4><ol class="p50" start="25"><li>Hypercalcemia workup starts with PTH.</li><li>FHH: low urine Ca²⁺; no surgery.</li><li>Severe low Mg²⁺ blocks PTH: fix Mg²⁺ first.</li><li>ADH is off below about 280–285 mOsm/kg; thirst starts higher.</li><li>Volume depletion overrides tonicity.</li><li>Check cortisol and TSH before diagnosing SIADH.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Low cortisol, low ACTH, normal K⁺ after stopping prednisone:', opts: ['Addison disease', 'Secondary adrenal insufficiency', 'CAH', 'Cushing disease'], ans: 'b', exp: 'Exogenous steroids suppress ACTH; aldosterone is preserved.' },
  { stem: 'Thyrotoxicosis with low uptake and high thyroglobulin, painless gland, 4 months postpartum:', opts: ['Graves', 'Postpartum thyroiditis', 'Factitious', 'Toxic adenoma'], ans: 'b', exp: 'Destructive release; thyroglobulin is high (unlike exogenous hormone).' },
  { stem: 'Hypertension and hypokalemia with low renin and low aldosterone:', opts: ['Primary aldosteronism', 'Licorice, Liddle or DOC excess', 'Renal artery stenosis', 'Diuretics'], ans: 'b', exp: 'Something other than aldosterone is activating the MR or ENaC.' },
  { stem: 'Hypoglycemia with high insulin, high C-peptide and positive sulfonylurea screen:', opts: ['Insulinoma', 'Sulfonylurea ingestion', 'Exogenous insulin', 'Adrenal insufficiency'], ans: 'b', exp: 'Both insulin and C-peptide are endogenous.' },
  { stem: 'Na⁺ 140, glucose 1,080 mg/dL. Effective osmolality:', opts: ['280', '300', '340', '360'], ans: 'c', exp: '2 × 140 + 1,080/18 = 280 + 60 = 340 mOsm/kg.' },
  { stem: 'Ca²⁺ 11.0 mg/dL, PTH high-normal, 24-h urine Ca²⁺ very low, family history:', opts: ['Primary HPT', 'FHH', 'Malignancy', 'Vitamin D toxicity'], ans: 'b', exp: 'Inactivating CaSR variant.' },
  { stem: 'Which drug for pheochromocytoma preparation is given first?', opts: ['Metoprolol', 'An α-blocker', 'Labetalol alone', 'A diuretic'], ans: 'b', exp: 'Avoid unopposed α stimulation.' },
  { stem: 'Hyponatremia, hypotension, hyperkalemia and hyperpigmentation:', opts: ['SIADH', 'Primary adrenal insufficiency', 'Hypothyroidism', 'Secondary adrenal insufficiency'], ans: 'b', exp: 'Loss of cortisol and aldosterone with high ACTH.' },
  { stem: 'A patient on an SGLT2 inhibitor has vomiting, pH 7.15 and glucose 180 mg/dL. Next test:', opts: ['HbA1c', 'β-hydroxybutyrate', 'Lipase', 'Cortisol'], ans: 'b', exp: 'Euglycemic DKA.' },
  { stem: 'Galactorrhea and amenorrhea with prolactin mildly raised and a 2.5 cm pituitary mass:', opts: ['Prolactinoma for sure', 'Possible stalk effect or hook effect; repeat prolactin with dilution', 'Pregnancy only', 'Acromegaly'], ans: 'b', exp: 'Large tumors with modest prolactin need a diluted assay; stalk effect gives only mild rises.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>For any endocrine question: which gland, which hormone pair, and is the feedback intact?</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Testing in the wrong state: thyroid tests in acute illness, cortisol after hydrocortisone, metanephrines on interfering drugs.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Any unexplained hypotension, hyponatremia or hypoglycemia in a patient on long-term steroids: give stress-dose hydrocortisone.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="endo-sources"><div class="kicker">Sources</div><h2>Sources for the endocrine physiology guide</h2><div class="sourcebox"><ol>
${[REF.fleseriu, REF.melmed, REF.ross, REF.haugen, REF.bornstein, REF.nieman, REF.funder, REF.lenders, REF.umpierrez, REF.bilezikian, REF.wilhelm, TEXTS.williams, TEXTS.greenspan, TEXTS.boron, TEXTS.rose].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Physiology content is a teaching summary. Thresholds and set points are typical textbook values and vary between sources, assays and patients. DOIs were checked against PubMed.</p></section>`;

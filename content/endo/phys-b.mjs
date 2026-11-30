// Endocrine physiology, part B: catecholamines, insulin secretion and fuel metabolism, DKA vs HHS (with osmolality calculator).
import { section, pfig, card, ul, table, def } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';

const ring = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="ovfill"/>`;

// ======================= 4. Catecholamines =======================
function catFig() {
  const P = 'fc', OVK = 'pheo unopp maoi para';
  let s = '';
  const chain = [['Tyrosine'], ['L-DOPA'], ['Dopamine'], ['Norepinephrine'], ['Epinephrine', '(adrenal medulla)']];
  const enz = ['tyrosine hydroxylase', 'DOPA decarboxylase', 'dopamine β-hydroxylase', 'PNMT (needs cortisol)'];
  chain.forEach((c, i) => { s += g({ 'data-s': i === 4 ? '2 5' : i === 3 ? '1 5' : '1' }, box(40, 24 + i * 66, 160, 36, c.length > 1 ? c : c[0], 'box', c.length > 1 ? 'ss' : 'sl')); });
  enz.forEach((e, i) => { s += g({ 'data-s': i === 3 ? '2' : '1' }, arr(120, 60 + i * 66, 120, 88 + i * 66, P) + text(132, 78 + i * 66, e, 'ss', 'start')); });
  const rec = [['α₁ (Gq): vasoconstriction', 'mydriasis, bladder neck', '3'], ['α₂ (Gi): presynaptic brake', '↓ sympathetic outflow', '3'], ['β₁ (Gs): rate, contractility', 'renin release', '4'], ['β₂ (Gs): bronchodilation', 'vasodilation, K⁺ into cells', '4'], ['D₁: renal, splanchnic', 'vasodilation', '4']];
  rec.forEach(([a, b, sid], i) => { s += g({ 'data-s': sid }, box(410, 24 + i * 66, 210, 44, [a, b], 'box', 'ss')); });
  s += text(515, 16, 'Receptors', 'sh');
  s += stepBox('5', OVK, 354, 'COMT converts NE and E to normetanephrine and metanephrine inside tumor cells', 'continuous metanephrine release makes plasma free or urine fractionated metanephrines the best test');
  s += g({ 'data-ov': 'pheo' }, ring(40, 222, 160, 102));
  s += sumBox('pheo', 354, 'Pheochromocytoma: episodic or sustained catecholamine excess', 'headache, sweating, palpitations, paroxysmal hypertension; check metanephrines');
  s += g({ 'data-ov': 'unopp' }, xm(515, 222, 10) + ring(410, 24, 210, 44));
  s += sumBox('unopp', 354, 'β-blocker before α-blockade: unopposed α₁ vasoconstriction', 'β₂ vasodilation removed → hypertensive crisis; α-blockade first, β-blocker after');
  s += sumBox('maoi', 354, 'MAO inhibitors + tyramine or sympathomimetics', 'released norepinephrine is not degraded → hypertensive crisis');
  s += g({ 'data-ov': 'maoi' }, ring(40, 222, 160, 36));
  s += sumBox('para', 354, 'Extra-adrenal paraganglioma: mostly norepinephrine', 'PNMT induction needs the high local cortisol of the adrenal medulla');
  s += g({ 'data-ov': 'para' }, xm(120, 292, 10));
  return pfig({
    id: 'pf-cat', prefix: P, title: 'Catecholamine synthesis and adrenergic receptors', tag: 'Stepwise · overlays', w: 640, h: 410,
    label: 'Catecholamine synthesis chain and adrenergic receptor map', desc: 'Tyrosine to L-DOPA, dopamine, norepinephrine and epinephrine with their enzymes, and a receptor panel for alpha-1, alpha-2, beta-1, beta-2 and dopamine-1 effects, with overlays for pheochromocytoma, beta-blockade before alpha-blockade, MAO inhibitor interactions and extra-adrenal paraganglioma.',
    svg: s,
    steps: [
      ['Synthesis', 'Tyrosine hydroxylase is the rate-limiting step; dopamine is converted to norepinephrine inside storage vesicles by dopamine β-hydroxylase.'],
      ['Epinephrine needs cortisol', 'PNMT, which methylates norepinephrine to epinephrine, is induced by the high cortisol flowing from cortex to medulla. That is why the adrenal medulla makes mostly epinephrine.'],
      ['α receptors', 'α₁ (Gq) constricts vessels; α₂ (Gi) on presynaptic terminals and in the brainstem reduces sympathetic outflow (clonidine, dexmedetomidine).'],
      ['β and dopamine receptors', 'β₁ raises heart rate, contractility and renin; β₂ relaxes bronchi and vessels and shifts K⁺ into cells. D₁ dilates renal and splanchnic vessels.'],
      ['Metabolism', 'MAO and COMT inactivate catecholamines. COMT inside pheochromocytoma cells makes metanephrines continuously, even between paroxysms.']
    ],
    overlays: [
      ['pheo', 'Pheochromocytoma', 'Catecholamine-secreting tumor of the medulla. Classic triad of headache, sweating and palpitations; many are found incidentally. Genetic syndromes (MEN2, VHL, NF1, SDH variants) account for a substantial minority.'],
      ['unopp', 'β before α', 'β-blockade removes β₂-mediated vasodilation, leaving α₁ constriction unopposed. Preoperatively, α-blockade (e.g. phenoxybenzamine or doxazosin) comes first, then β-blockade for tachycardia, plus volume expansion.'],
      ['maoi', 'MAOI + tyramine', 'Tyramine in aged cheese and cured meats displaces stored norepinephrine; with MAO blocked it accumulates. Similar crises with linezolid plus serotonergic or sympathomimetic drugs.'],
      ['para', 'Paraganglioma', 'Sympathetic paragangliomas (abdomen, pelvis) make norepinephrine; head and neck paragangliomas are often non-secretory.']
    ],
    cap: '<b>Overview.</b> One amino acid, three hormones, five receptor types. Step through, then overlay the classic board scenarios.'
  });
}

export const catechol = () => section({
  id: 'endo-catechol', label: 'Section 4', title: 'Catecholamines and the adrenal medulla',
  t30: [
    'Tyrosine → DOPA → dopamine → norepinephrine → epinephrine; PNMT needs cortisol.',
    'α₁ constricts, α₂ brakes sympathetic outflow, β₁ heart and renin, β₂ bronchi, vessels and K⁺.',
    'Pheochromocytoma: test plasma free or urine fractionated metanephrines.',
    'α-blockade before β-blockade to avoid unopposed α crisis.',
    'MAOI + tyramine, cocaine and amphetamines cause catecholamine-type hypertensive crises.'
  ],
  body: '<div class="grid2">' + card('Vasopressors by receptor', table(['Drug', 'Main receptors', 'Net effect'], [
    ['Norepinephrine', 'α₁ ≫ β₁', 'Vasoconstriction, modest inotropy'],
    ['Epinephrine', 'β₁, β₂, α₁ (dose-dependent)', 'Inotropy, chronotropy; lactate rise from β₂'],
    ['Phenylephrine', 'α₁', 'Pure vasoconstriction, reflex bradycardia'],
    ['Dobutamine', 'β₁ > β₂', 'Inotropy, some vasodilation'],
    ['Dopamine', 'D₁ → β₁ → α₁ with rising dose', 'More arrhythmia than norepinephrine']
  ])) + card('Testing pearls', ul([
    'Draw plasma free metanephrines supine after resting if possible; false positives with tricyclics, some antipsychotics, levodopa, acute illness and stress.',
    'Values several-fold above the upper limit are highly suggestive; mild rises are usually false positives.',
    'Image only after biochemical confirmation; most tumors are large enough to see on CT or MRI.',
    'Consider genetic testing for every patient with pheochromocytoma or paraganglioma (Lenders 2014).'
  ])) + '</div>',
  figs: [catFig()],
  wrong: [
    ['Catecholamines released on demand', 'Pheochromocytoma', 'Autonomous tumor secretion', 'Paroxysms, hypertension, hyperglycemia, cardiomyopathy', 'α-blockade before surgery'],
    ['β₂ vasodilation balances α₁', 'Unopposed α crisis', 'Non-selective β-blockade in catecholamine excess', 'Severe hypertension after a β-blocker', 'Also with cocaine intoxication'],
    ['MAO degrades amines', 'Tyramine reaction', 'MAOI or linezolid', 'Headache, hypertension after cheese or wine', 'Avoid sympathomimetic decongestants'],
    ['Intact sympathetic reflexes', 'Autonomic failure', 'Loss of norepinephrine release', 'Orthostatic hypotension without heart-rate rise', 'Parkinsonism, diabetes, amyloid']
  ],
  boxes: {
    pearl: ['Epinephrine-secreting tumors are almost always adrenal; extra-adrenal tumors secrete norepinephrine.'],
    pit: ['Labetalol is mostly β-blocking: not a substitute for α-blockade in pheochromocytoma preparation.'],
    hy: ['β₂-agonists lower K⁺ and raise glucose and lactate: expect these changes with nebulized salbutamol or epinephrine infusions.']
  },
  case: { title: 'Hypertensive crisis after metoprolol', stem: 'A 38-year-old with episodic headaches and sweating is given metoprolol for palpitations. Within hours BP is 240/130 mmHg.', qa: [
    ['Mechanism?', 'β₂ vasodilation was removed, leaving catecholamine α₁ vasoconstriction unopposed: suspect pheochromocytoma.'],
    ['Physiological treatment?', 'An α-blocker (e.g. phentolamine IV acutely), then confirm with metanephrines.']
  ] },
  quiz: { title: 'Catecholamine quiz', qs: [
    { stem: 'The rate-limiting enzyme in catecholamine synthesis is:', opts: ['DOPA decarboxylase', 'Tyrosine hydroxylase', 'PNMT', 'COMT'], ans: 'b', exp: 'Tyrosine hydroxylase converts tyrosine to L-DOPA.' },
    { stem: 'Why does the adrenal medulla make epinephrine?', opts: ['High local cortisol induces PNMT', 'It lacks MAO', 'ACTH stimulates it', 'It lacks dopamine β-hydroxylase'], ans: 'a', exp: 'Corticomedullary blood brings high cortisol.' },
    { stem: 'Best initial test for pheochromocytoma:', opts: ['Plasma catecholamines', 'Plasma free metanephrines', 'Adrenal CT', 'MIBG scan'], ans: 'b', exp: 'Metanephrines are produced continuously within the tumor.' },
    { stem: 'β₂-agonist infusion is expected to cause:', opts: ['Hyperkalemia', 'Hypokalemia and hyperglycemia', 'Bradycardia', 'Bronchoconstriction'], ans: 'b', exp: 'β₂ drives K⁺ into cells and stimulates glycogenolysis.' },
    { stem: 'Clonidine lowers BP mainly via:', opts: ['α₁ blockade', 'Central α₂ agonism', 'β₁ blockade', 'D₁ agonism'], ans: 'b', exp: 'It reduces sympathetic outflow; abrupt withdrawal causes rebound hypertension.' }
  ] },
  sources: [REF.lenders, TEXTS.williams, TEXTS.boron]
});

// ======================= 5. Insulin =======================
function insFig() {
  const P = 'fi', OVK = 'su glp1 t1 t2 sglt2';
  let s = '';
  s += `<rect x="120" y="60" width="400" height="260" rx="20" class="tis" fill-opacity=".7"/>` + text(320, 300, 'β-cell', 'sh');
  s += g({ 'data-s': '1' }, `<circle cx="120" cy="110" r="9" class="base"/>` + arr(60, 110, 108, 110, P) + text(56, 100, 'glucose', 'ion', 'end') + text(132, 114, 'GLUT', 'ss', 'start'));
  s += g({ 'data-s': '1 2' }, box(190, 120, 170, 40, ['glycolysis, mitochondria', 'ATP:ADP ↑'], 'box', 'ss'));
  s += g({ 'data-s': '2' }, `<circle cx="400" cy="60" r="10" class="acid"/>` + arr(400, 50, 400, 22, P, 'acid') + text(412, 32, 'K_ATP closes (K⁺ efflux stops)', 'ss', 'start'));
  s += g({ 'data-s': '3' }, `<circle cx="520" cy="180" r="10" class="horm"/>` + arr(590, 180, 532, 180, P, 'horm') + text(596, 166, 'Ca²⁺', 'ion horm', 'end') + text(508, 184, 'depolarization → VGCC', 'ss', 'end'));
  s += g({ 'data-s': '4' }, [300, 340, 380, 420].map(x => `<circle cx="${x}" cy="250" r="12" class="horm" fill-opacity=".35"/>`).join('') + arr(360, 266, 360, 340, P, 'horm') + text(370, 336, 'insulin + C-peptide', 'ion horm', 'start'));
  s += g({ 'data-s': '5' }, `<circle cx="120" cy="220" r="9" class="nerve"/>` + arr(60, 220, 108, 220, P, 'nerve') + text(84, 240, 'GLP-1, GIP', 'ion nerve') + text(132, 224, 'cAMP amplifies', 'ss', 'start'));
  s += g({ 'data-ov': 'su' }, xm(400, 60, 11));
  s += sumBox('su', 364, 'Sulfonylureas close K_ATP regardless of glucose', 'insulin release even when glucose is low → hypoglycemia (worse in CKD, older age)');
  s += g({ 'data-ov': 'glp1' }, `<circle cx="120" cy="220" r="18" class="ovfill"/>`);
  s += sumBox('glp1', 364, 'GLP-1 receptor agonists amplify glucose-dependent secretion', 'little hypoglycemia alone; also slow gastric emptying, suppress glucagon and appetite');
  s += g({ 'data-ov': 't1' }, `<rect x="120" y="60" width="400" height="260" rx="20" class="ovfill"/>`);
  s += sumBox('t1', 364, 'Type 1 diabetes: autoimmune β-cell destruction', 'absolute insulin deficiency → ketosis risk; C-peptide low');
  s += sumBox('t2', 364, 'Type 2 diabetes: insulin resistance + progressive β-cell failure', 'loss of first-phase secretion early; relative deficiency; ketosis less common');
  s += g({ 'data-ov': 't2' }, `<rect x="190" y="120" width="170" height="40" rx="8" class="ovfill"/>`);
  s += sumBox('sglt2', 364, 'SGLT2 inhibitors act on the kidney, not the β-cell', 'glucosuria lowers glucose and insulin; glucagon rises → ketosis risk (euglycemic DKA)');
  return pfig({
    id: 'pf-ins', prefix: P, title: 'Insulin secretion by the β-cell', tag: 'Stepwise · drug and disease overlays', w: 640, h: 420,
    label: 'Pancreatic beta-cell insulin secretion pathway', desc: 'Glucose enters the beta cell, raises the ATP to ADP ratio, closes ATP-sensitive potassium channels, depolarizes the membrane, opens voltage-gated calcium channels and triggers insulin granule exocytosis, with incretin amplification through cAMP, and overlays for sulfonylureas, GLP-1 receptor agonists, type 1 and type 2 diabetes and SGLT2 inhibitors.',
    svg: s,
    steps: [
      ['Glucose enters', 'Glucose enters by facilitated transport in proportion to plasma glucose; glucokinase acts as the glucose sensor.'],
      ['ATP closes K_ATP', 'Glycolysis and oxidation raise ATP:ADP, closing ATP-sensitive K⁺ channels (the sulfonylurea receptor target).'],
      ['Depolarization and Ca²⁺', 'Membrane depolarization opens voltage-gated Ca²⁺ channels; Ca²⁺ influx triggers granule fusion.'],
      ['Exocytosis', 'Insulin and C-peptide are released in equal amounts (C-peptide distinguishes endogenous from injected insulin). A rapid first phase is followed by a sustained second phase.'],
      ['Incretins', 'GLP-1 and GIP from the gut raise cAMP and amplify secretion only when glucose is elevated: the incretin effect makes oral glucose release more insulin than IV glucose.']
    ],
    overlays: [
      ['su', 'Sulfonylurea', 'K_ATP closure without glucose → hypoglycemia, especially with long-acting agents (glyburide) and reduced kidney function. Octreotide blocks this release in sulfonylurea overdose.'],
      ['glp1', 'GLP-1 RA', 'Glucose-dependent amplification, glucagon suppression, slower gastric emptying and satiety. Hold before procedures needing an empty stomach per local guidance.'],
      ['t1', 'Type 1', 'Without insulin, lipolysis and ketogenesis are unrestrained. Low C-peptide with antibodies (GAD, IA-2, ZnT8) confirms.'],
      ['t2', 'Type 2', 'Insulin resistance (muscle, liver, fat) with declining β-cell function; enough insulin usually remains to restrain ketogenesis (hence HHS rather than DKA).'],
      ['sglt2', 'SGLT2 inhibitor', 'Lower insulin and higher glucagon promote ketogenesis; DKA can occur with near-normal glucose, especially with fasting, surgery or insulin dose cuts.']
    ],
    cap: '<b>Overview.</b> Glucose → ATP → K_ATP closure → Ca²⁺ → insulin. Step through, then overlay a drug or disease.'
  });
}

export const insulin = () => section({
  id: 'endo-insulin', label: 'Section 5', title: 'Insulin secretion, counter-regulation and fed vs fasting',
  t30: [
    'Glucose → ATP:ADP ↑ → K_ATP closes → depolarization → Ca²⁺ → insulin exocytosis.',
    'Incretins (GLP-1, GIP) amplify secretion only when glucose is high.',
    'Insulin is the only hormone that lowers glucose; glucagon, epinephrine, cortisol and GH oppose it.',
    'Low insulin + high glucagon switches the liver to gluconeogenesis and ketogenesis.',
    'C-peptide separates endogenous insulin (high) from injected insulin (low).'
  ],
  body: '<div class="grid2">' + card('Fed vs fasting', table(['', 'Fed (insulin high)', 'Fasting (insulin low, glucagon high)'], [
    ['Liver', 'Glycogen synthesis, lipogenesis', 'Glycogenolysis, gluconeogenesis, ketogenesis'],
    ['Muscle', 'GLUT4 glucose uptake, protein synthesis', 'Fatty acid oxidation, protein breakdown'],
    ['Fat', 'Lipogenesis, lipolysis suppressed', 'Lipolysis → free fatty acids, glycerol'],
    ['Brain', 'Glucose', 'Glucose, then ketones after days of fasting']
  ])) + card('Hypoglycemia physiology', ul([
    'Counter-regulation fires in sequence as glucose falls: insulin suppression, then glucagon and epinephrine, then cortisol and GH.',
    'Autonomic symptoms (tremor, sweating, palpitations) come before neuroglycopenic ones (confusion, seizures).',
    'Repeated hypoglycemia blunts the response (hypoglycemia unawareness); β-blockers mask tremor and palpitations but not sweating.',
    'Whipple triad: symptoms, low glucose, relief with glucose. Insulinoma: high insulin and C-peptide; surreptitious insulin: high insulin, low C-peptide; sulfonylurea: both high with positive drug screen.'
  ])) + '</div>',
  figs: [insFig()],
  wrong: [
    ['β-cell mass intact', 'Type 1 diabetes', 'Autoimmune destruction', 'Weight loss, polyuria, DKA', 'Absolute insulin requirement'],
    ['Insulin action matches secretion', 'Type 2 diabetes', 'Resistance + β-cell failure', 'Often asymptomatic; HHS in severe cases', 'Progressive: therapy intensifies over time'],
    ['K_ATP opens when glucose falls', 'Sulfonylurea hypoglycemia', 'Glucose-independent insulin release', 'Recurrent, prolonged hypoglycemia', 'Admit; octreotide'],
    ['Insulin suppressed in fasting', 'Insulinoma', 'Autonomous secretion', 'Fasting hypoglycemia, weight gain', 'Insulin, C-peptide, proinsulin high'],
    ['Intact counter-regulation', 'Hypoglycemia unawareness', 'Blunted epinephrine response', 'Neuroglycopenia without warning', 'Weeks of hypoglycemia avoidance restores awareness']
  ],
  boxes: {
    pearl: ['Insulin in DKA treats the ketosis, not just the glucose: keep it running and add dextrose once glucose falls.'],
    pit: ['C-peptide is cleared by the kidney, so it runs higher in CKD: interpret it with kidney function in mind.'],
    hy: ['In kidney disease, insulin and sulfonylurea clearance fall: lower doses and watch for hypoglycemia.']
  },
  case: { title: 'Hypoglycemia in a nurse', stem: 'A 35-year-old healthcare worker has recurrent glucose of 35 mg/dL. During an episode insulin is very high and C-peptide is undetectable.', qa: [
    ['Endogenous or exogenous?', 'Exogenous insulin: injected insulin contains no C-peptide, and it suppresses the patient\'s own secretion.'],
    ['What would a sulfonylurea look like?', 'High insulin and high C-peptide, like an insulinoma; a sulfonylurea screen separates them.']
  ] },
  quiz: { title: 'Insulin quiz', qs: [
    { stem: 'Sulfonylureas stimulate insulin release by:', opts: ['Opening K_ATP channels', 'Closing K_ATP channels', 'Activating GLP-1 receptors', 'Inhibiting DPP-4'], ans: 'b', exp: 'Closure depolarizes the β-cell independent of glucose.' },
    { stem: 'The incretin effect means:', opts: ['IV glucose releases more insulin than oral glucose', 'Oral glucose releases more insulin than the same IV glucose', 'Insulin lowers glucagon', 'Glucose enters via SGLT1'], ans: 'b', exp: 'Gut-derived GLP-1 and GIP amplify secretion.' },
    { stem: 'Hypoglycemia with high insulin and high C-peptide, negative sulfonylurea screen:', opts: ['Exogenous insulin', 'Insulinoma', 'Adrenal insufficiency', 'Alcohol'], ans: 'b', exp: 'Endogenous autonomous insulin secretion.' },
    { stem: 'In prolonged fasting the brain increasingly uses:', opts: ['Fatty acids', 'Ketone bodies', 'Amino acids', 'Lactate only'], ans: 'b', exp: 'Ketones spare glucose and muscle protein.' },
    { stem: 'Which hormone does NOT raise blood glucose?', opts: ['Glucagon', 'Cortisol', 'Epinephrine', 'GLP-1'], ans: 'd', exp: 'GLP-1 lowers glucose by amplifying insulin and suppressing glucagon.' }
  ] },
  sources: [REF.umpierrez, TEXTS.williams, TEXTS.boron]
});

// ======================= 6. DKA vs HHS =======================
function dkaFig() {
  const P = 'fk', OVK = 'eu mixed treat hyperchl';
  let s = '';
  s += g({ 'data-s': '1' }, box(170, 24, 300, 46, ['Insulin deficiency (absolute or relative)', '+ glucagon, cortisol, catecholamines, GH'], 'box', 'ss'));
  s += g({ 'data-s': '2 5' }, box(170, 104, 300, 46, ['Hepatic glucose output ↑, uptake ↓ → hyperglycemia', 'glucosuria → osmotic diuresis'], 'box', 'ss'));
  s += arr(320, 70, 320, 100, P) + arr(260, 150, 160, 186, P) + arr(380, 150, 480, 186, P);
  s += text(150, 176, 'DKA', 'sh acid', 'end') + text(490, 176, 'HHS', 'sh base', 'start');
  const col = (x, rows, sid, cls) => rows.map((r, i) => g({ 'data-s': sid }, box(x, 190 + i * 58, 250, 40, r, 'box', 'ss'))).join('') + [0, 1].map(i => arr(x + 125, 230 + i * 58, x + 125, 246 + i * 58, P)).join('');
  s += col(30, [['Lipolysis → free fatty acids'], ['Hepatic ketogenesis (β-OHB, acetoacetate)'], ['Anion-gap metabolic acidosis', 'Kussmaul breathing, vomiting']], '3');
  s += col(360, [['Enough insulin to restrain ketogenesis'], ['Prolonged osmotic diuresis: water ≫ Na⁺'], ['Severe dehydration, hyperosmolality', 'obtundation; AKI; thrombosis']], '4');
  s += stepBox('5', OVK, 372, 'K⁺: total body depleted, serum often normal or high (insulin lack, hyperosmolality)', 'insulin drives K⁺ into cells: replace K⁺ first if it is low; Na⁺ reads low from hyperglycemia');
  s += g({ 'data-ov': 'eu' }, ring(170, 104, 300, 46));
  s += sumBox('eu', 372, 'Euglycemic DKA (SGLT2 inhibitors, pregnancy, starvation)', 'ketoacidosis with glucose below about 250 mg/dL: check ketones and pH, not just glucose');
  s += g({ 'data-ov': 'mixed' }, ring(30, 306, 250, 40) + ring(360, 306, 250, 40));
  s += sumBox('mixed', 372, 'Mixed DKA–HHS', 'ketoacidosis plus marked hyperosmolality: commonly seen; treat both');
  s += sumBox('treat', 372, 'Treatment physiology: fluids, insulin, K⁺', 'fluids restore volume; insulin stops ketogenesis and lowers K⁺; dextrose added as glucose falls');
  s += g({ 'data-ov': 'treat' }, ring(30, 248, 250, 40));
  s += sumBox('hyperchl', 372, 'Recovering DKA: non-gap (hyperchloremic) acidosis', 'ketones lost in urine (lost bicarbonate precursors) + chloride-rich saline');
  return pfig({
    id: 'pf-dka', prefix: P, title: 'DKA vs HHS: two paths from insulin deficiency', tag: 'Stepwise · overlays', w: 640, h: 430,
    label: 'Pathways from insulin deficiency to diabetic ketoacidosis or hyperosmolar state', desc: 'Insulin deficiency and counter-regulatory hormones cause hyperglycemia and osmotic diuresis, then split into a ketoacidosis path through lipolysis and ketogenesis and a hyperosmolar path with enough insulin to restrain ketogenesis but severe dehydration, with a potassium note and overlays for euglycemic DKA, mixed states, treatment and hyperchloremic acidosis during recovery.',
    svg: s,
    steps: [
      ['Insulin deficiency', 'Absolute (type 1, late type 2, pancreatectomy) or relative to counter-regulatory hormones released by infection, MI, stroke, drugs or missed insulin.'],
      ['Hyperglycemia and osmotic diuresis', 'Unrestrained gluconeogenesis and glycogenolysis with poor peripheral uptake; glucosuria pulls water, Na⁺ and K⁺ into the urine.'],
      ['DKA path', 'Without insulin, lipolysis floods the liver with fatty acids; glucagon directs them to ketone bodies (β-hydroxybutyrate, acetoacetate): anion-gap acidosis.'],
      ['HHS path', 'Small amounts of insulin restrain lipolysis, so ketoacidosis is minimal, but days of osmotic diuresis produce severe dehydration and hyperosmolality; mental status tracks effective osmolality.'],
      ['Potassium and sodium', 'Insulin deficiency and hyperosmolality shift K⁺ out of cells while urine wastes it: normal or high serum K⁺ with a large total deficit. Hyperglycemia draws water out of cells, lowering measured Na⁺.']
    ],
    overlays: [
      ['eu', 'Euglycemic DKA', 'SGLT2 inhibitors keep glucose low by glucosuria while ketogenesis proceeds. Pregnancy, starvation, alcohol and low-carbohydrate diets also predispose. The 2024 consensus includes ketosis with any glucose in a person with known diabetes.'],
      ['mixed', 'Mixed DKA–HHS', 'Many adults have features of both: ketoacidosis with high effective osmolality.'],
      ['treat', 'Treatment', 'Fluids restore volume and lower glucose by dilution and renal clearance; IV insulin stops ketogenesis. DKA resolves when ketones clear and the gap closes, not when glucose normalizes.'],
      ['hyperchl', 'Hyperchloremic phase', 'As ketoanions are excreted (lost bicarbonate equivalents) and saline is given, the gap closes but HCO₃⁻ stays low: a normal-gap acidosis that resolves on its own; balanced crystalloids reduce it.']
    ],
    cap: '<b>Overview.</b> Same trigger, two physiologies: ketoacidosis when insulin is absent, hyperosmolality when a little insulin remains. Step through, then overlay a variant.'
  });
}

const osmCard = `<div class="scoregrid"><div class="scorecard" id="osm"><h3>Effective osmolality, corrected Na⁺ and anion gap</h3>
<div class="calcrow"><label for="osm-na">Na⁺ (mmol/L)</label><input id="osm-na" type="number" min="100" max="180" step="1" value="132"></div>
<div class="calcrow"><label for="osm-glu">Glucose (mg/dL)</label><input id="osm-glu" type="number" min="20" max="3000" step="1" value="900"></div>
<div class="calcrow"><label for="osm-bun">BUN (mg/dL)</label><input id="osm-bun" type="number" min="1" max="250" step="1" value="60"></div>
<div class="calcrow"><label for="osm-cl">Cl⁻ (mmol/L)</label><input id="osm-cl" type="number" min="50" max="150" step="1" value="96"></div>
<div class="calcrow"><label for="osm-hco3">HCO₃⁻ (mmol/L)</label><input id="osm-hco3" type="number" min="1" max="50" step="1" value="20"></div>
<div class="score-out"><div class="smallcaps">Effective osmolality · corrected Na⁺ · anion gap</div><div class="score" id="osm-total">-</div><div class="interp" id="osm-interp"></div></div>
<button class="btn-reset" type="button" data-reset="osm">Reset to example</button>
<p class="note">Effective osmolality = 2 × Na⁺ + glucose/18 (urea crosses cell membranes and is left out). Corrected Na⁺ adds 1.6 mmol/L per 100 mg/dL glucose above 100 (some sources use 2.4). Uses a normal anion gap of 12; laboratory ranges differ.</p></div>
<div class="scorecard"><h3>Using the result</h3><ul class="checklist"><li>Effective osmolality above about 300 mOsm/kg supports HHS-range hyperosmolality; obtundation is expected at higher values.</li><li>Corrected Na⁺ that rises as glucose falls is expected; a rising measured Na⁺ means free water is being lost.</li><li>Gap closing defines DKA resolution better than glucose.</li><li>Altered mental status with low effective osmolality: look for another cause.</li></ul></div></div>`;
export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{osm:function(){
  var na=num('osm-na'),gl=num('osm-glu'),bun=num('osm-bun'),cl=num('osm-cl'),h=num('osm-hco3');
  if(![na,gl].every(isFinite)){$('osm-total').textContent='-';$('osm-interp').textContent='Enter Na⁺ and glucose.';return;}
  var eff=2*na+gl/18,tot=isFinite(bun)?eff+bun/2.8:null,cna=na+1.6*Math.max(0,gl-100)/100,ag=(isFinite(cl)&&isFinite(h))?na-cl-h:null;
  $('osm-total').textContent=Math.round(eff)+' · '+Math.round(cna)+' · '+(ag===null?'n/a':Math.round(ag));
  var x=eff>300?tier('high','Hyperosmolar range'):tier('low','Effective osmolality not markedly raised');
  if(tot!==null)x+=' Total calculated osmolality ≈ '+Math.round(tot)+' mOsm/kg.';
  if(ag!==null)x+='<br>'+(ag>12?'Anion gap raised: look for ketoacidosis (β-hydroxybutyrate) or lactate.':'Anion gap not raised.');
  x+='<br><span class="subtle">Corrected Na⁺ '+Math.round(cna)+' mmol/L reflects the water deficit once glucose is normal.</span>';
  $('osm-interp').innerHTML=x;
}});
</script>
`;

export const dka = () => section({
  id: 'endo-dka', label: 'Section 6', title: 'DKA and HHS: ketoacidosis vs hyperosmolality',
  t30: [
    'DKA = hyperglycemia (or known diabetes) + ketonemia + metabolic acidosis; HHS = severe hyperglycemia + hyperosmolality without significant ketoacidosis.',
    'Residual insulin in HHS is enough to stop lipolysis but not hyperglycemia.',
    'Serum K⁺ is normal or high but total body K⁺ is low; insulin will drop it.',
    'Euglycemic DKA happens with SGLT2 inhibitors, pregnancy and starvation: measure ketones.',
    'Resolution is defined by ketones and acidosis, not glucose.'
  ],
  body: '<div class="grid2">' + card('Diagnostic thresholds (2024 consensus)', ul([
    'DKA: glucose ≥ 200 mg/dL or known diabetes; β-hydroxybutyrate ≥ 3.0 mmol/L (or urine ketones 2+); pH &lt; 7.3 and/or HCO₃⁻ &lt; 18 mmol/L.',
    'HHS: glucose ≥ 600 mg/dL; effective osmolality &gt; 300 mOsm/kg (or total &gt; 320); no significant ketonemia or acidosis.',
    'Mixed presentations are common in adults.'
  ]) + '<p class="note">From Umpierrez 2024; check exact criteria against the full report before teaching.</p>') +
    card('Why the labs look the way they do', ul([
      def('β-hydroxybutyrate', 'The main ketone body in DKA. Nitroprusside urine dipsticks detect only acetoacetate, so they can underestimate ketosis early and appear to worsen during treatment.') + ' is the dominant ketone; dipsticks see only acetoacetate.',
      'Amylase and lipase can be raised without pancreatitis; leukocytosis is common without infection.',
      'Phosphate and magnesium are depleted like K⁺ and fall with insulin.',
      'Creatinine may be falsely high with some assays (acetoacetate interference) and from volume loss.'
    ])) + '</div>' + osmCard,
  figs: [dkaFig()],
  wrong: [
    ['Insulin restrains lipolysis', 'DKA', 'Absolute insulin lack + glucagon', 'Abdominal pain, Kussmaul breathing, raised gap', 'Commonest trigger: missed insulin or infection'],
    ['Thirst keeps up with water loss', 'HHS', 'Relative insulin deficiency; days of osmotic diuresis', 'Older adult, obtunded, very high glucose', 'Higher mortality than DKA; thrombosis risk'],
    ['Glucose tracks ketosis', 'Euglycemic DKA', 'SGLT2 inhibitor, fasting, pregnancy', 'Acidosis with modest glucose', 'Stop SGLT2i before surgery per guidance'],
    ['K⁺ inside cells', 'Treatment hypokalemia', 'Insulin + correction of acidosis', 'Arrhythmia, weakness', 'Check K⁺ before and during insulin'],
    ['Plasma osmolality stable', 'Cerebral edema', 'Rapid osmolality fall (mainly children and young adults)', 'Headache, confusion during treatment', 'Avoid overly rapid correction']
  ],
  boxes: {
    pearl: ['The anion gap closes before HCO₃⁻ normalizes because of the late hyperchloremic phase.'],
    pit: ['Stopping IV insulin when glucose reaches 200–250 mg/dL in DKA: ketosis rebounds. Add dextrose and continue insulin.'],
    hy: ['Overlap subcutaneous basal insulin with the IV infusion when transitioning to prevent rebound DKA.']
  },
  case: { title: 'Abdominal pain on empagliflozin', stem: 'A 54-year-old with type 2 diabetes on empagliflozin has had vomiting for 2 days after a laparoscopic cholecystectomy. Glucose 190 mg/dL, pH 7.18, HCO₃⁻ 10 mmol/L, anion gap 24, β-hydroxybutyrate 5.8 mmol/L.', qa: [
    ['Diagnosis?', 'Euglycemic DKA: SGLT2 inhibition plus fasting and surgical stress lowered insulin and raised glucagon.'],
    ['Why is glucose low?', 'Ongoing glucosuria keeps plasma glucose down while ketogenesis continues; treatment needs insulin with dextrose.']
  ] },
  quiz: { title: 'DKA and HHS quiz', qs: [
    { stem: 'Why is ketoacidosis usually absent in HHS?', opts: ['No glucagon', 'Residual insulin restrains lipolysis', 'Ketones are excreted', 'Hyperosmolality blocks ketogenesis completely'], ans: 'b', exp: 'Lipolysis is very sensitive to small amounts of insulin.' },
    { stem: 'Na⁺ 128, glucose 900 mg/dL. Effective osmolality is about:', opts: ['256', '306', '326', '356'], ans: 'b', exp: '2 × 128 + 900/18 = 256 + 50 = 306 mOsm/kg.' },
    { stem: 'K⁺ 3.0 mmol/L in new DKA. Next step:', opts: ['Start insulin immediately', 'Replace K⁺ before starting insulin', 'Give bicarbonate', 'Give calcium'], ans: 'b', exp: 'Insulin would drive K⁺ lower; guidelines hold insulin until K⁺ is above about 3.3–3.5.' },
    { stem: 'The urine dipstick ketones worsen during DKA treatment because:', opts: ['Ketogenesis increases', 'β-hydroxybutyrate is converted to acetoacetate, which the dipstick detects', 'The kidney retains ketones', 'Dextrose produces ketones'], ans: 'b', exp: 'Nitroprusside reacts with acetoacetate, not β-hydroxybutyrate.' },
    { stem: 'DKA is resolved when:', opts: ['Glucose < 200 mg/dL', 'Ketones clear and acidosis resolves', 'Urine ketones are negative', 'K⁺ is normal'], ans: 'b', exp: 'Resolution is defined by ketones and acid–base status.' }
  ] },
  sources: [REF.umpierrez, TEXTS.williams, TEXTS.rose]
});

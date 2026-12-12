/* IM Pharmacology Atlas: renal data (diuretics by nephron segment). Basis: Ellison and Felker NEJM 2017, DOSE, ADVOR, CLOROTIC.
   Loop, thiazide, MRA and SGLT2 classes live in data-cardio.js and are reused here. Educational summary. Verify doses and labeling locally. */
IMPHARM.add({
  modules: {
    diuretics: { spec: 'renal', title: 'Diuretics by nephron segment', kicker: 'Renal', scene: 'nephron',
      intro: 'Each diuretic blocks sodium entry at one segment of the nephron. How much it can do depends on how much sodium that segment normally reclaims (proximal ≈ 65%, thick ascending limb ≈ 25%, distal tubule ≈ 5%, collecting duct ≈ 2–3%) and on what the downstream segments do with the extra load. Combining segments (sequential nephron blockade) overcomes resistance.',
      classes: ['cai', 'osm', 'sglt2', 'loop', 'thz', 'ksp', 'mra'] }
  },
  classes: {
    cai: { name: 'Carbonic anhydrase inhibitors', short: 'CAI', sys: 'renal', hook: 'ca', hl: ['ca', 'pct'],
      chain: ['Proximal tubule', 'Carbonic anhydrase (luminal and cytosolic)', 'Less bicarbonate and Na⁺ reabsorbed via NHE3', 'Bicarbonaturia, mild natriuresis, metabolic acidosis', 'Add-on decongestion, metabolic alkalosis, altitude sickness, glaucoma'],
      target: 'Carbonic anhydrase', mech: 'Without carbonic anhydrase the proximal tubule cannot reclaim filtered bicarbonate, so Na⁺-H⁺ exchange slows.',
      phys: 'Weak diuretic alone because the loop of Henle reabsorbs the extra sodium; useful when combined with a loop.',
      uses: ['Acute decompensated HF with volume overload, added to IV loop (ADVOR: faster decongestion)', 'Contraction or diuretic-induced metabolic alkalosis', 'Acute mountain sickness', 'Glaucoma, idiopathic intracranial hypertension'],
      pearl: 'Fixes the alkalosis that loop diuresis causes and keeps the patient diuresing.',
      board: 'Causes a normal anion gap (type 2 RTA-like) acidosis, hypokalemia and calcium phosphate stones; it is a sulfonamide.',
      ae: ['Hyperchloremic metabolic acidosis', 'Hypokalemia', 'Paresthesia', 'Calcium phosphate stones'],
      pitfall: 'Can precipitate hepatic encephalopathy in cirrhosis: alkaline urine traps less ammonium, so more ammonia returns to the blood.',
      q: { q: 'Which trial added acetazolamide to IV loop diuretic in decompensated HF?', a: 'ADVOR (2022): more successful decongestion at 3 days.' },
      tags: 'acetazolamide carbonic anhydrase' },
    osm: { name: 'Osmotic diuretics', short: 'Osmotic', sys: 'renal', hook: 'osm', hl: ['tdl', 'pct'],
      chain: ['Proximal tubule and thin descending limb', 'None (filtered, not reabsorbed)', 'Raises tubular osmolality and holds water in the lumen', 'Water diuresis more than natriuresis; brain water falls', 'Raised intracranial pressure, acute glaucoma'],
      target: 'Tubular fluid osmolality (no receptor)', mech: 'Mannitol is freely filtered and not reabsorbed; it also draws water out of cells into plasma.',
      phys: 'Early plasma volume expansion, then a water diuresis that can raise serum sodium.',
      uses: ['Raised intracranial pressure', 'Acute angle-closure glaucoma'],
      pearl: 'Track the osmolal gap: a gap above about 20 mOsm/kg suggests mannitol is accumulating.',
      board: 'Can precipitate pulmonary edema in heart failure (early volume expansion) and AKI at high doses.',
      ae: ['Pulmonary edema', 'Hypernatremia from water loss', 'AKI', 'Early hyponatremia (dilutional)'],
      pitfall: 'Avoid in anuria and established heart failure.',
      q: { q: 'Why can mannitol transiently lower serum sodium?', a: 'It pulls water out of cells into plasma before it is excreted, diluting sodium (translocational hyponatremia).' },
      tags: 'mannitol osmotic' },
    ksp: { name: 'Potassium-sparing ENaC blockers', short: 'ENaC blocker', sys: 'renal', hook: 'enac', hl: ['enac', 'cd'],
      chain: ['Collecting duct principal cell', 'Epithelial Na⁺ channel (ENaC)', 'Blocks Na⁺ entry, so the lumen is less negative', 'Small natriuresis; K⁺ and H⁺ secretion fall', 'Add-on to limit hypokalemia; Liddle syndrome; lithium nephrogenic DI (amiloride)'],
      target: 'ENaC', mech: 'Amiloride and triamterene plug ENaC from the lumen.',
      phys: 'The lumen-negative voltage that drives K⁺ and H⁺ secretion falls.',
      uses: ['Prevent hypokalemia with thiazides or loops', 'Liddle syndrome (gain-of-function ENaC)', 'Lithium-induced nephrogenic diabetes insipidus (amiloride)'],
      pearl: 'Trimethoprim and pentamidine block ENaC the same way, which is why TMP-SMX raises potassium.',
      board: 'Liddle syndrome looks like hyperaldosteronism (hypertension, hypokalemia, alkalosis) but aldosterone and renin are low and spironolactone does not work.',
      ae: ['Hyperkalemia', 'Metabolic acidosis', 'Triamterene kidney stones'],
      pitfall: 'Dangerous with ACEi/ARB in CKD without close potassium monitoring.',
      q: { q: 'Hypertension, hypokalemia, low renin and low aldosterone. Which drug?', a: 'Amiloride (or triamterene): Liddle syndrome is a constitutively active ENaC, so an MRA does not help.' },
      tags: 'amiloride triamterene enac potassium sparing' }
  },
  drugs: {
    acetazolamide: { name: 'Acetazolamide', cls: 'cai', note: 'ADVOR: 500 mg IV daily with loop diuretic.' },
    mannitol: { name: 'Mannitol', cls: 'osm', note: 'IV bolus for intracranial pressure; follow osmolal gap and sodium.' },
    amiloride: { name: 'Amiloride', cls: 'ksp', note: 'Liddle syndrome; lithium nephrogenic DI.' },
    triamterene: { name: 'Triamterene', cls: 'ksp', note: 'Often combined with hydrochlorothiazide; can form stones.' }
  },
  structures: {
    kidney: { name: 'Kidneys', view: 'body', sys: 'renal', anat: 'Filter about 180 L of plasma a day and reclaim more than 99% of filtered sodium along the nephron.', classes: ['loop', 'thz', 'mra', 'sglt2', 'cai', 'ksp', 'acei', 'arb'], pearl: 'Diuretic potency follows how much sodium the target segment normally reclaims.' },
    glom: { name: 'Glomerulus', view: 'nephron', sys: 'renal', anat: 'Capillary tuft between the afferent and efferent arterioles; filtration pressure depends on the balance of their tone.', classes: ['acei', 'arb', 'sglt2'], pearl: 'ACEi/ARB dilate the efferent arteriole; SGLT2 inhibitors constrict the afferent; both lower glomerular pressure.' },
    pct: { name: 'Proximal convoluted tubule', view: 'nephron', sys: 'renal', anat: 'Reclaims about 65% of filtered Na⁺ and water, almost all glucose (SGLT2) and most bicarbonate (carbonic anhydrase and NHE3); secretes organic anions, including loop diuretics, into the lumen.', classes: ['cai', 'sglt2', 'osm'], pearl: 'Loop and thiazide diuretics reach their targets from the lumen after proximal secretion; uremic anions compete, one reason for resistance in CKD.' },
    tdl: { name: 'Thin descending limb', view: 'nephron', sys: 'renal', anat: 'Water-permeable segment where water leaves into the hypertonic medulla.', classes: ['osm'], pearl: 'Osmotic agents hold water here.' },
    tal: { name: 'Thick ascending limb', view: 'nephron', sys: 'renal', anat: 'Water-impermeable diluting segment. NKCC2 reclaims about 25% of filtered Na⁺; K⁺ recycling through ROMK makes the lumen positive, driving Ca²⁺ and Mg²⁺ reabsorption between cells. Builds the medullary gradient.', classes: ['loop'], pearl: 'Bartter syndrome mimics a loop diuretic; Gitelman mimics a thiazide.' },
    md: { name: 'Macula densa', view: 'nephron', sys: 'renal', anat: 'Senses NaCl delivery through NKCC2 and adjusts afferent tone and renin release (tubuloglomerular feedback).', classes: ['loop', 'sglt2'], pearl: 'Loop diuretics blind the macula densa, so renin rises.' },
    dct: { name: 'Distal convoluted tubule', view: 'nephron', sys: 'renal', anat: 'NCC reclaims about 5% of filtered Na⁺; calcium is reabsorbed here under PTH control.', classes: ['thz'], pearl: 'With chronic loop use the DCT hypertrophies and grabs more sodium: the rationale for adding a thiazide (CLOROTIC).' },
    cd: { name: 'Collecting duct', view: 'nephron', sys: 'renal', anat: 'Principal cells reclaim Na⁺ through ENaC (aldosterone-regulated) and secrete K⁺; V2 receptors insert aquaporin-2; intercalated cells secrete H⁺.', classes: ['mra', 'ksp'], pearl: 'Most diuretic-induced hypokalemia is generated here, from more Na⁺ delivery plus aldosterone.' }
  }
});

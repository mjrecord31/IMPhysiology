/* IM Pharmacology Atlas: critical care data, part 2 (corticosteroids in septic shock).
   Basis: Surviving Sepsis Campaign 2021 (Evans), ADRENAL 2018 (Venkatesh), APROCCHSS 2018 (Annane).
   Loaded after data-derm.js; reuses the fludrocortisone class and the hydrocortisone drug from data-endo.js.
   Educational summary. Verify doses and labeling locally. */
IMPHARM.add({
  modules: {
    septicgc: { spec: 'icu', title: 'Corticosteroids in septic shock', kicker: 'Critical care', scene: 'shocksteroid',
      intro: 'In septic shock that still needs vasopressors, IV hydrocortisone restores vascular responsiveness to catecholamines and speeds shock reversal. In ADRENAL, hydrocortisone alone did not lower 90-day mortality but shock resolved faster; in APROCCHSS, hydrocortisone plus fludrocortisone lowered 90-day mortality.',
      classes: ['shockgc', 'fludro'] }
  },
  classes: {
    shockgc: { name: 'Stress-dose hydrocortisone (septic shock)', short: 'Hydrocortisone (shock)', sys: 'icu', hook: 'gr', hl: ['gr'],
      chain: ['Vascular smooth muscle and immune cells', 'Glucocorticoid receptor', 'Restores α1-receptor expression and catecholamine response; damps inflammation and NO', 'Blood pressure recovers; vasopressors can be weaned sooner', 'Septic shock with an ongoing vasopressor requirement'],
      target: 'Glucocorticoid receptor', mech: 'IV hydrocortisone, with or without enteral fludrocortisone.',
      phys: 'Hydrocortisone at stress doses also has some mineralocorticoid activity.',
      uses: ['Septic shock needing ongoing vasopressor therapy'],
      pearl: 'No cortisol or cosyntropin test is needed to decide on treatment.',
      board: 'Surviving Sepsis 2021 suggests IV corticosteroids for adults with septic shock and an ongoing requirement for vasopressors.',
      ae: ['Hyperglycemia', 'Hypernatremia', 'Neuromuscular weakness', 'Secondary infection'],
      pitfall: 'Not for sepsis without shock.',
      q: { q: 'In ADRENAL, what did hydrocortisone change in septic shock?', a: 'Faster shock resolution, but no difference in 90-day mortality.' },
      tags: 'hydrocortisone septic shock stress dose corticosteroid fludrocortisone adrenal aprocchss' }
  },
  structures: {
    adrshock: { name: 'Adrenal axis in shock', view: 'septicgc', sys: 'icu', anat: 'Critical illness can leave too little cortisol action for the stress.', classes: ['shockgc'], pearl: 'Random cortisol levels do not guide therapy in septic shock.' },
    vsmshock: { name: 'Vascular smooth muscle', view: 'septicgc', sys: 'icu', anat: 'Glucocorticoids restore α1 receptors and catecholamine response.', classes: ['shockgc'], pearl: 'Vasopressor doses fall within a day or two of starting hydrocortisone.' },
    cdshock: { name: 'Collecting duct', view: 'septicgc', sys: 'icu', anat: 'The mineralocorticoid receptor drives sodium and water retention.', classes: ['fludro'], pearl: 'Fludrocortisone was added to hydrocortisone in APROCCHSS.' }
  }
});
(function (D) {
  var h = D.drugs.hydrocortisone;
  if (h) h.also = (h.also || []).concat('shockgc');
  if (D.classes.fludro && D.classes.fludro.uses.indexOf('Septic shock, with hydrocortisone') < 0) D.classes.fludro.uses.push('Septic shock, with hydrocortisone');
})(IMPHARM);

/* IM Pharmacology Atlas: signature pathway maps and comparison dashboards.
   maps.<id>: scene (art-maps.js), views (tabs: which scene groups stay lit and which classes get badges), filters (chips).
   compare.<id>: sortable tables. A cell is a string, or [text, sortValue] when the column sorts by number or rank.
   Numbers here repeat the class and drug cards and their sources; the VERIFY rows 149–152 in docs/VERIFY.md list what still needs checking. */
(function () {
  'use strict';
  IMPHARM.add({
    maps: {
      hf: { scene: 'mapHF', title: 'Heart failure: where GDMT acts',
        views: [
          { id: 'all', label: 'Whole map', classes: ['arni', 'acei', 'arb', 'bb', 'mra', 'sglt2', 'loop', 'hisdn', 'ivab', 'veric', 'dig'] },
          { id: 'raas', label: 'RAAS', lit: ['raas', 'np'], classes: ['arni', 'acei', 'arb', 'mra'] },
          { id: 'sns', label: 'Sympathetic and heart', lit: ['heart'], classes: ['bb', 'ivab', 'dig'] },
          { id: 'np', label: 'Natriuretic peptides and NO', lit: ['np'], classes: ['arni', 'hisdn', 'veric'] },
          { id: 'kid', label: 'Kidney', lit: ['kidney'], classes: ['sglt2', 'loop'] }],
        filters: [
          { id: 'all', label: 'Every class' },
          { id: 'pillar', label: 'Four pillars', classes: ['arni', 'acei', 'arb', 'bb', 'mra', 'sglt2'] },
          { id: 'addon', label: 'Selected patients', classes: ['hisdn', 'ivab', 'veric', 'dig'] },
          { id: 'cong', label: 'Congestion', classes: ['loop'] }] },
      coag: { scene: 'mapCoag', title: 'Clotting: every antithrombotic in place',
        views: [
          { id: 'all', label: 'Whole map', classes: ['asa', 'p2y12', 'gp', 'pde3i', 'par1', 'ufh', 'lmwh', 'fonda', 'warf', 'xai', 'dti', 'lytic', 'txa'] },
          { id: 'plt', label: 'Platelet', lit: ['platelet'], classes: ['asa', 'p2y12', 'gp', 'pde3i', 'par1'] },
          { id: 'casc', label: 'Cascade', lit: ['cascade'], classes: ['ufh', 'lmwh', 'fonda', 'warf', 'xai', 'dti'] },
          { id: 'lys', label: 'Fibrinolysis', lit: ['lysis', 'cascade'], classes: ['lytic', 'txa'] },
          { id: 'rev', label: 'Reversal', lit: ['cascade'], classes: ['prot', 'pcc', 'idaru', 'andex'] }],
        filters: [
          { id: 'all', label: 'Every route' },
          { id: 'oral', label: 'Oral', classes: ['asa', 'p2y12', 'pde3i', 'par1', 'warf', 'xai', 'dti', 'txa', 'pcc'] },
          { id: 'par', label: 'IV or SC', classes: ['p2y12', 'gp', 'ufh', 'lmwh', 'fonda', 'dti', 'lytic', 'txa', 'prot', 'pcc', 'idaru', 'andex'] }] },
      dm: { scene: 'mapDM', title: 'Type 2 diabetes: every class on the glucose–insulin axis',
        views: [
          { id: 'all', label: 'Whole map', classes: ['metf', 'sglt2', 'glp1ra', 'tirz', 'dpp4i', 'su', 'tzd', 'insulin'] },
          { id: 'panc', label: 'Gut and islet', lit: ['panc'], classes: ['glp1ra', 'dpp4i', 'su'] },
          { id: 'brain', label: 'Brain', lit: ['brain', 'panc'], classes: ['tirz', 'glp1ra'] },
          { id: 'liv', label: 'Liver, muscle, fat', lit: ['liver'], classes: ['metf', 'tzd', 'insulin'] },
          { id: 'kid', label: 'Kidney', lit: ['kidney'], classes: ['sglt2'] }],
        filters: [
          { id: 'all', label: 'Every class' },
          { id: 'organ', label: 'Heart or kidney benefit', classes: ['sglt2', 'glp1ra'] },
          { id: 'wt', label: 'Weight loss', classes: ['sglt2', 'glp1ra', 'tirz'] },
          { id: 'hypo', label: 'Hypoglycemia risk', classes: ['su', 'insulin'] }] },
      airway: { scene: 'mapAir', title: 'Asthma and COPD: the airway',
        views: [
          { id: 'all', label: 'Whole map', classes: ['saba', 'laba', 'lama', 'ics', 'ltra', 'pde4', 'antiige', 'antiil5', 'antiil4r', 'antitslp'] },
          { id: 'tone', label: 'Airway tone', lit: ['tone'], classes: ['saba', 'laba', 'lama', 'ltra'] },
          { id: 'infl', label: 'Inflammation', lit: ['infl'], classes: ['ics', 'pde4', 'antiige', 'antiil5', 'antiil4r', 'antitslp'] }],
        filters: [
          { id: 'all', label: 'Every route' },
          { id: 'inh', label: 'Inhaled', classes: ['saba', 'laba', 'lama', 'ics'] },
          { id: 'oral', label: 'Oral', classes: ['ltra', 'pde4'] },
          { id: 'bio', label: 'Biologic', classes: ['antiige', 'antiil5', 'antiil4r', 'antitslp'] }] }
    },
    compare: {
      doac: { title: 'DOACs vs warfarin', cls: ['warf', 'xai', 'dti'],
        cols: [{ k: 'drug', label: 'Drug' }, { k: 'tgt', label: 'Target' }, { k: 'af', label: 'AF dosing' }, { k: 'ren', label: 'Kidney clearance', num: 1 },
          { k: 'hl', label: 'Half-life', num: 1 }, { k: 'mon', label: 'Monitoring' }, { k: 'rev', label: 'Reversal' }, { k: 'trial', label: 'AF trial vs warfarin' }],
        rows: [
          { drug: 'Warfarin', tgt: 'VKOR (factors II, VII, IX, X)', af: 'Once daily, to INR 2–3', ren: ['Negligible', 0], hl: ['About 40 h', 40], mon: 'INR', rev: 'Vitamin K + 4F-PCC', trial: 'Comparator' },
          { drug: 'Dabigatran', tgt: 'Thrombin (IIa)', af: 'Twice daily', ren: ['About 80%', 80], hl: ['12–17 h', 14], mon: 'None routine; dTT or ECT', rev: 'Idarucizumab; dialysable', trial: 'RE-LY: 150 mg fewer strokes' },
          { drug: 'Rivaroxaban', tgt: 'Factor Xa', af: 'Once daily with the evening meal', ren: ['About 35%', 35], hl: ['5–13 h', 9], mon: 'None routine; calibrated anti-Xa', rev: 'Andexanet alfa or 4F-PCC', trial: 'ROCKET AF: non-inferior' },
          { drug: 'Apixaban', tgt: 'Factor Xa', af: 'Twice daily', ren: ['About 27%', 27], hl: ['About 12 h', 12], mon: 'None routine; calibrated anti-Xa', rev: 'Andexanet alfa or 4F-PCC', trial: 'ARISTOTLE: fewer strokes and less bleeding' },
          { drug: 'Edoxaban', tgt: 'Factor Xa', af: 'Once daily; avoid if CrCl > 95 mL/min', ren: ['About 50%', 50], hl: ['10–14 h', 12], mon: 'None routine; calibrated anti-Xa', rev: '4F-PCC (andexanet off-label)', trial: 'ENGAGE AF: non-inferior, less bleeding' }],
        note: 'Warfarin, not a DOAC, for mechanical valves and AF with moderate–severe mitral stenosis. Kidney clearance is the share of an absorbed dose the kidney removes unchanged.',
        src: 'RE-LY, ROCKET AF, ARISTOTLE, ENGAGE AF-TIMI 48; 2023 ACC/AHA AF guideline; ANNEXA-4, RE-VERSE AD.' },
      glucose: { title: 'SGLT2i vs GLP-1 RA vs DPP-4i (and tirzepatide)', cls: ['sglt2', 'glp1ra', 'dpp4i', 'tirz'],
        cols: [{ k: 'drug', label: 'Class' }, { k: 'a1c', label: 'Glucose lowering', num: 1 }, { k: 'wt', label: 'Weight', num: 1 }, { k: 'hypo', label: 'Hypoglycemia alone' },
          { k: 'mace', label: 'MACE' }, { k: 'hf', label: 'HF hospitalisation' }, { k: 'kid', label: 'Kidney' }, { k: 'route', label: 'Route' }, { k: 'ae', label: 'Watch for' }],
        rows: [
          { drug: 'SGLT2 inhibitor', a1c: ['Intermediate', 2], wt: ['Loss (intermediate)', 2], hypo: 'No', mace: 'Benefit (empagliflozin, canagliflozin)', hf: 'Benefit', kid: 'Benefit', route: 'Oral', ae: 'Genital mycosis, euglycemic DKA, volume depletion' },
          { drug: 'GLP-1 receptor agonist', a1c: ['High to very high', 3], wt: ['Loss (intermediate to very high)', 3], hypo: 'No', mace: 'Benefit (liraglutide, semaglutide, dulaglutide)', hf: 'Neutral', kid: 'Benefit (semaglutide, FLOW)', route: 'SC weekly or daily; oral semaglutide', ae: 'Nausea, gallbladder disease, slowed gastric emptying' },
          { drug: 'Tirzepatide (GIP/GLP-1)', a1c: ['Very high', 4], wt: ['Loss (very high)', 4], hypo: 'No', mace: 'Non-inferior to dulaglutide (SURPASS-CVOT)', hf: 'Under study', kid: 'Under study', route: 'SC weekly', ae: 'Nausea, diarrhea' },
          { drug: 'DPP-4 inhibitor', a1c: ['Intermediate', 2], wt: ['Neutral', 1], hypo: 'No', mace: 'Neutral', hf: 'Neutral (saxagliptin: more admissions)', kid: 'Neutral', route: 'Oral', ae: 'Rare pancreatitis, bullous pemphigoid' }],
        note: 'Ranks follow the ADA Standards of Care. Do not combine a DPP-4 inhibitor with a GLP-1 receptor agonist: they act on the same pathway.',
        src: 'ADA Standards of Care in Diabetes 2025; EMPA-REG OUTCOME, LEADER, FLOW, SURMOUNT-1, SURPASS-CVOT.' },
      bb: { title: 'β-blockers compared', cls: ['bb'],
        cols: [{ k: 'drug', label: 'Drug' }, { k: 'sel', label: 'Receptors' }, { k: 'vaso', label: 'Vasodilating' }, { k: 'hfref', label: 'HFrEF mortality benefit' },
          { k: 'elim', label: 'Elimination' }, { k: 'lip', label: 'Lipid solubility' }, { k: 'niche', label: 'Typical niche' }],
        rows: [
          { drug: 'Metoprolol succinate', sel: 'β1-selective', vaso: 'No', hfref: 'Yes', elim: 'Liver (CYP2D6)', lip: 'Moderate', niche: 'HFrEF, rate control, after MI' },
          { drug: 'Metoprolol tartrate', sel: 'β1-selective', vaso: 'No', hfref: 'No (not the HFrEF form)', elim: 'Liver (CYP2D6)', lip: 'Moderate', niche: 'Rate control, after MI, IV form' },
          { drug: 'Bisoprolol', sel: 'β1-selective', vaso: 'No', hfref: 'Yes', elim: 'Kidney and liver', lip: 'Moderate', niche: 'HFrEF, hypertension' },
          { drug: 'Carvedilol', sel: 'β1, β2 and α1', vaso: 'Yes (α1 block)', hfref: 'Yes', elim: 'Liver', lip: 'High', niche: 'HFrEF, cirrhosis with varices' },
          { drug: 'Nebivolol', sel: 'β1-selective', vaso: 'Yes (nitric oxide)', hfref: 'Not one of the three', elim: 'Liver (CYP2D6)', lip: 'High', niche: 'Hypertension' },
          { drug: 'Atenolol', sel: 'β1-selective', vaso: 'No', hfref: 'No', elim: 'Kidney', lip: 'Low', niche: 'Rate control; dose-reduce in CKD' },
          { drug: 'Propranolol', sel: 'β1 and β2', vaso: 'No', hfref: 'No', elim: 'Liver', lip: 'High', niche: 'Varices, thyrotoxicosis, tremor, migraine' },
          { drug: 'Labetalol', sel: 'β1, β2 and α1', vaso: 'Yes (α1 block)', hfref: 'No', elim: 'Liver', lip: 'Moderate', niche: 'Hypertension in pregnancy, IV for emergencies' },
          { drug: 'Esmolol', sel: 'β1-selective', vaso: 'No', hfref: 'No', elim: 'Red cell esterases (minutes)', lip: 'Low', niche: 'IV infusion; titratable rate control' }],
        note: 'Only carvedilol, metoprolol succinate and bisoprolol carry the HFrEF mortality evidence. β1 selectivity fades at high doses.',
        src: '2022 AHA/ACC/HFSA heart failure guideline; 2017 ACC/AHA hypertension guideline; product labeling.' },
      bio: { title: 'Biologics for severe asthma', cls: ['antiige', 'antiil5', 'antiil4r', 'antitslp'],
        cols: [{ k: 'drug', label: 'Drug' }, { k: 'tgt', label: 'Target' }, { k: 'route', label: 'Route and interval' }, { k: 'fit', label: 'Fits best when' },
          { k: 'other', label: 'Other indications' }, { k: 'watch', label: 'Watch for' }],
        rows: [
          { drug: 'Omalizumab', tgt: 'Free IgE', route: 'SC every 2–4 weeks (dose by IgE and weight)', fit: 'Allergic asthma with perennial sensitisation and IgE in range', other: 'Chronic spontaneous urticaria, nasal polyps, food allergy', watch: 'Anaphylaxis (can be delayed)' },
          { drug: 'Mepolizumab', tgt: 'IL-5', route: 'SC every 4 weeks', fit: 'Blood eosinophils high', other: 'EGPA, hypereosinophilic syndrome, nasal polyps, COPD with eosinophilia', watch: 'Helminth infection' },
          { drug: 'Reslizumab', tgt: 'IL-5', route: 'IV every 4 weeks, by weight', fit: 'Blood eosinophils high', other: 'None', watch: 'Anaphylaxis' },
          { drug: 'Benralizumab', tgt: 'IL-5Rα (depletes eosinophils)', route: 'SC every 4 weeks ×3, then every 8 weeks', fit: 'Blood eosinophils high', other: 'EGPA', watch: 'Helminth infection' },
          { drug: 'Dupilumab', tgt: 'IL-4Rα (IL-4 and IL-13)', route: 'SC every 2 weeks', fit: 'Eosinophils or FeNO raised; oral-steroid dependent', other: 'Atopic dermatitis, nasal polyps, eosinophilic esophagitis, COPD with eosinophils', watch: 'Conjunctivitis, transient eosinophilia' },
          { drug: 'Tezepelumab', tgt: 'TSLP', route: 'SC every 4 weeks', fit: 'Any phenotype, including low eosinophils', other: 'Nasal polyps', watch: 'Pharyngitis' }],
        note: 'Biologics are add-on treatment for severe asthma uncontrolled on high-dose ICS–LABA. Review response at about 4 months.',
        src: 'GINA 2024 difficult-to-treat and severe asthma guide; MENSA, QUEST, NAVIGATOR, BOREAS; product labeling.' }
    }
  });
})();

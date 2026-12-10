// How often an internist meets each procedure or device view (1 rare/historic … 4 very common).
// These are teaching judgements about how often a hospital internist meets the procedure, not incidence data.
// applyFreq(spec, views) sets view.freq / view.freqNote and fails the build if a procedure view has no rating.
const R = {
  cardio: {
    'lima-lad': [4, 'The graft in nearly every CABG'], svg: [4], 'radial-graft': [2], 'seq-graft': [3], 'pci-access': [4, 'Radial is now the default access in most centres'],
    savr: [3], tavr: [4], 'tavr-access': [2, 'Most TAVR is transfemoral; other routes are uncommon'], viv: [2], ross: [1], 'mv-repair': [3], mvr: [3], teer: [3], tmvr: [1],
    bentall: [2], vsrr: [2], arch: [2], fet: [1], tevar: [2], evar: [3], pm: [4], icd: [4], crt: [3], leadless: [3], sicd: [2], csp: [3], laao: [3], 'pfo-asd': [3],
    'septal-reduction': [1], lvad: [2], 'oht-biatrial': [1, 'Older recipients; bicaval is now standard'], 'oht-bicaval': [2], tof: [2, 'The commonest repaired cyanotic lesion seen in adult clinics'],
    switch: [1], 'atrial-switch': [1, 'Historic operation; survivors are now adults'], glenn: [1], fontan: [2], rastelli: [1], coarct: [2],
    // added views
    pericardiocentesis: [3], 'pci-stent': [4, 'The commonest cardiac procedure in most hospitals'], 'lead-extraction': [2], 'af-ablation': [4, 'One of the commonest electrophysiology procedures']
  },
  mcs: { 'mcs-iabp': [3], 'mcs-impella': [3], 'mcs-vaecmo': [2], 'mcs-vaecmo-central': [1, 'Mostly after cardiac surgery'], 'mcs-tandem': [1] },
  pulm: {
    wedge: [3], segmentectomy: [3], lobectomy: [4, 'The standard operation for early lung cancer'], sleeve: [1], pneumonectomy: [2], 'pnx-space': [1], lvrs: [1], ebv: [2],
    'tx-bilateral': [2], 'tx-single': [1], 'trach-surgical': [3], 'trach-perc': [4, 'Usual ICU tracheostomy'], laryngectomy: [2], 'airway-stent': [2], wll: [1, 'Only for pulmonary alveolar proteinosis'],
    'chest-tube': [4], ipc: [3], pleurodesis: [3], decortication: [2], 'vv-2site': [2], 'vv-dl': [1],
    thoracentesis: [4, 'The commonest pleural procedure'], ebus: [3], bal: [4], 'nav-bronch': [2]
  },
  renal: {
    'kidney-tx': [4, 'The commonest solid-organ transplant'], spk: [2], 'rc-avf': [4], 'bc-avf': [4], 'bb-avf': [3], 'avg-forearm': [2], 'avg-upper': [3], 'tunneled-cvc': [4],
    'pd-cath': [3], 'partial-neph': [3], 'radical-neph': [3], 'ileal-conduit': [3], neobladder: [2], indiana: [1], nephrostomy: [4], 'dj-stent': [4], spc: [3],
    'native-biopsy': [3], 'avf-angioplasty': [3], ureteroscopy: [4], 'ras-stent': [2, 'Rarely done for atherosclerotic stenosis since the trials; still used for fibromuscular dysplasia']
  },
  endo: {
    'total-thyroidectomy': [4], hemithyroidectomy: [3], 'focused-ptx': [3], 'four-gland': [2], 'ectopic-pth': [1], 'right-adx': [2], 'left-adx': [2], avs: [2],
    macroadenoma: [3], transsphenoidal: [2], 'thyroid-rfa': [2, 'Newer option offered in specialist thyroid centres'], apoplexy: [2], 'thyroid-fna': [4, 'Done in clinic for most thyroid nodules that meet size criteria']
  },
  neuro: {
    'vp-shunt': [3], 'va-shunt': [1], 'lp-shunt': [1], evd: [3], cea: [3], cas: [2], craniectomy: [2], dbs: [2], vns: [2],
    lp: [4, 'One of the commonest bedside procedures'], thrombectomy: [3], coiling: [2], 'itb-pump': [2]
  },
  heme: {
    splenomegaly: [3], splenectomy: [2], pse: [1], 'ivc-filter': [3], 'ivc-filter-comp': [2], 'bm-biopsy': [4], 'node-biopsy': [3], 'iliac-stent': [2], 'tj-liver-biopsy': [2]
  },
  id: {
    ludwig: [1], peritonsillar: [3], retropharyngeal: [1], 'psoas-abscess': [2], perinephric: [2], discitis: [3], 'epidural-abscess': [2], 'spine-biopsy': [2], laminectomy: [2], 'prevert-abscess': [1]
  },
  rheum: {
    tha: [4], hemi: [4, 'The usual operation for displaced femoral neck fracture in frail older adults'], 'knee-aspiration': [4], tka: [4], atsa: [2], rtsa: [3],
    'pji-spacer': [2], 'shoulder-injection': [4], 'hip-aspiration': [3], dhs: [4, 'Hip fracture is one of the commonest reasons for an older adult\'s admission']
  },
  derm: {
    shave: [4], punch: [4], excision: [4], mohs: [3], stsg: [2], ftsg: [2], abscess: [4], 'pi-1': [4], 'pi-2': [4], 'pi-3': [3], 'pi-4': [2], 'pi-dti': [3], npwt: [3],
    edc: [3], cryo: [4], 'bullous-biopsy': [3], 'cyst-excision': [3]
  },
  devices: {
    ett: [4], 'ett-deep': [3], 'ett-high': [2], ng: [4], 'ng-bronchus': [2, 'Uncommon but dangerous; why every blind tube needs a check X-ray'], 'ng-coiled': [3], nj: [3], bridle: [2], minnesota: [1],
    'ij-cvc': [4], 'sc-cvc': [3], picc: [4], 'picc-ij': [2], port: [4], femoral: [3], 'chest-tube': [4], ppm: [4], icd: [3], crt: [3], foley: [4],
    'tvp': [3, 'Bridge to a permanent pacemaker or until a reversible cause settles'], 'lij-cvc': [3], ilr: [3], 'pa-cath': [2, 'Now used selectively: shock, pulmonary hypertension, advanced heart failure']
  },
  surg: {
    lumpectomy: [4], slnb: [4], mastectomy: [3], alnd: [3], expander: [3], diep: [2], 'aaa-open': [2, 'Most elective AAA repairs are now endovascular (EVAR)'], abf: [2],
    'fem-pop': [3], 'sfa-stent': [4], amputation: [4], evlt: [3], pseudoaneurysm: [3],
    tracheostomy: [4], thyroidectomy: [3], parathyroidectomy: [2], laryngectomy: [2, 'Rare, but getting the airway wrong is dangerous'], 'neck-dissection': [2], cricothyroidotomy: [2, 'Rare last-resort airway, but every acute physician should know the landmark'],
    microdiscectomy: [3], 'cauda-equina': [2, 'Uncommon but must not be missed'], 'spinal-fusion': [3], kyphoplasty: [3], 'epidural-steroid': [3], mscc: [2]
  },
  ob: {
    cesarean: [4], neuraxial: [4], previa: [2], accreta: [2], 'arrest-pregnancy': [2, 'Rare event; every resuscitation team should know the steps'],
    ectopic: [3], 'pph-balloon': [2], uae: [2], hysterectomy: [3]
  }
};

export function applyFreq(spec, views) {
  const map = R[spec] || {};
  const missing = [];
  for (const vw of views) {
    if (vw.category === 'reference') continue;
    const f = map[vw.id];
    if (!f) { missing.push(vw.id); continue; }
    vw.freq = f[0];
    if (f[1]) vw.freqNote = f[1]; else delete vw.freqNote;
  }
  if (missing.length) throw new Error(`freq: no rating for ${spec} view(s): ${missing.join(', ')}`);
  return views;
}

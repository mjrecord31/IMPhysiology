// Lines, tubes, drains and implanted devices: line-art tracings of the atlas device views,
// with clinician labels reworded in plain language and only the landmarks a patient needs.
import { fromAtlas, P, A, C, R, tube } from './lib.mjs';

// plain-language wording shared by all device sheets
const PLAIN = {
  'Right int. jugular': 'Jugular vein (neck)', 'Right subclavian v.': 'Subclavian vein', 'Left subclavian v.': 'Left subclavian vein',
  SVC: 'Superior vena cava', IVC: 'Inferior vena cava', 'Right atrium': 'Right atrium (heart)',
  'Tip: lower SVC': 'Catheter tip (near the heart)', 'Catheter tips': 'Catheter tips (near the heart)',
  'ETT tip': 'Breathing tube tip', Cuff: 'Balloon cuff', 'NG tube': 'Nasogastric (NG) tube', 'NG tip': 'Tube tip in stomach',
  'NJ tube': 'Nasojejunal (NJ) tube', 'C-loop': 'Duodenum', 'Jejunal tip': 'Tube tip in small bowel',
  'IJ catheter': 'Central line (neck)', 'Subclavian catheter': 'Central line (under collarbone)', 'PICC from arm': 'PICC line (from arm)',
  'Port reservoir': 'Port (under the skin)', 'Port catheter': 'Port catheter',
  'Femoral CVC': 'Central line (groin vein)', 'Tip in IVC': 'Catheter tip', 'Femoral art. line': 'Arterial line (groin artery)',
  'Chest drain': 'Chest tube', 'Last side hole': 'Drainage holes', 'Residual apical air': 'Air around the lung',
  Generator: 'Device (battery and computer)', 'RA lead (J-shaped)': 'Lead in right atrium', 'RV lead': 'Lead in right ventricle',
  'RV shock coil': 'Shock coil', 'SVC coil': 'Upper shock coil', 'LV lead (CS vein)': 'Lead to left ventricle',
  'Catheter balloon': 'Balloon (holds catheter in)',
  'Internal bumper': 'Inner bumper (inside stomach)', 'External bumper': 'Outer bumper (on skin)', 'Gastrostomy tube': 'Feeding tube (G-tube)',
  'Gastric port (venting)': 'Stomach port (venting)', 'Jejunal extension': 'Extension into small bowel',
  'Catheter (tunneled)': 'Feeding tube (J-tube)', 'Jejunopexy sutures': 'Stitches holding bowel to wall',
  'TIPS stent': 'TIPS stent (shunt)', 'Right portal vein': 'Portal vein branch', 'Right hepatic vein': 'Hepatic vein',
  Flange: 'Neck plate (flange)', Tube: 'Tracheostomy tube', 'Bjork flap': 'Tracheal flap',
  'Pleural catheter': 'Pleural catheter', 'Effusion': 'Fluid around lung', 'Tunnel cuff': 'Cuff under the skin',
  'Return via right IJ': 'Return cannula (neck)', 'Return tip (RA)': 'Return tip (heart)', 'Drainage cannula': 'Drainage cannula (groin)', 'Pump + oxygenator': 'Pump and oxygenator',
  'Subcutaneous tunnel': 'Tunnel under the skin', 'Dacron cuff': 'Cuff (anchors catheter)', 'Arterial/venous limbs': 'Catheter limbs (to machine)',
  'Superficial cuff': 'Outer cuff', 'Deep cuff (rectus)': 'Inner cuff (in muscle)', 'Coiled tip (pelvis)': 'Coiled tip (low in belly)', Dialysate: 'Dialysis fluid',
  'Dilated pelvis': 'Swollen kidney (blocked)', 'Obstructing stone': 'Kidney stone', 'Nephrostomy tube': 'Nephrostomy tube', 'Drainage bag': 'Drainage bag',
  'Upper coil (pelvis)': 'Upper coil (in kidney)', 'Ureteric stent': 'Ureteral stent', 'Lower coil (bladder)': 'Lower coil (in bladder)', Obstruction: 'Blockage',
  'Suprapubic tract': 'Suprapubic catheter', 'Balloon in bladder': 'Balloon (in bladder)', 'Lower abdominal skin': 'Lower belly skin',
  'Arterialized vein': 'Fistula vein (needle site)', Anastomosis: 'Join of artery and vein', 'Radial artery': 'Radial artery', 'Wrist crease': 'Wrist',
  Driveline: 'Driveline (to controller)', 'Outflow graft': 'Outflow tube (to aorta)', Pump: 'LVAD pump',
  'Valve/reservoir': 'Shunt valve', 'Tunneled catheter': 'Shunt tubing (under skin)', 'Lateral ventricles': 'Fluid spaces (ventricles)', 'Peritoneal cavity': 'Belly cavity (drains here)',
  'Burr hole': 'Small hole in skull', 'EVD catheter': 'Drain catheter', 'Drip chamber': 'Drip chamber', 'Zero: tragus level': 'Level of the ear', 'Collection bag': 'Collection bag', 'Enlarged ventricles': 'Enlarged fluid spaces',
  'Abdominal wall': 'Belly wall', 'Everted spout': 'Stoma spout', 'Supporting rod': 'Supporting rod', 'Proximal limb': 'Working end', 'Distal limb': 'Resting end', 'Flush stoma': 'Flat stoma', 'Nipple valve': 'Internal valve', Reservoir: 'Internal pouch'
};
/** trace a view; keep: label texts to keep (atlas wording); everything is reworded through PLAIN */
const dev = (spec, view, keep, o = {}) => () => fromAtlas(spec, view, { ...o, keepText: keep, relabel: { ...PLAIN, ...(o.relabel || {}) } });
const CXR = ['Trachea', 'Heart', 'Right lung', 'Left lung'];
// chest-film frame: drop structures that do not help explain each device
const VEINS = ['rij', 'lij', 'subVR', 'subVL', 'bcvL', 'svc', 'ivc', 'ra'], LOW = ['iliacV', 'iliacA', 'bladder'], GUT = ['esoph', 'stomach', 'duod'];
const AIRGUT = [...VEINS, ...LOW, 'aorta'];          // breathing and feeding tubes
const VASC = [...GUT, ...LOW, 'aorta', 'rllb'];      // central lines and ports

// ---- chest film frame (devices atlas)
export const ett = dev('devices', 'ett', ['ETT tip', 'Cuff', 'Trachea', 'Carina', 'Right lung', 'Left lung', 'Esophagus', 'Stomach'], { drop: [...AIRGUT, 'duod'], relabel: { Carina: 'Where airway splits (carina)' } });
export const ng = dev('devices', 'ng', ['NG tube', 'NG tip', ...CXR], { drop: [...AIRGUT, 'duod'] });
export const nj = dev('devices', 'nj', ['NJ tube', 'C-loop', 'Jejunal tip', 'Stomach', ...CXR], { drop: AIRGUT });
export const ijLine = dev('devices', 'ij-cvc', ['IJ catheter', 'Tip: lower SVC', 'Right atrium', 'Heart', 'Right lung', 'Left lung', 'Trachea'], { drop: VASC });
export const picc = dev('devices', 'picc', ['PICC from arm', 'Tip: lower SVC', 'Right atrium', 'Heart', 'Right lung', 'Left lung'], { drop: VASC });
export const port = dev('devices', 'port', ['Port reservoir', 'Port catheter', 'Tip: lower SVC', 'Right atrium', 'Heart', 'Right lung', 'Left lung'], { drop: VASC });
export const femoral = dev('devices', 'femoral', ['Femoral CVC', 'Tip in IVC', 'Femoral art. line', 'Heart', 'Bladder'], { drop: [...GUT, 'rmb', 'lmb', 'rllb', 'rij', 'lij', 'subVR', 'subVL', 'bcvL'], relabel: { IVC: 'Inferior vena cava' } });
export const chestTube = dev('devices', 'chest-tube', ['Chest drain', 'Last side hole', 'Residual apical air', 'Right lung', 'Left lung', 'Heart', 'Right hemidiaphragm'], { drop: [...VEINS, ...LOW, ...GUT, 'aorta'], relabel: { 'Right hemidiaphragm': 'Diaphragm' } });
export const ppm = dev('devices', 'ppm', ['Generator', 'RA lead (J-shaped)', 'RV lead', 'Right lung', 'Left lung', 'Left subclavian v.'], { drop: [...GUT, ...LOW, 'aorta', 'rij', 'lij', 'ivc', 'rllb'] });
export const icd = dev('devices', 'icd', ['Generator', 'RV shock coil', 'SVC coil', 'Right atrium', 'Right lung', 'Left lung'], { drop: [...GUT, ...LOW, 'aorta', 'rij', 'lij', 'ivc', 'rllb'] });
// urinary catheter drawn on the kidney–bladder frame (the chest-film frame shows the bladder too small)
export const foley = () => fromAtlas('renal', 'normal-kidneys', {
  drop: ['iliacAR', 'iliacAL', 'iliacVR', 'iliacVL', 'renalAR', 'renalAL', 'renalVR', 'renalVL', 'adrenalR', 'adrenalL', 'aorta', 'ivc'],
  keepText: ['Right kidney', 'Left kidney', 'Right ureter', 'Left ureter', 'Bladder'],
  extra: P('M340 458 L340 424', { sw: 4 }) + C(340, 428, 8, { sw: 1.8 }) + C(340, 414, 2.4, { sw: 1.2 }) +
    tube('M340 458 C346 470 410 470 470 448', 4) + R(470, 392, 56, 64, { rx: 8, sw: 1.8 }) + P('M478 420 L518 420', { sw: 1, dash: '3 3' }),
  add: [['Catheter (through the urethra)', 340, 446, 'L'], ['Balloon (holds catheter in)', 340, 428, 'L'], ['Drainage holes', 340, 414, 'L'], ['Drainage tubing', 430, 460, 'R'], ['Drainage bag', 498, 424, 'R']]
});
// ---- GI tubes and stomas
export const gtube = dev('gi', 'gtube', ['Internal bumper', 'Gastrostomy tube', 'External bumper', 'Abdominal wall', 'Liver', 'Esophagus', 'Duodenum', 'Jejunum', 'Pancreas'], { relabel: { Liver: 'Liver' } });
export const gjtube = dev('gi', 'pegj', ['Internal bumper', 'Gastric port (venting)', 'External bumper', 'Abdominal wall', 'Jejunal extension', 'Jejunum', 'Duodenum', 'Esophagus', 'Liver']);
export const jtube = dev('gi', 'surgj', ['Catheter (tunneled)', 'Jejunopexy sutures', 'Jejunum', 'Abdominal wall', 'Stomach (not used)', 'Duodenum', 'Liver'], { relabel: { 'Stomach (not used)': 'Stomach' } });
export const ostomy = dev('gi', 'ostomy', null);
export const tips = dev('gi', 'tips', ['Liver', 'TIPS stent', 'Right hepatic vein', 'Portal vein', 'IVC', 'Spleen', 'Splenic vein']);
// ---- airway and chest
export const trach = dev('pulm', 'trach-surgical', ['Flange', 'Tube', 'Cuff', 'Trachea', 'Larynx', 'Esophagus', 'Anterior skin'], { relabel: { Larynx: 'Voice box (larynx)', 'Anterior skin': 'Skin of neck' } });
export const ipc = dev('pulm', 'ipc', null);
export const ecmo = dev('pulm', 'vv-2site', null);
// ---- kidney and bladder
export const hdCath = dev('renal', 'tunneled-cvc', ['Subcutaneous tunnel', 'Dacron cuff', 'Exit site', 'Catheter tips', 'Arterial/venous limbs', 'Right int. jugular', 'Right atrium', 'Heart', 'Clavicle'], { relabel: { Clavicle: 'Collarbone' } });
export const fistula = dev('renal', 'rc-avf', ['Arterialized vein', 'Anastomosis', 'Radial artery', 'Wrist crease', 'Elbow crease', 'Brachial artery'], { relabel: { 'Elbow crease': 'Elbow' } });
export const pdCath = dev('renal', 'pd-cath', ['Exit site', 'Superficial cuff', 'Deep cuff (rectus)', 'Coiled tip (pelvis)', 'Peritoneum', 'Dialysate', 'Bladder'], { relabel: { Peritoneum: 'Belly lining (peritoneum)' } });
export const nephrostomy = dev('renal', 'nephrostomy', ['Dilated pelvis', 'Obstructing stone', 'Nephrostomy tube', 'Drainage bag', 'Right kidney', 'Right ureter', 'Bladder', 'Left kidney'], { relabel: { 'Right ureter': 'Ureter' } });
export const stent = dev('renal', 'dj-stent', ['Upper coil (pelvis)', 'Ureteric stent', 'Obstruction', 'Lower coil (bladder)', 'Left kidney', 'Bladder', 'Right kidney']);
export const spc = dev('renal', 'spc', ['Suprapubic tract', 'Balloon in bladder', 'Lower abdominal skin', 'Right kidney', 'Left kidney']);
// ---- heart and brain
export const lvad = dev('cardio', 'lvad', ['Pump', 'Outflow graft', 'Driveline', 'Left ventricle', 'Aorta', 'Right ventricle', 'Right atrium', 'Left atrium']);
export const vpShunt = dev('neuro', 'vp-shunt', ['Lateral ventricles', 'Valve/reservoir', 'Tunneled catheter', 'Peritoneal cavity', 'Heart']);
export const evd = dev('neuro', 'evd', ['Burr hole', 'EVD catheter', 'Drip chamber', 'Zero: tragus level', 'Collection bag', 'Enlarged ventricles', 'Brain']);

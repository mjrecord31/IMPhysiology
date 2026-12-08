// Layer and label sets for the four pharmacology frames. Each view picks which structures to label.
export const KIND = {
  // body
  bodyOutline: 'wall', head: 'wall', brain: 'organ', eyes: 'lead', ear: 'lead', mouth: 'lead', cord: 'bile', armR: 'collection', armL: 'collection',
  lungR: 'airway', lungL: 'airway', trachea: 'airway', heart: 'arterial', aorta: 'arterial', ivc: 'venous', liver: 'liver', gb: 'gb', stomach: 'organ',
  pancreas: 'pancreas', kidR: 'urine', kidL: 'urine', adrR: 'fluid', adrL: 'fluid', bowel: 'native', colon: 'native', bladder: 'urine', pelvis: 'wall',
  femV: 'venous', fatPad: 'pancreas', skinPatch: 'roux',
  // nephron
  cmj: 'ghost', aff: 'arterial', eff: 'arterial', bowman: 'wall', glom: 'arterial', pct: 'roux', dtl: 'native', loopBend: 'native', tal: 'conduit', md: 'lead',
  dct: 'bile', cd: 'vein', cdIn: 'vein', interstitium: 'fluid', medInt: 'fluid', urineOut: 'urine',
  // heart
  svc: 'venous', ao: 'arterial', pa: 'venous', ra: 'venous', la: 'arterial', laa: 'arterial', rv: 'venous', lv: 'arterial', sa: 'lead', avn: 'lead', his: 'lead',
  rbb: 'lead', lbb: 'lead', ladArt: 'conduit', rcaArt: 'conduit', vein: 'venous', arteriole: 'arterial', arterioleSm: 'wall',
  // airway
  oro: 'roux', trach2: 'airway', bronchi: 'airway', bronchioles: 'airway', alveoli: 'airway', callout: 'flow', bwall: 'wall', smooth: 'graft', epith: 'bile',
  lumen: 'airway', mucus: 'gb', gland: 'pancreas', inflam: 'mass', bvessel: 'arterial'
};
export const FRAMES = {
  body: ['bodyOutline', 'head', 'armR', 'armL', 'lungR', 'lungL', 'trachea', 'brain', 'eyes', 'ear', 'mouth', 'cord', 'liver', 'gb', 'stomach', 'colon', 'bowel', 'pancreas',
    'kidR', 'kidL', 'adrR', 'adrL', 'aorta', 'ivc', 'heart', 'bladder', 'pelvis', 'femV', 'fatPad', 'skinPatch'],
  nephron: ['cmj', 'aff', 'eff', 'bowman', 'glom', 'pct', 'dtl', 'loopBend', 'tal', 'md', 'dct', 'cdIn', 'cd', 'urineOut'],
  heart: ['vein', 'arteriole', 'arterioleSm', 'svc', 'pa', 'ra', 'rv', 'la', 'laa', 'lv', 'ao', 'ladArt', 'rcaArt', 'sa', 'avn', 'his', 'rbb', 'lbb'],
  airway: ['oro', 'trach2', 'bronchi', 'bronchioles', 'alveoli', 'bwall', 'smooth', 'epith', 'lumen', 'mucus', 'gland', 'inflam', 'bvessel']
};
/** label text and anchor for every structure */
export const LBL = {
  brain: ['Brain', 340, 32], eyes: ['Eyes', 354, 62], ear: ['Inner ear', 300, 55], mouth: ['Mouth and face', 340, 78], cord: ['Spinal cord', 340, 100],
  armR: ['Skeletal muscle', 212, 240], armL: ['Skeletal muscle', 468, 240], lungR: ['Lungs', 282, 190], lungL: ['Lungs', 404, 190], trachea: ['Airway', 340, 130],
  heart: ['Heart', 352, 214], aorta: ['Arteries (aorta)', 374, 290], ivc: ['Veins (vena cava)', 330, 370], liver: ['Liver', 286, 276], gb: ['Gallbladder', 308, 306],
  stomach: ['Stomach', 398, 286], pancreas: ['Pancreas', 362, 328], kidR: ['Kidney', 282, 362], kidL: ['Kidney', 398, 362], adrR: ['Adrenal', 286, 329], adrL: ['Adrenal', 394, 329],
  bowel: ['Small bowel', 340, 372], colon: ['Colon', 284, 392], bladder: ['Bladder and pelvis', 340, 432], pelvis: ['Bone (hip and pelvis)', 266, 410], femV: ['Leg veins', 296, 444],
  fatPad: ['Fat (injections)', 430, 398], skinPatch: ['Skin', 252, 408],
  aff: ['Afferent arteriole', 206, 38], eff: ['Efferent arteriole', 270, 38], glom: ['Glomerulus', 222, 100], pct: ['Proximal tubule', 172, 150], dtl: ['Thin descending limb', 200, 320],
  tal: ['Thick ascending limb', 246, 290], md: ['Macula densa', 254, 96], dct: ['Distal tubule', 360, 96], cd: ['Collecting duct', 452, 300],
  interstitium: ['Interstitium', 398, 166], medInt: ['Interstitium (medulla)', 396, 322], cmj: ['Cortex / medulla', 520, 236],
  svc: ['Superior vena cava', 282, 90], ao: ['Aorta', 424, 100], pa: ['Pulmonary artery', 350, 122], ra: ['Right atrium', 288, 196], la: ['Left atrium', 382, 186],
  laa: ['Left atrial appendage', 426, 162], rv: ['Right ventricle', 296, 290], lv: ['Left ventricle', 380, 300], sa: ['SA node', 286, 150], avn: ['AV node', 326, 226],
  his: ['His bundle', 332, 248], rbb: ['Right bundle', 306, 330], lbb: ['Left bundle', 386, 336], ladArt: ['LAD (coronary)', 350, 340], rcaArt: ['Right coronary', 272, 270],
  vein: ['Veins: preload', 170, 200], arteriole: ['Arterioles: afterload', 506, 200], arterioleSm: ['Smooth muscle', 516, 380],
  oro: ['Mouth and throat', 200, 36], trach2: ['Trachea', 240, 120], bronchi: ['Bronchi', 200, 222], bronchioles: ['Bronchioles', 176, 300], alveoli: ['Alveoli', 214, 340],
  smooth: ['Smooth muscle', 516, 240], epith: ['Epithelium', 440, 182], lumen: ['Airway lumen', 440, 214], mucus: ['Mucus', 436, 268], gland: ['Submucosal gland', 378, 296],
  inflam: ['Inflammatory cells', 506, 270], bvessel: ['Bronchial vessel', 470, 326]
};
export const layers = (frame, extra = []) => [...FRAMES[frame].map(k => [k, KIND[k]]), ...extra];
/** labels for the listed structures; [key, overrideText] pairs allowed */
export const labels = keys => keys.map(k => { const [key, txt] = Array.isArray(k) ? k : [k]; const [t, x, y] = LBL[key]; return [txt || t, key, x, y]; });

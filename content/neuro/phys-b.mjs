// Neurology physiology, part B: localization tracts, neuromuscular junction, herniation.
import { section, pfig, card, ul, table } from '../../build/author/html.mjs';
import { text, g, box } from '../../build/author/svg.mjs';
import { REF, TEXTS } from './refs.mjs';
import { arr, xm, sumBox, stepBox } from '../renal/phys-a.mjs';
import { ring } from './phys-a.mjs';

// ======================= 3. Localization =======================
function locFig() {
  const P = 'fl', OVK = 'cortex capsule wallen brown central anterior periph';
  const lv = [['Cortex', 40], ['Internal capsule', 100], ['Midbrain', 150], ['Pons', 200], ['Medulla', 250], ['Spinal cord', 320], ['Periphery', 400]];
  let s = '';
  lv.forEach(([l, y]) => { s += `<line x1="150" y1="${y}" x2="540" y2="${y}" style="stroke:var(--line)" stroke-dasharray="3 4"/>` + text(144, y + 4, l, 'ss', 'end'); });
  s += `<line x1="345" y1="20" x2="345" y2="430" style="stroke:var(--c-mut)" stroke-width="1.5"/>` + text(250, 20, 'left side of body', 'ss') + text(440, 20, 'right side', 'ss');
  s += g({ 'data-s': '1 4' }, `<path d="M440 40 L440 240 L250 262 L250 420" fill="none" style="stroke:var(--c-acid)" stroke-width="5" marker-end="url(#${P}-acid)"/>` + text(452, 140, 'corticospinal', 'sl acid', 'start') + text(452, 156, 'crosses in lower medulla', 'ss', 'start'));
  s += g({ 'data-s': '2' }, `<path d="M210 420 L210 262 L400 240 L400 40" fill="none" style="stroke:var(--c-base)" stroke-width="5" marker-end="url(#${P}-base)"/>` + text(198, 352, 'dorsal column', 'sl base', 'end') + text(198, 368, '(touch, vibration)', 'ss', 'end'));
  s += g({ 'data-s': '3' }, `<path d="M228 420 L228 340 L370 326 L370 40" fill="none" style="stroke:var(--c-horm)" stroke-width="5" marker-end="url(#${P}-horm)"/>` + text(470, 300, 'spinothalamic', 'sl horm', 'start') + text(470, 316, 'crosses in the cord', 'ss', 'start'));
  s += stepBox('4', OVK, 446, 'Upper motor neuron (above the anterior horn): spasticity, hyperreflexia, upgoing toe', 'lower motor neuron: wasting, fasciculations, hyporeflexia');
  s += stepBox('5', OVK, 446, 'Brainstem: ipsilateral cranial nerve signs + contralateral body signs', '"crossed" findings localize to the brainstem');
  const box2 = (y, x = 160, w = 370, h = 30) => `<rect x="${x}" y="${y - 18}" width="${w}" height="${h}" rx="6" class="ovfill"/>`;
  s += g({ 'data-ov': 'cortex' }, box2(40, 380, 140)); s += sumBox('cortex', 446, 'Cortex (MCA): contralateral face and arm > leg weakness/sensory loss', 'aphasia (dominant) or neglect (non-dominant), gaze toward the lesion');
  s += g({ 'data-ov': 'capsule' }, box2(100, 380, 140)); s += sumBox('capsule', 446, 'Internal capsule (lacunar): pure motor face, arm and leg equally', 'no cortical signs (no aphasia, neglect or field cut)');
  s += g({ 'data-ov': 'wallen' }, box2(250)); s += sumBox('wallen', 446, 'Lateral medulla (Wallenberg, PICA/vertebral)', 'ipsilateral face pain/temperature loss, Horner, ataxia, dysphagia + contralateral body pain/temperature loss');
  s += g({ 'data-ov': 'brown' }, `<rect x="210" y="300" width="135" height="40" rx="6" class="ovfill"/>`); s += sumBox('brown', 446, 'Brown-Séquard (left hemicord)', 'left weakness and loss of vibration/position below; right pain/temperature loss');
  s += g({ 'data-ov': 'central' }, `<rect x="300" y="300" width="90" height="40" rx="6" class="ovfill"/>`); s += sumBox('central', 446, 'Central cord (cervical, hyperextension in spondylosis)', 'arms weaker than legs, cape-like pain/temperature loss');
  s += g({ 'data-ov': 'anterior' }, `<rect x="210" y="300" width="270" height="40" rx="6" class="ovfill"/>`); s += sumBox('anterior', 446, 'Anterior cord (anterior spinal artery: aortic surgery, hypotension)', 'paraplegia and pain/temperature loss with vibration and position spared');
  s += g({ 'data-ov': 'periph' }, box2(400)); s += sumBox('periph', 446, 'Length-dependent polyneuropathy (diabetes, alcohol, B₁₂)', 'distal symmetric "stocking-glove" sensory loss, reduced ankle reflexes');
  return pfig({
    id: 'pf-loc', prefix: P, title: 'Three tracts for localization', tag: 'Stepwise · lesion overlays', w: 640, h: 502,
    label: 'Corticospinal, dorsal column and spinothalamic tracts from cortex to periphery', desc: 'Levels from cortex through internal capsule, midbrain, pons, medulla and spinal cord to periphery, with the corticospinal tract crossing in the lower medulla, the dorsal column pathway crossing in the medulla and the spinothalamic tract crossing in the spinal cord, and overlays for cortical, capsular, lateral medullary, Brown-Séquard, central cord, anterior cord and peripheral lesions.',
    svg: s,
    steps: [
      ['Corticospinal', 'Motor cortex → internal capsule → brainstem → crosses at the medullary pyramids → contralateral cord → anterior horn.'],
      ['Dorsal columns', 'Vibration and position ascend on the same side of the cord and cross in the medulla.'],
      ['Spinothalamic', 'Pain and temperature fibers cross within one or two segments of entering the cord and ascend on the opposite side.'],
      ['UMN vs LMN', 'The pattern of weakness and reflexes distinguishes central from peripheral lesions.'],
      ['Crossed signs', 'Cranial nerve nuclei sit next to long tracts in the brainstem.']
    ],
    overlays: [
      ['cortex', 'Cortex', 'Large-vessel MCA syndromes; consider thrombectomy windows.'],
      ['capsule', 'Capsule', 'Small-vessel (lacunar) stroke; hypertension and diabetes.'],
      ['wallen', 'Lateral medulla', 'Vertebral dissection is a cause in younger patients.'],
      ['brown', 'Hemicord', 'Penetrating trauma, tumor, disc.'],
      ['central', 'Central cord', 'Older adults with neck hyperextension after a fall.'],
      ['anterior', 'Anterior cord', 'A complication of aortic aneurysm repair.'],
      ['periph', 'Polyneuropathy', 'Check glucose, B₁₂, TSH, SPEP.']
    ],
    cap: '<b>Overview.</b> Where each tract crosses lets you localize a lesion from the pattern of deficits. Step through, then overlay a syndrome.'
  });
}

export const loc = () => section({
  id: 'neuro-local', label: 'Section 3', title: 'Localization: key tracts and classic syndromes',
  t30: [
    'Corticospinal and dorsal columns cross in the medulla; spinothalamic crosses in the cord.',
    'Crossed signs (ipsilateral cranial nerve, contralateral body) = brainstem.',
    'Brown-Séquard: ipsilateral weakness and proprioception loss, contralateral pain/temperature loss.',
    'Anterior cord: motor and pain/temperature lost, vibration spared.',
    'UMN: spastic, hyperreflexic; LMN: wasting, fasciculations, areflexia.'
  ],
  body: '<div class="grid2">' + card('Arterial territories (see anatomy explorer)', table(['Artery', 'Classic deficits'], [
    ['MCA', 'Contralateral face/arm weakness and sensory loss, aphasia or neglect, gaze deviation'],
    ['ACA', 'Contralateral leg > arm weakness, abulia, urinary incontinence'],
    ['PCA', 'Contralateral homonymous hemianopia, memory (medial temporal)'],
    ['Lenticulostriate (lacunar)', 'Pure motor, pure sensory, ataxic hemiparesis'],
    ['Vertebrobasilar', 'Crossed signs, vertigo, ataxia, diplopia, dysarthria, coma']
  ])) + card('Spinal cord emergencies', ul([
    'Back pain + new weakness, sensory level or sphincter dysfunction: urgent whole-spine MRI.',
    'Causes: compression (metastasis, epidural abscess, hematoma, disc), transverse myelitis, ischemia.',
    'Cauda equina: saddle anesthesia, urinary retention, bilateral leg symptoms.'
  ])) + '</div>',
  figs: [locFig()],
  wrong: [
    ['MCA perfusion', 'MCA stroke', 'Embolic or thrombotic occlusion', 'Face/arm > leg weakness, aphasia', 'Time-critical reperfusion'],
    ['Small vessels patent', 'Lacunar stroke', 'Lipohyalinosis', 'Pure motor hemiparesis', 'Vascular risk control'],
    ['Lateral medulla perfused', 'Wallenberg syndrome', 'Vertebral/PICA occlusion', 'Crossed pain/temperature loss, Horner, ataxia', 'Aspiration risk'],
    ['Intact hemicord', 'Brown-Séquard', 'Hemisection', 'Split motor/sensory deficits', 'Rare in pure form'],
    ['Anterior spinal artery flow', 'Anterior cord syndrome', 'Ischemia', 'Paraplegia, dorsal columns spared', 'After aortic surgery']
  ],
  boxes: {
    pearl: ['Face, arm and leg equally weak without cortical signs points to the internal capsule.'],
    pit: ['Attributing bilateral leg weakness to "deconditioning" without examining for a sensory level.'],
    hy: ['Vertigo with any crossed sign, dysarthria or inability to walk needs stroke evaluation.']
  },
  case: { title: 'Hoarseness and a numb face', stem: 'A 52-year-old has sudden vertigo, hoarseness, left facial numbness to pinprick, left Horner syndrome, left limb ataxia and right body loss of pain and temperature.', qa: [
    ['Where is the lesion?', 'Left lateral medulla (Wallenberg): ipsilateral trigeminal and sympathetic signs with contralateral spinothalamic loss.'],
    ['Usual vessel?', 'Left vertebral artery or PICA; consider dissection.']
  ] },
  quiz: { title: 'Localization quiz', qs: [
    { stem: 'Pain and temperature fibers cross at:', opts: ['The cortex', 'The medulla', 'The spinal cord near entry', 'The thalamus'], ans: 'c', exp: 'Spinothalamic crossing.' },
    { stem: 'Right leg weakness and vibration loss with left leg pain/temperature loss below T10:', opts: ['Left hemicord', 'Right hemicord', 'Central cord', 'Anterior cord'], ans: 'b', exp: 'Brown-Séquard on the side of weakness.' },
    { stem: 'Pure motor hemiparesis of face, arm and leg with no aphasia:', opts: ['MCA cortex', 'Internal capsule', 'Occipital lobe', 'Cerebellum'], ans: 'b', exp: 'Lacunar.' },
    { stem: 'Leg weakness greater than arm with abulia suggests:', opts: ['MCA', 'ACA', 'PCA', 'Basilar'], ans: 'b', exp: 'Medial frontal lobe.' },
    { stem: 'Which spares vibration and position sense?', opts: ['Posterior cord syndrome', 'Anterior cord syndrome', 'Complete transection', 'B₁₂ deficiency'], ans: 'b', exp: 'Dorsal columns supplied by posterior spinal arteries.' }
  ] },
  sources: [REF.kleindorfer, TEXTS.adams]
});

// ======================= 4. Neuromuscular junction =======================
function nmjFig() {
  const P = 'fn', OVK = 'mg lems botox orgp neo';
  let s = '';
  s += `<path d="M120 40 L520 40 L520 160 C500 180 140 180 120 160 Z" class="tis" fill-opacity=".6"/>` + text(320, 62, 'Presynaptic motor nerve terminal', 'sl');
  s += `<path d="M100 240 C200 226 440 226 540 240 L540 330 L100 330 Z" class="tis" fill-opacity=".6"/>` + text(320, 310, 'Muscle endplate', 'sl');
  s += g({ 'data-s': '1' }, `<circle cx="170" cy="160" r="10" class="horm"/>` + arr(170, 120, 170, 148, P, 'horm') + text(184, 120, 'Ca²⁺ via VGCC', 'ss horm', 'start'));
  s += g({ 'data-s': '2' }, [290, 340, 390, 440].map((x, i) => `<circle cx="${x}" cy="${120 + (i % 2) * 14}" r="12" class="base" fill-opacity=".35"/>`).join('') + text(330, 96, 'ACh vesicles (SNARE fusion)', 'ss'));
  s += g({ 'data-s': '3' }, [260, 300, 340, 380, 420].map(x => `<circle cx="${x}" cy="${200}" r="4" class="base"/>`).join('') + text(470, 204, 'ACh in cleft', 'ss', 'start'));
  s += g({ 'data-s': '4' }, [250, 310, 370, 430].map(x => `<rect x="${x - 8}" y="230" width="16" height="16" rx="3" class="art" fill-opacity=".5"/>`).join('') + text(470, 266, 'nicotinic AChR', 'ss', 'start'));
  s += g({ 'data-s': '5' }, `<circle cx="200" cy="214" r="9" class="acid" fill-opacity=".5"/>` + text(186, 218, 'AChE', 'ss acid', 'end'));
  s += g({ 'data-ov': 'mg' }, xm(310, 238, 9) + xm(430, 238, 9));
  s += sumBox('mg', 352, 'Myasthenia gravis: antibodies against AChR (or MuSK)', 'fatigable ptosis, diplopia, bulbar and limb weakness; worse with repetition');
  s += g({ 'data-ov': 'lems' }, xm(170, 160, 10));
  s += sumBox('lems', 352, 'Lambert–Eaton: antibodies against presynaptic VGCC', 'proximal weakness, autonomic symptoms, hyporeflexia; improves with exercise; SCLC');
  s += g({ 'data-ov': 'botox' }, xm(365, 126, 10));
  s += sumBox('botox', 352, 'Botulism: toxin cleaves SNARE proteins → no ACh release', 'descending paralysis, cranial nerves first, dilated pupils; antitoxin');
  s += g({ 'data-ov': 'orgp' }, xm(200, 214, 9));
  s += sumBox('orgp', 352, 'Organophosphate poisoning: AChE inhibited → ACh excess', 'muscarinic (secretions, bradycardia, miosis) + nicotinic (fasciculations, then weakness); atropine, pralidoxime');
  s += g({ 'data-ov': 'neo' }, `<circle cx="200" cy="214" r="16" class="ovfill"/>`);
  s += sumBox('neo', 352, 'Pyridostigmine / neostigmine: therapeutic AChE inhibition', 'more ACh available at the endplate: symptomatic MG treatment');
  return pfig({
    id: 'pf-nmj', prefix: P, title: 'The neuromuscular junction', tag: 'Stepwise · disease and toxin overlays', w: 640, h: 412,
    label: 'Neuromuscular junction transmission', desc: 'A motor nerve terminal admits calcium through voltage-gated channels, releases acetylcholine vesicles by SNARE-mediated fusion into the cleft, acetylcholine binds nicotinic receptors on the muscle endplate and is broken down by acetylcholinesterase, with overlays for myasthenia gravis, Lambert–Eaton syndrome, botulism, organophosphate poisoning and cholinesterase inhibitor therapy.',
    svg: s,
    steps: [
      ['Calcium entry', 'The action potential opens P/Q-type voltage-gated calcium channels in the terminal.'],
      ['Vesicle release', 'Calcium triggers SNARE-mediated fusion of acetylcholine vesicles.'],
      ['Cleft', 'ACh diffuses across the synaptic cleft.'],
      ['Receptors', 'Nicotinic AChRs on the endplate depolarize the muscle; a safety factor means more ACh and receptors than needed.'],
      ['Breakdown', 'Acetylcholinesterase rapidly terminates the signal.']
    ],
    overlays: [
      ['mg', 'Myasthenia gravis', 'Fewer functional receptors erode the safety factor; repetitive use depletes ACh release, so weakness fatigues. Thymoma association. Management: international consensus 2020 (Narayanaswami 2021).'],
      ['lems', 'LEMS', 'Repeated stimulation builds up calcium and transiently improves release (facilitation).'],
      ['botox', 'Botulism', 'Food-borne, wound or infant forms.'],
      ['orgp', 'Organophosphates', 'Insecticides and nerve agents.'],
      ['neo', 'Cholinesterase inhibitors', 'Overdose causes cholinergic weakness.']
    ],
    cap: '<b>Overview.</b> Each step of transmission is a disease or drug target. Step through, then overlay a disorder.'
  });
}

export const nmj = () => section({
  id: 'neuro-nmj', label: 'Section 4', title: 'Neuromuscular junction and its disorders',
  t30: [
    'Ca²⁺ entry (VGCC) → ACh release (SNARE) → nicotinic AChR → AChE breakdown.',
    'MG: postsynaptic, fatigable, ocular and bulbar; worse with repetition.',
    'LEMS: presynaptic, proximal weakness, autonomic, improves with exercise; SCLC.',
    'Botulism: descending paralysis with dilated pupils.',
    'Many drugs worsen MG: aminoglycosides, fluoroquinolones, macrolides, magnesium, β-blockers.'
  ],
  body: '<div class="grid2">' + card('Myasthenic crisis physiology', ul([
    'Respiratory failure from diaphragm and bulbar weakness; aspiration risk.',
    'Follow forced vital capacity and negative inspiratory force; SpO₂ falls late.',
    'Triggers: infection, surgery, drugs, pregnancy, tapering immunotherapy.',
    'Treatment physiology: remove or block antibodies (plasma exchange, IVIG), then immunotherapy.'
  ])) + card('Drugs that can worsen MG', ul([
    'Aminoglycosides, fluoroquinolones, macrolides, telithromycin.',
    'Magnesium (IV), β-blockers, some anesthetic agents and neuromuscular blockers.',
    'Immune checkpoint inhibitors can trigger MG.',
    'Check an MG drug list before prescribing.'
  ])) + '</div>',
  figs: [nmjFig()],
  wrong: [
    ['AChR density normal', 'Myasthenia gravis', 'AChR or MuSK antibodies', 'Fatigable ptosis, diplopia, dysphagia', 'Thymectomy in selected patients'],
    ['Presynaptic Ca²⁺ entry', 'LEMS', 'VGCC antibodies', 'Proximal weakness, dry mouth, areflexia', 'Screen for SCLC'],
    ['SNAREs intact', 'Botulism', 'Toxin cleaves SNARE proteins', 'Descending flaccid paralysis', 'Antitoxin, airway'],
    ['AChE active', 'Organophosphate poisoning', 'AChE inhibition', 'SLUDGE + fasciculations, weakness', 'Atropine, pralidoxime']
  ],
  boxes: {
    pearl: ['Ptosis that worsens on sustained upgaze and improves with ice pack: myasthenia gravis.'],
    pit: ['Following SpO₂ instead of vital capacity in myasthenic crisis: hypoxemia is a late sign.'],
    hy: ['New MG-like weakness after starting an immune checkpoint inhibitor: urgent neurology review (myositis and myocarditis can coexist).']
  },
  case: { title: 'Weakness after an antibiotic', stem: 'A 66-year-old with known myasthenia gravis started levofloxacin for pneumonia. Two days later she has dysphagia and dyspnea; FVC 1.1 L and falling.', qa: [
    ['Mechanism?', 'Fluoroquinolones impair neuromuscular transmission, tipping an eroded safety factor into crisis.'],
    ['What to monitor?', 'Vital capacity and negative inspiratory force; prepare for ventilatory support.']
  ] },
  quiz: { title: 'NMJ quiz', qs: [
    { stem: 'Strength that improves after brief exercise suggests:', opts: ['Myasthenia gravis', 'Lambert–Eaton syndrome', 'Botulism', 'ALS'], ans: 'b', exp: 'Presynaptic facilitation.' },
    { stem: 'Botulinum toxin acts by:', opts: ['Blocking AChR', 'Cleaving SNARE proteins', 'Inhibiting AChE', 'Blocking VGCC'], ans: 'b', exp: 'No vesicle release.' },
    { stem: 'Miosis, bronchorrhea, bradycardia and fasciculations after insecticide exposure:', opts: ['Botulism', 'Organophosphate poisoning', 'MG crisis', 'Tetanus'], ans: 'b', exp: 'AChE inhibition.' },
    { stem: 'Which antibiotic class can worsen MG?', opts: ['Penicillins', 'Fluoroquinolones', 'Cephalosporins only', 'Nitrofurantoin'], ans: 'b', exp: 'Also aminoglycosides and macrolides.' },
    { stem: 'In myasthenic crisis, the best bedside measure of respiratory reserve is:', opts: ['SpO₂', 'Forced vital capacity', 'Heart rate', 'Chest X-ray'], ans: 'b', exp: 'Declines before hypoxemia.' }
  ] },
  sources: [REF.narayanaswami, TEXTS.adams]
});

// ======================= 5. Herniation =======================
function hernFig() {
  const P = 'fh', OVK = 'sub uncal central tonsil';
  let s = '';
  s += `<path d="M150 230 C140 110 230 30 340 30 C450 30 540 110 530 230 C524 300 480 350 420 360 L260 360 C200 350 156 300 150 230 Z" class="tis" fill-opacity=".45"/>`;
  s += `<path d="M340 30 L340 160" style="stroke:var(--c-tisln)" stroke-width="5"/>` + text(352, 100, 'falx', 'ss', 'start');
  s += `<path d="M190 300 C250 270 290 268 320 280 M360 280 C390 268 430 270 490 300" fill="none" style="stroke:var(--c-tisln)" stroke-width="5"/>` + text(470, 286, 'tentorium', 'ss', 'start');
  s += `<path d="M320 280 L320 440 M360 280 L360 440" style="stroke:var(--c-tisln)" stroke-width="2"/>` + text(372, 420, 'brainstem', 'ss', 'start');
  s += `<path d="M300 400 L380 400" style="stroke:var(--c-tisln)" stroke-width="5"/>` + text(392, 404, 'foramen magnum', 'ss', 'start');
  s += g({ 'data-s': '1' }, `<ellipse cx="230" cy="150" rx="50" ry="40" class="acid" fill-opacity=".25"/>` + text(230, 154, 'mass', 'sl acid'));
  s += g({ 'data-s': '2' }, arr(300, 140, 370, 150, P, 'acid') + text(380, 160, 'subfalcine (cingulate)', 'ss acid', 'start'));
  s += g({ 'data-s': '3' }, arr(270, 260, 310, 300, P, 'acid') + text(200, 330, 'uncal (medial temporal)', 'ss acid', 'end'));
  s += g({ 'data-s': '4' }, arr(340, 200, 340, 290, P, 'acid') + text(280, 236, 'central (downward)', 'ss acid', 'end'));
  s += g({ 'data-s': '5' }, arr(340, 360, 340, 420, P, 'acid') + text(288, 440, 'tonsillar', 'ss acid', 'end'));
  s += sumBox('sub', 380 + 70, 'Subfalcine: cingulate gyrus under the falx', 'can compress the ACA: contralateral leg weakness');
  s += g({ 'data-ov': 'sub' }, `<ellipse cx="350" cy="148" rx="30" ry="18" class="ovfill"/>`);
  s += sumBox('uncal', 450, 'Uncal: ipsilateral CN III palsy (blown pupil), PCA compression, contralateral weakness', 'Kernohan notch can cause false-localizing ipsilateral weakness');
  s += g({ 'data-ov': 'uncal' }, `<ellipse cx="300" cy="294" rx="24" ry="16" class="ovfill"/>`);
  s += sumBox('central', 450, 'Central: diencephalon and brainstem pushed down', 'decreasing consciousness, small then fixed pupils, abnormal posturing; Duret hemorrhages');
  s += g({ 'data-ov': 'central' }, `<rect x="318" y="240" width="44" height="70" rx="8" class="ovfill"/>`);
  s += sumBox('tonsil', 450, 'Tonsillar: cerebellar tonsils through the foramen magnum', 'medullary compression: respiratory arrest, hemodynamic collapse');
  s += g({ 'data-ov': 'tonsil' }, `<ellipse cx="340" cy="400" rx="36" ry="16" class="ovfill"/>`);
  return pfig({
    id: 'pf-hern', prefix: P, title: 'Herniation syndromes', tag: 'Stepwise · syndrome overlays', w: 640, h: 506,
    label: 'Coronal schematic of brain herniation', desc: 'A hemispheric mass pushes brain under the falx (subfalcine), over the tentorial edge (uncal), downward through the tentorial notch (central) and through the foramen magnum (tonsillar), with overlays describing each syndrome.',
    svg: s,
    steps: [
      ['A mass', 'Hematoma, tumor, edema or abscess raises pressure in one compartment.'],
      ['Subfalcine', 'The cingulate gyrus shifts under the falx.'],
      ['Uncal', 'The medial temporal lobe crosses the tentorial edge, compressing CN III and the midbrain.'],
      ['Central', 'Downward displacement through the tentorial notch stretches brainstem perforators.'],
      ['Tonsillar', 'Cerebellar tonsils herniate through the foramen magnum: medullary failure.']
    ],
    overlays: [
      ['sub', 'Subfalcine', 'Often the first sign on imaging (midline shift).'],
      ['uncal', 'Uncal', 'A dilated, unreactive pupil is a neurosurgical emergency.'],
      ['central', 'Central', 'Progression rostral to caudal.'],
      ['tonsil', 'Tonsillar', 'LP in a patient with a posterior fossa mass can precipitate it.']
    ],
    cap: '<b>Overview.</b> Brain shifts through the openings in the dural partitions. Step through, then overlay a syndrome.'
  });
}

export const hern = () => section({
  id: 'neuro-herniation', label: 'Section 5', title: 'Herniation syndromes',
  t30: [
    'Subfalcine → ACA compression; uncal → CN III (blown pupil), PCA; central → brainstem; tonsillar → medulla.',
    'A new dilated pupil with declining consciousness is a neurosurgical emergency.',
    'Bridge with osmotherapy, head up, brief hyperventilation; definitive: surgery or CSF diversion.',
    'Avoid LP before imaging when a mass or obstruction is possible.',
    'Cushing triad signals impending herniation.'
  ],
  body: card('Emergency physiology', ul([
    'Osmotherapy draws water from brain tissue with an intact barrier.',
    'Brief hyperventilation lowers cerebral blood volume while definitive treatment is arranged.',
    'Surgical decompression or evacuation removes the volume; EVD for hydrocephalus.',
    'Glucocorticoids reduce vasogenic edema around tumors, not cytotoxic edema after stroke or trauma.'
  ])),
  figs: [hernFig()],
  wrong: [
    ['Midline structures centered', 'Subfalcine herniation', 'Unilateral mass', 'Leg weakness, ACA infarction', 'Treat ICP'],
    ['CN III uncompressed', 'Uncal herniation', 'Temporal mass', 'Blown pupil, hemiparesis, coma', 'Emergency decompression'],
    ['Brainstem position normal', 'Central herniation', 'Diffuse swelling', 'Declining consciousness, posturing', 'Osmotherapy, surgery'],
    ['Tonsils above foramen magnum', 'Tonsillar herniation', 'Posterior fossa mass, LP', 'Apnea, collapse', 'Avoid LP; decompress']
  ],
  boxes: {
    pearl: ['Steroids help vasogenic (tumor) edema, not edema after trauma or stroke.'],
    pit: ['Attributing a dilated pupil to "drug effect" in a patient with an intracranial mass.'],
    hy: ['Check pupils and GCS every time a patient with an intracranial lesion becomes more drowsy.']
  },
  case: { title: 'A blown pupil after a fall', stem: 'An 80-year-old on apixaban fell 6 hours ago; now drowsy with a dilated right pupil and left-sided weakness. CT: large right subdural hematoma with midline shift.', qa: [
    ['Which herniation?', 'Right uncal herniation compressing CN III, with subfalcine shift.'],
    ['Immediate physiology-based steps?', 'Osmotherapy, head up, anticoagulation reversal and emergency evacuation.']
  ] },
  quiz: { title: 'Herniation quiz', qs: [
    { stem: 'Uncal herniation first compresses:', opts: ['CN VI', 'CN III', 'CN VII', 'CN XII'], ans: 'b', exp: 'Ipsilateral pupil dilation.' },
    { stem: 'Subfalcine herniation can infarct the territory of the:', opts: ['MCA', 'ACA', 'PCA', 'Basilar'], ans: 'b', exp: 'ACA runs along the falx.' },
    { stem: 'Tonsillar herniation causes death by:', opts: ['Seizures', 'Medullary compression', 'Hydrocephalus only', 'PCA infarction'], ans: 'b', exp: 'Respiratory and cardiovascular centers.' },
    { stem: 'Glucocorticoids reduce edema caused by:', opts: ['Traumatic brain injury', 'Ischemic stroke', 'Brain tumor (vasogenic)', 'Hepatic encephalopathy'], ans: 'c', exp: 'Vasogenic edema.' },
    { stem: 'Kernohan notch phenomenon produces:', opts: ['Contralateral pupil dilation', 'Ipsilateral hemiparesis', 'Bilateral deafness', 'Papilledema'], ans: 'b', exp: 'Compression of the opposite cerebral peduncle.' }
  ] },
  sources: [REF.carney, TEXTS.adams]
});

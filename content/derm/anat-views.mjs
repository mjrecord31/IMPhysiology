// Dermatology anatomy views: biopsy, excision and Mohs, grafts, abscess drainage, pressure injury stages, NPWT.
import { v, ef } from '../../build/author/anat.mjs';

const T = (access, imaging, follow) => ({ access, imaging, follow });
const L = (spec, page, id, label) => ({ spec, page, id, label });
const BAR = L('derm', 'physiology', 'derm-barrier', 'Skin structure and blistering');
const HEAL = L('derm', 'physiology', 'derm-wound', 'Wound healing');
const PRESS = L('derm', 'physiology', 'derm-pressure', 'Pressure injury physiology');
const SSTI = L('id', 'physiology', 'id-sepsis', 'Sepsis (ID)');

/** skin layers for a defect variant ('' = intact); drop = structures the procedure has removed or that would cross the wound */
function SKIN(sfx = '', drop = [], deep = false) {
  const t = [['epi' + sfx, 'rouxArea'], ['derm' + sfx, 'organ'], ['fat' + sfx, 'pancreas']];
  const d = deep ? [['fascia', 'wall'], ['mus' + sfx, 'collection'], ['bone', 'native']] : [];
  const a = [['fol', 'lead'], ['folBulb', 'lead'], ['sweat', 'flow'], ['plexSup', 'arterial'], ['plexDeep', 'arterial'], ['veinDeep', 'venous'], ['perf', 'arterial'], ['nerve', 'bile']].filter(l => !drop.includes(l[0]));
  return [...t, ...d, ...a];
}
function LABELS(sfx = '', drop = [], deep = false) {
  const t = [['Epidermis', 'epi' + sfx, 186, 104], ['Dermis', 'derm' + sfx, 176, 176], ['Subcutaneous fat', 'fat' + sfx, 186, 290]];
  const d = deep ? [['Deep fascia', 'fascia', 176, 333], ['Muscle', 'mus' + sfx, 186, 372], ['Bone (sacrum, heel)', 'bone', 210, 442]] : [];
  const a = [['Hair follicle', 'fol', 226, 156], ['Sweat gland', 'sweat', 470, 206], ['Superficial plexus', 'plexSup', 508, 132], ['Deep plexus', 'plexDeep', 512, 222], ['Subdermal vein', 'veinDeep', 520, 241], ['Perforating artery', 'perf', 300, 300, 'R'], ['Cutaneous nerve', 'nerve', 340, 166]].filter(l => !drop.includes(l[1]));
  return [...t, ...d, ...a];
}

export const categories = [{ id: 'reference', name: 'Reference' }, { id: 'biopsy', name: 'Biopsy' }, { id: 'surgery', name: 'Excision, Mohs and grafts' }, { id: 'infection', name: 'Infection' }, { id: 'wounds', name: 'Pressure injury and wound care' }];

const BIOPSY_TELL = 'Clinical question, site (photograph or body map), duration, prior treatment';
const ANTICOAG = 'Most skin biopsies and excisions are done without stopping anticoagulants or antiplatelets; ask the operator (larger flaps and grafts are individualized)';
const PI_TURN = 'Reposition regularly, offload heels and bony prominences, pressure-redistributing surface, manage moisture and nutrition';

export const views = [
  v({ id: 'normal-skin', name: 'Skin layers (cross-section)', category: 'reference', frame: 'skin', ref: 'normal-skin',
    desc: 'Cross-section of skin from the surface down: epidermis with rete ridges, dermis containing a hair follicle, a sweat gland, the superficial and deep vascular plexuses and a cutaneous nerve, subcutaneous fat with a perforating artery, deep fascia, muscle and the bone of a pressure point.',
    caption: 'The epidermis is avascular and fed by diffusion from the superficial (papillary) plexus. Hair follicles and sweat glands reach into the deep dermis or fat: their epithelium regrows the surface after partial-thickness wounds (split-skin donor sites, superficial burns). Depth decides everything in this explorer: which biopsy samples the disease, whether a wound heals on its own, and the stage of a pressure injury.',
    indication: 'Reference anatomy for biopsy, excision, grafting and wound staging.', layers: SKIN('', [], true), labels: LABELS('', [], true),
    table: T('—', 'Clinical photographs with a scale; dermoscopy for pigmented lesions', '—'),
    impl: { access: ['Choose the biopsy by the depth of the suspected disease (see the biopsy views)'], imaging: ['Ultrasound shows abscess cavities and foreign bodies; MRI for deep infection and osteomyelitis'], complications: [['Baseline anatomy', 'A']], redFlags: ['Pain out of proportion, rapid spread, crepitus or skin necrosis: necrotizing infection until proven otherwise'] },
    links: [BAR] }),

  v({ id: 'shave', name: 'Shave biopsy', category: 'biopsy', frame: 'skin', ref: 'normal-skin',
    desc: 'A blade held almost parallel to the skin removes a raised lesion with the epidermis and the upper dermis, leaving a shallow saucer that heals from the edges and the hair follicles.',
    caption: 'Samples the epidermis and papillary dermis: suited to raised lesions (seborrheic keratosis, basal or squamous cell carcinoma, warts). A deeper "saucerization" reaches the mid dermis. Not for suspected melanoma when it might transect the lesion, because depth (Breslow thickness) drives staging and margins. Heals by second intention in 1–3 weeks; no sutures.',
    indication: 'Raised epidermal lesions; superficial skin cancer.', layers: [...SKIN('Shave'), ['tumorSupGone', 'ghostOutline'], ['blade', 'device']],
    labels: [...LABELS('Shave'), ['Removed lesion', 'tumorSupGone', 286, 86], ['Blade', 'blade', 200, 74]],
    effects: [ef('c', 470, 330, 'tumorSupGone', 'Transected melanoma', 'Deep margin positive: thickness cannot be measured.'), ef('p', 200, 380, 'fol', 'Healing', 'Re-epithelializes from the edges and follicles.')],
    table: T(ANTICOAG, 'Dermatopathology; send with the clinical question', 'Wound care until healed; result review'),
    impl: { access: [ANTICOAG], imaging: ['A pigmented lesion suspicious for melanoma needs full-thickness sampling (excisional or deep saucerization)'],
      complications: [['Bleeding (pressure, aluminium chloride)', 'E'], ['Infection', 'E'], ['Hypopigmented scar', 'L'], ['Recurrence if incompletely removed', 'L']],
      redFlags: ['Report "transected at the deep margin" for a melanocytic lesion: needs re-excision for staging'], tell: [BIOPSY_TELL] },
    links: [BAR] }),
  v({ id: 'punch', name: 'Punch biopsy', category: 'biopsy', frame: 'skin', ref: 'normal-skin',
    desc: 'A circular punch (typically 3–4 mm) is rotated down through the epidermis and dermis into the subcutaneous fat, removing a cylinder of full-thickness skin; the hole is closed with a suture or left to heal.',
    caption: 'The workhorse for rashes and inflammatory disease: samples all layers of the dermis and the top of the fat. For blistering disease take one specimen from the edge of a fresh blister for histology and one from perilesional (intact) skin for direct immunofluorescence. Panniculitis and vasculitis of medium vessels need a deep sample (deep incisional rather than a small punch).',
    indication: 'Inflammatory rashes, blistering disease, tumors needing full-thickness diagnosis.', layers: [...SKIN('Punch', ['plexSup', 'plexDeep', 'veinDeep']), ['punchTool', 'device'], ['punchSuture', 'device']],
    labels: [...LABELS('Punch', ['plexSup', 'plexDeep', 'veinDeep']), ['Punch instrument', 'punchTool', 403, 40], ['Suture', 'punchSuture', 403, 90]],
    effects: [ef('p', 520, 330, 'fatPunch', 'Depth', 'Reaches the fat: dermal and upper subcutaneous disease.'), ef('c', 160, 400, 'punchSuture', 'Wrong sample', 'Blister roof only or old lesion: non-diagnostic.')],
    table: T(ANTICOAG, 'Histology in formalin; DIF in transport medium (not formalin)', 'Suture removal about 1–2 weeks (site dependent)'),
    impl: { access: [ANTICOAG, 'Direct immunofluorescence specimens go in Michel transport medium or saline, never formalin'], imaging: ['Sample the most representative, untreated, recent lesion'],
      complications: [['Bleeding', 'E'], ['Infection', 'E'], ['Scar', 'L']],
      redFlags: ['Suspected SJS/TEN: urgent biopsy (frozen section can confirm full-thickness necrosis quickly)'], tell: [BIOPSY_TELL, 'Drug list and timing for suspected drug eruptions'] },
    links: [BAR, L('derm', 'physiology', 'derm-drug', 'Drug eruptions')] }),

  v({ id: 'excision', name: 'Elliptical excision (planned margin)', category: 'surgery', frame: 'skin', ref: 'normal-skin',
    desc: 'A pigmented tumor extends from the epidermis into the dermis; a dashed line marks the planned elliptical excision with a clinical margin of normal skin on each side, carried down to the subcutaneous fat.',
    caption: 'An ellipse about three times as long as it is wide lets the wound close in a straight line without "dog-ears", oriented along skin tension lines. Excisional biopsy of a suspected melanoma uses narrow (1–3 mm) margins to get the full Breslow thickness; the definitive wide local excision margin is then set by thickness. Sentinel lymph node biopsy is discussed for intermediate-thickness melanoma and selected thinner high-risk tumors (ASCO/SSO 2018).',
    indication: 'Melanoma and other skin cancers; excisional biopsy of pigmented lesions.', layers: [...SKIN(''), ['tumorMel', 'mass'], ['exMargin', 'cut'], ['exMarks', 'staple']],
    labels: [...LABELS(''), ['Tumor (pigmented)', 'tumorMel', 340, 120], ['Excision to fat', 'exMargin', 400, 200], ['Clinical margin', 'exMarks', 400, 90]],
    effects: [ef('p', 520, 330, 'tumorMel', 'Breslow thickness', 'Depth from the granular layer to the deepest tumor cell: drives stage, margin and SLNB.'), ef('c', 160, 400, 'exMargin', 'Positive margin', 'Re-excision; wound dehiscence or infection.')],
    table: T(ANTICOAG, 'Pathology: thickness, ulceration, mitoses, margins', 'Wide local excision, SLNB discussion and skin surveillance per stage'),
    impl: { access: [ANTICOAG], imaging: ['Staging imaging depends on melanoma stage (oncology)'],
      complications: [['Bleeding, hematoma', 'E'], ['Wound infection, dehiscence', 'E'], ['Hypertrophic scar', 'L'], ['Local recurrence', 'L']],
      redFlags: ['A changing, bleeding or new pigmented lesion in an adult: refer for excision rather than shave'], tell: ['Pathology report, margins, planned SLNB'] },
    links: [HEAL] }),
  v({ id: 'mohs', name: 'Mohs micrographic surgery', category: 'surgery', frame: 'skin', ref: 'normal-skin',
    desc: 'A basal cell carcinoma with irregular roots spreading in the dermis; a shallow beveled saucer marks the first Mohs layer, and a second, smaller dashed layer is taken only where a root extends beyond the first margin.',
    caption: 'Each layer is cut with a bevel, mapped, and processed as horizontal frozen sections so the entire deep and peripheral margin is examined (not a sample of it). Further layers are taken only where tumor remains, sparing normal tissue on the face, ears, hands and genitals. Used for high-risk or recurrent basal and squamous cell carcinomas in anatomically sensitive sites (AAD 2012 appropriate use criteria). The defect is then repaired by primary closure, a flap or a graft.',
    indication: 'High-risk, recurrent or ill-defined basal and squamous cell carcinoma, especially on the face.', layers: [...SKIN('Mohs', ['plexSup', 'nerve']), ['tumorBcc', 'mass'], ['mohs1', 'cut'], ['mohs2', 'cut']],
    labels: [...LABELS('Mohs', ['plexSup', 'nerve']), ['Tumor roots (BCC)', 'tumorBcc', 350, 150], ['Stage 1 layer', 'mohs1', 300, 160], ['Stage 2 (mapped)', 'mohs2', 404, 196]],
    effects: [ef('p', 520, 330, 'mohs1', '100% margin', 'Horizontal frozen sections examine the whole margin.'), ef('c', 160, 400, 'mohs2', 'Residual root', 'Mapped to its exact position and re-excised.')],
    table: T(ANTICOAG, 'Frozen-section margins read the same day', 'Repair (closure, flap or graft); skin cancer surveillance'),
    impl: { access: [ANTICOAG, 'Done under local anesthesia in stages over a day'], imaging: ['Imaging only for suspected deep invasion (bone, orbit, perineural spread)'],
      complications: [['Bleeding, hematoma', 'E'], ['Infection', 'E'], ['Flap or graft necrosis', 'E'], ['Nerve injury (temporal branch of facial nerve)', 'E'], ['Scar, contour change', 'L']],
      redFlags: ['Expanding painful swelling under a facial flap: hematoma threatening the flap'], tell: ['Site, tumor type, repair type'] },
    links: [HEAL] }),
  v({ id: 'stsg', name: 'Split-thickness skin graft', category: 'surgery', frame: 'skin', ref: 'normal-skin',
    desc: 'On the left a donor site where a dermatome has shaved off the epidermis and the upper dermis, leaving follicle bases in the remaining dermis; on the right a full-thickness wound down to fat covered by a thin meshed graft.',
    caption: 'The graft carries epidermis and part of the dermis. It survives the first days by imbibition of plasma from the bed, then capillaries grow in (inosculation): anything that separates graft from bed (hematoma, seroma, shear, infection) kills it. Meshing lets fluid escape and covers a larger area. The donor site heals in about 2 weeks from adnexal epithelium left in the dermis, like a superficial partial-thickness burn. Thin grafts take well but contract more.',
    indication: 'Large wounds, burns, wounds after excision that cannot be closed.', layers: [...SKIN('Graft', ['fol', 'plexSup', 'plexDeep', 'sweat']), ['folDeep', 'lead'], ['folDeep2', 'lead'], ['stsg', 'graft']],
    labels: [...LABELS('Graft', ['fol', 'plexSup', 'plexDeep', 'sweat']), ['Donor site', 'dermGraft', 230, 150], ['Follicle bases', 'folDeep2', 268, 190], ['Meshed graft', 'stsg', 440, 224]],
    effects: [ef('p', 520, 330, 'folDeep2', 'Donor healing', 'Epithelium migrates from follicles and sweat ducts.'), ef('c', 160, 400, 'stsg', 'Graft loss', 'Hematoma, seroma, shear or infection under the graft.')],
    table: T('Immobilize the grafted area; protect from shear', 'Inspect on dressing change (usually around day 5, per surgeon)', 'Moisturize; sun protection; contracture watch'),
    impl: { access: ['Do not disturb the graft dressing unless the surgical team asks; avoid pressure and shear on the graft'], imaging: ['Graft take is assessed clinically'],
      complications: [['Graft loss (hematoma, seroma, infection, shear)', 'E'], ['Donor-site pain, infection', 'E'], ['Contracture', 'L'], ['Pigment change', 'L']],
      redFlags: ['Fluid or purulence under the graft: tell the surgical team the same day'], tell: ['Graft and donor site, dressing plan'] },
    links: [HEAL, L('derm', 'physiology', 'derm-burns', 'Burns and skin failure')] }),
  v({ id: 'ftsg', name: 'Full-thickness skin graft', category: 'surgery', frame: 'skin', ref: 'normal-skin',
    desc: 'A full-thickness defect down to fat is filled by a graft of epidermis and the whole dermis, held down by a tie-over bolster dressing.',
    caption: 'Carries the whole dermis, so it contracts little and matches color and texture better: used on the face after Mohs surgery (donor sites in front of or behind the ear, supraclavicular skin). Needs a well-vascularized bed; it takes less reliably than a split graft. The donor site is closed directly. A bolster keeps the graft pressed to the bed for about a week.',
    indication: 'Facial defects after skin cancer surgery; small defects needing good cosmetic match.', layers: [...SKIN('Full', ['plexSup', 'plexDeep', 'nerve', 'sweat']), ['ftsg', 'graft'], ['bolster', 'device'], ['tieOver', 'device']],
    labels: [...LABELS('Full', ['plexSup', 'plexDeep', 'nerve', 'sweat']), ['Full-thickness graft', 'ftsg', 400, 170], ['Bolster dressing', 'bolster', 400, 72], ['Tie-over sutures', 'tieOver', 486, 108]],
    effects: [ef('c', 520, 330, 'ftsg', 'Partial necrosis', 'Smoking and poor bed vascularity increase the risk.'), ef('p', 160, 400, 'ftsg', 'Little contraction', 'Whole dermis carried with the graft.')],
    table: T('Bolster stays on until the surgical review', 'Clinical review of graft color at bolster removal', 'Scar care'),
    impl: { access: ['Leave the bolster dressing in place; keep dry as instructed'], imaging: ['Dusky or black graft at review: partial loss, often heals from below'],
      complications: [['Graft necrosis', 'E'], ['Hematoma', 'E'], ['Infection', 'E'], ['Contour mismatch', 'L']],
      redFlags: ['Increasing pain, swelling or discharge under the bolster'], tell: ['Smoking status, anticoagulants'] },
    links: [HEAL] }),

  v({ id: 'abscess', name: 'Abscess: incision and drainage', category: 'infection', frame: 'skin', ref: 'normal-skin',
    desc: 'A pus-filled cavity in the deep dermis and subcutaneous fat surrounded by a zone of cellulitis; an incision over the point of fluctuance lets pus drain out along the track.',
    caption: 'Incision and drainage is the primary treatment of a skin abscess. Antibiotics are added for systemic signs (SIRS), extensive surrounding cellulitis, immunosuppression or failed drainage, and should cover MRSA where it is common (IDSA 2014). Ultrasound distinguishes an abscess from cellulitis alone. Loculations are broken up; packing is optional for small abscesses.',
    indication: 'Fluctuant skin abscess (often S. aureus, including MRSA).', layers: [...SKIN(''), ['cellulitis', 'arterial'], ['abscess', 'gb'], ['incision', 'staple'], ['drainPath', 'flow']],
    labels: [...LABELS('', ['nerve']), ['Abscess cavity (pus)', 'abscess', 300, 214], ['Surrounding cellulitis', 'cellulitis', 420, 150], ['Incision', 'incision', 340, 96], ['Drainage', 'drainPath', 344, 70]],
    effects: [ef('c', 520, 330, 'cellulitis', 'Spreading infection', 'Fever, tachycardia, lymphangitis: add antibiotics.'), ef('c', 160, 400, 'abscess', 'Recurrence', 'Recurrent abscesses: decolonization, look for hidradenitis or a foreign body.')],
    table: T('Local anesthesia; drain fully and break loculations', 'Ultrasound if unsure whether pus is present; culture the pus', 'Wound check 48 h; review culture'),
    impl: { access: ['Culture purulent material (guides therapy if antibiotics are needed)'], imaging: ['Point-of-care ultrasound: anechoic or mixed cavity with posterior enhancement'],
      complications: [['Incomplete drainage, recurrence', 'E'], ['Spreading cellulitis', 'E'], ['Bacteremia (endocarditis risk in people who inject drugs)', 'E']],
      redFlags: ['Pain out of proportion, crepitus, bullae or skin necrosis: necrotizing soft tissue infection, urgent surgery'], tell: ['Size, systemic signs, immune status, culture result'] },
    links: [SSTI] }),

  v({ id: 'pi-1', name: 'Pressure injury stage 1', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'Intact skin compressed between a support surface and bone, with a zone of non-blanchable redness in the epidermis and dermis.',
    caption: 'Intact skin with non-blanchable erythema (NPIAP 2016). In darker skin, redness may be absent: look for color change, warmth, firmness or pain compared with surrounding skin. Purple or maroon discoloration is not stage 1: it suggests deep tissue injury. The lesion is reversible if pressure is relieved.',
    indication: 'Immobile patients over bony prominences (sacrum, heels, ischium, occiput).', layers: [['surface', 'device'], ...SKIN('', [], true), ['erythema', 'arterial']],
    labels: [...LABELS('', [], true), ['Support surface', 'surface', 470, 78], ['Fixed redness', 'erythema', 400, 110]],
    effects: [ef('p', 520, 330, 'erythema', 'Blanch test', 'Press with a finger or clear disk: redness that persists is stage 1.'), ef('c', 160, 400, 'bone', 'Pressure over bone', 'Highest pressure where tissue is compressed against bone.')],
    table: T(PI_TURN, 'Daily skin inspection of risk sites', 'Risk assessment (e.g. Braden scale) on admission and regularly'),
    impl: { access: [PI_TURN], imaging: ['—'], complications: [['Progression to deeper stages', 'E']], redFlags: ['Persistent redness that is purple or boggy: deep tissue injury'], tell: ['Site, size, risk factors, support surface'] },
    links: [PRESS] }),
  v({ id: 'pi-2', name: 'Pressure injury stage 2', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'A shallow wound where the epidermis has been lost over a pressure point, exposing pink, moist dermis.',
    caption: 'Partial-thickness loss with exposed dermis: a pink or red moist bed, or an intact or ruptured serum-filled blister. Fat is not visible, and there is no slough, eschar or granulation tissue. Moisture-associated skin damage (incontinence dermatitis, intertrigo), skin tears and burns are not pressure injuries and are treated differently.',
    indication: 'Pressure with shear and moisture.', layers: [['surface', 'device'], ...SKIN('Pi2', ['plexSup'], true)],
    labels: [...LABELS('Pi2', ['plexSup'], true), ['Support surface', 'surface', 470, 78], ['Exposed dermis', 'dermPi2', 340, 126]],
    effects: [ef('p', 520, 330, 'dermPi2', 'Heals by re-epithelialization', 'From the wound edges and adnexa if pressure is removed.'), ef('c', 160, 400, 'epiPi2', 'Moisture damage', 'Incontinence dermatitis looks similar but is diffuse and not over bone.')],
    table: T(PI_TURN, 'Measure and photograph; document stage', 'Moist wound healing; reassess weekly'),
    impl: { access: [PI_TURN], imaging: ['—'], complications: [['Infection', 'E'], ['Progression', 'E']], redFlags: ['Deepening wound despite offloading: check support surface, nutrition and incontinence care'], tell: ['Stage, size, exudate, pain'] },
    links: [PRESS] }),
  v({ id: 'pi-3', name: 'Pressure injury stage 3', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'A crater through the epidermis and dermis into subcutaneous fat, with slough at the base; fascia, muscle and bone are not exposed.',
    caption: 'Full-thickness skin loss: fat is visible, and granulation tissue, rolled wound edges (epibole), slough or eschar may be present, but fascia, muscle, tendon, cartilage and bone are not. Depth varies with the site: shallow over the bridge of the nose or ear, deep over the buttock. If slough or eschar hides the base, it is "unstageable" until debrided.',
    indication: 'Sustained pressure and shear over a bony prominence.', layers: [['surface', 'device'], ...SKIN('Pi3', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true), ['slough', 'mass']],
    labels: [...LABELS('Pi3', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true), ['Support surface', 'surface', 470, 78], ['Slough at the base', 'slough', 340, 278], ['Exposed fat', 'fatPi3', 280, 260]],
    effects: [ef('c', 520, 330, 'slough', 'Infection', 'Odor, spreading redness, increasing pain: wound infection or cellulitis.'), ef('p', 160, 400, 'fatPi3', 'Heals by granulation', 'Slow: contraction and scar, not regeneration.')],
    table: T(PI_TURN + '; debridement of slough', 'Probe depth and undermining; photograph', 'Wound care team; nutrition review'),
    impl: { access: [PI_TURN, 'Debridement by a wound or surgical team; avoid debriding stable dry heel eschar'], imaging: ['Imaging only if osteomyelitis or abscess is suspected'],
      complications: [['Wound infection, cellulitis', 'E'], ['Progression to stage 4', 'E'], ['Chronic non-healing wound', 'L']],
      redFlags: ['Fever, spreading erythema or a new foul odor'], tell: ['Stage, size and depth, undermining, exudate, offloading plan'] },
    links: [PRESS, HEAL] }),
  v({ id: 'pi-4', name: 'Pressure injury stage 4', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'A deep crater through skin, fat, fascia and muscle down to exposed bone over a pressure point.',
    caption: 'Full-thickness skin and tissue loss with exposed or directly palpable fascia, muscle, tendon, ligament, cartilage or bone. Undermining and tunneling are common. Bone that can be probed raises the likelihood of osteomyelitis, which is confirmed with imaging (MRI) and bone biopsy. Healing takes months; some need flap reconstruction once infection, nutrition and pressure are controlled.',
    indication: 'Prolonged immobility (spinal cord injury, advanced illness, critical care).', layers: [['surface', 'device'], ...SKIN('Pi4', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true)],
    labels: [...LABELS('Pi4', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true), ['Support surface', 'surface', 470, 78], ['Exposed bone', 'bone', 340, 410]],
    effects: [ef('c', 520, 330, 'bone', 'Osteomyelitis', 'Probe-to-bone, MRI, bone biopsy for culture.'), ef('c', 160, 400, 'musPi4', 'Sepsis', 'Deep infection, bacteremia, abscess.')],
    table: T(PI_TURN + '; surgical review', 'MRI for osteomyelitis; bone biopsy for culture', 'Flap reconstruction in selected patients'),
    impl: { access: [PI_TURN, 'Surgical and wound team review; consider goals of care in advanced illness'], imaging: ['MRI is the most useful imaging for osteomyelitis under a pressure injury'],
      complications: [['Osteomyelitis', 'A'], ['Sepsis, bacteremia', 'A'], ['Fistula or tracking', 'L'], ['Marjolin (squamous cell) carcinoma in chronic wounds', 'L']],
      redFlags: ['Bone at the base or a probe that reaches bone: evaluate for osteomyelitis'], tell: ['Exposed structures, probe-to-bone, imaging, nutrition'] },
    links: [PRESS] }),
  v({ id: 'pi-dti', name: 'Deep tissue pressure injury', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'Intact skin with a maroon patch over a pressure point and a cone of damaged muscle and fat widening toward the bone beneath.',
    caption: 'Persistent non-blanchable deep red, maroon or purple discoloration, or a blood-filled blister, from intense or prolonged pressure and shear at the bone–muscle interface (NPIAP 2016). Muscle tolerates ischemia less well than skin, so damage starts deep and spreads outward in a cone: the visible area underestimates the injury. It may resolve or open within days into a stage 3 or 4 wound.',
    indication: 'Long surgery, a fall with a long lie, immobility in critical illness.', layers: [['surface', 'device'], ...SKIN('', [], true), ['dtiDeep', 'mass'], ['dtiSkin', 'mass']],
    labels: [...LABELS('', [], true), ['Support surface', 'surface', 470, 78], ['Maroon intact skin', 'dtiSkin', 340, 104], ['Deep injury at bone', 'dtiDeep', 340, 380]],
    effects: [ef('c', 520, 330, 'dtiDeep', 'Evolves', 'Can open into a deep wound within days.'), ef('p', 160, 400, 'dtiSkin', 'Iceberg', 'Surface shows only the tip of the injury.')],
    table: T(PI_TURN + '; offload completely', 'Serial inspection; photograph', 'Expect evolution; stage when the base is visible'),
    impl: { access: [PI_TURN], imaging: ['—'], complications: [['Evolution to full-thickness wound', 'E'], ['Infection', 'E']], redFlags: ['Maroon skin after a long lie: check CK and renal function (rhabdomyolysis)'], tell: ['Time on the floor or theatre, site, evolution'] },
    links: [PRESS] }),
  v({ id: 'npwt', name: 'Negative-pressure wound therapy', category: 'wounds', frame: 'skin', ref: 'normal-skin',
    desc: 'A deep wound cavity filled with open-cell foam, sealed under an adhesive drape, with tubing from the foam to a suction pump.',
    caption: 'Sub-atmospheric pressure removes exudate, reduces edema, draws wound edges together and stimulates granulation. Used for deep pressure injuries, surgical and traumatic wounds and to prepare a bed for grafting (also over grafts as a bolster). Not over untreated osteomyelitis, malignancy in the wound, necrotic tissue with eschar or exposed vessels and organs.',
    indication: 'Deep, exudative wounds; bed preparation for grafts or flaps.', layers: [...SKIN('Pi3', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true), ['foam', 'device'], ['drape', 'lead'], ['npwtTube', 'device']],
    labels: [...LABELS('Pi3', ['plexSup', 'plexDeep', 'veinDeep', 'perf', 'nerve'], true), ['Foam in cavity', 'foam', 340, 200], ['Adhesive drape', 'drape', 430, 92], ['Tubing to pump', 'npwtTube', 500, 42]],
    effects: [ef('c', 520, 330, 'foam', 'Bleeding', 'Fresh blood in the tubing or canister: stop and call (higher risk on anticoagulants).'), ef('c', 160, 400, 'drape', 'Loss of seal', 'Alarm; the foam must not stay in place without suction for long.')],
    table: T('Stop if active bleeding; check anticoagulation', 'Dressing change usually every 2–3 days (per wound team)', 'Track exudate volume and wound size'),
    impl: { access: ['Bright red blood in the canister or tubing: stop therapy, apply pressure, call the team'], imaging: ['Count foam pieces at each change (retained foam causes infection)'],
      complications: [['Bleeding', 'A'], ['Infection, retained foam', 'A'], ['Periwound maceration', 'A'], ['Pain at dressing changes', 'A']],
      redFlags: ['Blood in the canister, especially on anticoagulants or over a vascular graft'], tell: ['Pressure setting, change schedule, foam count'] },
    links: [HEAL] })
];

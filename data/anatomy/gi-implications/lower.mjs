import { E, L, A, c, ROUX_HERNIA_RF, LEAK_RF } from './_shared.mjs';

const HIGH_OUTPUT = c('High stoma output with dehydration, acute kidney injury, low sodium and low magnesium', A);
const HIGH_OUTPUT_RF = 'Stoma output above about 1.5–2 L/day, or signs of dehydration: oral rehydration solution rather than water or hypotonic drinks, check creatinine, Na⁺, K⁺ and Mg²⁺, and slow transit (loperamide before meals)';
const ILEO_MEDS = 'Enteric-coated and extended-release tablets may pass unabsorbed through an ileostomy; prefer immediate-release or liquid forms';
const SBO = c('Adhesive small-bowel obstruction', L);
const TUBE_DISLODGE = 'Tube out before the tract has matured (roughly the first 4 weeks; longer with poor healing or steroids): do not reinsert blindly; keep NPO, cover the site, and contact the team that placed it (risk of peritonitis)';
const TUBE_MATURE = 'A mature tract closes within hours: if a mature tube falls out, place a replacement or a Foley catheter of similar size into the tract to keep it open, then confirm position before use';
const TUBE_CLOG = c('Clogging: flush with water before and after each medication and feed; liquid formulations where possible', A);

export default {
  // ---------------- colorectal ----------------
  ipaa: {
    access: ['Pouchoscopy with a flexible endoscope through the anus; no colon or rectum remains except the anal transition zone or short cuff', 'Avoid rectal thermometers and enemas without discussing with the team early after surgery'],
    imaging: ['Pelvic MRI for fistula, abscess or sinus; contrast pouchogram for leaks before ileostomy closure'],
    complications: [c('Leak at the pouch-anal anastomosis or the tip of the J (pelvic sepsis)', E), c('Pouchitis: frequency, urgency, cramping', L), c('Cuffitis and dysplasia in the retained cuff', L), c('Crohn\'s disease of the pouch', L), c('Stricture at the pouch inlet or outlet', L), SBO, c('Reduced female fecundity and sexual dysfunction after pelvic dissection', L)],
    redFlags: ['Fever, pelvic or perineal pain, or purulent anal discharge: pelvic sepsis; CT or MRI and surgical review', 'Pouchitis that does not respond to antibiotics: pouchoscopy with biopsy, and look for Crohn\'s, CMV or C. difficile'],
    tellConsultant: ['Indication (UC or FAP), date of ileostomy closure', 'Avoid NSAIDs where possible (pouchitis and ulceration)']
  },
  icr: {
    access: ['Colonoscopy reaches the ileocolic anastomosis and neo-terminal ileum', 'Ileocolonoscopy about 6–12 months after surgery to grade recurrence (Rutgeerts score) and guide therapy'],
    imaging: ['MR or CT enterography: wall thickening at the neo-terminal ileum suggests recurrence; staple line at the anastomosis'],
    complications: [c('Anastomotic leak or abscess', E), c('Endoscopic Crohn\'s recurrence at the anastomosis, often before symptoms', L), c('Bile-acid diarrhea and B12 deficiency (terminal ileum loss)', L), c('Calcium oxalate kidney stones and gallstones', L), SBO],
    redFlags: ['Fever and right lower quadrant pain in the first weeks: abscess or leak; CT', 'New obstructive symptoms: recurrent stricture at the anastomosis'],
    tellConsultant: ['Length of ileum resected; plan for postoperative Crohn\'s prophylaxis']
  },
  strictureplasty: {
    access: ['Enteroscopy or capsule (with patency capsule first) for strictureplasty sites beyond colonoscope reach'],
    imaging: ['MR enterography: strictureplasty sites can look thickened and are not necessarily active disease'],
    complications: [c('Bleeding from the suture line', E), c('Leak or abscess', E), c('Restricture at the site', L), c('Rare small-bowel adenocarcinoma at a long-standing site', L)],
    redFlags: ['GI bleeding in the first days after strictureplasty: usually from the suture line, often self-limited; surgical team aware'],
    tellConsultant: ['Number and type of strictureplasties and remaining small-bowel length']
  },
  ostomy: {
    access: ['Endoscopy through the stoma is possible (ileoscopy or colonoscopy via stoma); never force a scope or catheter', 'Loop ileostomy: the distal (non-functioning) limb leads to the rest of the bowel and can be studied with a contrast enema', ILEO_MEDS],
    imaging: ['CT: a parastomal hernia or obstruction at the fascial level appears as dilated bowel up to the stoma'],
    complications: [c('Stoma ischemia: dark or black mucosa', E), c('Retraction, mucocutaneous separation', E), HIGH_OUTPUT, c('Peristomal skin injury', A), c('Parastomal hernia and prolapse', L), c('Kock pouch: nipple-valve slippage with difficulty intubating', L)],
    redFlags: ['Dusky or black stoma, or no output with pain and distension: urgent surgical review', HIGH_OUTPUT_RF],
    tellConsultant: ['Stoma type (end vs loop, ileostomy vs colostomy) and daily output; involve the stoma nurse early']
  },
  hartmann: {
    access: ['Colonoscopy through the colostomy for the proximal colon; flexible sigmoidoscopy through the anus for the rectal stump'],
    imaging: ['The rectal stump is a blind pouch on CT; fluid around it early may be a stump leak'],
    complications: [c('Rectal stump leak and pelvic abscess', E), c('Stoma complications', A), c('Diversion proctitis: mucus or blood per rectum', L), c('Parastomal hernia', L)],
    redFlags: ['Fever and pelvic pain after Hartmann\'s: stump leak or abscess; CT'],
    tellConsultant: ['Mucus discharge from the anus is expected; plan for reversal (needs endoscopic assessment of the stump first)']
  },
  tacira: {
    access: ['Flexible proctoscopy or sigmoidoscopy reaches the rectum and anastomosis'],
    imaging: ['No colon on CT; ileum joined to the upper rectum'],
    complications: [c('Anastomotic leak', E), c('Frequent loose stools', L), c('Proctitis or recurrent disease in the retained rectum', L), c('Rectal cancer risk in the retained rectum (UC or polyposis)', L), SBO],
    redFlags: ['Rectal bleeding or a change in stool pattern: endoscopy of the rectum'],
    tellConsultant: ['Regular endoscopic surveillance of the retained rectum is required']
  },
  lar: {
    access: ['Flexible sigmoidoscopy reaches the low anastomosis; contrast enema checks it before ileostomy closure', ILEO_MEDS],
    imaging: ['Presacral fluid or gas after the first week suggests anastomotic leak'],
    complications: [c('Anastomotic leak, usually in the first 1–2 weeks and sometimes after discharge', E), HIGH_OUTPUT, c('Low anterior resection syndrome: frequency, urgency, clustering, incontinence', L), c('Anastomotic stricture', L), c('Urinary and sexual dysfunction (pelvic nerve injury)', L)],
    redFlags: [LEAK_RF, HIGH_OUTPUT_RF],
    tellConsultant: ['Date of planned ileostomy closure and oncologic follow-up plan']
  },
  konos: {
    access: ['Colonoscopy reaches the wide anastomosis (ileocolic Kono-S)'],
    imaging: ['A wide side-to-side anastomosis; normal postoperative wall thickening early'],
    complications: [c('Anastomotic leak', E), c('Endoscopic recurrence (lower rates reported, but still possible)', L)],
    redFlags: ['Fever and abdominal pain in the first weeks: leak or abscess; CT'],
    tellConsultant: ['Same postoperative Crohn\'s monitoring as any ileocolic resection']
  },
  sbs: {
    access: ['Most patients have a central venous catheter for parenteral nutrition: treat fever as a line infection until proven otherwise'],
    imaging: ['Dilated remaining bowel is common (adaptation, or lengthening procedures); kidney and gallbladder stones are frequent findings'],
    complications: [c('Dehydration and electrolyte loss (Na⁺, K⁺, Mg²⁺)', A), c('Catheter-related bloodstream infection and venous thrombosis', A), c('Intestinal failure-associated liver disease', L), c('Calcium oxalate kidney stones (colon in continuity) and gallstones', L), c('D-lactic acidosis with confusion (colon in continuity, high carbohydrate load)', A)],
    redFlags: ['Fever or rigors in a patient on home PN: blood cultures from the line and peripherally, and empiric antibiotics', 'Confusion with a high anion gap and normal lactate: consider D-lactic acidosis'],
    tellConsultant: ['Remaining small-bowel length, whether the colon and ileocecal valve are present, PN prescription and intestinal rehabilitation team']
  },

  // ---------------- feeding ----------------
  ng: {
    access: ['Confirm the tip below the diaphragm in the stomach on X-ray before the first feed or medication; pH testing and auscultation alone are not reliable', 'Do not place blindly after recent upper-GI surgery, with a known Zenker diverticulum, or with severe facial or skull-base trauma'],
    imaging: ['CXR: the tube should follow the esophagus in the midline, bisect the carina, cross the diaphragm and end in the stomach; a tube that follows a bronchus is in the airway'],
    complications: [c('Placement into the airway or pleura', E), c('Aspiration', A), c('Sinusitis, nasal pressure ulcer', A), c('Dislodgement and coiling', A), TUBE_CLOG],
    redFlags: ['Coughing, desaturation or a tube tip in the lung on X-ray: remove immediately', 'Never feed through a tube whose position has not been confirmed'],
    tellConsultant: ['Expected duration; beyond about 4–6 weeks a gastrostomy is usually considered']
  },
  nj: {
    access: ['Placed endoscopically or under fluoroscopy; repositioning usually needs the same', 'Feeds must run continuously by pump; there is no gastric reservoir'],
    imaging: ['Abdominal X-ray: the tip should pass the pylorus, follow the duodenal C-loop and end to the left of the spine beyond the ligament of Treitz'],
    complications: [c('Malposition or migration back into the stomach', A), c('Clogging (narrow bore)', A), c('Sinusitis and nasal pressure injury', A), c('Diarrhea or intolerance with bolus or rapid feeds', A)],
    redFlags: ['Vomiting tube feed: the tip has likely migrated into the stomach; stop feeds and check position'],
    tellConsultant: ['Why post-pyloric feeding was chosen (gastroparesis, aspiration, pancreatitis)']
  },
  gtube: {
    access: [TUBE_DISLODGE, TUBE_MATURE, 'External bumper should allow about 1 cm of movement; a tight bumper causes ulceration and buried bumper'],
    imaging: ['Free air on CT or X-ray is common for days after PEG and is not by itself a perforation; correlate with the exam', 'Contrast through the tube under fluoroscopy confirms intragastric position'],
    complications: [c('Peristomal infection', E), c('Early dislodgement with peritonitis', E), c('Bleeding, colon or liver injury (rare)', E), c('Buried bumper: tube cannot be pushed in or turned, feeds leak', L), c('Peristomal leak, granulation tissue', A), c('Aspiration (PEG does not prevent it)', A)],
    redFlags: ['Pain with feeding, leakage around the tube or fever in the first days: stop feeds, check position with contrast, and look for peritonitis', 'Tube cannot be rotated or pushed in: buried bumper; endoscopy'],
    tellConsultant: ['Date of placement and tube type and size']
  },
  irg: {
    access: [TUBE_DISLODGE, 'T-fasteners hold the stomach to the abdominal wall early; the visible sutures are cut or fall off after a few weeks as instructed by IR', 'Balloon tubes: check balloon water volume weekly as instructed; a deflated balloon lets the tube slip out'],
    imaging: ['Contrast injection under fluoroscopy confirms the balloon in the stomach'],
    complications: [c('Leak and peristomal infection', E), c('Early dislodgement', E), c('Balloon deflation or rupture', A), TUBE_CLOG],
    redFlags: ['Tube out in the first weeks: do not reinsert; contact IR'],
    tellConsultant: ['Tube type (balloon vs other) and balloon volume']
  },
  surgg: {
    access: [TUBE_DISLODGE, TUBE_MATURE],
    imaging: ['Contrast through the tube confirms position; postoperative free air is expected early'],
    complications: [c('Operative risks of the accompanying surgery', E), c('Leak around the tube, wound infection', E), c('Dislodgement', A), c('Aspiration', A)],
    redFlags: ['Peritonitis or feed leaking into the abdomen: stop feeds, CT with contrast via the tube, surgical review'],
    tellConsultant: ['Operation it was placed with and the type of catheter (balloon, Malecot)']
  },
  pegj: {
    access: ['The jejunal arm cannot be replaced at the bedside; repositioning needs endoscopy or fluoroscopy', 'Feed through the J port by continuous pump; use the G port to vent or drain', TUBE_DISLODGE],
    imaging: ['Abdominal X-ray: the J-arm should follow the duodenal C-loop beyond the ligament of Treitz; a J-arm coiled in the stomach has migrated'],
    complications: [c('J-arm migration back into the stomach', A), c('Clogging of the narrow J-arm', A), c('Buried bumper of the gastrostomy', L), c('Aspiration if feeds reflux into the stomach', A), c('Rare: intussusception around the J-arm', A)],
    redFlags: ['Vomiting feed or tube feed coming out of the G port: J-arm migration; stop jejunal feeds and confirm position'],
    tellConsultant: ['Which port is which (labels wear off) and the size of the J-arm']
  },
  dpej: {
    access: ['Direct jejunal tube: replacement and troubleshooting need endoscopy; do not reinsert blindly', 'Continuous pump feeds only'],
    imaging: ['Tube enters a loop of proximal jejunum in the left upper quadrant; contrast study confirms position'],
    complications: [c('Leak and peristomal infection', E), c('Jejunal volvulus or obstruction around the fixation point', A), c('Dislodgement', A), TUBE_CLOG],
    redFlags: ['Colicky pain, vomiting and distension: small-bowel volvulus or obstruction at the tube site; CT'],
    tellConsultant: ['Placed with enteroscopy; the endoscopy team manages problems']
  },
  surgj: {
    access: ['Needle-catheter jejunostomies are narrow and clog easily; never use them for crushed tablets', 'Continuous pump feeds only; do not replace blindly'],
    imaging: ['Catheter enters a jejunal loop near the left upper quadrant; contrast through the catheter shows position and leaks'],
    complications: [c('Leak with peritonitis', E), c('Obstruction or volvulus around the jejunostomy', A), TUBE_CLOG, c('Pneumatosis and small-bowel necrosis with feeding in shock', E)],
    redFlags: ['Distension, rising lactate or hemodynamic instability during jejunal feeds: stop feeds and evaluate for bowel ischemia'],
    tellConsultant: ['Operation it was placed with (esophagectomy, Whipple) and when feeds can be weaned']
  },
  rygbg: {
    access: ['Gastrostomy into the excluded stomach can also be used for decompression or as a route for ERCP; a dislodged tube needs IR or the surgical team', TUBE_DISLODGE],
    imaging: ['Contrast through the tube fills the excluded stomach and duodenum, not the pouch'],
    complications: [c('Leak and peritonitis', E), c('Site infection and leakage', A), c('Dislodgement', A), c('Injury to an overlying Roux limb or bowel loop', E)],
    redFlags: ['Abdominal pain and fever after placement: leak; CT with contrast via the tube', ROUX_HERNIA_RF],
    tellConsultant: ['Bypass anatomy and whether the tube is for feeding, decompression or endoscopic access']
  }
};

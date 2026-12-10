// "Implications for the internist" for the 17 views added in the December 2026 GI reference update.
import { E, L, A, c, LEAK_RF, NO_NSAID, PNEUMOBILIA } from './_shared.mjs';

const COLECTOMY_ACCESS = 'Colonoscopy passes the anastomosis; mark its distance and position in the report so later scopes and imaging can find it';
const CRC_SURV = 'After resection for cancer, follow the surveillance plan in the oncology note (colonoscopy, CEA and CT at set intervals)';

export default {
  // ---------------- gastric ----------------
  vagpyl: {
    access: ['Standard EGD and ERCP: the stomach and papilla are in normal position; the pyloroplasty makes the pylorus wide and easy to pass'],
    imaging: ['Gastric emptying can be slow for solids and fast for liquids; a large food residue at EGD is common and not by itself an obstruction'],
    complications: [c('Dumping and post-vagotomy diarrhea', L), c('Gastric stasis, bezoars', L), c('Recurrent ulcer if the vagotomy was incomplete', L)],
    redFlags: ['New ulcer after a vagotomy: check H. pylori, NSAIDs and gastrin (Zollinger–Ellison) before blaming an incomplete vagotomy'],
    tellConsultant: ['Year and indication of the ulcer operation, current acid suppression and NSAID use']
  },
  gparesis: {
    access: ['Standard EGD and ERCP after G-POEM; the clipped mucosal entry heals within weeks', 'Gastric electrical stimulator: the pulse generator sits in the abdominal wall with leads in the antral muscle'],
    imaging: ['Gastric emptying scintigraphy is the reference test before and after pyloric therapy', 'Stimulator leads are visible on plain films; check position if symptoms return suddenly'],
    complications: [c('Capnoperitoneum, bleeding or mucosal leak after G-POEM', E), c('Dumping or bile reflux after a wide pylorus', L), c('Stimulator pocket infection, lead migration or bowel wrapping around the leads', A)],
    redFlags: ['Fever, peritonism or rising inflammatory markers after G-POEM: CT for leak', 'Stimulator: diathermy and MRI need device-specific precautions; check with the implanting team before any procedure'],
    tellConsultant: ['Diabetes control, opioid and GLP-1 receptor agonist use (both slow emptying), and prior emptying studies']
  },
  // ---------------- biliary ----------------
  ampullectomy: {
    access: ['Side-viewing duodenoscope; the papilla becomes a flat scar with separate biliary and pancreatic openings', 'A temporary pancreatic stent is usually left; confirm it has passed or been removed'],
    imaging: ['Abdominal X-ray shows whether the pancreatic stent is still in place', 'Surveillance is endoscopic with biopsies; CT or EUS for suspected recurrence or cancer'],
    complications: [c('Post-procedure pancreatitis', E), c('Delayed bleeding', E), c('Retroperitoneal perforation', E), c('Papillary stenosis, cholangitis and recurrence', L)],
    redFlags: ['Abdominal pain with raised lipase after ampullectomy: pancreatitis; back pain with free retroperitoneal air on CT: perforation', 'Jaundice or cholangitis months later: papillary stenosis or recurrence; arrange ERCP'],
    tellConsultant: ['Antithrombotic plan (high bleeding risk procedure), FAP status, date the pancreatic stent is due out']
  },
  pcchole: {
    access: ['The tube enters the gallbladder through the right upper quadrant, often through the liver; flush and record output as instructed by IR', 'Before removal, a tube cholangiogram checks that the cystic duct is open'],
    imaging: ['Ultrasound or CT confirms the pigtail coiled in the gallbladder; a tube outside the gallbladder with pericholecystic fluid suggests dislodgement'],
    complications: [c('Bile leak or peritonitis from dislodgement', A), c('Bleeding (transhepatic route)', E), c('Recurrent cholecystitis after removal if no cholecystectomy', L)],
    redFlags: ['Sudden drop in output with new right upper quadrant pain or fever: tube blocked or dislodged; urgent IR review', 'Generalised abdominal pain after tube manipulation: bile peritonitis'],
    tellConsultant: ['Fitness for interval cholecystectomy, output trend, cholangiogram result and planned tube removal date']
  },
  ptbd: {
    access: ['The drain enters through the right lateral or subxiphoid abdominal wall into an intrahepatic duct; internal–external drains have side holes above and below the stricture', 'Capped tube: bile flows internally; open to the bag if cholangitis or leakage develops'],
    imaging: ['Cholangiogram through the tube shows position and the stricture', PNEUMOBILIA],
    complications: [c('Hemobilia or hepatic artery injury', E), c('Cholangitis, especially when the tube blocks', A), c('Bile leak around the tube, skin irritation, dislodgement', A), c('Electrolyte and fluid loss with high external output', A)],
    redFlags: ['Fever or rigors in a patient with a biliary drain: cholangitis; blood cultures, antibiotics and an IR tube check', 'Blood in the drain or melena with falling hemoglobin: hemobilia; CT angiography'],
    tellConsultant: ['Whether the tube is capped or draining, daily output, date of last exchange (usually every few months)']
  },
  // ---------------- transplant ----------------
  panctx: {
    access: ['The graft lies in the pelvis, usually on the right; the donor duodenum joins the recipient small bowel, out of reach of standard endoscopy unless close to the ligament of Treitz', 'Bladder-drained grafts: exocrine juice goes into the urine'],
    imaging: ['Doppler ultrasound or CT angiography for graft vessels; graft thrombosis is the main early cause of loss'],
    complications: [c('Graft thrombosis', E), c('Anastomotic leak or bleeding from the duodenojejunostomy', A), c('Graft pancreatitis and rejection', A), c('Infection and malignancy from immunosuppression', L)],
    redFlags: ['Rising glucose or amylase/lipase with graft tenderness: rejection, pancreatitis or thrombosis; same-day transplant team review', 'GI bleeding in a pancreas recipient: consider bleeding from the donor duodenum (can occur years later)'],
    tellConsultant: ['Immunosuppressant levels and drug interactions, kidney graft status in SPK recipients']
  },
  itx: {
    access: ['Graft ileum is examined through the stoma with ileoscopy and biopsies, frequently in the first months', 'Central venous access is usually limited after years of parenteral nutrition; protect remaining veins'],
    imaging: ['CT for leaks, collections and lymphadenopathy; endoscopic biopsies diagnose rejection'],
    complications: [c('Acute rejection, often silent at first', E), c('Bacterial translocation and sepsis', A), c('Post-transplant lymphoproliferative disorder (PTLD)', L), c('Graft-versus-host disease', A)],
    redFlags: ['Rising stoma output, fever or abdominal pain: rejection or infection; contact the transplant centre the same day', 'New lymphadenopathy, fever or weight loss: consider PTLD'],
    tellConsultant: ['Stoma output trend, immunosuppression levels, nutrition plan and remaining venous access']
  },
  // ---------------- endoscopic stents ----------------
  esostent: {
    access: ['Avoid blind nasogastric tubes; they can dislodge or pass through the stent mesh', 'Endoscopy can pass through the stent with care; tell the endoscopist about any planned imaging or radiotherapy'],
    imaging: ['Chest X-ray shows the stent position; compare with the post-procedure film for migration'],
    complications: [c('Chest pain, bleeding or perforation', E), c('Migration, especially fully covered stents across the GE junction', A), c('Food bolus obstruction or tumour ingrowth', L), c('Reflux and aspiration when the stent crosses the GE junction', A)],
    redFlags: ['Return of dysphagia: food bolus, migration or tumour growth; arrange endoscopy', 'Cough with drinking: new tracheoesophageal fistula'],
    tellConsultant: ['Diet advice given (soft food, sitting up, fizzy drinks after meals is common local advice), PPI use, and goals of care']
  },
  colstent: {
    access: ['Colonoscopy beyond the stent is usually avoided until resection; the scope should not be forced through a fresh stent'],
    imaging: ['Abdominal X-ray shows stent position and expansion and whether the proximal colon has decompressed'],
    complications: [c('Perforation, often early', E), c('Migration', A), c('Re-obstruction from tumour or stool', L), c('Tenesmus and pain with low stents', A)],
    redFlags: ['Abdominal pain, peritonism or free air after colonic stenting: perforation; urgent surgical review', 'Constipation and distension returning: re-obstruction; X-ray and stool softeners'],
    tellConsultant: ['Whether the stent is a bridge to surgery or palliative, and any plan for bevacizumab (raises perforation risk)']
  },
  // ---------------- esophageal ----------------
  pehr: {
    access: ['Standard EGD; on retroflexion the wrap hugs the scope', 'Avoid blind nasogastric tubes soon after repair; discuss with the surgeon', 'Gastropexy may leave a gastrostomy tube or T-fasteners on the abdominal wall'],
    imaging: ['Contrast swallow or CT shows recurrence (common on imaging and often without symptoms) or a slipped wrap'],
    complications: [c('Dysphagia and gas bloat', E), c('Pneumothorax or esophageal injury at operation', E), c('Recurrent hernia', L), c('Acute recurrent volvulus', A)],
    redFlags: ['Retching without vomiting, chest or epigastric pain and inability to pass a tube: acute gastric volvulus; emergency surgical review'],
    tellConsultant: ['Recurrent anemia or reflux symptoms, and whether a gastropexy tube is in place']
  },
  // ---------------- colorectal ----------------
  rhemi: {
    access: [COLECTOMY_ACCESS, 'There is no cecum, ileocecal valve or appendiceal orifice: the ileocolic anastomosis is the landmark of a complete colonoscopy'],
    imaging: ['CT shows the staple line in the right abdomen; distinguish postoperative change from recurrence by comparing with the first postoperative scan'],
    complications: [c('Anastomotic leak or bleeding', E), c('Postoperative ileus', E), c('Bile acid diarrhea and B12 deficiency if much terminal ileum was removed', L), c('Adhesive small-bowel obstruction', L)],
    redFlags: [LEAK_RF, 'Watery diarrhea after a right hemicolectomy: consider bile acid diarrhea (trial of a bile acid sequestrant) after excluding infection'],
    tellConsultant: ['Length of terminal ileum removed, Crohn\'s disease status, and cancer surveillance plan', CRC_SURV]
  },
  lhemi: {
    access: [COLECTOMY_ACCESS],
    imaging: ['CT: the splenic flexure has been mobilised, so the transverse colon runs down the left side to the anastomosis'],
    complications: [c('Anastomotic leak', E), c('Splenic injury at mobilisation', E), c('Anastomotic stricture', L), c('Incisional hernia', L)],
    redFlags: [LEAK_RF],
    tellConsultant: [CRC_SURV]
  },
  sigcol: {
    access: [COLECTOMY_ACCESS, 'The anastomosis is in the upper rectum and is reached with flexible sigmoidoscopy'],
    imaging: ['Water-soluble contrast enema or CT with rectal contrast for a suspected leak'],
    complications: [c('Anastomotic leak', E), c('Anastomotic stricture: thin stools, straining', L), c('Recurrent diverticulitis in the remaining colon', L)],
    redFlags: [LEAK_RF, 'Pneumaturia, fecaluria or recurrent urinary infections after diverticular surgery: colovesical fistula recurrence'],
    tellConsultant: ['Whether a covering stoma was made and when reversal is planned', CRC_SURV]
  },
  apr: {
    access: ['No anus or rectum: never give rectal medicines, enemas or rectal temperatures', 'Endoscopy and contrast studies go through the colostomy'],
    imaging: ['CT for perineal or pelvic collections; recurrence surveillance by CT and stoma colonoscopy'],
    complications: [c('Perineal wound infection or breakdown', E), c('Parastomal hernia or stoma prolapse', L), c('Urinary retention and sexual dysfunction from pelvic nerve injury', A), c('Perineal hernia', L)],
    redFlags: ['Dark or black stoma: ischemia; urgent surgical review', 'Persistent perineal discharge or a non-healing sinus months later'],
    tellConsultant: ['Prior pelvic radiation, urinary function and stoma nurse involvement', CRC_SURV]
  },
  tpc: {
    access: ['No colon or rectum: endoscopy through the ileostomy only', 'Give medicines that are absorbed in the small bowel; avoid enteric-coated or slow-release forms that may pass unabsorbed'],
    imaging: ['CT for obstruction usually shows the transition point near the stoma or at adhesions'],
    complications: [c('High stoma output with dehydration and low sodium and magnesium', A), c('Kidney stones (uric acid, oxalate) and gallstones', L), c('Small-bowel obstruction, often at the stoma', A), c('Stoma retraction, prolapse or parastomal hernia', L)],
    redFlags: ['Output well above the usual for the patient, or symptoms of dehydration: oral rehydration solution, loperamide before meals and check electrolytes and creatinine', 'No output with cramping and vomiting: obstruction'],
    tellConsultant: ['Usual daily output, fluid and electrolyte plan, and whether a pouch may still be considered']
  },
  tamis: {
    access: ['Flexible sigmoidoscopy reaches the scar; avoid rectal tubes and enemas in the first weeks unless the surgeon agrees'],
    imaging: ['Rectal MRI and endorectal ultrasound at intervals to look for local recurrence, which is more likely than after radical resection'],
    complications: [c('Bleeding from the excision site', E), c('Entry into the peritoneal cavity with high anterior lesions', E), c('Rectal stricture', L), c('Local recurrence', L)],
    redFlags: ['Heavy rectal bleeding in the first 2 weeks: secondary bleeding from the excision bed; urgent review', 'New tenesmus, bleeding or a palpable mass at follow-up: recurrence until proven otherwise'],
    tellConsultant: ['Final histology (depth, margins, lymphovascular invasion) decides whether radical surgery is still needed']
  },
  // ---------------- liver ----------------
  ldt: {
    access: ['TACE and Y-90 are given by IR through the femoral or radial artery; HAI uses an implanted pump with a catheter in the hepatic artery', 'Ablation is percutaneous under ultrasound or CT guidance'],
    imaging: ['Response is judged on multiphase CT or MRI (LI-RADS treatment response); lipiodol after TACE is dense on CT and can hide residual tumour'],
    complications: [c('Post-embolization syndrome: fever, pain, nausea, raised transaminases for a few days', E), c('Liver decompensation, abscess or biliary injury', A), c('Non-target embolization: gastroduodenal ulcer, cholecystitis, radiation pneumonitis after Y-90', A)],
    redFlags: ['Fever beyond the first days or rising bilirubin after TACE: liver abscess or decompensation; CT and blood cultures', 'New epigastric pain or GI bleeding after Y-90: radiation ulcer; EGD'],
    tellConsultant: ['Child–Pugh class, bilirubin, portal vein patency, and prior biliary procedures (a bilioenteric anastomosis raises abscess risk)', NO_NSAID]
  }
};

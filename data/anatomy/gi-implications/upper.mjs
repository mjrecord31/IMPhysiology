import { E, L, A, c, ROUX_HERNIA, ROUX_HERNIA_RF, MARGINAL, NO_NSAID, LEAK_RF, BLIND_NG } from './_shared.mjs';

export default {
  // ---------------- reference ----------------
  normal: {
    access: ['Standard EGD and side-viewing duodenoscope (ERCP) reach every structure shown', 'Blind NG or OG tube placement is acceptable; confirm the tip below the diaphragm on X-ray before first use'],
    imaging: ['Use this as the template when reading post-surgical CT: stomach, duodenal C-loop around the pancreatic head, ligament of Treitz to the left of the spine'],
    complications: [c('None from surgery; this view is the comparison baseline', A)],
    redFlags: ['Any history of foregut surgery changes this map: check the operative note before ordering ERCP, PEG or a nasogastric tube']
  },
  'normal-lower': {
    access: ['Colonoscopy reaches the terminal ileum through the ileocecal valve', 'Rectal tubes, enemas and suppositories act only on the distal colon'],
    imaging: ['The ileocecal valve sits in the right lower quadrant; the cecum is the widest, thinnest part of the colon and the usual site of perforation in distal obstruction or pseudo-obstruction'],
    complications: [c('None from surgery; this view is the comparison baseline', A)],
    redFlags: ['Cecal diameter on X-ray rising on serial films in large-bowel obstruction or pseudo-obstruction: involve surgery early']
  },
  'normal-portal': {
    access: ['TIPS goes from a hepatic vein to a portal branch; transjugular liver biopsy and HVPG use the same jugular-to-hepatic-vein route', 'Paracentesis targets the flank or infraumbilical midline lateral to the rectus sheath (inferior epigastric vessels)'],
    imaging: ['Doppler ultrasound: hepatopetal (toward the liver) portal flow is normal; reversed (hepatofugal) flow suggests significant portal hypertension'],
    complications: [c('None from surgery; this view is the comparison baseline', A)],
    redFlags: ['New ascites, variceal bleeding or encephalopathy in known liver disease: look for portal vein thrombosis on Doppler or contrast CT']
  },

  // ---------------- bariatric ----------------
  rygb: {
    access: ['EGD reaches only the pouch, Roux limb and jejunojejunostomy; the excluded stomach, duodenum and papilla need EDGE, laparoscopy-assisted ERCP or enteroscopy', BLIND_NG, 'Upper GI bleeding with a normal pouch on EGD can come from the excluded stomach or duodenum, which a standard scope cannot see'],
    imaging: ['CT: look for a swirl of mesenteric vessels or a mushroom-shaped small-bowel cluster (internal hernia) and for a dilated excluded stomach (distal obstruction)', 'Upper GI series with water-soluble contrast shows the pouch and GJ but not the excluded stomach'],
    complications: [c('Leak at the GJ or staple line', E), c('Stricture at the GJ: progressive vomiting of solids', E), MARGINAL, ROUX_HERNIA, c('Iron, B12, folate, calcium/vitamin D, thiamine and copper deficiency; late dumping and post-bypass hypoglycemia', L)],
    redFlags: ['Persistent tachycardia (for example over 120/min) after bariatric surgery can be the only sign of a leak', ROUX_HERNIA_RF, 'Vomiting patient: give thiamine before glucose-containing fluids'],
    tellConsultant: ['Date and type of bypass, limb lengths if known, any marginal ulcer history', NO_NSAID]
  },
  sleeve: {
    access: ['Standard EGD and ERCP; the papilla is untouched', 'Blind NG placement is usually avoided in the early postoperative period'],
    imaging: ['A leak is classically at the top of the staple line near the angle of His; CT with oral contrast or an upper GI series', 'A twisted or stenotic sleeve shows a narrowed mid-body segment on contrast study'],
    complications: [c('Staple-line leak, usually proximal', E), c('Bleeding from the staple line', E), c('Stenosis or twist: dysphagia, regurgitation', E), c('New or worse reflux, esophagitis and Barrett\'s', L), c('Gallstones during rapid weight loss', L)],
    redFlags: ['Tachycardia, fever or left shoulder pain in the first weeks: leak until proven otherwise', 'Persistent vomiting with dehydration: thiamine, IV fluids and early bariatric review'],
    tellConsultant: ['Reflux symptoms and any prior EGD (Barrett\'s screening is often recommended after sleeve)']
  },
  ds: {
    access: ['EGD reaches the sleeve, duodenoileostomy and alimentary limb; the papilla sits in the long biliopancreatic limb and usually needs laparoscopy-assisted ERCP or PTC'],
    imaging: ['CT: the duodenal stump and closed distal duodenum near the pancreatic head can mimic a collection early after surgery'],
    complications: [c('Leak at the sleeve or duodenoileostomy; duodenal stump leak', E), ROUX_HERNIA, c('Protein-calorie malnutrition, fat-soluble vitamin (A, D, E, K) deficiency and metabolic bone disease: more severe than after RYGB', L), c('Calcium oxalate kidney stones (enteric hyperoxaluria)', L), c('Diarrhea and steatorrhea', A)],
    redFlags: ['Edema with low albumin, night blindness or bleeding with a high INR: malabsorption beyond what supplements cover; refer back to the bariatric program'],
    tellConsultant: ['Lifelong labs: vitamins A, D, E, K, B12, iron studies, zinc, copper, PTH, albumin']
  },
  oagb: {
    access: ['EGD reaches the pouch and both limbs at the single GJ; the papilla is in the long biliopancreatic limb (EDGE, laparoscopy-assisted ERCP or enteroscopy)'],
    imaging: ['A single loop on CT, without a jejunojejunostomy; bile in the pouch on contrast study suggests bile reflux'],
    complications: [c('Leak at the GJ', E), c('Bile reflux gastritis and esophagitis', L), MARGINAL, ROUX_HERNIA, c('Protein and micronutrient deficiency (long biliopancreatic limb)', L)],
    redFlags: ['Bilious vomiting or bile-stained esophagitis that does not settle with medical therapy: refer for revision to Roux-en-Y'],
    tellConsultant: [NO_NSAID]
  },
  revision: {
    access: ['As for RYGB: the excluded remnant (old sleeve) and papilla are not reachable with a standard scope'],
    imaging: ['Expect more staple lines and adhesions than after a primary bypass; leaks can come from old or new staple lines'],
    complications: [c('Leak, with a higher rate than after primary bypass', E), MARGINAL, ROUX_HERNIA, c('Dilation of the excluded sleeve if distal obstruction develops', A), c('Micronutrient deficiencies as after RYGB', L)],
    redFlags: [ROUX_HERNIA_RF, 'Upper abdominal pain with hiccups or a distended remnant on CT: excluded-stomach obstruction needs decompression'],
    tellConsultant: ['Sequence and dates of all previous bariatric operations']
  },
  lagb: {
    access: ['Standard EGD and ERCP pass through the band if it is deflated; the bariatric team adjusts or empties the band through the subcutaneous port', 'Do not puncture the port for anything else; it needs a non-coring needle'],
    imaging: ['Plain X-ray or contrast study: the band normally lies obliquely, pointing toward the left shoulder; a phi angle above about 58°, an "O"-shaped band, or an air-fluid level above the band suggests slippage', 'The port and tubing are visible on X-ray and CT'],
    complications: [c('Slippage or pouch prolapse: acute dysphagia, vomiting, inability to swallow saliva', A), c('Band erosion into the stomach: loss of restriction, port-site infection', L), c('Esophageal dilation, pseudoachalasia', L), c('Port flip, tubing disconnection or leak', L)],
    redFlags: ['Cannot swallow saliva, or pain with vomiting: urgent band deflation and bariatric surgery review (slippage can strangulate the stomach)', 'Port-site infection late after placement suggests band erosion'],
    tellConsultant: ['Last adjustment date and volume in the band']
  },
  vbg: {
    access: ['EGD reaches the pouch and through the banded outlet if it is wide enough; standard ERCP beyond it is usually possible but the outlet may need dilation'],
    imaging: ['Contrast study shows a vertical pouch with a narrow banded outlet; staple-line disruption appears as contrast filling the main stomach directly'],
    complications: [c('Outlet stenosis: vomiting, food intolerance', L), c('Staple-line disruption with weight regain', L), c('Band or mesh erosion', L), c('Severe reflux and esophagitis', L)],
    redFlags: ['Persistent vomiting with weight loss in a patient with a historical VBG: outlet stenosis or erosion, refer for revision (usually to RYGB)'],
    tellConsultant: ['Most patients with VBG were operated on decades ago; obtain old records if possible']
  },
  esg: {
    access: ['Standard EGD and ERCP; sutures may narrow the gastric lumen and limit maneuvering'],
    imaging: ['CT shows a smaller, tubular stomach without staple lines; suture material is not visible'],
    complications: [c('Pain, nausea and vomiting in the first days', E), c('Rare: bleeding, perigastric collection or leak', E), c('Suture loosening with weight regain', L)],
    redFlags: ['Fever with severe abdominal pain after ESG: CT for perigastric collection or leak'],
    tellConsultant: ['ESG is an endoscopic procedure; the endoscopy team, not a surgeon, usually manages early problems']
  },

  // ---------------- gastric ----------------
  b1: {
    access: ['Standard EGD and ERCP through the gastroduodenostomy; the papilla is in its usual position'],
    imaging: ['Short gastric remnant joined directly to the duodenum; bile in the remnant is common and expected'],
    complications: [c('Leak at the gastroduodenostomy', E), c('Dumping and postprandial hypoglycemia', L), c('Bile reflux gastritis', L), c('Iron and B12 deficiency, bone loss', L), c('Gastric remnant cancer', L)],
    redFlags: ['New dyspepsia, anemia or weight loss years after gastrectomy: EGD to look for remnant cancer'],
    tellConsultant: ['Indication for the original operation (ulcer vs cancer) and pathology if available']
  },
  b2: {
    access: ['EGD reaches the remnant and GJ; ERCP must go up the afferent limb and meets the papilla upside down, with a higher perforation risk (forward-viewing scope or enteroscope often used)', BLIND_NG],
    imaging: ['A dilated, fluid-filled afferent limb beside the pancreas on CT suggests afferent loop syndrome', 'The closed duodenal stump lies near the pancreatic head'],
    complications: [c('Duodenal stump blowout', E), c('Afferent loop syndrome: postprandial pain, bilious vomiting, raised bilirubin or lipase', A), MARGINAL, c('Dumping, iron and B12 deficiency, bone loss', L), c('Stump cancer at the GJ', L)],
    redFlags: ['Right upper quadrant pain after surgery with jaundice or pancreatitis and a dilated afferent limb: afferent loop obstruction, surgical emergency', 'Sudden severe pain in the first week: duodenal stump leak'],
    tellConsultant: [NO_NSAID]
  },
  tg: {
    access: ['EGD reaches the esophagojejunostomy and Roux limb only; the papilla is in the biliopancreatic limb (enteroscopy, laparoscopy-assisted ERCP or PTC)', BLIND_NG],
    imaging: ['No stomach on CT; the Roux limb lies in the left upper quadrant at the hiatus', 'Duodenal stump near the pancreatic head'],
    complications: [c('Esophagojejunostomy leak', E), c('Duodenal stump leak', E), c('EJ stricture: dysphagia', L), ROUX_HERNIA, c('Lifelong B12 deficiency (no intrinsic factor), iron deficiency, dumping, weight loss', L), c('Bile reflux esophagitis', L)],
    redFlags: [LEAK_RF, ROUX_HERNIA_RF],
    tellConsultant: ['B12 replacement must be parenteral or high-dose oral for life']
  },
  dgry: {
    access: ['EGD reaches the remnant, GJ and Roux limb; papilla in the biliopancreatic limb (enteroscopy or laparoscopy-assisted ERCP)'],
    imaging: ['Gastric remnant draining into a Roux limb; closed duodenal stump near the pancreatic head'],
    complications: [c('Duodenal stump leak', E), c('Roux stasis syndrome: postprandial fullness, vomiting, slow emptying', L), MARGINAL, ROUX_HERNIA, c('Iron and B12 deficiency, bone loss', L)],
    redFlags: [ROUX_HERNIA_RF],
    tellConsultant: [NO_NSAID]
  },
  proxg: {
    access: ['EGD reaches the Roux limb and, through the side-to-side jejunogastrostomy, the distal stomach; ERCP to the native papilla may be possible through the distal stomach but is difficult'],
    imaging: ['Two food routes on contrast study: directly down the Roux limb, and through the distal stomach and duodenum'],
    complications: [c('EJ leak or stricture', E), c('Reflux esophagitis (no LES)', L), c('Stasis in the distal stomach remnant', L), ROUX_HERNIA, c('B12 and iron deficiency', L)],
    redFlags: [ROUX_HERNIA_RF],
    tellConsultant: ['Pathology and surveillance plan for the gastric remnant']
  },

  // ---------------- esophageal & foregut ----------------
  esoph: {
    access: [BLIND_NG, 'EGD and ERCP through the conduit are usually possible; the pylorus is often widened (pyloroplasty or pyloromyotomy)', 'No LES and the conduit sits in the chest: keep the head of the bed at 30–45° and avoid lying flat after meals'],
    imaging: ['The gastric conduit in the posterior mediastinum or retrosternal space can mimic a mass or hiatal hernia on CXR, with an air-fluid level', 'Pleural effusion with milky fluid after surgery: test for chyle (triglycerides)'],
    complications: [c('Anastomotic leak (neck: wound infection; chest: sepsis, empyema)', E), c('Conduit ischemia or necrosis', E), c('Chyle leak; recurrent laryngeal nerve palsy with aspiration', E), c('Anastomotic stricture: dysphagia', L), c('Aspiration, reflux, dumping and delayed conduit emptying', L)],
    redFlags: ['Fever, new atrial fibrillation or respiratory deterioration in the first two weeks: anastomotic leak or conduit necrosis until proven otherwise', 'Hoarse voice or coughing with liquids: recurrent laryngeal nerve injury, keep NPO until swallow assessment'],
    tellConsultant: ['Location of the anastomosis (neck vs chest) and the route of the conduit']
  },
  interpos: {
    access: ['EGD through the graft is possible but the colon segment can be redundant and tortuous', BLIND_NG],
    imaging: ['Colon interposition shows haustral markings in the chest on contrast study or CT'],
    complications: [c('Graft ischemia', E), c('Anastomotic leak or stricture', E), c('Graft redundancy with food stasis and regurgitation', L), c('Adenoma or cancer in a colonic graft', L)],
    redFlags: ['Sepsis or foul drainage in the first week: graft necrosis is a surgical emergency'],
    tellConsultant: ['Colonic grafts may need endoscopic surveillance like the native colon']
  },
  tgpouch: {
    access: ['As for total gastrectomy: EGD reaches the pouch; papilla in the biliopancreatic limb', BLIND_NG],
    imaging: ['A short jejunal reservoir below the hiatus on contrast study'],
    complications: [c('EJ leak or stricture', E), c('Duodenal stump leak', E), c('Pouch stasis and bezoar', L), ROUX_HERNIA, c('Lifelong B12 and iron deficiency', L)],
    redFlags: [LEAK_RF, ROUX_HERNIA_RF],
    tellConsultant: ['Same nutritional follow-up as total gastrectomy']
  },
  fundo: {
    access: ['EGD passes the wrap with gentle pressure; a blind NG tube can be difficult and should not be forced', 'LINX: MRI-conditional with model-specific field-strength limits; check the device card before any MRI'],
    imaging: ['Contrast study: wrap below the diaphragm; a wrap above the diaphragm means herniation, and a "two-compartment" stomach suggests slippage', 'LINX bead ring is visible on X-ray at the GE junction'],
    complications: [c('Early dysphagia (common, usually settles over weeks)', E), c('Gas-bloat, inability to belch or vomit', L), c('Wrap herniation, slippage or disruption with recurrent reflux', L), c('Vagal injury: early satiety, diarrhea', L), c('LINX erosion', L)],
    redFlags: ['Retching or vomiting with chest or epigastric pain after fundoplication: acute wrap herniation, which can strangulate; urgent surgical review', 'Total dysphagia to liquids: urgent EGD'],
    tellConsultant: ['Type of wrap and any prior revision']
  },
  achalasia: {
    access: ['EGD is routine after myotomy; avoid forceful balloon dilation without the treating team'],
    imaging: ['A small capnoperitoneum or capnomediastinum after POEM is common and not by itself an emergency; correlate with the patient', 'Barium swallow (timed) is used to judge emptying after treatment'],
    complications: [c('Mucosal perforation or leak', E), c('Bleeding in the POEM tunnel', E), c('Reflux esophagitis, more after POEM than Heller + Dor', L), c('Recurrent dysphagia', L), c('Squamous cell cancer risk remains in long-standing achalasia', L)],
    redFlags: ['Fever, chest pain or rising inflammatory markers after POEM: CT with oral contrast for leak or mediastinitis', 'Recurrent dysphagia with weight loss in an older patient: exclude cancer before attributing it to the old myotomy'],
    tellConsultant: ['Achalasia subtype and which procedure was done; post-POEM patients often need a PPI and surveillance EGD for reflux']
  },
  zenker: {
    access: ['Blind NG or endoscope passage can enter the pouch and perforate it; place tubes under direct vision', 'Aspiration risk is highest when lying flat; elevate the head of the bed'],
    imaging: ['Barium swallow shows the posterior pouch above the cricopharyngeus; after septotomy a shallow residual pouch is common'],
    complications: [c('Perforation, mediastinitis or neck abscess', E), c('Bleeding', E), c('Recurrent symptoms', L), c('Open surgery: recurrent laryngeal nerve injury, fistula', E)],
    redFlags: ['Neck or chest pain, fever or subcutaneous emphysema after septotomy: CT and keep NPO'],
    tellConsultant: ['Type of procedure (flexible septotomy, Z-POEM, stapled or open)']
  },
  tif: {
    access: ['Standard EGD and ERCP; the valve is seen on retroflexion'],
    imaging: ['Fasteners are not usually visible on CT; anatomy is otherwise normal'],
    complications: [c('Transient epigastric or left shoulder pain and dysphagia', E), c('Rare perforation or bleeding', E), c('Recurrent reflux as the valve loosens', L)],
    redFlags: ['Fever or severe pain after TIF: CT for perforation'],
    tellConsultant: ['Recurrent reflux after TIF still needs objective testing before escalation']
  },

  // ---------------- endoscopic ----------------
  necro: {
    access: ['Repeat necrosectomy goes through the LAMS; the stent is planned for removal once the cavity resolves (protocols vary, often within about 4–6 weeks), so make sure removal is scheduled'],
    imaging: ['CT shows the LAMS dumbbell between stomach and collection; gas in the collection after stenting is expected and not by itself infection'],
    complications: [c('Bleeding, often within the first week (procedural) and sometimes from pseudoaneurysm erosion', E), c('Stent migration or occlusion with necrotic debris', A), c('Buried stent or delayed bleeding if the stent stays in long term', L), c('Disconnected pancreatic duct: recurrent collections', L)],
    redFlags: ['Hematemesis, melena or a sudden hemoglobin drop with a LAMS in place: CT angiography for pseudoaneurysm and IR embolization', 'Recurrent fever with a shrinking collection on imaging: stent occlusion'],
    tellConsultant: ['Date the LAMS was placed and the plan for removal']
  },
  eusge: {
    access: ['EGD can pass into the jejunum through the LAMS; the papilla remains accessible behind the obstruction only if the duodenum allows'],
    imaging: ['LAMS between the stomach and a jejunal loop on CT; contrast flowing from the stomach into the jejunum confirms patency'],
    complications: [c('Misdeployment with peritoneal leak', E), c('Stent occlusion by food or tumor ingrowth', L), c('Tumor progression elsewhere', L)],
    redFlags: ['Severe abdominal pain or peritonitis within days of EUS-GE: misdeployment or dislodgement; urgent CT and endoscopy/surgery'],
    tellConsultant: ['Diet usually advanced from liquids; recurrent vomiting means occlusion or obstruction downstream']
  },
  duostent: {
    access: ['The stent usually covers the papilla, so later ERCP is difficult; EUS-guided biliary drainage or PTC are alternatives', 'Low-residue diet; chew well'],
    imaging: ['Mesh stent visible on X-ray and CT; a change in position between films suggests migration'],
    complications: [c('Perforation or bleeding', E), c('Food bolus obstruction', A), c('Tumor ingrowth or overgrowth with recurrent obstruction', L), c('Biliary obstruction and cholangitis', L)],
    redFlags: ['New jaundice or fever with a duodenal stent: biliary obstruction; ERCP may not be possible, involve advanced endoscopy or IR early'],
    tellConsultant: ['Whether a biliary stent is already in place and its type']
  },
  dmr: {
    access: ['Standard EGD and ERCP; anatomy is unchanged'],
    imaging: ['No visible change on imaging'],
    complications: [c('Abdominal pain, nausea or mild bleeding', E), c('Hypoglycemia if insulin or sulfonylureas are not reduced', E)],
    redFlags: ['Hypoglycemia after the procedure: review diabetes medications (DMR is investigational and usually done in trials)'],
    tellConsultant: ['Trial protocol and diabetes medication plan']
  }
};

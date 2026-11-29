import { E, L, A, c, ROUX_HERNIA, ROUX_HERNIA_RF, MARGINAL, NO_NSAID, PNEUMOBILIA, ASPLENIA, LEAK_RF } from './_shared.mjs';

const WHIPPLE_BLEED = 'A small "sentinel" GI or drain bleed days to weeks after pancreatic surgery can precede massive hemorrhage from a pseudoaneurysm (often the gastroduodenal artery stump): urgent CT angiography and IR, not just endoscopy';
const PANC_INSUFF = c('Exocrine insufficiency (steatorrhea, weight loss, fat-soluble vitamin deficiency) and new or worse diabetes', L);
const BILIARY_ACCESS_ROUX = 'The bilioenteric anastomosis is at the end of a Roux limb: reach it with enteroscopy-assisted ERCP or PTC; a standard duodenoscope cannot';
const HJ_CHOLANGITIS = 'Fever with rigors or rising ALP after a hepaticojejunostomy: cholangitis from stricture or stones; blood cultures, antibiotics, and imaging (MRCP or CT), then involve the HPB team about PTC or enteroscopic access';

export default {
  // ---------------- pancreatic ----------------
  whipple: {
    access: ['No papilla: the HJ and PJ are reached only by enteroscopy-assisted ERCP or PTC; EGD reaches the GJ', 'Blind NG placement is usually acceptable after the early postoperative period; discuss before placing through a fresh GJ'],
    imaging: [PNEUMOBILIA, 'Fluid near the PJ in the first weeks may be a postoperative pancreatic fistula; drain amylase helps define it'],
    complications: [c('Postoperative pancreatic fistula at the PJ', E), c('Delayed gastric emptying', E), c('Postpancreatectomy hemorrhage, early or delayed (pseudoaneurysm)', E), MARGINAL, c('HJ stricture with cholangitis', L), c('Afferent loop syndrome', A), PANC_INSUFF],
    redFlags: [WHIPPLE_BLEED, HJ_CHOLANGITIS],
    tellConsultant: ['Pathology (cancer vs other), date of surgery and whether drains are still in', 'Most patients need pancreatic enzyme replacement taken with meals']
  },
  pppd: {
    access: ['No papilla: enteroscopy-assisted ERCP or PTC for the HJ and PJ; EGD reaches the duodenojejunostomy'],
    imaging: [PNEUMOBILIA],
    complications: [c('Pancreatic fistula', E), c('Delayed gastric emptying (more common than after the classic Whipple in some series)', E), c('Postpancreatectomy hemorrhage', E), c('Marginal ulcer at the duodenojejunostomy', A), c('HJ stricture', L), PANC_INSUFF],
    redFlags: [WHIPPLE_BLEED, HJ_CHOLANGITIS],
    tellConsultant: ['Enzyme replacement with meals; screen for diabetes']
  },
  pgwhipple: {
    access: ['The pancreatic remnant opens into the posterior stomach and can be seen (and sometimes cannulated) with an endoscope; the HJ still needs enteroscopy or PTC'],
    imaging: [PNEUMOBILIA, 'Pancreatic remnant indenting the posterior gastric wall can look like a gastric mass on CT'],
    complications: [c('Bleeding from the pancreaticogastrostomy into the stomach', E), c('PG leak', E), c('Delayed gastric emptying', E), c('PG stenosis with recurrent pancreatitis', L), PANC_INSUFF],
    redFlags: ['Hematemesis in the first weeks: PG bleeding or pseudoaneurysm; EGD and early CT angiography', WHIPPLE_BLEED],
    tellConsultant: ['That the reconstruction is a pancreaticogastrostomy (changes where endoscopists look)']
  },
  tpiat: {
    access: ['No pancreas, duodenum or spleen; the HJ is reached by enteroscopy or PTC'],
    imaging: ['No pancreas or spleen on CT; islets are not visible', 'Doppler ultrasound of the portal vein is used early because islets are infused into it'],
    complications: [c('Portal vein thrombosis after islet infusion', E), c('Bleeding and anastomotic leak', E), c('Brittle diabetes: insulin deficiency without glucagon, with severe hypoglycemia risk', L), c('Complete exocrine insufficiency', L), c('Overwhelming post-splenectomy infection', L), c('Chronic pain may persist despite surgery', L)],
    redFlags: ['Hypoglycemia with poor awareness: these patients lack glucagon reserve; glucagon kits and a diabetes plan are essential', ASPLENIA],
    tellConsultant: ['Islet function (insulin requirement, C-peptide) and the endocrine team contact']
  },
  distpanc: {
    access: ['Standard EGD and ERCP; the papilla and pancreatic head are intact'],
    imaging: ['Fluid at the pancreatic stump in the first weeks may be a pancreatic fistula; a stable small collection is common'],
    complications: [c('Pancreatic fistula from the stump (the most common complication)', E), c('Hemorrhage', E), c('Post-splenectomy thrombocytosis', E), c('New diabetes', L), c('Overwhelming post-splenectomy infection', L)],
    redFlags: [ASPLENIA, 'Fever with a growing collection at the stump: CT and drainage (often endoscopic or IR)'],
    tellConsultant: ['Whether the spleen was removed and vaccines given']
  },
  cpdrain: {
    access: ['The native papilla is intact for ERCP; the opened duct drains into a Roux limb that a standard scope cannot reach'],
    imaging: ['The Roux limb overlies the pancreas along its length; calcifications of chronic pancreatitis persist'],
    complications: [c('PJ leak', E), c('Recurrent pain from untreated head disease', L), ROUX_HERNIA, c('Biliary stricture from head fibrosis', L), c('Pancreatic cancer risk of chronic pancreatitis persists', L), PANC_INSUFF],
    redFlags: ['New jaundice, weight loss or a head mass: biliary stricture or cancer; imaging and HPB review'],
    tellConsultant: ['Which operation (Puestow, Frey or Beger) and enzyme and diabetes status']
  },
  central: {
    access: ['Standard EGD and ERCP to the papilla and head; the body-tail remnant drains into a Roux limb or the stomach'],
    imaging: ['Two pancreatic cut surfaces; fluid at either in the first weeks may be a fistula'],
    complications: [c('Pancreatic fistula, more often than after distal pancreatectomy (two cut surfaces)', E), c('PJ leak', E), ROUX_HERNIA, c('Lower risk of diabetes than larger resections', L)],
    redFlags: ['Fever and rising drain amylase or a collection: fistula with infection, CT and drainage'],
    tellConsultant: ['Pathology (central pancreatectomy is for benign or low-grade lesions)']
  },
  cystgastro: {
    access: ['EGD can see the cystgastrostomy opening on the posterior gastric wall; standard ERCP for the papilla'],
    imaging: ['The collection should shrink on follow-up CT; gas inside soon after surgery is expected'],
    complications: [c('Bleeding from the anastomosis or a pseudoaneurysm', E), c('Infection of residual necrosis', E), c('Recurrent collection with a disconnected pancreatic duct', L)],
    redFlags: ['GI bleeding after cystgastrostomy: CT angiography for pseudoaneurysm before or alongside endoscopy'],
    tellConsultant: ['Whether the pancreatic duct is disconnected (predicts recurrence)']
  },

  // ---------------- biliary ----------------
  rouxhj: {
    access: [BILIARY_ACCESS_ROUX, 'The native papilla still drains the pancreatic duct and is reachable by standard ERCP'],
    imaging: [PNEUMOBILIA, 'Intrahepatic duct dilation with a stricture at the HJ on MRCP'],
    complications: [c('Bile leak at the HJ', E), c('HJ stricture and intrahepatic stones', L), c('Reflux cholangitis', L), ROUX_HERNIA],
    redFlags: [HJ_CHOLANGITIS, ROUX_HERNIA_RF],
    tellConsultant: ['Indication (bile duct injury, stricture, cyst) and date']
  },
  cdd: {
    access: ['The choledochoduodenostomy and papilla are both reachable with a standard duodenoscope'],
    imaging: [PNEUMOBILIA, 'Debris in the blind distal duct below the anastomosis on MRCP or CT suggests sump syndrome'],
    complications: [c('Anastomotic leak', E), c('Sump syndrome: debris in the distal duct causing cholangitis or pancreatitis', L), c('Anastomotic stricture', L), c('Reflux cholangitis', L)],
    redFlags: ['Cholangitis or pancreatitis after CDD: ERCP via the anastomosis or papilla to clear the sump'],
    tellConsultant: ['Surgical or EUS-guided (LAMS) choledochoduodenostomy']
  },
  ccyst: {
    access: [BILIARY_ACCESS_ROUX],
    imaging: [PNEUMOBILIA, 'A residual intrapancreatic cyst remnant may be visible on MRCP'],
    complications: [c('HJ leak', E), c('HJ stricture, stones and cholangitis', L), ROUX_HERNIA, c('Cholangiocarcinoma in remaining ducts or a remnant cyst, even years later', L)],
    redFlags: [HJ_CHOLANGITIS, 'New jaundice, weight loss or a biliary mass years after cyst excision: evaluate for cancer'],
    tellConsultant: ['Lifelong imaging and liver test surveillance is usually advised']
  },
  hd: {
    access: ['The hepaticoduodenostomy is usually reachable with a standard endoscope in the duodenum'],
    imaging: [PNEUMOBILIA],
    complications: [c('Anastomotic leak', E), c('Reflux of duodenal contents: cholangitis', L), c('Bile reflux gastritis', L), c('Anastomotic stricture', L), c('Residual cancer risk if done for a choledochal cyst', L)],
    redFlags: ['Recurrent cholangitis with a patent anastomosis: reflux cholangitis, may need conversion to Roux-en-Y'],
    tellConsultant: ['Indication and surveillance plan']
  },
  hilar: {
    access: ['Several separate HJs on a Roux limb: PTC is often the most reliable access; enteroscopy can reach some anastomoses'],
    imaging: [PNEUMOBILIA, 'Segmental duct dilation in one part of the liver suggests a single anastomotic stricture or tumor recurrence'],
    complications: [c('Post-hepatectomy liver failure', E), c('Bile leak from anastomoses or the cut surface', E), c('Cholangitis and liver abscess', A), c('Multiple HJ strictures', L), c('Tumor recurrence', L), ROUX_HERNIA],
    redFlags: ['Rising bilirubin and INR in the first postoperative week: liver failure; HPB team now', HJ_CHOLANGITIS],
    tellConsultant: ['Extent of liver resection and number of ductal anastomoses']
  },
  kasai: {
    access: [BILIARY_ACCESS_ROUX, 'Adults who had a Kasai in infancy usually have cirrhosis and portal hypertension; many need transplant evaluation'],
    imaging: ['Cirrhotic liver with splenomegaly; intrahepatic bile lakes may appear as cysts'],
    complications: [c('Recurrent cholangitis', A), c('Portal hypertension and variceal bleeding', L), c('Intrahepatic bile lakes and abscess', L), c('Cirrhosis and hepatocellular carcinoma', L)],
    redFlags: ['Fever with rising bilirubin: cholangitis; treat early', 'Adult survivor with decompensation: refer to a transplant center'],
    tellConsultant: ['Transition records from pediatric hepatology if available']
  },
  chole: {
    access: ['After standard cholecystectomy, ERCP is unaffected; a bile leak is usually treated by ERCP with sphincterotomy and/or a stent'],
    imaging: ['A small amount of fluid in the gallbladder fossa is common early; a growing collection or bile on HIDA scan means a leak', 'Clips at the cystic duct are seen on CT; a clip across the common duct with upstream dilation suggests injury'],
    complications: [c('Bile leak from the cystic stump or a duct of Luschka', E), c('Bile duct injury (transection, clipping, stricture)', E), c('Retained common bile duct stones', A), c('Stones in a remnant gallbladder after subtotal cholecystectomy', L), c('Late bile duct stricture after injury', L)],
    redFlags: ['Jaundice, pain or fever in the first weeks after cholecystectomy: imaging and liver tests now; suspected major duct injury goes to an HPB center rather than repair by the original team', 'Bile in a drain or bilious ascites: ERCP and drainage'],
    tellConsultant: ['Operative note: complete vs subtotal (fenestrating or reconstituting), intraoperative cholangiogram, drain']
  },
  eusbd: {
    access: ['EUS-CDS: the LAMS in the duodenal bulb can be entered with a scope; EUS-HGS: a stent runs from the stomach into the left hepatic duct; EUS-GBD: a LAMS from the duodenum or stomach into the gallbladder'],
    imaging: [PNEUMOBILIA, 'Stents visible on CT and X-ray; contrast in the duct on CT can come from the bowel through the stent'],
    complications: [c('Bile leak or peritonitis from stent misdeployment', E), c('Stent migration (HGS especially)', A), c('Food impaction in the LAMS with cholangitis', L), c('Tumor ingrowth with recurrent obstruction', L)],
    redFlags: ['Fever and rising bilirubin with a LAMS: food or tumor occlusion; endoscopy to clear or replace it', 'Abdominal pain with peritonism within days: stent misdeployment'],
    tellConsultant: ['Which route (CDS, HGS, GBD) was used; the papilla may also have a stent']
  },

  // ---------------- transplant ----------------
  ltd2d: {
    access: ['Standard ERCP reaches the duct-to-duct anastomosis through the native papilla (the usual way to treat strictures and leaks)', 'Doppler ultrasound is the first test for the hepatic artery'],
    imaging: ['Hepatic artery thrombosis on Doppler (absent arterial flow) threatens the bile ducts', 'A narrowing at the duct-to-duct anastomosis is common on MRCP; diffuse irregular intrahepatic strictures suggest ischemic (non-anastomotic) injury'],
    complications: [c('Bile leak', E), c('Hepatic artery thrombosis', E), c('Anastomotic stricture', L), c('Non-anastomotic (ischemic) strictures, casts and stones', L), c('Rejection and recurrent disease', A)],
    redFlags: ['Rising liver tests in a recent transplant: Doppler ultrasound the same day, then the transplant team', 'Fever or new jaundice on immunosuppression: cholangitis or infection, early cultures and imaging'],
    tellConsultant: ['Transplant center contact, immunosuppressants and levels', 'Check drug interactions with tacrolimus or cyclosporine (azoles, macrolides, some antiepileptics)']
  },
  ltroux: {
    access: ['The biliary anastomosis is on a Roux limb: enteroscopy-assisted ERCP or PTC; the papilla drains only the pancreas'],
    imaging: [PNEUMOBILIA, 'Doppler for the hepatic artery as after any liver transplant'],
    complications: [c('Bile leak at the HJ', E), c('Hepatic artery thrombosis', E), c('HJ stricture and cholangitis', L), c('Non-anastomotic strictures (and recurrent PSC if that was the indication)', L), ROUX_HERNIA],
    redFlags: ['Rising liver tests: Doppler ultrasound and transplant team', HJ_CHOLANGITIS],
    tellConsultant: ['Transplant center contact and immunosuppression; check drug interactions']
  },
  ldlt: {
    access: ['Duct-to-duct reconstruction: standard ERCP, but strictures are often multiple and harder to treat; Roux reconstruction: enteroscopy or PTC'],
    imaging: ['Partial graft with a cut surface; small fluid collections along the cut surface are common early', 'Doppler for the hepatic artery and hepatic venous outflow'],
    complications: [c('Bile leak from the cut surface or an anastomosis', E), c('Small-for-size graft: cholestasis, ascites', E), c('Vascular thrombosis or outflow obstruction', E), c('Multiple biliary strictures', L), ROUX_HERNIA],
    redFlags: ['Rising bilirubin with ascites in the first weeks: small-for-size syndrome or outflow problem; transplant team now'],
    tellConsultant: ['Graft type (right lobe, left lobe, split) and number of duct anastomoses']
  },

  // ---------------- hepatic & portal ----------------
  tips: {
    access: ['Paracentesis, EGD and ERCP are unaffected', 'Doppler ultrasound is the first test for shunt function'],
    imaging: ['Stent from a hepatic vein to a portal branch on X-ray or CT', 'On Doppler, low velocity in the shunt or return of hepatofugal flow in portal branches suggests dysfunction; compare with the baseline post-TIPS study'],
    complications: [c('Hepatic encephalopathy', A), c('Worsening liver function or acute liver failure after TIPS', E), c('Heart failure from increased venous return', E), c('Shunt stenosis or thrombosis: recurrent ascites or bleeding', L), c('TIPS infection (endotipsitis) or hemolysis', A)],
    redFlags: ['Recurrent ascites or variceal bleeding after TIPS: Doppler, then IR for venography and revision', 'New confusion: treat precipitants and encephalopathy; refractory cases may need shunt reduction'],
    tellConsultant: ['Date and indication, and the post-TIPS portosystemic gradient if known']
  },
  dsrs: {
    access: ['Paracentesis, EGD and ERCP are unaffected; the splenorenal anastomosis is reached only by IR via the left renal vein'],
    imaging: ['Splenic vein joined to the left renal vein on CT or Doppler; the portal vein should still carry mesenteric flow to the liver'],
    complications: [c('Shunt thrombosis with rebleeding', E), c('Chylous ascites (lymphatic disruption)', E), c('Loss of selectivity over time, with encephalopathy', L)],
    redFlags: ['Variceal rebleeding after DSRS: Doppler or CT for shunt thrombosis'],
    tellConsultant: ['Surgical shunts are uncommon now; ask the HPB or transplant team for the operative details']
  },
  mesocaval: {
    access: ['Paracentesis, EGD and ERCP are unaffected; the graft can be reached by IR from the IVC'],
    imaging: ['Short prosthetic graft between SMV and IVC on CT; reduced portal flow to the liver'],
    complications: [c('Graft thrombosis with rebleeding', A), c('Hepatic encephalopathy', L), c('Progressive liver failure', L)],
    redFlags: ['Rebleeding or new ascites: imaging for graft thrombosis', 'Confusion: treat as hepatic encephalopathy'],
    tellConsultant: ['Liver transplant candidacy (a total shunt affects later transplant surgery)']
  },
  brto: {
    access: ['EGD is unaffected and is used to watch esophageal varices after the procedure'],
    imaging: ['Embolic material (plug, coils or sclerosant cast) in the gastrorenal shunt on CT'],
    complications: [c('Worsening esophageal varices, ascites or hydrothorax as portal pressure rises', L), c('Sclerosant effects: hemoglobinuria, renal injury, fever', E), c('Portal vein thrombosis', E), c('Shunt recanalization with recurrent gastric varices', L)],
    redFlags: ['New or worsening ascites, or bleeding esophageal varices weeks to months after BRTO: portal pressure has risen; EGD and hepatology review'],
    tellConsultant: ['Plan for surveillance EGD after BRTO']
  },
  hepatectomy: {
    access: ['Standard EGD and ERCP; ERCP is the usual treatment for a postoperative bile leak'],
    imaging: ['Small fluid collections at the cut surface are common early; a growing collection is a biloma or abscess', 'Regeneration enlarges the remnant over weeks'],
    complications: [c('Post-hepatectomy liver failure: rising bilirubin and INR', E), c('Bile leak and biloma', E), c('Hemorrhage', E), c('Portal vein thrombosis', E), c('Remnant duct stricture', L)],
    redFlags: ['Rising bilirubin and INR after day 3–5, or new ascites and confusion: liver failure; HPB team now', 'Bilious drain output or fever with a collection: CT and ERCP or drainage'],
    tellConsultant: ['Extent of resection and pre-existing liver disease']
  }
};

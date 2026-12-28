/* IM Pharmacology Atlas: animations (SMIL particles), loaded before im-pharm-atlas.js.
   - "Watch it work": on the signature maps, each class with a spec gets Without drug / With drug buttons. Particles ride
     animateMotion along the pathway; with the drug, streams the drug blocks stop at its target and fade, streams it boosts
     run denser, and drug particles travel from the badge to the target.
   - "Physiology in motion": explorer views and maps show normal flow along the scene's arrows (or the map's streams).
   - Everything starts paused. Each bar has Play/Pause (it shares state with the figure's own Pause button and the site-wide
     Play all / Pause all, which is remembered), and prefers-reduced-motion gets fewer, slower particles.
   Public: window.IMPharmAnim = { map(fig, svg, id), select(fig, cid), scene(fig, svg, scene) }. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- particle kinds */
  var KIND = {
    ion: ['Ions', '<circle r="3.6"/>'],
    water: ['Water', '<path d="M0,-5 C3,-1 4,1 4,2.5 A4,4 0 0 1 -4,2.5 C-4,1 -3,-1 0,-5 Z"/>'],
    glucose: ['Glucose', '<path d="M-4.5,0 L-2.3,-4 L2.3,-4 L4.5,0 L2.3,4 L-2.3,4 Z"/>'],
    factor: ['Clotting factors', '<path d="M0,-5 L5,0 L0,5 L-5,0 Z"/>'],
    platelet: ['Platelets', '<ellipse rx="6" ry="3.4"/>'],
    catechol: ['Catecholamine', '<path d="M0,-5 L4.6,3.6 L-4.6,3.6 Z"/>'],
    cytokine: ['Cytokines and mediators', '<path d="M0,-5.5 L1.4,-1.4 L5.5,0 L1.4,1.4 L0,5.5 L-1.4,1.4 L-5.5,0 L-1.4,-1.4 Z"/>'],
    hormone: ['Hormones and peptides', '<rect x="-3.8" y="-3.8" width="7.6" height="7.6" rx="2"/>'],
    bacteria: ['Bacteria', '<rect x="-6" y="-2.8" width="12" height="5.6" rx="2.8"/>'],
    blood: ['Red cells', '<circle r="4.4"/><circle class="pk-in" r="1.6"/>'],
    air: ['Air', '<circle class="pk-ring" r="4"/>'],
    signal: ['Nerve signal', '<path d="M-5,0 L-1.5,-4 L0,0 L1.5,4 L5,0"/>'],
    drug: ['Drug', '<circle r="4.6"/><circle class="pk-in" r="1.8"/>']
  };
  function shape(k) { return '<g class="pk pk-' + k + '">' + (KIND[k] || KIND.hormone)[1] + '</g>'; }
  function swatch(k) { return '<span class="pk-key"><svg viewBox="-7 -7 14 14" width="14" height="14" aria-hidden="true" focusable="false">' + shape(k) + '</svg>' + (KIND[k] || KIND.hormone)[0] + '</span>'; }

  /* ---------------------------------------------------------------- streams and class specs on the signature maps
     stream: [path, kind, particles, seconds]. Class effect on a stream: block (stops at `at`), less, more, restore (blocked
     without the drug, flowing with it), new (only with the drug). */
  var MAP = {
    mapHF: {
      kinds: ['hormone', 'catechol', 'ion'], cap: 'Angiotensin II, aldosterone and norepinephrine drive the harmful loops; natriuretic peptides and NO make protective cGMP; the kidney reclaims sodium.',
      streams: {
        ang: ['M120,118 L120,312', 'hormone', 5, 5], aldo: ['M130,330 L250,330 L250,384', 'hormone', 3, 3.6], brady: ['M142,210 L196,210', 'hormone', 2, 2.2],
        sns: ['M490,118 L490,140 L470,164 L406,200', 'catechol', 4, 3.4], fi: ['M500,192 L500,246', 'ion', 3, 2], nka: ['M595,192 L595,248', 'ion', 3, 2],
        np: ['M730,118 L730,156', 'hormone', 2, 1.8], nep: ['M786,100 L848,106', 'hormone', 3, 2], cg: ['M740,188 C800,200 850,214 872,226', 'hormone', 2, 2.4],
        no: ['M728,240 L846,240', 'hormone', 3, 2.4], sg: ['M420,386 L420,436', 'ion', 3, 2], nk: ['M620,386 L620,436', 'ion', 3, 2]
      },
      cls: {
        acei: { cap: 'An ACE inhibitor stops angiotensin II being made, and bradykinin is no longer broken down (cough, angioedema).', fx: { ang: ['block', 120, 210], aldo: ['less'], brady: ['more'] } },
        arb: { cap: 'An ARB lets angiotensin II form but blocks it at the AT1 receptor; aldosterone release falls.', fx: { ang: ['block', 120, 318], aldo: ['less'] } },
        arni: { cap: 'Sacubitril stops neprilysin breaking natriuretic peptides down, so more cGMP forms; valsartan blocks AT1.', fx: { nep: ['block', 840, 106], cg: ['more'], ang: ['block', 120, 318] } },
        mra: { cap: 'An MRA blocks aldosterone at the mineralocorticoid receptor: less sodium retention and fibrosis.', fx: { aldo: ['block', 250, 388] } },
        bb: { cap: 'A β-blocker stops norepinephrine acting on β1: slower rate, less renin, less remodelling.', fx: { sns: ['block', 410, 198] } },
        ivab: { cap: 'Ivabradine slows the funny current in the sinus node, so the heart rate falls with no change in contractility.', fx: { fi: ['less'] } },
        dig: { cap: 'Digoxin blocks the sodium–potassium pump; more sodium stays inside, so more calcium stays and contraction strengthens.', fx: { nka: ['block', 595, 222] } },
        hisdn: { cap: 'Isosorbide dinitrate donates NO (more cGMP, venodilation); hydralazine dilates arterioles.', fx: { no: ['more'] } },
        veric: { cap: 'Vericiguat stimulates soluble guanylate cyclase directly, so more cGMP forms even when NO is low.', fx: { no: ['more'] } },
        sglt2: { cap: 'An SGLT2 inhibitor stops glucose and sodium reabsorption in the proximal tubule: natriuresis and glucosuria.', fx: { sg: ['block', 420, 410] } },
        loop: { cap: 'A loop diuretic blocks NKCC2 in the thick ascending limb, the strongest natriuresis of any diuretic.', fx: { nk: ['block', 620, 410] } }
      }
    },
    mapCoag: {
      kinds: ['hormone', 'platelet', 'factor'], cap: 'Thromboxane, ADP and thrombin activate platelets into a plug; the liver’s factors run the cascade from Xa to thrombin to fibrin.',
      streams: {
        tx: ['M102,110 L212,112 C250,120 270,140 280,156', 'hormone', 4, 3.2], adp: ['M110,182 L276,184', 'hormone', 4, 3], thr: ['M118,250 L160,248 C220,240 250,220 274,204', 'hormone', 3, 3],
        plug: ['M310,218 L310,346', 'platelet', 4, 3.2], vk: ['M537,140 C610,140 680,160 734,168', 'factor', 3, 3], tf: ['M700,118 L748,150', 'factor', 2, 1.6],
        ix: ['M840,118 L776,150', 'factor', 2, 1.6], x2: ['M760,196 L760,234', 'factor', 2, 1.4], fib: ['M760,286 L760,326', 'factor', 2, 1.4],
        atx: ['M620,246 L736,180', 'drug', 0, 2.4], ati: ['M624,260 L732,260', 'drug', 0, 2.2], plg: ['M890,384 L890,364', 'factor', 1, 1.2], pl: ['M868,340 L818,340', 'factor', 0, 1.6]
      },
      cls: {
        asa: { cap: 'Aspirin permanently blocks platelet COX-1, so no thromboxane A2 is made for the platelet’s whole life.', fx: { tx: ['block', 108, 110], plug: ['less'] } },
        p2y12: { cap: 'A P2Y12 inhibitor stops ADP activating the platelet.', fx: { adp: ['block', 150, 182], plug: ['less'] } },
        par1: { cap: 'Vorapaxar blocks thrombin’s platelet receptor, PAR-1.', fx: { thr: ['block', 150, 250], plug: ['less'] } },
        gp: { cap: 'A GP IIb/IIIa inhibitor blocks the final common receptor, so fibrinogen cannot bridge platelets.', fx: { plug: ['block', 310, 256] } },
        pde3i: { cap: 'Cilostazol blocks PDE3, so cAMP stays high and platelets activate less (it also dilates arteries).', fx: { plug: ['less'] } },
        ufh: { cap: 'Heparin supercharges antithrombin against both Xa and thrombin, so less fibrin forms.', fx: { atx: ['new'], ati: ['new'], x2: ['less'], fib: ['less'] } },
        lmwh: { cap: 'LMWH makes antithrombin inhibit mainly Xa, so less thrombin forms.', fx: { atx: ['new'], x2: ['less'] } },
        fonda: { cap: 'Fondaparinux binds antithrombin and inhibits only Xa.', fx: { atx: ['new'], x2: ['less'] } },
        warf: { cap: 'Warfarin blocks VKOR, so the liver releases non-functional factors II, VII, IX and X.', fx: { vk: ['block', 600, 145] } },
        xai: { cap: 'A direct Xa inhibitor blocks factor Xa, so prothrombin is not converted to thrombin.', fx: { x2: ['block', 760, 200] } },
        dti: { cap: 'A direct thrombin inhibitor blocks thrombin, so fibrinogen is not converted to fibrin.', fx: { fib: ['block', 760, 290] } },
        lytic: { cap: 'A plasminogen activator turns plasminogen into plasmin, which dissolves fibrin.', fx: { plg: ['more'], pl: ['new'] } },
        txa: { cap: 'Tranexamic acid stops plasminogen binding fibrin, so the clot is protected.', fx: { plg: ['block', 890, 376] } },
        prot: { cap: 'Protamine binds heparin and neutralises it: the cascade runs again.', fx: { ati: ['restore'], fib: ['restore', 760, 290] } },
        pcc: { cap: 'Vitamin K and 4-factor PCC replace working vitamin K-dependent factors.', fx: { vk: ['restore', 600, 145] } },
        idaru: { cap: 'Idarucizumab binds dabigatran within minutes: thrombin works again.', fx: { fib: ['restore', 760, 290] } },
        andex: { cap: 'Andexanet is a decoy Xa that soaks up Xa inhibitors: real Xa works again.', fx: { x2: ['restore', 760, 200] } }
      }
    },
    mapDM: {
      kinds: ['glucose', 'hormone', 'ion'], cap: 'After a meal incretins boost insulin; insulin moves glucose into muscle and fat and holds back the liver; the kidney reclaims filtered glucose.',
      streams: {
        inc: ['M372,116 L314,140', 'hormone', 2, 1.8], deg: ['M456,122 L540,160', 'hormone', 2, 2], brain: ['M468,100 C560,86 640,92 728,120', 'hormone', 3, 3.6],
        ins: ['M206,222 C420,200 640,250 720,378', 'hormone', 4, 5], liv: ['M232,380 L446,326', 'glucose', 4, 3.6], up: ['M536,320 L716,392', 'glucose', 4, 3.6],
        filt: ['M478,356 L478,404', 'glucose', 2, 1.6], reab: ['M502,404 L502,358', 'glucose', 2, 1.6], katp: ['M80,108 L80,160', 'ion', 2, 1.6]
      },
      cls: {
        metf: { cap: 'Metformin lowers hepatic glucose output.', fx: { liv: ['less'] } },
        sglt2: { cap: 'An SGLT2 inhibitor stops the kidney reclaiming filtered glucose, so it leaves in the urine.', fx: { reab: ['block', 502, 392] } },
        glp1ra: { cap: 'A GLP-1 receptor agonist boosts glucose-dependent insulin release and signals satiety to the brain.', fx: { inc: ['more'], ins: ['more'], brain: ['more'], up: ['more'] } },
        tirz: { cap: 'Tirzepatide activates GIP and GLP-1 receptors: more insulin, much more satiety.', fx: { inc: ['more'], ins: ['more'], brain: ['more'], up: ['more'] } },
        dpp4i: { cap: 'A DPP-4 inhibitor stops incretins being broken down, so more reach the islet.', fx: { deg: ['block', 500, 142], inc: ['more'], ins: ['more'] } },
        su: { cap: 'A sulfonylurea closes the β-cell KATP channel, so insulin is released whatever the glucose (hypoglycemia risk).', fx: { katp: ['block', 80, 130], ins: ['more'] } },
        tzd: { cap: 'Pioglitazone activates PPARγ and makes muscle and fat more sensitive to insulin.', fx: { up: ['more'] } },
        insulin: { cap: 'Injected insulin acts on the insulin receptor: more uptake into muscle and fat, less liver output.', fx: { up: ['more'], liv: ['less'] } }
      }
    },
    mapAir: {
      kinds: ['catechol', 'signal', 'cytokine'], cap: 'Epinephrine relaxes airway smooth muscle; vagal acetylcholine and leukotrienes constrict it; type 2 cytokines drive eosinophils, mucus and IgE.',
      streams: {
        b2: ['M100,118 L100,166 C110,230 170,262 196,278', 'catechol', 2, 3], m3: ['M220,118 L220,278', 'signal', 3, 2.8], lt: ['M340,118 L340,166 C330,230 280,262 262,278', 'cytokine', 3, 3],
        cells: ['M120,456 C180,506 300,506 360,452', 'cytokine', 3, 3.2], ts: ['M580,118 L580,146', 'cytokine', 1, 1], t1: ['M620,174 L688,222', 'cytokine', 2, 1.6],
        t5: ['M686,264 L604,316', 'cytokine', 2, 1.6], il5: ['M580,344 L580,394', 'cytokine', 2, 1.5], t4: ['M738,262 L808,306', 'cytokine', 2, 1.6],
        il4: ['M830,334 L830,402', 'cytokine', 2, 1.5], ige: ['M800,492 L670,492', 'cytokine', 3, 2.2]
      },
      cls: {
        saba: { cap: 'A β2 agonist relaxes airway smooth muscle within minutes.', fx: { b2: ['more'] } },
        laba: { cap: 'A long-acting β2 agonist keeps airway smooth muscle relaxed for 12–24 hours.', fx: { b2: ['more'] } },
        lama: { cap: 'A muscarinic antagonist blocks vagal acetylcholine at M3, so the airway does not constrict.', fx: { m3: ['block', 220, 142] } },
        ltra: { cap: 'Montelukast blocks leukotrienes at the CysLT1 receptor.', fx: { lt: ['block', 340, 142] } },
        ics: { cap: 'An inhaled corticosteroid switches off inflammatory genes: fewer cytokines and eosinophils.', fx: { cells: ['less'], t5: ['less'], t4: ['less'] } },
        pde4: { cap: 'Roflumilast blocks PDE4 in inflammatory cells and damps neutrophilic inflammation.', fx: { cells: ['less'] } },
        antiige: { cap: 'Anti-IgE mops up free IgE so it cannot arm mast cells.', fx: { ige: ['block', 780, 492] } },
        antiil5: { cap: 'Anti-IL-5 stops IL-5 driving eosinophils.', fx: { il5: ['block', 580, 366] } },
        antiil4r: { cap: 'Anti-IL-4Rα blocks IL-4 and IL-13: less mucus, IgE and FeNO.', fx: { il4: ['block', 830, 356] } },
        antitslp: { cap: 'Anti-TSLP blocks the epithelial alarmin at the top of the cascade.', fx: { t1: ['block', 640, 188] } }
      }
    }
  };

  /* explorer views: particle kind and caption for normal flow along the scene's arrows */
  var SCENE = {
    body: ['blood', 'Blood leaves the heart, perfuses each organ and returns.', [['M200,250 L200,420 L176,500', 'blood', 4, 4], ['M200,420 L224,500', 'blood', 2, 2], ['M210,416 L210,252', 'blood', 3, 3.6]]], bp: ['blood', 'Blood pressure is cardiac output times vascular resistance; the kidney sets the volume.'],
    hf: ['hormone', 'A failing heart switches on RAAS and the sympathetic system, which load it further.'], ap: ['ion', 'Sodium enters in phase 0, calcium holds the plateau and potassium repolarises.', [['M40,240 L80,240 L84,90 L96,110 C130,112 190,116 220,124 C250,140 270,220 300,240 L380,240', 'signal', 1, 3], ['M424,232 C460,228 486,214 500,200 L512,110 C530,120 560,160 580,232 C616,228 642,214 656,200 L668,110 C686,120 712,160 732,232', 'signal', 1, 3], ['M84,280 L84,322', 'ion', 2, 1.2], ['M160,280 L160,322', 'ion', 2, 1.6], ['M272,322 L272,280', 'ion', 2, 1.6], ['M470,280 L470,322', 'ion', 2, 1.8], ['M540,280 L540,322', 'ion', 2, 1.6]]],
    o2: ['blood', 'Coronary blood flow supplies oxygen; rate, contractility and wall stress set demand.', [['M560,50 C610,60 650,90 700,120', 'blood', 4, 3]]], ldl: ['hormone', 'LDL is taken up by liver LDL receptors and cholesterol is made from acetyl-CoA.'],
    nephron: ['water', 'Filtrate runs down the nephron; each segment reclaims sodium and water.', [['M112,96 C160,80 200,110 240,96 C280,82 300,104 320,112 C330,180 332,260 336,350 C344,386 380,386 388,350 L398,150 C430,96 500,90 540,112 C600,120 640,150 650,200 L660,420', 'water', 9, 12], ['M20,70 C40,72 50,80 56,86', 'blood', 2, 1.4]]], glom: ['water', 'Plasma is filtered across the glomerular barrier into Bowman’s space.'],
    gutk: ['ion', 'Potassium is absorbed by the gut, shifted into cells and excreted by the kidney.'], mineral: ['ion', 'Phosphate, calcium, vitamin D and PTH move between gut, kidney and bone.'],
    coag: ['factor', 'The cascade amplifies: each activated factor activates the next, ending in thrombin and fibrin.'], platelet: ['hormone', 'Thromboxane, ADP and thrombin activate the platelet; fibrinogen bridges platelets.'],
    lysis: ['factor', 'Plasminogen becomes plasmin, which dissolves fibrin.'], airway: ['air', 'Air flows through the airway; smooth muscle tone sets its calibre.'],
    pv: ['blood', 'Blood flows through the pulmonary arteries past the alveoli.'], dm: ['glucose', 'Glucose enters the β-cell, closes KATP and triggers insulin release.', [['M190,106 C260,160 300,240 316,318', 'hormone', 3, 3], ['M200,330 C240,300 280,310 312,336', 'glucose', 3, 2.6], ['M600,300 L600,318', 'glucose', 1, 1], ['M600,354 L600,378', 'glucose', 1, 1.2]]],
    thyroid: ['hormone', 'Iodide is trapped, organified by TPO and released as T4 and T3.'], hpa: ['hormone', 'CRH drives ACTH, ACTH drives cortisol, and cortisol feeds back.'],
    bone: ['ion', 'Osteoclasts resorb bone and osteoblasts rebuild it.'], bug: ['hormone', 'The bacterium builds its wall, copies DNA and makes proteins on its ribosomes.'],
    fungus: ['hormone', 'The fungus makes ergosterol for its membrane and glucan for its wall.'], virus: ['hormone', 'The virus enters, copies its genome, assembles and buds.'],
    immune: ['cytokine', 'Antigen-presenting cells activate T cells, which release cytokines.'], synapse: ['signal', 'Transmitter is released into the cleft and binds receptors on the next cell.'],
    urate: ['hormone', 'Purines become urate; the kidney excretes it; crystals trigger inflammation.'], pressor: ['catechol', 'Catecholamines, vasopressin and angiotensin II act on vessel and heart receptors.', [['M70,80 L70,112', 'catechol', 2, 1.2], ['M190,80 L190,112', 'hormone', 2, 1.2], ['M300,80 L300,112', 'hormone', 2, 1.2], ['M70,148 C90,220 150,250 170,260', 'signal', 2, 2], ['M190,148 L194,258', 'signal', 2, 2], ['M300,148 C290,220 240,250 224,260', 'signal', 2, 2], ['M470,80 L470,112', 'catechol', 2, 1.2], ['M470,148 C500,220 540,250 556,260', 'signal', 2, 2]]],
    ici: ['cytokine', 'Checkpoints PD-1 and CTLA-4 put brakes on activated T cells.', [['M110,130 L190,130', 'cytokine', 2, 1.8], ['M110,190 L190,190', 'cytokine', 2, 1.8], ['M130,340 L234,340', 'cytokine', 2, 2], ['M130,400 L234,400', 'cytokine', 2, 2], ['M512,192 L600,150', 'cytokine', 2, 1.8]]], emesis: ['signal', 'Signals from the gut and the chemoreceptor zone reach the vomiting centre.'],
    marrow: ['blood', 'Growth factors drive stem cells to neutrophils, red cells and platelets.'], kinin: ['cytokine', 'Kallikrein releases bradykinin, which opens vessels and causes swelling.'],
    mast: ['cytokine', 'Mast cells release histamine and leukotrienes.'],
    giTrunk: ['blood', 'Portal blood carries absorbed nutrients from the gut to the liver; bile and pancreatic juice drain into the duodenum.'],
    giGland: ['ion', 'Histamine, acetylcholine and gastrin drive the parietal cell; the proton pump moves H⁺ into the gland lumen.'],
    giGerd: ['ion', 'Acid from the post-meal pocket refluxes across a relaxed lower oesophageal sphincter.'],
    giMotility: ['signal', 'Enteric neurons release acetylcholine onto gastric smooth muscle; dopamine holds them back.'],
    giEmesis: ['signal', 'Signals from the gut, the chemoreceptor trigger zone and the vestibular system reach the vomiting centre.'],
    giWall: ['water', 'Colonocytes move sodium, chloride and water; enteric nerves drive secretion and motility.'],
    giHe: ['bacteria', 'Colonic bacteria make ammonia, which bypasses a cirrhotic liver and reaches the brain.'],
    giPortal: ['blood', 'Splanchnic blood flow enters a high-resistance portal system and is diverted into varices.'],
    giNephron: ['ion', 'In cirrhosis the kidney retains sodium under aldosterone, feeding ascites.'],
    giPancreas: ['factor', 'Pancreatic enzymes reach the duodenum and digest fat, protein and starch.'],
    giBiliary: ['hormone', 'The liver secretes bile acids and cholesterol into bile, which the gallbladder stores and concentrates.'],
    seizure: ['signal', 'Action potentials open sodium then calcium channels; glutamate excites and GABA inhibits the next neuron.'],
    trigem: ['signal', 'The trigeminal nerve releases CGRP onto meningeal vessels, which dilate and send pain signals back.'],
    nigro: ['hormone', 'Levodopa is absorbed, crosses the blood–brain barrier and becomes dopamine in the striatum.'],
    cholin: ['signal', 'Acetylcholine is released and broken down by cholinesterase; APP is cut into amyloid-β.'],
    nmj: ['signal', 'Acetylcholine crosses the cleft to the end-plate receptors; FcRn recycles IgG back to the blood.'],
    ms: ['cytokine', 'Lymphocytes leave the lymph node, circulate, cross the blood–brain barrier and attack myelin.'],
    mono: ['signal', 'Serotonin and noradrenaline are released into the cleft and taken back up by their transporters.'],
    dapath: ['signal', 'Dopamine neurons project from the midbrain and hypothalamus along four pathways.'],
    erythro: ['blood', 'Iron is absorbed, carried on transferrin to the marrow and built into red cells.'],
    benignheme: ['factor', 'Factor VIIIa bridges IXa and X; endothelium releases vWF; platelets bind vWF in TTP.'],
    immheme: ['cytokine', 'Antibody-coated platelets are cleared in the spleen; the marrow makes new ones; complement attacks PNH red cells.'],
    cellcycle: ['signal', 'Cells move from G1 through S, G2 and mitosis.'],
    signal: ['signal', 'Growth signals run from surface receptors through kinases to the nucleus.'],
    hormonc: ['hormone', 'GnRH drives LH and FSH, which drive sex hormone production; hormones reach receptors in cancer cells.'],
    tbcell: ['bacteria', 'Mycobacteria build a waxy cell wall, transcribe and translate genes and make ATP inside macrophages.'],
    parasite: ['blood', 'The malaria parasite digests haemoglobin and must detoxify haem; worms and RSV have their own targets.'],
    tcellact: ['cytokine', 'Antigen, co-stimulation and IL-2 drive calcineurin, NFAT and mTOR signals to clonal T-cell expansion.'],
    alkali: ['ion', 'Alkali is absorbed, citrate becomes bicarbonate in the liver, and the CKD kidney excretes too little acid.'],
    sle: ['cytokine', 'Interferon from dendritic cells, B-cell survival signals and immune complexes drive lupus; C5a amplifies neutrophils in vasculitis.'],
    myocard: ['hormone', 'Myosin pulls on actin; the liver makes TTR, which can split and misfold into amyloid; NLRP3 releases IL-1β.'],
    pitpara: ['hormone', 'Hypothalamic signals restrain pituitary hormones; GH drives liver IGF-1; PTH drives calcitriol production.'],
    gonadal: ['hormone', 'GnRH drives LH and FSH, which drive the gonads; sex hormones act on their target tissues.'],
    liverbile: ['hormone', 'Nuclear receptors set bile acid and fat metabolism; bile flows down the duct; fat and inflammation drive MASH fibrosis.'],
    eoe: ['cytokine', 'Th2 cytokines act on the epithelium, which releases eotaxin-3 and draws in eosinophils.'],
    pilo: ['hormone', 'Androgens drive sebum; plugged follicles feed bacteria, which trigger inflammation.'],
    adskin: ['cytokine', 'Th2 cells release IL-13, IL-4 and IL-31, which act on skin and itch nerves.'],
    psoskin: ['cytokine', 'Dendritic cells release IL-23, which drives Th17 cells to release IL-17 onto keratinocytes.'],
    shocksteroid: ['hormone', 'Cortisol acts on vascular smooth muscle; mineralocorticoids act on the collecting duct.'],
    htnemerg: ['signal', 'Sympathetic outflow drives β1 receptors; NO drives cGMP in arteriolar smooth muscle.'],
    tgscene: ['blood', 'Fatty acids flow to the liver, VLDL is secreted, and lipoprotein lipase clears triglyceride.'],
    cfsmoke: ['ion', 'Chloride leaves through CFTR; cAMP relaxes airway muscle; nicotine drives dopamine release.'],
    igascene: ['cytokine', 'Gut-made IgA1 forms complexes that lodge in the mesangium and switch on complement.'],
    renanemia: ['hormone', 'HIF switches on EPO, EPO drives red-cell production, and hepcidin limits iron supply.'],
    appetite: ['hormone', 'POMC and GLP-1 signals tell the brain the body is full; lipase digests dietary fat.'],
    gutglu: ['hormone', 'Brush-border enzymes release glucose; amylin slows the stomach; glucagon releases liver glucose.'],
    bone2: ['hormone', 'Vitamin D is activated in liver and kidney; calcium is absorbed in the gut; estrogen restrains bone resorption.'],
    endotgt: ['cytokine', 'T cells attack islets; IGF-1R signalling swells the orbit; CRF drives ACTH.'],
    virus2: ['bacteria', 'Viral genomes are copied, packaged and released; each step is a drug target.'],
    fungus2: ['signal', 'Squalene is converted step by step to ergosterol, which builds the fungal membrane.'],
    painpath: ['signal', 'Prostaglandins sensitise nerves, signals climb the spinal cord, and descending pathways damp them.'],
    mood2: ['signal', 'Glutamate bursts, GABA-A inhibition and serotonin signalling shape mood.'],
    muscvmat: ['signal', 'Acetylcholine acts on central and peripheral muscarinic receptors; VMAT2 loads dopamine into vesicles.'],
    motorn: ['ion', 'Glutamate and oxidative stress injure motor neurons; SMN2 splicing sets SMN protein levels.'],
    aqp4: ['cytokine', 'B cells become plasmablasts that make AQP4 antibody, which activates complement on astrocytes.'],
    redcell: ['blood', 'Red cells mature in the marrow; transfused iron builds up; complement attacks unprotected PNH cells.'],
    adctce: ['signal', 'An ADC is taken into the tumour cell; a T-cell engager links T cell and tumour; DNA breaks trigger death.'],
    rasraf: ['signal', 'Growth signals pass from ALK through KRAS, BRAF and MEK to ERK; VEGF drives new vessels.'],
    gutwall2: ['signal', 'Opioids slow the gut through μ receptors; serotonin speeds it through 5-HT3; GLP-2 grows villi.'],
    copper: ['blood', 'Copper is absorbed by the gut, cannot leave the liver in bile, and spills into blood and urine.'],
    nose: ['cytokine', 'Allergen triggers mast cells and nasal inflammation; immunotherapy builds tolerance.'],
    rosface: ['cytokine', 'Mites and flushing triggers drive inflammation and redness.'],
    hairmite: ['cytokine', 'Interferon signalling draws T cells to the follicle; fungi and mites invade the skin.'],
    pustule: ['cytokine', 'IL-36, TNF and IL-17 recruit neutrophils that release oxidants.'],
    arousal: ['signal', 'Dopamine and noradrenaline linger in the synapse when transporters are blocked; sleep drugs quiet wake signals.'],
    gramneg: ['bacteria', 'β-lactamases destroy incoming drugs; inhibitors protect them, and cefiderocol rides in on iron transport.'],
    cdhpsc: ['bacteria', 'Acid suppression plus antibiotics clear H. pylori; fidaxomicin and vancomycin kill C. difficile in the colon.'],
    hrsplanch: ['blood', 'Blood pools in dilated splanchnic vessels; vasoconstrictors and albumin return it to the kidney.'],
    prostate: ['signal', 'Blocking α1 and 5α-reductase eases outflow; M3 block or β3 activation relaxes the bladder.'],
    plasmac: ['signal', 'Proteasome block, cereblon degradation and antibodies push myeloma cells into apoptosis.'],
    myeloblast: ['signal', 'Targeted drugs release the block on blast maturation or trigger apoptosis.'],
    geribeers: ['signal', 'Sedatives, anticholinergics and antipsychotics act on brain receptors; other classes act on the β cell, kidney and stomach.'],
    gerikid: ['blood', 'Drugs reach their targets through the blood and are filtered by a glomerulus that slows with age.'],
    giIbd: ['cytokine', 'Bacteria cross a broken barrier; dendritic cells, T cells and cytokines drive inflammation and lymphocytes home to the gut.']
  };

  /* ---------------------------------------------------------------- particle layer */
  function lengthAt(svg, d, x, y) {
    var pth = document.createElementNS(NS, 'path'); pth.setAttribute('d', d); pth.setAttribute('fill', 'none'); pth.setAttribute('visibility', 'hidden');
    svg.appendChild(pth);
    var L = 0, best = 0, bd = 1e9;
    try { L = pth.getTotalLength(); for (var i = 0; i <= 120; i++) { var q = pth.getPointAtLength(L * i / 120), dd = Math.hypot(q.x - x, q.y - y); if (dd < bd) { bd = dd; best = i / 120; } } } catch (e) {}
    svg.removeChild(pth);
    return Math.max(0.05, Math.min(1, best));
  }
  function stream(svg, d, kind, n, dur, o) {
    o = o || {};
    if (RM) { n = Math.max(1, Math.ceil(n / 2)); dur *= 1.6; }
    var out = '', stop = o.stop;
    for (var i = 0; i < n; i++) {
      var begin = (-dur * i / n).toFixed(2) + 's';
      if (stop != null) {
        var dd = (dur * stop).toFixed(2);
        out += '<g class="pk-wrap blocked">' + shape(kind) +
          '<animateMotion path="' + d + '" dur="' + dd + 's" begin="' + (-dd * i / n).toFixed(2) + 's" repeatCount="indefinite" keyPoints="0;' + stop.toFixed(3) + '" keyTimes="0;1" calcMode="linear"/>' +
          '<animate attributeName="opacity" values="1;1;0" keyTimes="0;0.75;1" dur="' + dd + 's" begin="' + (-dd * i / n).toFixed(2) + 's" repeatCount="indefinite"/></g>';
      } else {
        out += '<g class="pk-wrap">' + shape(kind) + '<animateMotion path="' + d + '" dur="' + dur + 's" begin="' + begin + '" repeatCount="indefinite"/></g>';
      }
    }
    return out;
  }
  function layer(svg) {
    var g = svg.querySelector('.pa-anim');
    if (!g) { g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'pa-anim'); g.setAttribute('aria-hidden', 'true'); svg.insertBefore(g, svg.querySelector('.pa-badges')); }
    return g;
  }

  /* ---------------------------------------------------------------- play state (shared with site.js motion control) */
  function figPlaying(fig) {
    var M = window.AtlasMotion, on = M ? M.on : false;
    return on ? !fig.classList.contains('pm-paused') : fig.classList.contains('pm-force');
  }
  function syncSvg(fig, svg) { try { if (figPlaying(fig)) svg.unpauseAnimations(); else svg.pauseAnimations(); } catch (e) {} }
  function toggle(fig) {
    if (fig.__pmBtn) fig.__pmBtn.click();
    else { fig.classList.toggle(figPlaying(fig) ? 'pm-paused' : 'pm-force'); }
    refresh(fig);
  }
  function refresh(fig) {
    var svg = fig.querySelector('.ipa-svg'); if (svg) syncSvg(fig, svg);
    var b = fig.querySelector('.ipa-anim-play'); if (!b) return;
    var on = figPlaying(fig);
    b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Pause' : 'Play';
    b.setAttribute('aria-label', on ? 'Pause this animation' : 'Play this animation');
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.ux-motion, .pm-btn')) setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.ipa-has-anim'), refresh); }, 0);
  });

  /* ---------------------------------------------------------------- the bar */
  function bar(fig) {
    var b = fig.querySelector('.ipa-anim-bar');
    if (b) return b;
    b = document.createElement('div');
    b.className = 'ipa-anim-bar';
    b.innerHTML = '<div class="ipa-anim-row"><span class="ipa-anim-h"></span><span class="ipa-anim-mode" role="group" aria-label="Compare without and with the drug" hidden>' +
      '<button type="button" data-m="off" aria-pressed="true">Without drug</button><button type="button" data-m="on" aria-pressed="false">With drug</button></span>' +
      '<button type="button" class="ipa-anim-play" aria-pressed="false">Play</button></div><p class="ipa-anim-cap"></p><div class="ipa-anim-key"></div>';
    var head = fig.querySelector('.pfig-head');
    head.parentNode.insertBefore(b, head.nextSibling);
    fig.classList.add('ipa-has-anim');
    b.querySelector('.ipa-anim-play').addEventListener('click', function () { toggle(fig); });
    Array.prototype.forEach.call(b.querySelectorAll('.ipa-anim-mode button'), function (x) {
      x.addEventListener('click', function () { fig.__anim.drug = x.getAttribute('data-m') === 'on'; draw(fig); });
    });
    refresh(fig);
    return b;
  }
  function draw(fig) {
    var A = fig.__anim, svg = A.svg, M = MAP[A.scene], b = bar(fig), g = layer(svg), out = '', kinds = {};
    var spec = M && A.cls && M.cls[A.cls];
    var mode = b.querySelector('.ipa-anim-mode');
    mode.hidden = !spec;
    Array.prototype.forEach.call(mode.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String((x.getAttribute('data-m') === 'on') === !!(spec && A.drug))); });
    if (M) {
      var fx = (spec && spec.fx) || {};
      Object.keys(M.streams).forEach(function (k) {
        var s = M.streams[k], e = fx[k], n = s[2], kind = s[1], dur = s[3], o = {};
        var with_ = spec && A.drug;
        if (e) {
          if (e[0] === 'new') { if (!with_) return; n = 3; }
          else if (e[0] === 'restore') { if (!with_) { if (e[1] != null) o.stop = lengthAt(svg, s[0], e[1], e[2]); else return; } else n = Math.max(n, 2); }
          else if (with_ && e[0] === 'block') o.stop = lengthAt(svg, s[0], e[1], e[2]);
          else if (with_ && e[0] === 'less') n = Math.max(1, Math.floor(n / 3));
          else if (with_ && e[0] === 'more') { n = n * 2; dur = dur * 0.8; }
        }
        if (!n) return;
        if (spec && !e) { out += '<g class="pk-dim">' + stream(svg, s[0], kind, n, dur, o) + '</g>'; return; }
        out += stream(svg, s[0], kind, n, dur, o); kinds[kind] = 1;
        if (o.stop != null && with_) { var pt = blockPt(svg, s[0], o.stop); out += '<g class="pk-block" transform="translate(' + pt + ')"><circle r="8"/><path d="M-4,-4 L4,4 M4,-4 L-4,4"/></g>'; }
      });
      if (spec && A.drug) { /* drug particles from the badge to the target */
        var C = window.IMPHARM.classes[A.cls], h = svg.__art.hooks[C.hook];
        if (h) { out += stream(svg, 'M' + h[0] + ',' + h[1] + ' L' + h[2] + ',' + h[3], 'drug', 2, 1.6); kinds.drug = 1; }
      }
      b.querySelector('.ipa-anim-h').textContent = spec ? 'Watch it work: ' + C_name(A.cls) : 'Physiology in motion';
      b.querySelector('.ipa-anim-cap').textContent = spec ? (A.drug ? spec.cap : 'Without the drug: ' + M.cap.charAt(0).toLowerCase() + M.cap.slice(1)) : M.cap;
    } else {
      var S = SCENE[A.scene] || ['hormone', ''];
      Array.prototype.forEach.call(svg.querySelectorAll('path.pa-arr[marker-end*="ipa-mk-arr"]'), function (pth) {
        if (pth.closest('.pa-anim') || pth.classList.contains('inh')) return;
        var L = 0; try { L = pth.getTotalLength(); } catch (e) {}
        if (L < 18) return;
        out += stream(svg, pth.getAttribute('d'), S[0], Math.max(1, Math.min(3, Math.round(L / 60))), Math.max(1.2, L / 42));
      });
      kinds[S[0]] = 1;
      (S[2] || []).forEach(function (x) { out += stream(svg, x[0], x[1], x[2], x[3]); kinds[x[1]] = 1; });
      b.querySelector('.ipa-anim-h').textContent = 'Physiology in motion';
      b.querySelector('.ipa-anim-cap').textContent = S[1];
    }
    g.innerHTML = out;
    b.querySelector('.ipa-anim-key').innerHTML = Object.keys(kinds).map(swatch).join('');
    syncSvg(fig, svg);
  }
  function blockPt(svg, d, f) {
    var pth = document.createElementNS(NS, 'path'); pth.setAttribute('d', d); pth.setAttribute('visibility', 'hidden'); svg.appendChild(pth);
    var q = { x: 0, y: 0 }; try { q = pth.getPointAtLength(pth.getTotalLength() * f); } catch (e) {}
    svg.removeChild(pth); return q.x.toFixed(1) + ',' + q.y.toFixed(1);
  }
  function C_name(cid) { var c = window.IMPHARM.classes[cid]; return c ? c.short : cid; }

  window.IMPharmAnim = {
    map: function (fig, svg, scene) { fig.__anim = { svg: svg, scene: scene, cls: null, drug: false }; draw(fig); },
    select: function (fig, cid) { var A = fig.__anim; if (!A) return; if (A.cls !== cid) A.drug = false; A.cls = cid; draw(fig); },
    scene: function (fig, svg, scene) { fig.__anim = { svg: svg, scene: scene, cls: null, drug: false }; draw(fig); }
  };
})();

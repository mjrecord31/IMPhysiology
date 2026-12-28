// Assembles geri/tools.html: bedside geriatric assessment tools with live scoring.
// Run: node content/geri/tools.mjs
// Item wording is paraphrased for teaching; use each instrument's official form in practice.
import { page, writeOut, pfig, card, ul, table } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';

const at = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const sel = (id, label, opts) => `<div class="calcrow"><label for="${id}">${label}</label><select id="${id}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
const num = (id, label, attrs) => `<div class="calcrow"><label for="${id}">${label}</label><input id="${id}" type="number" ${attrs}></div>`;
const yn = (id, label, first = 0) => sel(id, label, first ? [['1', 'Yes'], ['0', 'No']] : [['0', 'No'], ['1', 'Yes']]);
const out = (id, cap) => `<div class="score-out"><div class="smallcaps">${cap}</div><div class="score" id="${id}-total">-</div><div class="interp" id="${id}-interp"></div></div><button class="btn-reset" type="button" data-reset="${id}">Reset to example</button>`;
const sc = (id, h, inner, note) => `<div class="scorecard" id="${id}"><h3>${h}</h3>${inner}${note ? `<p class="note">${note}</p>` : ''}</div>`;
const sec = (id, label, title, intro, cards, after = '', sources = []) => `<section class="section searchable" id="${id}"><div class="clinical-label">${label}</div><h2>${title}</h2>${intro}<div class="scoregrid">${cards.join('')}</div>${after}` +
  (sources.length ? '<div class="sourcebox"><span class="smallcaps">Sources</span><ol>' + sources.map(x => '<li>' + x + '</li>').join('') + '</ol></div>' : '') + '</section>';

// ---------- FAST ----------
const FAST = [
  ['1', '1', 'No difficulty, subjectively or objectively', 'Normal adult'],
  ['2', '2', 'Forgets where things are; word-finding complaints', 'Normal aging'],
  ['3', '3', 'Coworkers notice slipping work performance; trouble finding the way somewhere new', 'Mild cognitive impairment'],
  ['4', '4', 'Can no longer manage complex tasks: finances, shopping, planning a meal for guests', 'Mild dementia'],
  ['5', '5', 'Needs help choosing the right clothes for the day or occasion', 'Moderate dementia'],
  ['6a', '6', '6a · needs help putting clothes on', 'Moderately severe dementia'],
  ['6b', '6', '6b · needs help bathing', 'Moderately severe dementia'],
  ['6c', '6', '6c · needs help with the mechanics of toileting', 'Moderately severe dementia'],
  ['6d', '6', '6d · urinary incontinence', 'Moderately severe dementia'],
  ['6e', '6', '6e · fecal incontinence', 'Moderately severe dementia'],
  ['7a', '7', '7a · speech limited to about six words a day', 'Severe dementia'],
  ['7b', '7', '7b · a single intelligible word', 'Severe dementia'],
  ['7c', '7', '7c · cannot walk without help', 'Severe dementia'],
  ['7d', '7', '7d · cannot sit up without help', 'Severe dementia'],
  ['7e', '7', '7e · cannot smile', 'Severe dementia'],
  ['7f', '7', '7f · cannot hold the head up', 'Severe dementia']
];
const fastCard = sc('fast', 'FAST: Functional Assessment Staging (dementia)',
  sel('fast-s', 'Highest stage reached (all earlier stages also lost)', [['6b', 'Stage 6b · needs help bathing'], ...FAST.filter(f => f[0] !== '6b').map(([k, , d]) => [k, 'Stage ' + (k.length > 1 ? '' : k + ' · ') + d])]) +
  '<div class="fastlad" id="fast-lad" aria-hidden="true"></div>' + out('fast', 'FAST stage'),
  'Stages describe the usual order of loss in Alzheimer disease (Reisberg 1988). Count a loss only if it comes from the dementia, not from a stroke, fracture or arthritis; stages that are skipped suggest another cause or another type of dementia. Hospice criteria change: check the current local coverage rules. <!-- VERIFY: FAST stage wording against the official form; Medicare hospice dementia criteria (FAST 7 plus a complication in the past year) -->');

// ---------- Mini-Cog and AD8 ----------
const minicogCard = sc('minicog', 'Mini-Cog (patient test)',
  sel('mc-w', 'Words recalled after the clock (of 3)', [['1', '1 word'], ['0', '0 words'], ['2', '2 words'], ['3', '3 words']]) +
  sel('mc-c', 'Clock drawing', [['0', 'Abnormal (numbers or hands wrong)'], ['2', 'Normal: all numbers in order, hands at the set time']]) + out('minicog', 'Mini-Cog score (0–5)'),
  'Three unrelated words, a clock with the hands set to a given time (often 11:10), then recall. A screen, not a diagnosis: low education, language and vision affect it (Borson 2000, 2003). <!-- VERIFY: 0–5 scoring with a positive screen at 0–2 -->');
const AD8 = ['Problems with judgment (bad financial decisions, falling for scams)', 'Less interest in hobbies or activities', 'Repeats the same questions or stories', 'Trouble learning to use a new tool or appliance', 'Forgets the correct month or year', 'Trouble with complicated finances (bills, taxes)', 'Trouble remembering appointments', 'Daily problems with thinking or memory'];
const ad8Card = sc('ad8', 'AD8 (ask a family member or friend)',
  '<p class="subtle">Has there been a <b>change</b> over the last several years, caused by thinking or memory problems?</p>' +
  AD8.map((t, i) => yn('ad8-' + (i + 1), (i + 1) + '. ' + t, [2, 4, 6].includes(i) ? 1 : 0)).join('') + out('ad8', 'Changes endorsed (0–8)'),
  'Informant interview; item topics are paraphrased from Galvin 2005 (© Washington University), so use the official form in practice. It picks up very early dementia that brief patient tests miss.');

// ---------- 4AT and PHQ-2 ----------
const fourCard = sc('fourat', '4AT (delirium screen)',
  sel('f4-1', '1. Alertness', [['0', 'Normal, or mildly sleepy under 10 s after waking'], ['4', 'Clearly abnormal']]) +
  sel('f4-2', '2. AMT4 (age, date of birth, place, current year)', [['1', '1 mistake'], ['0', 'No mistakes'], ['2', '2 or more mistakes, or untestable']]) +
  sel('f4-3', '3. Attention: months of the year backwards', [['1', 'Starts but fewer than 7, or refuses'], ['0', '7 or more correct'], ['2', 'Untestable (cannot start)']]) +
  sel('f4-4', '4. Acute change or fluctuating course', [['4', 'Yes'], ['0', 'No']]) + out('fourat', '4AT score (0–12)'),
  'Takes about 2 minutes, needs no training and works in drowsy or agitated patients who cannot do a longer test (Bellelli 2014). The CAM algorithm is on the <a href="../geri/physiology.html#geri-delirium">delirium section</a>.');
const PHQ = [['0', 'Not at all (0)'], ['1', 'Several days (1)'], ['2', 'More than half the days (2)'], ['3', 'Nearly every day (3)']];
const phqCard = sc('phq2', 'PHQ-2 (depression screen)',
  '<p class="subtle">Over the last 2 weeks, how often has the patient been bothered by:</p>' +
  sel('phq-1', '1. Little interest or pleasure in doing things', [PHQ[2], PHQ[0], PHQ[1], PHQ[3]]) +
  sel('phq-2', '2. Feeling down, depressed or hopeless', [PHQ[1], PHQ[0], PHQ[2], PHQ[3]]) + out('phq2', 'PHQ-2 score (0–6)'),
  'A score of 3 or more was the best cut-point for major depression (Kroenke 2003). In older adults depression often shows as fatigue, poor sleep, weight loss or "not caring" more than sadness.');

// ---------- Katz and Lawton ----------
const KATZ = ['Bathing', 'Dressing', 'Toileting', 'Transferring (bed to chair)', 'Continence', 'Feeding'];
const katzCard = sc('katz', 'Katz index of ADLs (basic self-care)',
  KATZ.map((t, i) => sel('katz-' + (i + 1), t, i === 0 || i === 3 ? [['0', 'Needs help'], ['1', 'Independent']] : [['1', 'Independent'], ['0', 'Needs help']])).join('') + out('katz', 'Independent in (0–6)'),
  'Independent means without supervision, direction or personal help (Katz 1963). Ask what the patient actually does, and compare with two weeks before admission. <!-- VERIFY: interpretation bands (6 full function, about 4 moderate impairment, 2 or fewer severe) -->');
const IADL = ['Using the telephone', 'Shopping', 'Preparing meals', 'Housekeeping', 'Laundry', 'Transportation (drives or arranges travel)', 'Taking own medications correctly', 'Handling finances'];
const iadlCard = sc('iadl', 'Lawton IADLs (living independently)',
  IADL.map((t, i) => sel('iadl-' + (i + 1), t, [6, 7].includes(i) ? [['0', 'Needs help'], ['1', 'Independent']] : [['1', 'Independent'], ['0', 'Needs help']])).join('') + out('iadl', 'Independent in (0–8)'),
  'Instrumental activities are lost before basic self-care: medications and finances are often the first to slip in early dementia (Lawton 1969). There is no single cut-off; follow the score over time.');

// ---------- Frailty and mobility ----------
const CFS = [
  ['1', 'Very fit', 'Robust, active, exercises regularly'],
  ['2', 'Fit', 'No active disease symptoms, but less fit than level 1'],
  ['3', 'Managing well', 'Medical problems are well controlled; not regularly active beyond walking'],
  ['4', 'Living with very mild frailty', 'Not dependent day to day, but symptoms limit activities; often "slowed up" or tired'],
  ['5', 'Living with mild frailty', 'Needs help with higher-order tasks: finances, transport, heavy housework'],
  ['6', 'Living with moderate frailty', 'Needs help with all outside activities and housekeeping; often stairs and bathing'],
  ['7', 'Living with severe frailty', 'Completely dependent for personal care, but stable'],
  ['8', 'Living with very severe frailty', 'Completely dependent and approaching the end of life'],
  ['9', 'Terminally ill', 'Life expectancy under 6 months, otherwise not evidently frail']
];
const cfsCard = sc('cfs', 'Clinical Frailty Scale (version 2.0)',
  sel('cfs-s', 'Level that best fits the baseline', [CFS[5], ...CFS.filter(c => c[0] !== '6')].map(([k, n, d]) => [k, k + ' · ' + n + ': ' + d])) + out('cfs', 'CFS level (1–9)'),
  'Rate the usual state two weeks before the acute illness. Not well validated under age 65 or in stable single-system disability (Rockwood 2005; Rockwood and Theou 2020). Level wording is paraphrased; use the official chart in practice.');
const tugCard = sc('tug', 'Timed Up and Go',
  num('tug-t', 'Time to stand, walk 3 m, turn, walk back and sit (s)', 'value="14" min="0" max="300" step="0.5"') +
  sel('tug-a', 'Usual walking aid used?', [['1', 'Yes'], ['0', 'No']]) + out('tug', 'TUG time'),
  'Usual shoes and usual walking aid; from an armchair (Podsiadlo 1991). Watch the gait as well as the time: hesitation, shuffling, reaching for furniture. <!-- VERIFY: CDC STEADI cut-off of 12 seconds or more -->');
const sarcCard = sc('sarc', 'Sarcopenia check (EWGSOP2)',
  sel('sa-sex', 'Sex', [['f', 'Female'], ['m', 'Male']]) +
  num('sa-grip', 'Grip strength, best hand (kg)', 'value="14" min="0" max="90" step="0.5"') +
  num('sa-chair', 'Five chair stands, arms folded (s)', 'value="" min="0" max="120" step="0.5" placeholder="optional"') +
  num('sa-dist', 'Walk distance (m)', 'value="4" min="1" max="20" step="0.5"') +
  num('sa-time', 'Walk time at usual pace (s)', 'value="6" min="0" max="120" step="0.1"') + out('sarc', 'Gait speed (m/s)'),
  'EWGSOP2 cut-offs: grip under 27 kg (men) or 16 kg (women), or more than 15 s for five chair stands, means low muscle strength (probable sarcopenia); confirm with muscle quantity (DXA or BIA); gait speed of 0.8 m/s or less marks severe sarcopenia (Cruz-Jentoft 2019).');

// ---------- CGA domain map (clickable picture) ----------
function cgaFig() {
  const D = [
    ['Cognition', 'FAST, Mini-Cog, AD8', 'Cognition|Screen with the Mini-Cog (patient) and AD8 (informant); stage known dementia with FAST. Always ask about delirium first: a confused inpatient needs the 4AT or CAM before any dementia test.'],
    ['Mood', 'PHQ-2', 'Mood|PHQ-2 first, then a PHQ-9 or clinical interview if 3 or more. Ask about grief, loneliness and alcohol.'],
    ['Delirium', '4AT, CAM', 'Delirium|4AT for a fast screen on any acutely unwell older adult; the CAM algorithm on the physiology page confirms the features.'],
    ['Function', 'Katz, Lawton', 'Function|Katz for basic self-care, Lawton for living alone. Function two weeks before admission sets the discharge goal.'],
    ['Frailty', 'Clinical Frailty Scale', 'Frailty|The Clinical Frailty Scale summarises fitness in one number for prognosis and goals-of-care conversations; the Fried phenotype is on the falls section.'],
    ['Mobility', 'TUG, gait speed', 'Mobility and falls|Timed Up and Go, gait speed and chair stands; ask about falls in the last year and look at the walking aid.'],
    ['Nutrition', 'Weight, grip', 'Nutrition and muscle|Weight trend, appetite, teeth and swallowing; grip strength and chair stands for sarcopenia.'],
    ['Medications', 'Beers, STOPP/START', 'Medications|Bring in every bottle. Beers and STOPP/START flag high-risk drugs; see the geriatric pharmacology page.']
  ];
  const cx = 320, cy = 192, R = 132;
  const pos = D.map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 4; return [Math.round(cx + R * 1.55 * Math.cos(a)), Math.round(cy + R * Math.sin(a))]; });
  const spokes = pos.map(([x, y]) => `<path class="cspoke" d="M${cx} ${cy}L${x} ${y}"/>`).join('');
  const tiles = D.map(([n, t, info], i) => { const [x, y] = pos[i];
    return `<g class="hot" data-info="${at(info)}" data-s="${i + 1}"><rect class="hitb ctile" x="${x - 66}" y="${y - 24}" width="132" height="48" rx="10"/>` +
      `<text x="${x}" y="${y - 4}" class="sl" text-anchor="middle">${n}</text><text x="${x}" y="${y + 13}" class="ss" text-anchor="middle">${t}</text></g>`; }).join('');
  const svg = spokes + `<circle class="ccore" cx="${cx}" cy="${cy}" r="44"/><text x="${cx}" y="${cy - 3}" class="sh" text-anchor="middle">Older adult</text><text x="${cx}" y="${cy + 14}" class="ss" text-anchor="middle">goals first</text>` + tiles;
  return pfig({
    id: 'pf-cga', title: 'Comprehensive geriatric assessment: click a domain', tag: 'Clickable domains', w: 640, h: 384, svg, prefix: 'fcga',
    steps: D.map(([n, t]) => [n, 'Tools on this page: ' + t + '.']),
    label: 'Domains of the comprehensive geriatric assessment and their tools',
    desc: 'A wheel with the older adult and their goals at the centre and eight domains around it: cognition, mood, delirium, function, frailty, mobility, nutrition and medications. Each domain names its screening tools and can be selected for how to use them.',
    cap: '<b>Click or tab to a domain</b> to see which tool to use and when. The calculators below score as you choose.'
  });
}

const calcScript = () => `<script>
(function(){
var V=function(id){return document.getElementById(id).value},N=function(id){return parseFloat(V(id))},S=function(id,h){document.getElementById(id).innerHTML=h},T=function(id,t){document.getElementById(id).textContent=t};
var FAST=${JSON.stringify(FAST)};
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
fast:function(){var k=V('fast-s'),f=FAST.filter(function(x){return x[0]===k})[0],st=+f[1];T('fast-total','Stage '+k);
  var h=tier(st>=7?'high':st>=5?'mid':'low',f[3])+' '+f[2]+'.';
  if(st>=7)h+='<br><b>Hospice:</b> in the US, dementia hospice eligibility usually needs FAST 7 or beyond (unable to walk, dress or bathe without help, urinary and fecal incontinence, no consistent meaningful speech) plus a serious complication in the past year, such as aspiration pneumonia, pyelonephritis, sepsis, multiple stage 3–4 pressure injuries, recurrent fever after antibiotics, or poor intake with weight loss.';
  else if(st===6)h+='<br>Plan ahead: discuss goals of care, feeding by hand rather than by tube, and caregiver support.';
  else if(st===4||st===5)h+='<br>Check driving, finances and medication supervision; start advance care planning while the patient can take part.';
  S('fast-interp',h);
  S('fast-lad',[1,2,3,4,5,6,7].map(function(i){return '<span class="'+(i<st?'past':i===st?'on':'')+'">'+i+'</span>'}).join(''));},
minicog:function(){var t=N('mc-w')+N('mc-c');T('minicog-total',t+' / 5');
  S('minicog-interp',t<=2?tier('high','Positive screen')+' Possible cognitive impairment: fuller testing (MoCA or similar), history from an informant (AD8), and a work-up for reversible causes.':tier('low','Negative screen')+' Dementia less likely, but an abnormal clock or a worried family still deserves a closer look.');},
ad8:function(){var t=0;for(var i=1;i<=8;i++)t+=+V('ad8-'+i);T('ad8-total',t+' / 8');
  S('ad8-interp',t>=2?tier('high','2 or more')+' Cognitive impairment is likely: assess the patient directly (Mini-Cog, MoCA) and look for reversible causes.':tier('low','0–1')+' Normal cognition is likely.');},
fourat:function(){var t=0;for(var i=1;i<=4;i++)t+=+V('f4-'+i);T('fourat-total',t+' / 12');
  S('fourat-interp',t>=4?tier('high','Possible delirium')+' 4 or more: possible delirium, with or without cognitive impairment. Assess fully and search for causes.':t>=1?tier('mid','Possible cognitive impairment')+' 1–3: possible cognitive impairment; delirium is less likely but still possible if the history of acute change is incomplete.':tier('low','Unlikely')+' 0: delirium or severe cognitive impairment unlikely (unless the acute-change history is missing).');},
phq2:function(){var t=N('phq-1')+N('phq-2');T('phq2-total',t+' / 6');
  S('phq2-interp',t>=3?tier('high','Positive')+' 3 or more: do a PHQ-9 or clinical interview, and ask directly about suicidal thoughts.':tier('low','Negative')+' Under 3: major depression less likely.');},
katz:function(){var t=0;for(var i=1;i<=6;i++)t+=+V('katz-'+i);T('katz-total',t+' / 6');
  S('katz-interp',t===6?tier('low','Full function')+' Independent in all six basic activities.':t>=3?tier('mid','Partly dependent')+' Needs help with some self-care: plan PT/OT, home care or a higher level of care at discharge.':tier('high','Severely dependent')+' Needs help with most self-care: needs 24-hour support.');},
iadl:function(){var t=0;for(var i=1;i<=8;i++)t+=+V('iadl-'+i);T('iadl-total',t+' / 8');
  var miss=[];${JSON.stringify(IADL)}.forEach(function(n,i){if(V('iadl-'+(i+1))==='0')miss.push(n.toLowerCase())});
  S('iadl-interp',(t===8?tier('low','Independent')+' Lives independently.':tier(t>=5?'mid':'high','Needs help')+' Needs help with: '+miss.join(', ')+'.')+(V('iadl-7')==='0'?'<br>Medication help is needed: blister packs, a pill organiser filled by family or pharmacy, and fewer daily doses.':''));},
cfs:function(){var k=+V('cfs-s');T('cfs-total',k+' / 9');
  S('cfs-interp',k<=3?tier('low','Not frail')+' Fit or managing well.':k===4?tier('mid','Very mild frailty')+' Prevention: exercise, nutrition, medication review.':k<=6?tier('mid','Frail')+' Higher risk of delirium, falls, complications and loss of function after illness or surgery: plan around it.':tier('high','Severe frailty')+' Discuss goals of care: burdensome treatments are less likely to help'+(k===9?'; terminally ill.':'.'));},
tug:function(){var t=N('tug-t');if(!isFinite(t)||t<=0){T('tug-total','-');S('tug-interp','Enter the time in seconds.');return;}T('tug-total',t+' s');
  S('tug-interp',(t>=12?tier('high','12 s or more')+' Increased fall risk: full fall assessment, PT for strength, gait and balance, and a walking-aid review.':tier('low','Under 12 s')+' Lower fall risk, but ask about falls and watch the gait.')+(V('tug-a')==='1'?'<br>Timed with the usual walking aid.':''));},
sarc:function(){var m=V('sa-sex')==='m',g=N('sa-grip'),c=N('sa-chair'),d=N('sa-dist'),t=N('sa-time');
  var sp=isFinite(d)&&isFinite(t)&&t>0?d/t:NaN;T('sarc-total',isFinite(sp)?sp.toFixed(2)+' m/s':'-');
  var lowG=isFinite(g)&&g<(m?27:16),lowC=isFinite(c)&&c>15,slow=isFinite(sp)&&sp<=0.8,h='';
  if(lowG||lowC)h=tier('high','Probable sarcopenia')+' Low strength ('+[lowG?'grip under '+(m?27:16)+' kg':'',lowC?'chair stands over 15 s':''].filter(Boolean).join(', ')+'). Confirm with muscle quantity; treat with resistance exercise and enough protein.';
  else h=tier('low','Strength normal')+' Sarcopenia unlikely on strength.';
  if(isFinite(sp))h+='<br>Gait speed '+sp.toFixed(2)+' m/s: '+(slow?(lowG||lowC?'0.8 or less, which makes confirmed sarcopenia severe.':'0.8 or less: slow; look for other causes of poor performance.'):'above 0.8.');
  S('sarc-interp',h);}
});
})();
</script>
`;

const intro = `<section class="section searchable" id="geri-tools-intro"><div class="kicker">How to use</div><h2>Bedside assessment tools for older adults</h2>
<p>The comprehensive geriatric assessment looks at the whole person: thinking, mood, function, mobility, nutrition and medications, all measured against the patient's own goals. Each tool below scores as you choose the answers and explains what to do next. They are screens and staging tools, not diagnoses.</p>
${cgaFig()}
${card('Which tool, when', table(['Question', 'Tool', 'Who answers', 'Time'], [
  ['Is this acute confusion?', '4AT (or CAM)', 'Patient + chart', '2 min'],
  ['Could this be dementia?', 'Mini-Cog + AD8', 'Patient; family member', '3 min each'],
  ['How advanced is the dementia?', 'FAST', 'Family member, caregiver', '2 min'],
  ['Is the patient depressed?', 'PHQ-2', 'Patient', '1 min'],
  ['Can the patient look after themselves?', 'Katz ADLs, Lawton IADLs', 'Patient and family', '3 min'],
  ['How frail is the patient?', 'Clinical Frailty Scale', 'Clinician judgment', '1 min'],
  ['Will they fall? Is muscle failing?', 'Timed Up and Go; grip, chair stands, gait speed', 'Patient (performance)', '3 min']
]))}
<div class="phys-organs"><a href="#geri-tools-cog">Cognition<span>FAST, Mini-Cog, AD8</span></a><a href="#geri-tools-del">Delirium and mood<span>4AT, PHQ-2</span></a><a href="#geri-tools-fn">Function<span>Katz, Lawton</span></a><a href="#geri-tools-frail">Frailty and mobility<span>CFS, TUG, sarcopenia</span></a></div>
<p class="note">Item wording is paraphrased for teaching. Several instruments are copyrighted; use the official forms for clinical records.</p></section>`;

const cog = sec('geri-tools-cog', 'Tools 1–3', 'Cognition: screen, ask a family member, stage', '<p>Rule out delirium first. Then pair a short patient test (Mini-Cog) with an informant interview (AD8); stage known dementia with FAST to guide planning and hospice decisions.</p>',
  [minicogCard, ad8Card, fastCard], '', [REF.minicog, REF.minicog2, REF.ad8, REF.fast]);
const del = sec('geri-tools-del', 'Tools 4–5', 'Delirium and mood', '<p>Delirium and depression are both common, both missed, and both look like dementia.</p>', [fourCard, phqCard], '', [REF.fourat, REF.phq2]);
const fn = sec('geri-tools-fn', 'Tools 6–7', 'Function: basic and instrumental activities', '<p>What the patient can do sets the discharge plan. Ask the patient and someone who knows them, and compare with two weeks ago.</p>', [katzCard, iadlCard], '', [REF.katz, REF.lawton]);
const frail = sec('geri-tools-frail', 'Tools 8–10', 'Frailty, mobility and muscle', '<p>Frailty predicts how an older adult will tolerate illness and treatment; performance tests turn "seems weak" into numbers you can follow.</p>',
  [cfsCard, tugCard, sarcCard], '<p class="note">Fall prevention, the Fried frailty phenotype and walking aids are on the <a href="../geri/physiology.html#geri-falls">falls</a> and <a href="../geri/physiology.html#geri-mob">mobility aids</a> sections.</p>', [REF.cfs, REF.cfs2, REF.tug, REF.ewgsop2]);
const sources = `<section class="section searchable" id="geri-tools-sources"><div class="kicker">Sources</div><h2>Sources for the assessment tools</h2><div class="sourcebox"><ol>
${[REF.fast, REF.minicog, REF.minicog2, REF.ad8, REF.fourat, REF.phq2, REF.katz, REF.lawton, REF.cfs, REF.cfs2, REF.tug, REF.ewgsop2].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Teaching tools; cut-offs are from the original validation papers and consensus statements. References were checked against PubMed.</p></section>`;

writeOut('geri/tools.html', page({
  spec: 'geri', kind: 'tools', title: 'Geriatric Assessment Tools · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter (e.g., FAST, AD8, frailty)',
  topicId: 'topic-tools', topicTitle: 'Geriatric assessment tools',
  topicSum: 'FAST dementia staging, Mini-Cog, AD8, 4AT, PHQ-2, Katz ADLs, Lawton IADLs, Clinical Frailty Scale, Timed Up and Go and an EWGSOP2 sarcopenia check, all scoring live',
  hero: { kicker: 'Geriatrics', h1: 'Geriatric Assessment Tools',
    p: 'The bedside tools of the comprehensive geriatric assessment, each scoring as you go and telling you what to do next: FAST staging for dementia, the Mini-Cog and AD8 for cognition, the 4AT for delirium, the PHQ-2 for mood, Katz and Lawton for function, the Clinical Frailty Scale, the Timed Up and Go and a sarcopenia check from grip, chair stands and gait speed.',
    chips: ['10 tools', 'Live scoring', 'What to do next', 'Clickable CGA map'] },
  sections: [intro, cog, del, fn, frail, sources, calcScript()]
}));

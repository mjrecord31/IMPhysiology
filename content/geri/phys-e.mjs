// Geriatrics, part E (2026-12): sleep in older adults. Interactive hypnogram (young vs older adult, insomnia, sleep apnea,
// a hospital night) plus two calculators: sleep efficiency with a CBT-I sleep window, and STOP-Bang.
import { section, card, ul, table, pfig } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';

const T = (x, y, s, cls = 'ss', a = 'middle', ex = '') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}"${ex}>${s}</text>`;
const X0 = 84, PXH = 51.6;               // 21:00 at x=84, 10 h across
const X = t => Math.round((X0 + t * PXH) * 10) / 10;
const LV = { W: 70, R: 108, N1: 146, N2: 184, N3: 222 };
// step trace: [[t, stage], ...] held until the next point; last point holds to t=10
const trace = pts => 'M' + pts.map(([t, s], i) => {
  const y = LV[s], x = X(t);
  return (i ? `H${x}V${y}` : `${x} ${y}`);
}).join('') + `H${X(10)}`;

const YOUNG = [[0, 'W'], [2.2, 'N1'], [2.35, 'N2'], [2.7, 'N3'], [3.4, 'N2'], [3.6, 'R'], [3.8, 'N2'], [4.1, 'N3'], [4.7, 'N2'], [5.1, 'R'], [5.4, 'N2'], [5.9, 'N3'], [6.2, 'N2'], [6.6, 'R'], [7.0, 'N2'], [7.3, 'W'], [7.35, 'N2'], [8.0, 'R'], [8.5, 'N2'], [8.9, 'R'], [9.6, 'N1'], [9.9, 'W']];
const OLD = [[0, 'W'], [0.9, 'N1'], [1.1, 'N2'], [1.5, 'N3'], [1.8, 'N2'], [2.4, 'R'], [2.6, 'W'], [2.75, 'N1'], [2.9, 'N2'], [3.8, 'R'], [4.0, 'W'], [4.3, 'N2'], [5.1, 'W'], [5.25, 'N2'], [5.8, 'R'], [6.2, 'N1'], [6.5, 'W'], [6.8, 'N2'], [7.4, 'R'], [7.7, 'N1'], [8.0, 'W']];
const INSOM = [[0, 'W'], [3.5, 'N1'], [3.7, 'N2'], [4.0, 'N3'], [4.4, 'N2'], [5.0, 'R'], [5.2, 'W'], [6.4, 'N1'], [6.6, 'N2'], [7.4, 'R'], [7.7, 'N2'], [8.3, 'W']];
const OSA = (() => { const p = [[0, 'W'], [0.9, 'N1'], [1.1, 'N2']]; let k = 0;
  for (let t = 1.5; t < 7.7; t += 0.42, k++) { p.push([t, 'W'], [t + 0.05, 'N1'], [t + 0.14, k % 4 === 3 ? 'R' : 'N2']); }
  p.push([7.9, 'W']); return p; })();
const HOSP = [[0, 'W'], [1.2, 'N1'], [1.4, 'N2'], [1.9, 'N3'], [2.2, 'N2'], [3.0, 'W'], [3.5, 'N1'], [3.7, 'N2'], [4.5, 'R'], [4.7, 'N2'], [5.0, 'W'], [5.4, 'N1'], [5.6, 'N2'], [6.4, 'R'], [6.6, 'N2'], [7.0, 'W'], [7.6, 'N1'], [7.8, 'N2'], [8.6, 'R'], [8.8, 'N2'], [9.0, 'W']];

function sleepFig() {
  const ALL = 'old insom osa hosp';
  const axis = Object.entries({ W: 'Awake', R: 'REM', N1: 'N1', N2: 'N2', N3: 'N3 deep' }).map(([k, l]) => T(X0 - 10, LV[k] + 4, l, 'sl', 'end')).join('') +
    `<path class="hgrid" d="${Object.values(LV).map(y => `M${X0} ${y}H${X(10)}`).join('')}"/>` +
    [0, 2, 4, 6, 8, 10].map(t => T(X(t), 252, String((21 + t) % 24).padStart(2, '0') + ':00')).join('') + `<path class="floor" d="M${X0} 238H${X(10)}"/>`;
  const base = `<g data-ovhide="${ALL}"><path class="hyp" d="${trace(YOUNG)}"/>` +
    `<g data-s="2"><path class="n3mark" d="M${X(2.7)} 230H${X(3.4)}M${X(4.1)} 230H${X(4.7)}"/>` + T(X(3.6), 264, 'deep N3 early in the night', 'ss okt') + '</g>' +
    `<g data-s="3"><path class="remmark" d="M${X(3.6)} 100H${X(3.8)}M${X(5.1)} 100H${X(5.4)}M${X(6.6)} 100H${X(7.0)}M${X(8.0)} 100H${X(8.5)}M${X(8.9)} 100H${X(9.6)}"/>` + T(X(6.6), 86, 'REM periods lengthen toward morning', 'ss') + '</g>' +
    `<g data-s="4"><rect class="circ" x="${X(2.5)}" y="288" width="${X(10) - X(2.5)}" height="16" rx="8"/>` + T(X(6.2), 322, 'Biological night: melatonin high, core temperature low', 'ss') + '</g>' +
    `<g data-s="1">` + T(X(2.2), 56, 'lights out 23:00', 'ss') + '</g>' + `<g data-s="5"><circle class="mark" cx="${X(7.32)}" cy="70" r="5"/>` + T(X(7.32), 56, 'brief awakening', 'ss') + '</g>' + T(320, 352, 'Young adult: 4–5 cycles of about 90 minutes, few awakenings', 'sl') + '</g>';
  const ov = (k, pts, extra, line1, line2 = '') => `<g data-ov="${k}"><path class="hyp ${k}" d="${trace(pts)}"/>${extra}` + T(320, 352, line1, 'sl') + (line2 ? T(320, 370, line2, 'ss') : '') + '</g>';
  const old = ov('old', OLD, `<rect class="circ" x="${X(0.5)}" y="288" width="${X(8) - X(0.5)}" height="16" rx="8"/>` + T(X(4.2), 322, 'Phase advance: sleepy early, awake early', 'ss') +
    T(X(0.9), 56, 'asleep 21:45', 'ss') + T(X(8), 56, 'awake 05:00', 'ss'),
    'Older adult: earlier, lighter and more broken sleep; less N3', 'Sleep efficiency falls and wake after sleep onset rises (Ohayon 2004)');
  const insom = ov('insom', INSOM, T(X(2.1), 56, 'in bed 22:00, asleep 00:30', 'ss badt') + T(X(5.8), 56, 'awake over 1 h', 'ss badt'),
    'Insomnia: long sleep latency and long awakenings', 'Time in bed far exceeds time asleep: the target of CBT-I sleep restriction');
  const dips = (() => { let d = `M${X(0)} 286`; for (let t = 1.5; t < 7.7; t += 0.42) d += `H${X(t)}L${X(t + 0.18)} 300L${X(t + 0.24)} 286`; return d + `H${X(10)}`; })();
  const osa = ov('osa', OSA, `<path class="spo2" d="${dips}"/>` + T(X0 - 10, 296, 'SpO₂', 'sl', 'end') + T(X(4.6), 56, 'an arousal ends each apnea', 'ss badt'),
    'Sleep apnea: repeated arousals and oxygen dips fragment sleep', 'In older adults: nocturia, morning headache, cognitive complaints, falls');
  const hosp = ov('hosp', HOSP, [[3, 'vitals'], [5, 'IV pump'], [7, 'blood draw'], [9, 'meds']].map(([t, l]) => `<path class="bell" d="M${X(t)} 62V70"/>` + T(X(t), 56, l, 'ss badt')).join(''),
    'A hospital night: woken every two hours', 'Cluster care, protect a 6-hour block, and treat sleep loss as a delirium risk');
  const svg = axis + base + old + insom + osa + hosp;
  return pfig({
    id: 'pf-sleep', title: 'Sleep across the night: young vs older adult', tag: 'Hypnogram · aging, insomnia, apnea, hospital overlays', w: 640, h: 384, svg, prefix: 'fsleep',
    steps: [
      ['Falling asleep', 'Sleep begins in light N1, then N2; sleep pressure (adenosine) has built up over the day.'],
      ['Deep sleep early', 'Slow-wave N3 sleep fills the first cycles of the night and declines markedly with age.'],
      ['REM later', 'REM periods recur about every 90 minutes and lengthen toward morning.'],
      ['The circadian clock', 'The suprachiasmatic nucleus times the biological night: melatonin rises in the evening and core temperature falls.'],
      ['Waking', 'Brief awakenings are normal; how many, how long, and whether they matter changes with age and disease.']
    ],
    overlays: [
      ['old', 'Older adult', 'Earlier timing, less N3, more and longer awakenings, lower sleep efficiency.'],
      ['insom', 'Insomnia', 'Trouble falling or staying asleep at least 3 nights a week for 3 months, with daytime impairment.'],
      ['osa', 'Sleep apnea', 'Airway collapse, oxygen dips and arousals; more common with age and often atypical.'],
      ['hosp', 'Hospital night', 'Vitals, alarms, blood draws and early medicines fragment sleep and feed delirium.']
    ],
    label: 'Hypnogram of a night of sleep in a young and an older adult',
    desc: 'A hypnogram from 21:00 to 07:00 with sleep stages awake, REM, N1, N2 and N3 on the vertical axis. The young adult falls asleep at 23:00 and cycles through about five 90-minute cycles with deep N3 sleep early and longer REM periods toward morning, above a bar marking the biological night. Overlays show an older adult who sleeps earlier with less N3 and more awakenings and a phase-advanced biological night, insomnia with long sleep latency and a long awakening, sleep apnea with repeated arousals and oxygen dips, and a hospital night broken every two hours by vitals, an IV pump alarm, a blood draw and medicines.',
    cap: '<b>Overview.</b> Step through a normal night, then overlay an older adult, insomnia, sleep apnea or a hospital night.'
  });
}

// ---------- calculators ----------
const num = (id, label, attrs) => `<div class="calcrow"><label for="${id}">${label}</label><input id="${id}" type="number" ${attrs}></div>`;
const yn = (id, label, def) => `<div class="calcrow"><label for="${id}">${label}</label><select id="${id}">${def ? '<option value="1">Yes</option><option value="0">No</option>' : '<option value="0">No</option><option value="1">Yes</option>'}</select></div>`;
const out = (id, cap) => `<div class="score-out"><div class="smallcaps">${cap}</div><div class="score" id="${id}-total">-</div><div class="interp" id="${id}-interp"></div></div><button class="btn-reset" type="button" data-reset="${id}">Reset to example</button>`;
const calcs = `<div class="scoregrid"><div class="scorecard" id="sleff"><h3>Sleep efficiency and a CBT-I sleep window</h3>
<p class="subtle">From a 1–2 week sleep diary (averages).</p>
${num('se-tib', 'Time in bed (h)', 'value="9" min="1" max="16" step="0.25"')}${num('se-tst', 'Time actually asleep (h)', 'value="6" min="0" max="16" step="0.25"')}${num('se-wake', 'Fixed rise time (24 h clock, e.g. 6.5 = 06:30)', 'value="6.5" min="0" max="23.75" step="0.25"')}
${out('sleff', 'Sleep efficiency')}
<p class="note">Sleep efficiency = time asleep ÷ time in bed. Sleep restriction sets time in bed close to the time actually slept, then widens it as efficiency improves (Edinger 2021). In frail older adults or anyone at risk of falls or drowsy driving, use gentler "sleep compression" with a therapist. <!-- VERIFY: 5-hour minimum window and the weekly titration rule (≥90% add 15 min; <85% subtract 15 min) --></p></div>
<div class="scorecard" id="stopbang"><h3>STOP-Bang (sleep apnea screen)</h3>
${yn('sb-s', 'S · Snores loudly', 1)}${yn('sb-t', 'T · Tired or sleepy in the daytime', 1)}${yn('sb-o', 'O · Observed stopping breathing or choking', 0)}${yn('sb-p', 'P · High blood pressure (treated or not)', 1)}
${yn('sb-b', 'B · BMI over 35', 0)}${yn('sb-a', 'A · Age over 50', 1)}${yn('sb-n', 'N · Neck circumference over 40 cm', 0)}${yn('sb-g', 'G · Male sex', 1)}
${out('stopbang', 'STOP-Bang (0–8)')}
<p class="note">Every older adult scores the age point, so a little extra history tips the score (Chung 2008). Bands 0–2 low, 3–4 intermediate, 5–8 high risk. <!-- VERIFY: STOP-Bang risk bands --></p></div></div>`;
const calcScript = `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
sleff:function(){var b=parseFloat(document.getElementById('se-tib').value),s=parseFloat(document.getElementById('se-tst').value),w=parseFloat(document.getElementById('se-wake').value);
  var tot=document.getElementById('sleff-total'),it=document.getElementById('sleff-interp');
  if(!(b>0)||!(s>=0)||s>b){tot.textContent='-';it.textContent='Enter time in bed and time asleep (asleep cannot exceed time in bed).';return;}
  var e=Math.round(s/b*100);tot.textContent=e+'%';
  var win=Math.max(5,Math.round(s*4)/4),hh=function(x){x=((x%24)+24)%24;var h=Math.floor(x),m=Math.round((x-h)*60);if(m===60){h=(h+1)%24;m=0}return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;};
  var h=e>=90?tier('low','90% or more')+' Efficient sleep. If on a sleep window, widen it by 15 minutes this week.':e>=85?tier('low','85–89%')+' Near target: keep the current window.':tier('high','Under 85%')+' Inefficient sleep: lots of time awake in bed.';
  if(isFinite(w)&&e<85)h+='<br><b>Starting sleep window:</b> '+win.toFixed(2).replace(/\\.?0+$/,'')+' h in bed (never under 5 h): bed at '+hh(w-win)+', up at '+hh(w)+' every day, no naps; out of bed if awake for about 20 minutes (stimulus control).';
  it.innerHTML=h;},
stopbang:function(){var t=0;['s','t','o','p','b','a','n','g'].forEach(function(k){t+=+document.getElementById('sb-'+k).value});
  document.getElementById('stopbang-total').textContent=t+' / 8';
  document.getElementById('stopbang-interp').innerHTML=t>=5?tier('high','High risk')+' Arrange a sleep study (home testing is often enough). Avoid sedatives and opioids where possible; plan before surgery.':t>=3?tier('mid','Intermediate risk')+' Consider a sleep study, especially with daytime sleepiness, nocturia, atrial fibrillation, resistant hypertension or cognitive complaints.':tier('low','Low risk')+' Sleep apnea less likely.';}
});
</script>`;

export const sleep = () => section({
  id: 'geri-sleep', label: 'Section 10', title: 'Sleep in older adults',
  t30: [
    'With age, sleep comes earlier (phase advance) and is lighter and more broken, with less deep N3 sleep and lower efficiency. Chronic insomnia and daytime sleepiness are not normal aging.',
    'Look for causes first: pain, nocturia, sleep apnea, restless legs, depression, alcohol, daytime napping and drugs (evening diuretics, steroids, activating antidepressants, cholinesterase inhibitors at bedtime).',
    'Cognitive behavioral therapy for insomnia (CBT-I) is first-line; sleep hygiene alone is not enough (ACP 2016, AASM 2021).',
    'Avoid benzodiazepines, Z-drugs and sedating antihistamines (Beers 2023): falls, fractures, delirium and car crashes.',
    'Snoring, witnessed apneas, nocturia or new cognitive complaints: screen for sleep apnea with STOP-Bang.'
  ],
  body: '<div class="grid2">' + card('Normal aging or a disorder?', table(['Usually normal with age', 'Look for a disorder'], [
    ['Sleepy earlier, waking earlier', 'Unable to sleep despite a long time in bed, with daytime impairment (insomnia)'],
    ['Lighter sleep, brief awakenings', 'Loud snoring, gasping, witnessed apneas (sleep apnea)'],
    ['A short daytime nap', 'Falling asleep while talking, eating or driving'],
    ['Less deep sleep', 'An urge to move the legs in the evening, relieved by moving (restless legs)'],
    ['Slightly less total sleep', 'Acting out dreams: punching, kicking, falling out of bed (REM sleep behavior disorder)']
  ])) + card('Insomnia: the bedside approach', ul([
    'Insomnia disorder: trouble falling or staying asleep at least 3 nights a week for 3 months, with daytime consequences.',
    'Sleep diary for 1–2 weeks: bedtime, time to fall asleep, awakenings, rise time, naps, caffeine and alcohol.',
    'Treat the drivers: pain at night, nocturia (move diuretics to the morning, limit evening fluids), reflux, dyspnea, depression and anxiety.',
    'Review drugs: corticosteroids, activating antidepressants, β-agonists and theophylline, decongestants, donepezil at bedtime (move it to the morning).',
    'CBT-I: stimulus control, sleep restriction or compression, relaxation and cognitive therapy; digital programs work for many older adults.'
  ])) + '</div>' +
    card('If medicine is still needed (after CBT-I, shared decision, lowest dose, shortest time)', table(['Option', 'Best for', 'In older adults'], [
      ['Low-dose doxepin (3–6 mg)', 'Staying asleep', 'Beers allows doses of 6 mg or less; higher doses are strongly anticholinergic'],
      ['Ramelteon', 'Falling asleep', 'Few harms; modest effect'],
      ['Orexin receptor antagonists (suvorexant, lemborexant, daridorexant)', 'Staying asleep', 'Next-day sleepiness; start low; avoid with narcolepsy <!-- VERIFY: Beers 2023 status of orexin antagonists -->'],
      ['Z-drugs (zolpidem, eszopiclone, zaleplon)', '—', 'Beers: avoid. Falls, fractures, complex sleep behaviors, crashes'],
      ['Benzodiazepines', '—', 'Beers: avoid. Falls, delirium, dependence; taper if already taking'],
      ['Diphenhydramine, doxylamine ("PM" products)', '—', 'Beers: avoid. Anticholinergic: confusion, retention, constipation; AASM suggests against'],
      ['Trazodone', '—', 'AASM suggests against for insomnia; orthostatic hypotension and falls'],
      ['Melatonin', 'Circadian timing', 'AASM suggests against for chronic insomnia; product content varies'],
      ['Antipsychotics (e.g. quetiapine)', '—', 'Do not use for sleep: metabolic harm, stroke and death in dementia']
    ])) +
    '<div class="grid2">' + card('Other sleep disorders to recognise', ul([
      '<b>Obstructive sleep apnea:</b> common and often atypical in older adults (nocturia, cognition, falls, atrial fibrillation). Treat with CPAP; avoid sedatives and opioids.',
      '<b>Restless legs:</b> check ferritin and transferrin saturation; replace iron if ferritin is 75 ng/mL or less or saturation is under 20%. Gabapentinoids are preferred; dopamine agonists are no longer standard because of augmentation (AASM 2025). Stop antihistamines, serotonergic and antidopaminergic drugs if possible.',
      '<b>REM sleep behavior disorder:</b> dream enactment; an early sign of Parkinson disease or Lewy body dementia. Make the bedroom safe first. <!-- VERIFY: drug options for REM sleep behavior disorder in older adults -->',
      '<b>Advanced sleep phase:</b> evening bright light and later activity rather than hypnotics.'
    ])) + card('Sleep in hospital and in dementia', ul([
      'Protect a block of sleep: cluster care, skip overnight vitals when stable, time blood draws and medicines away from 02:00–06:00.',
      'Quiet and dark at night (earplugs, eye mask, lower alarms), bright light and activity by day: part of delirium prevention.',
      'Do not start new hypnotics in hospital; remove "PRN sleep" orders for diphenhydramine.',
      'Dementia and "sundowning": daytime light, activity and a fixed routine; treat pain, constipation and retention; avoid sedatives.'
    ])) + '</div>',
  figs: [sleepFig()],
  after: calcs + calcScript,
  wrong: [
    ['Homeostatic sleep pressure builds by day', 'Long naps, then insomnia', 'Naps spend sleep pressure', 'Cannot sleep at night', 'One short early-afternoon nap at most'],
    ['Circadian timing (SCN, melatonin)', 'Advanced phase', 'Weaker, earlier clock with age; little daylight', 'Sleepy at 20:00, awake at 04:00', 'Evening bright light'],
    ['Upper airway stays open in sleep', 'Obstructive sleep apnea', 'Airway collapse, hypoxemia, arousals', 'Nocturia, cognition, AF, hypertension', 'STOP-Bang; sleep study; CPAP'],
    ['GABA-A tone is normal', 'Hypnotic-related fall or delirium', 'Benzodiazepine or Z-drug with slower clearance', 'Night-time fall, confusion, next-day sedation', 'Avoid (Beers); CBT-I; taper'],
    ['Dopamine and iron in the basal ganglia', 'Restless legs', 'Low brain iron; drugs (antihistamines, SSRIs)', 'Urge to move the legs in the evening', 'Iron if ferritin ≤75 ng/mL; gabapentinoid']
  ],
  boxes: {
    pearl: ['Ask "How long are you in bed, and how long are you asleep?": a big gap is the target of CBT-I sleep restriction.'],
    pit: ['Writing "diphenhydramine 25 mg at bedtime as needed" on an older inpatient: anticholinergic delirium and retention.'],
    hy: ['New nocturia, morning headaches or cognitive complaints in an older adult who snores: think sleep apnea.']
  },
  case: { title: 'Awake at 3 a.m.', stem: 'An 81-year-old goes to bed at 20:30 "because there is nothing else to do", lies awake for hours, naps after lunch and takes zolpidem 10 mg most nights. She fell on the way to the toilet last month. She takes furosemide at 18:00.', qa: [
    ['What is driving the insomnia?', 'Too long in bed (low sleep efficiency), daytime napping, an advanced bedtime and evening furosemide causing nocturia; zolpidem adds fall risk.'],
    ['Plan?', 'Sleep diary and CBT-I with a sleep window and stimulus control (later bedtime, fixed rise time, no naps), furosemide moved to the morning, and a supervised zolpidem taper; check for sleep apnea and restless legs; night light and a clear path to the toilet.']
  ] },
  quiz: { title: 'Sleep quiz', qs: [
    { stem: 'Which sleep change is typical of normal aging?', opts: ['More N3 deep sleep', 'Earlier sleep and wake times', 'Longer sleep latency to 2 hours', 'Daytime sleep attacks'], ans: 'b', exp: 'Phase advance; less N3 and more awakenings.' },
    { stem: 'First-line treatment for chronic insomnia in an older adult:', opts: ['Zolpidem', 'Diphenhydramine', 'CBT-I', 'Trazodone'], ans: 'c', exp: 'ACP 2016 and AASM 2021.' },
    { stem: 'In 9 hours in bed she sleeps 6 hours. Sleep efficiency is about:', opts: ['50%', '67%', '85%', '150%'], ans: 'b', exp: '6 ÷ 9 = 67%: a target for sleep restriction.' },
    { stem: 'Which sleep aid does the Beers list allow at low dose?', opts: ['Doxepin 6 mg or less', 'Temazepam', 'Zolpidem', 'Diphenhydramine'], ans: 'a', exp: 'Low-dose doxepin; avoid the others.' },
    { stem: 'Restless legs: ferritin 40 ng/mL. Next step:', opts: ['Pramipexole', 'Iron replacement', 'Clonazepam', 'Reassure'], ans: 'b', exp: 'Iron if ferritin is 75 or less (AASM 2025).' }
  ] },
  links: '<a href="#geri-delirium">delirium</a> · <a href="#geri-falls">falls</a> · <a href="../geri/pharmacology.html">Beers drugs and taper flows</a> · <a href="../neuro/pharmacology.html">insomnia drugs (neurology pharmacology)</a> · <a href="../pulm/physiology.html">pulmonary physiology</a>',
  sources: [REF.ohayon, REF.qaseem, REF.sateia, REF.edinger, REF.chung, REF.rls25, REF.beers]
});

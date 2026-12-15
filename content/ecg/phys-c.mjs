// ECG, part C: intro, must-know page, sources, calculator script.
import { def, quiz } from '../../build/author/html.mjs';
import { REF } from './refs.mjs';

export const intro = () => `<section class="section searchable" id="ecg-intro">
<div class="clinical-label">Start here</div>
<h2>How to use the ECG guide</h2>
<p>The practical 12-lead: how to measure on the paper, where the electrodes go and what each lead sees, how to get the axis, and the patterns that change management today. The conduction system, AV blocks and pre-excitation are already on the <a href="../cardio/physiology.html#pf-ecg">cardiology ECG figure</a>, and action potentials and antiarrhythmic classes on the <a href="../cardio/physiology.html#cardio-ap">cardiology page</a>; QT-prolonging drugs are mapped on the <a href="../pharm/anatomy.html#anat-qt">pharmacology QT view</a>.</p>
<div class="phys-organs"><a href="#ecg-paper">Paper &amp; intervals<span>Rate, PR, QRS, QTc</span></a><a href="#ecg-leads">Leads<span>Placement, territories</span></a><a href="#ecg-axis">Axis<span>Quadrant method</span></a><a href="#ecg-patterns">Patterns<span>STEMI, K⁺, LVH, BBB</span></a><a href="#ecg-arrhy">Arrhythmias<span>AF, flutter, SVT, VT, blocks</span></a><a href="#ecg-must">Must-know page<span>Concepts, missed questions</span></a></div>
<div class="grid2">
<div class="card"><h4>Using the figures</h4><ul><li><b>Next / Play</b> walks through a systematic read; arrow keys work when the figure has focus.</li><li><b>Overlay</b> buttons redraw the tracing for a rhythm, placement error or pattern.</li><li>Waveforms are schematic teaching drawings, not recordings.</li></ul></div>
<div class="card"><h4>Hover definitions</h4><p>For example ${def('contiguous leads', 'Leads that face the same wall of the heart, such as II, III and aVF.')}, ${def('J point', 'The end of the QRS and start of the ST segment.')} and ${def('reciprocal change', 'ST depression in leads facing the opposite wall from an ST elevation; supports a true infarct.')}.</p></div>
</div>
</section>`;

export const must = () => `<section class="section searchable" id="ecg-must">
<div class="clinical-label">Final page</div>
<h2>ECG Essentials Every Internal Medicine Resident Should Know</h2>
<h3>The 20 highest-yield points</h3>
<h4>Measuring</h4><ol class="p50" start="1"><li>Small box 40 ms, big box 200 ms.</li><li>Rate = 300 / big boxes.</li><li>PR 120–200; QRS under 120.</li><li>QTc above 500: act.</li><li>Irregular rhythm: 10-second count × 6.</li></ol>
<h4>Leads and axis</h4><ol class="p50" start="6"><li>V1–V2 at the 4th space.</li><li>Inferior II, III, aVF; lateral I, aVL, V5–V6.</li><li>V4R with inferior STEMI.</li><li>I and aVF positive: normal axis.</li><li>Lead I negative everywhere: check the arm leads.</li></ol>
<h4>Patterns</h4><ol class="p50" start="11"><li>STEMI: 2 contiguous leads, reciprocal change.</li><li>Pericarditis: diffuse, PR depression.</li><li>Posterior MI: ST depression V1–V3.</li><li>aVR elevation + diffuse depression: left main.</li><li>Wellens: pain-free LAD warning.</li></ol>
<h4>Electrolytes and blocks</h4><ol class="p50" start="16"><li>Peaked T → wide QRS: calcium now.</li><li>U waves: low K⁺.</li><li>RBBB: rsR′ V1.</li><li>LBBB: QS V1, masks ischemia.</li><li>Brugada: coved V1–V2, fever unmasks.</li></ol>
${quiz('Most commonly missed board questions', [
  { stem: 'Regular narrow tachycardia at exactly 150:', opts: ['Sinus tachycardia', 'Atrial flutter 2:1', 'AF', 'VT'], ans: 'b', exp: 'Look for flutter waves.' },
  { stem: 'ST depression V1–V3, tall R V2, chest pain:', opts: ['Anterior ischemia', 'Posterior STEMI', 'RBBB', 'LVH'], ans: 'b', exp: 'V7–V9.' },
  { stem: 'K⁺ 7.4 with wide QRS, first drug:', opts: ['Insulin', 'Calcium', 'Kayexalate', 'Furosemide'], ans: 'b', exp: 'Membrane stabilization.' },
  { stem: 'Left axis with qR in aVL and rS in inferior leads:', opts: ['LPFB', 'LAFB', 'RVH', 'PE'], ans: 'b', exp: 'Anterior fascicle.' },
  { stem: 'Inferior STEMI with hypotension after nitrates:', opts: ['LV failure', 'RV infarction', 'Tamponade', 'Sepsis'], ans: 'b', exp: 'Record V4R; give fluid.' },
  { stem: 'Coved ST elevation V1–V2 during fever:', opts: ['Pericarditis', 'Brugada', 'Early repolarization', 'RBBB'], ans: 'b', exp: 'Antipyretics, avoid Na-channel blockers.' }
])}
<div class="pgrid">
<div class="pbox pearl"><b class="pk">Board Pearl</b><p>Same order every time: rate, rhythm, axis, intervals, morphology.</p></div>
<div class="pbox pit"><b class="pk">Common Pitfall</b><p>Trusting the computer read for STEMI, QTc in BBB or AF, and lead reversal.</p></div>
<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b><p>Serial ECGs beat a single tracing when the story is ischemic.</p></div>
</div>
</section>`;

export const sources = () => `<section class="section searchable" id="ecg-sources"><div class="kicker">Sources</div><h2>Sources for the ECG guide</h2><div class="sourcebox"><ol>
${[REF.kligfield, REF.surawicz, REF.rautaharju, REF.hancock, REF.wagner, REF.thygesen, REF.drew, REF.antz, REF.joglar, REF.page].map(x => '<li>' + x + '</li>').join('\n')}
</ol></div><p class="note">Schematic waveforms drawn for teaching; criteria follow the cited AHA/ACCF/HRS statements and consensus documents. DOIs were checked against PubMed.</p></section>`;

export const calcScript = () => `<script>
window.ATLAS_CALCS=Object.assign(window.ATLAS_CALCS||{},{
qtc:function(){
  var qt=num('qtc-qt'),hr=num('qtc-hr'),f=$('qtc-sex').value==='f',qrs=num('qtc-qrs');
  if(![qt,hr].every(isFinite)||hr<=0){$('qtc-total').textContent='-';$('qtc-interp').textContent='Enter QT and heart rate.';return;}
  var rr=60/hr,b=qt/Math.sqrt(rr),fr=qt/Math.cbrt(rr),use=hr>90?fr:b,lim=f?460:450;
  $('qtc-total').textContent=Math.round(b)+' · '+Math.round(fr)+' ms';
  var x='RR '+Math.round(rr*1000)+' ms. ';
  x+=use>500?tier('high','QTc above 500 ms')+' High torsades risk: stop QT drugs, correct K⁺ and Mg²⁺, telemetry.':use>=lim?tier('mid','Prolonged')+' Above the '+lim+' ms limit for '+(f?'women':'men')+'; review drugs and electrolytes.':use<=390?tier('mid','Short')+' Consider hypercalcemia, digoxin, short-QT syndrome.':tier('low','Normal');
  if(hr>90)x+='<br><span class="subtle">Rate above 90: Fridericia used for the interpretation (Bazett over-corrects).</span>';
  if(isFinite(qrs)&&qrs>=120)x+='<br><span class="subtle">QRS '+qrs+' ms: part of the QT is depolarization. JT = '+Math.round(qt-qrs)+' ms; consider QT − (QRS − 100) ≈ '+Math.round(use-(qrs-100))+' ms as an adjusted QTc.</span>';
  $('qtc-interp').innerHTML=x;
},
axis:function(){
  var a=num('ax-i'),b=num('ax-f');
  if(![a,b].every(isFinite)||(a===0&&b===0)){$('axis-total').textContent='-';$('axis-interp').textContent='Enter net QRS deflections in I and aVF.';return;}
  var d=Math.round(Math.atan2(b,a)*180/Math.PI);
  $('axis-total').textContent=(d>0?'+':'')+d+'°';
  $('axis-interp').innerHTML=d>=-30&&d<=90?tier('low','Normal axis'):d<-30&&d>=-90?tier('mid','Left axis deviation')+' Commonest cause: left anterior fascicular block; also inferior MI, LVH, LBBB, pacing.':d>90&&d<=180?tier('mid','Right axis deviation')+' RVH, PE, COPD, left posterior fascicular block, lateral MI; can be normal in young thin adults.':tier('high','Extreme axis')+' Ventricular rhythm, severe hyperkalemia, pacing or lead reversal.';
}});
</script>
`;

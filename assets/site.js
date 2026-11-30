/* IM Physiology & Surgical Anatomy Atlas: shared page script.
   Ported from reference/gi-quick-reference (shell, GS JS, PHYS JS). Section markers kept from the reference.
   Order: 0 manifest/routing · 1 shell render · 2 theme · 3 inline calculators · 4 topics/nav/hash · 5 global search
          6 page filter + nav spy · 7 physiology figures, quizzes, definitions */
const $=id=>document.getElementById(id);
const num=id=>parseFloat($(id).value);

// ---- 0. manifest & routing ------------------------------------------------
const M=window.ATLAS_MANIFEST||{site:{title:'IM Atlas'},specs:[],synonyms:{}};
const BODY=document.body;
const SPEC=BODY.dataset.spec||'';                 // '' on the hub
const PKIND=BODY.dataset.page||'hub';             // physiology | anatomy | hub
const ROOT=BODY.dataset.root||'';
const PAGE=SPEC?SPEC+'/'+PKIND:'hub';             // page key used by search entries
const specById=Object.fromEntries((M.specs||[]).map(s=>[s.id,s]));
const PAGE_NAMES={physiology:'physiology',anatomy:'surgical anatomy'};
function pageHref(key){ // key: 'gi/physiology' | 'hub'
  if(key==='hub')return M.inline?'index.html':ROOT+'index.html';
  const [s,p]=key.split('/');return M.inline?s+'-'+p+'.html':ROOT+s+'/'+p+'.html';
}
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---- 1. shell render (sidebar, top bar, footer) -----------------------------
(function renderShell(){
  const aside=document.querySelector('[data-shell="aside"]');
  const cur=specById[SPEC];
  if(aside){
    let h='<div class="brand"><a href="'+pageHref('hub')+'">'+escH(M.site.title)+'<small>'+escH(M.site.subtitle||'')+'</small></a></div>';
    h+='<nav class="sidetabs" aria-label="Site pages">'+tabsHTML()+'</nav>';
    h+='<div class="search"><input aria-label="Filter this page" id="q" placeholder="'+escH(BODY.dataset.filterPh||'Filter this page')+'" type="search"></div>';
    h+='<div class="navlabel">On this page</div><nav id="nav" aria-label="Topics">'+navHTML()+'</nav>';
    h+='<button type="button" class="navspecs-toggle" aria-expanded="'+(SPEC?'false':'true')+'" aria-controls="navspecs">Specialties<span class="chev" aria-hidden="true"></span></button>';
    h+='<nav class="navspecs" id="navspecs" aria-label="Specialties"'+(SPEC?' hidden':'')+'>'+(M.specs||[]).map(s=>{
      const live=s.status==='live';const href=live?pageHref(s.id+'/'+(s.id===SPEC?PKIND:s.pages[0])):pageHref('hub')+'#spec-'+s.id;
      return '<a href="'+href+'"'+(s.id===SPEC?' aria-current="true"':'')+(live?'':' class="planned"')+'><span class="sdot '+s.id+'" aria-hidden="true"></span>'+escH(s.name)+(live?'':'<small>planned</small>')+'</a>';}).join('')+'</nav>';
    h+='<div class="navlabel">Theme</div><div class="themeseg" role="group" aria-label="Colour theme"><button type="button" data-theme-set="auto">Auto</button><button type="button" data-theme-set="light">Light</button><button type="button" data-theme-set="dark">Dark</button></div>';
    h+='<div class="navlabel">Status</div><div class="status">'+escH(M.site.status||'Educational reference. Simplified schematics; verify clinical details against current sources.')+'</div>';
    aside.innerHTML=h;
    const tg=aside.querySelector('.navspecs-toggle'),ns=$('navspecs');
    if(!SPEC&&window.matchMedia&&matchMedia('(max-width:980px)').matches){ns.hidden=true;tg.setAttribute('aria-expanded','false');} // hub on phones: the grid already lists them
    tg.addEventListener('click',()=>{const o=ns.hidden;ns.hidden=!o;tg.setAttribute('aria-expanded',String(o));});
  }
  const top=document.querySelector('[data-shell="topbar"]');
  if(top){
    top.outerHTML='<!-- GS:START --><div class="gs-wrap"><nav class="pagetabs" aria-label="Site pages">'+tabsHTML()+'</nav><div class="gs" role="search">'+
    '<div class="gs-box"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'+
    '<input id="gs-q" type="search" autocomplete="off" spellcheck="false" placeholder="Search all specialties: physiology, figures, anatomy…" role="combobox" aria-expanded="false" aria-controls="gs-res" aria-autocomplete="list" aria-label="Search the atlas">'+
    '<button type="button" class="gs-clear" id="gs-clear" aria-label="Clear search" hidden>×</button><span class="gs-kbd" aria-hidden="true">/</span></div>'+
    '<div class="gs-res" id="gs-res" role="listbox" aria-label="Search results" hidden></div></div></div><!-- GS:END -->';
  }
  const ft=document.querySelector('[data-shell="footer"]');
  if(ft)ft.textContent=M.site.footer||M.site.title;
  function tabsHTML(){
    const a=(key,label)=>'<a href="'+pageHref(key)+'"'+(key===PAGE?' aria-current="page"':'')+'>'+escH(label)+'</a>';
    let t=a('hub','All specialties');
    if(cur)cur.pages.forEach(p=>{t+=a(cur.id+'/'+p,cur.short+' '+PAGE_NAMES[p]);});
    return t;
  }
  function navHTML(){
    const sec=root=>[...root.querySelectorAll('section.section[id]')].filter(s=>s.querySelector('h2')&&!/-sources$/.test(s.id))
      .map(s=>'<a href="#'+s.id+'">'+escH(s.querySelector('h2').textContent.trim())+'</a>').join('');
    const tps=[...document.querySelectorAll('.topic')];
    if(!tps.length)return '<div class="subnav" style="margin-left:0;border-left:0;padding-left:0">'+sec(document)+'</div>';
    return tps.map(t=>'<div class="navtopic" data-topic="'+t.id+'"><div class="navrow"><button class="navchev" type="button" aria-expanded="true" aria-label="Show sections"><span class="chev" aria-hidden="true"></span></button><a class="topic-main" href="#'+t.id+'">'+escH(t.querySelector('.topic-title').textContent)+'</a></div><div class="subnav">'+sec(t)+'</div></div>').join('');
  }
})();

// ---- 2. theme (Auto / Light / Dark) ---------------------------------------
(function(){
  const KEY='atlas-theme';
  function apply(t){
    if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('[data-theme-set]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeSet===(t||'auto'))));
  }
  let t='auto';try{t=localStorage.getItem(KEY)||'auto'}catch(e){}
  apply(t);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-set]');if(!b)return;const v=b.dataset.themeSet;try{localStorage.setItem(KEY,v)}catch(_){}apply(v);});
})();

// ---- 3. inline physiology calculators (reference pattern) -------------------
function sog(){
  const na=num('sog-na'),k=num('sog-k'),m=num('sog-osm');
  if(!isFinite(na)||!isFinite(k)){$('sog-total').textContent='-';$('sog-interp').textContent='Enter stool sodium and potassium.';return;}
  const g=Math.round(290-2*(na+k));$('sog-total').textContent=g;
  let x=g>125?tier('mid','Osmotic')+' A non-absorbed solute is present: carbohydrate malabsorption, magnesium, PEG, lactulose or sorbitol. Should stop with fasting.':g<50?tier('high','Secretory')+' Electrolytes explain the osmoles: infection, bile acids, microscopic colitis, hormone-secreting tumors, stimulant laxatives. Persists with fasting.':tier('low','Indeterminate')+' Gap 50–125: mixed mechanism or overlap; use the fasting test and clinical clues.';
  if(isFinite(m)&&m>0){if(m<250)x+='<br>'+tier('high','Osmolality < 250')+' Too dilute for stool: water or urine contamination (factitious).';else if(m>400)x+='<br><span class="subtle">Osmolality > 400: sample sat at room temperature (fermentation) or urine contamination.</span>';}
  $('sog-interp').innerHTML=x;
}
function tier(cls,txt){return '<span class="tier '+cls+'">'+txt+'</span>'}
const calcs=Object.assign({sog},window.ATLAS_CALCS||{});
Object.entries(calcs).forEach(([k,fn])=>{
  if(!$(k))return;
  document.querySelectorAll('#'+k+' select,#'+k+' input').forEach(el=>{el.addEventListener('change',fn);el.addEventListener('input',fn);});
  fn();
});
document.querySelectorAll('[data-reset]').forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.reset;
  document.querySelectorAll('#'+k+' select').forEach(s=>s.selectedIndex=0);
  document.querySelectorAll('#'+k+' input[type=checkbox]').forEach(c=>c.checked=false);
  document.querySelectorAll('#'+k+' input[type=number]').forEach(c=>c.value=c.defaultValue);
  calcs[k]();
}));

// ---- 4. collapsible topics, nav and hash deep links (reference) ------------
const reduceMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const STORE='atlas-open-topics';
let openSet=new Set();
try{openSet=new Set(JSON.parse(localStorage.getItem(STORE)||'[]'))}catch(e){}
function saveOpen(){try{localStorage.setItem(STORE,JSON.stringify([...openSet]))}catch(e){}}
const topics=[...document.querySelectorAll('.topic')];
function setOpen(t,open,save){
  t.classList.toggle('open',open);
  t.querySelector('.topic-toggle').setAttribute('aria-expanded',String(open));
  t.querySelector('.topic-body').hidden=!open;
  if(save!==false){open?openSet.add(t.id):openSet.delete(t.id);saveOpen();}
}
topics.forEach(t=>{
  setOpen(t,openSet.has(t.id)||t.dataset.pin==='open',false);
  t.querySelector('.topic-toggle').addEventListener('click',()=>setOpen(t,!t.classList.contains('open')));
});
function scopeTopics(scope){return topics.filter(t=>scope==='all'||t.dataset.spec===scope)}
document.querySelectorAll('[data-expand]').forEach(b=>b.addEventListener('click',()=>scopeTopics(b.dataset.expand).forEach(t=>setOpen(t,true))));
document.querySelectorAll('[data-collapse]').forEach(b=>b.addEventListener('click',()=>scopeTopics(b.dataset.collapse).forEach(t=>setOpen(t,false))));
function setNav(n,open){n.querySelector('.subnav').hidden=!open;n.querySelector('.navchev').setAttribute('aria-expanded',String(open));}
document.querySelectorAll('.navtopic').forEach(n=>{
  const b=n.querySelector('.navchev');
  b.setAttribute('aria-label','Show '+n.querySelector('.topic-main').textContent+' sections');
  b.addEventListener('click',()=>setNav(n,n.querySelector('.subnav').hidden));
});
function openNavFor(tid){const n=document.querySelector('.navtopic[data-topic="'+tid+'"]');if(n)setNav(n,true);}
function reveal(id,scroll){
  const el=document.getElementById(id);if(!el)return false;
  const t=el.classList.contains('topic')?el:el.closest('.topic');
  if(t){if(!t.classList.contains('open'))setOpen(t,true);openNavFor(t.id);}
  const d=el.closest('details');if(d)d.open=true;
  if(scroll)requestAnimationFrame(()=>el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'}));
  return true;
}
window.reveal=reveal;
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const id=decodeURIComponent(a.getAttribute('href').slice(1));
  if(!id||!document.getElementById(id))return;
  e.preventDefault();reveal(id,true);
  try{history.replaceState(null,'','#'+id)}catch(_){}
});
window.addEventListener('hashchange',()=>reveal(decodeURIComponent(location.hash.slice(1)),true));
if(location.hash)reveal(decodeURIComponent(location.hash.slice(1)),true);

// GS JS START
(function(){
  const inp=document.getElementById('gs-q'),box=document.getElementById('gs-res'),clr=document.getElementById('gs-clear');if(!inp)return;
  const SYN=Object.assign({},M.synonyms||{});
  const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[₀-₉]/g,c=>String.fromCharCode(c.charCodeAt(0)-8272)).replace(/[⁰¹²³⁴-⁹]/g,'');
  function textOf(el){let s='';const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&p.closest('script,style,.gs-wrap')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});let n;while((n=w.nextNode()))s+=n.nodeValue+' ';return s.replace(/\s+/g,' ').trim();}
  let docs=[],vocab=new Set(),built=false,hid=0;
  const topicName=t=>{const e=t&&t.querySelector('.topic-title');return e?e.textContent.trim():''};
  function add(d){if(!d.page)d.page=PAGE;if(d.spec===undefined)d.spec=SPEC;d.nt=norm(d.title);d.nb=norm(d.body||'');d.nc=norm(d.crumb||'');docs.push(d);}
  function indexPage(){ // the reference's DOM extractor, unchanged except for spec/page keys
    document.querySelectorAll('.topic').forEach(t=>{
      const tn=topicName(t);const sum=(t.querySelector('.topic-sum')||{}).textContent||'';
      add({kind:'topic',title:tn,crumb:'Topic',body:sum,id:t.id,w:3});
      t.querySelectorAll('section.searchable[id]').forEach(sec=>{
        const h2=sec.querySelector('h2');const lbl=sec.querySelector('.clinical-label,.kicker');
        const title=h2?h2.textContent.trim():tn;
        add({kind:'section',title,crumb:tn+(lbl?' › '+lbl.textContent.trim():''),body:textOf(sec),id:sec.id,w:2});
        sec.querySelectorAll('h3,h4').forEach(h=>{
          if(h.closest('.scorecard,.pfig,.pquiz,.topic-head,.anat-figure'))return;
          let body='',n=h.nextElementSibling,c=0;
          while(n&&!/^H[234]$/.test(n.tagName)&&c<6){body+=' '+textOf(n);n=n.nextElementSibling;c++;}
          if(!h.id)h.id='gs-h'+(++hid);
          add({kind:'heading',title:h.textContent.trim(),crumb:tn+' › '+title,body:body.slice(0,4000),id:h.id,w:1.4});
        });
        sec.querySelectorAll('.scorecard[id]').forEach(sc=>{const h=sc.querySelector('h3');if(h)add({kind:'calc',title:h.textContent.trim(),crumb:tn+' › '+title,body:textOf(sc),id:sc.id,w:2.2});});
        sec.querySelectorAll('.pfig[id]').forEach(f=>{let st='';const j=f.querySelector('script.psteps');if(j)try{st=JSON.parse(j.textContent).map(x=>x.t+' '+x.d).join(' ')}catch(e){}
          const ov=[...f.querySelectorAll('.povl button[data-ov]:not([data-ov=""]),.phorm button')].map(b=>b.textContent+' '+(b.dataset.cap||b.dataset.info||'')).join(' ');
          add({kind:'fig',title:f.querySelector('.pfig-title').textContent.trim(),crumb:tn+' › '+title,body:st+' '+ov+' '+textOf(f.querySelector('.pcap')),id:f.id,w:2});});
      });
    });
    if(!topics.length)document.querySelectorAll('section.searchable[id]').forEach(sec=>{const h2=sec.querySelector('h2');if(h2)add({kind:'section',title:h2.textContent.trim(),crumb:'Atlas',body:textOf(sec),id:sec.id,w:2});});
    const D=(window.ATLAS_ANATOMY||{})[SPEC];
    if(D&&PKIND==='anatomy')try{const cats=Object.fromEntries(D.categories.map(c=>[c.id,c.name]));const sp=specById[SPEC]||{short:SPEC};
      D.views.forEach(v=>{const im=v.implications||{};add({kind:'anat',title:v.name,crumb:sp.short+' surgical anatomy › '+(cats[v.category]||''),body:[v.title,v.desc,v.indication,v.caption,(v.effects||[]).map(e=>e.title+' '+e.text).join(' '),(v.notes||[]).map(n=>n.rows.map(r=>r.join(' ')).join(' ')).join(' '),[].concat(im.access||[],im.imaging||[],(im.complications||[]).map(c=>c.text),im.redFlags||[]).join(' ')].join(' '),id:'anat-'+v.id,w:2});});}catch(e){}
  }
  function build(){
    docs=[];indexPage();
    (window.ATLAS_SEARCH||[]).forEach(d=>{if(d.page!==PAGE)add(Object.assign({},d));});
    vocab=new Set();docs.forEach(d=>(d.nt+' '+d.nb).split(/[^a-z0-9]+/).forEach(w=>{if(w.length>3)vocab.add(w)}));built=true;
  }
  window.__gsExport=()=>{if(!built)build();return docs.filter(d=>d.page===PAGE).map(d=>({kind:d.kind,title:d.title,crumb:d.crumb,body:(d.body||'').slice(0,d.kind==='heading'?1500:6000),id:d.id,w:d.w,page:d.page,spec:d.spec}));};
  // lazy-load other specialties' index chunks (plain <script> tags so it works from file://)
  let chunksRequested=false;
  function loadChunks(){
    if(chunksRequested||M.inline)return;chunksRequested=true;
    const live=(M.specs||[]).filter(s=>s.status==='live');let left=live.length;if(!left)return;
    live.forEach(s=>{const sc=document.createElement('script');sc.src=ROOT+'search/'+s.id+'.js';
      sc.onload=sc.onerror=()=>{if(--left===0){build();if(document.activeElement===inp||inp.value)render();}};document.head.appendChild(sc);});
  }
  function terms(q){
    let s=norm(q).trim();const out=[];
    s.split(/\s+/).filter(Boolean).forEach(w=>{const k=w.replace(/[^a-z0-9.\-]/g,'');if(SYN[k]&&SYN[k]!==k)out.push({t:k,alt:norm(SYN[k])});else if(k)out.push({t:k,alt:null});});
    return out;
  }
  function hasTerm(txt,t){
    if(t.alt&&txt.includes(t.alt))return true;
    if(t.t.length<=3){return new RegExp('(^|[^a-z0-9])'+t.t.replace(/[.\-]/g,'\\$&')+'([^a-z0-9]|$)').test(txt);}
    return txt.includes(t.t);
  }
  function count(txt,s){if(!s)return 0;let n=0,i=0;while((i=txt.indexOf(s,i))!==-1&&n<20){n++;i+=s.length;}return n;}
  function search(q){
    if(!built)build();
    const ts=terms(q);if(!ts.length)return [];
    const phrase=norm(q).trim();
    const res=[];
    for(const d of docs){
      const all=d.nt+' '+d.nc+' '+d.nb;
      if(!ts.every(t=>hasTerm(all,t)))continue;
      let sc=0;
      for(const t of ts){const keys=[t.t,t.alt].filter(Boolean);
        for(const k of keys){if(d.nt.includes(k))sc+=12;if(d.nt.startsWith(k))sc+=6;if(d.nc.includes(k))sc+=3;sc+=Math.min(8,count(d.nb,k));}}
      if(phrase.length>3&&d.nt.includes(phrase))sc+=25;else if(phrase.length>3&&d.nb.includes(phrase))sc+=8;
      if(d.nt===phrase)sc+=30;
      if(d.spec===SPEC)sc+=0.5;        // current specialty first on ties
      res.push({d,sc:sc*d.w});
    }
    res.sort((a,b)=>b.sc-a.sc);
    const seen=new Set(),out=[];
    for(const r of res){const k=r.d.page+'|'+r.d.kind+'|'+r.d.title+'|'+r.d.crumb;if(seen.has(k))continue;seen.add(k);out.push(r.d);}
    return out;
  }
  function suggest(q){
    const ws=norm(q).split(/\s+/).filter(Boolean);let changed=false;
    const fixed=ws.map(w=>{if(w.length<4||vocab.has(w)||SYN[w])return w;let best=null,bd=3;
      for(const v of vocab){if(Math.abs(v.length-w.length)>2)continue;const dd=lev(w,v,bd);if(dd<bd){bd=dd;best=v;if(dd===1)break;}}
      if(best&&bd<=2){changed=true;return best;}return w;});
    return changed?fixed.join(' '):null;
  }
  function lev(a,b,max){const m=a.length,n=b.length;let prev=Array.from({length:n+1},(_,j)=>j);
    for(let i=1;i<=m;i++){const cur=[i];let rowMin=i;for(let j=1;j<=n;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));rowMin=Math.min(rowMin,cur[j]);}if(rowMin>=max)return max;prev=cur;}return prev[n];}
  const esc=escH;
  function hi(text,ts){let h=esc(text);const ks=[...new Set(ts.flatMap(t=>[t.t,t.alt]).filter(k=>k&&k.length>1))].sort((a,b)=>b.length-a.length);
    if(!ks.length)return h;const re=new RegExp('('+ks.map(k=>k.replace(/[.*+?^${}()|[\]\\\-]/g,'\\$&')).join('|')+')','gi');return h.replace(re,'<mark>$1</mark>');}
  function snippet(d,ts){const b=d.body||'';if(!b)return '';const nb=norm(b);let pos=-1;
    for(const t of ts){for(const k of [t.alt,t.t]){if(!k)continue;const i=nb.indexOf(k);if(i>=0&&(pos<0||i<pos))pos=i;}}
    if(pos<0)return esc(b.slice(0,150))+(b.length>150?'…':'');
    const st=Math.max(0,pos-60),en=Math.min(b.length,pos+120);
    return (st>0?'…':'')+hi(b.slice(st,en),ts)+(en<b.length?'…':'');}
  const LBL={topic:'Topic',section:'Section',heading:'Section',calc:'Calculator',fig:'Figure',anat:'Anatomy'};
  const pageLabel=d=>{if(d.page==='hub')return 'Atlas home · ';const [s,p]=d.page.split('/');const sp=specById[s];return '<span class="sdot '+s+'" aria-hidden="true"></span>'+esc(sp?sp.short:s)+' '+PAGE_NAMES[p]+' · ';};
  let results=[],shownRes=[],sel=-1,limit=12,specFilter='all';
  function open(v){box.hidden=!v;inp.setAttribute('aria-expanded',String(v));}
  function render(){
    const q=inp.value;clr.hidden=!q;
    if(!q.trim()){box.innerHTML='<div class="gs-tips"><b>Search every specialty</b>, including collapsed sections, figure steps and overlays, quizzes and every surgical anatomy view. Abbreviations work (MMC, TIPS, RYGB). Press <b>/</b> to focus, <b>↑ ↓</b> to move, <b>Enter</b> to open.<br>Try: <button type="button" data-try="secretin">secretin</button><button type="button" data-try="bilirubin">bilirubin</button><button type="button" data-try="Whipple">Whipple</button><button type="button" data-try="migrating motor complex">migrating motor complex</button><button type="button" data-try="TIPS">TIPS</button><button type="button" data-try="gastric bypass B12">gastric bypass B12</button></div>';open(document.activeElement===inp);return;}
    const ts=terms(q);results=search(q);
    const counts={};results.forEach(d=>{counts[d.spec||'']=(counts[d.spec||'']||0)+1;});
    if(specFilter!=='all'&&!counts[specFilter])specFilter='all';
    shownRes=specFilter==='all'?results:results.filter(d=>d.spec===specFilter);
    sel=shownRes.length?0:-1;
    if(!results.length){const sg=suggest(q);box.innerHTML='<div class="gs-empty">No results for <b>'+esc(q)+'</b>.'+(sg?' Did you mean <button type="button" data-try="'+esc(sg)+'">'+esc(sg)+'</button>?':' Try fewer or different words.')+'</div>';open(true);return;}
    const specIds=Object.keys(counts).filter(Boolean);
    const chips=specIds.length>1?'<div class="gs-specs" role="group" aria-label="Filter by specialty"><button type="button" data-spec-f="all" aria-pressed="'+(specFilter==='all')+'">All<span class="n">'+results.length+'</span></button>'+
      specIds.map(s=>'<button type="button" data-spec-f="'+s+'" aria-pressed="'+(specFilter===s)+'"><span class="sdot '+s+'" aria-hidden="true"></span>'+esc((specById[s]||{}).short||s)+'<span class="n">'+counts[s]+'</span></button>').join('')+'</div>':'';
    const shown=shownRes.slice(0,limit);
    box.innerHTML='<div class="gs-meta"><span>'+shownRes.length+' result'+(shownRes.length>1?'s':'')+'</span><span>Enter to open · Esc to close</span></div>'+chips+shown.map((d,i)=>
      '<a class="gs-item" role="option" id="gs-o'+i+'" href="'+(d.page!==PAGE?pageHref(d.page):'')+'#'+d.id+'" data-i="'+i+'" aria-selected="'+(i===sel)+'"><div class="t"><span class="gs-badge k-'+d.kind+'">'+LBL[d.kind]+'</span>'+hi(d.title,ts)+'</div><div class="c">'+(d.page!==PAGE?'<b>'+pageLabel(d)+'</b>':'')+esc(d.crumb||'')+'</div>'+(d.kind!=='topic'?'<div class="s">'+snippet(d,ts)+'</div>':'')+'</a>').join('')
      +(shownRes.length>limit?'<button type="button" class="gs-more">Show all '+shownRes.length+' results</button>':'');
    inp.setAttribute('aria-activedescendant',sel>=0?'gs-o'+sel:'');open(true);
  }
  function move(k){const items=box.querySelectorAll('.gs-item');if(!items.length)return;sel=(sel+k+items.length)%items.length;items.forEach((x,i)=>x.setAttribute('aria-selected',String(i===sel)));items[sel].scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant','gs-o'+sel);}
  function clearMarks(){document.querySelectorAll('mark.gs-hit').forEach(m=>{const p=m.parentNode;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize();});}
  function markIn(el,ts){
    const ks=[...new Set(ts.flatMap(t=>[t.alt,t.t]).filter(k=>k&&k.length>2))];if(!ks.length)return null;
    const re=new RegExp(ks.map(k=>k.replace(/[.*+?^${}()|[\]\\\-]/g,'\\$&')).join('|'),'i');let first=null,n=0;
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:x=>{const p=x.parentElement;return !p||p.closest('script,style,svg,.gs-wrap,button,select,option')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    const nodes=[];let x;while((x=w.nextNode()))nodes.push(x);
    for(const t of nodes){if(n>40)break;const m=re.exec(t.nodeValue);if(!m)continue;
      const r=t.splitText(m.index);r.splitText(m[0].length);const mk=document.createElement('mark');mk.className='gs-hit';mk.textContent=r.nodeValue;r.parentNode.replaceChild(mk,r);n++;if(!first)first=mk;}
    return first;
  }
  function go(d){
    if(!d)return;open(false);clearMarks();
    if(d.page&&d.page!==PAGE){try{sessionStorage.setItem('gs-pending',JSON.stringify({id:d.id,q:inp.value,kind:d.kind}))}catch(_){}location.href=pageHref(d.page)+'#'+d.id;return;}
    const ts=terms(inp.value);const el=document.getElementById(d.id);
    if(d.kind==='anat'){const b=document.getElementById(d.id);if(b){reveal(d.id,false);b.click();const ex=document.getElementById('anat-explorer');if(ex){setTimeout(()=>ex.scrollIntoView({behavior:'auto',block:'start'}),60);ex.classList.remove('gs-flash');void ex.offsetWidth;ex.classList.add('gs-flash');}}try{history.replaceState(null,'','#'+d.id)}catch(_){}return;}
    reveal(d.id,false);
    if(el){el.querySelectorAll('details').forEach(dt=>{if(markIn(dt,ts)){dt.open=true;}});clearMarks();
      const first=(d.kind==='topic')?null:markIn(el,ts);
      const tgt=(first&&d.kind!=='calc'&&d.kind!=='fig')?first:el;
      const dt=tgt.closest&&tgt.closest('details');if(dt)dt.open=true;
      setTimeout(()=>{tgt.scrollIntoView({behavior:'auto',block:tgt===el?'start':'center'});
        const fl=(tgt===el)?el:(tgt.closest('tr,li,p,.card,.callout,.step,.decision-box,td')||tgt);fl.classList.remove('gs-flash');void fl.offsetWidth;fl.classList.add('gs-flash');},60);
      setTimeout(clearMarks,9000);}
    try{history.replaceState(null,'','#'+d.id)}catch(_){}
  }
  try{const pd=JSON.parse(sessionStorage.getItem('gs-pending')||'null');sessionStorage.removeItem('gs-pending');
    if(pd&&location.hash==='#'+pd.id){inp.value=pd.q;setTimeout(()=>{if(!built)build();const ld=docs.find(x=>x.id===pd.id&&x.page===PAGE)||{kind:pd.kind,id:pd.id,page:PAGE};go(ld);clr.hidden=!inp.value;},350);}}catch(_){}
  inp.addEventListener('input',()=>{limit=12;render();});
  inp.addEventListener('focus',()=>{loadChunks();render();});
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();if(box.hidden)render();else move(1);}
    else if(e.key==='ArrowUp'){e.preventDefault();move(-1);}
    else if(e.key==='Enter'){e.preventDefault();if(sel>=0)go(shownRes[sel]);}
    else if(e.key==='Escape'){if(!box.hidden)open(false);else{inp.value='';render();inp.blur();}}
  });
  box.addEventListener('mousedown',e=>e.preventDefault());
  box.addEventListener('click',e=>{
    const it=e.target.closest('.gs-item');if(it){e.preventDefault();e.stopPropagation();go(shownRes[+it.dataset.i]);return;}
    const tr=e.target.closest('[data-try]');if(tr){inp.value=tr.dataset.try;limit=12;render();inp.focus();return;}
    const sf=e.target.closest('[data-spec-f]');if(sf){specFilter=sf.dataset.specF;limit=12;render();inp.focus();return;}
    if(e.target.closest('.gs-more')){limit=200;render();}
  });
  clr.addEventListener('click',()=>{inp.value='';clearMarks();render();inp.focus();});
  inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)open(false)},120));
  document.addEventListener('keydown',e=>{
    const tag=(e.target.tagName||'').toLowerCase();const typing=tag==='input'||tag==='textarea'||tag==='select'||e.target.isContentEditable;
    if((e.key==='/'&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();inp.focus();inp.select();}
  });
})();
// GS JS END

// ---- 6. page filter + active section in nav (reference) ---------------------
(function(){
  const q=$('q');if(!q)return;let preFilter=null;
  q.addEventListener('input',()=>{
    const s=q.value.trim().toLowerCase();
    if(s&&!preFilter)preFilter=new Set(topics.filter(t=>t.classList.contains('open')).map(t=>t.id));
    topics.forEach(t=>{
      const secs=[...t.querySelectorAll('.searchable')];
      if(!s){secs.forEach(el=>el.classList.remove('hide'));t.classList.remove('hide');return;}
      let any=false;
      secs.forEach(el=>{const m=el.textContent.toLowerCase().includes(s);el.classList.toggle('hide',!m);if(m)any=true;});
      if(!any&&t.querySelector('.topic-title').textContent.toLowerCase().includes(s)){secs.forEach(el=>el.classList.remove('hide'));any=true;}
      t.classList.toggle('hide',!any);setOpen(t,any,false);
    });
    if(!topics.length)document.querySelectorAll('.searchable').forEach(el=>el.classList.toggle('hide',!!s&&!el.textContent.toLowerCase().includes(s)));
    document.querySelectorAll('.spec').forEach(sp=>sp.classList.toggle('hide',!!s&&!sp.querySelector('.topic:not(.hide)')));
    if(!s&&preFilter){topics.forEach(t=>setOpen(t,preFilter.has(t.id),false));preFilter=null;}
  });
  const navLinks=[...document.querySelectorAll('#nav .subnav a[href^="#"]')];
  if(!('IntersectionObserver' in window))return;
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.remove('active'));const a=navLinks.find(x=>x.getAttribute('href')==='#'+e.target.id);if(a)a.classList.add('active');}})},{rootMargin:'-18% 0px -74% 0px'});
  navLinks.forEach(a=>{const el=document.getElementById(a.getAttribute('href').slice(1));if(el)obs.observe(el)});
})();

// PHYS JS START
(function(){
  const reduce=reduceMotion;
  // ---- figures: steps, overlays, hotspots ----
  document.querySelectorAll('.pfig').forEach(fig=>{
    const svg=fig.querySelector('svg');const cap=fig.querySelector('.pcap');if(!svg)return;
    let steps=[];const sj=fig.querySelector('script.psteps');if(sj){try{steps=JSON.parse(sj.textContent)}catch(e){}}
    const base=cap?cap.innerHTML:'';let cur=0,ov='',timer=null,info='';
    const dots=fig.querySelector('.pdots');
    if(dots)steps.forEach(()=>dots.appendChild(document.createElement('span')));
    // overlay legend row (atlas addition): shows data-legend of the active overlay, if authored
    const povl=fig.querySelector('.povl');let leg=null;
    if(povl&&povl.querySelector('[data-legend]')){leg=document.createElement('div');leg.className='povl-legend';leg.setAttribute('aria-live','polite');povl.after(leg);}
    function ovText(){const b=fig.querySelector('.povl button[aria-pressed="true"]');return b&&b.dataset.ov?'<div class="ovc"><b>'+b.textContent+':</b> '+(b.dataset.cap||'')+'</div>':'';}
    function draw(){
      svg.classList.toggle('stepping',cur>0);
      svg.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('act',cur>0&&e.dataset.s.split(' ').includes(String(cur))));
      svg.querySelectorAll('[data-only]').forEach(e=>e.classList.toggle('show2',e.dataset.only.split(' ').includes(String(cur))));
      svg.querySelectorAll('[data-ov]').forEach(e=>e.classList.toggle('show',!!ov&&e.dataset.ov.split(' ').includes(ov)));
      svg.querySelectorAll('[data-ovhide]').forEach(e=>e.classList.toggle('hid',!!ov&&e.dataset.ovhide.split(' ').includes(ov)));
      if(dots)[...dots.children].forEach((d,i)=>d.classList.toggle('on',i+1===cur));
      const st=fig.querySelector('.pstep-n');if(st)st.textContent=cur?('Step '+cur+' of '+steps.length):'Overview';
      let h='';
      if(info)h=info;else if(cur>0){const s=steps[cur-1];h='<b>'+s.t+'</b><p>'+s.d+'</p>';}else h=base;
      if(cap)cap.innerHTML=h+ovText();
      if(leg){const b=fig.querySelector('.povl button[aria-pressed="true"]');leg.innerHTML=b&&b.dataset.legend?'<b>Legend:</b> '+b.dataset.legend:'';}
    }
    function go(n){info='';cur=Math.max(0,Math.min(steps.length,n));draw();}
    fig.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{
      const a=b.dataset.act;
      if(a==='next')go(cur>=steps.length?1:cur+1);
      else if(a==='prev')go(cur<=1?steps.length:cur-1);
      else if(a==='reset'){stop();go(0);}
      else if(a==='play'){if(timer)stop();else{b.setAttribute('aria-pressed','true');b.textContent='❚❚ Pause';go(cur>=steps.length?1:cur+1);timer=setInterval(()=>{if(cur>=steps.length)stop();else go(cur+1);},reduce?6000:4200);}}
    }));
    function stop(){clearInterval(timer);timer=null;const b=fig.querySelector('[data-act="play"]');if(b){b.setAttribute('aria-pressed','false');b.textContent='▶ Play';}}
    // keyboard: ←/→ step when the figure itself has focus (atlas addition)
    if(steps.length){fig.setAttribute('tabindex','0');fig.setAttribute('aria-roledescription','interactive figure');fig.setAttribute('aria-label',(fig.querySelector('.pfig-title')||{}).textContent+'. Use left and right arrow keys to step.');
      fig.addEventListener('keydown',e=>{if(e.target!==fig)return;if(e.key==='ArrowRight'){e.preventDefault();stop();go(cur>=steps.length?1:cur+1);}else if(e.key==='ArrowLeft'){e.preventDefault();stop();go(cur<=1?steps.length:cur-1);}else if(e.key==='Home'){e.preventDefault();stop();go(0);}});}
    fig.querySelectorAll('.povl button').forEach(b=>b.addEventListener('click',()=>{
      ov=b.dataset.ov;info='';fig.querySelectorAll('.povl button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();}));
    fig.querySelectorAll('.hot').forEach(h=>{h.setAttribute('tabindex','0');h.setAttribute('role','button');
      const act=()=>{fig.querySelectorAll('.hot').forEach(x=>x.classList.toggle('sel',x===h));const [t,...d]=h.dataset.info.split('|');info='<b>'+t+'</b><p>'+d.join('|')+'</p>';draw();};
      h.addEventListener('click',act);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}});});
    fig.querySelectorAll('.phorm button').forEach(b=>b.addEventListener('click',()=>{
      fig.querySelectorAll('.phorm button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      const k=b.dataset.h;svg.querySelectorAll('[data-h]').forEach(e=>e.classList.toggle('show',e.dataset.h.split(' ').includes(k)));
      svg.querySelectorAll('[data-hdim]').forEach(e=>e.style.opacity=k?'.35':'');
      info=b.dataset.info||'';draw();}));
    if(reduce&&svg.pauseAnimations)try{svg.pauseAnimations()}catch(e){}
    draw();
  });
  // ---- quizzes ----
  document.querySelectorAll('.pquiz').forEach(qz=>{
    const qs=[...qz.querySelectorAll('.pq')];const sc=qz.querySelector('.score');
    function upd(){const done=qs.filter(q=>q.dataset.done);const ok=done.filter(q=>q.dataset.done==='ok');if(sc)sc.textContent=ok.length+' / '+qs.length+(done.length<qs.length?' ('+done.length+' answered)':'');}
    qs.forEach(q=>{const ans=q.dataset.ans;const exp=q.querySelector('.exp');
      q.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{
        if(q.dataset.done)return;const right=b.dataset.k===ans;q.dataset.done=right?'ok':'no';
        q.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.k===ans)x.classList.add('ok');});
        if(!right)b.classList.add('bad');
        if(exp){exp.hidden=false;const v=exp.querySelector('b.v');if(v)v.textContent=right?'✓ Correct':'✗ Not quite: the answer is '+ans.toUpperCase();}
        upd();}));});
    const r=qz.querySelector('.pq-reset');if(r)r.addEventListener('click',()=>{qs.forEach(q=>{delete q.dataset.done;q.querySelectorAll('.opts button').forEach(x=>{x.disabled=false;x.classList.remove('ok','bad')});const e=q.querySelector('.exp');if(e)e.hidden=true;});upd();});
    upd();
  });
  // ---- hover / tap definitions ----
  const defs=document.querySelectorAll('.def');if(!defs.length)return;
  const tip=document.createElement('div');tip.id='phys-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
  let tipFor=null;
  function show(el){tipFor=el;tip.innerHTML='<b>'+el.textContent+'</b>'+el.dataset.def;tip.classList.add('on');
    const r=el.getBoundingClientRect();const tw=tip.offsetWidth,th=tip.offsetHeight;
    let x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8);let y=r.top-th-8;if(y<8)y=r.bottom+8;
    tip.style.left=x+'px';tip.style.top=y+'px';}
  function hide(){tipFor=null;tip.classList.remove('on');}
  defs.forEach(d=>{d.setAttribute('tabindex','0');
    d.addEventListener('mouseenter',()=>show(d));d.addEventListener('mouseleave',hide);
    d.addEventListener('focus',()=>show(d));d.addEventListener('blur',hide);
    d.addEventListener('click',e=>{e.stopPropagation();tipFor===d?hide():show(d);});});
  document.addEventListener('click',hide);addEventListener('scroll',()=>{if(tipFor)show(tipFor)},{passive:true});
})();
// PHYS JS END
// ---- figure zoom and full screen (physiology figures, anatomy explorer, X-ray cases) ----
(function(){
  function initZoom(){
    const targets=[];
    document.querySelectorAll('.pfig').forEach(f=>{const w=f.querySelector('.pfig-svgwrap');if(w)targets.push({box:f,before:w,wraps:[w],kind:'pfig'});});
    const st=document.getElementById('anat-stage');if(st)targets.push({box:st,before:st.firstElementChild,wraps:[...st.querySelectorAll('.anat-scroll')],kind:'anat'});
    document.querySelectorAll('.xr-case').forEach(c=>{const w=c.querySelector('.xr');if(w)targets.push({box:c,before:w,wraps:[w]});});
    targets.forEach(setup);
  }
  function setup(t){
    if(t.box.dataset.zoom)return;t.box.dataset.zoom='1';
    const bar=document.createElement('div');bar.className='zbar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Figure size');
    bar.innerHTML='<span class="zlab">Size</span><button type="button" data-z="out" aria-label="Make figure smaller">−</button><span class="zpct" aria-live="polite">100%</span><button type="button" data-z="in" aria-label="Make figure bigger">+</button><button type="button" data-z="fit">Fit to screen</button><button type="button" data-z="full" aria-pressed="false">⛶ Full screen</button>'+(t.kind?'<span class="zsep" aria-hidden="true"></span><span class="zlab">Labels</span><button type="button" data-z="lhide" title="Hide every label to test yourself">Hide labels</button><button type="button" data-z="lshow" title="Show every hidden label again">Show labels</button>':'');
    t.before.parentNode.insertBefore(bar,t.before);
    let z=null;const pct=bar.querySelector('.zpct'),fullBtn=bar.querySelector('[data-z="full"]');
    const svgs=()=>t.wraps.flatMap(w=>[...w.querySelectorAll('svg')]).filter(s=>s.viewBox&&s.viewBox.baseVal&&s.viewBox.baseVal.width&&s.getBoundingClientRect().width>0);
    const vis=()=>t.wraps.find(w=>w.clientWidth>0)||t.wraps[0];
    function wrapW(w){return w.clientWidth-(parseFloat(getComputedStyle(w).paddingLeft)||0)-(parseFloat(getComputedStyle(w).paddingRight)||0);}
    function current(){const s=svgs()[0],w=vis();if(!s||!w)return 1;return s.getBoundingClientRect().width/Math.max(1,wrapW(w));}
    function fitZ(){ // fit width, and in full screen also fit height
      const s=svgs()[0],w=vis();if(!s||!w)return 1;
      if(!t.box.classList.contains('zfull'))return 1;
      const vb=s.viewBox.baseVal,top=s.getBoundingClientRect().top-t.box.getBoundingClientRect().top+t.box.scrollTop,avail=Math.max(220,innerHeight-top-56);
      return Math.min(1,(avail*vb.width/vb.height)/Math.max(1,wrapW(w)));
    }
    function apply(nz){z=Math.max(0.4,Math.min(4,nz));
      t.wraps.forEach(w=>{w.style.overflow='auto';w.querySelectorAll('svg').forEach(s=>{s.style.minWidth='0';s.style.width=(z*100)+'%';s.style.marginLeft=s.style.marginRight=z<1?'auto':'';});});
      pct.textContent=Math.round(z*100)+'%';}
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.z;
      if(k==='in')apply((z===null?current():z)+0.25);
      else if(k==='out')apply((z===null?current():z)-0.25);
      else if(k==='fit')apply(fitZ());
      else if(k==='full')toggleFull();
      else if(k==='lhide')labels.hideAll();
      else if(k==='lshow')labels.showAll();
      updLab();});
    // ---- click-to-hide labels ----
    const ptexts=()=>t.kind==='pfig'?[...t.box.querySelectorAll('.pfig-svgwrap svg text')].filter(x=>!x.closest('.hot')):[];
    const labels=t.kind==='anat'?{hideAll:()=>window.AtlasAnatomy&&AtlasAnatomy.labels.hideAll(),showAll:()=>window.AtlasAnatomy&&AtlasAnatomy.labels.showAll(),count:()=>window.AtlasAnatomy&&AtlasAnatomy.labels?AtlasAnatomy.labels.count():0}
      :{hideAll:()=>ptexts().forEach(x=>x.classList.add('lbl-hid')),showAll:()=>ptexts().forEach(x=>x.classList.remove('lbl-hid')),count:()=>ptexts().filter(x=>x.classList.contains('lbl-hid')).length};
    const lshow=bar.querySelector('[data-z="lshow"]');
    function updLab(){if(!lshow)return;const n=labels.count()||0;lshow.textContent=n?'Show labels ('+n+')':'Show labels';lshow.disabled=!n;}
    if(t.kind==='pfig')t.box.querySelector('.pfig-svgwrap').addEventListener('click',e=>{const x=e.target.closest('text');if(!x||x.closest('.hot'))return;x.classList.toggle('lbl-hid');updLab();});
    if(t.kind==='anat'){document.addEventListener('atlas-labels',updLab);document.getElementById('anat-explorer').addEventListener('click',()=>setTimeout(updLab,0));}
    updLab();
    function onKey(e){if(e.key==='Escape'&&t.box.classList.contains('zfull')){e.preventDefault();toggleFull();}}
    function toggleFull(){
      const on=!t.box.classList.contains('zfull');
      t.box.classList.toggle('zfull',on);document.body.classList.toggle('zlock',on||!!document.querySelector('.zfull'));
      fullBtn.setAttribute('aria-pressed',String(on));fullBtn.textContent=on?'✕ Exit full screen':'⛶ Full screen';
      if(on){document.addEventListener('keydown',onKey);requestAnimationFrame(()=>{apply(fitZ());fullBtn.focus();});}
      else{document.removeEventListener('keydown',onKey);apply(1);fullBtn.focus();}
    }
    addEventListener('resize',()=>{if(t.box.classList.contains('zfull'))apply(fitZ());});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initZoom,0));else setTimeout(initZoom,0);
  window.AtlasZoom={init:initZoom};
})();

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
const PAGE=SPEC?SPEC+'/'+PKIND:(['patient','anat-hub','pharm-hub'].includes(PKIND)?PKIND:'hub'); // page key used by search entries
const specById=Object.fromEntries((M.specs||[]).map(s=>[s.id,s]));
const PAGE_NAMES={physiology:'physiology',anatomy:'surgical anatomy',tools:'calculators',pharmacology:'pharmacology',atlas:'pharmacology atlas'};
const PAGE_LABEL=(s,p)=>s==='geri'&&p==='tools'?'Assessments':s==='pharm'?({anatomy:'Body maps',atlas:'Pharmacology atlas'}[p]||p):({physiology:'Physiology',anatomy:'Surgical anatomy',tools:'Calculators',pharmacology:'Pharmacology'}[p]||p);
const pageName=(s,p)=>s==='geri'&&p==='tools'?'assessments':s==='pharm'?({anatomy:'body maps',atlas:'atlas'}[p]||p):(PAGE_NAMES[p]||p);
function pageHref(key){ // key: 'gi/physiology' | 'hub'
  if(key==='hub')return M.inline?'index.html':ROOT+'index.html';
  if(key==='patient')return M.inline?'patient-diagrams.html':ROOT+'patient-diagrams.html';
  if(key==='anat-hub')return M.inline?'surgical-anatomy.html':ROOT+'surgical-anatomy.html';
  if(key==='pharm-hub')return M.inline?'pharmacology.html':ROOT+'pharmacology.html';
  const [s,p]=key.split('/');return M.inline?s+'-'+p+'.html':ROOT+s+'/'+p+'.html';
}
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---- 1. shell render (sidebar, top bar, footer) -----------------------------
(function renderShell(){
  const aside=document.querySelector('[data-shell="aside"]');
  const cur=specById[SPEC];
  if(aside){
    let h='<div class="brand"><a href="'+pageHref('hub')+'">'+escH(M.site.title)+'<small>'+escH(M.site.subtitle||'')+'</small></a></div>';
    // the top bar carries the site-wide tabs; the sidebar keeps to the page in hand: this specialty's pages, then its contents
    if(cur&&cur.pages.length>1)h+='<div class="navlabel side-spec"><span class="sdot '+cur.id+'" aria-hidden="true"></span>'+escH(cur.name)+'</div><nav class="sideswitch" aria-label="'+escH(cur.name)+' pages">'+
      cur.pages.map(p=>{const k=cur.id+'/'+p;return '<a href="'+pageHref(k)+'"'+(k===PAGE?' aria-current="page"':'')+'>'+escH(PAGE_LABEL(cur.id,p))+'</a>';}).join('')+'</nav>';
    else if(cur)h+='<div class="navlabel side-spec"><span class="sdot '+cur.id+'" aria-hidden="true"></span>'+escH(cur.name)+'</div>';
    h+='<div class="search"><input aria-label="Filter this page" id="q" placeholder="'+escH(BODY.dataset.filterPh||'Filter this page')+'" type="search"></div>';
    h+='<div class="navlabel">On this page</div><nav id="nav" aria-label="Topics">'+navHTML()+'</nav>';
    h+='<div class="navspecs-head"><button type="button" class="navspecs-toggle'+(SPEC?' side-other':'')+'" aria-expanded="true" aria-controls="navspecs">'+(SPEC?'Other specialties':'Specialties')+'<span class="chev" aria-hidden="true"></span></button>'+
      '<button type="button" class="navspecs-all" aria-controls="navspecs">Expand all</button></div>';
    // each body system is collapsed to one line by default; open it to see its specialties
    h+='<nav class="navspecs" id="navspecs" aria-label="Specialties">'+specGroups().map((g,i)=>{
      const cur=g.specs.some(x=>x.id===SPEC),id='navsg-'+i;
      return '<div class="navsgroup'+(cur?' cur':'')+'"><button type="button" class="navsgroup-btn" aria-expanded="false" aria-controls="'+id+'">'+
        '<span class="nm">'+escH(g.name)+(cur?'<span class="vh"> (current)</span>':'')+'<small>'+g.specs.map(x=>escH(x.name)).join(' · ')+'</small></span><span class="chev" aria-hidden="true"></span></button>'+
        '<div class="navsgroup-list" id="'+id+'" hidden>'+g.specs.map(specNav).join('')+'</div></div>';
    }).join('')+'</nav>';
    h+='<div class="navlabel">Status</div><div class="status">'+escH(M.site.status||'Educational reference. Simplified schematics; verify clinical details against current sources.')+'</div>';
    aside.innerHTML=h;
    const setOpen=(b,o)=>{b.setAttribute('aria-expanded',String(o));$(b.getAttribute('aria-controls')).hidden=!o;};
    const gbtns=[...aside.querySelectorAll('.navsgroup-btn')],all=aside.querySelector('.navspecs-all');
    const syncAll=()=>{all.textContent=gbtns.every(b=>b.getAttribute('aria-expanded')==='true')?'Collapse all':'Expand all';};
    aside.querySelectorAll('.navspec-btn').forEach(b=>b.addEventListener('click',()=>setOpen(b,b.getAttribute('aria-expanded')!=='true')));
    gbtns.forEach(b=>b.addEventListener('click',()=>{setOpen(b,b.getAttribute('aria-expanded')!=='true');syncAll();}));
    all.addEventListener('click',()=>{const o=all.textContent==='Expand all';gbtns.forEach(b=>setOpen(b,o));if(o&&ns.hidden){ns.hidden=false;tg.setAttribute('aria-expanded','true');all.hidden=false;}syncAll();});
    const tg=aside.querySelector('.navspecs-toggle'),ns=$('navspecs');
    if(SPEC||(window.matchMedia&&matchMedia('(max-width:980px)').matches)){ns.hidden=true;tg.setAttribute('aria-expanded','false');all.hidden=true;} // a specialty page keeps to its own topic; on hub phones the grid already lists them
    tg.addEventListener('click',()=>{const o=ns.hidden;ns.hidden=!o;tg.setAttribute('aria-expanded',String(o));all.hidden=!o;});
  }
  const TI={auto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>'};
  const THEME='<div class="ux-theme" role="group" aria-label="Color theme">'+[['auto','Auto'],['light','Light'],['dark','Dark']].map(([m,l])=>'<button type="button" data-theme-set="'+m+'" >'+TI[m]+'<span>'+l+'</span></button>').join('')+'</div>';
  const top=document.querySelector('[data-shell="topbar"]');
  if(top){
    top.outerHTML='<!-- GS:START --><div class="gs-wrap"><nav class="pagetabs" aria-label="Site pages">'+tabsHTML()+THEME+'</nav><div class="gs" role="search">'+
    '<div class="gs-box"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'+
    '<input id="gs-q" type="search" autocomplete="off" spellcheck="false" placeholder="Search all specialties: physiology, figures, anatomy…" role="combobox" aria-expanded="false" aria-controls="gs-res" aria-autocomplete="list" aria-label="Search the atlas">'+
    '<button type="button" class="gs-clear" id="gs-clear" aria-label="Clear search" hidden>×</button><span class="gs-kbd" aria-hidden="true">/</span></div>'+
    '<div class="gs-res" id="gs-res" role="listbox" aria-label="Search results" hidden></div></div></div><!-- GS:END -->';
  }
  const ft=document.querySelector('[data-shell="footer"]');
  if(ft)ft.textContent=M.site.footer||M.site.title;
  // sidebar specialties: grouped like the hub (site.config.json groups); each specialty is a dropdown of its pages
  function specGroups(){
    const gs=(M.groups||[]).map(g=>({name:g.name,specs:g.specs.map(id=>specById[id]).filter(Boolean)}));
    const rest=(M.specs||[]).filter(s=>!gs.some(g=>g.specs.includes(s)));
    if(rest.length)gs.push({name:gs.length?'More':'Specialties',specs:rest});
    return gs;
  }
  function specNav(s){
    const live=s.status==='live',dot='<span class="sdot '+s.id+'" aria-hidden="true"></span>',on=s.id===SPEC;
    if(!live)return '<a class="navspec-link planned" href="'+pageHref('hub')+'#spec-'+s.id+'">'+dot+escH(s.name)+'<small>planned</small></a>';
    if(s.pages.length===1)return '<a class="navspec-link" href="'+pageHref(s.id+'/'+s.pages[0])+'"'+(on?' aria-current="page"':'')+'>'+dot+escH(s.name)+'</a>';
    const id='navspec-'+s.id;
    return '<div class="navspec'+(on?' cur':'')+'"><button type="button" class="navspec-btn" aria-expanded="'+on+'" aria-controls="'+id+'">'+dot+'<span class="nm">'+escH(s.name)+'</span><span class="chev" aria-hidden="true"></span></button>'+
      '<div class="navspec-pages" id="'+id+'"'+(on?'':' hidden')+'>'+s.pages.map(p=>{const k=s.id+'/'+p;return '<a href="'+pageHref(k)+'"'+(k===PAGE?' aria-current="page"':'')+'>'+escH(PAGE_LABEL(s.id,p))+'</a>';}).join('')+'</div></div>';
  }
  function tabsHTML(){
    const a=(key,label)=>'<a href="'+pageHref(key)+'"'+(key===PAGE?' aria-current="page"':'')+'>'+escH(label)+'</a>';
    let t=a('hub','All specialties');
    // site-wide surgical anatomy and pharmacology are always one click away
    t+=a('anat-hub','Surgical anatomy')+a('pharm-hub','Pharmacology');
    const LBL={'surg/anatomy':'General surgical anatomy','pharm/atlas':'Full pharmacology atlas','pharm/anatomy':'Pharmacology body maps'};
    if(cur)cur.pages.forEach(p=>{const k=cur.id+'/'+p;t+=a(k,LBL[k]||cur.short+' '+pageName(cur.id,p));});
    return t+a('patient','Patient education diagrams');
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
        sec.querySelectorAll('.pfig[id]:not(.ipa-fig)').forEach(f=>{let st='';const j=f.querySelector('script.psteps');if(j)try{st=JSON.parse(j.textContent).map(x=>x.t+' '+x.d).join(' ')}catch(e){}
          const ov=[...f.querySelectorAll('.povl button[data-ov]:not([data-ov=""]),.phorm button')].map(b=>b.textContent+' '+(b.dataset.cap||b.dataset.info||'')).join(' ');
          add({kind:'fig',title:f.querySelector('.pfig-title').textContent.trim(),crumb:tn+' › '+title,body:st+' '+ov+' '+textOf(f.querySelector('.pcap')),id:f.id,w:2});});
      });
    });
    if(!topics.length)document.querySelectorAll('section.searchable[id]').forEach(sec=>{const h2=sec.querySelector('h2');if(h2)add({kind:'section',title:h2.textContent.trim(),crumb:'Atlas',body:textOf(sec),id:sec.id,w:2});});
    if(window.IMPharmAtlas)try{const tn=topicName(document.querySelector('.topic'));window.IMPharmAtlas.searchDocs().forEach(d=>add(Object.assign(d,{crumb:tn+' › '+d.crumb.replace(/^Pharmacology › /,'')})));}catch(e){}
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
  const LBL={topic:'Topic',section:'Section',heading:'Section',calc:'Calculator',fig:'Figure',anat:'Anatomy',drug:'Drug'};
  const pageLabel=d=>{if(d.page==='hub')return 'Atlas home · ';const [s,p]=d.page.split('/');const sp=specById[s];return '<span class="sdot '+s+'" aria-hidden="true"></span>'+esc(sp?sp.short:s)+' '+pageName(s,p)+' · ';};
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
    if(d.kind==='drug'&&window.IMPharmAtlas&&window.IMPharmAtlas.reveal(d.id)){try{history.replaceState(null,'','#'+d.id)}catch(_){}return;}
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
  // ---- module player (template interface): modes, labels, speed, counter, step list, All-in-one ----
  const PI={restart:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3a5 5 0 1 1-4.6 3H1.5L4.5 2l3 4H5.6A3.2 3.2 0 1 0 8 4.8z"/></svg>',prev:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 2L4 8l6 6z"/></svg>',
    next:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2l6 6-6 6z"/></svg>',play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3v12H3zM10 2h3v12h-3z"/></svg>',
    full:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'};
  const E=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
  function seg(cls,label,items,lead){const g=E('div','vp-seg '+cls);g.setAttribute('role','group');g.setAttribute('aria-label',label);if(lead)g.appendChild(E('span','vp-seg-l',lead));
    items.forEach(([k,t,tip])=>{const b=E('button','',t);b.type='button';b.dataset.k=k;b.setAttribute('aria-pressed','false');g.appendChild(b);});return g;}
  const press=(g,k)=>g&&g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));
  function upgrade(fig,svg,steps,P,S){
    fig.classList.add('vp-lite');
    const head=fig.querySelector('.pfig-head'),wrap=fig.querySelector('.pfig-svgwrap'),ctrl=fig.querySelector('.pfig-ctrl'),povl=fig.querySelector('.povl'),cap=fig.querySelector('.pcap');
    const ovBtns=povl?[...povl.querySelectorAll('button[data-ov]')].filter(b=>b.dataset.ov):[];
    let lastOv=ovBtns.length?ovBtns[0].dataset.ov:'';
    // header: title block + toggles
    if(head){const tg=E('div','vp-toggles');
      let modes=null;
      if(ovBtns.length){modes=seg('modes','View mode',[['normal','NORMAL'],['disease','DISEASE','Show the selected disease or drug overlay'],['sbs','SIDE-BY-SIDE','Normal and the selected overlay next to each other'],['morph','ALL-IN-ONE','Watch the normal diagram transform into the selected overlay']]);tg.appendChild(modes);
        modes.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.k);});}
      const labs=seg('labs','Labels',[['all','All'],['off','Off']],'Labels');tg.appendChild(labs);
      labs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
        fig.querySelectorAll('.pfig-svgwrap svg text').forEach(x=>{if(!x.closest('.hot'))x.classList.toggle('lbl-hid',b.dataset.k==='off');});
        document.dispatchEvent(new CustomEvent('atlas-labels'));syncLabs();});
      const fs=E('button','vp-tg vp-fsbtn',PI.full+'<span>Full screen</span>');fs.type='button';
      fs.addEventListener('click',()=>{const b=fig.querySelector('.vz-full-btn');if(b)b.click();});tg.appendChild(fs);
      head.appendChild(tg);
      function syncLabs(){const tx=[...fig.querySelectorAll('.pfig-svgwrap svg text')].filter(x=>!x.closest('.hot'));const n=tx.filter(x=>x.classList.contains('lbl-hid')).length;
        labs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k==='off'?(n>0&&n===tx.length):n===0)));}
      document.addEventListener('atlas-labels',syncLabs);fig.addEventListener('click',()=>setTimeout(syncLabs,0));syncLabs();
      P.modes=modes;}
    // controls: Restart, Back, Play, Next, speed, position
    if(ctrl){ctrl.classList.add('vp-ctrl');ctrl.setAttribute('role','toolbar');ctrl.setAttribute('aria-label','Animation controls');
      const B=a=>ctrl.querySelector('[data-act="'+a+'"]');
      const rs=B('reset'),pv=B('prev'),pl=B('play'),nx=B('next');
      if(rs){rs.innerHTML=PI.restart+'<span class="lbl">Restart</span>';rs.setAttribute('aria-label','Restart (overview)');}
      if(pv){pv.innerHTML=PI.prev+'<span class="lbl">Back</span>';pv.setAttribute('aria-label','Step back');}
      if(pl){pl.classList.add('vp-play');pl.innerHTML=PI.play+'<span class="lbl">Play</span>';pl.setAttribute('aria-label','Play');}
      if(nx){nx.innerHTML='<span class="lbl">Next</span>'+PI.next;nx.setAttribute('aria-label','Step forward');}
      [rs,pv,pl,nx].filter(Boolean).forEach(b=>ctrl.appendChild(b));
      const sp=seg('spd','Speed',[['0.5','0.5×'],['1','1×'],['2','2×']]);press(sp,'1');ctrl.appendChild(sp);
      sp.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;P.spd=+b.dataset.k;fig.style.setProperty('--vp-spd',P.spd);press(sp,b.dataset.k);
});
      const pos=ctrl.querySelector('.pstep-n');if(pos){pos.classList.remove('pfig-tag');pos.classList.add('vp-pos');ctrl.appendChild(pos);}
      const dots=ctrl.querySelector('.pdots');if(dots)dots.hidden=true;}
    // overlay chips: template "paths" row
    if(povl){povl.classList.add('vp-paths');const l=povl.querySelector('.lab');if(l)l.outerHTML='<b>'+(ovBtns.length?'Overlay':'Show')+'</b>';
      
      povl.addEventListener('click',e=>{const b=e.target.closest('button[data-ov]');if(!b)return;
        if(b.dataset.ov){lastOv=b.dataset.ov;if(P.mode==='normal')P.mode='disease';if(P.mode==='morph'){P.mt=0;morphUI();}}else if(P.mode!=='normal')P.mode='normal';
        layout();S.draw();});}
    // figures area (single, or side-by-side with a normal clone)
    const figs=E('div','vp-figs');wrap.parentNode.insertBefore(figs,wrap);
    const panel=(w,tag)=>{const p=E('div','vp-panel');const t=E('div','vp-ptag',tag);p.appendChild(t);p.appendChild(w);return p;};
    const mainP=panel(wrap,'');figs.appendChild(mainP);
    let cloneP=null;
    // order: head, overlay chips, controls, figures, morph bar, caption, steps
    if(povl)head.after(povl);const lg=fig.querySelector('.povl-legend');if(lg&&povl)povl.after(lg);
    if(ctrl)(lg||povl||head).after(ctrl);
    (ctrl||lg||povl||head).after(figs);
    const morph=E('div','vp-morph','<button type="button" class="vp-mplay" aria-label="Play transformation">'+PI.play+'<span>Transform</span></button><span class="vp-mfrom">Normal</span><input type="range" min="0" max="100" step="1" value="0" aria-label="Normal to overlay transformation"><span class="vp-mto"></span><span class="vp-mstat"></span>');
    morph.hidden=true;figs.after(morph);
    const rng=morph.querySelector('input'),mpl=morph.querySelector('.vp-mplay');let mt=null;
    function morphUI(){rng.value=Math.round(P.mt*100);morph.querySelector('.vp-mstat').textContent=Math.round(P.mt*100)+'% '+(P.mt>=1?'overlay':P.mt<=0?'normal':'');
      const b=povl&&povl.querySelector('button[data-ov="'+lastOv+'"]');morph.querySelector('.vp-mto').textContent=b?b.textContent:'Overlay';}
    rng.addEventListener('input',()=>{stopMorph();P.mt=rng.value/100;morphUI();S.draw();});
    function stopMorph(){clearInterval(mt);mt=null;mpl.classList.remove('on');mpl.setAttribute('aria-label','Play transformation');}
    mpl.addEventListener('click',()=>{if(mt){stopMorph();return;}if(P.mt>=1)P.mt=0;mpl.classList.add('on');mpl.setAttribute('aria-label','Pause transformation');
      const red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      mt=setInterval(()=>{P.mt=Math.min(1,P.mt+(red?0.25:0.02)*P.spd);morphUI();S.draw();if(P.mt>=1)stopMorph();},red?400:40);});
    cap.classList.add('vp-now');figs.after(cap);morph.after(cap);
    // numbered step list
    let list=null;
    if(steps.length){list=E('ol','vp-steps');list.setAttribute('aria-label','Steps');
      steps.forEach((st,i)=>{const li=E('li');const b=E('button','',st.t.replace(/^\d+\s*·\s*/,''));b.type='button';b.addEventListener('click',()=>{S.stop();S.go(i+1);});li.appendChild(b);list.appendChild(li);});
      cap.after(list);}
    const hint=E('p','vp-hint','Tip: <b>Normal</b> shows physiology, <b>Disease</b> the selected overlay, <b>Side-by-side</b> both, and <b>All-in-one</b> transforms one into the other. Click a label to hide it (it disappears; click the empty spot to bring it back); Labels <b>Off</b> hides them all. <b>Show blanks</b> marks where hidden labels are. <b>Full screen</b> keeps every control.');
    if(!ovBtns.length)hint.innerHTML='Tip: click a label to hide it (it disappears; click the empty spot to bring it back); Labels <b>Off</b> hides them all. <b>Show blanks</b> marks where hidden labels are. <b>Full screen</b> keeps every control.';
    (list||cap).after(hint);
    const seen=new Set();
    P.sync=()=>{if(list){const c=S.cur;if(c)seen.add(c);[...list.querySelectorAll('button')].forEach((b,i)=>{b.setAttribute('aria-current',String(i+1===c));b.classList.toggle('seen',seen.has(i+1));});}
      press(P.modes,P.mode);
      if(povl)povl.querySelectorAll('button[data-ov]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ov===S.ov)));
      const b=povl&&povl.querySelector('button[data-ov="'+S.ov+'"]');
      mainP.querySelector('.vp-ptag').textContent=P.mode==='sbs'?(b?b.textContent:''):'';};
    function layout(){
      const want=P.mode==='normal'?'':lastOv;if(S.ov!==want)S.ov=want;
      if(P.mode==='sbs'&&!cloneP){const w=E('div','pfig-svgwrap');const c=svg.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-label','Normal physiology for comparison');w.appendChild(c);
        cloneP=panel(w,'Normal');figs.insertBefore(cloneP,mainP);P.clone=c;if(window.AtlasZoom)AtlasZoom.init();}
      if(cloneP)cloneP.hidden=P.mode!=='sbs';P.clone=P.mode==='sbs'&&cloneP?cloneP.querySelector('svg'):null;
      fig.classList.toggle('vp-two',P.mode==='sbs');
      morph.hidden=P.mode!=='morph';if(P.mode!=='morph')stopMorph();else morphUI();}
    function setMode(m){if(m!=='normal'&&!lastOv)return;P.mode=m;if(m==='morph'){P.mt=0;}S.setInfo('');layout();S.draw();}
    layout();
  }
  const reduce=reduceMotion;
  // ---- figures: steps, overlays, hotspots ----
  document.querySelectorAll('.pfig').forEach(fig=>{
    const svg=fig.querySelector('svg');const cap=fig.querySelector('.pcap');if(!svg)return;
    let steps=[];const sj=fig.querySelector('script.psteps');if(sj){try{steps=JSON.parse(sj.textContent)}catch(e){}}
    const base=cap?cap.innerHTML:'';let cur=0,ov='',timer=null,info='';const P={mode:'normal',mt:1,spd:1,clone:null,sync:null};
    const dots=fig.querySelector('.pdots');
    if(dots)steps.forEach(()=>dots.appendChild(document.createElement('span')));
    // overlay legend row (atlas addition): shows data-legend of the active overlay, if authored
    const povl=fig.querySelector('.povl');let leg=null;
    if(povl&&povl.querySelector('[data-legend]')){leg=document.createElement('div');leg.className='povl-legend';leg.setAttribute('aria-live','polite');povl.after(leg);}
    function ovText(){const b=fig.querySelector('.povl button[aria-pressed="true"]');return b&&b.dataset.ov?'<div class="ovc"><b>'+b.textContent+':</b> '+(b.dataset.cap||'')+'</div>':'';}
    function draw(){
      const paint=(sv,o,mt)=>{
        sv.classList.toggle('stepping',cur>0);
        sv.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('act',cur>0&&e.dataset.s.split(' ').includes(String(cur))));
        sv.querySelectorAll('[data-only]').forEach(e=>e.classList.toggle('show2',e.dataset.only.split(' ').includes(String(cur))));
        sv.querySelectorAll('[data-ov]').forEach(e=>{const on=!!o&&e.dataset.ov.split(' ').includes(o);e.classList.toggle('show',on);e.style.opacity=(mt!=null&&on)?mt:'';});
        sv.querySelectorAll('[data-ovhide]').forEach(e=>{const on=!!o&&e.dataset.ovhide.split(' ').includes(o);e.classList.toggle('hid',on&&mt==null);e.style.opacity=(mt!=null&&on)?1-mt:'';});};
      paint(svg,ov,P.mode==='morph'&&ov?P.mt:null);
      if(P.clone)paint(P.clone,'',null);
      if(P.sync)P.sync();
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
      else if(a==='play'){if(timer)stop();else{b.setAttribute('aria-pressed','true');b.innerHTML=PI.pause+'<span class="lbl">Pause</span>';go(cur>=steps.length?1:cur+1);timer=setInterval(()=>{if(cur>=steps.length)stop();else go(cur+1);},(reduce?6000:4200)/P.spd);}}
    }));
    function stop(){clearInterval(timer);timer=null;const b=fig.querySelector('[data-act="play"]');if(b){b.setAttribute('aria-pressed','false');b.innerHTML=PI.play+'<span class="lbl">Play</span>';}}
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
    upgrade(fig,svg,steps,P,{get cur(){return cur},get ov(){return ov},set ov(v){ov=v},go,stop,draw,setInfo:v=>{info=v}});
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
// ---- figure viewer: zoom, pan, full screen, labels (interface of the GI Quick Reference template) ----
(function(){
  const root=document.documentElement,MIN=0.5,MAX=5;
  const IC={out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',in:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>',
    full:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    exit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
    tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor"/></svg>'};
  const coarse=window.matchMedia&&matchMedia('(pointer: coarse)').matches;
  const figs=[],fitters=[];let openFig=null;
  const refit=()=>{if(openFig)fitters.forEach(f=>{if(f.fig===openFig)f.fit();});};
  // hidden labels are invisible; "Show blanks" marks where they are (grey bar) so they can be clicked back
  const BK='atlas-blanks',blankBtns=[];
  const BIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="9" width="18" height="6" rx="2" stroke-dasharray="3 3"/></svg>';
  try{if(localStorage.getItem(BK)==='1')root.classList.add('lbl-blanks');}catch(e){}
  function drawBlank(b){const on=root.classList.contains('lbl-blanks');b.innerHTML=BIC+'<span>'+(on?'Hide blanks':'Show blanks')+'</span>';b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',on?'Hide blanks':'Show blanks');}
  function setBlanks(on){root.classList.toggle('lbl-blanks',on);try{on?localStorage.setItem(BK,'1'):localStorage.removeItem(BK);}catch(e){}blankBtns.forEach(drawBlank);}
  const syncGlobal=()=>document.querySelectorAll('.lab-global').forEach(b=>b.__draw&&b.__draw());
  // label back-ends: anatomy uses the engine (per-view memory, keyboard); figures toggle .lbl-hid on <text>
  function labelAPI(t){
    if(t.closest('#anat-stage'))return {hideAll:()=>window.AtlasAnatomy&&AtlasAnatomy.labels.hideAll(),showAll:()=>window.AtlasAnatomy&&AtlasAnatomy.labels.showAll(),count:()=>window.AtlasAnatomy&&AtlasAnatomy.labels?AtlasAnatomy.labels.count():0};
    if(!t.classList.contains('pfig-svgwrap'))return null;
    const tx=()=>[...t.querySelectorAll('svg text')].filter(x=>!x.closest('.hot,.pa-badge'));
    t.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('text');if(!x||x.closest('.hot,.pa-s,.pa-badge')||t.__moved)return;x.classList.toggle('lbl-hid');syncGlobal();});
    return {hideAll:()=>tx().forEach(x=>x.classList.add('lbl-hid')),showAll:()=>tx().forEach(x=>x.classList.remove('lbl-hid')),count:()=>tx().filter(x=>x.classList.contains('lbl-hid')).length};
  }
  // ---------- full screen layout: diagram plus a resizable, scrollable text panel (captions, steps, key) ----------
  // The text that normally sits under a diagram moves into a side panel (or a lower panel on narrow/portrait screens),
  // so nothing needs page scrolling. Divider size, text size and panel visibility are remembered per browser.
  const LSG=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},LSS=(k,v)=>{try{localStorage.setItem(k,String(v));}catch(e){}};
  const STACK=window.matchMedia?matchMedia('(max-width: 899px), (max-aspect-ratio: 1/1)'):{matches:false,addEventListener(){}};
  const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
  const VZD={side:36,split:55,text:1};
  const VZ={side:clampN(parseFloat(LSG('atlas-vz-side'))||VZD.side,20,65),split:clampN(parseFloat(LSG('atlas-vz-split'))||VZD.split,25,85),
    text:clampN(parseFloat(LSG('atlas-vz-text'))||VZD.text,0.8,2),hide:LSG('atlas-vz-noside')==='1'};
  const SIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16M17 9h1M17 12h1M17 15h1"/></svg>';
  const sideBtns=[],textPcts=[],splits=[],hcBtns=[];
  // high-contrast mode for full screen (diagram strokes and text darker, dimmed parts less faint); remembered per browser
  if(LSG('atlas-vz-hc')==='1')root.classList.add('vz-hc');
  function drawHC(b){const on=root.classList.contains('vz-hc');b.setAttribute('aria-pressed',String(on));}
  function setHC(on){root.classList.toggle('vz-hc',on);LSS('atlas-vz-hc',on?'1':'0');hcBtns.forEach(drawHC);}
  function drawSideBtn(b){b.innerHTML=SIC+'<span>'+(VZ.hide?'Show text':'Hide text')+'</span>';b.setAttribute('aria-pressed',String(!VZ.hide));
    b.setAttribute('aria-label',VZ.hide?'Show text panel':'Hide text panel');}
  function vzApply(){root.style.setProperty('--vz-a',(100-VZ.side)+'fr');root.style.setProperty('--vz-b',VZ.side+'fr');
    root.style.setProperty('--vz-ra',VZ.split+'fr');root.style.setProperty('--vz-rb',(100-VZ.split)+'fr');root.style.setProperty('--vz-text',VZ.text);
    root.classList.toggle('vz-noside',VZ.hide);sideBtns.forEach(drawSideBtn);textPcts.forEach(x=>x.textContent=Math.round(VZ.text*100)+'%');
    splits.forEach(sp=>{const st=STACK.matches;sp.setAttribute('aria-orientation',st?'horizontal':'vertical');
      const now=Math.round(st?VZ.split:100-VZ.side);sp.setAttribute('aria-valuenow',String(now));sp.setAttribute('aria-valuetext','Diagram '+now+'% of the space');});
    refit();}
  function setText(v){VZ.text=clampN(Math.round(v*10)/10,0.8,2);LSS('atlas-vz-text',VZ.text);vzApply();}
  function setHide(h){VZ.hide=h;LSS('atlas-vz-noside',h?'1':'0');vzApply();}
  vzApply();STACK.addEventListener&&STACK.addEventListener('change',vzApply);
  function buildFull(fig,t){
    if(fig.__vzBody)return;
    let core=t;while(core.parentElement&&core.parentElement!==fig)core=core.parentElement;
    if(core.parentElement!==fig)return;
    const after=[];for(let n=core.nextElementSibling;n;n=n.nextElementSibling)after.push(n);
    const top=after.filter(n=>n.classList.contains('vp-morph'));
    const items=after.filter(n=>n.tagName!=='SCRIPT'&&n.tagName!=='TEMPLATE'&&!top.includes(n)&&!n.classList.contains('anat-scrollhint'));
    const keyFirst=items.filter(n=>!n.classList.contains('anat-fslegend')),keyLast=items.filter(n=>n.classList.contains('anat-fslegend'));
    if(!items.length)return;
    const E2=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e;};
    const body=E2('div','vz-body'),split=E2('div','vz-split'),side=E2('div','vz-side'),inner=E2('div','vz-side-in');
    split.setAttribute('role','separator');split.tabIndex=0;split.setAttribute('aria-label','Resize diagram and text panel');
    split.setAttribute('aria-valuemin','0');split.setAttribute('aria-valuemax','100');
    side.setAttribute('role','region');side.setAttribute('aria-label','Text panel');side.tabIndex=-1;
    const sb=E2('div','vz-sidebar');sb.setAttribute('role','toolbar');sb.setAttribute('aria-label','Text size');
    sb.appendChild(E2('span','vz-side-t','Text size'));
    const mkb=(html,label,fn,cls)=>{const b=E2('button',cls,html);b.type='button';b.setAttribute('aria-label',label);b.addEventListener('click',fn);sb.appendChild(b);return b;};
    mkb('A<span aria-hidden="true">−</span>','Smaller text',()=>setText(VZ.text-0.1),'vz-tdown');
    const pc=E2('span','vz-tpct');pc.setAttribute('aria-live','polite');sb.appendChild(pc);textPcts.push(pc);
    mkb('A<span aria-hidden="true">+</span>','Larger text',()=>setText(VZ.text+0.1),'vz-tup');
    mkb('Reset','Reset text size',()=>setText(1),'vz-treset');
    const hcb=mkb('Contrast','High contrast',()=>setHC(!root.classList.contains('vz-hc')),'vz-hc-btn');hcBtns.push(hcb);drawHC(hcb);
    side.append(sb,inner);
    top.forEach(n=>fig.insertBefore(n,core));
    fig.insertBefore(body,core);inner.append(...keyFirst,...keyLast);body.append(core,split,side);core.classList.add('vz-core');
    fig.classList.add('vz-has-side');splits.push(split);
    fig.__vzBody=body;fig.__vzSplit=split;fig.__vzUndo=()=>{const i=splits.indexOf(split);if(i>=0)splits.splice(i,1);const j=textPcts.indexOf(pc);if(j>=0)textPcts.splice(j,1);
      body.replaceWith(core);core.classList.remove('vz-core');let ref=core;
      after.forEach(n=>{if(top.includes(n)||items.includes(n))ref.after(n);ref=n;});
      fig.classList.remove('vz-has-side');fig.__vzBody=fig.__vzSplit=fig.__vzUndo=null;};
    // divider: drag (mouse, pen, touch) and keyboard
    let drag=null,raf=0;
    const share=e=>{const r=body.getBoundingClientRect();if(STACK.matches){VZ.split=clampN((e.clientY-r.top)/r.height*100,25,85);}else{VZ.side=clampN((r.right-e.clientX)/r.width*100,20,65);}
      if(!raf)raf=requestAnimationFrame(()=>{raf=0;vzApply();});};
    split.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=e.pointerId;try{split.setPointerCapture(e.pointerId);}catch(_){}split.classList.add('vz-dragging');e.preventDefault();});
    split.addEventListener('pointermove',e=>{if(drag===e.pointerId)share(e);});
    const end=e=>{if(drag!==e.pointerId)return;drag=null;split.classList.remove('vz-dragging');LSS('atlas-vz-side',Math.round(VZ.side));LSS('atlas-vz-split',Math.round(VZ.split));};
    split.addEventListener('pointerup',end);split.addEventListener('pointercancel',end);
    split.addEventListener('dblclick',()=>{VZ.side=VZD.side;VZ.split=VZD.split;LSS('atlas-vz-side',VZ.side);LSS('atlas-vz-split',VZ.split);vzApply();});
    split.addEventListener('keydown',e=>{const st=STACK.matches,k=e.key;let d=0;
      if(k==='Home'){VZ.side=VZD.side;VZ.split=VZD.split;}
      else if(st&&(k==='ArrowUp'||k==='ArrowDown'))d=k==='ArrowUp'?-5:5;
      else if(!st&&(k==='ArrowLeft'||k==='ArrowRight'))d=k==='ArrowLeft'?5:-5;
      else return;
      e.preventDefault();if(st)VZ.split=clampN(VZ.split+d,25,85);else VZ.side=clampN(VZ.side+d,20,65);
      LSS('atlas-vz-side',Math.round(VZ.side));LSS('atlas-vz-split',Math.round(VZ.split));vzApply();});
    vzApply();
  }
  function setup(t){
    if(t.dataset.vz||!t.querySelector(':scope>svg'))return;t.dataset.vz='1';
    const fig=t.closest('.pfig, .anat-figure, .xr-case')||t.parentElement;
    t.classList.add('vz-t');let sc=1;
    const bar=document.createElement('div');bar.className='vz-bar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Diagram zoom');
    const hint=document.createElement('span');hint.className='vz-hint';hint.textContent=coarse?'Pinch or tap ± to zoom':'Ctrl/⌘ + scroll, pinch or double-click to zoom';bar.appendChild(hint);
    const mk=(html,label,fn,cls)=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.setAttribute('aria-label',label);if(cls)b.className=cls;b.addEventListener('click',fn);bar.appendChild(b);return b;};
    const bo=mk(IC.out,'Zoom out',()=>zoomAt(sc/1.25),'vz-out');
    const pct=document.createElement('span');pct.className='vz-pct';pct.setAttribute('aria-live','polite');bar.appendChild(pct);
    const bi=mk(IC.in,'Zoom in',()=>zoomAt(sc*1.25),'vz-in');
    const bf=mk('Reset','Reset zoom to fit',()=>zoomAt(1),'vz-reset');
    const L=labelAPI(t);let lb=null;
    if(L){lb=mk('','Hide labels',()=>{L.count()?L.showAll():L.hideAll();drawLab();syncGlobal();},'lab-btn');}
    if(L){const bb=mk('','Show blanks',()=>setBlanks(!root.classList.contains('lbl-blanks')),'blank-btn');blankBtns.push(bb);drawBlank(bb);}
    const bsd=mk('','Hide text panel',()=>setHide(!VZ.hide),'vz-side-btn');sideBtns.push(bsd);drawSideBtn(bsd);
    const bx=mk(IC.full+'<span>Full screen</span>','Full screen',()=>openFig===fig?close():open(),'vz-full-btn');
    function drawLab(){if(!lb)return;const h=L.count()>0;lb.innerHTML=IC.tag+'<span>'+(h?'Show labels':'Hide labels')+'</span>';lb.setAttribute('aria-pressed',String(h));lb.setAttribute('aria-label',h?'Show labels':'Hide labels');}
    t.parentNode.insertBefore(bar,t);
    // full screen: the diagram box fills the rest of the screen; 100% = whole drawing fitted, zoom scales from there
    const IMP='important';
    function fit(){const svg=t.querySelector(':scope>svg');if(!svg)return;
      if(openFig!==fig){['height','min-height'].forEach(k=>t.style.removeProperty(k));['width','height','min-width','max-width','max-height','margin'].forEach(k=>svg.style.removeProperty(k));return;}
      t.style.setProperty('height','0px',IMP);
      const fr=fig.getBoundingClientRect(),tr=t.getBoundingClientRect(),pb=parseFloat(getComputedStyle(fig).paddingBottom)||10;
      let H;const body=fig.__vzBody;
      if(body){const sp=fig.__vzSplit,st=STACK.matches&&!VZ.hide;const bottom=st&&sp?sp.getBoundingClientRect().top:body.getBoundingClientRect().bottom;H=Math.max(120,Math.floor(bottom-tr.top-4));}
      else H=Math.max(260,Math.floor(fig.clientHeight-(tr.top-fr.top+fig.scrollTop)-pb-2));
      t.style.setProperty('height',H+'px',IMP);t.style.setProperty('min-height',H+'px',IMP);
      const vb=svg.viewBox&&svg.viewBox.baseVal;const ar=vb&&vb.width&&vb.height?vb.width/vb.height:1.5;
      const cs=getComputedStyle(t),W=t.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-1,Hc=t.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-1;let fw=Math.min(W,Hc*ar),fh=fw/ar;
      svg.style.setProperty('width',(fw*sc)+'px',IMP);svg.style.setProperty('height',(fh*sc)+'px',IMP);
      svg.style.setProperty('min-width','0',IMP);svg.style.setProperty('max-width','none',IMP);svg.style.setProperty('max-height','none',IMP);svg.style.setProperty('margin','auto',IMP);}
    fitters.push({fig,fit});
    function render(){t.style.setProperty('--vz',sc);fit();t.classList.toggle('vz-zoomed',sc>1.001);t.classList.toggle('vz-small',sc<0.999);
      pct.textContent=Math.round(sc*100)+'%';bo.disabled=sc<=MIN+1e-3;bi.disabled=sc>=MAX-1e-3;bf.disabled=Math.abs(sc-1)<1e-3;}
    function zoomAt(ns,cx,cy){ns=Math.max(MIN,Math.min(MAX,ns));if(Math.abs(ns-1)<0.04)ns=1;
      const r=t.getBoundingClientRect();if(cx==null){cx=r.left+t.clientWidth/2;cy=r.top+t.clientHeight/2;}
      const ox=cx-r.left,oy=cy-r.top,px=t.scrollLeft+ox,py=t.scrollTop+oy,k=ns/sc;
      sc=ns;render();t.scrollLeft=px*k-ox;t.scrollTop=py*k-oy;}
    function open(){if(openFig)openFig.__vzClose();openFig=fig;fig.classList.add('vz-full');root.classList.add('vz-lock');buildFull(fig,t);
      bx.innerHTML=IC.exit+'<span>Exit full screen</span>';bx.setAttribute('aria-label','Exit full screen');bx.setAttribute('aria-pressed','true');
      try{if(fig.requestFullscreen&&document.fullscreenEnabled)fig.requestFullscreen().then(()=>{if(openFig!==fig&&document.fullscreenElement===fig)document.exitFullscreen().catch(()=>{});refit();}).catch(()=>{});}catch(e){}
      sc=1;render();refit();fig.scrollTop=0;bx.focus();}
    function close(){if(fig.__vzUndo)fig.__vzUndo();fig.classList.remove('vz-full');root.classList.remove('vz-lock');openFig=null;sc=1;fitters.forEach(f=>{if(f.fig===fig)f.fit();});
      bx.innerHTML=IC.full+'<span>Full screen</span>';bx.setAttribute('aria-label','Full screen');bx.setAttribute('aria-pressed','false');
      try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}catch(e){}
      render();fig.scrollIntoView({block:'nearest'});}
    fig.__vzClose=close;
    // pointers: drag to pan when zoomed; two-finger pinch to zoom
    const pts=new Map();let d=null,pinch=null;t.__moved=false;
    t.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'){pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(pts.size===2){const [a,b]=[...pts.values()];pinch={dist:Math.hypot(a.x-b.x,a.y-b.y)||1,s:sc};}return;}
      t.__moved=false;if(!t.classList.contains('vz-zoomed')||e.button!==0)return;d={x:e.clientX,y:e.clientY,l:t.scrollLeft,tp:t.scrollTop};});
    t.addEventListener('pointermove',e=>{
      if(pts.has(e.pointerId)){pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const dist=Math.hypot(a.x-b.x,a.y-b.y)||1;t.__moved=true;zoomAt(pinch.s*dist/pinch.dist,(a.x+b.x)/2,(a.y+b.y)/2);e.preventDefault();}
        return;}
      if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!t.__moved&&Math.hypot(dx,dy)<5)return;t.__moved=true;t.classList.add('vz-drag');t.scrollLeft=d.l-dx;t.scrollTop=d.tp-dy;});
    const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(d){d=null;t.classList.remove('vz-drag');}};
    t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);t.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')up(e);});
    t.addEventListener('click',e=>{if(t.__moved){e.stopPropagation();e.preventDefault();t.__moved=false;}},true);
    t.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zoomAt(sc*Math.exp(-e.deltaY*(e.deltaMode===1?0.05:0.0025)),e.clientX,e.clientY);},{passive:false});
    let gs0=1;t.addEventListener('gesturestart',e=>{e.preventDefault();gs0=sc;});t.addEventListener('gesturechange',e=>{e.preventDefault();zoomAt(gs0*e.scale,e.clientX,e.clientY);});
    t.addEventListener('dblclick',e=>{if(e.target.closest&&e.target.closest('text,.anat-label,.hot'))return;e.preventDefault();zoomAt(sc>1.4?1:2,e.clientX,e.clientY);});
    t.tabIndex=0;t.setAttribute('aria-label','Diagram. Use plus and minus keys to zoom, 0 to reset.');
    t.addEventListener('keydown',e=>{if(e.target!==t)return;if(e.key==='+'||e.key==='='){zoomAt(sc*1.25);e.preventDefault();}else if(e.key==='-'||e.key==='_'){zoomAt(sc/1.25);e.preventDefault();}else if(e.key==='0'){zoomAt(1);e.preventDefault();}});
    render();drawLab();
    if(L)figs.push({setAll:h=>{h?L.hideAll():L.showAll();},any:()=>L.count()>0,draw:drawLab});
  }
  // ---------- tables: click a cell to hide it (self-test), click again to show ----------
  const cellOK=td=>td&&td.tagName==='TD'&&td.parentElement.parentElement.tagName==='TBODY'&&td!==td.parentElement.firstElementChild&&td.closest('main')&&!td.closest('.anat-table,.calc,.pquiz');
  const cells=()=>[...document.querySelectorAll('main table tbody td')].filter(cellOK);
  document.addEventListener('click',e=>{const td=e.target.closest&&e.target.closest('td');if(!cellOK(td))return;
    if(td.classList.contains('lab-h')){e.preventDefault();e.stopPropagation();td.classList.remove('lab-h');syncGlobal();return;}
    if(e.target.closest('a,button,input,select,textarea,label,summary,.def'))return;
    const sel=window.getSelection&&String(window.getSelection());if(sel&&sel.trim())return;
    td.classList.add('lab-h');syncGlobal();},true);
  // ---------- page-wide switch next to the page tabs ----------
  const pageHidden=()=>figs.some(f=>f.any())||!!document.querySelector('td.lab-h');
  function addGlobal(){document.querySelectorAll('.pagetabs').forEach(nav=>{
    if(nav.querySelector('.lab-global')||!document.querySelector('.vz-t, main table'))return;
    const b=document.createElement('button');b.type='button';b.className='lab-global';
    const draw=()=>{const h=pageHidden();b.innerHTML=IC.tag+'<span class="lab-txt">'+(h?'Show all labels':'Hide labels')+'</span>';b.setAttribute('aria-pressed',String(h));
      figs.forEach(f=>f.draw());};
    b.addEventListener('click',()=>{const h=!pageHidden();figs.forEach(f=>f.setAll(h));cells().forEach(c=>c.classList.toggle('lab-h',h));syncGlobal();});
    b.__draw=draw;draw();const th=nav.querySelector('.ux-theme');nav.insertBefore(b,th||null);});}
  document.addEventListener('atlas-labels',syncGlobal);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openFig){openFig.__vzClose();}});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&openFig)openFig.__vzClose();else refit();});
  addEventListener('resize',refit);
  // anything that changes the layout above the diagram (mode, overlay, wrapped toolbar) re-fits it
  document.addEventListener('click',e=>{if(openFig&&openFig.contains(e.target))requestAnimationFrame(refit);});
  function initZoom(){document.querySelectorAll('.pfig-svgwrap, .anat-scroll, .xr-case .xr').forEach(setup);addGlobal();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initZoom,0));else setTimeout(initZoom,0);
  window.AtlasZoom={init:initZoom};
})();
// ---- no plain browser tooltips on diagrams: a root <title> becomes the SVG's aria-label (same accessible name) ----
(function(){
  function untitle(svg){const t=svg.querySelector(':scope>title');if(!t)return;
    const lb=svg.getAttribute('aria-labelledby');
    if(lb&&t.id&&lb.split(/\s+/).includes(t.id)){const sp=document.createElement('span');sp.className='vh';sp.id=t.id;sp.textContent=t.textContent;t.remove();svg.after(sp);return;}
    if(!svg.hasAttribute('aria-label')&&!lb)svg.setAttribute('aria-label',t.textContent.trim());
    t.remove();}
  const scan=r=>{if(r.matches&&r.matches('svg'))untitle(r);if(r.querySelectorAll)r.querySelectorAll('svg').forEach(untitle);};
  const go=()=>{scan(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n);}))).observe(document.body,{childList:true,subtree:true});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

// ---- motion: flow beads on arrows and circuits, sweeping time cursors, tracers, entrance and draw-on effects ----
// Controls: a site-wide Play/Pause animations button (next to the theme switch) and a per-figure Play/Pause button. Everything
// starts PAUSED; the site-wide choice is remembered (atlas-motion). Figures off screen are paused.
(function(){
  function initMotion(){
  const figs=[...document.querySelectorAll('.pfig')];if(!figs.length)return;
  const root=document.documentElement,NS='http://www.w3.org/2000/svg',KEY='atlas-motion';
  const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pref=null;try{pref=localStorage.getItem(KEY)}catch(e){}
  let on=pref==='on'; // animations start paused; the visitor presses Play (remembered)
  // time-axis figures get a sweeping cursor: [x0, x1, y0, y1, seconds per sweep]
  const SWEEP={'pf-wiggers':[100,610,24,432,4],'pf-ap':[80,320,50,300,3],'pf-vent':[70,620,36,334,9],'pf-hli':[70,620,30,334,8],
    'pf-modes':[80,620,44,334,9],'pf-ventcmp':[110,620,58,330,10],'pf-sepbundle':[170,616,50,304,12],'pf-tlsclock':[80,600,40,290,10],
    'pf-apap':[80,600,40,290,10],'pf-press':[90,600,40,330,10],'pf-ecg':[[330,612,85,222,2],[320,616,362,430,3.2]],
    'pf-murmur':[100,555,60,290,2.5],'pf-paper':[40,595,45,268,4],'pf-hrm':[70,598,40,335,8]};
  // a dot that rides along a curve: longest stroked path (optionally right of minX); from/to = x positions (back and forth) or the whole path
  const TRACE={'pf-o2hb':{cls:'art',from:287,to:598,dur:4},'pf-mech':{minX:380,dur:3.5}};
  const IC={on:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',off:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg>'};
  const dashed=el=>{const a=el.getAttribute('stroke-dasharray'),s=el.getAttribute('style')||'';return (a&&a!=='none')||/dasharray/.test(s)||el.classList.contains('inh')||el.classList.contains('flow');};
  const sw=el=>parseFloat(el.getAttribute('stroke-width'))||parseFloat(getComputedStyle(el).strokeWidth)||2;
  function geom(el){
    const t=el.tagName.toLowerCase();
    if(t==='line'){const [a,b,c,d]=['x1','y1','x2','y2'].map(k=>+el.getAttribute(k)||0);return {d:'M'+a+' '+b+' L'+c+' '+d,len:Math.hypot(c-a,d-b)};}
    if(t==='polyline'){const p=(el.getAttribute('points')||'').trim();if(!p)return null;const d='M'+p.replace(/\s+/g,' ');let len=0;try{len=el.getTotalLength()}catch(e){}return {d,len};}
    if(t==='path'){const d=el.getAttribute('d');let len=0;try{len=el.getTotalLength()}catch(e){}return d?{d,len}:null;}
    return null;}
  function bead(el,tube){
    const g=geom(el);if(!g||g.len<26)return;
    const b=document.createElementNS(NS,'path');b.setAttribute('d',g.d);
    const cls=(el.getAttribute('class')||'').split(/\s+/).filter(c=>c&&c!=='ln'&&c!=='flow');cls.push('pfx');if(tube)cls.push('tb');b.setAttribute('class',cls.join(' '));
    const st=(el.getAttribute('style')||'').replace(/stroke-width:[^;]+;?/g,'');if(st)b.setAttribute('style',st);
    if(el.getAttribute('stroke'))b.setAttribute('stroke',el.getAttribute('stroke'));
    if(tube)b.style.strokeWidth=Math.max(3,sw(el)*.45)+'px';
    [...el.attributes].forEach(a=>{if(/^data-(s|only|ov|ovhide|h)$/.test(a.name)||a.name==='transform')b.setAttribute(a.name,a.value);});
    b.setAttribute('aria-hidden','true');el.after(b);}
  function prep(fig){
    const svg=fig.querySelector('svg[role="img"]')||fig.querySelector('.pfig-svgwrap svg');if(!svg||svg.__pm)return;svg.__pm=1;
    svg.querySelectorAll('line[marker-end], path[marker-end], polyline[marker-end]').forEach(el=>{
      if(el.closest('defs,marker')||el.hasAttribute('marker-start')||dashed(el))return;bead(el,false);});
    svg.querySelectorAll('[data-flow]').forEach(el=>{
      if(dashed(el)){if(sw(el)>=5){const a=(el.getAttribute('stroke-dasharray')||'').split(/[\s,]+/).map(Number).filter(n=>n>0);const per=a.reduce((x,y)=>x+y,0)*(a.length%2?2:1);
        if(per){el.classList.add('pfl-dash');el.style.setProperty('--per2',String(-2*per));}}}
      else if(sw(el)>=6)bead(el,true);});
    // curves inside steps and overlays draw themselves in when they appear
    svg.querySelectorAll('[data-ov] path.ln, [data-ov] polyline.ln, [data-s] path.ln, [data-s] polyline.ln, path.ln[data-ov], path.ln[data-s]').forEach(el=>{
      if(dashed(el)||el.classList.contains('pfx'))return;el.setAttribute('pathLength','1');el.classList.add('pdraw');});
    let SS=SWEEP[fig.id];if(SS&&!Array.isArray(SS[0]))SS=[SS];
    (SS||[]).forEach(S=>{const [x0,x1,y0,y1,dur]=S,gg=document.createElementNS(NS,'g');gg.setAttribute('class','psweep');gg.setAttribute('aria-hidden','true');
      gg.innerHTML='<rect x="'+(x0-14)+'" y="'+y0+'" width="14" height="'+(y1-y0)+'"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+y1+'"/>'+
        '<animateTransform attributeName="transform" type="translate" from="0 0" to="'+(x1-x0)+' 0" dur="'+dur+'s" repeatCount="indefinite"/>';
      svg.appendChild(gg);});
    const T=TRACE[fig.id];
    if(T){let best=null,bl=0;svg.querySelectorAll('path').forEach(p=>{if(p.closest('[data-ov],[data-only],defs')||p.classList.contains('pfx')||dashed(p))return;
        if(T.cls&&!p.classList.contains(T.cls))return;let bb,l;try{bb=p.getBBox();l=p.getTotalLength()}catch(e){return}if(T.minX&&bb.x<T.minX)return;if(l>bl){bl=l;best=p;}});
      if(best){if(!best.id)best.id=fig.id+'-trk';let kp='',kt='';
        if(T.from!=null){const at=x=>{let lo=0,hi=bl;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(best.getPointAtLength(m).x<x)lo=m;else hi=m;}return Math.min(1,Math.max(0,lo/bl)).toFixed(3);};
          const a=at(T.from),b=at(T.to);kp=' keyPoints="'+a+';'+b+';'+a+'" keyTimes="0;0.5;1" calcMode="linear"';}
        const c=document.createElementNS(NS,'circle');c.setAttribute('r','6.5');c.setAttribute('class','ptrace');c.setAttribute('aria-hidden','true');
        c.innerHTML='<animateMotion dur="'+T.dur+'s" repeatCount="indefinite"'+kp+'><mpath href="#'+best.id+'"/></animateMotion>';svg.appendChild(c);}}
    // per-figure pause/play
    const bar=fig.querySelector('.vz-bar'),head=fig.querySelector('.pfig-head');
    if((bar||head)&&(svg.querySelector('.pfx,.psweep,.ptrace,.pfl-dash,.flow,animate,animateMotion,animateTransform'))){
      const b=document.createElement('button');b.type='button';b.className='pm-btn';
      if(bar){const fb=bar.querySelector('.vz-full-btn');fb?bar.insertBefore(b,fb):bar.appendChild(b);}else{b.classList.add('pm-head');head.appendChild(b);}fig.__pmBtn=b;
      b.addEventListener('click',()=>{fig.classList.toggle(on?'pm-paused':'pm-force');apply();});}
  }
  function smil(fig,run){fig.querySelectorAll('svg').forEach(s=>{try{run?s.unpauseAnimations():s.pauseAnimations()}catch(e){}});}
  const vis=new Map();
  function apply(){
    root.classList.toggle('pm-off',!on);
    const isP=f=>on?f.classList.contains('pm-paused'):!f.classList.contains('pm-force');
    figs.forEach(f=>{const paused=isP(f);smil(f,!paused&&vis.get(f)!==false);
      const b=f.__pmBtn;if(b){b.innerHTML=(paused?IC.on+'<span>Play</span>':IC.off+'<span>Pause</span>');b.setAttribute('aria-pressed',String(!paused));b.setAttribute('aria-label',paused?'Play this figure\u2019s animation':'Pause this figure\u2019s animation');
        }});
    document.querySelectorAll('.ux-motion').forEach(b=>{b.setAttribute('aria-pressed',String(on));b.innerHTML=(on?IC.off:IC.on)+'<span>'+(on?'Pause all':'Play all')+'</span>';
      b.setAttribute('aria-label',on?'Pause all animations':'Play all animations');});
  }
  function setOn(v){on=v;try{localStorage.setItem(KEY,v?'on':'off')}catch(e){}figs.forEach(f=>f.classList.remove('pm-paused','pm-force'));apply();}
  figs.forEach(prep);
  // site-wide switch beside the theme buttons
  const th=document.querySelector('.ux-theme');
  if(th){const b=document.createElement('button');b.type='button';b.className='ux-motion';th.before(b);b.addEventListener('click',()=>setOn(!on));}
  // pause figures that are off screen
  if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{vis.set(e.target,e.isIntersecting);e.target.classList.toggle('pm-idle',!e.isIntersecting);
      const f=e.target,paused=on?f.classList.contains('pm-paused'):!f.classList.contains('pm-force');smil(e.target,!paused&&e.isIntersecting);}),{rootMargin:'120px'});figs.forEach(f=>io.observe(f));}
  apply();
  window.AtlasMotion={get on(){return on},set:setOn};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initMotion,0));else setTimeout(initMotion,0);
})();

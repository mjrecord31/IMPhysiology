/* Anatomy explorer engine. Ported from reference/gi-quick-reference "ANAT JS" and generalized:
   - builds its own control skeleton (identical markup to the reference) into [data-anatomy]
   - colours come from --k-* CSS tokens (dark-mode aware) instead of hard-coded hex
   - comparison-table columns, effect labels, legend entries come from the specialty JSON
   - renders the "Implications for the internist" block and cross-links per view
   Data: window.ATLAS_ANATOMY[spec] (built from data/anatomy/<spec>.json). */
(function(){
  const mountEl=document.querySelector('[data-anatomy]');if(!mountEl)return;
  const SPECID=mountEl.dataset.anatomy;
  const DATA=(window.ATLAS_ANATOMY||{})[SPECID];if(!DATA){mountEl.textContent='Anatomy data failed to load.';return;}
  const NS='http://www.w3.org/2000/svg';
  const K=k=>'var(--k-'+k+')';
  const C={native:K('native'),roux:K('roux'),bile:K('bile'),panc:K('panc'),anast:K('anast'),liver:K('liver'),pduct:K('pduct'),vein:K('vein'),cut:K('cut'),phys:K('phys'),comp:K('comp'),physZ:K('physZ'),compZ:K('compZ'),organ:K('organ')};
  // stroke colour for tube-type kinds; any kind not listed falls back to --k-<kind>
  const STROKE={artery:K('arterial'),native:C.native,roux:C.roux,bile:C.bile,pduct:C.pduct,vein:C.vein,cut:C.cut,device:K('device'),stent:K('device'),sysvein:K('sysvein'),wall:'var(--muted)'};
  const LEG={artery:'artery',native:'native',roux:'roux',rouxArea:'roux',bile:'bile',pduct:'pduct',papilla:'papilla',pancreas:'pancreas',gb:'gb',collection:'collection',mass:'collection',organ:'organ',liver:'organ',ghost:'ghost',ghostOutline:'ghost',staple:'staple',device:'device',stent:'device',cut:'cut',vein:'vein',sysvein:'sysvein',wall:'wall',
    arterial:'arterial',venous:'venous',graft:'graft',conduit:'conduit',lead:'lead',cannula:'cannula',airway:'airway',urine:'urine',fluid:'fluid',flow:'flow'};
  // legend swatches (reference markup, colours tokenized)
  const line=(col,w,o)=>'<svg width="34" height="14" aria-hidden="true"><line x1="5" y1="7" x2="29" y2="7" style="stroke:'+col+'" stroke-width="'+w+'" stroke-linecap="'+((o&&o.cap)||'round')+'" opacity="'+((o&&o.op)||1)+'"'+(o&&o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/></svg>';
  const pill=(fill,stroke,op)=>'<svg width="34" height="14" aria-hidden="true"><rect x="3" y="2" width="28" height="10" rx="5" style="fill:'+fill+';stroke:'+stroke+'" fill-opacity="'+op+'" stroke-width="1.5"/></svg>';
  const SW={artery:line(K('arterial'),5),native:line(C.native,8),roux:line(C.roux,8),bile:line(C.bile,4),pduct:line(C.pduct,4),
    papilla:'<svg width="34" height="14" aria-hidden="true"><circle cx="17" cy="7" r="4" fill="none" style="stroke:'+C.bile+'" stroke-width="2.5"/></svg>',
    pancreas:pill(C.panc,C.panc,0.45),gb:pill(C.bile,C.bile,0.22),collection:pill(C.organ,C.native,0.5),organ:pill(C.liver,C.liver,0.3),
    ghost:line(C.native,8,{cap:'butt',op:.5,dash:'2 7'}),anast:'<svg width="34" height="14" aria-hidden="true"><circle cx="17" cy="7" r="6" style="fill:'+C.anast+'"/></svg>',
    staple:line('var(--ink)',2.5),device:line(K('device'),5),cut:line(C.cut,3,{cap:'butt',dash:'6 4'}),vein:line(C.vein,6),sysvein:line(K('sysvein'),6),wall:line('var(--muted)',3),
    arterial:line(K('arterial'),6),venous:line(K('venous'),6),graft:line(K('graft'),5,{dash:'10 3'}),conduit:line(K('conduit'),6),lead:line(K('lead'),2.5),cannula:line(K('cannula'),6,{dash:'8 3'}),airway:line(K('airway'),8),urine:line(K('urine'),4),fluid:pill(K('fluid'),K('fluid'),0.35),flow:line(K('flow'),2.5,{dash:'5 4'}),
    phys:'<svg width="34" height="20" aria-hidden="true"><line x1="3" y1="10" x2="31" y2="10" style="stroke:'+C.physZ+'" stroke-opacity=".3" stroke-width="16" stroke-linecap="round"/><circle cx="17" cy="10" r="8" style="fill:'+C.phys+'"/></svg>',
    comp:'<svg width="34" height="20" aria-hidden="true"><line x1="3" y1="10" x2="31" y2="10" style="stroke:'+C.compZ+'" stroke-opacity=".3" stroke-width="16" stroke-linecap="round"/><rect x="9" y="2" width="16" height="16" rx="3" style="fill:'+C.comp+'"/></svg>',
    overlay:line('var(--blue)',2.5,{dash:'6 4'})};
  const EL=Object.assign({p:{switch:'Physiology changes',list:'Physiology changes',none:'No major physiology change for this view.'},c:{switch:'Complications & risks',list:'Complications & new risks',none:'No procedure-specific complications listed for this view.'}},DATA.effectLabels||{});
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const VB=DATA.viewBox||'0 0 680 460',LBL=esc(DATA.explorerLabel||'Anatomy diagram');
  // ---------- how common each procedure is (v.freq 1-4, optional v.freqNote; ported from the GI reference) ----------
  const FREQ=Object.assign({4:['Very common','Met regularly in hospital and clinic practice'],3:['Common','Met often in hospital practice'],
    2:['Uncommon','Met occasionally; more often in referral centres'],1:['Rare or historic','Rarely performed now, or done only in specialist centres']},DATA.freqLabels||{});
  const HASFREQ=DATA.views.some(v=>v.freq);
  function freqBars(n){const sp=document.createElement('span');sp.className='anat-fbars';sp.setAttribute('aria-hidden','true');
    for(let i=1;i<=4;i++){const b=document.createElement('i');if(i<=n)b.className='on';sp.appendChild(b);}return sp;}
  const barsHTML=n=>'<span class="anat-fbars" aria-hidden="true">'+[1,2,3,4].map(i=>'<i'+(i<=n?' class="on"':'')+'></i>').join('')+'</span>';
  function freqMark(btn,v){if(!v.freq)return;btn.insertBefore(freqBars(v.freq),btn.firstChild);btn.setAttribute('aria-label',v.name+' ('+FREQ[v.freq][0].toLowerCase()+')');}
  function freqChip(c,v){
    let note=c.nameEl.nextElementSibling;if(!note||!note.classList.contains('anat-freqnote')){note=document.createElement('p');note.className='anat-freqnote';c.nameEl.after(note);}
    note.hidden=true;if(!v.freq)return;
    const ch=document.createElement('span');ch.className='anat-freqchip f'+v.freq;ch.appendChild(freqBars(v.freq));ch.appendChild(document.createTextNode(FREQ[v.freq][0]));c.nameEl.appendChild(ch);
    note.textContent=FREQ[v.freq][1]+'.'+(v.freqNote?' '+v.freqNote:'');note.hidden=false;}
  // ---------- stomach drawn as a rounded organ, not a tube (GI reference geometry; GI data only) ----------
  const GASTRIC=new Set(DATA.spec==='gi'?['stomach','antrum','gastricRemnant','b1Remnant','pouch','excludedStomach']:[]);
  const STOMACH='M333 92 C335 128 354 164 384 182 C364 196 344 210 324 219 L322 233 C346 243 378 248 404 246 '+
    'C440 244 466 222 468 188 C470 150 458 108 434 88 C414 72 376 68 360 78 C352 83 348 88 347 92 Z';
  const POUCH='M333 92 C330 114 338 130 357 132 C374 133 383 120 378 106 C373 95 360 90 347 92 Z';
  const B1TAIL='M436 200 C432 214 418 224 400 226 C370 230 342 230 320 226';
  const cutY=x=>168+0.3507*(x-352);
  const GCLIP={gastricRemnant:[[280,0],[620,0],[620,cutY(620)],[280,cutY(280)]],b1Remnant:[[280,0],[620,0],[620,cutY(620)],[280,cutY(280)]],
    antrum:[[280,cutY(280)+3],[620,cutY(620)+3],[620,420],[280,420]],excludedStomach:[[388,20],[620,20],[620,420],[280,420],[280,141],[366,141],[390,122]],
    oagbExcluded:[[373,20],[620,20],[620,420],[280,420],[280,214],[373,214]]};

  // ---------- skeleton (reference markup) ----------
  const fig=s=>'<figure class="anat-figure" id="anat-fig'+s+'"'+(s?' hidden':'')+'>\n<div class="anat-panel-tag" id="anat-tag'+s+'"></div>\n<div class="anat-scroll">\n'+
    '<svg id="anat-svg'+s+'" class="anat-svg" viewBox="'+VB+'" role="img" aria-labelledby="anat-svg-title'+s+' anat-svg-desc'+s+'" preserveAspectRatio="xMidYMid meet">\n'+
    '<g id="anat-zones'+s+'"></g><g id="anat-layers'+s+'"></g><g id="anat-over'+s+'"></g><g id="anat-anast'+s+'"></g><g id="anat-labels'+s+'"></g><g id="anat-marks'+s+'"></g>\n</svg>\n'+
    // name/description live outside the SVG so the browser never shows them as a plain hover tooltip
    '<span class="vh" id="anat-svg-title'+s+'">'+LBL+'</span><span class="vh" id="anat-svg-desc'+s+'"></span>\n</div>\n'+
    '<p class="anat-scrollhint">Scroll sideways to see the whole diagram.</p>\n'+
    '<figcaption><div class="anat-name" id="anat-name'+s+'"></div><p class="anat-ind" id="anat-ind'+s+'"></p><p class="anat-caption" id="anat-caption'+s+'"'+(s?'':' aria-live="polite"')+'></p><div class="anat-effects" id="anat-effects'+s+'" hidden></div><div class="anat-impl" id="anat-impl'+s+'" hidden></div><div class="anat-notes" id="anat-notes'+s+'" hidden></div><div class="anat-xlinks" id="anat-xlinks'+s+'"></div></figcaption>\n</figure>\n';
  const legendItems=(DATA.legend||[]).filter(l=>SW[l.key]).map(l=>'<li data-key="'+l.key+'">'+SW[l.key]+esc(l.label)+'</li>').join('');
  mountEl.outerHTML=
    '<div class="anat-cattabs" id="anat-cattabs" role="group" aria-label="Procedure categories"></div>\n<div class="anat-cats" id="anat-cats"></div>\n'+
    (HASFREQ?'<div class="anat-freqbar" id="anat-freqbar"><div class="anat-freqkey" aria-label="How common each procedure is"><b>How common:</b>'+[4,3,2,1].map(n=>'<span>'+barsHTML(n)+esc(FREQ[n][0])+'</span>').join('')+'</div><button type="button" class="anat-freqsort" id="anat-freqsort" aria-pressed="false">Most common first</button></div>\n':'')+
    '<div class="anat-tools">\n<div class="anat-seg" role="group" aria-label="Compare mode"><button type="button" class="anat-mode" data-mode="single" aria-pressed="true">Single</button><button type="button" class="anat-mode" data-mode="side" aria-pressed="false">Side by side</button><button type="button" class="anat-mode" data-mode="overlay" aria-pressed="false">Overlay normal</button><button type="button" class="anat-mode" data-mode="diff" aria-pressed="false">Highlight changes</button></div>\n'+
    '<label class="anat-refpick" for="anat-ref">Compare with <select id="anat-ref"><option value="" id="anat-ref-auto">Matching normal anatomy</option></select></label>\n</div>\n'+
    '<div class="anat-switches">\n<button type="button" role="switch" aria-checked="false" id="anat-tog-p" class="anat-switch sw-p"><span class="sw-track"><span class="sw-knob"></span></span><span class="sw-icon" aria-hidden="true">1</span>'+esc(EL.p.switch)+'</button>\n'+
    '<button type="button" role="switch" aria-checked="false" id="anat-tog-c" class="anat-switch sw-c"><span class="sw-track"><span class="sw-knob"></span></span><span class="sw-icon" aria-hidden="true">1</span>'+esc(EL.c.switch)+'</button>\n</div>\n'+
    '<p class="anat-modehint" id="anat-modehint" aria-live="polite"></p>\n'+
    '<div class="anat-stage" id="anat-stage">\n'+fig('-ref')+fig('')+
    '<div class="anat-legend" role="group" aria-label="Diagram legend"><h4>Legend</h4><ul>'+legendItems+'</ul>'+(DATA.legendHint?'<p class="anat-hint">'+DATA.legendHint+'</p>':'')+'<p class="anat-hint">Hover or tap a label to highlight its structure. <b>Test yourself:</b> click a label to hide it; it disappears completely. Click the empty spot (or Show labels) to bring it back, or turn on Show blanks to mark where hidden labels are. Ctrl/⌘ + scroll, pinch or double-click to zoom.</p>'+'</div>\n</div>';

  // ---------- engine (reference ANAT JS) ----------
  const byId=Object.fromEntries(DATA.views.map(v=>[v.id,v]));
  const $=id=>document.getElementById(id);
  function ctx(s){return {svg:$('anat-svg'+s),gZ:$('anat-zones'+s),gL:$('anat-layers'+s),gO:$('anat-over'+s),gA:$('anat-anast'+s),gM:$('anat-marks'+s),gT:$('anat-labels'+s),
    tEl:$('anat-svg-title'+s),indEl:$('anat-ind'+s),dEl:$('anat-svg-desc'+s),nameEl:$('anat-name'+s),capEl:$('anat-caption'+s),notesEl:$('anat-notes'+s),effEl:$('anat-effects'+s),implEl:$('anat-impl'+s),xlEl:$('anat-xlinks'+s),tag:$('anat-tag'+s),fig:$('anat-fig'+s)};}
  const MAIN=ctx(''),REF=ctx('-ref');
  // el(): token colours (var(...)) cannot be presentation attributes, so fill/stroke go into style
  function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);let st=attrs.style||'';
    for(const k in attrs){const v=attrs[k];if(v==null||k==='style')continue;
      if((k==='fill'||k==='stroke')&&typeof v==='string'&&v.startsWith('var(')){st+=(st&&!st.endsWith(';')?';':'')+k+':'+v;continue;}
      e.setAttribute(k,v);}
    if(st)e.setAttribute('style',st);if(parent)parent.appendChild(e);return e;}
  function clear(g){while(g.firstChild)g.removeChild(g.firstChild);}
  function strokeStyle(kind){return 'stroke:'+(STROKE[kind]||(NEWK.has(kind)?K(kind):C.native));}
  // kinds added for other specialties; GI kinds keep the reference behaviour exactly
  const NEWK=new Set(['arterial','venous','graft','conduit','lead','cannula','airway','urine','flow']);
  function fillFor(kind){
    if(kind==='pancreas')return {fill:C.panc,'fill-opacity':.45,stroke:C.panc,'stroke-width':2};
    if(kind==='gb')return {fill:C.bile,'fill-opacity':.22,stroke:C.bile,'stroke-width':2};
    if(kind==='collection'||kind==='organ')return {fill:C.organ,'fill-opacity':kind==='organ'?.3:.4,stroke:C.native,'stroke-width':1.5};
    if(kind==='mass')return {style:'fill:var(--anat-mass);stroke:var(--anat-mass)','fill-opacity':.55,'stroke-width':1.5};
    if(kind==='rouxArea')return {fill:C.roux,'fill-opacity':.22,stroke:C.roux,'stroke-width':2};
    if(kind==='liver')return {fill:C.liver,'fill-opacity':.28,stroke:C.liver,'stroke-opacity':.7,'stroke-width':2};
    if(kind==='device')return {style:'fill:var(--anat-device);stroke:var(--anat-device)','stroke-width':1};
    if(kind==='native')return {fill:C.native,stroke:C.native,'stroke-width':1};
    if(kind==='fluid')return {fill:K('fluid'),'fill-opacity':.35,stroke:K('fluid'),'stroke-width':1.5};
    if(NEWK.has(kind))return {fill:K(kind),'fill-opacity':.35,stroke:K(kind),'stroke-width':1.5};
    return {fill:C.native};
  }
  const GHOST={class:'anat-ghost',fill:'none',stroke:C.native,'stroke-width':2.5,'stroke-dasharray':'2 7','stroke-linecap':'round'};
  // stroke patterns that make kinds distinguishable without colour
  const DASH={graft:'10 3',cannula:'8 3',flow:'5 4'};
  function gClip(svg,base){if(!GCLIP[base])return null;const id=svg.id+'-gclip-'+base;
    if(!document.getElementById(id)){let defs=svg.querySelector(':scope>defs');if(!defs){defs=el('defs',{});svg.insertBefore(defs,svg.firstChild);}
      const cp=el('clipPath',{id:id},defs);el('polygon',{points:GCLIP[base].map(q=>q.join(',')).join(' ')},cp);}
    return 'url(#'+id+')';}
  function gastricShape(base,attrs,parent,clipKey){const svg=parent.ownerSVGElement||parent;const cp=gClip(svg,clipKey||base);
    const g=cp?el('g',{'clip-path':cp},parent):parent;el('path',Object.assign({d:base==='pouch'?POUCH:STOMACH},attrs),g);
    if(base==='b1Remnant'&&attrs.fill&&attrs.fill!=='none')el('path',{d:B1TAIL,fill:'none',stroke:attrs.fill,'stroke-opacity':attrs['fill-opacity']||null,'stroke-width':20,'stroke-linecap':'round',class:attrs.class||null},parent);
    return g;}
  function drawLayer(L,gL,same){
    const b=DATA.base[L.base];const g=el('g',{class:'anat-layer'+(same?' same':''),'data-id':L.base},gL);const t=b.type||'path';const k=L.kind;
    if(GASTRIC.has(L.base)&&(k==='native'||k==='ghost')){
      gastricShape(L.base,{class:'anat-halo','stroke-width':12},g,L.clip);
      if(k==='ghost'){gastricShape(L.base,Object.assign({},GHOST),g,L.clip);return;}
      if(L.over)gastricShape(L.base,{class:'anat-bridge',fill:'none','stroke-width':8,'stroke-linejoin':'round'},g,L.clip);
      gastricShape(L.base,{fill:C.native,stroke:C.native,'stroke-width':1.5,'stroke-linejoin':'round'},g,L.clip);return;}
    if(t==='rect'){
      el('rect',{class:'anat-halo',x:b.x,y:b.y,width:b.w,height:b.h,rx:b.rx,'stroke-width':10},g);
      if(k==='ghostOutline')el('rect',Object.assign({x:b.x,y:b.y,width:b.w,height:b.h,rx:b.rx},GHOST),g);
      else el('rect',Object.assign({x:b.x,y:b.y,width:b.w,height:b.h,rx:b.rx},fillFor(k==='native'?'liver':k)),g);return;}
    if(t==='point'){el('circle',{class:'anat-halo',cx:b.x,cy:b.y,r:6,'stroke-width':8},g);el('circle',{cx:b.x,cy:b.y,r:4,style:'fill:var(--paper)',stroke:C.bile,'stroke-width':2.5},g);return;}
    if(t==='staple'){el('path',{d:b.d,class:'anat-staple'},g);return;}
    if(t==='dots'){const a=fillFor(k);b.pts.forEach(p=>el('circle',Object.assign({cx:p[0],cy:p[1],r:b.r},a),g));return;}
    if(t==='lams'){const dx=b.x2-b.x1,dy=b.y2-b.y1,len=Math.hypot(dx,dy),nx=-dy/len*9,ny=dx/len*9;
      el('line',{class:'anat-halo',x1:b.x1,y1:b.y1,x2:b.x2,y2:b.y2,'stroke-width':22},g);
      el('line',{x1:b.x1,y1:b.y1,x2:b.x2,y2:b.y2,style:'stroke:var(--anat-device)','stroke-width':9,'stroke-linecap':'butt'},g);
      [[b.x1,b.y1],[b.x2,b.y2]].forEach(p=>el('line',{x1:p[0]-nx,y1:p[1]-ny,x2:p[0]+nx,y2:p[1]+ny,style:'stroke:var(--anat-device)','stroke-width':4,'stroke-linecap':'round'},g));return;}
    if(t==='circle'){
      if(b.w){el('circle',{class:'anat-halo',cx:b.x,cy:b.y,r:b.r,'stroke-width':b.w+12},g);el('circle',{cx:b.x,cy:b.y,r:b.r,fill:'none',style:strokeStyle(k),'stroke-width':b.w},g);}
      else{el('circle',{class:'anat-halo',cx:b.x,cy:b.y,r:b.r+3,'stroke-width':8},g);el('circle',Object.assign({cx:b.x,cy:b.y,r:b.r},k==='ghostOutline'?GHOST:fillFor(k)),g);}
      return;}
    if(t==='area'){
      el('path',{class:'anat-halo',d:b.d,'stroke-width':10},g);
      if(k==='ghostOutline')el('path',Object.assign({d:b.d},GHOST),g);else el('path',Object.assign({d:b.d},fillFor(k)),g);return;}
    const w=b.w||14;
    el('path',{class:'anat-halo',d:b.d,'stroke-width':w+12},g);
    if(k==='ghost'){el('path',{d:b.d,class:'anat-ghost',fill:'none',stroke:C.native,'stroke-width':w,'stroke-dasharray':'2 7','stroke-linecap':'butt','stroke-linejoin':'round'},g);return;}
    if(L.over)el('path',{d:b.d,class:'anat-bridge',fill:'none','stroke-width':w+8,'stroke-linecap':'butt','stroke-linejoin':'round'},g);
    if(k==='stent'){el('path',{d:b.d,fill:'none',style:'stroke:var(--anat-device)','stroke-opacity':.32,'stroke-width':w,'stroke-linecap':'butt','stroke-linejoin':'round'},g);
      el('path',{d:b.d,fill:'none',style:'stroke:var(--anat-device)','stroke-width':1.6,'stroke-dasharray':'4 3'},g);return;}
    const extra=k==='cut'?{'stroke-dasharray':'6 4','stroke-linecap':'butt'}:DASH[k]?{'stroke-dasharray':DASH[k],'stroke-linecap':'butt'}:{'stroke-linecap':'round'};
    el('path',Object.assign({d:b.d,fill:'none',style:strokeStyle(k),'stroke-width':w,'stroke-linejoin':'round'},extra),g);
  }
  function drawOutline(L,g){ // overlay of a reference structure
    const b=DATA.base[L.base];const t=b.type||'path';
    const a={fill:'none',class:'anat-outline'};
    if(t==='rect')el('rect',Object.assign({x:b.x,y:b.y,width:b.w,height:b.h,rx:b.rx},a),g);
    else if(t==='area'||t==='path'||!b.type)el('path',Object.assign({d:b.d},a),g);
    else if(t==='circle')el('circle',Object.assign({cx:b.x,cy:b.y,r:b.r},a),g);
  }
  function drawZone(e,v,g){
    if(!e.zone||!v.svgLayers.some(l=>l.base===e.zone))return;const b=DATA.base[e.zone];const t=b.type||'path';const col=e.t==='p'?C.physZ:C.compZ;
    if(t==='area')el('path',{d:b.d,fill:col,'fill-opacity':.16,stroke:col,'stroke-opacity':.28,'stroke-width':12,'stroke-linejoin':'round',class:'anat-zone'},g);
    else if(t==='rect')el('rect',{x:b.x,y:b.y,width:b.w,height:b.h,rx:b.rx,fill:col,'fill-opacity':.12,stroke:col,'stroke-opacity':.3,'stroke-width':10,class:'anat-zone'},g);
    else if(t==='path'||!b.type)el('path',{d:b.d,fill:'none',stroke:col,'stroke-opacity':.26,'stroke-width':(b.w||14)+20,'stroke-linecap':'round','stroke-linejoin':'round',class:'anat-zone'},g);
  }
  function drawMarker(e,n,g){
    const m=el('g',{class:'anat-mark anat-mark-'+e.t},g);
    if(e.t==='p')el('circle',{cx:e.x,cy:e.y,r:9,fill:C.phys,style:'stroke:var(--paper)','stroke-width':1.5},m);
    else el('rect',{x:e.x-9,y:e.y-9,width:18,height:18,rx:3,fill:C.comp,style:'stroke:var(--paper)','stroke-width':1.5},m);
    const t=el('text',{x:e.x,y:e.y+3.6,'text-anchor':'middle',class:'anat-mtext'},m);t.textContent=n;
    const kind=(EL[e.t]&&EL[e.t].tip)||(e.t==='p'?'Physiology change':'Complication');
    m.setAttribute('tabindex','0');m.setAttribute('role','img');m.setAttribute('aria-label',kind+' '+n+': '+e.title+'. '+e.text);
    if(e.rows)m.setAttribute('aria-label',kind+' '+n+': '+e.title+'. '+e.text+' '+e.rows.map(r=>r[0]+': '+r[1]+'.').join(' '));
    m.__tip={t:e.t,kind:kind+' '+n,title:e.title,text:e.text,rows:e.rows||null};
    m.addEventListener('mouseenter',()=>showTip(m));m.addEventListener('mouseleave',hideTip);
    m.addEventListener('focus',()=>showTip(m));m.addEventListener('blur',hideTip);
    m.addEventListener('click',ev=>{ev.stopPropagation();tipFor===m?hideTip():showTip(m);});
  }
  // marker tooltip: coloured card (replaces the browser's plain title tooltip)
  let TIP=null,tipFor=null;
  function showTip(m){
    if(!TIP){TIP=document.createElement('div');TIP.className='anat-tip';TIP.setAttribute('role','tooltip');
      document.addEventListener('click',hideTip);addEventListener('scroll',()=>{if(tipFor)place();},{passive:true,capture:true});
      document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&tipFor)hideTip();});}
    const d=m.__tip;tipFor=m;
    (document.fullscreenElement||document.body).appendChild(TIP);
    TIP.className='anat-tip anat-tip-'+d.t;TIP.innerHTML='';
    const k=document.createElement('span');k.className='anat-tip-k';k.textContent=d.kind;
    const b=document.createElement('b');b.textContent=d.title;
    const p=document.createElement('span');p.textContent=d.text;
    TIP.append(k,b,p);
    if(d.rows){const dl=document.createElement('dl');d.rows.forEach(([a,v])=>{const dt=document.createElement('dt');dt.textContent=a;const dd=document.createElement('dd');dd.textContent=v;dl.append(dt,dd);});TIP.appendChild(dl);TIP.classList.add('wide');}else TIP.classList.remove('wide');
    TIP.classList.add('on');place();}
  function place(){if(!tipFor||!TIP)return;const r=tipFor.getBoundingClientRect();const tw=TIP.offsetWidth,th=TIP.offsetHeight;
    const x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8);let y=r.top-th-10;if(y<8)y=r.bottom+10;
    TIP.style.left=x+'px';TIP.style.top=y+'px';}
  function hideTip(){tipFor=null;if(TIP)TIP.classList.remove('on');}
  function highlight(c,target,on){c.gL.querySelectorAll('.anat-layer').forEach(g=>g.classList.toggle('hl',on&&g.dataset.id===target));}
  // labels: hover highlights the structure; click / Enter hides the label (flashcard) and shows it again
  const HIDDEN={};const hset=id=>HIDDEN[id]||(HIDDEN[id]=new Set());
  function setHidden(c,g,text,hid){g.classList.toggle('lbl-hid',hid);if(hid)hset(c.view).add(text);else hset(c.view).delete(text);
    g.setAttribute('aria-label',(hid?'Show label: ':'Hide label: ')+text);g.setAttribute('aria-pressed',String(hid));document.dispatchEvent(new CustomEvent('atlas-labels'));}
  function drawLabel(c,lb,same){
    const g=el('g',{class:'anat-label'+(same?' same':''),'data-target':lb.target||'',tabindex:'0',role:'button'},c.gT);
    const R=lb.side==='R';const sx=R?lb.tx-4:lb.tx+4;
    el('line',{class:'anat-leader',x1:sx,y1:lb.ty-4,x2:lb.x,y2:lb.y},g);
    const t=el('text',{x:lb.tx,y:lb.ty,'text-anchor':R?'start':'end'},g);t.textContent=lb.text;
    const hid=hset(c.view).has(lb.text);g.classList.toggle('lbl-hid',hid);g.setAttribute('aria-pressed',String(hid));g.setAttribute('aria-label',(hid?'Show label: ':'Hide label: ')+lb.text);
    if(lb.target){g.addEventListener('mouseenter',()=>highlight(c,lb.target,true));g.addEventListener('mouseleave',()=>highlight(c,lb.target,false));}
    const toggle=()=>{const h=!g.classList.contains('lbl-hid');setHidden(c,g,lb.text,h);
      if(lb.target){highlight(c,lb.target,true);clearTimeout(g._t);g._t=setTimeout(()=>highlight(c,lb.target,false),700);}};
    g.addEventListener('click',toggle);
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
  }
  function visibleCtx(){return [MAIN,REF].filter(c=>c.svg&&c.view&&c.svg.getBoundingClientRect().width>0);}
  const labelsAPI={
    hideAll(){visibleCtx().forEach(c=>c.gT.querySelectorAll('.anat-label').forEach(g=>setHidden(c,g,g.querySelector('text').textContent,true)));},
    showAll(){visibleCtx().forEach(c=>{c.gT.querySelectorAll('.anat-label').forEach(g=>setHidden(c,g,g.querySelector('text').textContent,false));hset(c.view).clear();});},
    count(){return visibleCtx().reduce((n,c)=>n+c.gT.querySelectorAll('.anat-label.lbl-hid').length,0);}
  };
  function drawNotes(c,v){
    c.notesEl.innerHTML='';(v.notes||[]).forEach(n=>{
      const h=document.createElement('h4');h.textContent=n.title;c.notesEl.appendChild(h);
      const wrap=document.createElement('div');wrap.className='tablewrap';const tb=document.createElement('table');
      const thead=tb.createTHead().insertRow();n.head.forEach(x=>{const th=document.createElement('th');th.textContent=x;thead.appendChild(th);});
      const body=tb.createTBody();n.rows.forEach(r=>{const tr=body.insertRow();r.forEach((x,i)=>{const td=tr.insertCell();td.textContent=x;if(i===0)td.style.fontWeight='700';});});
      wrap.appendChild(tb);c.notesEl.appendChild(wrap);});
    c.notesEl.hidden=!(v.notes&&v.notes.length);
  }
  function drawEffectsList(c,v){
    c.effEl.innerHTML='';const show={p:state.p,c:state.c};
    if(!show.p&&!show.c){c.effEl.hidden=true;return;}
    [['p',EL.p.list],['c',EL.c.list]].forEach(([t,title])=>{
      if(!show[t])return;const items=(v.effects||[]).filter(e=>e.t===t);
      const box=document.createElement('div');box.className='anat-eff anat-eff-'+t;
      const h=document.createElement('h4');h.textContent=title;box.appendChild(h);
      if(!items.length){const pEl=document.createElement('p');pEl.className='note';pEl.textContent=EL[t].none;box.appendChild(pEl);}
      else{const ol=document.createElement('ol');items.forEach((e,i)=>{const li=document.createElement('li');
        const bd=document.createElement('span');bd.className='anat-badge anat-badge-'+t;bd.textContent=i+1;bd.setAttribute('aria-hidden','true');
        const b=document.createElement('b');b.textContent=e.title+'. ';li.appendChild(bd);li.appendChild(b);li.appendChild(document.createTextNode(e.text));
        if(e.rows){const rr=document.createElement('span');rr.className='anat-eff-rows';e.rows.forEach(([a,x])=>{const q=document.createElement('span');const k=document.createElement('i');k.textContent=a+': ';q.append(k,document.createTextNode(x));rr.appendChild(q);});li.appendChild(rr);}
        ol.appendChild(li);});box.appendChild(ol);}
      c.effEl.appendChild(box);});
    c.effEl.hidden=false;
  }
  function drawImplications(c,v){ // atlas addition
    const im=v.implications;c.implEl.innerHTML='';
    if(!im){c.implEl.hidden=true;return;}
    const IL=Object.assign({heading:'Implications for the internist',access:'Access',imaging:'Imaging',complications:'Complications',redFlags:'Red flags',tell:'Tell the consultant'},DATA.implLabels||{});
    const rows=[[IL.access,im.access],[IL.imaging,im.imaging],[IL.complications,(im.complications||[]).map(x=>esc(x.text)+(x.timing?'<span class="tm">'+esc(x.timing)+'</span>':''))],[IL.redFlags,im.redFlags,'rf'],[IL.tell,im.tellConsultant]];
    let h='<h4>'+esc(IL.heading)+'</h4><dl>';
    rows.forEach(([k,arr,cls],i)=>{if(!arr||!arr.length)return;h+='<dt>'+esc(k)+'</dt><dd'+(cls?' class="'+cls+'"':'')+'><ul>'+arr.map(x=>'<li>'+(i===2?x:esc(x))+'</li>').join('')+'</ul></dd>';});
    c.implEl.innerHTML=h+'</dl>';c.implEl.hidden=false;
  }
  function drawLinks(c,v){
    c.xlEl.innerHTML='';const M=window.ATLAS_MANIFEST||{};const root=document.body.dataset.root||'';
    (v.links||[]).forEach(l=>{const a=document.createElement('a');a.className='xlink';
      a.href=(M.inline?l.spec+'-'+l.page+'.html':root+l.spec+'/'+l.page+'.html')+(l.id?'#'+l.id:'');
      a.innerHTML='<span class="sdot '+esc(l.spec)+'" aria-hidden="true"></span>';a.appendChild(document.createTextNode(l.label+' →'));c.xlEl.appendChild(a);});
  }
  function renderInto(c,v,opt){
    [c.gZ,c.gL,c.gO,c.gA,c.gM,c.gT].forEach(clear);
    const sameKeys=opt.diffRef?new Set(opt.diffRef.svgLayers.map(l=>l.base+'|'+l.kind)):null;
    const isSame=l=>sameKeys&&sameKeys.has(l.base+'|'+l.kind)&&l.kind!=='ghost'&&l.kind!=='ghostOutline';
    c.svg.classList.toggle('diff',!!sameKeys);
    ['p','c'].forEach(t=>{if(state[t])(v.effects||[]).filter(e=>e.t===t).forEach(e=>drawZone(e,v,c.gZ));});
    v.svgLayers.forEach(l=>drawLayer(l,c.gL,isSame(l)));
    if(opt.overlayRef){const cur=new Set(v.svgLayers.map(l=>l.base+'|'+l.kind));const om=new Set(v.omit||[]);opt.overlayRef.svgLayers.filter(l=>!cur.has(l.base+'|'+l.kind)&&!om.has(l.base)&&l.kind!=='ghost'&&l.kind!=='ghostOutline').forEach(l=>drawOutline(l,c.gO));}
    v.anastomoses.forEach(a=>{const ci=el('circle',{cx:a.x,cy:a.y,r:6,fill:C.anast,style:'stroke:var(--paper)','stroke-width':1.5},c.gA);el('title',{},ci).textContent=a.name;});
    (v.texts||[]).forEach(tx=>{const t=el('text',{x:tx.x,y:tx.y,'text-anchor':tx.anchor||'middle',class:'anat-ptext'},c.gT);t.textContent=tx.text;});
    const layerSame=Object.fromEntries(v.svgLayers.map(l=>[l.base,isSame(l)]));
    c.view=v.id;
    v.labels.forEach(lb=>drawLabel(c,lb,lb.target&&layerSame[lb.target]));
    ['p','c'].forEach(t=>{if(state[t])(v.effects||[]).filter(e=>e.t===t).forEach((e,i)=>drawMarker(e,i+1,c.gM));});
    c.tEl.textContent=v.title;c.dEl.textContent=v.desc+(v.indication?' Indications: '+v.indication:'')+(state.p||state.c?' Annotations: '+(v.effects||[]).filter(e=>state[e.t]).map(e=>e.title).join('; ')+'.':'');
    c.nameEl.textContent=v.name;freqChip(c,v);c.indEl.innerHTML='';if(v.indication){const b=document.createElement('b');b.textContent=v.category==='reference'?'Purpose: ':'Why it\'s done: ';c.indEl.appendChild(b);c.indEl.appendChild(document.createTextNode(v.indication));}c.indEl.hidden=!v.indication;c.capEl.textContent=v.caption;
    drawNotes(c,v);drawEffectsList(c,v);drawImplications(c,v);drawLinks(c,v);
  }
  // ---------- state ----------
  const STORE='atlas-anat-'+SPECID;
  const state={mode:'single',p:!!DATA.effectsOn,c:!!DATA.effectsOn,refChoice:''};
  try{Object.assign(state,JSON.parse(localStorage.getItem(STORE)||'{}'));}catch(e){}
  function save(){try{localStorage.setItem(STORE,JSON.stringify({mode:state.mode,p:state.p,c:state.c}))}catch(e){}}
  let current=DATA.views[0].id,currentCat=null,showAll=false;
  function refFor(v){return byId[state.refChoice]||byId[v.ref]||DATA.views[0];}
  function render(){
    const v=byId[current],ref=refFor(v);const sameFrame=ref.frame===v.frame&&ref.id!==v.id;
    let mode=state.mode,hint='';
    if((mode==='overlay'||mode==='diff')&&!sameFrame){hint=(ref.id===v.id?'Choose a different view to compare with.':'"'+ref.name+'" is drawn on a different layout, so overlay and highlighting are off. Pick a reference from the same group, or use Side by side.');mode='single';}
    else if(mode==='side')hint='Left: '+ref.name+' (reference). Right: '+v.name+'.';
    else if(mode==='overlay')hint='Dashed blue lines show where '+ref.name.toLowerCase()+' structures ran, for parts that differ in this view.';
    else if(mode==='diff')hint='Compared with '+ref.name.toLowerCase()+': unchanged structures are faded; resected, rerouted and new structures stay bold.';
    $('anat-modehint').textContent=hint;
    const side=mode==='side';
    $('anat-stage').classList.toggle('side',side);REF.fig.hidden=!side;
    MAIN.tag.textContent=side?'Selected':'';REF.tag.textContent=side?'Reference':'';
    renderInto(MAIN,v,{diffRef:mode==='diff'?ref:null,overlayRef:mode==='overlay'?ref:null});
    if(side)renderInto(REF,ref,{});
    const used=new Set(v.svgLayers.map(l=>LEG[l.kind]).filter(Boolean));if(v.anastomoses.length)used.add('anast');
    if(side){ref.svgLayers.forEach(l=>LEG[l.kind]&&used.add(LEG[l.kind]));if(ref.anastomoses.length)used.add('anast');}
    if(state.p)used.add('phys');if(state.c)used.add('comp');if(mode==='overlay')used.add('overlay');
    document.querySelectorAll('.anat-legend li[data-key]').forEach(li=>li.classList.toggle('dim',!used.has(li.dataset.key)));
    document.querySelectorAll('.anat-mode').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode)));
    $('anat-tog-p').setAttribute('aria-checked',String(state.p));$('anat-tog-c').setAttribute('aria-checked',String(state.c));
    $('anat-ref').value=state.refChoice||'';
    $('anat-ref-auto').textContent='Auto: '+(byId[v.ref]||DATA.views[0]).name;
  }
  function setCategory(cat){
    currentCat=cat;
    document.querySelectorAll('.anat-cattab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===cat)));
    document.querySelectorAll('.anat-group').forEach(g=>g.hidden=g.dataset.cat!==cat);
    filterTable();
  }
  function filterTable(){
    const name=(DATA.categories.find(c=>c.id===currentCat)||{}).name||'';
    document.querySelectorAll('.anat-table tr[data-view]').forEach(r=>r.hidden=!showAll&&r.dataset.cat!==currentCat);
    const st=$('anat-tablestate');if(st)st.textContent=showAll?'Showing all procedures.':'Showing: '+name+'.';
  }
  function select(id,updateHash){
    const v=byId[id]||DATA.views[0];current=v.id;
    if(v.category!==currentCat)setCategory(v.category);
    document.querySelectorAll('.anat-btn').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v.id)));
    document.querySelectorAll('.anat-table tr[data-view]').forEach(r=>r.classList.toggle('on',r.dataset.view===v.id));
    render();
    if(updateHash){try{history.replaceState(null,'','#anat-'+v.id)}catch(_){}}
  }
  // ---------- controls ----------
  const tabs=$('anat-cattabs'),cats=$('anat-cats'),sel=$('anat-ref');
  DATA.categories.forEach(c=>{
    const vs=DATA.views.filter(v=>v.category===c.id);if(!vs.length)return;
    const tb=document.createElement('button');tb.type='button';tb.className='anat-cattab';tb.dataset.cat=c.id;tb.setAttribute('aria-pressed','false');
    tb.innerHTML='<span></span> <small></small>';tb.firstChild.textContent=c.name;tb.lastChild.textContent=vs.length;
    tb.addEventListener('click',()=>{setCategory(c.id);select(vs[0].id,true);});tabs.appendChild(tb);
    const grp=document.createElement('div');grp.className='anat-group';grp.dataset.cat=c.id;grp.setAttribute('role','group');grp.setAttribute('aria-label',c.name+' procedures');grp.hidden=true;
    vs.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='anat-btn';b.id='anat-'+v.id;b.dataset.view=v.id;b.textContent=v.name;freqMark(b,v);b.setAttribute('aria-pressed','false');b.setAttribute('aria-controls','anat-svg');b.addEventListener('click',()=>select(v.id,true));grp.appendChild(b);});
    cats.appendChild(grp);
    const og=document.createElement('optgroup');og.label=c.name;vs.forEach(v=>{const o=document.createElement('option');o.value=v.id;o.textContent=v.name;og.appendChild(o);});sel.appendChild(og);
  });
  sel.addEventListener('change',()=>{state.refChoice=sel.value;render();});
  document.querySelectorAll('.anat-mode').forEach(b=>b.addEventListener('click',()=>{state.mode=b.dataset.mode;save();render();}));
  [['anat-tog-p','p'],['anat-tog-c','c']].forEach(([id,k])=>$(id).addEventListener('click',()=>{state[k]=!state[k];save();render();}));
  const tb=$('anat-tbody');
  const cols=((DATA.compare||{}).columns)||[];
  if(tb&&HASFREQ){const hr=tb.closest('table').querySelector('thead tr');if(hr&&![...hr.children].some(th=>th.textContent.trim()==='How common')){const th=document.createElement('th');th.textContent='How common';hr.insertBefore(th,hr.children[1]||null);}}
  if(tb)DATA.views.forEach(v=>{const tr=document.createElement('tr');tr.dataset.view=v.id;tr.dataset.cat=v.category;
    const td=document.createElement('td');const a=document.createElement('a');a.href='#anat-'+v.id;a.textContent=v.name;a.addEventListener('click',()=>select(v.id,false));td.appendChild(a);tr.appendChild(td);
    if(HASFREQ){const f=document.createElement('td');f.className='anat-ftd';if(v.freq){f.appendChild(freqBars(v.freq));f.appendChild(document.createTextNode(FREQ[v.freq][0]));}else f.textContent='Reference';tr.dataset.freq=v.freq||0;tr.appendChild(f);}
    cols.forEach(c=>{const x=document.createElement('td');x.textContent=(v.table||{})[c.key]||'';tr.appendChild(x);});tb.appendChild(tr);});
  const tog=$('anat-showall');
  if(tog)tog.addEventListener('click',()=>{showAll=!showAll;tog.setAttribute('aria-pressed',String(showAll));tog.textContent=showAll?'Show current category only':'Show all procedures';filterTable();});
  // "Most common first": reorders the buttons in every category and the comparison table; remembered per page
  (function(){const btn=$('anat-freqsort');if(!btn)return;const KEY='atlas-anat-sort-'+SPECID;let on=false;try{on=localStorage.getItem(KEY)==='freq'}catch(_){}
    const groups=[...document.querySelectorAll('.anat-group')],orig=new Map(groups.map(g=>[g,[...g.children]]));const torig=tb?[...tb.children]:[];
    function apply(){btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'Most common first ✓':'Most common first';
      orig.forEach((kids,g)=>{const list=on?[...kids].sort((a,b)=>(byId[b.dataset.view].freq||0)-(byId[a.dataset.view].freq||0)):kids;list.forEach(k=>g.appendChild(k));});
      if(tb)(on?[...torig].sort((a,b)=>(+b.dataset.freq)-(+a.dataset.freq)):torig).forEach(r=>tb.appendChild(r));}
    btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem(KEY,on?'freq':'')}catch(_){}apply();});apply();})();
  // The two annotation switches and the colour key inside each figure's zoom toolbar, shown only in full screen,
  // so the overlays can be turned on and off without leaving full screen. They drive the main switches.
  (function addFullScreenSwitches(tries){
    const bars=[...document.querySelectorAll('.anat-figure .vz-bar')];
    if(!bars.length){if(tries<60)setTimeout(()=>addFullScreenSwitches(tries+1),50);return;}
    const mini=[];
    bars.forEach(bar=>{if(bar.querySelector('.anat-fsw'))return;
      [['anat-tog-p','sw-p',EL.p.short||'Physiology',EL.p.switch],['anat-tog-c','sw-c',EL.c.short||'Complications',EL.c.switch]].forEach(([id,cls,text,full])=>{
        const main=$(id),b=document.createElement('button');b.type='button';b.className='anat-switch anat-fsw '+cls;b.setAttribute('role','switch');b.setAttribute('aria-label',full);
        b.innerHTML='<span class="sw-track"><span class="sw-knob"></span></span><span></span>';b.lastChild.textContent=text;
        b.addEventListener('click',()=>main.click());b.__main=main;mini.push(b);
        const hint=bar.querySelector('.vz-hint');bar.insertBefore(b,hint?hint.nextSibling:bar.firstChild);});
      const fs=bar.querySelectorAll('.anat-fsw');if(fs.length===2&&fs[0].classList.contains('sw-c'))bar.insertBefore(fs[1],fs[0]);});
    const legend=document.querySelector('.anat-legend:not(.anat-fslegend)');let showKey=true;const keys=[];
    if(legend)bars.forEach(bar=>{const fig=bar.closest('.anat-figure'),t=bar.nextElementSibling;if(!fig||!t||fig.querySelector('.anat-fslegend'))return;
      const box=document.createElement('div');box.className='anat-legend anat-fslegend';box.setAttribute('role','group');box.setAttribute('aria-label','Diagram legend');t.after(box);
      const k=document.createElement('button');k.type='button';k.className='anat-fskey';k.setAttribute('aria-label','Show or hide the colour key');
      k.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/></svg><span>Key</span>';
      k.addEventListener('click',()=>{showKey=!showKey;drawKeys();});
      const sw=bar.querySelectorAll('.anat-fsw');bar.insertBefore(k,sw.length?sw[sw.length-1].nextSibling:bar.firstChild);keys.push({box,k});});
    function drawKeys(){if(!legend)return;const html=legend.innerHTML;
      keys.forEach(({box,k})=>{if(box.innerHTML!==html)box.innerHTML=html;box.hidden=!showKey;k.setAttribute('aria-pressed',String(showKey));k.setAttribute('aria-label',showKey?'Hide colour key':'Show colour key');});}
    drawKeys();if(legend)new MutationObserver(drawKeys).observe(legend,{subtree:true,attributes:true,childList:true,characterData:true});
    const sync=()=>mini.forEach(b=>b.setAttribute('aria-checked',b.__main.getAttribute('aria-checked')||'false'));sync();
    const mo=new MutationObserver(sync);['anat-tog-p','anat-tog-c'].forEach(id=>mo.observe($(id),{attributes:true,attributeFilter:['aria-checked']}));
  })(0);
  function fromHash(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith('anat-')&&byId[h.slice(5)]){select(h.slice(5),false);if(typeof window.reveal==='function')window.reveal('anat-explorer',true);}}
  window.addEventListener('hashchange',fromHash);
  document.addEventListener('click',e=>{const l=e.target.closest&&e.target.closest('a[href^="#anat-"]');if(!l||l.closest('.anat-table'))return;const id=decodeURIComponent(l.getAttribute('href').slice(6));if(byId[id])select(id,false);},true);
  select(DATA.views[0].id,false);fromHash();
  window.AtlasAnatomy={select,data:DATA,labels:labelsAPI};
})();

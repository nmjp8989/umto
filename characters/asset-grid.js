'use strict';
(()=>{
 const revision=new URL(document.currentScript.src).searchParams.get('v');
 function source(path){
  const url=new URL(path,document.baseURI);
  if(revision)url.searchParams.set('v',revision);
  return url.href;
 }
 const byId=id=>document.getElementById(id);
 const gallery=document.body.dataset.review==='animations';
 const action=byId('action'),person=byId('person'),group=byId('group'),crop=byId('crop'),filter=byId('filter'),facing=byId('facing');
 const time=byId('time'),play=byId('play'),clock=byId('clock'),grid=byId('grid'),status=byId('status');
 const storageKey=gallery?'umto-profile-animation-flags':'umto-profile-grid-flags';
 const live=new Map(),pending=new Set();
 function forEachPreview(update){for(const pair of live.values())for(const preview of Object.values(pair))update(preview);}
 function flagKey(part,key,angle){return (angle==='front'?'front/':'')+part+'/'+key;}
 let flags=new Set();
 function readFlags(){try{flags=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}}
 readFlags();
 let rig,playing=false,raf=0,elapsed=0,start=0,lastPaint=0,buildFrame=0,observer,count=0;
 function duration(id){return rig.duration(id)}
 function previewFrame(card){
  const {node,headFrames,floorDrop}=card;
  const boxes=card.headBoxes||=['face','frontHair','hairBack','headwearFront','headwearBack']
   .map(id=>node.layers[id].getBBox()).filter(b=>b.width&&b.height);
  const [head]=boxes;
  const corners=box=>headFrames.flatMap(matrix=>[
   [box.x,box.y],[box.x+box.width,box.y],[box.x,box.y+box.height],[box.x+box.width,box.y+box.height]
  ].map(([x,y])=>new DOMPoint(x,y).matrixTransform(matrix)));
  const points=boxes.flatMap(corners);
  const left=Math.min(...points.map(p=>p.x)),right=Math.max(...points.map(p=>p.x));
  const top=Math.min(...points.map(p=>p.y));
  const face=crop.value==='face',margin=head.height*.1;
  const y=top-(face?margin:head.height*.25);
  const bottom=face?Math.max(...corners(head).map(p=>p.y))+head.height*.35:2350;
  const height=Math.max(bottom-y,(right-left+2*margin)/.75);
  const center=(left+right)/2,cx=card.actor.view==='profileRight'?1254-center:center;
  // Close-ups follow floor poses without changing the magnification.
  return {cx,y:y+(face?floorDrop:0),height};
 }
 function fitPair(pair){
  const previews=Object.values(pair);
  if(!previews.length)return;
  // Give the body comparison a single scale with room for the tallest build
  // and headwear. All feet align at the same height within their panels.
  const actualSize=crop.value==='full'&&previews[0].part==='bodyType';
  const frames=previews.map(previewFrame);
  const height=actualSize?2600:Math.max(...frames.map(frame=>frame.height)),width=height*.75;
  for(const [i,{cx,y,height:naturalHeight}] of frames.entries()){
   const offset=(height-naturalHeight)*(crop.value==='full'?1:.5);
   const top=actualSize?2350-height:y-offset;
   previews[i].node.svg.setAttribute('viewBox',[cx-width/2,top,width,height].join(' '));
  }
 }
 function paint(card){
  const id=card.actor.action;
  rig.paint(card,id,gallery?elapsed%duration(id):Number(time.value));
 }
 function syncPlay(){
  play.textContent=gallery?(playing?'Pause all':'Play all'):(playing?'Pause':'Play');
 }
 function stop(){
  playing=false;cancelAnimationFrame(raf);syncPlay();
 }
 function tick(now){
  if(!playing)return;
  if(now-lastPaint>=80){
   elapsed=(now-start)/1000;
   if(!gallery){
    time.value=elapsed%Number(time.max);
    clock.textContent=Number(time.value).toFixed(2)+' s';
   }
   forEachPreview(paint);
   lastPaint=now;
  }
  raf=requestAnimationFrame(tick);
 }
 function run(){
  if(playing)return;
  if(!gallery)elapsed=Number(time.value);
  start=performance.now()-elapsed*1000;playing=true;syncPlay();raf=requestAnimationFrame(tick);
 }
 play.onclick=()=>playing?stop():run();
 if(time)time.oninput=()=>{
  stop();clock.textContent=Number(time.value).toFixed(2)+' s';
  forEachPreview(paint);
 };
 function loadNext(){
  buildFrame=0;
  const element=pending.values().next().value;
  if(!element)return;
  pending.delete(element);
  const {part,key}=element.dataset,actionId=gallery?key:action.value;
  const pair={};
  for(const [angle,view] of [['front','front'],['side',facing.value]]){
   const art=element.querySelector('[data-preview="'+angle+'"]');
   if(view==='front'&&rig.isProfileOnly(actionId)){
    art.textContent='Side view only';
    continue;
   }
   try{
    const preview=rig.build(person.value,part,key,actionId,view);
    art.replaceChildren(preview.node.svg);
    pair[angle]=preview;
   }catch(error){
    art.textContent='Preview unavailable';console.error({part,key,view},error);
   }
  }
  fitPair(pair);
  Object.values(pair).forEach(paint);
  live.set(element,pair);
  if(pending.size)buildFrame=requestAnimationFrame(loadNext);
 }
 function updateStatus(){
  const noun=gallery?'animation':'asset';
  status.textContent=count+' '+noun+(count===1?'':'s')+' · '+flags.size+' '+(flags.size===1?'view':'views')+' marked for repair';
  if(!count&&filter.value==='flags')status.textContent+=' · Choose '+(gallery?'All animations':'All cards')+' to see the full sheet.';
 }
 function makeCard(part,key,label){
  const element=document.createElement('article'),previews=document.createElement('div'),foot=document.createElement('footer');
  previews.className='preview-pair';Object.assign(element.dataset,{part,key});
  const title=document.createElement('strong');title.textContent=label;foot.append(title);
  if(!gallery){const name=document.createElement('small');name.textContent=key;foot.append(name)}
  for(const [angle,heading] of [['front','Front'],['side','Side']]){
   const panel=document.createElement('section'),header=document.createElement('div'),art=document.createElement('div');
   header.className='preview-header';art.className='art';art.dataset.preview=angle;
   header.append(heading);
   if(angle==='side'||!rig.isProfileOnly(gallery?key:action.value)){
    const button=document.createElement('button'),id=flagKey(part,key,angle);
    button.type='button';
    function markText(){
     const marked=flags.has(id);
     button.textContent=marked?'Marked':'Mark';
     button.setAttribute('aria-pressed',String(marked));
     button.setAttribute('aria-label','Mark '+label+' '+angle+' view for repair');
    }
    markText();button.onclick=()=>{
     readFlags();
     if(flags.has(id))flags.delete(id);else flags.add(id);
     try{localStorage.setItem(storageKey,JSON.stringify([...flags]))}catch{}
     if(filter.value==='flags'){draw();return}
     markText();updateStatus();
    };
    header.append(button);
   }
   panel.append(header,art);previews.append(panel);
  }
  element.append(previews,foot);return element;
 }
 function draw(){
  cancelAnimationFrame(buildFrame);buildFrame=0;observer?.disconnect();pending.clear();live.clear();grid.replaceChildren();count=0;
  observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    const el=e.target;
    if(!el.isConnected)continue;
    if(e.isIntersecting){if(!live.has(el))pending.add(el)}
    else{pending.delete(el);live.delete(el);el.querySelectorAll('.art').forEach(art=>art.replaceChildren())}
   }
   if(!buildFrame&&pending.size)buildFrame=requestAnimationFrame(loadNext);
  },{rootMargin:'48px'});
  const sections=gallery?[{part:'animation',options:rig.animations}]:rig.groups;
  for(const section of sections){
   if(group?.value&&group.value!==section.part)continue;
   const cards=document.createElement('div');cards.className='cards';
   for(const [key,label] of section.options){
    if(filter.value==='flags'&&!['front','side'].some(angle=>flags.has(flagKey(section.part,key,angle))))continue;
    const el=makeCard(section.part,key,label);cards.append(el);observer.observe(el);count++;
   }
   if(cards.childElementCount){
    if(section.label){const heading=document.createElement('h2');heading.textContent=section.label;grid.append(heading)}
    grid.append(cards);
   }
  }
  updateStatus();
 }
 function changeAction(){
  stop();time.value=0;time.max=duration(action.value);clock.textContent='0.00 s';
  play.disabled=time.disabled=action.value==='stand';draw();
 }
 const frame=document.createElement('iframe');frame.title='Studio renderer';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');
 frame.onload=()=>{
  const script=frame.contentDocument.createElement('script');script.src=source('characters/asset-grid-rig.js');
  script.onload=()=>{
   rig=frame.contentWindow.assetGridRig;
   if(!rig){status.textContent='The studio renderer could not start.';return}
   for(const [id,name] of rig.people)person.add(new Option(name,id));
   person.value='kid-meher';person.disabled=false;person.onchange=filter.onchange=draw;
   crop.onchange=()=>{for(const pair of live.values())fitPair(pair)};
   facing.onchange=()=>{
    for(const pair of live.values()){
     if(!pair.side)continue;
     rig.setFacing(pair.side,facing.value);
     fitPair(pair);
    }
   };
   if(gallery){
    play.disabled=false;
    draw();syncPlay();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)run();
   }else{
    for(const [id,name] of rig.actions)action.add(new Option(name,id));
    for(const s of rig.groups)group.add(new Option(s.label,s.part));
    action.value='stand';action.disabled=group.disabled=false;
    action.onchange=changeAction;group.onchange=draw;changeAction();
   }
  };
  script.onerror=()=>{status.textContent='The review sheet could not load.'};
  frame.contentDocument.head.append(script);
 };
 window.addEventListener('storage',event=>{if(rig&&(event.key===storageKey||event.key===null)){readFlags();draw()}});
 frame.src=source('index.html?assetGrid=1');document.body.append(frame);
})();

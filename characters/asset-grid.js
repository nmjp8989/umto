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
 const jump=byId('body-jump'),animation=byId('animation');
 const time=byId('time'),play=byId('play'),clock=byId('clock'),grid=byId('grid'),status=byId('status');
 const previousBases={classic:'male',slim:'female',broad:'xlMale',rounded:'xlFemale',fullBelly:'xlMale',muscular:'male',short:'female',tall:'male',child:'girl',toddler:'baby'};
 const storageKey=gallery?'umto-profile-animation-flags':'umto-profile-grid-flags';
 const live=new Map(),pending=new Set();
 function forEachPreview(update){for(const pair of live.values())for(const preview of Object.values(pair))update(preview);}
 function angles(){
  const right=facing.value==='profileRight';
  return [['front','front','Front'],[right?'right':'left','three-quarter','¾'],[facing.value,'side','Side']];
 }
 function flagKey(body,part,key,angle){
  return [body,part,key,angle].join('/');
 }
 let flags=new Set();
 function readFlags(){
  try{
   const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
   // Carry existing review marks forward to the closest base.
   flags=new Set(saved.filter(key=>typeof key==='string').map(key=>{
    const parts=key.split('/');
    if(parts.length===4){
     const [body,part,asset,view]=parts;
     return flagKey(previousBases[body]||body,part,part==='bodyType'?(previousBases[asset]||asset):asset,view);
    }
    const [part,asset]=parts.slice(-2),body=part==='bodyType'?(previousBases[asset]||asset):'girl';
    return flagKey(body,part,part==='bodyType'?body:asset,parts[0]==='front'?'front':'side');
   }));
  }catch{}
 }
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
 function fitCard(card){
  const previews=Object.values(card);
  if(!previews.length)return;
  // Full-body panels use the same scale and ground line across all body shapes.
  if(crop.value==='full'){
   for(const preview of previews)preview.node.svg.setAttribute('viewBox','-348 -250 1950 2600');
   return;
  }
  const frames=previews.map(previewFrame);
  const height=Math.max(...frames.map(frame=>frame.height)),width=height*.75;
  for(const [i,{cx,y,height:naturalHeight}] of frames.entries()){
   previews[i].node.svg.setAttribute('viewBox',[cx-width/2,y-(height-naturalHeight)/2,width,height].join(' '));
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
  const {body,part,key}=element.dataset,actionId=gallery?key:action.value;
  const previews={};
  for(const [view,angle] of angles()){
   const art=element.querySelector('[data-preview="'+angle+'"]');
   if(angle!=='side'&&rig.isProfileOnly(actionId))continue;
   try{
    const preview=rig.build(person.value,part,key,actionId,view,body);
    art.replaceChildren(preview.node.svg);
    previews[angle]=preview;
   }catch(error){
    art.textContent='Preview unavailable';console.error({body,part,key,view},error);
   }
  }
  fitCard(previews);
  Object.values(previews).forEach(paint);
  live.set(element,previews);
  if(pending.size)buildFrame=requestAnimationFrame(loadNext);
 }
 function updateStatus(){
  const noun=gallery?'animation':'asset';
  const bodyCount=rig.bodyTypes.length;
  status.textContent=count+' '+noun+(count===1?' comparison':' comparisons')+' · '+bodyCount+' character bases · '+flags.size+' '+(flags.size===1?'view':'views')+' marked';
  if(!count&&filter.value==='flags')status.textContent+=' · No marks match the current filters.';
 }
 function updateMark(button){
  const marked=flags.has(button.dataset.flag);
  button.textContent=marked?'Marked':'Mark';
  button.setAttribute('aria-pressed',String(marked));
 }
 grid.addEventListener('click',event=>{
  const button=event.target.closest('button[data-flag]');
  if(!button)return;
  readFlags();
  const id=button.dataset.flag;
  if(flags.has(id))flags.delete(id);
  else flags.add(id);
  try{localStorage.setItem(storageKey,JSON.stringify([...flags]))}catch{}
  if(filter.value==='flags')draw();
  else{updateMark(button);updateStatus()}
 });
 function makeCard(body,bodyLabel,part,key,label,views){
  const element=document.createElement('article');
  Object.assign(element.dataset,{body,part,key});
  const title=document.createElement('h4');
  title.textContent=label;
  if(!gallery)title.title=key;
  element.append(title);
  const panels=document.createElement('div');
  panels.className='preview-pair';element.append(panels);
  for(const [view,angle,heading] of views){
   const panel=document.createElement('section'),header=document.createElement('div'),art=document.createElement('div');
   header.className='preview-header';art.className='art';art.dataset.preview=angle;
   header.append(heading);
   if(angle==='side'||!rig.isProfileOnly(gallery?key:action.value)){
    const button=document.createElement('button');
    const direction={front:'front',left:'left ¾',right:'right ¾',side:'side'};
    button.type='button';button.dataset.flag=flagKey(body,part,key,angle==='side'?angle:view);
    button.setAttribute('aria-label','Mark '+bodyLabel+' · '+label+' · '+direction[angle==='side'?angle:view]+' for repair');
    updateMark(button);header.append(button);
   }else{
    art.classList.add('unsupported');art.textContent='Side view only';
   }
   panel.append(header,art);panels.append(panel);
  }
  return element;
 }
 function draw(){
  cancelAnimationFrame(buildFrame);buildFrame=0;observer?.disconnect();pending.clear();live.clear();count=0;
  observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
    if(!target.isConnected)continue;
    if(isIntersecting){if(!live.has(target))pending.add(target)}
    else{
     pending.delete(target);live.delete(target);
     target.querySelectorAll('.art:not(.unsupported)').forEach(art=>art.replaceChildren());
    }
   }
   if(!buildFrame&&pending.size)buildFrame=requestAnimationFrame(loadNext);
  },{rootMargin:'48px'});
  const definitions=gallery?[{part:'animation',options:rig.animations}]:rig.groups;
  const views=angles(),sheet=document.createDocumentFragment();
  for(const [body,bodyLabel] of rig.bodyTypes){
   const section=document.createElement('section'),heading=document.createElement('h2');
   section.className='body-section';section.id='body-'+body;
   heading.textContent=bodyLabel;section.append(heading);
   for(const {part,label,options} of definitions){
    if(group?.value&&group.value!==part)continue;
    const cards=document.createElement('div');cards.className='cards';
    for(const [key,name] of options){
     if(part==='bodyType'&&key!==body)continue;
     if(animation?.value&&key!==animation.value)continue;
     if(filter.value==='flags'&&!views.some(([view,angle])=>flags.has(flagKey(body,part,key,angle==='side'?angle:view))))continue;
     const card=makeCard(body,bodyLabel,part,key,name,views);
     cards.append(card);observer.observe(card);count++;
    }
    if(!cards.childElementCount)continue;
    if(label){const category=document.createElement('h3');category.textContent=label;section.append(category)}
    section.append(cards);
   }
   if(section.childElementCount===1){
    const empty=document.createElement('p');empty.className='empty';empty.textContent='No matching cards.';section.append(empty);
   }
   sheet.append(section);
  }
  grid.replaceChildren(sheet);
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
   person.add(new Option('Base examples',''));
   for(const [id,name] of rig.people)person.add(new Option(name,id));
   person.value='';person.disabled=false;person.onchange=filter.onchange=facing.onchange=draw;
   crop.onchange=()=>{for(const pair of live.values())fitCard(pair)};
   for(const [key,label] of rig.bodyTypes){
    const link=document.createElement('a');link.href='#body-'+key;link.textContent=label;jump.append(link);
   }
   // Keep jump targets clear of the controls even when they wrap.
   const toolbar=byId('review-toolbar');
   new ResizeObserver(()=>document.documentElement.style.scrollPaddingTop=toolbar.offsetHeight+12+'px').observe(toolbar);
   if(gallery){
    for(const [id,name] of rig.animations)animation.add(new Option(name,id));
    animation.disabled=play.disabled=false;
    animation.onchange=draw;draw();syncPlay();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)run();
   }else{
    for(const [id,name] of new Map([...rig.actions,...rig.animations]))action.add(new Option(name,id));
    for(const s of rig.groups)group.add(new Option(s.label,s.part));
    action.value='stand';action.disabled=group.disabled=false;
    action.onchange=changeAction;group.onchange=draw;changeAction();
   }
   if(location.hash.startsWith('#body-'))byId(location.hash.slice(1))?.scrollIntoView();
  };
  script.onerror=()=>{status.textContent='The review sheet could not load.'};
  frame.contentDocument.head.append(script);
 };
 window.addEventListener('storage',event=>{if(rig&&(event.key===storageKey||event.key===null)){readFlags();draw()}});
 frame.src=source('index.html?assetGrid=1');document.body.append(frame);
})();

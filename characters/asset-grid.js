'use strict';
(()=>{
 // Keep the iframe and its adapter on the public grid's renderer revision.
 const revision=new URL(document.currentScript.src).searchParams.get('v');
 function source(path){
  const url=new URL(path,document.baseURI);
  if(revision)url.searchParams.set('v',revision);
  return url.href;
 }
 const byId=id=>document.getElementById(id);
 const action=byId('action'),person=byId('person'),group=byId('group'),crop=byId('crop'),filter=byId('filter');
 const time=byId('time'),play=byId('play'),clock=byId('clock'),grid=byId('grid'),status=byId('status');
 const live=new Map(),pending=new Set();
 let flags=new Set();
 try{flags=new Set(JSON.parse(localStorage.getItem('umto-profile-grid-flags')||'[]'))}catch{}
 let rig,playing=false,raf=0,start=0,lastPaint=0,buildFrame=0,observer,count=0;
 function stop(){playing=false;cancelAnimationFrame(raf);play.textContent='Play'}
 function bounds(card){
  const {node,floorDrop}=card,head=node.layers.face.getBBox();
  // Fit the actual crown, bun, brim and back of the head at the selected size.
  // Long strands extend into the torso. A face close-up stays anchored on the face.
  const boxes=[head,...['frontHair','hairBack','headwearFront','headwearBack'].map(id=>node.layers[id].getBBox()).filter(b=>b.width&&b.height)];
  const left=Math.min(...boxes.map(b=>b.x)),right=Math.max(...boxes.map(b=>b.x+b.width));
  const top=Math.min(...boxes.map(b=>b.y))+floorDrop;
  const face=crop.value==='face',margin=head.height*.1;
  const y=top-(face?margin:head.height*.25);
  const bottom=face?head.y+floorDrop+head.height*1.35:2350;
  const height=Math.max(bottom-y,(right-left+2*margin)/.75);
  const center=(left+right)/2,width=height*.75;
  node.svg.setAttribute('viewBox',[center-width/2,y,width,height].join(' '));
 }
 function paint(card){rig.paint(card,action.value,Number(time.value))}
 function paintAll(){clock.textContent=Number(time.value).toFixed(2)+' s';for(const card of live.values())paint(card)}
 function tick(now){
  if(!playing)return;
  if(now-lastPaint>=80){
   time.value=((now-start)/1000)%Number(time.max);paintAll();lastPaint=now;
  }
  raf=requestAnimationFrame(tick);
 }
 play.onclick=()=>{
  if(playing){stop();return}
  playing=true;play.textContent='Pause';start=performance.now()-Number(time.value)*1000;raf=requestAnimationFrame(tick);
 };
 time.oninput=()=>{stop();paintAll()};
 function loadNext(){
  buildFrame=0;
  const element=pending.values().next().value;
  if(!element)return;
  pending.delete(element);
  try{
   const card=rig.build(person.value,element.dataset.part,element.dataset.key,action.value);
   element.querySelector('.art').replaceChildren(card.node.svg);
   bounds(card);paint(card);live.set(element,card);
  }catch(error){
   element.querySelector('.art').textContent='Unable to draw this asset';console.error(element.dataset,error);
  }
  if(pending.size)buildFrame=requestAnimationFrame(loadNext);
 }
 function updateStatus(){status.textContent=count+' asset'+(count===1?'':'s')+' · '+flags.size+' marked for repair'}
 function makeCard(part,key,label){
  const element=document.createElement('article'),art=document.createElement('div'),foot=document.createElement('footer');
  art.className='art';Object.assign(element.dataset,{part,key});
  const title=document.createElement('strong'),name=document.createElement('small'),caption=document.createElement('div');
  title.textContent=label;name.textContent=key;caption.append(title,name);
  const button=document.createElement('button'),flagKey=part+'/'+key;
  function markText(){button.textContent=flags.has(flagKey)?'Marked':'Mark';button.setAttribute('aria-pressed',String(flags.has(flagKey)));button.setAttribute('aria-label','Mark '+label+' for repair')}
  markText();button.onclick=()=>{
   if(flags.has(flagKey))flags.delete(flagKey);else flags.add(flagKey);
   try{localStorage.setItem('umto-profile-grid-flags',JSON.stringify([...flags]))}catch{}
   if(filter.value==='flags'){draw();return}markText();updateStatus();
  };
  foot.append(caption,button);element.append(art,foot);return element;
 }
 function draw(){
  cancelAnimationFrame(buildFrame);buildFrame=0;observer?.disconnect();pending.clear();live.clear();grid.replaceChildren();count=0;
  observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    const el=e.target;
    if(!el.isConnected)continue;
    if(e.isIntersecting){if(!live.has(el))pending.add(el)}
    else{pending.delete(el);live.delete(el);el.querySelector('.art').replaceChildren()}
   }
   if(!buildFrame&&pending.size)buildFrame=requestAnimationFrame(loadNext);
  },{rootMargin:'48px'});
  for(const section of rig.groups){
   if(group.value&&group.value!==section.part)continue;
   const heading=document.createElement('h2'),cards=document.createElement('div');heading.textContent=section.label;cards.className='cards';
   for(const [key,label] of section.options){
    if(filter.value==='flags'&&!flags.has(section.part+'/'+key))continue;
    const el=makeCard(section.part,key,label);cards.append(el);observer.observe(el);count++;
   }
   if(cards.childElementCount)grid.append(heading,cards);
  }
  updateStatus();
 }
 function changeAction(){
  stop();time.value=0;time.max=action.value==='walk'?'1.2':'3.6';clock.textContent='0.00 s';
  play.disabled=time.disabled=action.value==='stand';draw();
 }
 const frame=document.createElement('iframe');frame.title='Studio renderer';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');
 frame.onload=()=>{
  const script=frame.contentDocument.createElement('script');script.src=source('characters/asset-grid-rig.js');
  script.onload=()=>{
   rig=frame.contentWindow.assetGridRig;
   if(!rig){status.textContent='The studio renderer could not start.';return}
   for(const [id,name] of rig.actions)action.add(new Option(name,id));
   for(const [id,name] of rig.people)person.add(new Option(name,id));
   for(const s of rig.groups)group.add(new Option(s.label,s.part));
   person.value='kid-meher';action.value='stand';
   action.disabled=person.disabled=group.disabled=false;
   action.onchange=changeAction;person.onchange=group.onchange=filter.onchange=draw;
   crop.onchange=()=>{for(const card of live.values())bounds(card)};
   changeAction();
  };
  script.onerror=()=>{status.textContent='The asset grid could not load.'};
  frame.contentDocument.head.append(script);
 };
 frame.src=source('index.html?assetGrid=1');document.body.append(frame);
})();

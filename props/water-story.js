/* Standalone, seekable interaction example. The editor's cast is untouched. */
(()=>{
 if(new URLSearchParams(location.search).has('missionBridge'))return;
 const rig=UmtoInteraction,dialog=document.createElement('dialog');
 const start=document.createElement('button');
 start.textContent='▶ Watch Ekam bring water';start.type='button';start.id='waterStory';
 start.style='padding:11px 16px;border-radius:12px;background:#203f44;color:white;border:0;font-weight:600';
 scenePanel.querySelector('.animation-subtitle').after(start);
 dialog.style='padding:0;background:#152b32;border:0;border-radius:16px;width:min(1060px,96vw);color:white;box-shadow:0 20px 80px #14273766';
 dialog.setAttribute('aria-label','A glass of water');
 dialog.innerHTML=`<header style="display:flex;align-items:center;justify-content:space-between;padding:12px 18px"><strong>A glass of water</strong><button data-close aria-label="Close">✕</button></header>
 <svg xmlns="${sceneNS}" viewBox="0 0 1280 720" style="display:block;width:100%;max-height:72vh;background:#f6e4bd" id="waterStage">
 <g data-camera>
 <image width="1280" height="720" href="backgrounds/anchor-sets/episode-pack/village/village-home-interior.webp"/>
 <g data-kitchen>
  <image width="1280" height="720" href="backgrounds/anchor-sets/episode-pack/village/village-kitchen.webp"/>
  <g stroke="#573323" stroke-width="4" stroke-linejoin="round">
   <path d="M283 439 H597 V617 H568 L557 491 H320 L312 617 H283Z" fill="#86452d"/>
   <rect x="262" y="429" width="343" height="35" rx="8" fill="#b8673f"/>
   <rect x="258" y="421" width="352" height="17" rx="7" fill="#e09a5b"/>
   <path d="M321 420 V340 H495 V420Z" fill="#563c38"/>
   <path d="M313 219 Q406 197 499 219 L491 349 Q405 367 322 349Z" fill="#b86939"/>
   <path d="M324 241 Q403 255 488 241 M329 329 Q405 344 483 329" fill="none" stroke="#f4b86d" stroke-width="9"/>
   <rect x="302" y="204" width="208" height="21" rx="10" fill="#925033"/>
   <path d="M382 203 Q407 164 432 203Z" fill="#c1834a"/>
   <path d="M493 296 H568 V323 H550 V312 H493Z" fill="#e4a538"/>
  </g>
  <path data-stream d="M559 324 Q554 365 559 410" fill="none" stroke="#9ce2ec" stroke-width="7" stroke-linecap="round"/>
 </g>
 <g data-cast></g><g data-glass>${UMTO_PROPS.glass.svg.replace(/^<svg[^>]*>|<\/svg>/g,'')}</g>
 </g>
 <g data-caption><rect x="200" y="640" width="880" height="60" rx="22" fill="#102932" opacity=".92"/>
 <text x="640" y="681" font-family="system-ui" font-weight="600" font-size="30" text-anchor="middle" fill="white"></text></g>
 </svg>
 <footer style="display:flex;align-items:center;padding:14px;gap:12px"><button data-play>Play</button><input style="min-width:0;flex:1" type="range" aria-label="Scene time" min="0" max="18" step=".01" value="0"><output>0 / 18 s</output></footer>`;
 document.body.append(dialog);
 const get=q=>dialog.querySelector(q),stage=get('#waterStage'),camera=get('[data-camera]'),glass=get('[data-glass]');
 const play=get('[data-play]'),seek=get('input'),caption=get('[data-caption]');
 const phase=rig.phase;
 let cast,time=0,request=0,epoch;
 function character(id,view,index){
  const actor=newSceneActor(id,index);actor.view=view;actor.action='idle';
  Object.assign(actor.appearance,{visualStyle:'premiumPop',armPose:'rest',handProp:'none'});
  const node=createSceneActor(actor,7700+index);
  node.svg.setAttribute('width',1514*.26);node.svg.setAttribute('height',2480*.26);
  node.svg.setAttribute('y',616-2420*.26);
  get('[data-cast]').append(node.svg);
  return {actor,node,rest:node.layers.torso.innerHTML};
 }
 function pose(person,x,action,t){
  const {node,actor}=person;
  node.svg.style.display='';node.svg.setAttribute('x',x-757*.26);
  sceneWithState(actor,()=>{
   if(person.last==='walk'&&action!=='walk')node.layers.torso.innerHTML=person.rest;
   person.last=action;
   const p=reactionPose(action==='speak'?'idle':action,t);
   if(action==='speak')Object.assign(p,UmtoMotion.speechPose(['MBP','EE','A','L','O','A','U','closed'],t,7));
   if(action==='walk')poseWalking(t,node.scope);
   else setBodyArmPose(restingBodyPose(),{},node.scope);
   paintCharacterFrame(node,p,p.body);
   for(const el of node.svg.querySelectorAll('[data-hand-action]'))remapSceneRefs(el,node.prefix);
  });
 }
 function draw(t){
  time=Math.max(0,Math.min(t,18));t=time;
  const [boy,away,bibi]=cast;
  bibi.node.svg.querySelector('[data-sleeve]')?.remove();
  const sleeve=bibi.node.layers.torso.querySelector('[data-rig-arm="1"]');
  sleeve.parentNode.style.visibility='';
  const kitchen=t>=5&&t<10,returning=t>=10;
  const zoom=kitchen?1.42+.07*phase(t,5,10):returning?1+phase(t,10,14)*.32:1.16-.16*phase(t,2,4);
  const cx=kitchen?550:640;
  camera.setAttribute('transform',`translate(640 360) scale(${zoom}) translate(${-cx} -360)`);
  get('[data-kitchen]').style.display=kitchen?'':'none';
  for(const {node} of cast)node.svg.style.display='none';
  if(!kitchen)pose(bibi,708,t<2||t>16.3?'speak':t>15.7?'smile':'idle',t>15.7?t-15.7:t);
  if(t<3.2)pose(boy,483,t>2?'speak':'idle',t);
  else if(t<5)pose(away,483-280*(t-3.2),'walk',t-3.2);
  else if(kitchen)pose(away,615+220*(1-phase(t,5,6.55)),t<6.55?'walk':'idle',t-5);
  else pose(boy,245+317*phase(t,10,12.7),t<12.7?'walk':'smile',t-10);
  const say=t<2?'Bibi Ji: Ekam, could you bring me some water?':t<3.2?'Ekam: Ji, Bibi Ji!':
   t>=12.65&&t<14.2?'Ekam: Here you go, Bibi Ji.':t>=16.3?'Bibi Ji: Thank you, puttar!':'';
  caption.style.display=say?'':'none';caption.querySelector('text').textContent=say;
  glass.style.display=t<5?'none':'';
  get('[data-stream]').style.display=t>=7.2&&t<8.7?'':'none';
  if(t>=5){
   const kid=kitchen?away:boy;
   const joint=rig.shoulder(camera,kid.node,1);
   const carry={x:joint.x+(kitchen?-47:47),y:joint.y+32};
   const hand=(who,target,amount,hold)=>{
    if(amount<=0)return;
    const origin=rig.hand(camera,who.node,1);
    sceneWithState(who.actor,()=>rig.reach(camera,who.node,1,rig.move(origin,target,amount),1,hold));
   };
   let point,tilt=0;
   if(kitchen){
    point=rig.move({x:559,y:421},carry,phase(t,8.8,9.7),12);
    hand(kid,{x:point.x+8,y:point.y-13},phase(t,6.55,7.12),t>7);
   }else{
    const end={x:658,y:362},meeting={x:624,y:389};
    const exchange=rig.transfer(carry,end,meeting,Math.max(0,Math.min(1,(t-12.7)/1.6)));
    const sip=phase(t,14.4,15.1)-phase(t,15.83,16.45);
    const mouth=bibi.node.layers.mouthGroup.getBoundingClientRect();
    const lip=new DOMPoint(mouth.left+mouth.width/2,mouth.top+mouth.height/2).matrixTransform(camera.getScreenCTM().inverse());
    tilt=32*sip;
    const radians=tilt*Math.PI/180;
    point=rig.move(exchange.point,{x:lip.x-34*Math.sin(radians)-9,y:lip.y+34*Math.cos(radians)},sip);
    const give=exchange.owner==='giver';
    const childTarget=give?point:meeting,adultTarget=give?meeting:point;
    hand(kid,{x:childTarget.x-10,y:childTarget.y-13},exchange.giver,give);
    hand(bibi,{x:adultTarget.x+10,y:adultTarget.y-13},exchange.receiver,!give);
    // Bring the near sleeve over the draped scarf without duplicating the rig.
    if(exchange.receiver>0){
     const use=document.createElementNS(sceneNS,'use');
     sleeve.id=bibi.node.prefix+'sleeve';
     sleeve.parentNode.style.visibility='hidden';
     use.dataset.sleeve='';
     use.setAttribute('href','#'+sleeve.id);
     const m=bibi.node.svg.getScreenCTM().inverse().multiply(sleeve.parentNode.getScreenCTM());
     use.setAttribute('transform',`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
     bibi.node.svg.append(use);
    }
   }
   glass.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${tilt})`);
   rig.fill(glass,phase(t,7.2,8.7)-.56*phase(t,15.1,15.83));
  }
  seek.value=t;get('output').textContent=t.toFixed(1)+' / 18 s';
 }
 function pause(){cancelAnimationFrame(request);request=0;play.textContent=time===18?'Replay':'Play'}
 function tick(now){
  draw((now-epoch)/1000);
  if(time>=18)pause();else request=requestAnimationFrame(tick);
 }
 function run(){
  epoch=performance.now()-(time===18?0:time*1000);play.textContent='Pause';request=requestAnimationFrame(tick);
 }
 play.onclick=()=>request?pause():run();
 seek.oninput=()=>{pause();draw(+seek.value)};
 start.onclick=()=>{
  pauseScene();dialog.showModal();
  cast??=[character('sikh-boy','profileRight',0),character('sikh-boy','profileLeft',1),character('sikh-family-elder','profileLeft',2)];
  draw(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)run();
 };
 get('[data-close]').onclick=()=>dialog.close();dialog.onclose=pause;
 if(new URLSearchParams(location.search).get('story')==='water')start.click();
})();

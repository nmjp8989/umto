'use strict';

const chaseHud=$('#chase-hud'), jumpHint=$('#jump-hint'), jumpButton=$('#jump');
const chaseScore=$('#chase-score'), chaseStatus=$('#chase-status');
const chaseMotion=matchMedia('(prefers-reduced-motion: reduce)');


let jumpActive=null;
jumpButton.addEventListener('click',()=>jumpActive?.());
$('#wrap').addEventListener('pointerdown',event=>{if(!event.target.closest('button'))jumpActive?.()});
window.addEventListener('keydown',event=>{
 if(!jumpActive || !['Space','ArrowUp'].includes(event.code) ||
    (event.target instanceof HTMLElement && event.target.closest('button') && event.target!==jumpButton))return;
 event.preventDefault();
 if(!event.repeat)jumpActive();
});

async function obstacleRound(key,intro){
 const level=chaseLevels[key];
 scene(key==='market'?'bazaar':key);
 for(const [id,x,y,h] of [['pinku',playerX,feetY,294],['tuni',tuniX,feetY+7,252]]){
  mkActor(id,'right',x,y,h);
 }
 const thief=mkThief(chaseBicycleX,feetY-3,chaseBicycleScale);
 loadRack(thief);
 snapCam(1,270,590);
 await fade(0);
 if(intro)await narrate(intro,{auto:true});
 return runObstacleLevel(level,thief);
}

function makeSweetSprite(){
 const g=new PIXI.Graphics();
 g.lineStyle(2.2,0x3a1d12).beginFill(0xfff9ea).drawCircle(0,0,11).endFill();
 g.lineStyle(0).beginFill(0xffffff,0.9).drawCircle(-3,-4,3).endFill();
 return g;
}

function runObstacleLevel(level,thief){
 const tuniGap=tuniDelayFor(level.speed);
 const totalDistance=level.hurdles.at(-1)[1]-playerX+165;
 const hurdles=level.hurdles.map(([kind,distance])=>{
  const art=hurdleArt[kind],node=sprite("hurdle-"+kind,props,distance,feetY);
  node.width=art.width;node.height=art.height;
  props.setChildIndex(node,0);
  return {kind,art,node,distance,outcome:null,attempt:null};
 });
 const sweets=(level.sweets||[]).map(([distance,lift],i)=>{
  const node=makeSweetSprite();
  node.position.set(distance,feetY-20-lift);
  props.addChild(node);
  return {node,distance,lift,phase:i*0.9,taken:false};
 });
 const puffs=[];
 function spawnPuff(x,y,count=4,vxBase=-90){
  if(chaseMotion.matches)return;
  for(let i=0;i<count;i++){
   const dot=new PIXI.Graphics().beginFill(0xe8d5b5,0.65).drawCircle(0,0,4+Math.random()*3).endFill();
   dot.position.set(x+(Math.random()-0.5)*14,y-2-Math.random()*6);
   props.addChild(dot);
   puffs.push({node:dot,vx:vxBase-Math.random()*65,vy:-22-Math.random()*34,life:0,max:0.42+Math.random()*0.16});
  }
 }

 const roundBadge=$('#chase-round'),sweetsDisplay=$('#chase-sweets'),progressFill=$('#chase-progress-fill');
 chaseHud.hidden=false;
 jumpButton.hidden=false;
 const shadows={};
 for(const id of ['pinku','tuni']){
  const shadow=new PIXI.Graphics().beginFill(0x3d2718,.22).drawEllipse(0,0,id==='pinku'?43:35,5).endFill();
  cast.addChildAt(shadow,0);shadow.position.set(actors[id].x,actors[id].y);shadow.visible=false;shadows[id]=shadow;
 }
 jumpHint.hidden=true;jumpHint.style.opacity='1';
 roundBadge.textContent=level.english;
 jumpButton.focus({preventScroll:true});
 let time=0, lastTime=null, jumpStarted=-Infinity, cleared=0;
 let hearts=3,blocked=null,cleanStreak=0,gain=0,bikeGain=0,glanceUntil=0;
 let quiet=false,dogLanding=-Infinity,jumpBufferUntil=-Infinity,sweetsPicked=0;
 const previousLift={pinku:0,tuni:0};
 const panel=$('#retry-panel'),action=$('#retry-action'),heartDisplay=$('#chase-hearts');
 const updateHud=()=>{
  heartDisplay.textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);
  heartDisplay.setAttribute('aria-label',hearts+' hearts left');
  sweetsDisplay.textContent='🍥 '+sweetsPicked;
  chaseScore.textContent=cleared+' / '+hurdles.length;
 };
 chaseStatus.textContent='';
 updateHud();
 dhol(true);
 const triggerJump=()=>{
  jumpBufferUntil=-Infinity;
  jumpStarted=time;
  const next=hurdles.find(item=>!item.outcome);
  if(next)next.attempt=time;
  chaseHud.dataset.jumping='true';
  if(!quiet)SFX.whoosh();
  spawnPuff(playerX,feetY,5,-110);
 };
 jumpActive=()=>{
  if(blocked)return;
  if(time-jumpStarted<jumpSeconds)jumpBufferUntil=time+.15;
  else triggerJump();
 };
 return new Promise(resolve=>{
  const resetClock=()=>{lastTime=null};
  document.addEventListener("visibilitychange",resetClock);
  const finish=()=>{
   document.removeEventListener("visibilitychange",resetClock);
   Object.values(shadows).forEach(removeObject);
   hurdles.forEach(item=>removeObject(item.node));
   sweets.forEach(item=>removeObject(item.node));
   puffs.forEach(item=>removeObject(item.node));
   action.onclick=null;panel.hidden=true;
   jumpActive=null;
   jumpButton.hidden=true;
   jumpHint.hidden=true;
   dhol(false);
   delete chaseHud.dataset.jumping;
   chaseHud.hidden=true;
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    actor.y=feetY+(id==='tuni'?7:0);
    place(actor);setF(actor,'happy');
   }
   chaseStatus.textContent='ਦੌੜ ਪੂਰੀ · Run complete';
   SFX.sparkle();
   resolve(cleared);
  };
  function advance(step){
   time+=step;
   if(time-jumpStarted>=jumpSeconds&&time<=jumpBufferUntil)triggerJump();
   const distance=time*level.speed;
   for(const item of hurdles){
    if(item.outcome)continue;
    const outcome=chaseCollision(item.art,item.distance-distance,time,jumpStarted,tuniGap);
    if(outcome==='hit'){
     blocked=item;
     hearts--;cleanStreak=0;item.missed=true;
     jumpStarted=-Infinity;jumpBufferUntil=-Infinity;
     delete chaseHud.dataset.jumping;
     SFX.thud();dhol(false);updateHud();
     jumpButton.hidden=true;jumpHint.hidden=true;
     const ideal=(item.distance-playerX)/level.speed-jumpSeconds*.5;
     const tip=item.attempt===null?'Tap just before the '+item.art.label.toLowerCase()+'.':
      item.attempt<ideal?'Jump a little later.':'Jump a little earlier.';
     $('#retry-title').textContent=hearts?tip:'Out of hearts';
     action.textContent=hearts?'Try that jump again':'Try again';
     chaseStatus.textContent=hearts?'Stopped at the obstacle':'Out of hearts';
     panel.hidden=false;action.focus({preventScroll:true});
     return;
    }else if(outcome==='clear'){
     item.outcome='clear';
     cleared++;
     if(!item.missed)cleanStreak++;
     if(cleanStreak>=2 || (level===chaseLevels.canal&&cleared===hurdles.length)){
      gain=Math.min(55,gain+(cleared===hurdles.length?32:23));
      glanceUntil=time+.7;cleanStreak=0;
     }
     if(item.kind==='dog')dogLanding=jumpStarted+tuniGap+jumpSeconds;

     chaseStatus.textContent='ਸ਼ਾਬਾਸ਼ · Obstacle cleared';
     if(!quiet)SFX.pop();updateHud();
    }
   }
   const playerLift=chaseJumpLift(time,jumpStarted,0);
   for(const sweet of sweets){
    if(sweet.taken)continue;
    const screenX=sweet.distance-distance;
    if(Math.abs(screenX-playerX)<34 && Math.abs(playerLift-sweet.lift)<48){
     sweet.taken=true;
     sweetsPicked++;
     glanceUntil=Math.max(glanceUntil,time+.7);
     if(!quiet)SFX.coin();
     spawnPuff(playerX,feetY-20-sweet.lift,5,-55);
     sweet.node.visible=false;
     updateHud();
    }
   }
  }
  function tick(now){
   const elapsed=lastTime===null || document.hidden?0:Math.min(.15,(now-lastTime)/1000);
   lastTime=now;
   // Test collisions in small steps even if the renderer misses a frame.
   for(let remaining=elapsed;remaining>0 && !blocked && time*level.speed<totalDistance;){
    const step=Math.min(remaining,1/60);
    advance(step);
    remaining-=step;
   }
   const distance=time*level.speed;
   if(time-jumpStarted>=jumpSeconds+tuniGap)delete chaseHud.dataset.jumping;
   bikeGain+=(gain-bikeGain)*(1-Math.exp(-elapsed*6));
   const bikeX=chaseBicycleX-bikeGain+(chaseMotion.matches?0:4*Math.sin(time*3));
   scrollTo(distance);
   progressFill.style.transform=`scaleX(${Math.min(1,distance/totalDistance)})`;
   const nearDog=hurdles.some(item=>item.kind==='dog'&&item.distance-distance<playerX+145&&item.distance-distance>-40);
   if(nearDog!==quiet&&!blocked){quiet=nearDog;dhol(!nearDog)}
   for(const item of hurdles){
    const x=item.distance-distance;
    item.node.position.set(x,feetY);
    if(item.kind==='dog'){
     const twitch=!chaseMotion.matches&&item.outcome==='clear'&&
      ((x>tuniX-item.art.halfWidth-32)||(time>=dogLanding&&time<dogLanding+.16));
     item.node.texture=frames.get(twitch?'hurdle-dog-alert':'hurdle-dog');
    }
   }
   for(const sweet of sweets){
    if(sweet.taken||sweet.node.destroyed)continue;
    const bob=chaseMotion.matches?0:4*Math.sin(time*4.5+sweet.phase);
    sweet.node.position.set(sweet.distance-distance,feetY-20-sweet.lift+bob);
   }
   if(!chaseMotion.matches && Math.random()<elapsed*11){
    spawnPuff(bikeX-62,feetY-3,1,-135);
   }
   for(let i=puffs.length-1;i>=0;i--){
    const p=puffs[i];
    p.life+=elapsed;
    if(p.life>=p.max){
     if(!p.node.destroyed)removeObject(p.node);
     puffs.splice(i,1);continue;
    }
    p.node.x+=p.vx*elapsed;p.node.y+=p.vy*elapsed;
    p.node.alpha=Math.max(0,1-p.life/p.max)*0.65;
    p.node.scale.set(1+p.life*1.4);
   }
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    const lift=chaseJumpLift(time,jumpStarted,id==='tuni'?tuniGap:0);
    actor.y=feetY+(id==='tuni'?7:0)-lift;
    place(actor);
    const phase=(time-jumpStarted-(id==='tuni'?tuniGap:0))/jumpSeconds;
    if(previousLift[id]>0&&lift===0&&!blocked)spawnPuff(actor.x,feetY,4,-75);
    if(previousLift[id]===0&&lift>0&&id==='tuni')spawnPuff(actor.x,feetY+7,4,-95);
    previousLift[id]=lift;
    const jumping=phase>=0&&phase<1.14;
    shadows[id].visible=jumping;shadows[id].scale.x=1-.38*lift/153;shadows[id].alpha=1-.48*lift/153;
    const pose=phase<.18?'launch':phase<.63?'tuck':phase<1?'reach':'land';
    setF(actor,blocked?'alarm':jumping?pose:WALK[Math.floor(time*13)%WALK.length]);
   }
   thief.place(bikeX,distance,!chaseMotion.matches&&(time<glanceUntil||glanceWhileRiding(time)));
   if(level===chaseLevels.market&&!blocked){
    const lead=(hurdles[0].distance-playerX-distance)/level.speed;
    if(lead<=.81 && lead>.30 && hurdles[0].attempt===null){
     jumpHint.hidden=false;jumpHint.style.opacity='1';
    }else if(!jumpHint.hidden)jumpHint.style.opacity='0';
   }
   if(blocked)return;
   if(distance>=totalDistance){finish();return}
   requestAnimationFrame(tick);
  }
  action.onclick=()=>{
   if(!blocked)return;
   const checkpoint=blocked.distance;
   const restart=hearts===0;
   if(restart){
    hearts=3;cleared=0;sweetsPicked=0;cleanStreak=0;gain=0;bikeGain=0;
    for(const sweet of sweets){sweet.taken=false;sweet.node.visible=true}
    for(const item of hurdles){item.outcome=null;item.attempt=null;item.missed=false}
   }
   // Replay the approach so the player can use the timing feedback.
   time=restart?0:(checkpoint-playerX)/level.speed-1.30;
   puffs.forEach(p=>removeObject(p.node));puffs.length=0;
   previousLift.pinku=0;previousLift.tuni=0;
   blocked.attempt=null;quiet=false;dogLanding=-Infinity;glanceUntil=0;
   blocked=null;lastTime=null;jumpStarted=-Infinity;jumpBufferUntil=-Infinity;
   panel.hidden=true;jumpButton.hidden=false;updateHud();dhol(true);
   jumpButton.focus({preventScroll:true});

   requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
 });
}

'use strict';

const jumpHint=$('#jump-hint');
const chaseStatus=$('#chase-status');
const chaseMotion=matchMedia('(prefers-reduced-motion: reduce)');


let jumpActive=null;
$('#wrap').addEventListener('pointerdown',event=>{if(!event.target.closest('button'))jumpActive?.()});
window.addEventListener('keydown',event=>{
 if(!jumpActive || !['Space','ArrowUp'].includes(event.code) ||
    (event.target instanceof HTMLElement && event.target.closest('button')))return;
 event.preventDefault();
 if(!event.repeat)jumpActive();
});

async function obstacleRound(key){
 const level=chaseLevels[key];
 scene(key==='market'?'bazaar':key);
 for(const [id,x,y,h] of [['pinku',playerX,feetY,294],['tuni',tuniX,feetY+7,252]]){
  mkActor(id,'right',x,y,h);
 }
 const {clientWidth,clientHeight}=$('#wrap');
 const rightEdge=270+Math.min(270,480*clientWidth/clientHeight);
 const leadX=Math.min(chaseBicycleX,rightEdge-125);
 const thief=mkThief(leadX,feetY-3);
 loadRack(thief);
 snapCam(1,270,590);
 await fade(0);
 return runObstacleLevel(level,thief,leadX);
}

function makeSweetSprite(){
 const g=new PIXI.Graphics();
 g.lineStyle(2.2,0x3a1d12).beginFill(0xfff9ea).drawCircle(0,0,11).endFill();
 g.lineStyle(0).beginFill(0xffffff,0.9).drawCircle(-3,-4,3).endFill();
 return g;
}

function runObstacleLevel(level,thief,leadX){
 const canalFinale=level===chaseLevels.canal;
 const tuniGap=tuniDelayFor(level.speed);
 const totalDistance=level.hurdles.at(-1)[1]-playerX+165;
 const hurdles=level.hurdles.map(([kind,distance])=>{
  const art=hurdleArt[kind],node=sprite("hurdle-"+kind,props,distance,feetY);
  node.width=art.width;node.height=art.height;
  props.setChildIndex(node,0);
  return {kind,art,node,distance,outcome:null};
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

 const shadows={};
 for(const id of ['pinku','tuni']){
  const shadow=new PIXI.Graphics().beginFill(0x3d2718,.22).drawEllipse(0,0,id==='pinku'?43:35,5).endFill();
  cast.addChildAt(shadow,0);shadow.position.set(actors[id].x,actors[id].y);shadow.visible=false;shadows[id]=shadow;
 }
 jumpHint.hidden=true;
 let time=0, lastTime=null, jumpStarted=-Infinity, cleared=0;
 let hearts=3,blocked=null,cleanStreak=0,gain=0,bikeGain=0,glanceUntil=0;
 let quiet=false,dogLanding=-Infinity,jumpBufferUntil=-Infinity;
 const previousLift={pinku:0,tuni:0};
 let highJump=false;
 const jumpDuration=()=>highJump?cartJumpSeconds:jumpSeconds;
 chaseStatus.textContent='';
 const triggerJump=()=>{
  jumpBufferUntil=-Infinity;
  jumpStarted=time;
  const next=hurdles.find(item=>!item.outcome);
  highJump=Boolean(next?.art.highJump);
  if(!quiet)SFX.whoosh();
  spawnPuff(playerX,feetY,5,-110);
 };
 jumpActive=()=>{
  if(blocked||(canalFinale&&cleared===hurdles.length))return;
  if(time-jumpStarted<jumpDuration())jumpBufferUntil=time+.15;
  else triggerJump();
 };
 return new Promise(resolve=>{
  const resetClock=()=>{lastTime=null};
  document.addEventListener("visibilitychange",resetClock);
  const finish=async()=>{
   document.removeEventListener("visibilitychange",resetClock);
   Object.values(shadows).forEach(removeObject);
   hurdles.forEach(item=>removeObject(item.node));
   sweets.forEach(item=>removeObject(item.node));
   puffs.forEach(item=>removeObject(item.node));
   jumpActive=null;
   jumpHint.hidden=true;
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    actor.y=feetY+(id==='tuni'?7:0);
    place(actor);setF(actor,'happy');
   }
   chaseStatus.textContent='ਦੌੜ ਪੂਰੀ · Run complete';
   if(canalFinale){
    resolve(await brakeAtCanal(thief,time*level.speed));
   }else{
    SFX.sparkle();
    resolve(cleared);
   }
  };
  function advance(step){
   time+=step;
   if(time-jumpStarted>=jumpDuration()&&time<=jumpBufferUntil)triggerJump();
   const distance=time*level.speed;
   for(const item of hurdles){
    if(item.outcome)continue;
    const outcome=chaseCollision(item.art,item.distance-distance,time,jumpStarted,tuniGap,highJump);
    if(outcome==='hit'){
     blocked=item;
     hearts--;cleanStreak=0;item.missed=true;
     jumpStarted=-Infinity;jumpBufferUntil=-Infinity;
     SFX.thud();
     chaseStatus.textContent=hearts?'Tap to jump':'Out of hearts. Restarting round.';
     jumpHint.hidden=false;
     setTimeout(restartApproach,1500);
     return;
    }else if(outcome==='clear'){
     item.outcome='clear';
     cleared++;
     if(!item.missed)cleanStreak++;
     if(canalFinale&&cleared===hurdles.length)jumpBufferUntil=-Infinity;
     if(cleanStreak>=2){
      gain=canalFinale?Math.min(72,gain+26):Math.min(18,gain+6);
      glanceUntil=time+.7;cleanStreak=0;
     }
     if(item.kind==='dog')dogLanding=jumpStarted+tuniGap+jumpSeconds;

     chaseStatus.textContent='ਸ਼ਾਬਾਸ਼ · Obstacle cleared';
     if(!quiet)SFX.pop();
    }
   }
   const playerLift=chaseJumpLift(time,jumpStarted,0,highJump);
   for(const sweet of sweets){
    if(sweet.taken)continue;
    const screenX=sweet.distance-distance;
    if(Math.abs(screenX-playerX)<34 && Math.abs(playerLift-sweet.lift)<48){
     sweet.taken=true;
     glanceUntil=Math.max(glanceUntil,time+.7);
     if(!quiet)SFX.coin();
     spawnPuff(playerX,feetY-20-sweet.lift,5,-55);
     sweet.node.visible=false;
    }
   }
  }
  function waitingForLanding(){
   return canalFinale&&cleared===hurdles.length&&time<jumpStarted+tuniGap+jumpDuration();
  }
  function tick(now){
   const elapsed=lastTime===null || document.hidden?0:Math.min(.15,(now-lastTime)/1000);
   lastTime=now;
   // Test collisions in small steps even if the renderer misses a frame.
   for(let remaining=elapsed;remaining>0 && !blocked && (time*level.speed<totalDistance||waitingForLanding());){
    const step=Math.min(remaining,1/60);
    advance(step);
    remaining-=step;
   }
   const distance=time*level.speed;
   bikeGain+=(gain-bikeGain)*(1-Math.exp(-elapsed*6));
   const bikeX=leadX-bikeGain+(chaseMotion.matches?0:4*Math.sin(time*3));
   scrollTo(distance);
   const nearDog=hurdles.some(item=>item.kind==='dog'&&item.distance-distance<playerX+145&&item.distance-distance>-40);
   quiet=nearDog;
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
    const lift=chaseJumpLift(time,jumpStarted,id==='tuni'?tuniGap:0,highJump);
    actor.y=feetY+(id==='tuni'?7:0)-lift;
    place(actor);
    const phase=(time-jumpStarted-(id==='tuni'?tuniGap:0))/jumpDuration();
    if(previousLift[id]>0&&lift===0&&!blocked)spawnPuff(actor.x,feetY,4,-75);
    if(previousLift[id]===0&&lift>0&&id==='tuni')spawnPuff(actor.x,feetY+7,4,-95);
    previousLift[id]=lift;
    const jumping=phase>=0&&phase<1.14;
    shadows[id].visible=jumping;shadows[id].scale.x=1-.38*lift/(highJump?cartJumpHeight:jumpHeight);shadows[id].alpha=1-.48*lift/(highJump?cartJumpHeight:jumpHeight);
    const pose=phase<.18?'launch':phase<.63?'tuck':phase<1?'reach':'land';
    setF(actor,blocked?'alarm':jumping?pose:WALK[Math.floor(time*13)%WALK.length]);
   }
   thief.place(bikeX,distance,!chaseMotion.matches&&(time<glanceUntil||glanceWhileRiding(time)));
   if(blocked)return;
   if(distance>=totalDistance&&!waitingForLanding()){finish();return}
   requestAnimationFrame(tick);
  }
  function restartApproach(){
   if(!blocked)return;
   const checkpoint=blocked.distance;
   const restart=hearts===0;
   if(restart){
    hearts=3;cleared=0;cleanStreak=0;gain=0;bikeGain=0;
    for(const sweet of sweets){sweet.taken=false;sweet.node.visible=true}
    for(const item of hurdles){item.outcome=null;item.missed=false}
   }
   // Replay the approach so the player can use the timing feedback.
   time=restart?0:Math.max(0,(checkpoint-playerX)/level.speed-1.30);
   puffs.forEach(p=>removeObject(p.node));puffs.length=0;
   previousLift.pinku=0;previousLift.tuni=0;
   highJump=false;quiet=false;dogLanding=-Infinity;glanceUntil=0;
   blocked=null;lastTime=null;jumpStarted=-Infinity;jumpBufferUntil=-Infinity;
   jumpHint.hidden=true;

   requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
 });
}

// Wide tracking holds through both landings. The stopped pose supplies the match cut at the bank.
async function brakeAtCanal(thief,distance){
 const fromX=thief.x;
 const stopX=Math.min(fromX,323);
 cast.addChildAt(thief.g,0);
 const stops=[
  {actor:actors.pinku,x:Math.max(playerX,Math.min(stopX-108,224))},
  {actor:actors.tuni,x:Math.max(tuniX,Math.min(stopX-173,146))}
 ].map(stop=>({...stop,startX:stop.actor.x}));
 tone(310,.34,'triangle',.075,0,125);
 tone(155,.46,'sawtooth',.035,0,47);
 tone(142,.19,'sine',.11,.98,52);
 await tween(progress=>{
  const eased=1-(1-progress)**2;
  const roll=165*eased;
  const bikeX=fromX+(stopX-fromX)*eased;
  scrollTo(distance+roll);
  thief.place(bikeX,distance+roll+bikeX-fromX,!chaseMotion.matches);
  if(progress>=.91)thief.plantFoot();
  for(const {actor,x,startX} of stops){
   actor.x=startX+(x-startX)*eased;
   place(actor);
   setF(actor,progress>=.9?'idle':WALK[Math.floor(roll/13)%WALK.length]);
  }
 },1.25);
 await sleep(260);
 return {
  bicycle:{x:thief.x,y:thief.y},
  children:stops.map(({actor})=>({id:actor.id,x:actor.x,y:actor.y,h:actor.h}))
 };
}

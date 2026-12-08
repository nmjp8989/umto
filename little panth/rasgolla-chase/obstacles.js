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
 const shadows={};
 for(const [id,x,baseY,rx] of [['pinku',playerX,feetY+3,26],['tuni',tuniX,feetY+9,21]]){
  const sh=new PIXI.Graphics().beginFill(0x2c1b10,0.22).drawEllipse(0,0,rx,7).endFill();
  sh.position.set(x,baseY);
  props.addChild(sh);
  shadows[id]=sh;
 }
 const hurdles=level.hurdles.map(([kind,distance])=>{
  const art=hurdleArt[kind],node=sprite("hurdle-"+kind,props,distance,feetY);
  node.width=art.width;node.height=art.height;
  props.setChildIndex(node,0);
  return {art,node,distance,outcome:null};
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
 jumpHint.hidden=false;jumpHint.style.opacity='1';
 jumpButton.focus({preventScroll:true});
 if(roundBadge)roundBadge.textContent=level.english;
 let time=0, lastTime=null, jumpStarted=-Infinity, jumpBufferUntil=-Infinity;
 let cleared=0, sweetsPicked=0, glanceBoostUntil=-Infinity;
 let hearts=3,blocked=null;
 let prevLift={pinku:0,tuni:0};
 const panel=$('#retry-panel'),action=$('#retry-action'),heartDisplay=$('#chase-hearts');
 const updateHud=(distance=0)=>{
  heartDisplay.textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);
  heartDisplay.setAttribute('aria-label',hearts+' hearts left');
  chaseScore.textContent=cleared+' / '+hurdles.length;
  if(sweetsDisplay)sweetsDisplay.textContent='🍥 '+sweetsPicked;
  if(progressFill)progressFill.style.width=Math.max(4,Math.min(100,(distance/totalDistance)*100))+'%';
 };
 chaseStatus.textContent='';
 updateHud(0);
 dhol(true);
 const triggerJump=()=>{
  jumpStarted=time;
  jumpBufferUntil=-Infinity;
  chaseHud.dataset.jumping='true';
  jumpHint.style.opacity='0';
  SFX.whoosh();
  spawnPuff(playerX,feetY,5,-110);
 };
 jumpActive=()=>{
  if(blocked)return;
  if(time-jumpStarted<jumpSeconds){
   jumpBufferUntil=time+0.15;
   return;
  }
  triggerJump();
 };
 return new Promise(resolve=>{
  const resetClock=()=>{lastTime=null};
  document.addEventListener("visibilitychange",resetClock);
  const finish=()=>{
   document.removeEventListener("visibilitychange",resetClock);
   hurdles.forEach(item=>removeObject(item.node));
   sweets.forEach(item=>{if(!item.node.destroyed)removeObject(item.node)});
   puffs.forEach(p=>{if(!p.node.destroyed)removeObject(p.node)});
   Object.values(shadows).forEach(sh=>{if(!sh.destroyed)removeObject(sh)});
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
    actor.g.scale.set(1,1);
    place(actor);setF(actor,'happy');
   }
   chaseStatus.textContent='ਦੌੜ ਪੂਰੀ · Run complete';
   SFX.sparkle();
   resolve(cleared);
  };
  function advance(step){
   time+=step;
   if(time-jumpStarted>=jumpSeconds && time<=jumpBufferUntil){
    triggerJump();
   }
   const distance=time*level.speed;
   for(const item of hurdles){
    if(item.outcome)continue;
    const outcome=chaseCollision(item.art,item.distance-distance,time,jumpStarted,tuniGap);
    if(outcome==='hit'){
     blocked=item;
     hearts--;
     jumpStarted=-Infinity;
     jumpBufferUntil=-Infinity;
     delete chaseHud.dataset.jumping;
     SFX.thud();dhol(false);updateHud(distance);
     jumpButton.hidden=true;jumpHint.hidden=true;
     $('#retry-title').textContent=hearts?'Jump just before the '+item.art.label.toLowerCase()+'.':'Out of hearts';
     action.textContent=hearts?'Jump again':'Try again';
     chaseStatus.textContent=hearts?'Stopped at the obstacle':'Out of hearts';
     panel.hidden=false;action.focus({preventScroll:true});
     return;
    }else if(outcome==='clear'){
     item.outcome='clear';
     cleared++;
     chaseStatus.textContent='ਸ਼ਾਬਾਸ਼ · Obstacle cleared';
     SFX.pop();updateHud(distance);
    }
   }
   const playerLift=chaseJumpLift(time,jumpStarted,0);
   for(const sweet of sweets){
    if(sweet.taken)continue;
    const screenX=sweet.distance-distance;
    if(Math.abs(screenX-playerX)<34 && Math.abs(playerLift-sweet.lift)<48){
     sweet.taken=true;
     sweetsPicked++;
     glanceBoostUntil=time+0.7;
     SFX.coin();
     spawnPuff(playerX,feetY-20-sweet.lift,5,-55);
     if(!sweet.node.destroyed)removeObject(sweet.node);
     updateHud(distance);
    }
   }
  }
  function tick(now){
   const elapsed=lastTime===null || document.hidden?0:Math.min(.15,(now-lastTime)/1000);
   lastTime=now;
   // Test collisions in small steps even if the renderer misses a frame.
   for(let remaining=elapsed;remaining>0 && !blocked && time*level.speed<level.hurdles.at(-1)[1]+165;){
    const step=Math.min(remaining,1/60);
    advance(step);
    remaining-=step;
   }
   const distance=time*level.speed;
   if(time-jumpStarted>=jumpSeconds+tuniGap)delete chaseHud.dataset.jumping;
   const closing=(cleared/Math.max(1,hurdles.length))*-26;
   const bikeX=chaseBicycleX+closing+(chaseMotion.matches?0:4.5*Math.sin(time*3.2));
   scrollTo(distance);
   if(progressFill)progressFill.style.width=Math.max(4,Math.min(100,(distance/totalDistance)*100))+'%';
   for(const item of hurdles){
    item.node.position.set(item.distance-distance,feetY);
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
    const delay=id==='tuni'?tuniGap:0;
    const lift=chaseJumpLift(time,jumpStarted,delay);
    if(prevLift[id]>1 && lift===0)spawnPuff(actor.x,feetY,4,-75);
    if(prevLift[id]===0 && lift>0 && id==='tuni')spawnPuff(actor.x,feetY+4,4,-95);
    prevLift[id]=lift;
    actor.y=feetY+(id==='tuni'?7:0)-lift;
    let sx=1,sy=1;
    if(!chaseMotion.matches){
     const phase=(time-jumpStarted-delay);
     if(phase>=0 && phase<0.12){const k=Math.sin((phase/0.12)*Math.PI);sx=1-0.06*k;sy=1+0.07*k;}
     else if(phase>=jumpSeconds && phase<jumpSeconds+0.13){const k=Math.sin(((phase-jumpSeconds)/0.13)*Math.PI);sx=1+0.08*k;sy=1-0.08*k;}
    }
    actor.g.scale.set(sx,sy);
    if(shadows[id]&&!shadows[id].destroyed){
     const airK=Math.max(0.45,1-lift/240);
     shadows[id].scale.set(airK,airK);
     shadows[id].alpha=airK;
    }
    place(actor);
    setF(actor,blocked?'alarm':lift>0?'walk4':WALK[Math.floor(time*13)%WALK.length]);
   }
   const looking=glanceWhileRiding(time)||time<glanceBoostUntil;
   thief.place(bikeX,distance,looking);
   if(time>2.2)jumpHint.style.opacity='0';
   if(blocked)return;
   if(distance>totalDistance){finish();return}
   requestAnimationFrame(tick);
  }
  action.onclick=()=>{
   if(!blocked)return;
   const checkpoint=blocked.distance;
   const restart=hearts===0;
   if(restart){
    hearts=3;cleared=0;sweetsPicked=0;
    for(const item of hurdles)item.outcome=null;
    for(const sweet of sweets){
     if(sweet.taken){sweet.taken=false;sweet.node=makeSweetSprite();props.addChild(sweet.node);}
    }
   }
   // Leave half a jump of approach so both children can clear this obstacle.
   time=restart?0:(checkpoint-playerX)/level.speed-jumpSeconds*.5;
   blocked=null;lastTime=null;jumpStarted=-Infinity;jumpBufferUntil=-Infinity;
   prevLift={pinku:0,tuni:0};
   panel.hidden=true;jumpButton.hidden=false;updateHud(time*level.speed);dhol(true);
   jumpButton.focus({preventScroll:true});
   if(!restart)jumpActive();
   requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
 });
}

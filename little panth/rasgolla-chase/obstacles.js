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

function runObstacleLevel(level,thief){
 const hurdles=level.hurdles.map(([kind,distance])=>{
  const art=hurdleArt[kind],node=sprite("hurdle-"+kind,props,distance,feetY);
  node.width=art.width;node.height=art.height;
  props.setChildIndex(node,0);
  return {art,node,distance,outcome:null};
 });
 chaseHud.hidden=false;
 jumpButton.hidden=false;
 jumpHint.hidden=level!==chaseLevels.market;jumpHint.style.opacity='1';
 jumpButton.focus({preventScroll:true});
 let time=0, lastTime=null, jumpStarted=-Infinity, cleared=0;
 let hearts=3,blocked=null;
 const panel=$('#retry-panel'),action=$('#retry-action'),heartDisplay=$('#chase-hearts');
 const updateHud=()=>{
  heartDisplay.textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);
  heartDisplay.setAttribute('aria-label',hearts+' hearts left');
  chaseScore.textContent=cleared+' / '+hurdles.length;
 };
 chaseStatus.textContent='';
 updateHud();
 dhol(true);
 jumpActive=()=>{
  if(blocked||time-jumpStarted<jumpSeconds)return;
  jumpStarted=time;
  chaseHud.dataset.jumping='true';
  SFX.whoosh();
 };
 return new Promise(resolve=>{
  const resetClock=()=>{lastTime=null};
  document.addEventListener("visibilitychange",resetClock);
  const finish=()=>{
   document.removeEventListener("visibilitychange",resetClock);
   hurdles.forEach(item=>removeObject(item.node));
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
   const distance=time*level.speed;
   for(const item of hurdles){
    if(item.outcome)continue;
    const outcome=chaseCollision(item.art,item.distance-distance,time,jumpStarted);
    if(outcome==='hit'){
     blocked=item;
     hearts--;
     jumpStarted=-Infinity;
     delete chaseHud.dataset.jumping;
     SFX.thud();dhol(false);updateHud();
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
     SFX.pop();updateHud();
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
   if(time-jumpStarted>=jumpSeconds+tuniDelay)delete chaseHud.dataset.jumping;
   const bikeX=chaseBicycleX+(chaseMotion.matches?0:4*Math.sin(time*3));
   scrollTo(distance);
   for(const item of hurdles){
    item.node.position.set(item.distance-distance,feetY);
   }
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    const lift=chaseJumpLift(time,jumpStarted,id==='tuni'?tuniDelay:0);
    actor.y=feetY+(id==='tuni'?7:0)-lift;
    place(actor);
    setF(actor,blocked?'alarm':lift>0?'walk4':WALK[Math.floor(time*13)%WALK.length]);
   }
   thief.place(bikeX,distance,glanceWhileRiding(time));
   if(time>1.4)jumpHint.style.opacity='0';
   if(blocked)return;
   if(distance>level.hurdles.at(-1)[1]-playerX+165){finish();return}
   requestAnimationFrame(tick);
  }
  action.onclick=()=>{
   if(!blocked)return;
   const checkpoint=blocked.distance;
   const restart=hearts===0;
   if(restart){
    hearts=3;cleared=0;
    for(const item of hurdles)item.outcome=null;
   }
   // Leave half a jump of approach so both children can clear this obstacle.
   time=restart?0:(checkpoint-playerX)/level.speed-jumpSeconds*.5;
   blocked=null;lastTime=null;jumpStarted=-Infinity;
   panel.hidden=true;jumpButton.hidden=false;updateHud();dhol(true);
   jumpButton.focus({preventScroll:true});
   if(!restart)jumpActive();
   requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
 });
}

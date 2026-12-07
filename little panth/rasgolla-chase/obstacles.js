'use strict';

// Locations, cast, scenery and props come from the animation in index.html.
const chaseLevels = {
 market: {
  name:'ਬਾਜ਼ਾਰ', english:'Bazaar', speed:248,
  hurdles:[['crate',550],['cow',904],['cart',1278],['crate',1658]]
 },
 canal: {
  name:'ਨਹਿਰ ਦਾ ਰਾਹ', english:'Canal Road', speed:285,
  hurdles:[['cart',578],['crate',932],['cow',1325],['crate',1705],['cart',2075]]
 }
};
const obstacleArt = {
 crate:{halfWidth:32, clearance:76, label:'Box'},
 cow:{halfWidth:43, clearance:102, label:'Cow'},
 cart:{halfWidth:42, clearance:81, label:'Cart'}
};
const chaseHud=$('#chase-hud'), chaseOverlay=$('#chase-overlay'), jumpButton=$('#jump');
const chaseTitle=$('#chase-title'), chaseText=$('#chase-text'), chaseAction=$('#chase-action');
const chaseHearts=$('#chase-hearts'), chaseScore=$('#chase-score'), chaseStatus=$('#chase-status');
const chaseMotion=matchMedia('(prefers-reduced-motion: reduce)');
const playerX=167, feetY=822, jumpSeconds=1.03;

let jumpActive=null;
jumpButton.addEventListener('click',()=>jumpActive?.());
$('#wrap').addEventListener('pointerdown',event=>{if(!event.target.closest('button'))jumpActive?.()});
window.addEventListener('keydown',event=>{
 if(!jumpActive || !['Space','ArrowUp'].includes(event.code) ||
    (event.target instanceof HTMLElement && event.target.closest('button') && event.target!==jumpButton))return;
 event.preventDefault();
 if(!event.repeat)jumpActive();
});

function challengePrompt(title,text,label){
 chaseTitle.textContent=title;
 chaseText.textContent=text;
 chaseAction.textContent=label;
 chaseOverlay.hidden=false;
 chaseAction.focus({preventScroll:true});
 return new Promise(resolve=>{
  chaseAction.onclick=()=>{
   chaseAction.onclick=null;
   chaseOverlay.hidden=true;
   resolve();
  };
 });
}

async function obstacleRound(key,intro){
 const level=chaseLevels[key];
 let result;
 do{
  scene(key);
  for(const [id,x,y,h] of [['pinku',playerX,feetY,294],['tuni',84,feetY+7,252]]){
   mkActor(id,'right',x,y,h);
  }
  const thief=mkThief(424,feetY-3);
  loadRack(thief);
  snapCam(1,270,590);
  await fade(0);
  if(intro&&!result)await narrate(intro,{auto:true});
  await challengePrompt(
   result ? 'ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ · Try again' : level.name+' · '+level.english,
   result ? 'ਅਗਲੀ ਵਾਰ ਛੇਤੀ ਛਾਲ ਮਾਰੋ। Jump just before the obstacle reaches Pinku.' :
    'ਰੁਕਾਵਟ ਨੇੜੇ ਆਵੇ ਤਾਂ ਛਾਲ ਮਾਰੋ। Tap Jump or press Space to clear it.',
   result ? 'ਮੁੜ ਖੇਡੋ · Retry' : 'ਦੌੜ ਸ਼ੁਰੂ ਕਰੋ · Start run'
  );
  result=await runObstacleLevel(level,thief);
 }while(!result.won);
 return result.cleared;
}

function runObstacleLevel(level,thief){
 const wheels=thief.wheels;
 const hurdles=level.hurdles.map(([kind,distance])=>{
  const art=obstacleArt[kind],node=sprite(kind,props,distance,feetY);
  props.setChildIndex(node,0);
  return {art,node,distance,outcome:null};
 });
 chaseHud.hidden=false;
 jumpButton.hidden=false;
 jumpButton.focus({preventScroll:true});
 let time=0, lastTime=null, jumpStarted=-Infinity, strikes=0, cleared=0;
 let hitUntil=0;
 const updateHud=()=>{
  const lives=3-strikes;
  chaseHearts.textContent='♥'.repeat(lives)+'♡'.repeat(strikes);
  chaseHearts.setAttribute('aria-label',lives+' lives left');
  chaseScore.textContent=cleared+' / '+hurdles.length;
 };
 chaseStatus.textContent='';
 updateHud();
 dhol(true);
 jumpActive=()=>{
  if(time-jumpStarted<jumpSeconds)return;
  jumpStarted=time;
  chaseHud.dataset.jumping='true';
  SFX.whoosh();
 };
 return new Promise(resolve=>{
  const resetClock=()=>{lastTime=null};
  document.addEventListener("visibilitychange",resetClock);
  const finish=won=>{
   document.removeEventListener("visibilitychange",resetClock);
   hurdles.forEach(item=>removeObject(item.node));
   jumpActive=null;
   jumpButton.hidden=true;
   dhol(false);
   delete chaseHud.dataset.jumping;
   chaseHud.hidden=true;
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    actor.y=feetY+(id==='tuni'?7:0);
    place(actor);setF(actor,won?'happy':'concern');
   }
   chaseStatus.textContent=won?'ਦੌੜ ਪੂਰੀ · Run complete':'ਮੌਕੇ ਮੁੱਕ ਗਏ · Out of lives';
   if(won)SFX.sparkle();
   resolve({won,cleared});
  };
  function jumpLift(){
   const jumpPhase=(time-jumpStarted)/jumpSeconds;
   const airborne=jumpPhase>=0&&jumpPhase<1;
   const lift=airborne?153*Math.pow(Math.sin(Math.PI*jumpPhase),.58):0;
   return lift;
  }
  function advance(step){
   time+=step;
   const distance=time*level.speed,lift=jumpLift();
   for(const item of hurdles){
    const x=item.distance-distance;
    if(item.outcome)continue;
    const separation=x-playerX;
    if(Math.abs(separation)<=item.art.halfWidth && lift<item.art.clearance){
     item.outcome='hit';
     strikes++;
     hitUntil=time+.24;
     chaseStatus.textContent='ਰੁਕਾਵਟ ਲੱਗੀ · Watch the next obstacle';
     SFX.thud();updateHud();
    }else if(separation<-item.art.halfWidth){
     item.outcome='clear';
     cleared++;
     chaseStatus.textContent='ਸ਼ਾਬਾਸ਼ · Obstacle cleared';
     SFX.pop();updateHud();
    }
   }
  }
  function tick(now){
   const elapsed=lastTime===null || document.hidden?0:(now-lastTime)/1000;
   lastTime=now;
   // Test collisions in small steps even if the renderer misses a frame.
   for(let remaining=elapsed;remaining>0 && strikes<3 && time*level.speed<level.hurdles.at(-1)[1]+165;){
    const step=Math.min(remaining,1/60);
    advance(step);
    remaining-=step;
   }
   const lift=jumpLift(),airborne=time-jumpStarted<jumpSeconds,distance=time*level.speed;
   if(!airborne)delete chaseHud.dataset.jumping;
   const runnerPose=time<hitUntil?'alarm':airborne?'walk4':WALK[Math.floor(time*13)%WALK.length];
   const riderPose=WALK[Math.floor(time*12)%WALK.length];
   const bikeX=424+(chaseMotion.matches?0:6*Math.sin(time*3));
   scrollTo(distance);
   for(const item of hurdles)item.node.x=item.distance-distance;
   for(const id of ['pinku','tuni']){
    const actor=actors[id];
    actor.y=feetY+(id==='tuni'?7:0)-lift;
    place(actor);
    setF(actor,runnerPose);
   }
   thief.g.x=bikeX;
   thief.c.x=bikeX;
   place(thief.c);
   setF(thief.c,riderPose);
   wheels.forEach(wheel=>wheel.angle=distance*2.7);
   if(strikes>=3){finish(false);return}
   if(distance>level.hurdles.at(-1)[1]-playerX+165){finish(true);return}
   requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
 });
}

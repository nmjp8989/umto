// Opening shot list: establish the courtyard and family, dolly toward Biji,
// follow the coin to the children, then widen for her send-off.
const courtyardURL='./art/biji-courtyard.webp';
const courtyardOffset=-320;
const openingShots={
 b1:{preset:'conversation',width:1050,focus:{x:790,y:430},duration:1500},
 p1:{preset:'two-shot',width:1080,focus:{x:505,y:435},duration:1250},
 t1:{preset:'two-shot',width:1100,focus:{x:565,y:432},duration:1100},
 b3:{preset:'wide',width:1230,focus:{x:654,y:378},duration:1450}
};
let openingCamera=null;
function startOpeningCamera(){
 // Map the shared camera's normalized frame to this game's portrait world.
 openingCamera=new DeliveryCamera(document.createElementNS('http://www.w3.org/2000/svg','svg'));
 openingCamera.cue({preset:'establishing',cut:true});
 updateOpeningCamera(performance.now());
}
function openingCue(line){
 const shot=openingShots[line];
 if(shot && !openingCamera.reduced())openingCamera.cue({...shot,motion:'dolly'});
}
function updateOpeningCamera(now){
 if(!openingCamera)return false;
 if(openingCamera.reduced() && openingCamera.name!=='establishing')openingCamera.cue({preset:'establishing',cut:true});
 openingCamera.update(now,null,false);
 const [x,y,w,h]=openingCamera.current;
 cur={z:1280/w,x:(x+w/2)*540/1280,y:(y+h/2)*960/720};
 return true;
}

// Village lane: walk with the children, hold the cow crossing in a separate
// depth plane, ease into Tuni's reaction, and widen as they resume walking.
const laneURL='./art/village-lane.webp',laneCowURL='./art/lane-cow.webp';
Object.assign(openingShots,{
 t2:{preset:'two-shot',width:1070,focus:{x:600,y:427},duration:1350},
 p2:{preset:'conversation',width:1060,focus:{x:566,y:430},duration:1200},
 laneExit:{preset:'wide',width:1260,focus:{x:640,y:370},duration:1450}
});
function walkLaneCow(draw){
 const sceneEpoch=epoch,start=performance.now(),size=.48,cycleSeconds=.94;
 // The source rig's supporting hoof moves 23 units in 77% of a cycle.
 const stepLength=23/.77;
 function tick(now){
  if(epoch!==sceneEpoch)return;
  const cycle=Math.max(0,now-start)/1000/cycleSeconds;
  draw(Math.floor(cycle*24)%24,695-scrollX-cycle*stepLength*size,656);
  requestAnimationFrame(tick);
 }
 tick(start);
}

// First shop visit: establish the sweets display, cover the order, move in
// for the level box transfer, then widen for the children's exchange.
const sweetShopURL='./art/halwai-shop.webp';
Object.assign(openingShots,{
 h1:{preset:'conversation',width:1110,focus:{x:747,y:425},duration:1350},
 p3:{preset:'two-shot',width:1070,focus:{x:676,y:424},duration:1050},
 h2:{preset:'detail',width:1030,focus:{x:665,y:438},duration:1450},
 t3:{preset:'two-shot',width:1130,focus:{x:564,y:424},duration:1300},
 p4:{preset:'wide',width:1200,focus:{x:635,y:395},duration:1150}
});

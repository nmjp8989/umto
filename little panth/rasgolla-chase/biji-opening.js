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
 const sceneEpoch=epoch,start=performance.now(),size=.92*.75,cycleSeconds=.94;
 // The source rig's supporting hoof moves 23 units in 77% of a cycle.
 const stepLength=23/.77;
 function tick(now){
  if(epoch!==sceneEpoch)return;
  const cycle=Math.max(0,now-start)/1000/cycleSeconds;
  draw(Math.floor(cycle*24)%24,825-scrollX-cycle*stepLength*size,734);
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

// Keep the carried box readable during the walk. Widen for the approaching
// bicycle, then hold a two-shot for the children's reaction.
const walkHomeURL='./art/walk-home.webp';
Object.assign(openingShots,{
 t4:{preset:'two-shot',width:1100,focus:{x:560,y:428},duration:1250},
 bikeBell:{preset:'establishing',width:1280,focus:{x:640,y:360},duration:700},
 bikeExit:{preset:'full',width:1180,focus:{x:695,y:404},duration:850},
 p5:{preset:'two-shot',width:1060,focus:{x:585,y:432},duration:1050},
 t5:{preset:'wide',width:1210,focus:{x:640,y:385},duration:1150}
});

// Extra road below the bazaar tile covers the chase camera and its end hold.
const bazaarURL='./art/bazaar-chase.webp';

// Railway crossing: track the wide approach, hold on the children at the
// lowered gate, then widen to keep the train and the foreground readable.
const crossingURL='./art/railway-crossing.webp';
const railY=756;
const crossingRailURL='data:image/svg+xml,'+encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="55">'+
 '<path d="M0 7H120V51H0Z" fill="#95806b" opacity=".5"/>'+
 '<path d="M7 8H18V50H7ZM47 8H58V50H47ZM87 8H98V50H87Z" fill="#655044"/>'+
 '<path d="M0 19H120M0 39H120" stroke="#423b37" stroke-width="6"/>'+
 '<path d="M0 17H120M0 37H120" stroke="#b0a39a" stroke-width="2"/></svg>');
Object.assign(openingShots,{
 p6:{preset:'two-shot',width:1100,focus:{x:535,y:420},duration:1050},
 trainPass:{preset:'wide',width:1280,focus:{x:640,y:360},duration:650},
 t6:{preset:'wide',width:1190,focus:{x:590,y:391},duration:1100}
});

// Canal Road stays wide through the starting prompt, jumps, and finish.
const canalRoadURL='./art/canal-road.webp';

// Canal bank: establish Chacha and the parked bicycle, settle on the
// apology and the children's reaction, then widen for the returned box.
const canalBankURL='./art/canal-bank.webp';
Object.assign(openingShots,{
 c2:{preset:'conversation',width:1130,focus:{x:640,y:424},duration:1450},
 p7:{preset:'two-shot',width:1120,focus:{x:555,y:431},duration:1250},
 c4:{preset:'wide',width:1200,focus:{x:664,y:394},duration:1350}
});

// Return to the shop: establish the packing bench, ease into the offer,
// and keep the two adults and their exchange visible.
const packingShopURL='./art/halwai-packing.webp';
Object.assign(openingShots,{
 h3:{preset:'two-shot',width:1070,focus:{x:696,y:430},duration:1250},
 packingThanks:{preset:'wide',width:1200,focus:{x:660,y:393},duration:1000}
});

// Return home wide. Settle into a family shot as Biji reassures the children.
const closingCourtyardURL='./art/biji-evening.webp';
Object.assign(openingShots,{
 p8:{preset:'two-shot',width:1150,focus:{x:610,y:425},duration:1100},
 b4:{preset:'conversation',width:1120,focus:{x:650,y:424},duration:1350}
});

'use strict';

const chaseLevels={
 market:{
  name:'ਬਾਜ਼ਾਰ',english:'Bazaar',speed:250,
  hurdles:[['crate',560],['goat',1050],['cart',1560],['dog',2080],['puddle',2560]],
  sweets:[[560,122],[820,36],[1050,118],[1560,124],[2080,108],[2330,36],[2560,108]]
 },
 crossing:{
  name:'ਰੇਲਵੇ ਫਾਟਕ',english:'Railway Crossing',speed:268,
  hurdles:[['bricks',580],['block',1070],['puddle',1570],['cart',2080],['bricks',2590]],
  sweets:[[580,116],[1070,118],[1330,36],[1570,108],[2080,124],[2590,116]]
 },
 canal:{
  name:'ਨਹਿਰ ਦਾ ਰਾਹ',english:'Canal Road',speed:286,
  hurdles:[['hay',600],['goat',1090],['block',1600],['dog',2110],['crate',2620],['puddle',3120]],
  sweets:[[600,122],[1090,118],[1350,36],[1600,118],[2110,108],[2620,124],[3120,108]]
 }
};
const playerX=167,tuniX=105,feetY=822,jumpSeconds=1.03,tuniDelay=.23;
function tuniDelayFor(speed=268){
 return (playerX-tuniX)/speed;
}
function chaseJumpLift(time,start,delay=0){
 const phase=(time-start-delay)/jumpSeconds;
 return phase>=0&&phase<1?153*Math.pow(Math.sin(Math.PI*phase),.58):0;
}
function chaseCollision(art,distance,time,jumpStarted,tuniDelaySec=tuniDelay){
 const boysHit=Math.abs(distance-playerX)<=art.halfWidth && chaseJumpLift(time,jumpStarted)<art.clearance;
 const girlsHit=Math.abs(distance-tuniX)<=art.halfWidth && chaseJumpLift(time,jumpStarted,tuniDelaySec)<art.clearance;
 if(boysHit||girlsHit)return 'hit';
 if(distance<tuniX-art.halfWidth)return 'clear';
 return null;
}

const trainArt={
 locomotive:{url:'./art/locomotive.webp',width:506,height:175},
 carriage:{url:'./art/passenger-carriage.webp',width:547,height:175}
};
const trainCars=[
 {kind:'locomotive',x:0},
 {kind:'carriage',x:514},
 {kind:'carriage',x:1069}
];

const bicycleURL='./art/kalu-bicycle.webp';
const bicycleWidth=288,bicycleHeight=312;
const bicycleColumns=5,bicycleParkedFrame=24;
function bicycleFrame(distance,lookBack=false){
 const frame=((Math.floor(distance/21)%12)+12)%12;
 return frame+(lookBack?12:0);
}
function glanceWhileRiding(time){
 const beat=time%3.2;
 return !chaseMotion.matches && beat>=1.75 && beat<2.48;
}
async function preloadBicycle(){
 if(typeof buildBicycleSpritesheet==='function'){
  try{return await buildBicycleSpritesheet()}catch(err){console.warn('Bicycle canvas generator fallback:',err)}
 }
 const image=new Image();image.src=bicycleURL;await image.decode();return image;
}

const chaseBicycleX=365,chaseBicycleScale=.88;

'use strict';

const chaseLevels={
 market:{
  name:'ਬਾਜ਼ਾਰ',english:'Bazaar',speed:248,
  hurdles:[['crate',560],['bricks',1160],['hay',1680],['dog',2260]]
 },
 crossing:{
  name:'ਰੇਲਵੇ ਫਾਟਕ',english:'Railway Crossing',speed:266,
  hurdles:[['bricks',590],['puddle',1080],['crate',1520],['hay',2090]]
 },
 canal:{
  name:'ਨਹਿਰ ਦਾ ਰਾਹ',english:'Canal Road',speed:285,
  hurdles:[['hay',610],['bricks',1060],['dog',1610],['crate',2070],['widePuddle',2615]]
 }
};
const playerX=167,tuniX=105,feetY=822,jumpSeconds=1.03,tuniDelay=.23;
function chaseJumpLift(time,start,delay=0){
 const phase=(time-start-delay)/jumpSeconds;
 return phase>=0&&phase<1?153*Math.pow(Math.sin(Math.PI*phase),.58):0;
}
function chaseCollision(art,distance,time,jumpStarted){
 const boysHit=Math.abs(distance-playerX)<=art.halfWidth && chaseJumpLift(time,jumpStarted)<art.clearance;
 const girlsHit=Math.abs(distance-tuniX)<=art.halfWidth && chaseJumpLift(time,jumpStarted,tuniDelay)<art.clearance;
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
 const beat=time%3.8;
 return !chaseMotion.matches && beat>=2.15 && beat<2.78;
}
async function preloadBicycle(){
 const image=new Image();image.src=bicycleURL;await image.decode();return image;
}

const chaseBicycleX=365,chaseBicycleScale=.88;

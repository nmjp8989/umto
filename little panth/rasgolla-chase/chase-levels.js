'use strict';

const chaseLevels={
 market:{
  name:'ਬਾਜ਼ਾਰ',english:'Bazaar',speed:250,
  hurdles:[['crate',560],['bricks',1160],['goat',1680],['cart',2200],['dog',2720],['hay',3220]],
  sweets:[[560,122],[820,36],[1160,118],[1680,120],[2200,234],[2720,108],[2970,36],[3220,108]]
 },
 crossing:{
  name:'ਰੇਲਵੇ ਫਾਟਕ',english:'Railway Crossing',speed:268,
  hurdles:[['bricks',580],['block',1070],['puddle',1570],['cart',2080],['bricks',2590]],
  sweets:[[580,116],[1070,118],[1330,36],[1570,108],[2080,234],[2590,116]]
 },
 canal:{
  name:'ਨਹਿਰ ਦਾ ਰਾਹ',english:'Canal Road',speed:286,
  hurdles:[['hay',600],['goat',1090],['block',1600],['dog',2110],['crate',2620],['widePuddle',3120]],
  sweets:[[600,122],[1090,118],[1350,36],[1600,118],[2110,108],[2620,124],[3120,108]]
 }
};
const playerX=167,tuniX=105,feetY=822,jumpSeconds=1.03,tuniDelay=.23,jumpHeight=177;
function tuniDelayFor(speed=268){
 return (playerX-tuniX)/speed;
}
const cartJumpSeconds=1.42,cartJumpHeight=275;
function chaseJumpLift(time,start,delay=0,high=false){
 const phase=(time-start-delay)/(high?cartJumpSeconds:jumpSeconds);
 return phase>=0&&phase<1?(high?cartJumpHeight:jumpHeight)*Math.pow(Math.sin(Math.PI*phase),.58):0;
}
function chaseCollision(art,distance,time,jumpStarted,tuniDelaySec=tuniDelay,high=false){
 const boysHit=Math.abs(distance-playerX)<=art.halfWidth && chaseJumpLift(time,jumpStarted,0,high)<art.clearance;
 const girlsHit=Math.abs(distance-tuniX)<=art.halfWidth && chaseJumpLift(time,jumpStarted,tuniDelaySec,high)<art.clearance;
 if(boysHit||girlsHit)return 'hit';
 if(distance<tuniX-art.halfWidth)return 'clear';
 return null;
}

const trainArt={
 locomotive:{url:'./art/locomotive.webp',width:754,height:261},
 carriage:{url:'./art/passenger-carriage.webp',width:815,height:261}
};
const trainCars=[
 {kind:'locomotive',x:0},
 ...Array.from({length:5},(_,index)=>({kind:'carriage',x:764+825*index}))
];
const trainTravel=680+trainCars.at(-1).x+trainArt.carriage.width;
const trainSeconds=6.8;

const bicycleURL='./art/kalu-bicycle.webp';
const bicycleWidth=288,bicycleHeight=312;
const bicycleColumns=5,bicycleParkedFrame=24,bicycleStoppedFrame=25;
function bicycleFrame(distance,lookBack=false){
 const frame=((Math.floor(distance/21)%12)+12)%12;
 return frame+(lookBack?12:0);
}
function glanceWhileRiding(time){
 const beat=time%3.2;
 return !chaseMotion.matches && beat>=1.75 && beat<2.48;
}
async function preloadBicycle(){
 const image=new Image();image.src=bicycleURL;await image.decode();return image;
}

const chaseBicycleX=376;

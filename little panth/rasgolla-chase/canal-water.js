// Positions are inside the painted shorelines in the 540×960 scene.
const canalWaterBands={canal:[526,626],canalBank:[443,498]};
const rippleMotion=matchMedia('(prefers-reduced-motion: reduce)');
const rippleShapes=Array.from({length:22},(_,i)=>({
 x:(i*137)%670-65,
 depth:((i*17)%23)/23,
 length:15+(i*13)%44,
 phase:i*2.4,
 speed:7+(i*5)%10
}));

function animateCanalWater(sceneId,seconds,distance,draw){
 const [top,bottom]=canalWaterBands[sceneId];
 const time=rippleMotion.matches?0:seconds;
 rippleShapes.forEach(({x,depth,length,phase,speed},i)=>{
  const drift=x+time*speed-distance;
  const left=((drift+65)%670+670)%670-65;
  const y=top+(bottom-top)*depth;
  const alpha=(.1+.12*(.5+.5*Math.sin(time*1.55+phase)))*(.7+.3*depth);
  draw(i,left,y,length,alpha);
 });
}

// Tapered, continuous snake skin. Scales and head follow the same centerline.
(()=>{'use strict';
const n=v=>Number(v.toFixed(2)),pt=(x,y)=>n(x)+' '+n(y);
function point(u,mode,t){
 const moving=mode==='slither'||mode==='walk',phase=t/(moving?210:700);
 const amp=moving?10:3,neck=Math.pow(Math.max(0,(u-.68)/.32),2);
 const x=-116+184*u,y=-15+amp*Math.sin(u*3.5*Math.PI-phase)*Math.sin(Math.PI*u)*.93-37*neck;
 return {x,y,r:Math.max(.6,10.3*Math.pow(Math.sin(Math.PI*u*.5),.78))};
}
function pose(mode,t){
 const points=[],top=[],bottom=[],belly=[],glint=[];
 const frame=u=>{
  const q=point(u,mode,t),a=point(Math.max(0,u-.005),mode,t),b=point(Math.min(1,u+.005),mode,t);
  const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
  return {...q,nx:dy/l,ny:-dx/l,angle:Math.atan2(dy,dx)*180/Math.PI};
 };
 for(let i=0;i<=64;i++){
  const q=frame(i/64),v=(k)=>pt(q.x+q.nx*q.r*k,q.y+q.ny*q.r*k);
  points.push(q);top.push(v(1));bottom.push(v(-1));belly.push(v(-.52));glint.push(v(.57));
 }
 function path(a){return 'M'+a.join(' L');}
 const last=points.at(-1),moving=mode==='slither'||mode==='walk',talk=mode==='talk';
 const scales=Array.from({length:20},(_,i)=>{
  const q=frame(.12+i*.0425);return 'translate('+pt(q.x,q.y)+') rotate('+n(q.angle)+') scale('+n(.65+q.r*.035)+' '+n(q.r/10.3)+')';
 });
 const flick=(t+430)%2800, tongue=flick<220?Math.sin(Math.PI*flick/220):0;
 return {body:path(top)+' L'+bottom.slice().reverse().join(' L')+'Z',belly:path(belly)+' L'+bottom.slice().reverse().join(' L')+'Z',glint:path(glint),scales,head:'translate('+pt(last.x,last.y)+') rotate('+n(last.angle*.35)+')',tongue:talk?0:tongue,mouth:talk?Math.pow(Math.max(0,Math.sin(t/96)),.8):0,points};
}
function apply(parts,root,mode,t){
 const q=pose(mode,t),set=(id,k,v)=>{const e=parts['snake-'+id];if(!e)throw Error('Snake missing '+id);e.setAttribute(k,String(v));};
 for(const k of ['body','belly','glint'])set(k,'d',q[k]);
 q.scales.forEach((v,i)=>set('scale-'+i,'transform',v));
 set('head','transform',q.head);set('tongue','opacity',q.tongue>.04?1:0);
 set('tongue','transform','translate(31 5) scale('+n(Math.max(.01,q.tongue))+' 1)');
 set('jaw','transform','rotate('+n(q.mouth*16)+' 8 4)');
 set('mouth','opacity',q.mouth>.06?1:0);
}
window.UmtoAnimalRigs.snake=apply;window.UmtoSnakeRig={pose,apply};
})();

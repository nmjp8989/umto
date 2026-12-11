// Tapered, continuous snake skin. Scales and head follow the same centerline.
(()=>{'use strict';
const n=v=>Number(v.toFixed(2)),pt=(x,y)=>n(x)+' '+n(y);
function point(u,mode,t,o={}){
 const moving=mode==='slither'||mode==='walk',phase=o.phase??t/(moving?210:700);
 const amp=o.amplitude??(moving?10:3),neck=Math.pow(Math.max(0,(u-.68)/.32),2),raise=o.raise??0;
 const x=-116+184*u+(o.recoil??0)*(-18)*neck,y=-15+amp*Math.sin(u*3.5*Math.PI-phase)*Math.sin(Math.PI*u)*.93-(37+raise*28)*neck;
 const r=Math.max(.6,10.3*Math.pow(Math.sin(Math.PI*u*.5),.78));
 if(o.tunnel){
  const {rootX,k,entryX=1081,radius=34}=o.tunnel;
  const raw=rootX+k*x,d=raw-entryX;
  // Feed the continuous centerline along a quarter turn and then down
  // into the opening. No whole-body shrinking or opacity fade.
  const blend=Math.max(0,Math.min(1,(d+19)/19));
  const floor=-15+(1-blend)*(y+15);
  if(d<=0)return {x,y:floor,r};
  const angle=Math.min(Math.PI/2,d/radius),down=Math.max(0,d-radius*Math.PI/2);
  return {x:(entryX+radius*Math.sin(angle)-rootX)/k,y:floor+(radius*(1-Math.cos(angle))+down)/k,r};
 }
 return {x,y,r};
}
function pose(mode,t,o={}){
 const points=[],top=[],bottom=[],belly=[],glint=[];
 const frame=u=>{
  const q=point(u,mode,t,o),a=point(Math.max(0,u-.005),mode,t,o),b=point(Math.min(1,u+.005),mode,t,o);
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
 return {body:path(top)+' L'+bottom.slice().reverse().join(' L')+'Z',belly:path(belly)+' L'+bottom.slice().reverse().join(' L')+'Z',glint:path(glint),scales,head:'translate('+pt(last.x,last.y)+') rotate('+n(last.angle*(o.tunnel?1:.35))+')',tongue:talk?0:tongue,mouth:o.opening??(talk?Math.pow(Math.max(0,Math.sin(t/96)),.8):0),points};
}
function apply(parts,root,mode,t,o={}){
 const q=pose(mode,t,o),set=(id,k,v)=>{const e=parts['snake-'+id];if(!e)throw Error('Snake missing '+id);e.setAttribute(k,String(v));};
 for(const k of ['body','belly','glint'])set(k,'d',q[k]);
 q.scales.forEach((v,i)=>set('scale-'+i,'transform',v));
 set('head','transform',q.head);set('tongue','opacity',q.tongue>.04?1:0);
 set('tongue','transform','translate(31 5) scale('+n(Math.max(.01,q.tongue))+' 1)');
 set('jaw','transform','rotate('+n(q.mouth*16)+' 8 4)');
 set('mouth','opacity',q.mouth>.06?1:0);
}
window.UmtoAnimalRigs.snake=apply;window.UmtoSnakeRig={pose,apply};
})();

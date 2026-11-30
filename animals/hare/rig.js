// Hare: independent front and hind limb articulation, paired bounding gait, and resting pose.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"rear-far","rear":true,"far":true,"x":-42,"y":-78,"rest":-30,"ground":-5,"walk":0.5,"run":0.55},{"id":"fore-far","rear":false,"far":true,"x":25,"y":-70,"rest":39,"ground":-5,"walk":0.25,"run":0.05},{"id":"rear-near","rear":true,"far":false,"x":-57,"y":-79,"rest":-40,"ground":0,"walk":0,"run":0.5},{"id":"fore-near","rear":false,"far":false,"x":36,"y":-70,"rest":48,"ground":0,"walk":0.75,"run":0}];
function limb(l,fx=l.rest,fy=l.ground,bodyShift=0,sleep=0){
 const k=l.far?.81:1,dx=fx-l.rest,lift=l.ground-fy,x=l.x,y=l.y+bodyShift;
 let j=l.rear?[
 {x,y,w:26*k},{x:x+13+dx*.16,y:y+24-lift*.1,w:23*k},
 {x:x+22+dx*.33,y:y+42-lift*.24,w:13*k},
 {x:fx-19,y:fy-19,w:7*k},{x:fx-7,y:fy-9,w:6.2*k}
 ]:[
 {x,y,w:12.5*k},{x:x-6+dx*.16,y:y+22-lift*.14,w:9.5*k},
 {x:x+4+dx*.50,y:fy-30,w:5.8*k},{x:fx-5,y:fy-15,w:4.6*k},{x:fx-1,y:fy-8,w:4.8*k}
 ];
 const folded=l.rear?[
 {x,y},{x:x+15,y:fy-38},{x:x+25,y:fy-22},{x:fx-15,y:fy-10},{x:fx-7,y:fy-7}
 ]:[
 {x,y},{x:x-12,y:fy-29},{x:x-8,y:fy-14},{x:fx-12,y:fy-9},{x:fx-1,y:fy-7}
 ];
 j=j.map((v,i)=>({...v,x:mix(v.x,folded[i].x,sleep),y:mix(v.y,folded[i].y,sleep),w:v.w*(1-(i===2?.1:0)*sleep)}));
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===j.length-1?1:vy/z),y:q.y-s*q.w*(i===j.length-1?0:vx/z)};});
 const r=side(1),a=side(-1).reverse(),pt=q=>xy(q.x,q.y);
 const curve=pts=>pts.slice(1).map((v,i)=>{const q=pts[i],pre=pts[i-1]||q,post=pts[i+2]||v;return ' C'+xy(q.x+(v.x-pre.x)*.145,q.y+(v.y-pre.y)*.145)+' '+xy(v.x-(post.x-q.x)*.145,v.y-(post.y-q.y)*.145)+' '+pt(v);}).join('');
 const toe=l.rear?24*k:16*k;
 const sole=' C'+xy(fx+toe*.44,fy-10)+' '+xy(fx+toe,fy-8)+' '+xy(fx+toe,fy-3)+' Q'+xy(fx+toe,fy)+' '+xy(fx+toe-4*k,fy)+' L'+xy(fx-11*k,fy)+' Q'+xy(fx-14*k,fy)+' '+xy(fx-14*k,fy-4)+' Q'+xy(fx-14*k,fy-8)+' '+pt(a[0]);
 const surface='M'+pt(r[0])+curve(r)+sole+curve(a)+' Q'+xy(x,y-10)+' '+pt(r[0])+'Z';
 const toes=[toe-4*k,toe-9*k].map(z=>'M'+xy(fx+z,fy-.4)+' Q'+xy(fx+z+1.1*k,fy-2.5*k)+' '+xy(fx+z-1*k,fy-4.8*k)).join(' ');
 const light='M'+xy(fx-7*k,fy-7)+' Q'+xy(fx+4*k,fy-9)+' '+xy(fx+toe*.73,fy-5);
 const q=j[l.rear?2:2],crease='M'+xy(q.x-q.w*.7,q.y)+' Q'+xy(q.x,q.y+4*k)+' '+xy(q.x+q.w*.62,q.y-1);
 return {surface,toes,light,crease};
}
const set=(p,id,key,v)=>{const e=p[id];if(e&&e.getAttribute(key)!==String(v))e.setAttribute(key,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v));
function flight(cycle){
 const f=((cycle%1)+1)%1;
 for(const [a,b,h] of [[.27,.45,16],[.77,.95,12]])if(f>=a&&f<=b)return h*Math.sin(Math.PI*(f-a)/(b-a))**2;
 return 0;
}
function mouth(p,amount){
 const a=clamp(amount||0),drop=7*a;
 set(p,'hare-mouth-cavity','d','M66 18Q80 22 90 14Q87 '+n(27+drop)+' 76 '+n(27+drop)+' Q69 '+n(25+drop)+' 66 18Z');
 set(p,'hare-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'hare-jaw','transform','rotate('+n(a*10)+' 61 20)');
 set(p,'hare-tooth','opacity',Math.max(0,(a-.35)*1.3));
}
function pose(p,mode,t,options={}){
 const sleep=clamp(options.sleep??(mode==='sleep'?1:0)),still=!!options.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,travel=run||walk;
 const cycle=options.cycle??t/(run?530:1450),phase=cycle*Math.PI*2,weight=(options.weight??1)*(1-sleep),bodyShift=24*sleep+(still?0:travel?-2*Math.sin(phase)**2*weight:.6*Math.sin(t/1000));
 set(p,'hare-body','transform','translate(0 '+n(bodyShift)+')');
 set(p,'hare-torso-outline','transform','translate(0 '+n(bodyShift)+')');
 for(const l of legs){
  let fx=l.rest+sleep*(l.rear?12:19),fy=l.ground;
  if(travel&&weight>0){
   const step=g.UmtoMotion.stride(cycle+(run?l.run:l.walk),run?.27:.68,run?(l.rear?27:24):10,run?(l.rear?27:21):5);
   fx+=step.x*weight;fy-=step.lift*weight;
  }
  const q=limb(l,fx,fy,bodyShift,sleep),id='hare-'+l.id;
  for(const key of ['skin','crease','light','toes'])set(p,id+'-'+key,'d',key==='skin'?q.surface:q[key]);
  if(!l.far)set(p,id+'-outline','d',q.surface);
 }
 const nod=still?0:travel?Math.sin(phase)*2*weight:Math.sin(t/840)*.8;
 set(p,'hare-head','transform','translate('+xy(39+sleep*12,-98+bodyShift*.85+sleep*9)+') rotate('+n(sleep*12+nod)+' 0 0)');
 const ear=-66*sleep+(run?-27+Math.sin(phase-.5)*12:walk?Math.sin(phase-.3)*4:still?0:Math.sin(t/620)*1.9)*(1-sleep);
 set(p,'hare-ear-near','transform','rotate('+n(ear)+' 6 -38)');
 set(p,'hare-ear-far','transform','rotate('+n(ear*.85-6)+' 26 -38)');
 set(p,'hare-tail','transform','translate(0 '+n(bodyShift)+') rotate('+n(still?0:Math.sin(t/(run?190:700))*(travel?4:1.5))+' -84 -67)');
 const blink=sleep>.58||(!still&&(t+1560)%3500>3380);
 set(p,'hare-eye','opacity',blink?0:1);set(p,'hare-lid','opacity',blink?1:0);
 mouth(p,options.opening??(mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.15):0));
}
function apply(p,r,mode,t){
 const cycle=t/(mode==='run'?530:1450),lift=mode==='run'?flight(cycle):0;
 r.setAttribute('transform','translate(0 '+n(-lift)+')');
 pose(p,mode,t,{cycle});
}
g.UmtoHare=Object.freeze({pose,mouth,flight,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.hare=apply;
})(globalThis);

// Shared lion pose geometry, continuous body surfaces and expressive mouth.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),P=(x,y)=>({x,y});
const legs=[{"id":"hind-far","x":99,"y":-129,"rest":112,"ground":20,"rear":true,"near":false,"walk":0.5,"run":0.5},{"id":"front-far","x":-53,"y":-130,"rest":-38,"ground":21,"rear":false,"near":false,"walk":0.25,"run":0},{"id":"hind-near","x":111,"y":-133,"rest":108,"ground":28,"rear":true,"near":true,"walk":0,"run":0},{"id":"front-near","x":-105,"y":-129,"rest":-108,"ground":28,"rear":false,"near":true,"walk":0.75,"run":0.5}];
function geometry(l,fx=l.rest,fy=l.ground){
 const k=l.near?1:.81,x=l.x,y=l.y,dx=fx-l.rest,z=l.ground-fy;
 const j=l.rear?[
 {x,y,w:28*k},{x:x-13+dx*.26,y:y+36-z*.16,w:22*k},{x:x-27+dx*.45,y:y+69-z*.36,w:13.8*k},{x:fx+9,y:fy-43-z*.08,w:11.5*k},{x:fx+3,y:fy-27,w:12*k}
 ]:[
 {x,y,w:24*k},{x:x+4+dx*.23,y:y+38-z*.1,w:19*k},{x:x+9+dx*.5,y:y+70-z*.27,w:13.7*k},{x:fx+5,y:fy-43,w:10.8*k},{x:fx+1,y:fy-27,w:12.5*k}];
 const side=sign=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return P(q.x+sign*q.w*(i===j.length-1?1:vy/h),q.y-sign*q.w*(i===j.length-1?0:vx/h));});
 const left=side(-1),right=side(1).reverse();
 const curve=a=>a.slice(1).map((q,i)=>{const b=a[i],pre=a[i-1]||b,post=a[i+2]||q;return 'C'+xy(b.x+(q.x-pre.x)*.16,b.y+(q.y-pre.y)*.16)+' '+xy(q.x-(post.x-b.x)*.16,q.y-(post.y-b.y)*.16)+' '+xy(q.x,q.y);}).join('');
 const w=(l.id==='front-near'?1.20:1)*k;
 const sole=' C'+xy(fx-15*w,fy-24)+' '+xy(fx-28*w,fy-19)+' '+xy(fx-28*w,fy-6)+' Q'+xy(fx-28*w,fy)+' '+xy(fx-21*w,fy)+' Q'+xy(fx+4*w,fy+1.5)+' '+xy(fx+23*w,fy)+' Q'+xy(fx+28*w,fy-1)+' '+xy(fx+27*w,fy-8)+' Q'+xy(fx+27*w,fy-20)+' '+xy(right[0].x,right[0].y);
 const surface='M'+xy(left[0].x,left[0].y)+curve(left)+sole+curve(right)+'Q'+xy(x,y-17)+' '+xy(left[0].x,left[0].y)+'Z';
 const toes=[-18,-8,3].map(v=>'M'+xy(fx+v*w,fy-1.5)+' Q'+xy(fx+(v-1)*w,fy-7)+' '+xy(fx+(v+2)*w,fy-9)).join(' ');
 const highlight='M'+xy(fx-22*w,fy-10)+' Q'+xy(fx-8*w,fy-17)+' '+xy(fx+5*w,fy-13);
 const fold='M'+xy(j[2].x-7*k,j[2].y-2)+' Q'+xy(j[2].x,j[2].y+3)+' '+xy(j[2].x+7*k,j[2].y-1);
 return {surface,toes,highlight,fold};
}
const set=(parts,id,k,v)=>{const node=parts[id];if(node&&node.getAttribute(k)!==String(v))node.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{const a=clamp(v);return a*a*(3-2*a);};
function drawLeg(parts,l,fx,fy){
 const q=geometry(l,fx,fy),prefix='lion-'+l.id;
 for(const k of ['surface','fold','highlight','toes'])set(parts,prefix+'-'+k,'d',q[k]);
 if(l.near)set(parts,prefix+'-outline','d',q.surface);
}
function mouth(parts,amount,roar=false){
 const a=clamp(amount),open=a*(roar?38:22),y=59+open;
 set(parts,'lion-mouth-cavity','d','M-48 44Q-22 51 20 42Q'+xy(18,57+open)+' '+xy(0,61+open)+' Q'+xy(-24,68+open)+' '+xy(-39,58+open)+' Q'+xy(-49,51+open)+' -48 44Z');
 set(parts,'lion-chin','d',a>.035?'M-46 '+n(y-7)+' Q-22 '+n(y+6)+' 16 '+n(y-9)+' Q20 '+n(y+11)+' 0 '+n(y+15)+' Q-25 '+n(y+23)+' -41 '+n(y+8)+' Q-49 '+n(y+1)+' -46 '+n(y-7)+'Z':'M-48 44Q-24 59 20 42Q20 64 0 72Q-25 80-41 65Q-49 57-48 44Z');
 set(parts,'lion-mouth-cavity','opacity',smooth(a/.12));
 set(parts,'lion-tongue','d','M-35 '+n(51+open)+' Q-22 '+n(47+open)+' -8 '+n(51+open)+' Q5 '+n(48+open)+' 10 '+n(51+open)+' Q1 '+n(61+open)+' -16 '+n(61+open)+' Q-31 '+n(60+open)+' -35 '+n(51+open)+'Z');
 set(parts,'lion-tongue','opacity',smooth((a-.22)/.5));
 set(parts,'lion-fangs','opacity',roar?smooth((a-.3)/.4):.2*smooth((a-.6)/.4));
}
function gait(parts,mode,t,bob=0,weight=1,pawAngle=0){
 const moving=mode==='walk'||mode==='run',run=mode==='run',phase=t/(run?620:1450);
 for(const l of legs){
  let fx=l.rest,fy=l.ground-bob;
  if(moving){
   const step=g.UmtoMotion.stride(phase+(run?l.run:l.walk),run?.49:.67,run?30:15,run?18:9);
   fx-=step.x*weight;fy-=step.lift*weight;
  }
  if(l.id==='front-near'&&pawAngle){
   const rad=pawAngle*Math.PI/180,px=l.rest+104,py=l.ground+70;
   fx=-104+px*Math.cos(rad)-py*Math.sin(rad);
   fy=-70+px*Math.sin(rad)+py*Math.cos(rad)-bob;
  }
  drawLeg(parts,l,fx,fy);
 }
}
function apply(parts,root,mode,t){
 const run=mode==='run',walk=mode==='walk',moving=walk||run,roar=mode==='roar',sleep=mode==='sleep',phase=t/(run?620:1450)*2*Math.PI;
 const bob=moving?-(run?2.7:1.1)*(1-Math.cos(phase*2))/2:sleep?.7*Math.sin(t/920):.35*Math.sin(t/650);
 const growl=roar?Math.pow(Math.max(0,Math.sin(t/850)),.75):0;
 set(parts,'lion','transform','translate(0 '+n(bob)+')');
 gait(parts,mode,t,bob);
 set(parts,'lion-face','transform','translate(-89 '+n(-143+(sleep?8:0)-growl*4)+') rotate('+n(moving?Math.sin(phase)*1.3:growl*5+Math.sin(t/720)*.7)+' 0 22)');
 set(parts,'tail','transform','rotate('+n(Math.sin(t/(run?175:390))*(moving?6:3))+' 113 -118)');
 const blink=sleep||(t+670)%4500>4320;
 set(parts,'lion-eyes','opacity',blink?0:1);set(parts,'lion-sleep','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/95)+.28*Math.sin(t/47)),1.15):0;
 mouth(parts,roar?growl:speech,roar);
}
g.UmtoLion=Object.freeze({apply,mouth,gait});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lion=apply;
})(globalThis);

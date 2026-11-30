// Dedicated grey wolf pose: continuous leg contours and right-facing gait.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y);
const legs=[{"id":"hind-far","x":-38,"y":-70,"rest":-32,"ground":-3,"far":true,"rear":true,"walk":0.5,"run":0.5},{"id":"front-far","x":28,"y":-76,"rest":28,"ground":-3,"far":true,"rear":false,"walk":0.25,"run":0},{"id":"hind-near","x":-50,"y":-72,"rest":-47,"ground":0,"far":false,"rear":true,"walk":0,"run":0},{"id":"front-near","x":48,"y":-76,"rest":47,"ground":0,"far":false,"rear":false,"walk":0.75,"run":0.5}];
function geometry(l,fx=l.rest,fy=l.ground){
 const k=l.far?.8:1,x=l.x,y=l.y,dx=fx-l.rest,lift=l.ground-fy;
 const joints=l.rear?[
 {x,y,w:15.5*k},{x:x+10+dx*.22,y:y+18-lift*.12,w:12.7*k},
 {x:x+5+dx*.38,y:y+36-lift*.2,w:7.8*k},
 {x:fx-6,y:fy-19,w:4.1*k},{x:fx-2,y:fy-7,w:4.5*k}
 ]:[
 {x,y,w:12.3*k},{x:x-5+dx*.20,y:y+23-lift*.14,w:9.3*k},
 {x:x-2+dx*.55,y:y+42-lift*.30,w:5.7*k},
 {x:fx-3,y:fy-15,w:4.2*k},{x:fx-1.5,y:fy-7,w:4.6*k}
 ];
 const side=s=>joints.map((q,i)=>{const a=joints[Math.max(0,i-1)],b=joints[Math.min(joints.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,len=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===joints.length-1?1:vy/len),y:q.y-s*q.w*(i===joints.length-1?0:vx/len)}});
 const right=side(1),left=side(-1).reverse();
 const curve=points=>points.slice(1).map((p,i)=>{const q=points[i],a=points[i-1]||q,b=points[i+2]||p;return ' C'+xy(q.x+(p.x-a.x)*.145,q.y+(p.y-a.y)*.145)+' '+xy(p.x-(b.x-q.x)*.145,p.y-(b.y-q.y)*.145)+' '+xy(p.x,p.y)}).join('');
 const pt=q=>xy(q.x,q.y);
 const sole=' Q'+xy(fx+10*k,fy-7)+' '+xy(fx+10*k,fy-3)+' Q'+xy(fx+10*k,fy)+' '+xy(fx+7*k,fy)+' L'+xy(fx-7*k,fy)+' Q'+xy(fx-9*k,fy)+' '+xy(fx-9*k,fy-3)+' Q'+xy(fx-9*k,fy-6)+' '+pt(left[0]);
 const surface='M'+pt(right[0])+curve(right)+sole+curve(left)+' Q'+xy(x,y-9)+' '+pt(right[0])+'Z';
 const toes=[1.2,4.3,7.3].map(v=>'M'+xy(fx+v*k,fy-.6)+' Q'+xy(fx+(v+.5)*k,fy-2.4)+' '+xy(fx+(v-.4)*k,fy-4)).join(' ');
 const knee=joints[2],fold='M'+xy(knee.x-knee.w*.65,knee.y)+' Q'+xy(knee.x,knee.y+2)+' '+xy(knee.x+knee.w*.65,knee.y-.5);
 const light='M'+xy(fx-4*k,fy-5)+' Q'+xy(fx+1*k,fy-7)+' '+xy(fx+6*k,fy-5.5);
 return {surface,toes,fold,light};
}
const set=(p,id,key,value)=>{const el=p[id];if(el&&el.getAttribute(key)!==String(value))el.setAttribute(key,String(value));};
const clamp=a=>Math.max(0,Math.min(1,a));
function mouth(p,opening){
 const a=clamp(opening),y=10*a;
 set(p,'wolf-mouth-cavity','d','M94-59Q113-59 131-67Q130 '+n(-56+y)+' 115 '+n(-53+y)+' Q103 '+n(-50+y)+' 94-59Z');
 set(p,'wolf-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'wolf-jaw','d','M91-61Q100 '+n(-53+y)+' 115 '+n(-55+y)+' Q126 '+n(-58+y)+' 131-67 Q129 '+n(-52+y)+' 111 '+n(-51+y)+' Q97 '+n(-48+y)+' 91-61Z');
 set(p,'wolf-tooth','opacity',Math.max(0,(a-.3)*1.1));
 set(p,'wolf-tongue','d','M104 '+n(-54+y)+' Q116 '+n(-59+y)+' 122 '+n(-56+y)+' Q116 '+n(-52+y)+' 106 '+n(-51+y)+'Z');
 set(p,'wolf-tongue','opacity',Math.max(0,(a-.3)*1.25));
}
function pose(p,mode,t,options={}){
 const run=mode==='run',moving=run||mode==='walk',howl=mode==='howl',still=!!options.still;
 const effort=still?0:options.effort??(moving?1:0);
 const cycle=options.cycle??t/(run?620:1240),phase=cycle*Math.PI*2;
 const breath=still?0:.30*Math.sin(t/650),bob=moving?-(run?2.4:1.05)*(1-Math.cos(phase*2))*.5*effort:breath;
 // Leave the stage root's world coordinates, visibility and facing untouched.
 set(p,'wolf-body','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let x=l.rest,y=l.ground-bob;
  if(moving&&effort){
   const step=g.UmtoMotion.stride(cycle+(run?l.run:l.walk),run?.49:.66,run?15:8,run?11:5.3);
   x+=step.x*effort;y-=step.lift*effort;
  }
  const q=geometry(l,x,y),id='wolf-'+l.id;
  for(const key of ['surface','fold','light','toes'])set(p,id+'-'+key,'d',q[key]);
  if(!l.far)set(p,id+'-outline','d',q.surface);
 }
 const howlPhase=(t%5800)/5800,raise=howl?Math.sin(Math.PI*clamp(howlPhase*1.25))**2:0;
 const nod=still?0:moving?Math.sin(phase)*1.7*effort:Math.sin(t/740)*.65;
 set(p,'wolf-head','transform','rotate('+n(nod-raise*43)+' 49 -77)');
 set(p,'wolf-tail','transform','rotate('+n(still?0:Math.sin(t/(run?245:490))*(moving?4.1*effort+1:2))+' -59 -72)');
 const blink=(!still&&(t+1100)%4300>4125)||raise>.87;
 set(p,'wolf-eye','opacity',blink?0:1);set(p,'wolf-lid','opacity',blink?1:0);
 const talk=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/43)),1.15):0;
 mouth(p,howl?raise*.9:talk);
}
function apply(parts,root,mode,t){pose(parts,mode,t);}
g.UmtoWolf=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.wolf=apply;
})(globalThis);

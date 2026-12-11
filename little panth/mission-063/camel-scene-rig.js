// Single-humped dromedary: lateral four-beat walk, fast pace, articulated kneel and dialogue.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-56,"y":-166,"rest":-54,"ground":-5,"walk":0.5,"run":0.5,"kneel":-35},{"id":"front-far","rear":false,"far":true,"x":44,"y":-164,"rest":46,"ground":-5,"walk":0.6,"run":0.55,"kneel":22},{"id":"hind-near","rear":true,"far":false,"x":-76,"y":-168,"rest":-76,"ground":0,"walk":0,"run":0,"kneel":-56},{"id":"front-near","rear":false,"far":false,"x":65,"y":-168,"rest":70,"ground":0,"walk":0.1,"run":0.05,"kneel":44}];
function legGeometry(l,footX=l.rest,ground=l.ground,lower=0,bob=0){
 const k=l.far?.80:1,drop=108*lower+bob,fx=footX,fy=ground-drop,dx=fx-l.rest,z=l.ground-ground,x=l.x,y=l.y;
 const standing=l.rear?[
  {x,y,w:20.5*k},{x:x+10+dx*.16,y:y+31-z*.12,w:16.4*k},
  {x:x+18+dx*.38,y:mix(y,fy,.46),w:10.4*k},
  {x:x-7+dx*.62,y:mix(y,fy,.72),w:6.0*k},
  {x:fx-3,y:fy-18,w:4.85*k},{x:fx-1,y:fy-9,w:5.6*k}
 ]:[
  {x,y,w:17*k},{x:x-7+dx*.15,y:y+32-z*.14,w:12.2*k},
  {x:x+dx*.46+z*.12,y:mix(y,fy,.52),w:6.9*k},
  {x:mix(x,fx,.82)-2,y:mix(y,fy,.78),w:5.2*k},
  {x:fx-2,y:fy-18,w:4.9*k},{x:fx-1,y:fy-9,w:5.6*k}
 ];
 const kx=l.kneel,ky=l.ground-108;
 // Kneeling is an independently articulated folded pose, not a scaled standing animal.
 const folded=l.rear?[
  {x,y},{x:x+18,y:y+22},{x:x+32,y:ky-24},
  {x:x-9,y:ky-13},{x:kx-12,y:ky-10},{x:kx-1,y:ky-9}
 ]:[
  {x,y},{x:x-8,y:y+25},{x:x+23,y:ky-14},
  {x:x+7,y:ky-8},{x:kx+11,y:ky-10},{x:kx-1,y:ky-9}
 ];
 const j=standing.map((p,i)=>({x:mix(p.x,folded[i].x,lower),y:mix(p.y,folded[i].y-bob,lower),w:p.w*(1-(i===2||i===3?.08:0)*lower)}));
 // Retain an exact ground contact at the end of each foot.
 const ankle=j.at(-1),padX=mix(fx,kx,lower),padY=fy;
 ankle.x=padX-1;ankle.y=padY-9;
 const side=s=>j.map((q,i)=>{
  const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,d=Math.hypot(vx,vy)||1;
  return {x:q.x+s*q.w*(i===j.length-1?1:vy/d),y:q.y-s*q.w*(i===j.length-1?0:vx/d)};
 });
 const r=side(1),a=side(-1).reverse(),pt=q=>xy(q.x,q.y);
 const curve=pts=>pts.slice(1).map((v,i)=>{const q=pts[i],pre=pts[i-1]||q,post=pts[i+2]||v;return ' C'+xy(q.x+(v.x-pre.x)*.13,q.y+(v.y-pre.y)*.13)+' '+xy(v.x-(post.x-q.x)*.13,v.y-(post.y-q.y)*.13)+' '+pt(v);}).join('');
 const sole=' Q'+xy(padX+12*k,padY-7)+' '+xy(padX+13*k,padY-3)+' Q'+xy(padX+13*k,padY)+' '+xy(padX+9*k,padY)+' L'+xy(padX-8*k,padY)+' Q'+xy(padX-11*k,padY)+' '+xy(padX-11*k,padY-3)+' Q'+xy(padX-11*k,padY-7)+' '+pt(a[0]);
 const skin='M'+pt(r[0])+curve(r)+sole+curve(a)+' Q'+xy(x,y-13)+' '+pt(r[0])+'Z';
 const pad='M'+xy(padX-6*k,padY-9)+' Q'+xy(padX+2*k,padY-7)+' '+xy(padX+5*k,padY-9)+' Q'+xy(padX+13*k,padY-7)+' '+xy(padX+13*k,padY-3)+' Q'+xy(padX+13*k,padY)+' '+xy(padX+9*k,padY)+' L'+xy(padX-8*k,padY)+' Q'+xy(padX-11*k,padY)+' '+xy(padX-11*k,padY-3)+' Q'+xy(padX-11*k,padY-7)+' '+xy(padX-6*k,padY-9)+'Z';
 const toes='M'+xy(padX+2*k,padY-7)+' Q'+xy(padX+1*k,padY-3)+' '+xy(padX+2*k,padY)+' M'+xy(padX+8*k,padY-5)+' Q'+xy(padX+11*k,padY-5)+' '+xy(padX+11*k,padY-2);
 const joint=j[l.rear?3:2];
 const fold='M'+xy(joint.x-joint.w*.67,joint.y-1)+' Q'+xy(joint.x,joint.y+3.4)+' '+xy(joint.x+joint.w*.67,joint.y-1);
 const shine='M'+xy(padX-7*k,padY-4)+' Q'+xy(padX-2*k,padY-6)+' '+xy(padX+1*k,padY-4);
 return {skin,pad,toes,fold,shine};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const x=clamp(v);return x*x*(3-2*x);};
function mouth(p,opening){
 const a=clamp(opening||0),drop=a*8;
 set(p,'camel-mouth-cavity','d','M41 19Q57 24 70 17Q68 '+n(27+drop)+' 56 '+n(27+drop)+' Q48 '+n(28+drop)+' 41 19Z');
 set(p,'camel-mouth-cavity','opacity',Math.min(1,8*a));
 set(p,'camel-lower-jaw','d','M35 21Q52 '+n(27+drop)+' 70 17Q70 '+n(30+drop)+' 56 '+n(33+drop)+' Q43 '+n(34+drop)+' 35 26Z');
}
function pose(p,mode,t,options={}){
 const still=!!options.still,run=mode==='run',moving=run||mode==='walk',cycle=options.cycle??t/(run?820:1720),phase=cycle*Math.PI*2;
 const lower=mode==='kneel'?(still?1:ease((t-100)/1500)):0,weight=still?0:options.weight??(moving?1:0);
 const bob=still?0:moving?-(run?4:1.7)*(1-Math.cos(phase*2))*.5*weight:.33*Math.sin(t/910);
 const drop=108*lower+bob;
 set(p,'camel-assembly','transform','translate(0 '+n(drop)+')');
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(options.feet?.[l.id]){x=options.feet[l.id].x;y=options.feet[l.id].y;}else if(moving&&weight){
   // Camels normally favor a lateral gait: same-side legs follow each other.
   const step=g.UmtoMotion.stride(cycle+(run?l.run:l.walk),run?.48:.72,run?30:16,run?22:9);
   x+=step.x*weight*(options.direction??1);y-=step.lift*weight;
  }
  const q=legGeometry(l,x,y,lower,bob),id='camel-'+l.id;
  for(const k of ['skin','pad','toes','fold','shine'])set(p,id+'-'+k,'d',q[k]);
  if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:moving?Math.sin(phase-.45)*(run?3.5:1.8)*weight:.8*Math.sin(t/780);
 set(p,'camel-head','transform','translate(113 -267) rotate('+n(nod+lower*8+(options.headTilt??0))+')');
 set(p,'camel-tail','transform','rotate('+n(still?0:Math.sin(t/(run?310:710))*(moving?4.5:1.9)*(1-.55*lower))+' -97 -169)');
 set(p,'camel-ear-near','transform','rotate('+n(still?0:Math.sin(t/590)*1.8)+' -10 -19)');
 set(p,'camel-ear-far','transform','rotate('+n(still?0:Math.sin(t/710)*1.2)+' 5 -18)');
 const blink=!still&&(t+810)%4300>4115;
 set(p,'camel-eye','opacity',blink?0:1);set(p,'camel-lid','opacity',blink?1:0);
 const open=options.opening??(mode==='talk'?Math.pow(Math.max(0,.68*Math.sin(t/104)+.32*Math.sin(t/52)),1.1):0);
 mouth(p,open);
}
function apply(p,r,mode,t){r.setAttribute('transform','translate(0 0)');pose(p,mode,t);}
g.UmtoCamel=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.camel=apply;
})(globalThis);

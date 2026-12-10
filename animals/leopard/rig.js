// Reusable Indian leopard rig: moving rosette patterns and articulated feline poses.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y}),lerp=(a,b,t)=>pt(mix(a.x,b.x,t),mix(a.y,b.y,t));
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-57,"y":-99,"rest":-49,"ground":-5,"walk":0.5,"run":0.06,"sleepX":-30},{"id":"front-far","rear":false,"far":true,"x":36,"y":-98,"rest":43,"ground":-5,"walk":0.25,"run":0.52,"sleepX":91},{"id":"hind-near","rear":true,"far":false,"x":-72,"y":-101,"rest":-69,"ground":0,"walk":0,"run":0,"sleepX":-47},{"id":"front-near","rear":false,"far":false,"x":61,"y":-101,"rest":65,"ground":0,"walk":0.75,"run":0.45,"sleepX":111}];
function curve(points){
 return points.slice(1).map((v,i)=>{const q=points[i],pre=points[i-1]||q,post=points[i+2]||v;return ' C'+xy(q.x+(v.x-pre.x)*.15,q.y+(v.y-pre.y)*.15)+' '+xy(v.x-(post.x-q.x)*.15,v.y-(post.y-q.y)*.15)+' '+xy(v.x,v.y);}).join('');
}
function limb(l,fx=l.rest,fy=l.ground,drop=0,sleep=0,stretch=0){
 const k=l.far?.82:1,x=l.x+(l.rear?-stretch*.55:stretch*.55),y=l.y+drop,dx=fx-l.rest,lift=l.ground-fy;
 const stand=l.rear?[
 {x,y,w:25*k},{x:x+13+dx*.16,y:y+22-lift*.10,w:20*k},
 {x:x+20+dx*.42,y:mix(y,fy,.51),w:11.5*k},
 {x:fx-12,y:mix(y,fy,.77),w:7.4*k},{x:fx-4,y:fy-11,w:7.8*k}
 ]:[
 {x,y,w:20*k},{x:x-7+dx*.22,y:y+26-lift*.12,w:14.1*k},
 {x:x+dx*.48,y:mix(y,fy,.59),w:8.9*k},
 {x:fx-5,y:fy-23,w:6.1*k},{x:fx-2,y:fy-11,w:7.5*k}
 ];
 const a=l.sleepX,b=l.ground;
 const folded=l.rear?[
 {x,y},{x:x+15,y:y+15},{x:x+28,y:b-28},
 {x:a-22,y:b-13},{x:a-4,y:b-10}
 ]:[
 {x,y},{x:x-10,y:b-30},{x:x-2,y:b-17},
 {x:a-23,y:b-12},{x:a-2,y:b-10}
 ];
 const j=stand.map((p,i)=>({...p,x:mix(p.x,folded[i].x,sleep),y:mix(p.y,folded[i].y,sleep),w:p.w*(1-(i===2?.14:0)*sleep)}));
 const px=mix(fx,a,sleep),py=fy;
 j.at(-1).x=px-(l.rear?4:2);j.at(-1).y=py-11;
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return pt(q.x+s*q.w*(i===j.length-1?1:vy/z),q.y-s*q.w*(i===j.length-1?0:vx/z));});
 const r=side(1),left=side(-1).reverse(),at=q=>xy(q.x,q.y);
 const w=l.far?11.7:15,sole=' Q'+xy(px+w,py-10)+' '+xy(px+w,py-4)+' Q'+xy(px+w,py)+' '+xy(px+w-4,py)+' L'+xy(px-w+3,py)+' Q'+xy(px-w-1,py)+' '+xy(px-w-1,py-4)+' Q'+xy(px-w,py-9)+' '+at(left[0]);
 const skin='M'+at(r[0])+curve(r)+sole+curve(left)+' Q'+xy(x,y-13)+' '+at(r[0])+'Z';
 const toes=[2,6.5,11].map(v=>'M'+xy(px+v*k,py-.7)+' Q'+xy(px+(v+1)*k,py-3)+' '+xy(px+(v-.5)*k,py-6)).join(' ');
 const light='M'+xy(px-8*k,py-7)+' Q'+xy(px+1*k,py-10)+' '+xy(px+9*k,py-7);
 const knee=j[2],crease='M'+xy(knee.x-knee.w*.64,knee.y)+' Q'+xy(knee.x,knee.y+3)+' '+xy(knee.x+knee.w*.64,knee.y-.5);
 const paw='M'+xy(px-w,py-7)+' Q'+xy(px-4,py-10)+' '+xy(px+3,py-8)+' Q'+xy(px+w,py-8)+' '+xy(px+w+2,py-1)+' L'+xy(px+w+2,py+2)+' L'+xy(px-w-2,py+2)+'Z';
 return {skin,toes,light,crease,paw,j};
}
function bez(a,b,c,d,t){const p=lerp(a,b,t),q=lerp(b,c,t),r=lerp(c,d,t);return lerp(lerp(p,q,t),lerp(q,r,t),t);}
function tailGeometry(sway=0,sleep=0,drop=0){
 const start=pt(-91,-108+drop);
 const controls=[start,pt(-120,-105+drop),pt(-148,-86+drop),pt(-178,-76+drop),pt(-207,-66+drop),pt(-235,-86+sway*4+drop),pt(-231,-112+sway*5+drop)];
 const rest=[start,pt(-116,-29),pt(-151,-9),pt(-181,-9),pt(-207,-10),pt(-226,-12+sway),pt(-238,-8+sway)];
 const c=controls.map((p,i)=>lerp(p,rest[i],sleep));
 const center=t=>t<=.5?bez(c[0],c[1],c[2],c[3],2*t):bez(c[3],c[4],c[5],c[6],2*t-1);
 const left=[],right=[],marks=[];
 for(let i=0;i<=32;i++){
  const t=i/32,q=center(t),a=center(Math.max(0,t-.01)),b=center(Math.min(1,t+.01)),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1,w=mix(10.1,4.2,t);
  left.push(pt(q.x-dy/h*w,q.y+dx/h*w));right.push(pt(q.x+dy/h*w,q.y-dx/h*w));
 }
 for(let i=0;i<12;i++){
  const t=.085+i*.079,q=center(t),a=center(Math.max(0,t-.01)),b=center(Math.min(1,t+.01)),angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  marks.push('translate('+xy(q.x,q.y)+') rotate('+n(angle)+') scale('+n(1-.3*t)+')');
 }
 const r=right.slice().reverse(),tip=center(1),a=center(.98),dx=tip.x-a.x,dy=tip.y-a.y,len=Math.hypot(dx,dy)||1;
 const skin='M'+xy(left[0].x,left[0].y)+curve(left)+' Q'+xy(tip.x+dx/len*5,tip.y+dy/len*5)+' '+xy(r[0].x,r[0].y)+curve(r)+'Z';
 return {skin,marks,highlight:'M'+xy(left[2].x,left[2].y)+curve(left.slice(2,22))};
}
function markTransforms(j){
 const out=[];
 for(const [i,t,s] of [[0,.66,-.32],[0,.88,.48],[1,.4,-.30],[1,.75,.38],[2,.35,-.15],[2,.81,.18],[3,.35,-.10],[3,.8,.16]]){
  const a=j[i],b=j[i+1],p=lerp(a,b,t),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1,w=mix(a.w,b.w,t);
  out.push('translate('+xy(p.x+dy/h*w*s,p.y-dx/h*w*s)+') rotate('+n(Math.atan2(dy,dx)*180/Math.PI-90)+') scale('+n(Math.min(1,w/10))+')');
 }
 return out;
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,opening,roar=false){
 const a=clamp(opening||0),d=a*(roar?15:8);
 set(p,'leopard-mouth-cavity','d','M31 27Q52 31 70 22Q68 '+n(35+d)+' 49 '+n(37+d)+' Q37 '+n(36+d)+' 31 27Z');
 set(p,'leopard-mouth-cavity','opacity',Math.min(1,8*a));
 set(p,'leopard-jaw','d','M27 28Q47 '+n(35+d)+' 70 22Q71 '+n(37+d)+' 52 '+n(41+d)+' Q35 '+n(45+d)+' 26 34Z');
 set(p,'leopard-tooth','opacity',Math.max(0,(a-.25)*(roar?1.35:.7)));
 set(p,'leopard-tongue','d','M38 '+n(33+d)+' Q48 '+n(30+d)+' 58 '+n(33+d)+' Q52 '+n(40+d)+' 42 '+n(39+d)+'Z');
 set(p,'leopard-tongue','opacity',Math.max(0,(a-.38)*1.4));
}
function flight(cycle){const t=((cycle%1)+1)%1;for(const [a,b,h] of [[.31,.43,7],[.80,.94,12]])if(t>a&&t<b)return h*Math.sin(Math.PI*(t-a)/(b-a))**2;return 0;}
function pose(p,mode,t,options={}){
 const still=!!options.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,stalk=mode==='stalk'&&!still,moving=run||walk||stalk,cycle=options.cycle??t/(run?610:stalk?2150:1350),phase=cycle*Math.PI*2;
 const sleep=clamp(options.sleep??(mode==='sleep'?still?1:ease(t/950):0)),weight=still?0:(options.weight??1)*(1-sleep),low=stalk?14:0;
 const bob=still?0:moving?-(run?2.5:1)*(1-Math.cos(phase*2))*.5*weight:.32*Math.sin(t/830),drop=43*sleep+low+bob,stretch=run?Math.sin(phase)*4.2:0;
 const bodyTransform='translate(0 '+n(drop)+') scale('+n(1+stretch/230)+' 1)';
 set(p,'leopard-body','transform',bodyTransform);set(p,'leopard-torso-outline','transform',bodyTransform);
 const tail=tailGeometry(still?0:Math.sin(t/(run?230:620)),sleep,drop);
 for(const id of ['leopard-tail-skin','leopard-tail-clip-path'])set(p,id,'d',tail.skin);
 set(p,'leopard-tail-light','d',tail.highlight);
 for(let i=0;i<tail.marks.length;i++)set(p,'leopard-tail-mark-'+i,'transform',tail.marks[i]);
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(moving&&weight){
   const step=g.UmtoMotion.stride(cycle+(run?l.run:l.walk),run?.31:stalk?.77:.68,run?24:stalk?9:13,run?18:stalk?3.8:7.5);
   x+=(options.direction??1)*step.x*weight;y-=step.lift*weight;
  }
  // Scene-authored contact points are optional; previews retain the shared gait.
  if(options.feet?.[l.id])({x,y}=options.feet[l.id]);
  const q=limb(l,x,y,drop,sleep,stretch),id='leopard-'+l.id;
  for(const k of ['skin','toes','light','crease','paw'])set(p,id+'-'+k,'d',q[k]);
  set(p,id+'-clip-path','d',q.skin);
  if(!l.far)set(p,id+'-outline','d',q.skin);
  const marks=markTransforms(q.j);for(let i=0;i<marks.length;i++)set(p,id+'-mark-'+i,'transform',marks[i]);
 }
 const roar=mode==='roar'?Math.pow(Math.max(0,Math.sin(t/920)),1.4):0,nod=still?0:moving?Math.sin(phase)*(run?2.5:stalk?.6:1.3)*weight:Math.sin(t/840)*.65;
 set(p,'leopard-head','transform','translate('+xy(87+stretch*.5+sleep*13+low*.45,-124+drop+sleep*30+low*.4)+') rotate('+n(sleep*13+nod-roar*8)+' -10 8)');
 set(p,'leopard-ear-near','transform','rotate('+n(-sleep*9+(still?0:Math.sin(t/520)*1.4))+' -19 -29)');
 set(p,'leopard-ear-far','transform','rotate('+n(sleep*7+(still?0:Math.sin(t/650)*1))+' 24 -25)');
 const blink=sleep>.7||(!still&&(t+1000)%4200>4035);
 set(p,'leopard-eye','opacity',blink?0:1);set(p,'leopard-lid','opacity',blink?1:0);
 const open=options.opening??(mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):roar);
 mouth(p,open,mode==='roar');
}
function apply(p,r,m,t){
 const lift=m==='run'?flight(t/610):0;
 r.setAttribute('transform','translate(0 '+n(-lift)+')');
 pose(p,m,t);
}
g.UmtoLeopard=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.leopard=apply;
})(globalThis);

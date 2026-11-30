// Shared caprine geometry for the studio, bridge and well stories.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),pt=(x,y)=>({x,y});
const rest={"gn":{"x":47,"y":0},"grn":{"x":-47,"y":0},"gf":{"x":29,"y":-2.5},"grf":{"x":-30,"y":-2.5}};
function rotateHead(angle,x,y){const a=angle*Math.PI/180;return pt(26+x*Math.cos(a)-y*Math.sin(a),-74+x*Math.sin(a)+y*Math.cos(a));}
function limb(foot,front,far){
 const k=far?.80:1,x=front?(far?29:43):(far?-38:-52),y=front?-67:-66,dx=foot.x-(front?(far?29:47):(far?-30:-47)),lift=(far?-2.5:0)-foot.y,fx=foot.x,fy=foot.y;
 const j=front?[
  {x,y,w:12.6*k},{x:x-4+dx*.2,y:y+19-lift*.12,w:9.1*k},
  {x:x+1+dx*.5,y:fy-30-lift*.1,w:4.6*k},
  {x:fx-2,y:fy-12,w:3.7*k},{x:fx-1,y:fy-7,w:4.25*k}
 ]:[
  {x,y,w:17.1*k},{x:x+7+dx*.24,y:y+17-lift*.1,w:12.2*k},
  {x:x+13+dx*.42,y:fy-39-lift*.14,w:6.5*k},
  {x:fx-6,y:fy-23,w:4.15*k},{x:fx-1,y:fy-7,w:4.25*k}
 ];
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return pt(q.x+s*q.w*(i===j.length-1?1:vy/z),q.y-s*q.w*(i===j.length-1?0:vx/z));});
 const R=side(1),L=side(-1).reverse(),at=q=>xy(q.x,q.y);
 function curve(a){return a.slice(1).map((p,i)=>{const q=a[i],pre=a[i-1]||q,post=a[i+2]||p;return ' C'+xy(q.x+(p.x-pre.x)*.16,q.y+(p.y-pre.y)*.16)+' '+xy(p.x-(post.x-q.x)*.16,p.y-(post.y-q.y)*.16)+' '+at(p);}).join('');}
 const sole=' Q'+xy(fx+7*k,fy-6)+' '+xy(fx+7.5*k,fy-2)+' Q'+xy(fx+7.5*k,fy)+' '+xy(fx+5.5*k,fy)+' L'+xy(fx-6*k,fy)+' Q'+xy(fx-7.5*k,fy)+' '+xy(fx-7.5*k,fy-2)+' Q'+xy(fx-7*k,fy-6)+' '+at(L[0]);
 const surface='M'+at(R[0])+curve(R)+sole+curve(L)+' Q'+xy(x,y-12)+' '+at(R[0])+'Z';
 const hoof='M'+xy(fx-10*k,fy-8)+' Q'+xy(fx-1*k,fy-10)+' '+xy(fx+10*k,fy-8)+' L'+xy(fx+11*k,fy+2)+' L'+xy(fx-11*k,fy+2)+' Z';
 const split='M'+xy(fx+1*k,fy-7)+' Q'+xy(fx+.4*k,fy-3)+' '+xy(fx+1.3*k,fy);
 const knee=j[front?2:3],crease='M'+xy(knee.x-knee.w*.6,knee.y-.6)+' Q'+xy(knee.x,knee.y+1.6)+' '+xy(knee.x+knee.w*.6,knee.y-.3);
 return {surface,hoof,split,crease};
}
function geometry(feet,angle=0){
 const a=rotateHead(angle,-5,-9),b=rotateHead(angle,13,-20),c=rotateHead(angle,30,17),d=rotateHead(angle,19,28);
 // Long rib cage, raised withers and a deforming neck which follows the original head anchor.
 const trunk='M-80 -66 C-82 -83 -68 -94 -49 -95 C-32 -96 -14 -89 5 -92 Q'+xy(a.x-8,a.y-3)+' '+xy(a.x,a.y)+' C'+xy(a.x+4,a.y-10)+' '+xy(b.x-5,b.y)+' '+xy(b.x,b.y)+' Q'+xy(b.x+12,b.y+4)+' '+xy(c.x,c.y)+' C'+xy(c.x+3,c.y+8)+' '+xy(d.x+15,d.y+6)+' 54 -37 Q38 -31 23 -39 C7 -33 -17 -34 -33 -41 Q-49 -36 -62 -43 Q-79 -50 -80 -66 Z';
 const gn=limb(feet.gn,true,false),rn=limb(feet.grn,false,false),gf=limb(feet.gf,true,true),rf=limb(feet.grf,false,true),body=trunk+gn.surface+rn.surface;
 const c1=rotateHead(angle,1,12),c2=rotateHead(angle,29,30);
 const collar='M'+xy(c1.x,c1.y)+' Q'+xy((c1.x+c2.x)/2-2,(c1.y+c2.y)/2+10)+' '+xy(c2.x,c2.y)+' L'+xy(c2.x,c2.y+5)+' Q'+xy((c1.x+c2.x)/2-2,(c1.y+c2.y)/2+15)+' '+xy(c1.x-1,c1.y+5)+' Z';
 return {body,gn,rn,gf,rf,collar,pendant:pt((c1.x+c2.x)/2-2,(c1.y+c2.y)/2+12)};
}
const set=(p,id,k,v)=>{const el=p[id];if(el&&el.getAttribute(k)!==String(v))el.setAttribute(k,String(v));};
function drawGeometry(p,feet,angle){
 const a=geometry(feet,angle);
 for(const id of ['goat-body','goat-outline-shape','goat-clip-shape'])set(p,id,'d',a.body);
 set(p,'goat-far-front','d',a.gf.surface);set(p,'goat-far-back','d',a.rf.surface);
 set(p,'goat-far-hooves','d',a.gf.hoof+a.rf.hoof);
 set(p,'goat-near-hooves','d',a.gn.hoof+a.rn.hoof);
 set(p,'goat-hoof-splits','d',a.gn.split+a.rn.split);
 set(p,'goat-joint-creases','d',a.gn.crease+a.rn.crease);
 set(p,'goat-collar-band','d',a.collar);
 const root=p['goat-body'].parentNode;
 for(const [key,shape] of [['front-near',a.gn.surface],['back-near',a.rn.surface]]){
  const el=root.querySelector('[data-leg="'+key+'"]');if(el)el.setAttribute('d',shape);
 }
 return a.pendant;
}
function mouth(p,opening){
 const a=Math.max(0,Math.min(1,opening||0)),drop=7.5*a;
 set(p,'goat-mouth','d','M49 20Q63 25 76 18Q72 '+n(28+drop)+' 59 '+n(26+drop)+' Q52 '+n(25+drop)+' 49 20Z');
 set(p,'goat-mouth','opacity',Math.min(1,a*8));
 set(p,'goat-jaw','transform','rotate('+n(10*a)+' 44 21)');
}
function preview(p,root,mode,t){
 const moving=mode==='walk'||mode==='run',run=mode==='run',graze=mode==='graze',talk=mode==='talk',phase=t/(run?630:1320);
 const bob=moving?-(run?2.2:.85)*(1-Math.cos(phase*Math.PI*4))*.5:.25*Math.sin(t/790);
 root.setAttribute('transform','translate(0 '+n(bob)+')');
 const feet={};
 for(const [key,shift,trot] of [['gn',.75,.5],['grn',0,0],['gf',.25,0],['grf',.5,.5]]){
  const base=rest[key],step=moving?g.UmtoMotion.stride(phase+(run?trot:shift),run?.48:.68,run?17:10,run?12:6):{x:0,lift:0};
  feet[key]=pt(base.x+step.x,base.y-step.lift-bob);
 }
 const dip=graze?57*Math.pow(Math.max(0,Math.sin(t/1100)),.78):0;
 const angle=dip+(moving?Math.sin(phase*Math.PI*2)*2.2:Math.sin(t/670)*.8)+(talk?Math.sin(t/290)*.9:0);
 const pendant=drawGeometry(p,feet,angle);
 root.querySelector('[data-head]').setAttribute('transform','translate(26 -74) rotate('+n(angle)+')');
 root.querySelector('[data-tail]').setAttribute('transform','rotate('+n(Math.sin(t/410)*(moving?4:2.6))+' -67 -68)');
 set(p,'goat-bell-pendant','transform','translate('+xy(pendant.x-44,pendant.y+48)+') rotate('+n(Math.sin(t/310)*(moving?4:1))+' 44 -48)');
 set(p,'goat-ear-near','transform','rotate('+n(Math.sin(t/510)*(moving?3:1.3))+' 15 -16)');
 set(p,'goat-ear-far','transform','rotate('+n(-Math.sin(t/610)*1.2)+' 39 -24)');
 const blink=(t+1520)%3970>3830;
 for(const id of ['goat-eye','goat-pupil','goat-glint'])set(p,id,'opacity',blink?0:1);
 set(p,'goat-lid','opacity',blink?1:0);
 const o=talk?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.1):graze&&dip>32?.18+.15*Math.sin(t/130):0;
 mouth(p,o);
}
g.UmtoGoat=Object.freeze({drawGeometry,mouth,preview});
})(globalThis);

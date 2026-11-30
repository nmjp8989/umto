// Chestnut foal: narrow juvenile legs, rounded expressive head, playful jumps and bouncy gait.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-63,"y":-129,"rest":-65,"ground":-5,"walk":0.5,"trot":0.5,"run":0.64},{"id":"fore-far","rear":false,"far":true,"x":42,"y":-125,"rest":42,"ground":-5,"walk":0.25,"trot":0,"run":0.14},{"id":"hind-near","rear":true,"far":false,"x":-78,"y":-133,"rest":-78,"ground":0,"walk":0,"trot":0,"run":0.52},{"id":"fore-near","rear":false,"far":false,"x":57,"y":-126,"rest":57,"ground":0,"walk":0.75,"trot":0.5,"run":0}];
function curve(points){
 return points.slice(1).map((q,i)=>{const p=points[i],a=points[i-1]||p,b=points[i+2]||q;return ' C'+xy(p.x+(q.x-a.x)*.135,p.y+(q.y-a.y)*.135)+' '+xy(q.x-(b.x-p.x)*.135,q.y-(b.y-p.y)*.135)+' '+xy(q.x,q.y);}).join('');
}
function limb(l,fx=l.rest,fy=l.ground){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.rest,lift=l.ground-fy;
 const joints=l.rear?[
 {x,y,w:21*k},{x:x+15*k+dx*.16,y:y+32*k-lift*.11,w:15*k},
 {x:x-10*k+dx*.38,y:fy-56*k,w:7*k},
 {x:fx-5*k,y:fy-22*k,w:4.7*k},{x:fx,y:fy-11*k,w:5.4*k}
 ]:[
 {x,y,w:14*k},{x:x-8*k+dx*.19,y:y+30*k-lift*.13,w:10*k},
 {x:x+2*k+dx*.48,y:fy-53*k,w:5.9*k},
 {x:fx-4*k,y:fy-23*k,w:4.7*k},{x:fx,y:fy-11*k,w:5.2*k}
 ];
 const sides=s=>joints.map((q,i)=>{const a=joints[Math.max(0,i-1)],b=joints[Math.min(4,i+1)],dx=b.x-a.x,dy=b.y-a.y,z=Math.hypot(dx,dy)||1;return pt(q.x+s*q.w*(i===4?1:dy/z),q.y-s*q.w*(i===4?0:dx/z));});
 const a=sides(1),b=sides(-1).reverse(),P=q=>xy(q.x,q.y);
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+8*k,fy-8*k)+' '+xy(fx+8*k,fy-3*k)+' Q'+xy(fx+8*k,fy)+' '+xy(fx+5*k,fy)+' L'+xy(fx-8*k,fy)+' Q'+xy(fx-11*k,fy)+' '+xy(fx-10*k,fy-5*k)+' Q'+xy(fx-8*k,fy-9*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-15*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-6*k,fy-11*k)+' Q'+xy(fx,fy-8*k)+' '+xy(fx+6*k,fy-11*k)+' Q'+xy(fx+8*k,fy-8*k)+' '+xy(fx+8*k,fy-3*k)+' Q'+xy(fx+8*k,fy)+' '+xy(fx+5*k,fy)+' L'+xy(fx-8*k,fy)+' Q'+xy(fx-11*k,fy)+' '+xy(fx-10*k,fy-5*k)+' Q'+xy(fx-8*k,fy-9*k)+' '+xy(fx-6*k,fy-11*k)+'Z';
 const q=joints[2],r=joints[3],crease='M'+xy(q.x-q.w*.7,q.y-2*k)+' Q'+xy(q.x,q.y+3*k)+' '+xy(q.x+q.w*.66,q.y-1*k);
 const light='M'+xy(joints[1].x-4*k,joints[1].y)+' Q'+xy(q.x-2.5*k,q.y-4*k)+' '+xy(q.x-2.5*k,q.y+2*k)+' Q'+xy(r.x-2*k,r.y-2*k)+' '+xy(fx-2*k,fy-13*k);
 const hoofLight='M'+xy(fx-6*k,fy-7*k)+' Q'+xy(fx,fy-5*k)+' '+xy(fx+5*k,fy-7*k);
 return {skin,hoof,crease,light,hoofLight};
}
function neckGeometry(graze=0,neigh=0,sway=0){
 const a=pt(52,-126),b=pt(mix(62,82,graze),mix(-155,-145,graze)),c=pt(mix(69,107,graze),mix(-176,-99,graze)-neigh*10),d=pt(87+graze*25+sway,-186+graze*129-neigh*12);
 const at=t=>{const v=1-t;return pt(v*v*v*a.x+3*v*v*t*b.x+3*v*t*t*c.x+t*t*t*d.x,v*v*v*a.y+3*v*v*t*b.y+3*v*t*t*c.y+t*t*t*d.y);};
 const edges=t=>{const q=at(t),p=at(Math.max(0,t-.006)),r=at(Math.min(1,t+.006)),dx=r.x-p.x,dy=r.y-p.y,h=Math.hypot(dx,dy)||1,w=mix(27,16,t**.65);return [pt(q.x-dy/h*w,q.y+dx/h*w),pt(q.x+dy/h*w,q.y-dx/h*w)];};
 const l=[],r=[],shine=[];for(let i=0;i<=24;i++){const e=edges(i/24),q=at(i/24);l.push(e[0]);r.push(e[1]);if(i>=3&&i<=21)shine.push(pt(mix(e[1].x,q.x,.3),mix(e[1].y,q.y,.3)));}
 const rr=r.slice().reverse(),skin='M'+xy(l[0].x,l[0].y)+curve(l)+' L'+xy(rr[0].x,rr[0].y)+curve(rr)+'Z';
 const inner=[],outer=[];for(let i=0;i<=17;i++){const t=.13+.86*i/17,q=at(t),e=edges(t)[1],vx=e.x-q.x,vy=e.y-q.y,h=Math.hypot(vx,vy)||1,L=7+5.2*Math.sin(Math.PI*i/17)+(i%2?2.2:0);inner.push(pt(e.x-vx/h*4.5,e.y-vy/h*4.5));outer.push(pt(e.x+vx/h*L,e.y+vy/h*L));}
 const rev=outer.reverse(),mane='M'+xy(inner[0].x,inner[0].y)+curve(inner)+' L'+xy(rev[0].x,rev[0].y)+rev.slice(1).map(q=>' L'+xy(q.x,q.y)).join('')+'Z';
 const detail='M'+xy(shine[0].x,shine[0].y)+curve(shine);
 return {skin,mane,detail,head:d};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);const d=a*6;
 set(p,'foal-mouth-cavity','d','M26 37Q42 43 54 34Q57 '+n(46+d)+' 44 '+n(49+d)+' Q30 '+n(49+d)+' 26 37Z');
 set(p,'foal-mouth-cavity','opacity',Math.min(1,a*8));set(p,'foal-jaw','transform','rotate('+n(a*10)+' 24 37)');set(p,'foal-tooth','opacity',Math.max(0,(a-.28)*1.25));
}
function suspension(cycle,mode){
 const u=((cycle%1)+1)%1;
 if(mode==='trot'){for(const [a,b] of [[.43,.50],[.93,1]])if(u>a&&u<b)return 3.5*Math.sin(Math.PI*(u-a)/(b-a))**2;}
 if(mode==='run'){for(const [a,b,h] of [[.30,.36,5],[.78,.86,10]])if(u>a&&u<b)return h*Math.sin(Math.PI*(u-a)/(b-a))**2;}
 return 0;
}
function pose(p,mode,t,o={}){
 const still=!!o.still,walk=mode==='walk'&&!still,trot=mode==='trot'&&!still,run=mode==='run'&&!still,travel=walk||trot||run;
 const cycle=o.cycle??t/(run?480:trot?690:1190),phase=cycle*Math.PI*2,weight=still?0:o.weight??1;
 const graze=clamp(o.graze??(mode==='graze'?still?1:ease((t-80)/1250):0));
 const neigh=mode==='neigh'?(still?.8:Math.sin(Math.PI*((t%4200)/4200))**2):0;
 const alert=mode==='alert'?ease(t/600):0;
 const kick=mode==='kick'?(still?1:Math.sin(Math.PI*Math.min(1,Math.max(0,((t%1800)-220)/880)))**2):0;
 const ju=still?.42:(t%1550)/1550;
 const jump=mode==='jump';
 const air=jump&&ju>.20&&ju<.67?36*Math.sin(Math.PI*(ju-.20)/.47)**2:0;
 const crouch=jump?ju<.20?10*Math.sin(Math.PI*ju/.20)**2:ju>.67&&ju<.85?9*Math.sin(Math.PI*(ju-.67)/.18)**2:0:0;
 const tuck=air/36;
 const bob=jump?crouch:still?0:travel?-(Math.sin(phase*2)**2)*(run?3:trot?2:1)*weight:.35*Math.sin(t/850);
 set(p,'foal-assembly','transform','scale(.68 .74) translate(0 '+n(bob)+')');
 const ng=neckGeometry(graze,Math.max(neigh,alert*.6),still?0:travel?Math.sin(phase)*1.8:Math.sin(t/710)*.7);
 for(const id of ['foal-neck-outline','foal-neck-skin'])set(p,id,'d',ng.skin);
 set(p,'foal-neck-light','d',ng.detail);set(p,'foal-mane-path','d',ng.mane);
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(travel){const s=g.UmtoMotion.stride(cycle+l[run?'run':trot?'trot':'walk'],run?.30:trot?.43:.7,run?30:trot?18:12,run?25:trot?13:7);x+=(o.direction??1)*s.x*weight;y-=s.lift*weight;}
  if(l.rear&&!l.far){x-=kick*42;y-=kick*26;}else if(l.rear){x+=kick*5;}
  if(jump){x+=tuck*(l.rear?-17:24)*(l.far?.85:1);y-=tuck*(l.rear?15:23);}
  const q=limb(l,x,y-bob),id='foal-'+l.id;
  for(const k of ['skin','hoof','crease','light'])set(p,id+'-'+k,'d',q[k]);set(p,id+'-hoof-light','d',q.hoofLight);
  if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:travel?Math.sin(phase)*1.5:Math.sin(t/790)*.85;
 set(p,'foal-head','transform','translate('+xy(ng.head.x,ng.head.y)+') rotate('+n(graze*20-neigh*10-alert*12+kick*5-tuck*7+nod)+ ' -9 0) scale(1.04 1.12)');
 const ear=still?0:Math.sin(t/370)*(travel?5.5:2.8);
 set(p,'foal-ear-near','transform','translate(-14 -15) rotate('+n(-10+ear-graze*10-neigh*7-alert*14)+') scale(.98 .59) translate(14 15)');
 set(p,'foal-ear-far','transform','translate(7 -16) rotate('+n(12-ear*.7-graze*7+alert*14)+') scale(.93 .57) translate(-7 16)');
 set(p,'foal-tail','transform','rotate('+n(still?0:Math.sin(t/(travel?170:520))*(travel?10:4)-kick*15-(run?10:0)-tuck*12)+' -103 -145)');
 const blink=!still&&(t+1050)%4250>4090;set(p,'foal-eye','opacity',blink?0:1);set(p,'foal-lid','opacity',blink?1:0);
 set(p,'foal-nostril','transform','translate(46 25) scale('+n(1+neigh*.14)+') translate(-46 -25)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.12):neigh*Math.max(0,Math.sin(t/125))**.65;
 mouth(p,o.opening??Math.max(voice,graze*.32*Math.sin(t/110)**2));
 return .74*(jump?air:suspension(cycle,run?'run':trot?'trot':'idle'));
}
function apply(p,r,m,t){const lift=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-lift)+')');}
g.UmtoFoal=Object.freeze({pose,mouth,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs["foal"]=apply;
})(globalThis);

// Sarus crane: articulated long neck, wading legs, unfolded wings and extended flight pose.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y});
const legs=[{"id":"far","hipX":-8,"hipY":-166,"rest":-11,"ground":-5,"phase":0.5,"far":true},{"id":"near","hipX":13,"hipY":-167,"rest":16,"ground":0,"phase":0,"far":false}];
function leg(l,fx=l.rest,fy=l.ground,bob=0,air=0){
 const k=l.far?.82:1,x=l.hipX,y=l.hipY+bob,ax=fx,ay=fy-6*k,dx=fx-l.rest;
 const hX=mix(x-11+dx*.43,x-63,air),hY=mix(y+(ay-y)*.53,y+13,air);
 const foot='M'+xy(x,y)+' C'+xy(x-2,y+25)+' '+xy(hX+4,hY-11)+' '+xy(hX,hY)+' Q'+xy(hX-4,hY+9)+' '+xy(ax,ay);
 const t=air;
 const toes=[
 'M'+xy(ax,ay)+' Q'+xy(ax+mix(10,-9,t)*k,ay+4*k)+' '+xy(ax+mix(27,-24,t)*k,fy),
 'M'+xy(ax,ay)+' Q'+xy(ax+mix(8,-7,t)*k,fy+1*k)+' '+xy(ax+mix(16,-18,t)*k,fy+2*k),
 'M'+xy(ax,ay)+' Q'+xy(ax+mix(4,-4,t)*k,ay-1*k)+' '+xy(ax+mix(17,-19,t)*k,fy-5*k),
 'M'+xy(ax,ay)+' Q'+xy(ax+mix(-6,4,t)*k,fy-1*k)+' '+xy(ax+mix(-11,8,t)*k,fy-2*k)
 ].join(' ');
 const joint='M'+xy(hX-2.5*k,hY-2)+' Q'+xy(hX,hY+1.8)+' '+xy(hX+2.7*k,hY);
 let scales='';
 for(let i=0;i<6;i++){const u=.2+i*.12,qx=mix(hX,ax,u),qy=mix(hY,ay,u);scales+=' M'+xy(qx-2.2*k,qy)+' Q'+xy(qx,qy+1.25*k)+' '+xy(qx+2.3*k,qy);}
 return {foot,toes,joint,scales};
}
function neckGeometry(headX=77,headY=-285,bob=0,fly=0,bend=0){
 const a=pt(41,-160+bob),b=pt(mix(78,98,fly),mix(-182+bob,-176+bob,fly)),c=pt(mix(44,headX-48,fly)+bend,mix(headY+55,headY+3,fly)),d=pt(headX-6,headY+6);
 const point=t=>{const v=1-t;return pt(v*v*v*a.x+3*v*v*t*b.x+3*v*t*t*c.x+t*t*t*d.x,v*v*v*a.y+3*v*v*t*b.y+3*v*t*t*c.y+t*t*t*d.y);};
 function edges(t){const q=point(t),p=point(Math.max(0,t-.008)),r=point(Math.min(1,t+.008)),vx=r.x-p.x,vy=r.y-p.y,h=Math.hypot(vx,vy)||1,w=mix(22,10.8,Math.pow(t,.46));return [pt(q.x-vy/h*w,q.y+vx/h*w),pt(q.x+vy/h*w,q.y-vx/h*w)];}
 function curve(points){return points.slice(1).map((q,i)=>{const p=points[i],pre=points[i-1]||p,post=points[i+2]||q;return ' C'+xy(p.x+(q.x-pre.x)*.15,p.y+(q.y-pre.y)*.15)+' '+xy(q.x-(post.x-p.x)*.15,q.y-(post.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
 function surface(start,end,count){const l=[],r=[];for(let i=0;i<=count;i++){const e=edges(mix(start,end,i/count));l.push(e[0]);r.push(e[1]);}r.reverse();return 'M'+xy(l[0].x,l[0].y)+curve(l)+' L'+xy(r[0].x,r[0].y)+curve(r)+'Z';}
 const hl=[];for(let i=0;i<=10;i++){let t=.14+i*.061,e=edges(t),q=point(t);hl.push(pt(mix(e[0].x,q.x,.26),mix(e[0].y,q.y,.26)));}
 return {skin:surface(0,1,24),red:surface(.67,1,10),shine:'M'+xy(hl[0].x,hl[0].y)+curve(hl)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'crane-beak-cavity','d','M22-5L85 1L'+xy(24+57*Math.cos(a*.21),4+57*Math.sin(a*.21))+' L24 4Z');set(p,'crane-beak-cavity','opacity',Math.min(1,a*8));set(p,'crane-lower-beak','transform','rotate('+n(a*13)+' 22 -3)');}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,walking=mode==='walk'&&!still,cycle=o.cycle??t/1670,phase=cycle*Math.PI*2;
 const air=clamp(o.air??(fly?(still?1:ease(t/550)):0)),forage=mode==='forage'?still?1:(1-Math.cos(t/950))*.5:0,call=mode==='call'?Math.sin(Math.PI*Math.min(1,(t%4500)/3100))**2:0;
 const bob=still?0:walking?-1.25*Math.sin(phase*2)**2:.28*Math.sin(t/850);
 const headX=mix(77+forage*17+call*2,147,air),headY=mix(-285+bob+forage*159-call*14,-171+bob,air),bend=forage*24;
 const ng=neckGeometry(headX,headY,bob,air,bend);
 for(const id of ['crane-neck-edge','crane-neck-skin'])set(p,id,'d',ng.skin);
 set(p,'crane-neck-red','d',ng.red);set(p,'crane-neck-light','d',ng.shine);
 set(p,'crane-head','transform','translate('+xy(headX,headY)+') rotate('+n(forage*43-call*9+(walking?Math.sin(phase)*1.15:0)*(1-air))+')');
 const tr='translate(0 '+n(bob)+')';
 set(p,'crane-body','transform',tr);set(p,'crane-tail','transform',tr+' rotate('+n(still?0:Math.sin(t/590)*(walking?1.7:.6))+' -68 -165)');
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(walking){const s=g.UmtoMotion.stride(cycle+l.phase,.69,19,13);x+=(o.direction??1)*s.x;y-=s.lift;}
  x=mix(x,-155+(l.far?15:0),air);y=mix(y,-150+(l.far?-7:5)+bob,air);
  const q=leg(l,x,y,bob,air),id='crane-leg-'+l.id;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.foot+' '+q.toes);
  for(const k of ['joint','scales'])set(p,id+'-'+k,'d',q[k]);
 }
 const a=flap?Math.sin(t/255):0,lag=flap?Math.sin(t/255-.27):0;
 set(p,'crane-folded-wing','opacity',n(1-air));
 set(p,'crane-flight-near','opacity',n(air));set(p,'crane-flight-far','opacity',n(air*.88));
 set(p,'crane-flight-near','transform','translate('+xy(17,-178+bob)+') rotate('+n(18+64*a)+') scale('+n(.63+.37*air)+' '+n(.72+.28*Math.abs(Math.cos(flap?t/255:0)))+')');
 set(p,'crane-flight-far','transform','translate('+xy(11,-182+bob)+') rotate('+n(-19-55*lag)+') scale(.84 .83)');
 const blink=!still&&(t+990)%4200>4040;
 set(p,'crane-eye','opacity',blink?0:1);set(p,'crane-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):0;
 mouth(p,o.opening??Math.max(speech,call*.92));
}
function apply(p,r,m,t){const a=m==='fly'||m==='glide'?ease(t/550):0;r.setAttribute('transform','translate(0 '+n(-40*a+(m==='fly'?Math.sin(t/255)*3*a:0))+')');pose(p,m,t);}
g.UmtoCrane=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.crane=apply;
})(globalThis);

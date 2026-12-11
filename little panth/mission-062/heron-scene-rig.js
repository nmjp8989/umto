// Grey heron: continuous S-neck, quick fishing strike, tucked-neck flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y}),lerp=(a,b,t)=>pt(mix(a.x,b.x,t),mix(a.y,b.y,t));
const legs=[{"id":"far","x":-13,"y":-133,"rest":-15,"ground":-4,"phase":0.5,"far":true},{"id":"near","x":10,"y":-135,"rest":14,"ground":0,"phase":0,"far":false}];
function legGeometry(l,fx=l.rest,fy=l.ground,bob=0,air=0){
 const k=l.far?.8:1,x=l.x,y=l.y+bob,ax=fx,ay=fy-4*k,dx=fx-l.rest;
 const hx=mix(x-13+dx*.38,x-60,air),hy=mix(y+(ay-y)*.52,y+13,air);
 const skin='M'+xy(x,y)+' C'+xy(x-4,y+21)+' '+xy(hx+3,hy-10)+' '+xy(hx,hy)+' Q'+xy(hx-3,hy+9)+' '+xy(ax,ay);
 const toes=[ [25,0], [15,1.5],[18,-6],[-10,-1.2] ].map(([ex,ey],i)=>{
 const tx=mix(ex,-ex,air)*k,ty=ey*k;
 return 'M'+xy(ax,ay)+' Q'+xy(ax+tx*.45,ay+3*k)+' '+xy(ax+tx,fy+ty);
 }).join(' ');
 let scales='';for(let i=0;i<5;i++){const t=.23+i*.14,xx=mix(hx,ax,t),yy=mix(hy,ay,t);scales+=' M'+xy(xx-1.9*k,yy)+' Q'+xy(xx,yy+1.15*k)+' '+xy(xx+2*k,yy);}
 return {skin,toes,scales,joint:'M'+xy(hx-2.4*k,hy-1)+' Q'+xy(hx,hy+2)+' '+xy(hx+2.4*k,hy)};
}
function curve(points){
 return points.slice(1).map((q,i)=>{const p=points[i],a=points[i-1]||p,b=points[i+2]||q;return ' C'+xy(p.x+(q.x-a.x)*.135,p.y+(q.y-a.y)*.135)+' '+xy(q.x-(b.x-p.x)*.135,q.y-(b.y-p.y)*.135)+' '+xy(q.x,q.y);}).join('');
}
function neckGeometry(fish=0,air=0,bob=0,sway=0){
 // Resting sigmoid, forward strike, and folded flight neck are independent
 // matched centerlines. The sampled tapered surface follows their blend.
 const standing=[pt(40,-132),pt(66,-157),pt(62,-181),pt(43,-208),pt(39,-227),pt(55,-246),pt(78,-249)];
 const strike=[pt(40,-132),pt(72,-143),pt(93,-137),pt(105,-123),pt(121,-104),pt(136,-88),pt(145,-78)];
 const tucked=[pt(40,-132),pt(57,-139),pt(57,-152),pt(39,-169),pt(38,-182),pt(52,-187),pt(77,-184)];
 const nodes=standing.map((a,i)=>{const p=lerp(lerp(a,strike[i],fish),tucked[i],air);return pt(p.x+sway*i/6,p.y+bob);});
 const center=t=>{
 const j=Math.min(nodes.length-2,Math.floor(t*(nodes.length-1))),u=t*(nodes.length-1)-j,a=nodes[Math.max(0,j-1)],b=nodes[j],c=nodes[j+1],d=nodes[Math.min(nodes.length-1,j+2)];
 const u2=u*u,u3=u2*u;
 return pt(.5*((2*b.x)+(-a.x+c.x)*u+(2*a.x-5*b.x+4*c.x-d.x)*u2+(-a.x+3*b.x-3*c.x+d.x)*u3),.5*((2*b.y)+(-a.y+c.y)*u+(2*a.y-5*b.y+4*c.y-d.y)*u2+(-a.y+3*b.y-3*c.y+d.y)*u3));
 };
 const left=[],right=[],shine=[],stripe=[];
 for(let i=0;i<=36;i++){
 const t=i/36,q=center(t),a=center(Math.max(0,t-.009)),b=center(Math.min(1,t+.009)),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1,w=mix(20.5,8.6,t**.57);
 const l=pt(q.x-dy/h*w,q.y+dx/h*w),r=pt(q.x+dy/h*w,q.y-dx/h*w);
 left.push(l);right.push(r);
 if(i>=4&&i<=31){shine.push(lerp(l,q,.28));stripe.push(lerp(r,q,.25));}
 }
 const rr=right.reverse(),skin='M'+xy(left[0].x,left[0].y)+curve(left)+' L'+xy(rr[0].x,rr[0].y)+curve(rr)+'Z';
 return {skin,shine:'M'+xy(shine[0].x,shine[0].y)+curve(shine),stripe:'M'+xy(stripe[0].x,stripe[0].y)+curve(stripe),head:nodes.at(-1)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function strike(t){
 const u=((t%1)+1)%1;
 if(u<.32)return .28*ease(u/.32);
 if(u<.47)return mix(.28,1,ease((u-.32)/.15));
 if(u<.56)return 1;
 return 1-ease((u-.56)/.44);
}
function mouth(p,a){a=clamp(a||0);const angle=a*23,rad=angle*Math.PI/180,tipX=25+67*Math.cos(rad)-3*Math.sin(rad),tipY=-3+67*Math.sin(rad)+3*Math.cos(rad);set(p,'heron-cavity','d','M25-3L92 0L'+xy(tipX,tipY)+' Q'+xy(49,7+a*9)+' 25 5Z');set(p,'heron-cavity','opacity',Math.min(1,a*12));set(p,'heron-lower-bill','transform','rotate('+n(angle)+' 25 -3)');}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,walk=mode==='walk'&&!still,cycle=o.cycle??t/1590,phase=cycle*Math.PI*2;
 const air=clamp(o.air??(fly?still?1:ease(t/600):0)),fish=clamp(o.fish??(mode==='fish'?still?1:strike(t/3400):0))*(1-air);
 const bob=still?0:walk?-1.1*Math.sin(phase*2)**2:.24*Math.sin(t/870);
 const sway=still?0:walk?Math.sin(phase)*2.6:Math.sin(t/850)*.7;
 const q=neckGeometry(fish,air,bob,sway);
 for(const id of ['heron-neck-edge','heron-neck-skin','heron-neck-clip-shape'])set(p,id,'d',q.skin);
 set(p,'heron-neck-shine','d',q.shine);set(p,'heron-neck-stripe','d',q.stripe);
 const pitch=o.pitch??(fish*59+(walk?Math.sin(phase)*1.2:0)*(1-air));
 set(p,'heron-head','transform','translate('+xy(q.head.x,q.head.y)+') rotate('+n(pitch)+')');
 set(p,'heron-crest','transform','rotate('+n(still?0:Math.sin(t/(flap?260:600))*(flap?4.0:1.2))+' -10 -15)');
 const tr='translate(0 '+n(bob)+')';
 set(p,'heron-body','transform',tr);set(p,'heron-tail','transform',tr+' rotate('+n(still?0:Math.sin(t/630)*1.0)+' -67 -146)');
 for(const l of legs){
 let x=l.rest,y=l.ground;if(o.feet?.[l.id]){x=o.feet[l.id].x;y=o.feet[l.id].y;}else if(walk){const s=g.UmtoMotion.stride(cycle+l.phase,.71,16,11);x+=(o.direction??1)*s.x;y-=s.lift;}
 x=mix(x,-139+(l.far?13:0),air);y=mix(y,-123+(l.far?-7:4)+bob,air);
 const q=legGeometry(l,x,y,bob,air),id='heron-leg-'+l.id;
 for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin+' '+q.toes);for(const k of ['scales','joint'])set(p,id+'-'+k,'d',q[k]);
 }
 const a=flap?Math.sin(t/280):0,b=flap?Math.sin(t/280-.22):0;
 set(p,'heron-folded-wing','opacity',n(1-air));set(p,'heron-flight-near','opacity',n(air));set(p,'heron-flight-far','opacity',n(.85*air));
 set(p,'heron-flight-near','transform','translate('+xy(13,-160+bob)+') rotate('+n(17+65*a)+') scale('+n(.68+.32*air)+' '+n(.76+.24*Math.abs(Math.cos(flap?t/280:0)))+')');
 set(p,'heron-flight-far','transform','translate('+xy(8,-166+bob)+') rotate('+n(-20-55*b)+') scale(.83 .81)');
 const blink=!still&&(t+1230)%4210>4050;set(p,'heron-eye','opacity',blink?0:1);set(p,'heron-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):0;
 const open=fish>.78?Math.max(0,Math.sin(Math.PI*(fish-.78)/.22))*.9:0;
 mouth(p,o.opening??Math.max(speech,open));
 const rad=pitch*Math.PI/180;return {head:q.head,pitch,tip:{x:q.head.x+92*Math.cos(rad),y:q.head.y+92*Math.sin(rad)}};
}
function apply(p,r,m,t){const a=m==='fly'||m==='glide'?ease(t/600):0;r.setAttribute('transform','translate(0 '+n(-34*a+(m==='fly'?Math.sin(t/280)*2.5*a:0))+')');pose(p,m,t);}
g.UmtoHeron=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.heron=apply;
})(globalThis);

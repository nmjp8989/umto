// Giraffe: moving polygonal coat patches, continuous neck and leg geometry, lateral walk and ground-level drinking.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","x":-68,"y":-189,"foot":-72,"ground":-6,"far":true,"rear":true,"phase":0.1,"run":0.53},{"id":"fore-far","x":40,"y":-204,"foot":45,"ground":-6,"far":true,"rear":false,"phase":0.6,"run":0.09},{"id":"hind-near","x":-82,"y":-192,"foot":-85,"ground":0,"far":false,"rear":true,"phase":0,"run":0.45},{"id":"fore-near","x":59,"y":-208,"foot":62,"ground":0,"far":false,"rear":false,"phase":0.5,"run":0}];
function curve(p){
 return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return ' C'+xy(b.x+(q.x-a.x)*.135,b.y+(q.y-a.y)*.135)+' '+xy(q.x-(c.x-b.x)*.135,q.y-(c.y-b.y)*.135)+' '+xy(q.x,q.y);}).join('');
}
function legShape(l,fx=l.foot,fy=l.ground){
 const k=l.far?.83:1,dx=fx-l.foot,x=l.x,y=l.y;
 const j=l.rear?[{x,y,w:23*k},{x:x+12*k+dx*.20,y:mix(y+52,fy-112,.2),w:15*k},{x:x-9*k+dx*.52,y:mix(y+102,fy-77,.40),w:7.5*k},{x:fx-3*k,y:fy-29*k,w:5.5*k},{x:fx,y:fy-12*k,w:6*k}]:[{x,y,w:17*k},{x:x-5*k+dx*.25,y:mix(y+61,fy-120,.3),w:12*k},{x:x+dx*.56,y:mix(y+106,fy-85,.5),w:7*k},{x:fx-3*k,y:fy-29*k,w:5*k},{x:fx,y:fy-12*k,w:5.8*k}];
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return pt(q.x+s*q.w*(i===4?1:vy/h),q.y-s*q.w*(i===4?0:vx/h));});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=9*k;
 const bottom=' Q'+xy(fx+w,fy-8*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-8*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+bottom+curve(b)+' Q'+xy(x,y-15*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+.8*k,fy-10*k)+' Q'+xy(fx,fy-13*k)+' '+xy(fx+w-.8*k,fy-10*k)+' Q'+xy(fx+w,fy-5*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-6*k)+' '+xy(fx-w+.8*k,fy-10*k)+'Z';
 const center=t=>{const f=clamp(t)*(j.length-1),i=Math.min(j.length-2,Math.floor(f)),u=f-i;return {x:mix(j[i].x,j[i+1].x,u),y:mix(j[i].y,j[i+1].y,u),w:mix(j[i].w,j[i+1].w,u)};};
 const patchP=(t,u)=>{const q=center(t),r=center(Math.min(1,t+.012)),z=center(Math.max(0,t-.012)),vx=r.x-z.x,vy=r.y-z.y,h=Math.hypot(vx,vy)||1;return xy(q.x+vy/h*q.w*u,q.y-vx/h*q.w*u);};
 const patches=Array.from({length:6},(_,i)=>{const t=.045+i*.123, u=i%2?.03:-.02, v=.82-(i%3)*.09;return 'M'+patchP(t,u-v*.78)+' Q'+patchP(t-.018,u-v*.2)+' '+patchP(t+.012,u+v*.67)+' L'+patchP(t+.076,u+v*.89)+' Q'+patchP(t+.104,u+v*.15)+' '+patchP(t+.078,u-v*.72)+'Z';}).join(' ');
 return {skin,hoof,patches,split:'M'+xy(fx+1*k,fy-8*k)+' Q'+xy(fx-.7*k,fy-4*k)+' '+xy(fx+.8*k,fy),crease:'M'+xy(j[2].x-j[2].w*.7,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.7,j[2].y),light:'M'+xy(j[3].x-2*k,j[3].y)+' L'+xy(fx-2*k,fy-14*k)};
}
function neckGeometry(hx=100,hy=-420,drink=0,look=0){
 const a=pt(49,-217),b=pt(mix(59,83,drink),mix(-292,-228,drink)),c=pt(mix(hx-8,hx-37,drink),mix(hy+68,hy-78,drink)),d=pt(hx,hy);
 const at=t=>{const v=1-t;return pt(v*v*v*a.x+3*v*v*t*b.x+3*v*t*t*c.x+t*t*t*d.x,v*v*v*a.y+3*v*v*t*b.y+3*v*t*t*c.y+t*t*t*d.y);};
 const P=(t,u)=>{t=clamp(t);const q=at(t),p=at(Math.max(0,t-.005)),r=at(Math.min(1,t+.005)),dx=r.x-p.x,dy=r.y-p.y,h=Math.hypot(dx,dy)||1,w=mix(32,13,t**.69);return pt(q.x-dy/h*w*u,q.y+dx/h*w*u);};
 const A=[],B=[],maneA=[],maneB=[],light=[];
 for(let i=0;i<=24;i++){const t=i/24;A.push(P(t,1));B.push(P(t,-1));if(i>1&&i<24){const v=-1-(.23+(i%2)*.13)*Math.sin(Math.PI*(.2+.75*t));maneA.push(P(t,-.86));maneB.push(P(t,v));light.push(P(t,.72));}}
 const s=q=>xy(q.x,q.y),br=B.slice().reverse(),mr=maneB.slice().reverse();
 const skin='M'+s(A[0])+curve(A)+' L'+s(br[0])+curve(br)+'Z',mane='M'+s(maneA[0])+curve(maneA)+' L'+s(mr[0])+mr.slice(1).map(q=>' L'+s(q)).join('')+'Z';
 const patches=[];
 for(let i=0;i<9;i++){const t=.033+i*.104;for(let j=0;j<2;j++){const u=j===0?-1:0.07,v=j===0?-.07:1;const off=(j===1?.017:0)+(i%2?.008:0);const t0=t+off,t1=t0+.078;const poly=[[t0,u+.07],[t0+.005,v-.13],[t0+.039,v-.02],[t1,v-.12],[t1+.003,u+.14],[t0+.052,u+.03]].map(([a,b])=>s(P(a,b)));patches.push('M'+poly[0]+' L'+poly.slice(1).join(' L')+'Z');}}
 return {skin,mane,patches:patches.join(' '),light:'M'+s(light[0])+curve(light)};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a,tongue=0){
 a=clamp(a||0);const ang=a*14,rad=ang*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
 const q=(x,y)=>xy(25+(x-25)*c-(y-21)*s,21+(x-25)*s+(y-21)*c);
 set(p,'giraffe-mouth-cavity','d','M26 21Q41 27 57 20Q'+q(62,29)+' '+q(53,34)+' Q'+q(41,42)+' '+q(28,30)+' 26 21Z');
 set(p,'giraffe-mouth-cavity','opacity',Math.min(1,a*9));
 set(p,'giraffe-jaw','transform','rotate('+n(ang)+' 25 21)');
 set(p,'giraffe-tongue','opacity',clamp(tongue));set(p,'giraffe-tongue','transform','translate('+n(tongue*5)+' '+n(-tongue*1.5)+')');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,walk=mode==='walk'&&!still,run=mode==='run'&&!still,travel=walk||run;
 const cycle=o.cycle??t/(run?780:1700),phase=cycle*Math.PI*2;
 const drinking=mode==='drink'?(still?1:ease(t/1800)):0,browse=mode==='browse'?(still?1:ease(t/850)*(.9+.1*Math.sin(t/700))):0,alert=mode==='alert'?(still?1:ease(t/680)):0;
 const spread=ease(drinking*1.6),lower=ease((drinking-.12)/.88);
 const bob=spread*17+(still?0:travel?-(run?3.2:1)*Math.sin(phase*2)**2:.35*Math.sin(t/900));
 set(p,'giraffe-assembly','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(travel){const q=g.UmtoMotion.stride(cycle+l[run?'run':'phase'],run?.39:.74,run?32:15,run?27:12);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(!l.rear)fx+=spread*(l.far?-44:60);else fx-=spread*(l.far?8:10);
 const v=legShape(l,fx,fy-bob),id='giraffe-'+l.id;
 for(const k of ['skin','patches','hoof','split','crease','light'])set(p,id+'-'+k,'d',v[k]);if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 const sway=still?0:travel?Math.sin(phase)*(run?5.1:2.4):Math.sin(t/850)*.85;
 const hx=mix(100+browse*14+alert*6+sway,185,lower),hy=mix(-420-browse*17-alert*8,-59-bob,lower),angle=lower*53-browse*11-alert*8+(still?0:travel?Math.sin(phase)*2:Math.sin(t/930)*.65);
 const ng=neckGeometry(hx,hy,lower,alert);
 for(const k of ['outline','skin'])set(p,'giraffe-neck-'+k,'d',ng.skin);
 for(const k of ['mane','patches','light'])set(p,'giraffe-neck-'+k,'d',ng[k]);
 set(p,'giraffe-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const flick=still?0:Math.sin(t/470)*(travel?6:3);
 set(p,'giraffe-ear-near','transform','rotate('+n(flick-alert*13-lower*7)+' -16 -19)');
 set(p,'giraffe-ear-far','transform','rotate('+n(-flick*.65+alert*10+lower*7)+' 7 -15)');
 set(p,'giraffe-tail','transform','rotate('+n(still?0:Math.sin(t/(travel?245:660))*(travel?10:4))+' -99 -220)');
 const blink=!still&&(t+1300)%4210>4045;set(p,'giraffe-eye','opacity',blink?0:1);set(p,'giraffe-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):0;
 const chew=browse*.31*Math.sin(t/145)**2+lower*.15*Math.sin(t/180)**2;
 const lick=browse*(still?.6:Math.max(0,Math.sin(t/370))**7);
 mouth(p,o.opening??Math.max(voice,chew,lick*.4),lick);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoGiraffe=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.giraffe=apply;
})(globalThis);

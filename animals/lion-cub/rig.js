// Lion cub: independent juvenile geometry, soft spots, short-legged gait, play bow and grounded rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-48,"y":-67,"rest":-44,"ground":-4,"walk":0.5,"run":0.56},{"id":"fore-far","rear":false,"far":true,"x":28,"y":-67,"rest":35,"ground":-4,"walk":0.25,"run":0.06},{"id":"hind-near","rear":true,"far":false,"x":-59,"y":-69,"rest":-54,"ground":0,"walk":0,"run":0.5},{"id":"fore-near","rear":false,"far":false,"x":43,"y":-67,"rest":48,"ground":0,"walk":0.75,"run":0}],spots=[{"x":-69,"y":-94,"s":0.5,"a":-30},{"x":-51.5,"y":-90.92,"s":0.87,"a":-13},{"x":-34,"y":-92.35,"s":0.82,"a":4},{"x":-16.5,"y":-96.2,"s":0.77,"a":21},{"x":1,"y":-96.83,"s":0.71,"a":-23},{"x":18.5,"y":-93.31,"s":0.66,"a":-6},{"x":36,"y":-90.8,"s":0.61,"a":11},{"x":53.5,"y":-92.98,"s":0.55,"a":28},{"x":-63.9,"y":-72.94,"s":0.66,"a":-21},{"x":-46.4,"y":-72.09,"s":0.61,"a":-4},{"x":-28.9,"y":-75.5,"s":0.55,"a":13},{"x":-11.4,"y":-78.18,"s":0.5,"a":30},{"x":6.1,"y":-76.2,"s":0.87,"a":-14},{"x":23.6,"y":-72.46,"s":0.82,"a":3},{"x":41.1,"y":-72.44,"s":0.77,"a":20},{"x":-58.8,"y":-52.85,"s":0.82,"a":-12},{"x":-41.3,"y":-54.63,"s":0.77,"a":5},{"x":-23.8,"y":-58.42,"s":0.71,"a":22},{"x":-6.3,"y":-58.66,"s":0.66,"a":-22},{"x":11.2,"y":-55,"s":0.61,"a":-5},{"x":28.7,"y":-52.8,"s":0.55,"a":12}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.14,p.y+(q.y-u.y)*.14)+' '+xy(q.x-(v.x-p.x)*.14,q.y-(v.y-p.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.rest,fy=l.ground,fold=0,rest=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.rest;
 const j=l.rear?[
 {x,y,w:21*k},{x:x+11*k+dx*.16,y:mix(y+19*k,fy-32*k,.22),w:16*k},{x:x+14*k+dx*.35,y:mix(y+31*k,fy-24*k,.36),w:9.4*k},{x:fx-9*k,y:fy-17*k,w:6.9*k},{x:fx-2*k,y:fy-10*k,w:8.8*k}
 ]:[{x,y,w:16.5*k},{x:x-4*k+dx*.19,y:mix(y+18*k,fy-36*k,.24),w:12.5*k},{x:x+dx*.44,y:mix(y+29*k,fy-24*k,.49),w:8.1*k},{x:fx-3*k,y:fy-17*k,w:7.3*k},{x:fx-1*k,y:fy-10*k,w:8.7*k}];
 j[1].x+=fold*(l.rear?9:-8)*k;j[1].y=mix(j[1].y,fy-(l.rear?26:23)*k,fold);
 j[2].x+=fold*(l.rear?7:-10)*k;j[2].y=mix(j[2].y,fy-15*k,fold);
 if(!l.rear){j[2].x=mix(j[2].x,x-7*k,rest);j[3].x=mix(j[3].x,fx-19*k,rest);j[3].y=mix(j[3].y,fy-9*k,rest);}
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/h),y:q.y-s*q.w*(i===4?0:vx/h)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=14.7*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-8*k)+' '+xy(fx+w,fy-3.5*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-3.5*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-1.3*k,fy)+' '+xy(fx-w-.6*k,fy-4.8*k)+' Q'+xy(fx-w,fy-8*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-10*k)+' '+P(a[0])+'Z';
 const paw='M'+xy(fx-w+1.8*k,fy-6*k)+' Q'+xy(fx-3*k,fy-9.5*k)+' '+xy(fx+4*k,fy-7.3*k)+' Q'+xy(fx+w-.8*k,fy-6.8*k)+' '+xy(fx+w,fy-3.5*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-3.5*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-1.3*k,fy)+' '+xy(fx-w-.6*k,fy-4.8*k)+'Z';
 const toes=[.8,5,9.2].map(v=>'M'+xy(fx+v*k,fy-.4*k)+' Q'+xy(fx+(v+.8)*k,fy-3.2*k)+' '+xy(fx+(v-.3)*k,fy-5.2*k)).join(' ');
 const spots=[];
 for(const [i,t,s] of [[0,.65,.21],[0,.92,-.3],[1,.58,.3],[2,.55,-.1]]){
 const a=j[i],b=j[i+1],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1,ww=mix(a.w,b.w,t);
 spots.push('translate('+xy(mix(a.x,b.x,t)+vy/z*ww*s,mix(a.y,b.y,t)-vx/z*ww*s)+') rotate('+n(Math.atan2(vy,vx)*180/Math.PI-90)+') scale('+n(Math.min(1,ww/9))+')');
 }
 return {skin,paw,toes,spots,light:'M'+xy(fx-7*k,fy-6.5*k)+' Q'+xy(fx,fy-9*k)+' '+xy(fx+9*k,fy-6.5*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y-.3*k)};
}
function bodyPoint(x,y,stretch=0,sit=0,bow=0,rest=0){
 const u=Math.max(0,Math.min(1,(x+73)/145)),r=1-u;
 return {x:x+stretch*x/85+rest*Math.max(0,x-35)*.17,y:y+sit*17*r*r+bow*15*u*u+rest*Math.max(0,x-35)*.29};
}
function bodyGeometry(stretch=0,sit=0,bow=0,rest=0){
 const p=(x,y)=>{const q=bodyPoint(x,y,stretch,sit,bow,rest);return xy(q.x,q.y);};
 const skin='M'+p(-79,-65)+' C'+p(-87,-82)+' '+p(-69,-102)+' '+p(-45,-103)+' Q'+p(-24,-106)+' '+p(-5,-98)+' Q'+p(16,-100)+' '+p(33,-102)+' Q'+p(51,-112)+' '+p(64,-103)+' Q'+p(78,-93)+' '+p(69,-77)+' Q'+p(66,-59)+' '+p(54,-48)+' Q'+p(36,-34)+' '+p(12,-39)+' Q'+p(-6,-44)+' '+p(-21,-43)+' Q'+p(-37,-37)+' '+p(-50,-39)+' C'+p(-69,-40)+' '+p(-76,-51)+' '+p(-79,-65)+'Z';
 const belly='M'+p(-69,-55)+' Q'+p(-52,-41)+' '+p(-34,-50)+' Q'+p(-15,-57)+' '+p(3,-51)+' Q'+p(22,-46)+' '+p(42,-53)+' Q'+p(58,-59)+' '+p(67,-73)+' Q'+p(64,-56)+' '+p(54,-48)+' Q'+p(36,-34)+' '+p(12,-39)+' Q'+p(-6,-44)+' '+p(-21,-43)+' Q'+p(-37,-37)+' '+p(-50,-39)+' Q'+p(-62,-40)+' '+p(-69,-55)+'Z';
 const back='M'+p(-80,-74)+' Q'+p(-72,-101)+' '+p(-45,-103)+' Q'+p(-24,-106)+' '+p(-5,-98)+' Q'+p(16,-100)+' '+p(33,-102)+' Q'+p(53,-113)+' '+p(65,-102)+' Q'+p(42,-94)+' '+p(23,-91)+' Q'+p(-7,-87)+' '+p(-31,-90)+' Q'+p(-60,-86)+' '+p(-80,-74)+'Z';
 return {skin,belly,back,light:'M'+p(-76,-77)+' Q'+p(-66,-96)+' '+p(-45,-98)+' Q'+p(-25,-101)+' '+p(-5,-94)+' Q'+p(16,-95)+' '+p(31,-97)};
}
function tailGeometry(phase=0,active=0,rest=0,sit=0,stretch=0){
 const start=bodyPoint(-76,-77,stretch,sit,0,0);
 const a=[start.x,start.y],b=[-103,-82+sit*13],c=[-113,-43+Math.sin(phase)*active*9-rest*3],d=[-137,-42+Math.sin(phase-.65)*active*7+rest*3];
 const e=[-158,-42+rest*3],f=[-162,-71+rest*21+Math.sin(phase-1)*active*11],g=[-147-rest*12,-76+rest*38+Math.sin(phase-1.3)*active*9];
 const pts=[];
 function cubic(A,B,C,D,t){const u=1-t;return [u*u*u*A[0]+3*u*u*t*B[0]+3*u*t*t*C[0]+t*t*t*D[0],u*u*u*A[1]+3*u*u*t*B[1]+3*u*t*t*C[1]+t*t*t*D[1]];}
 for(let i=0;i<=16;i++)pts.push(cubic(a,b,c,d,i/16));for(let i=1;i<=13;i++)pts.push(cubic(d,e,f,g,i/13));
 const side=s=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy)||1,w=mix(6,3.1,i/(pts.length-1));return {x:p[0]-s*dy/r*w,y:p[1]+s*dx/r*w};});
 const L=side(1),R=side(-1).reverse(),last=pts[pts.length-1],prev=pts[pts.length-2],angle=Math.atan2(last[1]-prev[1],last[0]-prev[0])*180/Math.PI;
 return {skin:'M'+xy(L[0].x,L[0].y)+curve(L)+' L'+xy(R[0].x,R[0].y)+curve(R)+'Z',light:'M'+xy(L[1].x,L[1].y)+curve(L.slice(1).map(p=>({x:p.x+.8,y:p.y-.8}))),tuft:'translate('+xy(last[0],last[1])+') rotate('+n(angle)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'lioncub-mouth-cavity','d','M20 14Q37 23 55 11Q59 '+n(25+8*a)+' 44 '+n(31+9*a)+' Q27 '+n(36+5*a)+' 20 14Z');
 set(p,'lioncub-mouth-cavity','opacity',Math.min(1,a*8));set(p,'lioncub-jaw','transform','rotate('+n(a*17)+' 16 15)');
 set(p,'lioncub-tooth','opacity',Math.max(0,(a-.3)*.95));set(p,'lioncub-tongue-tip','opacity',Math.max(0,(a-.28)*1.1));set(p,'lioncub-tongue-tip','transform','translate(0 '+n(6*a)+')');
}
const keys=[[0,0,0,0,0,0,0],[.20,16,0,6,-8,0,0],[.32,13,0,8,-4,0,0],[.43,-2,7,-15,19,0,9],[.55,-5,24,-18,29,12,9],[.67,1,13,-7,24,12,5],[.76,11,0,3,15,11,0],[.88,12,0,7,0,0,0],[1,0,0,0,0,0,0]];
function pounceState(c){const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl]=a.slice(1).map((v,j)=>mix(v,b[j+1],t));return {drop,air,hind,fore,hl,fl};}
function suspension(c){const u=((c%1)+1)%1;for(const [a,b] of [[.31,.44],[.81,.94]])if(u>a&&u<b)return 5.5*Math.sin(Math.PI*(u-a)/(b-a))**2;return 0;}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,pounce=mode==='pounce'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(pounce?1770:run?470:1050),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/860)):0,sit=mode==='sit'?(still?1:ease(t/700)):0;
 const bow=mode==='play'?(still?1:ease((1-Math.cos(t/540))*.5)):0;
 const j=pounce?pounceState(cycle):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0};
 const drop=j.drop+rest*38+(still?0:travel?-1.25*Math.sin(phase*2)**2:rest?.13*Math.sin(t/840):.26*Math.sin(t/660));
 const stretch=run?3.2*Math.sin(phase):pounce?j.air*.17:0;
 set(p,'lioncub-assembly','transform','translate(0 '+n(drop)+')');
 const b=bodyGeometry(stretch,sit,bow,rest);
 for(const id of ['lioncub-body','lioncub-body-outline','lioncub-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['lioncub-back-shade','back'],['lioncub-belly','belly'],['lioncub-back-light','light']])set(p,id,'d',b[k]);
 for(let i=0;i<spots.length;i++){const s=spots[i],q=bodyPoint(s.x,s.y,stretch,sit,bow,rest);set(p,'lioncub-spot-'+i,'transform','translate('+xy(q.x,q.y)+') rotate('+s.a+') scale('+s.s+')');}
 for(const l of legs){
 let fx=l.rest+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(travel){const a=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.31:.7,run?16:7.8,run?10.5:4.3);fx+=(o.direction??1)*a.x;fy-=a.lift;}
 fx+=rest*(l.rear?10:31)+sit*(l.rear?19:0)+bow*(l.rear?-3:19);
 const root=bodyPoint(l.x,l.y,stretch,sit,bow,rest),fold=clamp(Math.max(rest,sit*(l.rear?.84:.13),bow*(l.rear?.15:.82),j.drop/42));
 const v=limb({...l,x:root.x,y:root.y},fx,fy-drop,fold,Math.max(rest,bow*(l.rear?0:.8))),id='lioncub-'+l.id;
 for(const k of ['skin','paw','toes','light','crease'])set(p,id+'-'+k,'d',v[k]);
 for(let i=0;i<v.spots.length;i++)set(p,id+'-spot-'+i,'transform',v.spots[i]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/94)+.3*Math.sin(t/46)),1.1):mode==='roar'?Math.max(0,Math.sin(t/183))**.82:0;
 const nod=still?0:travel?Math.sin(phase)*1.9:Math.sin(t/650)*1.15;
 set(p,'lioncub-head','transform','translate('+xy(61+stretch*.65+rest*12+bow*8+j.air*.14,-103+rest*26+bow*17-sit*1.8)+') rotate('+n(nod+rest*3+bow*6-j.air*.19-voice*5)+' -16 6)');
 const flick=still?0:Math.sin(t/400)*(travel?4:2.2);
 set(p,'lioncub-ear-near','transform','rotate('+n(-5+flick-rest*20-j.air*.38+bow*5)+' -26 -29)');
 set(p,'lioncub-ear-far','transform','rotate('+n(7-flick*.77-rest*16-j.air*.28)+' 22 -29)');
 const tail=tailGeometry(still?0:t/(mode==='play'?165:travel?230:650),still?0:rest?.12:mode==='play'?1.35:travel?1:.5,rest,sit,stretch);
 set(p,'lioncub-tail','d',tail.skin);set(p,'lioncub-tail-light','d',tail.light);set(p,'lioncub-tail-tuft','transform',tail.tuft);
 const blink=rest>.6||(!still&&(t+1270)%3570>3410);
 set(p,'lioncub-eye','opacity',blink?0:1);set(p,'lioncub-lid','opacity',blink?1:0);
 set(p,'lioncub-whiskers','transform','rotate('+n(still?0:Math.sin(t/240)*.8)+' 34 14)');
 mouth(p,o.opening??voice);return pounce?j.air:run?suspension(cycle):0;
}
function apply(p,r,m,t){const air=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-air)+')');}
g.UmtoLionCub=Object.freeze({pose,mouth,pounceState,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lioncub=apply;
})(globalThis);

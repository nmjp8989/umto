// Adult lioness: seamless tawny body, continuous tail, coordinated feline gait and grounded rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-66,"y":-103,"rest":-67,"ground":-5,"walk":0.5,"run":0.55},{"id":"fore-far","rear":false,"far":true,"x":46,"y":-105,"rest":53,"ground":-5,"walk":0.25,"run":0.05},{"id":"hind-near","rear":true,"far":false,"x":-82,"y":-105,"rest":-80,"ground":0,"walk":0,"run":0.5},{"id":"fore-near","rear":false,"far":false,"x":68,"y":-102,"rest":73,"ground":0,"walk":0.75,"run":0}];
function curve(a){
 return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.14,p.y+(q.y-u.y)*.14)+' '+xy(q.x-(v.x-p.x)*.14,q.y-(v.y-p.y)*.14)+' '+xy(q.x,q.y);}).join('');
}
function limb(l,fx=l.rest,fy=l.ground,fold=0,rest=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.rest;
 const j=l.rear?[
 {x,y,w:28*k},{x:x+14*k+dx*.18,y:mix(y+26*k,fy-50*k,.28),w:21*k},
 {x:x+19*k+dx*.42,y:mix(y+46*k,fy-33*k,.4),w:11.8*k},
 {x:fx-12*k,y:fy-23*k,w:7.9*k},{x:fx-3*k,y:fy-12*k,w:9.2*k}
 ]:[
 {x,y,w:22*k},{x:x-7*k+dx*.18,y:mix(y+27*k,fy-51*k,.26),w:15*k},
 {x:x+dx*.43,y:mix(y+48*k,fy-36*k,.48),w:10.2*k},
 {x:fx-5*k,y:fy-23*k,w:7.8*k},{x:fx-1*k,y:fy-12*k,w:9.1*k}
 ];
 j[1].x+=fold*(l.rear?12:-11)*k;
 j[1].y=mix(j[1].y,fy-(l.rear?40:33)*k,fold);
 j[2].x+=fold*(l.rear?8:-14)*k;
 j[2].y=mix(j[2].y,fy-19*k,fold);
 // At rest the elbow stays low and behind the extended forepaw.
 if(!l.rear){j[2].x=mix(j[2].x,x-7*k,rest);j[3].x=mix(j[3].x,fx-22*k,rest);j[3].y=mix(j[3].y,fy-11*k,rest);}
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/h),y:q.y-s*q.w*(i===4?0:vx/h)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=17*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-10*k)+' '+xy(fx+w,fy-4*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-2*k,fy)+' '+xy(fx-w-1*k,fy-5*k)+' Q'+xy(fx-w,fy-10*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-14*k)+' '+P(a[0])+'Z';
 const paw='M'+xy(fx-w+2*k,fy-7*k)+' Q'+xy(fx-4*k,fy-11*k)+' '+xy(fx+4*k,fy-8*k)+' Q'+xy(fx+w-1*k,fy-8*k)+' '+xy(fx+w,fy-4*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-2*k,fy)+' '+xy(fx-w-1*k,fy-5*k)+'Z';
 const toes=[1,6,11].map(v=>'M'+xy(fx+v*k,fy-.4*k)+' Q'+xy(fx+(v+1)*k,fy-3.5*k)+' '+xy(fx+(v-.4)*k,fy-5.8*k)).join(' ');
 return {skin,paw,toes,light:'M'+xy(fx-9*k,fy-7*k)+' Q'+xy(fx,fy-10*k)+' '+xy(fx+11*k,fy-7*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+4*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y-.4*k)};
}
function bodyGeometry(stretch=0,arch=0,rest=0){
 const p=(x,y)=>{const neck=Math.max(0,(x-58)/57),upper=Math.max(0,Math.min(1,(-y-65)/61));return xy(x+stretch*x/110+rest*18*neck*upper,y-arch*Math.max(0,1-(x/118)**2)+rest*21*neck*upper);};
 const skin='M'+p(-113,-106)+' C'+p(-117,-130)+' '+p(-93,-145)+' '+p(-66,-142)+' C'+p(-43,-145)+' '+p(-21,-135)+' '+p(3,-135)+' Q'+p(37,-138)+' '+p(58,-139)+' C'+p(77,-140)+' '+p(89,-151)+' '+p(106,-142)+' Q'+p(124,-130)+' '+p(111,-108)+' C'+p(110,-88)+' '+p(103,-73)+' '+p(84,-65)+' Q'+p(59,-58)+' '+p(33,-63)+' Q'+p(8,-66)+' '+p(-9,-71)+' Q'+p(-30,-73)+' '+p(-48,-65)+' C'+p(-75,-57)+' '+p(-104,-77)+' '+p(-113,-106)+'Z';
 const belly='M'+p(-100,-89)+' Q'+p(-75,-69)+' '+p(-49,-74)+' Q'+p(-28,-81)+' '+p(-8,-80)+' Q'+p(26,-75)+' '+p(49,-74)+' Q'+p(83,-78)+' '+p(106,-96)+' Q'+p(108,-75)+' '+p(84,-65)+' Q'+p(59,-58)+' '+p(33,-63)+' Q'+p(8,-66)+' '+p(-9,-71)+' Q'+p(-30,-73)+' '+p(-48,-65)+' C'+p(-75,-57)+' '+p(-96,-75)+' '+p(-100,-89)+'Z';
 const back='M'+p(-111,-111)+' Q'+p(-101,-141)+' '+p(-66,-142)+' Q'+p(-42,-144)+' '+p(-21,-135)+' Q'+p(0,-132)+' '+p(26,-136)+' Q'+p(51,-141)+' '+p(74,-137)+' Q'+p(46,-125)+' '+p(21,-121)+' Q'+p(-13,-116)+' '+p(-48,-123)+' Q'+p(-79,-125)+' '+p(-111,-111)+'Z';
 return {skin,belly,back,light:'M'+p(-106,-115)+' Q'+p(-92,-138)+' '+p(-66,-137)+' Q'+p(-43,-139)+' '+p(-21,-131)+' Q'+p(7,-126)+' '+p(39,-132),chest:'M'+p(88,-115)+' Q'+p(94,-95)+' '+p(84,-82)+' Q'+p(79,-73)+' '+p(69,-70)};
}
function tailGeometry(phase=0,activity=0,rest=0,stretch=0){
 const bob=Math.sin(phase)*activity,lag=Math.sin(phase-.9)*activity;
 const a=[-107-stretch*.95,-113],b=[-137,-110],c=[-149,-58+rest*(-20)+bob*8],d=[-182,-55-rest*11+bob*7];
 const e=[-204,-50-rest*16+lag*10],f=[-221,-78+rest*12+lag*10],g=[-208-rest*13,-87+rest*19+lag*11];
 const pts=[];
 function cubic(A,B,C,D,t){const u=1-t;return [u*u*u*A[0]+3*u*u*t*B[0]+3*u*t*t*C[0]+t*t*t*D[0],u*u*u*A[1]+3*u*u*t*B[1]+3*u*t*t*C[1]+t*t*t*D[1]];}
 for(let i=0;i<=18;i++)pts.push(cubic(a,b,c,d,i/18));
 for(let i=1;i<=15;i++)pts.push(cubic(d,e,f,g,i/15));
 const side=s=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy)||1,w=mix(8.1,3.9,i/(pts.length-1));return {x:p[0]-s*dy/r*w,y:p[1]+s*dx/r*w};});
 const L=side(1),R=side(-1).reverse();
 const skin='M'+xy(L[0].x,L[0].y)+curve(L)+' L'+xy(R[0].x,R[0].y)+curve(R)+'Z';
 const light='M'+xy(L[1].x+1,L[1].y-1)+curve(L.slice(2).map(p=>({x:p.x+1.1,y:p.y-1.1})));
 const last=pts[pts.length-1],prev=pts[pts.length-2],angle=Math.atan2(last[1]-prev[1],last[0]-prev[0])*180/Math.PI;
 return {skin,light,tuft:'translate('+xy(last[0],last[1])+') rotate('+n(angle)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'lioness-mouth-cavity','d','M23 13Q41 22 59 10Q65 '+n(24+10*a)+' 49 '+n(31+12*a)+' Q32 '+n(35+6*a)+' 23 13Z');
 set(p,'lioness-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'lioness-jaw','transform','rotate('+n(a*17)+' 18 15)');
 set(p,'lioness-fang','opacity',Math.max(0,(a-.22)*1.25));
 set(p,'lioness-tongue','opacity',Math.max(0,(a-.3)*1.1));
 set(p,'lioness-tongue','transform','translate(0 '+n(7*a)+')');
}
const keys=[[0,0,0,0,0,0,0],[.19,26,0,7,-12,0,0],[.32,22,0,12,-6,0,0],[.44,0,8,-20,27,0,10],[.57,-5,31,-26,40,15,9],[.69,6,17,-8,31,18,4],[.78,15,0,6,21,13,0],[.89,17,0,12,0,0,0],[1,0,0,0,0,0,0]];
function pounceState(t){
 const u=((t%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],k=ease((u-a[0])/(b[0]-a[0]));
 const [drop,air,hind,fore,hl,fl]=a.slice(1).map((v,j)=>mix(v,b[j+1],k));return {drop,air,hind,fore,hl,fl};
}
function suspension(c){const u=((c%1)+1)%1;for(const [a,b] of [[.39,.49],[.89,.99]])if(u>a&&u<b)return 8*Math.sin(Math.PI*(u-a)/(b-a))**2;return 0;}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,stalk=mode==='stalk',walk=(mode==='walk'||stalk)&&!still,pounce=mode==='pounce'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(pounce?2250:run?605:stalk?1860:1450),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'||mode==='rest'?(still?1:ease(t/1050)):0;
 const sit=mode==='sit'?(still?1:ease(t/900)):0;
 const low=stalk?18*(still?1:ease(t/580)):0;
 const j=pounce?pounceState(cycle):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0};
 const drop=j.drop+rest*55+sit*15+low+(still?0:travel?-1.4*Math.sin(phase*2)**2:rest?.15*Math.sin(t/860):.35*Math.sin(t/760));
 const stretch=run?4.4*Math.sin(phase):pounce?j.air*.19:0,arch=rest?1.8:sit?4.5:pounce?j.drop*.14:0;
 set(p,'lioness-assembly','transform','translate(0 '+n(drop)+')');
 const b=bodyGeometry(stretch,arch,rest);
 for(const id of ['lioness-body','lioness-body-outline','lioness-body-clip-shape'])set(p,id,'d',b.skin);
 set(p,'lioness-back-shade','d',b.back);set(p,'lioness-belly','d',b.belly);set(p,'lioness-back-light','d',b.light);set(p,'lioness-chest','d',b.chest);
 for(const l of legs){
  let fx=l.rest+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
  if(travel){const q=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.36:stalk?.78:.71,run?24:stalk?8.5:11,run?16:stalk?3.5:5.4);fx+=(o.direction??1)*q.x;fy-=q.lift;}
  fx+=rest*(l.rear?17:39)+sit*(l.rear?18:-7);
  const v=limb({...l,x:l.x+stretch*l.x/110,y:l.y-arch*.4},fx,fy-drop,clamp(Math.max(rest,sit*.65,low/55,j.drop/65)),rest);
  const id='lioness-'+l.id;
  for(const k of ['skin','paw','toes','light','crease'])set(p,id+'-'+k,'d',v[k]);
  if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='roar'?Math.pow(Math.max(0,Math.sin(t/220)),.75):0;
 const nod=still?0:travel?Math.sin(phase)*1.6:Math.sin(t/810)*.75;
 set(p,'lioness-head','transform','translate('+xy(102+stretch*.6+rest*21+j.air*.11,-136+rest*34+low*.3-sit*3)+') rotate('+n(nod+rest*4+low*.37-j.air*.19-voice*5)+' -19 5)');
 const flick=still?0:Math.sin(t/500)*(travel?3:1.65);
 set(p,'lioness-ear-near','transform','rotate('+n(-6+flick-rest*24-j.air*.49)+' -19 -26)');
 set(p,'lioness-ear-far','transform','rotate('+n(7-flick*.72-rest*20-j.air*.35)+' 22 -26)');
 const tail=tailGeometry(still?0:t/(travel?330:790),still?0:rest?.12:travel?1:.48,rest,stretch);
 set(p,'lioness-tail','d',tail.skin);set(p,'lioness-tail-light','d',tail.light);set(p,'lioness-tail-tuft','transform',tail.tuft);
 const blink=rest>.67||(!still&&(t+1230)%4250>4080);
 set(p,'lioness-eye','opacity',blink?0:1);set(p,'lioness-lid','opacity',blink?1:0);
 set(p,'lioness-whiskers','transform','rotate('+n(still?0:Math.sin(t/250)*.75)+' 40 12)');
 mouth(p,o.opening??voice);return pounce?j.air:run?suspension(cycle):0;
}
function apply(p,r,m,t){const air=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-air)+')');}
g.UmtoLioness=Object.freeze({pose,mouth,pounceState,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lioness=apply;
})(globalThis);

// Zebu-inspired cow: connected caprine/bovine contours, modest shoulder hump, dewlap, udder and tail.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-86,"y":-107,"foot":-84,"ground":-5,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":55,"y":-108,"foot":60,"ground":-5,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-102,"y":-109,"foot":-99,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":77,"y":-108,"foot":80,"ground":0,"walk":0.75,"trot":0.5}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:28*k},{x:x+12*k+dx*.2,y:mix(y+30*k,fy-56*k,.28),w:20*k},{x:x+15*k+dx*.44,y:mix(y+52*k,fy-39*k,.46),w:10.4*k},{x:fx-10*k,y:fy-27*k,w:7.2*k},{x:fx-1.6*k,y:fy-12*k,w:8.1*k}]:[{x,y,w:23*k},{x:x-6*k+dx*.2,y:mix(y+29*k,fy-58*k,.3),w:16.1*k},{x:x+dx*.48,y:mix(y+50*k,fy-40*k,.46),w:8.8*k},{x:fx-2*k,y:fy-26*k,w:7*k},{x:fx-1.3*k,y:fy-12*k,w:8.1*k}];
 j[1].x+=fold*(l.rear?16:-10)*k;j[1].y=mix(j[1].y,fy-31*k,fold);j[2].x+=fold*(l.rear?8:-16)*k;j[2].y=mix(j[2].y,fy-21*k,fold);
 j[3].x=mix(j[3].x,fx-(l.rear?15:24)*k,fold);j[3].y=mix(j[3].y,fy-14*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=12.6*k;
 const sole=' Q'+xy(fx+w,fy-9*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.8*k,fy)+' L'+xy(fx-w+2.8*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-9*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+sole+curve(b)+' Q'+xy(x,y-16*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-10*k)+' Q'+xy(fx,fy-13*k)+' '+xy(fx+w-1*k,fy-10*k)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.8*k,fy)+' L'+xy(fx-w+2.8*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-6*k)+' '+xy(fx-w+1*k,fy-10*k)+'Z';
 const joint=j[2],hairs='M'+xy(j[1].x-8*k,j[1].y-10*k)+' q'+xy(3*k,6*k)+' '+xy(5*k,8*k)+' M'+xy(j[1].x-2*k,j[1].y-12*k)+' q'+xy(4*k,5*k)+' '+xy(5*k,8*k);
 return {skin,hoof,split:'M'+xy(fx+1.3*k,fy-9*k)+' Q'+xy(fx-.4*k,fy-4*k)+' '+xy(fx+1*k,fy),light:'M'+xy(fx-6*k,fy-8.5*k)+' Q'+xy(fx,fy-10.5*k)+' '+xy(fx+6*k,fy-8.5*k),crease:'M'+xy(joint.x-joint.w*.7,joint.y)+' Q'+xy(joint.x,joint.y+3*k)+' '+xy(joint.x+joint.w*.7,joint.y-.5*k),hairs};
}
function trunk(hx=115,hy=-144,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)),q=(x,y)=>xy(x+stretch*x/140,y);
 const skin='M'+q(-133,-117)+' C'+q(-140,-138)+' '+q(-121,-157)+' '+q(-96,-157)+' Q'+q(-61,-156)+' '+q(-31,-151)+' Q'+q(5,-147)+' '+q(22,-153)+' C'+q(37,-158)+' '+q(41,-177)+' '+q(57,-179)+' Q'+q(74,-179)+' '+q(84,-163)+' Q'+q(88,-153)+' '+q(101,-152)+' C'+P(-42,-5)+' '+P(-27,-19)+' '+P(-18,-16)+' Q'+P(8,-14)+' '+P(23,19)+' Q'+P(24,33)+' '+P(11,40)+' C'+P(-4,47)+' '+q(107,-99)+' '+q(103,-85)+' Q'+q(98,-69)+' '+q(76,-64)+' Q'+q(49,-58)+' '+q(25,-62)+' C'+q(-12,-45)+' '+q(-41,-48)+' '+q(-65,-57)+' Q'+q(-87,-54)+' '+q(-106,-69)+' Q'+q(-131,-84)+' '+q(-133,-117)+'Z';
 const belly='M'+q(-126,-96)+' Q'+q(-104,-79)+' '+q(-82,-77)+' Q'+q(-54,-82)+' '+q(-30,-72)+' Q'+q(-3,-66)+' '+q(28,-75)+' Q'+q(56,-71)+' '+q(75,-83)+' Q'+q(92,-88)+' '+q(103,-103)+' Q'+q(108,-83)+' '+q(103,-85)+' Q'+q(98,-69)+' '+q(76,-64)+' Q'+q(49,-58)+' '+q(25,-62)+' C'+q(-12,-45)+' '+q(-41,-48)+' '+q(-65,-57)+' Q'+q(-87,-54)+' '+q(-106,-69)+' Q'+q(-121,-76)+' '+q(-126,-96)+'Z';
 const dewlap='M'+P(-14,16)+' Q'+P(11,27)+' '+P(11,40)+' C'+P(-1,47)+' '+q(108,-98)+' '+q(103,-85)+' Q'+q(107,-69)+' '+q(98,-58)+' Q'+q(90,-47)+' '+q(85,-65)+' Q'+q(73,-52)+' '+q(66,-69)+' Q'+q(57,-57)+' '+q(51,-75)+' Q'+q(73,-88)+' '+q(81,-106)+' Q'+q(89,-119)+' '+P(-14,16)+'Z';
 return {skin,belly,dewlap,light:'M'+q(-129,-125)+' Q'+q(-117,-151)+' '+q(-96,-152)+' Q'+q(-62,-152)+' '+q(-33,-146)+' Q'+q(5,-142)+' '+q(22,-148)+' Q'+q(41,-154)+' '+q(50,-170)+' Q'+q(62,-181)+' '+q(76,-167),crease:'M'+q(91,-143)+' Q'+q(83,-126)+' '+q(85,-105)+' Q'+q(82,-89)+' '+q(75,-80)};
}
function tailGeometry(phase=0,activity=0,rest=0,stretch=0){
 const sway=Math.sin(phase)*activity,lag=Math.sin(phase-.8)*activity;
 const a=[-129-stretch*.92,-137],b=[-147,-122],c=[-146+12*sway,-92],d=[-141+22*sway,-66];
 const e=[-140+25*sway,-42-rest*8],f=[-149+31*lag,-29-rest*12],h=[-142+39*lag-rest*12,-20-rest*20],pts=[];
 function cubic(A,B,C,D,t){const u=1-t;return [u*u*u*A[0]+3*u*u*t*B[0]+3*u*t*t*C[0]+t*t*t*D[0],u*u*u*A[1]+3*u*u*t*B[1]+3*u*t*t*C[1]+t*t*t*D[1]];}
 for(let i=0;i<=16;i++)pts.push(cubic(a,b,c,d,i/16));for(let i=1;i<=14;i++)pts.push(cubic(d,e,f,h,i/14));
 const side=s=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy)||1,w=mix(6.4,3.2,i/(pts.length-1));return {x:p[0]-s*dy/r*w,y:p[1]+s*dx/r*w};});
 const A=side(1),B=side(-1).reverse(),last=pts[pts.length-1],prev=pts[pts.length-2],P=q=>xy(q.x,q.y),ang=Math.atan2(last[1]-prev[1],last[0]-prev[0])*180/Math.PI;
 return {skin:'M'+P(A[0])+curve(A)+' L'+P(B[0])+curve(B)+'Z',light:'M'+P(A[1])+curve(A.slice(1).map(q=>({x:q.x+1,y:q.y-1}))),tuft:'translate('+xy(last[0],last[1])+') rotate('+n(ang)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a,chew=0){
 a=clamp(a||0);set(p,'cow-mouth-cavity','d','M30 35Q50 43 70 34Q70 '+n(49+9*a)+' 52 '+n(52+9*a)+' Q34 '+n(49+5*a)+' 30 35Z');
 set(p,'cow-mouth-cavity','opacity',Math.min(1,a*8));set(p,'cow-jaw','transform','translate('+n(chew*.95)+' 0) rotate('+n(13*a+chew*1.3)+' 27 34)');
 set(p,'cow-tongue','transform','translate(0 '+n(6*a)+')');set(p,'cow-tongue','opacity',Math.max(0,(a-.45)*.85));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=(mode==='run'||mode==='trot')&&!still,walk=mode==='walk'&&!still,moving=run||walk;
 const cycle=o.cycle??t/(run?805:1780),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'||mode==='rest'?(still?1:ease(t/1450)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1520))*.5)):0;
 const rum=mode==='ruminate'||graze>.55,chew=rum?(still?.5:Math.sin(t/185)):0;
 const drop=rest*53+(still?0:moving?-(run?1.8:.66)*Math.sin(phase*2)**2:.26*Math.sin(t/970));
 const stretch=run?2.8*Math.sin(phase):0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='moo'?(still?.8:Math.max(0,Math.sin(t/570))**.65):0;
 const hx=115+graze*12+rest*21+stretch*.6,hy=-144+graze*75+rest*42-voice*4;
 const angle=graze*61+rest*5-voice*8+(still?0:moving?Math.sin(phase)*1.65:Math.sin(t/910)*.68);
 set(p,'cow-assembly','transform','translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['cow-body','cow-outline','cow-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['cow-belly','belly'],['cow-dewlap','dewlap'],['cow-back-light','light'],['cow-shoulder-crease','crease']])set(p,id,'d',b[k]);
 for(const id of ['cow-pattern','cow-texture'])set(p,id,'transform','scale('+n(1+stretch/140)+' 1)');
 // The udder contracts upward into the belly when lying, avoiding contact with the floor.
 set(p,'cow-udder','transform','translate('+xy(-stretch*.4,-rest*20)+') translate(-54 -68) scale(1 '+n(1-rest*.25)+') translate(54 68)');
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.48:.77,run?19:11.5,run?11.5:5.3);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?18:38);
 const v=limb({...l,x:l.x*(1+stretch/140)},fx,fy-drop,rest),id='cow-'+l.id;
 for(const k of ['skin','hoof','split','light','crease','hairs'])set(p,id+'-'+k,'d',v[k]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'cow-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(moving?290:680))*(moving?5:2.1);
 set(p,'cow-ear-near','transform','rotate('+n(-6+ear-rest*9-graze*13)+' -24 -20)');
 set(p,'cow-ear-far','transform','rotate('+n(-ear*.65+rest*8-graze*9)+' 21 -20)');
 const tail=tailGeometry(still?0:t/(moving?430:680),still?0:rest?.07:moving?.52:.37,rest,stretch);
 set(p,'cow-tail','d',tail.skin);set(p,'cow-tail-light','d',tail.light);set(p,'cow-tail-tuft','transform',tail.tuft);
 const blink=rest>.68||(!still&&(t+1550)%5200>5020);
 set(p,'cow-eye','opacity',blink?0:1);set(p,'cow-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,rum?.13+.14*Math.abs(chew):0),chew);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoCow=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.cow=apply;
})(globalThis);

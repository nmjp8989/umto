// White rhinoceros-inspired animal: rounded skin folds, two horns, three-toed feet and charging.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-102,"y":-90,"foot":-106,"ground":-6,"far":true,"rear":true,"phase":0.5,"run":0.57},{"id":"fore-far","x":38,"y":-100,"foot":43,"ground":-6,"far":true,"rear":false,"phase":0.25,"run":0.12},{"id":"hind-near","x":-92,"y":-93,"foot":-96,"ground":0,"far":false,"rear":true,"phase":0,"run":0.47},{"id":"fore-near","x":65,"y":-101,"foot":70,"ground":0,"far":false,"rear":false,"phase":0.75,"run":0}];
function legShape(l,fx=l.foot,fy=l.ground,rest=0){
const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
const kneeX=mix(x+(l.rear?11:-5)+dx*.40,fx-(l.rear?15:12),rest),kneeY=mix(y+36*k,fy-20*k,rest);
const hockX=mix(kneeX+(l.rear?-10:2),fx-5*k,.54),hockY=fy-25*k;
const a= l.rear?28:23,b=l.rear?19:17;
const skin='M'+xy(x-a*k,y-5*k)+' C'+xy(x-(a+5)*k,y+10*k)+' '+xy(kneeX-(b+2)*k,kneeY-10*k)+' '+xy(kneeX-b*k,kneeY)+' Q'+xy(hockX-14*k,hockY)+' '+xy(fx-12*k,fy-12*k)+' Q'+xy(fx-17*k,fy-8*k)+' '+xy(fx-15*k,fy-2*k)+' Q'+xy(fx-14*k,fy)+' '+xy(fx-8*k,fy)+' L'+xy(fx+13*k,fy)+' Q'+xy(fx+19*k,fy)+' '+xy(fx+16*k,fy-7*k)+' Q'+xy(hockX+12*k,hockY)+' '+xy(kneeX+b*k,kneeY)+' C'+xy(kneeX+(b+3)*k,kneeY-12*k)+' '+xy(x+(a+5)*k,y+8*k)+' '+xy(x+a*k,y-4*k)+' Q'+xy(x,y-21*k)+' '+xy(x-a*k,y-5*k)+'Z';
const nails=Array.from({length:3},(_,i)=>{const a=fx+(-10+i*9)*k;return 'M'+xy(a,fy-.8*k)+' Q'+xy(a-1.2*k,fy-7.1*k)+' '+xy(a+3.1*k,fy-7.7*k)+' Q'+xy(a+7*k,fy-7*k)+' '+xy(a+6*k,fy-.8*k)+'Z';}).join(' ');
return {skin,nails,crease:'M'+xy(kneeX-12*k,kneeY-1*k)+' Q'+xy(kneeX,kneeY+4*k)+' '+xy(kneeX+12*k,kneeY-1*k)+' M'+xy(hockX-8*k,hockY+4*k)+' Q'+xy(hockX,hockY+7*k)+' '+xy(hockX+7*k,hockY+4*k),light:'M'+xy(x-13*k,y+4*k)+' Q'+xy(kneeX-8*k,kneeY-6*k)+' '+xy(kneeX-8*k,kneeY)+' Q'+xy(hockX-7*k,hockY)+' '+xy(fx-6*k,fy-13*k)};
}
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){
 a=clamp(a||0);const angle=a*13,rad=angle*Math.PI/180,cs=Math.cos(rad),sn=Math.sin(rad);
 const q=(x,y)=>xy(56+(x-56)*cs-(y-40)*sn,40+(x-56)*sn+(y-40)*cs);
 set(p,'rhino-mouth-cavity','d','M57 40Q84 50 125 38Q'+q(133,48)+' '+q(122,55)+' Q'+q(100,65)+' '+q(79,59)+' Q'+q(63,55)+' 57 40Z');
 set(p,'rhino-mouth-cavity','opacity',Math.min(1,a*8));set(p,'rhino-jaw','transform','rotate('+n(angle)+' 56 40)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,charge=mode==='charge',run=(mode==='run'||charge)&&!still,walk=mode==='walk'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(charge?465:run?620:1530),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1300)):0;
 const graze=mode==='graze'?(still?1:ease(t/1000)*(.92+.08*Math.sin(t/310))):0;
 const aggressive=charge||mode==='threat'||mode==='paw';
 const threat=aggressive?(still?1:ease(t/520)):0;
 const paw=mode==='paw'?(still?.8:Math.sin(Math.PI*clamp(((t%1700)-220)/900))**2):0;
 const bob=rest*46+(still?0:travel?-(charge?3.2:run?2.4:.9)*Math.sin(phase*2)**2:.28*Math.sin(t/820));
 set(p,'rhino-assembly','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let fx=l.foot+rest*(l.rear?12:19),fy=l.ground;
  if(travel){const s=g.UmtoMotion.stride(cycle+l[run?'run':'phase'],charge?.39:run?.46:.72,charge?27:run?21:10,charge?17:run?14:5.5);fx+=(o.direction??1)*s.x;fy-=s.lift;}
  if(!l.far&&!l.rear){fx+=paw*27;fy-=paw*14;}
  const q=legShape(l,fx,fy-bob,rest),id='rhino-'+l.id;
  for(const k of ['skin','nails','crease','light'])set(p,id+'-'+k,'d',q[k]);if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const hx=94+graze*16+threat*6+rest*4,hy=-133+graze*33+threat*9+rest*10,tilt=graze*38+threat*13+rest*15+(still?0:travel?Math.sin(phase)*(charge?2.9:1.8):Math.sin(t/930)*.6);
 set(p,'rhino-head','transform','translate('+xy(hx,hy)+') rotate('+n(tilt)+' -18 0)');
 set(p,'rhino-neck','d','M49-177Q77-193 '+xy(hx+9,hy-29)+' Q'+xy(hx+32,hy-11)+' '+xy(hx+31,hy+23)+' Q'+xy(hx+34,hy+45)+' '+xy(hx+10,hy+67)+' Q81-49 63-58Q79-93 63-124Z');
 set(p,'rhino-neck-fold','d','M'+xy(hx-14,hy-23)+' Q69-136 '+xy(hx-8,hy+20)+' Q96-98 86-79');
 const flick=still?0:Math.sin(t/430)*(run?5.1:2.8);
 set(p,'rhino-ear-near','transform','rotate('+n(-9+flick-threat*24-rest*12)+' -17 -29)');
 set(p,'rhino-ear-far','transform','rotate('+n(10-flick*.7+threat*18+rest*7)+' 9 -24)');
 set(p,'rhino-tail','transform','rotate('+n((still?0:Math.sin(t/(travel?200:680))*(run?9:3))-threat*13)+' -145 -139)');
 const blink=rest>.65||(!still&&(t+1100)%4470>4290);
 set(p,'rhino-eye','opacity',blink?0:1);set(p,'rhino-lid','opacity',blink?1:0);
 const sniff=mode==='snort'||charge?(still?.65:Math.max(0,Math.sin(t/150))**2):0;
 set(p,'rhino-nostrils','transform','translate(108 21) scale('+n(1+sniff*.20)+') translate(-108 -21)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1):mode==='snort'?sniff*.31:graze*.26*Math.sin(t/140)**2;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoRhino=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.rhino=apply;
})(globalThis);

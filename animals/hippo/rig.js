// Dedicated hippopotamus: rounded skin, four-toed feet, ground-compensated gait and articulated yawn.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-105,"y":-76,"foot":-105,"ground":-6,"far":true,"rear":true,"phase":0.5,"run":0.54},{"id":"fore-far","x":35,"y":-79,"foot":35,"ground":-6,"far":true,"rear":false,"phase":0.25,"run":0.08},{"id":"hind-near","x":-94,"y":-78,"foot":-92,"ground":0,"far":false,"rear":true,"phase":0,"run":0.48},{"id":"fore-near","x":62,"y":-81,"foot":63,"ground":0,"far":false,"rear":false,"phase":0.75,"run":0}];
function legShape(l,fx=l.foot,fy=l.ground,rest=0){
const k=l.far?.83:1,x=l.x,y=l.y,dx=fx-l.foot;
const kneeX=mix(x+(l.rear?5:-3)+dx*.38,fx-(l.rear?12:8),rest),kneeY=mix(y+28*k,fy-15*k,rest);
const ankleX=mix(x+dx*.75,fx-6*k,.45),ankleY=fy-12*k,w=15*k;
const skin='M'+xy(x-25*k,y-3*k)+' Q'+xy(x-29*k,y+14*k)+' '+xy(kneeX-18*k,kneeY)+' Q'+xy(ankleX-13*k,ankleY-5*k)+' '+xy(fx-13*k,fy-7*k)+' Q'+xy(fx-17*k,fy)+' '+xy(fx-10*k,fy)+' L'+xy(fx+17*k,fy)+' Q'+xy(fx+21*k,fy-2*k)+' '+xy(fx+17*k,fy-8*k)+' Q'+xy(ankleX+13*k,ankleY-6*k)+' '+xy(kneeX+17*k,kneeY)+' Q'+xy(x+29*k,y+11*k)+' '+xy(x+25*k,y-2*k)+' Q'+xy(x,y-20*k)+' '+xy(x-25*k,y-3*k)+'Z';
const nails=Array.from({length:4},(_,i)=>{const a=fx+(-10+i*7)*k;return 'M'+xy(a,fy-1.1*k)+' Q'+xy(a-1*k,fy-6.7*k)+' '+xy(a+2.5*k,fy-7.3*k)+' Q'+xy(a+6*k,fy-6.7*k)+' '+xy(a+5*k,fy-1.1*k)+'Z';}).join(' ');
return {skin,nails,crease:'M'+xy(kneeX-12*k,kneeY)+' Q'+xy(kneeX,kneeY+3*k)+' '+xy(kneeX+12*k,kneeY),light:'M'+xy(x-13*k,y+5*k)+' Q'+xy(kneeX-8*k,kneeY-1*k)+' '+xy(ankleX-8*k,ankleY)+' Q'+xy(fx-7*k,fy-9*k)+' '+xy(fx-6*k,fy-8*k)};
}
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){
 a=clamp(a||0);const angle=a*39,rad=angle*Math.PI/180,cs=Math.cos(rad),sn=Math.sin(rad);
 const q=(x,y)=>xy(14+(x-14)*cs-(y-15)*sn,15+(x-14)*sn+(y-15)*cs);
 set(p,'hippo-mouth-cavity','d','M16 15Q60 38 117 23Q'+q(127,25)+' '+q(119,39)+' Q'+q(82,56)+' '+q(52,50)+' Q'+q(30,44)+' 16 15Z');
 set(p,'hippo-mouth-cavity','opacity',Math.min(1,a*10));
 set(p,'hippo-lower-jaw','transform','rotate('+n(angle)+' 14 15)');
 const teeth=clamp((a-.15)*4);set(p,'hippo-lower-teeth','opacity',teeth);set(p,'hippo-upper-teeth','opacity',teeth);
 set(p,'hippo-tongue','opacity',clamp((a-.25)*3));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,walk=(mode==='walk'||mode==='wade')&&!still,run=mode==='run'&&!still,travel=walk||run,wade=mode==='wade';
 const cycle=o.cycle??t/(run?620:wade?1900:1600),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1300)):0;
 const graze=mode==='graze'?(still?1:ease(t/900)*(.91+.09*Math.sin(t/340))):0;
 const yawn=mode==='yawn'?(still?1:Math.sin(Math.PI*((t%4500)/4500))**2):0;
 const bob=rest*33+(still?0:travel?-(run?2.3:.85)*Math.sin(phase*2)**2:.32*Math.sin(t/850));
 set(p,'hippo-assembly','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let fx=l.foot+rest*(l.rear?8:15),fy=l.ground;
  if(travel){const s=g.UmtoMotion.stride(cycle+l[run?'run':'phase'],run?.46:wade?.8:.72,run?18:wade?7:10,run?12:wade?3:5);fx+=(o.direction??1)*s.x;fy-=s.lift;}
  const q=legShape(l,fx,fy-bob,rest),id='hippo-'+l.id;
  for(const k of ['skin','nails','crease','light'])set(p,id+'-'+k,'d',q[k]);
  if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const hx=75+graze*12+rest*3,hy=-111+graze*31+rest*8-yawn*8,tilt=graze*23+rest*6-yawn*10+(still?0:travel?Math.sin(phase)*1.6:Math.sin(t/950)*.6);
 set(p,'hippo-head','transform','translate('+xy(hx,hy)+') rotate('+n(tilt)+' -18 0)');
 set(p,'hippo-neck','d','M38-139Q71-153 '+xy(hx+18,hy-16)+' Q'+xy(hx+36,hy+11)+' '+xy(hx+16,hy+46)+' Q73-40 43-47Q61-72 49-100Z');
 const flick=still?0:Math.sin(t/380)*(run?4.5:2.4);
 set(p,'hippo-ear-near','transform','rotate('+n(-8+flick-rest*15)+' -10 -39)');
 set(p,'hippo-ear-far','transform','rotate('+n(7-flick*.7+rest*10)+' 35 -40)');
 set(p,'hippo-tail','transform','rotate('+n(still?0:Math.sin(t/(travel?190:600))*(travel?8:3))+' -145 -117)');
 const blink=rest>.6||(!still&&(t+1250)%4350>4180);
 for(const suffix of ['','-far']){set(p,'hippo-eye'+suffix,'opacity',blink?0:1);set(p,'hippo-lid'+suffix,'opacity',blink?1:0);}
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1)*.37:mode==='grunt'?Math.max(0,Math.sin(t/190))**2*.44:0;
 const chewing=graze*.15*Math.sin(t/140)**2;mouth(p,o.opening??Math.max(voice,chewing,yawn));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoHippo=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.hippo=apply;
})(globalThis);

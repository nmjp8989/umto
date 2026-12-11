// Mole: small ground gait and alternating spade-paw digging strokes.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-49,"y":-29,"rest":-43,"ground":-4,"phase":0.5,"far":true,"rear":true},{"id":"front-far","x":18,"y":-34,"rest":28,"ground":-4,"phase":0.25,"far":true,"rear":false},{"id":"hind-near","x":-59,"y":-29,"rest":-53,"ground":0,"phase":0,"far":false,"rear":true},{"id":"front-near","x":38,"y":-36,"rest":49,"ground":0,"phase":0.75,"far":false,"rear":false}];
function geometry(l,fx=l.rest,fy=l.ground,drop=0,rest=0,angle=0){
 const k=l.far?.8:1,x=l.x,y=l.y+drop,px=mix(fx,l.rear?-38:57,rest),py=fy,dx=px-x,w=(l.rear?14:16.5)*k;
 const wristY=py-(l.rear?6:11)*k,wr=l.rear?5.3:7.1;
 const skin='M'+xy(x-w,y)+' C'+xy(x-w-3*k,y+10*k)+' '+xy(x-8*k+dx*.35,wristY-8*k)+' '+xy(px-wr*k,wristY)+' Q'+xy(px,wristY+4*k)+' '+xy(px+wr*k,wristY)+' C'+xy(px+wr*k,wristY-9*k)+' '+xy(x+w+2*k,y+9*k)+' '+xy(x+w,y)+' Q'+xy(x,y-10*k)+' '+xy(x-w,y)+'Z';
 const crease='M'+xy(x-5*k,y+11*k)+' Q'+xy(x+dx*.25,y+15*k)+' '+xy(x+6*k,y+9*k);
 return {skin,crease,paw:'translate('+xy(px,wristY)+') rotate('+n(angle)+') scale('+n(k)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const u=clamp(v);return u*u*(3-2*u);};
function mouth(p,opening){
 const a=clamp(opening||0),d=5*a;
 set(p,'mole-mouth-cavity','d','M36 17Q49 22 61 14Q59 '+n(23+d)+' 48 '+n(25+d)+' Q42 '+n(25+d)+' 36 17Z');
 set(p,'mole-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'mole-jaw','d','M30 18Q46 '+n(25+d)+' 61 14Q62 '+n(26+d)+' 49 '+n(29+d)+' Q36 '+n(31+d)+' 30 23Z');
}
function digStroke(t){
 const f=((t%1)+1)%1;
 // Lift and reach forward, plant the broad claws, then sweep back.
 if(f<.36){const u=ease(f/.36);return {x:mix(-15,23,u),lift:14*Math.sin(Math.PI*u),angle:-16*Math.sin(Math.PI*u)};}
 if(f<.78){const u=ease((f-.36)/.42);return {x:mix(23,-15,u),lift:0,angle:7*Math.sin(Math.PI*u)};}
 return {x:-15,lift:0,angle:0};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,dig=mode==='dig'&&!still,moving=run||walk,cycle=o.cycle??t/(dig?780:run?570:1250),phase=cycle*Math.PI*2;
 const rest=clamp(o.rest??(mode==='sleep'?still?1:ease(t/1050):0)),weight=still?0:(o.weight??1)*(1-rest);
 const bob=still?0:moving?-(run?1.5:.65)*Math.sin(phase*2)**2*weight:.25*Math.sin(t/810),drop=9*rest+(dig?5+1.3*Math.sin(phase*2):0)+bob;
 const trans='translate(0 '+n(drop)+')';
 set(p,'mole-body','transform',trans);set(p,'mole-torso-outline','transform',trans);
 set(p,'mole-tail','transform',trans+' rotate('+n(still?0:Math.sin(t/530)*(moving?3:1.4))+' -77 -33)');
 for(const l of legs){
  let x=l.rest,y=l.ground,angle=0;
  if(o.feet?.[l.id]){x=o.feet[l.id].x;y=o.feet[l.id].y;angle=o.feet[l.id].angle??0;}else if(moving&&weight){
   const step=g.UmtoMotion.stride(cycle+l.phase,run?.48:.73,run?9:4.8,run?5:2.8);
   x+=(o.direction??1)*step.x*weight;y-=step.lift*weight;angle=-step.lift*(l.rear?.8:1.3);
  }
  if(dig&&!l.rear){const s=digStroke(cycle+(l.far?.5:0));x+=s.x*weight;y-=s.lift*weight;angle=s.angle*weight;}
  const q=geometry(l,x,y,drop,rest,angle),id='mole-'+l.id;
  for(const k of ['skin','crease'])set(p,id+'-'+k,'d',q[k]);
  if(!l.far)set(p,id+'-outline','d',q.skin);
  set(p,id+'-paw','transform',q.paw);
 }
 const nod=still?0:dig?5+2.2*Math.sin(phase*2):moving?Math.sin(phase)*1.7*weight:.6*Math.sin(t/780);
 set(p,'mole-head','transform','translate('+xy(53+rest*3,-46+drop+rest*7)+') rotate('+n(nod+rest*11+(o.headTilt??0))+' -10 4)');
 set(p,'mole-nose','transform','translate('+n(still?0:Math.sin(t/105)*.25)+' '+n(still?0:Math.sin(t/139)*.3)+')');
 const blink=rest>.65||(!still&&(t+850)%3960>3810);
 set(p,'mole-eye','opacity',blink?0:1);set(p,'mole-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):0;
 mouth(p,o.opening??speech);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoMole=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.mole=apply;
})(globalThis);

// Hedgehog: continuous tiny foot contours, relaxed rest and protective curl.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-48,"y":-24,"rest":-43,"ground":-3,"phase":0.5,"fast":0.5,"far":true,"rear":true},{"id":"front-far","x":19,"y":-25,"rest":24,"ground":-3,"phase":0.25,"fast":0,"far":true,"rear":false},{"id":"hind-near","x":-57,"y":-25,"rest":-54,"ground":0,"phase":0,"fast":0,"far":false,"rear":true},{"id":"front-near","x":34,"y":-25,"rest":39,"ground":0,"phase":0.75,"fast":0.5,"far":false,"rear":false}];
function limb(l,fx=l.rest,fy=l.ground,tuck=0,drop=0){
 const k=l.far?.81:1,x=mix(l.x,l.rear?-28:25,tuck),y=l.y+drop,px=mix(fx,l.rear?-25:26,tuck),py=fy,dx=px-x,w=8.6*k;
 const skin='M'+xy(x-w,y)+' C'+xy(x-w-3*k,y+7*k)+' '+xy(px-5*k+dx*.18,py-16*k)+' '+xy(px-5*k,py-7*k)+' Q'+xy(px-9*k,py-5*k)+' '+xy(px-9*k,py-2*k)+' Q'+xy(px-9*k,py)+' '+xy(px-6*k,py)+' L'+xy(px+8*k,py)+' Q'+xy(px+12*k,py)+' '+xy(px+12*k,py-3*k)+' Q'+xy(px+11*k,py-7*k)+' '+xy(px+5*k,py-8*k)+' C'+xy(px+3*k,py-17*k)+' '+xy(x+w+2*k,y+8*k)+' '+xy(x+w,y)+' Q'+xy(x,y-9*k)+' '+xy(x-w,y)+'Z';
 const toes=[3,6,9].map(a=>'M'+xy(px+a*k,py-.5)+' Q'+xy(px+(a+.5)*k,py-2)+' '+xy(px+(a-.4)*k,py-3.7)).join(' ');
 const light='M'+xy(px-4*k,py-4)+' Q'+xy(px+1*k,py-5.7)+' '+xy(px+6*k,py-4);
 return {skin,toes,light};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const u=clamp(v);return u*u*(3-2*u);};
function mouth(p,opening){
 const a=clamp(opening||0),d=5*a;
 set(p,'hedgehog-mouth-cavity','d','M33 13Q44 18 56 11Q55 '+n(21+d)+' 44 '+n(23+d)+' Q37 '+n(22+d)+' 33 13Z');
 set(p,'hedgehog-mouth-cavity','opacity',Math.min(1,8*a));
 set(p,'hedgehog-jaw','d','M28 15Q42 '+n(21+d)+' 56 11Q57 '+n(23+d)+' 44 '+n(25+d)+' Q33 '+n(28+d)+' 28 21Z');
}
function pose(p,mode,t,options={}){
 const still=!!options.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,moving=walk||run,cycle=options.cycle??t/(run?560:1140),phase=cycle*Math.PI*2;
 const curl=clamp(options.curl??(mode==='curl'?still?1:ease((t-100)/1550):0));
 const rest=clamp(options.rest??(mode==='sleep'?still?1:ease(t/1050):0));
 const tuck=Math.max(curl,rest*.6),weight=still?0:(options.weight??1)*(1-tuck);
 const breath=still?0:.24*Math.sin(t/850),bob=moving?-(run?1.15:.55)*Math.sin(phase*2)**2*weight:breath;
 const drop=rest*4+bob;
 set(p,'hedgehog-underbelly','transform','translate('+xy(curl*7,drop)+') scale('+n(1-.22*curl)+' 1)');
 set(p,'hedgehog-underbelly','opacity',n(1-ease((curl-.62)/.36)));
 // Tail starts well inside the rump; match the belly's compression and motion.
 set(p,'hedgehog-tail','transform','translate('+xy(7*curl,drop)+') scale('+n(1-.22*curl)+' 1)');
 set(p,'hedgehog-tail','opacity',n(1-ease((curl-.25)/.65)));
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(options.feet?.[l.id]){x=options.feet[l.id].x;y=options.feet[l.id].y;}else if(moving&&weight){
   const step=g.UmtoMotion.stride(cycle+(run?l.fast:l.phase),run?.47:.69,run?7:4.1,run?4.4:2.5);
   x+=(options.direction??1)*step.x*weight;y-=step.lift*weight;
  }
  const q=limb(l,x,y,tuck,drop),id='hedgehog-'+l.id;
  for(const k of ['skin','toes','light'])set(p,id+'-'+k,'d',q[k]);
  set(p,id,'opacity',n(1-ease((curl-.6)/.4)));
 }
 const nod=still?0:moving?Math.sin(phase)*1.5*weight:.55*Math.sin(t/690);
 set(p,'hedgehog-head','transform','translate('+xy(68-75*curl+rest*2,-36+drop+curl*4+rest*6)+') rotate('+n(73*curl+rest*11+nod+(options.headTilt??0))+' -9 3) scale('+n(1-.18*curl)+')');
 // The shell is painted in front: the face disappears progressively beneath it,
 // and the small remaining silhouette vanishes only after the tuck is complete.
 set(p,'hedgehog-head','opacity',n(1-ease((curl-.7)/.29)));
 set(p,'hedgehog-spine-coat','transform','translate('+xy(-17+14*curl,-49+drop-curl*2-rest*2)+') scale('+n(.95-.19*curl+rest*.025)+' '+n(1+.18*curl-rest*.055)+')');
 set(p,'hedgehog-ear-near','transform','rotate('+n(-curl*26-rest*8+(still?0:Math.sin(t/480)*1.4))+' -13 -16)');
 set(p,'hedgehog-ear-far','transform','rotate('+n(curl*17+rest*7)+' 14 -16)');
 set(p,'hedgehog-nose-tip','transform','translate('+n(still?0:Math.sin(t/120)*.30*(1-tuck))+' '+n(still?0:Math.sin(t/145)*.26*(1-tuck))+')');
 const blink=curl>.36||rest>.66||(!still&&(t+920)%4100>3930);
 set(p,'hedgehog-eye','opacity',blink?0:1);set(p,'hedgehog-lid','opacity',blink?1:0);
 const opening=options.opening??(mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):0);
 mouth(p,opening*(1-tuck));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoHedgehog=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.hedgehog=apply;
})(globalThis);

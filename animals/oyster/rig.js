// Oyster: irregular bivalve, a fixed hinge, front/back valve surfaces and stylized mantle animation.
(function(g){'use strict';
const n=v=>+v.toFixed(3),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function valve(p,opening){
 const a=clamp(opening),theta=(62+82*a)*Math.PI/180;
 const proj=Math.cos(theta),sign=proj<0?-1:1;
 // Rotate the upper valve around its rear hinge in projected 3D.
 // A minimum projected thickness preserves a visible shell edge at edge-on.
 const sy=sign*Math.max(.028,Math.abs(proj)),sx=1-.045*a;
 const inner=ease((-proj+.035)/.1);
 set(p,'oyster-upper','transform','translate(0 -58) scale('+n(sx)+' '+n(sy)+')');
 set(p,'oyster-upper-inner','opacity',n(inner));
 set(p,'oyster-upper-outer','opacity',n(1-inner));
 set(p,'oyster-animal','opacity',n(ease((a-.065)/.24)));
}
function mouth(p,a){
 a=clamp(a||0);
 set(p,'oyster-mouth-cavity','d','M-12-13Q0-8 12-13Q'+n(9-2*a)+' '+n(-4+6*a)+' 0 '+n(-3+8*a)+' Q'+n(-9+2*a)+' '+n(-4+6*a)+' -12-13Z');
 set(p,'oyster-mouth-cavity','opacity',n(Math.min(1,a*7)));
 set(p,'oyster-tongue-tip','opacity',n(Math.max(0,a-.23)*.85));
 set(p,'oyster-tongue-tip','transform','translate(0 '+n(7*a)+')');
 set(p,'oyster-mouth','d','M-12-13Q0 '+n(-4+8*a)+' 12-13');
}
function snap(t){
 const u=((t/3900)%1+1)%1;
 if(u<.22)return .86+.055*Math.sin(Math.PI*u/.22);
 if(u<.29)return mix(.86,0,ease((u-.22)/.07));
 if(u<.52)return 0;
 if(u<.9)return .86*ease((u-.52)/.38);
 return .86;
}
function opening(mode,t,still){
 if(mode==='open')return still?1:mix(.13,1,ease(t/900));
 if(mode==='close'||mode==='sleep')return still?0:mix(.89,0,ease(t/850));
 if(mode==='snap')return still?0:snap(t);
 if(mode==='feed')return .55+(still?0:.055*Math.sin(t/680));
 if(mode==='talk')return .91;
 return .92+(still?0:.024*Math.sin(t/1350));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,a=clamp(o.opening??opening(mode,t,still));
 const feeding=mode==='feed',voice=mode==='talk'?(still?.55:Math.pow(Math.max(0,.72*Math.sin(t/98)+.28*Math.sin(t/49)),1.15)):0;
 const breath=still?0:Math.sin(t/910)*.012;
 valve(p,a);
 set(p,'oyster-animal','transform','translate(0 '+n((1-a)*6)+') translate(0 -21) scale('+n(1+breath+.012*voice)+' '+n(1+breath+.024*voice)+') translate(0 21)');
 set(p,'oyster-frill','transform','translate(0 -25) scale('+n(1+(feeding?.018*Math.sin(t/220):0))+' '+n(1+(feeding?.044*Math.sin(t/240):0))+') translate(0 25)');
 const blink=mode==='sleep'||mode==='close'||(mode==='snap'&&a<.2)||(!still&&(t+1210)%4650>4480);
 set(p,'oyster-eyes','opacity',blink?0:1);set(p,'oyster-lids','opacity',blink?1:0);
 mouth(p,o.speech??voice);
 for(let i=0;i<7;i++){
  const u=still?.45:((t/(2250+i*80)+i/7)%1+1)%1;
  set(p,'oyster-bubble-'+i,'opacity',feeding?n(.66*Math.sin(Math.PI*u)):0);
  set(p,'oyster-bubble-'+i,'transform','translate('+xy((i%2?1:-1)*5*Math.sin(u*Math.PI),-u*42)+') scale('+n(.65+.35*u)+')');
 }
 return a;
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoOyster=Object.freeze({valve,opening,pose,mouth,snap,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.oyster=apply;
})(globalThis);

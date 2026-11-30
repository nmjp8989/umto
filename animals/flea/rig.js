// Flea: laterally compressed shell, powerful hind legs, grounded crouch and jumping cycle.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-16,"y":-57,"kx":-51,"ky":-37,"mx":-30,"my":-12,"foot":-51,"ground":-5,"far":true,"phase":0.5,"hind":true},{"id":"mid-far","x":3,"y":-59,"kx":-11,"ky":-31,"mx":7,"my":-13,"foot":0,"ground":-5,"far":true,"phase":0},{"id":"front-far","x":22,"y":-57,"kx":45,"ky":-40,"mx":40,"my":-14,"foot":61,"ground":-5,"far":true,"phase":0.5},{"id":"hind-near","x":-18,"y":-48,"kx":-57,"ky":-32,"mx":-32,"my":-10,"foot":-57,"ground":0,"far":false,"phase":0,"hind":true},{"id":"mid-near","x":5,"y":-47,"kx":-10,"ky":-24,"mx":10,"my":-10,"foot":2,"ground":0,"far":false,"phase":0.5},{"id":"front-near","x":24,"y":-48,"kx":49,"ky":-29,"mx":43,"my":-12,"foot":65,"ground":0,"far":false,"phase":0}];
function limb(l,fx=l.foot,fy=l.ground,bob=0,extend=0,tuck=0){
 const k=l.far?.8:1,x=l.x,y=l.y+bob,dx=fx-l.foot,lift=l.ground-fy;
 const a={x:mix(l.kx+dx*.33-extend*(l.hind?9:0),x-9,tuck),y:mix(l.ky+bob-lift*.18+extend*(l.hind?4:0),y+9,tuck)};
 const b={x:mix(l.mx+dx*.66-extend*(l.hind?10:0),x-23,tuck),y:mix(l.my-lift*.52,bob+l.y+19,tuck)};
 const c={x:mix(fx,x-26,tuck),y:mix(fy,bob+l.y+28,tuck)};
 const ax=a.x-x,ay=a.y-y,d=Math.hypot(ax,ay)||1,px=-ay/d,py=ax/d;
 const p=(t,w)=>xy(mix(x,a.x,t)+px*w,mix(y,a.y,t)+py*w);
 const w=(l.hind?11.7:6.3)*k;
 const femur='M'+p(0,w*.37)+' C'+p(.18,w)+' '+p(.55,w)+' '+p(.79,w*.56)+' Q'+p(1,w*.35)+' '+p(1,-w*.26)+' C'+p(.67,-w*.88)+' '+p(.22,-w*.9)+' '+p(0,-w*.34)+' Q'+p(-.11,0)+' '+p(0,w*.37)+'Z';
 const tibia='M'+xy(a.x,a.y)+' Q'+xy(mix(a.x,b.x,.56),mix(a.y,b.y,.32))+' '+xy(b.x,b.y);
 const tarsus='M'+xy(b.x,b.y)+' Q'+xy(mix(b.x,c.x,.53),mix(b.y,c.y,.39))+' '+xy(c.x,c.y-1.2*k);
 const joints='M'+xy(a.x,a.y)+' l.08 .08 M'+xy(b.x,b.y)+' l.08 .08';
 const shine='M'+p(.08,-w*.23)+' Q'+p(.39,-w*.62)+' '+p(.82,-w*.26);
 const spines=[];
 for(let i=0;i<5;i++){const t=.19+i*.15,hx=mix(a.x,b.x,t),hy=mix(a.y,b.y,t),s=l.hind?4.8:3.2;spines.push('M'+xy(hx,hy)+' l'+xy(-s*k,-2.6*k));}
 const claws='M'+xy(c.x,c.y-1.2*k)+' q'+xy(3.7*k,-1.2*k)+' '+xy(5.2*k,.5*k)+' M'+xy(c.x,c.y-1.2*k)+' q'+xy(2*k,1.4*k)+' '+xy(3.8*k,1.15*k);
 return {femur,tibia,tarsus,joints,shine,spines:spines.join(' '),claws};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'flea-mouth-cavity','opacity',Math.min(1,a*8));set(p,'flea-mouthparts','transform','rotate('+n(14*a)+' 29 17)');}
function jump(t){
 const u=((t/1850)%1+1)%1;
 if(u<.24){const q=ease(u/.24);return {drop:13*q,height:0,extend:0,tuck:0,pitch:0};}
 if(u<.31){const q=ease((u-.24)/.07);return {drop:13-17*q,height:0,extend:q,tuck:0,pitch:0};}
 if(u<.67){const q=(u-.31)/.36,h=68*4*q*(1-q),gate=Math.sin(Math.PI*q);return {drop:-4*(1-ease(q/.22)),height:h,extend:1-ease(q/.3),tuck:.8*gate,pitch:-17*gate+12*Math.sin(2*Math.PI*q)*gate};}
 if(u<.78){const q=(u-.67)/.11;return {drop:11*Math.sin(Math.PI*q*.5),height:0,extend:0,tuck:0,pitch:0};}
 return {drop:11*(1-ease((u-.78)/.22)),height:0,extend:0,tuck:0,pitch:0};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,isJump=mode==='jump'||mode==='hop',walk=mode==='walk'&&!still,run=mode==='run'&&!still,moving=walk||run;
 const j=isJump?(still?{drop:0,height:42,extend:0,tuck:.74,pitch:-11}:jump(t)):{drop:0,height:0,extend:0,tuck:0,pitch:0};
 const cycle=o.cycle??t/(run?395:850),phase=cycle*Math.PI*2;
 const groom=mode==='groom'?(still?.86:ease((1-Math.cos(t/650))*.5)):0;
 const feed=mode==='feed'?(still?.7:.6+.32*Math.sin(t/235)):0;
 const bob=j.drop+(still?0:moving?-.65*Math.sin(phase*2)**2:isJump?0:.19*Math.sin(t/720));
 set(p,'flea-body','transform','translate(0 '+n(bob)+')');
 set(p,'flea-abdomen','transform','rotate('+n(2*j.extend-4*j.tuck+(still?0:Math.sin(t/610)*1.1))+' -25 -62)');
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.53:.71,run?10:5.7,run?6:3.5);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(isJump){fx-=j.extend*(l.hind?11:4);if(!l.hind)fy-=j.extend*3;}
 if(l.id.includes('front')&&groom>.01){const rub=still?0:Math.sin(t/105+(l.far?Math.PI:0))*3.1*groom;fx=mix(fx,51+(l.far?-6:0)+rub,groom);fy=mix(fy,-84+(l.far?-6:0)+rub*.65,groom);}
 const q=limb(l,fx,fy,bob,j.extend,j.tuck),id='flea-leg-'+l.id;
 for(const k of ['femur','tibia','tarsus','joints','shine','spines','claws'])set(p,id+'-'+k,'d',q[k]);
 for(const k of ['tibia','tarsus'])set(p,id+'-'+k+'-edge','d',q[k]);
 }
 const nod=still?0:Math.sin(t/690)*(moving?1.45:.8);
 set(p,'flea-head','transform','translate(30 -74) rotate('+n(nod+feed*10+groom*3-j.extend*4)+' -9 3)');
 set(p,'flea-antenna','transform','rotate('+n((still?0:Math.sin(t/210)*4)+groom*7)+' -8 -6)');
 // An expressive stylized eyelid is provided for story close-ups.
 const blink=!still&&(t+1190)%4210>4050;set(p,'flea-eye-group','opacity',blink?0:1);set(p,'flea-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/47)),1.1):0;
 mouth(p,o.opening??Math.max(voice,feed*.6*Math.sin(t/104)**2));return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.height)+') rotate('+n(j.pitch)+' 0 -46)');}
g.UmtoFlea=Object.freeze({pose,mouth,jump,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.flea=apply;
})(globalThis);

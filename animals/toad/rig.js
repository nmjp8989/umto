// Toad: compact terrestrial body, deforming limbs, short hops and expanding vocal throat.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far-hind","x":-44,"y":-49,"foot":-39,"ground":-5,"far":true,"hind":true,"phase":0.5},{"id":"far-fore","x":22,"y":-46,"foot":35,"ground":-5,"far":true,"hind":false,"phase":0},{"id":"near-hind","x":-51,"y":-48,"foot":-47,"ground":0,"far":false,"hind":true,"phase":0},{"id":"near-fore","x":33,"y":-44,"foot":45,"ground":0,"far":false,"hind":false,"phase":0.5}];
function limb(l,fx=l.foot,fy=l.ground,drop=0,extend=0,tuck=0){
 const k=l.far?.82:1,x=l.x,y=l.y+drop,dx=fx-l.foot;
 const knee={x:l.hind?mix(x+18+dx*.28,x-23,extend):x+13+dx*.32,y:l.hind?mix(y+6,y+12,extend):y+13};
 const ankle={x:l.hind?mix(fx-12,fx-18,extend):fx-6,y:fy-6*k};
 const foot={x:fx,y:fy-3*k};
 const a={x:mix(knee.x,x+8,tuck),y:mix(knee.y,y+8,tuck)};
 const b={x:mix(ankle.x,x-10,tuck),y:mix(ankle.y,y+18,tuck)};
 const c={x:mix(foot.x,x+2,tuck),y:mix(foot.y,y+23,tuck)};
 // Broad rounded thighs blend into narrow shins with a continuous, tapered contour.
 const vx=a.x-x,vy=a.y-y,len=Math.hypot(vx,vy)||1,px=-vy/len,py=vx/len;
 const W=(l.hind?21:9)*k;
 const P=(t,w)=>xy(mix(x,a.x,t)+px*w,mix(y,a.y,t)+py*w);
 const thigh="M"+P(0,W*.65)+" C"+P(.1,W*1.06)+" "+P(.72,W*.96)+" "+P(1,W*.44)+" Q"+P(1.23,0)+" "+P(.98,-W*.45)+" C"+P(.73,-W*.96)+" "+P(.12,-W)+" "+P(0,-W*.62)+" Q"+P(-.4,0)+" "+P(0,W*.65)+"Z";
 const shin="M"+xy(a.x,a.y)+" Q"+xy(mix(a.x,b.x,.62),mix(a.y,b.y,.38))+" "+xy(b.x,b.y)+" Q"+xy(mix(b.x,c.x,.58),mix(b.y,c.y,.43))+" "+xy(c.x,c.y);
 const toeCount=l.hind?5:4,toes=[],toeLights=[];
 for(let i=0;i<toeCount;i++){
  const f=i/(toeCount-1),ex=c.x+(l.hind?16:13)*k*(.63+.37*Math.sin(Math.PI*f)),ey=c.y+(f-.5)*9*k+1*k;
  toes.push("M"+xy(c.x,c.y)+" Q"+xy(mix(c.x,ex,.63),mix(c.y,ey,.55)-1.8*k)+" "+xy(ex,ey));
  toeLights.push("M"+xy(mix(c.x,ex,.38),mix(c.y,ey,.3)-.6*k)+" Q"+xy(mix(c.x,ex,.65),mix(c.y,ey,.55)-1.4*k)+" "+xy(ex-.9*k,ey-.5*k));
 }
 const shine="M"+P(.02,-W*.48)+" Q"+P(.46,-W*.8)+" "+P(.9,-W*.4);
 const crease="M"+P(.76,W*.47)+" Q"+P(.98,W*.08)+" "+P(.84,-W*.35);
 const spots=[];
 for(let i=0;i<(l.hind?6:3);i++){
  const t=.19+(i%3)*.24,offset=((i%2?1:-1)*(.23+(i%3)*.08))*W;
  spots.push("M"+P(t,offset)+" l.1 .1");
 }
 return {thigh,shin,toes:toes.join(" "),toeLights:toeLights.join(" "),shine,crease,spots:spots.join(" ")};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'toad-mouth-cavity','d','M-9 10Q21 20 63 8Q57 '+n(25+10*a)+' 30 '+n(30+7*a)+' Q3 '+n(27+4*a)+' -9 10Z');
 set(p,'toad-mouth-cavity','opacity',Math.min(1,a*7));
 set(p,'toad-jaw','transform','rotate('+n(13*a)+' -11 10)');
 set(p,'toad-tongue-tip','transform','translate(0 '+n(4*a)+')');
 set(p,'toad-tongue-tip','opacity',n(Math.max(0,a-.35)*.82));
}
function hop(t){
 const u=((t/1660)%1+1)%1;
 if(u<.24){const q=ease(u/.24);return {drop:7*q,air:0,extend:0,tuck:0,pitch:0};}
 if(u<.33){const q=ease((u-.24)/.09);return {drop:7-13*q,air:0,extend:q,tuck:0,pitch:0};}
 if(u<.68){const q=(u-.33)/.35,w=Math.sin(Math.PI*q);return {drop:-6*(1-ease(q/.3)),air:27*4*q*(1-q),extend:1-ease(q/.39),tuck:.72*w,pitch:-8*w+6*Math.sin(Math.PI*2*q)*w};}
 if(u<.79){const q=(u-.68)/.11;return {drop:8*Math.sin(Math.PI*q*.5),air:0,extend:0,tuck:0,pitch:0};}
 return {drop:8*(1-ease((u-.79)/.21)),air:0,extend:0,tuck:0,pitch:0};
}
function croak(t){
 const u=((t%3100)+3100)%3100;
 if(u>2150)return 0;
 const gate=Math.sin(Math.PI*u/2150)**.65;
 return gate*(.64+.36*Math.sin(t/137)**2);
}
function pose(p,mode,t,o={}){
 const still=!!o.still,jumping=mode==='hop'||mode==='jump',walking=mode==='walk'&&!still,sleep=mode==='sleep'?(still?1:ease(t/720)):0;
 const j=jumping?(still?{drop:0,air:19,extend:.15,tuck:.6,pitch:-5}:hop(t)):{drop:0,air:0,extend:0,tuck:0,pitch:0};
 const cycle=o.cycle??t/1080,phase=cycle*Math.PI*2;
 const voice=mode==='croak'?(still?.72:croak(t)):mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/48)),1.1):0;
 const breathing=still?0:.35*Math.sin(t/780);
 const drop=j.drop+sleep*6+(walking?-.75*Math.sin(phase*2)**2:breathing);
 set(p,'toad-trunk','transform','translate(0 '+n(drop)+')');
 set(p,'toad-head','transform','translate('+xy(42+j.extend*4,-70+drop+sleep*5)+') rotate('+n(-5*j.extend+sleep*5-voice*2+(still?0:Math.sin(t/840)*.9))+' -18 7)');
 set(p,'toad-throat','transform','translate(30 18) scale('+n(1+.27*voice)+' '+n(1+.51*voice)+')');
 for(const l of legs){
  let fx=l.foot,fy=l.ground;
  if(walking){const q=g.UmtoMotion.stride(cycle+l.phase,.72,l.hind?7:8,l.hind?4:6);fx+=(o.direction??1)*q.x;fy-=q.lift;}
  if(jumping){fx+=j.extend*(l.hind?-15:9);fy-=l.hind?0:3*j.extend;}
  fx+=sleep*(l.hind?3:-3);
  const v=limb(l,fx,fy,drop,j.extend,j.tuck),id='toad-leg-'+l.id;
  for(const k of ['thigh','shin','toes','shine','crease','spots'])set(p,id+'-'+k,'d',v[k]);
  set(p,id+'-shin-edge','d',v.shin);set(p,id+'-toe-edge','d',v.toes);set(p,id+'-toe-lights','d',v.toeLights);
 }
 const blink=sleep>.5||!still&&(t+1190)%4260>4085;
 set(p,'toad-eye','opacity',blink?0:1);set(p,'toad-lid','opacity',blink?1:0);
 set(p,'toad-far-eye','opacity',n(1-.74*sleep));
 mouth(p,o.opening??(mode==='croak'?voice*.22:voice));
 return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.air)+') rotate('+n(j.pitch)+' 0 -40)');}
g.UmtoToad=Object.freeze({pose,mouth,hop,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.toad=apply;
})(globalThis);

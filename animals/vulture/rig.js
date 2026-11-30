// Griffon vulture: broad deforming wings, feather fans, walking, soaring and feeding.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far","x":4,"y":-44,"fx":8,"fy":-6,"far":true,"phase":0.5},{"id":"near","x":-13,"y":-43,"fx":-9,"fy":0,"far":false,"phase":0}];
function wing(side,phase=0,spread=0,flap=0,bank=0){
 const far=side==="far",root=far?[7,-104]:[-12,-98],sign=far?1:-1,len=far?.78:1;
 const angle=mix(-.17,-.35,spread)-flap*.80+(far?1:-1)*bank*.23,c=Math.cos(angle),s=Math.sin(angle);
 const p=(u,v)=>{const bend=Math.max(0,u-68)/100,x=u*len,y=v*(far?.75:1)+bend*bend*Math.sin(phase-.5)*flap*10;return xy(root[0]+sign*(c*x-s*y),root[1]+s*x+c*y);};
 const feathers=Array.from({length:10},(_,i)=>{const base=51+i*8.5,tip=91+i*9.7,by=28-i*3.6,ty=78-i*10.1;return {d:'M'+p(base,by)+' C'+p(base+9,by-7)+' '+p(tip-21,ty-10)+' '+p(tip,ty)+' Q'+p(tip+8,ty+4)+' '+p(tip+1,ty+12)+' C'+p(tip-12,ty+17)+' '+p(base-2,by+23)+' '+p(base-12,by+15)+'Z',shaft:'M'+p(base,by+8)+' Q'+p((base+tip)*.5,ty+6)+' '+p(tip-3,ty+6)};});
 return {feathers,cover:'M'+p(0,-9)+' C'+p(30,-29)+' '+p(66,-31)+' '+p(96,-22)+' Q'+p(128,-25)+' '+p(142,-10)+' Q'+p(134,4)+' '+p(113,12)+' C'+p(80,24)+' '+p(46,37)+' '+p(23,34)+' Q'+p(5,28)+' '+p(0,-9)+'Z',bars:Array.from({length:3},(_,i)=>'M'+p(12+i*13,4-i*8)+' Q'+p(48+i*13,31-i*8)+' '+p(92+i*13,10-i*7)).join(' '),light:'M'+p(7,-9)+' C'+p(34,-22)+' '+p(66,-25)+' '+p(108,-17)};
}
function leg(l,fx=l.fx,fy=l.fy,tuck=0){
 const k=l.far?.79:1,x=l.x,y=l.y,dx=fx-l.fx,kx=mix(x-5+dx*.48,x-13,tuck),ky=mix(y+24,fy-17,.5);
 return {skin:'M'+xy(x-7*k,y-8*k)+' Q'+xy(x-9*k,y+5*k)+' '+xy(kx-5*k,ky)+' L'+xy(fx-4*k,fy-8*k)+' Q'+xy(fx-8*k,fy-4*k)+' '+xy(fx-6*k,fy-1*k)+' L'+xy(fx+12*k,fy)+' Q'+xy(fx+16*k,fy-3*k)+' '+xy(fx+10*k,fy-5*k)+' L'+xy(fx+4*k,fy-9*k)+' L'+xy(kx+5*k,ky)+' Q'+xy(x+8*k,y+5*k)+' '+xy(x+7*k,y-7*k)+'Z',scales:'M'+xy(kx-3*k,ky+3*k)+' L'+xy(kx+3*k,ky+3*k)+' M'+xy(fx-3*k,fy-13*k)+' L'+xy(fx+3*k,fy-13*k)+' M'+xy(fx-3*k,fy-9*k)+' L'+xy(fx+3*k,fy-9*k),claws:'M'+xy(fx+4*k,fy-4*k)+' Q'+xy(fx+15*k,fy-5*k)+' '+xy(fx+15*k,fy+1*k)+' L'+xy(fx+9*k,fy)+'Z M'+xy(fx-2*k,fy-4*k)+' Q'+xy(fx+5*k,fy-4*k)+' '+xy(fx+5*k,fy+1*k)+' L'+xy(fx,fy)+'Z'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
function mouth(p,a){set(p,'vulture-lower-beak','transform','rotate('+n(clamp(a||0)*17)+' 17 -30)');}
function pose(p,mode,t,o={}){
 const still=!!o.still,airborne=['fly','glide','soar','bank','land'].includes(mode),walk=mode==='walk'&&!still,land=mode==='land'?(still?1:ease(t/1300)):0,air=airborne?1-land:0;
 const cycle=o.cycle??t/1250,phase=t/680*6.283,flap=mode==='fly'||mode==='land'?(still?0:Math.sin(phase)*air):0,bank=mode==='bank'?(still?.6:Math.sin(t/730)*.7):0;
 const rest=mode==='sleep'?(still?1:ease(t/900)):0,feed=mode==='feed'?(still?1:ease(t/550)*(.82+.18*Math.sin(t/270))):0;
 const bob=rest*21+(still?0:air*(-24+3*Math.cos(phase)*Math.abs(flap)+1.5*Math.sin(t/900))-.8*(walk?Math.sin(cycle*6.283)**2:0));
 set(p,'vulture-assembly','transform','translate(0 '+n(bob)+') rotate('+n(bank*6)+' 0 -89)');
 for(const side of ['near','far']){const w=wing(side,phase,air,flap,bank);set(p,'vulture-'+side+'-flight','display',air>.08?'inline':'none');for(let i=0;i<w.feathers.length;i++){set(p,'vulture-'+side+'-feather-'+i,'d',w.feathers[i].d);set(p,'vulture-'+side+'-shaft-'+i,'d',w.feathers[i].shaft);}for(const k of ['cover','bars','light'])set(p,'vulture-'+side+'-'+k,'d',w[k]);}
 set(p,'vulture-folded-wing','display',air>.08?'none':'inline');
 for(const l of legs){let fx=l.fx,fy=l.fy;if(walk){const z=g.UmtoMotion.stride(cycle+l.phase,.72,9,5);fx+=(o.direction??1)*z.x;fy-=z.lift;}fx=mix(fx,l.x-12,air*.8);fy=mix(fy,l.y+11,air*.9);const q=leg(l,fx,fy-(air?0:bob),air*.7);for(const k of ['skin','scales','claws'])set(p,'vulture-foot-'+l.id+'-'+k,'d',q[k]);}
 set(p,'vulture-tail','transform','rotate('+n((still?0:Math.sin(t/740)*2)+bank*7)+' -38 -70)');
 set(p,'vulture-head','transform','translate('+xy(19+feed*12,-114+feed*24+rest*13)+') rotate('+n(feed*48+rest*15+(still?0:Math.sin(t/690)))+' -10 8)');
 const blink=rest>.6||(!still&&(t+900)%4400>4230);set(p,'vulture-eye','opacity',blink?0:1);set(p,'vulture-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)):mode==='call'?Math.max(0,Math.sin(t/190))**2:0;
 mouth(p,o.opening??Math.max(voice,feed*.25*Math.sin(t/130)**2));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoVulture=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.vulture=apply;
})(globalThis);

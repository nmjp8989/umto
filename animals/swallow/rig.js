// Barn swallow: flexible swept wings, forked tail, perched feet and agile flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function tailGeometry(spread=0){
 const a=spread*7,b=spread*9;
 return {
 skin:"M-35-43C-57-45-85-47 "+xy(-122,-48-a)+" Q"+xy(-130,-49-a)+" "+xy(-132,-45-a)+" L"+xy(-87,-26)+" L"+xy(-127,-10+b)+" Q"+xy(-133,-8+b)+" "+xy(-131,-15+b)+" C-100-35-67-43-38-56Z",
 near:"M-37-43C-63-42-95-29 "+xy(-131,-15+b)+" Q"+xy(-135,-8+b)+" "+xy(-127,-10+b)+" C-93-17-66-26-35-33Z",
 far:"M-38-49C-67-53-100-51 "+xy(-132,-45-a)+" Q"+xy(-136,-49-a)+" "+xy(-125,-49-a)+" Q-87-50-39-39Z",
 line:"M-44-45Q-88-46 "+xy(-125,-46-a)+" M-44-39Q-84-27 "+xy(-126,-12+b),
 patch:"M-68-41Q-77-38-87-35L-79-31Q-69-33-64-36Z M-71-45Q-79-46-87-46L-84-42Q-76-41-71-42Z"
 };
}
function wingGeometry(side,beat=0,lag=0,spread=1){
 // The leading edge stays rooted at the shoulder. A progressively flexible
 // wrist and distal tip bend with the stroke; individual feathers follow it.
 const far=side==='far',k=far?.78:1,rootX=far?2:7,rootY=far?-56:-52;
 const angle=(far?-.20:.16)+(far?-.78:.96)*beat,c=Math.cos(angle),s=Math.sin(angle);
 const p=(u,v)=>{
  const distal=Math.max(0,u-48)/109,xx=u*k*(.5+.5*spread),yy=(v+distal*distal*lag*13)*k;
  return xy(rootX-c*xx-s*yy,rootY-s*xx+c*yy);
 };
 const feathers=[];
 for(let i=0;i<9;i++){
  const u=37+i*8.8,v=11-i*3.0,tip=80+i*8.6,ty=46-i*9.2;
  feathers.push({skin:"M"+p(u-7,v-4)+" C"+p(u+10,v-9)+" "+p(tip-11,ty-5)+" "+p(tip,ty)+" Q"+p(tip+5,ty+3)+" "+p(tip-1,ty+7)+" C"+p(tip-19,ty+9)+" "+p(u-11,v+18)+" "+p(u-7,v-4)+"Z",
   shaft:"M"+p(u,v+2)+" Q"+p((u+tip)*.5,ty-4)+" "+p(tip-5,ty+3)});
 }
 const cover="M"+p(0,-8)+" C"+p(19,-21)+" "+p(41,-25)+" "+p(63,-27)+" Q"+p(92,-36)+" "+p(111,-47)+" Q"+p(136,-44)+" "+p(153,-43)+" C"+p(136,-26)+" "+p(102,-7)+" "+p(72,8)+" C"+p(40,23)+" "+p(11,24)+" "+p(0,-8)+"Z";
 const highlight="M"+p(8,-7)+" Q"+p(35,-23)+" "+p(61,-24)+" Q"+p(94,-34)+" "+p(126,-42);
 const covert=[];
 for(let i=0;i<7;i++){
  const u=12+i*12,v=-3-i*3;
  covert.push("M"+p(u-5,v-5)+" Q"+p(u+8,v-10)+" "+p(u+12,v-2)+" Q"+p(u+13,v+10)+" "+p(u+1,v+15)+" Q"+p(u-9,v+9)+" "+p(u-5,v-5)+"Z");
 }
 return {feathers,cover,highlight,covert};
}
function feet(side,dx=0,lift=0,tuck=0,bob=0,grip=0){
 const far=side==='far',k=far?.8:1,x=far?-5:13,y=-20+bob,fx=x+dx,ground=(far?-3:0)-lift,ax=mix(fx,far?-7:8,tuck),ay=mix(ground-4,-27+bob,tuck);
 const toe=(a,b,c,d)=>'M'+xy(ax,ay)+' Q'+xy(ax+a*k,ay+b*k)+' '+xy(ax+c*k,ay+d*k);
 return "M"+xy(x,y)+" Q"+xy(x-5*k,y+6*k)+" "+xy(ax,ay)+" "+toe(4,3,11,3-grip*2)+" "+toe(5,5,8,5-grip*2)+" "+toe(2,3,4,5-grip*2)+" "+toe(-5,3,-7,4-grip*2);
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,opening){
 const a=clamp(opening||0);
 set(p,'swallow-mouth-cavity','d','M31-4L43 0L'+xy(31+12*Math.cos(a*.36),4+12*Math.sin(a*.36))+' L31 4Z');
 set(p,'swallow-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'swallow-lower-bill','transform','rotate('+n(a*26)+' 31 -2)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,hop=mode==='hop'&&!still,air=clamp(o.air??(fly?(still?1:ease(t/400)):0));
 const phase=t/315*Math.PI*2,beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.52):0;
 const u=((t/720)%1+1)%1,leap=hop?12*Math.sin(Math.PI*clamp((u-.13)/.64))**2:0;
 const bob=still?0:fly?1.4*Math.cos(phase)*air:.25*Math.sin(t/730);
 set(p,'swallow-body','transform','translate(0 '+n(bob)+')');
 const ttail=tailGeometry(.24+air*(.42+.22*Math.cos(phase))+.2*leap/12);
 for(const k of ['skin','near','far','line','patch'])set(p,'swallow-tail-'+k,'d',ttail[k]);
 set(p,'swallow-tail','transform','translate(0 '+n(bob)+') rotate('+n(-9+air*9+leap*.25+(still?0:Math.sin(t/(fly?220:630))*1.4))+' -37 -44)');
 set(p,'swallow-head','transform','translate(30 '+n(-58+bob)+') rotate('+n(still?0:(hop?-leap*.22:fly?beat*1.9:Math.sin(t/790)*1.4))+' -12 9)');
 for(const side of ['far','near']){
 const f=feet(side,hop?4*Math.sin(u*Math.PI*2):0,0,air,bob,mode==='perch'?.9:.22);
 for(const k of ['edge','skin'])set(p,'swallow-foot-'+side+'-'+k,'d',f);
 set(p,'swallow-feet-'+side,'opacity',n(1-.72*air));
 const w=wingGeometry(side,beat*air,lag*air,air),id='swallow-'+side;
 set(p,id+'-flight','transform','translate(0 '+n(bob)+')');
 set(p,id+'-flight','opacity',n(air*(side==='far'?.88:1)));
 for(let i=0;i<w.feathers.length;i++){set(p,id+'-feather-'+i,'d',w.feathers[i].skin);set(p,id+'-shaft-'+i,'d',w.feathers[i].shaft);}
 for(let i=0;i<w.covert.length;i++)set(p,id+'-covert-'+i,'d',w.covert[i]);
 set(p,id+'-cover','d',w.cover);set(p,id+'-highlight','d',w.highlight);
 }
 set(p,'swallow-folded-wing','opacity',n(1-air));
 const blink=!still&&(t+930)%4070>3905;set(p,'swallow-eye','opacity',blink?0:1);set(p,'swallow-lid','opacity',blink?1:0);
 const open=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/88)+.3*Math.sin(t/46)),1.05):mode==='call'?Math.max(0,Math.sin(t/160))**2*.76:0;
 mouth(p,o.opening??open);
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='glide'?ease(t/400):0,u=((t/720)%1+1)%1,hop=m==='hop'?12*Math.sin(Math.PI*clamp((u-.13)/.64))**2:0;
 r.setAttribute('transform','translate(0 '+n(-hop-25*air+(m==='fly'?1.2*Math.cos(t/315*Math.PI*2)*air:0))+')');pose(p,m,t);
}
g.UmtoSwallow=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.swallow=apply;
})(globalThis);


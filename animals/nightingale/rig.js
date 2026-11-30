// Common nightingale: articulated songbird wings and a silent singing performance.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function feet(side,dx=0,lift=0,tuck=0,bob=0,grip=0){
 const far=side==='far',k=far?.81:1,x=far?-13:9,y=-27+bob,fx=x+dx,ground=(far?-4:0)-lift,ax=mix(fx,far?-6:7,tuck),ay=mix(ground-6,-31+bob,tuck);
 const toe=(a,b,c,d)=>"M"+xy(ax,ay)+" Q"+xy(ax+a*k,ay+b*k)+" "+xy(ax+c*k,ay+d*k);
 return "M"+xy(x,y)+" Q"+xy(x-5*k,y+12*k)+" "+xy(ax,ay)+" "+toe(5,3,15,5-grip*2)+" "+toe(6,5,10,6-grip*2)+" "+toe(2,4,5,6-grip*2)+" "+toe(-6,4,-10,5-grip*2);
}
function wingGeometry(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.8:1,rootX=far?2:9,rootY=far?-67:-62;
 const angle=(far?-.32:.16)+(far?-.79:.99)*beat,c=Math.cos(angle),s=Math.sin(angle);
 const p=(u,v)=>{
  const distal=Math.max(0,u-40)/80,xx=u*k*(.58+.42*spread),yy=(v+distal*distal*lag*11)*k;
  return xy(rootX-c*xx-s*yy,rootY-s*xx+c*yy);
 };
 const feathers=[];
 // Rounded songbird wing: short outer primaries and broad inner secondaries.
 for(let i=0;i<10;i++){
  const u=16+i*8.1,v=15-i*1.8,tip=49+i*8.8,ty=51-i*3.5;
  feathers.push({skin:"M"+p(u-6,v-5)+" C"+p(u+10,v-9)+" "+p(tip-7,ty-9)+" "+p(tip,ty)+" Q"+p(tip+7,ty+8)+" "+p(tip-1,ty+11)+" C"+p(tip-17,ty+14)+" "+p(u-12,v+20)+" "+p(u-6,v-5)+"Z",
  shaft:"M"+p(u,v+2)+" Q"+p((u+tip)*.5,ty-4)+" "+p(tip-4,ty+6)});
 }
 const cover="M"+p(0,-9)+" C"+p(17,-26)+" "+p(40,-29)+" "+p(62,-25)+" Q"+p(90,-24)+" "+p(111,-13)+" Q"+p(134,-2)+" "+p(129,9)+" C"+p(111,24)+" "+p(78,32)+" "+p(52,32)+" C"+p(28,35)+" "+p(7,27)+" "+p(0,-9)+"Z";
 const highlight="M"+p(7,-9)+" Q"+p(32,-25)+" "+p(61,-22)+" Q"+p(89,-22)+" "+p(112,-10);
 const covert=[];
 for(let i=0;i<7;i++){const u=13+i*12,v=-2-i*.65;covert.push("M"+p(u-5,v-5)+" Q"+p(u+8,v-10)+" "+p(u+12,v-2)+" Q"+p(u+13,v+11)+" "+p(u+1,v+17)+" Q"+p(u-9,v+10)+" "+p(u-5,v-5)+"Z");}
 return {feathers,cover,highlight,covert};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,opening){
 const a=clamp(opening||0),angle=a*25*Math.PI/180;
 const x=34+20*Math.cos(angle)-2*Math.sin(angle),y=-2+20*Math.sin(angle)+2*Math.cos(angle);
 set(p,'nightingale-cavity','d','M34-4L54 0L'+xy(x,y)+' L34 5Z');
 set(p,'nightingale-cavity','opacity',Math.min(1,a*8));
 set(p,'nightingale-lower-bill','transform','rotate('+n(a*25)+' 34 -2)');
}
function song(t){
 // Alternating phrases and short rests. This is visual animation only;
 // story audio can drive the opening option directly.
 const phrase=((t%4500)+4500)%4500;
 if(phrase>3600)return 0;
 const gate=Math.sin(Math.PI*clamp(phrase/3600))**.35;
 return gate*Math.pow(Math.max(0,.64*Math.sin(t/76)+.22*Math.sin(t/38)+.14*Math.sin(t/119)),.7);
}
function hopHeight(t){const u=((t/790)%1+1)%1;return 11*Math.sin(Math.PI*clamp((u-.12)/.66))**2;}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,hop=mode==='hop'&&!still;
 const air=clamp(o.air??(fly?still?1:ease(t/450):0)),phase=t/365*Math.PI*2,beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.58):0;
 const leap=hop?hopHeight(t):0,voice=mode==='sing'?(still?.7:song(t)):mode==='call'?Math.max(0,Math.sin(t/155))**2*.76:mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/92)+.3*Math.sin(t/47)),1.05):0;
 const bob=still?0:flap?1.35*Math.cos(phase)*air:.23*Math.sin(t/790);
 set(p,'nightingale-body','transform','translate(0 '+n(bob)+')');
 set(p,'nightingale-breast','transform','translate(26 -35) scale('+n(1+voice*.022)+' '+n(1+voice*.037)+') translate(-26 35)');
 set(p,'nightingale-tail','transform','translate(0 '+n(bob)+') rotate('+n(12-12*air+leap*.22+(still?0:Math.sin(t/560)*(fly?1.8:1)))+' -47 -43)');
 for(let i=0;i<7;i++)set(p,'nightingale-tail-feather-'+i,'transform','rotate('+n((-32+i*9.7)*(.52+.48*air)+2*voice)+' -47 -43)');
 const headAngle=(mode==='sing'?-7-voice*4:0)+(still?0:hop?-leap*.28:flap?beat*1.6:Math.sin(t/810)*1.3);
 set(p,'nightingale-head','transform','translate(27 '+n(-72+bob-voice*.7)+') rotate('+n(headAngle)+' -11 9)');
 set(p,'nightingale-throat','transform','translate(11 12) scale('+n(1+voice*.045)+' '+n(1+voice*.065)+') translate(-11 -12)');
 for(const side of ['far','near']){
  const f=feet(side,hop?Math.sin(t/790*Math.PI*2)*2.8:0,0,air,bob,mode==='perch'?.85:.12);
  for(const k of ['edge','skin'])set(p,'nightingale-foot-'+side+'-'+k,'d',f);
  set(p,'nightingale-feet-'+side,'opacity',n(1-.75*air));
  const w=wingGeometry(side,beat*air,lag*air,air),id='nightingale-'+side;
  set(p,id+'-flight','transform','translate(0 '+n(bob)+')');
  set(p,id+'-flight','opacity',n(air*(side==='far'?.88:1)));
  for(let i=0;i<w.feathers.length;i++){set(p,id+'-feather-'+i,'d',w.feathers[i].skin);set(p,id+'-shaft-'+i,'d',w.feathers[i].shaft);}
  for(let i=0;i<w.covert.length;i++)set(p,id+'-covert-'+i,'d',w.covert[i]);
  set(p,id+'-cover','d',w.cover);set(p,id+'-highlight','d',w.highlight);
 }
 set(p,'nightingale-folded-wing','opacity',n(1-air));
 const blink=!still&&(t+1130)%4180>4015;set(p,'nightingale-eye','opacity',blink?0:1);set(p,'nightingale-lid','opacity',blink?1:0);
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){
 const a=m==='fly'||m==='glide'?ease(t/450):0,hop=m==='hop'?hopHeight(t):0;
 r.setAttribute('transform','translate(0 '+n(-hop-24*a+(m==='fly'?1.1*Math.cos(t/365*Math.PI*2)*a:0))+')');pose(p,m,t);
}
g.UmtoNightingale=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.nightingale=apply;
})(globalThis);

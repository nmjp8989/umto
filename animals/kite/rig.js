// Black kite: shallow-fork tail, broad fingered wings, subtle soaring and controlled swoop.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1,bank=0,sweep=0){
 const far=side==='far',k=far?.78:1,rx=far?7:1,ry=far?-104:-96;
 const a=(far?-.36:.15)+(far?-.77:.98)*beat+(far?-.25:.3)*bank+.23*sweep,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.6+.4*spread)*(1-.23*sweep),yy=(v+Math.max(0,u-69)**2/770*(lag+.7*sweep))*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<13;i++){
  const u=17+10.4*i,v=-28+i*1.9,tip=67+10.7*i+(i>=8?(i-8)*2:0),ty=-76+i*5.55,w=i>=8?6.4:9;
  const skin='M'+p(u-w,v+8)+' C'+p(u+12,v+13)+' '+p(tip-16,ty+9)+' '+p(tip,ty)+' Q'+p(tip+7,ty-3)+' '+p(tip-4,ty-11)+' C'+p(tip-22,ty-10)+' '+p(u-12,v-22)+' '+p(u-w,v+8)+'Z';
  const shaft='M'+p(u,v-4)+' Q'+p((u+tip)*.53,ty+4)+' '+p(tip-6,ty-5);
  const band=[];
  for(const f of [.56,.77]){const x=mix(u,tip,f),y=mix(v,ty,f);band.push('M'+p(x-6,y+4)+' Q'+p(x,y)+' '+p(x+6,y-5));}
  feathers.push({skin,shaft,band:band.join(' ')});
 }
 const cover='M'+p(0,10)+' C'+p(27,31)+' '+p(62,34)+' '+p(107,25)+' Q'+p(156,24)+' '+p(189,11)+' Q'+p(199,2)+' '+p(185,-7)+' C'+p(143,-23)+' '+p(80,-43)+' '+p(38,-41)+' Q'+p(3,-25)+' '+p(0,10)+'Z';
 const covert=[];
 for(let i=0;i<10;i++){
 const u=13+16.6*i,v=10-i*.78;
 covert.push('M'+p(u-7,v+7)+' Q'+p(u+9,v+13)+' '+p(u+15,v+4)+' Q'+p(u+18,v-11)+' '+p(u,v-21)+' Q'+p(u-14,v-6)+' '+p(u-7,v+7)+'Z');
 }
 const window='M'+p(103,3)+' Q'+p(134,10)+' '+p(159,3)+' Q'+p(172,-2)+' '+p(160,-12)+' Q'+p(137,-23)+' '+p(113,-17)+'Z';
 return {feathers,cover,covert,window,shine:'M'+p(9,11)+' Q'+p(47,30)+' '+p(91,25)+' Q'+p(138,22)+' '+p(180,12)};
}
function foot(side,air=0,reach=0,bob=0,grip=0,dx=0,lift=0){
 const far=side==='far',k=far?.81:1,x=far?-12:14,y=-47+bob,ax=mix(x+dx,far?-22:0,air)+reach*22,ay=mix((far?-5:0)-lift-11,-37+bob,air)+reach*27;
 const limb='M'+xy(x,y)+' Q'+xy(x-6,y+14)+' '+xy(ax,ay),toes=[],claws=[];
 for(const [ex,ey] of [[19,5],[13,8],[5,8],[-14,5]]){
 const xx=ax+ex*k*(1+.18*reach),yy=ay+(ey-grip*2.9)*k,sign=ex>0?1:-1;
 toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.5*k,ay+ey*.2*k)+' '+xy(xx,yy));
 claws.push('M'+xy(xx-sign*1.7*k,yy-1*k)+' Q'+xy(xx+sign*4.8*k,yy-1.7*k)+' '+xy(xx+sign*3.2*k,yy+2.5*k)+' Q'+xy(xx+sign*.9*k,yy+3.8*k+grip*1.7*k)+' '+xy(xx,yy+3*k)+' Q'+xy(xx+sign*1.5*k,yy+.2*k)+' '+xy(xx-sign*1.7*k,yy-1*k)+'Z');
 }
 const scales=[.38,.59,.79].map(t=>'M'+xy(mix(x,ax,t)-2.1*k,mix(y,ay,t))+' l'+n(4.2*k)+' 0').join(' ');
 return {skin:limb+' '+toes.join(' '),claws:claws.join(' '),scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'kite-mouth-cavity','d','M33-7Q48-7 65 0L65 7Q48 '+n(16+8*a)+' 33 '+n(5+4*a)+'Z');
 set(p,'kite-mouth-cavity','opacity',Math.min(1,a*8));set(p,'kite-lower-bill','transform','rotate('+n(a*22)+' 33 -1)');
}
function dive(t){const u=((t/4300)%1+1)%1;if(u<.25)return ease(u/.25)*.21;if(u<.49)return mix(.21,1,ease((u-.25)/.24));if(u<.66)return 1-ease((u-.49)/.17)*.57;return .43*(1-ease((u-.66)/.34));}
function bankAt(t){return Math.sin(t/1430)*.83;}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=['fly','glide','soar','bank','swoop'].includes(mode),flap=mode==='fly'&&!still,walk=mode==='walk'&&!still;
 const air=clamp(o.air??(fly?(still?1:ease(t/550)):0)),phase=t/760*Math.PI*2;
 const bank=mode==='bank'?(still?.7:bankAt(t)):mode==='soar'?(still?0:Math.sin(t/2310)*.22):0;
 const swoop=clamp(o.swoop??(mode==='swoop'?(still?1:dive(t)):0)),reach=ease((swoop-.5)/.5);
 const beat=flap?Math.sin(phase):fly&&!still?.055*Math.sin(t/1140):0,lag=flap?Math.sin(phase-.52):0;
 const bob=still?0:fly?air*(flap?1.5*Math.cos(phase):.72*Math.sin(t/1100)):.27*Math.sin(t/770);
 set(p,'kite-assembly','transform','rotate('+n(15*bank+23*swoop)+' 0 -75)');
 set(p,'kite-body','transform','translate(0 '+n(bob)+')');set(p,'kite-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'kite-tail','transform','translate(0 '+n(bob)+') rotate('+n(9-9*air+11*bank-5*swoop+(still?0:Math.sin(t/760)*1.3))+' -46 -50)');
 for(let i=0;i<10;i++)set(p,'kite-tail-feather-'+i,'transform','rotate('+n((i-4.5)*6.8*(.3+.7*air)*(1-.3*swoop)+bank*(i-4.5)*.9)+' -46 -50)');
 set(p,'kite-head','transform','translate(34 '+n(-133+bob)+') rotate('+n(-4*bank-5*swoop+(still?0:Math.sin(t/780)*1.1))+' -13 10)');
 for(const side of ['far','near']){
 let dx=0,lift=0;if(walk){const q=g.UmtoMotion.stride(t/1250+(side==='far'?.5:0),.73,5.8,4.5);dx=(o.direction??1)*q.x;lift=q.lift;}
 const f=foot(side,air,reach,bob,mode==='perch'?.88:air*(1-reach)*.8,dx,lift),id='kite-foot-'+side;
 for(const k of ['edge','skin'])set(p,id+'-'+k,'d',f.skin);set(p,id+'-claws','d',f.claws);set(p,id+'-scales','d',f.scales);
 const w=wing(side,beat*air,lag*air,air,bank,swoop),prefix='kite-'+side;
 set(p,prefix+'-flight','opacity',n(air*(side==='far'?.88:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
 for(let i=0;i<w.feathers.length;i++){const f=w.feathers[i];set(p,prefix+'-feather-'+i,'d',f.skin);set(p,prefix+'-shaft-'+i,'d',f.shaft);set(p,prefix+'-band-'+i,'d',f.band);}
 for(let i=0;i<w.covert.length;i++)set(p,prefix+'-covert-'+i,'d',w.covert[i]);
 set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-window','d',w.window);set(p,prefix+'-shine','d',w.shine);
 }
 set(p,'kite-folded-wing','opacity',n(1-air));
 const blink=!still&&(t+1180)%4280>4110;set(p,'kite-eye','opacity',blink?0:1);set(p,'kite-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='call'?Math.max(0,Math.sin(t/162))**1.6:0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){const a=['fly','glide','soar','bank','swoop'].includes(m)?ease(t/550):0,d=m==='swoop'?dive(t):0,b=m==='bank'?bankAt(t):0;r.setAttribute('transform','translate('+xy(d*14+b*9,-38*a+31*d+(m==='soar'?4*Math.sin(t/1780)*a:0))+')');pose(p,m,t);}
g.UmtoKite=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.kite=apply;
})(globalThis);

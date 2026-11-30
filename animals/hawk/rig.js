// Shikra hawk: deforming broad wings, barred tail, hooked beak and swooping talons.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,open=1,sweep=0){
 const far=side==='far',k=far?.76:1,rx=far?10:5,ry=far?-93:-86;
 const a=(far?-.38:.12)+(far?-.74:.97)*beat+sweep*.22,c=Math.cos(a),s=Math.sin(a);
 const P=(u,v)=>{
  const flex=Math.max(0,u-61)/93,xx=u*k*(.55+.45*open)*(1-.23*sweep),yy=(v+flex*flex*(lag*15+12*sweep))*k;
  return xy(rx-(c*xx-s*yy),ry-s*xx+c*yy);
 };
 const feathers=[];
 for(let i=0;i<11;i++){
  const u=20+i*9.4,v=19-i*2.2,tip=63+i*9.2,ty=61-i*6.4;
  const d="M"+P(u-6,v-5)+" C"+P(u+14,v-11)+" "+P(tip-12,ty-6)+" "+P(tip,ty)+" Q"+P(tip+7,ty+4)+" "+P(tip-3,ty+9)+" C"+P(tip-19,ty+11)+" "+P(u-13,v+26)+" "+P(u-6,v-5)+"Z";
  const shaft="M"+P(u,v+3)+" Q"+P((u+tip)/2,ty-3)+" "+P(tip-5,ty+5);
  const band="M"+P(u+(tip-u)*.54,v+(ty-v)*.47-3)+" Q"+P(u+(tip-u)*.60,v+(ty-v)*.53+1)+" "+P(u+(tip-u)*.52,v+(ty-v)*.51+11);
  feathers.push({d,shaft,band});
 }
 const cover="M"+P(0,-8)+" C"+P(24,-27)+" "+P(52,-29)+" "+P(78,-27)+" Q"+P(113,-24)+" "+P(144,-17)+" Q"+P(152,-8)+" "+P(142,3)+" C"+P(114,18)+" "+P(80,29)+" "+P(55,34)+" C"+P(29,37)+" "+P(6,27)+" "+P(0,-8)+"Z";
 const covert=[];
 for(let i=0;i<8;i++){const u=13+i*14,v=-3-i*.85;covert.push("M"+P(u-6,v-6)+" Q"+P(u+8,v-10)+" "+P(u+13,v-1)+" Q"+P(u+15,v+11)+" "+P(u+1,v+20)+" Q"+P(u-10,v+10)+" "+P(u-6,v-6)+"Z");}
 const light="M"+P(9,-8)+" Q"+P(41,-24)+" "+P(74,-23)+" Q"+P(111,-22)+" "+P(138,-13);
 return {feathers,cover,covert,light};
}
function foot(side,air=0,reach=0,bob=0,grip=0,dx=0,lift=0){
 const far=side==='far',k=far?.8:1,x=far?-8:17,y=-40+bob,fx=x+dx,fy=(far?-4:0)-lift,ax=mix(fx,far?-17:3,air)+reach*25,ay=mix(fy-7,-37+bob,air)+reach*23;
 const skin='M'+xy(x,y)+' Q'+xy(x-6,y+11)+' '+xy(ax,ay);
 const toes=[],claws=[];
 const ends=[[19,5],[13,8],[6,8],[-13,5]];
 for(let j=0;j<ends.length;j++){
  const [ex,ey]=ends[j],xx=ax+ex*k*(1+.2*reach),yy=ay+ey*k-grip*2.8*k;
  const cx=ax+ex*.5*k,cy=ay+ey*.26*k;
  toes.push('M'+xy(ax,ay)+' Q'+xy(cx,cy)+' '+xy(xx,yy));
  const sign=ex>0?1:-1;
  claws.push('M'+xy(xx-sign*2*k,yy-1*k)+' Q'+xy(xx+sign*5*k,yy-2*k)+' '+xy(xx+sign*3*k,yy+3*k+grip*2*k)+' Q'+xy(xx+sign*1*k,yy+4*k+grip*2*k)+' '+xy(xx,yy+3*k)+' Q'+xy(xx+sign*1.5*k,yy+.4*k)+' '+xy(xx-sign*2*k,yy-1*k)+'Z');
 }
 const scales='M'+xy(mix(x,ax,.47)-2.1*k,mix(y,ay,.47))+' l'+n(4.2*k)+' 0 M'+xy(mix(x,ax,.7)-2.1*k,mix(y,ay,.7))+' l'+n(4.2*k)+' 0';
 return {skin:skin+' '+toes.join(' '),claws:claws.join(' '),scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);const v=a*20*Math.PI/180;
 set(p,'hawk-mouth-cavity','d','M35-5L56-1L'+xy(35+22*Math.cos(v),-2+22*Math.sin(v))+' L37 6Z');
 set(p,'hawk-mouth-cavity','opacity',Math.min(1,a*8));set(p,'hawk-lower-bill','transform','rotate('+n(a*20)+' 35 -2)');
}
function dive(t){
 const u=((t/4200)%1+1)%1;
 if(u<.25)return ease(u/.25)*.24;
 if(u<.48)return mix(.24,1,ease((u-.25)/.23));
 if(u<.63)return 1-ease((u-.48)/.15)*.52;
 return .48*(1-ease((u-.63)/.37));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide'||mode==='swoop',flap=mode==='fly'&&!still,walk=mode==='walk'&&!still;
 const air=clamp(o.air??(fly?still?1:ease(t/550):0)),swoop=clamp(o.swoop??(mode==='swoop'?still?1:dive(t):0)),phase=t/650*Math.PI*2;
 const beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.5):0;
 const reach=mode==='swoop'?ease((swoop-.45)/.55):0;
 const bob=still?0:fly?air*1.6*Math.cos(phase):.26*Math.sin(t/810);
 set(p,'hawk-assembly','transform','rotate('+n(22*swoop)+' 0 -66)');
 set(p,'hawk-body','transform','translate(0 '+n(bob)+')');
 set(p,'hawk-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'hawk-tail','transform','translate(0 '+n(bob)+') rotate('+n(12-12*air-5*swoop+(still?0:Math.sin(t/570)*(fly?2:1)))+' -48 -46)');
 for(let i=0;i<7;i++)set(p,'hawk-tail-feather-'+i,'transform','rotate('+n((-24+i*7.8)*(.48+.52*air)*(1-.35*swoop))+' -48 -46)');
 set(p,'hawk-head','transform','translate(31 '+n(-113+bob)+') rotate('+n(still?0:Math.sin(t/780)*1.4-4*swoop)+' -12 12)');
 for(const side of ['far','near']){
  let dx=0,lift=0;if(walk){const s=g.UmtoMotion.stride(t/1290+(side==='far'?.5:0),.72,5,4);dx=s.x;lift=s.lift;}
  const q=foot(side,air,reach,bob,mode==='perch'?.92:air*(1-reach)*.8,dx,lift),id='hawk-foot-'+side;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin);set(p,id+'-claws','d',q.claws);set(p,id+'-scales','d',q.scales);
  const w=wing(side,beat*air,lag*air,air,swoop),prefix='hawk-'+side;
  set(p,prefix+'-flight','opacity',n(air*(side==='far'?.86:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
  for(let i=0;i<w.feathers.length;i++){set(p,prefix+'-feather-'+i,'d',w.feathers[i].d);set(p,prefix+'-band-'+i,'d',w.feathers[i].band);set(p,prefix+'-shaft-'+i,'d',w.feathers[i].shaft);}
  for(let i=0;i<w.covert.length;i++)set(p,prefix+'-covert-'+i,'d',w.covert[i]);
  set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-light','d',w.light);
 }
 set(p,'hawk-folded-wing','opacity',n(1-air));
 const blink=!still&&(t+930)%4160>4000;set(p,'hawk-eye','opacity',blink?0:1);set(p,'hawk-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/95)+.3*Math.sin(t/46)),1.1):mode==='call'?Math.max(0,Math.sin(t/160))**2:0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){
 const a=m==='fly'||m==='glide'||m==='swoop'?ease(t/550):0,d=m==='swoop'?dive(t):0;
 r.setAttribute('transform','translate('+xy(d*12,-36*a+29*d)+')');pose(p,m,t);
}
g.UmtoHawk=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.hawk=apply;
})(globalThis);

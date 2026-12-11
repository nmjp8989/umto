// Western jackdaw: compact fan tail, silver nape, articulated wing surfaces and feet.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.78:1,rx=far?4:2,ry=far?-82:-76;
 const a=far?-.28-.78*beat:.14+.93*beat,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.63+.37*spread),yy=(v+Math.max(0,u-51)**2/620*lag)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<10;i++){
  const u=17+9.6*i,v=-18+1.55*i,tip=55+9.7*i,ty=-48+i*4.75;
  feathers.push({skin:'M'+p(u-6,v+6)+' C'+p(u+12,v+12)+' '+p(tip-14,ty+7)+' '+p(tip,ty)+' Q'+p(tip+6,ty-3)+' '+p(tip-2,ty-10)+' C'+p(tip-13,ty-10)+' '+p(u-10,v-19)+' '+p(u-6,v+6)+'Z',shaft:'M'+p(u,v-2)+' Q'+p((u+tip)*.5,ty+2)+' '+p(tip-4,ty-4)});
 }
 const cover='M'+p(0,9)+' C'+p(21,25)+' '+p(46,26)+' '+p(78,23)+' Q'+p(112,21)+' '+p(137,7)+' Q'+p(143,-1)+' '+p(133,-8)+' C'+p(104,-22)+' '+p(56,-34)+' '+p(27,-30)+' Q'+p(3,-20)+' '+p(0,9)+'Z';
 const coverts=[];
 for(let i=0;i<8;i++){const u=12+13.5*i,v=7-i*.55;coverts.push('M'+p(u-6,v+6)+' Q'+p(u+8,v+11)+' '+p(u+12,v+3)+' Q'+p(u+15,v-8)+' '+p(u,v-17)+' Q'+p(u-11,v-5)+' '+p(u-6,v+6)+'Z');}
 return {feathers,cover,coverts,shine:'M'+p(7,10)+' Q'+p(37,23)+' '+p(70,22)+' Q'+p(104,20)+' '+p(130,8)};
}
function foot(side,air=0,dx=0,lift=0,bob=0,grip=0){
 const far=side==='far',k=far?.79:1,x=far?-10:10,y=-37+bob,ax=mix(x+dx,far?-19:0,air),ay=mix((far?-4:0)-lift-8,-31+bob,air);
 const skin='M'+xy(x,y)+' Q'+xy(x-4,y+13)+' '+xy(ax,ay),toes=[],claws=[];
 for(const [ex,ey] of [[16,5],[10,7],[4,8],[-12,5]]){
  const xx=ax+ex*k,yy=ay+(ey-grip*2.5)*k,sign=ex>0?1:-1;
  toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.53*k,ay+ey*.18*k)+' '+xy(xx,yy));
  claws.push('M'+xy(xx-sign*1.5*k,yy-1*k)+' Q'+xy(xx+sign*4*k,yy-1.3*k)+' '+xy(xx+sign*3*k,yy+1.8*k)+' Q'+xy(xx+sign*.8*k,yy+2.6*k+grip*k)+' '+xy(xx,yy+2.2*k)+' Q'+xy(xx+sign*k,yy+.2*k)+' '+xy(xx-sign*1.5*k,yy-1*k)+'Z');
 }
 const scales=[.45,.71,.87].map(t=>'M'+xy(mix(x,ax,t)-1.75*k,mix(y,ay,t))+' l'+n(3.5*k)+' 0').join(' ');
 return {skin:skin+' '+toes.join(' '),claws:claws.join(' '),scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'jackdaw-mouth-cavity','d','M34-8Q48-6 60-3Q63 '+n(4+7*a)+' 56 '+n(10+6*a)+' Q42 '+n(15+4*a)+' 34 3Z');
 set(p,'jackdaw-mouth-cavity','opacity',Math.min(1,a*8));set(p,'jackdaw-lower-bill','transform','rotate('+n(a*20)+' 34 -2)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,walk=mode==='walk'&&!still,hop=mode==='hop'&&!still;
 const air=clamp(o.air??(fly?(still?1:ease(t/430)):0)),phase=t/570*Math.PI*2;
 const beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.53):0;
 const peck=clamp(o.peck??(mode==='peck'?(still?1:ease((1-Math.cos(t/245))*.5)):0)),display=clamp(o.display??0),wingAir=Math.max(air,display),proud=clamp(o.proud??0);
 const bob=still?0:walk?-.55*Math.sin(t/325)**2:fly?air*(flap?1.35*Math.cos(phase):.5*Math.sin(t/900)):.22*Math.sin(t/670);
 set(p,'jackdaw-body','transform','translate(0 '+n(bob)+')');
 set(p,'jackdaw-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'jackdaw-tail','transform','translate(0 '+n(bob)+') rotate('+n(9-9*air-5*peck+(still?0:Math.sin(t/580)*(fly?2.3:1.15)))+' -43 -43)');
 for(let i=0;i<8;i++)set(p,'jackdaw-tail-feather-'+i,'transform','rotate('+n((i-3.5)*6.2*(.35+.65*air))+' -43 -43)');
 set(p,'jackdaw-head','transform','translate('+xy(29+peck*14,-103+bob+peck*39-proud*3)+') rotate('+n(peck*66-proud*7+(still?0:Math.sin(t/680)*1.2))+' -8 5)');
 for(const side of ['far','near']){
  let dx=0,lift=0;
  if(walk){const q=g.UmtoMotion.stride(t/960+(side==='far'?.5:0),.70,6.8,4.8);dx=(o.direction??1)*q.x;lift=q.lift;}
  else if(hop){const u=((t/650)%1+1)%1;lift=u>.31&&u<.69?4.5*Math.sin(Math.PI*(u-.31)/.38)**2:0;dx=3.5*Math.sin(u*Math.PI*2);}
  const f=foot(side,air,dx,lift,bob,mode==='perch'?.85:air*.8),id='jackdaw-foot-'+side;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',f.skin);set(p,id+'-claws','d',f.claws);set(p,id+'-scales','d',f.scales);
  const q=wing(side,beat*air+(still?0:Math.sin(t/210)*display*.18),lag*air,wingAir),prefix='jackdaw-'+side;
  set(p,prefix+'-flight','opacity',n(wingAir*(side==='far'?.89:1)));
  set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
  for(let i=0;i<q.feathers.length;i++){set(p,prefix+'-feather-'+i,'d',q.feathers[i].skin);set(p,prefix+'-shaft-'+i,'d',q.feathers[i].shaft);}
  for(let i=0;i<q.coverts.length;i++)set(p,prefix+'-covert-'+i,'d',q.coverts[i]);
  set(p,prefix+'-cover','d',q.cover);set(p,prefix+'-shine','d',q.shine);
 }
 set(p,'jackdaw-folded','opacity',n(1-wingAir));
 const blink=!still&&(t+1180)%4060>3910;set(p,'jackdaw-eye','opacity',blink?0:1);set(p,'jackdaw-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/48)),1.1):mode==='call'?Math.max(0,Math.sin(t/137))**1.7:0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='glide'?ease(t/430):0,u=(t/650)%1,hop=m==='hop'&&u>.22&&u<.78?8*Math.sin(Math.PI*(u-.22)/.56)**2:0;
 r.setAttribute('transform','translate(0 '+n(-air*28-hop)+')');pose(p,m,t);
}
g.UmtoJackdaw=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.jackdaw=apply;
})(globalThis);

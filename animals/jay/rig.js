// Eurasian jay: feather-attached barred blue coverts, expressive crest and foraging.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.79:1,rx=far?5:1,ry=far?-88:-80;
 const a=far?-.34-.77*beat:.15+.96*beat,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.63+.37*spread),yy=(v+Math.max(0,u-55)**2/660*lag)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<11;i++){
  const u=16+9.9*i,v=-19+i*1.6,tip=58+9.5*i,ty=-53+i*5;
  feathers.push({skin:'M'+p(u-6,v+6)+' C'+p(u+11,v+11)+' '+p(tip-15,ty+8)+' '+p(tip,ty)+' Q'+p(tip+6,ty-4)+' '+p(tip-3,ty-11)+' C'+p(tip-16,ty-11)+' '+p(u-10,v-20)+' '+p(u-6,v+6)+'Z',shaft:'M'+p(u,v-2)+' Q'+p((u+tip)*.5,ty+3)+' '+p(tip-5,ty-5),white:i<4?'M'+p(u+3,v+2)+' Q'+p(u+14,v-8)+' '+p(u+23,v-8)+' L'+p(u+31,ty-5)+' Q'+p(u+24,ty+5)+' '+p(u+18,ty+5)+'Z':''});
 }
 const cover='M'+p(0,9)+' C'+p(23,26)+' '+p(49,29)+' '+p(83,24)+' Q'+p(124,23)+' '+p(145,8)+' Q'+p(151,0)+' '+p(139,-8)+' C'+p(110,-21)+' '+p(59,-36)+' '+p(29,-32)+' Q'+p(3,-21)+' '+p(0,9)+'Z';
 const covert=[];
 for(let i=0;i<9;i++){
 const u=12+13.1*i,v=8-i*.58,blue=i>=4;
 const skin='M'+p(u-6,v+6)+' Q'+p(u+8,v+11)+' '+p(u+12,v+3)+' Q'+p(u+15,v-8)+' '+p(u+1,v-19)+' Q'+p(u-11,v-6)+' '+p(u-6,v+6)+'Z';
 const bars=[];
 if(blue)for(let b=0;b<4;b++){const t=b/3,z=v+2-t*15;bars.push('M'+p(u-5+t*2,z+2)+' Q'+p(u+3,z-1)+' '+p(u+11-t*3,z+1));}
 covert.push({skin,bars:bars.join(' '),blue});
 }
 return {feathers,cover,covert,shine:'M'+p(7,10)+' Q'+p(38,24)+' '+p(76,23)+' Q'+p(111,20)+' '+p(137,10)};
}
function foot(side,air=0,dx=0,lift=0,bob=0,grip=0){
 const far=side==='far',k=far?.8:1,x=far?-10:12,y=-37+bob,ax=mix(x+dx,far?-19:1,air),ay=mix((far?-4:0)-lift-9,-32+bob,air);
 const skin='M'+xy(x,y)+' Q'+xy(x-4,y+12)+' '+xy(ax,ay),toes=[],claws=[];
 for(const [ex,ey] of [[17,5],[12,7],[5,8],[-13,5]]){
  const xx=ax+ex*k,yy=ay+(ey-grip*2.5)*k,sign=ex>0?1:-1;
  toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.48*k,ay+ey*.2*k)+' '+xy(xx,yy));
  claws.push('M'+xy(xx-sign*1.5*k,yy-1*k)+' Q'+xy(xx+sign*4.2*k,yy-1.4*k)+' '+xy(xx+sign*3*k,yy+1.9*k)+' Q'+xy(xx+sign*.8*k,yy+2.6*k+grip*k)+' '+xy(xx,yy+2.1*k)+' Q'+xy(xx+sign*1*k,yy+.2*k)+' '+xy(xx-sign*1.5*k,yy-1*k)+'Z');
 }
 return {skin:skin+' '+toes.join(' '),claws:claws.join(' '),scales:[.42,.68,.86].map(t=>'M'+xy(mix(x,ax,t)-1.8*k,mix(y,ay,t))+' l'+n(3.6*k)+' 0').join(' ')};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'jay-mouth-cavity','d','M35-8Q49-6 62-2Q66 '+n(5+7*a)+' 58 '+n(10+6*a)+' Q44 '+n(14+4*a)+' 35 4Z');
 set(p,'jay-mouth-cavity','opacity',Math.min(1,a*8));set(p,'jay-lower-bill','transform','rotate('+n(a*19)+' 35 -2)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,walk=mode==='walk'&&!still,hop=mode==='hop'&&!still;
 const air=clamp(o.air??(fly?(still?1:ease(t/470)):0)),phase=t/590*Math.PI*2,beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.52):0;
 const forage=mode==='forage'||mode==='peck',peck=forage?(still?1:ease((1-Math.cos(t/275))*.5)):0;
 const bob=still?0:walk?-.6*Math.sin(t/350)**2:fly?air*(flap?1.4*Math.cos(phase):.55*Math.sin(t/920)):.24*Math.sin(t/710);
 set(p,'jay-body','transform','translate(0 '+n(bob)+')');set(p,'jay-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'jay-tail','transform','translate(0 '+n(bob)+') rotate('+n(8-8*air-4*peck+(still?0:Math.sin(t/610)*(fly?2.5:1.25)))+' -42 -45)');
 for(let i=0;i<9;i++)set(p,'jay-tail-feather-'+i,'transform','rotate('+n((i-4)*6.3*(.32+.68*air))+' -42 -45)');
 set(p,'jay-head','transform','translate('+xy(30+peck*14,-108+bob+peck*35)+') rotate('+n(peck*67+(still?0:Math.sin(t/710)*1.35))+' -8 5)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/48)),1.1):mode==='call'?Math.max(0,Math.sin(t/155))**1.7:0;
 set(p,'jay-crest','transform','rotate('+n(-3+14*voice+8*peck-10*air+(still?0:2.3*Math.sin(t/630)))+' -10 -26) scale(1 '+n(1+.14*voice)+')');
 for(const side of ['far','near']){
  let dx=0,lift=0;
  if(walk){const q=g.UmtoMotion.stride(t/1020+(side==='far'?.5:0),.7,7.2,5.1);dx=(o.direction??1)*q.x;lift=q.lift;}
  else if(hop){const u=((t/680)%1+1)%1;lift=u>.31&&u<.69?5*Math.sin(Math.PI*(u-.31)/.38)**2:0;dx=4*Math.sin(u*Math.PI*2);}
  const f=foot(side,air,dx,lift,bob,mode==='perch'?.85:air*.8),id='jay-foot-'+side;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',f.skin);set(p,id+'-claws','d',f.claws);set(p,id+'-scales','d',f.scales);
  const q=wing(side,beat*air,lag*air,air),prefix='jay-'+side;
  set(p,prefix+'-flight','opacity',n(air*(side==='far'?.89:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
  for(let i=0;i<q.feathers.length;i++){const f=q.feathers[i];set(p,prefix+'-feather-'+i,'d',f.skin);set(p,prefix+'-shaft-'+i,'d',f.shaft);if(f.white)set(p,prefix+'-white-'+i,'d',f.white);}
  for(let i=0;i<q.covert.length;i++){const c=q.covert[i];set(p,prefix+'-covert-'+i,'d',c.skin);if(c.blue)set(p,prefix+'-bars-'+i,'d',c.bars);}
  set(p,prefix+'-cover','d',q.cover);set(p,prefix+'-shine','d',q.shine);
 }
 set(p,'jay-folded','opacity',n(1-air));
 const blink=!still&&(t+1250)%4170>4005;set(p,'jay-eye','opacity',blink?0:1);set(p,'jay-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,peck*.26*Math.sin(t/97)**2));
}
function apply(p,r,m,t){const air=m==='fly'||m==='glide'?ease(t/470):0,u=(t/680)%1,hop=m==='hop'&&u>.22&&u<.78?9*Math.sin(Math.PI*(u-.22)/.56)**2:0;r.setAttribute('transform','translate(0 '+n(-air*30-hop)+')');pose(p,m,t);}
g.UmtoJay=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.jay=apply;
})(globalThis);

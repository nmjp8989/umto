// Grey francolin: barred plumage, compact tail, ground gait and rapid flush flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.79:1,rx=far?4:0,ry=far?-77:-72;
 const a=(far?-.32:.15)+(far?-.76:.96)*beat,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.6+.4*spread),yy=(v+Math.max(0,u-39)**2/610*lag)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<10;i++){
  const u=10+i*8.5,v=-17+i*1.7,tip=46+i*8,ty=-56+i*4.9;
  const skin='M'+p(u-5,v+7)+' C'+p(u+11,v+10)+' '+p(tip-13,ty+8)+' '+p(tip,ty)+' Q'+p(tip+8,ty-4)+' '+p(tip-2,ty-11)+' C'+p(tip-13,ty-12)+' '+p(u-10,v-20)+' '+p(u-5,v+7)+'Z';
  const shaft='M'+p(u,v-3)+' Q'+p((u+tip)*.5,ty+4)+' '+p(tip-4,ty-5);
  const bars=[.36,.58,.79].map(t=>{const x=mix(u,tip,t),y=mix(v,ty,t);return 'M'+p(x-5,y+5)+' Q'+p(x-1,y)+' '+p(x+5,y-5);}).join(' ');
  feathers.push({skin,shaft,bars});
 }
 const cover='M'+p(0,10)+' C'+p(19,24)+' '+p(47,28)+' '+p(72,24)+' Q'+p(101,21)+' '+p(123,8)+' Q'+p(130,-1)+' '+p(117,-9)+' C'+p(91,-24)+' '+p(55,-38)+' '+p(25,-32)+' Q'+p(3,-21)+' '+p(0,10)+'Z';
 const coverts=[];
 for(let i=0;i<8;i++){
  const u=12+i*12.6,v=7-i*.7;
  coverts.push({skin:'M'+p(u-6,v+7)+' Q'+p(u+7,v+12)+' '+p(u+11,v+3)+' Q'+p(u+14,v-10)+' '+p(u,v-18)+' Q'+p(u-11,v-6)+' '+p(u-6,v+7)+'Z',bars:'M'+p(u-6,v-4)+' Q'+p(u+1,v-8)+' '+p(u+9,v-4)+' M'+p(u-6,v+3)+' Q'+p(u+1,v-1)+' '+p(u+10,v+4)});
 }
 return {feathers,cover,coverts,shine:'M'+p(7,10)+' Q'+p(35,25)+' '+p(69,22)+' Q'+p(100,20)+' '+p(117,9)};
}
function foot(side,dx=0,lift=0,bob=0,air=0,rest=0){
 const far=side==='far',k=far?.81:1,x=far?-17:14,y=-37+bob,fx=mix(x+dx+(rest?rest*(far?3:7):0),far?-19:-3,air),fy=mix((far?-4:0)-lift-8.8,-24+bob,air),kx=x-6*k+dx*.33,ky=mix(y+11,fy-10,.38);
 const skin='M'+xy(x,y)+' Q'+xy(x-5,y+5)+' '+xy(kx,ky)+' Q'+xy(kx-1,fy-8)+' '+xy(fx,fy),toes=[],claws=[];
 for(const [ex,ey] of [[17,4.5],[11,6.1],[4,7],[-11,4]]){
  const xx=fx+ex*k*(1-.32*air),yy=fy+(ey-2.4*air)*k,sign=ex<0?-1:1;
  toes.push('M'+xy(fx,fy)+' Q'+xy(fx+ex*.46*k,fy+ey*.2*k)+' '+xy(xx,yy));
  claws.push('M'+xy(xx-sign*1.3*k,yy-.8*k)+' Q'+xy(xx+sign*3.8*k,yy-1.1*k)+' '+xy(xx+sign*2.7*k,yy+1.5*k)+' Q'+xy(xx+sign*.8*k,yy+2.5*k)+' '+xy(xx,yy+1.7*k)+' Q'+xy(xx+sign*.9*k,yy+.2*k)+' '+xy(xx-sign*1.3*k,yy-.8*k)+'Z');
 }
 const scales=[.28,.5,.73].map(t=>'M'+xy(mix(kx,fx,t)-1.5*k,mix(ky,fy,t))+' l'+n(3*k)+' 0').join(' ');
 return {skin:skin+' '+toes.join(' '),claws:claws.join(' '),scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'partridge-cavity','d','M30-5L50 1L49 '+n(5+7*a)+' Q39 '+n(10+5*a)+' 29 4Z');set(p,'partridge-cavity','opacity',Math.min(1,a*8));set(p,'partridge-lower-bill','transform','rotate('+n(a*24)+' 29 -1)');}
function flush(t){const u=((t/4400)%1+1)%1;if(u<.14){const q=ease(u/.14);return {air:q,height:14*q,pitch:-12*q};}if(u<.45){const q=ease((u-.14)/.31);return {air:1,height:14+44*q,pitch:-12+8*q};}if(u<.68){const q=ease((u-.45)/.23);return {air:1,height:58-12*q,pitch:-4+7*q};}if(u<.9){const q=ease((u-.68)/.22);return {air:1-.3*q,height:46*(1-q),pitch:3*(1-q)};}return {air:.7*(1-ease((u-.9)/.1)),height:0,pitch:0};}
function pose(p,mode,t,o={}){
 const still=!!o.still,isFlush=mode==='flush',fly=isFlush||mode==='fly'||mode==='glide',flap=(isFlush||mode==='fly')&&!still,run=mode==='run'&&!still,walk=(mode==='walk'||mode==='forage')&&!still;
 const f=isFlush?(still?{air:1,height:40,pitch:-8}:flush(t)):{air:fly?(still?1:ease(t/410)):0,height:0,pitch:0};
 const air=clamp(o.air??f.air),cycle=t/(run?425:mode==='forage'?1450:980),phase=t/285*Math.PI*2;
 const beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.57):0;
 const rest=mode==='sleep'?(still?1:ease(t/850)):0;
 const peck=mode==='peck'||mode==='forage'?(still?1:ease((1-Math.cos(t/290))*.5)*(mode==='forage'?.7:1)):0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/93)+.3*Math.sin(t/46)),1.1):mode==='call'?Math.max(0,Math.sin(t/146))**1.5:0;
 const bob=rest*15+(still?0:run||walk?-(run?1.7:.65)*Math.sin(cycle*Math.PI*2)**2:fly?air*1.2*Math.cos(phase):.22*Math.sin(t/720));
 set(p,'partridge-assembly','transform','rotate('+n(f.pitch)+' -3 -64)');
 set(p,'partridge-body','transform','translate(0 '+n(bob)+')');set(p,'partridge-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'partridge-neck-group','transform','translate(0 '+n(bob)+') rotate('+n(86*peck+rest*24+(run?12:walk?3.2*Math.sin(cycle*Math.PI*2):0)-8*voice)+' 19 -66)');
 set(p,'partridge-head','transform','translate(39 -127) rotate('+n((still?0:Math.sin(t/680)*1.05)-5*voice-3*peck+rest*10)+' -7 5)');
 set(p,'partridge-tail','transform','translate(0 '+n(bob)+') rotate('+n(7-7*air-4*rest-3*peck+(still?0:Math.sin(t/(run?230:620))*(run?4:1.5)))+' -51 -50)');
 for(let i=0;i<8;i++)set(p,'partridge-tail-feather-'+i,'transform','rotate('+n((i-3.5)*5.4*(.3+.7*air))+' -51 -50)');
 for(const side of ['far','near']){
 let dx=0,lift=0;if(walk||run){const q=g.UmtoMotion.stride(cycle+(side==='far'?.5:0),run?.52:.72,run?13:7.5,run?8.5:4.6);dx=(o.direction??1)*q.x;lift=q.lift;}
 const q=foot(side,dx,lift,bob,air,rest),id='partridge-foot-'+side;
 for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin);for(const k of ['scales','claws'])set(p,id+'-'+k,'d',q[k]);
 set(p,id,'opacity',n(1-.85*rest));
 const w=wing(side,beat*air,lag*air,air),prefix='partridge-'+side;
 set(p,prefix+'-flight','opacity',n(air*(side==='far'?.89:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
 for(let i=0;i<w.feathers.length;i++){const v=w.feathers[i];set(p,prefix+'-feather-'+i,'d',v.skin);set(p,prefix+'-bars-'+i,'d',v.bars);set(p,prefix+'-shaft-'+i,'d',v.shaft);}
 for(let i=0;i<w.coverts.length;i++){const v=w.coverts[i];set(p,prefix+'-covert-'+i,'d',v.skin);set(p,prefix+'-covertbars-'+i,'d',v.bars);}
 set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-shine','d',w.shine);
 }
 set(p,'partridge-folded','opacity',n(1-air));
 const blink=rest>.65||!still&&(t+1230)%4030>3865;set(p,'partridge-eye','opacity',blink?0:1);set(p,'partridge-lid','opacity',blink?1:0);mouth(p,o.opening??Math.max(voice,peck*.22*Math.sin(t/98)**2));return f;
}
function apply(p,r,m,t){const f=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-(m==='flush'?f.height:27*f.air))+')');}
g.UmtoPartridge=Object.freeze({pose,mouth,flush,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.partridge=apply;
})(globalThis);

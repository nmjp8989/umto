// Ring-necked pheasant: barred tapering tail, feathered neck, strut and short-burst flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.79:1,rx=far?-2:6,ry=far?-82:-76;
 const a=(far?-.29:.14)+(far?-.72:.91)*beat,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.62+.38*spread),yy=(v+Math.max(0,u-44)**2/590*lag)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<11;i++){
 const u=12+i*8.2,v=-20+i*1.9,tip=51+i*8.4,ty=-57+i*4.6;
 const skin='M'+p(u-6,v+7)+' C'+p(u+10,v+11)+' '+p(tip-14,ty+9)+' '+p(tip,ty)+' Q'+p(tip+9,ty-6)+' '+p(tip-3,ty-13)+' C'+p(tip-15,ty-15)+' '+p(u-11,v-20)+' '+p(u-6,v+7)+'Z';
 const shaft='M'+p(u,v-3)+' Q'+p((u+tip)*.5,ty+4)+' '+p(tip-5,ty-5);
 const bars=[.42,.64,.81].map(t=>{const x=mix(u,tip,t),y=mix(v,ty,t);return 'M'+p(x-5,y+5)+' Q'+p(x,y)+' '+p(x+5,y-6);}).join(' ');
 feathers.push({skin,shaft,bars});
 }
 const cover='M'+p(0,10)+' C'+p(22,25)+' '+p(48,30)+' '+p(78,26)+' Q'+p(111,23)+' '+p(135,9)+' Q'+p(141,0)+' '+p(128,-10)+' C'+p(102,-25)+' '+p(60,-42)+' '+p(27,-36)+' Q'+p(3,-24)+' '+p(0,10)+'Z';
 const coverts=[];
 for(let i=0;i<8;i++){
 const u=13+i*14.2,v=7-i*.85;
 coverts.push('M'+p(u-6,v+7)+' Q'+p(u+8,v+12)+' '+p(u+12,v+3)+' Q'+p(u+15,v-10)+' '+p(u,v-20)+' Q'+p(u-11,v-6)+' '+p(u-6,v+7)+'Z');
 }
 return {feathers,cover,coverts,shine:'M'+p(7,10)+' Q'+p(40,26)+' '+p(78,24)+' Q'+p(109,21)+' '+p(129,10)};
}
function foot(side,dx=0,lift=0,bob=0,air=0){
 const far=side==='far',k=far?.82:1,x=far?-7:13,y=-46+bob,fx=mix(x+dx,far?-25:-8,air),fy=mix((far?-4:0)-lift-7.5,-31+bob,air),kx=x-7*k+dx*.33,ky=mix(y+14,fy-13,.35);
 const leg='M'+xy(x,y)+' Q'+xy(x-7,y+7)+' '+xy(kx,ky)+' Q'+xy(kx-1,fy-12)+' '+xy(fx,fy),toes=[],claws=[];
 for(const [ex,ey] of [[19,4],[12,6],[5,7],[-13,4]]){
 const xx=fx+ex*k*(1-.27*air),yy=fy+(ey-2.6*air)*k,sign=ex<0?-1:1;
 toes.push('M'+xy(fx,fy)+' Q'+xy(fx+ex*.46*k,fy+ey*.2*k)+' '+xy(xx,yy));
 claws.push('M'+xy(xx-sign*1.4*k,yy-.8*k)+' Q'+xy(xx+sign*4.4*k,yy-1.1*k)+' '+xy(xx+sign*3.2*k,yy+1.5*k)+' Q'+xy(xx+sign*k,yy+2.5*k)+' '+xy(xx,yy+1.6*k)+' Q'+xy(xx+sign*k,yy+.2*k)+' '+xy(xx-sign*1.4*k,yy-.8*k)+'Z');
 }
 const scales=[.24,.44,.63,.82].map(t=>'M'+xy(mix(kx,fx,t)-1.75*k,mix(ky,fy,t))+' l'+n(3.5*k)+' 0').join(' ');
 const spur='M'+xy(kx-1.5*k,ky+3*k)+' Q'+xy(kx-8*k,ky+1*k)+' '+xy(kx-8*k,ky+7*k)+' L'+xy(kx+1.2*k,ky+9*k)+'Z';
 return {skin:leg+' '+toes.join(' '),claws:claws.join(' '),scales,spur};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'pheasant-mouth','d','M29-6L50 1L49 '+n(5+7*a)+' Q37 '+n(11+5*a)+' 28 4Z');set(p,'pheasant-mouth','opacity',Math.min(1,a*8));set(p,'pheasant-lower-bill','transform','rotate('+n(a*23)+' 28 -1)');}
function flush(t){
 const u=((t/5400)%1+1)%1;
 if(u<.16){const q=ease(u/.16);return {air:q,height:13*q,pitch:-11*q,tail:0};}
 if(u<.45){const q=ease((u-.16)/.29);return {air:1,height:13+50*q,pitch:-11+8*q,tail:0};}
 if(u<.68){const q=ease((u-.45)/.23);return {air:1,height:63-20*q,pitch:-3+9*q,tail:q};}
 if(u<.9){const q=ease((u-.68)/.22);return {air:1-.25*q,height:43*(1-q),pitch:6*(1-q),tail:1-q};}
 const q=ease((u-.9)/.1);return {air:.75*(1-q),height:0,pitch:0,tail:0};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,isFlush=mode==='flush',fly=isFlush||mode==='fly'||mode==='glide',flap=(isFlush||mode==='fly')&&!still,run=mode==='run'&&!still,strut=mode==='strut',walk=(mode==='walk'||strut)&&!still;
 const f=isFlush?(still?{air:1,height:40,pitch:-6,tail:0}:flush(t)):{air:fly?(still?1:ease(t/480)):0,height:0,pitch:0,tail:0};
 const air=clamp(o.air??f.air),cycle=t/(run?480:strut?1320:1010),phase=t/310*Math.PI*2;
 const beat=flap?Math.sin(phase)*(1-.65*f.tail):0,lag=flap?Math.sin(phase-.55):0;
 const peck=mode==='peck'||mode==='forage'?(still?1:ease((1-Math.cos(t/290))*.5)):0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/94)+.3*Math.sin(t/46)),1.1):mode==='call'?Math.max(0,Math.sin(t/151))**1.7:0;
 const bob=still?0:run||walk?-(run?1.8:.75)*Math.sin(cycle*Math.PI*2)**2:fly?air*1.35*Math.cos(phase):.24*Math.sin(t/730);
 set(p,'pheasant-assembly','transform','rotate('+n(f.pitch)+' -4 -69)');
 set(p,'pheasant-body','transform','translate(0 '+n(bob)+')');set(p,'pheasant-thighs','transform','translate(0 '+n(bob)+')');
 const liftNeck=strut?(still?-8:-8+2.5*Math.sin(cycle*Math.PI*2)):run?12:walk?2.8*Math.sin(cycle*Math.PI*2):0;
 set(p,'pheasant-neck-group','transform','translate(0 '+n(bob)+') rotate('+n(86*peck+liftNeck-5*voice)+' 21 -72)');
 set(p,'pheasant-head','transform','translate(52 -142) rotate('+n((still?0:Math.sin(t/690)*1.1)-3*voice-2*peck)+' -9 6)');
 set(p,'pheasant-tuft-near','transform','rotate('+n(strut?-7:air*12+2*voice)+' -18 -14)');
 set(p,'pheasant-tuft-far','transform','rotate('+n(strut?-6:air*9)+' -9 -17)');
 set(p,'pheasant-tail','transform','translate(0 '+n(bob)+') rotate('+n(5+12*(strut?1:0)-5*air+8*f.tail-3*peck+(still?0:Math.sin(t/(run?260:680))*(run?3.8:1.6)))+' -54 -61)');
 for(let i=0;i<10;i++)set(p,'pheasant-tail-feather-'+i,'transform','rotate('+n((i-4.5)*3.6*(.28+.39*(strut?1:0)+.72*air))+' -54 -61)');
 for(const side of ['far','near']){
 let dx=0,lift=0;if(walk||run){const q=g.UmtoMotion.stride(cycle+(side==='far'?.5:0),run?.53:.7,run?15:strut?7:9,run?10:strut?7:5);dx=(o.direction??1)*q.x;lift=q.lift;}
 const q=foot(side,dx,lift,bob,air),id='pheasant-foot-'+side;
 for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin);for(const k of ['scales','claws','spur'])set(p,id+'-'+k,'d',q[k]);
 const w=wing(side,beat*air,lag*air,air),prefix='pheasant-'+side;
 set(p,prefix+'-flight','opacity',n(air*(side==='far'?.89:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
 for(let i=0;i<w.feathers.length;i++){const v=w.feathers[i];set(p,prefix+'-feather-'+i,'d',v.skin);set(p,prefix+'-bars-'+i,'d',v.bars);set(p,prefix+'-shaft-'+i,'d',v.shaft);}
 for(let i=0;i<w.coverts.length;i++)set(p,prefix+'-covert-'+i,'d',w.coverts[i]);
 set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-shine','d',w.shine);
 }
 set(p,'pheasant-folded','opacity',n(1-air));
 const blink=!still&&(t+1190)%4100>3940;set(p,'pheasant-eye','opacity',blink?0:1);set(p,'pheasant-lid','opacity',blink?1:0);mouth(p,o.opening??Math.max(voice,peck*.24*Math.sin(t/97)**2));
 return f;
}
function apply(p,r,m,t){const f=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-(m==='flush'?f.height:30*f.air))+')');}
g.UmtoPheasant=Object.freeze({pose,mouth,flush,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.pheasant=apply;
})(globalThis);

// Common raven: wedge tail, independent feathered wings, shaggy throat and articulated beak.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wings(side,beat=0,lag=0,spread=1){
 const far=side==='far',k=far?.78:1,angle=(far?-.35:.18)+(far?-.76:.96)*beat,c=Math.cos(angle),s=Math.sin(angle),rx=far?9:1,ry=far?-93:-84;
 const P=(u,v)=>{const flex=Math.max(0,u-62)/104,xx=u*k*(.64+.36*spread),yy=(v+flex*flex*lag*17)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<12;i++){
 const u=18+i*9.5,v=-22+i*1.7,tip=66+i*9.4,ty=-63+i*5.5;
 feathers.push({skin:'M'+P(u-8,v+7)+' C'+P(u+8,v+11)+' '+P(tip-17,ty+8)+' '+P(tip,ty)+' Q'+P(tip+9,ty-5)+' '+P(tip-3,ty-12)+' C'+P(tip-16,ty-12)+' '+P(u-9,v-22)+' '+P(u-8,v+7)+'Z',shaft:'M'+P(u,v-3)+' Q'+P((u+tip)*.5,ty+4)+' '+P(tip-6,ty-5)});
 }
 const cover='M'+P(0,10)+' C'+P(24,30)+' '+P(61,32)+' '+P(95,25)+' Q'+P(143,22)+' '+P(159,9)+' Q'+P(163,0)+' '+P(150,-8)+' C'+P(115,-22)+' '+P(67,-42)+' '+P(33,-37)+' Q'+P(5,-25)+' '+P(0,10)+'Z';
 const covert=[];
 for(let i=0;i<9;i++){const u=12+i*14.6,v=9-i*.7;covert.push('M'+P(u-5,v+7)+' Q'+P(u+9,v+13)+' '+P(u+15,v+4)+' Q'+P(u+19,v-10)+' '+P(u+1,v-20)+' Q'+P(u-13,v-6)+' '+P(u-5,v+7)+'Z');}
 return {feathers,cover,covert,shine:'M'+P(7,9)+' Q'+P(44,28)+' '+P(83,23)+' Q'+P(123,21)+' '+P(148,12)};
}
function foot(side,air=0,dx=0,lift=0,bob=0,grip=0){
 const far=side==='far',k=far?.8:1,x=far?-10:12,y=-43+bob,fx=x+dx,fy=(far?-4:0)-lift,ax=mix(fx,far?-20:0,air),ay=mix(fy-7,-37+bob,air);
 const limb='M'+xy(x,y)+' Q'+xy(x-5,y+13)+' '+xy(ax,ay);
 const toes=[],claws=[];
 for(const [ex,ey] of [[19,5],[13,7],[6,8],[-15,5]]){
 const xx=ax+ex*k,yy=ay+(ey-grip*3)*k,s=ex>0?1:-1;
 toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.45*k,ay+ey*.2*k)+' '+xy(xx,yy));
 claws.push('M'+xy(xx-s*1.8*k,yy-1*k)+' Q'+xy(xx+s*4.8*k,yy-1.5*k)+' '+xy(xx+s*3.5*k,yy+2.4*k)+' Q'+xy(xx+s*1*k,yy+3.7*k+grip*1.8*k)+' '+xy(xx,yy+2.7*k)+' Q'+xy(xx+s*1.5*k,yy+.2*k)+' '+xy(xx-s*1.8*k,yy-1*k)+'Z');
 }
 const scales=[.39,.62,.79].map(t=>'M'+xy(mix(x,ax,t)-2.1*k,mix(y,ay,t))+' l'+n(4.2*k)+' 0').join(' ');
 return {skin:limb+' '+toes.join(' '),claws:claws.join(' '),scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'raven-mouth-cavity','d','M34-9Q53-8 76-1L80 6Q55 '+n(17+10*a)+' 34 '+n(5+4*a)+'Z');set(p,'raven-mouth-cavity','opacity',Math.min(1,a*8));set(p,'raven-lower-bill','transform','rotate('+n(a*19)+' 33 -2)');set(p,'raven-hackles','transform','translate(0 '+n(2*a)+') scale(1 '+n(1+.055*a)+')');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='glide',flap=mode==='fly'&&!still,walk=mode==='walk'&&!still,hop=mode==='hop'&&!still;
 const air=clamp(o.air??(fly?still?1:ease(t/500):0)),phase=t/675*Math.PI*2,beat=flap?Math.sin(phase):0,lag=flap?Math.sin(phase-.48):0;
 const peck=mode==='peck'?(still?1:ease((1-Math.cos(t/270))*.5)):0;
 const bob=still?0:walk?-.65*Math.sin(t/360)**2:fly?air*(flap?1.4*Math.cos(phase):.6*Math.sin(t/1000)):.23*Math.sin(t/720);
 set(p,'raven-body','transform','translate(0 '+n(bob)+')');
 set(p,'raven-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'raven-tail-group','transform','translate(0 '+n(bob)+') rotate('+n(10-10*air-4*peck+(still?0:Math.sin(t/610)*(fly?2.5:1.2)))+' -45 -49)');
 for(let i=0;i<9;i++)set(p,'raven-tail-feather-'+i,'transform','rotate('+n((i-4)*7.4*(.28+.72*air))+' -45 -49)');
 set(p,'raven-head','transform','translate('+xy(31+peck*9,-115+bob+peck*34)+') rotate('+n(peck*53+(still?0:Math.sin(t/730)*1.3))+' -12 12)');
 for(const side of ['far','near']){
 let dx=0,lift=0;if(walk){const q=g.UmtoMotion.stride(t/1040+(side==='far'?.5:0),.69,7.5,5.5);dx=q.x;lift=q.lift;}else if(hop){const u=(t/690)%1;lift=u>.33&&u<.66?6*Math.sin(Math.PI*(u-.33)/.33)**2:0;dx=4*Math.sin(u*Math.PI*2);}
 const q=foot(side,air,dx,lift,bob,mode==='perch'?.85:air*.8),id='raven-foot-'+side;
 for(const k of ['outline','skin'])set(p,id+'-'+k,'d',q.skin);set(p,id+'-claws','d',q.claws);set(p,id+'-scales','d',q.scales);
 const w=wings(side,beat*air,lag*air,air),prefix='raven-'+side;
 set(p,prefix+'-flight','opacity',n(air*(side==='far'?.88:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
 for(let i=0;i<w.feathers.length;i++){set(p,prefix+'-feather-'+i,'d',w.feathers[i].skin);set(p,prefix+'-shaft-'+i,'d',w.feathers[i].shaft);}
 for(let i=0;i<w.covert.length;i++)set(p,prefix+'-covert-'+i,'d',w.covert[i]);
 set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-shine','d',w.shine);
 }
 set(p,'raven-folded-wing','opacity',n(1-air));
 const blink=!still&&(t+1110)%4330>4150;set(p,'raven-eye','opacity',blink?0:1);set(p,'raven-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.1):mode==='call'?Math.max(0,Math.sin(t/172))**1.7:0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='glide'?ease(t/500):0,u=(t/690)%1,hop=m==='hop'&&u>.25&&u<.77?9*Math.sin(Math.PI*(u-.25)/.52)**2:0;
 r.setAttribute('transform','translate(0 '+n(-air*34-hop)+')');pose(p,m,t);
}
g.UmtoRaven=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.raven=apply;
})(globalThis);

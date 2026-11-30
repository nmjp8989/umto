// Skylark: streaked buff coat, white outer tail feathers, elongated hind claws and rising song-flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function wing(side,beat=0,lag=0,spread=1,descent=0){
 const far=side==='far',k=far?.8:1,rx=far?4:2,ry=far?-62:-57;
 const a=(far?-.31:.15)+(far?-.74:.97)*beat+descent*.32,c=Math.cos(a),s=Math.sin(a);
 const p=(u,v)=>{const xx=u*k*(.58+.42*spread)*(1-.31*descent),yy=(v+Math.max(0,u-45)**2/610*lag)*k;return xy(rx-c*xx+s*yy,ry-s*xx-c*yy);};
 const feathers=[];
 for(let i=0;i<10;i++){
 const u=12+i*7.8,v=-18+i*1.55,tip=44+i*8.6,ty=-43+i*4.7;
 feathers.push({skin:'M'+p(u-5,v+6)+' C'+p(u+9,v+10)+' '+p(tip-12,ty+7)+' '+p(tip,ty)+' Q'+p(tip+5,ty-3)+' '+p(tip-3,ty-9)+' C'+p(tip-13,ty-10)+' '+p(u-10,v-18)+' '+p(u-5,v+6)+'Z',shaft:'M'+p(u,v-2)+' Q'+p((u+tip)*.5,ty+2)+' '+p(tip-4,ty-4)});
 }
 const cover='M'+p(0,8)+' C'+p(17,23)+' '+p(40,26)+' '+p(66,22)+' Q'+p(99,19)+' '+p(119,7)+' Q'+p(125,-1)+' '+p(115,-8)+' C'+p(92,-19)+' '+p(54,-33)+' '+p(26,-29)+' Q'+p(3,-21)+' '+p(0,8)+'Z';
 const coverts=[];
 for(let i=0;i<8;i++){
 const u=10+i*12.2,v=6-i*.55;
 coverts.push('M'+p(u-5,v+6)+' Q'+p(u+7,v+10)+' '+p(u+10,v+2)+' Q'+p(u+13,v-8)+' '+p(u,v-17)+' Q'+p(u-9,v-5)+' '+p(u-5,v+6)+'Z');
 }
 return {feathers,cover,coverts,shine:'M'+p(6,9)+' Q'+p(32,23)+' '+p(63,21)+' Q'+p(92,18)+' '+p(113,7)};
}
function foot(side,air=0,dx=0,lift=0,bob=0,grip=0){
 const far=side==='far',k=far?.8:1,x=far?-9:9,y=-27+bob,ax=mix(x+dx,far?-16:0,air),ay=mix((far?-4:0)-lift-7.8,-23+bob,air);
 const limb='M'+xy(x,y)+' Q'+xy(x-3,y+9)+' '+xy(ax,ay),toes=[],claws=[];
 for(const [ex,ey] of [[14,4.8],[9,6.2],[3,6.9],[-11,4.2]]){
 const xx=ax+ex*k,yy=ay+(ey-grip*2.2)*k,sign=ex>0?1:-1,cl=ex<0?8.8:3.6;
 toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.48*k,ay+ey*.2*k)+' '+xy(xx,yy));
 claws.push('M'+xy(xx-sign*1.3*k,yy-.8*k)+' Q'+xy(xx+sign*cl*k,yy-1*k)+' '+xy(xx+sign*(cl-1)*k,yy+1.3*k)+' Q'+xy(xx+sign*(cl-2)*k,yy+1.9*k+grip*k)+' '+xy(xx,yy+1.6*k)+' Q'+xy(xx+sign*.8*k,yy+.15*k)+' '+xy(xx-sign*1.3*k,yy-.8*k)+'Z');
 }
 return {skin:limb+' '+toes.join(' '),claws:claws.join(' '),scales:[.42,.71].map(t=>'M'+xy(mix(x,ax,t)-1.55*k,mix(y,ay,t))+' l'+n(3.1*k)+' 0').join(' ')};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'lark-mouth-cavity','d','M28-5L51 1L51 '+n(4+8*a)+' Q38 '+n(11+5*a)+' 28 3Z');
 set(p,'lark-mouth-cavity','opacity',Math.min(1,a*8));set(p,'lark-lower-bill','transform','rotate('+n(a*25)+' 28 -1)');
}
function song(t){
 const u=((t%3600)+3600)%3600;if(u>3010)return 0;
 return Math.sin(Math.PI*u/3010)**.45*Math.pow(Math.max(0,.63*Math.sin(t/69)+.24*Math.sin(t/33)+.13*Math.sin(t/105)),.7);
}
function songFlight(t){
 const u=((t/8200)%1+1)%1;
 if(u<.12){const q=ease(u/.12);return {air:q,height:15*q,climb:q,descent:0,voice:0};}
 if(u<.47){const q=ease((u-.12)/.35);return {air:1,height:15+79*q,climb:1-.65*q,descent:0,voice:ease((u-.12)/.09)};}
 if(u<.63){const q=ease((u-.47)/.16);return {air:1,height:94+3*Math.sin(Math.PI*q),climb:.35*(1-q),descent:0,voice:1};}
 if(u<.91){const q=ease((u-.63)/.28);return {air:1,height:94-86*q,climb:0,descent:Math.sin(Math.PI*q)**.8,voice:1-ease((u-.63)/.08)};}
 const q=ease((u-.91)/.09);return {air:1-q,height:8*(1-q),climb:0,descent:0,voice:0};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,sf=mode==='songflight',fly=sf||mode==='fly'||mode==='glide',flap=(sf||mode==='fly')&&!still,walk=mode==='walk'&&!still,hop=mode==='hop'&&!still;
 const flight=sf?(still?{air:1,height:60,climb:.6,descent:0,voice:.7}:songFlight(t)):{air:fly?(still?1:ease(t/420)):0,height:0,climb:0,descent:0,voice:0};
 const air=clamp(o.air??flight.air),phase=t/345*Math.PI*2,beat=flap?Math.sin(phase)*(1-.8*flight.descent):0,lag=flap?Math.sin(phase-.55)*(1-.8*flight.descent):0;
 const voice=sf?song(t)*flight.voice:mode==='sing'?(still?.65:song(t)):mode==='call'?Math.max(0,Math.sin(t/145))**2*.8:mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/92)+.3*Math.sin(t/46)),1.1):0;
 const forage=mode==='forage'||mode==='peck',peck=forage?(still?1:ease((1-Math.cos(t/255))*.5)):0;
 const bob=still?0:walk?-.46*Math.sin(t/310)**2:flap?air*1.15*Math.cos(phase):.19*Math.sin(t/680);
 set(p,'lark-assembly','transform','rotate('+n(-12*flight.climb+19*flight.descent)+' 0 -45)');
 set(p,'lark-body','transform','translate(0 '+n(bob)+')');set(p,'lark-thighs','transform','translate(0 '+n(bob)+')');
 set(p,'lark-breast','transform','translate(18 -38) scale('+n(1+.018*voice)+' '+n(1+.027*voice)+') translate(-18 38)');
 set(p,'lark-tail','transform','translate(0 '+n(bob)+') rotate('+n(8-8*air+7*flight.descent-4*peck+(still?0:Math.sin(t/550)*1.4))+' -35 -35)');
 for(let i=0;i<8;i++)set(p,'lark-tail-feather-'+i,'transform','rotate('+n((i-3.5)*7.2*(.31+.69*air)*(1-.37*flight.descent))+' -35 -35)');
 set(p,'lark-head','transform','translate('+xy(25+peck*10,-81+bob+peck*35-voice*.65)+') rotate('+n(peck*66-voice*7-4*flight.climb+(still?0:Math.sin(t/680)*1.2))+' -7 5)');
 set(p,'lark-crest','transform','rotate('+n(-4-11*voice-8*flight.climb+7*peck+(still?0:Math.sin(t/510)*1.9))+' -10 -23)');
 set(p,'lark-throat','transform','translate(19 18) scale('+n(1+.04*voice)+' '+n(1+.065*voice)+') translate(-19 -18)');
 for(const side of ['far','near']){
 let dx=0,lift=0;if(walk){const q=g.UmtoMotion.stride(t/850+(side==='far'?.5:0),.72,5.5,3.8);dx=(o.direction??1)*q.x;lift=q.lift;}
 else if(hop){const u=((t/650)%1+1)%1;lift=u>.27&&u<.72?3.5*Math.sin(Math.PI*(u-.27)/.45)**2:0;dx=3*Math.sin(u*Math.PI*2);}
 const f=foot(side,air,dx,lift,bob,mode==='perch'?.8:air*.75),id='lark-foot-'+side;
 for(const k of ['edge','skin'])set(p,id+'-'+k,'d',f.skin);set(p,id+'-scales','d',f.scales);set(p,id+'-claws','d',f.claws);
 const w=wing(side,beat*air,lag*air,air,flight.descent),prefix='lark-'+side;
 set(p,prefix+'-flight','opacity',n(air*(side==='far'?.89:1)));set(p,prefix+'-flight','transform','translate(0 '+n(bob)+')');
 for(let i=0;i<w.feathers.length;i++){set(p,prefix+'-feather-'+i,'d',w.feathers[i].skin);set(p,prefix+'-shaft-'+i,'d',w.feathers[i].shaft);}
 for(let i=0;i<w.coverts.length;i++)set(p,prefix+'-covert-'+i,'d',w.coverts[i]);
 set(p,prefix+'-cover','d',w.cover);set(p,prefix+'-shine','d',w.shine);
 }
 set(p,'lark-folded','opacity',n(1-air));
 const blink=!still&&(t+1170)%3920>3770;set(p,'lark-eye','opacity',blink?0:1);set(p,'lark-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,peck*.18*Math.sin(t/93)**2));return flight;
}
function apply(p,r,m,t){
 const f=pose(p,m,t),u=(t/650)%1,hop=m==='hop'&&u>.23&&u<.77?7.5*Math.sin(Math.PI*(u-.23)/.54)**2:0;
 const h=m==='songflight'?f.height:25*f.air;
 r.setAttribute('transform','translate('+xy(m==='songflight'?4*Math.sin(t/570)*f.air:0,-h-hop)+')');
}
g.UmtoLark=Object.freeze({pose,mouth,songFlight,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lark=apply;
})(globalThis);

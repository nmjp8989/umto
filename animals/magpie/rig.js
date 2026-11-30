// Eurasian magpie: iridescent feather fans, long graduated tail, articulated feet, hopping and speech.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v));
function wing(side,phase=0,beat=0){
 const far=side==="far",root=far?[5,-83]:[-10,-79],sign=far?1:-1,k=far?.77:1;
 const ang=-.25-beat*.85,c=Math.cos(ang),s=Math.sin(ang);
 const p=(u,v)=>{const x=u*k,y=v*(far?.75:1)+Math.max(0,u-45)**2/650*Math.sin(phase-.48)*beat;return xy(root[0]+sign*(c*x-s*y),root[1]+s*x+c*y);};
 const feathers=Array.from({length:10},(_,i)=>{const b=39+i*7.5,tip=72+i*8.1,by=22-i*2.8,ty=56-i*7.9;return {d:'M'+p(b,by)+' C'+p(b+9,by-7)+' '+p(tip-17,ty-7)+' '+p(tip,ty)+' Q'+p(tip+8,ty+5)+' '+p(tip,ty+10)+' C'+p(tip-12,ty+15)+' '+p(b-2,by+17)+' '+p(b-9,by+11)+'Z',patch:'M'+p(b+2,by+1)+' Q'+p((b+tip)*.49,ty-2)+' '+p(tip-18,ty+3)+' Q'+p(tip-12,ty+7)+' '+p(tip-18,ty+10)+' Q'+p((b+tip)*.49,ty+9)+' '+p(b-3,by+10)+'Z',shaft:'M'+p(b,by+6)+' Q'+p((b+tip)*.5,ty+3)+' '+p(tip-4,ty+5)};});
 return {feathers,cover:'M'+p(0,-7)+' C'+p(20,-22)+' '+p(49,-25)+' '+p(80,-18)+' Q'+p(108,-22)+' '+p(118,-7)+' Q'+p(106,7)+' '+p(89,12)+' C'+p(66,23)+' '+p(32,30)+' '+p(14,24)+' Q'+p(1,17)+' '+p(0,-7)+'Z',white:'M'+p(3,-3)+' Q'+p(24,-14)+' '+p(42,-10)+' Q'+p(48,4)+' '+p(39,18)+' Q'+p(15,23)+' '+p(3,11)+'Z',bars:Array.from({length:3},(_,i)=>'M'+p(12+i*12,4-i*6)+' Q'+p(36+i*12,23-i*6)+' '+p(67+i*12,7-i*5)).join(' '),shine:'M'+p(5,-8)+' C'+p(26,-20)+' '+p(50,-21)+' '+p(86,-15)};
}
function foot(side,air=0,dx=0,lift=0,bob=0,grip=0){
 const far=side==="far",k=far?.78:1,x=far?5:-10,y=-35,ax=mix(x+dx,x-10,air),ay=mix((far?-5:0)-lift-7-bob,-25,air);
 const shank='M'+xy(x,y)+' Q'+xy(x-5,y+10)+' '+xy(ax,ay),toes=[],claws=[];
 for(const [ex,ey] of [[14,5],[9,6],[3,7],[-10,5]]){const tx=ax+ex*k,ty=ay+(ey-grip*2)*k,s=ex>0?1:-1;toes.push('M'+xy(ax,ay)+' Q'+xy(ax+ex*.52*k,ay+ey*.18*k)+' '+xy(tx,ty));claws.push('M'+xy(tx-s*k,ty-1)+' Q'+xy(tx+s*3*k,ty-1)+' '+xy(tx+s*3*k,ty+1.5*k)+' Q'+xy(tx+s*.5*k,ty+2*k)+' '+xy(tx,ty+1.5*k)+'Z');}
 return{skin:shank+' '+toes.join(' '),claws:claws.join(' '),scales:[.42,.66,.87].map(t=>'M'+xy(mix(x,ax,t)-1.7*k,mix(y,ay,t))+' l'+n(3.4*k)+' 0').join(' ')};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
function mouth(p,a){a=clamp(a||0);set(p,'magpie-lower-beak','transform','rotate('+n(a*20)+' 23 -8)');set(p,'magpie-mouth-cavity','opacity',clamp(a*8));}
function pose(p,mode,t,o={}){
 const still=!!o.still,flight=['fly','glide','land'].includes(mode),walk=mode==='walk'&&!still,hop=mode==='hop'&&!still,land=mode==='land'?(still?1:ease(t/1150)):0,air=flight?1-land:0;
 const cycle=o.cycle??t/(hop?680:1160),phase=t/525*6.283,beat=mode==='fly'||mode==='land'?(still?0:Math.sin(phase)*air):0;
 const rest=mode==='sleep'?(still?1:ease(t/950)):0,peck=mode==='peck'?(still?1:ease((1-Math.cos(t/250))*.5)):0,preen=mode==='preen'?(still?.8:ease(t/580)*(.65+.35*Math.sin(t/300)**2)):0;
 const leap=hop?13*Math.sin(Math.PI*((cycle%1+1)%1))**2:0;
 const bob=rest*15+(still?0:air*(-22+2.8*Math.cos(phase)*Math.abs(beat)+1.2*Math.sin(t/870))-(walk?.7*Math.sin(cycle*6.283)**2:0)-leap);
 set(p,'magpie-assembly','transform','translate(0 '+n(bob)+')');
 for(const side of ['near','far']){const w=wing(side,phase,beat);set(p,'magpie-'+side+'-flight','display',air>.08?'inline':'none');for(let i=0;i<w.feathers.length;i++)for(const [k,v] of [['feather',w.feathers[i].d],['patch',w.feathers[i].patch],['shaft',w.feathers[i].shaft]])set(p,'magpie-'+side+'-'+k+'-'+i,'d',v);for(const k of ['cover','white','bars','shine'])set(p,'magpie-'+side+'-'+k,'d',w[k]);}
 set(p,'magpie-folded-wing','display',air>.08?'none':'inline');
 for(const side of ['far','near']){let dx=0,lift=0;if(walk){const z=g.UmtoMotion.stride(cycle+(side==='far'?.5:0),.72,8.5,4.8);dx=(o.direction??1)*z.x;lift=z.lift;}if(hop)lift=leap*.35;const f=foot(side,air,dx,lift,air||hop?0:bob,air*.85);for(const k of ['skin','scales','claws'])set(p,'magpie-foot-'+side+'-'+k,'d',f[k]);}
 const flick=mode==='tail-flick'?(still?12:11*Math.sin(t/220)):0;
 set(p,'magpie-tail','transform','rotate('+n(flick+(still?0:Math.sin(t/(air?250:710))*(air?3:1.2))+leap*.22+rest*3)+' -31 -53)');
 set(p,'magpie-head','transform','translate('+xy(15+peck*12-preen*10,-97+peck*32+rest*9+preen*4)+') rotate('+n(peck*61-preen*73+rest*12+(still?0:Math.sin(t/640)*1.3))+' -12 6)');
 const blink=rest>.65||(!still&&(t+950)%4300>4130);set(p,'magpie-eye','opacity',blink?0:1);set(p,'magpie-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)):mode==='call'?Math.max(0,Math.sin(t/170))**2:0;
 mouth(p,o.opening??Math.max(voice,peck*.25*Math.sin(t/130)**2,preen*.22*Math.sin(t/135)**2));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoMagpie=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.magpie=apply;
})(globalThis);

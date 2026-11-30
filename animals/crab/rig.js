// Coastal crab: eight jointed walking legs and two independently hinged chelipeds.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y});
const legs=[{"id":"left-0","s":-1,"i":0,"x":-38,"y":-72,"rest":-104,"ground":-23,"phase":0.5},{"id":"right-0","s":1,"i":0,"x":38,"y":-72,"rest":104,"ground":-23,"phase":0},{"id":"left-1","s":-1,"i":1,"x":-48,"y":-60,"rest":-125,"ground":-13,"phase":1},{"id":"right-1","s":1,"i":1,"x":48,"y":-60,"rest":125,"ground":-13,"phase":0.5},{"id":"left-2","s":-1,"i":2,"x":-51,"y":-48,"rest":-120,"ground":-4,"phase":0.5},{"id":"right-2","s":1,"i":2,"x":51,"y":-48,"rest":120,"ground":-4,"phase":0},{"id":"left-3","s":-1,"i":3,"x":-43,"y":-36,"rest":-95,"ground":0,"phase":1},{"id":"right-3","s":1,"i":3,"x":43,"y":-36,"rest":95,"ground":0,"phase":0.5}];
function walkingLeg(l,fx=l.rest,fy=l.ground,bob=0){
 const s=l.s,i=l.i,x=l.x,y=l.y+bob,dx=fx-l.rest,px=fx,py=fy;
 const kx=s*[87,94,91,73][i]+dx*.39,ky=[-91,-73,-48,-23][i]+bob-(l.ground-fy)*.28;
 const mx=s*[108,115,106,84][i]+dx*.66,my=mix(ky,py,.59)-4;
 const j=[{x,y,w:9.1-i*.5},{x:kx,y:ky,w:6.4-i*.35},{x:mx,y:my,w:4.6-i*.22},{x:px,y:py-2,w:2.1}];
 const side=k=>j.map((q,h)=>{const a=j[Math.max(0,h-1)],b=j[Math.min(j.length-1,h+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return pt(q.x-k*vy/z*q.w,q.y+k*vx/z*q.w);});
 const a=side(1),b=side(-1).reverse(),at=q=>xy(q.x,q.y);
 function curve(pts){return pts.slice(1).map((q,i)=>{const p=pts[i],pre=pts[i-1]||p,post=pts[i+2]||q;return ' C'+xy(p.x+(q.x-pre.x)*.095,p.y+(q.y-pre.y)*.095)+' '+xy(q.x-(post.x-p.x)*.095,q.y-(post.y-p.y)*.095)+' '+at(q);}).join('');}
 const skin='M'+at(a[0])+curve(a)+' Q'+xy(px+s*2,py+1)+' '+at(b[0])+curve(b)+' Q'+xy(x-s*4,y)+' '+at(a[0])+'Z';
 const crease=j.slice(1,3).map((q,h)=>{const a=j[h],c=j[h+2],vx=c.x-a.x,vy=c.y-a.y,z=Math.hypot(vx,vy)||1;return 'M'+xy(q.x-vy/z*q.w*.8,q.y+vx/z*q.w*.8)+' Q'+xy(q.x+s*1.2,q.y+1.2)+' '+xy(q.x+vy/z*q.w*.8,q.y-vx/z*q.w*.8);}).join(' ');
 const light='M'+xy(x+s*6,y-4)+' Q'+xy(kx-s*8,ky-7)+' '+xy(kx,ky-3)+' Q'+xy(mx, my-4)+' '+xy(px-s*3,py-7);
 return {skin,crease,light};
}
function armGeometry(s,raise=0,wave=0,bob=0){
 const x=s*49,y=-63+bob,ex=s*(79+4*raise),ey=-51-15*raise+bob,wx=s*(99+7*raise+3*wave),wy=-85-27*raise-8*wave+bob;
 const j=[{x,y,w:11.8},{x:ex,y:ey,w:10},{x:wx,y:wy,w:7.6}];
 const side=k=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return pt(q.x-k*vy/z*q.w,q.y+k*vx/z*q.w);});
 const a=side(1),b=side(-1),P=q=>xy(q.x,q.y);
 const skin='M'+P(a[0])+' Q'+xy(ex-s*3,ey+13)+' '+P(a[1])+' Q'+xy(wx+s*13,wy+14)+' '+P(a[2])+' Q'+xy(wx,wy-9)+' '+P(b[2])+' Q'+xy(wx-s*12,wy+14)+' '+P(b[1])+' Q'+xy(ex-s*15,ey-3)+' '+P(b[0])+' Q'+xy(x-s*8,y-6)+' '+P(a[0])+'Z';
 const ridge='M'+xy(ex-s*6,ey-6)+' Q'+xy(ex,ey-2)+' '+xy(ex+s*6,ey-5);
 const light='M'+xy(x+s*5,y-7)+' Q'+xy(ex,ey-9)+' '+xy(wx-s*4,wy+7);
 return {skin,ridge,light,claw:'translate('+xy(wx,wy)+') scale('+s+' 1) rotate('+n(-14*raise+wave*11)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const u=clamp(v);return u*u*(3-2*u);};
function mouth(p,a){
 a=clamp(a||0);const d=a*7;
 set(p,'crab-mouth-cavity','d','M-14-44Q0-39 14-44Q10 '+n(-32+d)+' 0 '+n(-32+d)+' Q-10 '+n(-32+d)+' -14-44Z');
 set(p,'crab-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'crab-mouth-line','d','M-14-44Q0 '+n(-39+d*.25)+' 14-44');
 set(p,'crab-tongue','transform','translate(0 '+n(d*.7)+')');
 set(p,'crab-tongue','opacity',Math.max(0,(a-.25)*1.3));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,moving=walk||run,cycle=o.cycle??t/(run?570:1180),phase=cycle*Math.PI*2;
 const weight=still?0:o.weight??1,dir=o.direction??1,bob=still?0:moving?-.9*Math.sin(phase*2)**2*weight:.22*Math.sin(t/720);
 set(p,'crab-body','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
 let x=l.rest,y=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.52:.7,run?11:6.4,run?6.7:3.7);x+=q.x*dir*weight;y-=q.lift*weight;}
 const q=walkingLeg(l,x,y,bob),id='crab-leg-'+l.id;
 for(const k of ['skin','crease','light'])set(p,id+'-'+k,'d',q[k]);
 }
 const speak=o.opening??(mode==='talk'?Math.pow(Math.max(0,.68*Math.sin(t/97)+.32*Math.sin(t/48)),1.1):0);
 for(const s of [-1,1]){
 const side=s<0?'left':'right',id='crab-'+side;
 const pinch=mode==='pinch'?(still?1:ease((1+Math.sin(t/260+(s<0?0:1.8)))*.5)):0;
 const wave=mode==='wave'&&s===1?(still?1:.5+.5*Math.sin(t/235)):0;
 const raise=clamp(Math.max(mode==='pinch'?.55:0,wave*.86)+speak*.1);
 const q=armGeometry(s,raise,wave,bob);
 for(const k of ['skin','ridge','light'])set(p,id+'-arm-'+k,'d',q[k]);
 set(p,id+'-claw','transform',q.claw);
 // Local negative angle opens the movable inner jaw on either mirrored claw.
 const open=mode==='pinch'?1-pinch:mode==='wave'&&s===1?.35+wave*.35:still?.12:.15+.1*Math.sin(t/680+s*.7);
 set(p,id+'-finger','transform','rotate('+n(-32*open)+' -11 -17)');
 set(p,'crab-eye-stalk-'+side,'transform','translate('+xy(s*23,-78)+') rotate('+n(still?0:Math.sin(t/670+s*.8)*2.2+(moving?dir*2:0))+' 0 5)');
 const glance=moving?dir*1.3:still?0:Math.sin(t/930)*.9;
 set(p,'crab-pupil-'+side,'transform','translate('+xy(glance,-raise*.5)+')');
 const blink=!still&&(t+850+(s<0?25:0))%4150>3975;
 set(p,'crab-eye-'+side,'opacity',blink?0:1);set(p,'crab-lid-'+side,'opacity',blink?1:0);
 }
 mouth(p,speak);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoCrab=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.crab=apply;
})(globalThis);

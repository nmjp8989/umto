// House gecko: fixed tail root, flexible banded tail, five padded digits and wall-climbing pose.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","x":-53,"y":-45,"foot":-67,"ground":-5,"far":true,"rear":true,"phase":0.5},{"id":"fore-far","x":40,"y":-45,"foot":59,"ground":-5,"far":true,"rear":false,"phase":0.25},{"id":"hind-near","x":-43,"y":-43,"foot":-55,"ground":0,"far":false,"rear":true,"phase":0},{"id":"fore-near","x":47,"y":-44,"foot":69,"ground":0,"far":false,"rear":false,"phase":0.75}];
function limb(l,fx=l.foot,fy=l.ground,grip=0){
 const k=l.far?.81:1,x=l.x,y=l.y,dx=fx-l.foot;
 const ex=x+(l.rear?-13:12)*k+dx*.35,ey=mix(y+20*k,fy-15*k,.45),wx=fx-4*k,wy=fy-8*k,w=l.rear?13:10;
 const skin='M'+xy(x-w*k,y-6*k)+' C'+xy(x-(w+3)*k,y+7*k)+' '+xy(ex-10*k,ey-5*k)+' '+xy(ex-7*k,ey)+' Q'+xy(ex-3*k,ey+8*k)+' '+xy(wx-5*k,wy+3*k)+' Q'+xy(fx-7*k,fy-3*k)+' '+xy(fx-2*k,fy-3*k)+' Q'+xy(fx+7*k,fy-2*k)+' '+xy(fx+5*k,fy-8*k)+' Q'+xy(wx+8*k,wy-5*k)+' '+xy(ex+7*k,ey-5*k)+' C'+xy(ex+8*k,ey-13*k)+' '+xy(x+w*k,y+3*k)+' '+xy(x+w*k,y-6*k)+' Q'+xy(x,y-15*k)+' '+xy(x-w*k,y-6*k)+'Z';
 const digits=[],pads=[],lines=[];
 for(let i=0;i<5;i++){const a=-2.05+i*.56,baseX=fx+(i-2)*2.1*k,baseY=fy-6*k,reach=(10-Math.abs(i-2)*1.4)*k*(1-grip*.18),tx=fx+Math.cos(a)*reach+4*k,ty=fy-3*k+Math.sin(a+1.3)*reach*.65+grip*2*k;
 const vx=tx-baseX,vy=ty-baseY,z=Math.hypot(vx,vy)||1,ux=-vy/z,uy=vx/z;
 digits.push('M'+xy(baseX+ux*1.7*k,baseY+uy*1.7*k)+' Q'+xy((baseX+tx)/2+ux*2.4*k,(baseY+ty)/2+uy*2.4*k)+' '+xy(tx+ux*2.7*k,ty+uy*2.7*k)+' Q'+xy(tx+vx/z*3.3*k,ty+vy/z*3.3*k)+' '+xy(tx-ux*2.7*k,ty-uy*2.7*k)+' Q'+xy((baseX+tx)/2-ux*1.7*k,(baseY+ty)/2-uy*1.7*k)+' '+xy(baseX-ux*1.7*k,baseY-uy*1.7*k)+'Z');
 pads.push('M'+xy(tx+ux*2.3*k,ty+uy*2.3*k)+' Q'+xy(tx+vx/z*2.7*k,ty+vy/z*2.7*k)+' '+xy(tx-ux*2.3*k,ty-uy*2.3*k)+' Q'+xy(tx-vx/z*1.3*k,ty-vy/z*1.3*k)+' '+xy(tx+ux*2.3*k,ty+uy*2.3*k)+'Z');
 lines.push('M'+xy(tx+ux*1.5*k-vx/z*.3*k,ty+uy*1.5*k-vy/z*.3*k)+' L'+xy(tx-ux*1.5*k-vx/z*.3*k,ty-uy*1.5*k-vy/z*.3*k));}
 return{skin,digits:digits.join(' '),pads:pads.join(' '),lines:lines.join(' '),crease:'M'+xy(ex-5*k,ey-2*k)+' Q'+xy(ex,ey+3*k)+' '+xy(ex+5*k,ey-1*k),light:'M'+xy(x-4*k,y-4*k)+' Q'+xy(ex-2*k,ey-4*k)+' '+xy(ex,ey)+' L'+xy(wx,wy-2*k)};
}
function curve(p){return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return' C'+xy(b.x+(q.x-a.x)*.14,b.y+(q.y-a.y)*.14)+' '+xy(q.x-(c.x-b.x)*.14,q.y-(c.y-b.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function tailShape(phase=0,amp=0){
 const at=t=>pt(-63-119*t,-43+16*Math.sin(Math.PI*t*.9)+amp*Math.sin(phase-t*5)*t*t);
 const edge=(t,u)=>{t=clamp(t);const q=at(t),a=at(Math.max(0,t-.006)),b=at(Math.min(1,t+.006)),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1,w=14.2*(1-t)**1.05+.9;return pt(q.x-dy/h*w*u,q.y+dx/h*w*u);};
 const A=[],B=[],L=[];for(let i=0;i<=32;i++){const t=i/32;A.push(edge(t,1));B.push(edge(t,-1));if(i<31)L.push(edge(t,.52));}
 const s=q=>xy(q.x,q.y),br=B.reverse(),skin='M'+s(A[0])+curve(A)+' L'+s(br[0])+curve(br)+'Z';
 const bands=Array.from({length:9},(_,i)=>{const t=.18+i*.085,d=.035+(i%3)*.006;return'M'+s(edge(t,1.16))+' Q'+s(edge(t+.025,0))+' '+s(edge(t,-1.16))+' L'+s(edge(t+d,-1.16))+' Q'+s(edge(t+d+.025,0))+' '+s(edge(t+d,1.16))+'Z';}).join(' ');
 return{skin,bands,light:'M'+s(L[0])+curve(L)};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a,lick=0){a=clamp(a||0);const angle=a*16,r=angle*Math.PI/180,c=Math.cos(r),s=Math.sin(r),q=(x,y)=>xy(14+(x-14)*c-(y-12)*s,12+(x-14)*s+(y-12)*c);
 set(p,'gecko-mouth-cavity','d','M14 12Q39 23 71 10Q'+q(78,19)+' '+q(64,25)+' Q'+q(43,35)+' '+q(23,24)+' 14 12Z');
 set(p,'gecko-mouth-cavity','opacity',clamp(a*8));set(p,'gecko-jaw','transform','rotate('+n(angle)+' 14 12)');
 set(p,'gecko-tongue','opacity',clamp(lick*8));set(p,'gecko-tongue','transform','translate('+xy(lick*7,-lick*11)+') rotate('+n(-lick*24)+' 45 15)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,climb=mode==='climb',run=mode==='run'&&!still,walk=(mode==='walk'||mode==='crawl'||climb)&&!still,moving=run||walk;
 const cycle=o.cycle??t/(run?470:climb?1050:1320),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1050)):0,alert=mode==='alert'?(still?1:ease(t/520)):0;
 const u=((t%2000)+2000)%2000,lick=mode==='lick'?(still?.75:Math.sin(Math.PI*clamp((u-450)/450))**4):0;
 const bob=rest*8+(still?0:moving?-(run?1.8:.7)*Math.sin(phase*2)**2:.28*Math.sin(t/830));
 set(p,'gecko-assembly','transform','translate(0 '+n(bob)+')');
 const tail=tailShape(still?0:phase,still?0:mode==='tail-wag'?19:run?12:moving?8:3);
 for(const k of ['skin','bands','light'])set(p,'gecko-tail-'+k,'d',tail[k]);set(p,'gecko-tail-clip-shape','d',tail.skin);
 for(const l of legs){let fx=l.foot+rest*(l.rear?-3:6),fy=l.ground;
 if(moving){const z=g.UmtoMotion.stride(cycle+l.phase,run?.48:climb?.73:.76,run?18:climb?11:9,run?9:climb?6:4);fx+=(o.direction??1)*z.x;fy-=z.lift;}
 const grip=climb?(still?.8:.5+.35*Math.sin(phase+l.phase*Math.PI*2)):0;
 const v=limb(l,fx,fy-bob,grip),id='gecko-'+l.id;
 for(const k of ['skin','digits','pads','lines','crease','light'])set(p,id+'-'+k,'d',v[k]);
 }
 const tilt=-alert*8+rest*5+(still?0:moving?Math.sin(phase)*1.5:Math.sin(t/850)*.8);
 set(p,'gecko-head','transform','translate('+xy(48+alert*3,-54-alert*5+rest*3)+') rotate('+n(tilt)+' -25 0)');
 const blink=rest>.6;for(const suffix of ['','-far']){set(p,'gecko-eye'+suffix,'opacity',blink?0:1);set(p,'gecko-lid'+suffix,'opacity',blink?1:0);}
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??Math.max(voice,lick*.4),lick);
}
function apply(p,r,m,t){pose(p,m,t);r.setAttribute('transform',m==='climb'?'rotate(-90 0 -35)':'translate(0 0)');}
g.UmtoGecko=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.gecko=apply;
})(globalThis);

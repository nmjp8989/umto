// Amber scorpion: eight articulated legs, fixed-root five-section tail and opening pincers.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"rear-far","x":-48,"y":-51,"kx":-73,"ky":-62,"ax":-98,"ay":-29,"fx":-112,"fy":-7,"far":true,"phase":0.5},{"id":"rear-mid-far","x":-28,"y":-52,"kx":-39,"ky":-70,"ax":-53,"ay":-33,"fx":-66,"fy":-7,"far":true,"phase":0},{"id":"front-mid-far","x":-8,"y":-51,"kx":4,"ky":-69,"ax":12,"ay":-32,"fx":19,"fy":-7,"far":true,"phase":0.5},{"id":"front-far","x":12,"y":-48,"kx":40,"ky":-59,"ax":43,"ay":-30,"fx":57,"fy":-7,"far":true,"phase":0},{"id":"rear-near","x":-47,"y":-36,"kx":-80,"ky":-46,"ax":-96,"ay":-19,"fx":-109,"fy":0,"far":false,"phase":0},{"id":"rear-mid-near","x":-27,"y":-35,"kx":-45,"ky":-50,"ax":-56,"ay":-21,"fx":-64,"fy":0,"far":false,"phase":0.5},{"id":"front-mid-near","x":-7,"y":-35,"kx":5,"ky":-53,"ax":15,"ay":-21,"fx":23,"fy":0,"far":false,"phase":0},{"id":"front-near","x":13,"y":-34,"kx":42,"ky":-46,"ax":53,"ay":-19,"fx":63,"fy":0,"far":false,"phase":0.5}];
function curve(p){return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return ' C'+xy(b.x+(q.x-a.x)*.12,b.y+(q.y-a.y)*.12)+' '+xy(q.x-(c.x-b.x)*.12,q.y-(c.y-b.y)*.12)+' '+xy(q.x,q.y);}).join('');}
function legShape(l,fx=l.fx,fy=l.fy,rest=0){
 const k=l.far?.80:1,dx=fx-l.fx,dy=fy-l.fy,x=l.x,y=l.y;
 const j=[{x,y,w:7.3*k},{x:mix(x,l.kx,.4)+dx*.15,y:mix(y,l.ky,.4)+dy*.13,w:6.6*k},{x:l.kx+dx*.35,y:l.ky+dy*.35+rest*8,w:4.8*k},{x:l.ax+dx*.68,y:l.ay+dy*.67,w:3.6*k},{x:fx,y:fy-1.4*k,w:2*k}];
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(4,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return pt(q.x+s*q.w*vy/h,q.y-s*q.w*vx/h);});
 const A=side(1),B=side(-1).reverse(),p=q=>xy(q.x,q.y),skin='M'+p(A[0])+curve(A)+' Q'+xy(fx+(fx>0?3:-3)*k,fy)+' '+p(B[0])+curve(B)+' Q'+xy(x,y-8*k)+' '+p(A[0])+'Z';
 return {skin,joint:'M'+xy(j[2].x-3*k,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+3*k,j[2].y)+' M'+xy(j[3].x-2*k,j[3].y)+' Q'+xy(j[3].x,j[3].y+2*k)+' '+xy(j[3].x+2*k,j[3].y),light:'M'+xy(j[1].x-2*k,j[1].y-2*k)+' Q'+xy(j[2].x-2*k,j[2].y-2*k)+' '+xy(j[2].x-1*k,j[2].y)+' Q'+xy(j[3].x-1*k,j[3].y-1*k)+' '+xy(fx-.6*k,fy-4*k)};
}
function tailShape(phase=0,sting=0){
 // A fixed, broad attachment inside the abdomen; five linked sections follow one curved centerline.
 const a=pt(-63,-53),b=pt(-142,-55-11*sting),c=pt(-167+13*sting,-171-11*sting),d=pt(-94+29*sting,-192-19*sting),e=pt(-49+75*sting,-166+41*sting);
 const at=t=>{const s=t<.68? t/.68 : (t-.68)/.32; if(t<.68){const v=1-s;return pt(v*v*v*a.x+3*v*v*s*b.x+3*v*s*s*c.x+s*s*s*d.x,v*v*v*a.y+3*v*v*s*b.y+3*v*s*s*c.y+s*s*s*d.y);} const v=1-s;return pt(v*v*d.x+2*v*s*(d.x+43+sting*6)+s*s*e.x,v*v*d.y+2*v*s*(d.y-13)+s*s*e.y+Math.sin(phase)*4*s*s*(1-sting));};
 const edge=(t,u)=>{const q=at(clamp(t)),p=at(clamp(t-.006)),r=at(clamp(t+.006)),dx=r.x-p.x,dy=r.y-p.y,h=Math.hypot(dx,dy)||1,w=13*(1-t)**.68+5.5;return pt(q.x-dy/h*w*u,q.y+dx/h*w*u);};
 const A=[],B=[],L=[];for(let i=0;i<=50;i++){const t=i/50;A.push(edge(t,1));B.push(edge(t,-1));if(i<49)L.push(edge(t,.45));}
 const p=q=>xy(q.x,q.y),br=B.slice().reverse(),skin='M'+p(A[0])+curve(A)+' L'+p(br[0])+curve(br)+'Z';
 const rings=Array.from({length:4},(_,i)=>{const t=.20+i*.18;return'M'+p(edge(t,-1))+' Q'+p(edge(t+.027,0))+' '+p(edge(t,1));}).join(' ');
 const tip=at(1),prev=at(.98),ang=Math.atan2(tip.y-prev.y,tip.x-prev.x)*180/Math.PI;
 return{skin,rings,light:'M'+p(L[0])+curve(L),tip,ang};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){
 a=clamp(a||0);const d=a*4;
 set(p,'scorpion-mouth-open','d','M3 14Q11 20 20 13Q21 '+n(23+d)+' 12 '+n(25+d)+' Q5 '+n(23+d)+' 3 14Z');set(p,'scorpion-mouth-open','opacity',clamp(a*8));set(p,'scorpion-smile','opacity',1-clamp(a*8));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=(mode==='walk'||mode==='crawl')&&!still,moving=run||walk,cycle=o.cycle??t/(run?470:1360),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1100)):0,alert=mode==='alert'?(still?1:ease(t/620)):0;
 const u=((t%2200)+2200)%2200,sting=mode==='sting'?(still?1:Math.sin(Math.PI*clamp((u-320)/950))**2):0;
 const pinch=mode==='pinch'?(still?.75:.5+.5*Math.sin(t/180)):0;
 const bob=rest*8+(still?0:moving?-(run?1.7:.75)*Math.sin(phase*2)**2:.28*Math.sin(t/820));
 set(p,'scorpion-assembly','transform','translate(0 '+n(bob)+')');
 const tail=tailShape(still?0:phase,Math.max(sting,alert*.28));for(const k of ['skin','rings','light'])set(p,'scorpion-tail-'+k,'d',tail[k]);set(p,'scorpion-stinger-tip','transform','translate('+xy(tail.tip.x,tail.tip.y)+') rotate('+n(tail.ang)+')');
 for(const l of legs){let fx=l.fx,fy=l.fy;
 if(moving){const z=g.UmtoMotion.stride(cycle+l.phase,run?.49:.72,run?15:9,run?8:4.5);fx+=(o.direction??1)*z.x;fy-=z.lift;}
 if(rest)fx=mix(fx,l.x+(fx-l.x)*.75,rest*.5);
 const v=legShape(l,fx,fy-bob,rest),id='scorpion-'+l.id;for(const k of ['skin','joint','light'])set(p,id+'-'+k,'d',v[k]);}
 for(const side of ['far','near']){
 const far=side==='far',sway=still?0:Math.sin(phase+(far?Math.PI:0))*(moving?6:1.8);
 const opening=pinch?28*(1-pinch):alert*24+sting*15+(still?0:Math.sin(t/440+(far?1.6:0))*4);
 set(p,'scorpion-pincer-'+side,'transform','translate('+(far?'18 -58':'28 -39')+') rotate('+n((far?-16:4)+sway-alert*(far?8:14)-sting*6+rest*5)+') scale('+(far?.78:1)+')');
 set(p,'scorpion-pincer-'+side+'-finger','transform','rotate('+n(opening)+' 28 10)');
 }
 const blink=rest>.6||(!still&&(t+1200)%4500>4330);
 set(p,'scorpion-eyes','opacity',blink?0:1);set(p,'scorpion-lids','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoScorpion=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.scorpion=apply;
})(globalThis);

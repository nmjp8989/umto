// Chameleon: deforming prehensile curl, gripping feet, independently tracking turret eyes, animated skin palette and tongue strike.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","x":-55,"y":-59,"foot":-66,"ground":-5,"far":true,"rear":true,"phase":0.5},{"id":"fore-far","x":36,"y":-62,"foot":43,"ground":-5,"far":true,"rear":false,"phase":0.25},{"id":"hind-near","x":-42,"y":-56,"foot":-48,"ground":0,"far":false,"rear":true,"phase":0},{"id":"fore-near","x":49,"y":-59,"foot":65,"ground":0,"far":false,"rear":false,"phase":0.75}],palettes=[["#c1d97f","#91b96a","#75a15e","#5d8755","#9cba6d","#547851","#628c50","#8dad65","#c9e08e","#a2c875","#699659","#d9e5a2","#afcd77","#7b9d59"],["#d6db8b","#a1c6a0","#78aca3","#5c8b83","#a5c4a3","#548579","#57958f","#99b9a0","#d7e2aa","#a6c7a4","#6c9a8d","#dce9b9","#b4cf9d","#80ad8d"],["#e8d58b","#c6b66b","#ae9d57","#8d824d","#c6b674","#887a4a","#a38f4f","#c3aa68","#eadb9f","#d0ba78","#a69354","#e8dba9","#cdbd78","#a9a15a"]],stops=['coat-a','coat-b','coat-c','coat-d','far-a','far-b','band-a','band-b','head-a','head-b','head-c','turret-a','turret-b','turret-c'];
function limb(l,fx=l.foot,fy=l.ground,grip=0){
 const k=l.far?.79:1,x=l.x,y=l.y,dx=fx-l.foot;
 const ex=x+(l.rear?14:-15)*k+dx*.35,ey=mix(y+23*k,fy-17*k,.35),wx=fx-5*k,wy=fy-8*k,w=l.rear?13:10;
 const skin='M'+xy(x-w*k,y-7*k)+' C'+xy(x-(w+2)*k,y+8*k)+' '+xy(ex-7*k,ey-3*k)+' '+xy(ex-6*k,ey)+' Q'+xy(ex-2*k,ey+8*k)+' '+xy(wx-5*k,wy+2*k)+' Q'+xy(fx-10*k,fy-3*k)+' '+xy(fx-9*k,fy-1*k)+' Q'+xy(fx-5*k,fy+1*k)+' '+xy(fx-2*k,fy-2*k)+' Q'+xy(fx+2*k,fy-5*k)+' '+xy(fx+6*k,fy-5*k)+' Q'+xy(wx+8*k,wy-4*k)+' '+xy(ex+7*k,ey-3*k)+' Q'+xy(x+w*k,y+8*k)+' '+xy(x+w*k,y-5*k)+' Q'+xy(x,y-16*k)+' '+xy(x-w*k,y-7*k)+'Z';
 const toe='M'+xy(fx-3*k,fy-5*k)+' Q'+xy(fx+9*k,fy-10*k)+' '+xy(fx+13*k,fy-5*k)+' Q'+xy(fx+17*k,fy+grip*5*k)+' '+xy(fx+10*k,fy)+' L'+xy(fx+4*k,fy-1*k)+' Q'+xy(fx-2*k,fy-1*k)+' '+xy(fx-3*k,fy-5*k)+'Z';
 const rearToe='M'+xy(fx-3*k,fy-5*k)+' Q'+xy(fx-10*k,fy-8*k)+' '+xy(fx-14*k,fy-4*k)+' Q'+xy(fx-18*k,fy+grip*5*k)+' '+xy(fx-10*k,fy)+' L'+xy(fx-5*k,fy-1*k)+'Z';
 const split='M'+xy(fx+5*k,fy-5*k)+' Q'+xy(fx+10*k,fy-4*k)+' '+xy(fx+10*k,fy-.5*k)+' M'+xy(fx-9*k,fy-4*k)+' L'+xy(fx-11*k,fy-.4*k);
 return {skin,toe,rearToe,split,crease:'M'+xy(ex-5*k,ey-2*k)+' Q'+xy(ex,ey+3*k)+' '+xy(ex+5*k,ey-1*k),light:'M'+xy(x-4*k,y-4*k)+' Q'+xy(ex-2*k,ey-3*k)+' '+xy(ex,ey)+' L'+xy(wx,wy-2*k)};
}
function curve(p){return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return' C'+xy(b.x+(q.x-a.x)*.14,b.y+(q.y-a.y)*.14)+' '+xy(q.x-(c.x-b.x)*.14,q.y-(c.y-b.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function tailShape(phase=0,unroll=0){
 // Keep the wide base buried in the rump. Only the outer curl changes shape.
 const start=.62+.075*Math.sin(phase),turns=7.3-unroll*2.0,r0=48,join=.19;
 const cx=-101-r0*Math.cos(start),cy=-58-r0*Math.sin(start);
 const at=t=>{
  if(t<=join){
   const u=clamp(t/join),v=1-u;
   return pt(v*v*v*(-70)+3*v*v*u*(-83)+3*v*u*u*(-94)+u*u*u*(-101),v*v*v*(-66)+3*v*v*u*(-66)+3*v*u*u*(-67)+u*u*u*(-58));
  }
  const u=clamp((t-join)/(1-join)),a=start+turns*u,r=mix(r0,5.5+unroll*13,u);
  return pt(cx+r*Math.cos(a)-unroll*12*u*u,cy+r*Math.sin(a)+unroll*5*u*u);
 };
 const edge=(t,u)=>{t=clamp(t);const q=at(t),a=at(Math.max(0,t-.006)),b=at(Math.min(1,t+.006)),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1,w=15.2*(1-t)**1.15+1.2;return pt(q.x-dy/h*w*u,q.y+dx/h*w*u);};
 const A=[],B=[],L=[];for(let i=0;i<=80;i++){const t=i/80;A.push(edge(t,1));B.push(edge(t,-1));if(i<77)L.push(edge(t,.48));}
 const s=q=>xy(q.x,q.y),br=B.reverse(),skin='M'+s(A[0])+curve(A)+' L'+s(br[0])+curve(br)+'Z';
 const bands=Array.from({length:12},(_,i)=>{const t=.172+i*.066,d=.026+(i%3)*.004;return'M'+s(edge(t,1.18))+' Q'+s(edge(t+.018,0))+' '+s(edge(t,-1.18))+' L'+s(edge(t+d,-1.18))+' Q'+s(edge(t+d+.018,0))+' '+s(edge(t+d,1.18))+'Z';}).join(' ');
 return{skin,bands,light:'M'+s(L[0])+curve(L)};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function colorMix(a,b,t){const c=i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0');return '#'+c(1)+c(3)+c(5);}
function color(p,shift){const z=((shift%3)+3)%3,i=Math.floor(z),j=(i+1)%3,f=ease(z-i);stops.forEach((id,k)=>set(p,'chameleon-'+id,'stop-color',colorMix(palettes[i][k],palettes[j][k],f)));}
function mouth(p,a,strike=0){
 a=clamp(a||0);strike=clamp(strike||0);const ang=a*13,rad=ang*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad),q=(x,y)=>xy(22+(x-22)*c-(y-11)*s,11+(x-22)*s+(y-11)*c);
 set(p,'chameleon-mouth-cavity','d','M22 11Q45 17 66 7Q'+q(69,15)+' '+q(57,21)+' Q'+q(39,26)+' '+q(22,16)+' 22 11Z');set(p,'chameleon-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'chameleon-jaw','transform','rotate('+n(ang)+' 22 11)');
 const end=60+strike*142,h=11-strike*7;
 set(p,'chameleon-mouth-tongue','opacity',Math.min(1,strike*18));set(p,'chameleon-tongue-stem','d','M40 11Q'+xy((40+end)*.5,5-strike*2)+' '+xy(end,h-2)+' Q'+xy(end+4,h)+' '+xy(end,h+3)+' Q'+xy((40+end)*.5,14)+' 40 15Z');
 set(p,'chameleon-tongue-tip','cx',n(end));set(p,'chameleon-tongue-tip','cy',n(h));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,walk=(mode==='walk'||mode==='crawl'||mode==='climb')&&!still,climb=mode==='climb',cycle=o.cycle??t/(climb?2080:1780),phase=cycle*Math.PI*2;
 const grip=climb?(still?.8:.7+.25*Math.sin(phase)):0,rest=mode==='sleep'?(still?1:ease(t/1000)):0,alert=mode==='alert'?(still?1:ease(t/600)):0,scan=mode==='scan';
 const u=((t%2600)+2600)%2600,aim=mode==='catch'?(still?1:ease((u-100)/500)*(1-ease((u-1250)/350))):0;
 const strike=mode==='catch'?(still?.9:u>=700&&u<=1030?Math.sin(Math.PI*(u-700)/330)**2:0):0;
 const bob=rest*12+(still?0:walk?-1.15*Math.sin(phase*2)**2:.32*Math.sin(t/900));
 set(p,'chameleon-assembly','transform','translate(0 '+n(bob)+')');
 const tail=tailShape(still?0:phase,climb?.85:walk?.28:alert*.12);
 for(const k of ['skin','bands','light'])set(p,'chameleon-tail-'+k,'d',tail[k]);set(p,'chameleon-tail-clip-shape','d',tail.skin);
 for(const l of legs){
  let fx=l.foot+rest*(l.rear?-6:7),fy=l.ground;
  if(walk){const z=g.UmtoMotion.stride(cycle+l.phase,climb?.79:.76,climb?10:8,climb?10:6);fx+=(o.direction??1)*z.x;fy-=z.lift;}
  const v=limb(l,fx,fy-bob,grip),id='chameleon-'+l.id;
  for(const k of ['skin','toe','rearToe','split','crease','light'])set(p,id+'-'+k,'d',v[k]);
 }
 const tilt=-alert*5-aim*2+rest*5+(still?0:walk?Math.sin(phase)*2.1:Math.sin(t/800)*.8);
 set(p,'chameleon-head','transform','translate('+xy(52+aim*3,-78-alert*2+rest*6)+') rotate('+n(tilt)+' -25 0)');
 const near=still?0:Math.sin(t/(scan?390:840))*((scan?1:0)*5+2.7),far=still?0:Math.sin(t/(scan?510:1130)+1.9)*(scan?4.7:2.1);
 set(p,'chameleon-pupil','transform','translate('+xy(near*(1-aim)+aim*3,Math.cos(t/960)*3*(still?0:1-aim)-alert*1.4)+')');
 set(p,'chameleon-far-pupil','transform','translate('+xy(far*(1-aim)+aim*1.8,Math.sin(t/730+1.3)*1.8*(still?0:1-aim))+')');
 const b1=rest>.65||(!still&&(t+1450)%4700>4520),b2=rest>.65||(!still&&(t+2800)%5380>5190);
 for(const [suffix,blink] of [['',b1],['far-',b2]]){set(p,'chameleon-'+suffix+'pupil','opacity',blink?0:1);set(p,'chameleon-'+suffix+'lid','opacity',blink?1:0);}
 color(p,mode==='color-shift'?(still?1.6:((t%9000)/9000)*3):0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.12):0;
 mouth(p,o.opening??Math.max(voice,strike*.85,aim*.1),strike);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoChameleon=Object.freeze({pose,mouth,color,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.chameleon=apply;
})(globalThis);

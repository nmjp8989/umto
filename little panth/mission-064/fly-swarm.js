/* Mission 064 only: seek-safe fly animation, synchronized to narration. */
(()=>{'use strict';
const C=x=>Math.max(0,Math.min(1,x)),S=x=>{x=C(x);return x*x*(3-2*x);},L=(a,b,p)=>a+(b-a)*p;
const at=(t,a,b)=>C((t-a)/Math.max(.001,b-a));
const count=32,near=24,perch=12;
const slots=[[-75,-114],[-50,-119],[-25,-118],[0,-116],[-85,-97],[-61,-99],[-36,-99],[-10,-98],[-73,-82],[-49,-83],[-24,-82],[1,-84]];
const cue=(s,t,i,a,b)=>{const l=s.lines?.[i],start=l?.start??(i===0?170:s.duration*.53),len=l?.duration??s.duration*.44;return S(at(t,start+len*a,start+len*b));};
const seed=i=>((i*13.731+.618)%1);
function orbit(i,clock,fox,still){
 const far=i>=near,j=far?i-near:i,time=still?0:clock/1000,p=j*2.3999632297+time*(.84+(j%5)*.17),r=seed(j+1);
 const cx=fox.x+(far?155:76)+(j%3-1)*10,cy=fox.y-(far?204:137)+(j%4-1.5)*7;
 const rx=far?67+(j%4)*11:48+(j%6)*8,ry=far?27+(j%3)*10:30+(j%5)*10;
 return {x:cx+rx*Math.sin(p)+10*Math.sin(p*2.13+r*7),y:cy+ry*Math.cos(p*.91+j*.42)+8*Math.sin(p*2.71+r*5)};
}
function landing(i,fox,k){const [x,y]=slots[i];return {x:fox.x+x*(fox.face??-1)*k,y:fox.y+(y+(fox.drop??43))*k};}
function frame(s,t,fox,k=.89,still=false){
 const id=s.id,clock=(s.episodeStart??0)+t;
 if(!['flies','offer','think','wait'].includes(id))return [];
 const all=[];
 for(let i=0;i<count;i++){
  const r=seed(i),far=i>=near,perches=i<perch,hover=orbit(i,clock,fox,still),next=orbit(i,clock+20,fox,still),land=perches?landing(i,fox,k):hover;
  const born=id==='flies'&&!far?cue(s,t,0,.01+.006*i,.18+.006*i):1;
  let sit=perches?(id==='flies'?cue(s,t,0,.22+i*.012,.40+i*.012):1):0;
  let opacity=far?(id==='think'?cue(s,t,0,.67+(i-near)*.017,.82+(i-near)*.017):id==='wait'?1:0):born;
  let x=L(hover.x,land.x,sit),y=L(hover.y,land.y,sit);
  if(id==='flies'&&!far){const sx=fox.x+175+(i%5)*19,sy=fox.y-225-(i%4)*17;x=L(sx,x,born);y=L(sy,y,born)-15*Math.sin(Math.PI*born);}
  let leave=0;
  if(id==='wait'){
   const j=(i*17)%count;
   leave=cue(s,t,0,.60+j*.0091,.76+j*.0074);
   const sx=perches?land.x:hover.x,sy=perches?land.y:hover.y;
   x=L(sx,fox.x+290+(i%5)*26,leave)+12*Math.sin(Math.PI*leave)*Math.sin(i*2.1);
   y=L(sy,fox.y-290-(i%6)*15,leave)-40*Math.sin(Math.PI*leave);
   sit*=1-leave;opacity*=1-S(at(leave,.70,1));
  }
  const tangent=still?0:Math.atan2(next.y-hover.y,next.x-hover.x)*180/Math.PI;
  const heading=leave>.001?L(tangent,-48,Math.min(1,leave*4)):perches?L(tangent,(i%4)*40-72,sit):tangent;
  const active=1-sit,beat=still?.65:.5+.5*Math.sin(clock/(11.5+(i%4)*.9)+i*1.85);
  const twitch=still?0:Math.pow(Math.max(0,Math.sin(clock/(410+i*16)+i*2.9)),18)*.22;
  const spread=L(.29,.76+beat*.24,active)+sit*twitch,wingAngle=L(-52,-19+beat*38,active);
  const size=(far?.72:1)*(.76+r*.24)*L(1,.87,sit);
  all.push({x,y,heading,spread,wingAngle,size,opacity:C(opacity),state:leave>.001?'departing':sit>=1-1e-10?'landed':sit>.01?'landing':'flying',land:perches?land:null,sit,leave});
 }
 return all;
}
function attach(Stage){
 const original=Stage.prototype.draw;
 Stage.prototype.draw=function(t,...args){
  const result=original.call(this,t,...args);
  const svg=this.svg,fox=this.last?.river?.fox,actor=this.last?.actors?.fox;
  if(!svg||!fox)return result;
  const q=id=>svg.querySelector('#'+id),set=(el,name,v)=>el?.setAttribute(name,String(v));
  set(q('prop-fleas'),'display','none');
  const flies=frame(this.scene,t,fox,actor?.scale??.89,!!this.rm?.matches);
  set(q('lp064-fly-swarm'),'display',flies.length?'inline':'none');
  if(!flies.length){this.last.swarm={visible:0,airborne:0,landed:0};return result;}
  if(!this.swarmNodes)this.swarmNodes=Array.from({length:count},(_,i)=>[q('lp064-fly-'+i),q('lp064-fly-left-'+i),q('lp064-fly-right-'+i)]);
  const n=v=>Number(v.toFixed(3));
  for(let i=0;i<flies.length;i++){
   const f=flies[i],[body,left,right]=this.swarmNodes[i];
   set(body,'opacity',n(f.opacity));set(body,'transform','translate('+n(f.x)+' '+n(f.y)+') rotate('+n(f.heading)+') scale('+n(f.size)+')');set(body,'data-fly-state',f.state);
   set(left,'transform','rotate('+n(f.wingAngle)+') scale(1 '+n(f.spread)+')');set(right,'transform','scale(1 -1) rotate('+n(f.wingAngle)+') scale(1 '+n(f.spread)+')');
  }
  this.last.swarm={visible:flies.filter(f=>f.opacity>.1).length,airborne:flies.filter(f=>f.opacity>.1&&f.state!=='landed').length,landed:flies.filter(f=>f.opacity>.1&&f.state==='landed').length};
  return result;
 };
}
if(window.LittlePanthStage?.Stage)attach(window.LittlePanthStage.Stage);
})();
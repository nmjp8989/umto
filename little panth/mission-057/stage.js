(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {meet:word(b,'ਮਿਲਿਆ',.24),collar:word(b,'ਪਟੇ',.5),leave:word(b,'ਚਲਾ',.35)};}
function eventsFor(s){return [];}
const shot=(at,preset,x,y,width,motion,seconds=1500)=>({at,preset,x,y,width,motion,seconds});
// Deterministic editorial camera: each shot has an arrival time, a
// movement duration and an intentional hold. Seeking to the same time
// produces the same frame, including in the MP4 exporter.
function editorial(t,shots){let i=0;while(i+1<shots.length&&t>=shots[i+1].at)i++;const curr=shots[i],prev=shots[Math.max(0,i-1)],u=i===0?1:ease(phase(t,curr.at,curr.at+curr.seconds));return {index:i,preset:curr.preset,focus:{x:mix(prev.x,curr.x,u),y:mix(prev.y,curr.y,u)},width:mix(prev.width,curr.width,u),motion:curr.motion,parallax:true,cut:true};}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoWolf||!window.UmtoDogMouth||!this.p.wolf||!this.p.dog)throw Error('Missing shared wolf and dog rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 const A=a.start,B=b.start,at=(l,f)=>mix(l.start,l.end,f),u=(l,r)=>phase(t,l,r),walk=v=>v>0&&v<1;
 let x=340,y=620,k=1.24,wf=1,wm='idle',wh=0,dx=785,dy=620,dk=1.04,df=-1,dm='idle',dh=0,sit=0,shots=[];
 switch(s.id){
 case 'meeting':{
 const f=u(A+300,A+4600),g=ease(f);x=mix(-170,340,g);wm=walk(f)?'walk':'idle';
 const v=u(B+150,B+3600);dx=mix(1115,785,ease(v));dy=mix(575,620,ease(v));dm=walk(v)?'walk':'idle';wh=-3*ease(phase(t,c.meet,c.meet+700));
 shots=[shot(0,'establishing',640,360,1280,'static',0),shot(A+500,'follow',220,513,1010,'tracking',1700),shot(A+2600,'medium',340,525,790,'zoom',1500),shot(B+300,'follow',955,504,980,'pan',1700),shot(B+2400,'medium',790,510,730,'tracking',1300),shot(at(b,.72),'two-shot',565,500,1130,'zoom',1600)];break;}
 case 'comfort':{
 const f=ease(u(A+900,A+2500));x=mix(340,385,f);wm=walk(f)?'walk':speaking('wolf')?'talk':'idle';dm=speaking('dog')?'talk':'idle';dh=speaking('dog')?-5:0;wh=speaking('wolf')?3:0;
 shots=[shot(0,'two-shot',565,500,1120,'static',0),shot(A+450,'medium-close',410,510,690,'zoom',1500),shot(at(a,.62),'medium',490,535,840,'pan',1300),shot(B+350,'medium-close',760,515,650,'pan',1500),shot(at(b,.56),'medium',840,467,790,'pan',1400),shot(at(b,.78),'two-shot',585,500,1080,'zoom',1500)];break;}
 case 'walk':{
 const f=u(A+350,a.end+300),g=ease(f);dx=mix(785,1000,g);dy=mix(620,583,g);df=f>0?1:-1;dm=walk(f)?'walk':'idle';
 const h=u(A+1000,a.end+700),v=ease(h);x=mix(385,615,v);y=mix(620,605,v);wm=walk(h)?'walk':'idle';wh=4*ease(u(c.collar-350,c.collar+600));
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+500,'follow',680,520,1110,'tracking',1700),shot(at(a,.45),'follow',815,508,1040,'tracking',1800),shot(B+200,'full',870,450,1080,'pan',1600),shot(c.collar-450,'medium-close',1045,505,590,'zoom',1200),shot(at(b,.8),'two-shot',805,485,1100,'zoom',1500)];break;}
 case 'collar':{
 x=615;y=605;dx=1000;dy=583;df=-1;wm=speaking('wolf')?'talk':'idle';dm=speaking('dog')?'talk':'idle';wh=speaking('wolf')?6:0;dh=speaking('dog')?-4:3;
 shots=[shot(0,'two-shot',805,480,1110,'static',0),shot(A+450,'detail',948,497,470,'zoom',1400),shot(at(a,.42),'medium-close',654,500,640,'pan',1500),shot(B-350,'two-shot',802,480,1100,'zoom',1300),shot(B+900,'medium-close',950,485,620,'pan',1500),shot(at(b,.75),'medium',800,495,870,'zoom',1500)];break;}
 case 'choice':{
 x=615;y=605;dx=1000;dy=583;df=-1;wm=speaking('wolf')?'talk':'idle';wh=-2;
 const f=u(c.leave-300,b.end+450),g=ease(f);x=mix(615,200,g);y=mix(605,629,g);wf=f>0?-1:1;if(walk(f))wm='walk';
 const h=u(B+450,b.end+250),v=ease(h);dx=mix(1000,1130,v);dy=mix(583,576,v);df=h>0?1:-1;dm=walk(h)?'walk':'idle';
 shots=[shot(0,'two-shot',805,480,1110,'static',0),shot(A+550,'medium-close',650,500,650,'zoom',1500),shot(at(a,.72),'two-shot',790,480,1080,'zoom',1700),shot(B+500,'follow',1030,485,810,'tracking',1600),shot(c.leave+550,'follow',380,530,990,'pan',1700),shot(at(b,.78),'establishing',640,360,1280,'zoom',1800)];break;}
 case 'moral':{
 const f=u(A+400,A+4700);x=mix(200,114,ease(f));y=629;wf=-1;wm=walk(f)?'walk':'idle';dx=1130;dy=576;df=1;sit=ease(u(A+1200,A+2250));dm='idle';dh=3*sit;
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+350,'medium',155,522,750,'pan',1500),shot(at(a,.57),'medium',1100,475,750,'pan',1700),shot(B+550,'two-shot',640,435,1280,'zoom',1800),shot(at(b,.62),'establishing',640,360,1280,'static',1500)];break;}
 }
 // Continuous grey-wolf rig. Use its native stride and mouth geometry.
 const wt=still?0:wm==='walk'?Math.abs(x)*20:t;
 window.UmtoWolf.pose(p,wm,wt,{still});
 if(wh)tx(p['wolf-head'],'rotate('+wh+' 49 -77)');
 tx(p.wolf,'translate(0 0)');attr(p['wolf-shadow'],'opacity',0);tx(p['wolf-world'],'translate('+x+' '+y+') scale('+(wf*k)+' '+k+')');
 // Canonical articulated dog: alternating fore/rear legs and tail.
 // Keep the collar attached to the original torso, and use the shared
 // mouth morph for dialogue instead of a separate mouth overlay.
 const stride=still||dm!=='walk'?0:17*Math.sin(dx/13),bounce=dm==='walk'?Math.abs(stride)*.065:0;
 tx(p['dog-world'],'translate('+dx+' '+(dy-bounce)+') scale('+(df*dk)+' '+dk+')');tx(p.dog,'translate(0 0)');
 tx(p['dog-front-far'],'rotate('+stride+' 29 -80)');tx(p['dog-front-near'],'rotate('+(-stride)+' 56 -82)');tx(p['dog-rear-far'],'rotate('+(-stride*.8)+' -55 -72)');tx(p['dog-rear-near'],'rotate('+(stride*.85)+' -70 -78)');
 tx(p['dog-tail'],'rotate('+(still?0:(dm==='talk'?8:5)*Math.sin(z*6))+' -82 -80)');tx(p['dog-head'],'translate(42 -108) rotate('+(dh+(still?0:1.3*Math.sin(z*2)))+')');
 attr(p['dog-sit'],'opacity',0);attr(p['dog-bread'],'opacity',0);attr(p['dog-collar'],'opacity',1);attr(p['dog-eye'],'opacity',!still&&(t+650)%4080>3920?0:1);attr(p['dog-lid'],'opacity',!still&&(t+650)%4080>3920?1:0);
 window.UmtoDogMouth.apply(p,speaking('dog')?(still?.26:.17+.66*Math.max(0,Math.sin(z*13))):0,'talk');
 attr(p['wolf-ground'],'cx',x);attr(p['wolf-ground'],'cy',y+3);attr(p['dog-ground'],'cx',dx);attr(p['dog-ground'],'cy',dy+3);
 tx(p.clouds,'translate('+(still?0:7*Math.sin(z*.18))+' 0)');
 shots.sort((a,b)=>a.at-b.at);const cam=still?{index:0,preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:editorial(t,shots);const key=JSON.stringify(cam);if(key!==this.key){this.camera.cue(cam);this.key=key;}
 const gap=Math.abs(dx-x)-150*k-155*dk;
 this.last={scene:s.id,time:t,x,y,dogX:dx,dogY:dy,wolfMode:wm,dogMode:dm,faceGap:gap,shotIndex:cam.index,cameraWidth:cam.width,layout:s.layout,animalLibrary:true,camera:{...cam,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',shot:String(cam.index),cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
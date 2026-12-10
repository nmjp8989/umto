(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {leap:word(b,'ਛਾਲ',.16),notice:word(b,'ਨਜ਼ਰ',.85),look:word(a,'ਉੱਪਰ',.78),grass:word(a,'ਘਾਹ',.27),step:word(a,'ਪਿੱਛੇ',.18),leave:word(b,'ਤੁਰ',.43)};}
function eventsFor(s){return [];}
const shot=(at,preset,x,y,width,motion,seconds=1500)=>({at,preset,x,y,width,motion,seconds});
// Deterministic editorial camera: each shot has an arrival time, a
// movement duration and an intentional hold. Seeking to the same time
// produces the same frame, including in the MP4 exporter.
function editorial(t,shots){let i=0;while(i+1<shots.length&&t>=shots[i+1].at)i++;const curr=shots[i],prev=shots[Math.max(0,i-1)],u=i===0?1:ease(phase(t,curr.at,curr.at+curr.seconds));return {index:i,preset:curr.preset,focus:{x:mix(prev.x,curr.x,u),y:mix(prev.y,curr.y,u)},width:mix(prev.width,curr.width,u),motion:curr.motion,parallax:true,cut:true};}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoWildGoat||!window.UmtoWolf||!this.p.markhor||!this.p.wolf)throw Error('Missing shared mountain animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=1015,y=335,k=.69,gf=-1,gm='idle',cycle=0,air=0,slope=0,ground=335,wx=435,wy=622,wk=1.10,wf=1,wm='idle',wv=1,raise=-17,shots=[];
 const A=a.start,B=b.start,E=s.duration,at=(l,f)=>mix(l.start,l.end,f);
 switch(s.id){
 case 'climb':{
 // The route climbs from the foot of the hill to a broad middle
 // shelf. The leap is timed to the narration and lands on the upper
 // shelf with a full stride's margin on both sides.
 const walk=phase(t,A,Math.min(a.end-200,c.leap-1000)),f=ease(walk);
 x=mix(574,752,f);y=mix(548,465,f);ground=y;gf=1;gm=walk>0&&walk<1?'climb':'idle';slope=-17*Math.sin(Math.PI*walk);cycle=(x-574)/31;
 const jumpStart=Math.max(a.end+120,c.leap-450),jumpEnd=jumpStart+1900,u=phase(t,jumpStart,jumpEnd);
 if(t>=jumpStart){const q=ease(u);x=mix(752,1015,q);ground=mix(465,335,q);y=ground;gf=1;gm=u<1?'leap':'graze';cycle=u;}
 if(u>=1&&t>jumpEnd+900)gf=-1;
 const w=ease(phase(t,c.notice-1800,c.notice+600));wx=mix(-190,435,w);wm=w>0&&w<1?'walk':'idle';wv=w>0?1:0;
 shots=[shot(0,'establishing',640,360,1280,'static',0),shot(A+850,'full',600,425,1110,'pan',1600),shot(at(a,.45),'medium',730,425,850,'tracking',1600),shot(jumpStart-700,'follow',855,325,1030,'zoom',700),shot(jumpStart+450,'follow',995,266,840,'tracking',1250),shot(jumpEnd+1150,'wide',640,360,1280,'zoom',1800)];break;}
 case 'notice':{
 const f=ease(phase(t,A,c.look+800));wx=mix(435,550,f);wm=f>0&&f<1?'walk':speaking('wolf')?'talk':'idle';raise=mix(0,-21,f);gm='graze';
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+650,'medium',390,541,800,'tracking',1800),shot(at(a,.52),'medium-close',550,546,620,'zoom',1300),shot(B-300,'two-shot',770,355,1100,'pan',1500),shot(at(b,.48),'medium',1018,212,780,'zoom',1750),shot(at(b,.78),'wide',640,360,1280,'zoom',1600)];break;}
 case 'tempt':{
 const f=ease(phase(t,A,A+1600));wx=mix(550,470,f);wf=f<1?-1:1;wm=f>0&&f<1?'walk':speaking('wolf')?'talk':'idle';raise=mix(0,-18,f);
 const q=ease(phase(t,B+400,at(b,.42)));x=mix(1015,986,q);gm=q>0&&q<1?'walk':'idle';gf=-1;cycle=(1015-x)/27;
 shots=[shot(0,'two-shot',760,385,1110,'static',0),shot(A+300,'medium',505,555,760,'pan',1250),shot(at(a,.46),'detail',553,580,570,'zoom',1500),shot(B-250,'wide',640,360,1280,'zoom',1250),shot(at(b,.27),'medium',995,225,740,'pan',1450),shot(at(b,.68),'medium-close',1000,205,580,'zoom',1500)];break;}
 case 'reply':{
 wx=470;raise=-23;const f=ease(phase(t,A+250,A+1600));x=mix(986,1035,f);gf=f<1?1:-1;gm=f>0&&f<1?'walk':speaking('goat')?'talk':'idle';cycle=(x-986)/28;
 shots=[shot(0,'full',900,280,1050,'static',0),shot(A+600,'medium-close',1025,195,640,'zoom',1300),shot(at(a,.50),'medium',981,230,790,'pan',1300),shot(B-1000,'medium-close',500,551,570,'pan',1300),shot(B+850,'medium-close',1045,205,610,'pan',1500),shot(at(b,.72),'wide',640,360,1280,'zoom',1800)];break;}
 case 'depart':{
 wx=470;raise=-20;const f=ease(phase(t,A,c.step+1000));x=mix(1035,1120,f);gf=f<1?1:-1;gm=f>0&&f<1?'walk':'idle';cycle=(x-1035)/28;
 const u=phase(t,c.leave-450,c.leave+3100),g=ease(u);wx=mix(470,-180,g);wf=u>.001?-1:1;wm=u>0&&u<1?'walk':'idle';raise=mix(-20,0,g);wv=u<1?1:0;if(t>=c.leave+3250){gf=1;gm='graze';}
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+550,'medium',1100,228,780,'tracking',1500),shot(at(a,.57),'two-shot',750,375,1120,'zoom',1300),shot(B-450,'medium',475,540,760,'pan',1300),shot(c.leave+500,'follow',320,540,960,'tracking',1700),shot(c.leave+3250,'wide',640,360,1280,'zoom',1700)];break;}
 case 'moral':{
 wx=-180;wv=0;x=1120;gf=1;gm='graze';const f=ease(phase(t,B+200,at(b,.58)));x=mix(1120,1015,f);gf=f>0?-1:1;gm=f>0&&f<1?'walk':f>=1?'idle':'graze';cycle=(1120-x)/28;
 shots=[shot(0,'medium-close',1120,218,660,'static',0),shot(A+800,'detail',1120,280,530,'zoom',1600),shot(at(a,.57),'medium',1085,210,790,'pan',1750),shot(B+200,'full',1000,275,1080,'tracking',1900),shot(at(b,.64),'establishing',640,360,1280,'zoom',2200)];break;}
 }
 shots.sort((a,b)=>a.at-b.at);
 const j=window.UmtoWildGoat.pose(p,gm,still?0:t,{still,cycle:gm==='walk'||gm==='climb'||gm==='leap'?cycle:undefined,opening:speaking('goat')?(still?.28:.18+.68*Math.max(0,Math.sin(z*13))):undefined});
 air=gm==='leap'?(still?0:j.air*k):0;
 tx(p.markhor,'translate(0 '+(-air/k)+') rotate('+((gm==='leap'?j.pitch:0)+slope)+' 0 -68)');tx(p['goat-world'],'translate('+x+' '+y+') scale('+(gf*k)+' '+k+')');
 attr(p['goat-shadow'],'cx',x);attr(p['goat-shadow'],'cy',ground+2);attr(p['goat-shadow'],'opacity',gm==='leap'?.25:.65);
 const wt=still?0:wm==='walk'?Math.abs(wx)*12:t;
 window.UmtoWolf.pose(p,wm,wt,{still});if(raise)tx(p['wolf-head'],'rotate('+raise+' 49 -77)');tx(p['wolf-world'],'translate('+wx+' '+wy+') scale('+(wf*wk)+' '+wk+')');attr(p['wolf-world'],'opacity',wv);attr(p['wolf-shadow'],'opacity',0);attr(p['wolf-floor-shadow'],'cx',wx);attr(p['wolf-floor-shadow'],'opacity',wv);
 tx(p['clouds'],'translate('+(still?0:8*Math.sin(z*.17))+' 0)');tx(p['river-glints'],'translate('+(still?0:5*Math.sin(z*.7))+' 0)');
 const cam=still?{index:0,preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:editorial(t,shots);const key=JSON.stringify(cam);if(key!==this.key){this.camera.cue(cam);this.key=key;}
 this.last={scene:s.id,time:t,x,y,wolfX:wx,wolfY:wy,goatMode:gm,wolfMode:wm,air,ground,shotIndex:cam.index,cameraWidth:cam.width,cinema:true,animalLibrary:true,camera:{...cam,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',goatMode:gm,wolfMode:wm,cameraZoom:(1280/this.camera.current[2]).toFixed(2),shot:String(cam.index)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
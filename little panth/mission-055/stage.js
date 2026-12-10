(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrival:word(b,'ਬੈਠ',.86),display:word(a,'ਖੰਭ',.16),leave:word(a,'ਉੱਡ',.56),return:word(a,'ਆ',.4)};}
function eventsFor(s){return [];}
const shot=(at,preset,x,y,width,motion,seconds=1500)=>({at,preset,x,y,width,motion,seconds});
// Deterministic editorial camera: each shot has an arrival time, a
// movement duration and an intentional hold. Seeking to the same time
// produces the same frame, including in the MP4 exporter.
function editorial(t,shots){let i=0;while(i+1<shots.length&&t>=shots[i+1].at)i++;const curr=shots[i],prev=shots[Math.max(0,i-1)],u=i===0?1:ease(phase(t,curr.at,curr.at+curr.seconds));return {index:i,preset:curr.preset,focus:{x:mix(prev.x,curr.x,u),y:mix(prev.y,curr.y,u)},width:mix(prev.width,curr.width,u),motion:curr.motion,parallax:true,cut:true};}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoSwallow||!this.p.swallow||!this.p.crow)throw Error('Missing shared bird rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 const A=a.start,B=b.start,at=(l,f)=>mix(l.start,l.end,f);
 let x=844,y=375,k=.66,sf=-1,sm='perch',air=0,sv=1,sAngle=0,cx=419,cy=393,ck=.74,cf=1,ca=0,cair=0,cAngle=0,season=0,wind=0,grains=0,shots=[];
 const hop=(u,h)=>still?0:h*Math.sin(Math.PI*u);
 switch(s.id){
 case 'spring':{
 const start=A+500,end=Math.max(start+2400,c.arrival+350),u=phase(t,start,end),f=ease(u);x=mix(55,844,f);y=mix(260,375,f)-hop(u,155);sf=u<.84?1:-1;air=1-ease(phase(t,end-650,end));sm=air>.01?'fly':'perch';sAngle=-12*Math.sin(u*Math.PI*2);
 const h=phase(t,A+450,A+1700);cx=mix(384,419,ease(h));cy=393-hop(h,9);
 shots=[shot(0,'establishing',640,360,1280,'static',0),shot(A+500,'follow',360,290,1060,'tracking',1600),shot(at(a,.6),'medium',540,285,820,'pan',1800),shot(B+400,'follow',850,310,960,'tracking',1800),shot(c.arrival-450,'two-shot',645,325,1080,'zoom',1100),shot(c.arrival+650,'medium',640,327,910,'zoom',1200)];break;}
 case 'boast':{
 const start=Math.max(A+1500,at(a,.36)),end=Math.min(a.end-250,start+3300),u=phase(t,start,end),v=ease(u);
 if(u>0&&u<1){x=844+hop(u,119);y=375-hop(u,110);sf=u<.5?1:-1;air=ease(phase(t,start,start+380))*(1-ease(phase(t,end-400,end)));sm='fly';sAngle=still?0:-14*Math.sin(u*Math.PI*2);}else sm=speaking('swallow')?'talk':'perch';
 cAngle=speaking('crow')?-3:6*Math.sin(z*.75);
 shots=[shot(0,'two-shot',635,320,1090,'static',0),shot(A+400,'medium-close',846,314,570,'zoom',1100),shot(start,'follow',860,272,840,'zoom',1250),shot(start+1100,'medium',936,263,630,'tracking',1400),shot(B-350,'two-shot',640,310,1070,'zoom',1200),shot(at(b,.32),'medium-close',420,318,560,'pan',1400)];break;}
 case 'autumn':{
 season=ease(phase(t,A,A+3000));wind=.85*season;const h=phase(t,A+1200,A+2600);cx=mix(419,385,ease(h));cy=393-hop(h,10);
 sm=speaking('swallow')?'talk':'perch';cAngle=7;const q=ease(phase(t,B+300,B+1300));sAngle=-6*q;
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+350,'medium',650,260,900,'pan',1700),shot(at(a,.38),'detail',597,245,500,'zoom',1300),shot(at(a,.76),'medium',392,317,690,'pan',1500),shot(B+450,'medium-close',845,315,590,'pan',1700),shot(at(b,.71),'wide',640,360,1280,'zoom',1700)];break;}
 case 'winter':{
 const start=A+300,end=Math.max(start+2000,c.leave+1000),u=phase(t,start,end),f=ease(u);x=mix(844,1510,f);y=mix(375,190,f)-hop(u,60);sf=1;air=ease(phase(t,start,start+500));sm=air>.01?'fly':'perch';sv=1-ease(phase(t,end-250,end));season=1+ease(phase(t,end-350,end+3000));wind=.9;
 const g=phase(t,B+450,B+2600),h=ease(g);cx=mix(385,416,h);cy=mix(393,503,h)-hop(g,28);cair=g>0&&g<1?ease(phase(t,B+450,B+800))*(1-ease(phase(t,B+2200,B+2600))):0;grains=ease(phase(t,B+1000,B+2000));cAngle=g>=1?16+11*Math.max(0,Math.sin(z*3)):0;
 shots=[shot(0,'two-shot',650,320,1110,'static',0),shot(start+500,'follow',1050,272,920,'tracking',1500),shot(end+350,'establishing',640,360,1280,'zoom',2000),shot(B+300,'medium',403,425,780,'pan',1400),shot(B+2300,'close-up',420,457,490,'zoom',1400),shot(at(b,.75),'wide',640,360,1280,'zoom',1700)];break;}
 case 'return':{
 season=2*(1-ease(phase(t,A,A+2600)));wind=.2*season;const h=phase(t,A+180,A+1800);cx=mix(416,419,ease(h));cy=mix(503,393,ease(h))-hop(h,38);cair=h>0&&h<1?Math.sin(Math.PI*h):0;grains=clamp(season-1);
 const start=A+2300,end=Math.max(start+2200,a.end-150),u=phase(t,start,end),f=ease(u);x=mix(1450,844,f);y=mix(205,375,f)-hop(u,92);sf=-1;air=1-ease(phase(t,end-650,end));sm=u<1?'fly':speaking('swallow')?'talk':'perch';sv=ease(phase(t,start-250,start+200));cAngle=still?0:-4*Math.sin(z*.7);
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+500,'medium',430,395,830,'tracking',1700),shot(start+250,'follow',1045,270,1040,'pan',1500),shot(end-450,'two-shot',640,315,1070,'zoom',1300),shot(B+500,'medium-close',840,315,585,'pan',1400),shot(at(b,.7),'two-shot',645,318,1020,'zoom',1600)];break;}
 case 'moral':{
 const start=B+350,end=Math.max(start+2200,b.end+100),u=phase(t,start,end),f=ease(u);cx=mix(419,1370,f);cy=mix(393,190,f)-hop(u,75);cf=1;cair=ease(phase(t,start,start+420));ck=mix(.74,.42,f);x=mix(844,1535,f);y=mix(375,125,f)-hop(u,105);sf=1;air=ease(phase(t,start,start+430));sm=u>0?'fly':'perch';k=mix(.66,.36,f);cAngle=speaking('crow')?-2:0;
 shots=[shot(0,'two-shot',640,315,1080,'static',0),shot(A+450,'medium-close',420,318,570,'zoom',1500),shot(at(a,.7),'two-shot',640,320,1060,'zoom',1600),shot(start+600,'follow',875,280,1080,'tracking',1800),shot(at(b,.6),'establishing',640,360,1280,'zoom',2100)];break;}
 }
 // Render the canonical swallow with independently articulated feathers,
 // and the shared crow's existing wing, leg, head and beak artwork.
 window.UmtoSwallow.pose(p,sm,still?0:t,{still,air,opening:speaking('swallow')?(still?.28:.18+.7*Math.max(0,Math.sin(z*13))):undefined});
 tx(p.swallow,'translate(0 0)');tx(p['swallow-world'],'translate('+x+' '+y+') scale('+(sf*k)+' '+k+') rotate('+sAngle+')');attr(p['swallow-world'],'opacity',sv);
 const flap=still?0:Math.sin(z*19),blink=!still&&(t+860)%4100>3930,opening=speaking('crow')?(still?.3:.18+.7*Math.max(0,Math.sin(z*13))):0;
 tx(p.crow,'translate(0 0)');tx(p['crow-world'],'translate('+cx+' '+cy+') scale('+(cf*ck)+' '+ck+')');tx(p['crow-head'],'translate(39 -103) rotate('+cAngle+')');
 tx(p['wing-near'],'rotate('+(cair*(-54+flap*79))+' -7 -91)');tx(p['wing-far'],'rotate('+(-14-flap*43)+' -13 -80)');attr(p['wing-far'],'opacity',cair*.9);tx(p['crow-legs'],'rotate('+(cair*30)+' 0 -35)');tx(p.tail,'rotate('+(cair*flap*8)+' -53 -64)');attr(p['crow-eye'],'opacity',blink?0:1);attr(p.eyelid,'opacity',blink?1:0);tx(p['lower-beak'],'rotate('+(opening*26)+' 49 13)');attr(p['carried-stone'],'opacity',0);
 const snow=clamp(season-1),autumn=clamp(1-Math.abs(season-1)),spring=clamp(1-season);
 attr(p['spring-canopy'],'opacity',spring);attr(p['autumn-canopy'],'opacity',autumn);attr(p['winter-sky'],'opacity',snow);attr(p['snow-ground'],'opacity',snow);attr(p['snow-branches'],'opacity',snow);attr(p['snow-roof'],'opacity',snow);attr(p['grass-bed'],'opacity',1-snow);attr(p['sun'],'opacity',1-snow*.8);attr(p['food-grains'],'opacity',grains);
 attr(p['falling-leaves'],'opacity',autumn*wind);for(let i=0;i<18;i++){const u=still?.5:(z*(.13+i%3*.018)+i*.127)%1;tx(p['fall-'+i],'translate('+(375+(i*41)%520+(still?0:34*Math.sin(u*6+i)))+' '+(245+u*410)+') rotate('+(i*39+u*170)+')');}
 attr(p.snowflakes,'opacity',snow*.85);for(let i=0;i<48;i++){const u=still?.5:(z*(.12+i%4*.014)+i*.083)%1;attr(p['flake-'+i],'cx',(i*127+29+(still?0:25*Math.sin(u*4+i)))%1280);attr(p['flake-'+i],'cy',u*720);}
 tx(p['cloud-motion'],'translate('+(still?0:8*Math.sin(z*.16))+' 0)');tx(p['river-glints'],'translate('+(still?0:4*Math.sin(z*.6))+' 0)');
 shots.sort((a,b)=>a.at-b.at);const cam=still?{index:0,preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:editorial(t,shots);const key=JSON.stringify(cam);if(key!==this.key){this.camera.cue(cam);this.key=key;}
 this.last={scene:s.id,time:t,x,y,crowX:cx,crowY:cy,swallowAir:air,crowAir:cair,season,swallowVisible:sv,shotIndex:cam.index,cameraWidth:cam.width,cinema:true,animalLibrary:true,camera:{...cam,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',cameraZoom:(1280/this.camera.current[2]).toFixed(2),shot:String(cam.index)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
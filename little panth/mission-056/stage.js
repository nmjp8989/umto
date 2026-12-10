(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {carry:word(a,'ਚੁੱਕਿਆ',.16),rain:word(a,'ਵਰਖਾ',.26),share:word(a,'ਭੋਜਨ',.78),return:word(a,'ਬਾਹਰ',.9)};}
function eventsFor(s){return [];}
const shot=(at,preset,x,y,width,motion,seconds=1500)=>({at,preset,x,y,width,motion,seconds});
// Deterministic editorial camera: each shot has an arrival time, a
// movement duration and an intentional hold. Seeking to the same time
// produces the same frame, including in the MP4 exporter.
function editorial(t,shots){let i=0;while(i+1<shots.length&&t>=shots[i+1].at)i++;const curr=shots[i],prev=shots[Math.max(0,i-1)],u=i===0?1:ease(phase(t,curr.at,curr.at+curr.seconds));return {index:i,preset:curr.preset,focus:{x:mix(prev.x,curr.x,u),y:mix(prev.y,curr.y,u)},width:mix(prev.width,curr.width,u),motion:curr.motion,parallax:true,cut:true};}
// Separate the late orchard from the weather: fruit stays gone after the rain.
function seasonalLayers(svg,p){
 const make=(id,html,before)=>{
  const g=document.createElementNS(svg.namespaceURI,'g');
  g.id=id; g.setAttribute('aria-hidden','true'); g.setAttribute('opacity','0');
  g.innerHTML=html; svg.insertBefore(g,before); return g;
 };
 const tree='<path d="M-46 8Q-22-5-13-5L-8-73Q-29-93-58-105L-83-152L-72-145L-55-118L-31-109L-33-143L-19-119L-8-105L-1-168L10-190L7-142L10-116L40-136L62-174L62-153L49-126L34-107L71-118L100-145L92-120L62-102L21-82L18-7Q32-3 55 8Z" fill="#785e48"/><path d="M3-1L4-76L16-97M-8-85L-43-109M15-117L47-135" fill="none" stroke="#a38560" stroke-width="3" stroke-linecap="round"/><path d="M-85-149Q-73-171-51-151Q-61-136-74-141Z M54-165Q73-186 99-169Q87-150 70-151Z M-35-143Q-48-159-25-174Q-9-151-24-139Z" fill="#c4864c"/>';
 const trees=make('late-orchard',[[87,455,.9],[354,451,1.33],[720,442,1.37],[1035,454,1.58],[1240,467,.92]].map(([x,y,k],i)=>'<g transform="translate('+x+' '+y+') scale('+(i%2?-k:k)+' '+k+')">'+tree+'</g>').join(''),svg.querySelector('[fill="url(#af-ground)"]'));
 trees.setAttribute('data-camera-depth','-.11');
 const leaf='<path d="M-17 1Q-3-13 17-3Q4 12-17 1Z" fill="currentColor"/><path d="M-17 1L16-3M-5 0L1 4M3-1L8-6" fill="none" stroke="#74533d" stroke-width=".9"/>';
 const litter=make('late-leaves',Array.from({length:45},(_,i)=>'<g transform="translate('+((i*137+31)%1280)+' '+(462+(i*53)%250)+') rotate('+((i*47)%180)+') scale('+(0.42+(i%7)*0.12)+')" color="'+['#c27e49','#b15934','#bd944d','#a66a3f','#d9a85e'][i%5]+'">'+leaf+'</g>').join('')+'<g id="wind-leaves">'+Array.from({length:7},(_,i)=>'<g color="'+['#d9a85e','#b15934','#bd944d'][i%3]+'">'+leaf+'</g>').join('')+'</g>',p.shelter);
 const wet=make('late-puddles','<g fill="#728887" opacity=".7"><ellipse cx="662" cy="565" rx="111" ry="12"/><ellipse cx="980" cy="630" rx="148" ry="18"/><ellipse cx="1106" cy="503" rx="75" ry="8"/></g><g fill="none" stroke="#cad5ca" stroke-width="2" opacity=".76"><path d="M605 565q55-10 111-1M681 570l53-3M886 630q70-9 147-2M953 636l96-4M1055 502l59-2"/></g>',litter);
 return {trees,litter,wet,wind:litter.querySelector('#wind-leaves'),gradient:[...svg.querySelectorAll('#af-sky stop,#af-ground stop,#af-earth stop')],hills:[...svg.querySelectorAll('[data-camera-depth="-.19"]>path')],shelter:p.shelter};
}
const earlyPalette=['#94c7d8','#eae9bb','#b9cb83','#7ea45e','#e0c799','#b19a6b','#98b88a','#83aa78'];
const stormPalette=['#8499a0','#c7c5aa','#bcaa77','#927957','#c9ac85','#a38669','#abb097','#99967c'];
const clearPalette=['#a2baa9','#eedbb0','#cdb078','#a98c59','#d8b991','#ae8e66','#c3b18b','#b3a279'];
function paintSeason(layer,isLate,isRain,still,z,rain){
 const colors=isLate?(isRain?stormPalette:clearPalette):earlyPalette;
 layer.gradient.forEach((stop,i)=>attr(stop,'stop-color',colors[i]));
 layer.hills.forEach((hill,i)=>attr(hill,'fill',colors[6+i]));
 attr(layer.trees,'opacity',isLate?1:0);attr(layer.litter,'opacity',isLate?1:0);
 attr(layer.wet,'opacity',isLate?.45+rain*.45:0);
 attr(layer.wind,'opacity',isRain&&!still?rain*.85:0);
 if(isRain&&!still)[...layer.wind.children].forEach((leaf,i)=>{
  const x=(i*193+z*(142+i*9))%1540-130,y=210+i*44+24*Math.sin(z*1.7+i);
  tx(leaf,'translate('+x+' '+y+') rotate('+(z*54+i*38)+')');
 });
}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.seasons=seasonalLayers(svg,this.p);this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoAnimalRigs.ant||!window.UmtoHousefly||!this.p.ant||!this.p.housefly)throw Error('Missing shared insect rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 const A=a.start,B=b.start,at=(l,f)=>mix(l.start,l.end,f);
 const late=['rain','help','moral'].includes(s.id);
 let x=380,y=608,k=.83,af=1,am='idle',load=0,fx=860,fy=608,fk=.74,ff=-1,fm='idle',air=0,rain=0,share=0,gx=388,gy=620,gk=1,carried=undefined,grains=late?0:1,shots=[];
 const arc=(u,h)=>h*Math.sin(Math.PI*u),travel=(start,end)=>ease(phase(t,start,end)),walk=(u)=>u>0&&u<1;
 switch(s.id){
 case 'garden':{
 const u=travel(A,A+3300);x=mix(602,380,u);af=-1;am=walk(u)?'walk':'idle';load=1;
 const v=phase(t,B+300,B+4300),g=ease(v);fx=mix(1430,860,g);fy=mix(300,608,g)-arc(v,170);ff=-1;air=1-ease(phase(t,B+3750,B+4300));fm=air>.01?'fly':'idle';
 shots=[shot(0,'establishing',640,360,1280,'static',0),shot(A+550,'follow',570,500,1000,'tracking',1800),shot(A+3100,'medium',400,525,650,'zoom',1500),shot(B+350,'follow',1015,340,940,'pan',1400),shot(B+2200,'medium',870,435,760,'tracking',1600),shot(at(b,.8),'two-shot',590,485,1040,'zoom',1400)];break;}
 case 'boast':{
 load=1-ease(phase(t,A+300,A+950));const u=travel(A,A+1800);fx=mix(860,740,u);fm=walk(u)?'walk':speaking('fly')?'talk':'idle';am=speaking('ant')?'talk':'idle';
 shots=[shot(0,'two-shot',590,505,910,'static',0),shot(A+400,'medium',750,550,610,'pan',1400),shot(at(a,.56),'medium-close',740,551,530,'zoom',1300),shot(B-300,'two-shot',548,510,900,'zoom',1100),shot(B+750,'medium-close',392,542,540,'pan',1500),shot(at(b,.72),'medium',510,525,750,'zoom',1500)];break;}
 case 'work':{
 let u=travel(A+300,A+3600);x=mix(380,202,u);af=-1;load=1-ease(phase(t,A+3400,A+3900));am=walk(u)?'walk':'idle';const v=travel(A+4100,a.end+200);if(v>0){x=mix(202,510,v);af=1;am=walk(v)?'walk':'idle';}
 const start=B+250,end=b.end-200,q=phase(t,start,end);fx=740+arc(q,323);fy=608-arc(q,218);ff=q<.5?1:-1;air=ease(phase(t,start,start+450))*(1-ease(phase(t,end-550,end)));fm=air>.01?'fly':'idle';
 shots=[shot(0,'two-shot',540,495,1050,'static',0),shot(A+600,'follow',290,523,760,'tracking',1500),shot(A+2800,'detail',200,550,510,'zoom',1300),shot(A+4600,'follow',500,520,840,'tracking',1700),shot(B+800,'follow',970,360,920,'pan',1600),shot(at(b,.76),'wide',640,360,1280,'zoom',1600)];break;}
 case 'rain':{
 rain=.18+.82*travel(A,c.rain+950);af=-1;
 const v=travel(A+250,A+4000);x=mix(510,202,v);am=walk(v)?'walk':'idle';
 const u=phase(t,A+1550,A+5600);fx=mix(740,434,ease(u));fy=608-arc(u,155);air=ease(phase(t,A+1550,A+1950))*(1-ease(phase(t,A+5100,A+5600)));fm=air>.01?'fly':speaking('fly')?'talk':'idle';ff=-1;
 shots=[shot(0,'wide',640,360,1280,'static',0),shot(A+1100,'medium',815,430,940,'pan',1600),shot(A+2800,'follow',520,445,960,'tracking',1600),shot(A+5500,'medium',365,500,750,'zoom',1400),shot(B+450,'medium-close',400,545,530,'pan',1500),shot(at(b,.7),'two-shot',320,500,850,'zoom',1500)];break;}
 case 'help':{
 rain=1-.7*travel(A,A+4000);const u=travel(A+500,A+2600);x=mix(202,266,u);af=1;am=walk(u)?'walk':speaking('ant')?'talk':'idle';ff=-1;const v=travel(A+90,A+1950);fx=mix(434,524,v);fm=walk(v)?'walk':'idle';
 const release=travel(c.return-200,c.return+580);load=1-release;carried=release===0?1:0;share=release>0?1:0;
 gx=mix(x+86*k,392,release);gy=mix(y-48*k,620,Math.min(1,release*1.45));gk=mix(1.4*k,1,release);
 shots=[shot(0,'medium',325,500,820,'static',0),shot(A+650,'follow',260,545,650,'tracking',1400),shot(at(a,.56),'two-shot',390,520,850,'zoom',1300),shot(c.return+300,'detail',395,558,580,'zoom',1300),shot(B+800,'medium-close',300,543,570,'pan',1500),shot(at(b,.69),'two-shot',420,500,950,'zoom',1600)];break;}
 case 'moral':{
 rain=.3*(1-travel(A,A+2200));const u=travel(A+700,a.end+300);x=mix(266,548,u);af=1;am=walk(u)?'walk':'idle';const v=phase(t,A+700,a.end+300);fx=mix(524,840,ease(v));fy=608-arc(v,95);ff=1;air=ease(phase(t,A+700,A+1100))*(1-ease(phase(t,a.end-250,a.end+300)));fm=air>.01?'fly':'idle';const collect=travel(B+600,B+1100);load=collect;carried=collect===1?1:0;share=collect<1?1:0;
 gx=mix(617,x+86*k,collect);gy=mix(622,y-48*k,collect);gk=mix(1,1.4*k,collect);
 shots=[shot(0,'two-shot',420,500,950,'static',0),shot(A+550,'follow',470,510,960,'tracking',1600),shot(at(a,.55),'medium',650,510,750,'pan',1500),shot(B+600,'detail',628,558,540,'zoom',1500),shot(at(b,.57),'establishing',640,360,1280,'zoom',2000)];break;}
 }
 window.UmtoAnimalRigs.ant(p,p.ant,am,still?0:am==='walk'?Math.abs(x)*19:t);
 attr(p['carried-grain'],'opacity',0);attr(p['ant-carry-arm'],'opacity',Math.max(load,speaking('ant')?.55:0));if(load>.01)attr(p['ant-carry-arm'],'d','M25 -54 Q49 -40 61 -32 Q76 -40 83 -40');
 tx(p.ant,'translate(0 0)');tx(p['ant-world'],'translate('+x+' '+y+') scale('+(af*k)+' '+k+')');attr(p['ant-load'],'opacity',carried??load);
 window.UmtoHousefly.pose(p,fm,still?0:fm==='walk'?Math.abs(fx)*18:t,{still,air,opening:speaking('fly')?(still?.26:.16+.72*Math.max(0,Math.sin(z*13))):undefined});tx(p.housefly,'translate(0 0)');tx(p['fly-world'],'translate('+fx+' '+fy+') scale('+(ff*fk)+' '+fk+')');
 attr(p['ant-shadow'],'cx',x);attr(p['ant-shadow'],'cy',y+3);attr(p['fly-shadow'],'cx',fx);attr(p['fly-shadow'],'opacity',1-air);attr(p['shared-grain'],'opacity',share);tx(p['shared-grain'],'translate('+gx+' '+gy+') scale('+gk+')');attr(p['grain-pile'],'opacity',grains);tx(p['grain-pile'],'translate(-180 28)');
 p.pear.style.display=late?'none':'';p['garden-back'].style.display=late?'none':'';
 paintSeason(this.seasons,late,s.id==='rain',still,z,rain);
 attr(p['rain-shade'],'opacity',rain);attr(p.rain,'opacity',rain*.72);for(let i=0;i<52;i++){const u=still?(i*.173)%1:(z*(.62+i%4*.08)+i*.137)%1;const dx=(i*139+47)%1280,dy=u*720;tx(p['drop-'+i],'translate('+dx+' '+dy+')');attr(p['drop-'+i],'opacity',dx<460&&dx>40&&dy>365?.1:.85);}
 attr(p.sunshine,'opacity',1-rain*.94);
 shots.sort((a,b)=>a.at-b.at);const cam=still?{index:0,preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:editorial(t,shots);const key=JSON.stringify(cam);if(key!==this.key){this.camera.cue(cam);this.key=key;}
 this.last={scene:s.id,time:t,x,y,flyX:fx,flyY:fy,antMode:am,flyMode:fm,air,rain,load,share,shotIndex:cam.index,cameraWidth:cam.width,layout:s.layout,animalLibrary:true,camera:{...cam,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',shot:String(cam.index),cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
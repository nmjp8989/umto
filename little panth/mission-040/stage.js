(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrive:word(a,'ਪਹੁੰਚਿਆ',.8),rub:word(b,'ਰਗੜਨੇ',.4),watch:word(a,'ਵੇਖ',.45),turn:word(b,'ਭੈਣੇ',.06),resume:word(b,'ਮੁੜ',.25),finish:word(b,'ਮੁਕਾਇਆ',.3),depart:word(b,'ਤੁਰ',.8)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);switch(s.id){case 'morning':return [{ms:a.start+650,sound:'step'},{ms:a.start+1400,sound:'step'},{ms:c.rub,sound:'twig'},{ms:c.rub+900,sound:'twig'}];case 'curious':return [{ms:a.start+700,sound:'step'},{ms:a.start+1400,sound:'step'}];case 'explain':return [{ms:c.resume+700,sound:'twig'},{ms:c.resume+1700,sound:'twig'}];case 'moral':return [{ms:a.start+650,sound:'step'},{ms:a.start+1350,sound:'step'}];default:return [];}}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.boar||!this.p.fox||!window.UmtoBoar||!window.UmtoAnimalRigs.fox)throw Error('Missing canonical animal rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=710,y=598,k=1.4,face=1,mode='idle',root=0,rub=0,fx=292,fy=604,fk=.85,ff=1,fm='idle',fv=1,focus={x:640,y:360},width=1280,preset='wide',motion='static',marks=1,turn=0;
 switch(s.id){
 case 'morning':{fv=0;const f=ease(phase(t,a.start,c.arrive+250));x=mix(280,710,f);mode=f>0&&f<1?'walk':'idle';rub=ease(phase(t,c.rub-400,c.rub+500));marks=rub;const zoom=ease(phase(t,b.start,c.rub+700));focus={x:mix(640,830,zoom),y:mix(360,505,zoom)};width=mix(1280,640,zoom);preset='close-up';motion='zoom';break;}
 case 'curious':{rub=1;const f=ease(phase(t,a.start,c.watch+600));fx=mix(100,292,f);fm=f>0&&f<1?'walk':speaking('fox')?'talk':'idle';const pause=ease(phase(t,b.start,b.start+500));rub=1-pause;focus={x:mix(780,545,f),y:460};width=mix(870,1080,f);preset='two-shot';motion='pan';break;}
 case 'look':{fx=292;const f=ease(phase(t,a.end-500,b.start+200));face=f>.5?-1:1;turn=Math.sin(Math.PI*f);x=mix(710,720,f);mode=speaking('boar')?'talk':'idle';const look=ease(phase(t,a.start,a.start+700))*(1-ease(phase(t,a.end-1000,a.end)));ff=look>.5?-1:1;focus={x:mix(410,540,f),y:mix(435,459,f)};width=mix(850,1060,f);preset='medium';motion='pan';break;}
 case 'explain':{face=-1;x=720;mode=speaking('boar')?'talk':'idle';const f=ease(phase(t,c.resume-300,c.resume+700));face=f>.5?1:-1;turn=Math.sin(Math.PI*f);x=mix(720,710,f);rub=ease(phase(t,c.resume+500,c.resume+1300));focus={x:mix(540,830,f),y:mix(459,505,f)};width=mix(1060,570,f);preset='close-up';motion='zoom';break;}
 case 'understand':{rub=1-ease(phase(t,c.finish-300,c.finish+500));fm=speaking('fox')?'talk':'idle';const f=ease(phase(t,c.finish+550,c.finish+1250));face=f>.5?-1:1;turn=Math.sin(Math.PI*f);const leave=ease(phase(t,c.depart,c.depart+850));x=mix(710,670,leave);mode=leave>0&&leave<1?'walk':'idle';ff=leave>.01?-1:1;fx=mix(292,255,leave);fm=leave>0&&leave<1?'walk':fm;focus={x:mix(540,640,f),y:460};width=mix(1080,1130,f);preset='two-shot';motion='pan';break;}
 case 'moral':{face=-1;ff=-1;const f=ease(phase(t,a.start,a.end+1600));x=mix(670,238,f);fx=mix(255,-120,ease(phase(t,a.start,a.end-400)));mode=f>0&&f<1?'walk':'idle';fm=fx>-115?'walk':'idle';fv=1-ease(phase(t,a.end-1200,a.end+200));const out=ease(phase(t,a.start,a.end));focus={x:640,y:mix(420,360,out)};width=mix(1130,1280,out);preset='establishing';motion='zoom';break;}
 }
 // Use the original boar pose for the tusk action. Calculate the actual tusk
 // world coordinate and pin it to the tree's left edge while rubbing.
 const oscillation=still?0:Math.sin(z*8);
 root=rub*(.17+.09*oscillation);
 if(rub>.001){mode='root';face=1;}
 const lift=window.UmtoBoar.pose(p,still?'idle':mode,still?0:mode==='walk'?x*8:t,{still,rooting:root});
 tx(p.boar,'translate(0 '+(-lift)+')');
 if(rub>.001){
  const angle=root*40*Math.PI/180,localX=65+root*11-10+85*Math.cos(angle)-23*Math.sin(angle);
  x=mix(x,902-k*localX,rub);
 }
 // Keep a conservative muzzle-to-muzzle clearance while both animals face each other.
 const boarMuzzle=x-172*k*(1-.22*turn),foxReach=151*fk;
 if(face===-1&&ff===1&&fv>.01)fx=Math.min(fx,boarMuzzle-foxReach-55);
 const dialogueGap=face===-1&&ff===1&&fv>.01?boarMuzzle-(fx+foxReach):null;
 tx(p['boar-world'],'translate('+x+' '+y+') scale('+(face*k*(1-.22*turn))+' '+k+')');attr(p['boar-shadow'],'cx',x);
 window.UmtoAnimalRigs.fox(p,p.fox,still?'idle':fm,still?0:fm==='walk'?Math.abs(fx)*9:t);
 tx(p['fox-world'],'translate('+fx+' '+fy+') scale('+(ff*fk)+' '+fk+')');attr(p['fox-world'],'opacity',fv);attr(p['fox-shadow'],'cx',fx);attr(p['fox-shadow'],'opacity',fv);
 tx(p['tree-crown'],'rotate('+(still?0:Math.sin(z*.7)*.35)+' 960 230)');
 attr(p['bark-scrapes'],'opacity',marks*.85);
 const dust=rub*(still?0:Math.max(0,oscillation));attr(p['bark-dust'],'opacity',dust*.85);for(let j=0;j<6;j++){const f=(z*1.7+j*.17)%1;tx(p['chip-'+j],'translate('+(900-(12+j*4)*f)+' '+(480+j*5+f*55)+') rotate('+(j*45+f*120)+') scale('+(1-f*.6)+')');}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,foxX:fx,boarMode:mode,foxMode:fm,rub,dialogueGap,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',boarMode:mode,foxMode:fm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),tx=(n,s)=>n.setAttribute('transform',s),attr=(n,a,v)=>n.setAttribute(a,String(v));
const span=(scene,index)=>scene.lines[index];
const wordAt=(line,word,fallback)=>{const i=line.reading?.words?.findIndex(w=>w.replace(/\p{P}/gu,'')===word)??-1;return i<0?mix(line.start,line.end,fallback):line.start+(line.reading.timings?.[i]?.[0]??line.duration*i/line.reading.words.length);};
function cues(s){const a=span(s,0),b=span(s,1);return {
  smell:wordAt(a,'ਖ਼ੁਸ਼ਬੂ',.8),paw:wordAt(a,'ਪੰਜਾ',.72),sting:wordAt(a,'ਡੰਗ',.78),
  strike:wordAt(b,'ਪੰਜਾ',.22),emerge:wordAt(b,'ਬਾਹਰ',.65),river:wordAt(b,'ਪਾਣੀ',.25),returning:wordAt(b,'ਮੁੜ',.83)
};}
function eventsFor(scene){const a=span(scene,0),b=span(scene,1),c=cues(scene);
switch(scene.id){
case 'forest':return [0.15,.4,.65,.9].map(f=>({ms:mix(a.start,b.end,f),sound:'step'}));
case 'honey':return [{ms:a.start+500,sound:'step'}];
case 'warning':return [{ms:a.start+400,sound:'buzz'},{ms:c.sting,sound:'spring'}];
case 'anger':return [{ms:c.strike,sound:'twig'},{ms:c.emerge,sound:'buzz'}];
case 'escape':return [0.12,.32,.52,.72].map(f=>({ms:mix(a.start,a.end,f),sound:'step'})).concat([{ms:c.river,sound:'plop'},{ms:a.start+300,sound:'buzz'}]);
default:return [];}}
// Time-directed framing using the existing Umto DeliveryCamera.
// Sample eased camera positions by scene time so review, seek and export agree.
function directedCamera(s,t,x,y){
 const a=span(s,0),b=span(s,1),c=cues(s);
 const q=(at,cx,cy,width,preset,motion='zoom')=>({at,cx,cy,width,preset,motion});
 let keys;
 switch(s.id){
 case 'forest':keys=[q(0,640,360,1280,'establishing','static'),q(a.start+1200,640,360,1280,'establishing'),q(c.smell,480,435,900,'medium','pan'),q(b.start+1200,565,420,790,'medium','pan'),q(s.duration,615,425,720,'medium')];break;
 case 'honey':keys=[q(0,615,425,720,'medium'),q(a.start+850,615,425,720,'medium'),q(c.paw-500,661,420,520,'close-up'),q(b.start,670,425,485,'close-up'),q(s.duration,654,425,530,'close-up')];break;
 case 'warning':keys=[q(0,654,425,530,'close-up'),q(a.start+1100,686,429,445,'close-up'),q(c.sting-450,688,443,360,'extreme-close-up'),q(c.sting+650,630,450,660,'medium'),q(b.start+1100,582,450,590,'medium-close','pan'),q(s.duration,582,445,550,'medium-close')];break;
 case 'anger':keys=[q(0,582,445,550,'medium-close'),q(a.end,610,435,505,'close-up'),q(c.strike-350,661,430,470,'close-up'),q(c.strike+550,655,425,640,'medium'),q(c.emerge+1000,655,425,820,'medium'),q(s.duration,680,435,1000,'two-shot')];break;
 case 'escape':{const wide=ease(phase(t,c.river-900,c.river+1100));return {preset:wide>.5?'wide':'follow',motion:wide>.95?'static':'tracking',focus:{x:mix(x+30,920,wide),y:mix(y-115,495,wide)},width:mix(890,1280,wide)};}
 case 'lesson':keys=[q(0,920,495,1280,'wide'),q(a.start+2100,1105,485,690,'medium-close'),q(b.start-250,1080,485,630,'medium-close'),q(b.end-600,640,360,1280,'establishing'),q(s.duration,640,360,1280,'establishing')];break;
 default:return {preset:'wide',motion:'static',focus:{x:640,y:360},width:1280};
 }
 keys.sort((u,v)=>u.at-v.at);
 const next=keys.findIndex(k=>k.at>t);
 if(next===0||next<0){const k=keys[next===0?0:keys.length-1];return {preset:k.preset,motion:'static',focus:{x:k.cx,y:k.cy},width:k.width};}
 const from=keys[next-1],to=keys[next],f=ease(phase(t,from.at,to.at));
 return {preset:f<.5?from.preset:to.preset,motion:to.motion,focus:{x:mix(from.cx,to.cx,f),y:mix(from.cy,to.cy,f)},width:mix(from.width,to.width,f)};
}
class Stage{
constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!this.p.bear||!this.p['bee-library-art'])throw Error('Umto animal library was not hydrated');
if(!window.UmtoWoodlandRig||!window.UmtoSmallFlyersRig)throw Error('Umto animal motion library missing');}
select(scene){this.scene=scene;this.key='';}
draw(t,speech,word){
const s=this.scene,p=this.p,a=span(s,0),b=span(s,1),c=cues(s),z=t/1000,still=this.reduced.matches;
let x=200,y=590,sc=1.34,facing=1,walk=0,reach=0,head=0,bee=0,swarm=0,returning=0,swim=0,hive=0,mode='idle',distance=0;
let focus={x:640,y:360},width=1280,preset='establishing';
switch(s.id){
case 'forest':{const end=Math.max(a.end,b.end-900);walk=phase(t,a.start,end);x=mix(135,500,ease(walk));distance=x-135;head=-3-7*ease(phase(t,c.smell,c.smell+600));bee=.2;break;}
case 'honey':walk=phase(t,a.start,a.start+1800);x=mix(500,558,ease(walk));distance=x-500;reach=ease(phase(t,c.paw-650,c.paw+500));head=-16;bee=.3;focus={x:595,y:425};width=960;preset='medium';break;
case 'warning':{const recoil=ease(phase(t,c.sting,c.sting+1100));x=mix(558,502,recoil);distance=558-x;walk=phase(t,c.sting,c.sting+1100);reach=(1-ease(phase(t,c.sting,c.sting+500)))+.55*ease(phase(t,b.start,b.start+500))*(1-ease(phase(t,b.end-1000,b.end)));bee=ease(phase(t,a.start,a.start+900));head=mix(-16,17,recoil);focus={x:605,y:425};width=880;preset='medium';break;}
case 'anger':{walk=phase(t,b.start,b.start+500);x=mix(502,558,ease(walk));distance=x-502;head=-12;reach=.65*ease(phase(t,a.start,a.end))+.35*ease(phase(t,c.strike-400,c.strike));reach*=1-ease(phase(t,c.strike+120,c.strike+850));hive=t>=c.strike?Math.sin((t-c.strike)/100)*12*Math.exp(-(t-c.strike)/880):0;swarm=ease(phase(t,c.emerge-350,c.emerge+1600));bee=1;focus={x:600,y:410};width=1000;preset='medium';break;}
case 'escape':{const arrival=Math.max(a.end,c.river+550);walk=phase(t,a.start,arrival);x=mix(558,1027,ease(walk));distance=x-558;swarm=1;head=7;swim=ease(phase(t,c.river-350,c.river+950));y=590+swim*98;returning=ease(phase(t,Math.max(c.river+1000,c.returning-1000),b.end));head=mix(7,-4,swim);mode='run';break;}
case 'lesson':walk=phase(t,a.start,a.start+1800);x=mix(1027,1135,ease(walk));distance=x-1027;swim=1-ease(walk);y=590+swim*98;facing=walk>=1?-1:1;head=3;bee=.3;break;
}
const moving=walk>0&&walk<1;const talking=speech?.speaker==='bear'&&t>=speech.start&&t<speech.end;
mode=still?'idle':moving?(mode==='run'?'run':'walk'):talking?'talk':'idle';
// Use the central Umto woodland rig, sampled by distance during travel.
// The story only adds world placement, a hive-reaching forepaw and head acting.
const rigTime=still?0:moving?distance/(sc*(mode==='run'?90:40))*1000:t;
window.UmtoWoodlandRig.apply('bear',p,p.bear,mode,rigTime);
const pose=window.UmtoWoodlandRig.pose('bear',mode,rigTime);
tx(p.bear,'translate('+x+' '+y+') scale('+(facing*sc)+' '+sc+')');
tx(p['bear-head'],'translate(0 '+pose.bob+') rotate('+(pose.nod+head)+' 45 -90)');
tx(p['bear-front-near'],'rotate('+(-Math.min(1,reach)*126)+' 49 -75)');
attr(p['bear-shadow'],'cx',x);attr(p['bear-shadow'],'opacity',.2*(1-swim));
tx(p.hive,'rotate('+(still?0:hive)+' 0 -52)');
// Keep the river visible continuously. Only the foreground water occludes the submerged legs.
const waterY=590+8*Math.sin(z*1.8), wet=ease(phase(swim,.02,.34));
attr(p['swim-water'],'opacity',wet);
attr(p['water-occlusion'],'d','M866 '+waterY+'Q924 '+(waterY-4)+' 980 '+waterY+'T1090 '+waterY+'T1280 '+waterY+'V720H866Z');
tx(p['pond-current'],'translate('+(still?0:4*Math.sin(z*.65))+' '+(still?0:1.5*Math.cos(z*.8))+')');
for(const [n,id] of ['ripple1','ripple2'].entries()){const wave=((z*.7+n*.52)%1);attr(p[id],'cx',x);attr(p[id],'cy',waterY+4+n*11);attr(p[id],'rx',46+wave*56+n*18);attr(p[id],'ry',8+wave*9+n*4);attr(p[id],'opacity',wet*(1-wave*.72));}
tx(p['wake-glints'],'translate('+x+' '+(waterY-2)+')');
const splash=s.id==='escape'?phase(t,c.river-350,c.river+1000):1;
for(let n=0;n<8;n++){const node=p['splash-'+n],f=clamp(splash-(n%3)*.06),arc=4*f*(1-f);attr(node,'cx',x+(n-3.5)*15*f);attr(node,'cy',waterY-arc*(25+(n*19)%50));attr(node,'opacity',still?0:arc*wet);}

window.UmtoSmallFlyersRig.apply('bee',p,p['bee-library-art'],still?'idle':'fly',still?0:t);
// One hydrated, animated honeybee from the library is instanced twelve times.
// Each instance follows its own flight path; no duplicate rig IDs or artwork.
for(let i=0;i<12;i++){
 const n=p['bee-flight-'+i];let visible=i===0?bee>0||swarm>0:swarm>i/13;
 let bx=722,by=417,face=1;
 if(s.id==='warning'){const approach=ease(phase(t,a.start,c.sting));const leave=ease(phase(t,c.sting+180,c.sting+1300));bx=mix(mix(722,716,approach),750,leave);by=mix(mix(417,456,approach),400,leave);}
 else if(s.id==='anger'){bx=mix(722,x+125,swarm*.75);by=mix(417,y-130,swarm);}
 else if(s.id==='escape'){bx=mix(x-78,722,returning);by=mix(470-swim*25,417,returning);face=returning>.1?1:-1;}
 const rad=swarm>0?Math.min(85,12+i*6):18,theta=still?i*2.399:z*(2.7+i*.08)+i*2.399;
 const ox=Math.cos(theta)*rad,oy=Math.sin(theta*1.13)*rad*.62,size=.145+(i%3)*.013;
 const alpha=visible?(i===0?Math.max(bee,swarm):Math.min(1,swarm*1.7))*(s.id==='escape'?1-returning*.85:1):0;
 attr(n,'opacity',alpha);tx(n,'translate('+(bx+ox)+' '+(by+oy)+') scale('+(size*face)+' '+size+') translate(0 45)');
}
const framing=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static'}:directedCamera(s,t,x,y);
const shot={...framing,cut:true},key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
this.svg.dataset.cameraZoom=(1280/this.camera.current[2]).toFixed(2);
this.last={scene:s.id,time:t,x,y,swim,swarm,reach,mode,animalLibrary:true,camera:{...framing,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,bearX:String(x),bearY:String(y),swarm:String(swarm),animalRig:'umto-library',bearMode:mode});
}
state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {walk:word(a,'ਤੁਰਨ',.35),retry:word(a,'ਫਿਰ',.79),together:word(a,'ਤੁਰਨ',.45)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='beach'||s.id==='moral')return [500,1250,2000,2750].map(ms=>({ms:a.start+ms,sound:'step'}));if(s.id==='try')return [{ms:c.walk,sound:'step'},{ms:c.retry,sound:'step'}];return [];}
function scopeActor(root,label){
 const p={crab:root};
 for(const n of root.querySelectorAll('[id]')){const original=n.id;p[original]=n;n.id=label+'-'+original;}
 return p;
}
class Stage{
 constructor(svg){this.svg=svg;this.mother=scopeActor(svg.querySelector('#crab-mother'),'mother');this.child=scopeActor(svg.querySelector('#crab-child'),'child');this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoCrab)throw Error('Missing shared crab rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=460,y=593,k=1.05,cx=850,cy=601,ck=.65,mm='idle',cm='idle',md=1,cd=1,attempt=0,walked=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'beach':{const f=ease(phase(t,a.start,a.end+600));x=mix(230,460,f);cx=mix(620,850,f);mm=cm=f>0&&f<1?'walk':'idle';walked=f;const q=ease(phase(t,b.start,b.end));focus={x:mix(640,656,q),y:mix(360,478,q)};width=mix(1280,1040,q);preset='two-shot';motion='zoom';break;}
 case 'advice':{mm=speaking('mother-crab')?'talk':'idle';const f=ease(phase(t,a.start,a.start+650));focus={x:mix(656,587,f),y:478};width=mix(1040,940,f);preset='two-shot';motion='pan';break;}
 case 'question':{cm=speaking('child-crab')?'talk':'idle';mm=speaking('mother-crab')?'talk':'idle';const f=ease(phase(t,b.start-250,b.start+1000));focus={x:mix(775,565,f),y:mix(500,475,f)};width=mix(720,940,f);preset='medium';motion='pan';break;}
 case 'try':{
 const f=ease(phase(t,c.walk-450,c.walk+1600)),g=ease(phase(t,c.retry-200,c.retry+1650));
 // The attempted forward motion becomes a sideways gait. Feet stay on
 // the same sand plane instead of translating through a rotated sprite.
 x=460-132*f+85*g; y=593+8*f-3*g;
 attempt=f+g; const moving1=f>0&&f<1,moving2=g>0&&g<1;mm=moving1||moving2?'walk':'idle';md=moving1?-1:1;
 const q=ease(phase(t,a.start,c.walk+1000));focus={x:mix(640,590,q),y:478};width=mix(1040,1120,q);preset='follow';motion='tracking';break;}
 case 'understand':{const f=ease(phase(t,a.start-100,a.start+1400));x=mix(413,460,f);y=mix(598,593,f);mm=f<1?'walk':speaking('mother-crab')?'talk':'idle';cm=speaking('child-crab')?'talk':'idle';const q=ease(phase(t,b.start-200,b.start+900));focus={x:mix(600,688,q),y:478};width=1050;preset='two-shot';motion='pan';break;}
 case 'moral':{const f=ease(phase(t,a.start,a.end+850));x=mix(460,785,f);cx=mix(850,1175,f);mm=cm=f>0&&f<1?'walk':'idle';walked=f;const q=ease(phase(t,a.start,a.end));focus={x:mix(645,640,q),y:mix(478,360,q)};width=mix(1100,1280,q);preset='establishing';motion='zoom';break;}
 }
 const talkMother=speaking('mother-crab'),talkChild=speaking('child-crab');
 const opening=(on,offset)=>on?(still?.28:.17+.72*Math.pow(Math.max(0,Math.sin(z*13+offset)),.8)):undefined;
 window.UmtoCrab.pose(this.mother,still?'idle':mm,still?0:mm==='walk'?Math.abs(x)*16:t,{still,direction:md,opening:opening(talkMother,0)});
 window.UmtoCrab.pose(this.child,still?'idle':cm,still?0:cm==='walk'?Math.abs(cx)*19:t+360,{still,direction:cd,opening:opening(talkChild,1.4)});
 tx(p['mother-world'],'translate('+x+' '+y+') scale('+k+')');tx(p['child-world'],'translate('+cx+' '+cy+') scale('+ck+')');attr(p['mother-shadow'],'cx',x);attr(p['mother-shadow'],'cy',y+5);attr(p['child-shadow'],'cx',cx);attr(p['child-shadow'],'cy',cy+4);
 tx(p['sea-glints'],'translate('+(still?0:3*Math.sin(z*.7))+' 0)');tx(p['shore-foam'],'translate(0 '+(still?0:2.5*Math.sin(z*.8))+')');
 for(let j=0;j<18;j++){const n=p['footprint-'+j],baby=j>=9,i=j%9,sx=s.id==='moral'?(baby?850:460):(baby?620:230),distance=s.id==='moral'?325:230,f=(i+.25)/9,px=sx+f*distance,py=baby?604:596;tx(n,'translate('+px+' '+py+') scale('+(baby?.65:1)+')');attr(n,'opacity',(s.id==='beach'||s.id==='moral')&&walked>f?.55:0);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,childX:cx,childY:cy,motherMode:mm,childMode:cm,attempt,dialogueGap:cx-x-165*(k+ck),animalLibrary:true,instances:2,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',motherMode:mm,childMode:cm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
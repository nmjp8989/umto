(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {hop:word(b,'ਖੰਭ',.35),see:word(a,'ਕੁੱਤੇ',.35),run:word(b,'ਭੱਜ',.25),down:word(a,'ਉਤਰਿਆ',.5)};}
function eventsFor(s){return s.id==='dog'?[{ms:cues(s).see,sound:'bark'}]:[];}
class Stage{
 constructor(svg){this.svg=svg;
 // The canonical rooster uses the same ID for its comb paint and comb
 // articulation. Rename only the local paint server to avoid ambiguity.
 const paint=svg.querySelector('defs > [id="rooster-comb"]');if(paint){paint.id='fr-rooster-comb-paint';for(const n of svg.querySelectorAll('[fill="url(#rooster-comb)"]'))n.setAttribute('fill','url(#fr-rooster-comb-paint)');}
 this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoAnimalRigs.fox||!window.UmtoRooster||!window.UmtoDogMouth||!this.p.fox||!this.p.rooster||!this.p.dog)throw Error('Missing shared orchard animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=460,y=608,k=.91,fm='idle',ff=1,fv=1,head=-13,rx=896,ry=363,rk=.78,rf=-1,rm='idle',peck=0,crow=0,dx=-180,dy=544,dk=.49,dv=0,dwalk=0,eaten=18,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'orchard':{const u=phase(t,c.hop-100,c.hop+1400),f=ease(u);rx=mix(700,896,f);ry=mix(604,363,f)-(still?0:57*Math.sin(Math.PI*u));rf=u<.5?1:-1;rm=u>0&&u<1?'flap':u>=1?'idle':'peck';peck=u===0?undefined:0;eaten=Math.min(18,Math.floor(Math.max(0,t-a.start)/570));const g=ease(phase(t,b.end-1800,b.end));x=mix(-250,460,g);fm=g>0&&g<1?'walk':'idle';fv=g>0?1:0;focus={x:mix(740,670,g),y:mix(448,390,f)};width=mix(990,1180,f);preset='follow';motion='tracking';break;}
 case 'promise':{fm=speaking('fox')?'talk':'idle';head=-19;focus={x:665,y:409};width=1050;preset='two-shot';motion='static';break;}
 case 'question':{rm=speaking('rooster')?'talk':'idle';const f=ease(phase(t,b.start-250,b.start+900));focus={x:mix(675,891,f),y:mix(409,297,f)};width=mix(1080,510,f);preset='medium-close';motion='zoom';break;}
 case 'dog':{const f=ease(phase(t,c.see-800,a.end+400));dx=mix(-180,178,f);dv=1;dwalk=f>0&&f<1?1:0;rm=speaking('rooster')?'talk':'idle';head=mix(-19,4,ease(phase(t,b.start,b.start+600)));const q=ease(phase(t,a.end-650,b.start+900));focus={x:mix(470,645,q),y:mix(450,393,q)};width=mix(1020,1280,q);preset='wide';motion='pan';break;}
 case 'retreat':{dx=178;dv=1;fm=speaking('fox')?'talk':'idle';head=4;const start=Math.max(a.end,c.run-150),f=ease(phase(t,start,c.run+2200));x=mix(460,1510,f);fm=f>0&&f<1?'run':fm;head=mix(4,0,f);const g=ease(phase(t,start,start+1250));focus={x:mix(650,820,g),y:mix(400,455,g)};width=mix(1170,1280,g);preset='follow';motion='tracking';break;}
 case 'moral':{x=1510;fv=0;const f=ease(phase(t,a.start,a.end+1500));dx=mix(178,650,f);dv=1;dwalk=f>0&&f<1?1:0;const u=phase(t,c.down-550,c.down+1100),g=ease(u);rx=mix(896,700,g);ry=mix(363,604,g)-(still?0:49*Math.sin(Math.PI*u));rf=u<.95?-1:1;rm=u>0&&u<1?'flap':u>=1?'peck':'idle';peck=u>=1?undefined:0;eaten=Math.min(18,6+Math.floor(Math.max(0,t-c.down-1100)/520));focus={x:mix(675,640,g),y:mix(390,360,g)};width=mix(1100,1280,g);preset='establishing';motion='zoom';break;}
 }
 const ft=still?0:fm==='run'?Math.abs(x)*8:fm==='walk'?Math.abs(x)*10:t;
 window.UmtoAnimalRigs.fox(p,p.fox,still?(fm==='talk'?'talk':'idle'):fm,ft);if(head)tx(p['fox-head'],'translate(42 -124) rotate('+head+')');tx(p['fox-world'],'translate('+x+' '+y+') scale('+(ff*k)+' '+k+')');attr(p['fox-world'],'opacity',fv);attr(p['fox-shadow'],'cx',x);attr(p['fox-shadow'],'opacity',fv);
 window.UmtoRooster.pose(p,still?'idle':rm,still?0:t,{still,peck,crow,opening:speaking('rooster')?(still?.25:.16+.7*Math.max(0,Math.sin(z*13))):undefined});tx(p.rooster,'translate(0 0)');tx(p['rooster-world'],'translate('+rx+' '+ry+') scale('+(rf*rk)+' '+rk+')');attr(p['rooster-shadow'],'cx',rx);attr(p['rooster-shadow'],'opacity',clamp((ry-510)/94));
 // Reuse the shared dog's four articulated leg groups and mouth rig,
 // following the existing Mission 017 gait, scaled for distant perspective.
 const stride=still?0:22*dwalk*Math.sin(dx/16),bounce=Math.abs(stride)*.12*dk;
 tx(p['dog-world'],'translate('+dx+' '+(dy-bounce)+') scale('+dk+')');attr(p['dog-world'],'opacity',dv);attr(p['dog-shadow'],'opacity',dv);attr(p['dog-shadow'],'cx',dx);attr(p['dog-shadow'],'cy',dy+3);tx(p['dog-head'],'translate(42 -108) rotate(0)');tx(p['dog-tail'],'rotate('+(still?0:6*Math.sin(z*5))+' -82 -80)');tx(p['dog-front-far'],'rotate('+stride+' 29 -80)');tx(p['dog-front-near'],'rotate('+(-stride)+' 56 -82)');tx(p['dog-rear-far'],'rotate('+(-stride*.8)+' -55 -72)');tx(p['dog-rear-near'],'rotate('+(stride*.85)+' -70 -78)');attr(p['dog-sit'],'opacity',0);attr(p['dog-bread'],'opacity',0);window.UmtoDogMouth.apply(p,0,'bark');
 for(let i=0;i<18;i++)attr(p['seed-'+i],'opacity',i<eaten?0:1);
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,roosterX:rx,roosterY:ry,roosterMode:rm,foxMode:fm,dogX:dx,dogVisible:dv,perched:Math.abs(ry-363)<1,dialogueGap:Math.hypot(rx-x,ry-y),animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',foxMode:fm,roosterMode:rm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
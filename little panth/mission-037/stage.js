(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),tx=(n,s)=>n.setAttribute('transform',s),attr=(n,a,v)=>n.setAttribute(a,String(v));
const word=(l,w,f)=>{const i=l.reading.words.findIndex(x=>x.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];};
function cues(s){const [a,b]=s.lines;return {drink:word(b,'ਪੀਤਾ',.18),see:word(b,'ਅਕਸ',.72),antlers:word(a,'ਸਿੰਗ',.45),legs:word(a,'ਲੱਤਾਂ',.3),lion:word(b,'ਸ਼ੇਰ',.45),run:word(a,'ਦੌੜਿਆ',.16),caught:word(b,'ਫਸ',.89),free:word(a,'ਕੱਢ',.82),jump:word(b,'ਛਾਲ',.31)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);switch(s.id){case 'pond':return [{ms:a.start+900,sound:'step'},{ms:a.start+1800,sound:'step'},{ms:c.drink,sound:'sip'}];case 'legs':return [{ms:c.lion,sound:'twig'}];case 'chase':return Array.from({length:7},(_,i)=>({ms:mix(a.start,a.end,i/7),sound:'step'})).concat({ms:c.caught,sound:'twig'});case 'snag':return [{ms:c.free,sound:'twig'},{ms:c.jump,sound:'spring'},{ms:c.jump+900,sound:'step'}];default:return [];}}
class Stage {
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.stag||!this.p.lion||!window.UmtoStag||!window.UmtoLion)throw Error('Missing canonical stag/lion rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 let x=490,y=585,scale=.82,face=1,mode='idle',lt=0,lx=130,lionMode='idle',lion=0,pool=1,forest=0,clearing=0,drink=0,snag=0,branch=0,focus={x:640,y:360},width=1280,preset='wide',motion='static',gait=t;
 const talk=speech?.speaker==='stag'&&t>=speech.start&&t<speech.end;
 switch(s.id){
 case 'pond':{const f=ease(phase(t,a.start,a.end-650));x=mix(120,490,f);mode=f>0&&f<1?'walk':'idle';gait=(x-120)*15;drink=ease(phase(t,c.drink-650,c.drink+600))*(1-ease(phase(t,c.see-500,c.see+500)));if(drink>.05)mode='graze';width=mix(1280,820,ease(phase(t,a.start+500,a.end)));focus={x:mix(640,500,f),y:mix(360,440,f)};preset='medium';motion='pan';break;}
 case 'admire':{mode=talk?'talk':'idle';const f=ease(phase(t,c.antlers-900,c.antlers+1100));width=mix(820,640,f);focus={x:566,y:mix(440,400,f)};preset='medium-close';motion='zoom';break;}
 case 'legs':{mode=talk?'talk':'alert';const down=ease(phase(t,a.start,c.legs+800)),up=ease(phase(t,a.end,b.start+800));const f=down*(1-up);width=mix(650,560,f);focus={x:mix(555,495,f),y:mix(413,555,f)};lion=ease(phase(t,c.lion-450,c.lion+1100));lx=mix(130,215,lion);lionMode=lion>0&&lion<1?'walk':'idle';if(lion>.05){width=mix(width,1050,lion);focus={x:mix(focus.x,410,lion),y:450};}preset='medium';motion='pan';break;}
 case 'chase':{pool=0;forest=1;lion=1;const f=ease(phase(t,a.start,c.caught));x=mix(490,790,f);lx=mix(215,470,ease(phase(t,a.start,c.caught)));mode=f<1?'run':'alert';lionMode='run';gait=(x-490)*5;lt=(lx-215)*7;snag=ease(phase(t,c.caught-120,c.caught+400));branch=snag*Math.sin(z*23)*2;focus={x:mix(455,735,f),y:425};width=mix(1120,850,f);preset='follow';motion='tracking';break;}
 case 'snag':{pool=0;forest=1;lion=1;const pull=ease(phase(t,c.free-1100,c.free+250)),leap=ease(phase(t,c.jump-200,c.jump+1600));x=mix(790,752,pull)+leap*365;mode=leap>0&&leap<1?'leap':leap>=1?'idle':'alert';gait=leap*1900;lx=mix(470,660,ease(phase(t,a.start,c.free+800)));lionMode=t<c.free+800?'run':'idle';lt=(lx-470)*7;snag=1-pull;branch=snag*Math.sin(z*18)*6;focus={x:mix(865,950,leap),y:mix(375,440,leap)};width=mix(510,1120,leap);preset=leap>.6?'wide':'close-up';motion='zoom';break;}
 case 'lesson':{pool=0;clearing=1;x=1117-170*ease(phase(t,a.start,a.start+1900));face=-1;mode=t<a.start+1900?'walk':talk?'talk':'idle';const out=ease(phase(t,b.start,b.end-300));width=mix(690,1280,out);focus={x:mix(965,640,out),y:mix(430,360,out)};preset=out>.7?'establishing':'medium-close';motion='zoom';break;}
 }
 // Existing rigs own leg geometry, face acting, tail, and leap. Placement is external.
 const pose=window.UmtoStag.pose(p,still?'idle':mode,still?0:gait,{still});
 tx(p.stag,'translate(0 '+(-pose.air)+') rotate('+pose.pitch+' 0 -83)');
 const transform='translate('+x+' '+y+') scale('+(face*scale)+' '+scale+')';tx(p['stag-world'],transform);
 attr(p['stag-shadow'],'cx',x);attr(p['stag-shadow'],'opacity',.23*(1-clamp(pose.air/70)));attr(p['stag-shadow'],'rx',105-pose.air*.3);
 window.UmtoLion.apply(p,p.lion,still?'idle':lionMode,still?0:lt);tx(p['lion-world'],'translate('+lx+' 565) scale(-.77 .77)');attr(p['lion-world'],'opacity',lion);attr(p['lion-shadow'],'cx',lx);attr(p['lion-shadow'],'opacity',lion*.22);
 attr(p['pool-setting'],'opacity',pool);attr(p['path-setting'],'opacity',forest);attr(p['clearing-setting'],'opacity',clearing);attr(p['thicket-front'],'opacity',forest);tx(p['snag-branch'],'rotate('+branch+' 1000 365)');
 tx(p['pool-reflection'],'translate('+x+' '+(y+7)+') scale('+(face*scale)+' '+(-scale*.46)+')');attr(p['pool-reflection'],'opacity',pool*.39);tx(p['pool-current'],'translate('+(still?0:3*Math.sin(z*.7))+' 0)');
 attr(p['drink-ripples'],'opacity',drink);const px=x+112,py=594;for(let i=1;i<=2;i++){const n=p['drink-ripple'+i],f=(z*.8+i*.42)%1;attr(n,'cx',px);attr(n,'cy',py+i*2);attr(n,'rx',12+i*9+f*24);attr(n,'ry',3+i*2+f*5);attr(n,'opacity',drink*(1-f*.8));}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,lionX:lx,lion,mode,snag,drink,animalLibrary:true,camera:{preset:shot.preset,motion:shot.motion,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',stagMode:mode,lionMode,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
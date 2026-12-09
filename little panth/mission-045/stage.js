(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {visit:word(b,'ਬਲਦ',.3),puff:word(a,'ਫੁਲਾ',.56),puff2:word(b,'ਸਾਹ',.25),release:word(b,'ਛੱਡ',.67),jump:word(a,'ਛਾਲ',.2)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='pond')return [{ms:a.start+800,sound:'spring'},{ms:b.start+650,sound:'step'}];if(s.id==='puff')return [{ms:c.puff,sound:'spring'},{ms:c.puff2,sound:'spring'}];if(s.id==='strength')return [{ms:c.jump,sound:'spring'},{ms:c.jump+800,sound:'splash'}];return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.frog||!this.p.bull||!window.UmtoFrogRig||!window.UmtoBull)throw Error('Missing original Umto frog and bovine rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=455,y=615,k=.87,fm='idle',puff=0,ox=916,oy=605,os=.98,of=-1,om='idle',water=0,focus={x:640,y:360},width=1280,preset='wide',motion='static',hopT=0;
 switch(s.id){
 case 'pond':{const f=ease(phase(t,a.start,a.start+3200));x=mix(385,455,f);fm=f>0&&f<1?'hop':'idle';hopT=t-a.start;const g=ease(phase(t,b.start,c.visit+1600));ox=mix(1395,916,g);om=g>0&&g<1?'walk':'graze';focus={x:mix(640,710,g),y:mix(360,445,g)};width=mix(1280,1150,g);preset='two-shot';motion='pan';break;}
 case 'compare':{fm=speaking('frog')?'talk':'idle';om='ruminate';const f=ease(phase(t,b.start-350,b.start+900));focus={x:mix(710,455,f),y:mix(440,560,f)};width=mix(1130,385,f);preset=f>.6?'close-up':'two-shot';motion='zoom';break;}
 case 'puff':{const f=ease(phase(t,c.puff-700,c.puff+950)),g=ease(phase(t,c.puff2-450,c.puff2+1100));puff=.46*f+.54*g;const strain=still?0:.018*Math.sin(z*11)*g; puff=clamp(puff+strain);const reveal=ease(phase(t,b.end-1400,b.end+100));focus={x:mix(455,682,reveal),y:mix(556,460,reveal)};width=mix(385,1090,reveal);preset=reveal>.55?'two-shot':'close-up';motion='zoom';break;}
 case 'advice':{puff=1-ease(phase(t,c.release-650,c.release+850));om=speaking('ox')?'ruminate':'idle';const f=ease(phase(t,b.start-350,b.start+850));focus={x:mix(710,455,f),y:mix(460,550,f)};width=mix(1130,450,f);preset=f>.65?'close-up':'two-shot';motion='pan';break;}
 case 'strength':{const u=phase(t,c.jump-100,c.jump+1050),f=ease(u);x=mix(455,210,f);y=mix(615,610,f)-(still?0:94*Math.sin(Math.PI*u));fm=u>0&&u<1?'hop':speaking('frog')?'talk':'idle';hopT=u*1160;water=ease(phase(t,c.jump+800,c.jump+1250));focus={x:mix(455,235,f),y:mix(550,553,f)};width=mix(560,470,f);preset='follow';motion='tracking';break;}
 case 'moral':{x=210;y=610;water=1;const f=ease(phase(t,a.start,a.end+1300));of=1;ox=mix(916,1450,f);om=f>0&&f<1?'walk':'idle';const out=ease(phase(t,a.start,a.end));focus={x:mix(480,640,out),y:mix(490,360,out)};width=mix(1060,1280,out);preset='establishing';motion='zoom';break;}
 }
 const ft=still?0:fm==='hop'?Math.max(0,hopT):t;
 window.UmtoFrogRig.apply(p,p.frog,still?(fm==='talk'?'talk':'idle'):fm,ft);
 // Inflate around the planted foot origin instead of moving the frog below
 // the grass. Body remains attached to arms and legs as a single library rig.
 tx(p.frog,'translate(0 0)');
 const sx=k*(1+.68*puff),sy=k*(1+.30*puff);
 tx(p['frog-world'],'translate('+x+' '+y+') scale('+sx+' '+sy+')');
 attr(p['frog-shadow'],'cx',x);attr(p['frog-shadow'],'cy',615);attr(p['frog-shadow'],'rx',44*(1+.5*puff));attr(p['frog-shadow'],'opacity',s.id==='strength'||s.id==='moral'?1-water:1);
 window.UmtoBull.pose(p,still?'idle':om,still?0:om==='walk'?Math.abs(ox)*9:t,{still,opening:speaking('ox')?(still?.25:.18+.58*Math.max(0,Math.sin(z*14))):undefined});
 tx(p.bull,'translate(0 0)');tx(p['ox-world'],'translate('+ox+' '+oy+') scale('+(of*os)+' '+os+')');attr(p['ox-shadow'],'cx',ox);
 tx(p['water-glints'],'translate('+(still?0:2.2*Math.sin(z*.7))+' 0)');attr(p['pond-ripples'],'opacity',water*.68);
 for(let j=1;j<=2;j++){const q=(z*.45+j*.5)%1;attr(p['pond-wave-'+j],'rx',48+q*32);attr(p['pond-wave-'+j],'ry',10+q*9);attr(p['pond-wave-'+j],'opacity',1-q);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 const gap=ox-238*os-(x+87*sx);
 this.last={scene:s.id,time:t,x,y,oxX:ox,frogMode:fm,oxMode:om,puff,water,frogScale:sx,dialogueGap:gap,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',frogMode:fm,oxMode:om,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
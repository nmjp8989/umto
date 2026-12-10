(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrive:word(b,'ਭੱਜਦਾ',.3),hide:word(a,'ਘਰ',.4),fly:word(b,'ਉੱਡ',.35),roll:word(b,'ਰਿੜ੍ਹਨ',.45),help:word(a,'ਆਓ',.3),safe:word(a,'ਵਾਪਸ',.82)};}
function eventsFor(s){return s.id==='escape'?[{ms:cues(s).fly,sound:'wings'}]:[];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoEagleRig||!window.UmtoBeetle||!window.UmtoRabbit||!this.p.eagle||!this.p.beetle||!this.p.rabbit)throw Error('Missing shared hillside animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=505,y=607,k=.34,bf=1,bm='idle',air=0,ex=920,ey=605,ek=1.3,ef=-1,em='idle',rx=325,ry=602,rk=.79,rf=-1,rm='idle',rv=1,eggX=1040,eggY=301,eggAngle=0,wind=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'meadow':{
 const f=ease(phase(t,a.start,a.end));x=mix(450,505,f);bm=f>0&&f<1?'walk':'idle';
 const u=phase(t,c.arrive-1700,c.arrive+500),g=ease(u);rx=mix(750,325,g);rm=u>0&&u<1?'run':'idle';rv=u>0?1:0;
 const h=ease(phase(t,a.start,b.end));ex=mix(1130,920,h);ey=mix(235,310,h);ek=.68;ef=-1;em='glide';
 focus={x:mix(650,560,g),y:mix(360,466,g)};width=mix(1280,1160,g);preset='establishing';motion='zoom';break;}
 case 'plea':{
 const u=phase(t,0,1450),f=ease(u);ex=920;ey=mix(310,605,f)-45*Math.sin(Math.PI*u);ek=mix(.68,1.3,f);em=u<1?'fly':speaking('eagle')?'talk':'idle';bm=speaking('beetle')?'talk':'idle';
 const q=ease(phase(t,a.start,a.start+1400));focus={x:mix(630,694,q),y:mix(420,490,q)};width=mix(1200,940,q);preset='two-shot';motion='zoom';break;}
 case 'escape':{
 const u=phase(t,c.hide-800,c.hide+1800),f=ease(u);rx=mix(325,79,f);rm=u>0&&u<1?'run':'idle';rv=1-ease(phase(t,c.hide+1000,c.hide+1800));
 const h=phase(t,c.fly-300,c.fly+2300),g=ease(h);ex=mix(920,1170,g);ey=mix(605,240,g)-60*Math.sin(Math.PI*h);ek=mix(1.3,.76,g);ef=g>.02?1:-1;em=g>0?'fly':'idle';
 const start=Math.max(c.fly+350,b.start+950),end=Math.max(start+1000,b.end+200),v=phase(t,start,end),q=ease(v);x=mix(505,930,q);y=mix(607,346,q)-85*Math.sin(Math.PI*v);k=mix(.34,.42,q);air=ease(phase(t,start,start+350))*(1-ease(phase(t,end-400,end)));bm=air>.02?'fly':'idle';
 const cam=ease(phase(t,b.start-300,b.start+2200));focus={x:mix(460,855,cam),y:mix(486,355,cam)};width=mix(1050,1150,cam);preset='follow';motion='tracking';break;}
 case 'wind':{
 rv=0;x=930;y=346;k=.42;ex=1170;ey=240;ek=.76;ef=1;em='glide';wind=ease(phase(t,a.start+300,a.start+1300));
 const f=ease(phase(t,c.roll-200,c.roll+1850));eggX=mix(1040,1081,f);eggY=mix(301,326,f);eggAngle=f*128;bm='idle';
 const q=ease(phase(t,b.start-300,b.start+900));focus={x:mix(1030,1040,q),y:mix(305,315,q)};width=mix(650,455,q);preset='close-up';motion='zoom';break;}
 case 'help':{
 rv=0;x=930;y=346;k=.42;bm=speaking('beetle')?'talk':'idle';wind=1-ease(phase(t,a.start,a.start+1000));
 const u=phase(t,c.help-200,c.help+1400),f=ease(u);ex=mix(1170,1110,f);ey=mix(240,342,f)-30*Math.sin(Math.PI*u);ek=mix(.76,1.06,f);ef=-1;em=u<1?'fly':speaking('eagle')?'talk':'idle';
 const g=ease(phase(t,Math.max(c.help+1400,c.safe-200),Math.max(c.help+1900,c.safe+1100)));eggX=mix(1081,1040,g);eggY=mix(326,301,g);eggAngle=128*(1-g); if(g>0&&g<1){ex=eggX+21;ey=eggY+14;em='idle';} else if(g>=1){ex=1110;ey=342;}
 const q=ease(phase(t,b.start-300,b.start+900));focus={x:mix(1050,1020,q),y:mix(306,303,q)};width=mix(500,570,q);preset='medium-close';motion='pan';break;}
 case 'moral':{
 ex=1110;ey=342;ek=1.06;ef=-1;const start=a.start+300,end=a.end+250,u=phase(t,start,end),f=ease(u);x=mix(930,505,f);y=mix(346,607,f)-65*Math.sin(Math.PI*u);k=mix(.42,.34,f);bf=-1;air=ease(phase(t,start,start+400))*(1-ease(phase(t,end-450,end)));bm=air>.02?'fly':'idle';
 const h=phase(t,b.start-600,b.start+1200),g=ease(h);rx=mix(79,325,g);rf=1;rv=ease(phase(t,b.start-600,b.start+250));rm=h>0&&h<1?'hop':'idle';
 const q=ease(phase(t,a.start,b.end));focus={x:mix(850,640,q),y:mix(330,360,q)};width=mix(1120,1280,q);preset='establishing';motion='zoom';break;}
 }
 const btime=still?0:bm==='walk'?Math.abs(x)*19:t;
 window.UmtoBeetle.pose(p,bm,btime,{still,air,opening:speaking('beetle')?(still?.28:.18+.68*Math.max(0,Math.sin(z*13))):undefined});tx(p.beetle,'translate(0 0)');tx(p['beetle-world'],'translate('+x+' '+y+') scale('+(bf*k)+' '+k+')');
 const rtime=still?0:rm==='run'||rm==='hop'?Math.abs(rx)*11:t;const hop=window.UmtoRabbit.pose(p,rm,rtime,{still});tx(p.rabbit,'translate(0 '+(-hop.air)+')');tx(p['rabbit-world'],'translate('+rx+' '+ry+') scale('+(rf*rk)+' '+rk+')');attr(p['rabbit-world'],'opacity',rv);
 window.UmtoEagleRig.apply(p,p.eagle,em,still?0:t);tx(p['eagle-world'],'translate('+ex+' '+ey+') scale('+(ef*ek)+' '+ek+')');
 tx(p['egg-moving'],'translate('+eggX+' '+eggY+') rotate('+eggAngle+') scale(.74)');attr(p['wind-lines'],'opacity',wind*(still?.6:.45+.35*Math.sin(z*5)**2));tx(p['wind-lines'],'translate('+(still?0:7*Math.sin(z*3))+ ' 0)');tx(p['loose-twig'],'translate(1070 332) rotate('+(still?0:wind*9*Math.sin(z*5))+')');tx(p['eb-clouds'],'translate('+(still?0:4*Math.sin(z*.23))+ ' 0)');
 for(const [id,cx,cy,v] of [['rabbit-shadow',rx,ry+4,rv],['beetle-shadow',x,y+3,air>.02?0:1],['eagle-shadow',ex,605,em==='idle'||em==='talk'?(ey>550?.55:0):.16]]){attr(p[id],'cx',cx);attr(p[id],'cy',cy);attr(p[id],'opacity',v);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,eagleX:ex,eagleY:ey,beetleMode:bm,eagleMode:em,rabbitMode:rm,rabbitVisible:rv,air,eggX,eggY,wind,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',beetleMode:bm,eagleMode:em,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
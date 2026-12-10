(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrive:word(b,'ਆਇਆ',.38),paw:word(a,'ਪੰਜਾ',.65),leave:word(b,'ਚਲਾ',.32),web:word(a,'ਜਾਲ',.73),free:word(b,'ਹਟਾ',.36)};}
function eventsFor(s){return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoGnat||!window.UmtoLion||!window.UmtoSpider||!this.p.gnat||!this.p.lion||!this.p.spider)throw Error('Missing shared grassland animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=646,y=446,k=.32,gf=1,gm='hover',air=1,lx=935,ly=583,lk=.83,lf=1,lm='idle',lv=1,paw=0,shake=0,sx=220,sy=280,sk=.35,sm='idle',sv=0,snare=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 const weave=still?0:Math.sin(z*3.8),drift=still?0:Math.cos(z*3.2);
 switch(s.id){
 case 'clearing':{const f=ease(phase(t,a.start,a.end+500));lx=mix(1510,935,f);lm=f>0&&f<1?'walk':'idle';const g=ease(phase(t,c.arrive-1400,c.arrive+400));x=mix(490,646,g)+weave*4;y=mix(390,446,g)+drift*3;gm='fly';const q=ease(phase(t,a.start,b.end));focus={x:mix(640,740,q),y:mix(360,445,q)};width=mix(1280,1100,q);preset='establishing';motion='zoom';break;}
 case 'challenge':{x+=weave*5;y+=drift*4;lm=speaking('lion')?'talk':'idle';const q=ease(phase(t,b.start-350,b.start+850));focus={x:mix(675,781,q),y:mix(420,460,q)};width=mix(560,770,q);preset='two-shot';motion='pan';break;}
 case 'buzzing':{const g=ease(phase(t,a.start+350,c.paw-500)),h=ease(phase(t,c.leave-300,c.leave+2600));x=646+(still?0:46*Math.sin(z*3.3)*g*(1-h));y=446+(still?0:28*Math.sin(z*4.7)*g*(1-h));gm='dart';
 const up=phase(t,c.paw-250,c.paw+380),down=phase(t,c.paw+580,c.paw+1500);paw=48*ease(up)*(1-ease(down));shake=still?0:7*Math.sin(z*10)*g*(1-h);
 lx=mix(935,1510,h);lf=h>.005?-1:1;lm=h>0&&h<1?'walk':'idle';lv=1;const q=ease(phase(t,c.leave-550,c.leave+1800));focus={x:mix(755,840,q),y:mix(455,440,q)};width=mix(780,1280,q);preset='follow';motion='tracking';break;}
 case 'web':{lx=1510;lv=0;const u=phase(t,a.start+350,c.web+600),f=ease(u);gf=-1;k=mix(.32,.38,f);x=mix(646,330,f);y=mix(446,315+63*k,f)-(still?0:58*Math.sin(Math.PI*u));snare=ease(phase(t,c.web+350,c.web+650));air=1-.76*snare;gm=snare>.01?'hover':'fly';const q=ease(phase(t,a.start,a.end));focus={x:mix(588,330,q),y:mix(418,315,q)};width=mix(920,450,q);preset='close-up';motion='tracking';break;}
 case 'rescue':{lx=1510;lv=0;k=.38;x=330;y=315+63*k;gf=-1;snare=1;air=.18;gm='hover';const u=phase(t,a.start-100,a.start+1500),f=ease(u);sx=mix(203,232,f);sy=mix(254,350,f);sv=ease(phase(t,a.start-100,a.start+400));sm=u>0&&u<1?'crawl':speaking('spider')?'talk':'idle';
 const release=ease(phase(t,c.free-250,c.free+800)),v=phase(t,c.free+850,c.free+2450),g=ease(v);snare=1-release;air=mix(.18,1,release)*(1-ease(phase(t,c.free+2050,c.free+2450)));x=mix(330,470,g);y=mix(315+63*k,570,g)-(still?0:50*Math.sin(Math.PI*v));gf=v>.02?1:-1;gm=v>0&&v<1?'fly':v>=1?'idle':'hover';const q=ease(phase(t,c.free+200,c.free+2400));focus={x:mix(327,418,q),y:mix(314,413,q)};width=mix(460,800,q);preset='follow';motion='tracking';break;}
 case 'moral':{sx=232;sy=350;sv=1;k=.38;x=470;y=570;air=0;gm='idle';const f=ease(phase(t,b.start+800,b.end+500));x=mix(470,680,f);y=mix(570,405,f)-(still?0:30*Math.sin(Math.PI*f));air=ease(phase(t,b.start+800,b.start+1350));gm=f>0?'fly':'idle';lx=mix(1040,1420,ease(phase(t,a.start,b.end)));ly=557;lk=.61;lf=-1;lm='walk';const q=ease(phase(t,a.start,b.end));focus={x:mix(470,640,q),y:mix(480,360,q)};width=mix(950,1280,q);preset='establishing';motion='zoom';break;}
 }
 // The lion uses its native articulated legs and an intentional forepaw
 // lift; it never makes contact with the gnat.
 const lt=still?0:lm==='walk'?Math.abs(lx)*10:t;
 window.UmtoLion.apply(p,p.lion,still&&lm==='walk'?'idle':lm,lt);
 if(paw>.001)window.UmtoLion.gait(p,'idle',lt,.35*Math.sin(lt/650),1,still?0:paw);
 if(shake)tx(p['lion-face'],'translate(-89 -143) rotate('+shake+' 0 22)');
 tx(p['lion-world'],'translate('+lx+' '+ly+') scale('+(lf*lk)+' '+lk+')');attr(p['lion-world'],'opacity',lv);attr(p['lion-shadow'],'opacity',lv);attr(p['lion-shadow'],'cx',lx);attr(p['lion-shadow'],'cy',ly+28*lk+3);attr(p['lion-shadow'],'rx',180*lk);
 // Hold the gnat's thorax at the web center during the catch. Only the
 // web and wing geometry flex; no detached or drifting body pieces.
 const tremor=snare*(still?0:1.4*Math.sin(z*13));window.UmtoGnat.pose(p,gm,still?0:t,{still,air,opening:speaking('gnat')?(still?.28:.18+.68*Math.max(0,Math.sin(z*13))):undefined});
 tx(p.gnat,'translate(0 0)');tx(p['gnat-world'],'translate('+(x+tremor)+' '+y+') scale('+(gf*k)+' '+k+')');
 window.UmtoSpider.pose(p,sm,still?0:sm==='crawl'?sy*15:t,{still,opening:speaking('spider')?(still?.28:.18+.68*Math.max(0,Math.sin(z*13))):undefined});tx(p.spider,'translate(0 0)');tx(p['spider-world'],'translate('+sx+' '+sy+') scale('+sk+')');attr(p['spider-world'],'opacity',sv);
 const flex=snare*(still?0:.012*Math.sin(z*11));tx(p['web-world'],'translate(330 315) scale('+(1+flex)+' '+(1-flex)+')');attr(p['web-snare'],'opacity',snare);tx(p['gl-clouds'],'translate('+(still?0:4*Math.sin(z*.22))+' 0)');
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,lionX:lx,lionY:ly,gnatMode:gm,lionMode:lm,spiderMode:sm,spiderVisible:sv,paw,snare,air,webContact:snare>.99?Math.hypot(x-330,y-63*k-315):0,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',gnatMode:gm,lionMode:lm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
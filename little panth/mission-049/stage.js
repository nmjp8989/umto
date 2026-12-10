(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {mud:word(a,'ਵਧਿਆ',.4),find:word(a,'ਰਸਤਾ',.7),follow:word(a,'ਤੁਰੀ',.5)};}
function eventsFor(s){return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoAnimalRigs.fox||!window.UmtoLeopard||!this.p.fox||!this.p.leopard)throw Error('Missing canonical fox or leopard rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=245,y=625,k=.88,ff=1,fm='idle',fxhead=0,lx=880,ly=625,lk=1.03,lf=-1,lm='idle',lhead=0,highlight=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'forest':{const f=ease(phase(t,a.start,a.end+1000));x=mix(-210,245,f);lx=mix(1500,880,f);fm=lm=f>0&&f<1?'walk':'idle';const q=ease(phase(t,a.end,b.end));focus={x:mix(640,568,q),y:mix(360,480,q)};width=mix(1280,1120,q);preset='establishing';motion='zoom';break;}
 case 'beauty':{lm=speaking('leopard')?'talk':'idle';fm=speaking('fox')?'talk':'idle';const f=ease(phase(t,b.start-300,b.start+800));focus={x:mix(875,565,f),y:mix(490,475,f)};width=mix(760,1110,f);preset=f>.5?'two-shot':'medium';motion='pan';lhead=-4*(1-f);break;}
 case 'mud':{
 // Leopard approaches from the dry right, stopping with front paws
 // just outside the muddy bank instead of walking through it.
 const f=ease(phase(t,a.start,c.mud+850));lx=mix(880,855,f);ly=mix(625,660,f);lm=f>0&&f<1?'walk':speaking('leopard')?'talk':'idle';lhead=mix(0,11,f);fxhead=6;
 const q=ease(phase(t,b.start-350,b.start+650));focus={x:mix(885,825,q),y:mix(565,516,q)};width=mix(790,1000,q);preset='medium';motion='tracking';break;}
 case 'path':{lx=855;ly=660;lhead=7;const f=ease(phase(t,a.start,c.find+650));x=mix(245,299,f);y=mix(625,545,f);k=mix(.88,.75,f);fm=f>0&&f<1?'walk':speaking('fox')?'talk':'idle';fxhead=7*(1-f);highlight=ease(phase(t,c.find-250,c.find+750))*.8;const q=ease(phase(t,b.start-300,b.start+850));focus={x:mix(360,571,q),y:mix(518,500,q)};width=mix(680,1110,q);preset=q>.5?'two-shot':'medium';motion='pan';break;}
 case 'follow':{
 const f=ease(phase(t,a.start,c.follow+1200)),g=ease(phase(t,c.follow-300,a.end+950));
 // Follow the left dry shore. Keep the fox in front and keep both
 // ground-plane anchors clear of the water and mud silhouettes.
 x=mix(299,210,f);y=mix(545,491,f);k=mix(.75,.70,f);ff=f>.02?-1:1;fm=f>0&&f<1?'walk':'idle';
 lx=mix(855,580,g);ly=mix(660,598,g);lk=mix(1.03,.92,g);lf=-1;lm=g>0&&g<1?'walk':speaking('leopard')?'talk':'idle';lhead=3;highlight=.55*(1-g);
 const q=ease(phase(t,a.start,a.end));focus={x:mix(617,434,q),y:mix(495,470,q)};width=mix(1130,920,q);preset='follow';motion='tracking';break;}
 case 'moral':{x=210;y=491;k=.70;ff=1;lx=580;ly=598;lk=.92;lf=-1;fxhead=6;lhead=2;const f=ease(phase(t,a.start,b.end));focus={x:mix(438,640,f),y:mix(460,360,f)};width=mix(940,1280,f);preset='establishing';motion='zoom';break;}
 }
 const ft=still?0:fm==='walk'?Math.abs(x)*11+Math.abs(y)*9:t;
 window.UmtoAnimalRigs.fox(p,p.fox,fm,ft);if(fxhead)tx(p['fox-head'],'translate(42 -124) rotate('+fxhead+')');tx(p['fox-world'],'translate('+x+' '+y+') scale('+(ff*k)+' '+k+')');
 window.UmtoLeopard.pose(p,lm,still?0:t,{still,cycle:lm==='walk'?(Math.abs(lx)+Math.abs(ly))*.013:undefined,opening:speaking('leopard')?(still?.28:.15+.72*Math.pow(Math.max(0,Math.sin(z*13)),.8)):undefined});if(lhead)tx(p['leopard-head'],'translate(87 -124) rotate('+lhead+' -10 8)');tx(p.leopard,'translate(0 0)');tx(p['leopard-world'],'translate('+lx+' '+ly+') scale('+(lf*lk)+' '+lk+')');
 attr(p['fox-shadow'],'cx',x);attr(p['fox-shadow'],'cy',y+4);attr(p['fox-shadow'],'rx',114*k);attr(p['leopard-shadow'],'cx',lx+18);attr(p['leopard-shadow'],'cy',ly+4);attr(p['leopard-shadow'],'rx',144*lk);attr(p['route-emphasis'],'opacity',highlight);
 tx(p['pond-glints'],'translate('+(still?0:3*Math.sin(z*.7))+' 0)');for(const [id,cx,cy,offset] of [['ripple-a',605,507,0],['ripple-b',938,519,1.3]]){const u=still?.5:(z*.2+offset)%1,scale=.65+.65*u;tx(p[id],'translate('+cx+' '+cy+') scale('+scale+') translate('+(-cx)+' '+(-cy)+')');attr(p[id],'opacity',.5*(1-u));}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,leopardX:lx,leopardY:ly,foxMode:fm,leopardMode:lm,routeHighlight:highlight,faceGap:Math.hypot(lx-x,ly-y)-150*k-195*lk,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',foxMode:fm,leopardMode:lm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
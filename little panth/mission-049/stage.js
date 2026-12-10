(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {mud:word(a,'ਵਧਿਆ',.4),find:word(a,'ਰਸਤਾ',.7),follow:word(a,'ਤੁਰੀ',.5)};}
function eventsFor(s){return [];}
// The root follows a ground route. Paws stay in world space for each stance;
// only swing paws advance, including during diagonal motion and camera moves.
const FOX=[['hind-near',-77,0,.02],['front-near',58,0,.53],['hind-far',-53,-4,.57],['front-far',34,-4,.24]];
const LEO=[['hind-near',-69,0,.12],['front-near',65,0,0],['hind-far',-49,-5,.60],['front-far',43,-5,.43]];
function trail(points){
 const marks=[0];for(let i=1;i<points.length;i++)marks.push(marks[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 const length=marks.at(-1);
 return {length,point(d){
  d=Math.max(0,Math.min(d,length));let i=1;while(i<marks.length-1&&marks[i]<d)i++;
  const u=(d-marks[i-1])/(marks[i]-marks[i-1]);return points[i-1].map((v,j)=>mix(v,points[i][j],u));
 }};
}
const routes={
 forestFox:trail([[-180,638],[245,625]]),forestLeo:trail([[1475,660],[929,644]]),
 mudLeo:trail([[929,644],[896,628],[857,609]]),pathFox:trail([[245,625],[274,591],[311,551]]),
 followFox:trail([[311,551],[243,522],[170,513]]),
 followLeo:trail([[857,609],[817,647],[697,674],[549,649],[489,624],[474,606]])
};
const invertEase=v=>{let a=0,b=1;for(let i=0;i<16;i++){const m=(a+b)/2;if(ease(m)<v)a=m;else b=m;}return (a+b)/2;};
function grounded(route,t,start,end,facing,scale,legs,stride){
 const length=route.length,d=length*ease(phase(t,start,end)),[x,y]=route.point(d),feet={},world={};
 for(const [id,rest,ground,offset] of legs){
  let from=0,to=0,landedAt=-1,lift=0,swing=false,contact;
  for(let step=offset*stride;step<length;step+=stride){
   const land=Math.min(step+.40*stride,length);
   to=step+stride>=length?length:Math.min(length,land+.24*stride);
   if(d<step)break;
   if(d<land){
    const u=clamp((d-step)/Math.max(.01,land-step));
    const a=route.point(from),b=route.point(to),v=ease(u);
    contact=[mix(a[0],b[0],v),mix(a[1],b[1],v)];lift=18*Math.sin(Math.PI*u)**1.5;swing=true;break;
   }
   from=to;landedAt=start+invertEase(land/length)*(end-start);
  }
  const [px,py]=contact??route.point(from);
  const wx=px+rest*facing*scale,wy=py+ground*scale;
  feet[id]={x:(wx-x)/(facing*scale),y:(wy-y-lift)/scale};
  world[id]={x:wx,y:wy-lift,lift,swing,landedAt};
 }
 return {x,y,d,feet,world,moving:t>start&&t<end,cycle:d/stride};
}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoAnimalRigs.fox||!window.UmtoLeopard||!this.p.fox||!this.p.leopard)throw Error('Missing canonical fox or leopard rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=245,y=625,k=.88,ff=1,fm='idle',fxhead=0,lx=929,ly=644,lk=1.03,lf=-1,lm='idle',lhead=0,highlight=0,focus={x:640,y:360},width=1280,preset='wide',motion='static',fg,lg;
 const fox=(route,start,end)=>{fg=grounded(routes[route],t,start,end,ff,k,FOX,57);x=fg.x;y=fg.y;fm=fg.moving?'walk':speaking('fox')?'talk':'idle';};
 const cat=(route,start,end)=>{lg=grounded(routes[route],t,start,end,lf,lk,LEO,60);lx=lg.x;ly=lg.y;lm=lg.moving?'walk':speaking('leopard')?'talk':'idle';};
 switch(s.id){
 case 'forest':{
  fox('forestFox',a.start,a.end+650);cat('forestLeo',a.start+200,a.end+600);
  const q=ease(phase(t,a.end,b.end));focus={x:mix(640,580,q),y:mix(360,478,q)};width=mix(1280,1150,q);preset='establishing';motion='zoom';break;
 }
 case 'beauty':{lm=speaking('leopard')?'talk':'idle';fm=speaking('fox')?'talk':'idle';const f=ease(phase(t,b.start-300,b.start+800));focus={x:mix(900,581,f),y:mix(482,475,f)};width=mix(780,1150,f);preset=f>.5?'two-shot':'medium';motion='pan';lhead=-4*(1-f);break;}
 case 'mud':{
  cat('mudLeo',a.start+220,Math.min(a.end-550,c.mud+1700));lhead=11*ease(phase(t,c.mud-250,c.mud+680));fxhead=6;
  // Low-angle framing makes the wet edge and paw contact readable, then lifts for dialogue.
  const q=ease(phase(t,b.start-270,b.start+1000)),r=ease(phase(t,a.start,c.mud+400));focus={x:mix(mix(800,839,r),857,q),y:mix(mix(495,536,r),509,q)};width=mix(mix(970,705,r),890,q);preset=q>.55?'medium':r>.45?'detail':'wide';motion='tracking';break;
 }
 case 'path':{
  lx=857;ly=609;lhead=7;
  fox('pathFox',a.start,c.find+800);fxhead=7*(1-ease(phase(t,a.start,c.find+650)));
  highlight=ease(phase(t,c.find-250,c.find+750))*.8;const q=ease(phase(t,b.start-300,b.start+850));focus={x:mix(360,558,q),y:mix(510,510,q)};width=mix(680,1190,q);preset=q>.5?'two-shot':'medium';motion='pan';break;
 }
 case 'follow':{
  ff=-1;fox('followFox',a.start,c.follow+1000);cat('followLeo',Math.max(a.start+450,c.follow-400),a.end+680);
  highlight=.55*(1-(lg.d/routes.followLeo.length));
  const q=ease(phase(t,a.start,a.end));focus={x:mix(603,433,q),y:mix(532,504,q)};width=mix(1190,950,q);preset='follow';motion='tracking';break;
 }
 case 'moral':{x=170;y=513;ff=1;lx=474;ly=606;lf=-1;fxhead=6;lhead=2;const f=ease(phase(t,a.start,b.end));focus={x:mix(420,640,f),y:mix(490,360,f)};width=mix(1000,1280,f);preset='establishing';motion='zoom';break;}
 }
 window.UmtoAnimalRigs.fox(p,p.fox,fm,t,{feet:fg?.feet,cycle:fg?.cycle,still});
 if(fxhead)tx(p['fox-head'],'translate(42 -124) rotate('+fxhead+')');
 tx(p['fox-world'],'translate('+x+' '+y+') scale('+(ff*k)+' '+k+')');
 window.UmtoLeopard.pose(p,lm,still?0:t,{still,feet:lg?.feet,cycle:lg?.cycle,opening:speaking('leopard')?(still?.28:.15+.72*Math.pow(Math.max(0,Math.sin(z*13)),.8)):undefined});
 if(lhead)tx(p['leopard-head'],'translate(87 -124) rotate('+lhead+' -10 8)');
 tx(p.leopard,'translate(0 0)');tx(p['leopard-world'],'translate('+lx+' '+ly+') scale('+(lf*lk)+' '+lk+')');
 const inside=(x,y)=>p['mud-water'].isPointInFill(new DOMPoint(x,y));
 const landing=Object.values(lg?.world??{}).filter(f=>!f.swing&&f.landedAt>=0&&inside(f.x,f.y)).sort((a,b)=>b.landedAt-a.landedAt)[0];
 const splash=landing?clamp((t-landing.landedAt)/590):1;
 if(splash<1){
  tx(p['mud-reaction'],'translate('+landing.x+' '+landing.y+')');attr(p['mud-reaction'],'opacity',1-splash);
  attr(p['mud-ring'],'rx',11+30*splash);attr(p['mud-ring'],'ry',3+7*splash);
  for(let i=0;i<4;i++){attr(p['mud-drop-'+i],'cx',(i-1.6)*10*splash);attr(p['mud-drop-'+i],'cy',(i-1.5)*3-4*(i+2)*Math.sin(Math.PI*splash));}
 }else attr(p['mud-reaction'],'opacity',0);
 attr(p['fox-shadow'],'cx',x);attr(p['fox-shadow'],'cy',y+4);attr(p['fox-shadow'],'rx',114*k);attr(p['leopard-shadow'],'cx',lx+18);attr(p['leopard-shadow'],'cy',ly+4);attr(p['leopard-shadow'],'rx',144*lk);attr(p['route-emphasis'],'opacity',highlight);
 tx(p['pond-glints'],'translate('+(still?0:3*Math.sin(z*.7))+' 0)');for(const [id,cx,cy,offset] of [['ripple-a',605,507,0],['ripple-b',938,519,1.3]]){const u=still?.5:(z*.2+offset)%1,scale=.65+.65*u;tx(p[id],'translate('+cx+' '+cy+') scale('+scale+') translate('+(-cx)+' '+(-cy)+')');attr(p[id],'opacity',.5*(1-u));}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,leopardX:lx,leopardY:ly,foxMode:fm,leopardMode:lm,routeHighlight:highlight,faceGap:Math.hypot(lx-x,ly-y)-150*k-195*lk,animalLibrary:true,foxPaws:fg?.world??{},leopardPaws:lg?.world??{},mudSplash:splash<1,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',foxMode:fm,leopardMode:lm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
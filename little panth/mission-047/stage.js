(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {down:word(a,'ਉਤਰ',.15),grip:word(a,'ਫੜ',.57),depart:word(a,'ਉੱਡ',.45),land:word(b,'ਬੈਠ',.35),flap:word(b,'ਹਿਲਾਏ',.65),free:word(b,'ਖੁੱਲ੍ਹ',.5),leave:word(b,'ਉੱਡ',.88),twig:word(a,'ਟਾਹਣੀਆਂ',.6)};}
function eventsFor(s){const c=cues(s);if(s.id==='eagle')return [{ms:c.grip,sound:'wings'}];if(s.id==='attempt')return [{ms:c.land,sound:'wings'}];return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoEagleRig||!window.UmtoJackdaw||!window.UmtoLamb||!this.p.eagle||!this.p.jackdaw||!this.p.lamb)throw Error('Missing shared bird or lamb rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let ex=207,ey=234,ek=.92,ef=1,em='idle',cargo=0,branch=1,jx=179,jy=345,jk=.64,jf=1,jm='perch',air=0,gripped=0,twig=0,lx=790,ly=605,lk=1.14,lf=1,lm='graze',focus={x:640,y:360},width=1280,preset='wide',motion='static';
 const backX=lx-19,backY=ly-96*lk;
 switch(s.id){
 case 'hills':{const u=ease(phase(t,a.start,b.end+300));ex=mix(1110,330,u);ey=mix(235,267,u);ek=.65;ef=-1;em='glide';focus={x:mix(660,550,u),y:mix(360,340,u)};width=1280;preset='establishing';motion='pan';break;}
 case 'eagle':{
 const swoop=ease(phase(t,c.down-800,c.grip)),lift=ease(phase(t,c.grip+250,a.end+300));
 ex=mix(mix(330,934,swoop),207,lift);ey=mix(mix(267,617,swoop),234,lift)-(still?0:115*Math.sin(Math.PI*lift));ek=mix(.65,.92,swoop);ef=lift>.02?-1:1;em=lift>=.998?'idle':'fly';cargo=t>=c.grip?1:0;branch=1-cargo; if(lift>.97)cargo=1-ease(phase(t,a.end-50,a.end+400));
 jm=speaking('jackdaw')?'talk':'perch';
 const f=ease(phase(t,b.start-450,b.start+850));focus={x:mix(clamp(ex/1280)*1280,210,f),y:mix(mix(360,525,swoop*(1-lift)),312,f)};width=mix(1100,510,f);preset=f>.5?'medium-close':'follow';motion='tracking';break;}
 case 'attempt':{branch=0;const takeoff=c.land-2700,u=phase(t,takeoff,c.land+150),f=ease(u);jx=mix(179,backX,f);jy=mix(345,backY,f)-(still?0:115*Math.sin(Math.PI*u));jk=mix(.64,.52,f);air= u>0&&u<1?ease(phase(t,takeoff,takeoff+350))*(1-ease(phase(t,c.land-300,c.land+150))):0;const pull=ease(phase(t,c.flap-250,c.flap+500));air=Math.max(air,pull*.75);gripped=ease(phase(t,c.land,c.land+250));jm=air>.04?'fly':'perch';lm='idle';focus={x:mix(450,780,f),y:mix(380,505,f)};width=mix(1200,710,f);preset='follow';motion='tracking';break;}
 case 'stuck':{branch=0; jx=backX;jy=backY;jk=.52;gripped=1;air=still?.45:.55+.23*Math.sin(z*5);jm='fly';lm='idle';const f=ease(phase(t,b.start,b.start+800));focus={x:780,y:mix(480,454,f)};width=mix(560,420,f);preset='close-up';motion='zoom';break;}
 case 'free':{branch=0; lm=speaking('lamb')?'talk':'idle';jk=.52;const release=ease(phase(t,c.free-600,c.free+500)),u=phase(t,c.leave-300,c.leave+1300),f=ease(u);gripped=1-release;jx=mix(backX,490,f);jy=mix(backY,535,f)-(still?0:83*Math.sin(Math.PI*u));jf=u>.02?-1:1;air= u>0&&u<1?ease(phase(t,c.leave-300,c.leave+40))*(1-ease(phase(t,c.leave+950,c.leave+1300))):.55*(1-release);jm=air>.04?'fly':'perch';focus={x:mix(790,600,f),y:490};width=mix(710,910,f);preset='two-shot';motion='tracking';break;}
 case 'moral':{branch=0;const f=ease(phase(t,c.twig-500,a.end+800));jx=mix(490,176,f);jy=mix(535,345,f)-(still?0:105*Math.sin(Math.PI*f));jk=mix(.52,.64,f);jf=-1;air=f>0&&f<1?1:0;jm=air?'fly':'perch';twig=ease(phase(t,c.twig-350,c.twig+450));const v=ease(phase(t,a.start,b.end));ex=mix(207,1420,v);ey=mix(234,207,v)-(still?0:75*Math.sin(Math.PI*v));ek=mix(.92,.43,v);em=v>0?'glide':'idle';lm='graze';const q=ease(phase(t,a.start,a.end));focus={x:mix(570,640,q),y:mix(460,360,q)};width=mix(1120,1280,q);preset='establishing';motion='zoom';break;}
 }
 window.UmtoLamb.pose(p,still?'idle':lm,still?0:t,{still,opening:speaking('lamb')?(still?.3:.2+.6*Math.max(0,Math.sin(z*13))):undefined});tx(p['lamb-world'],'translate('+lx+' '+ly+') scale('+(lf*lk)+' '+lk+')');tx(p.lamb,'translate(0 0)');
 window.UmtoEagleRig.apply(p,p.eagle,em,still?0:t);tx(p['eagle-world'],'translate('+ex+' '+ey+') scale('+(ef*ek)+' '+ek+')');attr(p['eagle-cargo'],'opacity',cargo);tx(p['eagle-cargo'],em==='idle'?'translate(0 10)':'translate(-5 -25) rotate(-8)');attr(p['fallen-branch'],'opacity',branch);
 // Ground the jackdaw's feet on the lamb's back even while its wings
 // flap: use the airborne wing rig but override only the foot curves
 // with a separate grounded pose when gripping the fleece.
 window.UmtoJackdaw.pose(p,jm,still?0:t,{still,air,opening:speaking('jackdaw')?(still?.3:.18+.7*Math.max(0,Math.sin(z*13))):undefined});
 if(gripped>.02){
 const saved={}; for(const n of ['jackdaw-foot-far-edge','jackdaw-foot-far-skin','jackdaw-foot-far-scales','jackdaw-foot-far-claws','jackdaw-foot-near-edge','jackdaw-foot-near-skin','jackdaw-foot-near-scales','jackdaw-foot-near-claws'])saved[n]=p[n];
 const proxy={...p};for(const id of Object.keys(proxy))if(!saved[id])delete proxy[id];window.UmtoJackdaw.pose(proxy,'perch',0,{still:true,air:0});
 }
 tx(p.jackdaw,'translate(0 0)');tx(p['jack-world'],'translate('+jx+' '+jy+') scale('+(jf*jk)+' '+jk+')');attr(p['jack-twig'],'opacity',twig);
 attr(p['jack-shadow'],'cx',jx);attr(p['jack-shadow'],'cy',jy+4);attr(p['jack-shadow'],'opacity',air>.04||gripped>.02?0:.65);
 attr(p['wool-loops'],'opacity',gripped);tx(p['wool-loops'],'translate('+(backX-771)+' '+(backY-495)+')');attr(p['wool-left'],'opacity',gripped);attr(p['wool-right'],'opacity',Math.max(0,(gripped-.35)/.65));
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x:jx,y:jy,eagleX:ex,eagleY:ey,eagleMode:em,jackMode:jm,air,gripped,branchCarried:cargo,twig,contactError:gripped>.95?Math.hypot(jx-backX,jy-backY):0,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',eagleMode:em,jackMode:jm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
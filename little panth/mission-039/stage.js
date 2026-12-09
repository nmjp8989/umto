(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {tired:word(a,'ਥੱਕ',.42),refuse:word(a,'ਕਿਉਂ',.4),depart:word(b,'ਅੱਗੇ',.31),stop:word(a,'ਰੁਕ',.64),unload:word(b,'ਉਤਾਰ',.4),load:word(b,'ਪਿੱਠ',.75)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='road'||s.id==='together')return Array.from({length:8},(_,i)=>({ms:mix(a.start,b.end,(i+.2)/8),sound:'step'}));if(s.id==='request')return [{ms:a.start+350,sound:'step'},{ms:c.tired,sound:'step'}];if(s.id==='refusal')return [0,.25,.5,.75].map(f=>({ms:mix(c.depart,b.end,f),sound:'step'}));if(s.id==='stop')return [{ms:c.stop+800,sound:'sip'},{ms:c.unload,sound:'twig'}];return [];}
let studio=null,studioPromise=null;
async function prepare(){
 const frame=document.getElementById('owner-studio');
 // The scenery and animals must never be blocked by the optional human renderer.
 studioPromise=Promise.resolve().then(()=>window.UmtoNativeCharacterPlayer.open(frame))
  .then(api=>{studio=api;return api;})
  .catch(error=>{console.warn('Mission 039 owner rig:',error.message);return null;});
 // Give the usual fast native bridge a short head start, without blanking the story.
 await Promise.race([studioPromise,new Promise(resolve=>setTimeout(resolve,1800))]);
}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.horse||!this.p.donkey||!window.UmtoHorseRig||!window.UmtoDonkeyRig)throw Error('Missing library equine rigs');this.owner=null;this.ownerFrame=null;this.svg.dataset.ownerStatus='loading';if(studio)this.mountOwner(studio);else studioPromise?.then(api=>{if(api)this.mountOwner(api);else this.svg.dataset.ownerStatus='unavailable';});}
 mountOwner(api){try{this.owner=new window.UmtoNativeCharacterPlayer.Character(api,this.svg,this.p.owner,this.p['owner-props'],{preset:'elder-baldev',view:'right',height:267,serial:539});this.svg.dataset.ownerStatus='ready';if(this.ownerFrame)this.paintOwner(...this.ownerFrame);}catch(error){this.ownerFailed(error);}}
 ownerFailed(error){this.owner=null;this.svg.dataset.ownerStatus='unavailable';this.p.owner.replaceChildren();attr(this.p['owner-shadow'],'opacity',0);console.warn('Mission 039 owner renderer:',error.message);}
 paintOwner(pose,t,still){this.ownerFrame=[pose,t,still];if(!this.owner){attr(this.p['owner-shadow'],'opacity',0);return;}try{this.owner.paint(pose,t,null,still);attr(this.p['owner-shadow'],'opacity',.8);}catch(error){this.ownerFailed(error);}}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 let hx=760,dx=370,hy=602,dy=602,hs=1.32,ds=1.15,hf=1,df=1,hm='idle',dm='idle',hn=0,dn=0,tree=0,village=.9,trough=0,bagOwner='donkey',unload=0,groundBags=false,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 const speaking=who=>speech?.speaker===who&&t>=speech.start&&t<speech.end;
 switch(s.id){
 case 'road':{const f=ease(phase(t,a.start,b.end-900));hx=mix(435,760,f);dx=mix(85,370,f);hm=dm=f>0&&f<1?'walk':'idle';focus={x:mix(640,570,f),y:425};width=mix(1280,1060,f);preset='two-shot';motion='tracking';break;}
 case 'request':{const f=ease(phase(t,a.start,c.tired+1100));hx=mix(760,805,f);dx=mix(370,450,f);hm=dm=f>0&&f<1?'walk':'idle';hf=f>=1?-1:1;dn=17*ease(phase(t,c.tired,c.tired+900));dm=speaking('donkey')?'talk':dm;focus={x:mix(610,520,ease(phase(t,c.tired,b.start))),y:450};width=mix(1050,760,ease(phase(t,c.tired,b.start)));preset='medium';motion='zoom';break;}
 case 'refusal':{hx=805;dx=450;hf=-1;hm=speaking('horse')?'talk':'idle';dn=12;const f=ease(phase(t,c.depart,b.end-400));if(t>=c.depart){hf=1;hx+=260*f;dx+=110*f;hm=f<1?'walk':'idle';dm=f>0&&f<1?'walk':'idle';}focus={x:mix(760,800,f),y:450};width=mix(610,1080,f);preset='medium';motion='pan';break;}
 case 'stop':{tree=1;hx=1065;dx=mix(560,780,ease(phase(t,a.start,c.stop)));hf=-1;dm=t<c.stop&&t>=a.start?'walk':'idle';dn=22*ease(phase(t,c.stop,c.stop+1000));trough=ease(phase(t,c.stop-350,c.stop+650));const unloaded=t>=c.unload+180,loaded=t>=c.load+180;bagOwner=loaded?'horse':unloaded?'ground':'donkey';groundBags=bagOwner==='ground';unload=groundBags?1:0;const zoom=ease(phase(t,c.stop-500,c.stop+700));focus={x:mix(830,850,zoom),y:mix(430,482,zoom)};width=mix(1100,1010,zoom);preset='medium';motion='zoom';break;}
 case 'learn':{tree=1;hx=1065;dx=780;hf=-1;bagOwner='horse';trough=1;hm=speaking('horse')?'talk':'idle';hn=7;focus={x:mix(970,930,ease(phase(t,b.start,b.start+650))),y:439};width=mix(960,1010,ease(phase(t,b.start,b.start+650)));preset='medium-close';motion='pan';break;}
 case 'together':{bagOwner='horse';const f=ease(phase(t,a.start,a.end+400));hx=mix(565,970,f);dx=mix(270,650,f);hm=dm=f>0&&f<1?'walk':'idle';village=.9;focus={x:mix(675,640,ease(phase(t,b.start,b.end-300))),y:mix(425,360,ease(phase(t,b.start,b.end-300)))};width=mix(970,1280,ease(phase(t,b.start,b.end-300)));preset='establishing';motion='zoom';break;}
 }
 const ht=still?0:hm==='walk'?hx*8:t,dt=still?0:dm==='walk'?dx*10:t;
 window.UmtoHorseRig.apply(p,p.horse,still?'idle':hm,ht);window.UmtoDonkeyRig.apply(p,p.donkey,still?'idle':dm,dt);
 const hp=window.UmtoHorseRig.pose(still?'idle':hm,ht),dp=window.UmtoDonkeyRig.pose(still?'idle':dm,dt);
 if(hn)tx(p['horse-head'],'translate(0 '+hp.bob+') rotate('+(hp.nod+hn)+' 67 -139)');
 if(dn)tx(p['donkey-head'],'translate(0 '+dp.bob+') rotate('+(dp.nod+dn)+' 51 -105)');
 tx(p['horse-world'],'translate('+hx+' '+hy+') scale('+(hf*hs)+' '+hs+')');tx(p['donkey-world'],'translate('+dx+' '+dy+') scale('+(df*ds)+' '+ds+')');attr(p['horse-shadow'],'cx',hx);attr(p['donkey-shadow'],'cx',dx);
 attr(p['shade-tree'],'opacity',tree);attr(p['village-world'],'opacity',village);attr(p['water-trough'],'opacity',trough);tx(p['water-trough'],'translate('+(dx+119)+' 596) scale(.85)');
 // The load is now a local, layered pack harness, not a world-space overlay.
 // Far pannier is behind the animal, saddle pad and cinch wrap the body,
 // and the near pannier is in front of the flank. The whole assembly inherits
 // the exact animal translation, facing and scale. Only rig bob is applied here.
 for(const [owner,pose] of [['horse',hp],['donkey',dp]]){
   const loaded=bagOwner===owner;
   for(const side of ['far','near']){
     const node=p[owner+'-pack-'+side];
     attr(node,'opacity',loaded?1:0);
     tx(node,'translate(0 '+pose.bob+')');
   }
 }
 // A cut on the narrated unloading/loading actions shows the sacks on the
 // ground between the animals, avoiding weightless sacks floating in the air.
 const gx=(dx+hx)*.5-8;
 for(const [side,offset,tilt] of [['far',-43,-5],['near',43,5]]){
   const n=p['bag-'+side];attr(n,'opacity',groundBags?1:0);
   tx(n,'translate('+(gx+offset)+' '+(dy-65)+') rotate('+tilt+' 0 67) scale(.98)');
 }
 // Native Umto character: feet remain planted in the same perspective as
 // the equines. Keep him between the animals when walking, and to the left
 // of the donkey at the rest stop so the panniers are not obscured.
 let ox=(hx+dx)*.5,oy=584,of=1,walking=hm==='walk'||dm==='walk',grips=[],expression='neutral',lean=0;
 switch(s.id){
 case 'road':ox=(hx+dx)*.5;break;
 case 'request':ox=(hx+dx)*.5-12;expression=dn>8?'concern':'neutral';if(!walking)of=-1;break;
 case 'refusal':ox=mix(615,695,ease(phase(t,c.depart,b.end-400)));of=t<c.depart?-1:1;walking=t>=c.depart&&t<b.end-400;expression='concern';break;
 case 'stop':{
   const approach=ease(phase(t,a.start,c.stop+250));
   ox=mix(695,dx-178,approach);
   walking=t>=a.start&&t<c.stop+250;
   of=t<c.stop+250?-1:1;
   expression='concern';
   // On the narrated unloading/loading beats, move beside the animals and
   // reach toward the harness; leave the existing grounded bag cut intact.
   const assist=ease(phase(t,b.start+250,c.unload-150));
   const ready=ease(phase(t,c.load+300,b.end));
   const assistX=mix(dx-178,dx-112,assist);
   ox=mix(assistX,dx-178,ready);
   if(t>=b.start+250&&t<c.unload-150)walking=true;
   if(t>=c.load+300&&t<b.end)walking=true;
   if(!walking&&assist>.99&&ready<.1){const weight=ease(phase(t,c.unload-200,c.unload+200))*(1-ease(phase(t,c.unload+750,c.unload+1300)));grips[1]={target:{x:dx-36,y:dy-101},weight:weight*.8};lean=5*weight;}
   break;
 }
 case 'learn':ox=dx-178;walking=false;of=1;expression='smile';break;
 case 'together':ox=(hx+dx)*.5;walking=hm==='walk'||dm==='walk';expression='smile';break;
 }
 const ownerPose={x:ox,y:oy,lean,grips,expression,quietHands:true,walk:walking&&!still?Math.abs(ox)*.018:null};
 tx(p['owner-plane'],of<0?'translate('+(2*ox)+' 0) scale(-1 1)':'');
 attr(p['owner-shadow'],'cx',ox);attr(p['owner-shadow'],'cy',oy+5);
 this.paintOwner(ownerPose,t,still);
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x:dx,y:dy,horseX:hx,donkeyMode:dm,horseMode:hm,bagOwner,unload,groundBags,packAttached:bagOwner!=='ground',ownerX:ox,ownerY:oy,ownerWalking:walking,ownerPreset:'elder-baldev',ownerStatus:this.svg.dataset.ownerStatus,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',bagOwner,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor,prepare};
})();
/* Mission 065: reuse the existing Umto environmental renderer and Thunder-Synth mixer.
   All weather and audio follow the same scene/episode clock, including seeks and exports. */
(function(g){'use strict';
 const C=v=>Math.max(0,Math.min(1,v)), S=v=>{v=C(v);return v*v*(3-2*v);},L=(a,b,p)=>a+(b-a)*p;
 const weatherScenes=new Set(['rain','welcome','cramped']);
 const speed=.8;
 function amount(scene,t){
  if(scene.id==='rain')return 1;
  if(scene.id==='welcome')return .90;
  if(scene.id==='cramped'){const l=scene.lines[1];return .88*(1-S((t-l.start-l.duration*.08)/Math.max(1,l.duration*.86)));}
  return 0;
 }
 function config(strength=1,still=false){
  const c=g.UmtoEnvironment.defaults();c.backdrop='transparent';
  const e=c.effects;
  Object.assign(e.rain,{enabled:strength>.001,intensity:.91*strength,speed:1.25,direction:-1});
  Object.assign(e.clouds,{enabled:strength>.001,intensity:.88*strength,style:'storm',speed:.38,direction:1});
  Object.assign(e.wind,{enabled:strength>.001,intensity:.30*strength,speed:1,direction:-1});
  Object.assign(e.lightning,{enabled:strength>.20&&!still,intensity:.79*strength,speed});
  return c;
 }
 const set=(el,k,v)=>el?.setAttribute(k,String(v));
 const runoffs=[[150,312,-42,118],[205,260,-30,142],[278,205,-29,158],[361,211,49,130],[424,247,74,138],[502,308,53,111],[586,365,45,105],[667,427,37,82],[738,491,12,115]];
 function runoffFrame(t,still,i){
  const [x,y,dx,dy]=runoffs[i],p=still?.5:((t*.0011+i*.173)%1),tail=Math.max(0,p-.22);
  const f=u=>[x+dx*u+Math.sin(u*6+i)*4*u,y+dy*u];
  const a=f(tail),b=f(p),m=f((tail+p)/2);
  return {d:'M'+a.map(v=>v.toFixed(2)).join(' ')+' Q'+m.map(v=>v.toFixed(2)).join(' ')+' '+b.map(v=>v.toFixed(2)).join(' '),opacity:.18+.47*Math.sin(Math.PI*p)};
 }
 function mount(stage){
  const layer=g.UmtoEnvironment.create(stage.svg,config(0));
  set(layer.root,'pointer-events','none');set(layer.root,'aria-hidden','true');
  const find=id=>layer.root.querySelector('[data-environment-effect="'+id+'"]');
  // The rain layer covers the full mountain, not just a strip to the right.
  // Its even-odd cutout leaves only the occupied cave completely dry.
  set(find('rain'),'clip-path','url(#lp065-weather-cut)');
  set(find('wind'),'clip-path','url(#lp065-weather-cut)');
  set(find('clouds'),'clip-path','url(#lp065-sky-cut)');
  set(find('lightning'),'clip-path','url(#lp065-sky-cut)');
  stage.lp065Environment=layer;return layer;
 }
 function camera(stage,s,t,still){
  if(still)return;
  let shot=null;
  if(s.id==='rain'){
   const l=s.lines[0],p=S((t-l.end)/1800);
   shot={focus:{x:L(640,685,p),y:L(360,462,p)},width:L(1280,1120,p),preset:'wide',cut:true};
  }else if(s.id==='leave'){
   // Pan towards the ground hole as the snakes travel outside.
   const l=s.lines[0],p=S((t-l.start-l.duration*.29)/Math.max(1,l.duration*.61));
   shot={focus:{x:L(640,895,p),y:L(360,519,p)},width:L(1280,760,p),preset:'follow',cut:true};
  }else if(s.id==='lesson'){
   const l=s.lines[0],p=S((t-l.end)/1600);
   shot={focus:{x:L(895,640,p),y:L(519,360,p)},width:L(760,1280,p),preset:'wide',cut:true};
  }
  if(shot){stage.camera.cue(shot);stage.key='';if(stage.last)stage.last.camera={...shot,viewBox:[...stage.camera.current]};}
 }

 function entryFrame(s,t,id){
  const first=id==='snake',k=first?.86:.73,l=s.lines[0],start=first?1045:916,ground=first?650:663;
  const approach=S((t-l.start)/Math.max(1,l.duration*.18));
  const p=S((t-l.start-l.duration*(first?.07:.37))/Math.max(1,l.duration*(first?.43:.59)));
  const x=L(start,1115+116*k+68,p),y=L(ground,667,approach);
  return {x,y,k,p,done:p>=1-1e-9,phase:(x-start)/18,amplitude:2.2+8.2*Math.sin(Math.PI*p)};
 }
 function applyEntry(stage,s,t){
  // The source rig draws first; the end scene reuses its exact skin geometry.
  // A fixed WORLD-space clip hides each section after it passes the earthen lip.
  for(const id of ['snake','second']){
   const actor=stage.actors[id];if(!actor)continue;
   let wrapper=actor.world.parentNode;
   if(wrapper?.getAttribute('data-ground-entry')!==id){
    wrapper=document.createElementNS(stage.svg.namespaceURI,'g');
    wrapper.setAttribute('data-ground-entry',id);
    actor.world.parentNode.insertBefore(wrapper,actor.world);wrapper.appendChild(actor.world);
   }
   if(s.id!=='lesson'){
    wrapper.removeAttribute('clip-path');wrapper.setAttribute('display','inline');continue;
   }
   wrapper.setAttribute('clip-path','url(#lp065-snake-entry)');
   const f=entryFrame(s,t,id);
   set(wrapper,'display',f.done?'none':'inline');
   set(actor.shadow,'opacity',0);
   set(actor.world,'transform','translate('+f.x+' '+f.y+') scale('+f.k+')');
   g.UmtoSnakeRig.apply(actor.p,actor.root,'slither',t,{phase:f.phase,amplitude:f.amplitude,raise:0,opening:0,tunnel:{rootX:f.x,k:f.k,entryX:1081,radius:34}});
   if(stage.last?.actors?.[id])Object.assign(stage.last.actors[id],{x:f.x,y:f.y,mode:'slither',face:1,scale:f.k,underground:f.done});
  }
 }
 function attach(Stage){
  const original=Stage.prototype.draw;
  Stage.prototype.draw=function(t,...args){
   const result=original.call(this,t,...args),scene=this.scene,svg=this.svg;
   if(!scene||!svg)return result;
   const still=!!this.rm?.matches,level=amount(scene,t),clock=((scene.episodeStart??0)+t)/1000;
   const layer=this.lp065Environment||(g.UmtoEnvironment?mount(this):null);
   if(layer)layer.paint(still?0:clock,config(level,still));
   applyEntry(this,scene,t);
   const runoff=svg.querySelector('#lp065-roof-runoff');set(runoff,'display',level>.001?'inline':'none');set(runoff,'opacity',level);
   for(let i=0;i<runoffs.length;i++){const v=runoffFrame(t,still,i),el=svg.querySelector('#lp065-runoff-'+i);set(el,'d',v.d);set(el,'opacity',v.opacity);}
   camera(this,scene,t,still);
   if(this.last){if(this.last.cave)this.last.cave.refuge=false;this.last.storm={rain:level,clock,groundHole:true,engine:!!layer};}
   set(svg,'data-quality-pass','065-ground-entry-v7');
   return result;
  };
 }
 // Use Umto's own composite clap/crackle/rolling-thunder and rain loop.
 // Decode a single continuous weather bed, then slice it at scene boundaries.
 // Play through the existing StorySound transport so pause/seek/export keep sync.
 async function prepareAudio(sound,scenes){
  if(!sound.context||!g.UmtoEnvironmentAudio||!g.UmtoThunderSynth||!g.UmtoEnvironment)return false;
  const active=scenes.filter(s=>weatherScenes.has(s.id));
  if(!active.length)return false;
  const duration=Math.min(60,Math.max(...active.map(s=>s.episodeStart+s.duration))/1000);
  const mix=g.UmtoEnvironmentAudio.defaults();mix.master=.87;
  mix.tracks.rain.volume=.95;mix.tracks.wind.volume=.24;mix.tracks.lightning.volume=.88;
  const cfg=config(1);cfg.effects.clouds.enabled=false;
  const wav=g.UmtoEnvironmentAudio.renderWav(cfg,mix,{duration,start:0});
  const master=await sound.context.decodeAudioData(wav),sr=master.sampleRate,clips=new Map();
  for(const scene of active){
   const from=Math.round(scene.episodeStart*sr/1000),to=Math.min(master.length,Math.round((scene.episodeStart+scene.duration)*sr/1000));
   if(to<=from)continue;
   const buffer=sound.context.createBuffer(master.numberOfChannels,to-from,sr);
   for(let ch=0;ch<buffer.numberOfChannels;ch++){
    const dest=buffer.getChannelData(ch),source=master.getChannelData(ch);
    for(let i=0;i<dest.length;i++){
     const t=i/sr*1000,level=amount(scene,t);
     // Outside is louder; after entering the cave, the rain is softened.
     const shelter=scene.id==='rain'?1:scene.id==='welcome'?L(.90,.70,S((t-scene.lines[1].start)/Math.max(1,scene.lines[1].duration*.82))):.70;
     dest[i]=source[from+i]*Math.sqrt(level)*shelter;
    }
   }
   clips.set(scene.id,buffer);
  }
  const original=sound.playScene.bind(sound);
  sound.playScene=function(scene,offset){
   const ok=original(scene,offset),clip=clips.get(scene.id);
   if(ok&&clip&&offset/1000<clip.duration)this.source(clip,this.foleyGain,this.startedAt,offset/1000);
   return ok;
  };
  sound.lp065Weather={clips:clips.size,duration,thunderCues:g.UmtoEnvironmentAudio.cues(-.001,duration,cfg)};
  return true;
 }
 if(g.LittlePanthStage?.Stage)attach(g.LittlePanthStage.Stage);
 g.LP065Storm=Object.freeze({prepareAudio,amount,config,runoffFrame,entryFrame});
})(globalThis);

/* Umto Environment Audio — local procedural nature ambience and Thunder-Synth integration. */
(function(g){
'use strict';
const RATE=24000,LOOP=16,CROSS=.65,THUNDER=3.1,CRACKLE=1.04,PERIOD=12;
const tracks=Object.freeze([
 Object.freeze({id:'rain',label:'Rain',detail:'Soft patter and heavier rain',volume:.80}),
 Object.freeze({id:'water',label:'River',detail:'Flowing water and bubbling currents',volume:.78}),
 Object.freeze({id:'wind',label:'Wind',detail:'Low gusts and airy movement',volume:.70}),
 Object.freeze({id:'leaves',label:'Leaves',detail:'Gentle rustling',volume:.58}),
 Object.freeze({id:'snow',label:'Winter air',detail:'Soft, muffled winter ambience',volume:.48}),
 Object.freeze({id:'crackle',effect:'lightning',label:'Lightning crackle',detail:'Violent pressure crack, tearing arcs and sizzling decay',volume:.72}),
 Object.freeze({id:'lightning',label:'Thunder',detail:'Thunder-Synth thunderclaps and rolling thunder',volume:.65})
]);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const number=(x,d)=>Number.isFinite(Number(x))?Number(x):d;
const random=seed=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};};
const coeff=f=>1-Math.exp(-2*Math.PI*f/RATE);
const smooth=x=>x*x*(3-2*x);
const fade=(x,a,b)=>smooth(clamp((x-a)/(b-a)));
function defaults(){return {version:1,master:.64,tracks:Object.fromEntries(tracks.map(t=>[t.id,{enabled:true,volume:t.volume}]))};}
function normalize(input={}){
 const c=defaults();c.master=clamp(number(input?.master,c.master));
 for(const t of tracks){const v=input?.tracks?.[t.id];if(!v)continue;c.tracks[t.id].enabled=v.enabled!==false;c.tracks[t.id].volume=clamp(number(v.volume,t.volume));}
 return c;
}
const level=(config,id)=>{const v=config?.effects?.[id];return v?.enabled?clamp(number(v.intensity,0)):0;};
function volume(config,mix,id){
 const v=mix.tracks[id];if(!v?.enabled)return 0;
 const i=level(config,id==='crackle'?'lightning':id);
 return i===0?0:v.volume*(.15+.85*Math.sqrt(i))*({rain:.58,water:.64,wind:.54,leaves:.46,snow:.34,crackle:.84,lightning:.93}[id]||.5);
}
const cache=new Map();
let thunderReady=0,crackleReady=0,thunderLoad=null;
const isStrikeTrack=id=>id==='lightning'||id==='crackle';
function thunderStatus(){return {state:!g.UmtoThunderSynth?'unavailable':thunderReady===4&&crackleReady===4?'ready':thunderLoad?'generating':'local',variants:thunderReady,crackleVariants:crackleReady,total:4};}
async function prepareThunder(){
 if(!g.UmtoThunderSynth)throw Error('Thunder-Synth failed to load; refresh Umto.');
 if(thunderReady===4&&crackleReady===4)return thunderStatus();
 if(thunderLoad)return thunderLoad;
 thunderLoad=(async()=>{try{
  // Yield between renders to keep the studio responsive on mobile.
  for(let i=0;i<4;i++){if(!cache.has('thunder-'+i)||!cache.has('crackle-'+i)){await new Promise(resolve=>setTimeout(resolve,0));thunder(i);crackle(i);}}
 }finally{thunderLoad=null;}return thunderStatus();})();
 return thunderLoad;
}
function sourcePair(seconds){const n=Math.round(seconds*RATE);return [new Float32Array(n),new Float32Array(n)];}
// Use smoothly filtered noise, irregular drop/bubble events and slow gust envelopes;
// the loop seam is crossfaded instead of repeating an abrupt sample boundary.
function ambient(id){
 if(cache.has(id))return cache.get(id);
 const seeds={rain:1211,water:2723,wind:3889,leaves:4999,snow:6197},seed=seeds[id];if(!seed)throw Error('Unknown ambience '+id);
 const pair=sourcePair(LOOP+CROSS);
 for(let channel=0;channel<2;channel++){
  const rnd=random(seed+channel*137),out=pair[channel];
  let low=0,mid=0,high=0,slow=0,grain=0,splash=0,event=0,event2=0,flutter=0;
  const aLow=coeff(id==='wind'?115:id==='snow'?145:250),aMid=coeff(id==='rain'?1550:id==='water'?980:640),aHigh=coeff(id==='rain'?5600:id==='leaves'?3700:2600),aSlow=coeff(.9);
  for(let n=0;n<out.length;n++){
   const t=n/RATE,w=2*rnd()-1,noise=2*rnd()-1;
   low+=aLow*(w-low);mid+=aMid*(w-mid);high+=aHigh*(w-high);slow+=aSlow*(noise-slow);
   const gust=.61+.22*Math.sin(t*.78+channel*.63)+.13*Math.sin(t*1.69+1.8)+.09*Math.sin(t*3.11+.4);
   let y=0;
   if(id==='rain'){
    // Dense fine droplets over a soft continuous shower. Random, not periodic.
    if(rnd()<.016)event=Math.max(event,.16+rnd()*.79);
    if(rnd()<.0035)event2=Math.max(event2,.25+rnd()*.75);
    event*=.9918;event2*=.9980;
    grain+=coeff(3400)*(noise-grain);
    y=(high-mid)*.57+(mid-low)*.30+w*.067+(w-grain)*event*.25+(grain-low)*event2*.33;
    y*=.84+.11*Math.sin(t*.6+channel);
   }else if(id==='water'){
    // A broad bed with non-tonal turbulent splashes and irregular bubbling.
    if(rnd()<.0038)event=Math.max(event,.24+rnd()*.76);
    if(rnd()<.0012)event2=Math.max(event2,.3+rnd()*.7);
    event*=.9985;event2*=.9993;
    splash+=coeff(1550)*(noise-splash);
    flutter+=coeff(82)*(noise-flutter);
    y=(mid-low)*(.47+.25*gust)+low*.54+(high-mid)*.19+(splash-flutter)*event*.65+flutter*event2*.72;
    y*=.72+.19*Math.sin(t*1.22+channel*.7)+.09*Math.sin(t*2.9+channel);
   }else if(id==='wind'){
    // Low and high turbulence bands, varying continuously rather than a static hiss.
    const surge=.34+.66*clamp(gust*gust+.24*Math.sin(t*.28+1));
    y=(low*1.75+(mid-low)*.50+(high-mid)*.11)*surge;
   }else if(id==='leaves'){
    if(rnd()<.0011)event=Math.max(event,.15+rnd()*.85);
    if(rnd()<.0075)event2=Math.max(event2,.08+rnd()*.65);
    event*=.99925;event2*=.990;
    const flutterGate=.24+.76*Math.pow(.5+.5*Math.sin(t*2.7+channel),2);
    y=((high-mid)*.65+(mid-low)*.45+w*.04)*(.13+.72*event)*flutterGate+(w-high)*event2*.14;
   }else{
    // Falling snow is nearly silent; this track is a quiet, muffled winter air bed.
    y=(low*1.0+(mid-low)*.24+(high-mid)*.055)*(.50+.50*clamp(gust));
   }
   out[n]=y;
  }
 }
 const n=Math.round(LOOP*RATE),cross=Math.round(CROSS*RATE),result=pair.map(out=>{
  const a=out.slice(0,n);
  for(let k=0;k<cross;k++){const u=smooth(k/cross);a[k]=out[n+k]*(1-u)+out[k]*u;}
  return a;
 });
 cache.set(id,result);return result;
}
// Use the upstream statistical thunder models. Resample mono 22.05 kHz
// to the existing stereo 24 kHz mixer without changing pitch or timing.
function synthesizedStrike(variant,type){
 variant=((Math.floor(variant)%4)+4)%4;const key=type+'-'+variant;if(cache.has(key))return cache.get(key);
 const synth=g.UmtoThunderSynth;if(!synth)throw Error('Thunder-Synth module unavailable');
 const kind=type==='crackle'?'crackle':variant%2===0?'clap':'roll',seeds=type==='crackle'?[801,4037,6203,18091]:[42,713,1567,9103],a=synth.render(kind,seeds[variant]),ratio=synth.sampleRate/RATE,n=Math.floor(a.length/ratio),mono=new Float32Array(n);
 for(let i=0;i<n;i++){const x=i*ratio,k=Math.floor(x),f=x-k;mono[i]=a[k]+(a[Math.min(k+1,a.length-1)]-a[k])*f;}
 const pair=[mono,mono.slice()];cache.set(key,pair);if(type==='crackle')crackleReady++;else thunderReady++;return pair;
}
const thunder=variant=>synthesizedStrike(variant,'thunder');
const crackle=variant=>synthesizedStrike(variant,'crackle');
function cue(hit,config){
 const speed=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5),r=random(917+hit*6719);
 // Delay is scene seconds, giving the visible lightning a natural lead over the sound.
 return {hit,time:hit*PERIOD/speed+.44+r()*.62,variant:hit%4};
}
function crackleCue(hit,config){
 const speed=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5);
 // Phase .055 is inside the bolt's rapid visual onset.
 return {hit,time:(hit*PERIOD+.055)/speed,variant:hit%4};
}
function strikeCues(from,to,config,type){
 if(!level(config,'lightning')||to<from)return [];
 const s=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5);
 const first=Math.max(0,Math.floor((from-1.1)*s/PERIOD)),last=Math.max(first,Math.ceil(to*s/PERIOD));
 const found=[];
 for(let h=first;h<=last;h++){const c=(type==='crackle'?crackleCue:cue)(h,config);if(c.time>from&&c.time<=to)found.push(c);}
 return found;
}
const cues=(from,to,config)=>strikeCues(from,to,config,'thunder');
const crackleCues=(from,to,config)=>strikeCues(from,to,config,'crackle');
function create(){
 let ctx=null,master=null,compressor=null,loops=new Map(),buffers=new Map(),shots=new Map(),lastTime=null,lastSpeed=null,live=false;
 function makeBuffer(key,data){
  if(buffers.has(key))return buffers.get(key);
  const b=ctx.createBuffer(2,data[0].length,RATE);b.copyToChannel(data[0],0);b.copyToChannel(data[1],1);buffers.set(key,b);return b;
 }
 function init(){
  const AC=g.AudioContext||g.webkitAudioContext;if(!AC)throw Error('Web Audio is unavailable in this browser.');
  ctx=new AC();master=ctx.createGain();master.gain.value=0;
  compressor=ctx.createDynamicsCompressor();compressor.threshold.value=-13;compressor.knee.value=16;compressor.ratio.value=4;compressor.attack.value=.012;compressor.release.value=.25;
  master.connect(compressor);compressor.connect(ctx.destination);
 }
 function gain(param,value,seconds=.10){if(!ctx)return;param.setTargetAtTime(value,ctx.currentTime,seconds);}
 function ensureLoop(id){
  if(loops.has(id))return loops.get(id);
  const src=ctx.createBufferSource(),amp=ctx.createGain();amp.gain.value=0;src.buffer=makeBuffer(id,ambient(id));src.loop=true;src.connect(amp);amp.connect(master);src.start();
  const v={src,amp,value:0};loops.set(id,v);return v;
 }
 function stopShots(id=null){for(const [src,meta] of shots){if(id&&meta.id!==id)continue;try{src.stop()}catch{}shots.delete(src);}}
 function setSilent(){
  live=false;lastTime=null;lastSpeed=null;if(!ctx)return;
  stopShots();gain(master.gain,0,.035);for(const v of loops.values()){v.value=0;gain(v.amp.gain,0,.035);}
 }
 async function unlock(){
  if(!ctx||ctx.state==='closed')init();
  if(ctx.state!=='running')await ctx.resume();
  if(ctx.state!=='running')throw Error('Browser audio is blocked. Click Enable sound again.');
  await prepareThunder();
  return true;
 }
 function shot(id,variant,amplitude,delay=0,rate=1,offset=0){
  if(!ctx||ctx.state!=='running'||amplitude<=0)return;
  const type=id==='crackle'?'crackle':'thunder',data=(type==='crackle'?crackle:thunder)(variant);if(offset>=data[0].length/RATE)return;
  const src=ctx.createBufferSource(),amp=ctx.createGain();src.buffer=makeBuffer(type+'-'+variant,data);src.playbackRate.value=clamp(rate,.5,2);
  amp.gain.value=amplitude;src.connect(amp);amp.connect(master);shots.set(src,{id,amp,value:amplitude});
  src.onended=()=>{shots.delete(src);try{src.disconnect();amp.disconnect()}catch{}};
  src.start(ctx.currentTime+Math.max(0,delay),Math.max(0,offset));
 }
 function adjustShots(config,mix){
  for(const [src,meta] of shots){const v=volume(config,mix,meta.id);
   if(v<=0||mix.master<=0){try{src.stop()}catch{}shots.delete(src);}
   else if(Math.abs(meta.value-v)>.001){meta.value=v;gain(meta.amp.gain,v,.045);}
  }
 }
 function adjust(config,input){
  if(!ctx||ctx.state!=='running'||!shots.size)return;const mix=normalize(input);
  adjustShots(config,mix);if(Math.abs(masterTarget-mix.master*.85)>.001){masterTarget=mix.master*.85;gain(master.gain,masterTarget,.045);}
 }
 // Call with scene time on each frame; a large jump/seek never triggers skipped strikes.
 function update(config,input,time,playing=true,rate=1){
  if(!ctx||ctx.state!=='running')return;
  if(!playing){if(live)setSilent();return;}
  const mix=normalize(input),now=Math.max(0,number(time,0)),speed=number(config?.effects?.lightning?.speed,1),was=live,prev=lastTime;
  if(!live){live=true;gain(master.gain,mix.master*.85,.022);}
  else if(Math.abs(masterTarget-mix.master*.85)>.001)gain(master.gain,mix.master*.85,.09);
  masterTarget=mix.master*.85;
  for(const t of tracks){if(isStrikeTrack(t.id))continue;const target=volume(config,mix,t.id),v=target>0?ensureLoop(t.id):loops.get(t.id);if(v&&Math.abs(v.value-target)>.001){v.value=target;gain(v.amp.gain,target,.14);}}
  if(!level(config,'lightning')||mix.master<=0||lastSpeed!==null&&Math.abs(lastSpeed-speed)>.0001||was&&(now<prev||now-prev>.5*Math.max(1,rate)))stopShots();
  adjustShots(config,mix);
  if(was&&prev!==null&&lastSpeed===speed&&now>=prev&&now-prev<=.5*Math.max(1,rate)&&mix.master>0){
   for(const [id,events] of [['crackle',crackleCues],['lightning',cues]]){
    const v=volume(config,mix,id);if(v<=0)continue;
    for(const c of events(prev,now,config)){
     // Never trim a brief pressure-crack transient for normal frame lateness.
     // Large seeks are already rejected by the surrounding discontinuity guard.
     const lateness=Math.max(0,now-c.time),offset=id==='crackle'&&lateness<=.15*Math.max(1,rate)?0:lateness;
     shot(id,c.variant,v,0,rate,offset);
    }
   }
  }
  lastTime=now;lastSpeed=speed;
 }
 let masterTarget=-1;
 function preview(config,input,hit,rate=1){
  if(!ctx||ctx.state!=='running')return;const mix=normalize(input),v=volume(config,mix,'lightning'),cv=volume(config,mix,'crackle');
  if((v<=0&&cv<=0)||mix.master<=0)return;
  stopShots();gain(master.gain,mix.master*.85,.012);masterTarget=mix.master*.85;
  const c=cue(hit,config),speed=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5),r=clamp(rate,.5,2),delay=.055;
  // The paused preview is already showing the bolt. Start a short accent
  // once the gain ramp settles, then keep the natural thunder delay.
  if(cv>0)shot('crackle',c.variant,cv,delay,r);
  if(v>0)shot('lightning',c.variant,v,delay+Math.max(.12,c.time-hit*PERIOD/speed-.055/speed)/r,r);
 }
 function destroy(){setSilent();for(const v of loops.values())try{v.src.stop();v.src.disconnect();v.amp.disconnect()}catch{}loops.clear();buffers.clear();if(ctx){const c=ctx;ctx=null;void c.close().catch(()=>{});}}
 return Object.freeze({unlock,update,adjust,pause:setSilent,preview,destroy,status:()=>({available:Boolean(g.AudioContext||g.webkitAudioContext),unlocked:ctx?.state==='running',playing:live,activeSources:loops.size,thunderSources:shots.size,thunder:thunderStatus()})});
}
// Mix the same original stereo sources directly to a PCM WAV for scene editing.
function renderWav(config,input,options={}){
 const mix=normalize(input),duration=clamp(number(options.duration,30),1,60),start=Math.max(0,number(options.start,0)),n=Math.round(duration*RATE),pair=sourcePair(duration);
 for(const t of tracks){if(isStrikeTrack(t.id))continue;const v=volume(config,mix,t.id);if(v<=0)continue;const src=ambient(t.id),offset=Math.floor(start*RATE)%src[0].length;
  for(let ch=0;ch<2;ch++){const out=pair[ch],s=src[ch];for(let i=0;i<n;i++)out[i]+=s[(i+offset)%s.length]*v;}
 }
 for(const [id,events,sourceFn,maxLength] of [['crackle',crackleCues,crackle,CRACKLE],['lightning',cues,thunder,THUNDER]]){
  const v=volume(config,mix,id);if(v<=0)continue;
  for(const c of events(Math.max(-.001,start-maxLength),start+duration,config)){
   const source=sourceFn(c.variant),dest=Math.round((c.time-start)*RATE),from=Math.max(0,-dest),to=Math.min(source[0].length,n-dest);
   for(let ch=0;ch<2;ch++){const out=pair[ch],s=source[ch];for(let i=from;i<to;i++)out[i+dest]+=s[i]*v;}
  }
 }
 const wav=new ArrayBuffer(44+n*4),dv=new DataView(wav),txt=(p,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(p+i,s.charCodeAt(i));};
 txt(0,'RIFF');dv.setUint32(4,wav.byteLength-8,true);txt(8,'WAVE');txt(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,2,true);dv.setUint32(24,RATE,true);dv.setUint32(28,RATE*4,true);dv.setUint16(32,4,true);dv.setUint16(34,16,true);txt(36,'data');dv.setUint32(40,n*4,true);
 for(let i=0;i<n;i++){const edge=Math.min(fade(i/RATE,0,.008),1-fade(i/RATE,duration-.10,duration));for(let ch=0;ch<2;ch++){const x=Math.tanh(pair[ch][i]*mix.master*.85)*edge;dv.setInt16(44+i*4+ch*2,Math.round(clamp(x,-1,1)*32767),true);}}
 return wav;
}
g.UmtoEnvironmentAudio=Object.freeze({version:1,tracks,defaults,normalize,create,renderWav,cues,thunderCue:cue,crackleCues,crackleCue,prepareThunder,thunderStatus,sampleRate:RATE});
})(globalThis);

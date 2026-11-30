/* Umto Environment Audio — synthesized ambience with licensed field recordings for thunder.
   Recorded thunder is loaded on demand; an improved local synthesis is the offline fallback. */
(function(g){
'use strict';
const RATE=24000,LOOP=16,CROSS=.65,THUNDER=11,PERIOD=12;
const tracks=Object.freeze([
 Object.freeze({id:'rain',label:'Rain',detail:'Soft patter and heavier rain',volume:.80}),
 Object.freeze({id:'water',label:'River',detail:'Flowing water and bubbling currents',volume:.78}),
 Object.freeze({id:'wind',label:'Wind',detail:'Low gusts and airy movement',volume:.70}),
 Object.freeze({id:'leaves',label:'Leaves',detail:'Gentle rustling',volume:.58}),
 Object.freeze({id:'snow',label:'Winter air',detail:'Soft, muffled winter ambience',volume:.48}),
 Object.freeze({id:'lightning',label:'Thunder',detail:'Recorded thunderclaps and distant rolling thunder',volume:.65})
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
 const i=level(config,id);
 return i===0?0:v.volume*(.15+.85*Math.sqrt(i))*({rain:.58,water:.64,wind:.54,leaves:.46,snow:.34,lightning:.93}[id]||.5);
}
const cache=new Map(),recordings=new Map();
const THUNDER_FILES=Object.freeze([
 {id:'close',name:'sfx_thunder blast.wav',author:'bajko',source:'https://freesound.org/people/bajko/sounds/399656/',url:'https://raw.githubusercontent.com/StarKnightt/island/a8dfe84cf3d8a174d452446d50b07276496750fd/public/assets/audio/thunder_3.ogg'},
 {id:'distant',name:'Thunder.ogg',author:'lennyboy',source:'https://freesound.org/people/lennyboy/sounds/244053/',url:'https://raw.githubusercontent.com/StarKnightt/island/a8dfe84cf3d8a174d452446d50b07276496750fd/public/assets/audio/thunder_2.ogg'}
]);
let thunderLoad=null,loadState='not loaded',lastAttempt=0;
function thunderStatus(){return {state:loadState,recordings:recordings.size,total:THUNDER_FILES.length};}
// Normalize the transient and remove inaudible leading space. Preserve the genuine rolling texture.
function processRecording(buffer,kind){
 const sourceRate=buffer.sampleRate,n=Math.floor(buffer.duration*RATE);
 if(n<RATE*.65)throw Error('Recording too short');
 const src=[buffer.getChannelData(0),buffer.getChannelData(Math.min(1,buffer.numberOfChannels-1))],pair=[new Float32Array(n),new Float32Array(n)];
 const hp=coeff(23);
 for(let ch=0;ch<2;ch++){
  let dc=0;const a=pair[ch],b=src[ch];for(let i=0;i<n;i++){const j=i*sourceRate/RATE,k=Math.min(b.length-1,Math.floor(j)),v=b[k]+(b[Math.min(k+1,b.length-1)]-b[k])*(j-k);dc+=hp*(v-dc);a[i]=v-dc;}
 }
 const block=Math.round(RATE*.035),rms=[];let maximum=0;
 for(let i=0;i<n;i+=block){let sum=0,end=Math.min(n,i+block);for(let j=i;j<end;j++)sum+=pair[0][j]*pair[0][j]+pair[1][j]*pair[1][j];const r=Math.sqrt(sum/(2*(end-i)));rms.push(r);maximum=Math.max(maximum,r);}
 if(maximum<.001)throw Error('Recording is silent');
 const threshold=maximum*(kind==='close'?.19:.105);
 const first=Math.max(0,rms.findIndex(x=>x>=threshold)),start=Math.max(0,first*block-Math.round(.11*RATE)),end=Math.min(n,start+Math.round(THUNDER*RATE));
 const out=pair.map(a=>a.slice(start,end));let peak=0,sum=0,samples=0;
 for(const a of out)for(let i=0;i<a.length;i++){peak=Math.max(peak,Math.abs(a[i]));if(i<RATE*4){sum+=a[i]*a[i];samples++;}}
 const rms4=Math.sqrt(sum/Math.max(1,samples)),amp=Math.min(8,Math.max(.65,Math.min(.94/Math.max(.001,peak),(kind==='close'?.24:.18)/Math.max(.001,rms4))));
 for(const a of out){for(let i=0;i<a.length;i++){const t=i/RATE,left=fade(t,0,.012),right=1-fade(t,a.length/RATE-.65,a.length/RATE);a[i]=Math.tanh(a[i]*amp*1.12)*left*right;}}
 return out;
}
async function fetchRecording(file,decoder){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6500);
 try{
  const response=await fetch(file.url,{signal:controller.signal,mode:'cors',credentials:'omit',cache:'force-cache',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('HTTP '+response.status);const raw=await response.arrayBuffer();if(raw.byteLength>2000000)throw Error('Unexpected recording size');
  const magic=new Uint8Array(raw,0,4);if(magic[0]!==79||magic[1]!==103||magic[2]!==103||magic[3]!==83)throw Error('Invalid Ogg recording');
  const decoded=await decoder.decodeAudioData(raw);return processRecording(decoded,file.id);
 }finally{clearTimeout(timeout);}
}
async function prepareThunder(decoder){
 if(recordings.size===THUNDER_FILES.length)return thunderStatus();
 if(thunderLoad)return thunderLoad;
 if(Date.now()-lastAttempt<15000&&lastAttempt)return thunderStatus();
 lastAttempt=Date.now();loadState='loading';
 thunderLoad=(async()=>{
  try{
   if(!decoder){const Offline=g.OfflineAudioContext||g.webkitOfflineAudioContext;if(!Offline)throw Error('Audio decoding unavailable');decoder=new Offline(2,1,RATE);}
   await Promise.all(THUNDER_FILES.map(async file=>{if(recordings.has(file.id))return;try{recordings.set(file.id,await fetchRecording(file,decoder));}catch(e){console.warn('Thunder recording unavailable:',file.id,e.message);}}));
  }catch(e){console.warn('Thunder audio preparation failed:',e.message);}
  finally{for(const key of [...cache.keys()])if(key.startsWith('thunder-'))cache.delete(key);loadState=recordings.size?'recorded':'local fallback';thunderLoad=null;}
  return thunderStatus();
 })();
 return thunderLoad;
}
function recordedVariant(variant){
 const kind=variant%2===0?'close':'distant',base=recordings.get(kind)||recordings.get(kind==='close'?'distant':'close');
 if(!base)return null;
 const rate=[1,.99,.94,1.055][variant],n=Math.min(Math.round(THUNDER*RATE),Math.floor(base[0].length/rate));
 return base.map(a=>{const b=new Float32Array(n);for(let i=0;i<n;i++){const j=i*rate,k=Math.floor(j),f=j-k;b[i]=(a[k]+((a[Math.min(k+1,a.length-1)]||0)-a[k])*f)*(1-fade(i/RATE,n/RATE-.30,n/RATE));}return b;});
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
// Field recordings are the primary source. Offline, generate a physical-style shock
// and long irregular echoes, not the previous thin filtered noise.
function thunder(variant){
 variant=((Math.floor(variant)%4)+4)%4;const key='thunder-'+variant;if(cache.has(key))return cache.get(key);
 const recorded=recordedVariant(variant);if(recorded){cache.set(key,recorded);return recorded;}
 const out=sourcePair(THUNDER),seed=78413+variant*3691,shape=random(seed),close=variant%2===0;
 const strikes=[{time:0,weight:1,width:.11},{time:.095+shape()*.10,weight:.72,width:.19},{time:.30+shape()*.28,weight:.51,width:.26},{time:.68+shape()*.44,weight:.43,width:.40}];
 const echoes=Array.from({length:11},(_,i)=>({time:.44+i*.66+shape()*.42,weight:(1-i*.067)*(.65+shape()*.35),attack:.15+shape()*.35,decay:.40+shape()*.6}));
 const shared=new Float32Array(out[0].length),r=random(seed+371),co=[coeff(28),coeff(78),coeff(225),coeff(720),coeff(1800)],z=[0,0,0,0,0];
 let hp=0;const dc=coeff(21);
 for(let n=0;n<shared.length;n++){
  const t=n/RATE,w=2*r()-1;for(let j=0;j<z.length;j++)z[j]+=co[j]*(w-z[j]);
  let bang=0,crack=0;for(const s of strikes){const x=t-s.time;if(x>=0){bang+=s.weight*fade(x,0,.016)*Math.exp(-x/s.width);crack+=s.weight*fade(x,0,.004)*Math.exp(-x/(.022+s.width*.09));}}
  let roll=0;for(const e of echoes){const x=t-e.time;if(x>=0)roll+=e.weight*fade(x,0,e.attack)*Math.exp(-x/e.decay);}
  const air=fade(t,0,.07)*Math.exp(-t*.65),tail=1-fade(t,THUNDER-1.2,THUNDER);
  const body=(z[1]-z[0])*5.3+(z[2]-z[1])*2.7+(z[3]-z[2])*.92+z[0]*1.35;
  const edge=(z[4]-z[3])*(close?1.75:.53)+(z[3]-z[2])*(close?1.55:.76);
  const raw=body*(bang*(close?1.18:.80)+roll*.88+air*.40)+edge*crack;
  hp+=dc*(raw-hp);shared[n]=Math.tanh((raw-hp)*1.24)*tail;
 }
 for(let ch=0;ch<2;ch++){
  const r=random(seed+ch*347),a=out[ch];let l=0,m=0;const c1=coeff(65),c2=coeff(320),delay=Math.round((ch===0?.006:.014)*RATE),delay2=Math.round((ch===0?.177:.231)*RATE);
  for(let n=0;n<a.length;n++){const t=n/RATE,w=2*r()-1;l+=c1*(w-l);m+=c2*(w-m);
   const reverberant=(shared[Math.max(0,n-delay)]||0)*.24+(shared[Math.max(0,n-delay2)]||0)*.12;
   a[n]=Math.tanh((shared[n]*.79+reverberant+(m-l)*.20*fade(t,.1,.5)*Math.exp(-t*.52))*.98)*(1-fade(t,THUNDER-.4,THUNDER));
  }
 }
 cache.set(key,out);return out;
}
function cue(hit,config){
 const speed=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5),r=random(917+hit*6719);
 // Delay is scene seconds, giving the visible lightning a natural lead over the sound.
 return {hit,time:hit*PERIOD/speed+.44+r()*.62,variant:hit%4};
}
function cues(from,to,config){
 if(!level(config,'lightning')||to<from)return [];
 const s=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5);
 const first=Math.max(0,Math.floor((from-1.1)*s/PERIOD)),last=Math.max(first,Math.ceil(to*s/PERIOD));
 const found=[];
 for(let h=first;h<=last;h++){const c=cue(h,config);if(c.time>from&&c.time<=to)found.push(c);}
 return found;
}
function create(){
 let ctx=null,master=null,compressor=null,loops=new Map(),buffers=new Map(),shots=new Set(),lastTime=null,lastSpeed=null,live=false;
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
 function stopShots(){for(const shot of shots){try{shot.stop()}catch{}}shots.clear();}
 function setSilent(){
  live=false;lastTime=null;lastSpeed=null;if(!ctx)return;
  stopShots();gain(master.gain,0,.035);for(const v of loops.values()){v.value=0;gain(v.amp.gain,0,.035);}
 }
 async function unlock(){
  if(!ctx||ctx.state==='closed')init();
  if(ctx.state!=='running')await ctx.resume();
  if(ctx.state!=='running')throw Error('Browser audio is blocked. Click Enable sound again.');
  await prepareThunder(ctx);
  for(const key of [...buffers.keys()])if(key.startsWith('thunder-'))buffers.delete(key);
  return true;
 }
 function shot(variant,amplitude,delay=0,rate=1,offset=0){
  if(!ctx||ctx.state!=='running'||amplitude<=0||offset>=THUNDER)return;
  const data=thunder(variant);if(offset>=data[0].length/RATE)return;
  const src=ctx.createBufferSource(),amp=ctx.createGain();src.buffer=makeBuffer('thunder-'+variant,data);src.playbackRate.value=clamp(rate,.5,2);
  amp.gain.value=amplitude;src.connect(amp);amp.connect(master);shots.add(src);
  src.onended=()=>{shots.delete(src);try{src.disconnect();amp.disconnect()}catch{}};
  src.start(ctx.currentTime+Math.max(0,delay),Math.max(0,offset));
 }
 // Call with scene time on each frame; a large jump/seek never triggers skipped strikes.
 function update(config,input,time,playing=true,rate=1){
  if(!ctx||ctx.state!=='running')return;
  if(!playing){if(live)setSilent();return;}
  const mix=normalize(input),now=Math.max(0,number(time,0)),speed=number(config?.effects?.lightning?.speed,1),was=live,prev=lastTime;
  if(!live){live=true;gain(master.gain,mix.master*.85,.09);}
  else if(Math.abs(masterTarget-mix.master*.85)>.001)gain(master.gain,mix.master*.85,.09);
  masterTarget=mix.master*.85;
  for(const t of tracks){if(t.id==='lightning')continue;const target=volume(config,mix,t.id),v=target>0?ensureLoop(t.id):loops.get(t.id);if(v&&Math.abs(v.value-target)>.001){v.value=target;gain(v.amp.gain,target,.14);}}
  const thunderVolume=volume(config,mix,'lightning');
  if(thunderVolume<=0||mix.master<=0||lastSpeed!==null&&Math.abs(lastSpeed-speed)>.0001||was&&(now<prev||now-prev>.5*Math.max(1,rate)))stopShots();
  if(was&&prev!==null&&lastSpeed===speed&&now>=prev&&now-prev<=.5*Math.max(1,rate)&&thunderVolume>0&&mix.master>0){
   for(const c of cues(prev,now,config))shot(c.variant,thunderVolume,0,rate,Math.max(0,now-c.time));
  }
  lastTime=now;lastSpeed=speed;
 }
 let masterTarget=-1;
 function preview(config,input,hit,rate=1){
  if(!ctx||ctx.state!=='running')return;const mix=normalize(input),v=volume(config,mix,'lightning');
  if(v<=0||mix.master<=0)return;
  stopShots();gain(master.gain,mix.master*.85,.04);masterTarget=mix.master*.85;
  const c=cue(hit,config),speed=clamp(number(config?.effects?.lightning?.speed,1),.25,2.5),delay=Math.max(.12,c.time-hit*PERIOD/speed-.12/speed)/clamp(rate,.5,2);
  shot(c.variant,v,delay,rate);
 }
 function destroy(){setSilent();for(const v of loops.values())try{v.src.stop();v.src.disconnect();v.amp.disconnect()}catch{}loops.clear();buffers.clear();if(ctx){const c=ctx;ctx=null;void c.close().catch(()=>{});}}
 return Object.freeze({unlock,update,pause:setSilent,preview,destroy,status:()=>({available:Boolean(g.AudioContext||g.webkitAudioContext),unlocked:ctx?.state==='running',playing:live,activeSources:loops.size,thunderSources:shots.size,thunder:thunderStatus()})});
}
// Mix the same original stereo sources directly to a PCM WAV for scene editing.
function renderWav(config,input,options={}){
 const mix=normalize(input),duration=clamp(number(options.duration,30),1,60),start=Math.max(0,number(options.start,0)),n=Math.round(duration*RATE),pair=sourcePair(duration);
 for(const t of tracks){if(t.id==='lightning')continue;const v=volume(config,mix,t.id);if(v<=0)continue;const src=ambient(t.id),offset=Math.floor(start*RATE)%src[0].length;
  for(let ch=0;ch<2;ch++){const out=pair[ch],s=src[ch];for(let i=0;i<n;i++)out[i]+=s[(i+offset)%s.length]*v;}
 }
 const tv=volume(config,mix,'lightning');
 if(tv>0)for(const c of cues(Math.max(-.001,start-THUNDER),start+duration,config)){
  const source=thunder(c.variant),dest=Math.round((c.time-start)*RATE),from=Math.max(0,-dest),to=Math.min(source[0].length,n-dest);
  for(let ch=0;ch<2;ch++){const out=pair[ch],s=source[ch];for(let i=from;i<to;i++)out[i+dest]+=s[i]*tv;}
 }
 const wav=new ArrayBuffer(44+n*4),dv=new DataView(wav),txt=(p,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(p+i,s.charCodeAt(i));};
 txt(0,'RIFF');dv.setUint32(4,wav.byteLength-8,true);txt(8,'WAVE');txt(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,2,true);dv.setUint32(24,RATE,true);dv.setUint32(28,RATE*4,true);dv.setUint16(32,4,true);dv.setUint16(34,16,true);txt(36,'data');dv.setUint32(40,n*4,true);
 for(let i=0;i<n;i++){const edge=Math.min(fade(i/RATE,0,.05),1-fade(i/RATE,duration-.10,duration));for(let ch=0;ch<2;ch++){const x=Math.tanh(pair[ch][i]*mix.master*.85)*edge;dv.setInt16(44+i*4+ch*2,Math.round(clamp(x,-1,1)*32767),true);}}
 return wav;
}
g.UmtoEnvironmentAudio=Object.freeze({version:1,tracks,defaults,normalize,create,renderWav,cues,thunderCue:cue,prepareThunder,thunderStatus,sampleRate:RATE});
})(globalThis);

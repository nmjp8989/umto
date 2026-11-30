/* Dedicated Umto Environment studio; independent of characters, animals and scenes. */
(function(){
'use strict';
if(new URLSearchParams(location.search).has('missionBridge'))return;
const api=window.UmtoEnvironment,app=document.querySelector('.app'),switcher=app?.querySelector('.studio-switch'),portrait=app?.querySelector('.portrait'),customizer=app?.querySelector('.customizer');
if(!api||!switcher||!portrait||!customizer||typeof switchStudioMode!=='function')return;
const $=id=>document.getElementById(id),make=(tag,a={},txt='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(a))n.setAttribute(k,v);if(txt)n.textContent=txt;return n;};
const tab=make('button',{id:'environmentMode',type:'button',role:'tab','aria-selected':'false','aria-controls':'environmentLibrary'},'Environmental Animation');
switcher.append(tab);
const preview=make('section',{id:'environmentPreview',hidden:'','aria-label':'Environmental animation preview'});
preview.innerHTML='<div class="env-preview-heading"><div><span class="env-kicker">ENVIRONMENT STUDIO</span><h2>Atmosphere &amp; nature</h2></div><span class="env-badge">EDITABLE SVG</span></div><div id="envStage" class="env-stage"><svg xmlns="http://www.w3.org/2000/svg" id="envCanvas" viewBox="0 0 1280 800" role="img" aria-label="Animated landscape and environmental effects"></svg></div><div class="env-transport"><button id="envPlay" type="button" class="env-primary">Pause</button><button id="envReset" type="button">Reset time</button><label>Playback <select id="envPlayback"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><span id="envTime" class="env-time">0.0 s</span></div><div class="env-backgrounds" role="group" aria-label="Preview background"><button id="envLandscape" type="button" aria-pressed="true">Landscape</button><button id="envTransparent" type="button" aria-pressed="false">Transparent overlay</button></div><section id="envAudioPanel" class="env-audio" aria-labelledby="envAudioTitle"><div class="env-section-heading"><h3 id="envAudioTitle">Environmental sound</h3><button id="envSoundToggle" type="button" aria-pressed="false">Enable sound</button></div><p id="envSoundStatus" class="env-note" role="status">Sound starts only after you enable it.</p><label class="env-slider" for="envMasterVolume"><span>Master volume <output id="envMasterValue">64%</output></span><input id="envMasterVolume" type="range" min="0" max="100" step="1" value="64"></label><div id="envAudioTracks" class="env-audio-tracks"></div><div class="env-audio-export"><label for="envAudioDuration">WAV length <select id="envAudioDuration"><option value="10">10 s</option><option value="30" selected>30 s</option><option value="60">60 s</option></select></label><button id="envExportAudio" type="button">Export sound WAV</button></div><p class="env-note">Clouds are silent. Snow uses a quiet winter-air bed. Each strike blends the thunderclap and natural crackle at the same time, followed by a rolling decay. One Thunder volume controls the entire sound.</p><div class="env-audio-export"><button id="envListenThunder" type="button">Preview lightning + thunder</button><span id="envThunderSource" class="env-note">Thunder-Synth · local procedural audio</span></div></section><p id="envStatus" class="env-note" role="status"></p><div class="env-export"><button id="envExportSvg" type="button">Save current frame SVG</button><button id="envExportConfig" type="button">Save effect settings JSON</button><button id="envImportConfig" type="button">Load settings</button><input id="envFile" type="file" accept=".json,application/json" hidden></div><p class="env-note">SVG export saves the current editable still frame. JSON preserves the animated layer settings for reuse with the Umto Environment engine. All sound is synthesized locally, including Thunder-Synth thunderclaps and rolls. Enable sound to listen; WAV export contains the audio mix.</p>';
portrait.append(preview);
const panel=make('section',{id:'environmentLibrary',role:'tabpanel','aria-labelledby':'environmentMode',hidden:''});
panel.innerHTML='<div class="library-heading"><h2>Environmental animation</h2><p>Combine natural effects into a scene, or isolate one as a reusable layer.</p></div><div class="env-section-heading"><h3>Quick presets</h3><span>One-click combinations</span></div><div id="envPresets" class="env-presets"></div><div class="env-section-heading"><h3>Effect layers</h3><span id="envLayerCount"></span></div><div id="envEffects" class="env-effects"></div><section class="env-settings" aria-labelledby="envSelectedName"><div class="env-section-heading"><h3 id="envSelectedName">Rain settings</h3><button id="envSolo" type="button">Solo layer</button></div><p id="envSelectedDescription" class="env-note"></p><label class="env-slider" for="envIntensity"><span>Intensity <output id="envIntensityValue">52%</output></span><input id="envIntensity" type="range" min="0" max="100" step="1"></label><label class="env-slider" for="envEffectSpeed"><span>Layer speed <output id="envEffectSpeedValue">1×</output></span><input id="envEffectSpeed" type="range" min="25" max="250" step="5"></label><label id="envDirectionRow" class="env-direction" for="envDirection"><span>Direction</span><select id="envDirection"><option value="-1">Leftward</option><option value="0">Vertical</option><option value="1">Rightward</option></select></label><label id="envCloudStyleRow" class="env-direction" for="envCloudStyle" hidden><span>Cloud type</span><select id="envCloudStyle"></select></label><p id="envDirectionNote" class="env-note"></p><button id="envPreviewLightning" type="button" class="env-reset" hidden>Preview lightning strike</button><button id="envResetLayer" type="button" class="env-reset">Reset selected layer</button></section><p class="env-note">Tip: switch to Transparent overlay and solo an effect to export an isolated layer. Rain, snow, leaves and wind can be layered over clouds and water.</p>';
customizer.append(panel);
const icons={
 snow:'<g stroke="#83aab9" stroke-width="1.7" stroke-linecap="round" fill="none"><path d="M24 3V32M11 10l26 15M37 10L11 25M19 7l5 4 5-4M19 28l5-4 5 4M12 15l6 0-2-5M36 20l-6 0 2 5M36 15l-6 0 2-5M12 20l6 0-2 5"/></g><g fill="#a9c7d1"><circle cx="5" cy="7" r="2"/><circle cx="44" cy="29" r="2"/></g>',
 rain:'<path d="M18 7c-7 0-10 5-10 9h25c0-5-4-9-9-9-1-3-5-4-6 0Z" fill="#aac4ca" stroke="#86a6b2" stroke-width="1.2"/><path d="M13 20l-4 8m12-8-4 8m12-8-4 8m12-8-4 8" stroke="#679eb5" stroke-width="2" stroke-linecap="round"/>',
 wind:'<g fill="none" stroke="#77a59a" stroke-width="2" stroke-linecap="round"><path d="M5 12h25q8 0 8-5q-1-4-5-3"/><path d="M3 19h33q7 0 7 5q0 4-5 4"/><path d="M8 26h18q6 0 6 5"/></g>',
 water:'<path d="M1 14q8-5 16 0t16 0t16 0v16H1Z" fill="#86b7bb"/><g fill="none" stroke="#eef2db" stroke-width="1.5" stroke-linecap="round"><path d="M4 20q5-2 11 0t12 0"/><path d="M18 26q7-2 15 0t11-1"/></g>',
 leaves:'<g stroke="#946949" stroke-width=".75"><path d="M10 5Q24 7 22 19Q13 28 7 17Q5 10 10 5Z" fill="#d09a56"/><path d="M33 12Q45 16 40 27Q31 32 26 24Q27 16 33 12Z" fill="#bb744b"/></g><g stroke="#f2d4a1" stroke-width="1" fill="none"><path d="M11 9l7 14m11-1 9-8"/></g>',
 clouds:'<path d="M5 25Q0 18 9 14Q11 6 20 9Q26 1 34 9Q42 9 43 17Q50 19 45 25Z" fill="#f4f2e6" stroke="#a8bac0" stroke-width="1.4"/><path d="M8 25h36" stroke="#a3b9be" stroke-width="2" opacity=".7"/>',
 lightning:'<path d="M7 8Q12 2 22 5Q32 0 39 8Q46 10 44 17H4Q1 10 7 8Z" fill="#899eaf"/><path d="M25 9l-9 14h8l-5 11 16-17h-9l5-8Z" fill="#f4ce7f" stroke="#cfa559" stroke-width="1"/>'
};
const icon=id=>'<svg viewBox="0 0 50 36" aria-hidden="true">'+icons[id]+'</svg>';
let config=api.preset('shower'),selected='rain',presetId='shower',active=false,playing=false,raf=0,last=0,time=0,playback=1,lastTimeLabel=-1;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,canvas=$('envCanvas'),effect=api.create(canvas,config);
const audioApi=window.UmtoEnvironmentAudio,sound=audioApi?.create(),audioRows=new Map();
let mix=audioApi?.defaults(),soundEnabled=false,soundBusy=false,soundRequest=0;
const storageKey='umto-environment-config-v1';
const mixKey='umto-environment-audio-v1';
if(audioApi)try{const saved=localStorage.getItem(mixKey);if(saved)mix=audioApi.normalize(JSON.parse(saved));}catch{}
function persistMix(){if(!audioApi)return;try{localStorage.setItem(mixKey,JSON.stringify(mix));}catch{}}
function audioStatus(message){
 if(!sound)return;
 $('envSoundToggle').setAttribute('aria-pressed',String(soundEnabled));
 $('envSoundToggle').textContent=soundBusy?'Enabling…':soundEnabled?'Mute sound':'Enable sound';
 $('envSoundToggle').disabled=soundBusy;
 const thunder=audioApi.thunderStatus();$('envThunderSource').textContent=thunder.state==='ready'?'Thunder-Synth · 4 combined crackling thunder variations ready.':thunder.state==='generating'?'Generating thunder locally…':thunder.state==='unavailable'?'Thunder-Synth unavailable · refresh the page.':'Thunder-Synth · local procedural audio';
 $('envSoundStatus').textContent=message||(soundEnabled?(playing?'Sound enabled · follows active animation layers.':'Sound enabled · press Play to listen. Preview thunder separately.'):'Sound muted · enable to listen.');
}
function syncMix(){
 if(!audioApi)return;
 $('envMasterVolume').value=Math.round(mix.master*100);$('envMasterValue').textContent=Math.round(mix.master*100)+'%';
 for(const [id,row] of audioRows){const v=mix.tracks[id],effectConfig=config.effects[id],on=Boolean(effectConfig?.enabled&&effectConfig.intensity>0);
  row.input.checked=v.enabled;row.range.value=Math.round(v.volume*100);row.output.textContent=Math.round(v.volume*100)+'%';row.wrap.dataset.active=String(on);row.indicator.textContent=on?'Active':'Layer off';
 }
}
function updateSound(){if(sound&&soundEnabled&&active&&playing&&!document.hidden)sound.update(config,mix,time,true,playback);}
if(audioApi&&sound){
 for(const t of audioApi.tracks){
  const wrap=make('div',{class:'env-audio-track','data-active':'false'}),head=make('div',{class:'env-audio-track-head'}),checkLabel=make('label',{class:'env-audio-check'}),input=make('input',{type:'checkbox','aria-label':'Enable '+t.label+' sound'}),name=make('strong',{},t.label),indicator=make('small',{},'Layer off'),rangeRow=make('div',{class:'env-audio-range'}),range=make('input',{type:'range',min:'0',max:'100',step:'1','aria-label':t.label+' volume'}),output=make('output',{},'');
  checkLabel.append(input,name);head.append(checkLabel,indicator);rangeRow.append(range,output);wrap.append(head,rangeRow);$('envAudioTracks').append(wrap);
  input.onchange=()=>{mix.tracks[t.id].enabled=input.checked;syncMix();persistMix();updateSound();};
  range.oninput=()=>{mix.tracks[t.id].volume=Number(range.value)/100;syncMix();persistMix();updateSound();};
  audioRows.set(t.id,{wrap,input,range,output,indicator});
 }
 $('envMasterVolume').oninput=()=>{mix.master=Number($('envMasterVolume').value)/100;syncMix();persistMix();updateSound();};
 $('envSoundToggle').onclick=async()=>{
  if(soundEnabled){soundEnabled=false;++soundRequest;sound.pause();audioStatus();return;}
  const token=++soundRequest;let failure='';soundBusy=true;audioStatus('Starting browser audio…');
  try{await sound.unlock();if(token!==soundRequest||!active||document.hidden){sound.pause();return;}soundEnabled=true;updateSound();}
  catch(e){soundEnabled=false;failure=e.message;}
  finally{soundBusy=false;if(token===soundRequest)audioStatus(failure);}
 };
 $('envListenThunder').onclick=async()=>{
  if(soundBusy)return;
  if(!soundEnabled){await $('envSoundToggle').onclick();if(!soundEnabled)return;}
  if(!active||document.hidden)return;
  selected='lightning';config.effects.lightning.enabled=true;if(!config.effects.lightning.intensity)config.effects.lightning.intensity=.65;
  if(!mix.tracks.lightning.enabled||mix.tracks.lightning.volume===0||mix.master===0){sync();$('envSoundStatus').textContent='Unmute Thunder and raise its volume in the mixer to hear the preview.';return;}
  $('envPreviewLightning').click();
 };
 $('envExportAudio').onclick=async()=>{
  const button=$('envExportAudio');button.disabled=true;
  try{const duration=Number($('envAudioDuration').value)||30;if(config.effects.lightning?.enabled&&mix.tracks.lightning.enabled){await audioApi.prepareThunder();audioStatus();}const raw=audioApi.renderWav(config,mix,{duration,start:0});download(raw,'umto-environment-'+duration+'s.wav','audio/wav');}
  catch(e){$('envSoundStatus').textContent='Audio export failed: '+e.message;}
  finally{button.disabled=false;}
 };
 syncMix();
}else{$('envAudioPanel').hidden=true;}
try{const raw=localStorage.getItem(storageKey);if(raw){const v=JSON.parse(raw);if(v?.version===1){config=api.normalize(v);presetId=null;}}}catch{}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(config))}catch{}}
const presetButtons=new Map(),layerButtons=new Map(),layerChecks=new Map();
for(const style of api.cloudStyles){$('envCloudStyle').append(make('option',{value:style.id},style.name));}
for(const p of api.presets){const b=make('button',{type:'button','aria-pressed':'false'},p.name);b.onclick=()=>{const backdrop=config.backdrop;config=api.preset(p.id);config.backdrop=backdrop;presetId=p.id;selected=Object.keys(p.effects)[0];sync();persist();};$('envPresets').append(b);presetButtons.set(p.id,b);}
for(const e of api.effects){
 const row=make('div',{class:'env-layer','data-effect':e.id}),b=make('button',{type:'button',class:'env-layer-select','aria-pressed':'false'}),graphic=make('span',{class:'env-effect-icon'}),copy=make('span',{class:'env-layer-copy'}),title=make('strong',{},e.name),desc=make('small',{},e.description),toggle=make('label',{class:'env-toggle',title:'Enable '+e.name}),input=make('input',{type:'checkbox','aria-label':'Enable '+e.name}),dot=make('span',{'aria-hidden':'true'});
 graphic.innerHTML=icon(e.id);copy.append(title,desc);b.append(graphic,copy);toggle.append(input,dot);row.append(b,toggle);$('envEffects').append(row);
 b.onclick=()=>{selected=e.id;if(!config.effects[e.id].enabled){config.effects[e.id].enabled=true;presetId=null;}sync();persist();};
 input.onchange=()=>{config.effects[e.id].enabled=input.checked;selected=e.id;presetId=null;sync();persist();};layerButtons.set(e.id,b);layerChecks.set(e.id,input);
}
function paint(){effect.paint(time,config);updateSound();const rounded=Math.floor(time*10);if(rounded!==lastTimeLabel){lastTimeLabel=rounded;$('envTime').textContent=time.toFixed(1)+' s';}}
function sync(){
 for(const [id,b] of presetButtons)b.setAttribute('aria-pressed',String(id===presetId));
 for(const e of api.effects){const b=layerButtons.get(e.id),on=config.effects[e.id].enabled;b.setAttribute('aria-pressed',String(selected===e.id));b.parentElement.dataset.enabled=String(on);layerChecks.get(e.id).checked=on;}
 const meta=api.effects.find(e=>e.id===selected),v=config.effects[selected];
 $('envSelectedName').textContent=meta.name+' settings';$('envSelectedDescription').textContent=meta.description;
 $('envIntensity').value=Math.round(v.intensity*100);$('envIntensityValue').textContent=Math.round(v.intensity*100)+'%';
 $('envEffectSpeed').value=Math.round(v.speed*100);$('envEffectSpeedValue').textContent=v.speed.toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'×';
 $('envCloudStyleRow').hidden=selected!=='clouds';$('envCloudStyle').value=config.effects.clouds.style;
 $('envPreviewLightning').hidden=selected!=='lightning';$('envDirectionRow').hidden=selected==='lightning';$('envDirection').value=String(v.direction);$('envDirection').querySelector('[value="0"]').disabled=!['rain','snow','leaves'].includes(selected);
 $('envDirectionNote').textContent=selected==='lightning'?'Branching strikes illuminate nearby clouds and fade naturally. Preview a strike without waiting for the next interval.':selected==='wind'?'Wind bends the tree and reeds in the landscape and adds drifting gusts.':selected==='water'?'Currents follow the river bend; leftward flows downstream, rightward reverses it. Rain adds expanding water ripples.':selected==='rain'?'Direction changes the slant of falling drops.':selected==='snow'?'Snow drifts at three depths. Intensity adds seasonal snow cover in landscape mode.':selected==='leaves'?'Direction changes sideways drift.':(api.cloudStyles.find(s=>s.id===config.effects.clouds.style)?.description||'')+' Intensity controls cloud coverage; direction and speed control the drift.';
 const count=api.effects.filter(e=>config.effects[e.id].enabled).length;
 $('envLayerCount').textContent=count+' / '+api.effects.length+' enabled';syncMix();
 $('envLandscape').setAttribute('aria-pressed',String(config.backdrop==='landscape'));$('envTransparent').setAttribute('aria-pressed',String(config.backdrop==='transparent'));
 $('envStage').classList.toggle('transparent',config.backdrop==='transparent');
 $('envStatus').textContent=count?count+' active '+(count===1?'layer':'layers')+' · '+(config.backdrop==='landscape'?'landscape preview':'transparent SVG overlay'):'No layers enabled · choose an effect or preset.';
 paint();
}
function stop(){playing=false;if(sound)sound.pause();if(soundEnabled)audioStatus();if(raf)cancelAnimationFrame(raf);raf=0;last=0;$('envPlay').textContent='Play';}
function tick(now){raf=0;if(!active||!playing||document.hidden)return;if(last)time+=Math.min(.1,Math.max(0,(now-last)/1000))*playback;last=now;paint();raf=requestAnimationFrame(tick);}
function start(){if(!active||playing)return;playing=true;last=0;$('envPlay').textContent='Pause';if(soundEnabled){audioStatus();updateSound();}if(!document.hidden)raf=requestAnimationFrame(tick);}
$('envPlay').onclick=()=>playing?stop():start();$('envReset').onclick=()=>{if(sound)sound.pause();time=0;last=0;paint();};$('envPlayback').onchange=()=>{playback=Number($('envPlayback').value)||1;};
function adjust(key,value){config.effects[selected][key]=value;presetId=null;sync();persist();}
$('envIntensity').oninput=()=>adjust('intensity',Number($('envIntensity').value)/100);
$('envEffectSpeed').oninput=()=>adjust('speed',Number($('envEffectSpeed').value)/100);
$('envDirection').onchange=()=>adjust('direction',Number($('envDirection').value));
$('envCloudStyle').onchange=()=>{config.effects.clouds.style=$('envCloudStyle').value;presetId=null;sync();persist();};
$('envSolo').onclick=()=>{for(const e of api.effects)config.effects[e.id].enabled=e.id===selected;presetId=null;sync();persist();};
$('envPreviewLightning').onclick=()=>{
 config.effects.lightning.enabled=true;if(config.effects.lightning.intensity===0)config.effects.lightning.intensity=.65;
 const speed=config.effects.lightning.speed,period=api.lightningPeriod;
 // Seek to the next strike. When paused/reduced-motion, show its bright still frame.
 const cycle=Math.floor(time*speed/period)+1;if(sound)sound.pause();time=(cycle*period+(playing?.015:.12))/speed;last=0;
 presetId=null;sync();persist();if(soundEnabled&&!playing)sound.preview(config,mix,cycle,playback);
};
$('envResetLayer').onclick=()=>{const enabled=config.effects[selected].enabled;config.effects[selected]={...api.defaults().effects[selected],enabled};presetId=null;sync();persist();};
function backdrop(value){config.backdrop=value;sync();persist();}
$('envLandscape').onclick=()=>backdrop('landscape');$('envTransparent').onclick=()=>backdrop('transparent');
function download(raw,name,type){const url=URL.createObjectURL(new Blob([raw],{type})),a=make('a',{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
$('envExportSvg').onclick=()=>{const clone=canvas.cloneNode(true);clone.setAttribute('width','1280');clone.setAttribute('height','800');clone.setAttribute('xmlns','http://www.w3.org/2000/svg');clone.removeAttribute('id');clone.setAttribute('aria-label','Umto environmental animation frame');download(new XMLSerializer().serializeToString(clone),'umto-environment-frame.svg','image/svg+xml');};
$('envExportConfig').onclick=()=>download(JSON.stringify({...api.normalize(config),audio:audioApi?audioApi.normalize(mix):undefined,previewTime:Math.round(time*1000)/1000},null,2),'umto-environment-settings.json','application/json');
$('envImportConfig').onclick=()=>$('envFile').click();
$('envFile').onchange=async()=>{const f=$('envFile').files?.[0];if(!f)return;try{if(f.size>100000)throw Error('Settings file is too large');const data=JSON.parse(await f.text());if(data.version!==1||!data.effects||typeof data.effects!=='object')throw Error('Not an Umto environment settings file');stop();config=api.normalize(data);if(audioApi&&data.audio){mix=audioApi.normalize(data.audio);persistMix();}time=Math.max(0,Math.min(1e7,Number(data.previewTime)||0));presetId=null;sync();persist();}catch(e){$('envStatus').textContent='Could not load settings: '+e.message;}finally{$('envFile').value='';}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(sound)sound.pause();if(raf)cancelAnimationFrame(raf);raf=0;last=0;}else if(active&&playing&&!raf){last=0;updateSound();raf=requestAnimationFrame(tick);}});
const previous=switchStudioMode;
switchStudioMode=function(requested){
 if(requested==='environment'){
  if(active)return;
  previous('characters');active=true;libraryMode='environment';app.classList.add('environment-screen');preview.hidden=false;panel.hidden=false;
  for(const b of switcher.querySelectorAll('[role="tab"]'))b.setAttribute('aria-selected',String(b===tab));
  sync();if(!reduced)start();else stop();
 }else{
  if(active){active=false;++soundRequest;soundBusy=false;stop();app.classList.remove('environment-screen');preview.hidden=true;panel.hidden=true;tab.setAttribute('aria-selected','false');}
  previous(requested);
 }
};
tab.onclick=()=>switchStudioMode('environment');
sync();stop();
if(new URLSearchParams(location.search).get('studio')==='environment')switchStudioMode('environment');
window.UmtoEnvironmentStudio=Object.freeze({open:()=>switchStudioMode('environment'),status:()=>({active,playing,time,selected,config:api.normalize(config),audio:{enabled:soundEnabled,mix:audioApi?.normalize(mix),...sound?.status()}}),setConfig:value=>{config=api.normalize(value);presetId=null;sync();persist();},seek:seconds=>{stop();time=Math.max(0,Math.min(1e7,Number(seconds)||0));paint();}});
})();

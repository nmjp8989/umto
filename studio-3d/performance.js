import {expression,expressions,shapes,sampleSpeech,clamp} from './acting.js';
import {demo} from './simran-voice.js';
import {line,recording} from './punjabi.js';

const el=id=>document.getElementById(id);
export function facialControls(onSpeech,female=false){
  const sample=t=>sampleSpeech(t,female?demo.track:undefined);
  const sound=el('voice'),mood=el('expression'),shape=el('articulation');
  for(const name of Object.keys(expressions))mood.add(new Option(name,name));
  for(const name of Object.keys(shapes))shape.add(new Option(name,name));
  const initial=female?'Gentle smile':'Smile';
  mood.value=initial;
  el('smile').setAttribute('aria-pressed',String(!female));
  el('line').textContent=female?demo.line:line;
  sound.src=female?demo.recording:recording;
  const manual={};
  let from=expression(initial),target=from,changed=0,following=false;
  function weights(t){
    const a=clamp((t-changed)/230),mix=a*a*(3-2*a);
    if(mix===1)return target;
    const result={};
    for(const key in target)result[key]=from[key]+(target[key]-from[key])*mix;
    return result;
  }
  function select(name){
    from=weights(performance.now());
    changed=performance.now();
    mood.value=name;
    target=expression(name,+el('strength').value/100);
    for(const button of el('mood').children)button.setAttribute('aria-pressed',button.textContent===name);
  }
  const manualFields=['leftSmile','rightSmile','leftBrow','rightBrow','gaze','up'];
  for(const key of manualFields){
    const input=el(key);
    input.oninput=()=>{
      if(input.value==='0')delete manual[key];
      else manual[key]=+input.value/100;
    };
  }
  function clear(){
    for(const key of manualFields){el(key).value=0;delete manual[key]}
    el('strength').value=100;
    shape.value='';
    select(mood.value);
  }
  el('clear-face').onclick=clear;
  mood.onchange=()=>select(mood.value);
  el('strength').oninput=()=>select(mood.value);
  shape.onchange=()=>{sound.pause();following=false};
  sound.onplay=()=>{
    following=true;shape.value='';
    onSpeech();
    el('talk').textContent='Pause';
    el('talk').setAttribute('aria-pressed','true');
  };
  sound.onpause=()=>{
    el('talk').textContent='Talk';
    el('talk').setAttribute('aria-pressed','false');
  };
  sound.onseeking=()=>{following=true;shape.value=''};
  sound.onended=()=>{following=false;select(mood.value)};
  function stop(){sound.pause();following=false;shape.value=''}
  el('rest').onclick=()=>{stop();select('Rest')};
  el('smile').onclick=()=>{stop();select('Smile')};
  el('talk').onclick=()=>{
    if(!sound.paused)return sound.pause();
    sound.play().catch(()=>el('note').textContent='Use the audio player to start the dialogue.');
  };
  return {
    reset(){stop();clear();select(initial)},
    get name(){return mood.value},
    sample(now){
      const speech=following?sample(sound.currentTime):shapes[shape.value];
      const pose=weights(now);
      return {expression:pose,speech,manual,previousOpen:following?sample(Math.max(0,sound.currentTime-.085))[0]:undefined};
    }
  };
}

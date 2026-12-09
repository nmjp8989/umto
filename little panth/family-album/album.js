'use strict';

const $=selector=>document.querySelector(selector);
const picture=$('#picture');
const camera=new DeliveryCamera(picture);
const cast=$('#cast');
const choices=$('.choices');
const next=$('#next');
const listen=$('#listen');
const connection=$('.connection');
const progress=$('.progress');
const targets=[...choices.querySelectorAll('button')];
const voice=new Audio();
voice.preload='auto';
const shots={
 welcome:{preset:'establishing',cut:true},
 introductions:{preset:'two-shot',width:1190,focus:{x:640,y:366},motion:'dolly',duration:520},
 choice:{preset:'wide',cut:true},
 answer:{preset:'wide',cut:true},
 closing:{preset:'establishing',cut:true}
};
const rounds=[
 {cue:'q1',order:['bhua','massi'],answer:'bhua',lesson:'bhua'},
 {cue:'q2',order:['bhua','massi'],answer:'massi',lesson:'massi'},
 {cue:'q3',order:['massi','bhua'],answer:'bhua',lesson:'bhua'},
 {cue:'q4',order:['massi','bhua'],answer:'massi',lesson:'massi'},
 {cue:'q5',order:['bhua','massi'],answer:'bhua',lesson:'nand'},
 {cue:'q6',order:['massi','bhua'],answer:'bhua',lesson:'nand'}
];
const paths={
 bhua:['ਸਿਦਕ','ਪਾਪਾ','ਪਾਪਾ ਦੀ ਭੈਣ','ਭੂਆ'],
 massi:['ਸਿਦਕ','ਮੰਮੀ','ਮੰਮੀ ਦੀ ਭੈਣ','ਮਾਸੀ'],
 nand:['ਮੰਮੀ','ਉਨ੍ਹਾਂ ਦੇ ਪਤੀ','ਪਤੀ ਦੀ ਭੈਣ','ਨਣਦ']
};
const introByRound={1:['bhua','massi'],5:['nand']};
let lines,voiced=new Set(),index=-1,phase='welcome',actors={},motionFrame=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

function showCopy(pa,en){
 $('#prompt').textContent=pa;
 $('#translation').textContent=en;
}
function setButton(button,pa,en){
 button.replaceChildren(document.createTextNode(pa+' '));
 const label=document.createElement('span');label.lang='en';label.textContent=en;button.append(label);
}
function drawActors(placements){
 cast.replaceChildren();actors={};
 for(const [id,x,y,height] of placements){
  const actor=document.createElementNS('http://www.w3.org/2000/svg','image');
  actor.classList.add('actor');
  actor.setAttribute('x',x-height*300/639/2);actor.setAttribute('y',y-height);
  actor.setAttribute('width',height*300/639);actor.setAttribute('height',height);
  cast.append(actor);actors[id]=actor;
  pose(id,'rest');
 }
}
function pose(id,frame){
 actors[id]?.setAttribute('href','./art/'+id+'-'+frame+'.webp');
}
function pair(round){
 drawActors(round.order.map((id,i)=>[id,i?835:445,705,625]));
}
function frameCamera(now){
 camera.update(now,null,document.hidden);
 requestAnimationFrame(frameCamera);
}
function drawProgress(){
 for(let dot=0;dot<progress.children.length;dot++){
  const node=progress.children[dot];
  node.classList.toggle('done',dot<index||phase==='complete'||(dot===index&&phase==='correct'));
  if(dot===index&&phase!=='complete')node.setAttribute('aria-current','step');
  else node.removeAttribute('aria-current');
 }
}
function play(cue,speaker){
 cancelAnimationFrame(motionFrame);
 voice.pause();
 if(!voiced.has(cue)){
  if(speaker)pose(speaker,'explain');
  return Promise.resolve();
 }
 voice.src='./audio/'+cue+'.mp3';
 return new Promise(resolve=>{
  function end(){
   cancelAnimationFrame(motionFrame);
   if(speaker)pose(speaker,'rest');
   voice.onended=voice.onerror=null;
   resolve();
  }
  function mouth(){
   if(!voice.paused&&speaker)pose(speaker,Math.floor(voice.currentTime*7)%2?'talk':'explain');
   motionFrame=requestAnimationFrame(mouth);
  }
  voice.onended=voice.onerror=end;
  voice.play().then(()=>{if(speaker&&!reduced.matches)mouth();}).catch(end);
 });
}
async function introduce(cue){
 const id=cue==='nand'?'mum':cue;
 showCopy(lines[cue].pa,lines[cue].en);
 pose(id,'explain');
 if(!voiced.has(cue))return;
 await play(cue,id);
}
function readyChoices(){
 camera.cue(shots.choice);
 choices.hidden=false;
 targets.forEach(button=>{button.disabled=false;delete button.dataset.correct});
 listen.hidden=false;
 next.hidden=true;
 phase='choice';
}
async function ask(round){
 phase='prompt';
 showCopy(lines[round.cue].pa,lines[round.cue].en);
 pair(round);
 camera.cue(shots.choice);
 choices.hidden=false;
 targets.forEach(button=>{button.disabled=true;delete button.dataset.correct});
 await play(round.cue);
 readyChoices();
}
async function startRound(){
 index++;
 if(index>=rounds.length){
  phase='complete';choices.hidden=true;connection.hidden=true;listen.hidden=true;
  drawProgress();camera.cue(shots.closing);
  drawActors([['pinky',300,704,530],['massi',515,700,630],['bhua',750,700,630],['tinku',986,700,521]]);
  showCopy('ਪਰਿਵਾਰ ਦੀ ਤਸਵੀਰ ਤਿਆਰ ਹੈ!','The family photo is ready!');
  setButton(next,'ਫੇਰ ਖੇਡੋ','Play again');next.hidden=false;next.disabled=false;
  return;
 }
 phase='starting';drawProgress();connection.hidden=true;$('#message').hidden=true;
 next.hidden=true;listen.hidden=true;choices.hidden=true;
 const round=rounds[index],lesson=introByRound[index+1];
 if(lesson){
  phase='introduction';
  camera.cue(shots.introductions);
  if(lesson[0]==='nand')drawActors([['mum',445,705,625],['bhua',835,705,625]]);
  else pair(round);
  let step=0;
  async function showIntroduction(){
   next.disabled=true;
   await introduce(lesson[step]);
   setButton(next,step===lesson.length-1?'ਸਵਾਲ ਸੁਣੋ':'ਅੱਗੇ',step===lesson.length-1?'Hear question':'Next');
   next.hidden=false;next.disabled=false;
  }
  introductionNext=async()=>{
   step++;
   if(step<lesson.length)await showIntroduction();
   else await ask(round);
  };
  await showIntroduction();
 }else await ask(round);
}
let introductionNext=null;
async function choose(position){
 if(phase!=='choice')return;
 const round=rounds[index],selected=round.order[position];
 phase='feedback';listen.hidden=true;targets.forEach(button=>button.disabled=true);
 if(selected!==round.answer){
  $('#message').hidden=false;
  $('#message').textContent=(selected==='bhua'?'ਇਹ ਪਾਪਾ ਦੀ ਭੈਣ ਹੈ।':'ਇਹ ਮੰਮੀ ਦੀ ਭੈਣ ਹੈ।')+' ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।';
  await introduce(selected);
  showCopy(lines[round.cue].pa,lines[round.cue].en);
  readyChoices();
  targets[1-position].focus({preventScroll:true});
  return;
 }
 phase='correct';
 camera.cue(shots.answer);
 targets[position].dataset.correct='true';
 actors[round.order[1-position]].classList.add('dim');
 pose(selected,'happy');
 $('#message').hidden=true;
 drawProgress();
 connection.replaceChildren(...paths[round.lesson].map(term=>{
  const item=document.createElement('li');item.textContent=term;return item;
 }));
 connection.hidden=false;
 const cue='yes_'+round.lesson;
 showCopy(lines[cue].pa,lines[cue].en);
 setButton(next,'ਅੱਗੇ','Next');
 next.hidden=false;next.disabled=true;
 await play(cue);
 next.disabled=false;
 next.focus({preventScroll:true});
}
targets.forEach((button,i)=>button.addEventListener('click',()=>choose(i)));
listen.addEventListener('click',async()=>{
 if(phase!=='choice')return;
 phase='prompt';targets.forEach(button=>button.disabled=true);listen.disabled=true;
 await play(rounds[index].cue);
 listen.disabled=false;readyChoices();
});
next.addEventListener('click',async()=>{
 if(phase==='introduction')return introductionNext();
 if(phase==='welcome'){
  next.disabled=true;
  await play('welcome');
 }else if(phase==='complete')index=-1;
 else if(phase!=='correct')return;
 await startRound();
});
async function load(){
 camera.cue(shots.welcome);
 requestAnimationFrame(frameCamera);
 drawActors([['pinky',477,702,535],['tinku',803,696,548]]);
 for(let i=0;i<rounds.length;i++){
  const step=document.createElement('li');step.setAttribute('aria-label',`Question ${i+1}`);progress.append(step);
 }
 const response=await fetch('./dialogue.json');
 if(!response.ok)throw new Error('Dialogue unavailable');
 lines=(await response.json()).lines;
 try{
  const manifest=await fetch('./audio/generation-manifest.json');
  if(manifest.ok)voiced=new Set(Object.entries(await manifest.json()).filter(([id,take])=>lines[id]?.pa===take.text).map(([id])=>id));
 }catch{}
 next.disabled=false;
}
load().catch(error=>{console.error(error);showCopy('ਐਲਬਮ ਨਹੀਂ ਖੁੱਲ੍ਹੀ।','The album could not open. Reload the page to try again.');});

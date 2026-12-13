import {motions,restore,importFile} from './motion-bank.js?v=23';
import {savedCast,saveCharacter} from './cast.js?v=19';
import {simran,femaleBuilds,colourways} from './simran.js?v=19';
import {builds} from './builds.js?v=19';
import {facialControls} from './performance.js?v=8';
import {inkPass} from './toon.js?v=8';
import * as T from './vendor/three.module.min.js';
import {character} from './body.js?v=28';
import {dispose} from './geometry.js?v=3';

import {faces,labels,faceKeys as baseKeys} from './identities.js';
const extraFaceKeys=['bead','lidCurve','lidHeight','lidBalance','browSlope','earWidth','earAngle','cupid','crease','foreheadLines'];
const faceKeys=[...baseKeys,...extraFaceKeys];
Object.assign(labels,{bead:"Bead eyes",lidCurve:'Lid curve',lidHeight:'Eye opening',lidBalance:'Lid balance',browSlope:'Brow tilt',earWidth:'Ear width',earAngle:'Ear angle',cupid:'Cupid’s bow',crease:'Smile / eye lines',foreheadLines:'Frown / forehead lines'});
const el=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
import {kaurFamily} from './kaur.js';
import {family} from './family.js';
const male=globalThis.UmtoMalkiat;
const children=['kid','baby'].map(id=>{
  const baby=id==='baby';
  return {id,name:baby?'Baby':'Kid',changes:{...male.changes,youth:id,bodyType:'compact',
    cut:baby?'crop':'curls',headwear:'none',beard:'none',moustache:'none',watch:false,
    shirtColour:baby?'#e79a47':'#3886aa',top:'tee',headSize:baby?108:104,
    faceWidth:baby?1.08:1,eyeSize:baby?1:.67,browWeight:-.85,noseWidth:.77,
    noseBridge:-.9,chinLength:-.75,mouthWidth:-.38,cheekbones:.6}};
});
children.push({id:'teen',name:'Teen',changes:{...children[0].changes,youth:'teen',bodyType:'wiry',headSize:98,cut:'quiff',eyeSize:.24}},
  {id:'elder',name:'Elder',changes:{...male.changes,bodyType:'compact',ageDetail:1,foreheadLines:.67,crease:1,beardColour:'#c1beb6',moustacheColour:'#c1beb6',beard:'rounded',headwear:'golPagg'}});
const clayFamily=family(male,simran);
const groups=[['Originals',[male,simran,...children]],['Clay family',clayFamily],['Kaur family',kaurFamily(male,simran)]];
const cast=groups.flatMap(([,members])=>members);
const preset=cast.find(item=>item.id===params.get('character'))||male;
const female=!!preset.changes.female;
const youth=preset.changes.youth;
for(const item of cast.slice(2))el('character').add(new Option(item.name,item.id));
const types=female?femaleBuilds:builds;
const keys=female?['skinColour','headwearColour','hairColour','shirtColour','trouserColour','shoeColour','keskiColour','trimColour']:globalThis.UmtoPaletteKeys;
const extras={
  glasses:['Glasses',{none:'None',round:'Round',square:'Square',shades:'Sunglasses'}],
  earrings:['Earrings',{none:'None',stud:'Studs',hoop:'Hoops',...(female?{jhumka:'Jhumka'}:{})}],
  necklace:['Necklace',{none:'None',pendant:'Pendant',khanda:'Khanda',pearls:'Pearls'}],
  kara:['Kara',{none:'None',steel:'Steel',gold:'Gold'}],
  footwear:['Shoes',{auto:'Original',trainer:'Trainers',loafer:'Loafers',jutti:'Jutti'}],
  ...female?{}:{bottom:['Pants',{auto:'Match top',jeans:'Jeans',plain:'Pajama',cargo:'Cargo'}]}
};
for(const [key,[title,items]] of Object.entries(extras)){
  const row=document.createElement('label'),menu=document.createElement('select');
  menu.id=key;
  for(const [id,name] of Object.entries(items))menu.add(new Option(name,id));
  row.hidden=true;row.append(title,menu);el('savedCast').after(row);
}
const selectors=[...Object.keys(extras),'headwear','shastar','finish','bodyType',...(female?['suit','hair']:['beard','cut','moustache','top'])];
el('character').value=preset.id;
el('character').onchange=e=>{
  const next=new URL(location.href);
  next.search=new URLSearchParams({character:e.target.value});
  location.assign(next);
};
if(female){
  el('menswear').hidden=true;
  el('wardrobe').hidden=false;
  el('folded').hidden=false;
  el('movement').children[1].textContent='Walk';
  for(const [name,shirtColour,trouserColour,headwearColour,keskiColour,trimColour] of colourways){
    const tile=document.createElement('button');
    tile.title=name;
    tile.setAttribute('aria-label',name);
    tile.style.background='linear-gradient(115deg,'+shirtColour+' 48%,'+trimColour+' 48% 55%,'+headwearColour+' 55%)';
    tile.onclick=()=>{
      Object.assign(config,{shirtColour,trouserColour,headwearColour,keskiColour,trimColour});
      sync();
    };
    el('colourways').append(tile);
  }
  el('beardRow').hidden=true;
  const covering=el('headwear');
  covering.replaceChildren();
  for(const [id,label] of [['none','Hair only'],['shoulders','Shoulder chunni'],['chunni','Chunni'],['keski','Keski'],['keskiCross','Crossed keski'],['keskiRaised','Raised keski'],['layered','Keski + chunni']])covering.add(new Option(label,id));
  el('wardrobe').prepend(covering.parentElement);
  el('beardRow').parentElement.hidden=true;
}
const storage='umto.3d.'+preset.id+'.1';
const dumallas={dumalla:'Classic dumalla',dumallaSlant:'Side slant',dumallaBack:'Back slant',dumallaTall:'Tall dumalla',dumallaRound:'Round dumalla'};
const isDumalla=id=>Object.hasOwn(dumallas,id);
const hats=el('headwear');
const anchor=[...hats.options].find(o=>o.value===(female?'keski':'parnaCasual'));
for(const [id,title] of Object.entries(dumallas))hats.add(new Option(title,id),anchor);
const defaults={glasses:'none',earrings:female?'jhumka':'none',kara:'none',necklace:'none',bottom:'auto',footwear:'auto',shastar:'none',fiftyColour:'#f2e7ce',cut:'swept',top:'vest',...Object.fromEntries(Object.keys(labels).map(k=>[k,0])),id:preset.id,finish:'toon',asymmetry:0,eyeSpacing:0,noseBridge:0,cheekbones:0,build:1,faceWidth:1,noseWidth:1,beardLength:1,watch:true,...preset.changes};
defaults.moustacheColour??=defaults.beardColour||'#241b17';
defaults.eyeColour??='#563123';
defaults.browColour??=defaults.hairColour&&female?defaults.hairColour:defaults.beardColour||'#38241e';
const palette=[...new Set([...keys,...(female||youth?[]:['moustacheColour']),'eyeColour','browColour','fiftyColour'])];
const config={...defaults};
let current=savedCast().find(x=>x.id===params.get('model')&&x.look.id===preset.id);
function refreshCast(){
  const menu=el('savedModel');
  menu.replaceChildren(new Option('Current look',''));
  for(const entry of savedCast())menu.add(new Option(entry.name,entry.id));
  menu.value=current?.id||'';
  el('name').textContent=current?.name||(preset.age?preset.name+' · Age '+preset.age:preset.name);
}
el('savedModel').onchange=e=>{
  const entry=savedCast().find(x=>x.id===e.target.value);
  location.search=new URLSearchParams({character:entry?.look.id||preset.id,model:entry?.id||''});
};
function storeCharacter(copy){
  const name=prompt('Character name',(current?.name||preset.name)+(copy?' copy':''));
  if(!name?.trim())return;
  try{
    current=saveCharacter(copy?null:current?.id,name.trim().slice(0,64),{...config});
    history.replaceState(null,'','?'+new URLSearchParams({character:preset.id,model:current.id}));
    refreshCast();
    el('note').textContent='Saved. Find this character in Timeline → Characters.';
  }catch{el('note').textContent='Character could not be saved. Check browser storage.'}
}
el('saveModel').onclick=()=>storeCharacter(false);
el('copyModel').onclick=()=>storeCharacter(true);
const ranges={headSize:['Head size',88,123],faceWidth:['Face width',88,112],noseWidth:['Nose width',75,125],eyeSpacing:['Eye spacing',-100,100],noseBridge:['Nose bridge',-100,100],cheekbones:['Cheekbones',-100,100],asymmetry:['Asymmetry',-100,100],beardLength:['Beard length',75,121],build:['Shoulders',91,112]};
for(const [key,label] of Object.entries(labels))ranges[key]=[label,key==='ageDetail'||key==='bead'?0:-100,100];
if(female||youth)delete ranges.beardLength;
for(const [id,b] of Object.entries(types))el('bodyType').add(new Option(b.label,id));
try{
  const saved=current?.look||JSON.parse(localStorage.getItem(storage)||'{}');
  for(const [key,[,min,max]] of Object.entries(ranges)){
    const n=saved[key],v=key==='headSize'?n:n*100;
    if(Number.isFinite(n)&&v>=min&&v<=max)config[key]=n;
  }
  for(const key of palette)if(/^#[0-9a-f]{6}$/i.test(saved[key]))config[key]=saved[key];
  if(saved.headwear==='shahiPagg')saved.headwear='patialaDastaar';
  for(const key of selectors){
    if(saved[key]&&[...el(key).options].some(o=>o.value===saved[key]))config[key]=saved[key];
  }
  if(typeof saved.watch==='boolean')config.watch=saved.watch;
}catch{}
for(const key of keys){
  const value=params.get(key);
  if(params.get('character')===preset.id&&/^[0-9a-f]{6}$/i.test(value))config[key]='#'+value;
}
if(youth){config.beard=config.moustache='none';el('watch').parentElement.hidden=true;}
refreshCast();
const view=el('viewport');
let renderer;
try{
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
}catch(e){
  el('loading').textContent='3D Studio needs WebGL 2. Enable hardware acceleration or use the 2D Studio link.';
  throw e;
}
const canvas=renderer.domElement;
view.append(canvas);
canvas.setAttribute('aria-label',preset.name+' in 3D. Drag to orbit or use the rotation slider.');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.1,100);
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
scene.add(new T.HemisphereLight(0xfff7ed,0xe1d5d1,1.42));
function light(color,intensity,x,y,z){
  const obj=new T.DirectionalLight(color,intensity);
  obj.position.set(x,y,z);scene.add(obj);
}
light(0xffebd7,2.06,-4,6,5);
light(0xfff9dd,2.3,2,4,-4);
light(0xdceaff,.58,5,1,3);
const tile=document.createElement('canvas');
tile.width=tile.height=256;
const ctx=tile.getContext('2d'),fade=ctx.createRadialGradient(128,128,1,128,128,128);
fade.addColorStop(0,'#19302892');fade.addColorStop(.5,'#1f372956');fade.addColorStop(1,'#23382e00');
ctx.fillStyle=fade;ctx.fillRect(0,0,256,256);
const shadow=new T.Mesh(new T.PlaneGeometry(5,3.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(tile),transparent:true,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;scene.add(shadow);
let ink,model,angle=female?-28:-34,tilt=.016,zoom=1,portrait=true,hands=false,spin=false,dirty=true;
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const controls={};
function update(){
  dirty=true;
  if(controls.fiftyColour)controls.fiftyColour.parentElement.hidden=!['vPagg','patialaDastaar'].includes(config.headwear);
  const tab=document.querySelector('[data-key="shastar"]');
  if(tab)tab.hidden=!isDumalla(config.headwear);
  el('buildName').textContent=types[config.bodyType].label;
  if(female){
    el('outfit').textContent=el('suit').selectedOptions[0].textContent;
    el('hair').value=['none','shoulders'].includes(config.headwear)?config.hair:'';
  }else{
    el('cut').value=config.headwear==='none'?config.cut:'';
    el('outfit').textContent=el('top').selectedOptions[0].textContent+' · '+(config.bottom==='auto'?(['tee','vest'].includes(config.top)?'Cargo':config.top==='kurta'?'Pajama':'Trousers'):el('bottom').selectedOptions[0].textContent);
  }
  const link=new URL('../',location.href);
  link.searchParams.set('character',preset.id);
  for(const key of keys)link.searchParams.set(key,config[key].slice(1));
  el('flat').href=link.href;
}
function sync(){
  for(const [key,input] of Object.entries(controls)){
    if(input.type==='checkbox')input.checked=config[key];
    else if(input.type==='range'){
      input.value=Math.round(config[key]*(key==='headSize'?1:100));
      input.nextSibling.textContent=input.value+'%';
    }else input.value=config[key];
  }
  update();
}
for(const [key,[label,min,max]] of Object.entries(ranges)){
  const row=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  Object.assign(input,{min,max,type:'range',id:key});
  row.append(label,input,out);
  input.oninput=()=>{config[key]=+input.value/(key==='headSize'?1:100);out.textContent=input.value+'%';update()};
  if(faceKeys.includes(key)){
    const lock=document.createElement('input');
    lock.type='checkbox';lock.id='lock-'+key;lock.title='Lock '+label;
    lock.setAttribute('aria-label',lock.title);
    row.htmlFor=key;
    const line=document.createElement('div');
    line.append(lock,row);el('traits').append(line);
    input.addEventListener('input',()=>el('identity').value='');
  }else el('shape').append(row);
  controls[key]=input;
}
const identity=el('identity'),bank=storage+'.faces';
const presets=new Map(Object.entries(faces(female)));
const snapshot=source=>Object.fromEntries(faceKeys.map(k=>[k,source[k]??0]));
presets.set('Original',snapshot(defaults));
const personal=new Map();
try{
  for(const [name,face] of JSON.parse(localStorage.getItem(bank)||'[]')){
    for(const k of extraFaceKeys)face[k]??=0;
    if(typeof name==='string'&&faceKeys.every(k=>Number.isFinite(face[k])&&face[k]*100>=ranges[k][1]&&face[k]*100<=ranges[k][2])){
      personal.set(name,snapshot(face));
    }
  }
}catch{}
identity.add(new Option('Custom',''));
for(const name of [...presets.keys(),...personal.keys()])identity.add(new Option(name,name));
for(const [name,face] of [...presets,...personal]){
  if(faceKeys.every(k=>(face[k]??0)===config[k]))identity.value=name;
}
function applyFace(face){
  if(!face)return;
  for(const k of faceKeys){
    if(!el('lock-'+k).checked)config[k]=face[k]??0;
  }
  sync();
  if(faceKeys.some(k=>(face[k]??0)!==config[k]))identity.value='';
}
identity.onchange=()=>applyFace(presets.get(identity.value)||personal.get(identity.value));
el('shuffle').onclick=()=>{
  identity.value='';
  applyFace(Object.fromEntries(faceKeys.map(k=>{
    const [,lo,hi]=ranges[k];
    return [k,Math.round(lo+Math.random()*(hi-lo))/100];
  })));
};
el('storeFace').onclick=()=>{
  const input=prompt('Name this face');
  if(!input?.trim())return;
  const name='Saved · '+input.trim();
  if(personal.has(name)&&!confirm('Replace '+name+'?'))return;
  const next=new Map(personal).set(name,snapshot(config));
  try{localStorage.setItem(bank,JSON.stringify([...next]))}
  catch{el('note').textContent='Could not save this face.';return}
  if(!personal.has(name))identity.add(new Option(name,name));
  personal.set(name,next.get(name));identity.value=name;
};
for(const [i,key] of palette.entries()){
  const row=document.createElement('label'),input=document.createElement('input');
  Object.assign(input,{type:'color',id:key});
  row.append(input,({moustacheColour:'Moustache',fiftyColour:'Fifty',eyeColour:'Eye colour',browColour:'Brow colour'})[key]||(female?['Skin','Chunni','Hair','Kameez','Bottoms','Jutti','Keski','Embroidery']:['Skin','Headwear','Hair & beard','Top','Trousers','Boots'])[i]);
  input.oninput=()=>{config[key]=input.value;update()};
  input.onchange=()=>browse(activeAsset,el('assetTitle').textContent);
  el('colors').append(row);controls[key]=input;
  if(key==='fiftyColour')el('colors').prepend(row);
}
for(const key of selectors){
  controls[key]=el(key);
  el(key).onchange=event=>{config[key]=event.target.value;
    if(key==='cut'||(key==='hair'&&config.headwear!=='shoulders')){config.headwear='none';el('headwear').value='none'}
    if(key==='bottom'&&config.bottom==='jeans')config.trouserColour=controls.trouserColour.value='#38577b';
    if(key==='top'&&['suit','kurta'].includes(config.top))config.bottom=el('bottom').value='auto';
    if(key==='top'&&config.top==='suit')config.trouserColour=controls.trouserColour.value=config.shirtColour;
    if(['glasses','earrings'].includes(key))el('framing').children[1].click();
    if(['bodyType','suit','top','footwear','bottom','kara','necklace'].includes(key))el('framing').children[0].click();
    if(['hair','cut','beard','moustache','headwear','shastar'].includes(key))el('framing').children[1].click();
    if(key==='beard'&&config.beard==='none'){
      config.moustache='none';el('moustache').value='none';
    }
    update()};
}
controls.watch=el('watch');
el('watch').onchange=event=>{config.watch=event.target.checked;update()};
el('reset').onclick=()=>{identity.value='Original';for(const k of faceKeys)el('lock-'+k).checked=false;acting.reset();el("movement").children[0].click();Object.assign(config,defaults);sync();el('note').textContent='Original look restored. Save to keep it.'};
el('save').onclick=()=>{
  try{localStorage.setItem(storage,JSON.stringify(config));el('note').textContent='3D look saved in this browser.'}
  catch{el('note').textContent='Browser storage is unavailable.'}
};
function choose(id,handler){
  const list=[...el(id).children];
  list.forEach((button,i)=>button.onclick=()=>{
    list.forEach(b=>b.setAttribute('aria-pressed',b===button));
    handler(i,button.textContent);
  });
}
let actionStart=0,walk=false,folded=false,action='idle';
const menu=el('motionClip'),statusText=el('motionStatus');
function refreshMotions(){
  const selected=menu.value;
  menu.length=1;
  for(const clip of motions.values())menu.add(new Option((clip.source?'Quaternius · ':'FBX · ')+clip.name,clip.id));
  menu.value=selected;
}
refreshMotions();
restore().then(refreshMotions);
menu.onchange=()=>{
  if(!menu.value){el('movement').children[0].click();return}
  for(const button of el('movement').children)button.setAttribute('aria-pressed','false');
  walk=folded=false;action=menu.value;actionStart=performance.now();
  el('framing').children[0].click();
};
el('motionFiles').onchange=async event=>{
  const input=event.target,files=[...input.files];
  input.disabled=true;
  let last,done=0;
  const errors=[];
  for(const file of files){
    statusText.textContent='Reading '+file.name;
    try{last=await importFile(file);done++}catch(e){errors.push(file.name+' — '+e.message)}
  }
  refreshMotions();
  if(last){menu.value=last.id;menu.onchange()}
  statusText.textContent=[done+' of '+files.length+' imported in this browser.',...errors].join(' ');
  input.value='';input.disabled=false;
};
choose('movement',i=>{
  menu.value='';
  actionStart=performance.now();
  action=['idle','walk','folded','wave','explain','dance','pose-sit','pose-cross','pose-fold','pose-matha'][i];walk=i===1;
  folded=i===2;
  if(i===9){rotate(false);angle=-66}
  if(i===7||i===8)el('view').children[0].click();
  if(i>0)el('framing').children[0].click();
});
const startPose=['sit','cross','fold','matha'].indexOf(params.get('pose'));
const acting=facialControls(()=>{if(hands)el('framing').children[1].click()},female);
choose('framing',i=>{portrait=i===1;hands=i===2;zoom=1;tilt=portrait||hands?.016:.079;if(hands){angle=54;rotate(false)}});
choose('view',i=>{rotate(false);angle=[0,-45,-90,180][i];tilt=portrait||hands?.016:.079});
function rotate(active){spin=active;el('spin').setAttribute('aria-pressed',active)}
el('spin').onclick=()=>rotate(!spin);
el('angle').oninput=e=>{rotate(false);angle=+e.target.value};
let drag;
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);rotate(false);
  drag={x:e.clientX,y:e.clientY,angle,tilt};
};
canvas.onpointermove=e=>{
  if(!drag)return;
  angle=drag.angle+(e.clientX-drag.x)*.52;
  tilt=T.MathUtils.clamp(drag.tilt+(e.clientY-drag.y)*.006,-.39,.57);
};
canvas.onlostpointercapture=()=>drag=null;
canvas.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.76,1.65)};
new ResizeObserver(()=>{
  camera.aspect=view.clientWidth/view.clientHeight;
  camera.updateProjectionMatrix();renderer.setSize(view.clientWidth,view.clientHeight,false);
}).observe(view);
function draw(now){
  if(dirty){
    if(model)dispose(model.root);
    model=character(scene,config);dirty=false;el('loading').hidden=true;
  }
  model.pose(now/1000,acting.name,motion||walk,{...acting.sample(now),walk,action,actionTime:Math.max(0,(now-actionStart)/1000),folded:folded&&!hands});
  const b=model.dimensions;
  if(angle>180||angle< -180)angle=T.MathUtils.euclideanModulo(angle+180,360)-180;
  const y=hands?b.wristY-.31:portrait?b.headY-(female?.535:.26):4.92+b.rise*.5;
  const x=hands?-b.wristX:0;
  const z=hands?.32:0;
  const distance=(hands?5.6*Math.max(1,b.arm):portrait?(female?11.54:13.4):26.8+2.5*b.rise)*Math.max(1,(hands?.58:portrait?.665:.48)/camera.aspect)/zoom;
  const a=-angle*Math.PI/180;
  camera.position.set(x+distance*Math.sin(a)*Math.cos(tilt),y+distance*Math.sin(tilt),z+distance*Math.cos(a)*Math.cos(tilt));
  camera.lookAt(x,y,z);
  if(config.finish==='toon'){
    ink??=inkPass(renderer,female);
    ink(scene,camera);
  }else renderer.render(scene,camera);
  for(const [i,b] of [...el('view').children].entries()){
    const match=Math.abs(Math.abs(angle)-[0,45,90,180][i])<.5;
    if(b.getAttribute('aria-pressed')!==String(match))b.setAttribute('aria-pressed',match);
  }
  el('angle').value=Math.round(angle);el('degrees').textContent=Math.round(angle)+'°';
}
let last=0;
renderer.setAnimationLoop(now=>{
  if(now-last<30&&!dirty)return;
  if(spin)angle+=Math.min(now-last,90)*.035;
  last=now;draw(now);
});
el('photo').onclick=()=>{
  draw(performance.now());
  const link=document.createElement('a');
  link.download=preset.name.replaceAll(' ','-')+'-3D.png';link.href=canvas.toDataURL('image/png');link.click();
};
sync();

// Render options on demand in a separate scene so browsing never resets the pose.
const gallery=document.createElement('section');
gallery.id='assets';
gallery.innerHTML='<div id="categories" role="group" aria-label="Asset categories"></div><h2 id="assetTitle"></h2><label id="colourRow"><span></span><input type="color" id="partColour"></label><div id="assetGrid" aria-labelledby="assetTitle"></div>';
el('savedCast').after(gallery);
const grid=el('assetGrid');
el('colors').parentElement.hidden=true;
gallery.append(el('colors'));
if(female)gallery.append(el('colourways'));
const castBar=document.createElement('div');
castBar.id='cast';
const castQueue=[];
const collections=document.createElement('div');
collections.className='switch cast-tabs';
el('character').parentElement.before(collections);
const portraits=new Map();
function showGroup(index){
  [...collections.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  const visible=groups[index][1];
  castQueue.length=0;
  for(const [item,img] of portraits){
    img.parentElement.hidden=!visible.includes(item);
    if(!img.parentElement.hidden&&!img.src)castQueue.push([item,img]);
  }
}
groups.forEach(([name],i)=>{
  const b=document.createElement('button');
  b.textContent=name;b.onclick=()=>{showGroup(i);browse(activeAsset,el('assetTitle').textContent)};collections.append(b);
});
el('character').parentElement.hidden=true;
el('character').parentElement.before(castBar);
cast.forEach((item,i)=>{
  const button=document.createElement('button'),img=new Image();
  img.alt='';
  button.append(img,['Male','Female','Kid','Baby','Teen','Elder'][i]||item.name.split(' ')[0]);
  if(item.age){button.title=item.name+' · Age '+item.age;button.setAttribute('aria-label',button.title)}
  button.setAttribute('aria-pressed',item===preset);
  button.onclick=()=>{if(item!==preset){el('character').value=item.id;el('character').onchange({target:el('character')})}};
  castBar.append(button);
  portraits.set(item,img);
});
showGroup(groups.findIndex(([,list])=>list.includes(preset)));
if(startPose>=0)el('movement').children[6+startPose].click();
if(startPose<0&&(config.clay||config.story)){el('framing').children[0].click();el('view').children[0].click()}
function eye(eyeSize,eyeTilt,lidCurve,lidHeight,lidBalance){
  return {bead:0,eyeSize,eyeTilt,lidCurve,lidHeight,lidBalance};
}
function brow(browArch,browWeight,browSlope){
  return {browArch,browWeight,browSlope};
}
function contour(faceWidth,jawWidth,chinLength,cheekbones,forehead){
  return {faceWidth,jawWidth,chinLength,cheekbones,forehead};
}
const shapesByPart={
  faceShapes:{
    Oval:contour(.96,-.21,.26,.05,0),Round:contour(1.09,.12,-.91,.67,-.31),
    Square:contour(1.06,1,-.42,-.29,.15),Heart:contour(1.03,-.94,.22,.8,-.68),
    Long:contour(.88,.08,1,-.22,.31),Diamond:contour(.95,-.68,.58,1,.62),
    Pear:contour(.99,.88,.36,-.7,.86),Petite:contour(.9,-.37,-.83,.1,-.2)
  },
  brows:{
    Natural:brow(0,0,0),Straight:brow(-1,.15,0),Fine:brow(-.7,-1,.2),
    Bold:brow(-.85,1,0),Arched:brow(1,.15,0),Slender:brow(.95,-1,.35),
    Angled:brow(-.45,.55,1),Gentle:brow(.35,-.5,-.65),
    Heavy:brow(.7,1,-.4),Swept:brow(.4,.25,.8)
  },
  ears:{Flared:{earSize:.45,earWidth:.45,earAngle:-1},Tucked:{earSize:-.24,earWidth:-.4,earAngle:1},Classic:{earSize:0,earWidth:0},Small:{earSize:-1,earWidth:-.5},
    Round:{earSize:0,earWidth:1},Narrow:{earSize:.6,earWidth:-1}},
  creases:{None:{crease:0},'Crow’s feet':{crease:1},'Smile lines':{crease:-1}},
  lines:{Frown:{foreheadLines:-1},None:{foreheadLines:0},Single:{foreheadLines:.33},Double:{foreheadLines:.67},Triple:{foreheadLines:1}},
  eyes:{
    Bright:{...eye(1,0,0,.64,0),bead:1},Bead:{...eye(0,0,0,0,0),bead:1},Oval:{...eye(.8,0,0,0,0),bead:1},
    Alert:eye(.74,.55,-.35,1,.86),Sleepy:eye(-.25,-.82,.6,-.89,-.67),
    Narrow:eye(-.8,.12,.76,-.65,.18),Curious:eye(.53,-.65,-.84,.61,.85),
    Round:eye(1,0,-.7,.48,0),Almond:eye(-.35,.45,.48,-.1,0),
    Upturned:eye(.35,1,.14,0,.2),Downturned:eye(.05,-1,.2,0,-.2),
    Doe:eye(.85,-.12,-.96,.8,-.45),Hooded:eye(.16,.04,-.23,-.46,-.82),
    Serene:eye(.27,.02,.15,-.97,.24),Winged:eye(.4,.82,.85,-.41,.56),
    Monolid:eye(.12,.22,.53,-.57,-.36),'Deep set':eye(-.38,.1,-.6,-.54,.86),
    Youthful:eye(.61,.19,-.28,.38,.55),Relaxed:eye(.21,-.56,-.72,-.51,-.73)
  },
  noses:{Button:{noseWidth:.76,noseBridge:-1},Straight:{noseWidth:.94,noseBridge:.28},Broad:{noseWidth:1.25,noseBridge:-.42},High:{noseWidth:.85,noseBridge:1},
    Petite:{noseWidth:.75,noseBridge:.05},Strong:{noseWidth:1.2,noseBridge:1},
    Low:{noseWidth:1,noseBridge:-1},Wide:{noseWidth:1.25,noseBridge:.25}},
  lips:{Cupid:{mouthWidth:-.16,lipVolume:.67,cupid:1},Wide:{mouthWidth:1,lipVolume:.13,cupid:-.55},Rounded:{mouthWidth:-.62,lipVolume:1,cupid:-.75},Soft:{mouthWidth:0,lipVolume:0},Full:{mouthWidth:.18,lipVolume:1},Fine:{mouthWidth:.28,lipVolume:-1},Petite:{mouthWidth:-1,lipVolume:.43}}
};
for(const choice of Object.values(shapesByPart.lips))choice.cupid??=0;
for(const choice of Object.values(shapesByPart.ears))choice.earAngle??=0;
for(const [id,options] of Object.entries(shapesByPart)){
  const label=document.createElement('label'),select=document.createElement('select');
  select.id=id;
  label.append(({creases:'Facial lines',faceShapes:'Face shapes',brows:'Eyebrows',ears:'Ears',lines:'Frown and forehead lines',eyes:'Eyes',noses:'Nose',lips:'Mouth'})[id],select);
  gallery.append(label);
  for(const name of Object.keys(options))select.add(new Option(name,name));
  select.onchange=()=>{
    identity.value='';
    applyFace({...snapshot(config),...options[select.value]});
    el('framing').children[1].click();
  };
}
let previewRenderer,previewTask,activeAsset;
function markChoice(){
  for(const button of grid.children)button.setAttribute('aria-pressed',button.dataset.value===el(activeAsset).value);
}
function browse(key,title){
  cancelAnimationFrame(previewTask);
  activeAsset=key;
  for(const tab of el('categories').children)tab.setAttribute('aria-pressed',tab.dataset.key===key);
  if(female)el('colourways').hidden=key!=='suit';
  const select=el(key);
  const shapes=shapesByPart[key];
  if(shapes)select.value=Object.keys(shapes).find(name=>Object.entries(shapes[name]).every(([k,v])=>config[k]===v))||'';
  el('assetTitle').textContent=title;
  const colourKey=({faceShapes:'skinColour',eyes:'eyeColour',brows:'browColour',noses:'skinColour',ears:'skinColour',
    lines:'skinColour',beard:'beardColour',moustache:'moustacheColour',hair:'hairColour',cut:'beardColour'})[key];
  const swatch=el('partColour');
  for(const input of el('colors').querySelectorAll('input')){
    if(input.id!=='fiftyColour')input.parentElement.hidden=input.id===colourKey;
  }
  swatch.parentElement.hidden=!colourKey;
  if(colourKey){
    swatch.value=config[colourKey];
    swatch.previousElementSibling.textContent=({eyeColour:'Eye',browColour:'Eyebrow',skinColour:'Skin',beardColour:'Hair',moustacheColour:'Moustache',hairColour:'Hair'})[colourKey]+' colour';
    swatch.oninput=()=>{config[colourKey]=swatch.value;sync()};
    swatch.onchange=()=>browse(key,title);
  }
  grid.replaceChildren();
  const queue=[];
  for(const option of select.options){
    if(option.disabled)continue;
    const button=document.createElement('button'),image=new Image();
    button.dataset.value=option.value;
    image.alt='';
    button.append(image,option.textContent);
    button.setAttribute('aria-pressed',String(option.selected));
    button.onclick=()=>{
      select.value=option.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      markChoice();
    };
    grid.append(button);
    queue.push([option.value,image]);
  }

  grid.scrollTop=0;
  previewRenderer??=new T.WebGLRenderer({alpha:true,antialias:true});
  previewRenderer.setSize(200,200,false);
  const stage=new T.Scene(),lens=new T.PerspectiveCamera(28,1,.1,100);
  for(const light of scene.children)if(light.isLight)stage.add(light.clone());
  function next(){
    if(castQueue.length){
      const [item,img]=castQueue.shift();
      const look={id:item.id,finish:'toon',build:1,faceWidth:1,noseWidth:1,beardLength:1,cut:'swept',top:'vest',...item.changes};
      const sample=character(stage,look);
      try{
        sample.pose(0,'Smile',false);
        const y=sample.dimensions.headY-(look.female?.171:.06);
        lens.position.set(1,y,look.headSize>110?11.8:9.6);lens.lookAt(0,y,0);
        previewRenderer.render(stage,lens);
        img.src=previewRenderer.domElement.toDataURL();
      }finally{dispose(sample.root)}
      previewTask=requestAnimationFrame(next);
      return;
    }
    if(!queue.length)return;
    const [value,image]=queue.shift();
    const look={...config,...(shapes?shapes[value]:{[key]:value})};
    if(key==='cut'||key==='hair')look.headwear='none';
    if(key==='beard'&&value==='none')look.moustache='none';
    if(key==='faceShapes'||key==='lines'||key==='ears'){
      look.headwear='none';
      look.cut='bald';
      look.hair='bun';
      look.beard=look.moustache='none';
    }
    const sample=character(stage,look);
    try{
      sample.pose(0,'Rest',false);
      const full=['suit','bodyType','top','bottom','footwear','kara','necklace'].includes(key);
      const y=full?4.9+sample.dimensions.rise*.5:sample.dimensions.headY-(female?.171:.06);
      const distance=key==='beard'?9.3:shapes?6.45:full?24+sample.dimensions.rise*2:9.8;
      lens.position.set(distance*(key==='noses'?.65:.18),y+.15,distance);
      lens.lookAt(0,y,0);
      const head=sample.root.getObjectByName('head');
      if(key==='eyes'||key==='brows'){
        const parts=key==='eyes'?['eye','lash','lash tip','lower lash','lid crease']:['eyebrow'];
        sample.root.traverse(obj=>{if(obj.isMesh)obj.visible=parts.includes(obj.name)});
      }
      if(key==='hair'){
        lens.position.set(5,y-.45,-6.3);
        lens.lookAt(0,y-.55,0);
      }
      const focus={glasses:[0,.12,.9,2.56],earrings:[1.09,-.43,.04,1.46],creases:[0,-.06,.93,2.22],shastar:[0,1.52,1,2.04],headwear:[0,.68,0,4.85],faceShapes:[0,.14,0,3.22],eyes:[0,.13,.95,2.1],brows:[0,.4,.95,2.1],noses:[0,-.08,1,1.25],
        lips:[0,-.64,.95,1.3],lines:[0,.56,.95,1.55],ears:[1.07,-.14,0,1.35]}[key];
      if(['footwear','kara','necklace','bottom'].includes(key)){
        const b=sample.dimensions;
        const [x,h,d]=({footwear:[0,.44,6],kara:[b.wristX,b.wristY+.18,3],necklace:[0,b.shoulder-.32,7],bottom:[0,b.hip*.53,12]})[key];
        lens.position.set(x+d*.35,h+d*.12,d);lens.lookAt(x,h,0);
      }
      if(focus){
        const [x,h,z,width]=focus;
        const target=head.localToWorld(new T.Vector3(x,h,z));
        const d=width*2.1*Math.max(head.scale.x,head.scale.y);
        lens.position.copy(target).add(new T.Vector3(key==='headwear'&&value==='dumallaBack'?1.8:key==='ears'?.8:key==='noses'?.52:0,0,1).normalize().multiplyScalar(d));
        lens.lookAt(target);
      }
      previewRenderer.render(stage,lens);
      image.src=previewRenderer.domElement.toDataURL();
    }finally{dispose(sample.root)}
    previewTask=requestAnimationFrame(next);
  }
  previewTask=requestAnimationFrame(next);
}
if(youth){el('beardRow').hidden=true;el('moustache').parentElement.hidden=true;}
const icons={glasses:'M2 9h8v6H2z M14 9h8v6h-8z M10 11h4',earrings:'M12 3v4 M12 7a6 7 0 1 0 .1 0',necklace:'M3 4Q12 27 21 4 M12 16v5',kara:'M12 3a9 9 0 1 0 .1 0 M12 6a6 6 0 1 0 .1 0',bottom:'M6 3h12l2 18h-6l-2-12-2 12H4Z',footwear:'M3 8h6q3 6 12 6v4H3Z'};
const categories=[
  ['headwear','Headgear','M3 16V11a9 9 0 0 1 18 0v5l-9-4z M4 8l8 4 8-4 M6 5l6 3 6-3'],
  ['shastar','Shastars','M4 8Q12 21 20 8Q19 18 12 19Q5 18 4 8Z M12 3V21 M10 7L12 3L14 7'],
  [female?'hair':'cut','Hair','M3 16V11a9 9 0 0 1 18 0v5l-5-7Q12 14 3 16Z'],
  ['faceShapes','Face','M4 9C4 0 20 0 20 9Q20 20 12 22Q4 20 4 9Z M8 10h1 M15 10h1 M10 16q2 2 4 0'],
  ['eyes','Eyes','M2 12Q12 0 22 12Q12 24 2 12 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
  ['brows','Brows','M2 11Q6 7 10 12 M14 12Q18 7 22 11'],
  ['ears','Ears','M6 10a6 6 0 1 1 11 4Q14 16 14 19A3 3 0 0 1 8 19 M10 11q3-6 4 0l-3 3'],
  ['lines','Frown','M4 6Q12 3 20 6 M6 10Q12 8 18 10 M4 13Q12 24 20 13'],
  ['noses','Nose','M12 3L8 15Q4 19 10 19Q17 22 18 16'],
  ['lips','Mouth','M2 12L9 8L12 10L15 8L22 12Q12 23 2 12 M2 12Q12 14 22 12'],
  ...female||youth?[]:[
    ['beard','Beard','M4 6l4 5h8l4-5v7q0 6-8 9-8-3-8-9z M10 15h4'],
    ['moustache','Stache','M12 10C7 4 7 16 2 11Q4 20 12 14Q20 20 22 11C17 16 17 4 12 10Z']
  ],
  [female?'suit':'top',female?'Suits':'Tops','M8 3q4 5 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5Z'],
  ...Object.entries(extras).map(([key,[title]])=>[key,title,icons[key]]),
  ['creases','Lines','M4 7l5 3-6 1 M20 7l-5 3 6 1 M8 16q4 4 8 0'],
  ['bodyType','Body','M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M4 21v-6q0-5 8-5t8 5v6Z']
];
for(const [key,name,path] of categories){
  const label=el(key).parentElement;
  const title=key==='headwear'?name:label.firstChild.textContent.trim();
  label.hidden=true;
  if(label.parentElement.classList.contains('parts'))label.parentElement.hidden=true;
  const tab=document.createElement('button');
  tab.dataset.key=key;
  if(key==='shastar')tab.hidden=!isDumalla(config.headwear);
  tab.title=title;
  tab.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'+name;
  tab.onclick=()=>browse(key,title);
  el('categories').append(tab);
}
el('reset').addEventListener('click',()=>el('categories').firstChild.click());
el('categories').firstChild.click();

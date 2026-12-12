import {simran,femaleBuilds,colourways} from './simran.js?v=8';
import {builds} from './builds.js?v=8';
import {facialControls} from './performance.js?v=8';
import {inkPass} from './toon.js?v=8';
import * as T from './vendor/three.module.min.js';
import {character} from './body.js?v=12';
import {dispose} from './geometry.js?v=3';

import {faces,labels,faceKeys} from './identities.js';
const el=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const female=params.get('character')===simran.id;
const preset=female?simran:globalThis.UmtoMalkiat;
const types=female?femaleBuilds:builds;
const keys=female?['skinColour','headwearColour','hairColour','shirtColour','trouserColour','shoeColour','keskiColour','trimColour']:globalThis.UmtoPaletteKeys;
const selectors=['headwear','finish','bodyType',...(female?['suit','hair']:['beard','cut','moustache','top'])];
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
const defaults={cut:'swept',top:'vest',...Object.fromEntries(Object.keys(labels).map(k=>[k,0])),id:preset.id,finish:'toon',asymmetry:0,eyeSpacing:0,noseBridge:0,cheekbones:0,build:1,faceWidth:1,noseWidth:1,beardLength:1,watch:true,...preset.changes};
const config={...defaults};
const ranges={headSize:['Head size',88,108],faceWidth:['Face width',88,112],noseWidth:['Nose width',75,125],eyeSpacing:['Eye spacing',-100,100],noseBridge:['Nose bridge',-100,100],cheekbones:['Cheekbones',-100,100],asymmetry:['Asymmetry',-100,100],beardLength:['Beard length',75,121],build:['Shoulders',91,112]};
for(const [key,label] of Object.entries(labels))ranges[key]=[label,key==='ageDetail'?0:-100,100];
if(female)delete ranges.beardLength;
for(const [id,b] of Object.entries(types))el('bodyType').add(new Option(b.label,id));
try{
  const saved=JSON.parse(localStorage.getItem(storage)||'{}');
  for(const [key,[,min,max]] of Object.entries(ranges)){
    const n=saved[key],v=key==='headSize'?n:n*100;
    if(Number.isFinite(n)&&v>=min&&v<=max)config[key]=n;
  }
  for(const key of keys)if(/^#[0-9a-f]{6}$/i.test(saved[key]))config[key]=saved[key];
  for(const key of selectors){
    if(saved[key]&&[...el(key).options].some(o=>o.value===saved[key]))config[key]=saved[key];
  }
  if(typeof saved.watch==='boolean')config.watch=saved.watch;
}catch{}
for(const key of keys){
  const value=params.get(key);
  if(params.get('character')===preset.id&&/^[0-9a-f]{6}$/i.test(value))config[key]='#'+value;
}
el('name').textContent=preset.name;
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
  el('buildName').textContent=types[config.bodyType].label;
  if(female){
    el('outfit').textContent=el('suit').selectedOptions[0].textContent;
    el('hair').value=['none','shoulders'].includes(config.headwear)?config.hair:'';
  }else{
    el('cut').value=config.headwear==='none'?config.cut:'';
    el('outfit').textContent=el('top').selectedOptions[0].textContent+(config.top==='kurta'?' · Plain trousers':' · Cargo trousers');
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
const snapshot=source=>Object.fromEntries(faceKeys.map(k=>[k,source[k]]));
presets.set('Original',snapshot(defaults));
const personal=new Map();
try{
  for(const [name,face] of JSON.parse(localStorage.getItem(bank)||'[]')){
    if(typeof name==='string'&&faceKeys.every(k=>Number.isFinite(face[k])&&face[k]*100>=ranges[k][1]&&face[k]*100<=ranges[k][2])){
      personal.set(name,snapshot(face));
    }
  }
}catch{}
identity.add(new Option('Custom',''));
for(const name of [...presets.keys(),...personal.keys()])identity.add(new Option(name,name));
for(const [name,face] of [...presets,...personal]){
  if(faceKeys.every(k=>face[k]===config[k]))identity.value=name;
}
function applyFace(face){
  if(!face)return;
  for(const k of faceKeys){
    if(!el('lock-'+k).checked)config[k]=face[k];
  }
  sync();
  if(faceKeys.some(k=>face[k]!==config[k]))identity.value='';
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
for(const [i,key] of keys.entries()){
  const row=document.createElement('label'),input=document.createElement('input');
  Object.assign(input,{type:'color',id:key});
  row.append(input,(female?['Skin','Chunni','Hair','Kameez','Bottoms','Jutti','Keski','Embroidery']:['Skin','Headwear','Hair & beard','Top','Trousers','Boots'])[i]);
  input.oninput=()=>{config[key]=input.value;update()};
  el('colors').append(row);controls[key]=input;
}
for(const key of selectors){
  controls[key]=el(key);
  el(key).onchange=event=>{config[key]=event.target.value;
    if(key==='cut'||(key==='hair'&&config.headwear!=='shoulders')){config.headwear='none';el('headwear').value='none'}
    if(key==='bodyType'||key==='suit'||key==='top')el('framing').children[0].click();
    if(['hair','cut','beard','moustache','headwear'].includes(key))el('framing').children[1].click();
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
let walk=false,folded=false;
choose('movement',i=>{
  walk=i===1;
  folded=i===2;
  if(walk||folded)el('framing').children[0].click();
});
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
  model.pose(now/1000,acting.name,motion||walk,{...acting.sample(now),walk,folded:folded&&!hands});
  const b=model.dimensions;
  if(angle>180||angle< -180)angle=T.MathUtils.euclideanModulo(angle+180,360)-180;
  const y=hands?b.wristY-.31:portrait?(female?7.056:7.86)+b.rise:4.92+b.rise*.5;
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
const gallery=document.createElement('dialog');
gallery.id='assets';
gallery.innerHTML='<div><h2 id="assetTitle"></h2><button type="button">Close</button></div><section></section>';
gallery.setAttribute('aria-labelledby','assetTitle');
document.body.append(gallery);
gallery.querySelector('button').onclick=()=>gallery.close();
const grid=gallery.querySelector('section');
let previewRenderer,previewTask;
gallery.onclose=()=>cancelAnimationFrame(previewTask);
function browse(key,title){
  const select=el(key);
  el('assetTitle').textContent=title;
  grid.replaceChildren();
  const queue=[];
  for(const option of select.options){
    if(option.disabled)continue;
    const button=document.createElement('button'),image=new Image();
    image.alt='';
    button.append(image,option.textContent);
    button.setAttribute('aria-pressed',String(option.selected));
    button.onclick=()=>{
      select.value=option.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      gallery.close();
    };
    grid.append(button);
    queue.push([option.value,image]);
  }
  gallery.showModal();
  grid.scrollTop=0;
  previewRenderer??=new T.WebGLRenderer({alpha:true,antialias:true});
  previewRenderer.setSize(200,200,false);
  const stage=new T.Scene(),lens=new T.PerspectiveCamera(28,1,.1,100);
  for(const light of scene.children)if(light.isLight)stage.add(light.clone());
  function next(){
    if(!gallery.open||!queue.length)return;
    const [value,image]=queue.shift();
    const look={...config,[key]:value};
    if(key==='cut'||key==='hair')look.headwear='none';
    if(key==='beard'&&value==='none')look.moustache='none';
    const sample=character(stage,look);
    try{
      sample.pose(0,'Rest',false);
      const full=['suit','bodyType','top'].includes(key);
      const y=full?4.9+sample.dimensions.rise*.5:(female?7.42:8.06)+sample.dimensions.rise;
      const distance=full?24+sample.dimensions.rise*2:9.8;
      lens.position.set(distance*.26,y+.15,distance);
      lens.lookAt(0,y,0);
      previewRenderer.render(stage,lens);
      image.src=previewRenderer.domElement.toDataURL();
    }finally{dispose(sample.root)}
    previewTask=requestAnimationFrame(next);
  }
  previewTask=requestAnimationFrame(next);
}
for(const key of selectors){
  if(key==='finish')continue;
  const select=el(key),label=select.parentElement;
  const title=label.firstChild.textContent.trim();
  const button=document.createElement('button');
  button.className='browseAssets';
  button.textContent='▦ View styles';
  button.setAttribute('aria-label','Browse '+title);
  button.onclick=()=>browse(key,title);
  const cell=document.createElement('div');
  cell.style.minWidth='0';
  label.replaceWith(cell);
  cell.append(label,button);
}

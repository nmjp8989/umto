// All scene objects share one renderer, camera and animation clock.
let storyRenderer, preload, world, scenery, cast, props, scrollX=0;
const frames=new Map(), tileLayers=[], effects=[];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
async function loadStoryGraphics(){
 const atlasPages=storyArt.pages;
 const bases=await Promise.all(atlasPages.map(async url=>{
  const image=new Image(); image.src=url;await image.decode();
  return PIXI.BaseTexture.from(image);
 }));
 const courtyard=new Image();courtyard.src=courtyardURL;await courtyard.decode();
 frames.set("courtyard",PIXI.Texture.from(courtyard));
 const [lane,cow,shop]=await Promise.all([laneURL,laneCowURL,sweetShopURL].map(async url=>{
  const image=new Image();image.src=url;await image.decode();return PIXI.Texture.from(image);
 }));
 frames.set('lane',lane);frames.set('sweetShop',shop);
 for(let i=0;i<24;i++){
  const texture=new PIXI.Texture(cow.baseTexture,new PIXI.Rectangle(i%6*336,Math.floor(i/6)*192,336,192));
  texture.defaultAnchor.set(200/448,236/256);frames.set('lane-cow-'+i,texture);
 }
 storyRenderer=new PIXI.Renderer({width:540,height:960,backgroundColor:0,antialias:false});
 function register(key,page,x,y,w,h,dx,dy){
  const texture=new PIXI.Texture(bases[page],new PIXI.Rectangle(x,y,w,h));
  texture.defaultAnchor.set(-dx/w,-dy/h);
  frames.set(key,texture);
 }
 for(const [name,[page,...rect]] of Object.entries(storyArt.frames))register(name,page,...rect);
 bases.forEach(base=>storyRenderer.texture.bind(base));
 const canvas=storyRenderer.view;
 canvas.id='pixi-stage';
 canvas.setAttribute('aria-label',svg.getAttribute('aria-label'));
 svg.replaceWith(canvas);
 world=new PIXI.Container();
 requestAnimationFrame(drawStory);
}
function readyStory(){
 if(!preload)preload=loadStoryGraphics().catch(e=>{preload=null;throw e});
 return preload;
}
function sprite(key,parent,x=0,y=0){
 const texture=frames.get(key);
 if(!texture)throw new Error('Missing story texture '+key);
 const s=new PIXI.Sprite(texture);
 s.position.set(x,y);parent.addChild(s);return s;
}
function group(parent,x=0,y=0){
 const g=new PIXI.Container();parent.addChild(g);g.position.set(x,y);return g;
}
function removeObject(object){object.destroy({children:true})}
let lastDraw,sceneStart=0,laneTile=null;
function drawStory(now){
 requestAnimationFrame(drawStory);
 if(!scenery || document.hidden || $('#title').classList.contains('on') || $('#end').classList.contains('on')){lastDraw=null;return}
 const elapsed=lastDraw==null?1:Math.min(6,(now-lastDraw)*.06);lastDraw=now;
 const blend=reducedMotion.matches?1:1-Math.pow(.92,elapsed);
 if(!updateOpeningCamera(now))for(const k of ['z','x','y'])cur[k]+=(goal[k]-cur[k])*blend;
 shk*=Math.pow(.9,elapsed);
 const j=!reducedMotion.matches && shk>.3?(Math.random()-.5)*shk:0;
 world.position.set(270+j,480+j);world.scale.set(cur.z);world.pivot.set(cur.x,cur.y);
 const t=reducedMotion.matches?0:Math.max(0,now-sceneStart)/1000;
 for(const effect of effects)effect(t);
 storyRenderer.render(world);
}
function addScenery(parent,parts){
 for(const part of parts){
  const s=sprite(part.name,parent);
  for(const spec of part.spec||[]){
   const points=spec.values.split(';').map(p=>p.split(/\s+/).map(Number));
   if(spec.attr!=='opacity' && spec.attr!=='transform')continue;
   const update=t=>{
    const k=(t/spec.seconds%1)*(points.length-1),i=Math.floor(k),f=k-i;
    const a=points[i],b=points[i+1];
    if(spec.attr==='opacity')s.alpha=a[0]+(b[0]-a[0])*f;
    else s.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);
   };
   effects.push(update);update(0);
  }
 }
}
function scene(id){
 openingCamera=null;
 epoch++;tapRes=null;dhol(false);
 for(const child of world.removeChildren())removeObject(child);
 for(const key of Object.keys(actors))delete actors[key];
 effects.length=0;tileLayers.length=0;scrollX=0;sceneStart=performance.now();
 const art=storyArt.locations[id]||{};scenery=group(world);
 laneTile=null;
 if(id==='sweetShop'){
  sprite('sweetShop',scenery,0,0);
 }else if(id==='lane'){
  laneTile=new PIXI.TilingSprite(frames.get('lane'),540,960);scenery.addChild(laneTile);
 }else if(id==='biji'){
  const yard=new PIXI.TilingSprite(frames.get('courtyard'),540,960);
  yard.tilePosition.x=courtyardOffset;scenery.addChild(yard);
 }else addScenery(scenery,art.bg);
 for(const [layer,rate] of [['far',.3],['near',1]]){
  if(!art[layer])continue;
  const parent=group(world);
  for(let i=0;i<3;i++)addScenery(group(parent,i*540),art[layer]);
  tileLayers.push({parent,rate});
 }
 cast=group(world);props=group(world);
 snapCam(DEF.z,DEF.x,DEF.y);
}
function scrollTo(x){
 scrollX=x;
 if(laneTile)laneTile.tilePosition.x=-x;
 for(const layer of tileLayers)layer.parent.x=-(x*layer.rate%540);
}
function mkActor(id,view,x,y,h,pose='idle'){
 const g=group(cast,x,y);
 if(!frames.has(id+'/'+view+'/idle'))view=view==='left'?'right':'left';
 const prefix=id+'/'+view+'/';
 const body=sprite(prefix+'idle',g);body.scale.set(h/400);
 const actor={id,view,g,x,y,h,prefix,body,frame:'',hold:0};
 actors[id]=actor;setF(actor,pose);return actor;
}
function setF(a,name){
 if(a.frame===name)return;
 const key=frames.has(a.prefix+name)?a.prefix+name:a.prefix+'idle';
 const carrying=a.hold || a.receiving;
 const texture=frames.get(carrying?key+'/carry':key);
 a.body.texture=texture;a.body.anchor.copyFrom(texture.defaultAnchor);a.frame=name;
 if(carrying){
  const [x,y]=storyArt.grips[key];a.grip={x:x*a.h/400,y:y*a.h/400};
  if(a.box)a.box.position.set(a.grip.x,a.grip.y+29*boxScale(a));
 }
}
function place(a){a.g.position.set(a.x,a.y)}
function refreshGrip(a){
 const name=a.frame||'idle';a.frame='';setF(a,name);
}
function hold(id,on,open){
 const a=actors[id];
 if(a.box){removeObject(a.box);a.box=null}
 a.hold=on?(open?2:1):0;
 if(on){
  a.box=sprite(open?'open':'closed',a.g);
  a.g.setChildIndex(a.box,0);a.box.scale.set(boxScale(a));
 }
 refreshGrip(a);
}
function fly(key,fx,fy,tx,ty,sec,arc=-90,spin=0,startScale=1,endScale=1){
 const s=sprite(key,props);
 return tween(k=>{
  s.position.set(fx+(tx-fx)*k,fy+(ty-fy)*k+arc*4*k*(1-k));s.angle=k*spin;s.scale.set(startScale+(endScale-startScale)*k);
 },sec).then(()=>{if(!s.destroyed)removeObject(s)});
}
function makeBike(parent,x,y){
 const g=group(parent,x,y);
 const wheels=[-60,60].map(dx=>sprite('wheel',g,dx));
 sprite('bareBike',g);
 return {g,wheels,x,y};
}
function loadRack(bike){sprite('closed',bike.g,-72,-106).scale.set(.8)}
function mkThief(x,y){
 if(actors.chacha)removeObject(actors.chacha.g);
 const bike=makeBike(props,x,y);
 bike.c=mkActor('chacha','right',x,y-6,330,'walk0');return bike;
}
function rideTo(bike,x,sec){
 const from=bike.g.x;
 return tween(k=>{
  bike.x=from+(x-from)*k;bike.g.x=bike.x;
  bike.c.x=bike.x;place(bike.c);setF(bike.c,WALK[Math.floor(k*sec*9)%6]);
  bike.wheels.forEach(w=>w.angle=bike.x*3);
 },sec);
}
function makeGate(){
 const g=group(cast);cast.setChildIndex(g,0);
 sprite('gate',g);
 const boom=sprite('boom',g,0,600);boom.angle=-75;
 for(const [i,y] of [538,560].entries()){
  const light=new PIXI.Graphics().beginFill(0xee3333).drawCircle(0,y,9).endFill();g.addChild(light);
  effects.push(t=>light.alpha=.6+.4*Math.cos(t*Math.PI*2/.6+i*Math.PI));
 }
 return {g,boom};
}
function fallingPetals(){
 for(let i=0;i<26;i++){
  const s=new PIXI.Graphics().lineStyle(1.5,0x3a1d12).beginFill(i%2?0xf08a1c:0xffc533).drawCircle(0,0,5+Math.random()*4).endFill();
  props.addChild(s);
  const x=Math.random()*540,period=3+Math.random()*3,offset=Math.random();
  effects.push(t=>{const u=(t/period+offset)%1;s.position.set(x+40*(1-Math.abs(2*u-1)),u*1000-20)});
 }
}
async function run(ids,sec,speed,extra){
 const start=scrollX;
 await tween(k=>{
  scrollTo(start+k*speed*sec);
  for(const id of ids)setF(actors[id],WALK[Math.floor(k*sec*12.5)%WALK.length]);
  if(extra)extra(k);
 },sec);
 for(const id of ids)setF(actors[id],'idle');
}

async function enterGame(){
 const buttons=[$('#play'),$('#quick-chase')];
 if(buttons[0].disabled)return false;
 buttons.forEach(b=>b.disabled=true);
 try{
  await readyStory();
  $('#title').classList.remove('on');
  return true;
 }catch(error){
  console.error(error);
  $('#title .sub').textContent='Graphics could not start. Please reopen the game and try again.';
  return false;
 }finally{buttons.forEach(b=>b.disabled=false)}
}

function addLaneCow(){
 const cow=sprite('lane-cow-0',cast);cast.setChildIndex(cow,0);
 cow.scale.set(-.64,.64);
 walkLaneCow((frame,x,y)=>{
  cow.texture=frames.get('lane-cow-'+frame);cow.position.set(x,y);
 });
}

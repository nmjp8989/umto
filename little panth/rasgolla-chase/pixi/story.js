// All scene objects share one renderer, camera and animation clock.
let storyRenderer, preload, world, scenery, cast, props, scrollX=0;
const frames=new Map(), tileLayers=[], effects=[];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
async function loadStoryGraphics(){
 const bicycleImage=await preloadBicycle();
 const bicycle=PIXI.BaseTexture.from(bicycleImage);
 for(let i=0;i<=bicycleStoppedFrame;i++){
  const texture=new PIXI.Texture(bicycle,new PIXI.Rectangle(i%bicycleColumns*bicycleWidth,Math.floor(i/bicycleColumns)*bicycleHeight,bicycleWidth,bicycleHeight));
  texture.defaultAnchor.set(144/bicycleWidth,302/bicycleHeight);
  frames.set('bicycle-'+i,texture);
 }
 const atlasPages=storyArt.pages;
 const [hurdles,bases]=await Promise.all([loadHurdleImages(),Promise.all(atlasPages.map(async url=>{
  const image=new Image(); image.src=url;await image.decode();
  return PIXI.BaseTexture.from(image);
 }))]);
 const courtyard=new Image();courtyard.src=courtyardURL;await courtyard.decode();
 frames.set("courtyard",PIXI.Texture.from(courtyard));
 const [lane,cow,shop,walkHome,bazaar,crossing,rails,canal,bank,packing,closing]=await Promise.all([laneURL,laneCowURL,sweetShopURL,walkHomeURL,bazaarURL,crossingURL,crossingRailURL,canalRoadURL,canalBankURL,packingShopURL,closingCourtyardURL].map(async url=>{
  const image=new Image();image.src=url;await image.decode();return PIXI.Texture.from(image);
 }));
 frames.set('lane',lane);frames.set('sweetShop',shop);frames.set('walkHome',walkHome);frames.set('bazaar',bazaar);frames.set('crossing',crossing);frames.set('rails',rails);frames.set('canal',canal);frames.set('canalBank',bank);frames.set('packingShop',packing);frames.set('closingCourtyard',closing);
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
 for(const [kind,image] of hurdles){
  const texture=PIXI.Texture.from(image);
  texture.defaultAnchor.set(.5,1);
  frames.set('hurdle-'+kind,texture);
 }
 await Promise.all(Object.entries(trainArt).map(async ([kind,art])=>{
  const image=new Image();image.src=art.url;await image.decode();
  const texture=PIXI.Texture.from(image);
  texture.defaultAnchor.set(0,1);frames.set(kind,texture);
 }));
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
let lastDraw,sceneStart=0,laneTile=null,railTile=null;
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
 epoch++;tapRes=null;
 for(const child of world.removeChildren())removeObject(child);
 for(const key of Object.keys(actors))delete actors[key];
 effects.length=0;tileLayers.length=0;scrollX=0;sceneStart=performance.now();
 const art=storyArt.locations[id]||{};scenery=group(world);
 laneTile=null;railTile=null;
 if(id==='sweetShop'||id==='canalBank'||id==='packingShop'||id==='closingCourtyard'){
  sprite(id,scenery);
 }else if(id==='lane'||id==='walkHome'||id==='bazaar'||id==='crossing'||id==='canal'){
  laneTile=new PIXI.TilingSprite(frames.get(id),540,frames.get(id).height);scenery.addChild(laneTile);
 }else if(id==='biji'){
  const yard=new PIXI.TilingSprite(frames.get('courtyard'),540,960);
  yard.tilePosition.x=courtyardOffset;scenery.addChild(yard);
 }else addScenery(scenery,art.bg);
 if(canalWaterBands[id])addCanalRipples(id);
 if(id==='crossing'){
  railTile=new PIXI.TilingSprite(frames.get('rails'),540,55);railTile.y=railY-39;scenery.addChild(railTile);
 }
 for(const [layer,rate] of [['far',.3],['near',1]]){
  if(laneTile||!art[layer])continue;
  const parent=group(world);
  for(let i=0;i<3;i++)addScenery(group(parent,i*540),art[layer]);
  tileLayers.push({parent,rate});
 }
 cast=group(world);props=group(world);
 snapCam(DEF.z,DEF.x,DEF.y);
}
function addCanalRipples(id){
 const layer=group(scenery);
 const strokes=rippleShapes.map(({length})=>{
  const stroke=new PIXI.Graphics();
  stroke.lineStyle(1.5,0xfff5d6,1,.5,true).moveTo(0,0).quadraticCurveTo(length*.46,-2,length,0);
  layer.addChild(stroke);
  return stroke;
 });
 effects.push(time=>animateCanalWater(id,time,scrollX,(i,x,y,length,alpha)=>{
  strokes[i].position.set(x,y);strokes[i].alpha=alpha;
 }));
}
function scrollTo(x){
 scrollX=x;
 if(laneTile)laneTile.tilePosition.x=-x;
 if(railTile)railTile.tilePosition.x=-x;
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
  a.box=sprite(open?'heldOpen':'heldClosed',a.g);
  a.box.scale.set(boxScale(a));
 }
 refreshGrip(a);
}
function fly(key,fx,fy,tx,ty,sec,arc=-90,spin=0,startScale=1,endScale=1){
 const s=sprite(key,props);
 return tween(k=>{
  s.position.set(fx+(tx-fx)*k,fy+(ty-fy)*k+arc*4*k*(1-k));const size=startScale+(endScale-startScale)*k;
  s.angle=k*spin;s.scale.set(size);
  if(key==='coin'&&!reducedMotion.matches)s.scale.x*=.15+.85*Math.abs(Math.cos(4*Math.PI*k));
 },sec).then(()=>{if(!s.destroyed)removeObject(s)});
}
function snatchPuff(x,y){
 const cloud=group(props,x,y);
 const puffs=[[-14,-6,20],[-24,9,13],[9,-13,21],[21,5,16],[5,16,18]];
 for(const [dx,dy,radius] of puffs){
  const puff=new PIXI.Graphics().lineStyle(2,0x8d6649,.65)
   .beginFill(0xffe8be).drawCircle(0,0,radius).endFill();
  puff.position.set(dx,dy);cloud.addChild(puff);
 }
 const rays=Array.from({length:14},(_,index)=>{
  const angle=index*Math.PI/7, radius=index%2?9:25;
  return [radius*Math.cos(angle),radius*Math.sin(angle)];
 }).flat();
 const flash=new PIXI.Graphics().beginFill(0xfff5ba).drawPolygon(rays).endFill();
 cloud.addChild(flash);
 return tween(progress=>{
  if(!reducedMotion.matches){
   cloud.scale.set(.45+1.2*(1-(1-progress)**3));
   puffs.forEach(([dx,dy],index)=>cloud.children[index].position.set(dx*(1+.8*progress),dy*(1+.8*progress)));
  }
  flash.alpha=Math.max(0,1-4*progress);
  cloud.alpha=1-progress**2;
 },.48).then(()=>{if(!cloud.destroyed)removeObject(cloud)});
}
function makeBike(parent,x,y,rider=false){
 const g=group(parent,x,y);
 g.scale.set(1.03,1.16);
 // Rotate the spokes independently of the rider frames to keep the wheels smooth.
 const wheels=rider?[-72,76].map(x=>{
  const wheel=new PIXI.Graphics().lineStyle(1.2,0x86776b);
  for(let spoke=0;spoke<24;spoke++){
   const angle=spoke*Math.PI/12;
   wheel.moveTo(0,0).lineTo(35*Math.cos(angle),35*Math.sin(angle));
  }
  wheel.lineStyle(1,0x68452e).beginFill(0xffc458).drawRoundedRect(-3,-33,6,13,2).endFill();
  wheel.lineStyle(1,0x544b40).beginFill(0xf9ecd3).drawRoundedRect(-2,25,4,8,1).endFill();
  g.addChild(wheel);wheel.position.set(x,-43);
  return wheel;
 }):[];
 const body=sprite('bicycle-'+(rider?0:bicycleParkedFrame),g);
 return {g,x,y,distance:0,place(at,distance,lookBack=false){
  this.x=at;this.distance=distance;g.x=at;
  for(const wheel of wheels)wheel.rotation=distance/40;
  if(rider)body.texture=frames.get('bicycle-'+bicycleFrame(distance,lookBack));
 },plantFoot(){body.texture=frames.get('bicycle-'+bicycleStoppedFrame)}};
}
function rackBoxCenter(bike){
 return {x:bike.x-72*bike.g.scale.x,y:bike.y-106*bike.g.scale.y};
}
function loadRack(bike){sprite('closed',bike.g,-72,-106).scale.set(.8)}
function mkThief(x,y,behindCast=false){
 return makeBike(behindCast?scenery:props,x,y,true);
}
function rideTo(bike,x,sec){
 const from=bike.x,startDistance=bike.distance;
 return tween(k=>{
  const travelled=(x-from)*k;
  bike.place(from+travelled,startDistance+travelled);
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
 const button=$('#play');
 if(button.disabled)return false;
 button.disabled=true;
 try{
  await readyStory();
  $('#title').classList.remove('on');
  return true;
 }catch(error){
  console.error(error);
  $('#title .sub').textContent='Graphics could not start. Please reopen the game and try again.';
  return false;
 }finally{button.disabled=false}
}

async function enterLane(id,x,y,h,delay){
 await sleep(delay);
 // The open courtyard aisle spans world x=115–244 at the threshold.
 const gateX=id==='pinku'?163:202;
 const a=mkActor(id,'right',gateX,564,h);
 await tween(k=>{
  const throughGate=Math.min(1,k/.34);
  const approach=Math.max(0,(k-.34)/.66);
  a.x=gateX+(x-gateX)*approach;
  a.y=564+52*throughGate+(y-616)*approach;
  a.g.scale.set(.48+.52*approach);
  setF(a,WALK[Math.floor(k*28)%WALK.length]);place(a);
 },3.2);
 setF(a,'idle');
}

function addLaneCow(){
 const cow=sprite('lane-cow-0',cast);cast.setChildIndex(cow,0);
 cow.scale.set(-.92,.92);
 walkLaneCow((frame,x,y)=>{
  cow.texture=frames.get('lane-cow-'+frame);cow.position.set(x,y);
 });
}

function addCrossingTrain(){
 const cars=group(cast,540,railY);
 cast.setChildIndex(cars,0);
 for(const {kind,x} of trainCars){
  const art=trainArt[kind],car=sprite(kind,cars,x,0);
  car.width=art.width;car.height=art.height;
 }
 return {place:x=>{cars.x=x},remove:()=>removeObject(cars)};
}

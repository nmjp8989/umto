import '../characters/malkiat.js';
import {simran} from '../studio-3d/simran.js';
import {kaurFamily} from '../studio-3d/kaur.js';
import * as T from '../studio-3d/vendor/three.module.min.js';
import {character} from '../studio-3d/body.js';
import {build} from './set.js';
import {clear,path,stops,distance} from './routes.js';

const $=id=>document.getElementById(id),canvas=$('view'),scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.06,96);
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true})}
catch(error){$('status').textContent='This world needs WebGL 2. Enable hardware acceleration and reload.';throw error}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
function resize(){
 renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
resize();window.addEventListener('resize',resize);
scene.background=new T.Color(0x9cd6ef);scene.fog=new T.FogExp2(0xffedcc,.024);
scene.add(new T.HemisphereLight(0xfff6eb,0xffdfb8,1.65));
const sun=new T.DirectionalLight(0xffead0,2.26);
sun.position.set(-9,17,9);scene.add(sun);renderer.shadowMap.enabled=true;sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:18,bottom:-18,near:.2,far:55});sun.shadow.normalBias=.018;sun.shadow.bias=-.00018;
const updateSet=build(scene);
const group=new T.Group();scene.add(group);
const shadow=new T.Mesh(new T.CircleGeometry(.39,32),new T.MeshBasicMaterial({color:0x492f1c,transparent:true,opacity:.22,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;shadow.position.y=.043;group.add(shadow);
const actors=kaurFamily(UmtoMalkiat,simran).slice(0,4),models=[];
let model;
function choose(i){
 if(model)model.root.visible=false;
 const item=actors[i];
 model=models[i]??=character(group,{id:item.id,build:1,faceWidth:1,noseWidth:1,beardLength:1,top:'vest',cut:'swept',...item.changes});
 model.root.scale.setScalar(.183);model.root.visible=true
}
actors.forEach(a=>$('cast').add(new Option(a.name,a.id)));$('cast').onchange=()=>choose($('cast').selectedIndex);choose(0);

const speed=1.64,home=stops[0].slice(1),tour=[home];
for(const dest of [[-9,1.5],[-7,5.4],stops[1].slice(1),[7,5.4],stops[2].slice(1),stops[3].slice(1)]){
 const leg=path(tour.at(-1),dest);
 if(!leg.length)throw Error('Unreachable '+dest);
 tour.push(...leg.slice(1))
}
const lengths=tour.slice(1).map((p,i)=>distance(tour[i],p)),arrival=lengths.reduce((a,b)=>a+b)/speed,total=arrival+2;
let pos=home,queue=[],playing=false,scripted=true,elapsed=0,sitting=0,seated=false,heading=0,walk=false,mode=0,zoom=1,angle=0;
const keys=new Set(),buttons=[],slider=$('time');slider.max=total;
function sample(t){
 elapsed=t;let d=t*speed;
 for(const [i,len] of lengths.entries()){
  const [x,z]=tour[i],dx=tour[i+1][0]-x,dz=tour[i+1][1]-z;
  if(d<=len){pos=[x+dx*d/len,z+dz*d/len];heading=Math.atan2(dx,dz);break}
  d-=len
 }
 seated=t>=arrival;sitting=Math.max(0,t-arrival);walk=t>0&&!seated;
 if(seated){pos=tour.at(-1);heading=Math.PI}
}
function free(){
 playing=scripted=walk=seated=false;queue=[];sitting=elapsed=0
}
function go(p){
 const route=path(pos,p);
 if(!route.length)return;
 free();queue=route.slice(1)
}
stops.forEach(([name,x,z])=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>go([x,z]);buttons.push(b);$('places').append(b)
});
$('play').onclick=()=>{
 if(!scripted||elapsed>=total){free();scripted=true;sample(0)}
 playing=!playing
};
slider.oninput=()=>{playing=false;scripted=true;queue=[];sample(+slider.value);group.rotation.y=heading};
$('seat').onclick=()=>{
 const stand=seated;free();seated=!stand;
 if(distance(pos,tour.at(-1))<.45)heading=Math.PI
};
$('cam').onclick=()=>{mode=(mode+1)%3;zoom=1;angle=0;$('cam').textContent='View · '+['Follow','Wide','Map'][mode]};
const control=['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'];
window.onkeydown=e=>{
 const k=e.key.toLowerCase();
 if(!control.includes(k)||e.target.tagName==='SELECT'||(e.target===slider&&k.startsWith('arrow')))return;
 e.preventDefault();if(!keys.has(k))free();keys.add(k)
};
window.addEventListener('change',e=>{if(e.target===$('cast'))e.target.blur()});
window.onkeyup=e=>keys.delete(e.key.toLowerCase());window.onblur=()=>keys.clear();
let pointer;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointer=[e.clientX,e.clientY,angle]};
canvas.onpointermove=e=>{if(pointer)angle=T.MathUtils.clamp(pointer[2]-(e.clientX-pointer[0])*.005,-.72,.72)};
canvas.onpointercancel=()=>pointer=null;
canvas.onpointerup=e=>{
 if(!pointer)return;
 const tap=distance(pointer,[e.clientX,e.clientY])<6;pointer=null;if(!tap)return;
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera);
 const p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());
 if(p)go([p.x,p.z])
};
canvas.onwheel=e=>zoom=T.MathUtils.clamp(zoom*Math.exp(e.deltaY*.001),.59,1.6);
const held=(a,b)=>+(keys.has(a)||keys.has(b));
function move(dt){
 walk=false;
 if(keys.size){
  const a=held('d','arrowright')-held('a','arrowleft'),b=held('s','arrowdown')-held('w','arrowup'),l=Math.hypot(a,b)||1;
  const dx=(a*Math.cos(angle)+b*Math.sin(angle))*dt*speed/l,dz=(b*Math.cos(angle)-a*Math.sin(angle))*dt*speed/l;
  const [x,z]=pos;if(clear(pos,[x+dx,z]))pos=[x+dx,z];if(clear(pos,[pos[0],z+dz]))pos=[pos[0],z+dz];
  walk=x!==pos[0]||z!==pos[1];if(walk)heading=Math.atan2(dx,dz)
 }else if(queue.length){
  const [x,z]=pos,[a,b]=queue[0],d=distance(pos,queue[0]);walk=true;heading=Math.atan2(a-x,b-z);
  if(d<=speed*dt)pos=queue.shift();else pos=[x+(a-x)*dt*speed/d,z+(b-z)*dt*speed/d]
 }else if(seated)sitting+=dt
}
let then=performance.now(),clock=0;
function frame(now){
 const dt=Math.min(.075,(now-then)/1000);then=now;clock+=dt;
 if(playing){sample(Math.min(total,elapsed+dt));if(elapsed>=total)playing=false}
 else if(!scripted)move(dt);
 const [x,z]=pos;updateSet(x,z);
 group.position.set(x,0,z);const diff=heading-group.rotation.y;
 group.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*13);
 model.pose(scripted?elapsed:clock,'Smile',true,seated?{action:'pose-sit',actionTime:Math.min(sitting,1.5)}:{walk});
 const inside=z<.5,scale=zoom*(mode===1?1.58:1)*(camera.aspect<.85?1.24:1);
 const blend=T.MathUtils.smoothstep(z,-1.2,2);
 const r=(5.35+1.39*blend)*scale;
 if(mode===2){camera.position.set(0,Math.max(25,49/camera.aspect),10);camera.far=500;camera.lookAt(0,0,0)}
 else{
  const yaw=angle*(.32+.68*blend);
  camera.position.set(x+Math.sin(yaw)*r,.9+(3.75-1.07*blend)*scale,z+Math.cos(yaw)*r);
  camera.lookAt(x,1.03,z-.44)
 }
 scene.fog.density=mode===2?.001:.024;camera.updateProjectionMatrix();renderer.render(scene,camera);
 buttons.forEach((b,i)=>b.classList.toggle('active',i===(inside?(x<0?0:3):x>4&&z<4?2:1)));
 slider.value=elapsed;$('clock').textContent=elapsed.toFixed(1)+' / '+total.toFixed(1)+'s';
 $('play').textContent=playing?'Ⅱ Pause':elapsed>=total?'↻ Replay':elapsed?'▶ Resume':'▶ Walk to school';
 $('seat').textContent=seated?'Stand':'Sit';requestAnimationFrame(frame)
}
$('status').hidden=true;requestAnimationFrame(frame)

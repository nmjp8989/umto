import * as T from '../studio-3d/vendor/three.module.min.js';
import {block} from './routes.js';
export function build(scene){
 const wood=0x9d532c,cream=0xffe7b6,blue=0x266495,navy=0x183750,leaf=0x5a973e,gold=0xfeb53c,brick=0xc96038;
 const unit=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1.0,1),pole=new T.CylinderGeometry(.8,1,1,10),mats=new Map(),batches=new Map();
 let parent=scene;
 function shape(g,c,x,y,z,w,h,d,angle=0){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.87,flatShading:true}));
  const o=new T.Mesh(g,mats.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=angle;o.castShadow=o.receiveShadow=true;
  if(parent===scene){
   const key=g.uuid+c;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
  }else parent.add(o);
 }
 const box=(...a)=>shape(unit,...a),orb=(...a)=>shape(ball,...a),post=(c,x,y,z,r,h,a=0)=>shape(pole,c,x,y,z,r,h,r,a);
 function sign(text,x,y,z,w,h,color,bg){
  const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);
  const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,1024,c.height);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+c.height*.59+'px sans-serif';ctx.fillStyle=color;ctx.fillText(text,512,c.height*.52,942);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);parent.add(o)
 }
 function plant(x,z){
  post(brick,x,.23,z,.29,.46);post(wood,x,.46,z,.28,.07);
  for(let j=-1;j<=1;j++){
   orb(leaf,x+j*.19,.69,z,.2,.31,.22);orb(j?gold:0xf36046,x+j*.2,.96,z,.085,.09,.085)
  }
 }
 function tree(x,z,s){
  post(wood,x,1.65*s,z,.24*s,3.3*s);
  for(let j=-1;j<=1;j++){
   post(wood,x+j*.42*s,2.46*s,z,.13*s,1.91*s,-j*.63);
   orb([0x6eaa38,leaf,0x85b739][j+1],x+j*s,(3.9-Math.abs(j)*.76)*s,z,1.49*s,1.44*s,1.5*s)
  }
 }
 box(0x94b94d,0,-.18,0,140,.28,110);
 box(0xdaa766,0,-.077,2,42,.12,15);
 box(0xc38d5e,0,-.044,5.5,45,.07,3.5);
 for(let i=-21;i<=21;i++){
  for(let j of [3.44,7.56])box(cream,i,.005,j,.981,.036,.58);
  tree(i*2.75,-12-2*Math.cos(i),1.16+.27*Math.sin(i));
  orb(0x709d70,i*3,0,-24,6,4+2*Math.sin(i),6);
  for(let k=0;k<4;k++)orb(gold,i+.23*k,.28,-8.5+.4*Math.cos(i+k),.27,.4,.31)
 }
 for(const x of [-15,-3,3,15]){
  tree(x,1.4,1.08);block(x,1.4,1.2,1.2);
  for(let j=-2;j<=2;j++)orb(leaf,x+j*.2,.19,1.69,.25,.24,.24);
  post(navy,x,1.47,3,.055,2.94);orb(cream,x,3,3,.22,.26,.22);post(navy,x,3.25,3,.26,.065);block(x,3,.26,.26)
 }
 for(let j=-7;j<=7;j++){
  const x=j*.54;box(wood,x,.52,-.38,.17,1.04,.15);
  orb(leaf,x,.36,-.95,.61,.54,.65);
  orb(j%2?gold:brick,x,.69,-.54,.1,.11,.1)
 }
 for(let y of [.27,.79])box(wood,0,y,-.45,8,.1,.1);
 block(0,-.7,8,1.1);
 for(const x of [-17,17]){tree(x,4,1.35);block(x,-3,6,6)}
 const rooms=[];
 function table(x,z,w,h,c){
  box(c,x,h,z,w,.09,.72);
  for(const dx of [-1,1])for(const dz of [-1,1])box(wood,x+dx*(w/2-.1),h/2,z+.27*dz,.083,h,.083);
  block(x,z,w,.72)
 }
 for(const x of [-9,9]){
  const school=x>0,trim=school?blue:brick;
  box(cream,x,1.97,-7,10,4,.2);block(x,-7,10,.2);
  box(0xdeb77e,x,-.04,-3.45,10,.09,7.04);
  for(let i=-4;i<=4;i++)box(0xce9f68,x+i,.009,-3.5,.014,.005,7);
  for(let i=1;i<7;i++)box(0xce9f68,x,.009,-i,10,.005,.014);
  const front=new T.Group();scene.add(front);
  const doors=[];
  for(const s of [-1,1]){
   box(cream,x+s*5,1.94,-3.5,.18,3.9,7);block(x+s*5,-3.5,.18,7);
   parent=front;
   const a=x+s*3;
   box(cream,a,1.92,0,4,3.85,.24);box(trim,a,.39,.14,4,.78,.09);block(a,0,4,.24);
   for(let i of [-1,1]){
    const u=a+.88*i;
    box(wood,u,1.92,.15,1.39,1.69,.12);box(0x76b7cd,u,1.92,.23,1.24,1.53,.07);
    for(let j of [-1,0,1])box(cream,u,1.92+j*.38,.29,1.27,.046,.05);
    box(cream,u,1.92,.29,.05,1.56,.05);box(wood,u,1.04,.23,1.53,.13,.36)
   }
   const door=new T.Group();front.add(door);doors.push({door,s});parent=door;
   box(trim,0,1.39,0,1,2.78,.12);
   for(let y of [.69,2.07])box(school?navy:wood,0,y,.07,.78,1.05,.046);
   orb(gold,-s*.33,1.31,.14,.065,.09,.062);
   parent=scene;plant(x+1.65*s,.63);block(x+1.65*s,.63,.62,.62);
  }
  parent=front;
  box(cream,x,3.32,0,2,1.07,.25);
  box(trim,x,3.95,-3.4,10.64,.28,7.88);
  box(school?cream:gold,x,4.13,-3.4,10.3,.14,7.6);
  box(trim,x,3.73,.54,5.38,1.03,.2);
  sign(school?'KHALSA SCHOOL':'ਸਾਡਾ ਘਰ',x,3.73,.652,5.17,.85,'#173456','#fff1ce');
  parent=scene;
  if(school){
   box(wood,x,2.01,-6.84,5.67,2.32,.13);
   sign('ੳ   ਅ   ੲ   ਸ   ਹ',x,2.02,-6.756,5.46,2.11,'#fff9d7','#23534a');
   box(wood,x,.89,-6.7,5.71,.09,.25);
   for(const dx of [-2.73,2.73])for(const z of [-4.83,-2.04]){
    table(x+dx,z,2.6,.72,oak());
    table(x+dx,z+.84,2.3,.38,wood);
    for(const u of [-.69,.69]){box(blue,x+dx+u,.799,z,.39,.056,.29);box(cream,x+dx+u,.83,z,.35,.016,.25)}
   }
   table(x,-4.06,1.36,.66,oak());box(0x457e91,x,.735,-4.06,.37,.05,.25)
  }else{
   box(0x307678,x-2.31,.41,-5.62,3.7,.79,1.28);box(0x469990,x-2.31,1,-6.14,3.7,1.12,.37);
   block(x-2.31,-5.62,3.7,1.28);
   for(let j of [-1,1])orb(gold,x-2.31+j,1.12,-5.78,.46,.39,.22);
   box(brick,x-1,.022,-3.46,4.7,.017,2.55);box(0xf8b961,x-1,.034,-3.46,4.4,.012,2.28);
   table(x-2.5,-3.72,1.87,.58,oak());
   box(0x598d91,x+2.33,.64,-6.27,4.39,1.28,1.02);block(x+2.33,-6.27,4.39,1.02);
   box(wood,x+2.33,1.32,-6.27,4.53,.13,1.11);
   for(let i=0;i<5;i++){const a=x+.61+i*.86;box(0x70a59b,a,.67,-5.76,.8,1.04,.08);orb(gold,a+.23,.97,-5.69,.05,.05,.05);post(i%2?brick:gold,a,1.61,-6.29,.19,.44);post(wood,a,1.85,-6.29,.19,.05)}
   sign('☀',x-2,2.5,-6.87,1.63,1.41,'#ffe894','#da855a')
  }
  rooms.push({front,x,doors})
 }
 function oak(){return 0xc6803f}
 for(const items of batches.values()){
  const m=new T.InstancedMesh(items[0].geometry,items[0].material,items.length);
  items.forEach((o,i)=>{o.updateMatrix();m.setMatrixAt(i,o.matrix)});
  m.receiveShadow=m.castShadow=true;scene.add(m)
 }
 return (a,z)=>{for(const {front,x,doors} of rooms){
  front.visible=!(Math.abs(a-x)<5&&z<.5);
  const f=T.MathUtils.clamp((2.65-Math.hypot(a-x,z))/1.44,0,1);
  for(const {door,s} of doors)door.position.set(x+s*(.5+f),0,-.19)
 }};
}

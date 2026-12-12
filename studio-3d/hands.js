import * as T from './vendor/three.module.min.js';
import {group,loft,stroke,oval,shade} from './geometry.js';

// Forearm and band share this taper. Coordinates are measured up the arm
// from the wrist crease, before the small independent hand rotation.
export const radiusAt = y => .173+.092*y;
export function wristFrame(shoulder,side){
  const joint=group(shoulder,'distal forearm',side*.222,-2.31,.307);
  joint.rotation.order='ZXY';
  joint.rotation.z=-side*.105;
  joint.rotation.x=-.26;
  joint.updateMatrix();
  return joint;
}

export function addWatch(forearm,side){
  const mount=group(forearm,'watch');
  const leather='#462a21',brass='#deac63',ink='#14262c';
  const band=(name,color,lo,hi,extra)=>{
    const ring=loft(mount,color,[lo,lo+.012,hi-.012,hi].map((h,i)=>{
      const r=radiusAt(h)+extra+(i===1||i===2?.004:0);
      return [h,r,r];
    }));
    ring.name=name;
  };
  band('strap',leather,.124,.327,.023);
  for(const y of [.143,.296])band('piping',shade(leather,1.84),y,y+.024,.028);
  const dial=group(mount,'dial',0,.226,0);
  dial.rotation.y=side*.97;
  // The dial's local +Z points away from the back of the hand.
  function disc(name,color,z,r,depth){
    const part=loft(dial,color,[[0,r*.93,r*.93],[.006,r,r],[depth-.006,r,r],[depth,r*.94,r*.94]],null,40);
    part.name=name;
    part.rotation.x=Math.PI/2;
    part.position.z=z;
  }
  disc('case',brass,.206,.159,.066);
  disc('face',ink,.269,.134,.013);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const tick=oval(dial,brass,.111*Math.sin(a),.111*Math.cos(a),.284,.006,i%3?.009:.015,.004);
    tick.rotation.z=-a;
  }
  stroke(dial,'#fff3cd',[[-.058,.035,.29],[0,0,.29],[.062,.068,.29]],.009,.9);
  oval(dial,brass,0,0,.295,.014,.014,.008);
  oval(dial,brass,.163,0,.236,.014,.028,.023);
}

export function relaxedHand(forearm,side,skin){
  const wrist=group(forearm,'wrist');
  const palm=group(wrist,'hand');
  // Local +Z is the back of the hand. The thumbs point forward and
  // the finger pads turn inward toward the corresponding thigh.
  palm.rotation.y=side*1.16;
  const hand=loft(palm,skin,[
    [-.462,.179,.084,0,-.013],[-.405,.232,.115],[-.328,.244,.128],
    [-.2,.232,.15],[-.081,.184,.16],[0,.173,.173],[.105,.18266,.18266],[.197,.19112,.19112]
  ]);
  for(let i=0;i<4;i++){
    const len=[.36,.398,.365,.295][i],r=[.064,.066,.061,.054][i];
    const finger=group(palm,['index','middle','ring','little'][i],side*(i-1.5)*.115,-.39+(i===3?.03:0),.007);
    const curl=.105+i*.023;
    finger.rotation.z=side*(i-1.5)*.043;
    loft(finger,skin,[
      [-len,.017,.019,0,-curl],[-len+.015,r*.68,r*.69,0,-curl+.008],[-len+.034,r*.88,r*.89,0,-curl+.019],
      [-len+.061,r*.89,r*.97,0,-curl+.039],[-len*.54,r*.96,r*1.02,0,-curl*.24],
      [-len*.3,r,r*1.06,0,-.006],[0,r*1.08,r*1.11],[.062,r*.58,r*.61]
    ],null,24);
  }
  const thumb=group(palm,'thumb',-side*.155,-.16,-.046);
  loft(thumb,skin,[
    [-.367,.021,.024,-side*.102,-.147],[-.344,.063,.056,-side*.112,-.137],
    [-.272,.076,.072,-side*.134,-.09],[-.18,.079,.084,-side*.098,-.057],
    [-.098,.099,.105,-side*.043,-.027],[.012,.064,.067]
  ],null,28);
  // Blend the crease across the wrist pivot. The upper rings are locked
  // to the forearm so the joint stays smooth while the hand flexes.
  const pos=hand.geometry.attributes.position;
  const base=pos.array.slice();
  const v=new T.Vector3(),inverse=new T.Matrix4(),rest=new T.Matrix4();
  palm.updateMatrix();
  rest.copy(palm.matrix);
  return {pose(pitch,roll){
    if(pitch!==null)wrist.rotation.set(pitch,0,roll);
    wrist.updateMatrix();
    inverse.multiplyMatrices(wrist.matrix,palm.matrix).invert().multiply(rest);
    for(let i=0;i<pos.count;i++){
      const offset=i*3,y=base[offset+1];
      if(y<-.165)continue;
      const weight=T.MathUtils.smoothstep(y,-.165,.08);
      v.fromArray(base,offset).applyMatrix4(inverse);
      pos.setXYZ(i,base[offset]+(v.x-base[offset])*weight,y+(v.y-y)*weight,base[offset+2]+(v.z-base[offset+2])*weight);
    }
    pos.needsUpdate=true;
    hand.geometry.computeVertexNormals();
  }};
}

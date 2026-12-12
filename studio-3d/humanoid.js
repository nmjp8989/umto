import * as T from './vendor/three.module.min.js';
import {motions} from './motion-bank.js?v=23';
const V=T.Vector3,Q=T.Quaternion,clamp=T.MathUtils.clamp;
const xAxis=new V(1,0,0);

// Shared control skeleton. The procedural skin, clothing and facial rig stay
// on their own meshes. Bone lengths come from the target, never the clip.
export function humanoid(b){
  const bones=[];
  function bone(name,parent,x=0,y=0,z=0){
    const node=new T.Bone();node.name=name;node.position.set(x,y,z);
    parent?.add(node);bones.push(node);return node;
  }
  const hips=bone('Hips',null,0,3.57*b.legs),spine=bone('Spine',hips,0,b.hip-hips.position.y);
  const chest=bone('Spine2',spine,0,b.shoulder-b.hip),neck=bone('Neck',chest,0,.52*b.trunk);
  bone('Head',neck,0,b.headY-b.shoulder-.52*b.trunk);
  // Keep body scaling above both leg chains so the cuff and ankle use
  // exactly the same space on a tall adult, toddler or broad build.
  const lower=new T.Group();
  lower.name='lower body';lower.scale.set(b.hips,b.legs,b.hips);hips.add(lower);
  const sides=[-1,1].map((s,i)=>{
    const n=s<0?'Right':'Left',shoulder=bone(n+'Shoulder',chest,s*.55*b.span);
    const arm=bone(n+'Arm',shoulder,s*.754*b.span);
    const elbow=bone(n+'ForeArm',arm,s*.22*b.arm,-1.125*b.reach,-.034*b.arm);
    const hand=bone(n+'Hand',elbow,s*.002*b.arm,-1.185*b.reach,.341*b.arm);
    const leg=bone(n+'UpLeg',lower,s*.555),knee=bone(n+'Leg',leg,0,-1.61);
    const foot=bone(n+'Foot',knee,s*.097,b.ankle-1.96,0);
    bone(n+'ToeBase',foot,0,-b.ankle,.66);
    return {s,offset:1+7*i,arm,elbow,hand,leg,knee,foot};
  });
  hips.updateMatrixWorld(true);
  const skeleton=new T.Skeleton(bones);
  const points=Array.from({length:15},()=>new V());
  function sample(id,t,duration){
    const clip=motions.get(id);
    if(!clip)return null;
    const {data}=clip,last=data.length/45-1;
    const at=(Math.max(0,t)%clip.duration)/clip.duration*last;
    const a=Math.floor(at),f=at-a;
    for(let j=0;j<15;j++){
      const k=45*a+j*3;
      points[j].fromArray(data,k).lerp(new V().fromArray(data,k+45),f);
    }
    const blend=duration?T.MathUtils.smoothstep(Math.min(t,duration-t),0,Math.min(.16,duration*.25)):1;
    const across=points[8].clone().sub(points[1]);
    const yaw=clamp(Math.atan2(-across.z,across.x),-.78,.78)*blend;
    const pitch=clamp(Math.atan2(points[0].z,points[0].y),-.24,.39)*blend;
    spine.rotation.set(pitch,yaw,0,'YXZ');
    const inv=spine.quaternion.clone().invert();

    for(const side of sides){
      const {s,offset:k,arm,elbow,leg,knee,foot}=side;
      const dir=j=>points[k+j+1].clone().sub(points[k+j]).normalize();
      const u=dir(0).applyQuaternion(inv),v=dir(1).applyQuaternion(inv);
      // Keep elbows outside the ribcage, including broad and XL builds.
      u.x=s*Math.max(s*u.x,.14+b.angle+.1*Math.max(0,b.arm-1));u.normalize();
      const ref=new V(s*.22,-1.125,-.034).normalize();
      const swing=new Q().setFromUnitVectors(ref,u);
      const normal=new V().crossVectors(u,v);
      const baseAxis=new V(-1,0,0).applyQuaternion(swing).projectOnPlane(u).normalize();
      const twist=Math.atan2(u.dot(baseAxis.clone().cross(normal)),baseAxis.dot(normal));
      const angle=u.angleTo(v);
      swing.premultiply(new Q().setFromAxisAngle(u,clamp(twist,-1.52,1.52)*T.MathUtils.smoothstep(angle,.12,.54)));
      arm.quaternion.setFromAxisAngle(new V(0,0,1),s*b.angle).slerp(swing,blend);
      side.bend=clamp(angle-.29,0,1.93)*blend;
      elbow.quaternion.setFromAxisAngle(xAxis,-side.bend);
      const thigh=dir(3),shin=dir(4),toe=dir(5);
      side.flex=clamp(thigh.angleTo(shin),0,1.96)*blend;
      knee.quaternion.setFromAxisAngle(xAxis,side.flex);
      const roll=clamp(Math.atan2(thigh.x,-thigh.y),-.4,.4);
      const forward=clamp(Math.atan2(-thigh.z,-thigh.y),-1.44,.85);
      leg.rotation.set(forward*blend,0,roll*blend,'ZXY');
      const pitch=clamp(Math.atan2(-toe.y,toe.z)-.54,-.4,1.16)*blend;
      // Remove the entire thigh + shin rotation before applying toe pitch.
      // Keep ankle flexion within reach even when the heel rises in a sprint.
      const shinPitch=forward*blend+side.flex;
      const toePitch=clamp(pitch,shinPitch-.83,shinPitch+.76);
      foot.quaternion.copy(knee.quaternion).invert().multiply(leg.quaternion.clone().invert())
        .multiply(new Q().setFromEuler(new T.Euler(toePitch,s*.145,0,'YXZ')));
    }
    return {sides,yaw,pitch};
  }
  return {skeleton,sample,hips,lower,sides};
}

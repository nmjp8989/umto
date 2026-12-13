import * as T from './vendor/three.module.min.js';

// Two-bone skinning in shoulder space. Skin, cuff and sleeve blend across
// the hinge. Everything below the wrist travels with the forearm joint.
export function bindElbow(shoulder,forearm,s,b){
  const hinge=new T.Vector3(s*.22,-1.125,-.034);
  const axis=forearm.position.clone().sub(hinge).normalize();
  const rest=forearm.position.clone(),baseRotation=forearm.quaternion.clone();
  const surfaces=shoulder.children.filter(o=>o.isMesh).map(o=>{
    const p=o.geometry.attributes.position;
    const weights=Float32Array.from({length:p.count},(_,i)=>1-T.MathUtils.smoothstep(p.getY(i),-1.45,-.81));
    return {geo:o.geometry,p,weights,base:p.array.slice()};
  });
  const q=new T.Quaternion(),v=new T.Vector3();
  // Solve the elbow on the circle where the upper and lower arm meet.
  // Normalising in scaled shoulder space preserves both actual bone lengths.
  const ready=new T.Vector3(s*(.512+.19*(b.arm-.84)),b.hip+(.63+.061*s)*b.trunk,
    .775*b.belly+.28*Math.max(0,b.belly-1)+.433+.18*Math.max(0,b.belly-1)+s*.119);
  const target=ready.sub(shoulder.position).divide(shoulder.scale);
  const upper=hinge.length(),lower=rest.distanceTo(hinge);
  const d=Math.min(target.length(),upper+lower-.008);
  target.setLength(d);
  const along=(upper*upper-lower*lower+d*d)/(2*d);
  const pole=new T.Vector3(s*.93,-.83,-.43);
  pole.addScaledVector(target,-pole.dot(target)/(d*d)).setLength(Math.sqrt(Math.max(0,upper*upper-along*along)));
  const elbow=target.clone().multiplyScalar(along/d).add(pole);
  const shoulderTurn=new T.Quaternion().setFromUnitVectors(hinge.clone().normalize(),elbow.clone().normalize());
  const direction=target.clone().sub(elbow).normalize().applyQuaternion(shoulderTurn.clone().invert());
  const palm=forearm.getObjectByName('hand');
  // Twist about the upper arm, then flex around its local elbow axis.
  // Using rest coordinates keeps the wrist and jewellery on the same bone.
  const upperAxis=hinge.clone().normalize(),lateral=new T.Vector3(1,0,0);
  const twistQ=new T.Quaternion();
  const home=shoulder.position.clone();
  // Pronation is shared by the forearm and wrist. Rolling the hand alone
  // would pinch the wrist seam and leave the watch behind.
  const rollAxis=new T.Vector3(0,1,0).applyQuaternion(baseRotation);
  const rollQ=new T.Quaternion();
  let last,lastTurn;
  return (close,pose,blend=0,goal=null)=>{
    shoulder.position.copy(home);
    if(pose?.rotation)shoulder.quaternion.copy(pose.rotation);
    else if(pose){
      const lift=pose.lift*blend;
      shoulder.position.x-=s*.14*b.arm*lift;
      shoulder.position.y+=.078*lift;
      shoulder.quaternion.setFromAxisAngle(v.set(0,0,1),s*(b.angle+lift))
        .multiply(twistQ.setFromAxisAngle(upperAxis,-s*pose.twist*blend));
      if(pose.forward)shoulder.quaternion.premultiply(twistQ.setFromAxisAngle(lateral,-pose.forward*blend));
    }
    const state=close?-1:pose?pose.bend*blend:0;
    const turn=pose?s*pose.turn*blend:0;
    if(!goal&&last===state&&lastTurn===turn)return;
    lastTurn=turn;
    last=goal?null:state;
    if(close)shoulder.quaternion.copy(shoulderTurn);
    if(close)q.setFromUnitVectors(axis,direction);
    else q.setFromAxisAngle(lateral,-state);
    if(goal){
      // Nonuniform arm scaling precedes shoulder rotation. Refine in
      // local space so long sleeves and broad arms hit the same target.
      const delta=goal.point.clone().sub(home),lift=new T.Quaternion();
      const target=new T.Vector3(),joint=new T.Vector3(),inv=new T.Quaternion();
      for(let pass=0;pass<5;pass++){
        target.copy(delta).applyQuaternion(inv.copy(lift).invert()).divide(shoulder.scale).applyQuaternion(lift);
        const distance=T.MathUtils.clamp(target.length(),Math.abs(upper-lower)+.01,upper+lower-.004);
        target.setLength(distance);
        const along=(upper*upper-lower*lower+distance*distance)/(2*distance);
        joint.set(s*.98,-1,-.24).projectOnPlane(v.copy(target).normalize())
          .setLength(Math.sqrt(Math.max(0,upper*upper-along*along))).addScaledVector(target,along/distance);
        lift.setFromUnitVectors(upperAxis,joint.normalize());
      }
      const local=delta.applyQuaternion(inv.copy(lift).invert()).divide(shoulder.scale).sub(hinge).normalize();
      shoulder.quaternion.setFromAxisAngle(v.set(0,0,1),s*b.angle).slerp(lift,goal.weight);
      q.identity().slerp(new T.Quaternion().setFromUnitVectors(axis,local),goal.weight);
    }
    forearm.position.copy(rest).sub(hinge).applyQuaternion(q).add(hinge);
    forearm.quaternion.copy(q).multiply(baseRotation);
    forearm.rotateY(turn);
    if(palm){
      palm.parent.quaternion.identity();
      if(goal){
        const world=new T.Quaternion().setFromEuler(goal.palm);
        if(goal.plant)world.slerp(new T.Quaternion().setFromAxisAngle(lateral,-Math.PI/2-goal.pitch),goal.plant);
        const turn=shoulder.quaternion.clone().multiply(forearm.quaternion).invert()
          .multiply(world).multiply(palm.quaternion.clone().invert());
        palm.parent.quaternion.slerp(turn,goal.weight);
      }
      if(close){
        const pose=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-s*1.095);
        palm.parent.quaternion.copy(shoulderTurn).multiply(forearm.quaternion).invert()
          .multiply(pose).multiply(palm.quaternion.clone().invert());
      }
    }
    for(const {geo,p,weights,base} of surfaces){
      for(let i=0;i<p.count;i++){
        const k=i*3,w=weights[i];
        if(w===0)continue;
        v.fromArray(base,k);
        if(turn&&v.y< -1.28){
          const factor=T.MathUtils.smoothstep(-v.y,1.28,2.03);
          v.sub(rest).applyQuaternion(rollQ.setFromAxisAngle(rollAxis,turn*factor)).add(rest);
        }
        v.sub(hinge).applyQuaternion(q).add(hinge);
        p.setXYZ(i,base[k]+w*(v.x-base[k]),base[k+1]+w*(v.y-base[k+1]),base[k+2]+w*(v.z-base[k+2]));
      }
      p.needsUpdate=true;
      geo.computeVertexNormals();
    }
  };
}

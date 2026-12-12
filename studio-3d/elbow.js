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
  let last;
  return close=>{
    if(last===close)return;
    last=close;
    shoulder.quaternion.copy(close?shoulderTurn:new T.Quaternion());
    q.setFromUnitVectors(axis,close?direction:v.set(-s*.088,-1.05,.426).normalize());
    forearm.position.copy(rest).sub(hinge).applyQuaternion(q).add(hinge);
    forearm.quaternion.copy(q).multiply(baseRotation);
    if(palm){
      palm.parent.quaternion.identity();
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
        v.fromArray(base,k).sub(hinge).applyQuaternion(q).add(hinge);
        p.setXYZ(i,base[k]+w*(v.x-base[k]),base[k+1]+w*(v.y-base[k+1]),base[k+2]+w*(v.z-base[k+2]));
      }
      p.needsUpdate=true;
      geo.computeVertexNormals();
    }
  };
}

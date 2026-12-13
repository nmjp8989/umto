import * as T from './vendor/three.module.min.js';

// Convex cross sections in pelvis space. Each plane records how far the
// trousers reach in one direction at a given height. Propagating support
// between slices lets the cloth bridge the legs instead of wrapping each one.
const N=24,H=48;
const sin=Array.from({length:N},(_,i)=>Math.sin(i*2*Math.PI/N));
const cos=Array.from({length:N},(_,i)=>Math.cos(i*2*Math.PI/N));
export function garmentFit(b,rig,upper,c){
  const support=new Float32Array(N*H),surface=new Float32Array(N*H);
  const p=new T.Vector3(),q=new T.Vector3(),mat=new T.Matrix4(),inverse=new T.Matrix4();
  const padding=c.suit==="anarkali"?.14:.105;
  const step=b.legs*.105,offset=b.hip-38*step;
  const level=y=>T.MathUtils.clamp((y-offset)/step,0,H-1.001);
  function record(table,x,y,z){
    const k=Math.round(level(y))*N;
    for(let n=0;n<N;n++)table[k+n]=Math.max(table[k+n],x*sin[n]+z*cos[n]);
  }
  function bridge(table,up,down){
    for(let k=N;k<table.length;k++)table[k]=Math.max(table[k],table[k-N]-step*up);
    for(let k=table.length-N-1;k>=0;k--)table[k]=Math.max(table[k],table[k+N]-step*down);
  }
  function radius(table,x,y,z){
    const t=level(y),k=Math.floor(t)*N,f=t%1;
    let r=Infinity;
    for(let n=0;n<N;n++){
      const dot=x*sin[n]+z*cos[n];
      if(dot>0)r=Math.min(r,(table[k+n]*(1-f)+table[k+n+N]*f)/dot);
    }
    return r;
  }
  // A lifted heel can rise inside a long hem during a sprint.
  const colliders=rig.sides.flatMap(({trousers,foot})=>[trousers,
    ...(c.suit==='anarkali'||c.suit==='straight'?foot.getObjectByName('boot').children.slice(0,2):[])]);
  let drop=0,posture;
  function prepare(motion){
    drop=motion.drop;
    posture=motion.posture?motion:null;
    upper.updateMatrix();
    inverse.copy(upper.matrix).invert();
    support.fill(0);surface.fill(0);
    for(const trousers of colliders){
      const pos=trousers.geometry.attributes.position;
      mat.identity();
      for(let node=trousers;node!==upper.parent;node=node.parent)mat.premultiply(node.matrix);
      for(let i=0;i<pos.count;i+=2){
        p.fromBufferAttribute(pos,i).applyMatrix4(mat);
        record(support,p.x,p.y+drop,p.z);
      }
    }
    bridge(support,1.18,.56);
  }
  function fit(pos,base,part){
    for(let i=0;i<pos.count;i++){
      const k=3*i,x=base[k],y=base[k+1],z=base[k+2];
      const w=1-T.MathUtils.smoothstep(y,b.hip+.03,b.hip+.65*b.trunk);
      if(!w){pos.setXYZ(i,x,y,z);continue}
      // Retain the original pleats and seam coordinates. Allow the forward
      // panel to ride up slightly as a thigh lifts.
      const r=Math.hypot(x,z),dx=x/r,dz=z/r;
      const clearance=radius(support,dx,y,dz)+padding;
      const lift=Math.max(0,Math.min(.36,(clearance-r)*.37))*T.MathUtils.smoothstep(b.hip-y,0,.9);
      let worldY=y+lift-drop;
      if(posture?.sit||posture?.cross||posture?.kneel){
        const apron=posture.cross||posture.sit;
        const front=T.MathUtils.smoothstep(dz,-.85,.65);
        const compression=apron?(.36+.41*front)*posture.blend:.32*posture.kneel;
        const rise=Math.max(0,b.hip+.21*b.trunk-y)*compression;
        worldY=Math.max(.065,worldY+rise);
      }
      const target=radius(support,dx,worldY+drop,dz)+padding;
      const delta=target-r;
      const stretch=.5*(delta+Math.hypot(delta,.083));
      p.set(x+dx*stretch,worldY,z+dz*stretch).applyMatrix4(inverse);
      q.set(x,y,z).lerp(p,w);
      pos.setXYZ(i,q.x,q.y,q.z);
    }
    pos.needsUpdate=true;part.geometry.computeVertexNormals();
    for(let i=0;i<pos.count;i+=2){
      p.fromBufferAttribute(pos,i).applyMatrix4(upper.matrix);
      record(surface,p.x,p.y+drop,p.z);
    }
    bridge(surface,1,1);
  }
  // Test hand and forearm clearance against the dressed silhouette, then
  // rotate outward at the shoulder without moving the wrist off its joint.
  const turn=new T.Quaternion(),axis=new T.Vector3(0,0,1);
  function clearArm(shoulder,s){
    const wrist=shoulder.getObjectByName('distal forearm');
    wrist.updateMatrix();
    for(let j=0;j<4;j++){
      shoulder.updateMatrix();
      mat.multiplyMatrices(upper.matrix,shoulder.matrix).multiply(wrist.matrix);
      let extra=0;
      for(const h of [-.62,-.32,0,.36,.72]){
        p.set(0,h,0).applyMatrix4(mat);
        const y=p.y+drop,r=Math.hypot(p.x,p.z);
        if(y<b.hip-2*b.legs||y>b.shoulder-.15||r<.01)continue;
        const margin=h>.2?.31*b.arm:.236;
        const depth=radius(surface,p.x/r,y,p.z/r)+margin-r;
        if(depth>0)extra=Math.max(extra,depth/Math.max(.9,b.shoulder-y));
      }
      if(extra<.003)break;
      shoulder.quaternion.premultiply(turn.setFromAxisAngle(axis,s*Math.min(.115,extra)));
    }
  }
  // Apply the same outer boundary to the free end of the dupatta. The
  // neckline stays attached to the shoulders. Each panel starts anew from
  // its authored pose so seeking cannot accumulate offsets.
  const back=new T.Matrix4();
  function outerLayer(panel){
    if(!panel)return;
    mat.identity();
    for(let node=panel;node!==upper.parent;node=node.parent){
      node.updateMatrix();
      mat.premultiply(node.matrix);
    }
    back.copy(mat).invert();
    const pos=panel.geometry.attributes.position;
    let moved=false;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(mat);
      const y=p.y+drop;
      if(posture?.down){
        // The loose scarf end falls toward the back during the bow.
        const sag=posture.down*T.MathUtils.smoothstep(b.shoulder-p.z,drop-.6,drop+2.2);
        p.y-=sag*Math.max(0,p.y-1.98);
        p.z+=.38*sag;
        p.applyMatrix4(back);pos.setXYZ(i,p.x,p.y,p.z);moved=true;
        continue;
      }
      if(y>b.shoulder||y<.6*b.legs)continue;
      const r=Math.hypot(p.x,p.z);
      if(r<.01)continue;
      const reach=radius(surface,p.x/r,y,p.z/r)+.085;
      if(reach<=r)continue;
      const scale=1+(reach/r-1)*(1-T.MathUtils.smoothstep(y,b.shoulder-.5,b.shoulder));
      p.x*=scale;p.z*=scale;
      p.applyMatrix4(back);pos.setXYZ(i,p.x,p.y,p.z);moved=true;
    }
    if(moved){pos.needsUpdate=true;panel.geometry.computeVertexNormals()}
  }
  return {prepare,fit,clearArm,outerLayer};
}

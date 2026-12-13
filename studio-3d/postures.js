import * as T from './vendor/three.module.min.js';
import {group,loft,patch,oval} from './geometry.js?v=3';

const V=T.Vector3,Q=T.Quaternion,smooth=T.MathUtils.smoothstep;
const half=Math.PI/2;
export const postures={
  'pose-sit':['Sit on stool',4],
  'pose-cross':['Sit cross-legged',5],
  'pose-fold':['Fold hands',3],
  'pose-matha':['Matha Tek',6]
};

// Orient the thigh and its bend plane together. The shin skin uses the same
// positive hinge angle as the knee, even when both hips turn out.
function crossed(s){
  const y=new V(-s*.78,.055,-.62).normalize();
  const shin=new V(-s*.96,-.14+s*.125,.25).normalize();
  const z=shin.clone().negate().projectOnPlane(y).normalize();
  const x=y.clone().cross(z);
  return {q:new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z)),flex:Math.acos(-y.dot(shin))};
}

export function postureRig(root,rig,b,head,skin){
  let seat,profile;
  // Sample the actual forehead and headgear support curve once. A broad
  // dastar touches the floor sooner than uncovered hair.
  function clearance(angle){
    if(!profile){
      profile=new Float32Array(101).fill(-10);
      const matrix=new T.Matrix4(),p=new V();
      head.traverse(obj=>{
        if(!obj.isMesh)return;
        matrix.identity();
        for(let n=obj;n!==head;n=n.parent){n.updateMatrix();matrix.premultiply(n.matrix)}
        const pos=obj.geometry.attributes.position;
        for(let i=0;i<pos.count;i+=5){
          p.fromBufferAttribute(pos,i).applyMatrix4(matrix).multiply(head.scale);
          if(p.y<-.6||p.z<0)continue;
          const j=Math.min(100,Math.floor((p.y+.6)*25));
          profile[j]=Math.max(profile[j],p.z);
        }
      });
    }
    const sin=Math.sin(angle),cos=Math.cos(angle);
    let depth=0;
    for(let j=0;j<profile.length;j++)depth=Math.max(depth,profile[j]*sin-(j*.04-.58)*cos);
    return depth+.018;
  }
  const feet=rig.sides.map(({s,foot})=>{
    const shoe=foot.getObjectByName('boot'),bare=group(shoe.parent,'bare foot',0,shoe.position.y,0);
    oval(bare,skin,0,.199,.182,.289,.176,.52);
    oval(bare,skin,0,.28,0,.215,.242,.262);
    for(let i=0;i<5;i++)oval(bare,skin,s*(i*.109-.207),.125,.656-.031*i,.078-.006*i,.085,.15);
    bare.visible=false;
    return {shoe,bare,cross:crossed(s)};
  });
  return (id,t,duration)=>{
    if(seat)seat.visible=false;
    const floor=id==='pose-cross'||id==='pose-matha';
    for(const {bare,shoe} of feet){bare.visible=floor;shoe.visible=!floor}
    if(!Object.hasOwn(postures,id))return null;
    const bow=id==='pose-matha',cross=id==='pose-cross',sit=id==='pose-sit';
    const length=duration||postures[id][1];
    const time=duration?Math.min(t,length-t):bow?Math.min(t%length,length-t%length):t;
    const phase=Math.max(0,time/length);
    const blend=smooth(time,0,Math.min(length*.29,bow?1.42:cross?1.08:.72));
    const down=bow?smooth(phase,.205,.438):0;
    const hands=bow?smooth(phase,0,.104):blend;
    const kneel=bow?smooth(phase,.075,.284):0;
    const pitch=bow?.2*kneel+1.39*down:(sit?.08:cross?.052:.042)*blend;
    for(const [i,side] of rig.sides.entries()){
      const {leg,knee,foot,s}=side;
      leg.quaternion.identity();
      let flex=0;
      if(cross){
        leg.quaternion.slerp(feet[i].cross.q,blend);
        flex=feet[i].cross.flex*blend;
      }else if(sit){
        leg.rotation.x=-half*blend;
        flex=half*blend;
      }else if(bow){
        leg.rotation.x=-1.01*kneel;
        flex=2.56*kneel;
      }
      side.flex=flex;
      knee.rotation.set(flex,0,0);
      const toe=new Q().setFromEuler(new T.Euler(bow?2.54*kneel:0,
        cross?s*(.145-1.61*blend):s*.145,0,'YXZ'));
      foot.quaternion.copy(knee.quaternion).invert().multiply(leg.quaternion.clone().invert()).multiply(toe);
    }
    const motion={sides:rig.sides,yaw:0,pitch,posture:true,down,blend,floor,cross,sit,kneel,
      soles:feet.flatMap(({bare,shoe})=>floor?bare.children:[shoe.children[0]])};
    motion.place=()=>{
      const waist=b.hip-motion.drop;
      if(sit&&blend>.02){
        if(!seat){
          seat=group(root,'low stool');
          patch(seat,'#995d37',0,.938,-1.01,2.58,.115,1.52,.055);
          for(const x of [-1,1])for(const z of [-.8,.34])
            loft(seat,'#69422d',[[0,.103,.103,x,z],[.9,.13,.13,x,z]],null,12);
        }
        seat.visible=true;
        seat.scale.set(b.hips,Math.max(.1,1.96*b.legs-.465*b.hips)*blend,b.hips);
        seat.position.z=-1.52*(1-blend);
      }
      if(bow){
        let lo=.92,hi=2.04;
        for(let n=0;n<12;n++){
          const a=(lo+hi)/2;
          if(waist+(b.headY-b.hip)*Math.cos(a)>clearance(a+.19))lo=a;
          else hi=a;
        }
        motion.pitch+=down*(lo-1.59);
      }
    };
    motion.reach=s=>{
      if(sit||cross){
        return {weight:blend,point:new V(s*(cross?1.29:.93)*b.hips,b.hip+.41*b.trunk,1.54*b.hips),
          palm:new T.Euler(-1.42,0,s*.19,'YXZ')};
      }
      // Palms meet in front of the chest, then separate and plant beside
      // the head as the torso lowers. Work in the torso's rotating frame.
      const reach=Math.min(1.16*b.depth+.19+Math.max(0,b.belly-1)*.39,1.55*b.arm);
      const point=new V(s*.155,b.shoulder-.57*b.trunk,reach);
      const dz=.69*b.trunk;
      const height=b.hip-motion.drop+Math.cos(motion.pitch)*(b.shoulder-b.hip+dz);
      point.lerp(new V(s*1.30*b.arm,b.shoulder+dz,
        Math.max(.45,(height-.245)/Math.max(.5,Math.sin(motion.pitch)))),smooth(down,.03,.99));
      const palm=new T.Euler(-Math.PI+.16,s*half,0,'XYZ');
      return {point,weight:hands,palm,plant:down,pitch:motion.pitch};
    };
    return motion;
  };
}

import * as T from './vendor/three.module.min.js';
import {FBXLoader} from './vendor/fbx/FBXLoader.js';
import {dispose} from './geometry.js?v=3';

// Sample joint locations rather than copying source Euler angles or skin weights.
// This removes FBX pre-rotations, unit differences and source limb proportions.
export function extract(buffer,name){
  const manager=new T.LoadingManager();
  manager.setURLModifier(url=>url.startsWith('blob:')||url.startsWith('data:')?url:'data:,');
  const rig=new FBXLoader(manager).parse(buffer,'');
  try{
    const bones=new Map();
    rig.traverse(o=>{if(o.isBone)bones.set(o.name.replace(/^.*mixamorig\d*:?/i,''),o)});
    const hips=bones.get('Hips');
    const list=['Head',...['Right','Left'].flatMap(s=>['Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase'].map(k=>s+k))];
    const nodes=list.map(k=>bones.get(k));
    if(!hips||nodes.includes(undefined))throw Error('Expected a complete Mixamo humanoid skeleton');
    const clip=rig.animations.filter(c=>c.duration>0&&c.tracks.some(t=>t.name.endsWith('.quaternion')))
      .sort((a,b)=>b.tracks.length-a.tracks.length||b.duration-a.duration)[0];
    if(!clip||clip.duration>180)throw Error('Expected an animated FBX up to 3 minutes');
    const mixer=new T.AnimationMixer(rig);
    const action=mixer.clipAction(clip).setLoop(T.LoopOnce,1);
    action.clampWhenFinished=true;action.play();
    const count=Math.max(1,Math.round(24*clip.duration)),data=new Int16Array((count+1)*45);
    const origin=new T.Vector3(),v=new T.Vector3();
    let scale;
    for(let i=0;i<=count;i++){
      mixer.setTime(i*clip.duration/count);
      rig.updateMatrixWorld(true);
      origin.setFromMatrixPosition(hips.matrixWorld);
      scale??=400/v.setFromMatrixPosition(nodes[4].matrixWorld).distanceTo(new T.Vector3().setFromMatrixPosition(nodes[5].matrixWorld));
      for(const [j,node] of nodes.entries()){
        v.setFromMatrixPosition(node.matrixWorld).sub(origin).multiplyScalar(scale);
        if(!Number.isFinite(v.length())||v.length()>12000)throw Error('Unsupported skeleton scale');
        data.set([Math.round(v.x),Math.round(v.y),Math.round(v.z)],i*45+j*3);
      }
    }
    if(!data.some((n,i)=>i>=45&&n!==data[i%45]))throw Error('No motion detected');
    return {id:'fbx-'+crypto.randomUUID(),name:name.slice(0,65),duration:clip.duration,data};
  }finally{dispose(rig)}
}

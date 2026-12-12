import test from 'node:test';
import assert from 'node:assert/strict';
import {expressions,shapes,sampleSpeech,solveFace,punjabi} from '../studio-3d/acting.js';
import {createHead} from '../studio-3d/head.js';
import {dispose} from '../studio-3d/geometry.js';
import {Group,Raycaster,Vector3} from '../studio-3d/vendor/three.module.min.js';
import '../characters/malkiat.js';

test('Punjabi playback honors pauses, the M closure and reverse scrubs',()=>{
  for(const t of [0,.55,1.43,4.3])assert.deepEqual(sampleSpeech(t),shapes.Closed);
  assert.deepEqual(sampleSpeech(2.24),shapes.MBP);
  assert.equal(sampleSpeech(2.24)[0],0);
  const before=sampleSpeech(.176);
  sampleSpeech(3.4);
  assert.deepEqual(sampleSpeech(.176),before);
  for(const [t,key] of punjabi){
    assert.ok(shapes[key]);
    assert.ok(sampleSpeech(t).every((v,i)=>Math.abs(v-shapes[key][i])<1e-6));
  }
});
test('independent eyelids, brows and corners',()=>{
  const f=solveFace(0,'Wink left',false,{manual:{rightBrow:.8,leftSmile:-.67}});
  assert.equal(f.sides[1].aperture,0);
  assert.ok(f.sides[0].aperture>0);
  assert.ok(f.sides[0].brow>f.sides[1].brow);
  assert.ok(f.sides[1].smile<f.sides[0].smile);
  assert.ok(solveFace(0,'Smile',false).sides[0].cheek>0);
});
for(const beard of ['bushyReference','tapered']){
  test(beard+' shares the rig across expressions and speech targets',()=>{
    const scene=new Group();
    const act=createHead(scene,{...UmtoMalkiat.changes,beard,beardLength:beard==='tapered'?1.21:.75,
      faceWidth:1,noseWidth:1,cheekbones:.45,asymmetry:.3,eyeSpacing:-.5});
    const lower=scene.getObjectByName('lower lip').geometry.attributes.position;
    const hair=scene.getObjectByName(beard).children[0].geometry.attributes.position;
    act(0,'Rest',false);
    const rest=lower.array.slice(),chin=hair.array.slice();
    const check=()=>scene.traverse(part=>{
      if(part.isMesh)assert.ok(part.geometry.attributes.position.array.every(Number.isFinite),part.name);
    });
    for(const name of Object.keys(expressions)){
      act(.3,name,true);check();
    }
    for(const speech of Object.values(shapes)){
      act(.6,'Smile',false,{speech});check();
    }
    act(0,'Rest',false,{speech:shapes.AA});
    assert.ok(lower.getY(24)<rest[73]-.18);
    assert.ok(hair.array.some((v,i)=>i%3===1&&v<chin[i]-.1));
    act(0,'Rest',false);
    assert.deepEqual(lower.array,rest);
    assert.deepEqual(hair.array,chin);
    dispose(scene.children[0]);
  });
}

for(const headwear of ['parna','keski']){
  test(headwear+' covers the back and joins both sideburns to the beard',()=>{
    const scene=new Group();
    const pose=createHead(scene,{...UmtoMalkiat.changes,headwear,faceWidth:1,noseWidth:1,beardLength:1});
    const head=scene.getObjectByName('head');
    const wrap=head.getObjectByName(headwear);
    const ray=new Raycaster();
    for(const speech of [shapes.Closed,shapes.AA]){
      pose(0,'Rest',false,{speech});
      scene.updateMatrixWorld(true);
      function visible(x,y,z){
        const origin=head.localToWorld(new Vector3(x,y,z));
        const destination=head.localToWorld(new Vector3(0,y,z>0?z:0));
        ray.set(origin,destination.sub(origin).normalize());
        return ray.intersectObject(head)[0].object.parent;
      }
      for(const x of [-.5,0,.5]){
        for(const y of [-.46,-.2,0,.3,.6])assert.equal(visible(x,y,-3).name,wrap.name);
      }
      for(const x of [-3,3]){
        assert.equal(visible(x,.5,.22).name,headwear);
        for(const y of [.15,0,-.12,-.24,-.36,-.48]){
          const part=visible(x,y,.22);
          assert.ok(['sideburn',UmtoMalkiat.changes.beard].includes(part.name),[x,y,part.name].join(','));
        }
      }
    }
    dispose(head);
  });
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {expressions,shapes,sampleSpeech,solveFace,punjabi} from '../studio-3d/acting.js';
import {createHead} from '../studio-3d/head.js';
import {dispose} from '../studio-3d/geometry.js';
import {Group} from '../studio-3d/vendor/three.module.min.js';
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

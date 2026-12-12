import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../studio-3d/vendor/three.module.min.js';
import {character} from '../studio-3d/body.js';
import {dispose} from '../studio-3d/geometry.js';
import {simran,femaleBuilds} from '../studio-3d/simran.js';
import {demo} from '../studio-3d/simran-voice.js';
import {shapes,sampleSpeech} from '../studio-3d/acting.js';

function make(changes){
  return character(new T.Scene(),{...simran.changes,build:1,finish:'toon',...changes});
}
for(const bodyType of Object.keys(femaleBuilds)){
  test(bodyType+' fits all Punjabi suits with a moving chunni over the keski',()=>{
    for(const suit of ['salwar','patiala','anarkali','straight']){
      const {root,pose}=make({bodyType,suit,headwear:'layered'});
      assert.ok(root.getObjectByName('keski'));
      assert.equal(root.getObjectByName('jaw'),undefined);
      const veil=root.getObjectByName('embroidered veil').geometry.attributes.position;
      const hem=root.getObjectByName('kameez').children[0].geometry.attributes.position;
      pose(0,'Rest',false);
      const base=veil.array.slice(),skirt=hem.array.slice();
      for(const time of [.28,.85]){
        pose(time,'Laugh',true,{walk:true,speech:shapes.AA});
        root.updateMatrixWorld(true);
        assert.ok(veil.array.every(Number.isFinite));
        assert.ok(hem.array.some((x,i)=>Math.abs(x-skirt[i])>.07));
        assert.ok(veil.array.some((x,i)=>Math.abs(x-base[i])>.02));
        const floor=Math.min(...root.getObjectsByProperty('name','boot').map(o=>new T.Box3().setFromObject(o,true).min.y));
        assert.ok(Math.abs(floor-.03)<.03);
      }
      pose(0,'Rest',false);
      assert.deepEqual(veil.array,base);
      assert.deepEqual(hem.array,skirt);
      dispose(root);
    }
  });
}
test('scarf covers the keski crown and rear while keeping the front band visible',()=>{
  const {root,pose}=make({headwear:'layered'});
  pose(0,'Rest',false);
  root.updateMatrixWorld(true);
  const head=root.getObjectByName('head');
  const first=(x,y,z)=>{
    const origin=head.localToWorld(new T.Vector3(x,y,z));
    const dir=head.localToWorld(new T.Vector3(0,.9,0)).sub(origin).normalize();
    return new T.Raycaster(origin,dir).intersectObject(head)[0].object.parent.name;
  };
  for(const x of [-.58,0,.58]){
    assert.equal(first(x,4,0),'chunni');
    for(const y of [0,.54,.91,1.42,1.77])assert.equal(first(x,y,-3),'chunni');
  }
  assert.equal(first(0,.86,3),'keski');
  dispose(root);
});
test('uncovered hairstyles, separate headwear, speech pauses and dynamic mouth',()=>{
  assert.deepEqual(sampleSpeech(1.1,demo.track),shapes.Closed);
  for(const hair of ['braid','twin','waves','pony','bun']){
    const {root,pose}=make({hair,headwear:'none'});
    assert.ok(root.getObjectByName('hair lengths'));
    assert.equal(root.getObjectByName('chunni'),undefined);
    const lip=root.getObjectByName('lower lip').geometry.attributes.position;
    pose(0,'Rest',false);
    const neutral=lip.getY(24);
    pose(.58,'Rest',true,{speech:sampleSpeech(.58,demo.track)});
    assert.ok(lip.getY(24)<neutral-.18);
    dispose(root);
  }
  const {root}=make({headwear:'keski'});
  assert.ok(root.getObjectByName('keski'));
  assert.equal(root.getObjectByName('parted hair'),undefined);
  dispose(root);
});

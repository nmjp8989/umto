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

for(const bodyType of Object.keys(femaleBuilds)){
  test(bodyType+' rests both hands in front of the waist and releases them for walking',()=>{
    const {root,pose,dimensions:b}=make({bodyType,watch:true});
    const arms=root.getObjectsByProperty('name','arm skin');
    const hands=root.getObjectsByProperty('name','hand');
    const mesh=root.getObjectByName('folded neckline');
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
    pose(0,'Gentle smile',false);
    const start=arms.map(o=>o.geometry.attributes.position.array.slice());
    pose(0,'Gentle smile',false,{folded:true});
    root.updateMatrixWorld(true);
    for(const hand of hands){
      const box=new T.Box3().setFromObject(hand,true);
      assert.ok(box.min.x<0&&box.max.x>0);
      assert.ok(box.min.z>.775*b.belly+.28*Math.max(0,b.belly-1));
    }
    assert.ok(arms.every((o,i)=>o.geometry.attributes.position.array.some((x,k)=>Math.abs(x-start[i][k])>.2)));
    pose(.38,'Smile',true,{walk:true});
    for(const [i,o] of arms.entries())assert.deepEqual(o.geometry.attributes.position.array,start[i]);
    dispose(root);
  });
}

test('speech leaves the inner mouth visible between the lips',()=>{
  const {root,pose}=make({});
  const head=root.getObjectByName('head');
  const jaw=head.getObjectByName('oral cavity');
  for(const key of ['AA','AE','AH','OH','EE','OO']){
    pose(0,'Gentle smile',false,{speech:shapes[key]});
    root.updateMatrixWorld(true);
    const surface=jaw.geometry.attributes.position;
    for(const i of [16,20,24,28,32]){
      const target=head.localToWorld(new T.Vector3().fromBufferAttribute(surface,i+2*49));
      const start=target.clone().add(new T.Vector3(0,0,2));
      const hit=new T.Raycaster(start,new T.Vector3(0,0,-1)).intersectObject(head)[0];
      assert.notEqual(hit.object.name,'portrait',key+' at column '+i);
    }
  }
  dispose(root);
});

test('swept hair, blink and cloth can be sampled out of order',()=>{
  const {root,pose}=make({});
  const head=root.getObjectByName('head');
  assert.equal(head.getObjectsByProperty('name','swept fringe').length,2);
  const cuff=root.getObjectByName('folded neckline').geometry.attributes.position;
  const lashes=head.getObjectByName('lash tip').geometry.attributes.position;
  pose(.28,'Smile',true,{walk:true});
  const frame=cuff.array.slice(),lid=lashes.array.slice();
  pose(1.43,'Smile',true,{walk:true});
  assert.notDeepEqual(lashes.array,lid);
  assert.ok(cuff.array.some((v,i)=>Math.abs(v-frame[i])>.001));
  pose(.28,'Smile',true,{walk:true});
  assert.deepEqual(cuff.array,frame);
  assert.deepEqual(lashes.array,lid);
  dispose(root);
});

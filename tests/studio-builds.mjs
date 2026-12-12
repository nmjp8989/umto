import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../studio-3d/vendor/three.module.min.js';
import {character} from '../studio-3d/body.js';
import {builds} from '../studio-3d/builds.js';
import {dispose} from '../studio-3d/geometry.js';
import {shapes} from '../studio-3d/acting.js';
import '../characters/malkiat.js';

for(const bodyType of Object.keys(builds)){
  test(bodyType+' has planted boots and repeatable beard motion throughout a stride',()=>{
    const {root,pose}=character(new T.Scene(),{
      ...UmtoMalkiat.changes,bodyType,build:1,faceWidth:1,noseWidth:1,beardLength:1,watch:true,finish:'toon'
    });
    const boots=root.getObjectsByProperty('name','boot');
    const hair=root.getObjectByName('beard layers').geometry.attributes.position;
    const temple=root.getObjectByName('sideburn').children[0].geometry.attributes.position;
    const options={walk:true,speech:shapes.AA,previousOpen:0};
    pose(0,'Smile',true,options);
    const initial=hair.array.slice(),fixed=temple.array.slice();
    for(let i=1;i<=12;i++){
      pose(i*Math.PI/6/5.55,'Smile',true,options);
      root.updateMatrixWorld(true);
      const feet=boots.map(boot=>new T.Box3().setFromObject(boot,true).min.y);
      assert.ok(Math.abs(Math.min(...feet)-.03)<.029,String(feet));
      assert.ok(hair.array.every(Number.isFinite));
      assert.deepEqual(temple.array,fixed);
      assert.ok(new T.Box3().setFromObject(root.getObjectByName('strap'),true).max.x<0);
    }
    pose(0,'Smile',true,{...options,previousOpen:1});
    assert.ok(hair.array.some((v,i)=>Math.abs(v-initial[i])>.04));
    pose(0,'Smile',true,options);
    assert.deepEqual(hair.array,initial);
    pose(0,'Rest',false);
    for(const hip of root.getObjectsByProperty('name','hip'))assert.equal(Math.abs(hip.rotation.x),0);
    dispose(root);
  });
}

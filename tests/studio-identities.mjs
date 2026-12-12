import test from 'node:test';
import assert from 'node:assert/strict';
import {faces,faceKeys} from '../studio-3d/identities.js';
import {createHead} from '../studio-3d/head.js';
import {Group} from '../studio-3d/vendor/three.module.min.js';
import {simran,femaleBuilds} from '../studio-3d/simran.js';
import '../characters/malkiat.js';

test('Eight identities share the expression rig without changing costume',()=>{
  const shapes=new Set();
  for(const female of [true,false]){
    const base=female?simran:globalThis.UmtoMalkiat;
    for(const face of Object.values(faces(female))){
      assert.deepEqual(Object.keys(face),faceKeys);
      assert.ok(Object.values(face).every(Number.isFinite));
      const root=new Group();
      const pose=createHead(root,{...base.changes,...face,beardLength:1},femaleBuilds.classic);
      pose(0,'Rest',false);
      shapes.add(root.getObjectByName('eye').geometry.attributes.position.array.join(','));
      pose(.34,'Laugh',true);
      for(const name of ['eye','upper lip','lower lip','eyebrow']){
        assert.ok(root.getObjectByName(name).geometry.attributes.position.array.every(Number.isFinite));
      }
    }
  }
  assert.equal(shapes.size,8);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../studio-3d/vendor/three.module.min.js';
import { character } from '../studio-3d/body.js';
import { dispose } from '../studio-3d/geometry.js';
import { radiusAt } from '../studio-3d/hands.js';
import '../characters/malkiat.js';

const local=(mesh,space)=>new T.Matrix4().copy(space.matrixWorld).invert().multiply(mesh.matrixWorld);
const v=new T.Vector3();
for(const build of [.91,1,1.12]){
  test('Wrist and band keep clearance at shoulder ratio '+build,()=>{
    const {root,pose}=character(new T.Scene(),{
      ...globalThis.UmtoMalkiat.changes,build,watch:true,finish:'toon',
      faceWidth:1,noseWidth:1,beardLength:1
    });
    const band=root.getObjectByName('strap');
    const forearm=band.parent.parent;
    const arm=forearm.parent.getObjectByName('arm skin');
    const wrists=root.getObjectsByProperty('name','wrist');
    assert.equal(wrists.length,2);
    for(let i=0;i<24;i++){
      pose(i*Math.PI/12,'Talk',true);
      root.updateMatrixWorld(true);
      const relative=local(band,forearm);
      const positions=band.geometry.attributes.position;
      for(let j=0;j<positions.count;j++){
        v.fromBufferAttribute(positions,j).applyMatrix4(relative);
        const clearance=Math.hypot(v.x,v.z)-radiusAt(v.y);
        assert.ok(clearance>.021&&clearance<.029);
      }
      const toJoint=local(arm,forearm);
      const skin=arm.geometry.attributes.position;
      let samples=0;
      for(let j=0;j<skin.count;j++){
        v.fromBufferAttribute(skin,j).applyMatrix4(toJoint);
        if(v.y<.124||v.y>.327)continue;
        samples++;
        assert.ok(Math.abs(Math.hypot(v.x,v.z)-radiusAt(v.y))<.001);
      }
      assert.ok(samples>=128);
      for(const wrist of wrists){
        const palm=wrist.getObjectByName('hand');
        const side=Math.sign(palm.getWorldPosition(v).x);
        const back=new T.Vector3(0,0,1).transformDirection(palm.matrixWorld);
        assert.ok(side*back.x>.78);
        assert.ok(palm.getObjectByName('thumb').getWorldPosition(v).z>palm.getObjectByName('little').getWorldPosition(new T.Vector3()).z);
        for(const finger of ['thumb','index','middle','ring','little']){
          const mesh=palm.getObjectByName(finger).children[0];
          const bounds=new T.Box3().setFromObject(mesh,true);
          assert.ok((side<0?-bounds.max.x:bounds.min.x)>1.14);
        }
      }
    }
    dispose(root);
  });
}

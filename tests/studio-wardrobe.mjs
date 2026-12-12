import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from '../studio-3d/vendor/three.module.min.js';
import {character} from '../studio-3d/body.js';
import {builds} from '../studio-3d/builds.js';
import {dispose} from '../studio-3d/geometry.js';
import '../characters/malkiat.js';

for(const top of ['kurta','tee'])test(top+' anchors the neckline and restores the hem across all builds',()=>{
  for(const bodyType of Object.keys(builds)){
    const {root,pose}=character(new Scene(),{...UmtoMalkiat.changes,bodyType,top,build:1,faceWidth:1,noseWidth:1,beard:'none',moustache:'none',headwear:'none',cut:'crop'});
    const pos=root.getObjectByName('fitted shell').geometry.attributes.position;
    const rest=pos.array.slice();
    assert.ok(rest.every(Number.isFinite));
    assert.ok(root.getObjectByName('haircut'));
    assert.equal(root.getObjectByName('fullParted'),undefined);
    pose(.23,'Smile',true,{walk:true});
    assert.deepEqual(pos.array.slice(-192),rest.slice(-192));
    assert.notDeepEqual(pos.array.slice(0,192),rest.slice(0,192));
    pose(0,'Rest',false);
    assert.deepEqual(pos.array,rest);
    dispose(root);
  }
});

test('Peaked wrap hides the haircut while grooming combinations remain independent',()=>{
  for(const [beard,moustache] of [['none','handlebar'],['trimmed','pencil'],['rounded','none']]){
    const {root,pose}=character(new Scene(),{...UmtoMalkiat.changes,build:1,faceWidth:1,noseWidth:1,beard,moustache,headwear:'turban',cut:'swept',top:'kurta'});
    pose(.25,'Laugh',true,{walk:true});
    assert.ok(root.getObjectByName('turban'));
    assert.equal(root.getObjectByName('haircut'),undefined);
    assert.equal(root.getObjectByName('cargo pocket'),undefined);
    assert.equal(!!root.getObjectByName('fullParted'),moustache!=='none');
    assert.equal(!!root.getObjectByName('beard layers'),beard==='rounded');
    dispose(root);
  }
});

test('New pleats remain fixed while beard tips follow speech',()=>{
  const styles=['sikhLong','sikhRinglets','fork','square','rolled','sikhLong','pointed','wide','wavy'];
  for(const [i,headwear] of ['patialaDastaar','dumalla','parnaCasual','parnaTail','keskiCross','keskiRaised','vPagg','golPagg','shahiPagg'].entries()){
    const {root,pose}=character(new Scene(),{...UmtoMalkiat.changes,build:1,faceWidth:1,noseWidth:1,beardLength:1,headwear,beard:styles[i]});
    const band=root.getObjectByName('Pleat 0').geometry.attributes.position.array;
    const hair=root.getObjectByName('beard layers').geometry.attributes.position.array;
    pose(0,'Rest',false);
    const rest=hair.slice(),wrap=band.slice();
    pose(.3,'Laugh',true);
    assert.ok(hair.every(Number.isFinite)&&band.every(Number.isFinite));
    assert.notDeepEqual(hair,rest);
    assert.deepEqual(band,wrap);
    pose(0,'Rest',false);
    assert.deepEqual(hair,rest);
    dispose(root);
  }
});

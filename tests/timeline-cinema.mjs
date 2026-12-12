import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../missions/delivery-camera.js';
import { makeCamera, makeScene, parseProject, evaluateCamera } from '../timeline/project.js';
import { flights, flightPose, moves } from '../timeline/cinematography.js';
const story = name => JSON.parse(fs.readFileSync(new URL('../timeline/stories/'+name+'.json',import.meta.url),'utf8'));
const comparison = story('painted');
const reel = JSON.stringify({version:2, scenes:[comparison.scenes[0],...story('cinematic').scenes]});
const camera = globalThis.UmtoCamera;

test('all flight paths survive serialization and sample independently of seek order', () => {
  const project = parseProject(reel);
  assert.deepEqual(project,JSON.parse(reel));
  assert.deepEqual(project.scenes.map(s=>s.camera[0].kind),Object.keys(flights));
  for (const scene of project.scenes) {
    const pose = frame => {
      const shot = evaluateCamera(scene,frame,camera);
      return flightPose(shot.kind,shot.flight,shot.t);
    };
    const mid = pose(72);
    for (let i=0;i<scene.frames;i++) assert.ok(Object.values(pose(i)).every(Number.isFinite));
    assert.deepEqual(pose(72),mid);
    assert.equal(pose(0).lift,0);
    assert.equal(pose(scene.frames-1).lift,1);
    assert.equal(evaluateCamera(scene,scene.frames,camera).flight,undefined);
  }
  const {kind,flight} = project.scenes[0].camera[0];
  const pose = t => flightPose(kind,flight,t);
  assert.ok(pose(0).pitch + pose(0).fov/2 < 0);
  assert.ok(pose(1).pitch > 0 && pose(1).y > 60);
  assert.ok(pose(.2).z-pose(0).z > 5*(pose(1).z-pose(.8).z));
});

test('flight inputs are validated on import', () => {
  for (const patch of [{land:'toString'},{speed:161},{low:null},{light:'invalid'},{sound:1},{weather:[]},{reveal:0}]) {
    const p = JSON.parse(reel);
    Object.assign(p.scenes[0].camera[0].flight,patch);
    assert.throws(()=>parseProject(JSON.stringify(p)));
  }
});

test('stage moves travel inside the 16:9 plate and honor clip offsets', () => {
  for (const move of Object.keys(moves)) {
    const scene = makeScene('Plate','plate');
    scene.camera = [{...makeCamera('wide',24,96,'cam'),move}];
    const at = frame => evaluateCamera(scene,frame,camera).box;
    assert.notDeepEqual(at(24),at(119));
    for (let frame=24;frame<120;frame++) {
      const [x,y,w,h] = at(frame);
      assert.ok(x>=0 && y>=0 && x+w<=1280.001 && y+h<=720.001 && Math.abs(w*9/16-h)<.001);
    }
    assert.deepEqual(at(23),at(120));
    assert.deepEqual(parseProject(JSON.stringify({version:2,scenes:[scene]})).scenes[0],scene);
  }
});

import { oceanSpectrum } from '../timeline/spectrum.js';
test('spectral water is stable after forward and backward scrubs', () => {
  const spectrum = oceanSpectrum();
  const frame = structuredClone(spectrum.sample(3));
  assert.notDeepEqual(spectrum.sample(3.5).disp,frame.disp);
  assert.deepEqual(spectrum.sample(3),frame);
  assert.ok(frame.slopes.some((value,i)=>i%4===2 && value>130));
});
test('the comparison keeps the original shot independent', () => {
  const project = parseProject(JSON.stringify(comparison));
  const [painted,original] = project.scenes;
  const updated = story('cinematic').scenes[0].camera;
  assert.equal(updated[0].flight.painted,true);
  delete updated[0].flight.painted;
  assert.deepEqual(original.camera,updated);
  painted.camera[0].flight.light = 'night';
  assert.throws(()=>parseProject(JSON.stringify(project)));
});

import { scenery } from '../timeline/landscape.js';
test('new shots use painted scenery and legacy saves retain their rendering',()=>{
  for(const scene of story('cinematic').scenes){
    const clip=scene.camera[0];
    const flight=makeCamera(clip.kind,0,scene.frames,'shot').flight;
    assert.equal(flight.painted,true);
    assert.equal(scenery(clip.kind,flight),flight.land==='desert'?'desert':flight.light);
    const read=()=>parseProject(JSON.stringify({version:2,scenes:[scene]})).scenes[0].camera[0].flight;
    clip.flight.painted=false;
    assert.equal(scenery(clip.kind,read()),null);
    delete clip.flight.painted;
    assert.equal(scenery(clip.kind,read()),null);
    clip.flight.painted='yes';
    assert.throws(read);
  }
});

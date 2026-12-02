import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../missions/delivery-camera.js';
import { evaluateActor, evaluateCamera, fitClip, makeActor, makeCamera, makeScene,
  openSpace, parseProject, sampleProject, sceneAt } from '../timeline/project.js';

const camera = globalThis.UmtoCamera;
const load = value => parseProject(JSON.stringify(value));

test('version 1 keeps the sample cast, trims, and tracked camera behavior', () => {
  const scene = sampleProject().scenes[0];
  const oldCamera = { id: 'medium', kind: 'medium', start: 120, length: 120 };
  const old = { version: 1, frames: 240, motion: scene.actors[0].clips, camera: [oldCamera] };
  assert.deepEqual(load(old), sampleProject());
  assert.equal(evaluateCamera(scene, 119, camera).kind, 'wide');
  assert.equal(evaluateCamera(scene, 120, camera).kind, 'medium');
});

test('actor clips and project scene boundaries are independent', () => {
  const project = sampleProject();
  const first = project.scenes[0];
  first.actors.push(makeActor('adult-harpreet', 900, 'harpreet'));
  const second = makeScene('Classroom', 'classroom');
  project.scenes.push(second);
  assert.equal(sceneAt(project, 239).scene, first);
  assert.deepEqual(sceneAt(project, 240), { scene: second, frame: 0 });
  assert.equal(sceneAt(project, 999).frame, 239);
  assert.equal(evaluateActor(first.actors[0], 72).motion, 'walk');
  assert.equal(evaluateActor(first.actors[1], 72).motion, 'neutral');
  assert.equal(evaluateActor(first.actors[1], 72).x, 900);
  assert.deepEqual(load(project), project);
});

test('tracking moves a shot, manual placement fixes its center, and zoom eases to its endpoints', () => {
  const scene = sampleProject().scenes[0];
  const shot = makeCamera('close-up', 24, 72, 'track');
  scene.camera = [shot];
  const frame = at => evaluateCamera(scene, at, camera).box;
  assert.deepEqual(frame(24), frame(95));
  shot.follow = true;
  assert.ok(frame(24)[0] < frame(95)[0]);
  const first = frame(24);
  frame(70);
  assert.deepEqual(frame(24), first);
  Object.assign(shot, { placement: 'manual', x: 700, y: 400, move: 'zoom-in' });
  for (const at of [24, 95]) {
    const [x, y, w, h] = frame(at);
    assert.equal(x + w / 2, 700);
    assert.equal(y + h / 2, 400);
  }
  assert.equal(frame(24)[2], 480);
  assert.equal(frame(95)[2], 336);
  shot.move = 'zoom-out';
  assert.equal(frame(24)[2], 336);
  assert.equal(frame(95)[2], 480);
});

test('a two-shot includes both selected actors and permits manual framing', () => {
  const scene = sampleProject().scenes[0];
  scene.actors.push(makeActor('adult-harpreet', 1150, 'harpreet'));
  const shot = { ...makeCamera('two-shot', 0, 24, 'pair'), target: 'meher', partner: 'harpreet',
    move: 'zoom-in', zoom: 60 };
  scene.camera = [shot];
  const [x,, width] = evaluateCamera(scene, 23, camera).box;
  assert.ok(x < 365 && x + width > 1150);
  shot.placement = 'manual';
  assert.equal(evaluateCamera(scene, 23, camera).box[2], 400);
});

test('duplicates need a complete gap and invalid overlap or missing subjects fail import', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  const clips = scene.actors[0].clips;
  assert.equal(openSpace(clips, 96, scene.frames, 72), null);
  assert.deepEqual(openSpace(clips, 96, scene.frames, 24), { start: 96, end: 120 });
  assert.equal(fitClip(clips, 'walk', 'end', 200, scene.frames).length, 96);
  clips[1].start = 90;
  assert.throws(() => load(project), /valid Umto Timeline/);
  clips[1].start = 120;
  scene.camera[0].target = 'deleted';
  assert.throws(() => load(project), /valid Umto Timeline/);
});

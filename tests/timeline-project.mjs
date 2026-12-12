import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../missions/delivery-camera.js';
import { lipPose, voiceCues } from '../timeline/dialogue.js';
import { evaluateActor, evaluateCamera, fitClip, makeActor, makeCamera, makeScene,
  openSpace, parseProject, sampleProject, sceneAt, visualStyleLabels } from '../timeline/project.js';

const camera = globalThis.UmtoCamera;
const load = value => parseProject(JSON.stringify(value), { animations: { idle: 'Idle', walk: 'Walk', wave: 'Wave', explain: 'Explain', smile: 'Smile', dialogue: 'Dialogue', 'prop-move': 'Move prop' } });

test('visual style is saved per character and legacy projects remain Premium Toon', () => {
  const project = sampleProject();
  const actor = project.scenes[0].actors[0];
  assert.equal(evaluateActor(actor, 0).visualStyle, 'premium');
  for (const style of Object.keys(visualStyleLabels)) {
    actor.visualStyle = style;
    const restored = load(project);
    assert.deepEqual(restored, project);
    assert.equal(evaluateActor(restored.scenes[0].actors[0], 50).visualStyle, style);
  }
  actor.visualStyle = 'unknown';
  assert.throws(() => load(project), /not a valid/);
});

test('version 1 keeps the sample cast, trims, and tracked camera behavior', () => {
  const scene = sampleProject().scenes[0];
  const oldCamera = { id: 'medium', kind: 'medium', start: 120, length: 120 };
  const old = { version: 1, frames: 240, motion: scene.actors[0].clips, camera: [oldCamera] };
  // Version 1 used the vector courtyard and inferred the actor's ground.
  const expected = sampleProject();
  expected.scenes[0].set = 'village-courtyard';
  delete expected.scenes[0].actors[0].y;
  assert.deepEqual(load(old), expected);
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

test('action clips can overlap while camera clips still require a gap', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  const clips = scene.actors[0].clips;
  assert.equal(openSpace(clips, 96, scene.frames, 72), null);
  assert.deepEqual(openSpace(clips, 96, scene.frames, 24), { start: 96, end: 120 });
  assert.equal(fitClip(clips, 'walk', 'end', 200, scene.frames).length, 96);
  clips[1].start = 90;
  assert.deepEqual(load(project), project);
  assert.equal(evaluateActor(scene.actors[0], 92).motion, 'wave');
  assert.equal(fitClip(clips, 'wave', 'move', 30, scene.frames, true).start, 30);
  scene.camera.push(makeCamera('wide', 130, 30, 'overlap'));
  assert.throws(() => load(project), /valid Umto Timeline/);
  scene.camera.pop();
  scene.camera[0].target = 'deleted';
  assert.throws(() => load(project), /valid Umto Timeline/);
});

test('stage motion interpolates absolute positions and holds the endpoint', () => {
  const actor = makeActor('kid-meher', 300, 'meher');
  actor.clips = [{ id: 'move', kind: 'walk', view: 'right', start: 24, length: 48,
    from: { x: 330, y: 610 }, to: { x: 810, y: 580 } }];
  assert.equal(evaluateActor(actor, 23).x, 300);
  assert.equal(evaluateActor(actor, 24).x, 330);
  assert.equal(Math.round(evaluateActor(actor, 48).x), 575);
  assert.deepEqual([evaluateActor(actor, 71).x, evaluateActor(actor, 71).y], [810, 580]);
  assert.equal(evaluateActor(actor, 80).x, 810);
});

test('a dialogue clip can drive the mouth while a different action plays', () => {
  const project = sampleProject();
  const actor = project.scenes[0].actors[0];
  const line = { id: 'speech', kind: 'dialogue', view: 'right', start: 40, length: 40, text: 'Hello' };
  actor.clips.splice(1, 0, line);
  const sample = evaluateActor(actor, 45);
  assert.equal(sample.motion, 'walk');
  assert.deepEqual(sample.line, line);
  assert.equal(sample.speechFrame, 5);
  assert.deepEqual(load(project), project);
});

test('recording cues close the mouth in silence and retain the recorded timing', () => {
  const pcm = new Float32Array(40);
  pcm.fill(.1, 10, 20);
  pcm.fill(.9, 20, 30);
  const cues = voiceCues({
    duration: 1, sampleRate: 40, getChannelData: () => pcm
  }, 4);
  assert.equal(cues, '_oa_');
  assert.equal(lipPose({ audio: 'encoded recording', cues, length: 4 }, 2).mouth, 'A');
  assert.equal(lipPose({ audio: 'encoded recording', cues, length: 4 }, 3).mouth, 'closed');
  assert.equal(lipPose({ text: 'ਮਾਂ', length: 8 }, 0).mouth, 'MBP');
});

test('expression clips play independently of actions and dialogue', () => {
  const project = sampleProject();
  const actor = project.scenes[0].actors[0];
  actor.clips.splice(1, 0,
    { id: 'smile', kind: 'smile', channel: 'expression', view: 'front', start: 30, length: 24 },
    { id: 'line', kind: 'dialogue', view: 'front', start: 35, length: 24, text: 'Hi' });
  const sample = evaluateActor(actor, 42);
  assert.equal(sample.motion, 'walk');
  assert.equal(sample.expression.kind, 'smile');
  assert.equal(sample.line.text, 'Hi');
  assert.equal(evaluateActor(actor, 54).expression, undefined);
  assert.deepEqual(load(project), project);
});

test('a deleted camera layer persists through project serialization', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  scene.camera = [];
  scene.cameraHidden = true;
  assert.deepEqual(load(project), project);
  assert.equal(evaluateCamera(scene, 120, camera).kind, 'wide');
});

test('riders persist on the selected motorcycle and cannot occupy two seats', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  const bike = { ...makeActor('prop-kawasaki', 640, 'bike'), rider: 'meher' };
  scene.actors.push(bike);
  assert.equal(load(project).scenes[0].actors[1].rider, 'meher');
  scene.camera = [makeCamera('medium', 0, 120, 'shot')];
  scene.camera[0].target = 'meher';
  const ridingShot = evaluateCamera(scene, 30, camera);
  scene.camera[0].target = 'bike';
  assert.deepEqual(evaluateCamera(scene, 30, camera), ridingShot);
  scene.actors.push({ ...makeActor('prop-bajaj-scooter', 820, 'scooter'), rider: 'meher' });
  assert.throws(() => load(project), /not a valid/);
  scene.actors[2].rider = 'missing';
  assert.throws(() => load(project), /not a valid/);
});

test('wheel travel follows the path, holds at a stop and reverses when backing up', () => {
  const bike = makeActor('prop-kawasaki', 600, 'bike');
  bike.clips = [
    { id: 'first', kind: 'prop-move', view: 'profileRight', start: 0, length: 17, to: { x: 680, y: 626 } },
    { id: 'reverse', kind: 'prop-move', view: 'profileRight', start: 24, length: 17, to: { x: 640, y: 626 } }
  ];
  assert.equal(evaluateActor(bike, 8).distance, 40);
  assert.equal(evaluateActor(bike, 22).distance, 80);
  assert.equal(evaluateActor(bike, 32).distance, 60);
  assert.equal(evaluateActor(bike, 41).distance, 40);
});


test('taxi persists as a movable prop without the motorcycle rider pose', () => {
  const project = sampleProject();
  const taxi = { ...makeActor('prop-taxi', 300, 'taxi'), view: 'profileRight',
    clips: [{ id: 'taxi-drive', kind: 'prop-move', view: 'profileRight', start: 0, length: 17,
      to: { x: 460, y: 626 } }] };
  project.scenes[0].actors.push(taxi);
  assert.deepEqual(load(project), project);
  assert.equal(evaluateActor(taxi, 8).distance, 80);
  assert.equal(evaluateActor(taxi, 20).distance, 160);
  taxi.rider = 'meher';
  assert.throws(() => load(project), /not a valid/);
});


test('black taxi and yellow taxi can coexist as independent props', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  const yellow = { ...makeActor('prop-taxi', 300, 'yellow-taxi'), view: 'profileRight' };
  const black = { ...makeActor('prop-black-taxi', 600, 'black-taxi'), view: 'profileLeft',
    clips: [{ id: 'black-drive', kind: 'prop-move', view: 'profileLeft', start: 0, length: 17,
      to: { x: 440, y: 626 } }] };
  scene.actors.push(yellow, black);
  assert.deepEqual(load(project), project);
  assert.equal(evaluateActor(yellow, 8).distance, 0);
  assert.equal(evaluateActor(black, 8).distance, -80);
  assert.equal(evaluateActor(black, 20).distance, -160);
  black.rider = 'meher';
  assert.throws(() => load(project), /not a valid/);
});


test('auto tempo is a separate movable side-view prop', () => {
  const project = sampleProject();
  const scene = project.scenes[0];
  const auto = { ...makeActor('prop-auto-tempo', 300, 'auto-tempo'), view: 'profileRight',
    clips: [{ id: 'auto-drive', kind: 'prop-move', view: 'profileRight', start: 0, length: 17,
      to: { x: 460, y: 626 } }] };
  scene.actors.push(auto);
  assert.deepEqual(load(project), project);
  assert.equal(evaluateActor(auto, 8).distance, 80);
  assert.equal(evaluateActor(auto, 20).distance, 160);
  auto.rider = 'meher';
  assert.throws(() => load(project), /not a valid/);
});

test('speech eases into vowels and fully closes the jaw on bilabials', () => {
  const line = { audio: 'voice', cues: 'maam_', length: 5 };
  const start = lipPose(line, 1);
  assert.equal(start.mouthFrom, 'MBP');
  assert.equal(start.mouth, 'A');
  assert.ok(start.mouthMix > 0 && start.mouthMix < 1);
  assert.equal(lipPose(line, 2).mouthMix, 1);
  assert.equal(lipPose(line, 3).mouthMix, 1);
  assert.equal(lipPose(line, 4).mouth, 'closed');
  assert.deepEqual(lipPose(line, 1), start);
});

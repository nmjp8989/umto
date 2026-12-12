import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import '../missions/delivery-camera.js';
import { parseProject, evaluateActor, evaluateCamera, projectFrames } from '../timeline/project.js';

test('The Hundred-Rupee Ride opens as a complete editable timeline', () => {
  const raw = readFileSync(new URL('../timeline/stories/hundred-rupee-ride.json', import.meta.url), 'utf8');
  const story = JSON.parse(raw);
  const presets = new Set(["adult-harpreet","adult-gurmeet","elder-baldev","kid-meher","adult-priya","prop-black-taxi","prop-taxi","prop-auto-tempo","animal-dog--character"]);
  const sets = new Set(["village-courtyard","street","clinic-exterior","cafe"]);
  const animations = Object.fromEntries(["dialogue","explainGentle","worried","listen","walk","explainHeart","determined","explainRight","smile","explainCount","proud","skeptical","calm","sad","explainEmphasis","surprise","wave","curious","welcome","explainPresent","delight","animal-motion-walk","prop-move","relief","embarrassed","laugh"].map(key => [key, key]));
  const parsed = parseProject(raw, { presets, sets, animations });
  assert.deepEqual(parsed, story);
  assert.ok(parsed.scenes.flatMap(s => s.actors).filter(a => !/^(prop|animal)-/.test(a.preset)).every(a => a.visualStyle === 'premium'));
  assert.equal(parsed.scenes.length, 8);
  assert.ok(projectFrames(parsed) > 150 * 24);
  const all = parsed.scenes.flatMap(s => s.actors);
  assert.ok(all.some(a => a.preset === 'prop-auto-tempo'));
  assert.ok(all.some(a => a.preset === 'prop-black-taxi'));
  assert.ok(all.some(a => a.preset === 'prop-taxi'));
  assert.ok(all.flatMap(a => a.clips).filter(c => c.kind === 'dialogue').length >= 25);
  for (const scene of parsed.scenes) {
    for (let frame = 0; frame < scene.frames; frame += 24) {
      assert.ok(evaluateCamera(scene, frame, globalThis.UmtoCamera).box.every(Number.isFinite));
      for (const actor of scene.actors) {
        const sample = evaluateActor(actor, frame);
        assert.ok([sample.x, sample.y, sample.distance].every(Number.isFinite));
      }
    }
  }
});

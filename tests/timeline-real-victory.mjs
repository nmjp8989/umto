import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import '../missions/delivery-camera.js';
import { parseProject, evaluateActor, evaluateCamera, projectFrames } from '../timeline/project.js';
import { mergeStoryVoices } from '../timeline/story-voices.js';

test('The Real Victory is a complete editable Punjabi story', () => {
  const raw = readFileSync(new URL('../timeline/stories/the-real-victory.json', import.meta.url), 'utf8');
  const presets = new Set(["kid-meher","elder-baldev","adult-gurmeet","adult-harpreet"]);
  const sets = new Set(["living","kitchen","park","village-courtyard","street"]);
  const animations = Object.fromEntries(["dialogue","explainGentle","calm","listen","explainEmphasis","proud","explainRight","skeptical","explainPresent","wave","smile","worried","embarrassed","walk","explainHeart","sad","curious","delight","determined","explainCount"].map(key => [key, key]));
  const p = parseProject(raw, { presets, sets, animations });
  assert.deepEqual(p, JSON.parse(raw));
  assert.equal(p.scenes.length, 8);
  assert.ok(projectFrames(p) > 150 * 24);
  const lines = p.scenes.flatMap(s=>s.actors.flatMap(a=>a.clips.filter(c=>c.kind==='dialogue')));
  assert.equal(lines.length, 32);
  assert.ok(lines.some(c=>c.text.includes('ਮਿਠਤੁ ਨੀਵੀ ਨਾਨਕਾ ਗੁਣ ਚੰਗਿਆਈਆ ਤਤੁ ॥')));
  for (const s of p.scenes) {
    for (let f=0; f<s.frames; f+=24) {
      assert.ok(evaluateCamera(s,f,globalThis.UmtoCamera).box.every(Number.isFinite));
      for (const a of s.actors) {
        assert.equal(a.visualStyle,'premium');
        const sample=evaluateActor(a,f);
        assert.ok([sample.x,sample.y,sample.distance].every(Number.isFinite));
      }
    }
  }
  const bundle=JSON.parse(readFileSync(new URL('../timeline/stories/the-real-victory-voices.json',import.meta.url),'utf8'));
  const result=mergeStoryVoices(p,bundle);
  assert.equal(result.total,32);
  assert.equal(result.ready,Object.keys(bundle.clips).length);
});

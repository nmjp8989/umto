import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { mergeStoryVoices } from '../timeline/story-voices.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const sample = () => read('../timeline/stories/hundred-rupee-ride.json');
const find = p => p.scenes.flatMap(s => s.actors.flatMap(a => a.clips.filter(c => c.kind === 'dialogue').map(c => [s,a,c])));

test('published recordings preserve the dialogue, clip duration and local custom voice', () => {
  const project = sample(), [s,a,c] = find(project)[0];
  const before = JSON.stringify(c);
  const entry = {scene:s.id,actor:a.id,preset:a.preset,text:c.text,frames:2,cues:'aa',audio:'QUJD'};
  const bundle = {version:1, clips:{[c.id]: entry}};
  assert.deepEqual(mergeStoryVoices(project,bundle), {added:1,ready:1,total:32});
  assert.equal(c.audio,'QUJD');
  assert.deepEqual(JSON.parse(before), Object.fromEntries(Object.entries(c).filter(([k])=>!['audio','cues'].includes(k))));
  c.audio = 'REVG';
  assert.equal(mergeStoryVoices(project,bundle).added,0);
  assert.equal(c.audio,'REVG');
});

test('skip changed text, wrong character, overlong and malformed recordings', () => {
  const project = sample(), [s,a,c] = find(project)[0];
  const entry = {scene:s.id,actor:a.id,preset:a.preset,text:c.text,frames:2,cues:'aa',audio:'QUJD'};
  for (const mismatch of [{text:'changed'},{preset:'wrong'},{frames:c.length+1},{audio:'not valid'},{cues:'xx'}]) {
    assert.equal(mergeStoryVoices(project,{version:1,clips:{[c.id]:{...entry,...mismatch}}}).added,0);
  }
  assert.equal(c.audio,undefined);
});

test('every published recording can be attached to its original line', () => {
  const bundle = read('../timeline/stories/hundred-rupee-ride-voices.json');
  const project = sample();
  const result = mergeStoryVoices(project,bundle);
  assert.equal(result.total,32);
  assert.equal(result.ready,Object.keys(bundle.clips).length);
  for (const [, , c] of find(project)) if (c.audio) {
    assert.ok(c.cues.length <= c.length);
  }
});

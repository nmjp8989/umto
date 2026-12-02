import { fps, maximumFrames, motionLabels, cameraLabels, evaluateFrame,
  fitClip, openSpace, parseProject, sampleProject } from './project.js';

const el = id => document.getElementById(id);
const tracks = { motion: el('motion-track'), camera: el('camera-track') };
const labels = { motion: motionLabels, camera: cameraLabels };
const play = el('play');
const scrubber = el('seek');
const clipForm = el('clip-form');
const rig = el('rig');
const stage = el('stage');
const actorLayer = el('actor');
const message = text => { el('status').textContent = text; };
const seconds = frames => Number((frames / fps).toFixed(4));
const timecode = frames => [Math.floor(frames / (60 * fps)), Math.floor(frames / fps) % 60, frames % fps]
  .map(part => String(part).padStart(2, '0')).join(':');

let project = sampleProject();
let currentFrame = 0;
let selection = { lane: 'motion', id: 'walk' };
let frameRequest = 0;
let startFrame, startedAt, api, mounted;
const actors = new Map();

function actorFor(view) {
  if (actors.has(view)) return actors.get(view);
  const character = api.create('kid-meher', view, 100 + actors.size);
  const { svg, layers } = character.node;
  const scale = .139;
  svg.setAttribute('viewBox', '-200 -320 1654 2650');
  svg.setAttribute('width', 1654 * scale);
  svg.setAttribute('height', 2650 * scale);
  svg.setAttribute('y', 626 - (2239.36 + 320) * scale);
  character.origin = 827 * scale;
  character.restTorso = layers.torso.innerHTML;
  actors.set(view, character);
  return character;
}

function draw() {
  scrubber.value = currentFrame;
  scrubber.setAttribute('aria-valuetext', timecode(currentFrame));
  el('time').textContent = timecode(currentFrame);
  el('stage').dataset.frame = currentFrame;
  const percentage = 100 * currentFrame / project.frames + '%';
  for (const track of Object.values(tracks)) track.style.setProperty('--head', percentage);

  const sample = evaluateFrame(project, currentFrame);
  el('shot').textContent = cameraLabels[sample.shot];
  if (!api) return;
  const { actor, node, origin, restTorso } = actorFor(sample.view);
  if (mounted !== node) {
    actorLayer.replaceChildren(node.svg);
    mounted = node;
  }
  node.svg.setAttribute('x', sample.x - origin);
  const camera = window.UmtoCamera.framing(sample.shot, { x: sample.x, y: 487 });
  stage.setAttribute('viewBox', camera.map(value => value.toFixed(3)).join(' '));
  stage.dataset.motion = sample.motion;
  stage.dataset.shot = sample.shot;
  if (node.lastMotion === 'walk' && sample.motion !== 'walk') node.layers.torso.innerHTML = restTorso;
  node.lastMotion = sample.motion;
  actor.action = sample.motion;
  api.withActor(actor, () => {
    const walking = sample.motion === 'walk';
    const pose = api.reaction(sample.motion, sample.seconds);
    if (walking) {
      api.walk(sample.seconds, node.scope);
      pose.y = -3 * (1 - Math.cos(sample.seconds * Math.PI * 4 / 1.2));
      pose.mouth = 'smile';
    } else {
      api.readyArms(pose.arms || api.restArms(), pose.hands || {}, node.scope);
    }
    api.face(node, pose);
    node.layers.torso.setAttribute('transform', 'translate(0 ' + pose.body + ')');
  });
}

function seek(frame) {
  currentFrame = Math.max(0, Math.min(project.frames, Math.round(frame)));
  draw();
}

function stop() {
  cancelAnimationFrame(frameRequest);
  frameRequest = 0;
  play.textContent = 'Play';
  play.setAttribute('aria-pressed', 'false');
}

function tick(now) {
  const next = startFrame + Math.floor((now - startedAt) * fps / 1000);
  if (next >= project.frames && !el('loop').checked) {
    seek(project.frames);
    stop();
    return;
  }
  const frame = next % project.frames;
  if (frame !== currentFrame) seek(frame);
  frameRequest = requestAnimationFrame(tick);
}

play.addEventListener('click', () => {
  if (!api) return;
  if (frameRequest) {
    stop();
    return;
  }
  if (currentFrame === project.frames) seek(0);
  startedAt = performance.now();
  startFrame = currentFrame;
  play.textContent = 'Pause';
  play.setAttribute('aria-pressed', 'true');
  frameRequest = requestAnimationFrame(tick);
});
el('rewind').onclick = () => { stop(); seek(0); };
scrubber.oninput = () => { stop(); seek(Number(scrubber.value)); };

function selectedClip() {
  return selection && project[selection.lane].find(clip => clip.id === selection.id);
}

function inspect(rebuildOptions = true) {
  const clip = selectedClip();
  clipForm.hidden = !clip;
  el('empty').hidden = Boolean(clip);
  if (!clip) return;
  if (rebuildOptions) {
    el('action').replaceChildren(...Object.entries(labels[selection.lane])
      .map(([kind, label]) => new Option(label, kind)));
    el('action').value = clip.kind;
    el('facing-field').hidden = selection.lane !== 'motion';
    if (clip.view) el('facing').value = clip.view;
  }
  el('start').value = seconds(clip.start);
  el('length').value = seconds(clip.length);
}

function updateSelection(lane, id) {
  selection = { lane, id };
  for (const item of document.querySelectorAll('.clip')) {
    const active = item.dataset.lane === lane && item.dataset.id === id;
    item.setAttribute('data-selected', String(active));
    item.querySelector('.clip-body').setAttribute('aria-pressed', String(active));
  }
  inspect();
}

function positionClip(element, lane, clip) {
  element.style.left = 100 * clip.start / project.frames + '%';
  element.style.width = 100 * clip.length / project.frames + '%';
  const label = labels[lane][clip.kind];
  element.title = label + ' · ' + seconds(clip.start) + '–' + seconds(clip.start + clip.length) + ' s';
  element.querySelector('.clip-body').textContent = label;
  element.querySelector('.clip-body').setAttribute('aria-label', element.title);
  element.querySelector('[data-edit=start]').setAttribute('aria-label', 'Trim start of ' + label);
  element.querySelector('[data-edit=end]').setAttribute('aria-label', 'Trim end of ' + label);
}

function setClip(lane, candidate, element) {
  project = { ...project, [lane]: project[lane].map(clip => clip.id === candidate.id ? candidate : clip) };
  positionClip(element, lane, candidate);
  inspect(false);
  draw();
}

// Port of the editor's ruler/clip gestures to Umto's static Pages runtime.
// Pointer captures and frame-based limits apply to move and both trim handles.
function buildClip(lane, clip) {
  const item = document.createElement('div');
  item.className = 'clip ' + lane;
  Object.assign(item.dataset, { lane, id: clip.id });
  for (const mode of ['start', 'move', 'end']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = mode === 'move' ? 'clip-body' : 'trim';
    button.dataset.edit = mode;
    item.append(button);
  }
  positionClip(item, lane, clip);
  item.onclick = () => updateSelection(lane, clip.id);
  item.onpointerdown = event => {
    const control = event.target.closest('button');
    if (!control || (event.pointerType === 'mouse' && event.button !== 0)) return;
    stop();
    updateSelection(lane, clip.id);
    const initialTrack = project[lane];
    const original = selectedClip();
    const mode = control.dataset.edit;
    const initialX = event.clientX;
    const laneWidth = tracks[lane].getBoundingClientRect().width;
    const pointer = event.pointerId;
    control.setPointerCapture(pointer);
    let moved = false;
    control.onpointermove = move => {
      if (move.pointerId !== pointer) return;
      const distance = move.clientX - initialX;
      if (!moved && Math.abs(distance) < 3) return;
      moved = true;
      const delta = Math.round(distance * project.frames / laneWidth);
      const value = (mode === 'end' ? original.length : original.start) + delta;
      setClip(lane, fitClip(initialTrack, clip.id, mode, value, project.frames), item);
    };
    control.onlostpointercapture = () => { control.onpointermove = null; };
  };
  item.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    stop();
    updateSelection(lane, clip.id);
    const current = selectedClip();
    const mode = event.target.dataset.edit ?? 'move';
    const delta = (event.shiftKey ? fps : 1) * (event.key === 'ArrowLeft' ? -1 : 1);
    setClip(lane, fitClip(project[lane], clip.id, mode, (mode === 'end' ? current.length : current.start) + delta, project.frames), item);
  };
  return item;
}

function drawTimeline() {
  for (const [lane, track] of Object.entries(tracks)) {
    track.replaceChildren(...project[lane].map(clip => buildClip(lane, clip)));
  }
  const ticks = el('ticks');
  const step = project.frames <= fps * 12 ? fps : project.frames <= fps * 36 ? 3 * fps : 10 * fps;
  const marks = [];
  for (let at = 0; at < project.frames - step * .45; at += step) marks.push(at);
  marks.push(project.frames);
  ticks.replaceChildren(...marks.map(at => {
    const tick = document.createElement('span');
    tick.style.left = 100 * at / project.frames + '%';
    tick.textContent = seconds(at) + 's';
    return tick;
  }));
  for (const track of Object.values(tracks)) track.style.setProperty('--tick-grid', 100 * step / project.frames + '%');
  scrubber.max = project.frames;
  el('duration').value = seconds(project.frames);
  if (selectedClip()) updateSelection(selection.lane, selection.id);
  else inspect();
  draw();
}

function addClip(lane) {
  stop();
  const space = openSpace(project[lane], currentFrame, project.frames);
  if (!space) {
    message('There is no room in this track after the playhead. Move the playhead or extend the project.');
    return;
  }
  const clip = { id: crypto.randomUUID(), kind: lane === 'motion' ? 'wave' : 'medium',
    start: space.start, length: Math.min(2 * fps, space.end - space.start) };
  if (lane === 'motion') clip.view = 'front';
  project[lane] = [...project[lane], clip].sort((a, b) => a.start - b.start);
  selection = { lane, id: clip.id };
  message('');
  currentFrame = clip.start;
  drawTimeline();
}
el('add-actor').onclick = () => addClip('motion');
el('add-camera').onclick = () => addClip('camera');

clipForm.onsubmit = event => event.preventDefault();
for (const id of ['start', 'length', 'action', 'facing']) el(id).onchange = () => {
  const clip = selectedClip();
  if (!clip) return;
  stop();
  const { lane } = selection;
  const number = el(id).valueAsNumber;
  let updated;
  if (id === 'action') updated = { ...clip, kind: el(id).value };
  else if (id === 'facing') updated = { ...clip, view: el(id).value };
  else if (Number.isFinite(number)) {
    updated = fitClip(project[lane], clip.id, id === 'start' ? 'move' : 'end', Math.round(number * fps), project.frames);
  }
  if (updated) {
    const element = [...tracks[lane].children].find(item => item.dataset.id === clip.id);
    setClip(lane, updated, element);
  } else inspect(false);
};

el('remove').onclick = () => {
  const clip = selectedClip();
  if (!clip) return;
  stop();
  const { lane } = selection;
  project[lane] = project[lane].filter(item => item.id !== clip.id);
  selection = null;
  drawTimeline();
};

el('duration').onchange = () => {
  stop();
  const requested = el('duration').valueAsNumber;
  const floor = Math.max(fps, ...[...project.motion, ...project.camera].map(clip => clip.start + clip.length));
  if (Number.isFinite(requested)) {
    project.frames = Math.min(maximumFrames, Math.max(floor, Math.round(requested * fps)));
  }
  currentFrame = Math.min(currentFrame, project.frames);
  drawTimeline();
};

el('save').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'umto-timeline.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  message('Project saved as umto-timeline.json.');
};
el('open').onclick = () => el('file').click();
el('file').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 300_000) throw Error('The project file is too large.');
    const next = parseProject(await file.text());
    stop();
    project = next;
    currentFrame = 0;
    selection = null;
    drawTimeline();
    message('Project opened.');
  } catch (error) {
    message(error instanceof SyntaxError ? 'This file is not valid JSON.' : error.message);
  }
};

play.disabled = true;
el('set').innerHTML = window.UMTO_SCENES['village-courtyard'].svg;
const backdrop = el('set').querySelector('svg');
backdrop.setAttribute('width', '1280');
backdrop.setAttribute('height', '800');
drawTimeline();
rig.src = new URL('../index.html?missionBridge=native&assetGrid=1', import.meta.url).href;
try {
  api = await window.UmtoNativeCharacterPlayer.open(rig);
  draw();
  play.disabled = false;
  el('loading').hidden = true;
} catch (error) {
  el('loading').textContent = 'The character rig could not load. Reload to try again.';
  console.error(error);
}

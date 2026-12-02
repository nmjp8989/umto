import { fps, minimumClip, maximumFrames, maxScenes, maxActors, motionLabels, cameraLabels, cameraMoves, viewLabels,
  clamp, newId, makeScene, makeActor, makeCamera, sampleProject, evaluateActor, evaluateCamera,
  projectFrames, sceneAt, sceneOffset, sorted, fitClip, openSpace, parseProject } from './project.js?v=2';

const el = id => document.getElementById(id);
const sets = window.UMTO_SCENES;
const camera = window.UmtoCamera;
const storageKey = 'umto-timeline-autosave';
const cameraLane = Symbol('camera');
const play = el('play');
const scrubber = el('seek');
const stage = el('stage');
const actorLayer = el('actor');
const rig = el('rig');
const tracks = new Map();
const actors = new Map();
const past = [];
const future = [];
const seconds = frames => Number((frames / fps).toFixed(4));
const timecode = frames => [Math.floor(frames / (60 * fps)), Math.floor(frames / fps) % 60, frames % fps]
  .map(part => String(part).padStart(2, '0')).join(':');

let project = sampleProject();
let sceneId = project.scenes[0].id;
let currentFrame = 0;
let selection = { lane: 'meher', id: 'walk' };
let frameRequest = 0;
let playback;
let api;
let people = new Map([['kid-meher', 'Meher']]);
let mountedSet;
let actorSerial = 0;
let drag;

const currentScene = () => project.scenes.find(scene => scene.id === sceneId);
const trackFor = lane => lane === cameraLane ? currentScene().camera :
  currentScene().actors.find(actor => actor.id === lane)?.clips;
const selectedClip = () => selection && trackFor(selection.lane)?.find(clip => clip.id === selection.id);
const say = text => { el('status').textContent = text; };
const saveStatus = text => { el('autosave').textContent = text; };
const actorName = actor => people.get(actor.preset) ?? 'Character';
const options = (select, pairs, value) => {
  select.replaceChildren(...pairs.map(([key, name]) => new Option(name, key)));
  if (value !== undefined) select.value = value;
};
const button = (label, onClick) => {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.onclick = onClick;
  return node;
};

function actorFor(sample) {
  const key = sample.id + ':' + sample.view;
  const cached = actors.get(key);
  if (cached?.preset === sample.preset) return cached;
  const character = api.create(sample.preset, sample.view, ++actorSerial);
  const { svg, layers } = character.node;
  const scale = .139;
  svg.setAttribute('viewBox', '-200 -320 1654 2650');
  svg.setAttribute('width', 1654 * scale);
  svg.setAttribute('height', 2650 * scale);
  svg.setAttribute('y', 626 - (2239.36 + 320) * scale);
  svg.dataset.actor = sample.id;
  character.origin = 827 * scale;
  character.restTorso = layers.torso.innerHTML;
  character.preset = sample.preset;
  actors.set(key, character);
  return character;
}
function paintActor(character, sample) {
  const { actor, node, origin, restTorso } = character;
  node.svg.setAttribute('x', sample.x - origin);
  const key = sample.motion + ':' + sample.seconds;
  if (character.poseKey === key) return;
  character.poseKey = key;
  if (node.lastMotion === 'walk' && sample.motion !== 'walk') node.layers.torso.innerHTML = restTorso;
  node.lastMotion = sample.motion;
  actor.action = sample.motion;
  api.withActor(actor, () => {
    const pose = api.reaction(sample.motion, sample.seconds);
    if (sample.motion === 'walk') {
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

function draw() {
  const scene = currentScene();
  scrubber.value = currentFrame;
  scrubber.setAttribute('aria-valuetext', timecode(currentFrame));
  el('time').textContent = timecode(currentFrame);
  Object.assign(stage.dataset, { frame: currentFrame, scene: scene.id });
  for (const track of tracks.values()) track.style.setProperty('--head', 100 * currentFrame / scene.frames + '%');
  if (mountedSet !== scene.set) {
    el('set').innerHTML = sets[scene.set].svg;
    const backdrop = el('set').querySelector('svg');
    backdrop.setAttribute('width', '1280');
    backdrop.setAttribute('height', '800');
    mountedSet = scene.set;
  }
  const shot = evaluateCamera(scene, currentFrame, camera);
  stage.setAttribute('viewBox', shot.box.map(value => value.toFixed(3)).join(' '));
  stage.dataset.shot = shot.kind;
  el('shot').textContent = cameraLabels[shot.kind] + (shot.move === 'cut' ? '' : ' · ' + cameraMoves[shot.move]);
  if (!api) return;
  const samples = scene.actors.map(actor => evaluateActor(actor, currentFrame));
  const cast = samples.map(sample => [actorFor(sample), sample]);
  const nodes = cast.map(([character]) => character.node.svg);
  if (nodes.length !== actorLayer.children.length || nodes.some((node, i) => node !== actorLayer.children[i])) {
    actorLayer.replaceChildren(...nodes);
  }
  for (const [character, sample] of cast) {
    character.node.svg.dataset.motion = sample.motion;
    paintActor(character, sample);
  }
}

function seek(frame) {
  currentFrame = clamp(Math.round(frame), 0, currentScene().frames - 1);
  draw();
}
function stop() {
  cancelAnimationFrame(frameRequest);
  frameRequest = 0;
  play.textContent = 'Play';
  play.setAttribute('aria-pressed', 'false');
}
function showScene(id, frame = 0) {
  if (id === sceneId) {
    seek(frame);
    return;
  }
  sceneId = id;
  selection = null;
  currentFrame = frame;
  actors.clear();
  render();
}
function tick(now) {
  const { start, time, mode, length } = playback;
  const elapsed = start + Math.floor((now - time) * fps / 1000);
  const finished = elapsed >= length && !el('loop').checked;
  const frame = finished ? length - 1 : elapsed % length;
  if (mode === 'project') {
    const next = sceneAt(project, frame);
    if (sceneId !== next.scene.id || currentFrame !== next.frame) showScene(next.scene.id, next.frame);
  } else if (currentFrame !== frame) seek(frame);
  if (finished) {
    stop();
    autosave();
  } else frameRequest = requestAnimationFrame(tick);
}
play.onclick = () => {
  if (frameRequest) {
    stop();
    autosave();
    return;
  }
  const mode = el('playback').value;
  const length = mode === 'project' ? projectFrames(project) : currentScene().frames;
  const start = mode === 'project' ? sceneOffset(project, sceneId) + currentFrame : currentFrame;
  playback = { mode, length, start: start >= length - 1 ? 0 : start, time: performance.now() };
  play.textContent = 'Pause';
  play.setAttribute('aria-pressed', 'true');
  frameRequest = requestAnimationFrame(tick);
};
el('rewind').onclick = () => { stop(); seek(0); };
scrubber.oninput = () => { stop(); seek(Number(scrubber.value)); };

function autosave() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ project, sceneId }));
    saveStatus('Saved on this device');
  } catch {
    saveStatus('Autosave unavailable. Use Save project.');
  }
}
function validation() {
  return { sets: new Set(Object.keys(sets)), presets: new Set(people.keys()) };
}
function restoreAutosave() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return;
    project = parseProject(JSON.stringify(saved.project), validation());
    sceneId = project.scenes.some(scene => scene.id === saved.sceneId) ? saved.sceneId : project.scenes[0].id;
    selection = null;
    saveStatus('Restored autosaved project');
  } catch {
    saveStatus('Could not restore the autosave');
  }
}
function snapshot() {
  return { project: structuredClone(project), sceneId, currentFrame, selection };
}
function historyButtons() {
  el('undo').disabled = !past.length;
  el('redo').disabled = !future.length;
}
function commit(before) {
  past.push(before);
  if (past.length > 60) past.shift();
  future.length = 0;
  historyButtons();
  say('');
  autosave();
}
function change(apply, refresh = render) {
  stop();
  cancelDrag();
  const before = snapshot();
  apply();
  commit(before);
  refresh();
}
function restore(from, to) {
  cancelDrag();
  if (!from.length) return;
  stop();
  to.push(snapshot());
  const previous = from.pop();
  ({ project, sceneId, currentFrame, selection } = previous);
  actors.clear();
  say('');
  autosave();
  render();
}
el('undo').onclick = () => restore(past, future);
el('redo').onclick = () => restore(future, past);
document.addEventListener('keydown', event => {
  if (event.target.matches('input,textarea,select,[contenteditable=true]') ||
      !(event.metaKey || event.ctrlKey) || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key !== 'z' && key !== 'y') return;
  event.preventDefault();
  if (event.shiftKey || key === 'y') restore(future, past);
  else restore(past, future);
});

function renderScenes() {
  const scene = currentScene();
  el('scene-list').replaceChildren(...project.scenes.map((item, index) => {
    const control = button((index + 1) + '. ' + item.name, () => {
      if (item.id === sceneId) return;
      stop();
      cancelDrag();
      say('');
      showScene(item.id);
      autosave();
      el('scene-list').querySelector('[aria-current=true]').focus();
    });
    control.setAttribute('aria-current', String(item.id === sceneId));
    return control;
  }));
  el('scene-name').value = scene.name;
  el('scene-set').value = scene.set;
  el('duration').value = seconds(scene.frames);
  el('preview-name').textContent = scene.name;
  el('remove-scene').disabled = project.scenes.length === 1;
  el('add-scene').disabled = project.scenes.length >= maxScenes;
}
el('add-scene').onclick = () => {
  change(() => {
    const scene = makeScene('Scene ' + (project.scenes.length + 1));
    project.scenes.push(scene);
    sceneId = scene.id;
    currentFrame = 0;
    selection = null;
    actors.clear();
  });
  el('scene-name').focus();
  el('scene-name').select();
};
el('remove-scene').onclick = () => {
  if (project.scenes.length === 1) return;
  change(() => {
    const i = project.scenes.findIndex(scene => scene.id === sceneId);
    project.scenes.splice(i, 1);
    sceneId = project.scenes[Math.min(i, project.scenes.length - 1)].id;
    selection = null;
    currentFrame = 0;
    actors.clear();
  });
};
el('scene-name').onchange = () => {
  const scene = currentScene();
  const name = el('scene-name').value.trim();
  if (name && name !== scene.name) change(() => { scene.name = name; }, renderScenes);
  else el('scene-name').value = scene.name;
};
el('scene-set').onchange = () => {
  const set = el('scene-set').value;
  change(() => { currentScene().set = set; }, draw);
};
el('duration').onchange = () => {
  const scene = currentScene();
  const requested = el('duration').valueAsNumber;
  const floor = Math.max(fps, ...[...scene.actors.flatMap(actor => actor.clips), ...scene.camera]
    .map(clip => clip.start + clip.length));
  const frames = Number.isFinite(requested) ? clamp(Math.round(requested * fps), floor, maximumFrames) : scene.frames;
  if (frames !== scene.frames) change(() => {
    scene.frames = frames;
    currentFrame = Math.min(currentFrame, frames - 1);
  });
  else el('duration').value = seconds(scene.frames);
};

function replaceTrack(lane, clips) {
  if (lane === cameraLane) currentScene().camera = sorted(clips);
  else currentScene().actors.find(actor => actor.id === lane).clips = sorted(clips);
}
function setClip(lane, clip) {
  replaceTrack(lane, trackFor(lane).map(item => item.id === clip.id ? clip : item));
}
function inspect(rebuild = true) {
  const clip = selectedClip();
  el('clip-form').hidden = !clip;
  el('empty').hidden = Boolean(clip);
  if (!clip) return;
  const isCamera = selection.lane === cameraLane;
  el('action-label').textContent = isCamera ? 'Shot preset' : 'Animation';
  el('camera-fields').hidden = !isCamera;
  el('facing-field').hidden = isCamera;
  el('start').value = seconds(clip.start);
  el('length').value = seconds(clip.length);
  if (!rebuild) return;
  options(el('action'), Object.entries(isCamera ? cameraLabels : motionLabels), clip.kind);
  if (!isCamera) {
    el('facing').value = clip.view;
    return;
  }
  el('movement').value = clip.move;
  el('placement').value = clip.placement;
  el('coordinates').hidden = clip.placement !== 'manual';
  el('subjects').hidden = clip.placement === 'manual';
  el('partner-field').hidden = clip.kind !== 'two-shot';
  el('zoom-field').hidden = clip.move === 'cut';
  el('follow').checked = clip.follow;
  el('camera-x').value = clip.x;
  el('camera-y').value = clip.y;
  el('zoom').value = clip.zoom;
  const peopleInScene = currentScene().actors.map((actor, i) => [actor.id, (i + 1) + '. ' + actorName(actor)]);
  options(el('target'), [['', 'First actor'], ...peopleInScene], clip.target);
  options(el('partner'), [['', 'Next actor'], ...peopleInScene.filter(([id]) => id !== clip.target)], clip.partner);
}
function selectClip(lane, id) {
  selection = { lane, id };
  for (const [key, track] of tracks) {
    for (const child of track.children) {
      const active = key === lane && child.dataset.id === id;
      child.dataset.selected = String(active);
      child.querySelector('.clip-body').setAttribute('aria-pressed', String(active));
    }
  }
  inspect();
}
function positionClip(element, lane, clip) {
  const frames = currentScene().frames;
  element.style.left = 100 * clip.start / frames + '%';
  element.style.width = 100 * clip.length / frames + '%';
  const name = (lane === cameraLane ? cameraLabels : motionLabels)[clip.kind];
  element.title = name + ' · ' + seconds(clip.start) + '–' + seconds(clip.start + clip.length) + ' s';
  const body = element.querySelector('.clip-body');
  body.textContent = name;
  body.setAttribute('aria-label', element.title);
  element.querySelector('[data-edit=start]').setAttribute('aria-label', 'Trim start of ' + name);
  element.querySelector('[data-edit=end]').setAttribute('aria-label', 'Trim end of ' + name);
}
function refreshClip(element, lane, clip, rebuild = false) {
  positionClip(element, lane, clip);
  inspect(rebuild);
  draw();
}
function cancelDrag() {
  if (drag) drag.finish(false);
}
function beginDrag(event, lane, clipId, item) {
  const control = event.target.closest('button');
  if (!control || drag || event.button !== 0) return;
  stop();
  selectClip(lane, clipId);
  const original = selectedClip();
  const { pointerId, clientX } = event;
  const width = tracks.get(lane).getBoundingClientRect().width;
  const mode = control.dataset.edit;
  const initialTrack = trackFor(lane);
  const frames = currentScene().frames;
  const before = snapshot();
  let candidate = original;
  control.setPointerCapture(pointerId);
  const finish = accept => {
    drag = null;
    control.onpointermove = control.onpointerup = control.onpointercancel = control.onlostpointercapture = null;
    if (control.hasPointerCapture(pointerId)) control.releasePointerCapture(pointerId);
    if (accept && (candidate.start !== original.start || candidate.length !== original.length)) commit(before);
    if (!accept) {
      replaceTrack(lane, initialTrack);
      refreshClip(item, lane, original);
    }
  };
  drag = { finish };
  control.onpointermove = move => {
    if (move.pointerId !== pointerId || (candidate === original && Math.abs(move.clientX - clientX) < 3)) return;
    const delta = Math.round((move.clientX - clientX) * frames / width);
    candidate = fitClip(initialTrack, clipId, mode, (mode === 'end' ? original.length : original.start) + delta, frames);
    setClip(lane, candidate);
    refreshClip(item, lane, candidate);
  };
  control.onpointerup = event => { if (event.pointerId === pointerId) finish(true); };
  control.onpointercancel = control.onlostpointercapture = () => finish(false);
}
function buildClip(lane, clip) {
  const item = document.createElement('div');
  item.className = 'clip ' + (lane === cameraLane ? 'camera' : 'motion');
  item.dataset.id = clip.id;
  for (const mode of ['start', 'move', 'end']) {
    const control = button('', null);
    control.className = mode === 'move' ? 'clip-body' : 'trim';
    control.dataset.edit = mode;
    item.append(control);
  }
  positionClip(item, lane, clip);
  item.onclick = () => selectClip(lane, clip.id);
  item.onpointerdown = event => beginDrag(event, lane, clip.id, item);
  item.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    cancelDrag();
    selectClip(lane, clip.id);
    const current = selectedClip();
    const mode = event.target.dataset.edit;
    const delta = (event.shiftKey ? fps : 1) * (event.key === 'ArrowLeft' ? -1 : 1);
    const value = (mode === 'end' ? current.length : current.start) + delta;
    const updated = fitClip(trackFor(lane), clip.id, mode, value, currentScene().frames);
    if (updated.start !== current.start || updated.length !== current.length) {
      change(() => setClip(lane, updated), () => refreshClip(item, lane, updated));
    }
  };
  return item;
}

function addRow(lane, label) {
  const track = document.createElement('div');
  track.className = 'lane';
  track.setAttribute('aria-label', label.querySelector('strong').textContent + ' clips');
  track.append(...trackFor(lane).map(clip => buildClip(lane, clip)));
  el('lanes').append(label, track);
  tracks.set(lane, track);
}
function laneLabel(name) {
  const label = document.createElement('div');
  label.className = 'lane-label timeline-row';
  const title = document.createElement('strong');
  title.textContent = name;
  label.append(title);
  return label;
}
function actorRow(actor, index) {
  const name = actorName(actor);
  const title = (index + 1) + '. ' + name;
  const label = laneLabel(title);
  const controls = document.createElement('div');
  controls.className = 'actor-controls';
  const position = document.createElement('input');
  Object.assign(position, { type: 'number', min: 85, max: 1195, step: 'any', value: actor.x });
  position.setAttribute('aria-label', title + ' starting X');
  position.onchange = () => {
    const x = position.valueAsNumber;
    position.value = Number.isFinite(x) ? clamp(x, 85, 1195) : actor.x;
    if (position.valueAsNumber !== actor.x) change(() => { actor.x = position.valueAsNumber; }, draw);
  };
  const facing = document.createElement('select');
  facing.setAttribute('aria-label', title + ' idle view');
  options(facing, Object.entries(viewLabels), actor.view);
  facing.onchange = () => change(() => { actor.view = facing.value; }, draw);
  for (const [name, control] of [['Start X', position], ['Idle view', facing]]) {
    const field = document.createElement('label');
    field.append(name, control);
    controls.append(field);
  }
  const actions = document.createElement('div');
  actions.className = 'lane-buttons';
  const add = button('+ Clip', () => addClip(actor.id));
  add.setAttribute('aria-label', 'Add clip to ' + title);
  const remove = button('Delete track', () => change(() => {
    const scene = currentScene();
    scene.actors = scene.actors.filter(item => item.id !== actor.id);
    scene.camera = scene.camera.map(clip => ({ ...clip,
      target: clip.target === actor.id ? '' : clip.target,
      partner: clip.partner === actor.id ? '' : clip.partner }));
    if (selection?.lane === actor.id) selection = null;
    for (const key of actors.keys()) if (key.startsWith(actor.id + ':')) actors.delete(key);
  }));
  remove.setAttribute('aria-label', 'Delete track for ' + title);
  actions.append(add, remove);
  label.append(controls, actions);
  addRow(actor.id, label);
}
function renderTimeline() {
  const scene = currentScene();
  const lanes = el('lanes');
  while (lanes.children.length > 2) lanes.lastElementChild.remove();
  tracks.clear();
  scene.actors.forEach(actorRow);
  addRow(cameraLane, laneLabel('Camera'));
  const step = scene.frames <= fps * 12 ? fps : scene.frames <= fps * 36 ? 3 * fps : 10 * fps;
  const marks = [];
  for (let frame = 0; frame < scene.frames - step * .45; frame += step) marks.push(frame);
  marks.push(scene.frames);
  el('ticks').replaceChildren(...marks.map(frame => {
    const tick = document.createElement('span');
    tick.style.left = 100 * frame / scene.frames + '%';
    tick.textContent = seconds(frame) + 's';
    return tick;
  }));
  for (const track of tracks.values()) track.style.setProperty('--tick-grid', 100 * step / scene.frames + '%');
  scrubber.max = scene.frames - 1;
  el('character-picker').disabled = !api;
  el('add-actor').disabled = !api || scene.actors.length >= maxActors;
  if (selectedClip()) selectClip(selection.lane, selection.id);
  else inspect();
}
function render() {
  historyButtons();
  renderScenes();
  renderTimeline();
  draw();
}

el('add-actor').onclick = () => {
  const preset = el('character-picker').value;
  if (!people.has(preset) || currentScene().actors.length >= maxActors) return;
  change(() => {
    const scene = currentScene();
    const starts = [830, 385, 615, 1025, 185, 725, 495, 1120, 285, 930, 550, 660];
    const x = starts.find(position => scene.actors.every(actor => Math.abs(actor.x - position) >= 70)) ??
      starts[scene.actors.length];
    scene.actors.push(makeActor(preset, x));
  });
};
function addClip(lane, original) {
  const scene = currentScene();
  const track = trackFor(lane);
  const at = original ? original.start + original.length : currentFrame;
  // Search after the original/playhead, then extend at the end of the scene if needed.
  const required = original?.length ?? minimumClip;
  const gap = openSpace(track, at, scene.frames, required);
  const space = gap ?? openSpace(track, scene.frames, maximumFrames, required);
  if (!space) {
    say('This track has no room for the clip within the 120-second scene limit.');
    return;
  }
  const length = original?.length ?? Math.min(2 * fps, space.end - space.start);
  const base = original ?? (lane === cameraLane ? makeCamera('medium', 0, length) :
    { kind: 'wave', view: scene.actors.find(actor => actor.id === lane).view });
  const clip = { ...base, id: newId(), start: space.start, length };
  change(() => {
    replaceTrack(lane, [...track, clip]);
    scene.frames = Math.max(scene.frames, clip.start + clip.length);
    selection = { lane, id: clip.id };
    currentFrame = clip.start;
  });
  tracks.get(lane).querySelector('[data-id="' + clip.id + '"] .clip-body').focus();
}
el('add-camera').onclick = () => addClip(cameraLane);
el('duplicate').onclick = () => {
  if (selectedClip()) addClip(selection.lane, selectedClip());
};
el('remove').onclick = () => {
  const clip = selectedClip();
  if (!clip) return;
  change(() => {
    replaceTrack(selection.lane, trackFor(selection.lane).filter(item => item.id !== clip.id));
    selection = null;
  });
};
el('clip-form').onsubmit = event => event.preventDefault();
const fields = {
  action: 'kind', facing: 'view', movement: 'move', placement: 'placement',
  target: 'target', partner: 'partner', follow: 'follow', 'camera-x': 'x', 'camera-y': 'y',
  zoom: 'zoom', start: 'start', length: 'length'
};
for (const [id, field] of Object.entries(fields)) {
  el(id).onchange = () => {
    const clip = selectedClip();
    if (!clip) return;
    const input = el(id);
    const { lane } = selection;
    let next;
    if (input.type === 'number') {
      const value = input.valueAsNumber;
      if (Number.isFinite(value)) {
        next = field === 'start' || field === 'length'
          ? fitClip(trackFor(lane), clip.id, field === 'start' ? 'move' : 'end', Math.round(value * fps), currentScene().frames)
          : { ...clip, [field]: clamp(value, Number(input.min), Number(input.max)) };
      }
    } else {
      next = { ...clip, [field]: input.type === 'checkbox' ? input.checked : input.value };
      if (field === 'target' && next.target === next.partner) next.partner = '';
    }
    if (next && (next[field] !== clip[field] || next.length !== clip.length)) {
      const item = [...tracks.get(lane).children].find(node => node.dataset.id === clip.id);
      change(() => setClip(lane, next), () => refreshClip(item, lane, next, true));
    } else inspect();
  };
}

el('save').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'umto-timeline.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  saveStatus('Project file downloaded');
};
el('open').onclick = () => el('file').click();
el('file').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 15_000_000) throw Error('The project file is too large.');
    const next = parseProject(await file.text(), validation());
    change(() => {
      project = next;
      sceneId = next.scenes[0].id;
      currentFrame = 0;
      selection = null;
      actors.clear();
    });
  } catch (error) {
    say(error instanceof SyntaxError ? 'This file is not valid JSON.' : error.message);
  }
};

options(el('scene-set'), Object.entries(sets).map(([id, set]) => [id, set.label]));
options(el('movement'), Object.entries(cameraMoves));
options(el('facing'), Object.entries(viewLabels));
el('open').disabled = true;
render();
rig.src = new URL('../index.html?missionBridge=native&assetGrid=1&timeline=2', import.meta.url).href;
try {
  api = await window.UmtoNativeCharacterPlayer.open(rig);
  people = new Map(api.characters().map(({ id, name }) => [id, name]));
  const names = [...people].sort((a, b) => a[1].localeCompare(b[1]));
  options(el('character-picker'), names, 'adult-harpreet');
  restoreAutosave();
  render();
  el('open').disabled = false;
  play.disabled = false;
  el('loading').hidden = true;
} catch (error) {
  el('loading').textContent = 'The character rig could not load. Reload to try again.';
  console.error(error);
}

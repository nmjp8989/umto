import {tour} from './panth-places.js?v=1';
import {savedCast} from '../studio-3d/cast.js?v=19';
const models=new Map(savedCast().map(entry=>[entry.id,entry]));
let modelView;
import {postures} from '../studio-3d/postures.js';
const modelActions=new Set([...Object.keys(postures),'idle','walk','wave','explain','dance','dialogue']);
import { flights, moves, isFlight, defaults } from './cinematography.js?v=3';
import { cinemaStage, flightControls, shotLibrary } from './cinema-ui.js?v=3';
import { stills } from './flight-stills.js?v=3';
import { interactions, isInteraction, facingOptions, thumbnailFor, paintInteractions } from './interactions.js?v=1';
import { fps, minimumClip, maximumFrames, maxScenes, maxActors, motionLabels, expressionKeys, cameraLabels, cameraMoves, viewLabels, visualStyleLabels,
  clamp, newId, makeScene, makeActor, makeCamera, sampleProject, evaluateActor, evaluateCamera,
  projectFrames, sceneAt, sceneOffset, sorted, fitClip, openSpace, parseProject, actorPosition, groundY, stagePoint } from './project.js?v=22';
import { buildBackgrounds, backgroundGround, thumbnail, categories, scrollingLead, walkingDistance, mountBackground, updateBackground, shiftGround } from './backgrounds.js?v=2';
import { dialogueAudio, lipPose, maxVoiceBytes, maxProjectVoiceChars, voiceCues } from './dialogue.js?v=jaw-1';
import { animal, animalAction, animalCatalogue, motorcycle, sideVehicle, props } from './assets.js?v=5';
import { mergeStoryVoices } from './story-voices.js?v=2';

const el = id => document.getElementById(id);
const sets = buildBackgrounds(window.UMTO_SCENES);
const backgroundGroups = categories(sets);
const scrollLeader = scene => scrollingLead(scene, sets[scene.set]);
const scrollsActor = actor => scrollLeader(currentScene())?.id === actor.id;
const camera = window.UmtoCamera;
const stories = Object.freeze({
  'panth-places': { title: 'Little Panth · 2.5D locations' },
  painted: { title: 'Painted sunrise comparison', file: './stories/painted.json?v=1' },
  cinematic: { title: 'Cinematic shot reel', file: './stories/cinematic.json?v=2' },
  'seed-choice': { title: 'ਸਿੱਕੇ ਜਾਂ ਬੀਜ? · Pilot', file: './stories/seed-choice.json?v=1' },
  'hundred-rupee-ride': { title: 'The Hundred-Rupee Ride', file: './stories/hundred-rupee-ride.json?v=3' },
  'the-real-victory': { title: 'ਅਸਲੀ ਜਿੱਤ | The Real Victory', file: './stories/the-real-victory.json?v=2' }
});
const requestedStory = new URLSearchParams(location.search).get('story');
const storyId = Object.hasOwn(stories, requestedStory) ? requestedStory : '';
const storyMode = Boolean(storyId);
const storyFile = storyMode ? stories[storyId].file : '';
const storageKey = 'umto-timeline-autosave' + (storyMode ? '-' + storyId : '');
const sceneStorageKey = storageKey + '-scene';
let savedProject = null;
let savedSuccessfully = true;
const cameraLane = Symbol('camera');
const play = el('play');
const cinema = cinemaStage(el('cinematic-stage'), el('cinema-error'));
const showFlight = flightControls(el('flight-fields'), (field, value) => {
  const clip = selectedClip();
  if (selection?.lane !== cameraLane || !clip?.flight || value === clip.flight[field]) return;
  change(() => setClip(cameraLane, { ...clip, flight: { ...clip.flight, [field]: value } }));
});
const scrubber = el('seek');
const stage = el('stage');
const actorLayer = el('actor');
const rig = el('rig');
const tracks = new Map();
const actors = new Map();
const sceneThumbnails = new Map();
const portraits = new Map();
const picker = el('picker');
const past = [];
const future = [];
const seconds = frames => Number((frames / fps).toFixed(4));
const displayLength = frames => Number((frames / fps).toFixed(1)) + ' s';
const timecode = frames => [Math.floor(frames / (60 * fps)), Math.floor(frames / fps) % 60, frames % fps]
  .map(part => String(part).padStart(2, '0')).join(':');

let project = sampleProject();
let sceneId = project.scenes[0].id;
let currentFrame = 0;
let selection = null;
let frameRequest = 0;
let playback;
let api;
let people = new Map([['kid-meher', 'Meher']]);
let animals = new Map();
let animalPlayer;
const isAsset = preset => animals.has(preset) || props.has(preset);
const assetViews = [['profileRight', 'Original'], ['profileLeft', 'Mirrored']];
const viewsFor = preset => animals.has(preset) || props.get(preset)?.sideOnly ? assetViews : props.has(preset) ?
  [['front', 'Front'], ...assetViews] : Object.entries(viewLabels);
const rideableProp = preset => props.has(preset) && props.get(preset).rideable !== false;
const propMove = 'prop-move';
const actionChoices = (preset, expression) => {
  if (models.has(preset)) return Object.entries(actions).filter(([kind])=>
    (expression!==true&&modelActions.has(kind))||
    (expression!==false&&expressionKeys.has(kind)&&!['eyeRoll','blink'].includes(kind)));
  if (animals.has(preset)) return expression ? [] : animals.get(preset).modes.map(mode =>
    [animalAction(mode), animalPlayer.label(mode)]);
  if (props.has(preset)) return expression ? [] : [[propMove, actions[propMove]]];
  return Object.entries(actions).filter(([kind]) => !kind.startsWith('animal-motion-') && !Object.hasOwn(postures,kind) && !/^(ual|fbx)-/.test(kind) &&
    kind !== propMove && (expression ? expressionKeys.has(kind) : expression === undefined || !expressionKeys.has(kind)));
};
let mountedSet;
let backgroundStrip;
let backgroundPickerScene;
let actorSerial = 0;
let drag;
let placementEdit;
let stageDrag;
let actions = { ...motionLabels };
let actionDurations = {};
const voice = dialogueAudio(fps);
let libraryTab = 'scenes';
let libraryPage = 0;
let libraryKey;
let libraryPreviews = [];
let libraryAnimation = 0;
const libraryTabs = ['scenes', 'characters', 'animals', 'props', 'actions', 'interactions', 'expressions'];
const previewMotion = matchMedia('(prefers-reduced-motion: reduce)');
const libraryActor = () => currentScene().actors.find(actor => actor.id === selection?.lane);


const currentScene = () => project.scenes.find(scene => scene.id === sceneId);
const bikeForRider = id => id && currentScene().actors.find(actor => actor.rider === id);
const laneActions = (actor, expression) => bikeForRider(actor.id) && expression === false ?
  [['dialogue', actions.dialogue]] : actionChoices(actor.preset, expression);
const trackFor = lane => lane === cameraLane ? currentScene().camera :
  currentScene().actors.find(actor => actor.id === lane)?.clips;
const selectedClip = () => selection && trackFor(selection.lane)?.find(clip => clip.id === selection.id);
const selectedActor = () => selection?.id === null && currentScene().actors.find(actor => actor.id === selection.lane);
const say = text => {
  el('status').hidden = !text;
  el('status').textContent = text;
};
const saveStatus = text => { el('autosave').textContent = text; };
const actorName = actor => people.get(actor.preset) ?? 'Character';
const assetView = (preset, view, preview, fail) => props.has(preset) ?
  (props.get(preset).sideOnly ? sideVehicle : motorcycle)(props.get(preset), view, preview, fail) :
  animal(animalPlayer, animals.get(preset), view, preview, fail);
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
  const floor = api.floor(sample.motion) ? sample.motion : 'neutral';
  const key = sample.id + ':' + sample.view + ':' + (sample.mount ?? floor) + ':' + (sample.visualStyle ?? 'premium');
  const cached = actors.get(key);
  if (cached?.preset === sample.preset) return cached;
  if(models.has(sample.preset)){
    const model=modelView(models.get(sample.preset));
    model.node.svg.dataset.actor=sample.id;
    actors.set(key,model);
    return model;
  }
  if (isAsset(sample.preset)) {
    const asset = assetView(sample.preset, sample.view, false, () => say('Could not load ' + people.get(sample.preset) + '. Reload to try again.'));
    asset.node.svg.dataset.actor = sample.id;
    asset.preset = sample.preset;
    actors.set(key, asset);
    return asset;
  }
  const character = api.create(sample.preset, sample.view, ++actorSerial, floor, sample.visualStyle);
  const { svg, layers } = character.node;
  const scale = .139;
  svg.setAttribute('viewBox', '-200 -320 1654 2650');
  svg.setAttribute('width', 1654 * scale);
  svg.setAttribute('height', 2650 * scale);
  character.groundOffset = (2239.36 + 320) * scale;
  svg.dataset.actor = sample.id;
  character.origin = 827 * scale;
  character.restTorso = layers.torso.innerHTML;
  character.preset = sample.preset;
  actors.set(key, character);
  return character;
}
function paintActor(character, sample) {
  const { actor, node, origin, restTorso } = character;
  if (!sample.mount) {
    node.svg.setAttribute('x', sample.x - origin);
    node.svg.setAttribute('y', sample.y - character.groundOffset);
  }
  if (character.paint) {
    character.paint(sample);
    return;
  }
  const implicitIdle = sample.motion === 'neutral' && !sample.mount && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idleOffset = [...String(sample.id ?? '')].reduce((total, char) => total + char.charCodeAt(0), 0) % 21 / 10;
  const poseTime = implicitIdle ? (sample.sceneSeconds ?? sample.seconds) + idleOffset : sample.seconds;
  const key = [sample.motion, implicitIdle, poseTime, sample.line?.id, sample.line?.audio ? sample.line.cues : sample.line?.text, sample.speechFrame, sample.expression?.kind, sample.expressionSeconds].join(':');
  if (character.poseKey === key) return;
  character.poseKey = key;
  if (['walk', 'dance', 'mathaTek'].includes(node.lastMotion) && node.lastMotion !== sample.motion) node.layers.torso.innerHTML = restTorso;
  node.lastMotion = sample.motion;
  actor.action = sample.motion;
  api.withActor(actor, () => {
    const pose = api.reaction(implicitIdle ? 'idle' : sample.motion, poseTime);
    if (sample.mount) {
      Object.assign(pose, { body: 0, waistLean: 0, waistBreath: 0, flow: null });
    } else if (sample.motion === 'walk') {
      api.walk(sample.seconds, node.scope);
    } else {
      if (sample.motion === 'dance') api.dance(sample.seconds, node.scope);
      if (!pose.matha?.fold) api.readyArms(pose.arms || api.restArms(), pose.hands || {}, node.scope);
    }
    if (sample.expression) {
      const face = api.reaction(sample.expression.kind, sample.expressionSeconds);
      for (const property of ['eyes', 'brows', 'gazeX', 'gazeY', 'wink', 'mouth', 'mouthFrom', 'mouthMix']) {
        pose[property] = face[property];
      }
      for (const property of ['x', 'y', 'angle']) pose[property] += (face[property] ?? 0) * .55;
    }
    if (sample.interaction?.kind === 'eat-apple') {
      const t = (currentFrame-sample.interaction.start)/(sample.interaction.length-1);
      const nod = api.interaction.phase(t,.1,.4)-api.interaction.phase(t,.55,.85);
      pose.y += 53*nod;
      pose.angle += (sample.view === 'profileLeft' ? -6 : 6)*nod;
      pose.gazeY = 9*nod;
      Object.assign(pose,api.speech(['closed','closed','closed','O','A','closed','MBP','O','MBP','O','MBP','closed'],t,11));
    }
    if (sample.line) Object.assign(pose, lipPose(sample.line, sample.speechFrame), { fabricTalking: true });
    api.face(node, pose, pose.body);
  });
}

function draw() {
  const scene = currentScene();
  scrubber.value = currentFrame;
  scrubber.setAttribute('aria-valuetext', timecode(currentFrame));
  el('time').textContent = timecode(currentFrame);
  Object.assign(stage.dataset, { frame: currentFrame, scene: scene.id });
  for (const track of tracks.values()) track.style.setProperty('--head', 100 * currentFrame / scene.frames + '%');
  const entry = sets[scene.set];
  const leader = scrollLeader(scene);
  if (mountedSet !== scene.set) {
    backgroundStrip = mountBackground(el('set'), entry, label => {
      if (mountedSet === scene.set) say('Could not load background: ' + label);
    });
    mountedSet = scene.set;
  }
  const shot = placementEdit ? { kind: 'wide', move: 'cut', box: camera.framing('wide') } :
    stageDrag?.shot ?? evaluateCamera(scene, currentFrame, camera, leader?.id);
  updateBackground(backgroundStrip, entry, walkingDistance(leader, currentFrame), shot.box);
  const hint = el('placement-hint');
  hint.hidden = !placementEdit;
  if (placementEdit) hint.textContent = 'Drag the layer on the stage to set the ' + (placementEdit.edge === 'from' ? 'start' : 'end') + ' position.';
  stage.setAttribute('viewBox', shot.box.map(value => value.toFixed(3)).join(' '));
  stage.dataset.shot = shot.kind;
  stage.style.visibility = shot.flight ? 'hidden' : '';
  cinema.paint(shot, Boolean(frameRequest));
  el('shot').textContent = (placementEdit ? 'Stage placement' : cameraLabels[shot.kind]) + (shot.move === 'cut' ? '' : ' · ' + cameraMoves[shot.move]);
  if (!api) return;
  const samples = scene.actors.map(actor => {
    const sample = evaluateActor(actor, currentFrame, actor.id === leader?.id);
    if (placementEdit?.actor === actor.id) Object.assign(sample, placementEdit.point);
    if (stageDrag?.actor === actor.id) Object.assign(sample, stageDrag.point);
    if (isInteraction(sample.motion)) {
      sample.interaction = actor.clips.findLast(c => c.kind === sample.motion && c.start <= currentFrame && c.start + c.length > currentFrame);
      sample.motion = 'idle';
    }
    return sample;
  }).sort((a, b) => a.y - b.y);
  const caption = el('story-subtitle');
  const lines = samples.filter(sample => sample.line?.text);
  const subtitle = lines.map(sample => sample.line.text).join('  ');
  const showSubtitle = el('show-subtitles').checked && !placementEdit && Boolean(subtitle);
  caption.hidden = !showSubtitle;
  if (caption.textContent !== subtitle) caption.textContent = subtitle;
  if (frameRequest) voice.sync(samples, sceneId, () => currentFrame);
  const mounts = new Map(scene.actors.filter(actor => actor.rider).map(actor => [actor.rider, actor.id]));
  const riders = new Map(samples.filter(sample => mounts.has(sample.id)).map(sample => [mounts.get(sample.id), sample]));
  const cast = samples.filter(sample => !mounts.has(sample.id)).map(sample => [actorFor(sample), sample]);
  const shadows=el('contact-shadows');
  const grounded=entry.seam?samples.filter(a=>models.has(a.preset)):[];
  while(shadows.childElementCount>grounded.length)shadows.lastChild.remove();
  grounded.forEach((sample,i)=>{
    let mark=shadows.children[i];
    if(!mark){
      mark=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
      mark.setAttribute('fill','url(#panth-shadow)');
      shadows.append(mark);
    }
    mark.setAttribute('cx',sample.x);
    mark.setAttribute('cy',sample.y-2);
    mark.setAttribute('rx',sample.motion==='pose-cross'?88:60);
    mark.setAttribute('ry',12);
  });
  const nodes = cast.map(([character]) => character.node.svg);
  if (nodes.length !== actorLayer.children.length || nodes.some((node, i) => node !== actorLayer.children[i])) {
    actorLayer.replaceChildren(...nodes);
  }
  const hasInteractions = scene.actors.some(a => a.clips.some(c => isInteraction(c.kind)));
  for (const [character, sample] of cast) {
    character.node.svg.dataset.motion = sample.interaction?.kind ?? sample.motion;
    character.node.svg.dataset.expression = sample.expression?.kind ?? '';
    character.node.svg.dataset.selected = String(!frameRequest &&
      (selection?.lane === sample.id || riders.get(sample.id)?.id === selection?.lane && Boolean(selection)));
    if (hasInteractions || character.hadInteractions) character.poseKey = null;
    character.hadInteractions = hasInteractions;
    paintActor(character, sample);
    if (!character.actorSlot) continue;
    const rider = riders.get(sample.id);
    if (!rider) {
      character.actorSlot.replaceChildren();
      character.actorSlot.removeAttribute('transform');
      continue;
    }
    const view = sample.view === 'front' ? 'front' : ['left', 'profileLeft'].includes(sample.view) ? 'profileLeft' : 'profileRight';
    const riding = { ...rider, mount: sample.id, view, motion: rider.line ? 'talk' : 'neutral' };
    const person = actorFor(riding);
    const svg = person.node.svg;
    svg.removeAttribute('data-actor');
    svg.dataset.rider = rider.id;
    paintActor(person, riding);
    if (character.actorSlot.firstElementChild !== svg) {
      character.actorSlot.removeAttribute('transform');
      character.actorSlot.replaceChildren(svg);
      api.withActor(person.actor, () => api.fitRider(person, character));
    }
  }
  const note = el('interaction-note');
  const warning = paintInteractions(api,stage,cast,scene,currentFrame,(id,frame) =>
    actorPosition(scene.actors.find(actor => actor.id === id),frame,undefined,id === leader?.id));
  note.hidden = !warning;
  if (note.textContent !== warning) note.textContent = warning;
}

function seek(frame) {
  currentFrame = clamp(Math.round(frame), 0, currentScene().frames - 1);
  draw();
}
function stop() {
  cancelAnimationFrame(frameRequest);
  frameRequest = 0;
  cinema.mute();
  voice.clear();
  play.textContent = 'Play';
  play.setAttribute('aria-pressed', 'false');
}
function reelSelection() {
  const clip = currentScene().camera.find(c => c.flight && c.start === 0);
  return ['painted','cinematic'].includes(storyId) && clip ? { lane: cameraLane, id: clip.id } : null;
}
function showScene(id, frame = 0) {
  if (id === sceneId) {
    seek(frame);
    return;
  }
  sceneId = id;
  placementEdit = null;
  selection = reelSelection();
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
  } else frameRequest = requestAnimationFrame(tick);
}
play.onclick = () => {
  if (frameRequest) {
    stop();
    return;
  }
  clearPlacement();
  if (project.scenes.some(scene => scene.camera.some(c => c.flight?.sound))) cinema.enableSound();
  if (project.scenes.some(scene => scene.actors.some(actor => actor.clips.some(clip => clip.audio)))) {
    voice.resume().catch(() => say('Audio playback is unavailable in this browser.'));
  }
  const mode = el('playback').value;
  const length = mode === 'project' ? projectFrames(project) : currentScene().frames;
  const start = mode === 'project' ? sceneOffset(project, sceneId) + currentFrame : currentFrame;
  playback = { mode, length, start: start >= length - 1 ? 0 : start, time: performance.now() };
  play.textContent = 'Pause';
  play.setAttribute('aria-pressed', 'true');
  frameRequest = requestAnimationFrame(tick);
};
el('rewind').onclick = () => { stop(); clearPlacement(); seek(0); };
scrubber.oninput = () => { stop(); clearPlacement(); seek(Number(scrubber.value)); };

function autosave() {
  savedSuccessfully = false;
  try {
    if (localStorage.getItem(storageKey) !== savedProject) {
      saveStatus('Another tab saved a newer project. Download this version before reloading.');
      return;
    }
    const next = JSON.stringify({ project, sceneId });
    localStorage.setItem(storageKey, next);
    savedProject = next;
    savedSuccessfully = true;
    rememberScene();
    saveStatus('Saved on this device');
  } catch {
    saveStatus('Autosave unavailable. Download your project from the Project menu.');
  }
}
function rememberScene() {
  try { localStorage.setItem(sceneStorageKey, sceneId); } catch { /* Optional preference. */ }
}
function validation() {
  return { sets: new Set(Object.keys(sets)), presets: new Set(people.keys()), animations: actions };
}
function restoreAutosave() {
  try {
    savedProject = localStorage.getItem(storageKey);
    const saved = JSON.parse(savedProject);
    if (!saved) return;
    project = parseProject(JSON.stringify(saved.project), validation());
    const remembered = localStorage.getItem(sceneStorageKey);
    sceneId = [remembered, saved.sceneId].find(id => project.scenes.some(scene => scene.id === id)) ?? project.scenes[0].id;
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
  clearPlacement();
  cancelDrag();
  const before = snapshot();
  apply();
  commit(before);
  refresh();
}
function restore(from, to) {
  clearPlacement();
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
  if (picker.open || event.target.matches('input,textarea,select,[contenteditable=true]')) return;
  if (event.code === 'Space' && !event.target.closest('button,summary,a') && !play.disabled) {
    event.preventDefault();
    if (!event.repeat) play.click();
    return;
  }
  if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key !== 'z' && key !== 'y') return;
  event.preventDefault();
  if (event.shiftKey || key === 'y') restore(future, past);
  else restore(past, future);
});

function renderScenes() {
  const scene = currentScene();
  el('scene-list').replaceChildren(...project.scenes.map(item => {
    const control = button('', () => {
      stop();
      cancelDrag();
      say('');
      if (item.id === sceneId) {
        selectClip(null, null);
        return;
      }
      showScene(item.id);
      rememberScene();
      el('scene-list').querySelector('[aria-current=true]').focus();
    });
    control.className = 'scene-card';
    control.setAttribute('aria-current', String(item.id === sceneId));
    const image = new Image();
    image.alt = '';
    image.loading = item.id === sceneId ? 'eager' : 'lazy';
    if (!sceneThumbnails.has(item.set)) {
      sceneThumbnails.set(item.set, thumbnail(sets[item.set]));
    }
    image.src = stills[item.camera.find(c => c.start === 0)?.kind] ?? sceneThumbnails.get(item.set);
    const name = document.createElement('span');
    name.className = 'scene-name';
    name.textContent = item.name;
    const length = document.createElement('small');
    length.textContent = displayLength(item.frames);
    control.append(image, name, length);
    return control;
  }));
  el('scene-name').value = scene.name;
  renderBackgroundPicker(scene);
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
function chooseBackground(set) {
  const scene = currentScene();
  if (!sets[set] || sets[set].legacy || scene.set === set) return;
  change(() => {
    shiftGround(scene, sets[scene.set], sets[set], y => stagePoint(640, y).y);
    scene.set = set;
  });
}
function renderBackgroundGallery() {
  const grid = el('background-gallery');
  const scene = currentScene();
  const group = backgroundGroups.get(el('background-category').value) ?? [];
  grid.replaceChildren(...group.map(([id, entry]) => {
    const card = button('', () => chooseBackground(id));
    card.className = 'background-card';
    card.setAttribute('aria-pressed', String(scene.set === id));
    card.title = entry.label;
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = thumbnail(entry);
    const label = document.createElement('span');
    label.textContent = entry.label + (entry.repeat ? ' · Loop' : '');
    card.append(image, label);
    return card;
  }));
}
function renderBackgroundPicker(scene) {
  const select = el('scene-set');
  const entry = sets[scene.set];
  // Keep an existing legacy selection visible as a disabled placeholder, never a selectable location.
  select.replaceChildren();
  if (entry.legacy) {
    const old = new Option(entry.label + ' (existing project)', scene.set);
    old.disabled = true;
    old.hidden = true;
    select.append(old);
  }
  for (const [category, entries] of backgroundGroups) {
    const group = document.createElement('optgroup');
    group.label = category;
    for (const [id, background] of entries) group.append(new Option(background.label, id));
    select.append(group);
  }
  select.value = scene.set;
  const key = scene.id + ':' + scene.set;
  if (backgroundPickerScene !== key) {
    el('background-category').value = entry.category ?? 'Courtyards & langar';
    backgroundPickerScene = key;
  }
  el('background-note').textContent = entry.legacy
    ? 'Existing vector background retained for this project. Choose a painted location to replace it.'
    : entry.seam ? '2.5D · Pan or zoom with the camera track to see parallax. Keep both actors on the open floor.'
    : entry.repeat
      ? 'Add a Walk action without custom endpoints to scroll with the first walking character. Other characters retain their authored positions.'
      : 'Painted background · actors start at the suggested ground level.';
  renderBackgroundGallery();
}
el('scene-set').onchange = () => chooseBackground(el('scene-set').value);
el('background-category').onchange = renderBackgroundGallery;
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
  const actor = selectedActor();
  const isCamera = selection?.lane === cameraLane;
  el('clip-form').hidden = !clip;
  el('scene-settings').hidden = Boolean(clip || actor);
  el('actor-settings').hidden = !actor;
  el('clear-selection').hidden = !selection;
  el('properties-title').textContent = clip ?
    (isCamera ? cameraLabels[clip.kind] : actions[clip.kind]) :
    actor ? actorName(actor) : 'Scene settings';
  if (actor) {
    options(el('actor-facing'), viewsFor(actor.preset), actor.view);
    el('actor-style-field').hidden = isAsset(actor.preset)||models.has(actor.preset);
    options(el('actor-style'), Object.entries(visualStyleLabels), actor.visualStyle ?? 'premium');
    el('actor-x').value = actor.x;
    const bike = rideableProp(actor.preset);
    const mount = bikeForRider(actor.id);
    el('rider-field').hidden = !bike;
    el('riding-status').hidden = !mount;
    el('riding-status').textContent = mount ? 'Riding ' + actorName(mount) : '';
    el('actor-facing').disabled = Boolean(mount);
    el('actor-x').disabled = Boolean(mount);
    if (bike) {
      const occupied = new Set(currentScene().actors.filter(item => item.id !== actor.id).map(item => item.rider));
      const free = currentScene().actors.filter(item => !isAsset(item.preset) && !models.has(item.preset) && !occupied.has(item.id));
      options(el('bike-rider'), [['', 'No rider'], ...free.map(item =>
        [item.id, actorName(item) + ' · Track ' + (currentScene().actors.indexOf(item) + 1)])], actor.rider ?? '');
      el('rider-help').hidden = free.length > 0;
    }
    return;
  }
  if (!clip) return;
  el('recipient-field').hidden = clip.kind !== 'pass-item';
  if (clip.kind === 'pass-item') options(el('recipient'), [['','Choose recipient'], ...recipients(selection.lane)], clip.recipient ?? '');
  el('action-label').textContent = isCamera ? 'Shot' : clip.channel === 'expression' ? 'Expression' : 'Action';
  const dialogue = clip.kind === 'dialogue';
  const mounted = !isCamera && bikeForRider(selection.lane);
  const landscape = isCamera && isFlight(clip.kind);
  el('camera-fields').hidden = !isCamera || landscape;
  showFlight(landscape ? clip.flight : null, clip.kind);
  el('motion-path').hidden = isCamera || isInteraction(clip.kind) || dialogue || Boolean(mounted) || clip.channel === 'expression';
  el('dialogue-fields').hidden = !dialogue;
  if (dialogue && rebuild) {
    el('dialogue-text').value = clip.text ?? '';
    el('remove-audio').hidden = !clip.audio;
    el('download-audio').hidden = !clip.audio;
  }
  el('facing-field').hidden = isCamera || Boolean(mounted) || clip.channel === 'expression';
  el('start').value = seconds(clip.start);
  el('length').value = seconds(clip.length);
  if (!rebuild) return;
  const preset = libraryActor()?.preset;
  options(el('action'), isCamera ? Object.entries(cameraLabels) :
    actionChoices(preset, clip.channel === 'expression' ? true : undefined), clip.kind);
  if (!isCamera) {
    options(el('facing'), viewsFor(preset).filter(([key]) => !facingOptions(clip.kind) || facingOptions(clip.kind).includes(key)).filter(([key]) => clip.kind !== 'mathaTek' ||
      key.startsWith('profile')), clip.view);
    return;
  }
  if (landscape) return;
  el('movement').value = clip.move;
  el('placement').value = clip.placement;
  el('coordinates').hidden = clip.placement !== 'manual';
  el('subjects').hidden = clip.placement === 'manual';
  el('follow-field').hidden = clip.placement === 'manual';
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
  if (selection?.lane !== lane || selection?.id !== id) {
    clearPlacement();
    el('camera-advanced').open = false;
    el('clip-timing').open = false;
  }
  selection = lane === null ? null : { lane, id };
  for (const name of document.querySelectorAll('.track-name')) {
    name.setAttribute('aria-pressed', String(name.dataset.actor === lane && id === null));
  }
  for (const [key, track] of tracks) {
    for (const child of track.children) {
      const active = key === lane && child.dataset.id === id;
      child.dataset.selected = String(active);
      child.querySelector('.clip-body').setAttribute('aria-pressed', String(active));
    }
  }
  inspect();
  syncLibrary();
  draw();
}
function positionClip(element, lane, clip) {
  const frames = currentScene().frames;
  element.style.left = 100 * clip.start / frames + '%';
  element.style.width = 100 * clip.length / frames + '%';
  const name = lane === cameraLane ? moves[clip.move] ?? cameraLabels[clip.kind] : actions[clip.kind];
  element.classList.toggle('dialogue', clip.kind === 'dialogue');
  element.classList.toggle('expression', clip.channel === 'expression');
  element.title = name + ' · ' + seconds(clip.start) + '–' + seconds(clip.start + clip.length) + ' s';
  const body = element.querySelector('.clip-body');
  body.textContent = name;
  body.setAttribute('aria-label', element.title);
  element.querySelector('[data-edit=start]').setAttribute('aria-label', 'Trim start of ' + name);
  element.querySelector('[data-edit=end]').setAttribute('aria-label', 'Trim end of ' + name);
}
function refreshClip(element, lane, clip, rebuild = false) {
  positionClip(element, lane, clip);
  layoutClips(lane, tracks.get(lane));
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
    if (candidate !== original) item.dataset.dragged = 'true';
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
    candidate = fitClip(initialTrack, clipId, mode, (mode === 'end' ? original.length : original.start) + delta, frames, lane !== cameraLane);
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
  item.onclick = event => {
    stop();
    selectClip(lane, clip.id);
    const current = selectedClip();
    if ((!item.dataset.dragged || event.detail === 0) && event.target.dataset.edit === 'move' &&
        (currentFrame < current.start || currentFrame >= current.start + current.length)) seek(current.start);
    delete item.dataset.dragged;
  };
  item.onpointerdown = event => {
    delete item.dataset.dragged;
    beginDrag(event, lane, clip.id, item);
  };
  item.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    cancelDrag();
    selectClip(lane, clip.id);
    const current = selectedClip();
    const mode = event.target.dataset.edit;
    const delta = (event.shiftKey ? fps : 1) * (event.key === 'ArrowLeft' ? -1 : 1);
    const value = (mode === 'end' ? current.length : current.start) + delta;
    const updated = fitClip(trackFor(lane), clip.id, mode, value, currentScene().frames, lane !== cameraLane);
    if (updated.start !== current.start || updated.length !== current.length) {
      change(() => setClip(lane, updated), () => refreshClip(item, lane, updated));
    }
  };
  return item;
}

function layoutClips(lane, track) {
  const ends = [];
  const elements = new Map([...track.children].map(node => [node.dataset.id, node]));
  for (const clip of trackFor(lane)) {
    const free = ends.findIndex(end => end <= clip.start);
    const row = free === -1 ? ends.length : free;
    ends[row] = clip.start + clip.length;
    elements.get(clip.id).style.top = 6 + row * 40 + 'px';
  }
  track.style.minHeight = Math.max(49, 9 + ends.length * 40) + 'px';
}
function addRow(lane, label) {
  const track = document.createElement('div');
  track.className = 'lane';
  track.setAttribute('aria-label', label.firstElementChild.textContent + ' clips');
  track.onclick = event => {
    if (event.target !== track) return;
    stop();
    selectClip(null, null);
    const bounds = track.getBoundingClientRect();
    seek((event.clientX - bounds.left) / bounds.width * currentScene().frames);
  };
  if (lane !== cameraLane) track.dataset.actorLane = lane;
  track.append(...trackFor(lane).map(clip => buildClip(lane, clip)));
  layoutClips(lane, track);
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
  const label = document.createElement('div');
  label.className = 'lane-label';
  const title = button((index + 1) + '. ' + name, () => {
    stop();
    selectClip(actor.id, null);
    revealActorLibrary();
  });
  title.className = 'track-name quiet';
  title.dataset.actor = actor.id;
  title.title = 'Edit ' + name;
  const add = button('+ Action', () => {
    stop();
    selectClip(actor.id, null);
    openLibrary('actions', true);
  });
  add.className = 'add-action';
  add.setAttribute('aria-label', 'Add action for ' + name + ' on track ' + (index + 1));
  label.append(title, add, deleteLayerButton(name, () => removeActor(actor)));
  addRow(actor.id, label);
}
el('actor-x').oninput = () => {
  const actor = selectedActor();
  if (!actor) return;
  const original = actor.x;
  actor.x = el('actor-x').valueAsNumber;
  try { draw(); } finally { actor.x = original; }
};
el('actor-x').onchange = () => {
  const actor = selectedActor();
  const value = el('actor-x').valueAsNumber;
  if (actor && actor.x !== value) change(() => { actor.x = value; }, draw);
};
el('actor-facing').onchange = () => {
  const actor = selectedActor();
  if (actor) change(() => { actor.view = el('actor-facing').value; }, draw);
};
el('actor-style').onchange = () => {
  const actor = selectedActor();
  const value = el('actor-style').value;
  if (actor && !isAsset(actor.preset) && Object.hasOwn(visualStyleLabels, value) && (actor.visualStyle ?? 'premium') !== value) change(() => { actor.visualStyle = value; }, render);
};
el('bike-rider').onchange = () => {
  const bike = selectedActor();
  if (!bike || !rideableProp(bike.preset)) return;
  const rider = el('bike-rider').value;
  change(() => {
    if (rider) bike.rider = rider;
    else delete bike.rider;
  });
};
function removeActor(actor) {
  if (!actor) return;
  change(() => {
    const scene = currentScene();
    scene.actors = scene.actors.filter(item => item.id !== actor.id);
    for (const item of scene.actors) if (item.rider === actor.id) delete item.rider;
    for (const item of scene.actors) for (const clip of item.clips) if (clip.recipient === actor.id) clip.recipient = '';
    scene.camera = scene.camera.map(clip => ({ ...clip,
      target: clip.target === actor.id ? '' : clip.target,
      partner: clip.partner === actor.id ? '' : clip.partner }));
    if (selection?.lane === actor.id) selection = null;
    for (const key of actors.keys()) if (key.startsWith(actor.id + ':')) actors.delete(key);
  });
  el('add-actor').focus();
}
el('remove-actor').onclick = () => removeActor(selectedActor());
function deleteLayerButton(name, remove) {
  const control = button('×', remove);
  control.className = 'quiet danger layer-delete';
  control.setAttribute('aria-label', 'Delete ' + name + ' layer');
  control.title = 'Delete ' + name + ' layer (Undo to restore)';
  return control;
}
el('clear-selection').onclick = () => selectClip(null, null);

function renderTimeline() {
  const scene = currentScene();
  const lanes = el('lanes');
  while (lanes.children.length > 2) lanes.lastElementChild.remove();
  tracks.clear();
  scene.actors.forEach(actorRow);
  if (!scene.cameraHidden) {
    const label = laneLabel('Camera');
    label.append(deleteLayerButton('camera', () => {
      change(() => {
        scene.camera = [];
        scene.cameraHidden = true;
        if (selection?.lane === cameraLane) selection = null;
      });
      el('add-camera').focus();
    }));
    addRow(cameraLane, label);
  }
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
  el('timeline-length').textContent = displayLength(scene.frames);
  el('add-actor').disabled = !api || scene.actors.length >= maxActors;
  selectClip(selection?.lane ?? null, selection?.id ?? null);
}
function render() {
  historyButtons();
  renderScenes();
  renderTimeline();
  draw();
}

function addActor(preset) {
  if (!people.has(preset) || currentScene().actors.length >= maxActors) return;
  change(() => {
    const scene = currentScene();
    const starts = [830, 385, 615, 1025, 185, 725, 495, 1120, 285, 930, 550, 660];
    const x = starts.find(position => scene.actors.every(actor => Math.abs(actor.x - position) >= 70)) ??
      starts[scene.actors.length];
    const entry = sets[scene.set];
    const safe = entry.safeActorX;
    const actor = makeActor(preset, safe ? clamp(x, safe[0], safe[1]) : x);
    if (!entry.legacy) actor.y = backgroundGround(entry);
    if (isAsset(preset)) actor.view = 'profileRight';
    scene.actors.push(actor);
    selection = { lane: actor.id, id: null };
  });
  document.querySelector('.track-name[aria-pressed=true]').focus();
}

const featuredCharacters = [
  'kid-meher', 'adult-harpreet', 'kid-oliver', 'adult-fatima',
  'kid-amir', 'adult-priya', 'kid-sofia', 'adult-omar'
];
function portraitFor(preset) {
  if (!portraits.has(preset)) {
    const { node } = api.create(preset, 'front', ++actorSerial);
    node.svg.setAttribute('viewBox', '0 0 1254 2240');
    node.svg.setAttribute('overflow', 'hidden');
    node.svg.setAttribute('aria-hidden', 'true');
    portraits.set(preset, node.svg);
  }
  return portraits.get(preset);
}
function framePortrait(svg) {
  if (svg.dataset.framed) return;
  const toSvg = svg.getScreenCTM().inverse();
  function bounds(id) {
    const layer = svg.querySelector('[data-scene-layer="' + id + '"]');
    if (!layer?.hasChildNodes()) return null;
    const box = layer.getBBox();
    if (!box.height) return null;
    const toScreen = layer.getScreenCTM();
    const top = new DOMPoint(box.x, box.y).matrixTransform(toScreen).matrixTransform(toSvg);
    const bottom = new DOMPoint(box.x + box.width, box.y + box.height)
      .matrixTransform(toScreen).matrixTransform(toSvg);
    return { left: top.x, right: bottom.x, top: top.y, bottom: bottom.y };
  }
  const face = bounds('face');
  if (!face) return;
  const details = ['frontHair', 'hairBack', 'headwearBack', 'headwearFront'].map(bounds).filter(Boolean);
  const top = Math.min(face.top, ...details.map(part => part.top));
  const margin = (face.bottom - face.top) * .16;
  const height = face.bottom - top + 3 * margin;
  const width = Math.max(height * 1.26, face.right - face.left + 5 * margin);
  svg.setAttribute('viewBox', [(face.left + face.right - width) / 2, top - margin, width, height].join(' '));
  svg.dataset.framed = 'true';
}
el('add-actor').onclick = () => openLibrary('characters', true);
el('picker-close').onclick = () => picker.close();

el('add-camera').onclick = () => {
  stop();
  cancelDrag();
  el('picker-title').textContent = 'Cinematic shot library';
  const choices = el('picker-options');
  shotLibrary(choices, cameraLabels, (kind, move) => {
    picker.close();
    addClip(cameraLane, kind, null, { move });
  });
  picker.showModal();
  choices.querySelector('button').focus();
};

function recipients(lane) {
  return currentScene().actors.flatMap((a,i)=> a.id === lane || isAsset(a.preset) || models.has(a.preset) || bikeForRider(a.id) ? [] : [[a.id,(i+1)+'. '+actorName(a)]]);
}
function configureInteraction(clip,lane) {
  if (clip.kind === 'pass-item') clip.recipient ??= recipients(lane)[0]?.[0] ?? '';
  else delete clip.recipient;
  if (!isInteraction(clip.kind)) return;
  delete clip.from; delete clip.to;
  const allowed = facingOptions(clip.kind);
  if (allowed && !allowed.includes(clip.view)) clip.view = clip.view === 'left' && allowed.includes('profileLeft') ? 'profileLeft' : allowed.at(-1);
}
function addClip(lane, kind, original, placement = {}) {
  const scene = currentScene();
  const track = trackFor(lane);
  if (lane !== cameraLane && !original) {
    const actor = scene.actors.find(item => item.id === lane);
    const expression = placement.channel === 'expression';
    if (!actor || !laneActions(actor, expression).some(([key]) => key === kind)) {
      say('That action is unavailable for this layer.');
      return;
    }
  }
  say('');
  const at = placement.frame ?? (original ? original.start + original.length : currentFrame);
  // Search after the original/playhead, then extend at the end of the scene if needed.
  const landscape = lane === cameraLane && isFlight(kind);
  const required = original?.length ?? (landscape ? flights[kind][5] * fps : minimumClip);
  const gap = kind === 'dialogue' || placement.channel || placement.frame !== undefined ? { start: Math.min(at, maximumFrames - required), end: maximumFrames } :
    openSpace(track, at, scene.frames, required);
  const space = gap ?? openSpace(track, landscape ? at : scene.frames, maximumFrames, required);
  if (!space) {
    say('This track has no room for the clip within the 120-second scene limit.');
    return;
  }
  if (track.length >= 480 || (original?.audio && totalVoiceSize() + original.audio.length > maxProjectVoiceChars)) {
    say('There is no room for another copy on this track.');
    return;
  }
  const duration = landscape ? flights[kind][5] : placement.move ? 4 : kind === 'walk' ? 2 : actionDurations[kind] ?? 2;
  const length = original?.length ?? Math.min(Math.round(duration * fps), space.end - space.start);
  const base = original ?? (lane === cameraLane ? makeCamera(kind, 0, length) :
    { kind, view: kind === 'mathaTek' || kind === 'pose-matha' ? 'profileLeft' : scene.actors.find(actor => actor.id === lane).view,
      ...(kind === 'dialogue' ? { text: '' } : {}) });
  const clip = { ...base, id: newId(), start: space.start, length,
    ...(placement.channel === 'expression' ? { channel: 'expression' } : {}) };
  if (lane === cameraLane && placement.move) clip.move = placement.move;
  if (lane !== cameraLane) configureInteraction(clip,lane);
  change(() => {
    replaceTrack(lane, [...track, clip]);
    if (lane === cameraLane) delete scene.cameraHidden;
    scene.frames = Math.max(scene.frames, clip.start + clip.length);
    selection = { lane, id: clip.id };
    currentFrame = clip.start;
  });
  tracks.get(lane).querySelector('[data-id="' + clip.id + '"] .clip-body').focus();
}
el('duplicate').onclick = () => {
  const clip = selectedClip();
  if (clip) addClip(selection.lane, clip.kind, clip);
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
  recipient: 'recipient', action: 'kind', facing: 'view', movement: 'move', placement: 'placement',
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
          ? fitClip(trackFor(lane), clip.id, field === 'start' ? 'move' : 'end', Math.round(value * fps), currentScene().frames, lane !== cameraLane)
          : { ...clip, [field]: clamp(value, Number(input.min), Number(input.max)) };
      }
    } else {
      next = { ...clip, [field]: input.type === 'checkbox' ? input.checked : input.value };
      if (field === 'kind' && lane === cameraLane) {
        if (isFlight(next.kind)) {
          next.flight = defaults(next.kind);
          next.move = 'cut';
        } else delete next.flight;
      }
      if (field === 'kind' && lane !== cameraLane) configureInteraction(next,lane);
      if (field === 'kind' && next.kind === 'mathaTek' && !next.view.startsWith('profile')) next.view = 'profileLeft';
      if (field === 'kind' && clip.kind === 'dialogue') {
        delete next.audio;
        delete next.cues;
        delete next.text;
      }
      if (field === 'kind' && next.kind === 'dialogue') {
        delete next.from;
        delete next.to;
        next.text = '';
      }
      if (field === 'target' && next.target === next.partner) next.partner = '';
    }
    if (next && (next[field] !== clip[field] || next.length !== clip.length)) {
      const item = [...tracks.get(lane).children].find(node => node.dataset.id === clip.id);
      change(() => setClip(lane, next), () => refreshClip(item, lane, next, true));
    } else inspect();
  };
}

function clearPlacement() {
  placementEdit = null;
  for (const key of ['start', 'end']) el('position-' + key).setAttribute('aria-pressed', 'false');
}
function editPosition(edge) {
  const clip = selectedClip();
  const actor = currentScene().actors.find(item => item.id === selection?.lane);
  if (!clip || !actor || clip.kind === 'dialogue' || clip.channel === 'expression') return;
  stop();
  if (placementEdit?.edge === edge) {
    clearPlacement();
    draw();
    return;
  }
  const from = clip.from ?? actorPosition(actor, clip.start, clip.id, scrollsActor(actor));
  const target = edge === 'from' ? from : clip.to ?? actorPosition({
    ...actor, clips: actor.clips.slice(0, actor.clips.indexOf(clip) + 1)
  }, clip.start + clip.length, undefined, scrollsActor(actor));
  placementEdit = { actor: actor.id, clip: clip.id, edge, point: target };
  el('position-start').setAttribute('aria-pressed', String(edge === 'from'));
  el('position-end').setAttribute('aria-pressed', String(edge === 'to'));
  seek(edge === 'from' ? clip.start : clip.start + clip.length - 1);
}
el('position-start').onclick = () => editPosition('from');
el('position-end').onclick = () => editPosition('to');

stage.addEventListener('pointerdown', event => {
  const root = event.target.closest('svg[data-actor]');
  if (!root || event.button !== 0 || stageDrag) return;
  const actor = currentScene().actors.find(item => item.id === root.dataset.actor);
  if (placementEdit && placementEdit.actor !== actor.id) return;
  stop();
  const start = placementEdit?.point ?? actorPosition(actor, currentFrame, undefined, scrollsActor(actor));
  const editing = placementEdit;
  if (!editing) {
    selectClip(actor.id, null);
    revealActorLibrary();
  }
  const transform = stage.getScreenCTM().inverse();
  const pointer = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform);
  stageDrag = { actor: actor.id, point: start, start, pointer, transform, editing,
    shot: evaluateCamera(currentScene(), currentFrame, camera, scrollLeader(currentScene())?.id), id: event.pointerId };
  stage.setPointerCapture(event.pointerId);
});
stage.addEventListener('pointermove', event => {
  if (stageDrag?.id !== event.pointerId) return;
  const { start, pointer, transform } = stageDrag;
  const next = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform);
  stageDrag.point = stagePoint(Math.round(start.x + next.x - pointer.x), Math.round(start.y + next.y - pointer.y));
  draw();
});
function finishStageDrag(event) {
  if (stageDrag?.id !== event.pointerId) return;
  const { actor: id, point, start, editing } = stageDrag;
  stageDrag = null;
  if (event.type !== 'pointerup' || (point.x === start.x && point.y === start.y)) {
    draw();
    return;
  }
  const actor = currentScene().actors.find(item => item.id === id);
  if (editing) {
    const clip = actor.clips.find(item => item.id === editing.clip);
    const before = snapshot();
    const updated = { ...clip, [editing.edge]: point };
    setClip(id, updated);
    placementEdit.point = point;
    commit(before);
    draw();
  } else {
    const position = stagePoint(actor.x + point.x - start.x, (actor.y ?? groundY) + point.y - start.y);
    change(() => Object.assign(actor, position), () => { inspect(); draw(); });
  }
}
stage.addEventListener('pointerup', finishStageDrag);
stage.addEventListener('pointercancel', finishStageDrag);
stage.addEventListener('lostpointercapture', finishStageDrag);

function editDialogue(update, lane = selection?.lane, id = selectedClip()?.id) {
  const clip = trackFor(lane)?.find(item => item.id === id && item.kind === 'dialogue');
  if (!clip) return;
  change(() => setClip(lane, update(clip)), () => { inspect(); draw(); });
}
function totalVoiceSize() {
  return project.scenes.reduce((total, scene) => total + scene.actors.reduce((size, actor) =>
    size + actor.clips.reduce((sum, clip) => sum + (clip.audio?.length ?? 0), 0), 0), 0);
}
el('dialogue-text').onchange = () => {
  const text = el('dialogue-text').value;
  if (selectedClip()?.text !== text) editDialogue(clip => ({ ...clip, text }));
};
el('remove-audio').onclick = () => editDialogue(({ audio, cues, ...clip }) => clip);
el('download-audio').onclick = () => {
  const audio = selectedClip()?.audio;
  if (!audio) return;
  const bytes = Uint8Array.from(atob(audio), char => char.charCodeAt(0));
  const wav = String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF';
  const ogg = String.fromCharCode(...bytes.subarray(0, 4)) === 'OggS';
  const mp3 = String.fromCharCode(...bytes.subarray(0, 3)) === 'ID3' ||
    (bytes[0] === 255 && (bytes[1] & 0xe6) === 0xe2);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([bytes]));
  link.download = 'umto-dialogue.' + (wav ? 'wav' : ogg ? 'ogg' : mp3 ? 'mp3' : 'audio');
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
function captureLine() {
  return { project, scene: sceneId, lane: selection?.lane, clip: selectedClip() };
}
async function attachVoice(file, target) {
  if (file.size > maxVoiceBytes) throw Error('Use an audio file under 900 KB.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (let at = 0; at < bytes.length; at += 8192) binary += String.fromCharCode(...bytes.subarray(at, at + 8192));
  const audio = btoa(binary);
  const buffer = await voice.decode(audio);
  if (project !== target.project) return false;
  const scene = project.scenes.find(item => item.id === target.scene);
  const actor = scene?.actors.find(item => item.id === target.lane);
  const current = actor?.clips.find(item => item.id === target.clip.id && item.kind === 'dialogue');
  if (!current || current.text !== target.clip.text || current.audio !== target.clip.audio) return false;
  if (totalVoiceSize() - (current.audio?.length ?? 0) + audio.length > maxProjectVoiceChars) {
    throw Error('This project has reached its recording limit.');
  }
  const length = Math.max(minimumClip, Math.ceil(buffer.duration * fps));
  if (length + current.start > maximumFrames) throw Error('This recording extends past the 120-second scene limit.');
  const cues = voiceCues(buffer, fps);
  change(() => {
    actor.clips = actor.clips.map(clip => clip === current ? { ...clip, audio, cues, length } : clip);
    scene.frames = Math.max(scene.frames, current.start + length);
  });
  return true;
}
el('dialogue-audio').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  const target = captureLine();
  if (!file || target.clip?.kind !== 'dialogue') return;
  try { await attachVoice(file, target); }
  catch (error) {
    say(error instanceof DOMException ? 'This recording could not be decoded. Try a WAV or MP3.' : error.message);
  }
};

const hostedVoiceEndpoint = 'https://umto-timeline-voice.naam-jap.workers.dev/voice';
const loopbackHosts = ['localhost', '127.0.0.1', '[::1]'];
const localStudio = loopbackHosts.includes(location.hostname);
const defaultVoiceEndpoint = localStudio ? 'http://localhost:8787/voice' : hostedVoiceEndpoint;
const connection = el('voice-connection');
const endpointField = el('voice-endpoint');
const tokenField = el('voice-token');
const generate = el('generate-voice');
let voiceToken = '';
endpointField.value = defaultVoiceEndpoint;
try {
  const saved = localStorage.getItem('umto-voice-endpoint');
  if (saved && (localStudio || !loopbackHosts.includes(new URL(saved).hostname))) endpointField.value = saved;
} catch { /* Ignore an unreadable saved endpoint. */ }

function voiceEndpoint() {
  let url;
  try { url = new URL(endpointField.value.trim() || defaultVoiceEndpoint); }
  catch { throw Error('Enter a valid voice service URL or use Reset URL.'); }
  const hosted = new URL(hostedVoiceEndpoint);
  if (url.origin === hosted.origin && url.pathname === '/') url.pathname = hosted.pathname;
  const loopback = loopbackHosts.includes(url.hostname);
  if (loopback && !localStudio) throw Error('Use the hosted voice service URL in the online studio.');
  const local = localStudio && loopback && url.protocol === 'http:';
  if ((!local && url.protocol !== 'https:') || url.username || url.password || url.search || url.hash) {
    throw Error('Use an HTTPS voice service URL or the local voice server.');
  }
  try { localStorage.setItem('umto-voice-endpoint', url.href); } catch { /* Storage is optional. */ }
  return url;
}
el('reset-voice-url').onclick = () => {
  endpointField.value = defaultVoiceEndpoint;
  try { localStorage.removeItem('umto-voice-endpoint'); } catch { /* Storage is optional. */ }
  say('Voice service URL restored.');
};
tokenField.onchange = () => {
  voiceToken = tokenField.value.trim();
};
generate.onclick = async () => {
  const target = captureLine();
  if (target.clip?.kind !== 'dialogue') return;
  const text = target.clip.text?.trim() ?? '';
  if (!text || text.length > 500) {
    say('Enter a line of dialogue of up to 500 characters.');
    el('dialogue-text').focus();
    return;
  }
  voiceToken = tokenField.value.trim() || voiceToken;
  if (!voiceToken) {
    connection.open = true;
    say('Enter the studio access token from your voice service.');
    tokenField.focus();
    return;
  }
  const selected = el('voice-provider').value;
  const [provider, language] = selected === 'auto' ?
    ['gemini', /[\p{Script=Gurmukhi}]/u.test(text) ? 'pa' : 'en'] : selected.split('-');
  generate.disabled = true;
  generate.textContent = 'Generating…';
  say('Generating ' + (language === 'pa' ? 'Punjabi' : 'English') + ' dialogue…');
  try {
    const response = await fetch(voiceEndpoint(), {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + voiceToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, language, text }),
      redirect: 'error',
      signal: AbortSignal.timeout(65_000)
    });
    if (!response.ok) {
      const info = await response.json().catch(() => ({}));
      throw Error(info.error || 'The voice service could not generate this line.');
    }
    if (!/^audio\//i.test(response.headers.get('Content-Type') ?? '')) throw Error('The voice service did not return audio.');
    const attached = await attachVoice(await response.blob(), target);
    if (!attached) say('The original clip changed or was removed. Generate the voice again.');
    else if (!savedSuccessfully) say('Voice added. Download your project before closing this tab to keep the audio.');
    else if (sceneId !== target.scene) say('Voice saved to its original scene.');
    else say('Voice added and saved on this device. Play the clip to hear it with lip-sync.');
  } catch (error) {
    if (error instanceof TypeError) connection.open = true;
    say(error instanceof TypeError ? 'Could not connect to the voice service. Use Reset URL in Voice service connection and try again.' : error.message);
  } finally {
    generate.disabled = false;
    generate.textContent = 'Generate voice';
  }
};
el('dialogue-text').addEventListener('keydown', event => {
  if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) return;
  event.preventDefault();
  el('dialogue-text').blur();
  if (!generate.disabled) generate.click();
});

const projectMenu = document.querySelector('.project-menu');
function closeProjectMenu() {
  projectMenu.open = false;
}
document.addEventListener('click', event => {
  if (!projectMenu.contains(event.target)) closeProjectMenu();
});
projectMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeProjectMenu();
    projectMenu.querySelector('summary').focus();
  }
});

el('save').onclick = () => {
  closeProjectMenu();
  const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = storyMode ? storyId + '.json' : 'umto-timeline.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  saveStatus('Project file downloaded');
};
for (const [buttonId, slug] of [['open-panth','panth-places'],['open-painted', 'painted'], ['open-cinema', 'cinematic'], ['open-seeds', 'seed-choice'], ['open-story', 'hundred-rupee-ride'], ['open-healthy-story', 'the-real-victory']]) {
  const button = el(buttonId);
  button.textContent = storyId === slug ? 'Return to regular workspace' : 'Open story: ' + stories[slug].title;
  button.onclick = () => {
    closeProjectMenu();
    const next = new URL(location.href);
    if (storyId === slug) next.searchParams.delete('story');
    else next.searchParams.set('story', slug);
    location.href = next.href;
  };
}
for (const [id, style] of [['story-premium', 'premium'], ['story-clear', 'clearLine']]) {
  const control = el(id);
  control.hidden = !storyMode;
  control.style.display = storyMode ? '' : 'none';
  control.onclick = () => {
    closeProjectMenu();
    if (!storyMode || !api) return;
    change(() => {
      for (const scene of project.scenes) for (const actor of scene.actors) {
        if (!isAsset(actor.preset)) actor.visualStyle = style;
      }
      actors.clear();
    });
  };
}
el('show-subtitles').checked = storyMode;
el('show-subtitles').onchange = draw;
el('open').onclick = () => {
  closeProjectMenu();
  el('file').click();
};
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

function openLibrary(tab, focusSearch = false) {
  if (tab !== libraryTab) {
    libraryTab = tab;
    libraryPage = 0;
    el('library-search').value = '';
    libraryKey = undefined;
  }
  syncLibrary();
  if (focusSearch && tab !== 'scenes') el('library-search').focus();
}
function revealActorLibrary() {
  if (libraryTab !== 'actions' && libraryTab !== 'expressions') openLibrary('actions');
}
function syncLibrary() {
  const actor = libraryActor();
  el('tab-actions').hidden = !actor;
  el('tab-interactions').hidden = !actor || isAsset(actor.preset) || models.has(actor.preset) || Boolean(bikeForRider(actor.id));
  el('tab-expressions').hidden = !actor || isAsset(actor.preset);
  if (el('tab-' + libraryTab).hidden) {
    libraryTab = actor ? 'actions' : 'scenes';
    libraryPage = 0;
    el('library-search').value = '';
  }
  for (const key of libraryTabs) {
    const tab = el('tab-' + key);
    tab.setAttribute('aria-selected', String(key === libraryTab));
    tab.tabIndex = key === libraryTab ? 0 : -1;
  }
  const sceneTab = libraryTab === 'scenes';
  el('library-scenes').hidden = !sceneTab;
  el('library-assets').hidden = sceneTab;
  el('library-assets').setAttribute('aria-labelledby', 'tab-' + libraryTab);
  el('library-search').placeholder = 'Search ' + (libraryTab === 'animals' ? 'animals & birds' : libraryTab);
  const search = el('library-search').value.trim().toLowerCase();
  const key = [libraryTab, actor?.id, actor?.preset, actor?.view, actor?.visualStyle, bikeForRider(actor?.id)?.id, search, libraryPage, Boolean(api)].join(':');
  if (key === libraryKey) return;
  libraryKey = key;
  cancelAnimationFrame(libraryAnimation);
  libraryPreviews = [];
  if (!sceneTab) renderLibrary(actor, search);
}

function renderLibrary(actor, search) {
  const grid = el('library-grid');
  const nav = el('library-pages');
  grid.replaceChildren();
  nav.replaceChildren();
  if (!api) {
    const empty = document.createElement('p');
    empty.className = 'library-empty';
    empty.textContent = 'Loading the library…';
    grid.append(empty);
    return;
  }
  const characters = libraryTab === 'characters';
  const expression = libraryTab === 'expressions';
  const assetTab = libraryTab === 'animals' || libraryTab === 'props';
  const browsesActors = characters || assetTab;
  const catalogue = libraryTab === 'animals' ? animals : props;
  const choices = (characters ? [...people].filter(([preset]) => !isAsset(preset)) :
    assetTab ? [...catalogue].map(([preset, entry]) => [preset, entry.name]) :
      libraryTab === 'interactions' ? Object.entries(interactions) : laneActions(actor, expression)).filter(([kind, label]) =>
    (label + ' ' + (libraryTab === 'animals' ? animals.get(kind)?.category ?? '' : '')).toLowerCase().includes(search));
  const featured = characters ? [...models.keys(),...featuredCharacters] : libraryTab === 'animals' ?
    ['animal-dog--character', 'animal-parrot--character', 'animal-horse--character',
      'animal-eagle--character', 'animal-elephant--character', 'animal-peacock--character'] :
    expression ? ['smile', 'sad', 'surprise', 'laugh', 'think', 'angry'] :
    animals.has(actor?.preset) ? ['walk', 'fly', 'run', 'sit', 'perch', 'idle'].map(animalAction) :
    ['idle', 'walk', 'wave', 'mathaTek', 'dance', 'explain', 'dialogue'];
  const rank = id => featured.includes(id) ? featured.indexOf(id) : featured.length;
  choices.sort(([a, left], [b, right]) =>
    (search ? 0 : rank(a) - rank(b)) || left.localeCompare(right));
  const size = 6;
  libraryPage = Math.min(libraryPage, Math.max(0, Math.ceil(choices.length / size) - 1));
  const start = libraryPage * size;
  for (const [kind, label] of choices.slice(start, start + size)) {
    const card = button('', event => {
      if (event.detail && card.dataset.dragged) {
        delete card.dataset.dragged;
        return;
      }
      if (browsesActors) addActor(kind);
      else addClip(actor.id, kind, undefined, { frame: currentFrame, channel: expression ? 'expression' : undefined });
    });
    card.className = 'library-card';
    card.title = browsesActors ? 'Add ' + label : 'Add ' + label + ' at the playhead, or drag it to the timeline';
    const caption = document.createElement('span');
    caption.textContent = label;
    const model=models.get(characters?kind:actor?.preset);
    if(model&&!assetTab){
      const instance=modelView(model,true);
      const svg=instance.node.svg;
      const sample={x:instance.origin,y:instance.groundOffset,view:characters?'front':kind==='pose-matha'?'profileLeft':actor.view,
        motion:characters||expression?'idle':kind,seconds:postures[kind]?.[1]/2||.52,expression:expression?{kind}:null};
      if(kind==='dialogue'){sample.line={text:'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',length:72};sample.speechFrame=36}
      instance.paint(sample);
      if(characters||expression)svg.setAttribute('viewBox','76 '+Math.max(0,Math.round(532-40*(model.look.female?10.45:11.5)))+' 200 218');
      svg.setAttribute('aria-hidden','true');
      card.append(svg,caption);grid.append(card);
      if(!characters)bindLibraryDrag(card,kind,expression);
      continue;
    }
    if (characters) {
      card.append(portraitFor(kind), caption);
      grid.append(card);
      framePortrait(card.firstElementChild);
      continue;
    }
    if (isInteraction(kind)) {
      card.append(thumbnailFor(api,kind),caption);
      grid.append(card);
      bindLibraryDrag(card,kind,false);
      continue;
    }
    if (assetTab || isAsset(actor?.preset)) {
      const preset = assetTab ? kind : actor.preset;
      const motion = assetTab ? 'neutral' : kind;
      const view = assetTab ? 'profileRight' : actor.view;
      const instance = assetView(preset, view, true, () => {
        card.disabled = true;
        card.title = 'This artwork could not load. Reload to try again.';
      });
      const svg = instance.node.svg;
      svg.setAttribute('aria-hidden', 'true');
      card.append(svg, caption);
      grid.append(card);
      const sample = { x: 0, y: 0, motion, seconds: 0 };
      instance.paint(sample);
      if (!assetTab) {
        libraryPreviews.push({ instance, svg, sample, duration: 3 });
        bindLibraryDrag(card, kind, false);
      }
      continue;
    }
    const view = kind === 'mathaTek' ? 'profileLeft' : actor.view;
    const motion = kind === 'dialogue' ? 'talk' : kind;
    const instance = api.create(actor.preset, view, ++actorSerial, motion, actor.visualStyle);
    instance.origin = 0;
    instance.groundOffset = 0;
    instance.restTorso = instance.node.layers.torso.innerHTML;
    const svg = instance.node.svg;
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('overflow', 'hidden');
    svg.setAttribute('viewBox', '-200 -320 1654 2650');
    card.append(svg, caption);
    grid.append(card);
    if (expression) framePortrait(svg);
    libraryPreviews.push({
      instance, svg, duration: actionDurations[kind] ?? 3.6,
      sample: { x: 0, y: 0, motion: expression ? 'neutral' : motion, seconds: 0, speechFrame: 0,
        ...(expression ? { expression: { kind }, expressionSeconds: 0 } : {}) }
    });
    bindLibraryDrag(card, kind, expression);
  }
  if (!choices.length) {
    const empty = document.createElement('p');
    empty.className = 'library-empty';
    empty.textContent = 'No matches.';
    grid.append(empty);
    return;
  }
  const page = Math.floor(start / size);
  const count = Math.ceil(choices.length / size);
  const step = (label, delta, disabled) => {
    const control = button(label, () => {
      libraryPage += delta;
      syncLibrary();
      grid.firstElementChild?.focus();
    });
    control.disabled = disabled;
    return control;
  };
  if (count > 1) nav.append(step('Prev', -1, page === 0), (page + 1) + ' / ' + count,
    step('Next', 1, page === count - 1));
  paintLibrary(0);
  if (libraryPreviews.length && !previewMotion.matches) {
    const started = performance.now();
    let previous = -1;
    const animate = now => {
      const frame = Math.floor((now - started) / 100);
      if (frame !== previous && !document.hidden) {
        previous = frame;
        paintLibrary(frame / 10);
      }
      libraryAnimation = requestAnimationFrame(animate);
    };
    libraryAnimation = requestAnimationFrame(animate);
  }
}
function paintLibrary(seconds) {
  const grid = el('library-grid').getBoundingClientRect();
  for (const { instance, svg, sample, duration } of libraryPreviews) {
    const bounds = svg.getBoundingClientRect();
    if (bounds.bottom < Math.max(0, grid.top) || bounds.top > Math.min(innerHeight, grid.bottom)) continue;
    const time = seconds % duration;
    if (sample.expression) sample.expressionSeconds = time;
    else sample.seconds = time;
    paintActor(instance, sample);
  }
}

for (const tab of libraryTabs) el('tab-' + tab).onclick = () => openLibrary(tab);
el('library-search').oninput = () => {
  libraryPage = 0;
  syncLibrary();
};
document.querySelector('.library-tabs').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const visible = libraryTabs.filter(key => !el('tab-' + key).hidden);
  const index = visible.indexOf(libraryTab);
  const delta = event.key === 'ArrowRight' ? 1 : -1;
  const next = event.key === 'Home' ? visible[0] : event.key === 'End' ? visible.at(-1) :
    visible[(index + visible.length + delta) % visible.length];
  event.preventDefault();
  openLibrary(next);
  el('tab-' + next).focus();
});
previewMotion.addEventListener('change', () => {
  libraryKey = undefined;
  syncLibrary();
});

function bindLibraryDrag(card, kind, expression) {
  card.classList.add('draggable-card');
  card.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    delete card.dataset.dragged;
    const { pointerId, clientX: startX, clientY: startY } = event;
    card.setPointerCapture(pointerId);
    let ghost;
    let target;
    function move(next) {
      if (next.pointerId !== pointerId) return;
      if (!ghost) {
        if (Math.hypot(next.clientX - startX, next.clientY - startY) < 7) return;
        ghost = document.createElement('span');
        ghost.className = 'library-ghost';
        ghost.textContent = actions[kind];
        ghost.setAttribute('aria-hidden', 'true');
        document.body.append(ghost);
        card.dataset.dragged = 'true';
      }
      ghost.style.left = next.clientX + 12 + 'px';
      ghost.style.top = next.clientY + 12 + 'px';
      const candidate = document.elementFromPoint(next.clientX, next.clientY)?.closest('[data-actor-lane]');
      const actor = currentScene().actors.find(item => item.id === candidate?.dataset.actorLane);
      const hit = actor && laneActions(actor, expression).some(([key]) => key === kind) ? candidate : null;
      if (hit !== target) {
        target?.classList.remove('library-drop');
        target = hit;
        target?.classList.add('library-drop');
      }
    }
    function finish(next) {
      if (next.pointerId !== pointerId) return;
      card.onpointermove = card.onpointerup = card.onpointercancel = card.onlostpointercapture = null;
      target?.classList.remove('library-drop');
      ghost?.remove();
      if (!ghost || next.type !== 'pointerup') return;
      const destination = document.elementFromPoint(next.clientX, next.clientY)?.closest('[data-actor-lane]');
      if (!destination) return;
      const { left, width } = destination.getBoundingClientRect();
      const frame = clamp(Math.round((next.clientX - left) / width * currentScene().frames),
        0, currentScene().frames - 1);
      addClip(destination.dataset.actorLane, kind, undefined, { frame, channel: expression ? 'expression' : undefined });
    }
    card.onpointermove = move;
    card.onpointerup = card.onpointercancel = card.onlostpointercapture = finish;
  };
}

options(el('background-category'), [...backgroundGroups.keys()].map(category => [category, category]));
options(el('movement'), Object.entries(cameraMoves));
options(el('facing'), Object.entries(viewLabels));
options(el('actor-facing'), Object.entries(viewLabels));
el('open').disabled = true;
render();
rig.src = new URL('../index.html?missionBridge=native&assetGrid=1&timeline=19', import.meta.url).href;
try {
  await window.UmtoNativeCharacterPlayer.open(rig);
  const doc = rig.contentDocument;
  const script = doc.createElement('script');
  script.src = new URL('./rig.js?v=7', import.meta.url).href;
  await new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = reject;
    doc.head.append(script);
  });
  api = rig.contentWindow.UmtoTimelineRig;
  const catalogue = api.animations();
  actions = { ...Object.fromEntries(catalogue.map(({ key, label }) => [key, label])), ...motionLabels };
  actionDurations = Object.fromEntries(catalogue.map(({ key, seconds }) => [key, seconds]));
  animalPlayer = rig.contentWindow.UmtoAnimalPlayer;
  animals = animalCatalogue(animalPlayer);
  for (const entry of animals.values()) {
    for (const mode of entry.modes) actions[animalAction(mode)] = animalPlayer.label(mode);
  }
  actions[propMove] = 'Move prop';
  Object.assign(actions, interactions);
  try{
    if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL 2 required');
    // Built-in leads keep downloaded location tours portable across browsers.
    const [{kaurFamily},{simran}]=await Promise.all([
      import('../studio-3d/kaur.js'),import('../studio-3d/simran.js?v=19'),import('../characters/malkiat.js')
    ]);
    for(const actor of kaurFamily(globalThis.UmtoMalkiat,simran).slice(0,2)){
      const id='model-panth-'+actor.id.slice(5);
      models.set(id,{id,name:actor.name,look:{id:actor.id,build:1,faceWidth:1,noseWidth:1,
        beardLength:1,top:'vest',cut:'swept',...actor.changes}});
    }
    ({modelView}=await import('./models.js?v=28'));
    const bank=await import('../studio-3d/motion-bank.js?v=23');
    for(const [id,[label,duration]] of Object.entries(postures)){
      actions[id]=label;
      actionDurations[id]=duration;
    }
    await bank.restore();
    for(const clip of bank.motions.values()){
      modelActions.add(clip.id);
      actions[clip.id]=(clip.source?'Quaternius · ':'FBX · ')+clip.name;
      actionDurations[clip.id]=clip.duration;
    }
  }catch(error){
    console.warn('3D looks unavailable',error);
    models.clear();
  }
  people = new Map([
    ...[...models].map(([id,entry])=>[id,'3D · '+entry.name]),
    ...api.characters().map(({ id, name }) => [id, name]),
    ...[...animals, ...props].map(([id, entry]) => [id, entry.name])
  ]);

  if(storyId==='panth-places'){
    project=parseProject(JSON.stringify(tour(models.has('model-panth-gurleen'))),validation());
    sceneId=project.scenes[0].id;
    document.title=stories[storyId].title+' · Umto Timeline Studio';
  } else if (storyMode) {
    const response = await fetch(new URL(storyFile, import.meta.url));
    if (!response.ok) throw Error('Story project could not load');
    project = parseProject(await response.text(), validation());
    sceneId = project.scenes[0].id;
    document.title = stories[storyId].title + ' · Umto Timeline Studio';
  }
  restoreAutosave();
  cinema.preload(project);
  selection = reelSelection();
  if (storyMode && !['panth-places','seed-choice','cinematic','painted'].includes(storyId)) {
    try {
      const response = await fetch(new URL('./stories/' + storyId + '-voices.json', import.meta.url), { cache: 'no-cache' });
      if (response.ok) {
        const bundle = await response.json();
        const result = mergeStoryVoices(project, bundle);
        if (result.ready) saveStatus('Voice recordings ready: ' + result.ready + '/' + result.total);
      }
    } catch (error) { console.warn('Published story voice recordings unavailable', error); }
  }
  render();
  el('open').disabled = false;
  el('story-premium').disabled = !storyMode;
  el('story-clear').disabled = !storyMode;
  play.disabled = false;
  el('loading').hidden = true;
} catch (error) {
  el('loading').textContent = 'The character rig could not load. Reload to try again.';
  console.error(error);
}

import { flights, moves, isFlight, defaults, readFlight, plateMove } from './cinematography.js?v=3';
import { maxVoiceBytes, maxProjectVoiceChars } from './dialogue.js';
import '../characters/visual-styles.js?v=premium-pop-1';
import { defaultSet, autoScrollWalk, walkUnitsPerFrame } from './backgrounds.js?v=1';
export const fps = 24;
export const minimumClip = 6;
export const maximumFrames = 120 * fps;
export const maxScenes = 24;
export const maxActors = 12;
export const motionLabels = { idle: 'Idle', walk: 'Walk', wave: 'Wave', explain: 'Explain', smile: 'Smile', dialogue: 'Dialogue & lip-sync' };
export const expressionKeys = new Set([
  'worried', 'confused', 'calm', 'determined', 'proud', 'shy', 'fear', 'delight', 'relief',
  'skeptical', 'curious', 'embarrassed', 'disgust', 'astonished', 'pout', 'smile', 'sad',
  'laugh', 'eyeRoll', 'wink', 'surprise', 'angry', 'think', 'blink', 'sleepy'
]);
export const cameraLabels = {
  wide: 'Wide shot', 'two-shot': 'Two-shot', medium: 'Medium shot', 'close-up': 'Close-up',
  ...Object.fromEntries(Object.entries(flights).map(([key,[title]]) => [key,title]))
};
export const cameraMoves = { cut: 'Hold', 'zoom-in': 'Zoom in', 'zoom-out': 'Zoom out', ...moves };
export const visualStyleLabels = globalThis.UmtoCharacterStyles.labels;
export const viewLabels = {
  front: 'Front', left: 'Left ¾', right: 'Right ¾', profileLeft: 'Left profile', profileRight: 'Right profile'
};
const cameraDefaults = {
  move: 'cut', follow: false, target: '', partner: '', placement: 'auto', x: 640, y: 460, zoom: 30
};
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const mix = (a, b, t) => a + (b - a) * t;
export const groundY = 626;
export const stageBounds = { left: 85, right: 1195, top: 365, bottom: 690 };
export const stagePoint = (x, y) => ({
  x: clamp(x, stageBounds.left, stageBounds.right), y: clamp(y, stageBounds.top, stageBounds.bottom)
});
export const newId = () => crypto.randomUUID();

export function makeScene(name, id = newId()) {
  return { id, name, set: defaultSet, frames: 240, actors: [], camera: [] };
}
export function makeActor(preset, x, id = newId()) {
  return { id, preset, x, view: 'front', clips: [] };
}
export function makeCamera(kind, start, length, id = newId()) {
  return { id, kind, start, length, ...cameraDefaults, ...(isFlight(kind) ? { flight: defaults(kind) } : {}) };
}
export function sampleProject() {
  const scene = makeScene('Village courtyard', 'courtyard');
  scene.actors = [{
    ...makeActor('kid-meher', 365, 'meher'), y: 600,
    clips: [
      { id: 'walk', kind: 'walk', view: 'right', start: 24, length: 72 },
      { id: 'wave', kind: 'wave', view: 'front', start: 120, length: 86 }
    ]
  }];
  scene.camera = [{ ...makeCamera('medium', 120, 120, 'medium'), follow: true }];
  return { version: 2, scenes: [scene] };
}
export const sorted = clips => [...clips].sort((a, b) => a.start - b.start);
export function activeClip(track, frame) {
  return track.find(clip => frame >= clip.start && frame < clip.start + clip.length);
}
function positionOnPath(path, frame) {
  const t = clamp((frame - path.start) / path.length, 0, 1);
  return { x: mix(path.from.x, path.to.x, t), y: mix(path.from.y, path.to.y, t) };
}
function actorPath(actor, frame, beforeClip, scrollWalk = false) {
  const initial = { x: actor.x, y: actor.y ?? groundY };
  let path;
  let distance = 0;
  const travel = (start, end) => Math.hypot(end.x - start.x, end.y - start.y) *
    Math.sign(end.x - start.x || start.y - end.y);
  for (const clip of actor.clips) {
    if (clip.id === beforeClip || clip.start > frame) break;
    const travels = ['walk', 'animal-motion-walk', 'animal-motion-run', 'animal-motion-fly', 'prop-move'].includes(clip.kind);
    if (clip.channel === 'expression' || (!clip.from && !clip.to && !travels)) continue;
    if (path) distance += travel(path.from, positionOnPath(path, clip.start));
    const from = clip.from ?? (path ? positionOnPath(path, clip.start) : initial);
    const direction = ['left', 'profileLeft'].includes(clip.view) ? -1 : 1;
    const to = clip.to ?? (travels && !(scrollWalk && autoScrollWalk(clip)) ? stagePoint(from.x + direction * clip.length * (clip.kind === 'animal-motion-walk' ? 2.4 : walkUnitsPerFrame), from.y) : from);
    path = { start: clip.start, length: clip.to ? clip.length - 1 : clip.length, from, to };
  }
  const position = path ? positionOnPath(path, frame) : initial;
  return { position, distance: distance + (path ? travel(path.from, position) : 0) };
}
export function actorPosition(actor, frame, beforeClip, scrollWalk = false) {
  return actorPath(actor, frame, beforeClip, scrollWalk).position;
}
export function evaluateActor(actor, frame, scrollWalk = false) {
  const playing = actor.clips.filter(clip => frame >= clip.start && frame < clip.start + clip.length);
  const motion = playing.findLast(clip => clip.kind !== 'dialogue' && clip.channel !== 'expression');
  const expression = playing.findLast(clip => clip.channel === 'expression');
  const line = playing.findLast(clip => clip.kind === 'dialogue');
  const { position, distance } = actorPath(actor, frame, undefined, scrollWalk);
  return { id: actor.id, preset: actor.preset, visualStyle: actor.visualStyle ?? 'premium', distance, motion: motion?.kind ?? (line ? 'talk' : 'neutral'),
    view: motion?.view ?? line?.view ?? actor.view, sceneSeconds: frame / fps,
    actionDuration: motion ? motion.length / fps : undefined,
    seconds: motion ? (frame - motion.start) / fps : line ? (frame - line.start) / fps : 0,
    expression, expressionSeconds: expression ? (frame - expression.start) / fps : 0,
    line, speechFrame: line ? frame - line.start : 0, ...position };
}
export function evaluateCamera(scene, frame, camera, scrollActorId) {
  const clip = activeClip(scene.camera, frame);
  if (!clip) return { kind: 'wide', move: 'cut', box: camera.framing('wide') };
  const { kind, move } = clip;
  const t = clamp((frame - clip.start) / Math.max(1, clip.length - 1), 0, 1);
  if (isFlight(kind)) return { kind, move, box: camera.framing('wide'), flight: clip.flight, t, seconds: (frame - clip.start) / fps };
  const focusFrame = clip.follow ? frame : clip.start;
  const subject = scene.actors.find(actor => actor.id === clip.target) ?? scene.actors[0];
  const alternatives = scene.actors.filter(actor => actor !== subject);
  const partner = kind === 'two-shot' ?
    alternatives.find(actor => actor.id === clip.partner) ?? alternatives[0] : undefined;
  const mount = actor => scene.actors.find(item => item.rider === actor.id) ?? actor;
  const position = actor => actorPosition(mount(actor), focusFrame, undefined, mount(actor).id === scrollActorId);
  const first = subject ? position(subject) : { x: 640, y: groundY };
  const second = partner && position(partner);
  const averageY = second ? (first.y + second.y) / 2 : first.y;
  const focus = clip.placement === 'manual' ? { x: clip.x, y: clip.y } :
    { x: second ? (first.x + second.x) / 2 : first.x, y: averageY + (kind === 'close-up' ? -209 : -139) };
  const spread = clip.placement === 'auto' && partner ? Math.abs(first.x - second.x) + 170 : 0;
  const normal = Math.max(camera.widths[kind], spread);
  const zoomed = Math.max(180, spread, normal * (1 - clip.zoom / 100));
  if (Object.hasOwn(moves, move)) return { kind, move, box: plateMove(move, t, focus, normal, spread, clip.zoom, camera) };
  const eased = t * t * (3 - 2 * t);
  const width = move === 'zoom-in' ? mix(normal, zoomed, eased) :
    move === 'zoom-out' ? mix(zoomed, normal, eased) : normal;
  return { kind, move, box: camera.framing(kind, focus, { width }) };
}
export function projectFrames(project) {
  return project.scenes.reduce((frames, scene) => frames + scene.frames, 0);
}
export function sceneAt(project, frame) {
  let offset = 0;
  for (const scene of project.scenes) {
    if (frame < offset + scene.frames) return { scene, frame: Math.max(0, frame - offset) };
    offset += scene.frames;
  }
  const scene = project.scenes.at(-1);
  return { scene, frame: scene.frames - 1 };
}
export function sceneOffset(project, id) {
  return project.scenes.slice(0, project.scenes.findIndex(scene => scene.id === id))
    .reduce((sum, scene) => sum + scene.frames, 0);
}
export function fitClip(track, id, mode, value, frames, overlap = false) {
  const clip = track.find(item => item.id === id);
  const before = track.filter(item => item.start < clip.start);
  const after = track.filter(item => item.start > clip.start);
  const low = overlap ? 0 : Math.max(0, ...before.map(item => item.start + item.length));
  const high = overlap ? frames : Math.min(frames, ...after.map(item => item.start));
  const end = clip.start + clip.length;
  if (mode === 'move') return { ...clip, start: clamp(value, low, high - clip.length) };
  if (mode === 'end') return { ...clip, length: clamp(value, minimumClip, high - clip.start) };
  const start = clamp(value, low, end - minimumClip);
  return { ...clip, start, length: end - start };
}
export function openSpace(track, at, frames, length = minimumClip) {
  let start = at;
  for (const clip of sorted(track)) {
    if (clip.start - start >= length) return { start, end: clip.start };
    start = Math.max(start, clip.start + clip.length);
  }
  return frames - start >= length ? { start, end: frames } : null;
}

function migrate(project) {
  if (project?.version !== 1) return project;
  const base = sampleProject();
  const scene = base.scenes[0];
  // Version 1 projects were authored against the original vector courtyard.
  scene.set = 'village-courtyard';
  delete scene.actors[0].y;
  scene.frames = project.frames;
  scene.actors[0].clips = project.motion;
  scene.camera = Array.isArray(project.camera) ? project.camera.map(clip =>
    ({ ...cameraDefaults, ...clip, follow: true })) : null;
  return base;
}
export function parseProject(text, { presets, sets, animations = motionLabels } = {}) {
  const input = migrate(JSON.parse(text));
  const invalid = () => { throw Error('This is not a valid Umto Timeline project.'); };
  const number = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
  const integer = (value, min, max) => Number.isInteger(value) && number(value, min, max);
  const identifier = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(value);
  if (input?.version !== 2 || !Array.isArray(input.scenes) || !integer(input.scenes.length, 1, maxScenes)) invalid();

  let voiceChars = 0;
  const validPoint = point => point && number(point.x, stageBounds.left, stageBounds.right) &&
    number(point.y, stageBounds.top, stageBounds.bottom);
  function readTrack(track, frames, ids, actors) {
    const isCamera = Boolean(actors);
    const labels = isCamera ? cameraLabels : animations;
    if (!Array.isArray(track) || track.length > (isCamera ? frames / minimumClip : 480)) invalid();
    const clips = sorted(track.map(item => {
      const { id, kind, view, start, length } = item ?? {};
      if (!identifier(id) || ids.has(id) || (!Object.hasOwn(labels, kind) && (isCamera || !expressionKeys.has(kind))) ||
          !integer(start, 0, frames - minimumClip) || !integer(length, minimumClip, frames - start)) invalid();
      ids.add(id);
      if (!isCamera) {
        if (!Object.hasOwn(viewLabels, view)) invalid();
        const clip = { id, kind, view, start, length };
        if (item.recipient !== undefined) {
          if (kind !== 'pass-item' || (item.recipient !== '' && !identifier(item.recipient))) invalid();
          clip.recipient = item.recipient;
        }
        if (item.channel !== undefined) {
          if (item.channel !== 'expression' || !expressionKeys.has(kind)) invalid();
          clip.channel = item.channel;
        }
        for (const key of ['from', 'to']) {
          if (item[key] === undefined) continue;
          if (kind === 'dialogue' || clip.channel || !validPoint(item[key])) invalid();
          clip[key] = { x: item[key].x, y: item[key].y };
        }
        if (kind === 'dialogue') {
          if (item.text !== undefined && (typeof item.text !== 'string' || item.text.length > 1000)) invalid();
          clip.text = item.text ?? '';
          if (item.audio !== undefined) {
            voiceChars += item.audio?.length ?? 0;
            if (typeof item.audio !== 'string' || item.audio.length > Math.ceil(maxVoiceBytes / 3) * 4 ||
                !/^[A-Za-z0-9+/]+={0,2}$/.test(item.audio) || voiceChars > maxProjectVoiceChars ||
                typeof item.cues !== 'string' || !/^[_maeoufl]{1,2880}$/.test(item.cues)) invalid();
            clip.audio = item.audio;
            clip.cues = item.cues;
          }
        }
        return clip;
      }
      const { move, follow, target, partner, placement, x, y, zoom } = item;
      if (!Object.hasOwn(cameraMoves, move) || typeof follow !== 'boolean' ||
          (target !== '' && !actors.has(target)) || (partner !== '' && (!actors.has(partner) || target === partner)) ||
          !['auto', 'manual'].includes(placement) || !number(x, 0, 1280) || !number(y, 0, 720) ||
          !number(zoom, 5, 75)) invalid();
      const flight = isFlight(kind) ? readFlight(kind, item.flight) : null;
      if (isFlight(kind) && (!flight || move !== 'cut')) invalid();
      return { id, kind, start, length, move, follow, target, partner, placement, x, y, zoom, ...(flight ? { flight } : {}) };
    }));
    if (isCamera && clips.some((clip, i) => i > 0 && clip.start < clips[i - 1].start + clips[i - 1].length)) invalid();
    return clips;
  }

  const sceneIds = new Set();
  const scenes = input.scenes.map(scene => {
    const { id, name, set, frames } = scene ?? {};
    if (!identifier(id) || sceneIds.has(id) || typeof name !== 'string' || !name.trim() ||
        name.length > 80 || !identifier(set) || (sets && !sets.has(set)) ||
        !integer(frames, fps, maximumFrames) || !Array.isArray(scene.actors) || scene.actors.length > maxActors) invalid();
    sceneIds.add(id);
    const ids = new Set();
    const clipIds = new Set();
    const actors = scene.actors.map(actor => {
      const { id, x, view, y, rider, visualStyle } = actor ?? {};
      const preset = actor?.preset === 'adult-arjan' ? 'adult-gurmeet' : actor?.preset;
      if (!identifier(id) || ids.has(id) || !identifier(preset) || (presets && !presets.has(preset)) ||
          !number(x, 85, 1195) || (y !== undefined && !number(y, stageBounds.top, stageBounds.bottom)) || !Object.hasOwn(viewLabels, view)) invalid();
      if (rider !== undefined && (!identifier(rider) || !preset.startsWith('prop-') || ['prop-taxi', 'prop-black-taxi', 'prop-auto-tempo'].includes(preset))) invalid();
      if (visualStyle !== undefined && (!Object.hasOwn(visualStyleLabels, visualStyle) || /^(prop|animal)-/.test(preset))) invalid();
      ids.add(id);
      return { id, preset, x, ...(visualStyle === undefined ? {} : { visualStyle }), ...(rider === undefined ? {} : { rider }), ...(y === undefined ? {} : { y }), view, clips: readTrack(actor.clips, frames, clipIds) };
    });
    for (const actor of actors) for (const clip of actor.clips) {
      if (clip.recipient && !actors.some(other => other.id === clip.recipient && other !== actor && !/^(prop|animal)-/.test(other.preset))) invalid();
    }
    const mounted = new Set();
    for (const { rider } of actors) {
      if (!rider) continue;
      const character = actors.find(actor => actor.id === rider);
      if (!character || /^(prop|animal)-/.test(character.preset) || mounted.has(rider)) invalid();
      mounted.add(rider);
    }
    const camera = readTrack(scene.camera, frames, clipIds, ids);
    if (scene.cameraHidden !== undefined && (scene.cameraHidden !== true || camera.length)) invalid();
    return { id, name, set, frames, actors, camera, ...(scene.cameraHidden ? { cameraHidden: true } : {}) };
  });
  return { version: 2, scenes };
}

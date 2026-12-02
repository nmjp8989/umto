// Timeline edits and evaluation share an integer frame clock.
export const fps = 24;
export const minimumClip = 6;
export const maximumFrames = 120 * fps;
export const motionLabels = { walk: 'Walk', wave: 'Wave', explain: 'Explain', smile: 'Smile' };
export const cameraLabels = { wide: 'Wide shot', medium: 'Medium shot', 'close-up': 'Close-up' };
export const viewLabels = ['front', 'left', 'right', 'profileLeft', 'profileRight'];

export function sampleProject() {
  return {
    version: 1,
    frames: 240,
    motion: [
      { id: 'walk', kind: 'walk', view: 'right', start: 24, length: 72 },
      { id: 'wave', kind: 'wave', view: 'front', start: 120, length: 86 }
    ],
    camera: [{ id: 'medium', kind: 'medium', start: 120, length: 120 }]
  };
}

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
export function activeClip(track, frame) {
  return track.find(clip => frame >= clip.start && frame < clip.start + clip.length);
}
export function evaluateFrame(project, frame) {
  const motion = activeClip(project.motion, frame);
  const camera = activeClip(project.camera, frame);
  // Accumulate only the time actually spent walking. Gaps and gestures hold position.
  const walked = project.motion.reduce((total, clip) =>
    total + (clip.kind === 'walk' ? clamp(frame - clip.start, 0, clip.length) : 0), 0);
  return {
    motion: motion?.kind ?? 'neutral',
    view: motion?.view ?? 'front',
    seconds: motion ? (frame - motion.start) / fps : 0,
    x: 365 + Math.min(walked * 4.2, 550),
    shot: camera?.kind ?? 'wide'
  };
}

export function fitClip(track, id, mode, value, frames) {
  const clip = track.find(item => item.id === id);
  const before = track.filter(item => item.start < clip.start && item.id !== id);
  const after = track.filter(item => item.start > clip.start && item.id !== id);
  const low = Math.max(0, ...before.map(item => item.start + item.length));
  const high = Math.min(frames, ...after.map(item => item.start));
  const end = clip.start + clip.length;
  if (mode === 'move') return { ...clip, start: clamp(value, low, high - clip.length) };
  if (mode === 'end') return { ...clip, length: clamp(value, minimumClip, high - clip.start) };
  const start = clamp(value, low, end - minimumClip);
  return { ...clip, start, length: end - start };
}

export function openSpace(track, at, frames) {
  const ordered = [...track].sort((a, b) => a.start - b.start);
  let start = at;
  for (const clip of ordered) {
    if (clip.start - start >= minimumClip) return { start, end: clip.start };
    start = Math.max(start, clip.start + clip.length);
  }
  return frames - start >= minimumClip ? { start, end: frames } : null;
}

export function parseProject(text) {
  const input = JSON.parse(text);
  const invalid = () => { throw Error('This is not a valid Umto Timeline project.'); };
  const { version, frames } = input ?? {};
  if (version !== 1 || !Number.isInteger(frames) || frames < fps || frames > maximumFrames) invalid();
  const ids = new Set();
  const read = (key, labels) => {
    if (!Array.isArray(input[key]) || input[key].length > frames / minimumClip) invalid();
    const track = input[key].map(clip => {
      const { id, kind, view, start, length } = clip ?? {};
      if (typeof id !== 'string' || !id || ids.has(id) || !Object.hasOwn(labels, kind) ||
        !Number.isInteger(start) || !Number.isInteger(length) || start < 0 || length < minimumClip ||
        start + length > frames || (key === 'motion' && !viewLabels.includes(view))) invalid();
      ids.add(id);
      return key === 'motion' ? { id, kind, view, start, length } : { id, kind, start, length };
    }).sort((a, b) => a.start - b.start);
    if (track.some((clip, index) => index && clip.start < track[index - 1].start + track[index - 1].length)) invalid();
    return track;
  };
  return { version, frames, motion: read('motion', motionLabels), camera: read('camera', cameraLabels) };
}

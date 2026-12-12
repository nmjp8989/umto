import { maxVoiceBytes, maxProjectVoiceChars } from './dialogue.js';

// Install only matching published recordings. Never replace an edited line or local voice.
export function mergeStoryVoices(project, bundle) {
  const clips = bundle?.version === 1 && bundle.clips && typeof bundle.clips === 'object' ? bundle.clips : {};
  let used = project.scenes.reduce((n, s) => n + s.actors.reduce((m, a) =>
    m + a.clips.reduce((k, c) => k + (c.audio?.length ?? 0), 0), 0), 0);
  let added = 0, ready = 0, total = 0;
  for (const scene of project.scenes) for (const actor of scene.actors) for (const clip of actor.clips) {
    if (clip.kind !== 'dialogue' || !clip.text?.trim()) continue;
    total++;
    if (clip.audio) { ready++; continue; }
    const entry = Object.hasOwn(clips, clip.id) ? clips[clip.id] : undefined;
    if (!entry || entry.scene !== scene.id || entry.actor !== actor.id || (entry.preset === 'adult-arjan' ? 'adult-gurmeet' : entry.preset) !== actor.preset ||
        entry.text !== clip.text || !Number.isInteger(entry.frames) || entry.frames < 1 ||
        entry.frames > clip.length || typeof entry.cues !== 'string' || entry.cues.length !== entry.frames ||
        !/^[_maeoufl]{1,2880}$/.test(entry.cues) || typeof entry.audio !== 'string' ||
        entry.audio.length > Math.ceil(maxVoiceBytes / 3) * 4 ||
        entry.audio.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(entry.audio) ||
        used + entry.audio.length > maxProjectVoiceChars) continue;
    clip.audio = entry.audio;
    clip.cues = entry.cues;
    used += entry.audio.length;
    added++;
    ready++;
  }
  return { added, ready, total };
}

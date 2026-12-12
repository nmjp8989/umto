export const mouths = { '_': 'closed', m: 'MBP', a: 'A', e: 'EE', o: 'O', u: 'U', f: 'FV', l: 'L' };
export const maxVoiceBytes = 900_000;
export const maxProjectVoiceChars = 3_200_000;
const vowels = { a: 'a', e: 'e', i: 'e', o: 'o', u: 'u', y: 'e',
  'ਅ': 'a', 'ਆ': 'a', 'ਾ': 'a', 'ਇ': 'e', 'ਈ': 'e', 'ਿ': 'e', 'ੀ': 'e',
  'ਉ': 'u', 'ਊ': 'u', 'ੁ': 'u', 'ੂ': 'u', 'ਓ': 'o', 'ੋ': 'o',
  'ਏ': 'e', 'ੈ': 'a', 'ੇ': 'e', 'ਐ': 'a', 'ਔ': 'o', 'ੌ': 'o' };

export function textCues(text) {
  return [...text.toLowerCase()].filter(char => /[\p{L}\p{M}\s,.!?]/u.test(char)).map(char => {
    if (/\s|[,.!?]/u.test(char)) return '_';
    if ('bmpਬਮਪ'.includes(char)) return 'm';
    if ('fvਫਵ'.includes(char)) return 'f';
    if ('lਲ'.includes(char)) return 'l';
    return vowels[char] ?? 'e';
  }).join('');
}

// Estimate mouth openness and shape from the recorded signal at timeline frame intervals.
export function voiceCues(buffer, fps) {
  const size = Math.ceil(buffer.duration * fps);
  const pcm = buffer.getChannelData(0);
  const energy = [];
  const crossing = [];
  for (let frame = 0; frame < size; frame++) {
    const start = Math.floor(frame * buffer.sampleRate / fps);
    const end = Math.min(pcm.length, Math.floor((frame + 1) * buffer.sampleRate / fps));
    let sum = 0, changes = 0;
    for (let i = start; i < end; i++) {
      sum += pcm[i] * pcm[i];
      if (i > start && (pcm[i] > 0) !== (pcm[i - 1] > 0)) changes++;
    }
    energy.push(Math.sqrt(sum / Math.max(1, end - start)));
    crossing.push(changes / Math.max(1, end - start));
  }
  const peak = Math.max(.01, ...energy);
  return energy.map((level, i) => level < peak * .055 ? '_' : level > peak * .46 ? 'a' :
    crossing[i] > .10 ? 'e' : crossing[i] < .027 ? 'o' : 'u').join('');
}

export function lipPose(line, relativeFrame) {
  const cues = line.audio ? line.cues : textCues(line.text ?? '');
  if (!cues) return { mouth: 'closed', mouthFrom: 'closed', mouthMix: 1 };
  const at = line.audio ? relativeFrame : Math.floor(relativeFrame * cues.length / line.length);
  const mouth = mouths[cues[at]] ?? 'closed';
  // Blend the first frame of a vowel from its predecessor. Keep silence
  // and bilabial closures exact, including when scrubbing backwards.
  const previous = line.audio ? at - 1 : Math.floor((relativeFrame - 1) * cues.length / line.length);
  const mouthFrom = mouths[cues[previous]] ?? 'closed';
  const blend = mouth !== 'closed' && mouth !== 'MBP' && mouthFrom !== mouth;
  return { mouth, mouthFrom: blend ? mouthFrom : mouth, mouthMix: blend ? .67 : 1 };
}

export function dialogueAudio(fps) {
  let context;
  const buffers = new Map();
  const sources = new Map();
  const ctx = () => context ??= new AudioContext();
  function decode(voice) {
    if (buffers.has(voice)) return buffers.get(voice);
    const bytes = Uint8Array.from(atob(voice), char => char.charCodeAt(0));
    const promise = ctx().decodeAudioData(bytes.buffer);
    if (buffers.size >= 12) buffers.delete(buffers.keys().next().value);
    buffers.set(voice, promise);
    return promise;
  }
  function stop(id) {
    const entry = sources.get(id);
    sources.delete(id);
    if (entry?.source) entry.source.stop();
  }
  return {
    decode,
    resume() { return ctx().resume(); },
    clear() { for (const id of sources.keys()) stop(id); },
    sync(samples, scene, getFrame) {
      for (const id of sources.keys()) {
        const next = samples.find(sample => sample.id === id)?.line;
        const current = sources.get(id);
        if (!next?.audio || current.line !== next.id || current.scene !== scene) stop(id);
      }
      for (const { id, line } of samples) {
        if (!line?.audio || sources.has(id)) continue;
        const entry = { line: line.id, scene };
        sources.set(id, entry);
        decode(line.audio).then(buffer => {
          if (sources.get(id) !== entry) return;
          const offset = (getFrame() - line.start) / fps;
          const remaining = Math.min(buffer.duration, line.length / fps) - offset;
          if (offset < 0 || remaining <= 0) return;
          const source = ctx().createBufferSource();
          source.buffer = buffer;
          source.connect(ctx().destination);
          source.start(0, offset, remaining);
          entry.source = source;
        }).catch(() => { /* The editor validates audio when attached. */ });
      }
    }
  };
}

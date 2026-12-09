(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const book = $('book');
  const movie = $('movie');
  const readingLine = $('reading');
  const listenButton = $('listen-story');
  const audioVersion = 'b5250bdf';
  const audioURL = url => { const u = new URL(url, location.href); u.searchParams.set('v', audioVersion); return u.href; };
  const params = new URLSearchParams(location.search);
  const reviewing = params.get('review') === '1';
  // Explicit compilation mode preserves normal tap-to-listen playback.
  const compiling = params.get('compilation') === '1';
  let compilationStart = 0, compilationError = '';

  const { makeReading, readingAt } = window.LP004Reading;
  const stageModule = window.LittlePanthStage || window.LP005Stage;
  const Stage = stageModule.Stage || stageModule.CrowStage;
  const { eventsFor } = stageModule;
  const sound = new window.LP005Sound();
  // Gentle buzzing, synchronized to the visible bees; no startling audio.
  if (sound.context) {
    const rate=sound.context.sampleRate, duration=1.6;
    const buzz=sound.context.createBuffer(1,Math.ceil(rate*duration),rate), a=buzz.getChannelData(0);
    for(let i=0;i<a.length;i++){const t=i/rate, env=Math.min(1,t*8,(duration-t)*7);a[i]=.075*env*(Math.sin(2*Math.PI*(170*t+2*Math.sin(t*4)))+.32*Math.sin(2*Math.PI*340*t));}
    sound.effects.buzz=buzz;
  }
  let scenes = [];
  let stage;
  let review;
  let selected = 0;
  let position = 0;
  let playing = false;
  let activated = false;
  let startedAt = 0;
  let lineInFrame = null;
  let phraseKey = '';
  let wordInFrame = -1;
  let wordNodes = [];
  let frameRequest = 0;
  let playRequest = 0;
  let voicesReady = false;
  let resumeAfterVisibility = false;
  // Keep an earlier cached 404 from a freshly published story from suppressing recorded voices.
  sound.decode = async url => { const r = await fetch(audioURL(url), { cache: 'no-cache' }); return r.ok ? sound.context.decodeAudioData(await r.arrayBuffer()) : null; };

  async function read(url, type = 'json') {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw Error('Could not load ' + url);
    return type === 'text' ? response.text() : response.json();
  }

  function compile(data, voiceManifest, timings) {
    let episodeStart = 0;
    return data.scenes.map((entry, sceneIndex) => {
      let start = sceneIndex === 0 ? 320 : 170;
      const lines = entry.lines.map(id => {
        const line = data.lines[id];
        const voice = voiceManifest[id];
        const timing = timings[id];
        const buffer = sound.clips.get(id);
        const aligned = Boolean(buffer && timing?.dialogueHash === voice?.hash &&
          timing.words.length === line.pa.trim().split(/\s+/u).length);
        const duration = buffer ? Math.round(buffer.duration * 1000) : Math.max(1550, line.pa.trim().split(/\s+/u).length * 455);
        const reading = makeReading(line.pa, duration, aligned ? timing.words : null);
        const record = { id, ...line, reading, duration, start, end: start + duration, aligned };
        start = record.end + 185;
        return record;
      });
      const duration = start + (sceneIndex === data.scenes.length - 1 ? 1480 : 450);
      const scene = { ...entry, lines, duration, episodeStart };
      scene.events = eventsFor(scene);
      episodeStart += duration;
      return scene;
    });
  }

  function renderWords(line, offset) {
    const { phrase, word } = readingAt(line.reading, offset);
    const { first, end } = line.reading.phrases[phrase];
    const key = line.id + ':' + phrase;
    if (key !== phraseKey) {
      const elements = document.createDocumentFragment();
      wordNodes = [];
      for (let i = first; i < end; i++) {
        const tag = document.createElement('span');
        tag.className = 'word';
        tag.textContent = line.reading.words[i];
        if (i > first) elements.append(' ');
        elements.append(tag);
        wordNodes.push(tag);
      }
      readingLine.replaceChildren(elements);
      phraseKey = key;
      wordInFrame = -1;
    }
    if (wordInFrame !== word) {
      wordNodes[wordInFrame - first]?.removeAttribute('aria-current');
      wordNodes[word - first]?.setAttribute('aria-current', 'true');
      wordInFrame = word;
    }
    return word;
  }

  function draw(ms) {
    const scene = scenes[selected];
    position = Math.max(0, Math.min(ms, scene.duration));
    lineInFrame = scene.lines.findLast(line => line.start <= position) || scene.lines[0];
    const word = renderWords(lineInFrame, position - lineInFrame.start);
    stage.draw(position, lineInFrame, word);
    review?.update(selected, position, lineInFrame, playing);
  }

  function stop() {
    playRequest++;
    playing = false;
    sound.stop();
    cancelAnimationFrame(frameRequest);
  }

  function select(index) {
    selected = index;
    const scene = scenes[index];
    book.dataset.layout = scene.layout || 'spread';
    book.dataset.caption = scene.caption || 'bottom';
    book.dataset.scene = scene.id;
    stage.select(scene);
    draw(0);
  }

  function loop(now) {
    if (!playing) return;
    const scene = scenes[selected];
    const at = sound.elapsed() ?? (now - startedAt);
    if (at < scene.duration) {
      draw(at);
      frameRequest = requestAnimationFrame(loop);
      return;
    }
    if (!reviewing && selected + 1 < scenes.length) {
      select(selected + 1);
      play();
      return;
    }
    stop();
    draw(scene.duration);
  }

  function play() {
    playing = true;
    if (position >= scenes[selected].duration) draw(0);
    startedAt = performance.now() - position;
    if (activated) {
      const ok = sound.playScene(scenes[selected], position);
      if (!ok) { playing = false; activated = false; listenButton.hidden = false; listenButton.textContent = '▶ Resume with sound'; movie.dataset.audioPlayback = 'blocked'; return; }
    }
    cancelAnimationFrame(frameRequest);
    draw(position);
    frameRequest = requestAnimationFrame(loop);
  }

  async function playWithSound(restart = false) {
    if (!scenes.length) return;
    const request = ++playRequest;
    if (restart) select(reviewing ? selected : 0);
    if (!sound.context) { listenButton.hidden = false; listenButton.textContent = 'Audio unavailable — try MP3 below'; return; }
    if (!voicesReady && !reviewing) { listenButton.hidden = false; listenButton.textContent = '↻ Reload Punjabi audio (' + sound.clips.size + '/12)'; return; }
    let unlocked = false;
    try { unlocked = await sound.unlock(); } catch {}
    if (request !== playRequest) return;
    if (!unlocked) {
      listenButton.hidden = false;
      listenButton.textContent = '▶ Try enabling sound again';
      movie.dataset.audioPlayback = 'blocked';
      return;
    }
    $('loading').hidden = true;
    activated = unlocked;
    listenButton.hidden = true;
    movie.dataset.audioPlayback = 'running';
    play();
  }

  async function revisionFor(data, manifest, timings) {
    const edition = document.querySelector('meta[name="mission-revision"]').content;
    if (!window.crypto?.subtle) return edition;
    const input = new TextEncoder().encode(JSON.stringify([edition, data, manifest, timings, sound.generatedScore]));
    const digest = await window.crypto.subtle.digest('SHA-256', input);
    return edition + '-' + [...new Uint8Array(digest).slice(0, 6)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async function start() {
    const [data, drawing, manifest, timings] = await Promise.all([
      read('dialogue.json'),
      read('art/stage.svg?v=bear-bees-library-2', 'text'),
      read(audioURL('audio/generation-manifest.json')).catch(() => ({})),
      read(audioURL('audio/word-timings.json')).catch(() => ({})),
      document.fonts.load('700 48px "Little Panth Gurmukhi"', book.getAttribute('aria-label')).catch(() => {}),
      stageModule.prepare?.()
    ]);
    const svg = new DOMParser().parseFromString(drawing, 'image/svg+xml').documentElement;
    if (svg.querySelector('[data-animal-src]')) {
      const { hydrateAnimals } = await import(new URL('../../animals/loader.js', location.href));
      await hydrateAnimals(svg);
    }
    if (svg.localName !== 'svg') throw Error('The illustration is invalid');
    const stageElement = document.importNode(svg, true);
    movie.prepend(stageElement);
    stage = new Stage(stageElement);

    const voiceIds = Object.keys(data.lines).filter(id => manifest[id]?.text === data.lines[id].pa && /^gemini-/i.test(manifest[id]?.model || ''));
    const originalScore = data.score === 'original' || data.score === 'orchard';
    await sound.load(voiceIds, originalScore ? null : undefined, data.score);
    scenes = compile(data, manifest, timings);
    voicesReady = voiceIds.length === Object.keys(data.lines).length && sound.clips.size === voiceIds.length && scenes.every(s => s.lines.every(l => l.aligned));
    movie.dataset.voiceStatus = voicesReady ? 'ready' : 'incomplete';
    if (reviewing) {
      const revision = await revisionFor(data, manifest, timings);
      review = window.createLP005Review(data, scenes, revision, {
        count: sound.clips.size,
        total: Object.keys(data.lines).length,
        aligned: scenes.flatMap(scene => scene.lines).filter(line => line.aligned).length,
        generatedScore: sound.generatedScore
      }, {
        select(index) { stop(); select(index); },
        seek(ms) { stop(); draw(ms); },
        toggle() {
          if (playing) { stop(); draw(position); }
          else playWithSound();
        },
        restart() { stop(); playWithSound(true); }
      });
    }
    $('loading').hidden = true;
    const initial = reviewing ? scenes.findIndex(scene => scene.id === params.get('scene')) : 0;
    select(Math.max(0, initial));
    if (!reviewing && !compiling) {
      // Never start the story silently. Wait for a real click/tap, then start
      // the narration, score, effects and timeline together from scene one.
      listenButton.hidden = false;
      listenButton.textContent = voicesReady ? '▶ ਪੰਜਾਬੀ ਵਿੱਚ ਸੁਣੋ · Play story with sound' : '↻ Reload Punjabi audio (' + sound.clips.size + '/12)';
      movie.dataset.audioPlayback = voicesReady ? 'awaiting-tap' : 'missing-audio';
      const diagnostics = $('audio-diagnostics');
      diagnostics.hidden = voicesReady;
      diagnostics.querySelector('summary').textContent = 'Audio loaded: ' + sound.clips.size + '/12 clips · Test recording';
    }
    if (compiling) {
      const ids = scenes.flatMap(s => s.lines.map(l => l.id));
      const missing = ids.filter(id => !sound.clips.has(id));
      if (!voicesReady && !missing.length) compilationError = 'Gemini narration or Gurmukhi alignment is incomplete';
      if (missing.length) compilationError = 'Missing recorded narration: ' + missing.join(', ');
      window.lpCompilation = {
        ready: () => !compilationError && scenes.length > 0,
        async start() {
          if (!this.ready() || compilationStart) throw Error(compilationError || 'Story not ready');
          if (!await sound.unlock()) throw Error('Punjabi audio could not be unlocked');
          stop(); select(0); activated = true;
          compilationStart = Date.now(); play();
          return compilationStart;
        },
        status() {
          const total = scenes.reduce((sum,s)=>sum+s.duration,0);
          const elapsed = (scenes[selected]?.episodeStart || 0) + position;
          return { started: compilationStart, finished: compilationStart && !playing && selected === scenes.length-1 && position >= scenes[selected].duration ? Date.now() : 0, error: compilationError, elapsed, total };
        }
      };
    }
    if (params.get('test') === '1') {
      const mission = String(data.mission || 5).padStart(3, '0');
      window['lp' + mission + 'Test'] = {
        seek(index, ms) { stop(); select(index); draw(ms); },
        play: () => playWithSound(),
        pause() { stop(); draw(position); },
        get stage() { return stage; },
        state: () => ({
          scene: selected, position, playing, audioActive: sound.elapsed() !== null,
          words: lineInFrame?.reading.words, line: lineInFrame?.id,
          word: wordInFrame, clips: sound.clips.size, voicesReady, generatedScore: sound.generatedScore,
          audioContextState: sound.context?.state, audioSources: sound.sources.length, audioPlayback: movie.dataset.audioPlayback,
          effects: Object.keys(sound.effects || {}),
          scenes: scenes.map(scene => ({
            id: scene.id, duration: scene.duration, events: scene.events,
            lines: scene.lines.map(({ id, speaker, start, end, reading, aligned }) => ({ id, speaker, start, end, reading, aligned }))
          }))
        })
      };
    }
  }

  function hear() {
    if (reviewing || !scenes.length || (activated && playing)) return;
    playWithSound(true);
  }

  listenButton.addEventListener('click', event => {
    event.stopPropagation();
    if (!voicesReady) { const u = new URL(location.href); u.searchParams.set('reload', String(Date.now())); location.replace(u.href); return; }
    hear();
  });
  movie.addEventListener('click', hear);
  movie.addEventListener('keydown', event => {
    if (event.target === listenButton) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      hear();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) {
      resumeAfterVisibility = true;
      stop();
      draw(position);
    } else if (!document.hidden && resumeAfterVisibility && !reviewing && scenes.length && position < scenes[selected].duration) {
      resumeAfterVisibility = false;
      play();
    }
  });
  window.addEventListener('pagehide', stop);
  start().catch(error => {
    $('loading').textContent = 'ਕਹਾਣੀ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।';
    if (compiling) compilationError = error.message;
    console.error(error.message);
  });
})();

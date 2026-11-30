# Umto Environmental Animation

A separate Studio tab at the root Umto Studio page: ?studio=environment.

## Effects

- Rain: seeded slanted rain streaks and small ground splashes.
- Snow: three seeded depth layers (219 flakes at maximum), individual flake drift, six-point foreground crystals, wind coupling, and intensity-based snow cover on banks and tree. Transparent overlay exports snowfall only. Gentle snowfall and snowstorm presets are included; older v1 JSON settings remain compatible.
- Wind: flowing gust marks, tree-crown sway and rooted grass/reed motion.
- Flowing water: curved downstream/upstream current lanes, animated depth ribbons and reflections, perspective-scaled ripples, foam trails, rotating bank eddies and rainfall impact rings. The river gradient and clip use separate IDs. Leftward flows downstream toward the foreground.
- Falling leaves: seeded drift, flutter, rotation and edge fading.
- Clouds: layered drifting cloud silhouettes with storm-responsive shading.
- Lightning: deterministic irregular cloud-to-ground leaders, tapered forks, fine secondary branches, layered blue-white glow, localized cloud illumination and a smooth afterglow. Each 12-second source-time strike has a different shape. A dedicated Preview lightning strike control seeks to the next strike (or its still frame when paused). No rapid or full-screen flashes. The illustrated storm cloud bank is landscape-only.

Each effect can be enabled separately or combined. Individual intensity, speed
and direction controls, presets, playback controls, landscape or transparent
overlay, and JSON settings import/export are included. Reduced-motion users
start paused. The SVG export is a still frame, not an animated SVG. Environmental sounds are locally synthesized; see the sound mixer below. Transparent mode removes the illustrative landscape; an enabled
water layer retains the river's own fill and region.

## Reusable runtime API

Load environment/engine.js before creating the scene. It has no external
dependencies. The design coordinate space is 1280 x 800.

    const svg = document.querySelector('svg');
    const config = UmtoEnvironment.defaults();
    config.backdrop = 'transparent';
    config.effects.rain.enabled = true;
    config.effects.rain.intensity = 0.6;
    const layer = UmtoEnvironment.create(svg, config);
    layer.paint(0, config);
    layer.paint(1.25, config); // seconds, deterministic for the same config
    // layer.root is the editable SVG group; position it as needed.
    // layer.destroy() removes this environment instance.

Use UmtoEnvironment.preset('storm') or load the exported JSON, then call
UmtoEnvironment.normalize(config) to validate the settings. A scene renderer
can advance time directly per video frame; there is no internal timer inside
the engine. The Studio owns the preview animation loop. Effects are not yet
automatically applied to existing Scenes or Little Panth missions; integrate
by mounting the engine group in the desired SVG layer of a scene.

## Environmental sound mixer

The browser begins silent. Click Enable sound to unlock Web Audio; the
animation transport, tab switching and page visibility control the audio.
Rain, river, wind, leaf rustle and quiet winter air are stereo ambient loops.
Thunder uses two actual CC0 field recordings (close blast and distant rumble),
with four playback variants and a deterministic 0.44–1.06 second scene-time
delay after each lightning strike. The recorded transient and decay are
trimmed/normalized for playback and WAV export. A rebuilt 11-second, multi-shock
synthesis is used only if recording download or decoding is unavailable.
Clouds have no inherent sound. Each sound follows the corresponding enabled
visual layer and its intensity. The mixer has master volume, per-layer
mute/volume, and stores preferences; sound playback itself is opt-in. JSON
settings include the mixer configuration. WAV export renders 10, 30 or
60 seconds from scene time zero (1×), regardless of current playback speed
or whether browser audio is enabled. It is separate audio, not a video.

Load environment/audio.js for reusable runtime audio or offline mixing.

    const audio = UmtoEnvironmentAudio.create();
    const mix = UmtoEnvironmentAudio.defaults();
    await audio.unlock(); // call directly in a user gesture
    audio.update(config, mix, sceneSeconds, true, 1);
    audio.pause();
    const wav = UmtoEnvironmentAudio.renderWav(config, mix, {duration:30,start:0});
    // wav is a stereo 24 kHz, 16-bit PCM WAV ArrayBuffer
    audio.destroy();

Continuous ambience remains locally synthesized. The thunder recordings are
loaded on demand from pinned public GitHub asset URLs (no API credits or key);
therefore recorded thunder requires network access on first load. The GitHub
connector could not transfer binary OGG assets to this repository. Local fallback
works without network access. Call await UmtoEnvironmentAudio.prepareThunder()
before using renderWav directly if recordings are desired. The Studio does this
automatically for playback and export. Existing
Scenes and Little Panth missions do not automatically use these sounds yet.


## Thunder recording credits (CC0 1.0)

- Close thunder: "sfx_thunder blast.wav" by bajko, field recording in Nessebar,
  Bulgaria: https://freesound.org/people/bajko/sounds/399656/
- Distant thunder: "Thunder.ogg" by lennyboy, field recording:
  https://freesound.org/people/lennyboy/sounds/244053/

Both primary sources specify Creative Commons Zero, including commercial use.
The prepared Ogg Vorbis copies come from StarKnightt/island at immutable commit
a8dfe84cf3d8a174d452446d50b07276496750fd, as documented in its CREDITS.md.
Recordings are fetched with credentials omitted and no referrer. The local
synthesis remains an offline fallback; other ambience and animation are unchanged.

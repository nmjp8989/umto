# Umto Environmental Animation

A separate Studio tab at the root Umto Studio page: ?studio=environment.

## Effects

- Rain: seeded slanted rain streaks and small ground splashes.
- Wind: flowing gust marks, tree-crown sway and rooted grass/reed motion.
- Flowing water: perspective-scaled highlights and ripples clipped to a river.
- Falling leaves: seeded drift, flutter, rotation and edge fading.
- Clouds: layered drifting cloud silhouettes with storm-responsive shading.
- Lightning: infrequent, local bolt and soft fade, without rapid full-screen flashes.

Each effect can be enabled separately or combined. Individual intensity, speed
and direction controls, presets, playback controls, landscape or transparent
overlay, and JSON settings import/export are included. Reduced-motion users
start paused. The SVG export is a still frame, not an animated SVG. Audio is not
included. Transparent mode removes the illustrative landscape; an enabled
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

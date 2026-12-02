/* Loaded within Timeline Studio's same-origin character frame. */
(() => {
  const native = window.UmtoStudioRig;
  const gestures = {
    blink: 'Blink', victory: 'Victory sign', thumbsUp: 'Thumbs up', stop: 'Stop gesture',
    fistPump: 'Fist pump', welcome: 'Welcome', okay: 'OK sign', pinch: 'Pinching', countOne: 'Count one'
  };
  const actions = new Map([
    ...Object.entries({ ...sceneActions, ...gestures }),
    ...headshotAnimations.map(([key, label]) => [key, label])
  ]);
  window.UmtoTimelineRig = {
    ...native,
    animations: () => [...actions].map(([key, label]) => ({ key, label, seconds: animationDuration(key) })),
    create(preset, view, index, action = 'neutral') {
      if (!isFloorPosture(action)) return native.create(preset, view, index);
      const actor = newSceneActor(preset, index);
      actor.view = view;
      actor.action = action;
      actor.appearance.pose = 'relaxed';
      return { actor, node: createSceneActor(actor, index) };
    },
    dance: poseDanceSteps,
    floor: isFloorPosture
  };
})();

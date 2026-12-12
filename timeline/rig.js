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
  function fitRider(character, bike) {
    const { svg, layers, prefix } = character.node;
    const torso = layers.torso;
    const bikeSvg = bike.node.svg;
    const at = (x, y, from, to) => new DOMPoint(x, y)
      .matrixTransform(from.getScreenCTM()).matrixTransform(to.getScreenCTM().inverse());
    const front = character.actor.view === 'front';
    const direction = character.actor.view === 'profileLeft' ? -1 : 1;
    const body = torso.querySelector('[data-body-shape]');
    torso.querySelector('[data-body-rig] > ellipse')?.remove();
    svg.setAttribute('x', 0);
    svg.setAttribute('y', 0);
    const hip = at(627, 1495, body, bikeSvg);
    const [seatX, seatY] = bike.seat;
    svg.setAttribute('x', seatX - hip.x);
    svg.setAttribute('y', seatY - hip.y);
    if (!front) bike.actorSlot.setAttribute('transform', `rotate(${direction * 9} ${seatX} ${seatY})`);

    const local = (point, part) => at(...point, bikeSvg, part);
    const turn = cameraDirections[artworkView()] || 0;
    const legs = bodyBottomProfile(artworkView());
    for (const arm of body.querySelectorAll('[data-rig-arm]')) {
      const side = Number(arm.dataset.rigArm);
      const i = front ? Number(side === 1) : Number(side === turn);
      const target = local(bike.grips[i], arm);
      const upper = BODY_RIG.upperArm - 48;
      const fore = BODY_RIG.forearm + 35;
      const distance = Math.hypot(target.x, target.y - 48);
      const length = Math.min(upper + fore - 12, Math.max(Math.abs(fore - upper) + 8, distance));
      const reach = Math.atan2(-target.x, target.y - 48);
      const bend = (front ? -1 : side) * Math.acos((length ** 2 - upper ** 2 - fore ** 2) / (2 * upper * fore));
      const shoulder = reach - Math.atan2(fore * Math.sin(bend), upper + fore * Math.cos(bend));
      const degrees = 180 / Math.PI;
      poseRigArm(arm, [shoulder * degrees, bend * degrees, 0], { pose: 'fist', view: 'edge' }, turn);
      if (distance > length) {
        const shoulderGroup = arm.querySelector('[data-rig-shoulder]');
        const axis = Math.atan2(target.y - 48, target.x) * degrees;
        const fit = `translate(0 48) rotate(${axis}) scale(${distance / length} 1) rotate(${-axis}) translate(0 -48)`;
        shoulderGroup.setAttribute('transform', fit + ' ' + shoulderGroup.getAttribute('transform'));
      }
      remapSceneRefs(arm, prefix);
    }
    for (const leg of body.querySelectorAll('[data-rig-leg]')) {
      const side = Number(leg.dataset.rigLeg);
      const i = front ? Number(side === 1) : Number(side === turn);
      const foot = local(bike.feet[i], leg);
      const ankle = { x: foot.x, y: foot.y - 88 };
      const knee = local(bike.knees[i], leg);
      const hip = { x: legs.hip * .48, y: 24 };
      const surface = (end, endWidth, bend) => {
        const normal = (a, b, width) => {
          const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          return { x: (b.y - a.y) / length * width, y: (a.x - b.x) / length * width };
        };
        const edge = (point, offset, sign) => `${point.x + sign * offset.x} ${point.y + sign * offset.y}`;
        const upper = normal(hip, bend ?? end, legs.hip * .48);
        const lower = normal(bend ?? hip, end, endWidth);
        if (!bend) return `M${edge(hip, upper, 1)} L${edge(end, lower, 1)} Q${end.x} ${end.y + 10} ${edge(end, lower, -1)} L${edge(hip, upper, -1)}Z`;
        const thigh = normal(hip, bend, legs.knee);
        const calf = normal(bend, end, legs.knee);
        const mid = { x: (thigh.x + calf.x) / 2, y: (thigh.y + calf.y) / 2 };
        return `M${edge(hip, upper, 1)} Q${edge(bend, thigh, 1)} ${edge(bend, mid, 1)} Q${edge(bend, calf, 1)} ${edge(end, lower, 1)} L${edge(end, lower, -1)} Q${edge(bend, calf, -1)} ${edge(bend, mid, -1)} Q${edge(bend, thigh, -1)} ${edge(hip, upper, -1)}Z`;
      };
      leg.querySelector('[data-leg-surface]').setAttribute('d', surface(ankle, legs.cuff, knee));
      const shorts = leg.querySelector('[data-shorts]');
      if (shorts) {
        const hem = { x: hip.x + (knee.x - hip.x) * .82, y: hip.y + (knee.y - hip.y) * .82 };
        shorts.setAttribute('d', surface(hem, legs.knee + 10));
      }
      leg.querySelector('[data-moving-leg-details]')?.setAttribute('display', 'none');
      leg.querySelector('[data-rig-knee]').setAttribute('transform', `translate(${knee.x} ${knee.y})`);
      const joint = leg.querySelector('[data-rig-ankle]');
      const flip = joint.getAttribute('transform').includes('scale(-1') ? -1 : 1;
      joint.setAttribute('transform', `translate(${ankle.x - knee.x} ${ankle.y - knee.y}) scale(${flip} 1)`);
    }
  }
  window.UmtoTimelineRig = {
    fitRider, interaction: UmtoInteraction, items: window.UMTO_PROPS, speech: UmtoMotion.speechPose,
    ...native,
    animations: () => [...actions].map(([key, label]) => ({ key, label, seconds: animationDuration(key) })),
    create(preset, view, index, action = 'neutral', visualStyle = 'premium') {
      if (!scenePreset(preset)) throw Error('Unknown Studio character ' + preset);
      const actor = newSceneActor(preset, index);
      actor.view = view;
      actor.action = isFloorPosture(action) ? action : 'talk';
      actor.appearance.visualStyle = normalizeVisualStyle(visualStyle);
      actor.appearance.pose = 'relaxed';
      return { actor, node: createSceneActor(actor, index) };
    },
    dance: poseDanceSteps,
    floor: isFloorPosture
  };
})();

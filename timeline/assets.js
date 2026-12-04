const ns = 'http://www.w3.org/2000/svg';
const node = (tag, attributes = {}) => {
  const element = document.createElementNS(ns, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
};
const left = view => view === 'left' || view === 'profileLeft';

export const props = new Map([
  ['prop-kawasaki', { name: 'Kawasaki Z900RS SE', file: 'kawasaki', fit: [1.12, 41, 83, 203, 161, 178, 112, 270, 82, 158, 188] }],
  ['prop-bajaj-scooter', { name: 'Bajaj Chetak', file: 'bajaj-scooter', fit: [1.35, 28.5, 96, 213, 155, 189, 138, 281, 88, 152, 195] }],
  ['prop-hero-honda', { name: 'Hero Honda Splendor Pro Classic', file: 'hero-honda', fit: [1.18, 38, 87, 206, 158, 179, 129, 270, 88, 152, 186] }],
  ['prop-taxi', { name: 'Taxi', file: 'taxi', sideOnly: true, rideable: false }],
  ['prop-black-taxi', { name: 'Black Taxi', file: 'black-taxi', sideOnly: true, rideable: false }],
  ['prop-auto-tempo', { name: 'Auto Tempo', file: 'auto-tempo', sideOnly: true, rideable: false,
    bounds: [164, 154, 444, 280], ground: 432, wheelCenters: [244, 544], wheelY: 396, wheelRadius: 35, rimMarkRadius: 14 }]
]);
export const animalAction = mode => 'animal-motion-' + mode;

export function animalCatalogue(player) {
  return new Map((player?.catalogue ?? []).filter(entry => entry.category !== 'nature').map(entry => [
    'animal-' + entry.id.replaceAll('/', '--'), entry
  ]));
}

function place(instance, width, height, groundOffset) {
  const { svg } = instance.node;
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.setAttribute('viewBox', [0, 0, width, height].join(' '));
  if (instance.preview) return;
  instance.origin = width / 2;
  instance.groundOffset = groundOffset;
  instance.paintPosition();
}

const propArt = new Map();

export function motorcycle(entry, view, preview, fail) {
  const front = view === 'front';
  const mirrored = left(view);
  const scooter = entry.file === 'bajaj-scooter';
  const [width, height] = front ? (scooter ? [156, 214] : [152, 206]) : (scooter ? [268, 218] : [292, 206]);
  const scale = .85;
  const ground = scooter ? 201 : 193;
  const [artScale, radius, seatX, seatY, gripX, gripY, footX, footY, frontGripA, frontGripB, frontGripY] = entry.fit;
  const svg = node('svg', { overflow: 'visible' });
  const art = node('g');
  if (mirrored) art.setAttribute('transform', 'translate(' + (width * scale) + ' 0) scale(-1 1)');
  svg.append(art);
  const source = new URL('./props/' + entry.file + (front ? '-front.svg' : '-side.svg') + '?v=2', import.meta.url).href;
  const image = node('image', { width: width * scale, height: height * scale, href: source });
  art.append(image);
  const actorSlot = node('g');
  svg.append(actorSlot);
  let spokes = [];
  let tread;
  let lastDistance = 0;
  const project = (x, y) => {
    const minX = front ? (scooter ? 42 : 44) : (scooter ? -12 : -24);
    const px = (120 + (x - 120) * artScale - minX) * scale;
    return [mirrored ? width * scale - px : px, (315 + (y - 315) * artScale - (scooter ? 114 : 122)) * scale];
  };
  const seat = project(front ? 120 : seatX, seatY);
  const grips = front ? [project(frontGripA, frontGripY), project(frontGripB, frontGripY)] :
    [project(gripX, gripY), project(gripX + 2, gripY - 4)];
  const feet = front ? [project(84, footY), project(156, footY)] :
    [project(footX, footY), project(footX + 3, footY - 5)];
  const knees = front ? [project(79, seatY + 29), project(161, seatY + 29)] :
    [project(seatX + (scooter ? 37 : 38), seatY + (scooter ? 28 : 24)),
      project(seatX + 40, seatY + 20)];
  const instance = {
    node: { svg }, origin: 0, groundOffset: 0, preview, actorSlot,
    seat, grips, feet, knees, paintPosition() {},
    paint(sample) {
      lastDistance = sample.distance ?? (sample.motion === 'prop-move' ? sample.seconds * 100 : 0);
      const angle = lastDistance * (mirrored ? -1 : 1) / (radius * artScale * scale) * 180 / Math.PI;
      for (const wheel of spokes) wheel.setAttribute('transform', 'rotate(' + (angle % 360) + ')');
      tread?.setAttribute('stroke-dashoffset', -lastDistance / (artScale * scale) % 7);
    }
  };
  place(instance, width * scale, height * scale, ground * scale);
  if (!propArt.has(source)) propArt.set(source, fetch(source).then(response => {
    if (!response.ok) throw Error('Motorcycle artwork unavailable');
    return response.text();
  }).then(text => {
    const sourceSvg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    if (sourceSvg.localName !== 'svg') throw Error('Invalid motorcycle artwork');
    return sourceSvg;
  }).catch(error => {
    propArt.delete(source);
    throw error;
  }));
  propArt.get(source).then(sourceSvg => {
    const [minX, minY] = sourceSvg.getAttribute('viewBox').split(/\s+/).map(Number);
    const drawing = node('g', { transform: `scale(${scale}) translate(${-minX} ${-minY})`, 'aria-hidden': 'true' });
    drawing.append(...Array.from(sourceSvg.children, child => document.importNode(child, true)));
    art.replaceChildren(drawing);
    spokes = [...drawing.querySelectorAll('[data-wheel-spokes]')];
    tread = drawing.querySelector('[data-wheel-tread]');
    instance.paint({ distance: lastDistance });
    svg.dataset.wheelsReady = 'true';
  }).catch(fail);
  return instance;
}

// Side-view enclosed vehicles, with individual artwork bounds and wheel geometry.
export function sideVehicle(entry, view, preview, fail) {
  const mirrored = left(view);
  const scale = .85;
  const [minX, minY, width, height] = entry.bounds ?? [110, 158, 575, 274];
  const ground = (entry.ground ?? 430) - minY;
  const wheelCenters = entry.wheelCenters ?? [236, 556];
  const wheelY = entry.wheelY ?? 386;
  const wheelRadius = entry.wheelRadius ?? 43;
  const rimMarkRadius = entry.rimMarkRadius ?? 18;
  const svg = node('svg', { overflow: 'visible' });
  const art = node('g');
  if (mirrored) art.setAttribute('transform', 'translate(' + (width * scale) + ' 0) scale(-1 1)');
  svg.append(art);
  const source = new URL('./props/' + entry.file + '-side.svg?v=1', import.meta.url).href;
  const wheels = new Map();
  let lastDistance = 0;
  const instance = {
    node: { svg }, origin: 0, groundOffset: 0, preview, paintPosition() {},
    paint(sample) {
      lastDistance = sample.distance ?? (sample.motion === 'prop-move' ? sample.seconds * 100 : 0);
      const angle = lastDistance * (mirrored ? -1 : 1) / (wheelRadius * scale) * 180 / Math.PI;
      for (const [cx, wheel] of wheels) {
        wheel.setAttribute('transform', 'rotate(' + (angle % 360) + ' ' + cx + ' ' + wheelY + ')');
      }
    }
  };
  place(instance, width * scale, height * scale, ground * scale);
  if (!propArt.has(source)) propArt.set(source, fetch(source).then(response => {
    if (!response.ok) throw Error('Vehicle artwork unavailable');
    return response.text();
  }).then(text => {
    const root = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    if (root.localName !== 'svg') throw Error('Invalid vehicle artwork');
    return root;
  }).catch(error => {
    propArt.delete(source);
    throw error;
  }));
  propArt.get(source).then(root => {
    const drawing = node('g', { transform: `scale(${scale}) translate(${-minX} ${-minY})`, 'aria-hidden': 'true' });
    const letters = node('g');
    if (mirrored) letters.setAttribute('transform', 'translate(775 0) scale(-1 1)');
    for (const child of root.children) {
      const part = document.importNode(child, true);
      const id = part.getAttribute('id') ?? '';
      // These supplied drawings have no linked IDs; avoid duplicates between vehicle instances.
      part.removeAttribute('id');
      const match = /^(rear|front)-(tire|sidewall-ring|steel-rim|chrome-hubcap|hub-emblem|tire-tread-ring|steel-wheel-rim|hub-cap)$/.exec(id);
      if (match) {
        const cx = wheelCenters[match[1] === 'rear' ? 0 : 1];
        if (!wheels.has(cx)) {
          const wheel = node('g', { 'data-vehicle-wheel': match[1] });
          if (!entry.bounds) wheel.setAttribute('data-taxi-wheel', match[1]);
          wheels.set(cx, wheel);
          drawing.append(wheel);
        }
        wheels.get(cx).append(part);
      } else if (id.startsWith('roof-sign-')) {
        if (!letters.parentNode) drawing.append(letters);
        letters.append(part);
      } else {
        drawing.append(part);
      }
    }
    // Small rim details make the otherwise concentric wheel rotation visible.
    for (const [cx, wheel] of wheels) {
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        wheel.append(node('circle', { cx: cx + rimMarkRadius * Math.cos(a), cy: wheelY + rimMarkRadius * Math.sin(a), r: 2, fill: '#64748B' }));
      }
    }
    art.replaceChildren(drawing);
    instance.paint({ distance: lastDistance });
    svg.dataset.wheelsReady = 'true';
    svg.dataset.assetReady = 'true';
  }).catch(fail);
  return instance;
}

function animalHeight(entry) {
  const species = entry.file.split('/')[0];
  if (['elephant','giraffe','camel','horse','deer','donkey','cow','buffalo','zebra'].includes(species)) return 225;
  if (['mouse','hedgehog','frog','lizard','turtle','snail','crab'].includes(species)) return 70;
  return { mammals: 132, birds: 104, insects: 44, arachnids: 52, fish: 78 }[entry.category] ?? 95;
}

export function animal(player, entry, view, preview, fail) {
  const svg = node('svg');
  const canvas = node('foreignObject', { width: '100%', height: '100%', 'pointer-events': 'none' });
  const host = document.createElement('div');
  host.style.cssText = 'width:100%;height:100%;';
  // Each original rig keeps its local SVG IDs, including gradients and linked parts.
  const shadow = host.attachShadow({ mode: 'open' });
  canvas.append(host);
  svg.append(canvas);
  const hit = node('rect', { fill: 'transparent', 'pointer-events': 'all' });
  if (!preview) svg.append(hit);
  let model;
  let latest;
  let previous;
  const instance = {
    node: { svg }, preview, origin: 0, groundOffset: 0,
    paintPosition() {
      if (!latest) return;
      svg.setAttribute('x', latest.x - instance.origin);
      svg.setAttribute('y', latest.y - instance.groundOffset);
    },
    paint(sample) {
      latest = sample;
      if (!model) return;
      const motion = sample.motion.startsWith('animal-motion-') ? sample.motion.slice('animal-motion-'.length) : 'idle';
      const key = motion + ':' + sample.seconds;
      if (key === previous) return;
      previous = key;
      player.pose(model, entry.modes.includes(motion) ? motion : 'idle', 200 + sample.seconds * 1000);
    }
  };
  player.create(entry).then(drawing => {
    model = drawing;
    model.drawing.style.cssText += ';display:block;width:100%;height:100%';
    shadow.append(model.drawing);
    const fallback = model.actorLayer.getBBox();
    const [x, y, width, height] = entry.motionBounds?.idle ?? [fallback.x, fallback.y, fallback.width, fallback.height];
    const bounds = Object.values(entry.motionBounds ?? {});
    const center = x + width / 2;
    const leftEdge = Math.min(x, ...bounds.map(box => box[0]));
    const rightEdge = Math.max(x + width, ...bounds.map(box => box[0] + box[2]));
    const top = Math.min(y, ...bounds.map(box => box[1]));
    const feet = y + height;
    const bottom = Math.max(feet, ...bounds.map(box => box[1] + box[3]));
    const pad = Math.max(width, height) * .12 + 5;
    const half = Math.max(center - leftEdge, rightEdge - center) + pad;
    model.drawing.setAttribute('viewBox', [center - half, top - pad, 2 * half, bottom - top + 2 * pad].join(' '));
    if (left(view)) model.frame.setAttribute('transform', 'translate(' + (2 * center) + ' 0) scale(-1 1)');
    const scale = animalHeight(entry) / Math.max(1, height, width / 1.8);
    // Use the full motion box for rendering, while grounding and selecting the resting body.
    place(instance, 2 * half * scale, (bottom - top + 2 * pad) * scale, (feet - top + pad) * scale);
    hit.setAttribute('x', (half - width / 2) * scale);
    hit.setAttribute('y', (y - top + pad) * scale);
    hit.setAttribute('width', width * scale);
    hit.setAttribute('height', height * scale);
    if (latest) instance.paint(latest);
    svg.dataset.assetReady = 'true';
  }).catch(fail);
  return instance;
}

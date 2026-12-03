const ns = 'http://www.w3.org/2000/svg';
const node = (tag, attributes = {}) => {
  const element = document.createElementNS(ns, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
};
const left = view => view === 'left' || view === 'profileLeft';

export const props = new Map([
  ['prop-kawasaki', { name: 'Kawasaki Z900RS SE', file: 'kawasaki' }],
  ['prop-bajaj-scooter', { name: 'Bajaj Chetak', file: 'bajaj-scooter' }],
  ['prop-hero-honda', { name: 'Hero Honda Splendor Pro Classic', file: 'hero-honda' }]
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

export function motorcycle(entry, view, preview) {
  const front = view === 'front';
  const wide = entry.file === 'bajaj-scooter' ? [268, 218] : [292, 206];
  const [width, height] = front ?
    (entry.file === 'bajaj-scooter' ? [156, 214] : [152, 206]) : wide;
  const scale = .85;
  const ground = entry.file === 'bajaj-scooter' ? 201 : 193;
  const svg = node('svg');
  const image = node('image', { width: width * scale, height: height * scale });
  image.setAttribute('href', new URL('./props/' + entry.file + (front ? '-front.svg' : '-side.svg'), import.meta.url).href);
  if (left(view)) image.setAttribute('transform', 'translate(' + (width * scale) + ' 0) scale(-1 1)');
  svg.append(image);
  const instance = { node: { svg }, origin: 0, groundOffset: 0, preview, paint() {}, paintPosition() {} };
  place(instance, width * scale, height * scale, ground * scale);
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

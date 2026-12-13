import { conversationSets, planes } from './panth-places.js?v=1';
import { paintedBackgrounds } from './background-catalog.js?v=1';
export const defaultSet = 'raster-village-courtyard-wide';
export const defaultGround = 626;
export const walkUnitsPerFrame = 4.2;
const W = 1280, H = 720;
const NS = 'http://www.w3.org/2000/svg';
const byId = Object.fromEntries([...conversationSets,...paintedBackgrounds].map(({ id, ...entry }) => [id, Object.freeze({
  ...entry, image: new URL('../backgrounds/anchor-sets/' + entry.path, import.meta.url).href
})]));
export function buildBackgrounds(legacy) {
  return Object.freeze({
    ...Object.fromEntries(Object.entries(legacy).map(([id, entry]) => [id, { ...entry, legacy: true, feetY: defaultGround }])),
    ...byId
  });
}
export function backgroundGround(entry) { return entry?.feetY ?? defaultGround; }
export function thumbnail(entry) { return entry.image ?? 'data:image/svg+xml,' + encodeURIComponent(entry.svg); }
export function categories(sets) {
  const groups = new Map();
  for (const [id, entry] of Object.entries(sets)) {
    if (entry.legacy) continue;
    if (!groups.has(entry.category)) groups.set(entry.category, []);
    groups.get(entry.category).push([id, entry]);
  }
  return groups;
}
export function autoScrollWalk(clip) {
  return clip.kind === 'walk' && !clip.channel && !clip.from && !clip.to;
}
export function scrollingLead(scene, entry) {
  if (!entry?.repeat) return undefined;
  const riders = new Set(scene.actors.map(actor => actor.rider).filter(Boolean));
  return scene.actors.find(actor => !/^(animal|prop)-/.test(actor.preset) &&
    !riders.has(actor.id) && actor.clips.some(autoScrollWalk));
}
export function walkingDistance(actor, frame) {
  return (actor?.clips ?? []).filter(autoScrollWalk).reduce((sum, clip) => {
    const elapsed = Math.min(clip.length, Math.max(0, frame - clip.start));
    const direction = ['left', 'profileLeft'].includes(clip.view) ? -1 : 1;
    return sum + elapsed * direction * walkUnitsPerFrame;
  }, 0);
}
export function tilePeriod(entry) { return entry.width * H / entry.height; }
export function tileOffset(distance, period) { return ((distance % period) + period) % period; }
function svgNode(tag, attrs) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
export function mountBackground(layer, entry, failed) {
  layer.replaceChildren();
  if (entry.legacy) {
    // Only existing projects may reference a vector-only set. Keep their rendering unchanged.
    layer.innerHTML = entry.svg;
    const backdrop = layer.querySelector('svg');
    backdrop.setAttribute('width', '1280');
    backdrop.setAttribute('height', '800');
    return null;
  }
  const strip = svgNode('g', { 'pointer-events': 'none' });
  if (entry.seam) {
    // Clip the original plane before transforming it. Overlap the edges
    // by one source pixel to avoid hairline cracks at fractional zoom.
    for (const [top,bottom] of planes(entry,[0,0,W,H])) {
      const plane=svgNode('g',{});
      const crop=svgNode('svg',{x:0,y:top,width:W,height:bottom-top+1,overflow:'hidden'});
      const image=svgNode('image',{x:0,y:-top,width:W,height:H,href:entry.image});
      if (!top) image.addEventListener('error',()=>failed?.(entry.label),{once:true});
      crop.append(image);plane.append(crop);strip.append(plane);
    }
    layer.append(strip);
    return strip;
  }
  const width = entry.repeat ? tilePeriod(entry) : W;
  for (let i = 0; i < (entry.repeat ? 2 : 1); i++) {
    const image = svgNode('image', {
      x: i * width, y: 0, width, height: H, href: entry.image,
      preserveAspectRatio: entry.repeat ? 'none' : 'xMidYMid slice'
    });
    image.addEventListener('error', () => failed?.(entry.label), { once: true });
    strip.append(image);
  }
  layer.append(strip);
  return strip;
}
export function updateBackground(strip, entry, distance, box=[0,0,W,H]) {
  if(strip && entry.seam) {
    planes(entry,box).forEach(([, ,matrix],i)=>{
      strip.children[i].setAttribute('transform','matrix('+matrix.join(' ')+')');
    });
    return;
  }
  if (strip && entry.repeat) strip.setAttribute('transform', 'translate(' + -tileOffset(distance, tilePeriod(entry)) + ' 0)');
}
export function shiftGround(scene, oldEntry, newEntry, clampY) {
  const delta = backgroundGround(newEntry) - backgroundGround(oldEntry);
  if (!delta) return;
  for (const actor of scene.actors) {
    actor.y = clampY((actor.y ?? backgroundGround(oldEntry)) + delta);
    for (const clip of actor.clips) for (const key of ['from', 'to']) {
      if (clip[key]) clip[key] = { ...clip[key], y: clampY(clip[key].y + delta) };
    }
  }
}

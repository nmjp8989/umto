// Hydrate the source animal artwork before any stage binds to rig IDs.
const SVG_NS='http://www.w3.org/2000/svg';
const sourceCache=new Map();
async function source(url){
  if(!sourceCache.has(url))sourceCache.set(url,fetch(url,{cache:'no-cache'}).then(async r=>{
    if(!r.ok)throw Error('Animal artwork unavailable: '+url);
    const doc=new DOMParser().parseFromString(await r.text(),'image/svg+xml');
    if(doc.documentElement.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Invalid animal SVG: '+url);
    return doc;
  }).catch(error=>{sourceCache.delete(url);throw error;}));
  return sourceCache.get(url);
}
export async function hydrateAnimals(svg,base=location.href){
  const markers=[...svg.querySelectorAll('[data-animal-src]')];
  if(!markers.length)return svg;
  const assets=await Promise.all(markers.map(marker=>source(new URL(marker.dataset.animalSrc,base).href)));
  let defs=[...svg.children].find(n=>n.localName==='defs');
  if(!defs){defs=svg.ownerDocument.createElementNS(SVG_NS,'defs');svg.prepend(defs);}
  for(let i=0;i<markers.length;i++){
    const marker=markers[i],doc=assets[i],id=marker.dataset.animalId;
    const art=doc.getElementById(id);
    if(!art)throw Error('Missing rig ID '+id+' in '+marker.dataset.animalSrc);
    const sourceDefs=[...doc.documentElement.children].find(n=>n.localName==='defs');
    for(const def of sourceDefs?.children||[]){
      // Existing stage definitions take precedence to preserve scene palettes.
      if(!def.id||!svg.querySelector('[id="'+CSS.escape(def.id)+'"]'))defs.append(svg.ownerDocument.importNode(def,true));
    }
    marker.replaceWith(svg.ownerDocument.importNode(art,true));
  }
  return svg;
}

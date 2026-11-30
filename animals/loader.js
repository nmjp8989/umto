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
    const instance=svg.ownerDocument.importNode(art,true);
    const instanceId=marker.dataset.animalInstance;
    if(instanceId){
      instance.id=instanceId;
      if(id==='mouse'&&instanceId.startsWith('mouse-')&&instanceId!=='mouse-art'){
        const role=instanceId.slice(6);
        for(const node of instance.querySelectorAll('[id]'))if(node.id.startsWith('mouse-'))node.id=role+node.id.slice(5);
        instance.dataset.role=role;
        const face=instance.querySelector('[data-face]');if(face)face.dataset.face=role;
        const colors={friend:['#c4cdcf','#98a6aa','#75888d','#e1e2d4'],elder:['#e5dfd1','#bdbbb2','#96958c','#e9d6b9']}[role];
        if(colors){
          instance.style.setProperty('--mouse-belly',colors[3]);
          const paint=defs.querySelector('#mouse-fur').cloneNode(true);
          paint.id=role+'-mouse-fur';
          [...paint.querySelectorAll('stop')].forEach((s,j)=>s.setAttribute('stop-color',colors[j]));
          if(!defs.querySelector('#'+paint.id))defs.append(paint);
          for(const n of instance.querySelectorAll('[fill="url(#mouse-fur)"]'))n.setAttribute('fill','url(#'+paint.id+')');
          if(role==='elder'){
            const brow=instance.querySelector('path[d="M38-73Q48-78 55-70"]');
            if(brow)brow.setAttribute('stroke','#eee7da');
          }
        }
      }
      if(id==='dog'&&instanceId==='moti'){instance.style.setProperty('--dog-collar','#568780');instance.style.setProperty('--dog-collar-edge','#4b6b66');}
    }
    marker.replaceWith(instance);
  }
  return svg;
}

// Mount one reusable Umto character per actor, including separate SVG references
// for siblings and groups sharing a character source.
(() => {
'use strict';
const library=new URL('../animals/',document.currentScript.src);
const sources=new Map();
const files={stork:'stork/mission-016',jackal:'jackal/mission-024',grasshopper:'grasshopper/mission-033',wolf:'wolf/mission-013',lion:'lion/mission-006',monkey:'monkey/mission-022',goat:'goat/mission-015',elephant:'elephant/mission-025',cat:'cat/mission-035',hare:'hare/mission-007',goose:'goose/mission-026',hen:'chicken/character'};
const roots={'baby-goat':'goatkid',monkey:'cap-monkey-template',goat:'goat-art',goose:'goose-pattern',hen:'asset-chicken',fly:'housefly'};
const keys={grasshopper:'hopper','baby-goat':'goatkid',mouse:'mouse6',cat:'cat35',hen:'chicken',fly:'housefly'};
async function prepare(names){
 await Promise.all([...new Set(names)].map(async kind=>{
   const file=files[kind]||kind+'/character';
   const response=await fetch(new URL(file+'.svg',library));
   if(!response.ok)throw Error('Missing Umto character '+file);
   const doc=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
   const root=doc.getElementById(roots[kind]||kind);
   if(!root)throw Error('Invalid character '+kind);
   sources.set(kind,{root,defs:doc.querySelector('defs')});
 }));
}
function mount(group,kind,id){
 const source=sources.get(kind),root=document.importNode(source.root,true);
 if(source.defs)group.append(document.importNode(source.defs,true));
 group.append(root);
 const parts={},prefix='lp-'+id+'-';
 for(const el of group.querySelectorAll('[id]')){
   parts[el.id]=el;el.id=prefix+el.id;
 }
 for(const el of group.querySelectorAll('*')){
   for(const attr of el.attributes){
     if(attr.value.includes('#'))attr.value=attr.value.replace(/#([\w-]+)/g,(match,key)=>parts[key]?'#'+prefix+key:match);
   }
 }
 group.dataset.rig=kind;
 const rig=window.UmtoAnimalRigs?.[keys[kind]||kind];
 return {root,parts,paint(mode,time){rig(parts,root,mode,time);group.dataset.motion=mode;}};
}
window.LPCast={prepare,mount};
})();


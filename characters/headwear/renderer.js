'use strict';
let headwearSerial=0;
function recolourHeadwear(art,colour){
 const base='#5a4f91',palette={[base]:colour,'#392b25':state.hairColour||'#77727a'};
 // Existing pleat geometry remains intact; increase the tonal separation.
 const cinematic=normalizeVisualStyle(state.visualStyle)==='cinematic';
 for(const [shade,depth] of [[.17,.23],[.22,.29],[.32,.39]])palette[bodyShade(base,shade)]=cinematic&&/^#[0-9a-f]{6}$/i.test(colour)?cinematicLighting(colour,depth+.10,false):bodyShade(colour,depth);
 return art.replace(/#[0-9a-f]{6}/gi,c=>Object.hasOwn(palette,c)?palette[c]:c);
}
function headwearBackSvg(key,colour=state.headwearColour){
 return recolourHeadwear(globalThis.UmtoArtwork.headwearBack[key]||'',colour);
}
function headwearSvg(key,colour=state.headwearColour){
 let art=globalThis.UmtoArtwork.headwear[key]||'';
 if(art.includes('turban-edge-1'))art=art.replaceAll('turban-edge-1','turban-edge-'+(++headwearSerial));
 return recolourHeadwear(art,colour);
}

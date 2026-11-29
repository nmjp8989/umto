'use strict';
function moustacheSvg(key,c=state.moustacheColour){
 const art=(globalThis.UmtoArtwork.moustache[key]||'').replaceAll('#4e362a',c);
 return art.replace(/^<g transform="translate\(0 0\)">/,'<g transform="translate(0 '+Math.min(0,state.position||0)+')">');
}

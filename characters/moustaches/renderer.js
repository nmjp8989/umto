'use strict';
function moustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 const art=(globalThis.UmtoArtwork.moustache[key]||'').replaceAll('#4e362a',c);
 // The moustache rides the upper lip: it follows mouth placement and lifts as the jaw drops.
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3;
 return art.replace(/^<g transform="translate\(0 0\)">/,'<g transform="translate(0 '+y+')">');
}

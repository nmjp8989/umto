'use strict';
function noseSvg(key){
 const art=globalThis.UmtoArtwork.nose[key]||globalThis.UmtoArtwork.nose.soft;
 return isPremiumToon()?art.replace(/stroke-width="([\d.]+)"/g,(_,width)=>`stroke-width="${Number(width)+2.5}"`):art;
}

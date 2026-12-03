'use strict';
function noseSvg(key){
 const art=globalThis.UmtoArtwork.nose[key]||globalThis.UmtoArtwork.nose.soft;
 const style=normalizeVisualStyle(state.visualStyle);
 if(style==='cinematic'||style==='clearLine')return art;
 const weight=style==='sundayComics'?4:2.5;
 const drawn=art.replace(/stroke-width="([\d.]+)"/g,(_,width)=>`stroke-width="${Number(width)+weight}"`);
 return style==='physicalComedy'?`<g transform="translate(627 695) scale(1.26 1.20) translate(-627 -695)">${drawn}</g>`:drawn;
}

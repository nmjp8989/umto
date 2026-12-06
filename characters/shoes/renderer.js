'use strict';
let shoeStyleSerial=0;
function styledShoeArt(raw,turn,isSneaker){
 const style=characterStyle(),shoe=style.shoe||{};
 const ink=style.ink||'#161011',w=shoe.detailWidth||3.6;
 let art=raw.replaceAll('#5b7395',state.shoeColour)
  .replace(/stroke="#161011"/g,`stroke="${ink}"`)
  .replace(/stroke-width="[34]"/g,`stroke-width="${w}"`);
 const upperPath=art.match(/<path d="([^"]+)" fill="(?!url\(#skinFill\))([^"]+)"[^>]*\/>/);
 if(upperPath){
  const d=upperPath[1],clipId='shoe-clip-'+(++shoeStyleSerial);
  const shade=mouthMix(state.shoeColour,ink,.34);
  let overlay='';
  if(isSneaker){
   const soleD=turn?'M-62 85 Q36 107 135 86 L133 106 Q40 118 -60 105Z':'M-62 85 Q9 105 88 87 L87 109 Q34 118 -62 108Z';
   overlay+=`<path d="${soleD}" fill="${shoe.sole||'#e7e0d3'}" stroke="${ink}" stroke-width="${(w*.85).toFixed(2)}" stroke-linejoin="round"/>`;
   overlay+=`<path d="${turn?'M-60 95 Q36 115 134 95':'M-60 96 Q9 114 87 96'}" fill="none" stroke="${shoe.soleShade||'#c8bfb0'}" stroke-width="5" opacity=".55"/>`;
  }
  if(shoe.sheenOpacity&&state.visualStyle!=='clearLine'){
   const sheenD=isSneaker?(turn?'M36 44 Q82 54 114 68':'M10 38 Q48 52 68 74'):(turn?'M48 64 Q88 78 115 69':'M46 64 Q82 78 110 70');
   overlay+=`<path d="${sheenD}" fill="none" stroke="${shoe.sheen||'#fffaf0'}" stroke-width="${state.visualStyle==='storybook'?7:5}" stroke-linecap="round" opacity="${shoe.sheenOpacity}"/>`;
  }
  if(state.visualStyle==='storybook'||state.visualStyle==='cinematic'||state.visualStyle==='sundayComics'){
   overlay+=`<path d="${isSneaker?(turn?'M-60 72 Q35 90 132 72 L134 116 H-64Z':'M-62 72 Q9 88 86 73 L88 116 H-64Z'):'M-58 84 Q30 102 128 84 L130 116 H-60Z'}" fill="${shade}" opacity="${state.visualStyle==='sundayComics'?.28:.20}"/>`;
  }
  if(shoe.hatch){
   overlay+=`<path d="M-46 56 l-8 18 M-35 58 l-8 18 M-24 60 l-8 18 M-50 88 l8 14 M-34 91 l8 14 M-18 93 l8 14" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" opacity=".52"/>`;
  }
  if(overlay){
   art=art.replace(upperPath[0],`${upperPath[0]}<defs><clipPath id="${clipId}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${clipId})">${overlay}</g>`);
  }
 }
 return art;
}
function juttiSvg(turn){
 const art=styledShoeArt(globalThis.UmtoArtwork.shoes.jutti[turn?'quarter':'front'],turn,false);
 if(!garmentDesign().wovenSuit)return art;
 const vamp=turn?'M48 67 Q84 83 116 73':'M46 67 Q80 83 111 74';
 return `<g data-woven-jutti="">${art}${juttiStitch(vamp)}</g>`;
}
function juttiStitch(d){
 return sideClothLine(d,mouthMix(state.shoeColour,'#f1cb83',.70),2.8,.8);
}
function sneakerSvg(turn){return styledShoeArt(globalThis.UmtoArtwork.shoes.sneaker[turn?'quarter':'front'],turn,true);}

function sideShoeSvg(jutti){
 const style=characterStyle(),shoe=style.shoe||{},ink=style.ink||'#161011',w=shoe.detailWidth||4;
 const upper=jutti?'M-55 -9 Q-25 8 29 -8 Q43 29 79 40 Q137 64 188 44 Q183 84 151 96 Q91 109 -59 98 Q-68 61 -55 -9Z':'M-54 -9 Q-20 2 17 -8 L40 -19 Q55 -20 67 9 Q89 39 142 49 Q178 51 189 77 L190 91 Q90 104 -61 93 Q-69 48 -54 -9Z';
 const sole='M-62 87 Q58 98 189 79 L191 96 Q177 111 136 111 H-50 Q-64 109 -62 87Z';
 const detail=jutti?'M37 15 Q81 57 150 60 M47 33 Q88 69 145 69':'M35 3 L68 0 M46 16 L80 12 M60 29 L94 25 M-45 15 Q-18 18 -13 61';
 const soleFill=jutti?bodyShade(state.shoeColour,.35):(shoe.sole||'#e4ded2');
 let extra='';
 if(shoe.sheenOpacity&&state.visualStyle!=='clearLine'){
  extra+=`<path d="${jutti?'M68 48 Q122 68 171 54':'M74 44 Q126 60 169 65'}" fill="none" stroke="${shoe.sheen||'#fffaf0'}" stroke-width="5" stroke-linecap="round" opacity="${shoe.sheenOpacity}"/>`;
 }
 if(shoe.hatch){
  extra+=`<path d="M-50 38 l-9 22 M-36 42 l-9 22 M-22 46 l-9 22 M122 88 l8 14 M142 86 l8 14" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round" opacity=".52"/>`;
 }
 const art=rigFill(upper,state.shoeColour)+rigFill(sole,soleFill)+extra+`<path d="${detail}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return jutti&&garmentDesign().wovenSuit?`<g data-woven-jutti="">${art}${juttiStitch('M68 47 Q117 71 168 60')}</g>`:art;
}

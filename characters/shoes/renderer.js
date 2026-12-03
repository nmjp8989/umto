'use strict';
function juttiSvg(turn){
 const art=globalThis.UmtoArtwork.shoes.jutti[turn?'quarter':'front'].replaceAll('#5b7395',state.shoeColour);
 if(!garmentDesign().wovenSuit)return art;
 const vamp=turn?'M48 67 Q84 83 116 73':'M46 67 Q80 83 111 74';
 return `<g data-woven-jutti="">${art}${juttiStitch(vamp)}</g>`;
}
function juttiStitch(d){
 return sideClothLine(d,mouthMix(state.shoeColour,'#f1cb83',.70),2.8,.8);
}
function sneakerSvg(turn){return globalThis.UmtoArtwork.shoes.sneaker[turn?'quarter':'front'].replaceAll('#5b7395',state.shoeColour);}

function sideShoeSvg(jutti){
 const upper=jutti?'M-55 -9 Q-25 8 29 -8 Q43 29 79 40 Q137 64 188 44 Q183 84 151 96 Q91 109 -59 98 Q-68 61 -55 -9Z':'M-54 -9 Q-20 2 17 -8 L40 -19 Q55 -20 67 9 Q89 39 142 49 Q178 51 189 77 L190 91 Q90 104 -61 93 Q-69 48 -54 -9Z';
 const sole='M-62 87 Q58 98 189 79 L191 96 Q177 111 136 111 H-50 Q-64 109 -62 87Z';
 const detail=jutti?'M37 15 Q81 57 150 60 M47 33 Q88 69 145 69':'M35 3 L68 0 M46 16 L80 12 M60 29 L94 25 M-45 15 Q-18 18 -13 61';
 const art=rigFill(upper,state.shoeColour)+rigFill(sole,jutti?bodyShade(state.shoeColour,.35):'#e4ded2')+rigDetail(detail,4);
 return jutti&&garmentDesign().wovenSuit?`<g data-woven-jutti="">${art}${juttiStitch('M68 47 Q117 71 168 60')}</g>`:art;
}

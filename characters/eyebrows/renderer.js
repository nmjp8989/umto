'use strict';
function browSvg(key){
 if(state.visualStyle==='physicalComedy'&&(key==='neutral'||key==='raised'||key==='oneRaised')){
  const right=key==='raised'?486:518;
  return line('M492 515 Q535 448 599 498',13)+line(`M662 ${right+14} Q705 ${right-44} 763 ${right}`,14);
 }
 return globalThis.UmtoArtwork.brows[key]||globalThis.UmtoArtwork.brows.neutral;
}

'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
const headPresets={
 // Keep character identities distinct without making broad or round heads oversized.
 balanced:{label:'Balanced',w:1,h:1},round:{label:'Round',w:1.065,h:.92},
 oval:{label:'Oval',w:.96,h:1},broad:{label:'Broad',w:1.075,h:.96},
 slender:{label:'Slender',w:.90,h:1},soft:{label:'Soft & short',w:1.01,h:.88},
 petite:{label:'Petite',w:.90,h:.91},bold:{label:'Bold cartoon',w:1.09,h:.99}
};

function styleHeadScale(visualStyle){
 const styles=globalThis.UmtoCharacterStyles?.styles;
 const key=globalThis.UmtoCharacterStyles?.normalize(visualStyle)||(visualStyle||'premium');
 return styles?.[key]?.head||{w:1,h:1};
}

function fittedHeadSvg(id,art,preset=state.head,size=state.headSize,view=artworkView()){
 if(id==='torso'||!art)return art;
 const p=headPresets[preset]||headPresets.balanced;
 const styleScale=styleHeadScale(typeof state!=='undefined'?state.visualStyle:'premium');
 const s=Math.max(75,Math.min(103,size??100))/100;
 // Full-body proportions: bring the oversized heads into balance with the torso
 // while leaving the close-up/headshot artwork and feature registration intact.
 const bodyFit=(state.framing==='full'?.94:1)*bodyShapeProfile().head;
 const w=p.w*styleScale.w*s*bodyFit,h=p.h*styleScale.h*s*bodyFit;
 const x=bodyHeadOffsetX(view,w),y=bodyHeadShift(view);
 if(w===1&&h===1&&y===0&&x===0)return art;
 return `<g data-head-fit="${preset}" transform="translate(${x} ${y}) translate(627 890) scale(${w} ${h}) translate(-627 -890)">${art}</g>`;
}

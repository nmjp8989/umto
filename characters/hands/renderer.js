'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
function handSurface(pose,view,bend,depth=1,sleeved=false){
 const key=Object.hasOwn(HAND_POSES,pose)?pose:'relaxed';
 const drawing=key==='relaxed'&&view==='edge'?RELAXED_EDGE:HAND_POSES[key];
 const palm=view==='palm'||view==='up';
 const width=(palm?-1:1)*(view==='edge'?.78:depth);
 const angle=bend*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle),length=BODY_RIG.forearm;
 // Express the fixed elbow in the turned hand's coordinates. The wrist
 // tangents turn with the hand, but the proximal forearm stays on the elbow.
 const fore=(x,y)=>{
  x*=Math.sign(width);y-=length;
  return ((cos*x+sin*y)/width).toFixed(2)+' '+(-sin*x+cos*y).toFixed(2);
 };

 const arm=sleeved?`C26 -12 ${fore(27,length-30)} ${fore(26,length-45)} Q${fore(0,length-53)} ${fore(-26,length-45)} C${fore(-27,length-30)} -26 -12 -26 0Z`:`C26 -14 ${fore(33,length*.79)} ${fore(39,length*.61)}
  C${fore(46,length*.39)} ${fore(51,24)} ${fore(44,-12)}
  C${fore(42,-34)} ${fore(-42,-34)} ${fore(-44,-12)}
  C${fore(-49,28)} ${fore(-44,length*.41)} ${fore(-37,length*.62)}
  C${fore(-32,length*.81)} -26 -15 -26 0Z`;
 const d='M-26 0 '+drawing.edge+' '+arm+(drawing.hole||'');
 return {key,view,width,d,lines:drawing.lines||(palm?drawing.palm:'')||''};
}
const {relaxedEdge:RELAXED_EDGE,...HAND_POSES}=globalThis.UmtoArtwork.hands;

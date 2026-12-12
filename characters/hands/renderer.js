'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
// Profile gestures in wrist coordinates. The thumb and index share the radial
// edge (negative x). Both arms present this edge above the folded fingers.
const PROFILE_HANDS={
 point:{
  edge:'C-25 14 -29 24 -31 34 C-34 49 -36 79 -43 114 L-47 136 C-50 150 -35 154 -30 140 L-13 86 Q-8 80 -3 84 Q9 91 16 81 Q29 83 35 72 Q45 72 46 60 C49 40 33 24 26 0',
  lines:'M-30 41 Q-24 34 -16 41 L7 52 Q16 56 12 64 Q8 71 -2 68 L-17 63 M-13 85 Q-9 77 -12 71 M16 81 Q20 75 16 67 M35 72 Q38 66 33 58'
 },
 victory:{
  edge:'C-28 15 -31 25 -33 40 L-63 118 C-69 133 -54 139 -47 125 L-10 66 Q-7 63 -5 67 L12 136 C16 153 33 149 30 132 L20 72 Q26 79 34 75 Q44 73 46 63 Q56 57 51 43 C45 27 33 13 26 0',
  lines:'M-32 39 Q-19 29 -8 39 L13 51 Q21 58 14 64 Q8 70 -2 63 L-16 55 M21 72 Q29 66 25 55 M37 72 Q43 66 39 55'
 },
 wave:{
  edge:'C-29 12 -39 20 -50 25 L-67 34 C-78 39 -74 52 -63 52 Q-48 50 -33 43 L-47 112 C-50 127 -36 130 -31 115 L-12 66 L-9 130 C-8 147 8 148 10 131 L15 70 L29 121 C33 137 48 132 46 118 L39 69 L57 99 C64 111 77 103 72 92 L50 47 Q45 19 26 0',
  palm:'M-31 45 Q-11 43 -5 25 M-17 64 Q5 71 24 59',
  lines:'M-19 58 Q-11 50 -7 38 M14 63 L20 58'
 },
 open:{
  edge:'C-29 12 -36 25 -47 32 L-64 44 C-75 52 -66 64 -54 57 L-32 46 L-29 112 C-28 127 -14 128 -12 113 L-7 72 L-2 130 C0 146 15 144 16 130 L18 76 L26 118 C29 132 43 129 42 116 L39 73 L49 98 C55 112 68 107 65 94 L51 48 Q44 21 26 0',
  palm:'M-33 45 Q-18 41 -9 27 M-17 61 Q4 69 24 58',
  lines:'M-19 60 L-15 48 M11 67 L16 57 M29 66 L32 56'
 },
 palmUp:{
  edge:'C-24 15 -25 26 -32 37 L-41 48 Q-48 60 -38 64 Q-32 66 -25 57 L-16 47 C-11 58 -7 73 -10 89 L-18 119 C-21 132 -11 137 -3 125 Q3 129 9 119 Q16 121 21 110 Q28 110 31 99 C43 79 45 65 41 44 Q37 18 26 0',
  lines:'M-3 125 Q6 103 8 87 M9 119 Q19 99 21 84 M21 110 Q28 98 30 87'
 },
 cupped:{
  edge:'C-22 14 -27 28 -38 42 L-45 52 C-51 63 -41 70 -33 63 L-18 48 Q-5 61 -3 77 Q-3 87 -12 97 L-28 114 C-37 126 -27 135 -15 127 Q-9 133 0 126 Q9 129 17 119 Q26 121 34 111 C49 94 54 75 49 55 C45 35 33 13 26 0',
  lines:'M-15 127 Q0 115 10 99 M0 126 Q17 113 23 101 M17 119 Q28 112 34 100'
 },
 fist:{
  edge:'C-29 13 -42 19 -47 35 C-54 48 -46 59 -37 62 Q-36 76 -24 79 Q-13 82 -7 76 Q2 84 12 77 Q21 81 30 73 Q41 74 46 62 Q51 47 44 34 Q32 16 26 0',
  lines:'M-41 39 Q-35 32 -26 36 L-7 44 Q0 48 -5 56 Q-9 62 -18 59 L-35 52 M-31 65 Q-23 62 -17 66 M-8 74 Q-14 67 -11 59 M13 75 Q6 67 8 57 M30 70 Q24 64 25 55'
 }
};
const PROFILE_CLAP_EDGE={
 edge:'C-25 16 -32 34 -36 48 Q-39 60 -32 66 Q-26 69 -21 61 L-15 48 L-13 124 C-13 142 1 143 4 128 Q12 137 19 125 L23 112 Q33 117 37 104 L41 91 Q49 94 52 81 Q59 58 49 34 Q40 13 26 0',
 lines:'M-15 48 Q-10 55 -8 66 M4 128 L7 79 M23 112 L23 77 M41 91 L37 68'
};
// The four fingers overlap in side view. The thumb rests along the
// metacarpals and the underside shares one plane with the fingertips.
function supportedPalm(plane){
 return {
  edge:`C-25 12 -32 21 -30 39 Q-29 56 -16 68 C-9 79 -7 105 -4 118
   Q-3 130 6 131 Q9 141 17 137 Q${plane} 135 ${plane} 126
   L${plane} 39 Q${plane} 24 26 0`,
  lines:`M-23 36 Q-12 49 -10 67 Q-6 81 2 73 Q6 70 2 57 M6 131 Q6 111 5 97 M15 126 L15 100`
 };
}
function handSurface(pose,view,bend,depth=1,sleeved=false,profileSide=0,plane=0,length=BODY_RIG.forearm){
 const key=Object.hasOwn(HAND_POSES,pose)?pose:'relaxed';
 const profile=plane?supportedPalm(plane):profileSide&&(key==='open'&&view==='edge'?PROFILE_CLAP_EDGE:PROFILE_HANDS[key]);
 const drawing=profile||(key==='relaxed'&&view==='edge'?RELAXED_EDGE:HAND_POSES[key]);
 const palm=view==='palm'||view==='up';
 const width=(profile?profileSide:palm?-1:1)*(view==='edge'?.78:depth);
 const angle=bend*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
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
 return {key,view,width,d,lines:(palm&&drawing.palm)||drawing.lines||''};
}
const {relaxedEdge:RELAXED_EDGE,...HAND_POSES}=globalThis.UmtoArtwork.hands;

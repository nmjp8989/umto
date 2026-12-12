// Absolute face values, independent of wardrobe, mood and body proportions.
export const labels={
  jawWidth:'Jaw width',chinLength:'Chin length',forehead:'Forehead slope',
  eyeSize:'Eye size',eyeTilt:'Eye tilt',browArch:'Brow arch',browWeight:'Brow weight',
  mouthWidth:'Lip width',lipVolume:'Lip fullness',earSize:'Ear size',ageDetail:'Age detail'
};
export const faceKeys=['faceWidth','noseWidth','noseBridge','eyeSpacing','cheekbones','asymmetry',...Object.keys(labels)];
const rows=[
  ['Mehar',1.06,.91,-.55,.58,-.35,.16,.54,-.63,-.3,.79,-.32,-.46,-.34,.22,.54,.24,0],
  ['Jasleen',.88,.76,.83,-.47,.84,-.27,-.57,.92,.8,-.34,.6,.76,.55,-.31,-.38,-.33,.15],
  ['Rupi',.98,1.11,.14,.08,.66,.48,.89,.06,.25,-.63,-.53,.12,.81,.78,.28,.46,.8],
  ['Navneet',.94,.84,-.28,.33,.28,-.34,-.81,-.22,-.6,.25,.84,.41,-.6,-.51,.87,-.18,0],
  ['Harjit',1.11,1.18,.44,-.54,.6,.29,.91,.22,.64,-.66,.39,-.71,.86,.49,-.36,.3,.25],
  ['Aman',.89,.82,.92,.62,-.38,-.38,-.72,.79,-.4,.45,-.34,.69,-.45,-.3,.38,-.32,0],
  ['Baldev',1.04,1.22,-.53,.41,-.61,.53,.26,-.59,.4,-.34,-.78,.14,.42,.74,.61,.78,.94],
  ['Deep',.95,.9,-.31,-.24,.88,-.19,-.25,-.22,-.6,.86,.72,.35,-.24,-.64,-.53,-.48,0]
];
export function faces(female){
  return Object.fromEntries(rows.slice(female?0:4,female?4:8).map(([name,...values])=>
    [name,Object.fromEntries(faceKeys.map((key,i)=>[key,values[i]]))]));
}

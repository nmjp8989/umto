// Expression values are independent of anatomy. Sides are the actor's own.
const neutral={smile:0,open:0,round:0,brow:0,tilt:0,wide:0,squint:0,lean:0,
  nod:0,look:0,up:0,smirk:0,arch:0,leftClose:0,rightClose:0,show:0};
export const expressions={
  Rest:{}, Smile:{smile:.89,open:.34,squint:.26,brow:.12,lean:-.034,show:.84},
  'Gentle smile':{smile:.62,squint:.14,brow:.08},
  Grin:{smile:1,open:.51,squint:.42,brow:.27,show:1},
  Laugh:{smile:1,open:.93,squint:.81,nod:-.125,show:1},
  Delighted:{smile:.97,open:.68,brow:.54,wide:.16,show:1},
  Proud:{smile:.49,nod:-.13,squint:.22,smirk:.13},
  Shy:{smile:.46,tilt:.26,up:-.44,look:.45,nod:.12,lean:.065},
  Relieved:{smile:.42,squint:.44,tilt:.25,open:.09,nod:.09},
  Amused:{smile:.55,smirk:.42,arch:.37,look:-.48,lean:-.05},
  'Wink left':{smile:.76,leftClose:1,smirk:.27,arch:-.36,lean:.085},
  'Wink right':{smile:.76,rightClose:1,smirk:-.27,arch:.36,lean:-.085},
  Curious:{arch:.58,brow:.23,wide:.14,lean:.115,open:.13,look:.26},
  Thinking:{smirk:-.23,look:.65,up:.66,lean:-.09,squint:.19,arch:.43},
  Skeptical:{arch:.7,squint:.31,smirk:-.36,lean:-.07,look:-.29},
  Confused:{tilt:.39,arch:-.64,smile:-.37,open:.16,lean:.127},
  Surprised:{brow:.91,wide:.79,round:.79,open:.73,nod:-.054},
  Amazed:{brow:.68,wide:.54,round:.5,open:.73,smile:.28,up:.41},
  Startled:{brow:.71,wide:1,round:.31,open:.5,nod:.105,tilt:.26},
  Worried:{brow:.14,tilt:.79,wide:.22,smile:-.59,open:.13},
  Afraid:{tilt:.83,wide:.94,brow:.29,smile:-.81,open:.57,show:.66},
  Sad:{tilt:.88,smile:-.8,squint:.16,nod:.096,up:-.35},
  Disappointed:{tilt:.34,smile:-.55,nod:.134,up:-.54,squint:.27},
  Embarrassed:{smile:.15,smirk:.43,tilt:.53,look:-.69,up:-.51,nod:.1,show:.61,open:.22},
  Tired:{squint:.58,tilt:.22,nod:.124,open:.11,smile:-.23},
  Sleepy:{squint:.89,open:.24,round:.48,lean:.145,nod:.105},
  Peaceful:{leftClose:1,rightClose:1,smile:.31,nod:.06},
  Determined:{tilt:-.71,brow:-.32,squint:.23,nod:.055,smile:-.15},
  Stern:{tilt:-.57,brow:-.42,smile:-.46,nod:-.042},
  Angry:{tilt:-1,brow:-.48,squint:.28,open:.27,show:1,smile:-.68,nod:.105},
  Disgusted:{tilt:-.53,arch:.31,smirk:.48,smile:-.32,squint:.48,open:.19,show:.64},
  Puzzled:{round:.91,smile:-.21,open:.09,arch:.44,look:.32,lean:-.12}
};

// Articulatory targets: jaw aperture, width, protrusion, teeth, tongue.
export const shapes={
  Closed:[0,1,0,0,0], MBP:[0,.92,.18,0,0], FV:[.115,.94,.025,.95,0],
  AA:[.98,1.04,.04,.49,.3], AH:[.75,.98,.02,.44,.25],
  AE:[.69,1.12,0,.76,.4], EH:[.49,1.07,0,.82,.32],
  EE:[.24,1.19,0,.98,.14], IH:[.33,1.065,.02,.82,.15],
  OH:[.67,.69,.84,.19,.19], OO:[.31,.56,1,.03,.06],
  W:[.16,.52,.94,0,0], L:[.4,.95,0,.7,1], R:[.32,.85,.39,.44,.51],
  TDN:[.22,1,0,.86,.89], KG:[.46,.92,.06,.53,.18],
  SZ:[.16,1.09,.05,1,.13], CH:[.245,.86,.53,.94,.12], TH:[.25,1,0,.78,1]
};
// Seconds in the studio's Punjabi preview. Closures and phrase breaks
// are explicit keys so reverse seeks never depend on playback history.
export const punjabi=[
 [0,'Closed'],[.066,'AH'],[.116,'AA'],[.205,'OH'],[.278,'CH'],[.356,'EE'],[.438,'Closed'],
 [.683,'Closed'],[.739,'CH'],[.79,'AH'],[.842,'L'],[.909,'EE'],[1,'EH'],[1.092,'Closed'],
 [1.796,'Closed'],[1.854,'KG'],[1.913,'IH'],[1.97,'SZ'],[2.044,'EH'],[2.116,'TDN'],[2.173,'EE'],
 [2.224,'MBP'],[2.26,'MBP'],[2.311,'AH'],[2.378,'TDN'],[2.473,'AH'],[2.541,'TDN'],[2.615,'KG'],
 [2.659,'AH'],[2.706,'R'],[2.78,'EE'],[2.874,'EH'],[2.949,'TDN'],[3.01,'AA'],[3.105,'TDN'],
 [3.16,'IH'],[3.206,'TDN'],[3.255,'CH'],[3.319,'AH'],[3.374,'KG'],[3.44,'AA'],[3.535,'OH'],
 [3.611,'CH'],[3.68,'AA'],[3.768,'TDN'],[3.88,'AH'],[4.02,'AE'],[4.107,'EH'],[4.194,'Closed']
];
export const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(n,hi));
export function sampleSpeech(seconds,track=punjabi){
  const i=track.findIndex(([at])=>at>=seconds);
  if(i<=0)return shapes.Closed;
  const [a,from]=track[i-1],[b,to]=track[i];
  const t=clamp((seconds-a)/(b-a)),u=t*t*(3-2*t);
  return shapes[from].map((v,j)=>v+(shapes[to][j]-v)*u);
}
export function expression(name,intensity=1){
  const values={...neutral,...expressions[name]};
  for(const key of Object.keys(values))values[key]*=intensity;
  return values;
}
export function solveFace(time,name,active,options={}){
  const f={...(options.expression||expression(name))};
  const manual=options.manual||{};
  const speech=options.speech;
  const beat=active?Math.sin(time*2.9):0;
  if(name==='Laugh'&&active)f.open*=.78+.21*Math.cos(time*13);
  const blink=active?1-clamp(Math.abs((time+.82)%3.83-2.25)/.105)**1.6:0;
  const gaze=active?.072*Math.tanh(8*Math.sin(time*1.69))+.047*Math.sin(time*.94):0;
  f.look=clamp((manual.gaze??f.look)+gaze,-1,1);
  f.up=clamp((manual.up??f.up)+beat*.036,-1,1);
  f.width=1+.21*f.smile-.36*f.round;
  f.tongue=.24*f.open;
  if(speech){
    const [open,width,round,show,tongue]=speech;
    f.open=open;f.width=width+.12*f.smile;f.round=round;
    f.show=show;f.tongue=tongue;
    f.smile*=.65-.43*round;
    f.nod+=open*.038;
  }
  f.sides=[-1,1].map(s=>{
    const side=s===1?'left':'right';
    const smile=clamp(f.smile+s*f.smirk+(manual[side+'Smile']||0),-1,1);
    const closed=Math.max(blink,f[side+'Close']);
    const brow=clamp(f.brow+s*f.arch+(manual[side+'Brow']||0)+beat*.036+f.open*.046,-1,1);
    return {smile,brow,closed,cheek:clamp(.78*smile+.25*f.squint+.16*closed),
      aperture:(1-closed)*clamp(1+.32*f.wide-.74*f.squint-.025*smile,.09,1.32)};
  });
  return f;
}

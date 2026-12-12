'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
function longSleevePath(elbow,dimensions=BODY_RIG){
 const {upperArm:upper,forearm:fore}=dimensions;
 const angle=elbow*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
 const turned=(x,y)=>[x*cos-y*sin,upper+x*sin+y*cos];
 const xy=p=>p.map(n=>n.toFixed(2)).join(' ');
 const joinRadius=44;
 const tangent=Math.tan(Math.min(Math.abs(angle),Math.PI-.001)/2);
 // The inside cloth compresses as the arm folds. The outside stays round.
 const inset=88*Math.tanh(joinRadius*tangent/88);
 const tuck=Math.min(16,Math.abs(elbow)*.16);
 function edge(sign){
  const outside=sign*elbow>=0;
  const radius=outside||!tangent?joinRadius:inset/tangent;
  const turnAt=outside?0:inset+tuck;
  const entry=[sign*radius,upper-turnAt],exit=turned(sign*radius,turnAt);
  const corner=xy([sign*radius,upper-inset]);
  const arc=(to,sweep)=>Math.abs(elbow)<.001?'L'+xy(to):'A'+joinRadius+' '+joinRadius+' 0 0 '+sweep+' '+xy(to);
  return {
   entry:xy(entry),exit:xy(exit),shoulder:xy([sign*53,entry[1]-48]),
   forward:outside?arc(exit,elbow>0?1:0):'Q'+corner+' '+xy(exit),
   reverse:outside?arc(entry,elbow>0?0:1):'Q'+corner+' '+xy(entry),
   forearm:xy(turned(sign*50,turnAt+43)),wrist:xy(turned(sign*34,fore-59)),
   cuff:xy(turned(sign*35,fore-5))
  };
 }
 const a=edge(1),b=edge(-1);
 return 'M-63 54 C-61 21 -33 -1 -6 2 C28 6 53 30 60 64'+
  'C67 110 '+a.shoulder+' '+a.entry+a.forward+'C'+a.forearm+' '+a.wrist+' '+a.cuff+
  'Q'+xy(turned(0,fore+3))+' '+b.cuff+'C'+b.wrist+' '+b.forearm+' '+b.exit+b.reverse+
  'C'+b.shoulder+' -67 116 -63 54Z';
}
function handStyleAccent(styleKey=normalizeVisualStyle(state.visualStyle),ink=characterStyle().ink||'#261d19'){
 if(styleKey==='storybook')return {d:'M-17 4 Q-4 14 14 7 Q10 28 -4 34 Q-18 28 -17 4Z',fill:'#a65745',stroke:'none',strokeWidth:'0',opacity:'.16'};
 if(styleKey==='farside')return {d:'M-14 6 l11 4 M-16 14 l12 4 M-13 22 l9 3',fill:'none',stroke:ink,strokeWidth:'2.1',opacity:'.42'};
 if(styleKey==='cinematic')return {d:'M9 0 Q20 12 21 28 Q9 21 6 4Z',fill:'#34243e',stroke:'none',strokeWidth:'0',opacity:'.16'};
 if(styleKey==='sundayComics')return {d:'M-13 10 Q-1 18 12 12',fill:'none',stroke:ink,strokeWidth:'3.2',opacity:'.46'};
 return {d:'',fill:'none',stroke:'none',strokeWidth:'0',opacity:'0'};
}
function rigArmSvg(side,view=artworkView()){
 const turn=cameraDirections[view]||0,far=turn&&side===turn;
 const x=bodyCameraX(shoulderSocketX(side),turn);
 const t=garmentTemplate(),fabric=t.sleeveColour||rigCloth(),profile=view==='profileLeft';
 const cloth=profile?bodyShade(fabric,far?.16:.055):fabric;
 const sleeveId='premiumSleeve-'+(side<0?'left':'right'),sleeveStyle=premiumFabricStyle(sleeveId,cloth);
 const sleeveEdge=profile?` stroke="${bodyShade(fabric,.46)}" stroke-width="${4*(characterStyle().outline.silhouetteStroke??1)}" stroke-linejoin="round"`:'';
 const upper=BODY_RIG.upperArm,fore=BODY_RIG.forearm;
 const socket='M-57 48 C-54 19 -32 0 -7 1 C25 2 47 24 54 56 C60 108 49 175 43 222 Q42 246 0 249 Q-41 245 -43 225 C-46 174 -59 100 -57 48Z';
 // The skin is inked as one silhouette. The elbow bones also carry prop anchors.
 const hand=handSurface('relaxed',turn?'edge':'back',0,1,t.sleeve===1);
 const style=characterStyle(),styleKey=normalizeVisualStyle(state.visualStyle);
 const handInk=style.ink||'#261d19',handWidth=style.outline.handDetail??3.8;
 const accent=handStyleAccent(styleKey,handInk);
 const sleeveBase=t.sleeve*upper-12;
 const upperSkin=t.sleeve===0?socket:`M-45 ${sleeveBase} Q0 ${sleeveBase-15} 48 ${sleeveBase} C55 ${sleeveBase+24} 47 194 42 222 Q37 246 0 249 Q-40 245 -43 225 Q-52 ${(sleeveBase+225)/2} -45 ${sleeveBase}Z`;
 const skin=`<g filter="url(#armInk)">${t.sleeve===1?'':rigFill(upperSkin,'url(#skinFill)')}
  <g transform="translate(0 ${upper})"><g data-rig-elbow><g transform="translate(0 ${fore})"><g data-rig-wrist>
  <g data-hand-action display="inline"><g data-action-hand="relaxed" data-hand-surface="${hand.view}" transform="scale(${hand.width} 1)">
  <path data-arm-skin d="${hand.d}" fill="url(#skinFill)" fill-rule="evenodd"/>
  <path data-hand-accent d="${accent.d}" fill="${accent.fill}" stroke="${accent.stroke}" stroke-width="${accent.strokeWidth}" opacity="${accent.opacity}" stroke-linecap="round" stroke-linejoin="round"/>
  <path data-hand-lines d="${hand.lines}" fill="none" stroke="${handInk}" stroke-width="${handWidth}" stroke-linecap="round" stroke-linejoin="round"/>
   </g><g data-hand-prop>${typeof handPropSvg==='function'?handPropSvg(state.handProp,side,hand.key,hand.view):''}</g></g></g></g></g></g></g>`;
 let sleeve='';
 if(t.sleeve>0){
  if(t.sleeve===1){
   sleeve=`<path data-sleeve-surface="" d="${longSleevePath(0)}" fill="${cloth}"${sleeveStyle}${sleeveEdge}/>`+
    `<g transform="translate(0 ${upper})"><g data-sleeve-elbow>`+
    rigFill(`M-34 ${fore-26} Q0 ${fore-18} 34 ${fore-26} L35 ${fore-5} Q0 ${fore+3} -35 ${fore-5}Z`,bodyShade(cloth,.09))+
    rigDetail(`M-35 ${fore-5} Q0 ${fore+3} 35 ${fore-5}`,3.5)+
    (t.wovenSuit?sideClothLine('M30 52 Q9 65 0 95 M-28 146 Q-4 138 11 151',bodyShade(cloth,.22),3.8,.62):'')+
    (t.cuffTrim==='brocade'?formalAchkanCuffSvg(fore,cloth):'')+
    (t.kameez?formalGoldLine(`M-34 ${fore-24} Q0 ${fore-17} 34 ${fore-24} M-34 ${fore-12} Q0 ${fore-5} 34 ${fore-12}`,3.4):'')+'</g></g>';
  }else{
   const end=t.sleeve*upper,inside=60-end*.045,outside=66-end*.043;
   const crown='M-63 54 C-61 21 -33 -1 -6 2 C28 6 53 30 60 64';
   const outline=crown+` C${outside+5} ${end*.62+30} ${outside+3} ${end-20} ${outside} ${end}`+
    ` Q3 ${end+20} ${-inside} ${end-1} C${-inside-1} ${end-25} -64 90 -63 54Z`;
   sleeve=`<path d="${outline}" fill="${cloth}"${sleeveStyle}${sleeveEdge||' stroke="none"'}/>`;
   if(t.rolled)sleeve+=rigFill(`M${-inside} ${end-19} Q3 ${end+1} ${outside+1} ${end-18} L${outside} ${end} Q3 ${end+20} ${-inside} ${end-1}Z`,bodyShade(cloth,.12));
   sleeve+=rigDetail(`M${-inside} ${end-1} Q3 ${end+20} ${outside} ${end}`,4.2);
   if(t.kameez){
    sleeve+=formalGoldLine(`M${-inside+1} ${end-20} Q3 ${end} ${outside-1} ${end-20} M${-inside+1} ${end-10} Q3 ${end+10} ${outside-1} ${end-10}`,3.3);
   }
  }
 }
 const wristOverlay=`<g transform="translate(0 ${upper})"><g data-wrist-elbow><g transform="translate(0 ${fore})"><g data-wrist-rotate><g data-wrist-slot>${typeof wristAccessorySvg==='function'?wristAccessorySvg(side,view):''}</g></g></g></g></g>`;
 return `<g data-rig-arm="${side}"${t.sleeve===1?' data-long-sleeve=""':''} transform="translate(${x} ${BODY_RIG.shoulderY+(far?-9:0)}) scale(${side*(far?(wovenThreeQuarter(view)?.73:.82):1)*bodyShapeProfile().arm} 1)"><g data-rig-shoulder>${t.sleeve>0?premiumFabricDefs(sleeveId,cloth,side<0):''}${skin}${sleeve}${wristOverlay}</g></g>`;
}

// Target is relative to the shoulder in the arm's own coordinate space.
// Keep a stable elbow branch when the target crosses the centreline.
function solveArmTarget(x,y,side,palm){
 const a=BODY_RIG.upperArm-48,b=BODY_RIG.forearm,span=Math.hypot(x,y);
 const limit=a+b-2,degrees=180/Math.PI;
 const distance=UmtoMotion.clamp(Math.min(span,limit)-15*Math.log1p(Math.exp(-Math.abs(span-limit)/15)),70,limit);
 const flex=side*Math.acos(UmtoMotion.clamp((distance**2-a*a-b*b)/(2*a*b),-1,1));
 const lift=(Math.atan2(-x,y)-Math.atan2(b*Math.sin(flex),a+b*Math.cos(flex)))*degrees;
 const wrap=angle=>((angle+540)%360)-180;
 return {angles:[wrap(lift),flex*degrees,wrap(palm-lift-flex*degrees)],reach:UmtoMotion.clamp(span/distance,1,1.115)};
}
function poseRigArm(arm,angles,spec,turn,profileGesture=false){
 const roll=angles[2]+(spec.roll||0);
 // Project the bones independently. Keep the hand, cuff and wrist accessory
 // at their original size when the forearm points toward the viewer.
 const upper=spec.upperScale||1,fore=spec.foreLength||BODY_RIG.forearm;
 const squash=upper===1?'':` translate(0 48) scale(1 ${upper}) translate(0 -48)`;
 const undo=upper===1?'':`scale(1 ${1/upper}) `;
 const offset=fore===BODY_RIG.forearm?'':`translate(0 ${fore-BODY_RIG.forearm}) `;
 // Match forward reach to the build’s arm length as the elbow unfolds.
 const extension=profileGesture?UmtoMotion.smooth((Math.abs(angles[0])+Math.abs(angles[1])-12)/72):0;
 const build=bodyShapeProfile();
 const reachScale=Math.max(.56,Math.min(1.10,bodyHeight()/(build.profileDepth*build.arm)));
 const reach=extension?`scale(${UmtoMotion.mix(1,reachScale,extension)} 1) `:'';
 arm.querySelector('[data-rig-shoulder]').setAttribute('transform',reach+`rotate(${angles[0]} 0 48)`+squash);
 const elbow=undo+`rotate(${angles[1]})`;
 arm.querySelector('[data-rig-elbow]').setAttribute('transform',elbow);
 arm.querySelector('[data-sleeve-elbow]')?.setAttribute('transform',elbow+offset);
 arm.querySelector('[data-wrist-elbow]')?.setAttribute('transform',elbow);
 const sleeve=arm.querySelector('[data-sleeve-surface]');
 const bendKey=spec.foreLength?[angles[1],upper,fore].join(':'):String(angles[1]);
 if(sleeve&&sleeve.dataset.bend!==bendKey){
  sleeve.dataset.bend=bendKey;
  // Preserve separation where a bent sleeve crosses matching torso fabric.
  if(spec.foreLength&&!sleeve.hasAttribute('stroke')){
   sleeve.setAttribute('stroke','#44232a');
   sleeve.setAttribute('stroke-opacity','.52');
   sleeve.setAttribute('stroke-width','4');
   sleeve.dataset.reachSeam='';
  }else if(!spec.foreLength&&sleeve.hasAttribute('data-reach-seam')){
   for(const key of ['stroke','stroke-opacity','stroke-width','data-reach-seam'])sleeve.removeAttribute(key);
  }
  if(squash)sleeve.setAttribute('transform',`translate(0 48) scale(1 ${1/upper}) translate(0 -48)`);
  else sleeve.removeAttribute('transform');
  sleeve.setAttribute('d',longSleevePath(angles[1],{upperArm:48+upper*(BODY_RIG.upperArm-48),forearm:fore}));
 }
 arm.querySelector('[data-rig-wrist]').setAttribute('transform',offset+`rotate(${roll})`);
 arm.querySelector('[data-wrist-rotate]')?.setAttribute('transform',offset+`rotate(${roll})`);
 // Preview cards can pin either property without changing the animated joints.
 const pose=arm.dataset.previewHandPose||spec.pose,view=arm.dataset.previewHandView||spec.view||'palm';
 const side=+arm.dataset.rigArm,woven=garmentDesign().wovenSuit,styleKey=normalizeVisualStyle(state.visualStyle);
 const hand=arm.querySelector('[data-action-hand]'),depth=turn?(side===turn?.86:.96):1;
 const profileSide=profileGesture||spec.plane?side:0;
 const accKey=[state.handProp||'none',state.gestureSide||-1,state.wristAccessory||'none',state.accessoryColour||''].join(',');
 const signature=[pose,view,roll,depth,profileSide,spec.plane,woven,styleKey,accKey,fore].join(':');
 if(hand.dataset.signature===signature)return;
 const shape=handSurface(pose==='palm'?'relaxed':pose,view,roll,depth,arm.hasAttribute('data-long-sleeve'),profileSide,spec.plane,fore);
 const style=characterStyle(),handInk=style.ink||'#261d19',handWidth=style.outline.handDetail??3.8;
 const accent=handStyleAccent(styleKey,handInk);
 hand.dataset.signature=signature;hand.dataset.actionHand=shape.key;hand.dataset.handSurface=view;
 hand.setAttribute('transform',`scale(${shape.width*(woven?1.13:1)} ${woven?1.10:1})`);
 hand.querySelector('[data-arm-skin]').setAttribute('d',shape.d);
 const accentEl=hand.querySelector('[data-hand-accent]');
 if(accentEl){
  accentEl.setAttribute('d',accent.d);
  accentEl.setAttribute('fill',accent.fill);
  accentEl.setAttribute('stroke',accent.stroke);
  accentEl.setAttribute('stroke-width',accent.strokeWidth);
  accentEl.setAttribute('opacity',accent.opacity);
 }
 const linesEl=hand.querySelector('[data-hand-lines]');
 linesEl.setAttribute('d',shape.lines);
 linesEl.setAttribute('stroke',handInk);
 linesEl.setAttribute('stroke-width',handWidth);
 const propEl=arm.querySelector('[data-hand-prop]');
 if(propEl&&typeof handPropSvg==='function')propEl.innerHTML=handPropSvg(state.handProp,side,shape.key,view);
 const wristEl=arm.querySelector('[data-wrist-slot]');
 if(wristEl&&typeof wristAccessorySvg==='function')wristEl.innerHTML=wristAccessorySvg(side,artworkView());
}
function setBodyArmPose(poses,hands={},root=document){
 const turn=cameraDirections[artworkView()]||0;
 for(const arm of root.querySelectorAll('#torso [data-rig-arm]')){
  const side=+arm.dataset.rigArm,which=side===-1?'left':'right',angles=poses[which]||[0,0,0];
  const gesture=Math.abs(angles[1])>40;
  const selected=hands[which]||(gesture?{pose:'open',view:'palm'}:{pose:'relaxed',view:turn&&side===turn?'edge':'back'});
  poseRigArm(arm,angles,typeof selected==='string'?{pose:selected,view:'palm'}:selected,turn,artworkView()==='profileLeft'&&!arm.closest('[data-floor-posture]'));
 }
}
// Front-view gestures are authored in each arm's mirrored joint space.
// In profile both elbows reach toward the face; the far arm has less reach.
function gestureArmsForView(poses,view=artworkView()){
 if(view!=='profileLeft'&&view!=='profileRight')return poses;
 const facing=cameraDirections[view];
 function project(angles,side){
  const [shoulder,elbow,wrist]=angles;
  const sign=-facing*side,far=side===facing;
  const upper=Math.min(150,Math.abs(shoulder))*(far?.84:1);
  const bend=Math.min(172-upper,Math.abs(elbow));
  return [sign*upper,sign*bend,-sign*wrist];
 }
 return {left:project(poses.left,-1),right:project(poses.right,1)};
}
// Fit a hanging arm to the ribs and hip instead of rotating both bones
// as a straight rod. Angles are local to the mirrored shoulder socket.
function relaxedArm(side,view=artworkView()){
 const build=bodyShapeProfile(),turn=cameraDirections[view]||0;
 const {upperArm,forearm}=BODY_RIG;
 if(view.startsWith('profile')){
  const sign=-turn*side;
  return [sign*(side===turn?-4:-9),sign*19,-sign*6];
 }
 const socket=shoulderSocketX(1)-627;
 const ribs=bodyShapeX(627+205,1290)-627;
 const hip=Math.max(bodyBottomProfile(view).hip,bodyShapeX(846,1450)-627);
 const clearance=Math.max(ribs+75*build.arm,hip+43*build.arm);
 const elbow=UmtoMotion.clamp((clearance-socket)/build.arm,26,53);
 const hand=UmtoMotion.clamp((hip+56*build.arm-socket)/build.arm,-10,elbow-14);
 const degrees=(dx,length)=>Math.asin(dx/length)*180/Math.PI;
 const lift=-degrees(elbow,upperArm-48),bend=degrees(elbow-hand,forearm);
 const depth=turn===side?2:0;
 return [lift-depth+side*.65,bend-lift,-bend*.78+side*1.5];
}
function restingBodyPose(view=artworkView()){
 const poses={left:relaxedArm(-1,'front'),right:relaxedArm(1,'front')};
 if(state.pose==='hip')poses.right=[-18,95,15];
 const p={rest:[-3,0,0],explain:[-33,-89,-8],present:[-36,-77,-10],point:[-51,-42,3],wave:[-45,-99,10]};
 const propActive=state.handProp&&state.handProp!=='none';
 const activeArm=(view==='profileLeft'&&propActive)?'right':(state.gestureSide===1?'right':'left');
 if(state.armPose!=='rest')poses[activeArm]=p[state.armPose]||p.rest;
 else if(propActive)poses[activeArm]=p.present;
 const result=gestureArmsForView(poses,view);
 if(view.startsWith('profile')){
  for(const key of ['left','right']){
   if(key===activeArm&&(propActive||state.armPose!=='rest')||key==='right'&&state.pose==='hip')continue;
   result[key]=relaxedArm(key==='left'?-1:1,view);
  }
 }
 return result;
}
function armGestureWeight(time,end){
 const ease=value=>{
  const t=Math.max(0,Math.min(1,value));
  return t*t*(3-2*t);
 };
 return ease(time/.46)*ease((end-time)/.52);
}
function blendGestureArm(rest,goal,weight){
 // The shoulder initiates the lift and the hand follows the forearm.
 const progress=[1-(1-weight)**1.24,weight,weight**1.24];
 return goal.map((angle,i)=>rest[i]+(angle-rest[i])*progress[i]);
}
function poseTalkingArms(ms=0,duration=0,root=svg){
 if(root.dataset.animationFrame==='bust'){setBodyArmPose({left:[-3,0,0],right:[-3,0,0]}, {}, root);return;}
 const p=restingBodyPose();
 const profile=cameraView.startsWith('profile');
 const near=artworkView()==='profileLeft'?'right':'left';
 const propActive=state.handProp&&state.handProp!=='none';
 const which=(profile&&((state.armPose==='rest'&&state.handPose==='auto')||propActive))?near:state.gestureSide===1?'right':'left';
 let lift=0;
 if(duration>0&&state.talkGestures&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  lift=armGestureWeight(ms/1000,duration/1000);
  const gesture=[-30+4*Math.sin(ms/500),-80+7*Math.sin(ms/420),-5+7*Math.sin(ms/395)];
  p[which]=blendGestureArm(p[which],gestureArmsForView({left:gesture,right:gesture})[which],lift);
 }
 const hands=state.handPose!=='auto'?{[which]:{pose:state.handPose,view:state.handSurface==='auto'?'palm':state.handSurface}}:state.armPose==='point'?{[which]:{pose:'point',view:'palm'}}:state.armPose==='wave'?{[which]:{pose:'wave',view:'palm'}}:(lift>.13||['explain','present'].includes(state.armPose)||propActive)?{[which]:{pose:'palmUp',view:'up'}}:{};
 if(state.handSurface!=='auto'){hands[which]={pose:hands[which]?.pose||'relaxed',view:state.handSurface};}
 setBodyArmPose(p,hands,root);
}
function armRigSnapshot(){return {version:5,proportions:bodyShapeProfile(),coordinateSpace:'nested local joint coordinates',body:BODY_RIG,garment:garmentDesign(),pose:restingBodyPose()};}


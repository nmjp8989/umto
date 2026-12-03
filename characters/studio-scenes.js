// Headshot animation library: performance poses never overwrite the saved character.
function animationCardIcon(key){
 const mouths={sad:'M11 23 Q16 18 21 23',angry:'M11 23 Q16 19 21 23',shake:'M12 23 L20 21',surprise:'M14 21 a2 3 0 1 0 4 0 a2 3 0 1 0 -4 0',laugh:'M10 19 Q16 30 22 19 Z',smile:'M10 20 Q16 27 22 20',sleepy:'M14 23 h4'};
 const eyes=key==='eyeRoll'?'<circle cx="12" cy="14" r="2.8"/><circle cx="20" cy="14" r="2.8"/><path d="M12 11.5 v2 M20 11.5 v2"/>':key==='wink'?'<path d="M9 15 q3 -3 6 0 M20 13 v2"/>':['laugh','smile','celebrate'].includes(key)?'<path d="M9 15 q3 -4 6 0 M18 15 q3 -4 6 0"/>':key==='sleepy'?'<path d="M9 15 h5 M18 15 h5"/>':'<path d="M12 13 v2 M20 13 v2"/>';
 const details={nod:'M28 10 v12 m-3 -3 3 3 3 -3',shake:'M2 6 h8 m-3 -3 3 3 -3 3',think:'M24 3 l4 -2 M27 7 h4',sleepy:'M24 2 h5 l-5 5 h5',angry:'M9 9 l5 2 M18 11 l5 -2'};
 if(['point','victory','thumbsUp','stop','fistPump','welcome','okay','pinch','countOne'].includes(key)){const shapeKey={stop:'open',fistPump:'fist',welcome:'palmUp',countOne:'point'}[key]||key;return `<svg width="32" height="32" viewBox="-90 -20 180 170" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"><g transform="translate(0 110) scale(1 -1)"><path d="${HAND_POSES[shapeKey].d}" fill-rule="evenodd"/></g></svg>`;}
 if(key==='walk')return '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="18" cy="5" r="3"/><path d="M17 10 L14 19 L21 24 L23 29 M14 19 L9 29 M16 12 L23 17 L28 17 M16 11 L9 14 L6 20"/></svg>';
 if(['wave','explain','shrug','celebrate'].includes(key)){
 const hand='<path d="M10 25 V12 q0 -3 2 -2 v8 V5 q2 -3 3 0 v12 V3 q2 -3 3 0 v14 V6 q2 -3 3 0 v14 l3 -6 q3 -1 3 2 l-4 11 q-1 4 -7 4 q-6 0 -6 -6Z"/>';
 return `<svg width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${hand}${key==='wave'?'<path d="M3 10 q-3 7 0 13 M30 7 q4 7 1 13"/>':key==='celebrate'?'<path d="M2 3 l3 4 M28 2 l-2 4 M32 26 l-3 -1"/>':key==='shrug'?'<path d="M2 12 l3 -3 3 3 M5 9 v14"/>':'<path d="M2 18 h5 m-3 -3 3 3 -3 3"/>'}</svg>`;
 }
 return `<svg width="32" height="32" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="17" r="12"/>${eyes}<path d="${mouths[key]||mouths.smile}"/>${details[key]?`<path d="${details[key]}"/>`:''}</svg>`;
}
const headshotAnimations=[
 ['walk','Walking','🚶','Full body · front & ¾'],['sit','Cross-legged sitting','🧘','Floor sitting · relaxed hands'],['kneel','Kneeling','🧎','Floor kneeling · quiet posture'],['mathaTek','Matha Tek','🙏','Stand, kneel, place hands and bow to the floor'],
 ['worried','Worried','😟','Concerned brows'],['confused','Confused','😕','Asymmetric brows'],['calm','Calm','😌','Soft breathing and a steady gaze'],['determined','Determined','😤','Focused expression'],['proud','Proud','🙂','Gentle confident smile'],['shy','Shy','☺','Soft smile · downward gaze'],
 ['fear','Afraid','😨','Startle and trembling'],['delight','Delighted','🤩','Big smile and joyful bounce'],['relief','Relieved','😮‍💨','Exhale and soften'],['skeptical','Skeptical','🤨','Raised brow and side glance'],['curious','Curious','🧐','Head tilt and searching gaze'],['embarrassed','Embarrassed','😳','Look down and recover'],['disgust','Disgusted','😖','Recoil and grimace'],['astonished','Astonished','😲','Exaggerated wide-eyed shock'],['pout','Pouting','😗','Pursed lips and sulk'],
 ['smile','Smiling','😊','Friendly & warm'],['sad','Sad','😔','A gentle sigh'],
 ['laugh','Laughing','😂','Head & shoulder bounce'],['eyeRoll','Rolling eyes','🙄','Up, around & back'],
 ['wink','Winking','😉','A playful wink'],['surprise','Surprised','😮','Wide-eyed reaction'],
 ['angry','Angry','😠','Frown & head shake'],['think','Thinking','🤔','Look up & consider'],
 ['listen','Listening','👂','Lean in and hold eye contact'],['nod','Yes / nod','🙂','An approving nod'],['shake','No / head shake','😕','Side-to-side motion'],
 ['wave','Hello / wave','👋','Raised hand & wrist wave'],['explain','Explaining','💬','Open-palm arm gesture'],
 ["explainLeft","Explain · left hand","🫲","One palm; other arm resting"],["explainRight","Explain · right hand","🫱","One palm; other arm resting"],["explainAlternate","Explain · alternate","💬","Alternate hands between ideas"],["explainGentle","Explain · gently","🤲","Small inviting gesture"],["explainEmphasis","Explain · emphasize","☝","Index finger and emphasis"],["explainCompare","Explain · compare","⚖","Both hands weigh ideas"],["explainCount","Explain · count","☝","Raise one finger and nod"],["explainPresent","Explain · present","🫴","Sweep toward a subject"],["explainHeart","Explain · sincerely","💛","Hand over heart · other palm open"],
 ['seva','Seva / offering','🤲','Both palms offer · gentle bow'],['bless','Blessing','🙏','Raised open palm · calm smile'],
 ['clap','Clapping','👏','Both palms meet · cheerful'],['stretch','Stretching','🙆','Reach, hold and release'],
 ['shrug','Shrugging','🤷','Both palms up'],['celebrate','Celebrating','🙌','Both arms lifted'],
 ['sleepy','Sleepy','😴','Slow blink & head dip'],
 ['point','Pointing','☝','One finger · presenter'],['bow','Thank-you bow','🙇','Full body · gentle bow'],
 ['dance','Happy dance','💃','Full body · step and sway'],['breathe','Calm breathing','🌿','Bust · soft breathing']
];
let chosenAnimation='smile',animationFraming='full';
function applyAnimationFraming(key=chosenAnimation){
 const frame=(isFloorPosture(key)||key==='mathaTek')?'full':animationFraming==='auto'?(['walk','dance','bow'].includes(key)?'full':(key.startsWith('explain')||['wave','shrug','celebrate','point'].includes(key))?'upper':'bust'):animationFraming;
 svg.dataset.animationFrame=frame;
 // The medium crop retains pelvis and legs underneath the top.
 state.framing=frame==='bust'?'head':'full';
 syncAnimationFraming();
}
function syncAnimationFraming(){document.querySelectorAll('[data-animation-framing]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.animationFraming===svg.dataset.animationFrame)));}

// A stroke of an action, with its own rise, hold and recovery.
function heldBeat(t,start,peak,release,end){
 return UmtoMotion.smooth((t-start)/(peak-start))*(1-UmtoMotion.smooth((t-release)/(end-release)));
}
// The descent, forehead touch, and return share the same physical floor.
function animationDuration(key){return key==='mathaTek'?7.2:key==='walk'?1.2:3.6;}
const mathaGround=2239.36;
const toRadians=Math.PI/180;
function rotateForMatha(x,y,angle){
 const a=angle*toRadians;
 return {x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)};
}
function mathaTekPose(t,p,coverPoints=[]){
 const fold=heldBeat(t,.20,1.90,5.63,6.94);
 // Lean as the knees bend, then deepen the bow over the planted hands.
 const lean=heldBeat(t,.27,1.65,5.35,6.75);
 const deepBow=heldBeat(t,1.10,3.59,4.62,5.60);
 const bow=.24*lean+.76*deepBow;
 const support=heldBeat(t,.90,3.02,4.82,5.59);
 const pivot=bodyHeadPivot(),waist=profileWaistY();
 const kneelingDrop=bodyHeight()*438;
 const drop=kneelingDrop*fold;
 const shift=18*fold;
 // Aim the fitted forehead at the floor. This preserves each character's own
 // head size and compensates for child, adult, and taller body proportions.
 const preset=headPresets[state.head]||headPresets.balanced;
 const fit=.94*bodyShapeProfile().head*Math.max(75,Math.min(103,state.headSize??100))/100;
 const forehead={x:bodyHeadOffsetX()-154*preset.w*fit,y:-10-385*preset.h*fit};
 let endPitch=0;
 if(bow){
  const points=[forehead,...coverPoints];
  const heightAt=angle=>{
   const leading=Math.max(...points.map(p=>rotateForMatha(p.x,p.y,angle-9).y));
   return waist+kneelingDrop+rotateForMatha(0,pivot-waist,angle).y+leading;
  };
  let low=-160,high=0;
  for(let i=0;i<16;i++){
   const middle=(high+low)/2;
   if(heightAt(middle)>mathaGround-4)low=middle;else high=middle;
  }
  endPitch=high;
 }
 const pitch=endPitch*bow;
 const neck=rotateForMatha(0,pivot-waist,pitch);
 return Object.assign(p,{
  x:neck.x+shift,y:waist+drop+neck.y-pivot,
  angle:pitch-9*bow,eyes:bow>.93?'closed':'open',gazeY:72*support,
  waistPitch:pitch,postureOffset:drop,matha:{t,fold,support,drop,shift,endPitch}
 });
}
const mathaHeadwearPoints=new WeakMap();
function fitMathaHeadwear(p,front){
 if(!p.matha||!front||!state.headwear||state.headwear==='none'||state.headwear==='headband')return;
 let points=mathaHeadwearPoints.get(front);
 if(!points||points.art!==front.firstElementChild){
  const headMatrix=front.getCTM();
  if(!headMatrix)return;
  const toHead=headMatrix.inverse(),pivot=bodyHeadPivot();
  const samples=[];
  for(const path of front.querySelectorAll('path[fill]:not([fill="none"])')){
   const matrix=path.getCTM();
   if(!matrix||path.closest('defs'))continue;
   const length=path.getTotalLength();
   for(let i=0;i<24;i++){
    const point=path.getPointAtLength(length*i/24).matrixTransform(matrix).matrixTransform(toHead);
    if(point.y<pivot-190)samples.push({x:point.x-627,y:point.y-pivot});
   }
  }
  points={art:front.firstElementChild,samples};mathaHeadwearPoints.set(front,points);
 }
 mathaTekPose(p.matha.t,p,points.samples);
}
function paintMathaLegs(torso,{fold,drop,shift}){
 const lower=torso.querySelector('[data-lower-body]');
 if(!lower)return;
 let legs=lower.querySelector('[data-matha-legs]');
 const clip=torso.querySelector('[data-leg-occlusion]');
 if(!fold){
  if(legs){legs.remove();for(const child of lower.children)child.removeAttribute('visibility');}
  const pelvis=torso.querySelector('[data-rig-pelvis]');
  if(pelvis)pelvis.removeAttribute('visibility');
  if(clip?.dataset.mathaRest){clip.setAttribute('d',clip.dataset.mathaRest);delete clip.dataset.mathaRest;}
  return;
 }
 const fit=bodyShapeProfile(),cut=bodyBottomProfile();
 const skin=cut.length||cut.skirt;
 if(!legs){
  for(const child of lower.children)child.setAttribute('visibility','hidden');
  torso.querySelector('[data-rig-pelvis]')?.setAttribute('visibility','hidden');
  if(clip){clip.dataset.mathaRest=clip.getAttribute('d');clip.setAttribute('d','M-1000 1340 H2254 V4000 H-1000Z');}
  legs=document.createElementNS(torso.namespaceURI,'g');legs.dataset.mathaLegs='';
  // Cancel the standing rig's shin foreshortening. Work in hip-to-floor units.
  legs.setAttribute('transform','translate(0 1450) scale(1 1.08695652173913) translate(0 -1450)');
  legs.innerHTML=[-1,1].map(side=>`<g data-matha-leg="${side}">
   <path fill="none" stroke="#292528" stroke-opacity=".72" stroke-linecap="round" stroke-linejoin="round"/>
   <path fill="none" stroke="${bodyShade(skin?state.skinColour:state.trouserColour,side<0?.24:.02)}" stroke-linecap="round" stroke-linejoin="round"/>
   <g data-matha-shoe>${sideShoeSvg(garmentDesign().jutti)}</g></g>`).join('');
  lower.append(legs);
 }
 const radius=Math.max(34,cut.knee*.67);
 for(const leg of legs.children){
  const side=Number(leg.dataset.mathaLeg),offset=side<0?19:-13;
  const hip={x:610+offset+shift/bodyViewScale(),y:1450+drop/bodyHeight()};
  const knee={x:UmtoMotion.mix(619,455,fold)+offset,y:UmtoMotion.mix(1810,mathaGround-radius-1,fold)};
  const shoeHeight=.83*fit.foot,shoeWidth=.86*fit.foot;
  const ankle={x:UmtoMotion.mix(614,823,fold)+offset,y:mathaGround-111*shoeHeight};
  const start=`M${hip.x} ${hip.y} Q${hip.x-54*fold} ${(hip.y+knee.y)/2} ${knee.x} ${knee.y}`;
  const d=start+` Q${knee.x+51*fold} ${knee.y+26*fold} ${ankle.x} ${ankle.y}`;
  for(const [index,path] of [...leg.querySelectorAll(':scope > path')].entries()){
   path.setAttribute('d',d);path.setAttribute('stroke-width',2*radius+(index===0?7:0));
  }
  const shoe=leg.querySelector('[data-matha-shoe]');
  const turn=-1+2*fold;
  shoe.setAttribute('transform',`translate(${ankle.x} ${ankle.y}) scale(${Math.abs(turn)<.08?-.08:turn*shoeWidth} ${shoeHeight})`);
 }
}
function supportMathaHands(torso,p){
 const root=torso.ownerSVGElement;
 // The actor can be a nested SVG on the timeline stage. Use the same
 // screen coordinate system for every joint and solve in left-profile units.
 const facing=root?.querySelector('[data-character-facing]')||root;
 const rootMatrix=facing?.getScreenCTM();
 if(!rootMatrix)return;
 const toProfile=rootMatrix.inverse();
 // Solve from the shoulder sockets after pitching the torso. The two palms
 // stay on the floor while the remaining bend brings the forehead down.
 for(const arm of torso.querySelectorAll('[data-rig-arm]')){
  const side=Number(arm.dataset.rigArm),weight=p.matha.support;
  arm.dataset.mathaSocket||=arm.getAttribute('transform');
  // Restore the reach lost to the narrow side projection when weight goes
  // onto the hands. The socket and wrist solve share this space.
  arm.setAttribute('transform',arm.dataset.mathaSocket+` scale(${UmtoMotion.mix(1,1.12/bodyShapeProfile().profileDepth,weight)} 1)`);
  const matrix=arm.getScreenCTM();
  if(!matrix)continue;
  const shoulder=new DOMPoint(0,48).matrixTransform(matrix).matrixTransform(toProfile);
  const waistX=627+p.matha.shift,waistY=profileWaistY()+p.matha.drop;
  const endShoulder=rotateForMatha(shoulder.x-waistX,shoulder.y-waistY,p.matha.endPitch-p.waistPitch);
  const reachX=waistX+endShoulder.x-63+side*16;
  const goal=new DOMPoint(reachX,mathaGround-23).matrixTransform(rootMatrix).matrixTransform(matrix.inverse());
  const x=goal.x,y=goal.y-48,a=BODY_RIG.upperArm-48,b=BODY_RIG.forearm;
  const distance=UmtoMotion.clamp(Math.hypot(x,y),90,a+b-2);
  const flex=Math.acos(UmtoMotion.clamp((distance**2-a*a-b*b)/(2*a*b),-1,1));
  const forward=new DOMPoint(-1,0).matrixTransform(rootMatrix).matrixTransform(matrix.inverse());
  const origin=new DOMPoint(0,0).matrixTransform(rootMatrix).matrixTransform(matrix.inverse());
  const palm=Math.atan2(origin.x-forward.x,forward.y-origin.y)/toRadians;
  const solve=bend=>{
   const lift=(Math.atan2(-x,y)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend)))/toRadians;
   const elbow=bend/toRadians;
   return [((lift+540)%360)-180,elbow,((palm-lift-elbow+540)%360)-180];
  };
  const candidates=[solve(flex),solve(-flex)];
  const cost=angles=>Math.abs(angles[0])*.45+Math.abs(angles[2]);
  const angles=cost(candidates[0])<cost(candidates[1])?candidates[0]:candidates[1];
  const shoulderAngle=UmtoMotion.mix(side*-4,angles[0],weight);
  poseRigArm(arm,[shoulderAngle,angles[1]*weight,angles[2]*weight],
   {pose:weight>.28?'open':'relaxed',view:'edge'},-1,false);
 }
}
const bowGarments=new WeakMap();
function drapeBowGarment(group,pitch,width,height){
 let fabric=bowGarments.get(group);
 if(!fabric){
  if(!pitch)return;
  const garment=group.querySelector('[data-moving-garment]');
  if(!garment)return;
  const paths=[...garment.querySelectorAll('path')].map(path=>[path,path.getAttribute('d')]);
  const marks=[...garment.querySelectorAll('circle,ellipse')].map(mark=>[mark,mark.getAttribute('cx'),mark.getAttribute('cy')]);
  fabric={paths,marks,hem:Number(garment.dataset.clothHem),pitch:0};bowGarments.set(group,fabric);
 }
 if(pitch===fabric.pitch)return;
 fabric.pitch=pitch;
 // Blend the shoulder turn into the standing waist. A short hem also
 // needs this transition or the square top of the trousers is exposed.
 const waist=profileWaistY();
 const releaseY=Math.min(1490,fabric.hem-8);
 const point=(x,y)=>{
  const weight=UmtoMotion.smooth((releaseY-y)/(releaseY-1240));
  const rotated=bowPoint(627+(x-627)*width,waist+(y-1450)*height,pitch*(weight-1));
  return {x:627+(rotated.x-627)/width,y:1450+(rotated.y-waist)/height};
 };
 for(const [path,d] of fabric.paths)path.setAttribute('d',pitch?mapRigPath(d,point):d);
 for(const [mark,cx,cy] of fabric.marks){
  const position=pitch?point(+cx,+cy):{x:cx,y:cy};
  mark.setAttribute('cx',position.x);mark.setAttribute('cy',position.y);
 }
}
function poseBowLegClip(torso,pitch){
 const clip=torso.querySelector('[data-leg-occlusion]');
 if(!clip)return;
 if(!pitch){
  if(clip.dataset.bowRestClip){
   clip.setAttribute('d',clip.dataset.bowRestClip);
   delete clip.dataset.bowRestClip;
  }
  return;
 }
 if(torso.querySelector('[data-profile-waist]'))return;
 clip.dataset.bowRestClip||=clip.getAttribute('d');
 const hem=garmentTemplate().hem;
 const shortHem=hem<1535,top=shortHem?hem-14:1408;
 const tuck=shortHem?13*UmtoMotion.smooth(Math.abs(pitch)/32):48;
 // Keep the flat part under the top. Use a continuous curve over the
 // exposed rear hip, with enough overlap below the hem to cover the joint.
 clip.setAttribute('d',`M-1000 ${top} H565
  C605 ${top} ${651-tuck} ${top-4} ${669-tuck} ${top+15}
  C${691-tuck} ${top+38} ${699-tuck*.70} ${top+87} ${719-tuck*.40} ${top+128}
  C${739-tuck*.10} ${top+169} 781 1632 880 1690 V4000 H-1000Z`);
}
function poseProfileWaist(torso,pose){
 const {waistLean=0,waistPitch=0,matha}=pose;
 const group=torso.querySelector('[data-upper-body]');
 if(!group)return;
 const farArm=torso.querySelector('[data-far-arm-layer]');
 const width=bodyViewScale(),height=bodyHeight();
 if(matha)paintMathaLegs(torso,matha);
 else if(group.hasAttribute('transform')||waistPitch)poseBowLegClip(torso,waistPitch);
 if(!waistLean&&!waistPitch&&!matha?.fold){
  if(group.hasAttribute('transform')){
   drapeBowGarment(group,0,width,height);
   for(const arm of torso.querySelectorAll('[data-matha-socket]')){
    arm.setAttribute('transform',arm.dataset.mathaSocket);
    delete arm.dataset.mathaSocket;
   }
   group.removeAttribute('transform');farArm?.removeAttribute('transform');
  }
  return;
 }
 // The upper body follows the hip, while the shoes and the ground shadow stay planted.
 const slope=waistLean*height/width;
 const motion=waistPitch
  ? `translate(627 1450) scale(${1/width} ${1/height}) rotate(${waistPitch}) scale(${width} ${height}) translate(-627 -1450)`
  : `matrix(1 0 ${slope} 1 ${-1450*slope} 0)`;
 const placement=matha?`translate(${matha.shift/width} ${matha.drop/height}) `:'';
 group.setAttribute('transform',placement+motion);
 farArm?.setAttribute('transform',placement+motion);
 drapeBowGarment(group,waistPitch,width,height);
 if(matha)supportMathaHands(torso,pose);
}
function profileActingPose(key,t,w,p){
 const blink=t>2.82&&t<2.96;
 const hand=(pose,view)=>({pose,view}),rest=[-3,0,0];
 const arms=(far,near)=>{p.arms={left:far,right:near};};
 const hands=(far,near)=>{p.hands={left:far,right:near};};
 const restHand=hand('relaxed','edge'),palm=hand('open','palm');
 const beat=(a,b,c,d)=>heldBeat(t,a,b,c,d);
 switch(key){
 case 'nod':{
  const dip=beat(.19,.60,.70,1.09)+.56*beat(1.20,1.49,1.56,1.96);
  Object.assign(p,{mouth:'closed',eyes:'open',brows:'neutral',angle:-10*dip,y:1.8*dip,gazeY:16*dip});break;
 }
 case 'shake':{
  // From edge-on, the nose foreshortens in both directions. The visible
  // eye travels around the cheek while the base of the neck holds still.
  const turn=19*beat(.12,.52,.62,1.02)-16*beat(.80,1.21,1.30,1.72)+8*beat(1.56,1.92,2.00,2.44);
  Object.assign(p,{mouth:'closed',eyes:'open',brows:'neutral',yaw:turn,x:turn*.32,y:0,angle:turn*.06,gazeX:turn*.45});break;
 }
 case 'listen':
  Object.assign(p,{mouth:'closed',eyes:'open',brows:'neutral',waistLean:.052*beat(.12,.78,2.35,3.12),angle:-2*w,gazeY:-9*w});break;
 case 'calm':
  p.gazeY=6*w;p.body=0;break;
 case 'delight':{
  const lift=beat(.18,.52,.67,1.12);
  Object.assign(p,{eyes:t<.75?'surprised':'happy',mouth:t<.4?'O':'smile',angle:2*lift,y:-10*lift});
  arms([-18,-72,2],[-25,-105,-3]);hands(hand('cupped','palm'),hand('cupped','palm'));break;
 }
 case 'wave':{
  const sweep=Math.sin((t-.50)*Math.PI*3.4)*beat(.37,.63,1.93,2.25);
  arms(rest,[-48-4*sweep,-104+4*sweep,21*sweep]);hands(restHand,hand('wave','palm'));break;
 }
 case 'celebrate':{
  const reach=beat(.25,.72,1.78,2.46),echo=beat(.52,.96,1.72,2.32);
  arms([-41-60*echo,-36+13*echo,6],[-56-55*reach,-63+23*reach,-8]);
  hands(palm,palm);p.body=-3*reach;p.y=-7*reach;p.angle=3*reach;p.mouth='laugh';p.mouthFrom='smile';p.mouthMix=.7*reach;break;
 }
 case 'dance':{
  const rhythm=Math.sin(2*Math.PI*t/1.8)*w;
  arms([-32+18*rhythm,-66-18*rhythm,8*rhythm],[-35-20*rhythm,-74+20*rhythm,-9*rhythm]);
  hands(hand('relaxed','edge'),hand('open','palm'));p.mouth='smile';p.x=6*rhythm;p.angle=2.5*rhythm;p.y=-5*rhythm*rhythm;break;
 }
 case 'explainEmphasis':{
  const accent=beat(.68,.96,1.22,1.68);
  arms(rest,[-33-12*accent,-112-8*accent,-10]);hands(restHand,hand('point','palm'));break;
 }
 case 'seva':{
  const offer=beat(.26,1.07,1.97,2.71);
  arms([-23-15*offer,-60+22*offer,-4],[-27-18*offer,-69+27*offer,-9]);
  hands(hand('cupped','up'),hand('cupped','up'));p.waistLean=.068*offer;p.angle=-3.5*offer;p.gazeY=27*offer;break;
 }
 case 'bless':{
  const release=beat(.83,1.47,1.97,2.56);
  arms(rest,[-46-9*release,-109+16*release,-8]);hands(restHand,palm);p.gazeY=10*w;break;
 }
 case 'clap':{
  const contact=beat(.55,.79,.84,1.09)+beat(1.10,1.34,1.39,1.66)+beat(1.70,1.98,2.04,2.34);
  arms([-25,-83,0],[-33+23*contact,-55-43*contact,0]);
  hands(palm,hand('open','edge'));p.mouth='smile';p.y=-2*contact;break;
 }
 case 'stretch':{
  const reach=beat(.18,1.10,2.01,2.77);
  // Stretch forward from the shoulders and lengthen the elbows into the hold.
  arms([-43-58*reach,-55+49*reach,-6],[-40-38*reach,-72+51*reach,5]);
  hands(hand('relaxed','edge'),hand('open','back'));p.waistLean=.075*reach;p.angle=-2*reach;p.gazeY=14*reach;p.eyes='open';p.mouth='closed';break;
 }
 case 'bow':{
  const incline=beat(.18,1.12,1.71,2.86);
  p.waistPitch=-32*incline;p.angle=-38*incline;p.eyes='open';p.gazeY=48*incline;
  const pivot=bodyHeadPivot(),neck=bowPoint(627,pivot,p.waistPitch);
  p.x=neck.x-627;p.y=neck.y-pivot;
  arms([-4,-12,0],[-6,-25,3]);hands(restHand,hand('relaxed','back'));break;
 }
 case 'victory':
  arms(rest,[-42,-118,-9]);hands(restHand,hand('victory','palm'));p.angle=-2*w;break;
 case 'fistPump':{
  const drive=beat(.58,.89,.99,1.46)+.73*beat(1.59,1.90,1.99,2.41);
  arms(rest,[-24-64*drive,-109+57*drive,0]);hands(restHand,hand('fist','back'));p.y=-5*drive;break;
 }
 }
 if(blink&&!p.wink)p.eyes='closed';
 if(p.waistLean)p.x+=p.waistLean*(bodyHeadPivot()-profileWaistY());
}
function extendAnimationPose(key,t,w,p,armWeight){
 Object.assign(p,{gazeX:state.gazeX||0,gazeY:state.gazeY||0,wink:false,arms:null,hands:null});
 const beat=Math.sin(t*3.4),pulse=(1-Math.cos(t*4))/2;
 if(key==='mathaTek'&&artworkView()==='profileLeft')return mathaTekPose(t,p);
 if(key==='shy')p.gazeY=60*w;
 if(key==='confused')p.gazeX=35*w;
 if(key==='worried')p.gazeY=25*w;
 if(isFloorPosture(key)){
  const offset=floorPostureOffset(key),breath=Math.sin(t*Math.PI*2/3.6);
  const arms=artworkView()==='profileLeft'
   ? {left:[-21,-54,-7],right:[21,54,7]}
   : {left:[-16+1.5*beat,38,-18],right:[-16-1.5*beat,38,-18]};
  const hand={pose:'relaxed',view:'back'};
  return Object.assign(p,{y:offset+1.5*breath,angle:.7*breath,postureOffset:offset,arms,hands:{left:hand,right:hand}});
 }
 if(key==='skeptical')p.gazeX=-65*w;
 if(key==='curious')p.gazeX=65*Math.sin(t*2.1)*w;
 if(key==='embarrassed')p.gazeY=85*w;
 if(key==='disgust')p.gazeX=-50*w;
 if(key==='fear')p.gazeX=35*Math.sin(t*5)*w;
 if(key==='eyeRoll')Object.assign(p,{mouth:'closed',brows:'raised',gazeX:Math.round(Math.sin(t*2.3)*90*w),gazeY:Math.round(-95*Math.sin(Math.min(1,t/2.4)*Math.PI)*w),angle:-3*w});
 if(key==='wink')Object.assign(p,{mouth:'smile',brows:'raised',wink:t>.5&&t<1.5,angle:-4*w});
 if(key==='think')Object.assign(p,{mouth:'closed',eyes:'open',brows:'raised',gazeX:65*w,gazeY:-75*w,angle:5*w,y:2*beat*w});
 if(key==='nod')Object.assign(p,{mouth:'smile',eyes:'happy',brows:'neutral',y:10*Math.sin(t*5)*w,angle:2*Math.sin(t*5)*w});
 if(key==='listen')Object.assign(p,{mouth:'closed',eyes:'open',brows:'neutral',angle:2*w,gazeX:18*w});
 if(key==='shake')Object.assign(p,{mouth:'sad',brows:'raised',x:11*Math.sin(t*5)*w,angle:5*Math.sin(t*5)*w});
 if(key==='wave')Object.assign(p,{mouth:'smile',eyes:'happy',brows:'raised',angle:-2*w,arms:{left:[-43-2*Math.sin(t*5.2),-96+5*beat,16*Math.sin(t*7.8)],right:[-3,0,0]}});
 if(key==='explain')Object.assign(p,{mouth:['closed','EE','A','O'][Math.floor(t*6)%4],brows:'raised',angle:beat*w,arms:{left:[-29+4*beat,-84+6*beat,6+5*beat],right:[-24-4*beat,-65-7*beat,-6]},hands:{left:{pose:'palmUp',view:'up'},right:{pose:'point',view:'palm'}}});
 if(key==='shrug')Object.assign(p,{mouth:'U',eyes:'open',brows:'raised',y:-5*w,angle:3*w,arms:{left:[-28,-100,-16],right:[-28,-100,-16]}});
 if(key==='celebrate')Object.assign(p,{mouth:'laugh',eyes:'happy',brows:'raised',y:-8*pulse*w,arms:{left:[-61,-101,8*beat],right:[-61,-101,-8*beat]}});
 const hand=(pose,view='palm')=>({pose,view});
 if(key.startsWith('explain')&&key!=='explain'){
  const rest=[-3,0,0],open=[-24+4*beat,-69+9*beat,-10+5*beat];
  const palm=()=>hand('palmUp','up');
  const single=(side,angles,spec)=>{const opposite=side==='left'?'right':'left';p.arms={[side]:angles,[opposite]:[...rest]};p.hands={[side]:spec,[opposite]:hand('relaxed','back')};};
  Object.assign(p,{mouth:['closed','EE','A','O','EE'][Math.floor(t*6)%5],brows:'raised',angle:2*beat*w});
  if(key==='explainLeft'||key==='explainRight')single(key==='explainLeft'?'left':'right',open,palm());
  if(key==='explainAlternate'){
   const mix=(1-Math.cos(t*Math.PI*2/3.6))/2;
   p.arms={left:blendGestureArm(rest,open,mix),right:blendGestureArm(rest,open,1-mix)};
   p.hands={left:mix>.25?palm():hand('relaxed','back'),right:mix<.75?palm():hand('relaxed','back')};
  }
  if(key==='explainGentle')single('left',[-17+3*beat,-47+5*beat,-8],palm());
  if(key==='explainEmphasis')single('right',[-31+5*beat,-103+10*beat,8],hand('point'));
  if(key==='explainCompare'){p.arms={left:[-35+7*beat,-70-8*beat,-14],right:[-35-7*beat,-70+8*beat,-14]};p.hands={left:palm(),right:palm()};}
  if(key==='explainCount'){single('left',[-30,-104+8*beat,2],hand('point'));p.y=5*Math.sin(t*5)*w;}
  if(key==='explainPresent')single('right',[-46+12*beat,-46-12*beat,-8],palm());
  if(key==='explainHeart'){
   // A crossing arm must be the foreground arm. The far arm is inked behind
   // the bodice by the shared rig, so folding that arm inward hides its hand.
   // Match bodyRigSvg's near-side selection in front and both 3/4 views.
   const chest=(cameraDirections[artworkView()]||0)===-1?'right':'left';
   const offering=chest==='left'?'right':'left';
   p.arms={
    [chest]:[-12+2*beat,106+3*beat,-5-2*beat],
    [offering]:[-30+4*beat,-61+6*beat,-12+3*beat]
   };
   p.hands={[chest]:hand('open','back'),[offering]:palm()};
   p.brows='neutral';p.angle=1.5*w+beat*.5*w;
  }
 }
 if(key==='wave')p.hands={left:hand('wave','palm'),right:hand('relaxed','back')};
 if(key==='shrug')p.hands={left:hand('palmUp','up'),right:hand('palmUp','up')};
 if(key==='celebrate')p.hands={left:hand('open','palm'),right:hand('open','palm')};
 if(key==='point')Object.assign(p,{mouth:'smile',arms:{left:[-52,-38,4],right:[-3,0,0]},hands:{left:hand('point','palm')}});
 if(key==='victory')Object.assign(p,{mouth:'smile',eyes:'happy',arms:{left:[-34,-118,8*beat],right:[-3,0,0]},hands:{left:hand('victory','palm')}});
 if(key==='thumbsUp')Object.assign(p,{mouth:'smile',arms:{left:[-34,-114,-14],right:[-3,0,0]},hands:{left:hand('thumbsUp','palm')}});
 if(key==='stop')Object.assign(p,{mouth:'closed',brows:'raised',arms:{left:[-38,-106,-10],right:[-3,0,0]},hands:{left:hand('open','palm')}});
 if(key==='fistPump')Object.assign(p,{mouth:'smile',eyes:'happy',arms:{left:[-28+5*beat,-114+13*beat,3*beat],right:[-3,0,0]},hands:{left:hand('fist','back')}});
 if(key==='welcome')Object.assign(p,{mouth:'smile',arms:{left:[-40,-63,-18],right:[-40,-63,-18]},hands:{left:hand('palmUp','up'),right:hand('palmUp','up')}});
 if(key==='seva')Object.assign(p,{mouth:'smile',eyes:'happy',brows:'neutral',y:4*w,angle:2*w,arms:{left:[-38,-58,-14],right:[-38,-58,14]},hands:{left:hand('palmUp','up'),right:hand('palmUp','up')}});
 if(key==='bless')Object.assign(p,{mouth:'smile',eyes:'happy',brows:'raised',angle:-2*w,arms:{left:[-3,0,0],right:[-52,-96,8]},hands:{left:hand('relaxed','back'),right:hand('open','palm')}});
 if(key==='clap')Object.assign(p,{mouth:'laugh',eyes:'happy',brows:'raised',arms:{left:[-30,-104,18],right:[-30,-104,-18]},hands:{left:hand('open','palm'),right:hand('open','palm')}});
 if(key==='stretch')Object.assign(p,{mouth:'O',eyes:'closed',brows:'raised',y:-4*w,arms:{left:[-150,-12,6],right:[-150,-12,-6]},hands:{left:hand('open','palm'),right:hand('open','palm')}});
 if(key==='okay')Object.assign(p,{mouth:'smile',arms:{left:[-39,-111,-3],right:[-3,0,0]},hands:{left:hand('okay','palm')}});
 if(key==='pinch')Object.assign(p,{mouth:'EE',brows:'raised',arms:{left:[-36,-107,8*beat],right:[-3,0,0]},hands:{left:hand('pinch','palm')}});
 if(key==='countOne')Object.assign(p,{mouth:['closed','EE','A'][Math.floor(t*5)%3],arms:{left:[-33,-117,-5],right:[-3,0,0]},hands:{left:hand('point','palm')}});
 if(key==='bow')Object.assign(p,{mouth:'smile',eyes:'closed',y:35*w,angle:5*w,body:0,arms:{left:[3,-25,0],right:[3,-25,0]},hands:{left:hand('relaxed','edge'),right:hand('relaxed','edge')}});
 if(key==='dance')Object.assign(p,{mouth:'laugh',eyes:'happy',x:12*beat*w,angle:5*beat*w,y:-8*pulse*w,body:0,arms:{left:[-25+8*beat,-93+18*beat,10*beat],right:[-25-8*beat,-93-18*beat,-10*beat]},hands:{left:hand('open','palm'),right:hand('victory','palm')}});
 if(key==='breathe')Object.assign(p,{mouth:'closed',eyes:'sleepy',y:-4*Math.sin(t*1.75)*w,body:-3*Math.sin(t*1.75)*w,arms:{left:[-3,0,0],right:[-3,0,0]},hands:{left:hand('relaxed','palm'),right:hand('relaxed','palm')}});
 if(key==='sleepy')Object.assign(p,{mouth:t>1.4&&t<2.3?'O':'closed',eyes:t>1?'closed':'sleepy',brows:'sad',y:8*w,angle:5*w});
 if(key==='talk')Object.assign(p,UmtoMotion.speechPose(['closed','EE','A','O','U','MBP'],t,7));
 else if(key==='explain')Object.assign(p,UmtoMotion.speechPose(['closed','EE','A','O'],t,6));
 else if(key.startsWith('explain'))Object.assign(p,UmtoMotion.speechPose(['closed','EE','A','O','EE'],t,6));
 else if(key==='countOne')Object.assign(p,UmtoMotion.speechPose(['closed','EE','A'],t,5));
 if(cameraView.startsWith('profile')){
  const direction=cameraDirections[artworkView()];
  const near=direction<0?'right':'left',far=direction<0?'left':'right';
  if(['point','thumbsUp','stop','okay','pinch','countOne'].includes(key)&&near==='right'){
   p.arms={right:p.arms.left,left:p.arms.right};
   p.hands={right:p.hands.left};
  }
  profileActingPose(key,t,w,p);
  if(key==='talk'||key==='explain'){
   const talking=key==='talk',beat=Math.sin(t*3.4);
   p.arms={[near]:[-41+7*beat,-63-11*beat,-9+5*beat],
           [far]:talking?[-5,-9,1]:[-27-4*beat,-44+6*beat,6]};
   p.hands={[near]:hand('palmUp','up'),[far]:hand(talking?'relaxed':'open',talking?'edge':'palm')};
  }
 }
 if(p.arms){
  let rest=restingBodyPose('front');
  if(key==='explainHeart'){
   // Keep the supporting hand slightly away from the torso during entry
   // and release too, rather than returning to a hidden far-side pose.
   const chest=(cameraDirections[artworkView()]||0)===-1?'right':'left';
   const offering=chest==='left'?'right':'left';
   rest={[chest]:[-7,-3,0],[offering]:[-16,-8,-3]};
  }
  for(const side of ['left','right']) p.arms[side]=blendGestureArm(rest[side],p.arms[side],armWeight);
  p.arms=gestureArmsForView(p.arms);
  if(armWeight<.12)p.hands=null;
 }
 return p;
}
function animationEyesSvg(p){
 const savedX=state.gazeX,savedY=state.gazeY;
 try{
  state.gazeX=p.gazeX;state.gazeY=p.gazeY;
  if(p.wink)return `<g clip-path="url(#anitoonsEyeLeft)">${eyesSvg('closed')}</g><g clip-path="url(#anitoonsEyeRight)">${eyesSvg('open')}</g>`;
  return eyesSvg(p.eyes);
 }finally{state.gazeX=savedX;state.gazeY=savedY;}
}
// Animation only changes joint rotations. Clothing topology stays identical.
function restoreHeadshotTorso(){poseTalkingArms();}
// Walk in place. Front uses depth foreshortening; ¾ uses a two-bone leg solve.
// One sagittal gait, projected into front / three-quarter views. Distances are rig units.
// One compact gait in sagittal space. A straight support leg carries the body;
// only the returning leg bends. Hermite swing matches stance speed at contact.
function walkingStep(seconds,side,weight=1){
 const t=((seconds/1.2+(side===1?.5:0))%1+1)%1;
 const stance=t<.6,u=stance?t/.6:(t-.6)/.4,A=105;
 const step=UmtoMotion.stride(t,.6,A,artworkView()==='profileLeft'?35:55),forward=step.x*weight,lift=step.lift*weight;
 const down=746-lift,dist=Math.hypot(forward,down),upper=380,lower=366;
 const length=upper+lower,delta=dist-length;
 // A smooth maximum with a slight pre-bend avoids the straight-knee cusp.
 const stretch=(length+(delta+Math.hypot(delta,4))*.5+1.2)/length,U=upper*stretch,L=lower*stretch;
 const bend=Math.acos(Math.max(-1,Math.min(1,(U*U+dist*dist-L*L)/(2*U*dist))));
 const angle=Math.atan2(forward,down)+bend;
 const footPitch=stance?0:-10*Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u)*weight;
 return {t,stance,forward,lift,footPitch,kneeForward:upper*stretch*Math.sin(angle),kneeDown:upper*stretch*Math.cos(angle),down};
}
function poseWalkingGarment(seconds,root=document,weight=1){
 const groups=root.querySelectorAll('#torso [data-moving-garment]');
 const phase=seconds*Math.PI*2/1.2;
 const profile=artworkView()==='profileLeft';
 const kneeReach=profile?bodyHeight()*Math.max(0,walkingStep(seconds,-1,weight).kneeForward,walkingStep(seconds,1,weight).kneeForward):0;
 const sway=12*Math.sin(phase)*weight,flutter=5*Math.sin(phase*2)*weight;
 for(const group of groups){const hem=+group.dataset.clothHem||garmentTemplate().hem;
 const progress=y=>Math.max(0,Math.min(1,(y-1400)/Math.max(120,hem-1400)));
 // Let the leading edge drape over the advancing knee; keep the shoulder
 // and the back edge registered. Use the same map on fabric seams and trim.
 const clothX=(x,y)=>{
  const q=progress(y),swing=sway*q+(x-627)*.035*q*weight*(1-Math.cos(phase*2));
  const front=Math.max(0,Math.min(1,(690-x)/280));
  const drape=profile?UmtoMotion.smooth((y-1450)/270)*front*kneeReach*.78:0;
  return x+swing-drape;
 };
 const counts={M:2,L:2,H:1,V:1,C:6,Q:4,S:4,T:2,Z:0};
 for(const path of group.querySelectorAll('path')){
  if(!path.dataset.restPath)path.dataset.restPath=path.getAttribute('d');
  const tokens=UmtoMotion.tokens(path.dataset.restPath).slice();
  let cmd='',i=0,x=627,y=1000;
  for(let j=0;j<tokens.length;j++){
   const token=tokens[j];if(/^[a-zA-Z]$/.test(token)){cmd=token;i=0;continue;}
   const index=i++%(counts[cmd]||1);
   if(cmd==='V'){y=+token;tokens[j]=String(y+flutter*progress(y));}
   else if(cmd==='H'){x=+token;tokens[j]=String(clothX(x,y));}
   else if(index%2===0){x=+token;y=Number(tokens[j+1]);tokens[j]=String(clothX(x,y));}
   else tokens[j]=String(+token+flutter*progress(+token));
  }
  path.setAttribute('d',tokens.join(' '));
 }
 for(const el of group.querySelectorAll('circle,ellipse')){if(!el.dataset.restCx){el.dataset.restCx=el.getAttribute('cx');el.dataset.restCy=el.getAttribute('cy');}const x=+el.dataset.restCx,y=+el.dataset.restCy,q=progress(y);el.setAttribute('cx',clothX(x,y));el.setAttribute('cy',y+flutter*q);}
 }
}
function poseWalking(seconds,root=document,weight=1){
 poseWalkingGarment(seconds,root,weight);
 const view=artworkView(),waist=root.querySelector('#torso [data-fitted-waist]');
 const reach=waist&&useSideBodice(view)?bodyHeight()*Math.max(0,walkingStep(seconds,-1,weight).kneeForward,walkingStep(seconds,1,weight).kneeForward):0;
 const fit=waist?garmentWaistFit(view,seconds,weight,reach):null;
 if(fit)waist.setAttribute('d',garmentWaistBridge(fit));
 const occlusion=root.querySelector('#torso [data-leg-occlusion]');
 if(occlusion)occlusion.setAttribute('d',garmentLegClipPath(seconds,view,weight,fit));
 const turn=cameraDirections[artworkView()]||0,profile=bodyBottomProfile();
 for(const leg of root.querySelectorAll('#torso [data-rig-leg]')){
  const side=+leg.dataset.rigLeg,g=walkingStep(seconds,side,weight);
  const ankle=bodyAnkleX(),restKnee=standingKneeX(profile,ankle);
  const front=!turn,stepDepth=g.forward/105;
  // The body's vertical scale sets leg length. Give a shorter character
  // a proportionally shorter forward step in the same sagittal plane.
  const legScale=Number(leg.dataset.legScale)||1;
  const sideView=artworkView()==='profileLeft';
  const reach=sideView?bodyHeight()*.92/(bodyViewScale()*legScale):.72;
  const knee={x:restKnee+(front?8*stepDepth:turn*side*reach*g.kneeForward),y:g.kneeDown};
  const foot={x:ankle+(front?0:turn*side*reach*g.forward),y:g.down};
  leg.querySelector('[data-leg-surface]').setAttribute('d',legOutline(profile,knee,foot,sideView));
  if(profile.length)leg.querySelector('[data-shorts]').setAttribute('d',shortsOutline(profile,knee));
  const segment=(dx,dy,length,ox,oy)=>{const d=Math.hypot(dx,dy);return [dy/d,-dx/d,dx/length,dy/length,ox,oy];};
  const upper=segment(knee.x-restKnee,knee.y,380,restKnee,0);
  upper[4]-=upper[0]*restKnee;upper[5]-=upper[1]*restKnee;
  leg.querySelector('[data-moving-leg-details]').setAttribute('transform',`matrix(${upper.join(' ')})`);
  const shin=segment(foot.x-knee.x,foot.y-knee.y,360,knee.x,knee.y);
  leg.querySelector('[data-rig-knee]').setAttribute('transform',`matrix(${shin.join(' ')})`);
  // Undo shin rotation and foreshortening so the shoe does not shear or tilt sideways.
  const [a,b,c,d]=shin,det=a*d-b*c,flip=turn&&side!==turn?-1:1;
  leg.querySelector('[data-rig-ankle]').setAttribute('transform',`translate(0 360) matrix(${d/det} ${-b/det} ${-c/det} ${a/det} 0 0) scale(${flip} 1)`);
  // Pitch only the airborne shoe; the support sole remains level and planted.
  const footScale=bodyShapeProfile().foot,footY=Math.max(1,footScale/bodyHeight());
  leg.querySelector('[data-rig-foot]').setAttribute('transform',`translate(0 111) rotate(${turn*side*flip*g.footPitch}) scale(${footScale*(turn?1:1+.045*g.forward/105)} ${footY*(turn?1:1+.10*g.forward/105)}) translate(0 -111)`);
 }
 // Opposite arm / leg swing in the same projected direction; relaxed elbows.
 for(const arm of root.querySelectorAll('#torso [data-rig-arm]')){
  const side=+arm.dataset.rigArm,g=walkingStep(seconds,side,weight),swing=-g.forward/105;
  const angles=[-4-(turn?turn*side*11:7)*swing,-9-(turn?turn*side*6:20)*((swing+Math.hypot(swing,.025))*.5),turn?0:3*swing];
  poseRigArm(arm,angles,{pose:'relaxed',view:artworkView()==='profileLeft'||turn&&turn===side?'edge':'back'},turn);
 }
}

function poseDanceSteps(seconds,root=document){
 const phase=((seconds%3.6)+3.6)%3.6;
 const weight=.68*heldBeat(phase,0,.38,2.86,3.60);
 poseWalking(phase*2/3,root,weight);
}
function poseHeadshotArms(p,seconds=0){if(svg.dataset.animationFrame==='bust'){setBodyArmPose({left:[-3,0,0],right:[-3,0,0]});return;}if(reaction.key==='dance'&&reaction.playing&&state.framing==='full'){poseDanceSteps(seconds);setBodyArmPose(p.arms||restingBodyPose(),p.hands||{});return;}if(reaction.key==='walk'&&reaction.playing&&state.framing==='full')poseWalking(seconds,document,UmtoMotion.smooth(seconds/.22));else setBodyArmPose(p.arms||restingBodyPose(),p.hands||{});}
function syncAnimationPlayback(playing){
 const button=document.getElementById('animationPlay');if(button)button.textContent=playing?'Ⅱ Pause':'▶ Replay';
}
function playHeadshotAnimation(key){
 if(!headshotAnimations.some(a=>a[0]===key))return;
 stopDemo();chosenAnimation=key;
 if(key==='mathaTek'&&!cameraView.startsWith('profile'))cameraView='profileLeft';
 document.querySelectorAll('[data-animation]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.animation===key)));
 document.getElementById('animationStatus').textContent=headshotAnimations.find(a=>a[0]===key)[1]+' · playing'+(document.getElementById('animationLoop').checked?' in a loop':' once');
 applyAnimationFraming(key);render();startReaction(key,true);syncAnimationPlayback(true);
}
let animationPosterRevision=0;
function animationPoster(key,index){
 const oldFrame=state.framing,oldView=cameraView;
 try{
  const body=isFloorPosture(key)||['walk','dance','bow','mathaTek'].includes(key),gesture=key.startsWith('explain')||['wave','shrug','celebrate','point'].includes(key);
  state.framing=body||gesture?'full':'head';cameraView=oldView.startsWith('profile')?oldView:key==='mathaTek'?'profileLeft':'front';
  const clone=svg.cloneNode(true),p=reactionPose(key,key==='sleepy'?1.8:key==='wink'?1:key==='mathaTek'?4:1.3);
  applyFacing(clone,cameraView);
  clone.removeAttribute('id');clone.removeAttribute('data-reaction');clone.setAttribute('aria-hidden','true');clone.setAttribute('overflow','hidden');
  clone.setAttribute('viewBox',body?'-200 -200 1654 2600':gesture?'-150 80 1554 1730':'100 80 1054 1120');
  const box=clone.getAttribute('viewBox').split(' ').map(Number),bg=clone.querySelector('#background');for(const [i,attr] of ['x','y','width','height'].entries())bg.setAttribute(attr,box[i]);bg.setAttribute('fill','#edf2ef');
  clone.querySelector('#torso').innerHTML=bodyRigSvg(isFloorPosture(key)?key:state.pose,artworkView(),body||gesture);
  const covered=state.headwear&&state.headwear!=='none'&&state.headwear!=='headband';
  const from=p.mouthFrom||p.mouth,mix=p.mouthMix??1;
  const layers={face:cameraFaceOriginal,hairBack:covered?'':hairBack[state.hair],frontHair:covered?'':hairFront[state.hair],headwearBack:headwearBackSvg(state.headwear||'none'),headwearFront:headwearSvg(state.headwear||'none'),earLeft:ears[state.ears].L,earRight:ears[state.ears].R,eyebrowGroup:browSvg(p.brows),eyeGroup:animationEyesSvg(p),noseGroup:noseSvg(state.nose),beardGroup:jawBeardSvg(p.mouth,from,mix),mouthGroup:mouthGroupMarkup(p.mouth,from,mix),moustacheGroup:moustacheSvg(state.moustache,undefined,p.mouth,from,mix),glassesGroup:glassesSvg()};
  for(const [id,art] of Object.entries(layers)){
   const layer=clone.querySelector('#'+id);layer.innerHTML=cameraMarkup(id,art);layer.setAttribute('transform',reactionHeadTransform(p,id));
  }
  poseChunniDrape({headwearBack:clone.querySelector('#headwearBack'),headwearFront:clone.querySelector('#headwearFront')},p,p.postureOffset||0);
  poseProfileWaist(clone.querySelector('#torso'),p);
  if(key==='walk')poseWalking(.26,clone);
  if(key==='dance')poseDanceSteps(1.3,clone);
  if(key!=='walk'&&!p.matha)setBodyArmPose(p.arms||restingBodyPose(),p.hands||{},clone);
  const ns='http://www.w3.org/2000/svg',crop=document.createElementNS(ns,'clipPath'),rect=document.createElementNS(ns,'rect');crop.id='animationPosterCrop';for(const [i,attr] of ['x','y','width','height'].entries())rect.setAttribute(attr,box[i]);crop.append(rect);clone.querySelector('defs').append(crop);const art=document.createElementNS(ns,'g');art.setAttribute('clip-path','url(#animationPosterCrop)');for(const child of [...clone.children])if(child.tagName.toLowerCase()!=='defs')art.append(child);clone.append(art);
  const ids=new Map();for(const el of clone.querySelectorAll('[id]')){const id=el.id;ids.set(id,'anim-'+index+'-'+id);el.id=ids.get(id);}
  for(const el of [clone,...clone.querySelectorAll('*')])for(const attr of [...el.attributes]){
   const value=attr.value.replace(/url\(#([^)]*)\)/g,(_,id)=>'url(#'+(ids.get(id)||id)+')');
   if(value!==attr.value)el.setAttribute(attr.name,value);
  }
  return clone;
 }finally{state.framing=oldFrame;cameraView=oldView;}
}
function drawAnimationPosters(){
 const revision=++animationPosterRevision,cards=[...document.querySelectorAll('[data-animation]')];let cursor=0;
 const paint=()=>{
  if(revision!==animationPosterRevision||libraryMode!=='animations')return;
  for(let n=0;n<2&&cursor<cards.length;n++,cursor++){
   const card=cards[cursor];
   try{card.querySelector('.animation-poster').replaceChildren(animationPoster(card.dataset.animation,cursor));}
   catch(error){console.error('Animation preview failed:',card.dataset.animation,error);card.querySelector('.animation-poster').textContent='Preview unavailable';}
  }
  if(cursor<cards.length)requestAnimationFrame(paint);
 };
 paint();
}
const animationTab=document.createElement('button');animationTab.id='animationsMode';animationTab.type='button';animationTab.setAttribute('role','tab');animationTab.setAttribute('aria-selected','false');animationTab.textContent='Animations';
animationTab.onclick=()=>switchStudioMode('animations');document.querySelector('.studio-switch').append(animationTab);
const animationPanel=document.createElement('section');animationPanel.id='animationPanel';animationPanel.hidden=true;animationPanel.setAttribute('aria-label','Character animations');
animationPanel.innerHTML='<h2 class="animation-heading">Bring your character to life</h2><a href="animation-grid.html">Animation master review</a><p class="animation-subtitle">Choose a pose preview to play it with your character. Use Bust only for expressions, Bust & hands for gestures, or Full body for movement.</p><div class="animation-framing" role="group" aria-label="Animation framing"><button type="button" data-animation-framing="bust" aria-pressed="true">Bust only</button><button type="button" data-animation-framing="upper" aria-pressed="false">Bust & hands</button><button type="button" data-animation-framing="full" aria-pressed="false">Full body</button></div><div class="animation-grid" role="group" aria-label="Choose animation"></div><div class="animation-transport"><button id="animationPlay" type="button">▶ Play</button><button id="animationStop" type="button">■ Reset</button><label><input type="checkbox" id="animationLoop" checked> Loop</label></div><p class="animation-status" id="animationStatus" role="status">Select an animation to preview it.</p><div class="animation-navigation"><button id="animationBack" type="button">← Back to character</button></div>';
document.querySelector('.customizer').append(animationPanel);
for(const b of document.querySelectorAll('[data-animation-framing]'))b.onclick=()=>{animationFraming=b.dataset.animationFraming;applyAnimationFraming();render();};
for(const [key,label,icon,detail] of headshotAnimations){
 const b=document.createElement('button');b.type='button';b.className='animation-card';b.dataset.animation=key;b.setAttribute('aria-pressed','false');
 b.innerHTML=`<span class="animation-poster" aria-hidden="true"></span><strong>${label}</strong><small>${detail}</small>`;b.onclick=()=>playHeadshotAnimation(key);animationPanel.querySelector('.animation-grid').append(b);
}
const navigation=document.createElement('div');navigation.className='animation-navigation';navigation.innerHTML='<button type="button" id="nextAnimations" class="next-animation">Next: Animations →</button>';document.querySelector('.customizer').append(navigation);
document.getElementById('nextAnimations').onclick=()=>switchStudioMode('animations');
document.getElementById('animationBack').onclick=()=>switchStudioMode('characters');
// Pausing preserves the current pose; reset restores the original character.
reaction.pausedAt=0;
document.getElementById('animationPlay').onclick=()=>{
 if(reaction.playing){reaction.pausedAt=performance.now()-reaction.started;reaction.playing=false;cancelAnimationFrame(reaction.raf);syncAnimationPlayback(false);document.getElementById('animationPlay').textContent='▶ Resume';document.getElementById('animationStatus').textContent='Paused';}
 else if(reaction.pausedAt){reaction.started=performance.now()-reaction.pausedAt;reaction.pausedAt=0;reaction.playing=true;reaction.raf=requestAnimationFrame(reactionTick);syncAnimationPlayback(true);}
 else playHeadshotAnimation(chosenAnimation);
};
document.getElementById('animationStop').onclick=()=>{reaction.pausedAt=0;stopDemo();document.getElementById('animationStatus').textContent='Reset · choose an animation or press Replay';};
// Check once-per-cycle completion in the existing single animation scheduler.
const originalReactionTick=reactionTick;
reactionTick=function(now){
 if(libraryMode==='animations'&&reaction.playing&&!document.getElementById('animationLoop').checked&&now-reaction.started>=(reaction.key==='mathaTek'?animationDuration(reaction.key):3.6)*1000){stopDemo();reaction.pausedAt=0;document.getElementById('animationStatus').textContent='Finished · press Replay to watch again';return;}
 originalReactionTick(now);
};

// Scene previews share the existing character art and pose functions.
// Each actor owns a state snapshot and a namespaced SVG; editor state stays independent.
const sceneLocations=window.UMTO_SCENES||{};
const sceneActions={talk:'Talking',listen:'Listening',smile:'Smiling',wave:'Waving',explain:'Explaining',laugh:'Laughing',walk:'Walking in place',dance:'Happy dance',celebrate:'Celebrating',sit:'Cross-legged sitting',kneel:'Kneeling',sad:'Sad',surprise:'Surprised',angry:'Angry',worried:'Worried',confused:'Confused',calm:'Calm',determined:'Determined',proud:'Proud',shy:'Shy',fear:'Afraid',delight:'Delighted',relief:'Relieved',skeptical:'Skeptical',curious:'Curious',embarrassed:'Embarrassed',disgust:'Disgusted',astonished:'Astonished',pout:'Pouting',explainLeft:"Explain · left hand",explainRight:"Explain · right hand",explainAlternate:"Explain · alternate",explainGentle:"Explain · gently",explainEmphasis:"Explain · emphasize",explainCompare:"Explain · compare",explainCount:"Explain · count",explainPresent:"Explain · present",explainHeart:"Explain · sincerely"};
const scene={location:'living',cast:[],nodes:[],playing:false,raf:0,started:0,elapsed:.9,lastPaint:0,alternate:true};
const sceneStorageKey='anitoons-scene-v1',sceneNS='http://www.w3.org/2000/svg';
const sceneTab=document.createElement('button');sceneTab.id='scenesMode';sceneTab.type='button';sceneTab.setAttribute('role','tab');sceneTab.setAttribute('aria-selected','false');sceneTab.textContent='Scenes';document.querySelector('.studio-switch').append(sceneTab);
const scenePanel=document.createElement('section');scenePanel.id='scenePanel';scenePanel.hidden=true;scenePanel.setAttribute('aria-label','Scene builder');
scenePanel.innerHTML='<h2 class="animation-heading">Build a little world</h2><p class="animation-subtitle">Choose a place, add your cast, and preview their actions together.</p><h3>Choose a setting</h3><div id="sceneLocations" class="scene-locations"></div><div class="scene-cast-heading"><h3>Your cast <span id="sceneCastCount"></span></h3><button type="button" id="sceneAdd">+ Add character</button></div><div id="sceneCast"></div><label class="scene-alternate"><input type="checkbox" id="sceneAlternate" checked> Take turns talking</label><div class="scene-controls"><button type="button" id="scenePlay">▶ Play scene</button><button type="button" id="sceneReset">Reset actions</button><button type="button" id="sceneSaveImage">Save picture</button><button type="button" id="sceneSaveSvg">Save SVG</button></div><p class="scene-note" id="sceneStatus" role="status">Arrange up to four characters. Talking is a silent motion preview.</p>';
document.querySelector('.customizer').append(scenePanel);
const sceneMount=document.createElement('div');sceneMount.id='sceneMount';sceneMount.className='scene-stage';sceneMount.hidden=true;
sceneMount.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" id="sceneCanvas" viewBox="0 0 1280 800" role="img" aria-label="Animated scene with multiple characters"><g id="sceneBackground"></g><g id="sceneActors"></g></svg>';
document.getElementById('previewMount').append(sceneMount);
const sceneCanvas=document.getElementById('sceneCanvas');
const sceneStyle=document.createElement('style');sceneStyle.textContent=`
.designs[data-feature="bodyType"] .design{aspect-ratio:.7;border-radius:15px;padding:6px}.designs[data-feature="bodyType"] .design svg{height:86%}.designs[data-feature="bodyType"] .design span{margin:0;font-weight:600}
.scene-stage{width:100%;aspect-ratio:16/10;overflow:hidden;border-radius:22px;background:#e9e3d9}.scene-stage>svg{display:block;width:100%;height:100%}.scene-screen .camera-row,.scene-screen .previewbar,.scene-screen .expressions,.scene-screen .reactionControl,.scene-screen #saveStatus,.scene-screen #stage{display:none!important}.scene-screen .workspace{grid-template-columns:minmax(0,1.25fr) minmax(340px,.85fr)}.scene-screen .portrait{align-self:start;position:sticky;top:18px}.scene-screen .appbar .save,.scene-screen #randomCharacter,.scene-screen #undoCharacter{display:none}.scene-locations{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.scene-location{border:1px solid #e2e4e6;background:#f7f7f5;border-radius:12px;padding:7px;font-size:11px}.scene-location svg{display:block;width:100%;height:48px;margin-bottom:5px;border-radius:7px}.scene-location[aria-pressed=true]{border-color:#2476de;background:#edf3ff;box-shadow:0 0 0 1px #2476de}.scene-cast-heading{display:flex;align-items:center;justify-content:space-between;margin-top:15px}.scene-cast-heading h3{margin:0}.scene-cast-heading span{font-size:11px;color:#777}.scene-cast-heading button,.scene-controls button{border:1px solid #dce1e8;background:white;border-radius:10px;padding:10px 12px;font-size:12px}.scene-cast-card{border:1px solid #e4e7eb;border-radius:14px;padding:12px;margin:10px 0;background:#fafbf9}.scene-cast-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}.scene-cast-top strong{font-size:12px;flex:1}.scene-cast-top button{border:0;background:transparent;color:#727b83;font-size:11px}.scene-cast-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.scene-cast-grid label{display:block;font-size:10px;color:#65717b}.scene-cast-grid select{display:block;width:100%;min-width:0;margin-top:4px;background:white;border:1px solid #dce1e4;border-radius:8px;padding:8px 5px;color:#25313c;font:inherit;font-size:12px}.scene-cast-grid .scene-character{grid-column:1/-1}.scene-alternate{display:flex;align-items:center;gap:7px;font-size:12px;margin:17px 0}.scene-controls{display:flex;gap:8px;flex-wrap:wrap;border-top:1px solid #e3e7eb;padding-top:16px}.scene-controls #scenePlay{background:#2476de;color:white;border-color:#2476de}.scene-note{font-size:11px;color:#737c84;line-height:1.5}.scene-stage[hidden],#scenePanel[hidden]{display:none}@media(max-width:700px){.scene-stage{border-radius:0;min-height:240px}.scene-screen .portrait{position:static}.scene-screen .workspace{display:flex}.scene-locations{grid-template-columns:repeat(3,1fr)}}`;
document.head.append(sceneStyle);
function sceneBackgroundSvg(key){
 const entry=sceneLocations[key]||sceneLocations.living||Object.values(sceneLocations)[0];
 return entry?entry.svg:'<rect width="1280" height="800" fill="#e9e3d9"/>';
}

for(const [key,p] of Object.entries(sceneLocations)){
 const b=document.createElement('button');b.type='button';b.className='scene-location';b.dataset.sceneLocation=key;b.innerHTML=`<svg viewBox="0 0 1280 800" aria-hidden="true">${sceneBackgroundSvg(key)}</svg><span>${p.label}</span>`;b.onclick=()=>{scene.location=key;drawSceneBackground();persistScene();};document.getElementById('sceneLocations').append(b);
}
function drawSceneBackground(){document.getElementById('sceneBackground').innerHTML=sceneBackgroundSvg(scene.location);for(const b of document.querySelectorAll('[data-scene-location]'))b.setAttribute('aria-pressed',String(b.dataset.sceneLocation===scene.location));}
function sceneWithState(actor,fn){
 const before={...state},oldView=cameraView;
 try{Object.assign(state,actor.appearance,{framing:'full',visualStyle:normalizeVisualStyle(actor.appearance.visualStyle)});state.eyeStyle=normalizeEyeStyle(state.eyeStyle,'',state.bodyType);state.mouthStyle=normalizeMouthStyle(state.mouthStyle,'',state.bodyType);cameraView=actor.view;return fn();}
 finally{Object.assign(state,before);cameraView=oldView;}
}
function scenePreset(id){return [...premadeCharacters,...characterBasePresets,...archivedCharacterPresets,...readCharacterLibrary()].find(p=>p.id===id);}
function newSceneActor(id,index){
 let appearance;if(id==='current')appearance=JSON.parse(JSON.stringify(state));else{const p=scenePreset(id)||premadeCharacters[0];appearance={...freshCharacterDefaults,...p.changes};}
 return {id,appearance,view:index%2?'left':'right',action:'talk',position:50};
}
function remapSceneRefs(root,prefix){
 const ids=new Set();
 for(const el of [root,...root.querySelectorAll('[id]')])if(el.id){
  if(!el.id.startsWith(prefix))el.id=prefix+el.id;
  if(ids.has(el.id)&&el.closest('defs'))el.remove();else ids.add(el.id);
 }
 for(const el of [root,...root.querySelectorAll('*')])for(const attr of [...el.attributes])if(attr.value.includes('url(#'))el.setAttribute(attr.name,attr.value.replace(/url\(#([^)]*)\)/g,(_,id)=>`url(#${id.startsWith(prefix)?id:prefix+id})`));
}
function createSceneActor(actor,index){
 const oldFrame=svg.dataset.animationFrame;
 let copy;
 try{delete svg.dataset.animationFrame;sceneWithState(actor,()=>{applyColours(true);if(isFloorPosture(actor.action))document.getElementById('torso').innerHTML=bodyRigSvg(actor.action,artworkView(),true);copy=svg.cloneNode(true);});}
 finally{if(oldFrame!==undefined)svg.dataset.animationFrame=oldFrame;else delete svg.dataset.animationFrame;applyColours(true);}
 copy.removeAttribute('id');copy.removeAttribute('data-reaction');copy.setAttribute('viewBox','-130 -180 1514 2480');copy.setAttribute('overflow','visible');copy.setAttribute('aria-label',actor.id==='current'?'Your character':scenePreset(actor.id)?.name||'Character');copy.querySelector('#background')?.remove();
 const prefix=`sceneActor${index}-`;
 for(const e of copy.querySelectorAll('[id]')){e.dataset.sceneLayer=e.id;e.id=prefix+e.id;}
 for(const style of copy.querySelectorAll('style'))style.textContent=style.textContent.split('.designs')[0];
 remapSceneRefs(copy,prefix);
 const scope={querySelector:s=>copy.querySelector(s.replace(/#torso/g,'[data-scene-layer="torso"]')),querySelectorAll:s=>copy.querySelectorAll(s.replace(/#torso/g,'[data-scene-layer="torso"]'))};
 return {svg:copy,scope,prefix,faceKey:'',layers:Object.fromEntries([...copy.querySelectorAll('[data-scene-layer]')].map(e=>[e.dataset.sceneLayer,e]))};
}
function layoutSceneActors(){
 const n=scene.cast.length,scale=n===1?1:n===2?.96:n===3?.81:.68;
 const positions=n===1?[640]:n===2?[365,915]:n===3?[240,640,1040]:[160,480,800,1120];
 for(const [i,node] of scene.nodes.entries()){
  const height=700*scale,width=460*scale,cx=positions[i]+(scene.cast[i].position-50)*2;
  for(const [a,v] of Object.entries({x:cx-width/2,y:720-681*scale,width,height}))node.svg.setAttribute(a,v);
 }
}
function rebuildSceneCast(){
 scene.nodes=scene.cast.map(createSceneActor);document.getElementById('sceneActors').replaceChildren(...scene.nodes.map(n=>n.svg));layoutSceneActors();paintScene(scene.elapsed);
}
function paintSceneActorFace(node,p){
 fitMathaHeadwear(p,node.layers.headwearFront);
 poseProfileWaist(node.layers.torso,p);
 const eyesKey=[p.eyes,Math.round((p.gazeX||0)/3),Math.round((p.gazeY||0)/3),p.wink].join(':');
 const cache=node.faceParts||(node.faceParts={});
 const update=(id,key,art)=>{if(cache[id]===key)return;node.layers[id].innerHTML=cameraMarkup(id,art());remapSceneRefs(node.layers[id],node.prefix);cache[id]=key;};
 update('eyeGroup',eyesKey,()=>animationEyesSvg(p));
 update('eyebrowGroup',p.brows,()=>browSvg(p.brows));
 const step=Math.round((p.mouthMix??1)*12)/12,from=step===1?p.mouth:(p.mouthFrom||p.mouth),mouthKey=[p.mouth,from,step].join(':');
 update('mouthGroup',mouthKey,()=>mouthGroupMarkup(p.mouth,from,step));
 update('beardGroup',mouthKey,()=>jawBeardSvg(p.mouth,from,step));
 update('moustacheGroup',mouthKey,()=>moustacheSvg(state.moustache,undefined,p.mouth,from,step));
 for(const id of reactionHeadIds)node.layers[id]?.setAttribute('transform',reactionHeadTransform(p,id));
 poseChunniDrape(node.layers,p,p.postureOffset||0);
}
function paintScene(seconds){
 const turn=2.4,elapsed=seconds%turn;
 const talkers=scene.cast.map((a,i)=>a.action==='talk'?i:-1).filter(i=>i>=0),speaker=talkers.length?talkers[Math.floor(seconds/turn)%talkers.length]:-1;
 for(const [i,actor] of scene.cast.entries())sceneWithState(actor,()=>{
  const node=scene.nodes[i];if(!node)return;
  const t=seconds+i*.23,action=actor.action,active=action!=='talk'||!scene.alternate||speaker===i;
  const p=action==='talk'&&scene.alternate&&active
   ? reactionPose(actor.view.startsWith('profile')?'talk':'explain',elapsed,turn,turn)
   : reactionPose(action==='talk'?(active?(actor.view.startsWith('profile')?'talk':'explain'):'smile'):action,t);
  if(action==='talk'&&active)Object.assign(p,UmtoMotion.speechPose(['closed','EE','A','O','EE','MBP'],t,7));
  if(action==='walk')poseWalking(t,node.scope);
  if(action==='dance')poseDanceSteps(t,node.scope);
  if(action!=='walk')setBodyArmPose(p.arms||restingBodyPose(),p.hands||{},node.scope);
  paintSceneActorFace(node,p);
  // New hand shapes reference this actor's own skin gradient.
  for(const el of node.svg.querySelectorAll('[data-hand-action]'))remapSceneRefs(el,node.prefix);
 });
}
function sceneTick(now){
 if(!scene.playing||libraryMode!=='scenes')return;
 // Use the display's animation frame clock, rather than skipping alternate frames.
 if(!scene.lastPaint||now-scene.lastPaint>=8){scene.elapsed=(now-scene.started)/1000;paintScene(scene.elapsed);scene.lastPaint=now;}
 scene.raf=requestAnimationFrame(sceneTick);
}
function pauseScene(){scene.playing=false;if(scene.raf)cancelAnimationFrame(scene.raf);scene.raf=0;document.getElementById('scenePlay').textContent='▶ Play scene';}
function persistScene(){try{localStorage.setItem(sceneStorageKey,JSON.stringify({version:1,location:scene.location,cast:scene.cast,alternate:scene.alternate}));}catch{document.getElementById('sceneStatus').textContent='Scene preview works, but this browser could not save it.';}}
function drawSceneCastControls(){
 const root=document.getElementById('sceneCast');root.replaceChildren();
 const all=[{id:'current',name:'Current character'},...characterBasePresets,...premadeCharacters,...readCharacterLibrary()];
 for(const [i,actor] of scene.cast.entries()){
  const card=document.createElement('div');card.className='scene-cast-card';
  const top=document.createElement('div');top.className='scene-cast-top';const title=document.createElement('strong');title.textContent=`Character ${i+1}`;top.append(title);
  const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.disabled=scene.cast.length===1;remove.setAttribute('aria-label',`Remove character ${i+1}`);remove.onclick=()=>{pauseScene();scene.cast.splice(i,1);drawSceneCastControls();rebuildSceneCast();persistScene();};top.append(remove);card.append(top);
  const grid=document.createElement('div');grid.className='scene-cast-grid';
  const select=(label,field,options)=>{
   const wrap=document.createElement('label');wrap.textContent=label;const input=document.createElement('select');input.setAttribute('aria-label',`${label} for character ${i+1}`);
   for(const [value,text] of options){const option=document.createElement('option');option.value=value;option.textContent=text;input.append(option);}input.value=field==='bodyType'?(actor.appearance.bodyType||'male'):field==='visualStyle'?normalizeVisualStyle(actor.appearance.visualStyle):actor[field];
   input.onchange=()=>{pauseScene();if(field==='id'){Object.assign(actor,{...newSceneActor(input.value,i),view:actor.view,action:actor.action,position:actor.position});drawSceneCastControls();}else if(field==='bodyType')actor.appearance.bodyType=input.value;else if(field==='visualStyle')actor.appearance.visualStyle=normalizeVisualStyle(input.value);else actor[field]=input.value;rebuildSceneCast();persistScene();};wrap.append(input);grid.append(wrap);return wrap;
  };
  const options=all.map(p=>[p.id,p.name+(p.country?' · '+p.country:'')]);
  if(!options.some(([id])=>id===actor.id)&&archivedCharacterPresets.some(p=>p.id===actor.id))options.push([actor.id,scenePreset(actor.id).name+' · existing scene']);
  select('Character','id',options).className='scene-character';
  select('Action','action',Object.entries(sceneActions));select('Facing','view',[['profileRight','Right profile'],['right','Right ¾'],['front','Front'],['left','Left ¾'],['profileLeft','Left profile']]);const baseOptions=Object.entries(catalogs.bodyType);
  if(actor.appearance.bodyType&&!Object.hasOwn(catalogs.bodyType,actor.appearance.bodyType))baseOptions.unshift([actor.appearance.bodyType,'Existing proportions']);
  select('Character base','bodyType',baseOptions);select('Visual style','visualStyle',Object.entries(CHARACTER_VISUAL_STYLES));
  const label=document.createElement('label');label.textContent='Move left / right';label.className='scene-character';const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=100;slider.value=actor.position;slider.setAttribute('aria-label',`Position for character ${i+1}`);slider.style.width='100%';slider.oninput=()=>{actor.position=+slider.value;layoutSceneActors();persistScene();};label.append(slider);grid.append(label);
  if(actor.id==='current'){const refresh=document.createElement('button');refresh.type='button';refresh.textContent='Use latest customizations';refresh.onclick=()=>{pauseScene();actor.appearance=JSON.parse(JSON.stringify(state));rebuildSceneCast();persistScene();};grid.append(refresh);}
  card.append(grid);root.append(card);
 }
 document.getElementById('sceneCastCount').textContent=`${scene.cast.length} / 4`;document.getElementById('sceneAdd').disabled=scene.cast.length>=4;
}
function initializeScene(){
 if(scene.cast.length)return;
 try{const saved=JSON.parse(localStorage.getItem(sceneStorageKey)||'null');if(saved&&saved.version===1&&sceneLocations[saved.location]&&Array.isArray(saved.cast)&&saved.cast.length>0&&saved.cast.length<=4){
  scene.location=saved.location;scene.alternate=saved.alternate!==false;
  scene.cast=saved.cast.filter(a=>a&&sceneActions[a.action]&&Object.hasOwn(cameraDirections,a.view)&&a.appearance&&typeof a.appearance==='object').map((a,i)=>{
   const fresh=newSceneActor(a.id,i);for(const [key,value] of Object.entries(a.appearance))if(Object.hasOwn(freshCharacterDefaults,key)&&typeof value===typeof freshCharacterDefaults[key])fresh.appearance[key]=value;
   fresh.appearance.eyeStyle=normalizeEyeStyle(fresh.appearance.eyeStyle,scenePreset(a.id)?.category,fresh.appearance.bodyType);
   fresh.appearance.mouthStyle=normalizeMouthStyle(fresh.appearance.mouthStyle,scenePreset(a.id)?.category,fresh.appearance.bodyType);
   return {...fresh,action:a.action,view:a.view,position:Math.max(0,Math.min(100,Number(a.position)||50))};
  });
 }}catch{}
 if(!scene.cast.length)scene.cast=[newSceneActor('current',0),newSceneActor('adult-harpreet',1)];
 // Use a known preset if a historical ID no longer exists.
 for(const a of scene.cast)if(a.id!=='current'&&!scenePreset(a.id)){const first=premadeCharacters[0];a.id=first.id;}
 document.getElementById('sceneAlternate').checked=scene.alternate;drawSceneCastControls();drawSceneBackground();rebuildSceneCast();
}
const characterStudioSwitch=switchStudioMode;
switchStudioMode=function(mode){
 pauseScene();characterStudioSwitch(mode==='scenes'?'scenes':mode);
 const inScene=mode==='scenes';if(inScene)libraryMode='scenes';
 document.querySelector('.app').classList.toggle('scene-screen',inScene);scenePanel.hidden=!inScene;sceneMount.hidden=!inScene;sceneTab.setAttribute('aria-selected',String(inScene));
 if(inScene){for(const id of ['charactersMode','sikhCharactersMode','customizeMode','animationsMode'])document.getElementById(id).setAttribute('aria-selected','false');document.getElementById('characterLibrary').hidden=true;document.getElementById('nextAnimations').hidden=true;initializeScene();}
};
sceneTab.onclick=()=>switchStudioMode('scenes');
document.getElementById('sceneAdd').onclick=()=>{if(scene.cast.length>=4)return;pauseScene();scene.cast.push(newSceneActor(premadeCharacters[(scene.cast.length*7)%premadeCharacters.length].id,scene.cast.length));drawSceneCastControls();rebuildSceneCast();persistScene();};
document.getElementById('sceneAlternate').onchange=e=>{scene.alternate=e.target.checked;paintScene(scene.elapsed);persistScene();};
document.getElementById('scenePlay').onclick=()=>{if(scene.playing)pauseScene();else{scene.playing=true;scene.started=performance.now()-scene.elapsed*1000;scene.lastPaint=0;document.getElementById('scenePlay').textContent='Ⅱ Pause scene';scene.raf=requestAnimationFrame(sceneTick);}};
document.getElementById('sceneReset').onclick=()=>{pauseScene();scene.elapsed=.9;rebuildSceneCast();};
document.getElementById('sceneSaveSvg').onclick=()=>saveFile(toSVGString(sceneCanvas),'anitoons-scene.svg','image/svg+xml');
document.getElementById('sceneSaveImage').onclick=()=>{
 const url=URL.createObjectURL(new Blob([toSVGString(sceneCanvas)],{type:'image/svg+xml'})),picture=new Image();picture.onload=()=>{const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=800;canvas.getContext('2d').drawImage(picture,0,0,1280,800);URL.revokeObjectURL(url);canvas.toBlob(blob=>{if(blob)saveFile(blob,'anitoons-scene.png','image/png');},'image/png');};picture.onerror=()=>{URL.revokeObjectURL(url);document.getElementById('sceneStatus').textContent='Picture export failed. Please try Save SVG.';};picture.src=url;
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseScene();});


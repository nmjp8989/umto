'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
const BODY_PROFILES={
 classic:{label:'Classic',shoulder:1,waist:1,hip:1,arm:1,leg:1,height:1,head:1,foot:1,profileDepth:.91},
 slim:{label:'Slim',shoulder:.88,waist:.76,hip:.84,arm:.82,leg:.80,height:1,head:.97,foot:.94,profileDepth:.84},
 broad:{label:'Broad',shoulder:1.19,waist:1.12,hip:1.10,arm:1.18,leg:1.10,height:1.02,head:1.02,foot:1.04,profileDepth:.96},
 rounded:{label:'Rounded',shoulder:1.10,waist:1.38,hip:1.30,arm:1.17,leg:1.23,height:.94,head:1.03,foot:1.03,profileDepth:1.04},
 fullBelly:{label:'Full belly',shoulder:1.09,chest:1.19,waist:1.65,hip:1.25,arm:1.13,leg:1.16,height:.98,head:1.01,foot:1,profileDepth:1.05,profileBelly:119},
 muscular:{label:'Muscular',shoulder:1.30,chest:1.35,waist:.91,hip:1.07,arm:1.36,leg:1.18,height:1.04,head:1,foot:1.04,profileDepth:.98,profileChest:48},
 short:{label:'Short',shoulder:1.02,waist:1.04,hip:1.04,arm:1.04,leg:1.02,height:.82,head:1.02,foot:.97,profileDepth:.94},
 tall:{label:'Tall',shoulder:.99,waist:1.04,hip:1.03,arm:.98,leg:1,height:1.14,head:.97,foot:1,profileDepth:.94},
 child:{label:'Child',shoulder:.78,waist:.82,hip:.81,arm:.76,leg:.83,height:.70,head:1.07,foot:.83,profileDepth:.91},
 toddler:{label:'Toddler',shoulder:.78,waist:.97,hip:.97,arm:.78,leg:.94,height:.50,head:.96,foot:.75,profileDepth:.99}
};

// Original IDs are retained for characters and scenes saved before bases were introduced.
const CHARACTER_BASES={
 male:{label:'Male',example:'adult-sam',profile:{...BODY_PROFILES.classic,shoulder:1.06,hip:.96}},
 xlMale:{label:'XL Male',example:'adult-marcus',profile:{...BODY_PROFILES.fullBelly,shoulder:1.21,arm:1.22,profileWaist:1.19,profileBelly:47,profileChest:14}},
 tallStout:{label:'Tall & Stout Male',example:'adult-jun',profile:{
  shoulder:1.26,chest:1.32,waist:1.28,hip:1.20,arm:1.20,leg:1.16,height:1.15,
  head:1,headDrop:25,foot:1.04,matchThreeQuarterNeck:true,
  profileDepth:1.01,profileWaist:1.19,profileChest:23,profileBelly:34,profileHeadForward:11
 }},
 tallStoutFemale:{label:'Tall & Stout Female',example:'adult-carmen',profile:{
  shoulder:1.09,chest:1.22,waist:1.19,hip:1.31,arm:1.09,leg:1.16,height:1.13,
  head:.99,headDrop:23,foot:.99,matchThreeQuarterNeck:true,
  profileDepth:1.01,profileWaist:1.16,profileChest:27,profileBelly:27,profileHeadForward:12
 }},
 boy:{label:'Boy',example:'kid-amir',profile:{...BODY_PROFILES.child,shoulder:.84}},
 baby:{label:'Baby',example:'toddler-milo',profile:{
  shoulder:.54,chest:.64,waist:.79,hip:.85,arm:.70,leg:.85,
  height:.41,head:.69,foot:.52,headDrop:23,matchThreeQuarterNeck:true,
  profileDepth:.91,profileWaist:.84,profileBelly:21,profileHeadForward:32,profileHeadDrop:12
 }},
 female:{label:'Female',example:'adult-priya',profile:{...BODY_PROFILES.classic,shoulder:.91,waist:.86,hip:1.08,arm:.88,leg:.94,height:.95}},
 xlFemale:{label:'XL Female',example:'adult-carmen',profile:{...BODY_PROFILES.rounded,shoulder:1.02,chest:1.18,waist:1.45,hip:1.40,profileWaist:1.18,profileBelly:33,profileChest:19}},
 girl:{label:'Girl',example:'kid-meher',profile:{...BODY_PROFILES.child,hip:.86,arm:.73,height:.68}}
};

function bodyShapeProfile(){return CHARACTER_BASES[state.bodyType]?.profile||BODY_PROFILES[state.bodyType]||CHARACTER_BASES.male.profile;}
// The profile has its own chest-to-back depth. Shoulder, waist, hip and
// leg proportions still come from the same body shape used in front view.
function bodyViewScale(view=artworkView(),full=state.framing==='full'){
 const profile=view==='profileLeft'||view==='profileRight';
 return (full?.94:1)*(profile?bodyShapeProfile().profileDepth:1);
}
function bodyHeight(full=state.framing==='full'){return full?bodyShapeProfile().height:1;}
function bodyHeadShift(view=artworkView()){
 const build=bodyShapeProfile();
 const profileDrop=useSideBodice(artworkView(view))?(build.profileHeadDrop??0):0;
 return (2239.36-890)*(1-bodyHeight())+(build.headDrop??0)+profileDrop;
}
function bodyHeadPivot(view=artworkView()){return 900+bodyHeadShift(view);}
function bodyHeadOffsetX(view=artworkView(),headWidth=1){
 const canonical=artworkView(view),build=bodyShapeProfile();
 if(useSideBodice(canonical))return -(build.profileHeadForward??0);
 if(!build.matchThreeQuarterNeck||canonical==='front')return 0;
 const turn=cameraDirections[canonical]||0;
 // Keep the turned facial centre over the neck after both layers are scaled.
 return (bodyCameraX(627,turn)-627)*bodyViewScale(canonical)-(cameraX(627,turn)-627)*headWidth;
}
function bodyShapeX(x,y,profile=false){
 const p=bodyShapeProfile(),anchors=[[830,1],[960,1],[1000,p.shoulder],[1210,p.chest??p.shoulder],[1400,profile?(p.profileWaist??p.waist):p.waist],[1550,p.hip],[2454,p.hip]];
 let width=anchors.at(-1)[1];
 for(let i=1;i<anchors.length;i++)if(y<=anchors[i][0]){const [a,wa]=anchors[i-1],[b,wb]=anchors[i];width=wa+(wb-wa)*UmtoMotion.smooth((y-a)/(b-a));break;}
 return 627+(x-627)*width;
}
function bodyBottomProfile(view=artworkView()){
 const p=bottomProfile(),b=bodyShapeProfile(),top=garmentTemplate();
 // Short tops and trousers meet at one hip width, then taper gradually to the knee.
 // Profile hips follow the side cut and must not inherit the front hem width.
 const hemHip=!useSideBodice(view)&&top.hem<1535?bodyShapeX(627+218+top.flare,top.hem)-627:0;
 return {...p,hip:Math.max(p.hip*b.hip,hemHip),knee:p.knee*b.leg,cuff:p.cuff*b.leg};
}
function bodyAnkleX(pose=state.pose){return (100+(pose==='wide'?70:pose==='straight'?-15:12))*bodyShapeProfile().hip;}


const BODY_RIG=Object.freeze({shoulderX:259,shoulderY:1053,upperArm:230,forearm:228,hipY:1450,kneeY:1830,ankleY:2190});

function shoulderSocketX(side){
 const b=bodyShapeProfile();
 const extra=UmtoMotion.clamp((b.waist-b.shoulder)*66,0,24);
 return bodyShapeX(627+side*BODY_RIG.shoulderX,BODY_RIG.shoulderY)+side*extra;
}
function bodyCameraX(x,turn){
 const u=x-627,quarter=wovenThreeQuarter();
 return turn?627+turn*52+(quarter?.78:.84)*u-turn*(quarter?.34:.20)*(Math.sqrt(u*u+6400)-80):x;
}
function bodySurfaceProjection(view){
 const turn=cameraDirections[view]||0,profile=useSideBodice(view),build=bodyShapeProfile();
 const neckOffset=profile?bodyHeadOffsetX(view)/bodyViewScale(view):0;
 const torsoDepth=(y,start,peak,end)=>UmtoMotion.smooth(y<=peak?(y-start)/(peak-start):(end-y)/(end-peak));
 return (x,y)=>{
  const front=profile?UmtoMotion.clamp((690-x)/245):0;
  // Round the belly above the waistband and let the cloth return inward at the hem.
  const belly=(build.profileBelly??0)*UmtoMotion.smooth(torsoDepth(y,1075,1280,1560));
  const chest=build.profileChest?build.profileChest*torsoDepth(y,1020,1155,1320):0;
  const neck=neckOffset*UmtoMotion.smooth((1030-y)/140);
  return bodyCameraX(bodyShapeX(x,y,profile),turn)-front*(belly+chest)+neck;
 };
}
function bodySurfaceSvg(art,view,mapY=y=>y,shiftX=()=>0){
 const counts={M:2,L:2,H:1,V:1,C:6,Q:4,S:4,T:2,Z:0};
 const surfaceX=bodySurfaceProjection(view),project=(x,y)=>surfaceX(x,y)+shiftX(x,y);
 return art.replace(/ d="([^"]+)"/g,(_,path)=>{
  const tokens=path.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?/g)||[];let cmd='',i=0,x=627,y=1000,out=[];
  while(i<tokens.length){
   if(/^[a-zA-Z]$/.test(tokens[i])){cmd=tokens[i++];if(cmd==='Z'){out.push('Z');continue;}}
   const n=counts[cmd];if(!n){if(i<tokens.length)i++;continue;}
   const values=tokens.slice(i,i+n).map(Number);i+=n;
   if(cmd==='H'){x=values[0];out.push('L',project(x,y),mapY(y));}
   else if(cmd==='V'){y=values[0];out.push('L',project(x,y),mapY(y));}
   else {out.push(cmd);for(let j=0;j<n;j+=2)out.push(project(values[j],values[j+1]),mapY(values[j+1]));x=values[n-2];y=values[n-1];}
  }
  return ' d="'+out.join(' ')+'"';
 }).replace(/<(?:circle|ellipse)\b[^>]*>/g,tag=>{const cx=tag.match(/ cx="([\d.-]+)"/),cy=tag.match(/ cy="([\d.-]+)"/);return cx&&cy?tag.replace(cx[0],` cx="${project(+cx[1],+cy[1])}"`).replace(cy[0],` cy="${mapY(+cy[1])}"`):tag;});
}


// Ink the union of moving shapes, not each separate limb: crisp edges without joint seams.
function silhouetteInk(id,radius){
 return `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%">
  <feMorphology in="SourceAlpha" operator="dilate" radius="${radius}" result="edge"/>
  <feFlood flood-color="${characterStyle().ink}"/><feComposite in2="edge" operator="in"/>
  <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
}
function bodyInkDefs(){
 const {outline}=characterStyle();
 return '<defs>'+silhouetteInk('sharedBodyInk',outline.body*(garmentDesign().wovenSuit?.84:1))+silhouetteInk('armInk',outline.arm*(garmentDesign().wovenSuit?.89:1))+'</defs>';
}
// Folded floor poses retain the normal head, upper-body joints and wardrobe.
const FLOOR_POSTURES=Object.freeze({sit:510,kneel:355});
function isFloorPosture(key){return Object.hasOwn(FLOOR_POSTURES,key);}
function floorPostureOffset(key){return (FLOOR_POSTURES[key]||0)*bodyHeight();}
// The pelvis bears weight at the back. The near shin crosses the lap and
// conceals the far ankle, leaving just the far toe visible near the knee.
function profileSeatedLeg(near,colour,b,waistY){
 const p=bodyBottomProfile(),skin=state.skinColour;
 const fill=near?colour:bodyShade(colour==='url(#skinFill)'?skin:colour,.16);
 const hip=`M541 ${waistY} Q660 ${waistY-8} 690 ${waistY+41}`;
 const seat=hip+' C696 1501 732 1574 743 1656 C753 1714 735 1758 685 1759 L616 1759 C551 1758 510 1747 459 1740';
 const outline=seat+' L325 1746 C253 1750 198 1736 194 1689 C190 1648 222 1609 278 1590 C353 1566 421 1570 477 1556 Q516 1516 541 '+waistY+'Z';
 const shoeScale=.64*b.foot;
 const shoe=near?`<g data-rig-foot transform="translate(489 1677) rotate(-6) scale(${shoeScale} .46)">${sideShoeSvg(garmentDesign().jutti)}</g>`
  :`<g data-rig-foot transform="translate(279 1689) scale(${-shoeScale} .49)">${sideShoeSvg(garmentDesign().jutti)}</g>`;
 const shorts=p.length?rigFill(hip+' C701 1511 719 1549 731 1593 Q648 1623 510 1649 L441 1570 Q508 1533 541 '+waistY+'Z',near?state.trouserColour:bodyShade(state.trouserColour,.13)):'';
 const shin=near?rigFill('M200 1696 C224 1669 264 1657 319 1657 Q402 1659 488 1668 Q506 1698 502 1723 Q404 1744 315 1745 C248 1747 210 1731 200 1696Z',fill)+rigDetail('M223 1682 C282 1645 387 1664 488 1668 M488 1669 Q502 1695 502 1723',3.4):'';
 // The far thigh is foreshortened and rests slightly further into the
 // page; its underside still meets the same supporting plane.
 const depth=near?'':'translate(627 1759) scale(.83 .96) translate(-627 -1759)';
 return `<g data-rig-leg="${near?1:-1}" transform="translate(627 0) scale(${b.hip} 1) translate(-627 0) ${depth}">${rigFill(outline,fill)}${shorts}${shoe}${shin}</g>`;
}
function profileKneelingLeg(near,colour,b,waistY){
 const x=near?0:31,y=near?0:-18,shade=near?colour:bodyShade(colour,.14);
 // Start the thigh inside the garment, in the folded leg's coordinate system.
 // The hip follows the torso while the drawn knee and shoe stay on the floor.
 const hip=`M555 ${waistY} Q648 ${waistY-8} 686 ${waistY+26} Q712 ${waistY+79} 699 1496`;
 const innerHip=`Q524 1408 555 ${waistY}Z`;
 const outline='Q703 1566 615 1638 L812 1669 Q848 1678 838 1720 Q830 1754 781 1753 L454 1752 Q358 1750 348 1691 C338 1610 432 1534 485 1464';
 const shortsEdge='Q704 1558 611 1641 L470 1613 L449 1534';
 const trouser=`${hip} ${outline} ${innerHip}`,thigh=`${hip} ${shortsEdge} ${innerHip}`;
 const seam='M378 1676 Q409 1646 484 1651 Q620 1683 753 1698';
 const shoe=`<g data-rig-foot transform="translate(791 1697) scale(${.79*b.foot} .51)">${sideShoeSvg(garmentDesign().jutti)}</g>`;
 return `<g data-rig-leg="${near?1:-1}" transform="translate(${x} ${y}) translate(627 0) scale(${b.hip} 1) translate(-627 0)">${shoe}${rigFill(trouser,shade)}${bodyBottomProfile().length?rigFill(thigh,state.trouserColour):''}${rigDetail(seam,4)}</g>`;
}
function profileArmSvg(side,view){
 const art=rigArmSvg(side,view);
 if(!view.startsWith('profile'))return art;
 const turn=cameraDirections[view];
 const socket=bodyCameraX(shoulderSocketX(side),turn);
 const target=bodyCameraX(627,turn)+(view==='profileLeft'?64:0)+side*18;
 return `<g transform="translate(${target-socket} 0)">${art}</g>`;
}
function useSideBodice(view){
 return view==='profileLeft';
}
function groundContactShadowSvg(pose,view,floor=false){
 const style=normalizeVisualStyle(state.visualStyle);
 const b=bodyShapeProfile(),turn=cameraDirections[view]||0;
 const fill=style==='storybook'?'#4a2b22':style==='farside'?'#2c241d':style==='sundayComics'?'#25171b':style==='cinematic'?'#161428':style==='clearLine'?'#252633':'#102b42';
 const ambientOp=style==='clearLine'?'.11':style==='storybook'?'.16':style==='sundayComics'?'.20':style==='cinematic'?'.18':'.15';
 const coreOp=style==='clearLine'?'.10':style==='storybook'?'.22':style==='sundayComics'?'.24':style==='cinematic'?'.24':'.18';
 if(floor){
  const seated=pose==='sit';
  const cx=view==='profileLeft'?(seated?495:595):bodyCameraX(627,turn);
  const rx=Number(((seated?325:245)*b.hip).toFixed(1)),ry=seated?25:22;
  let art=`<g data-ground-shadow="${style}"><ellipse cx="${cx.toFixed(1)}" cy="2239.36" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${ambientOp}"/>`+
   `<ellipse cx="${cx.toFixed(1)}" cy="2239.36" rx="${Number((rx*.68).toFixed(1))}" ry="${Math.round(ry*.55)}" fill="${fill}" opacity="${coreOp}"/>`;
  if(style==='farside'){
   const ink=characterStyle().ink,ticks=[];
   for(let x=cx-rx*.56;x<=cx+rx*.56;x+=28)ticks.push(`M${x.toFixed(1)} 2234 l-14 10`);
   art+=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" opacity=".30"/>`;
  }
  return art+'</g>';
 }
 const p=bodyBottomProfile(view),ankle=bodyAnkleX(pose),origin=bodyCameraX(627,turn);
 const footX=side=>{
  const s=(bodyCameraX(627+side*p.hip,turn)-origin)/p.hip;
  return (view==='profileLeft'?origin-s*ankle*.44:origin)+s*ankle;
 };
 const lx=footX(-1),rxFoot=footX(1),cx=(lx+rxFoot)/2,span=Math.abs(rxFoot-lx);
 const ambientRx=Number(Math.max(225,span*.5+148*b.foot).toFixed(1));
 const soleRx=Number((86*b.foot).toFixed(1));
 let art=`<g data-ground-shadow="${style}"><ellipse cx="${cx.toFixed(1)}" cy="2239.36" rx="${ambientRx}" ry="25" fill="${fill}" opacity="${ambientOp}"/>`;
 if(style!=='clearLine'||span>28){
  art+=`<ellipse cx="${lx.toFixed(1)}" cy="2239.36" rx="${soleRx}" ry="13.5" fill="${fill}" opacity="${coreOp}"/>`;
  if(Math.abs(rxFoot-lx)>24)art+=`<ellipse cx="${rxFoot.toFixed(1)}" cy="2239.36" rx="${soleRx}" ry="13.5" fill="${fill}" opacity="${coreOp}"/>`;
 }
 if(style==='farside'){
  const ink=characterStyle().ink,ticks=[];
  for(let x=cx-ambientRx*.62;x<=cx+ambientRx*.62;x+=26)ticks.push(`M${x.toFixed(1)} 2234 l-13 10`);
  art+=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round" opacity=".30"/>`;
 }
 return art+'</g>';
}
function floorRigSvg(pose,view){
 const turn=cameraDirections[view]||0,near=turn?-turn:-1,far=-near;
 const drop=FLOOR_POSTURES[pose],ground=2239.36-drop,p=bodyBottomProfile(),b=bodyShapeProfile();
 const seated=pose==='sit',colour=p.length||p.skirt?'url(#skinFill)':state.trouserColour;
 const fitX=x=>bodyCameraX(627+x*b.hip,turn);
 const lowerScale=seated?1:1.15,lowerShift=ground-1759.36*lowerScale;
 const leg=(side)=>{
  if(view==='profileLeft'){
   const drawLeg=seated?profileSeatedLeg:profileKneelingLeg;
   return drawLeg(side===near,colour,b,(1360-lowerShift)/lowerScale);
  }
  const cx=fitX(0),scale=(fitX(side*100)-cx)/100;
  const art=seated
   ? rigFill('M-12 1435 Q115 1408 202 1480 Q300 1518 319 1600 Q344 1668 287 1701 Q208 1744 69 1730 L-74 1703 Q-103 1672 -66 1647 Q9 1617 106 1612 Q69 1558 -12 1530Z',colour)
   : rigFill('M-4 1420 Q126 1402 183 1460 Q220 1507 214 1603 Q243 1652 227 1702 Q213 1750 155 1752 Q77 1754 32 1727 Q-6 1705 10 1654 L35 1607 Q8 1518 -4 1420Z',colour);
  const shorts=p.length?rigFill(seated?'M8 1435 Q150 1415 202 1480 Q293 1510 312 1577 L186 1612 Q98 1563 18 1530Z':'M0 1420 Q138 1405 190 1460 Q228 1500 232 1588 L39 1595 Q9 1520 0 1420Z',state.trouserColour):'';
  const folds=rigDetail(seated?'M154 1535 Q232 1566 264 1615 M-28 1681 Q95 1725 223 1700':'M113 1502 Q181 1534 185 1627 M65 1690 Q117 1728 175 1708',3);
  const shoeX=seated?-68:158,shoeScale=(seated?.43:.29)*Math.max(1,b.foot/bodyHeight(true))/lowerScale,shoeY=1759.36-116*shoeScale-(seated?7:23);
  const shoe='<g data-rig-foot transform="translate('+shoeX+' '+shoeY+') scale('+((seated?.66:.48)*b.foot)+' '+shoeScale+')">'+(garmentDesign().jutti?juttiSvg(0):sneakerSvg(0))+'</g>';
  return '<g data-rig-leg="'+side+'" transform="translate('+cx+' 0) scale('+scale+' 1)">'+(seated?art+shorts+folds+shoe:shoe+art+shorts+folds)+'</g>';
 };
 const longest=Math.max(view==='profileLeft'&&state.headwear==='chunni'?1960:0,garmentTemplate().hem,bottomProfile().skirt?bottomProfile().hem:0,1451);
 const profile=view==='profileLeft';
 const clearance=profile?(seated?70:85):20;
 const hemScale=Math.min(1,(ground-1450-clearance)/(longest-1450));
 const mapY=y=>y<=1450?y:1450+(y-1450)*hemScale;
 // Drape the lower fabric forward over the bent knee. Neck, shoulder seams
 // and short shirt hems retain their existing position.
 const lapShift=(x,y)=>{
  if(!profile||y<=1450)return 0;
  const u=Math.min(1,(y-1450)/Math.max(340,longest-1450));
  // The front edge follows the knee. Keep the back edge over the seat.
  const front=Math.max(0,Math.min(1,(830-x)/420));
  const shift=seated?32-252*front:22-142*front;
  return shift*u*u*(3-2*u);
 };
 const filter=bodyInkDefs();
 const skirt=bottomProfile().skirt?bodySurfaceSvg(bottomSkirtSvg(),view,mapY,lapShift):'';
 const arm=side=>`<g data-scapula="${side}">${profileArmSvg(side,view)}</g>`;
 const farArm=turn?`<g data-far-arm-layer>${arm(far)}</g>`:'';
 const garment=bodySurfaceSvg((useSideBodice(view)?leftProfileBodiceSvg():garmentBodiceSvg())+(typeof necklaceSvg==='function'?necklaceSvg(useSideBodice(view)):'')+shoulderChunniSvg(view),view,mapY,lapShift);
 return filter+`<g data-body-rig="1" data-floor-posture="${pose}" data-garment="${Object.hasOwn(WARDROBE,state.shirt)?state.shirt:'crew'}" transform="translate(37.62 0) scale(.94 1)">
  ${groundContactShadowSvg(pose,view,true)}
  <g data-body-shape="${state.bodyType}" transform="translate(0 2239.36) scale(1 ${bodyHeight(true)}) translate(0 ${-2239.36+drop})">
   <g filter="url(#sharedBodyInk)">${farArm}
    <g data-lower-body transform="translate(0 ${lowerShift}) scale(1 ${lowerScale})">${leg(far)+leg(near)}</g>${skirt}
    <g data-upper-body><g data-moving-garment>${garment}</g>${(turn?'':arm(far))+arm(near)}</g>
   </g>
  </g>
 </g>`;
}
function bodyRigSvg(pose=state.pose,view=artworkView(),full=state.framing==='full'){
 if(full&&isFloorPosture(pose)){
  const floor=floorRigSvg(pose,view);
  return view.startsWith('profile')?`<g transform="translate(627 0) scale(${bodyShapeProfile().profileDepth} 1) translate(-627 0)">${floor}</g>`:floor;
 }
 const turn=cameraDirections[view]||0,near=turn?-turn:-1,far=-near;
 const sx=bodyViewScale(view,full),shift=627*(1-sx);
 // In profile the two shoulder sockets overlap in depth. Keep each arm's
 // animation joints inside this placement so gestures rotate at the shoulder.
 const sideCut=useSideBodice(view);
 const bodice=sideCut?leftProfileBodiceSvg():garmentBodiceSvg();
 const arm=side=>`<g data-scapula="${side}">${profileArmSvg(side,view)}</g>`;
 // This bridge stays INSIDE the thighs. The old oversized, independently
 // projected pelvis protruded past them and made a diagonal notch under every shirt.
 const hip=bodyBottomProfile(view).hip,centre=bodyCameraX(627,turn);
 const px=x=>bodyCameraX(627+x*(sideCut?.74:1),turn);
 const pelvis=`M${px(-hip)} 1380 H${px(hip)} L${px(hip-8)} 1470 Q${px(hip-12)} 1530 ${px(hip*.65)} 1570 Q${px(hip*.32)} 1570 ${px(0)} 1620 Q${px(-hip*.32)} 1570 ${px(-hip*.65)} 1570 Q${px(-hip+12)} 1530 ${px(-hip+8)} 1470Z`;
 // Follow the curved garment edge and keep a generous hidden underlap.
 const lower='translate(0 1450) scale(1 .92) translate(0 -1450)';
 const filter=bodyInkDefs();
 // In a turned view, the far arm sits behind both the bodice and lower body.
 const farArm=turn?`<g data-far-arm-layer>${arm(far)}</g>`:'';
 const fit=full?garmentWaistFit(view):null;
 const lowerBody=full?`<defs><clipPath id="garmentLegClip"><path data-leg-occlusion d="${garmentLegClipPath(0,view,1,fit)}"/></clipPath></defs>
  <g clip-path="url(#garmentLegClip)">
   <g data-lower-body transform="${lower}">${rigLegSvg(far,pose,view)+rigLegSvg(near,pose,view)}</g>
   ${fit?`<g data-rig-pelvis><path data-fitted-waist ${sideCut?'data-profile-waist':''} fill="${state.trouserColour}" d="${garmentWaistBridge(fit)}"/></g>`
     :`<g data-rig-pelvis transform="${lower}">${rigFill(pelvis,state.trouserColour)+rigDetail(`M${centre} 1450 V1515`,3)}</g>`}
  </g>`:'';
 const skirt=full&&bottomProfile().skirt?`<g data-moving-garment data-cloth-hem="${bottomProfile().hem}">${bodySurfaceSvg(bottomSkirtSvg(),view)}</g>`:'';
 const straps=!sideCut&&garmentTemplate().sleeve===0?`<g data-moving-garment data-cloth-hem="${garmentTemplate().hem}">${bodySurfaceSvg(sleevelessStrapsSvg(),view)}</g>`:'';
 return filter+`<g data-body-rig="1" data-garment="${Object.hasOwn(WARDROBE,state.shirt)?state.shirt:'crew'}" transform="matrix(${sx} 0 0 1 ${shift} 0)">
  ${full?groundContactShadowSvg(pose,view,false):''}
  <g data-body-shape="${state.bodyType||'classic'}" transform="translate(0 2239.36) scale(1 ${bodyHeight(full)}) translate(0 -2239.36)">
   <g filter="url(#sharedBodyInk)">${farArm+lowerBody+skirt}
    <g data-upper-body><g data-moving-garment data-cloth-hem="${garmentTemplate().hem}">${bodySurfaceSvg(bodice+(typeof necklaceSvg==='function'?necklaceSvg(sideCut):'')+shoulderChunniSvg(view),view)}</g>${(turn?'':arm(far))+arm(near)+straps}</g>
   </g>
  </g>
 </g>`;
}
function torsoSvg(){return bodyRigSvg(state.pose,'front',false);}
function standingBodyCompositeSvg(pose=state.pose,view=artworkView()){return bodyRigSvg(pose,view,true);}


'use strict';

const skin='#efa66a',ink='#161011',lip='#c8757c',lipBright='#ec9a9d',inner='#6d3039',tongue='#ef929a',white='#fffdfa';
function line(d,w=7){return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
function shape(d,fill,w=7){return `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
const mouthNames={"closed":"Closed","MBP":"M / B / P","EE":"EE / teeth","A":"A · ah","E":"E · eh","I":"I · ih","O":"O · oh","U":"U / pucker","FV":"F / V","L":"L · tongue raised","TH":"TH · tongue forward","SH":"SH · rounded","smile":"Smile","sad":"Sad","laugh":"Laugh"};
const eyeNames={open:'Open',half:'Half-lidded',blink:'Closed',wide:'Surprised',left:'Look left',right:'Look right',happy:'Happy'};
const browNames={neutral:'Neutral',raised:'Raised',angry:'Angry',worried:'Worried',sad:'Sad',one:'One raised'};
const noseNames={soft:'Soft',small:'Small',round:'Round'};
const moodNames={neutral:'Neutral',happy:'Happy',surprised:'Surprised',angry:'Angry',sleepy:'Sleepy',sad:'Sad'};
const catalog={mouth:mouthNames,eyes:eyeNames,brows:browNames,nose:noseNames,moods:moodNames};
let activeTab='mouth',demo=null;


const {hairBack,hairFront,ears}=globalThis.UmtoArtwork;
const state={visualStyle:'premium',gestureSide:-1,armPose:'rest',talkGestures:true,framing:'full',pose:'relaxed',trouserColour:'#34465d',shoeColour:'#f6f2e9',head:'balanced',headSize:100,gazeX:0,gazeY:0,eyelashLength:'natural',eyeColour:'#4a3022',browStyle:'natural',lipColour:'',glasses:'none',glassesColour:'#242424',lensColour:'#6c5040',lensOpacity:20,mouth:'closed',eyes:'open',brows:'neutral',nose:'soft',hair:'bun',ears:'round',width:110,position:5,mouthStyle:'soft',eyeStyle:'naturalSoft',headwear:'none',headwearColour:'#2b2727',headwearPattern:'solid',fiftyEnabled:false,fiftyColour:'#e6dfd1',chunniStyle:'original',chunniKeski:'none',chunniKeskiColour:'#273e68',chunniBorderColour:'#edcda2',chunniWind:0,fabricDrape:'auto',beard:'none',moustache:'none',beardColour:'#2b2727',moustacheColour:'#2b2727',facialHair:'none',facialHairColour:'#2b2727',greyFacialHair:false,greyFacialHairColour:'#d4d6dc',thathaColour:'#20242c',earrings:'none',wristAccessory:'none',necklace:'none',handProp:'none',accessoryColour:'#d4a64a',detailFreckles:false,detailMole:false,detailBlush:false,detailCheekContour:false,detailChinCleft:false,detailUnderEye:false,detailDimples:false,detailSmileLines:false,detailBindi:false,detailTilak:false,detailKajal:false};
const catalogs={mouth:mouthNames,eyes:{open:'Open',sleepy:'Sleepy',closed:'Closed',surprised:'Wide',left:'Look left',right:'Look right',happy:'Happy'},brows:{neutral:'Neutral',raised:'Raised',angry:'Angry',worried:'Worried',sad:'Sad',oneRaised:'One raised'},nose:{soft:'Soft',button:'Button',petite:'Petite'},hair:{bun:'High bun',long:'Long waves',crop:'Short crop'},ears:{round:'Round',small:'Small',pointed:'Pointed'},mood:{neutral:'Neutral',smile:'Happy',surprise:'Surprised',anger:'Angry',sleepy:'Sleepy',sad:'Sad'}};
catalogs.hair={...globalThis.UmtoArtwork.hairLabels};
const hairSections={all:'All',girls:'Girls',boys:'Boys'};
let hairSection='all';
function hairSectionFor(key){return /crop|short|fade|quiff|buzz|mohawk|crew|slick|pompadour|bald|undercut|spik|bowl|flatTop|sidePart|mullet/i.test(key)?'boys':'girls';}
const headwearNames={none:'No head covering',headband:'Fabric headband',chunni:'Chunni (headscarf)',kufi:'Kufi cap',keffiyeh:'Keffiyeh with agal',hijab:'Draped hijab',wrappedHijab:'Wrapped hijab',dastaar:'Sikh dastaar',punjabiTurban:'Pleated Punjabi turban',dumalla:'Sikh dumalla',patka:'Sikh patka',keski:'Keski (short turban)',womensKeski:'Women’s keski',keskiGol:'Keski — rounded wrap',keskiCross:'Keski — crossed folds',keskiRaised:'Keski — raised wrap',patialaDastaar:'Patiala Shahi dastaar',...(typeof EXTRA_HEADWEAR_LABELS!=='undefined'?EXTRA_HEADWEAR_LABELS:{})};
catalogs.headwear=headwearNames;
function coveringShape(d,colour,stroke=1.65){const edge=state.visualStyle==='storybook'||state.visualStyle==='farside'?characterStyle().ink:'#211d1d';return `<path d="${d}" fill="${colour}" fill-rule="evenodd" stroke="${edge}" stroke-width="${stroke}" stroke-linejoin="round"/>`}
function coveringLines(d,stroke='#292525',width=1.05){const edge=(state.visualStyle==='storybook'||state.visualStyle==='farside')&&stroke==='#292525'?characterStyle().ink:stroke;return `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`}
const chunniTrim='#edcda2';
const chunniStyles={original:'Original',everyday:'Everyday',tucked:'Tucked',phulkari:'Phulkari',elegant:'Elegant',shoulder:'One shoulder',openEnds:'Open ends',pleated:'Pleated wrap',veil:'Long veil'};
const chunniKeskiStyles={none:'None',round:'Gol (round)',cross:'Crossed folds',raised:'Raised crown'};
function usesSoftChunni(){return state.headwear==='chunni'&&state.chunniStyle!=='original';}
function wovenThreeQuarter(view=artworkView()){return garmentDesign().wovenSuit&&(view==='left'||view==='right');}

// One loose rectangular scarf, with the rear veil behind the face and the
// bordered front folds meeting the torso drape. Every character uses this art.


// Facial hair is registered to the jaw, independently of the animated mouth.
const beardNames={none:'None',light:'Light stubble',heavy:'Heavy stubble',short:'Short full',boxed:'Boxed beard',round:'Rounded full',square:'Square full',pointed:'Pointed full',flowing:'Long flowing',wide:'Wide natural',extraLong:'Extra long natural',wavy:'Long wavy',curly:'Full curly',tied:'Tied beard',rolled:'Rolled / tucked',fork:'Forked beard',goatee:'Goatee',longGoatee:'Long goatee',circle:'Circle beard',anchor:'Anchor',chinstrap:'Chin strap',chinCurtain:'Chin curtain',mutton:'Mutton chops',sideburns:'Sideburns',soul:'Soul patch'};
const moustacheNames={none:'None',short:'Short trimmed',natural:'Natural',thick:'Thick natural',chevron:'Chevron',pencil:'Pencil',parted:'Centre parted',handlebar:'Handlebar',punjabi:'Full curled',imperial:'Imperial',walrus:'Walrus',horseshoe:'Horseshoe',fu:'Long drooping',english:'English tips',dali:'Fine upturned',petite:'Petite',brush:'Brush'};
catalogs.beard=beardNames;catalogs.moustache=moustacheNames;

// Complete looks share one picker and one colour, while retaining separate animation layers.
beardNames.bushyReference='Bushy natural';beardNames.connectedReference='Connected rounded';
for(const [key,art] of Object.entries(extraMoustaches))moustacheNames[key]=art.label;
moustacheNames.fullParted='Full soft moustache';
beardNames.sikhLong='Sikh long full';beardNames.sikhTapered='Sikh tapered long';
beardNames.sikhCoiled='Sikh soft coils';beardNames.sikhRinglets='Sikh long ringlets';
if(typeof EXTRA_BEARD_STYLES!=='undefined')Object.assign(beardNames,EXTRA_BEARD_STYLES);
moustacheNames.sikhCurled='Sikh long curled';moustacheNames.sikhFull='Sikh full broad';
moustacheNames.sikhTightCurl='Sikh tight curl';moustacheNames.sikhSwept='Sikh swept ends';
const facialHairLooks={none:{label:'Clean shaven',beard:'none',moustache:'none'},bushyFull:{label:'Bushy full + thick moustache',beard:'bushyReference',moustache:'fullParted'},connectedFull:{label:'Connected rounded + moustache',beard:'connectedReference',moustache:'natural'}};
for(const [key,label] of Object.entries(beardNames)){if(['none','bushyReference','connectedReference'].includes(key))continue;const bare=['chinCurtain','chinstrap','sideburns','mutton','soul'].includes(key);const mst=bare?'none':key==='tiedThatha'?'sikhFull':['flowing','wide','extraLong','wavy','curly','khullaNatural'].includes(key)?'thick':'natural';facialHairLooks['beard_'+key]={label:label+(bare?'':' + moustache'),beard:key,moustache:mst}}
for(const [key,label] of Object.entries(moustacheNames)){if(key==='none'||key==='fullParted')continue;facialHairLooks['moustache_'+key]={label:label+' moustache',beard:'none',moustache:key}}
Object.assign(facialHairLooks,{
 beard_sikhRiver:{label:'Sikh long waves + parted moustache',beard:'sikhRiver',moustache:'sikhDrape'},
 beard_sikhFan:{label:'Sikh full fan + rising wings',beard:'sikhFan',moustache:'sikhWing'},
 beard_softBox:{label:'Soft square + fine curved',beard:'softBox',moustache:'arc'},
 beard_spade:{label:'Spade + split chevron',beard:'spade',moustache:'sweep'},
 flowingCurled:{label:'Flowing beard + curled moustache',beard:'flowing',moustache:'punjabi'},
 wideCurled:{label:'Wide beard + handlebar',beard:'wide',moustache:'handlebar'},
 tuckedCurled:{label:'Tucked beard + curled moustache',beard:'rolled',moustache:'punjabi'},
 beard_sikhCoiled:{label:'Sikh soft coils + tight curl',beard:'sikhCoiled',moustache:'sikhTightCurl'},
 beard_sikhRinglets:{label:'Sikh long ringlets + swept ends',beard:'sikhRinglets',moustache:'sikhSwept'},
 wavySwept:{label:'Long waves + swept moustache',beard:'wavy',moustache:'sikhSwept'},
 tiedNatural:{label:'Tied beard + full moustache',beard:'tied',moustache:'sikhFull'},
 beard_sikhLong:{label:'Sikh long beard + full moustache',beard:'sikhLong',moustache:'sikhFull'},
 beard_sikhTapered:{label:'Sikh tapered beard + curled moustache',beard:'sikhTapered',moustache:'sikhCurled'},
 roundTrimmed:{label:'Rounded beard + trimmed moustache',beard:'round',moustache:'short'},
 longTrimmed:{label:'Long beard + trimmed moustache',beard:'extraLong',moustache:'short'},
 fullNoMoustache:{label:'Full beard, no moustache',beard:'round',moustache:'none'},
 longNoMoustache:{label:'Long beard, no moustache',beard:'flowing',moustache:'none'},
 goateeHandlebar:{label:'Goatee + handlebar',beard:'goatee',moustache:'handlebar'},
 anchorPencil:{label:'Anchor + pencil moustache',beard:'anchor',moustache:'pencil'}
});
catalogs.facialHair=Object.fromEntries(Object.entries(facialHairLooks).map(([k,v])=>[k,v.label]));
if(typeof earringStyles!=='undefined'){
 catalogs.earrings=earringStyles;
 catalogs.wristAccessory=wristAccessoryStyles;
 catalogs.necklace=necklaceStyles;
 catalogs.handProp=handPropStyles;
 catalogs.headwearPattern=headwearPatternStyles;
 catalogs.eyelashLength=eyelashLengths;
}
function combinedFacialHairTile(key){const look=facialHairLooks[key];return `<svg viewBox="360 570 535 670" aria-hidden="true"><path d="M443 615 Q424 786 515 854 Q627 941 739 854 Q830 786 833 615" fill="#efd0ac" stroke="#777" stroke-width="6"/>${beardSvg(look.beard,'#34302e')}<path d="M600 684 Q627 704 654 684" fill="none" stroke="#777" stroke-width="6" stroke-linecap="round"/><g transform="translate(627 761) scale(1.1 1)">${mouthSvg('closed')}</g>${moustacheSvg(look.moustache,'#34302e','closed')}</svg>`}

function facialPath(d,c,w=7){return `<path d="${d}" fill="${c}" stroke="#161011" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
function hairDetail(d){return `<path d="${d}" fill="none" stroke="#fff" opacity=".16" stroke-width="4" stroke-linecap="round"/>`}
function facialHairTile(tab,key){return `<svg viewBox="${tab==='moustache'?'405 640 445 330':'385 570 485 660'}" aria-hidden="true"><path d="M443 615 Q424 786 515 854 Q627 941 739 854 Q830 786 833 615" fill="#efd0ac" stroke="#777" stroke-width="6"/><path d="M600 684 Q627 704 654 684" fill="none" stroke="#777" stroke-width="6" stroke-linecap="round"/>${tab==='beard'?beardSvg(key,'#34302e'):moustacheSvg(key,'#34302e')}</svg>`}

const svg=document.getElementById('character');let active='mouth',running=null;
function partMarkup(which,key){if(which==='beard')return beardSvg(key);if(which==='moustache')return moustacheSvg(key,undefined,'closed');if(which==='mouth')return mouthSvg(key);if(which==='eyes')return eyesSvg(key);if(which==='brows')return Object.hasOwn(browStyles||{},key)?browSvg('neutral',key):browSvg(key);if(which==='nose')return noseSvg(key);if(which==='hair')return hairBack[key]+hairFront[key];if(which==='ears')return ears[key].L+ears[key].R;return ''}
const extraNoses={
 straight:{label:'Straight bridge',d:'M-8 -30 L-10 9 Q-19 22 -5 25 Q12 29 22 17 M-20 18 Q-27 19 -26 11'},
 round:{label:'Rounded tip',d:'M-24 -9 C-40 8 -24 27 -6 23 C5 35 32 23 30 7 Q28 -6 21 -9 M-27 17 Q-33 22 -36 14 M27 18 Q35 22 37 13'},
 broad:{label:'Broad nose',d:'M-21 -31 Q-20 -9 -34 7 C-47 24 -28 32 -16 24 Q0 38 16 24 C28 32 47 24 34 7 Q20 -9 21 -31 M-27 19 Q-20 11 -14 21 M14 21 Q20 11 27 19'},
 upturned:{label:'Upturned',d:'M-17 -24 Q-21 -9 -17 1 M18 -22 Q22 -8 18 1 M-28 3 Q-34 22 -13 18 Q0 27 13 18 Q34 22 28 3 M-19 12 Q-13 6 -8 13 M8 13 Q13 6 19 12'},
 flat:{label:'Low bridge',d:'M-28 -3 Q-37 15 -22 20 Q-10 13 0 23 Q10 13 22 20 Q37 15 28 -3 M-21 12 L-14 13 M14 13 L21 12'},
 nostrils:{label:'Subtle nostrils',d:'M-26 -5 Q-35 11 -24 16 M26 -5 Q35 11 24 16 M-18 12 Q-12 8 -8 13 M8 13 Q12 8 18 12'},
 aquiline:{label:'Defined bridge',d:'M-9 -34 Q-13 -4 -19 14 Q-10 27 0 25 Q12 27 21 14 Q14 -2 10 -33'},
 slender:{label:'Slender narrow',d:'M-8 -30 Q-10 -2 -14 12 Q-8 23 0 21 Q8 23 14 12 Q10 -2 8 -30'},
 snub:{label:'Short snub',d:'M-13 -14 Q-22 6 -12 16 Q0 22 12 16 Q22 6 13 -14'}
};
Object.assign(catalogs.nose,Object.fromEntries(Object.entries(extraNoses).map(([k,v])=>[k,v.label])));
const faceControls={cheekFullness:'Cheek fullness',jawWidth:'Jaw width',chinLength:'Chin length',eyeSpacing:'Eye spacing',
 foreheadWidth:'Forehead width',foreheadHeight:'Forehead height',noseBridge:'Nose bridge',cheekbones:'Cheekbone width',asymmetry:'Facial asymmetry'};
for(const key of Object.keys(faceControls))state[key]=0;
const adjustableFeatures=['mouth','eyes','brows','nose','ears','glasses'];
for(const key of adjustableFeatures)Object.assign(state,{[key+'X']:0,[key+'Y']:0,[key+'W']:100,[key+'H']:100});
function adjustedFeatureSvg(id,art,view){
 const key={glassesGroup:'glasses',mouthGroup:'mouth',eyeGroup:'eyes',eyebrowGroup:'brows',noseGroup:'nose',earLeft:'ears',earRight:'ears'}[id];
 if(!key||!art)return art;
 const eyeLine=['eyes','brows','glasses'].includes(key)?17*faceAmount(state.head,'foreheadHeight'):0;
 const x=state[key+'X']||0,y=(state[key+'Y']||0)+eyeLine,w=(state[key+'W']||100)/100,h=(state[key+'H']||100)/100;
 if(!x&&!y&&w===1&&h===1)return art;
 const turn=cameraDirections[view],baseX=id==='earLeft'?412:id==='earRight'?853:627;
 const cx=!turn?baseX:id==='noseGroup'?cameraNoseX(turn):cameraX(baseX,turn)+(id==='mouthGroup'?turn*(wovenThreeQuarter(view)?17:9):0);
 const cy={glasses:607,mouth:761,eyes:607,brows:495,nose:694,ears:665}[key];
 return `<g data-feature-fit="${key}" transform="translate(${x} ${y}) translate(${cx} ${cy}) scale(${w} ${h}) translate(${-cx} ${-cy})">${art}</g>`;
}
// Shared proportions: preserve the face and deform the garment surface around
// its neck, shoulders, waist and hips. Height is anchored at the standing sole.
state.bodyType='male';catalogs.bodyType=Object.fromEntries(Object.entries(CHARACTER_BASES).map(([k,p])=>[k,p.label]));
catalogs.head=Object.fromEntries(Object.entries(headPresets).map(([k,p])=>[k,p.label]));
function profileWaistY(){return 2239.36+(1450-2239.36)*bodyHeight();}
function bowPoint(x,y,angle){
 const radians=angle*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians);
 const waist=profileWaistY(),dx=x-627,dy=y-waist;
 return {x:627+dx*cos-dy*sin,y:waist+dx*sin+dy*cos};
}
// Blend the crown's head motion into the torso projection below the jaw.
// The same deformation follows the woven scarf to its hem and holds the
// stock scarf edges at the shoulder drape's anchors.
function chunniPoint(x,y,pose={},bodyOffset=0,view=artworkView(),project=bodySurfaceProjection(view)){
 // Gather the hanging panels inside the sleeves below the shoulder.
 if(usesSoftChunni()&&view!=='profileLeft'){
  x=50+(x-50)*(1-.44*UmtoMotion.smooth((y-145)/68));
 }
 const sourceX=377+x*5,sourceY=210+y*5,turn=cameraDirections[view]||0;
 const preset=headPresets[state.head]||headPresets.balanced;
 const styleHead=typeof styleHeadScale==='function'?styleHeadScale(state.visualStyle):{w:1,h:1};
 const size=Math.max(75,Math.min(103,state.headSize??100))/100;
 const fit=(state.framing==='full'?.94:1)*bodyShapeProfile().head;
 const hx=627+bodyHeadOffsetX(view,preset.w*styleHead.w*size*fit)+((turn?cameraX(sourceX,turn):sourceX)-627)*preset.w*styleHead.w*size*fit;
 const hy=890+(sourceY-890)*preset.h*styleHead.h*size*fit+bodyHeadShift(view);
 const angle=(pose.angle||0)*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle),pivot=bodyHeadPivot(view);
 const scale=1+(pose.headFlex||0);
 const dx=(hx-627)*Math.cos((pose.yaw||0)*Math.PI/180)/scale;
 const dy=(hy-pivot)*scale;
 const movingX=627+dx*cos-dy*sin+(pose.x||0);
 const movingY=pivot+dx*sin+dy*cos+(pose.y||0);
 const bodyScale=bodyViewScale(view);
 // The head border and the shoulder panel share the same rib motion.
 const baseX=project(sourceX,sourceY);
 const rib=pose.flow&&!pose.waistPitch?torsoDisplacement(pose.flow,baseX,sourceY,useSideBodice(view)):{x:0,y:0};
 let fixedY=2239.36+(sourceY+rib.y-2239.36)*bodyHeight()+bodyOffset;
 const awayFromWaist=fixedY-bodyOffset-profileWaistY();
 const ribLift=awayFromWaist*(pose.waistBreath||0);
 const torsoScale=1+(pose.waistBreath||0);
 let fixedX=627+(baseX+rib.x-627)*bodyScale/torsoScale+
  (pose.waistLean||0)*awayFromWaist;
 fixedY+=ribLift;
 const soft=usesSoftChunni()||isHijab(),material=soft?fabricMaterial('chunni'):null;
 const drop=pose.matha?.drop||0,shift=pose.matha?.shift||0;
 if(pose.waistPitch){
  const span=Math.max(0,(sourceY-1190)*bodyHeight());
  if(soft&&span){
   const centre=627+(project(useSideBodice(view)?884:627,sourceY)-627)*bodyScale/torsoScale;
   ({x:fixedX,y:fixedY}=bowedChunniPoint(fixedX,fixedY,span,centre,drop,pose.waistPitch,material));
  }else{
   ({x:fixedX,y:fixedY}=bowPoint(fixedX,fixedY-drop,pose.waistPitch));
   fixedY+=drop;
  }
 }
 if(soft){
  const offset=chunniFabricOffset(x,sourceY,pose,view,material);
  fixedX+=offset.x;fixedY+=offset.y;
  if(pose.matha||pose.postureOffset){
   const side=useSideBodice(view)?1:UmtoMotion.clamp((x-50)/60,-1,1);
   ({x:fixedX,y:fixedY}=settleChunniOnFloor(fixedX,fixedY,side));
  }
 }
 fixedX+=shift;
 const t=UmtoMotion.smooth((sourceY-830)/205),weight=t;
 return {x:(movingX+(fixedX-movingX)*weight-377)/5,y:(movingY+(fixedY-movingY)*weight-210)/5};
}
function mapRigPath(source,point){
 const tokens=UmtoMotion.tokens(source);
 const counts={M:2,L:2,C:6,Q:4,S:4,T:2};
 let command='',i=0,cx=0,cy=0,sx=0,sy=0;const out=[];
 while(i<tokens.length){
  if(/^[a-zA-Z]$/.test(tokens[i])){command=tokens[i++];if(command==='Z'||command==='z'){out.push('Z');cx=sx;cy=sy;continue;}}
  if(command==='H'||command==='h'){
   const x=Number(tokens[i++])+(command==='h'?cx:0);cx=x;
   const p=point(cx,cy);out.push('L',p.x.toFixed(4),p.y.toFixed(4));continue;
  }
  if(command==='V'||command==='v'){
   const y=Number(tokens[i++])+(command==='v'?cy:0);cy=y;
   const p=point(cx,cy);out.push('L',p.x.toFixed(4),p.y.toFixed(4));continue;
  }
  const abs=command.toUpperCase(),rel=command!==abs,count=counts[abs];
  if(!count)throw Error('Unsupported rig path command: '+command);
  out.push(abs);
  for(let k=0;k<count;k+=2){
   const nx=Number(tokens[i++])+(rel?cx:0),ny=Number(tokens[i++])+(rel?cy:0);
   if(k===count-2){cx=nx;cy=ny;if(abs==='M'){sx=nx;sy=ny;}}
   const p=point(nx,ny);out.push(p.x.toFixed(4),p.y.toFixed(4));
  }
 }
 return out.join(' ');
}
function chunniPath(source,pose={},bodyOffset=0,view=artworkView()){
 const project=bodySurfaceProjection(view);
 return mapRigPath(source,(x,y)=>chunniPoint(x,y,pose,bodyOffset,view,project));
}
function projectedChunniSvg(original,view){
 if(/data-(?:woven-chunni|chunni-head)=/.test(original))original=layeredChunni(original,view);
 const patterns=[];
 const masked=original.replace(/<pattern\b[\s\S]*?<\/pattern>/g,m=>{
  patterns.push(m);return `__UMTO_PAT_${patterns.length-1}__`;
 });
 const warped=masked.replace(/ d="([^"]+)"/g,(_,d)=>{
  const source=usesSoftChunni()||isHijab()?fabricPathSegments(d):d;
  return ` data-chunni-source="${source}" d="${chunniPath(source,{},0,view)}"`;
 });
 return patterns.length?warped.replace(/__UMTO_PAT_(\d+)__/g,(_,i)=>patterns[+i]):warped;
}
function poseChunniDrape(layers,pose,bodyOffset=0){
 for(const id of ['headwearBack','headwearFront']){
  const layer=layers[id];if(!layer)continue;
  const paths=layer.querySelectorAll('[data-chunni-source]');if(!paths.length)continue;
  layer.removeAttribute('transform');
  for(const path of paths)UmtoMotion.attr(path,'d',chunniPath(path.dataset.chunniSource,pose,bodyOffset));
 }
}
const drawnHeadSilhouettes=new Set(['frontHair','hairBack','headwearFront','headwearBack','beardGroup','moustacheGroup','earLeft','earRight','profileEar']);
const storybookDarkInks=/#(?:171414|171111|161011|211d1d|292525|241f20|16141a|241f21|231c1b|28201d|25232a|15100f|140e0f|170e0f|2a2528|211e22|29242a|26242a|1b1718)/gi;
let hairClipSerial=0;
function styleHairOverlay(d,isScaled,id){
 const style=characterStyle(),hairCfg=style.hair||{},ink=style.ink||'#161011';
 const hairBase=/^#[0-9a-f]{6}$/i.test(state.hairColour||'')?state.hairColour:'#2b2727';
 const isFront=id==='frontHair';
 const s=isScaled?0.2:1;
 const clipId='hair-clip-'+(++hairClipSerial);
 const gx=x=>isScaled?(x-377)/5:x,gy=y=>isScaled?(y-210)/5:y;
 let overlay='';
 if(hairCfg.hatch==='pen'){
  const lines=[];
  if(isFront){
   for(let x=455;x<=775;x+=36)lines.push(`M${gx(x)} ${gy(248)} l${gx(14)-gx(0)} ${gy(34)-gy(0)}`);
   lines.push(`M${gx(405)} ${gy(408)} l${gx(18)-gx(0)} ${gy(18)-gy(0)} M${gx(402)} ${gy(438)} l${gx(18)-gx(0)} ${gy(18)-gy(0)}`);
   lines.push(`M${gx(845)} ${gy(408)} l${gx(-18)-gx(0)} ${gy(18)-gy(0)} M${gx(848)} ${gy(438)} l${gx(-18)-gx(0)} ${gy(18)-gy(0)}`);
  }else{
   for(let y=510;y<=880;y+=44)lines.push(`M${gx(348)} ${gy(y)} l${gx(36)-gx(0)} ${gy(14)-gy(0)} M${gx(906)} ${gy(y)} l${gx(-36)-gx(0)} ${gy(14)-gy(0)}`);
  }
  overlay+=`<path d="${lines.join(' ')}" fill="none" stroke="${ink}" stroke-width="${2.9*s}" stroke-linecap="round" opacity=".36"/>`;
 }else if(hairCfg.hatch==='gouache'){
  const sheen=hairCfg.sheen||'#fff4de',shade=mouthMix(hairBase,'#2a161a',.34);
  if(isFront){
   overlay+=`<ellipse cx="${gx(585)}" cy="${gy(292)}" rx="${135*s}" ry="${42*s}" transform="rotate(-8 ${gx(585)} ${gy(292)})" fill="${sheen}" opacity=".16"/>`;
   overlay+=`<path d="M${gx(715)} ${gy(240)} Q${gx(875)} ${gy(365)} ${gx(850)} ${gy(580)} L${gx(960)} ${gy(580)} V${gy(220)}Z" fill="${shade}" opacity=".18"/>`;
  }else{
   overlay+=`<path d="M${gx(740)} ${gy(420)} V${gy(1060)} H${gx(1040)} V${gy(420)}Z" fill="${shade}" opacity=".20"/>`;
  }
 }else if(hairCfg.hatch==='comic'){
  const sheen=hairCfg.sheen||'#fff7e2',shade=mouthMix(hairBase,ink,.32);
  if(isFront){
   overlay+=`<path d="M${gx(485)} ${gy(292)} Q${gx(585)} ${gy(244)} ${gx(690)} ${gy(286)} Q${gx(588)} ${gy(268)} ${gx(485)} ${gy(292)}Z" fill="${sheen}" opacity=".28"/>`;
   overlay+=`<path d="M${gx(760)} ${gy(260)} Q${gx(860)} ${gy(390)} ${gx(845)} ${gy(580)} H${gx(960)} V${gy(240)}Z" fill="${shade}" opacity=".22"/>`;
  }
 }else if(hairCfg.shadeOpacity){
  const sheen=hairCfg.sheen||'#fff7ee',shade=mouthMix(hairBase,ink,.30);
  if(isFront){
   overlay+=`<path d="M${gx(492)} ${gy(295)} Q${gx(585)} ${gy(252)} ${gx(675)} ${gy(288)}" fill="none" stroke="${sheen}" stroke-width="${12*s}" stroke-linecap="round" opacity="${(hairCfg.sheenOpacity||.20)*.82}"/>`;
   overlay+=`<path d="M${gx(755)} ${gy(250)} Q${gx(868)} ${gy(380)} ${gx(852)} ${gy(590)} H${gx(960)} V${gy(230)}Z" fill="${shade}" opacity="${hairCfg.shadeOpacity*.75}"/>`;
  }else{
   overlay+=`<path d="M${gx(750)} ${gy(420)} V${gy(1060)} H${gx(1040)} V${gy(420)}Z" fill="${shade}" opacity="${hairCfg.shadeOpacity*.80}"/>`;
  }
 }
 if(!overlay)return '';
 return `<defs><clipPath id="${clipId}">${d.map(pathD=>`<path d="${pathD}"/>`).join('')}</clipPath></defs><g data-style-hair-overlay="" clip-path="url(#${clipId})">${overlay}</g>`;
}
function headSilhouetteInk(id,art){
 if(!art)return '';
 const style=characterStyle(),factor=style.outline.silhouetteStroke??1;
 if(!drawnHeadSilhouettes.has(id))return art;
 const visual=normalizeVisualStyle(state.visualStyle);
 const storybook=visual==='storybook',farside=visual==='farside',isHair=id==='frontHair'||id==='hairBack';
 const hairCfg=style.hair||{};
 let out=art.replace(/<(?:path|g)\b[^>]*>/g,tag=>{
  if(isHair&&/stroke="#(?:fff|ffffff|ffe[0-9a-f]{3})"/i.test(tag)){
   return tag
    .replace(/stroke="#(?:fff|ffffff|ffe[0-9a-f]{3})"/i,`stroke="${hairCfg.sheen||'#fff7ee'}"`)
    .replace(/opacity="[\d.]+"/i,`opacity="${hairCfg.sheenOpacity??.20}"`)
    .replace(/stroke-opacity="[\d.]+"/i,`stroke-opacity="${hairCfg.sheenOpacity??.20}"`);
  }
  tag=tag.replace(storybookDarkInks,style.ink);
  if(/\bfill="none"|\bstroke="none"/.test(tag)&&!tag.includes('class="thin"')&&!tag.includes('class="hairline"'))return tag;
  if(tag.includes('class="ink"'))return tag.replace('class="ink"',`class="ink" style="stroke-width:${hairCfg.inkWidth||(storybook?'6.0':farside?'7.4':'7.2')};stroke:${style.ink}"`);
  if(tag.includes('class="thin"'))return tag.replace('class="thin"',`class="thin" style="stroke:${style.ink};stroke-width:${farside?'4.6':storybook?'3.8':visual==='sundayComics'?'6.2':visual==='clearLine'?'3.6':'4.6'}"`);
  if(tag.includes('class="hairline"'))return tag.replace('class="hairline"',`class="hairline" style="stroke:${style.ink};stroke-width:${hairCfg.hairlineWidth||(farside?'5.8':'4.8')}"`);
  return tag.replace(/stroke-width="([\d.]+)"/,(_,width)=>`stroke-width="${Number((Number(width)*factor).toFixed(2))}"`);
 });
 if(isHair){
  const fillPaths=[...out.matchAll(/<path\b[^>]*fill="url\(#hairFill\)"[^>]*>/g)].map(m=>{
   const dm=m[0].match(/\bd="([^"]+)"/);return dm?dm[1]:'';
  }).filter(Boolean);
  if(fillPaths.length){
   const isScaled=/transform="translate\(377 210\) scale\(5\)"/.test(out);
   const overlay=styleHairOverlay(fillPaths,isScaled,id);
   if(overlay){
    let insertAt=-1;
    if(isScaled){
     const startMatch=out.match(/<g\b[^>]*transform="translate\(377 210\) scale\(5\)"[^>]*>/);
     if(startMatch){
      let depth=1;
      const tagRe=/<\/?g\b[^>]*>/g;tagRe.lastIndex=startMatch.index+startMatch[0].length;
      for(let m;(m=tagRe.exec(out));){
       if(m[0].startsWith('</'))depth--;else depth++;
       if(depth===0){insertAt=m.index;break;}
      }
     }
    }
    out=isScaled&&insertAt>0?out.slice(0,insertAt)+overlay+out.slice(insertAt):out+overlay;
   }
  }
 }
 if(id==='earLeft'||id==='earRight'){
  const skin=state.skinColour||'#efa66a';
  const earShade=visual==='premiumPop'?mouthMix(skin,'#ad3736',.78):storybook?mouthMix(skin,'#9e4338',.36):farside?mouthMix(skin,'#6b4132',.35):visual==='cinematic'?mouthMix(skin,'#151f41',.24):visual==='sundayComics'?mouthMix(skin,'#5e2b34',.26):'';
  if(earShade){
   out=out.replace('<path class="thin"',`<path fill="${earShade}" opacity="${visual==='sundayComics'?.24:.20}" d="${id==='earLeft'?'M424 624 Q375 628 380 688 Q396 710 426 694Z':'M855 612 Q906 616 899 684 Q882 706 850 688Z'}"/><path class="thin"`);
  }
  if(farside){
   const tick=id==='earLeft'?'M395 660 Q412 652 414 676':'M882 650 Q866 644 865 668';
   out+=`<path d="${tick}" fill="none" stroke="${style.ink}" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>`;
  }else if(visual==='physicalComedy'){
   const swirl=id==='earLeft'?'M396 654 Q414 662 403 683':'M881 644 Q864 652 874 673';
   out+=`<path d="${swirl}" fill="none" stroke="${style.ink}" stroke-width="4.2" stroke-linecap="round" opacity=".65"/>`;
  }
 }
 return out;
}
function cameraMarkup(id,original,view=artworkView()){
 view=artworkView(view);
 if((id==='headwearFront'||id==='headwearBack')&&isHijab()){
  if(id==='headwearBack')return '';
  const art=hijabSvg(view,state.headwear==='wrappedHijab');
  return projectedChunniSvg(headSilhouetteInk(id,art),view);
 }
 if((id==='headwearFront'||id==='headwearBack')&&usesSoftChunni()){
  const profile=view==='profileLeft';
  if(id==='headwearBack'&&profile)return '';
  const art=id==='headwearFront'?wovenChunniSvg(view):wovenChunniLiningSvg();
  return projectedChunniSvg(headSilhouetteInk(id,art),view);
 }
 if(id==='face'&&(garmentDesign().wovenSuit||characterStyle().outline.face||state.head!=='balanced'||faceWarp(state.head))){
  original=inkedFaceSvg(headFaceContour(state.head,garmentDesign().wovenSuit),false,state.head);
 }
 if(view==='profileLeft'){
  let art=null;
  if(id==='headwearFront'||id==='headwearBack'){
   if(state.headwear==='chunni')return projectedChunniSvg(headSilhouetteInk(id,leftChunniLayer(id)),view);
   art=profileHeadwearLayer(id,state.headwear);
  }
  if(id==='frontHair'||id==='hairBack'){
   if(state.headwear&&state.headwear!=='none'&&state.headwear!=='headband')return '';
   art=profileHairArt(state.hair,id);
  }
  if(art!==null)return art?fittedHeadSvg(id,adjustedFeatureSvg(id,'<g transform="translate(1254 0) scale(-1 1)">'+headSilhouetteInk(id,art)+'</g>',view),undefined,undefined,view):'';
 }
 if(['headwearBack','headwearFront'].includes(id)&&/data-chunni-(?:head|back)/.test(original))return projectedChunniSvg(headSilhouetteInk(id,original.replaceAll(chunniTrim,scarfBorder())),view);
 if(id==='beardGroup'&&view!=='profileLeft')original=fitBeardLength(original,false);
 const source=view==='profileLeft'?original:headSilhouetteInk(id,original);
 const projected=projectCameraMarkup(id,source,view);
 return fittedHeadSvg(id,adjustedFeatureSvg(id,view==='profileLeft'?headSilhouetteInk(id,projected):projected,view),undefined,undefined,view);
}
let storybookFaceSerial=0;
function foreheadCastShadowSvg(profile,edge){
 const hasHeadwear=state.headwear&&state.headwear!=='none';
 const hasForeheadHair=!hasHeadwear&&state.hair&&!/^(?:bald|receding|buzz|crownTuft|baldSides|tuftSides|sleekHighBun|highPony|messyBun|lowBun)$/.test(state.hair);
 if(!hasHeadwear&&!hasForeheadHair)return '';
 const visual=normalizeVisualStyle(state.visualStyle),skinBase=state.skinColour||'#efa66a';
 const shadowCol=visual==='storybook'?mouthMix(skinBase,'#8e3d32',.38):visual==='farside'?mouthMix(skinBase,'#6e3f33',.32):visual==='cinematic'?mouthMix(skinBase,'#151f41',.30):visual==='sundayComics'?mouthMix(skinBase,'#5e2b34',.32):mouthMix(skinBase,'#7a4635',.28);
 const opacity=visual==='clearLine'?.11:hasHeadwear?(visual==='sundayComics'?.22:.19):(visual==='sundayComics'?.16:.14);
 const band=profile
  ?`<path data-forehead-shadow="${visual}" d="M430 310 H805 V456 Q725 415 585 430 Q495 445 430 500Z" fill="${shadowCol}" opacity="${opacity}"/>`
  :`<path data-forehead-shadow="${visual}" d="M415 305 H845 V442 Q740 400 627 408 Q514 400 415 442Z" fill="${shadowCol}" opacity="${opacity}"/>`;
 if(visual==='farside'){
  const ticks=profile?'M640 414 l-7 13 M664 413 l-7 13 M688 415 l-7 13 M712 419 l-7 13 M736 425 l-7 13':'M498 408 l5 13 M524 404 l5 13 M550 402 l5 13 M704 402 l-5 13 M730 404 l-5 13 M756 408 l-5 13';
  return band+`<path d="${ticks}" fill="none" stroke="${edge}" stroke-width="2.4" stroke-linecap="round" opacity=".40"/>`;
 }
 return band;
}
function jawTaperStrokeSvg(profile,edge,width,headKey=state.head){
 const visual=normalizeVisualStyle(state.visualStyle);
 if(visual==='clearLine')return '';
 const taperW=(width*(visual==='sundayComics'?1.30:visual==='farside'?1.35:visual==='storybook'?1.28:1.25)).toFixed(2);
 const d=typeof headJawTaperPath==='function'?headJawTaperPath(headKey,profile):(profile?'M775 810 Q774 846 735 855 Q677 866 617 837 C560 818 512 782 480 710':'M484 828 Q552 885 627 890 Q702 885 760 838 Q798 806 818 756');
 return `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${taperW}" stroke-linecap="round" stroke-linejoin="round" opacity=".82"/>`;
}
function premiumFaceModelingSvg(profile,headKey){
 const cue=typeof headPresetSpec==='function'?headPresetSpec(headKey).cheekCue:'balanced';
 const skinBase=state.skinColour||'#efa66a';
 const warmShade=mouthMix(skinBase,'#7d3e30',.34);
 const softHi=mouthMix(skinBase,'#fff3e2',.38);
 if(profile){
  const cheekPlane=cue==='diamond'||cue==='angular'
   ?`<path d="M640 704 Q686 692 732 674 Q698 712 646 724Z" fill="${warmShade}" opacity=".16"/><path d="M674 670 Q704 662 728 655" fill="none" stroke="${softHi}" stroke-width="6" stroke-linecap="round" opacity=".24"/>`
   :`<ellipse cx="702" cy="686" rx="34" ry="18" fill="${softHi}" opacity=".14"/>`;
  return `<path d="M545 738 Q645 832 762 824 Q712 858 618 836 Q550 808 545 738Z" fill="${warmShade}" opacity=".15"/>${cheekPlane}<ellipse cx="754" cy="824" rx="16" ry="9" fill="${softHi}" opacity=".16"/>`;
 }
 const jawWash=`<path d="M446 706 C468 814 548 874 627 876 C706 874 786 814 808 706 L844 752 C822 862 722 904 627 904 C532 904 432 862 410 752Z" fill="${warmShade}" opacity=".12"/>`;
 const foreheadHi=`<ellipse cx="624" cy="404" rx="78" ry="26" fill="${softHi}" opacity=".15"/>`;
 const chinHi=`<ellipse cx="627" cy="834" rx="${cue==='heart'||cue==='slender'?18:24}" ry="9" fill="${softHi}" opacity=".18"/>`;
 let cheekArt='';
 if(cue==='diamond'||cue==='angular'){
  cheekArt=`<path d="M458 696 Q494 714 532 718 Q496 730 462 714Z M796 696 Q760 714 722 718 Q758 730 792 714Z" fill="${warmShade}" opacity=".15"/><path d="M466 670 Q496 662 524 670 M788 670 Q758 662 730 670" fill="none" stroke="${softHi}" stroke-width="5" stroke-linecap="round" opacity=".24"/>`;
 }else if(cue==='heart'||cue==='soft'||cue==='full'){
  cheekArt=`<ellipse cx="496" cy="680" rx="34" ry="16" fill="${softHi}" opacity=".16"/><ellipse cx="758" cy="680" rx="34" ry="16" fill="${softHi}" opacity=".16"/>`;
 }else if(cue==='slender'){
  cheekArt=`<path d="M460 698 Q484 722 512 734 Q484 736 460 714Z M794 698 Q770 722 742 734 Q770 736 794 714Z" fill="${warmShade}" opacity=".14"/>`;
 }
 return jawWash+foreheadHi+cheekArt+chinHi;
}
function popFaceModelingSvg(profile,headKey,clipId,contour){
 const cue=typeof headPresetSpec==='function'?headPresetSpec(headKey).cheekCue:'balanced';
 const radius=cue==='angular'||cue==='diamond'?60:78;
 const glow=clipId+'-glow',flush=clipId+'-flush';
 const light=`<defs>
  <radialGradient id="${glow}"><stop stop-color="#fff1c9" stop-opacity=".08"/><stop offset="1" stop-color="#fff1c9" stop-opacity="0"/></radialGradient>
  <radialGradient id="${flush}"><stop stop-color="#f55e52" stop-opacity=".16"/><stop offset="1" stop-color="#f55e52" stop-opacity="0"/></radialGradient>
 </defs>`;
 const cheeks=(profile?[685]:[494,760]).map(x=>
  `<ellipse cx="${x}" cy="682" rx="${radius}" ry="52" fill="url(#${flush})"/>
   <ellipse cx="${x-8}" cy="666" rx="24" ry="10" fill="url(#${glow})"/>`).join('');
 // The same outline provides a curved shadow for every jaw and profile.
 return light+`<path d="${contour}" transform="translate(-17 -19)" fill="none" stroke="#692338" stroke-width="68" opacity=".12"/>
  <ellipse cx="${profile?680:559}" cy="493" rx="154" ry="146" fill="url(#${glow})"/>`+cheeks;
}
function inkedFaceSvg(contour,profile=false,headKey=state.head){
 const {outline,ink:edge}=characterStyle(),visual=normalizeVisualStyle(state.visualStyle);
 const width=(profile?outline.profile:(outline.face??outline.profile))*(garmentDesign().wovenSuit?.82:1);
 const clipId='face-clip-'+(++storybookFaceSerial);
 const foreheadShadow=foreheadCastShadowSvg(profile,edge);
 const jawTaper=jawTaperStrokeSvg(profile,edge,width,headKey);
 const faceDetails=typeof facialDetailsSvg==='function'?facialDetailsSvg(profile):'';
 if(visual==='storybook'){
  const skinBase=state.skinColour||'#efa66a';
  const blush=mouthMix(skinBase,'#e25b5b',.38),warmShade=mouthMix(skinBase,'#8e3d32',.36),highlight=mouthMix(skinBase,'#fff5e4',.46);
  let detail='';
  if(profile){
   detail=`<path d="M545 735 Q645 835 765 828 Q715 865 620 842 Q550 812 545 735Z" fill="${warmShade}" opacity=".20"/>`+
    `<path d="M688 386 Q752 416 766 496" fill="none" stroke="${highlight}" stroke-width="14" stroke-linecap="round" opacity=".24"/>`+
    `<ellipse cx="708" cy="686" rx="44" ry="26" fill="${blush}" opacity=".36"/><ellipse cx="711" cy="686" rx="26" ry="15" fill="${blush}" opacity=".26"/>`+
    `<circle cx="696" cy="679" r="2.6" fill="${warmShade}" opacity=".28"/><circle cx="712" cy="689" r="2.4" fill="${warmShade}" opacity=".28"/><circle cx="722" cy="677" r="2.2" fill="${warmShade}" opacity=".26"/>`;
  }else{
   detail=`<path d="M446 690 C464 812 546 878 627 880 C708 878 790 812 808 690 L842 745 C824 855 724 900 627 900 C530 900 430 855 412 745Z" fill="${warmShade}" opacity=".18"/>`+
    `<ellipse cx="614" cy="408" rx="92" ry="36" fill="${highlight}" opacity=".22"/>`+
    `<ellipse cx="496" cy="685" rx="48" ry="27" fill="${blush}" opacity=".36"/><ellipse cx="496" cy="686" rx="28" ry="16" fill="${blush}" opacity=".26"/>`+
    `<ellipse cx="758" cy="685" rx="48" ry="27" fill="${blush}" opacity=".36"/><ellipse cx="758" cy="686" rx="28" ry="16" fill="${blush}" opacity=".26"/>`+
    `<circle cx="484" cy="678" r="2.6" fill="${warmShade}" opacity=".28"/><circle cx="502" cy="689" r="2.3" fill="${warmShade}" opacity=".28"/><circle cx="513" cy="677" r="2.1" fill="${warmShade}" opacity=".25"/>`+
    `<circle cx="770" cy="678" r="2.6" fill="${warmShade}" opacity=".28"/><circle cx="752" cy="689" r="2.3" fill="${warmShade}" opacity=".28"/><circle cx="741" cy="677" r="2.1" fill="${warmShade}" opacity=".25"/>`+
    `<ellipse cx="627" cy="834" rx="28" ry="11" fill="${highlight}" opacity=".24"/>`;
  }
  return `<defs><clipPath id="sb-${clipId}"><path d="${contour}"/></clipPath></defs>`+
   `<path d="${contour}" fill="url(#skinFill)"/>`+
   `<g clip-path="url(#sb-${clipId})">${detail}${faceDetails}${foreheadShadow}</g>`+
   `<path d="${contour}" fill="none" stroke="${edge}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>${jawTaper}`;
 }
 if(visual==='farside'){
  const skinBase=state.skinColour||'#efa66a';
  const cheekWash=mouthMix(skinBase,'#d4695c',.28),chinShade=mouthMix(skinBase,'#6e3f33',.32);
  const hatch=profile
   ?'M564 748 l-12 16 M582 762 l-12 16 M602 775 l-12 16 M692 678 l-10 15 M708 683 l-10 15 M724 688 l-10 15 M697 695 l11 10 M713 700 l11 10'
   :'M468 708 l10 15 M484 705 l10 15 M500 703 l10 15 M752 703 l-10 15 M768 705 l-10 15 M784 708 l-10 15 M575 846 l-8 14 M593 853 l-8 14 M611 858 l-8 14 M643 858 l-8 14 M661 853 l-8 14 M679 846 l-8 14';
  const wash=profile
   ?`<path d="M542 732 Q645 835 768 828 Q715 865 620 842 Q550 812 542 732Z" fill="${chinShade}" opacity=".18"/><ellipse cx="704" cy="692" rx="34" ry="20" fill="${cheekWash}" opacity=".22"/>`
   :`<path d="M446 695 C464 812 546 878 627 880 C708 878 790 812 808 695 L842 745 C824 855 724 900 627 900 C530 900 430 855 412 745Z" fill="${chinShade}" opacity=".15"/><ellipse cx="492" cy="698" rx="38" ry="20" fill="${cheekWash}" opacity=".22"/><ellipse cx="762" cy="698" rx="38" ry="20" fill="${cheekWash}" opacity=".22"/>`;
  return `<defs><clipPath id="fs-${clipId}"><path d="${contour}"/></clipPath></defs>`+
   `<path d="${contour}" fill="url(#skinFill)"/>`+
   `<g clip-path="url(#fs-${clipId})">${wash}<path d="${hatch}" fill="none" stroke="${edge}" stroke-width="3.0" stroke-linecap="round" opacity=".48"/>${faceDetails}${foreheadShadow}</g>`+
   `<path d="${contour}" fill="none" stroke="${edge}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>${jawTaper}`;
 }
 const comicHatch=visual==='sundayComics'?(profile?'M693 685 l-11 18 M712 690 l-11 18 M731 695 l-11 18':
  'M477 691 l9 17 M494 687 l9 17 M511 685 l9 17 M737 702 l9 -17 M754 705 l9 -17 M771 709 l9 -17'):'';
 const premiumModel=visual==='premiumPop'?popFaceModelingSvg(profile,headKey,clipId,contour):visual==='premium'?premiumFaceModelingSvg(profile,headKey):'';
 return `<defs><clipPath id="${clipId}"><path d="${contour}"/></clipPath></defs>`+
  `<path d="${contour}" fill="url(#skinFill)"/>`+
  `<g clip-path="url(#${clipId})">${premiumModel}${faceDetails}${foreheadShadow}${comicHatch?`<path d="${comicHatch}" fill="none" stroke="${edge}" stroke-width="4.8" stroke-linecap="round" opacity=".69"/>`:''}</g>`+
  `<path d="${contour}" fill="none" stroke="${edge}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>${jawTaper}`;
}
function headTile(key){const contour=typeof headFaceContour==='function'?headFaceContour(key,garmentDesign().wovenSuit):cameraFaceOutline;const face=typeof inkedFaceSvg==='function'?inkedFaceSvg(contour,false,key):cameraFaceOriginal;return `<svg viewBox="310 275 635 670" aria-hidden="true">${fittedHeadSvg('face',face,key,100,'front')}</svg>`;}

// Rounded vowels use an articulated upper lip and relaxed lower jaw rather
// than a scaled outline ring. Each appearance keeps its own proportions.
catalogs.glasses={none:'No glasses',round:'Round wire',rectangle:'Rectangle',browline:'Browline',aviator:'Aviator',oval:'Narrow oval',catEye:'Cat eye',square:'Oversized square',sport:'Sport shades'};
let glassesClipSerial=0;
function glassesSvg(key=state.glasses,frame=state.glassesColour,lens=state.lensColour,opacity=state.lensOpacity){
 if(key==='none')return '';
 const style=characterStyle(),gCfg=style.glasses||{},visual=normalizeVisualStyle(state.visualStyle);
 const paths={round:'M-63 0 A63 58 0 1 0 63 0 A63 58 0 1 0 -63 0Z',rectangle:'M-65 -40 Q-69 -43 -68 -30 L-62 34 Q-60 43 -49 43 H49 Q61 42 63 30 L68 -30 Q70 -42 56 -42Z',browline:'M-69 -37 Q0 -52 69 -37 L58 23 Q42 57 0 54 Q-48 57 -60 23Z',aviator:'M-68 -37 Q0 -49 68 -35 L58 25 Q51 72 8 63 Q-46 54 -61 19Z',oval:'M-65 0 C-65 -36 65 -36 65 0 C65 36 -65 36 -65 0Z',catEye:'M-75 -44 Q-20 -31 63 -31 Q72 25 27 43 Q-41 65 -75 -44Z',square:'M-71 -45 Q0 -58 71 -45 L65 41 Q63 56 44 58 H-43 Q-65 56 -66 38Z',sport:'M-74 -34 L66 -25 L53 43 Q0 45 -57 16Z'};
 const d=paths[key]||paths.round,baseWeight=['browline','catEye','square','sport'].includes(key)?11:6;
 const weight=Number((baseWeight*(gCfg.strokeScale||1)).toFixed(2));
 const frameCol=(visual==='storybook'&&/^#(?:1|2)[0-9a-f]{5}$/i.test(frame||''))?mouthMix(frame,style.ink,.48):frame;
 const sheenCol=gCfg.sheen||'#ffffff',sheenOp=gCfg.sheenOpacity??.28;
 let art=`<path d="M459 593 L477 601 M778 601 L798 591 M609 600 Q627 587 645 600" fill="none" stroke="${frameCol}" stroke-width="${weight}" stroke-linecap="round"/>`;
 for(const [cx,side] of [[542,1],[712,-1]]){
  const clipId='gl-clip-'+(++glassesClipSerial);
  const lensReflect=gCfg.hatch
   ?`<path d="M-36 -28 l18 -14 M-28 -12 l22 -17" fill="none" stroke="${frameCol}" stroke-width="3.2" stroke-linecap="round" opacity=".34"/><path d="M-34 -22 l14 -11" fill="none" stroke="${sheenCol}" stroke-width="5" stroke-linecap="round" opacity="${sheenOp}"/>`
   :`<path d="M-46 -32 L-16 -46 L-36 32 L-56 32Z M-4 -42 L10 -42 L-12 36 L-24 36Z" fill="${sheenCol}" opacity="${sheenOp}"/>`;
  art+=`<g transform="translate(${cx} 607) scale(${side} 1)">`+
   `<defs><clipPath id="${clipId}"><path d="${d}"/></clipPath></defs>`+
   `<path d="${d}" fill="${lens}" fill-opacity="${Math.max(0,Math.min(100,opacity))/100}" stroke="none"/>`+
   `<g clip-path="url(#${clipId})">${lensReflect}</g>`+
   `<path d="${d}" fill="none" stroke="${frameCol}" stroke-width="${weight}" stroke-linejoin="round"/>`+
   `${key==='browline'?`<path d="M-69 -37 Q0 -52 69 -37" fill="none" stroke="${frameCol}" stroke-width="${(17*(gCfg.strokeScale||1)).toFixed(2)}"/>`:''}</g>`;
 }
 if(key==='aviator')art+=`<path d="M604 569 Q627 563 650 569" fill="none" stroke="${frameCol}" stroke-width="${(5*(gCfg.strokeScale||1)).toFixed(2)}"/>`;
 return art;
}

/** Shared cylindrical 2.5D rig; original artwork is never rewritten.
 * Piecewise-affine strips approximate a smooth surface rather than hinging
 * every feature at the centre. All attached layers use the same projection.
 * It remains an illustration of a turn, not reconstructed hidden 3D geometry.
 */
const cameraDirections={profileLeft:-1,left:-1,front:0,right:1,profileRight:1};
let cameraView='front';
// The rig is authored once. Mirror the assembled SVG after artwork, animation and fitting.
function artworkView(view=cameraView){return view==='profileRight'?'profileLeft':view;}
function applyFacing(root,view){
 let group=root.querySelector('[data-character-facing]');
 if(view!=='profileRight'){
  if(group)group.replaceWith(...group.children);
  return;
 }
 if(group)return;
 group=document.createElementNS(root.namespaceURI,'g');
 group.setAttribute('data-character-facing','');
 group.setAttribute('transform','translate(1254 0) scale(-1 1)');
 const layers=[...root.children].filter(child=>child.localName==='g');
 layers[0].before(group);group.append(...layers);
}
const cameraAnimatedLayerIds=['hairBack','headwearBack','earLeft','earRight','eyebrowGroup','eyeGroup','noseGroup','beardGroup','moustacheGroup','mouthGroup','glassesGroup','frontHair','headwearFront'];
const cameraFace=document.getElementById('face');
cameraFace.innerHTML=globalThis.UmtoArtwork.head;
const cameraFaceOriginal=cameraFace.innerHTML;
const cameraFaceOutline=cameraFace.querySelector('path').getAttribute('d');

// CLOTHING API: add/remove designs here. Geometry and animation never branch on IDs.
state.bottom='straight';catalogs.bottom=Object.fromEntries(Object.entries(BOTTOMS).map(([k,v])=>[k,v.label]));
const topNames=Object.fromEntries(Object.entries(WARDROBE).filter(([,v])=>v.template!=='dress').map(([k,v])=>[k,v.label]));
const dressNames=Object.fromEntries(Object.entries(WARDROBE).filter(([,v])=>v.template==='dress').map(([k,v])=>[k,v.label]));
catalogs.shirt={...topNames,...dressNames};catalogs.dress=dressNames;state.shirt='crew';
const standingPoses={relaxed:'Relaxed standing',straight:'Straight standing',wide:'Wide stance',hip:'Hand on hip'};
catalogs.pose=standingPoses;catalogs.framing={head:'Headshot',full:'Full body'};
function poseTile(key){return `<svg viewBox="220 800 820 1600" aria-hidden="true">${standingBodyCompositeSvg(key,'front')}</svg>`;}
function clothingTile(key,section='shirt'){
 const oldShirt=state.shirt,oldBottom=state.bottom,oldColour=state.shirtColour,oldTrouser=state.trouserColour,oldShoe=state.shoeColour,oldFrame=state.framing;
 try{
  const outfit=section!=='bottom'&&WARDROBE[key]?.outfitDefaults;
  if(section==='bottom'){state.bottom=key;state.shirt='crew';}else {state.shirt=key;if(WARDROBE[key]?.suggestedColour)state.shirtColour=WARDROBE[key].suggestedColour;if(outfit)Object.assign(state,outfit);}
  const full=section!=='shirt'||!!outfit;
  if(outfit)state.framing='full';
  const box=section==='bottom'?'220 1310 820 1050':section==='dress'||outfit?'220 810 820 1550':'220 900 814 650';
  const art=bodyRigSvg('straight','front',full),prefix='clothes-'+section+'-'+key+'-';
  return `<svg viewBox="${box}" aria-hidden="true">${art.replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix+id}"`).replace(/url\(#([^)]*)\)/g,(_,id)=>id==='skinFill'?'url(#skinFill)':`url(#${prefix+id})`)}</svg>`;
 }finally{state.shirt=oldShirt;state.bottom=oldBottom;state.shirtColour=oldColour;state.trouserColour=oldTrouser;state.shoeColour=oldShoe;state.framing=oldFrame;}
}
function bodySizeTile(key){
 const old=state.bodyType,frame=state.framing;
 try{
  state.bodyType=key;state.framing='full';
  const face=rigFill('M420 560 Q420 350 627 350 Q834 350 834 560 V680 Q834 890 627 890 Q420 890 420 680Z','url(#skinFill)')+`<circle cx="550" cy="610" r="15" fill="#242025"/><circle cx="704" cy="610" r="15" fill="#242025"/>`+rigDetail('M550 730 Q627 800 704 730',9);
  const art=bodyRigSvg('straight','front',true)+fittedHeadSvg('face',face,undefined,undefined,'front'),prefix='body-size-'+key+'-';
  return `<svg viewBox="-200 -200 1654 2600" aria-hidden="true">${art.replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix+id}"`).replace(/url\(#([^)]*)\)/g,(_,id)=>id==='skinFill'?'url(#skinFill)':`url(#${prefix+id})`)}</svg>`;
 }finally{state.bodyType=old;state.framing=frame;}
}
function topTile(key){return clothingTile(key);}

// Wrist-local contours start at (-26,0), travel around the digits and end at
// (26,0). Their open bases continue directly up the two edges of the forearm.
state.handPose='auto';state.handSurface='auto';
catalogs.handPose={auto:'Automatic',...Object.fromEntries(Object.entries(HAND_POSES).map(([k,v])=>[k,v.label]))};catalogs.handSurface={auto:'Automatic',palm:'Palm',back:'Back',edge:'Side',up:'Palm up'};
function applyFraming(){
 const mode=svg.dataset.animationFrame||'',full=state.framing==='full';
 const h=bodyHeight(),top=h>1?-220:0,upperTop=Math.max(0,(1-h)*1000),upperBottom=2239.36+(1780-2239.36)*h;
 const box=mode==='bust'?[0,bodyShapeProfile().head>1.08?-100:0,1254,bodyShapeProfile().head>1.08?1354:1254]:mode==='upper'?[-200,upperTop+top,1654,upperBottom-upperTop-top]:full?[-600,top,2454,2454-top]:[0,0,1254,1254];
 svg.setAttribute('viewBox',box.join(' '));
 const bg=document.getElementById('background');for(const [i,attr] of ['x','y','width','height'].entries())bg.setAttribute(attr,box[i]);
 document.querySelectorAll('[data-framing]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.framing===state.framing)));
}

// Right-facing profile silhouette; left profile mirrors it. Shared clip keeps
// lips and moustache inside the face contour in both profile directions.
const PROFILE_NOSE_OFFSETS=Object.freeze({
 soft:[820,835,682],button:[815,830,683],petite:[805,815,679],small:[803,806,681],
 round:[826,846,683],straight:[829,834,680],broad:[822,845,689],upturned:[821,841,673],
 flat:[798,809,685],nostrils:[814,826,685],aquiline:[832,841,681],slender:[816,824,680],snub:[812,824,676]
});
function profileFaceContour(preset=state.head,noseKey=state.nose,wovenSuit=garmentDesign().wovenSuit){
 const nose=PROFILE_NOSE_OFFSETS[noseKey]||PROFILE_NOSE_OFFSETS.soft;
 const jaw=(typeof headPresetSpec==='function'&&headPresetSpec(preset).profileJaw)||'Q775 792 775 810 Q774 846 735 855 Q677 866 617 837';
 return sculptFace(`M445 579 C421 449 479 334 613 327 C734 321 788 416 781 518 Q776 566 787 601 Q795 635 ${nose[0]} 657 Q${nose[1]} 671 ${nose[0]-1} ${nose[2]} Q808 690 787 692 Q779 705 786 723 Q800 735 790 748 Q783 755 788 765 Q796 774 783 786 ${jaw} C530 808 473 743 445 579Z`,preset,true);
}
const PROFILE_FACE_D='M445 579 C421 449 479 334 613 327 C734 321 788 416 781 518 Q776 566 787 601 Q795 635 820 657 Q835 671 819 682 Q808 690 787 692 Q779 705 786 723 Q800 735 790 748 Q783 755 788 765 Q796 774 783 786 Q775 792 775 810 Q774 846 735 855 Q677 866 617 837 C530 808 473 743 445 579Z';
const cameraCuts=[-2500,327,387,447,507,567,627,687,747,807,867,927,3754];
const cameraClipDefs=document.createElementNS('http://www.w3.org/2000/svg','g');
cameraClipDefs.innerHTML=cameraCuts.slice(0,-1).map((x,i)=>`<clipPath id="anitoonsCameraStrip${i}" clipPathUnits="userSpaceOnUse"><rect x="${x-1.5}" y="-2500" width="${cameraCuts[i+1]-x+3}" height="6200"/></clipPath>`).join('');
cameraClipDefs.innerHTML+='<clipPath id="anitoonsEyeLeft" clipPathUnits="userSpaceOnUse"><rect x="0" y="0" width="627" height="1254"/></clipPath><clipPath id="anitoonsEyeRight" clipPathUnits="userSpaceOnUse"><rect x="627" y="0" width="627" height="1254"/></clipPath><clipPath id="anitoonsProfileFace" clipPathUnits="userSpaceOnUse"><path d="'+PROFILE_FACE_D+'"/></clipPath>';
// Keep the original crown, parting and back length for each hairstyle. The
// exposed side of the face runs from the temple around the near ear.
cameraClipDefs.innerHTML+='<clipPath id="profileHairline"><path d="M-1000 -1000 H824 V182 C816 251 792 287 791 351 C791 416 806 464 754 490 Q696 500 650 540 Q603 577 575 634 Q552 613 533 632 Q509 657 529 686 Q533 706 554 715 L553 2200 H-1000Z"/></clipPath>';
svg.querySelector('defs').append(cameraClipDefs);
const characterSvgTemplate=svg.cloneNode(true);
function cameraX(x,turn){
 const u=x-627;
 // Facing right: screen-left is the broad near cheek; right is the far cheek.
 const quarter=wovenThreeQuarter();
 return 627+turn*(quarter?66:45)+(quarter?.88:.94)*u-turn*(quarter?.29:.14)*(Math.sqrt(u*u+10000)-100);
}
function cameraNoseX(turn){return cameraX(627,turn)+turn*(wovenThreeQuarter()?28:12);}
// A broad torso has less depth than the face. The shared strip projection
// turns every neckline, sleeve, seam and pattern without editing the assets.
// Shear carries the neck towards the turned head and keeps the lower bust centred.
function torsoCameraX(x,turn){
 const u=x-627;
 return 627+turn*20+.94*u-turn*.10*(Math.sqrt(u*u+22500)-150);
}
function projectTorsoMarkup(original,turn){
 return cameraCuts.slice(0,-1).map((x,i)=>{
  const end=cameraCuts[i+1],scale=(torsoCameraX(end,turn)-torsoCameraX(x,turn))/(end-x);
  const shift=torsoCameraX(x,turn)-scale*x+129.6*turn;
  return `<g transform="matrix(${scale} 0 ${-.12*turn} 1 ${shift} 0)"><g clip-path="url(#anitoonsCameraStrip${i})">${original}</g></g>`;
 }).join('');
}
// Draw the visible contour in right-facing coordinates, then reflect for left.
function profileEarSvg(){
 const style=characterStyle(),visual=normalizeVisualStyle(state.visualStyle),skin=state.skinColour||'#efa66a';
 if(visual==='storybook'){
  const inner=mouthMix(skin,'#964035',.38);
  return `<path d="M560 612 C528 596 505 620 508 656 Q511 696 546 706 Q560 709 562 694 C550 688 543 676 545 660 Q547 640 560 636Z" fill="url(#skinFill)" stroke="${style.ink}" stroke-width="4.6" stroke-linejoin="round"/><path d="M549 628 Q522 630 524 666 Q529 686 546 686 Q540 656 549 628Z" fill="${inner}" opacity=".28"/><path d="M526 652 Q543 639 548 663" fill="none" stroke="#6c342e" stroke-width="4.2" stroke-linecap="round"/>`;
 }
 if(visual==='farside'){
  const inner=mouthMix(skin,'#6b4132',.36);
  return `<path d="M560 612 C528 596 505 620 508 656 Q511 696 546 706 Q560 709 562 694 C550 688 543 676 545 660 Q547 640 560 636Z" fill="url(#skinFill)" stroke="${style.ink}" stroke-width="5.6" stroke-linejoin="round"/><path d="M549 628 Q522 630 524 666 Q529 686 546 686 Q540 656 549 628Z" fill="${inner}" opacity=".25"/><path d="M524 651 Q543 637 549 664 M533 662 Q540 668 534 676" fill="none" stroke="${style.ink}" stroke-width="4.2" stroke-linecap="round"/>`;
 }
 const earW=(style.outline.profile||6)*.72;
 const earHollow=visual==='sundayComics'||visual==='cinematic'?`<path d="M549 628 Q522 630 524 666 Q529 686 546 686 Q540 656 549 628Z" fill="${mouthMix(skin,style.ink,.26)}" opacity=".22"/>`:'';
 return `<path d="M560 612 C528 596 505 620 508 656 Q511 696 546 706 Q560 709 562 694 C550 688 543 676 545 660 Q547 640 560 636Z" fill="url(#skinFill)" stroke="${style.ink}" stroke-width="${earW.toFixed(2)}" stroke-linejoin="round"/>${earHollow}<path d="M526 652 Q543 639 548 663" fill="none" stroke="${style.ink}" stroke-width="${(earW*.82).toFixed(2)}" stroke-linecap="round"/>`;
}
const tailHairStyles=new Set(['indianJasmine','indianPonytail','indianSideBraid','indianTwinBraids','sideBraid','ponytail','lowPony','highPony']);
const profileLooseHair=new Set(['longStraight','longSideSweep','longBluntBangs','longSoftWaves','longWavyBangs','longLooseCurls','volumeCurls','shoulderCurls','shoulderLayers','shoulderStraight','shoulderBangs','chinBob','bobSide','bobBangs','angledBob','wavyLob','layeredLob','softLongLayers','curlyBangs','sleekLob','long','indianSilky','indianWaves','shoulderWave','asymmetricCurls','dreads']);
function profileBraidSvg(front){
 const style=characterStyle(),hairCfg=style.hair||{},ink=style.ink||'#241f21';
 const w=(hairCfg.inkWidth||6)*.84,sheen=hairCfg.sheen||'#fff',sheenOp=hairCfg.sheenOpacity??.14;
 if(front)return `<path d="M425 661 C390 570 403 414 460 346 C542 251 711 255 770 366 Q809 425 790 507 Q751 483 720 440 C678 510 620 519 587 571 Q562 608 558 632 Q532 598 511 626 Q494 650 510 689 Q467 710 425 661Z" fill="url(#hairFill)" stroke="${ink}" stroke-width="${w.toFixed(2)}"/><path d="M430 579 Q421 426 547 347 M492 482 Q535 403 620 356 M727 358 Q768 403 777 458" fill="none" stroke="${sheen}" opacity="${sheenOp}" stroke-width="5" stroke-linecap="round"/>`;
 const locks=Array.from({length:8},(_,i)=>{
  const x=454-i*5,y=646+i*45,wLock=53-i*3;
  return `<path d="M${x} ${y} q${wLock} -3 ${wLock} 28 q0 27 -${wLock} 54 q-${wLock} -15 -${wLock} -44 q5 -28 ${wLock} -38Z" fill="url(#hairFill)" stroke="${ink}" stroke-width="${(w*.7).toFixed(2)}"/><path d="M${x-wLock+6} ${y+28} q${wLock} 9 ${wLock+8} 38" fill="none" stroke="${sheen}" opacity="${sheenOp}" stroke-width="3"/>`;
 }).join('');
 return '<g data-profile-braid>'+locks+'<path d="M397 1029 Q406 1053 389 1082 Q422 1079 434 1030Z" fill="url(#hairFill)"/><path d="M397 1030 L433 1033" stroke="#a87845" stroke-width="10"/></g>';
}
function profileDumallaSvg(){
 const col=state.headwearColour,fold=bodyShade(col,.30),edge=characterStyle().ink||'#25232a',cfg=characterStyle().headwear||{};
 const shell='M416 649 C367 591 366 491 403 385 C437 281 496 188 584 168 C674 145 742 200 785 297 C825 385 831 472 794 521 Q755 507 733 496 Q620 512 553 583 Q476 593 448 664Z';
 const fifty=state.fiftyEnabled?`<path data-fifty-underscarf="profile" d="M740 340 Q800 355 815 420 L805 495 Q770 485 735 485 Q765 415 740 340Z" fill="${/^#[0-9a-f]{6}$/i.test(state.fiftyColour||'')?state.fiftyColour:'#e6dfd1'}" stroke="${edge}" stroke-width="4.5" stroke-linejoin="round"/>`:'';
 const pat=(typeof state!=='undefined'&&state.headwearPattern&&state.headwearPattern!=='solid'&&typeof clothPatternOverlaySvg==='function')?clothPatternOverlaySvg(state.headwearPattern,col,[shell],5,'.75'):'';
 const sheen=`<path d="M442 365 Q535 235 680 205" fill="none" stroke="${cfg.sheen||'#fff7ea'}" stroke-width="5.5" stroke-linecap="round" opacity="${cfg.highlightOpacity??.22}"/>`;
 return `<g stroke-linejoin="round">${fifty}<path d="${shell}" fill="${col}" stroke="${edge}" stroke-width="${((characterStyle().outline.profile||7)*.85*(cfg.strokeScale??1)).toFixed(2)}"/>${pat}<path d="M399 559 Q495 474 779 407 M391 509 Q511 411 772 359 M399 449 Q514 367 750 312 M416 382 Q527 311 722 270 M446 312 Q554 260 692 231 M406 607 Q521 506 792 454" fill="none" stroke="${fold}" stroke-width="6" stroke-linecap="round"/>${sheen}</g>`;
}
function profileLayer(id,original){
 const reflect=art=>`<g transform="translate(1254 0) scale(-1 1)">${art}</g>`;
 const place=(x,scale,source,art)=>reflect(`<g transform="translate(${x} 0) scale(${scale} 1) translate(${-source} 0)">${art}</g>`);
 const eye=art=>`<g clip-path="url(#anitoonsEyeLeft)">${art}</g>`;
 const clipped=art=>reflect(`<g clip-path="url(#anitoonsProfileFace)">${art}</g>`);
 if((id==='frontHair'||id==='hairBack')&&['sideBraid','indianSideBraid'].includes(state.hair))return reflect(profileBraidSvg(id==='frontHair'));
 if((id==='frontHair'||id==='hairBack')&&profileLooseHair.has(state.hair)){
  const placed=`<g transform="translate(605 -32) scale(.86 1) translate(-627 0)">${original}</g>`;
  return reflect(`<g clip-path="url(#profileHairline)">${placed}</g>`);
 }
 if(id==='headwearFront'&&state.headwear==='dumalla')return reflect(profileDumallaSvg());
 if(id==='face'){
  const contour=profileFaceContour(state.head,state.nose,garmentDesign().wovenSuit);
  if(isHijab()||state.headwear==='chunni')return reflect(inkedFaceSvg(contour,true,state.head));
  const earScale=state.ears==='small'?.76:1;
  const ear=state.ears==='pointed'?`<path d="M564 626 Q541 624 508 598 Q485 660 538 704 Q564 708 558 682 Q539 659 564 626Z" fill="url(#skinFill)" stroke="${characterStyle().ink||'#976c57'}" stroke-width="${((characterStyle().outline.profile||6)*.72).toFixed(2)}"/>`:profileEarSvg();
  const profileEarring=typeof earringSvg==='function'?earringSvg('profile',state.earrings,state.ears):'';
  const face=inkedFaceSvg(contour,true,state.head);
  return reflect(`${face}<g data-profile-ear="" transform="translate(540 655) scale(${earScale}) translate(-540 -655)">${headSilhouetteInk('profileEar',ear)}${profileEarring}</g>`);
 }
 switch(id){
 case 'earLeft': case 'earRight': case 'noseGroup': return '';
 case 'eyeGroup': return place(747,.58,548,eye(original));
 case 'eyebrowGroup': return place(747,.58,548,`<g transform="translate(0 58)">${eye(original)}</g>`);
 case 'glassesGroup': return place(750,.65,548,eye(original))+reflect('<path d="M706 600 L548 639" fill="none" stroke="'+(state.glassesColour||'#443b38')+'" stroke-width="'+(8*(characterStyle().glasses?.strokeScale||1)).toFixed(2)+'" stroke-linecap="round"/>');
 case 'mouthGroup': return clipped(profileMouthSvg());
 case 'moustacheGroup': return clipped(profileMoustacheSvg(state.moustache,undefined,liveMouthCue.key,liveMouthCue.from,liveMouthCue.t));
 case 'beardGroup': return reflect(fitBeardLength(profileBeardSvg(state.beard,undefined,liveMouthCue.key,liveMouthCue.from,liveMouthCue.t),true));
 default:
  if(id==='frontHair')return place(614,.83,627,`<g transform="translate(0 -45)">${original}</g>`);
  return place(614,.83,627,original);
 }
}
function extractSvgDefs(markup){
 let defs='';
 const body=markup.replace(/<defs>([\s\S]*?)<\/defs>/g,(_,inner)=>{defs+=inner;return '';});
 return {defs:defs?`<defs>${defs}</defs>`:'',body};
}
function projectCameraMarkup(id,original,view=artworkView()){
 view=artworkView(view);
 const eyes=id==='eyeGroup'||id==='eyebrowGroup';
 const spacing=eyes?14*faceAmount(state.head,'eyeSpacing'):0;
 const tilt=eyes?faceAmount(state.head,'asymmetry')*(id==='eyeGroup'?5:10):0;
 if(view==='front'&&(spacing||tilt)&&original){
  const {defs,body}=extractSvgDefs(original);
  return defs+['Left','Right'].map((side,i)=>`<g transform="translate(${i?spacing:-spacing} ${i?tilt:-tilt})"><g clip-path="url(#anitoonsEye${side})">${body}</g></g>`).join('');
 }
 if(view==='front'||!original)return original;
 const turn=cameraDirections[view];
 if(view==='profileLeft')return profileLayer(id,original);
 if(id==='torso')return projectTorsoMarkup(original,turn);
 if((id==='earRight'&&turn>0)||(id==='earLeft'&&turn<0))return '';
 const {defs,body}=extractSvgDefs(original);
 // Keep each eye and brow as one shape on the curved surface: a moderate
 // far-eye reduction preserves the iris and expression instead of stretching it.
 if(id==='eyeGroup'||id==='eyebrowGroup')return defs+[[548,'Left',-1],[719,'Right',1]].map(([cx,side,sign])=>{
  const near=sign!==turn, scale=near?.98:wovenThreeQuarter(view)?.74:.87;
  return `<g transform="translate(${cameraX(cx+sign*spacing,turn)} ${sign*tilt}) scale(${scale} 1) translate(${-cx} 0)"><g clip-path="url(#anitoonsEye${side})">${body}</g></g>`;
 }).join('');
 // Keep the nose in one piece and just ahead of the rest of the face as it turns.
 if(id==='noseGroup')return `<g transform="translate(${cameraNoseX(turn)} 0) scale(.90 1) translate(-627 0)">${original}</g>`;
 return defs+cameraCuts.slice(0,-1).map((x,i)=>{
  const end=cameraCuts[i+1],scale=(cameraX(end,turn)-cameraX(x,turn))/(end-x);
  const depth=['mouthGroup','moustacheGroup'].includes(id)?turn*(wovenThreeQuarter(view)?17:9):0;
  const shift=cameraX(x,turn)-scale*x+depth;
  return `<g transform="matrix(${scale} 0 0 1 ${shift} 0)"><g clip-path="url(#anitoonsCameraStrip${i})">${body}</g></g>`;
 }).join('');
}
function cameraProjectLayer(id,original){
 document.getElementById(id).innerHTML=cameraMarkup(id,original);
}
// One assembly path for the editor, animation cards and scene actors.
function renderCharacterRig(root,bodyPose=state.pose){
 root.dataset.visualStyle=normalizeVisualStyle(state.visualStyle);
 applyPremiumPalette(root,state);
 applyFacing(root,cameraView);
 const profileClip=root.querySelector('[id$="anitoonsProfileFace"] path');
 if(profileClip)profileClip.setAttribute('d',profileFaceContour());
 const layers=Object.fromEntries([...reactionHeadIds,'torso'].map(id=>[id,root.querySelector('#'+id)]));
 const covered=state.headwear&&state.headwear!=='none'&&state.headwear!=='headband';
 const earsCoveredByCover=['chunni','hijab','wrappedHijab'].includes(state.headwear);
 const activeView=artworkView();
 const turn=cameraDirections[activeView]||0;
 let frontEarrings='';
 if(typeof earringSvg==='function'&&state.earrings&&state.earrings!=='none'&&!earsCoveredByCover&&activeView!=='profileLeft'){
  const earL=turn<0?'':earringSvg('L',state.earrings,state.ears);
  const earR=turn>0?'':earringSvg('R',state.earrings,state.ears);
  const projectEar=(el,cx)=>el?(!turn?el:`<g transform="translate(${(cameraX(cx,turn)-cx).toFixed(2)} 0)">${el}</g>`):'';
  frontEarrings=`<g data-earrings-overlay="">${projectEar(earL,412)}${projectEar(earR,858)}</g>`;
 }
 const head={
  face:cameraFaceOriginal,hairBack:covered?'':hairBack[state.hair],frontHair:covered?'':hairFront[state.hair],
  headwearBack:isHijab()?'':headwearBackSvg(state.headwear||'none'),headwearFront:isHijab()?'':headwearSvg(state.headwear||'none'),
  earLeft:earsCoveredByCover?'':ears[state.ears].L,earRight:earsCoveredByCover?'':ears[state.ears].R,
  eyebrowGroup:browSvg(state.brows),eyeGroup:eyesSvg(state.eyes),noseGroup:noseSvg(state.nose),
  beardGroup:jawBeardSvg(state.mouth),mouthGroup:mouthGroupMarkup(state.mouth),
  moustacheGroup:moustacheSvg(state.moustache),glassesGroup:glassesSvg()
 };
 for(const [id,art] of Object.entries(head)){
  layers[id].removeAttribute('transform');
  layers[id].innerHTML=cameraMarkup(id,art);
 }
 if(frontEarrings){
  const earOverlay=fittedHeadSvg('headwearFront',frontEarrings,undefined,undefined,activeView);
  layers.headwearFront.insertAdjacentHTML('afterbegin',earOverlay);
 }
 layers.torso.removeAttribute('transform');
 layers.torso.innerHTML=bodyRigSvg(bodyPose,artworkView(),state.framing==='full');
 poseSpeechJaw(layers.face,state.mouth);
 poseTalkingArms(0,0,root);
 return layers;
}
// Hinge below the ears. The lower lip and chin travel together, while
// long loose hair follows with less excursion than the hair at the jaw.
function speechPoint(x,y,opening,profile){
 const ramp=t=>Math.max(0,Math.min(1,t));
 const hinge=profile?ramp((x-540)/215):1-.72*ramp(Math.abs(x-627)/205);
 const drop=opening*hinge*ramp((y-733)/64);
 const travel=drop*(32-18*ramp((y-865)/110));
 return {x:x-(profile?drop*8:0),y:y+travel};
}
const speechPaths=new WeakMap();
function poseSpeechJaw(face,key,from=key,t=1){
 const opening=mouthOpeningFor(key,from,t),pucker=speechPucker(key,from,t);
 const profile=artworkView()==='profileLeft';
 let rig=speechPaths.get(face);
 if(!rig||rig.first!==face.firstChild){
  const paths=[...face.querySelectorAll('path')].filter(path=>!path.closest('[data-profile-ear]'));
  const mask=profile&&face.closest('svg')?.querySelector('[id$="anitoonsProfileFace"] path');
  if(mask)paths.push(mask);
  const groups=new Map();
  for(const path of paths){
   const d=path.dataset.jawRest||path.getAttribute('d');
   if(!d||/[aA]/.test(d))continue;
   if(!groups.has(d))groups.set(d,[]);
   groups.get(d).push(path);
  }
  rig={first:face.firstChild,groups};
  speechPaths.set(face,rig);
 }
 if(rig.opening===opening&&rig.pucker===pucker)return;
 rig.pucker=pucker;
 rig.opening=opening;
 for(const [d,paths] of rig.groups){
  const shape=opening||pucker?mapRigPath(d,(x,y)=>{
   const point=speechPoint(x,y,opening,profile);
   if(profile&&x>770)point.x+=pucker*Math.max(0,1-Math.abs(y-746)/46);
   return point;
  }):d;
  for(const path of paths){
   if(opening&&!path.dataset.jawRest)path.dataset.jawRest=d;
   UmtoMotion.attr(path,'d',shape);
  }
 }
}
function jawBeardSvg(){
 return beardSvg(state.beard);
}
// Bearded faces read best when the lips sit in a shaded hollow of the beard,
// so the mouth never looks pasted on top of flat hair.
function mouthSocketSvg(key=state.mouth,from=key,t=1){
 if(state.beard==='none'||fittedFullBeards.has(state.beard))return '';
 const o=mouthOpeningFor(key,from,t),wid=(state.width||100)/100,base=state.beardColour||'#2b2727';
 const cy=762+(state.position||0)+o*10,rx=(70+o*16)*wid,ry=26+o*26;
 return `<ellipse cx="627" cy="${cy}" rx="${rx}" ry="${ry}" fill="${mouthMix(base,'#150e0c',.45)}" opacity=".38"/>`+
  `<ellipse cx="627" cy="${cy+2}" rx="${rx*.72}" ry="${ry*.7}" fill="${mouthMix(base,'#150e0c',.6)}" opacity=".3"/>`;
}
function mouthGroupMarkup(key,from=key,t=1){
 liveMouthCue.key=key;liveMouthCue.from=from;liveMouthCue.t=t;
 return mouthSocketSvg(key,from,t)+`<g transform="translate(627 ${756+state.position}) scale(${state.width/100} 1)">${mouthSvg(key,state.mouthStyle,from,t)}</g>`;
}

const reaction={playing:false,raf:0,started:0,key:'neutral',button:null};
const reactionHeadIds=[...cameraAnimatedLayerIds,'face'];
const liveCharacter={layers:null,faceParts:{}};
const supportedActingWeight=new Set(['talk','explain','wave','laugh','sad','surprise','countOne','shrug','think','delight','astonished']);
function reactionHeadTransform(p,id){
 const pivot=bodyHeadPivot();
 let transform=`translate(${p.x} ${p.y}) rotate(${p.angle} 627 ${pivot})`;
 if(p.headFlex){
  const height=1+p.headFlex;
  transform+=` translate(627 ${pivot}) scale(${1/height} ${height}) translate(-627 ${-pivot})`;
 }
 if(!p.yaw)return transform;
 const radians=p.yaw*Math.PI/180;
 const depth={eyeGroup:48,eyebrowGroup:48,glassesGroup:50}[id]||0;
 return transform+` translate(${627+Math.sin(radians)*depth} 0) scale(${Math.cos(radians)} 1) translate(-627 0)`;
}
function reactionPose(key,seconds,period=3.6,release=3){
 const pose=sampleCharacterPose(key,seconds,period,release);
 const duration=['walk','idle','mathaTek'].includes(key)?animationDuration(key):period;
 pose.flow=UmtoMotion.bodyDynamics(key,seconds,duration,pose,fabricMaterial('garment').delay);
 // Small accents are taken up by the ribs. Translating the complete rig
 // would lift the planted soles whenever a character laughs or speaks.
 if(pose.flow&&!isFloorPosture(key))pose.body=0;
 return pose;
}
function sampleCharacterPose(key,seconds,period,release){
 if(key==='idle'){
  const motion=UmtoMotion.idleMotion(seconds),pivot=bodyHeadPivot(),waist=profileWaistY();
  const waistLean=.020*motion.sway,waistBreath=.016*motion.breath-.005;
  const arms=restingBodyPose();
  for(const [i,side] of ['left','right'].entries()){
   const sign=i?1:-1;
   arms[side][0]+=sign*motion.shoulderLag*1.25;
   arms[side][1]+=sign*motion.breath*.9;
   arms[side][2]+=sign*motion.hairLag*1.6;
  }
  return {mouth:'closed',eyes:'open',brows:'neutral',gazeX:motion.gaze,blink:motion.blink,
   x:(pivot-waist)*waistLean,y:(pivot-waist)*waistBreath,angle:.78*motion.shoulderLag,headFlex:.004*motion.shoulderLag,
   body:0,waistLean,waistBreath,arms,hairFollow:1.7*motion.hairLag,fabricTime:seconds,fabricFollow:motion.shoulderLag*.6};
 }
 const pose=authoredReactionPose(key,seconds,period,release);
 if(key==='walk'){
  const step=Math.cos(seconds*Math.PI*4/1.2);
  pose.waistBreath=-.012*step;
  // Shift the chest over the stance foot while the opposite leg swings.
  pose.waistLean=artworkView()==='profileLeft'?.012:.032*Math.sin(seconds*Math.PI*2/1.2-.4);
  pose.headFlex=-.005*Math.cos((seconds-.07)*Math.PI*4/1.2);
  pose.y-=2.5*(1-step);
  pose.mouth='smile';
 }else if(supportedActingWeight.has(key)&&!pose.waistLean&&!pose.waistPitch){
  const time=((seconds%period)+period)%period;
  const weight=armGestureWeight(time,release);
  const flex=UmtoMotion.actingFlex(key,time)*weight;
  pose.waistLean=(.009*Math.sin(time*2.05)+.0007*pose.angle)*weight;
  pose.waistBreath=UmtoMotion.clamp(.004*(1-Math.cos(time*2.5))*weight+flex,-.023,.023);
  pose.headFlex=flex*.46;
 }
 if(pose.waistBreath!==undefined){
  const reach=bodyHeadPivot()-profileWaistY();
  pose.x+=reach*(pose.waistLean||0);
  pose.y+=reach*pose.waistBreath;
 }
 // Compare time samples instead of retaining frame history. Loose hair leads
 // into the next pose and settles after a change in head direction.
 if(key==='walk'||key==='dance'){
  pose.hairFollow=Math.sin((seconds-.12)*Math.PI*4/1.2)*2.0;
 }else if(!pose.matha&&(profileLooseHair.has(state.hair)||tailHairStyles.has(state.hair))){
  const previous=authoredReactionPose(key,seconds-.12,period,release);
  pose.hairFollow=UmtoMotion.clamp((previous.angle-pose.angle)*.62+(previous.x-pose.x)*.048,-4.5,4.5);
 }
 pose.fabricTime=seconds;
 if(key==='walk')pose.fabricWalk=seconds;
 pose.fabricTalking=key==='talk'||key==='explain'||key.startsWith('explain');
 pose.fabricFollow=key==='walk'?1.8*Math.sin((seconds-.16)*Math.PI*4/1.2):(pose.hairFollow||0)*.28-(pose.yaw||0)*.06;
 return pose;
}
function authoredReactionPose(key,seconds,period,release){
 if(key==='mathaTek')period=animationDuration(key);
 const t=((seconds%period)+period)%period,active=UmtoMotion.smooth((release-t)/.4),rise=UmtoMotion.smooth(t/.32),weight=active*rise;
 const blink=t>2.82&&t<2.96;
 const pose={mouth:'closed',eyes:blink?'closed':'open',brows:'neutral',x:0,y:0,angle:0,body:0};
 if(key==='smile')Object.assign(pose,{mouth:'smile',mouthFrom:'closed',mouthMix:UmtoMotion.smooth(t/.58)*active,eyes:blink?'closed':weight>.45?'happy':'open',brows:'neutral',angle:-1.5*weight,y:-3*weight});
 if(key==='laugh'){
  const burst=(center,width)=>Math.exp(-(((t-center)/width)**2));
  const laugh=burst(.70,.20)+.87*burst(1.19,.22)+.64*burst(1.81,.29);
  Object.assign(pose,{mouth:'laugh',mouthFrom:'smile',mouthMix:Math.min(1,laugh),eyes:blink?'closed':'happy',brows:'raised',y:-8*laugh,angle:2.6*laugh,body:-3*laugh});
 }
 if(key==='sad')Object.assign(pose,{mouth:'sad',eyes:blink?'closed':'sleepy',brows:'sad',angle:-2.5*weight,y:(5+2*Math.sin(t*2.3))*weight,body:2*Math.sin(t*2.3)*weight});
 if(key==='surprise')Object.assign(pose,{mouth:t<1.7?'O':'U',eyes:blink?'closed':'surprised',brows:'raised',y:-6*weight,angle:Math.sin(t*3)*.7*weight,body:-2*weight});
 if(key==='angry')Object.assign(pose,{mouth:t<1.8?'MBP':'closed',eyes:blink?'closed':'open',brows:'angry',x:Math.sin(t*17)*2*weight,y:2*weight,angle:Math.sin(t*7)*.65*weight,body:Math.sin(t*3)*.6*weight});
 if(key==='calm'){
  const settle=UmtoMotion.smooth(t/1.1)*active;
  pose.eyes=blink?'closed':'open';
  pose.y=7*settle;
  pose.angle=1.8*settle;
 }
 if(['worried','confused','determined','proud','shy'].includes(key)){
  const [mouth,eyes,brows]=EXPRESSIONS[key];
  Object.assign(pose,{mouth,eyes:blink?'closed':eyes,brows,angle:({worried:-2,confused:5,determined:0,proud:-2,shy:4})[key]*weight,y:({worried:3,confused:0,determined:1,proud:-3,shy:5})[key]*weight});
 }
 if(['fear','delight','relief','skeptical','curious','embarrassed','disgust','astonished','pout'].includes(key)){
  const [mouth,eyes,brows]=EXPRESSIONS[key],anticipate=UmtoMotion.smooth(t/.22),settle=Math.exp(-Math.max(0,t-.35)*1.5),bounce=Math.sin(t*8)*settle;
  Object.assign(pose,{mouth,eyes:blink?'closed':eyes,brows});
  if(key==='fear')Object.assign(pose,{mouth:t<.65?'O':t<1.8?'A':'MBP',x:3*Math.sin(t*19)*weight,y:-12*anticipate*settle*weight,angle:-4*weight});
  if(key==='delight')Object.assign(pose,{mouth:t<.38?'O':t<2.35?'laugh':'smile',eyes:blink?'closed':t>.45?'happy':'surprised',y:-16*Math.abs(bounce)*weight,angle:4*Math.sin(t*5)*weight,body:-3*Math.abs(bounce)*weight});
  if(key==='relief')Object.assign(pose,{mouth:t<.75?'O':'smile',eyes:t<.3?'open':'closed',y:7*Math.sin(Math.min(1,t/1.8)*Math.PI)*weight,angle:2*weight});
  if(key==='skeptical')Object.assign(pose,{mouth:t<.45?'closed':'MBP',angle:-6*weight});
  if(key==='curious')Object.assign(pose,{mouth:t<.8?'O':'smile',angle:7*Math.sin(Math.min(1,t/.7)*Math.PI/2)*weight,y:-3*weight});
  if(key==='embarrassed')Object.assign(pose,{mouth:t<.6?'MBP':'smile',eyes:blink?'closed':'sleepy',angle:7*weight,y:10*weight});
  if(key==='disgust')Object.assign(pose,{mouth:t<.7?'O':'sad',angle:-7*weight,x:7*weight,y:-5*weight});
  if(key==='astonished')Object.assign(pose,{mouth:t<1.25?'A':'O',eyes:blink?'closed':'surprised',y:-24*anticipate*settle*weight,angle:-6*bounce*weight});
  if(key==='pout')Object.assign(pose,{mouth:'U',angle:4*weight,y:5*Math.sin(t*2)*weight});
 }
 return extendAnimationPose(key,t,weight,pose,armGestureWeight(t,release));
}
function stopReaction(restore=true){
 reaction.pausedAt=0;reaction.playing=false;if(reaction.raf)cancelAnimationFrame(reaction.raf);reaction.raf=0;liveCharacter.faceParts={};
 for(const id of [...reactionHeadIds,'torso'])document.getElementById(id).removeAttribute('transform');
 svg.removeAttribute('data-reaction');
 const arms=document.getElementById('headshotArms');if(arms)arms.remove();
 if(typeof restoreHeadshotTorso==='function')restoreHeadshotTorso();
 if(typeof syncAnimationPlayback==='function')syncAnimationPlayback(false);
 if(reaction.button)reaction.button.textContent='▶ Animate reaction';
 if(restore)render();
}
function reactionTick(now){
 if(!reaction.playing)return;
 const seconds=(now-reaction.started)/1000,p=reactionPose(reaction.key,seconds);
 const {torso}=liveCharacter.layers;
 if(isFloorPosture(reaction.key)&&state.framing==='full'&&!torso.querySelector('[data-floor-posture="'+reaction.key+'"]')){
  torso.innerHTML=bodyRigSvg(reaction.key,artworkView(),true);
 }
 if(!p.matha?.fold)poseHeadshotArms(p,seconds);
 paintCharacterFrame(liveCharacter,p,p.body);
 reaction.raf=requestAnimationFrame(reactionTick);
}
function startReaction(key,explicit=false){
 stopReaction(false);
 if(key==='neutral'||(!explicit&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 reaction.key=key;reaction.started=performance.now();reaction.playing=true;liveCharacter.faceParts={};
 svg.setAttribute('data-reaction',key);
 if(reaction.button)reaction.button.textContent='■ Pause reaction';
 reaction.raf=requestAnimationFrame(reactionTick);
}
function render(skipPreviewTiles=false){
 applyFraming();
 liveCharacter.layers=renderCharacterRig(svg);
 liveCharacter.faceParts={};
 document.getElementById('status').innerHTML=`Mouth <b>${mouthNames[state.mouth]}</b> · Eyes <b>${catalogs.eyes[state.eyes]}</b> · Hair <b>${catalogs.hair[state.hair]}</b>`;
 for(const e of document.querySelectorAll('.choice'))e.setAttribute('aria-pressed',String(e.dataset.key===state[active]));
 if(!skipPreviewTiles){updateFour();updateFocus();}
}
function smallTile(tab,key){if(tab==='glasses')return `<svg viewBox="440 525 375 170" aria-hidden="true">${key==='none'?line('M590 570 L665 645 M665 570 L590 645',6):glassesSvg(key)}</svg>`;if(tab==='facialHair')return combinedFacialHairTile(key);if(tab==='beard'||tab==='moustache')return facialHairTile(tab,key);if(tab==='headwear'&&(key==='wrappedHijab'||key==='hijab'))return `<svg viewBox="180 220 895 1220" aria-hidden="true"><ellipse cx="637" cy="656" rx="213" ry="258" fill="#fff"/>${hijabSvg('front',key==='wrappedHijab','#554661')}</svg>`;if(tab==='headwear')return `<svg viewBox="175 50 950 1190" aria-hidden="true">${headwearBackSvg(key,'#2b2727')}<path d="M441 550 C426 485 432 414 478 369 C515 330 568 320 627 322 C689 319 747 336 789 376 C834 419 849 483 838 550 C849 611 847 660 834 714 C824 758 799 807 760 838 C720 870 674 890 627 890 C586 887 550 873 523 854 C484 828 455 790 443 722 C429 651 437 582 441 550Z" fill="#fff" stroke="#777" stroke-width="7"/>${headwearSvg(key,'#2b2727')}</svg>`;if(tab==='hair'){return `<svg viewBox="225 70 825 1080" aria-hidden="true"><path d="M441 550 C426 485 432 414 478 369 C515 330 568 320 627 322 C689 319 747 336 789 376 C834 419 849 483 838 550 C849 611 847 660 834 714 C824 758 799 807 760 838 C720 870 674 890 627 890 C586 887 550 873 523 854 C484 828 455 790 443 722 C429 651 437 582 441 550 Z" fill="#fff" stroke="#777" stroke-width="7"/>${hairBack[key]}<path d="M441 550 C426 485 432 414 478 369 C515 330 568 320 627 322 C689 319 747 336 789 376 C834 419 849 483 838 550 C849 611 847 660 834 714 C824 758 799 807 760 838 C720 870 674 890 627 890 C586 887 550 873 523 854 C484 828 455 790 443 722 C429 651 437 582 441 550 Z" fill="#fff" stroke="#777" stroke-width="7"/>${hairFront[key]}</svg>`}
 if(tab==='ears')return `<svg viewBox="300 570 670 200">${ears[key].L}${ears[key].R}</svg>`;
 if(tab==='eyes')return `<svg viewBox="430 540 400 150">${eyesSvg(key)}</svg>`;
 if(tab==='brows')return `<svg viewBox="440 450 375 110">${Object.hasOwn(browStyles||{},key)?browSvg('neutral',key):browSvg(key)}</svg>`;
 if(tab==='nose')return `<svg viewBox="570 645 130 96">${noseSvg(key)}</svg>`;
 let m=tab==='mood'?{neutral:'closed',smile:'smile',surprise:'O',anger:'MBP',sleepy:'closed',sad:'closed'}[key]:key;
 return `<svg viewBox="-115 -67 230 150">${mouthSvg(m)}</svg>`;
}
function drawChoices(){document.getElementById('category').textContent={mouth:'Talking visemes + expression mouths',eyes:'Independent eye states',brows:'Eyebrow expressions',nose:'Nose variations',hair:'Complete hair silhouettes',ears:'Actual ear outlines',mood:'Emotion presets'}[active];const choices=document.getElementById('choices');choices.textContent='';for(const [key,label] of Object.entries(catalogs[active])){const b=document.createElement('button');b.className='choice';b.dataset.key=key;b.setAttribute('aria-pressed','false');b.innerHTML=smallTile(active,key)+'<b>'+label+'</b>';b.onclick=()=>{stopDemo();if(active==='mood'){const o={neutral:['closed','open','neutral'],smile:['smile','happy','raised'],surprise:['O','surprised','raised'],anger:['MBP','open','angry'],sleepy:['closed','sleepy','neutral'],sad:['sad','open','sad']};[state.mouth,state.eyes,state.brows]=o[key];}else state[active]=key;render()};choices.appendChild(b)}render()}
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{active=b.dataset.tab;for(const a of document.querySelectorAll('[data-tab]'))a.setAttribute('aria-selected',String(a===b));drawChoices()};
// Motion compositor: same registered SVG mouth anchor for all visemes.
const presetLa='closed:100 EE:170 O:180 closed:80 U:220 O:170 closed:150';
const presetMama='closed:120 MBP:155 A:260 MBP:145 A:265 closed:220';
const motion={playing:false,raf:0,startedAt:0,cues:[],duration:0,prevActive:-1,audioUrl:null,useAudio:false,speed:1};
const speechAudio=new Audio();speechAudio.preload='metadata';
const cueInput=document.getElementById('cueInput'), playhead=document.getElementById('playhead');
const validVisemes=new Set(Object.keys(mouthNames));
function parseCues(){
 const tokens=cueInput.value.trim().split(/[\s,;]+/).filter(Boolean).slice(0,100);
 const result=[];
 for(const token of tokens){const match=token.match(/^([a-zA-Z]+)(?::(\d{1,4}))?$/);if(!match)continue;
  let name=match[1].toUpperCase();if(name==='CLOSED')name='closed';if(['SMILE','SAD','LAUGH'].includes(name))name=name.toLowerCase();
  if(!validVisemes.has(name))continue;
  result.push({key:name,ms:Math.max(65,Math.min(1800,Number(match[2]||220)))});
 }
 if(!result.length)result.push({key:'closed',ms:300});
 return result;
}
function calculateTimeline(){
 const cues=parseCues();const sum=cues.reduce((a,c)=>a+c.ms,0);
 const scale=motion.useAudio&&isFinite(speechAudio.duration)&&speechAudio.duration>0?(speechAudio.duration*1000/sum):1;
 let t=0;motion.cues=cues.map(c=>{const out={...c,start:t,duration:c.ms*scale};t+=out.duration;out.end=t;return out});motion.duration=t;
 const lane=document.getElementById('cueTimeline');lane.textContent='';
 for(const [i,c] of motion.cues.entries()){
  const b=document.createElement('button');b.type='button';b.className='cue';b.style.flexGrow=String(Math.max(1,c.duration));b.dataset.active='false';b.textContent=c.key;b.title=`${c.key} · ${(c.duration/1000).toFixed(2)} sec`;
  b.setAttribute('aria-label',`${c.key} at ${(c.start/1000).toFixed(2)} seconds`);
  b.onclick=()=>seekSpeech(c.start);lane.appendChild(b);
 }
 document.getElementById('timeReadout').textContent=`0.00 / ${(motion.duration/1000).toFixed(2)} s`;
 return motion.cues;
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Interpolate one lip shape and synchronize the attached facial hair.
function composeMouth(viseme,from=viseme,t=1){
 poseSpeechJaw(cameraFace,viseme,from,t);
 cameraProjectLayer('mouthGroup',mouthGroupMarkup(viseme,from,t));
 cameraProjectLayer('beardGroup',jawBeardSvg(viseme,from,t));
 cameraProjectLayer('moustacheGroup',moustacheSvg(state.moustache,undefined,viseme,from,t));
}
function seekSpeech(ms){
 const t=clamp(ms,0,motion.duration);
 if(motion.useAudio&&speechAudio.src){try{speechAudio.currentTime=t/1000}catch{}}
 motion.startedAt=performance.now()-t/motion.speed;
 motion.paintedCue='';showSpeechAt(t);
}
function showSpeechAt(ms){
 const cues=motion.cues;if(!cues.length)return;
 const t=clamp(ms,0,Math.max(0,motion.duration-0.01));
 let idx=cues.findIndex(c=>t<c.end);if(idx<0)idx=cues.length-1;
 const cur=cues[idx],prev=cues[idx-1]||cur,duration=Math.min(72,cur.duration*.34,prev.duration*.34);
 const blend=prev.key===cur.key||!duration?1:Math.min(1,Math.max(0,(t-cur.start)/duration));
 const step=blend>=1?1:Math.round(blend*12)/12,signature=[cur.key,step===1?cur.key:prev.key,step].join(':');
 if(motion.paintedCue!==signature){composeMouth(cur.key,prev.key,step);motion.paintedCue=signature;}
 state.mouth=cur.key;
 const label=document.getElementById('activeReadout');label.textContent=mouthNames[cur.key]||({E:'EE / teeth',I:'EE / teeth',L:'EE / teeth',TH:'EE / teeth',SH:'U / pucker'}[cur.key])||cur.key;
 document.getElementById('timeReadout').textContent=`${(ms/1000).toFixed(2)} / ${(motion.duration/1000).toFixed(2)} s`;
 playhead.value=String(Math.round(ms/motion.duration*1000)||0);
 if(idx!==motion.prevActive){
  const btns=document.querySelectorAll('.cue');btns.forEach((b,i)=>b.dataset.active=String(i===idx));motion.prevActive=idx;
  document.getElementById('status').innerHTML=`Playing <b>${mouthNames[cur.key]}</b> · ${motion.useAudio?'Audio-guided duration':'Manual cue sequence'} · blended visemes`;
 }
}
function motionTick(now){
 if(!motion.playing)return;
 const elapsed=motion.useAudio?Math.max(0,speechAudio.currentTime*1000):Math.max(0,(now-motion.startedAt)*motion.speed);
 showSpeechAt(Math.min(motion.duration,elapsed));
 poseTalkingArms(elapsed,motion.duration);
 if(elapsed>=motion.duration-10 ||(motion.useAudio&&speechAudio.ended)){stopDemo(false);return}
 motion.raf=requestAnimationFrame(motionTick);
}
function stopDemo(resetView=true){
 stopReaction(false);
 motion.playing=false;if(motion.raf)cancelAnimationFrame(motion.raf);motion.raf=0;
 speechAudio.pause();poseTalkingArms();
 document.getElementById('demo').textContent='▶ Speech demo';document.getElementById('artDemo').textContent='▶ Smile · Sad · Laugh';
 document.getElementById('speechPlay').textContent='▶ Play speech';
 motion.paintedCue='';
 if(resetView){motion.prevActive=-1;for(const b of document.querySelectorAll('.cue'))b.dataset.active='false';render()}
}
async function startSpeech(){
 stopDemo();calculateTimeline();motion.prevActive=-1;
 motion.speed=+document.getElementById('tempo').value/100;motion.startedAt=performance.now();motion.playing=true;
 if(motion.useAudio){speechAudio.currentTime=0;speechAudio.playbackRate=motion.speed;
  try{await speechAudio.play()}catch(e){motion.playing=false;document.getElementById('audioStatus').textContent='Audio playback blocked by browser: '+e.message;render();return}}
 document.getElementById('speechPlay').textContent='■ Stop speech';
 motion.raf=requestAnimationFrame(motionTick);
}
document.getElementById('speechPlay').onclick=()=>motion.playing?stopDemo():startSpeech();
document.getElementById('speechStop').onclick=()=>stopDemo();
document.getElementById('presetLa').onclick=()=>{stopDemo();cueInput.value=presetLa;calculateTimeline();showSpeechAt(0)};
document.getElementById('presetMama').onclick=()=>{stopDemo();cueInput.value=presetMama;calculateTimeline();showSpeechAt(0)};
cueInput.addEventListener('change',()=>{stopDemo();calculateTimeline()});
document.getElementById('tempo').oninput=e=>{motion.speed=e.target.value/100;document.getElementById('tempoVal').textContent=motion.speed.toFixed(1)+'×';if(motion.useAudio)speechAudio.playbackRate=motion.speed;if(motion.playing&&!motion.useAudio){let t=Number(playhead.value)/1000*motion.duration;motion.startedAt=performance.now()-t/motion.speed}};
playhead.oninput=e=>{if(!motion.cues.length)calculateTimeline();seekSpeech(e.target.value/1000*motion.duration)};
speechAudio.onended=()=>{if(motion.playing)stopDemo(false)};
document.getElementById('audioFile').onchange=e=>{
 stopDemo();if(motion.audioUrl)URL.revokeObjectURL(motion.audioUrl);
 const f=e.target.files?.[0];motion.audioUrl=f?URL.createObjectURL(f):null;motion.useAudio=!!f;
 if(f){speechAudio.src=motion.audioUrl;document.getElementById('audioStatus').textContent=`Selected ${f.name} · reading duration…`;speechAudio.onloadedmetadata=()=>{calculateTimeline();document.getElementById('audioStatus').textContent=`${f.name} · ${speechAudio.duration.toFixed(2)} s · viseme timing scaled to track length (not automatically recognized)`}}else{speechAudio.removeAttribute('src');speechAudio.load();document.getElementById('audioStatus').textContent='No audio selected · cue demo only'}
 calculateTimeline();
};
document.getElementById('demo').onclick=()=>{if(motion.playing){stopDemo();return}cueInput.value='closed:100 MBP:145 A:200 EE:190 closed:90 O:210 U:200 FV:160 smile:200 laugh:260 sad:220 closed:170';startSpeech()};
document.getElementById('artDemo').onclick=()=>{if(motion.playing){stopDemo();return}cueInput.value='smile:260 closed:120 sad:260 closed:120 laugh:320 closed:160';startSpeech()};
document.getElementById('blink').onclick=()=>{const e=state.eyes;state.eyes='closed';render();setTimeout(()=>{state.eyes=e;render()},160)};
document.getElementById('width').oninput=e=>{state.width=+e.target.value;render()};document.getElementById('position').oninput=e=>{state.position=+e.target.value;render()};document.getElementById('reset').onclick=()=>{state.width=110;state.position=5;document.getElementById('width').value=110;document.getElementById('position').value=5;render()};
function toSVGString(node){const copy=node.cloneNode(true);copy.setAttribute('xmlns','http://www.w3.org/2000/svg');return new XMLSerializer().serializeToString(copy)}
function saveFile(data,name,type){let blob=data instanceof Blob?data:new Blob([data],{type});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
document.getElementById('exportSvg').onclick=()=>saveFile(toSVGString(svg),'anitoons-v36-character.svg','image/svg+xml');
document.getElementById('exportPart').onclick=()=>{const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${active==='mouth'?'-115 -70 230 160':'0 0 1254 1254'}"><defs><linearGradient id="hairFill"><stop stop-color="#473129"/><stop offset="1" stop-color="#281b1a"/></linearGradient><linearGradient id="skinFill"><stop stop-color="#f5b36f"/><stop offset="1" stop-color="#e79760"/></linearGradient><style>.ink{stroke:#15100f;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}.hairline{stroke:#140e0f;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;fill:none}.thin{stroke:#170e0f;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;fill:none}.designs:is([data-feature="shirt"],[data-feature="bottom"],[data-feature="dress"]) .design{border-radius:16px;aspect-ratio:.92;padding:6px}.designs:is([data-feature="shirt"],[data-feature="bottom"],[data-feature="dress"]) .design svg{height:78%}
.reactionControl{margin:10px 0 0;border:1px solid #ddd;background:white;border-radius:20px;padding:8px 13px;font-size:12px!important}.reactionControl:disabled{opacity:.45;cursor:default}@media(max-width:700px){.reactionControl{margin:2px 15px 10px}}
#previewMount{position:relative}.featureControls{position:absolute;z-index:2;right:8px;bottom:8px;width:108px;padding:8px;border-radius:14px;background:#ffffffeb;box-shadow:0 2px 10px #0001;color:#25303a}.featureControls strong{display:block;text-align:center;font-size:11px;margin-bottom:4px}.fitArrows{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}.fitArrows button{border:1px solid #d6dde0;border-radius:9px;background:white;min-height:29px;padding:2px;font-size:18px!important}.fitArrows [data-move=up]{grid-column:2}.fitArrows [data-move=left]{grid-column:1;grid-row:2}.fitArrows [data-move=reset]{grid-column:2;grid-row:2}.fitArrows [data-move=right]{grid-column:3;grid-row:2}.fitArrows [data-move=down]{grid-column:2;grid-row:3}.featureControls label{display:block;font-size:10px;margin-top:5px}.featureControls output{float:right;font-size:9px;color:#58616a}.featureControls input{display:block;width:100%;margin:3px 0 0;accent-color:#a78349;height:17px}@media(max-width:700px){.featureControls{width:91px;padding:6px;right:6px;bottom:6px}.fitArrows button{min-height:28px}}
</style></defs>${partMarkup(active,state[active])}</svg>`;saveFile(s,'anitoons-'+active+'-'+state[active]+'.svg','image/svg+xml')};
document.getElementById('saveJson').onclick=()=>saveFile(JSON.stringify({version:59,rig:state,armRig:armRigSnapshot(),viewBox:svg.getAttribute('viewBox'),coordinateSystem:[1254,2454]},null,2),'anitoons-rig-v59.json','application/json');
document.getElementById('png').onclick=()=>{const str=toSVGString(svg);const url=URL.createObjectURL(new Blob([str],{type:'image/svg+xml'}));const image=new Image();image.onload=()=>{const canvas=document.createElement('canvas');canvas.width=1254;canvas.height=1254;canvas.getContext('2d').drawImage(image,0,0);URL.revokeObjectURL(url);canvas.toBlob(blob=>saveFile(blob,'anitoons-v36-'+state.mouth+'.png','image/png'),'image/png')};image.onerror=()=>{URL.revokeObjectURL(url);alert('PNG export failed')};image.src=url};

document.getElementById('exportSheet').onclick=async()=>{
 const keys=Object.keys(mouthNames),cols=4,rows=Math.ceil(keys.length/cols),tile=360,labelH=42;
 const canvas=document.createElement('canvas');canvas.width=cols*tile;canvas.height=rows*(tile+labelH);
 const ctx=canvas.getContext('2d');ctx.fillStyle='#152130';ctx.fillRect(0,0,canvas.width,canvas.height);
 const snapshot=state.mouth;
 try{
  for(let i=0;i<keys.length;i++){
   const key=keys[i];state.mouth=key;render();
   const data=toSVGString(svg),url=URL.createObjectURL(new Blob([data],{type:'image/svg+xml'}));
   const img=new Image();try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});ctx.drawImage(img,(i%cols)*tile,Math.floor(i/cols)*(tile+labelH),tile,tile);}finally{URL.revokeObjectURL(url)}
   ctx.font='600 20px system-ui';ctx.fillStyle='#f6f7fc';ctx.textAlign='center';ctx.fillText(mouthNames[key],(i%cols)*tile+tile/2,Math.floor(i/cols)*(tile+labelH)+tile+27);
  }
  await new Promise(resolve=>canvas.toBlob(blob=>{if(blob)saveFile(blob,'anitoons-v36-mouth-sheet.png','image/png');resolve()},'image/png'));
 }catch(e){alert('Viseme sheet export failed: '+e.message)}finally{state.mouth=snapshot;render();}
};

function makeFocus(){const e=document.getElementById('focus');for(const [key,subtitle] of [['smile','Friendly grin'],['sad','Downturned mouth'],['laugh','Open laughing mouth']]){const b=document.createElement('button');b.type='button';b.className='focus-item';b.dataset.viseme=key;b.innerHTML=`<svg viewBox="-105 -60 210 140" aria-hidden="true"><rect x="-103" y="-58" width="206" height="136" rx="18" fill="#efa66a"/>${mouthSvg(key)}</svg><b>${mouthNames[key]}</b><small>${subtitle}</small>`;b.onclick=()=>{stopDemo();active='mouth';document.querySelector('[data-tab="mouth"]').click();state.mouth=key;render()};e.appendChild(b)}updateFocus()}
function updateFocus(){for(const el of document.querySelectorAll('.focus-item'))el.setAttribute('aria-pressed',String(state.mouth===el.dataset.viseme))}
function makeFour(){const root=document.getElementById('fourup');for(const key of ['closed','EE','A','smile']){const div=document.createElement('div');div.innerHTML=`<div class="mini" data-viseme="${key}"></div><div class="miniLabel">${mouthNames[key]||key}</div>`;root.appendChild(div)}updateFour()}
function updateFour(){
 // Each preview owns its paint servers. Duplicate IDs can redirect gradients and
 // getElementById calls into hidden previews after the mobile stage is moved.
 for(const [index,el] of [...document.querySelectorAll('.mini[data-viseme]')].entries()){
  const clone=svg.cloneNode(true);clone.removeAttribute('id');
  clone.querySelector('#mouthGroup').innerHTML=cameraMarkup('mouthGroup',mouthGroupMarkup(el.dataset.viseme));
  clone.querySelector('#beardGroup').innerHTML=cameraMarkup('beardGroup',jawBeardSvg(el.dataset.viseme));
  clone.querySelector('#moustacheGroup').innerHTML=cameraMarkup('moustacheGroup',moustacheSvg(state.moustache,undefined,el.dataset.viseme));
  poseSpeechJaw(clone.querySelector('#face'),el.dataset.viseme);
  const ids=new Map();for(const node of clone.querySelectorAll('[id]')){const id=node.id;ids.set(id,`preview-${index}-${id}`);node.id=ids.get(id)}
  for(const node of [clone,...clone.querySelectorAll('*')])for(const attr of [...node.attributes]){
   let value=attr.value;for(const [id,replacement] of ids){value=value.replaceAll(`url(#${id})`,`url(#${replacement})`);if(value===`#${id}`)value=`#${replacement}`}
   if(value!==attr.value)node.setAttribute(attr.name,value);
  }
  el.replaceChildren(clone);
 }
}
render();makeFocus();drawChoices();calculateTimeline();

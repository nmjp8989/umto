stopDemo();
const oldHeader=document.querySelector('header');oldHeader.remove();
const legacy=document.querySelector('main');legacy.hidden=true;
const app=document.createElement('div');app.className='app';
app.innerHTML=`<header class="appbar"><strong>anitoons<span>CHARACTER STUDIO · ${document.title.match(/v\d+$/)?.[0] || ''}</span></strong><div><button id="undoCharacter" aria-label="Undo last edit">↶</button><button id="randomCharacter" class="random" type="button" aria-label="Create random character" title="Generate a new character from the existing parts"><span class="randomIcon" aria-hidden="true">🎲</span><span class="randomText"> Random</span></button><button id="saveCharacter" class="save">Save character</button></div></header>
<div class="workspace"><section class="portrait"><div id="previewMount"></div><div class="previewbar"><span>YOUR CHARACTER</span><button id="blinkPreview">Blink</button><button id="talkPreview">▶ Try talking</button></div><div class="expressions" aria-label="Expression preview"></div><span class="saveStatus" role="status" id="saveStatus">Choose a feature to make it yours</span></section>
<section class="customizer">
<div class="studio-switch" role="tablist" aria-label="Studio mode"><a id="open3d" href="studio-3d/" style="white-space:nowrap;padding:10px 14px;background:#214e47;color:white;border-radius:9px;font:600 13px system-ui;text-decoration:none">3D Studio</a><a href="missions/" style="padding:10px 16px;border-radius:12px;background:#edf0df;color:#425436;font:600 12px system-ui;text-decoration:none;display:inline-flex;align-items:center">Missions ↗</a><a href="character-views.html" style="padding:10px 16px;color:#305945">Character views</a><a href="timeline/" style="padding:10px 16px;color:#305945">Timeline Studio</a><button id="charactersMode" type="button" role="tab" aria-selected="true">Characters</button><button id="sikhCharactersMode" type="button" role="tab" aria-selected="false" aria-controls="characterLibrary">Sikh Characters</button><button id="customizeMode" type="button" role="tab" aria-selected="false">Customize</button></div>
<section id="characterLibrary" aria-label="Premade characters">
<div class="library-heading"><h2 id="characterGalleryTitle">Characters</h2><p id="characterGalleryDescription">Choose a starting character, then customize every detail.</p></div>
<div id="libraryTabs" class="library-tabs" role="tablist" aria-label="Character groups"></div>
<div id="presetGrid" class="preset-grid" aria-label="Character portraits"></div>
<div class="library-footer"><span id="libraryCount"></span><button id="saveToMyCharacters" type="button">+ Save current</button></div>
</section><div id="editorPanel" hidden><nav class="features" aria-label="Character features"></nav><div class="pickerHeading"><h2 id="pickerTitle">Mouth style</h2><label class="colorLabel"><span id="featureColourTitle">Colour</span> <input id="partColor" type="color" value="#efa66a" aria-label="Feature colour"></label></div><div id="glassesSettings" hidden style="padding:0 0 18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><label class="colorLabel">Lens colour <input id="lensColor" type="color" aria-label="Lens colour"></label><label style="font-size:12px">Lens opacity <output id="lensOpacityValue"></output><input id="lensOpacity" type="range" min="0" max="100" aria-label="Lens opacity" style="display:block;width:180px"></label><span style="font-size:11px;color:#777">0% clear · 100% opaque</span></div><div id="designs" class="designs"></div><p id="facialHairHint" class="hint" hidden>Choose a complete beard and moustache look. Colour applies to both. Includes full, flowing, tucked, trimmed and moustache-only options.</p><div id="adjustMount"></div><details class="advanced"><summary>Drawing & export tools</summary><div id="exportMount"></div><div id="advancedMount"></div></details></div></section></div>`;
document.body.appendChild(app);
document.querySelector('.footer').remove();
document.getElementById('previewMount').append(document.getElementById('stage'));

const cameraRow=document.createElement('div');
cameraRow.className='camera-row';
cameraRow.innerHTML='<span class="camera-label">CAMERA VIEW</span><div class="camera-options" role="group" aria-label="Camera view"><button type="button" data-camera-view="profileLeft" aria-pressed="false">Left profile</button><button type="button" data-camera-view="left" aria-pressed="false">◀ Left ¾</button><button type="button" data-camera-view="front" aria-pressed="true">Front</button><button type="button" data-camera-view="right" aria-pressed="false">Right ¾ ▶</button><button type="button" data-camera-view="profileRight" aria-pressed="false">Right profile</button></div>';
document.getElementById('previewMount').after(cameraRow);
const styleRow=document.createElement('div');styleRow.className='camera-row';
styleRow.innerHTML='<label class="camera-label" for="characterVisualStyle">VISUAL STYLE</label><select id="characterVisualStyle" aria-label="Character visual style" style="flex:1;min-width:0;padding:9px 12px;border:1px solid #d7dcd8;border-radius:10px;background:#fff;color:#25352d;font:600 13px system-ui"></select>';
cameraRow.after(styleRow);
const visualStyleSelect=document.getElementById('characterVisualStyle');
for(const [key,label] of Object.entries(CHARACTER_VISUAL_STYLES))visualStyleSelect.add(new Option(label,key));
function syncVisualStyle(){visualStyleSelect.value=normalizeVisualStyle(state.visualStyle);}
visualStyleSelect.onchange=()=>{checkpoint();stopDemo();state.visualStyle=normalizeVisualStyle(visualStyleSelect.value);updateApp();if((libraryMode==='characters'||libraryMode==='sikh')&&typeof drawLibrary==='function')drawLibrary();if(document.querySelector('.animating-screen')&&typeof drawAnimationPosters==='function')drawAnimationPosters();document.getElementById('saveStatus').textContent=CHARACTER_VISUAL_STYLES[state.visualStyle]+' · save character to keep this look';};
function selectCameraView(view){
 if(!Object.hasOwn(cameraDirections,view))return;
 cameraView=view;
 const animatedArms=document.getElementById('headshotArms');if(animatedArms)animatedArms.remove();
 for(const b of cameraRow.querySelectorAll('[data-camera-view]'))b.setAttribute('aria-pressed',String(b.dataset.cameraView===view));
 render();
 if(document.querySelector('.animating-screen')&&typeof drawAnimationPosters==='function')drawAnimationPosters();
 try{localStorage.setItem('anitoons-camera-view',view)}catch{}
}
cameraRow.querySelectorAll('[data-camera-view]').forEach(b=>b.onclick=()=>selectCameraView(b.dataset.cameraView));

document.getElementById('adjustMount').append(document.querySelector('.sliders'));
document.getElementById('advancedMount').append(document.querySelector('.motion-panel'));
for(const id of ['png','exportSvg','exportSheet','saveJson'])document.getElementById('exportMount').append(document.getElementById(id));

const hairSheetButton=document.createElement('button');hairSheetButton.className='btn';hairSheetButton.textContent='Export hair sheet';document.getElementById('exportMount').append(hairSheetButton);
hairSheetButton.onclick=async()=>{
 stopDemo();hairSheetButton.disabled=true;hairSheetButton.textContent='Preparing hair sheet…';
 const keys=Object.keys(catalogs.hair),cols=8,tile=300,labelH=36;
 const canvas=document.createElement('canvas');canvas.width=cols*tile;canvas.height=Math.ceil(keys.length/cols)*(tile+labelH);
 const ctx=canvas.getContext('2d');ctx.fillStyle='#f7f7f4';ctx.fillRect(0,0,canvas.width,canvas.height);
 try{for(const [i,key] of keys.entries()){
  const clone=svg.cloneNode(true);clone.querySelector('#headwearFront').innerHTML='';clone.querySelector('#headwearBack').innerHTML='';clone.querySelector('#frontHair').innerHTML=hairFront[key];clone.querySelector('#hairBack').innerHTML=hairBack[key];
  const url=URL.createObjectURL(new Blob([toSVGString(clone)],{type:'image/svg+xml'}));const img=new Image();
  try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});ctx.drawImage(img,(i%cols)*tile,Math.floor(i/cols)*(tile+labelH),tile,tile)}finally{URL.revokeObjectURL(url)}
  ctx.font='600 16px system-ui';ctx.fillStyle='#292929';ctx.textAlign='center';ctx.fillText(catalogs.hair[key],(i%cols)*tile+tile/2,Math.floor(i/cols)*(tile+labelH)+tile+24);
 }
 await new Promise(resolve=>canvas.toBlob(blob=>{if(blob)saveFile(blob,'anitoons-v25-all-hairstyles.png','image/png');resolve()},'image/png'));
 }catch(e){document.getElementById('saveStatus').textContent='Hair sheet export failed: '+e.message}finally{hairSheetButton.disabled=false;hairSheetButton.textContent='Export hair sheet'}
};

let feature='shirt',expression='neutral';const history=[];
const freshCharacterDefaults={...JSON.parse(JSON.stringify(state)),skinColour:'#efa66a',shirtColour:'#e56879',hairColour:'#2b2727',backgroundColour:'#229af0'};
const featureControls=document.createElement('div');featureControls.className='featureControls';featureControls.setAttribute('role','group');featureControls.setAttribute('aria-label','Selected feature position and size');
featureControls.innerHTML='<strong id="fitFeatureName">Mouth</strong><div class="fitArrows"><button type="button" data-move="up">↑</button><button type="button" data-move="left">←</button><button type="button" data-move="reset" title="Reset position and size">↺</button><button type="button" data-move="right">→</button><button type="button" data-move="down">↓</button></div><label>Width <output id="fitWValue">100%</output><input id="fitW" type="range" min="65" max="140" value="100" aria-label="Selected feature width"></label><label>Height <output id="fitHValue">100%</output><input id="fitH" type="range" min="65" max="140" value="100" aria-label="Selected feature height"></label>';
document.getElementById('previewMount').append(featureControls);
function syncFeatureControls(){
 const enabled=adjustableFeatures.includes(feature);featureControls.hidden=!enabled;if(!enabled)return;
 document.getElementById('fitFeatureName').textContent=featureNames[feature];
 for(const button of featureControls.querySelectorAll('[data-move]'))button.setAttribute('aria-label',button.dataset.move==='reset'?`Reset ${featureNames[feature].toLowerCase()} position and size`:`Move ${featureNames[feature].toLowerCase()} ${button.dataset.move}`);
 for(const axis of ['W','H']){
  const value=state[feature+axis]||100;document.getElementById('fit'+axis).value=value;document.getElementById('fit'+axis+'Value').textContent=value+'%';
 }
}
for(const button of featureControls.querySelectorAll('[data-move]'))button.onclick=()=>{
 checkpoint();const direction=button.dataset.move;
 if(direction==='reset')Object.assign(state,{[feature+'X']:0,[feature+'Y']:0,[feature+'W']:100,[feature+'H']:100});
 else{const axis=direction==='left'||direction==='right'?'X':'Y',delta=direction==='up'||direction==='left'?-8:8;state[feature+axis]=Math.max(-70,Math.min(70,(state[feature+axis]||0)+delta));}
 render();syncFeatureControls();
};
for(const axis of ['W','H']){
 const input=document.getElementById('fit'+axis);input.onpointerdown=checkpoint;input.onkeydown=e=>{if(e.key.startsWith('Arrow'))checkpoint()};
 input.oninput=()=>{state[feature+axis]=+input.value;render();syncFeatureControls()};
}

const featureNames={head:'Head',bodyType:'Character base',mouth:'Mouth',eyes:'Eyes',glasses:'Glasses',brows:'Eyebrows',nose:'Nose',ears:'Ears',hair:'Hair',facialHair:'Beard & moustache',headwear:'Headwear',accessories:'Accessories',faceDetails:'Face details',skin:'Skin',shirt:'Tops',bottom:'Bottoms',dress:'Dresses',background:'Backdrop'};
const icons={pose:'M12 1 A3 3 0 1 0 12 7 A3 3 0 1 0 12 1 M8 9 H16 L20 17 M8 9 L4 17 M9 10 V18 L7 25 M15 10 V18 L17 25 M9 18 H15',head:'M12 2 C2 2 2 9 3 15 Q4 23 12 25 Q20 23 21 15 C22 9 22 2 12 2Z',glasses:'M1 12 A5 5 0 1 0 11 12 A5 5 0 1 0 1 12 M13 12 A5 5 0 1 0 23 12 A5 5 0 1 0 13 12 M11 12 Q12 10 13 12',facialHair:'M3 8 Q5 13 8 12 L9 16 Q12 19 15 16 L16 12 Q19 13 21 8 L21 17 Q12 29 3 17Z M7 10 Q10 7 12 10 Q14 7 17 10',beard:'M3 8 Q5 13 8 12 L9 16 Q12 19 15 16 L16 12 Q19 13 21 8 L21 17 Q12 29 3 17Z',moustache:'M12 10 Q8 5 5 10 Q2 13 1 8 Q0 16 7 15 Q10 15 12 12 Q14 15 17 15 Q24 16 23 8 Q22 13 19 10 Q16 5 12 10Z',headwear:'M3 15 Q1 7 7 4 Q12 0 18 5 Q24 9 21 16 L18 19 Q12 13 6 19Z M4 12 Q12 5 20 8 M6 15 Q13 9 22 12',accessories:'M5 14 A7 7 0 1 0 19 14 A7 7 0 1 0 5 14 M8 5 Q12 2 16 5 L12 9 Z',faceDetails:'M12 3 C5 3 4 10 5 16 Q6 23 12 24 Q18 23 19 16 C20 10 19 3 12 3 M12 7 V8 M8 14 A1 1 0 1 0 8.1 14 M16 14 A1 1 0 1 0 16.1 14 M9 18 Q12 20 15 18',mouth:'M3 10 Q12 3 21 10 Q12 21 3 10Z M3 10 Q12 13 21 10',eyes:'M2 12 Q12 -1 22 12 Q12 25 2 12Z M16 12 A4 4 0 1 0 8 12 A4 4 0 1 0 16 12',brows:'M3 12 Q12 3 21 10 L21 13 Q12 7 3 15Z',nose:'M9 3 Q10 12 6 16 Q12 23 18 16 Q14 12 15 3',ears:'M17 19 Q8 27 5 14 Q3 2 13 2 Q23 4 17 13 Q12 12 12 17',hair:'M3 22 L3 10 Q1 0 11 3 Q21 -2 22 12 L20 22 L17 11 Q10 13 7 7Z',skin:'M12 2 C0 2 0 22 12 22 C24 22 24 2 12 2Z',bottom:'M5 3 H19 L21 24 H13 L12 10 L11 24 H3Z',dress:'M8 3 Q12 7 16 3 L18 10 L16 11 L22 24 H2 L8 11 L6 10Z',shirt:'M7 3 L2 6 L4 12 L7 11 L7 22 L17 22 L17 11 L20 12 L22 6 L17 3 Q12 8 7 3Z',background:'M2 3 H22 V22 H2Z M2 20 L9 12 L14 17 L18 10 L22 16'};
let accessorySection='all';
function accessoryTile(groupKey,key){
 if(key==='none')return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="18" fill="none" stroke="#9aa2aa" stroke-width="3"/><path d="M19 45 L45 19" stroke="#9aa2aa" stroke-width="3" stroke-linecap="round"/></svg>';
 if(groupKey==='earrings'){
  const [cx,cy]=typeof earAnchor==='function'?earAnchor('L',state.ears):[394,730];
  return `<svg viewBox="${cx-28} ${cy-18} 56 68" aria-hidden="true">${earringSvg('L',key,state.ears)}</svg>`;
 }
 if(groupKey==='wristAccessory'){
  const side=key==='watch'?-1:1;
  return `<svg viewBox="-52 -36 104 54" aria-hidden="true">${wristAccessorySvg(side,'front',key)}</svg>`;
 }
 if(groupKey==='necklace'){
  return `<svg viewBox="534 918 186 138" aria-hidden="true">${necklaceSvg(false,key)}</svg>`;
 }
 if(groupKey==='handProp'){
  const propSide=state.gestureSide===1?1:-1;
  const box=key==='umbrella'?'-58 -52 120 315':key==='pen'?'-58 -72 120 156':'-56 -56 116 144';
  return `<svg viewBox="${box}" aria-hidden="true">${handPropSvg(key,propSide)}</svg>`;
 }
 return '';
}
function facialDetailTile(key){
 const detailKeys=facialDetailCatalog.map(([k])=>k);
 const snapshot=Object.fromEntries(detailKeys.map(k=>[k,state[k]]));
 try{
  for(const k of detailKeys)state[k]=false;
  state[key]=true;
  if(key==='detailKajal')return `<svg viewBox="425 520 405 170" aria-hidden="true">${eyesSvg('open',state.eyeStyle)}</svg>`;
  const box=key==='detailBindi'||key==='detailTilak'?'430 420 394 370':'435 525 384 340';
  return `<svg viewBox="${box}" aria-hidden="true"><path d="M441 550 C426 485 432 414 478 369 C515 330 568 320 627 322 C689 319 747 336 789 376 C834 419 849 483 838 550 C849 611 847 660 834 714 C824 758 799 807 760 838 C720 870 674 890 627 890 C586 887 550 873 523 854 C484 828 455 790 443 722 C429 651 437 582 441 550Z" fill="#efd0ac" stroke="#85786c" stroke-width="5"/>${facialDetailsSvg(false)}<path d="M510 595 Q545 585 575 595 M680 595 Q710 585 745 595 M590 760 Q627 776 664 760" fill="none" stroke="#8a6c56" stroke-width="5" stroke-linecap="round" opacity=".55"/></svg>`;
 }finally{
  Object.assign(state,snapshot);
 }
}
function checkpoint(){history.push(JSON.stringify(state));if(history.length>40)history.shift()}
const EXPRESSIONS={neutral:['closed','open','neutral'],smile:['smile','happy','raised'],sad:['sad','open','sad'],laugh:['laugh','happy','raised'],surprise:['O','surprised','raised'],angry:['MBP','open','angry'],worried:['sad','open','worried'],confused:['U','open','oneRaised'],calm:['closed','closed','neutral'],determined:['MBP','sleepy','angry'],proud:['smile','open','oneRaised'],shy:['smile','sleepy','sad'],fear:['A','surprised','worried'],delight:['laugh','open','raised'],relief:['smile','closed','neutral'],skeptical:['closed','sleepy','oneRaised'],curious:['O','open','oneRaised'],embarrassed:['MBP','sleepy','sad'],disgust:['sad','sleepy','angry'],astonished:['O','surprised','worried'],pout:['U','sleepy','sad']};
function currentExpression(){return Object.keys(EXPRESSIONS).find(key=>EXPRESSIONS[key].every((value,i)=>value===state[['mouth','eyes','brows'][i]]))||({smile:'smile',sad:'sad',laugh:'laugh',O:'surprise',MBP:state.brows==='angry'?'angry':'neutral'})[state.mouth]||'neutral';}
function updateApp(){syncVisualStyle();expression=currentExpression();if(reaction.button)reaction.button.disabled=expression==='neutral';render();drawDesigns();document.querySelectorAll('.expressions button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expression===expression)))}
function chooseExpression(key){stopDemo();expression=key;[state.mouth,state.eyes,state.brows]=EXPRESSIONS[key];updateApp();if(reaction.button)reaction.button.disabled=key==='neutral';startReaction(key)}
for(const [key,label] of Object.entries({neutral:'Neutral',smile:'Smile',sad:'Sad',laugh:'Laugh',surprise:'Surprise',angry:'Angry',worried:'Worried',confused:'Confused',calm:'Calm',determined:'Determined',proud:'Proud',shy:'Shy',fear:'Afraid',delight:'Delighted',relief:'Relieved',skeptical:'Skeptical',curious:'Curious',embarrassed:'Embarrassed',disgust:'Disgusted',astonished:'Astonished',pout:'Pouting'})){const b=document.createElement('button');b.textContent=label;b.dataset.expression=key;b.onclick=()=>{checkpoint();chooseExpression(key)};document.querySelector('.expressions').append(b)}
reaction.button=document.createElement('button');
reaction.button.type='button';reaction.button.className='reactionControl';reaction.button.textContent='▶ Animate reaction';reaction.button.disabled=true;
reaction.button.onclick=()=>{if(reaction.playing)stopReaction();else if(expression!=='neutral'){stopDemo();startReaction(expression,true)}};
document.querySelector('.expressions').after(reaction.button);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reaction.playing)stopReaction()});
icons.bodyType=icons.pose;
for(const [key,label] of Object.entries(featureNames)){const b=document.createElement('button');b.innerHTML=`<svg viewBox="0 0 24 26" aria-hidden="true"><path d="${icons[key]}"/></svg><span>${label}</span>`;b.dataset.feature=key;b.onclick=()=>{feature=key;if(['bottom','dress','bodyType'].includes(key)){state.framing='full';render();}drawDesigns()};document.querySelector('.features').append(b)}
 function drawDesigns(){
  if(feature==='head')for(const key of Object.keys(faceControls)){
   document.getElementById(key).value=document.getElementById(key+'Value').value=state[key]||0;
  }
  document.getElementById('bottomSettings').hidden=feature!=='bottom';document.getElementById('shoeColor').value=state.shoeColour;
  document.getElementById('headSettings').hidden=feature!=='head';document.getElementById('gazeSettings').hidden=feature!=='eyes';document.getElementById('mouthSettings').hidden=feature!=='mouth';document.getElementById('headSize').value=state.headSize;document.getElementById('headSizeValue').textContent=state.headSize+'%';syncGaze();syncEyeSwatches();syncLipSwatches();for(const [id,key] of [['handPoseControl','handPose'],['handSurfaceControl','handSurface'],['eyelashLength','eyelashLength']]){const control=document.getElementById(id);if(control)control.value=state[key];}
  document.getElementById('glassesSettings').hidden=feature!=='glasses';
  const facialHairSettings=document.getElementById('facialHairSettings');
  facialHairSettings.hidden=feature!=='facialHair';
  if(feature==='facialHair'){
   document.getElementById('beardChoice').value=state.beard;
   document.getElementById('moustacheChoice').value=state.moustache;
   document.getElementById('greyFacialHair').checked=!!state.greyFacialHair;
   document.getElementById('greyFacialHairColour').value=state.greyFacialHairColour||'#d4d6dc';
   document.getElementById('greyColourWrap').hidden=!state.greyFacialHair;
   document.getElementById('thathaBandWrap').hidden=state.beard!=='tiedThatha';
   document.getElementById('thathaColour').value=state.thathaColour||'#20242c';
  }
  const turbanSettings=document.getElementById('turbanSettings');
  const showHeadwearSettings=feature==='headwear'&&state.headwear&&state.headwear!=='none';
  turbanSettings.hidden=!showHeadwearSettings;
  if(showHeadwearSettings){
   const patternSelect=document.getElementById('headwearPattern');
   patternSelect.value=state.headwearPattern||'solid';
   document.getElementById('headwearPatternWrap').hidden=state.headwear==='joora';
   const supportsFifty=typeof FIFTY_SUPPORTED_HEADWEAR!=='undefined'&&FIFTY_SUPPORTED_HEADWEAR.has(state.headwear);
   document.getElementById('fiftyToggleWrap').hidden=!supportsFifty;
   document.getElementById('fiftyColorWrap').hidden=!supportsFifty||!state.fiftyEnabled;
   document.getElementById('fiftyEnabled').checked=!!state.fiftyEnabled;
   document.getElementById('fiftyColour').value=state.fiftyColour||'#e6dfd1';
  }
  const accessoriesSettings=document.getElementById('accessoriesSettings');
  accessoriesSettings.hidden=feature!=='accessories';
  if(feature==='accessories'){
   document.getElementById('propHandSide').value=String(state.gestureSide===1?1:-1);
  }
  const chunniSettings=document.getElementById('chunniSettings');
  chunniSettings.hidden=feature!=='headwear'||state.headwear!=='chunni';
  const fabricSettings=document.getElementById('fabricSettings');
  fabricSettings.hidden=!((usesSoftChunni()||isHijab())&&feature==='headwear'||['shirt','dress'].includes(feature)||feature==='bottom'&&bottomProfile().skirt);
  document.getElementById('fabricDrape').value=Object.hasOwn(fabricMaterials,state.fabricDrape)?state.fabricDrape:'auto';
  document.getElementById('chunniWind').closest('label').hidden=!usesSoftChunni()||state.chunniStyle==='tucked';
  document.getElementById('chunniStyle').value=state.chunniStyle;
  document.getElementById('chunniKeski').value=state.chunniKeski;
  document.getElementById('chunniKeskiColour').value=state.chunniKeskiColour;
  document.getElementById('chunniKeskiColour').closest('label').hidden=state.chunniKeski==='none';
  document.getElementById('chunniBorderColour').value=state.chunniBorderColour;
  document.getElementById('chunniWind').value=state.chunniWind;
  document.getElementById('featureColourTitle').textContent=feature==='glasses'?'Frame colour':feature==='bottom'?'Bottom colour':feature==='accessories'?'Metal / accent colour':feature==='eyes'?'Iris colour':feature==='mouth'?'Lip colour':'Colour';
  document.getElementById('lensColor').value=state.lensColour;document.getElementById('lensOpacity').value=state.lensOpacity;document.getElementById('lensOpacityValue').value=state.lensOpacity+'%';
  document.getElementById('facialHairHint').hidden=!['facialHair'].includes(feature);
  document.getElementById('partColor').value=(feature==='bottom'?state.trouserColour:feature==='dress'?state.shirtColour:feature==='accessories'?state.accessoryColour:feature==='eyes'?state.eyeColour:feature==='mouth'?(state.lipColour||'#c97776'):state[feature+'Colour'])||({skin:'#efa66a',shirt:'#e56879',hair:'#2b2727',headwear:state.headwearColour,background:'#229af0',accessories:'#d4a64a',eyes:'#4a3022',mouth:'#c97776'})[feature]||'#efa66a';
  document.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.feature===feature)));
  document.getElementById('designs').dataset.feature=feature;
  document.getElementById('pickerTitle').textContent=feature==='faceDetails'?'Face details (toggle multiple)':featureNames[feature]+(['skin','background'].includes(feature)?' colour':' styles');
  document.getElementById('adjustMount').hidden=true;syncFeatureControls();
  document.querySelector('.colorLabel').hidden=!['skin','shirt','bottom','dress','background','hair','headwear','facialHair','glasses','accessories','eyes','mouth'].includes(feature);
  const root=document.getElementById('designs');root.replaceChildren();
 if(feature==='accessories'){
  const groups=[['earrings','Earrings',earringStyles],['wristAccessory','Wristwear & Kara',wristAccessoryStyles],['necklace','Necklaces',necklaceStyles],['handProp','Hand props',handPropStyles]];
  const nav=document.createElement('div');nav.className='accessory-tabs';
  for(const [k,lbl] of [['all','All'],['earrings','Earrings'],['wristAccessory','Wristwear'],['necklace','Necklaces'],['handProp','Hand props']]){
   const btn=document.createElement('button');btn.type='button';btn.textContent=lbl;btn.setAttribute('aria-pressed',String(accessorySection===k));
   btn.onclick=()=>{accessorySection=k;drawDesigns()};nav.append(btn);
  }
  root.append(nav);
  for(const [groupKey,groupLabel,catalogObj] of groups){
   if(accessorySection!=='all'&&accessorySection!==groupKey)continue;
   if(accessorySection==='all'){const h=document.createElement('div');h.className='design-group-heading';h.textContent=groupLabel;root.append(h);}
   for(const [key,label] of Object.entries(catalogObj)){
    const b=document.createElement('button');b.className='design';b.setAttribute('aria-pressed',String(state[groupKey]===key));
    b.innerHTML=accessoryTile(groupKey,key)+`<span>${label}</span>`;
    b.onclick=()=>{checkpoint();stopDemo();state[groupKey]=key;if(groupKey==='handProp'&&key!=='none'&&state.armPose==='rest')state.armPose='present';updateApp();};
    root.append(b);
   }
  }
  return;
 }
 if(feature==='faceDetails'){
  for(const [key,label] of facialDetailCatalog){
   const b=document.createElement('button');b.className='design';b.setAttribute('aria-pressed',String(!!state[key]));
   b.innerHTML=facialDetailTile(key)+`<span>${label}</span>`;
   b.onclick=()=>{checkpoint();stopDemo();state[key]=!state[key];updateApp();};
   root.append(b);
  }
  return;
 }
 const entries=feature==='mouth'?mouthStyles:feature==='eyes'?eyeStyles:feature==='brows'?browStyles:feature==='shirt'?topNames:feature==='dress'?dressNames:catalogs[feature];
 if(!entries){const colours=feature==='skin'?['#f8d4b4','#efa66a','#ca895a','#925b3c','#593a2c']:feature==='shirt'?['#e56879','#999999','#287fd2','#e8b448','#4e8171']:['#229af0','#ff438a','#c4d8f8','#e8c596','#a9c7af'];for(const c of colours){const b=document.createElement('button');b.className='colourChoice';b.style.background=c;b.setAttribute('aria-label',c);b.onclick=()=>{checkpoint();setColour(c)};root.append(b)}return}
 if(feature==='hair'){const nav=document.createElement('div');nav.style.cssText='grid-column:1/-1;display:flex;gap:8px';for(const [key,label] of Object.entries(hairSections)){const b=document.createElement('button');b.className='design';b.textContent=label;b.dataset.hairSection=key;b.setAttribute('aria-pressed',String(key===hairSection));b.onclick=()=>{hairSection=key;drawDesigns()};nav.append(b)}root.append(nav);}
 for(const [key,label] of Object.entries(entries)){if(feature==='hair'&&hairSection!=='all'&&hairSectionFor(key)!==hairSection)continue;const b=document.createElement('button');b.className='design';const selected=feature==='mouth'?state.mouthStyle:feature==='eyes'?state.eyeStyle:feature==='brows'?state.browStyle:feature==='dress'?state.shirt:state[feature];b.setAttribute('aria-pressed',String(selected===key));
 let art=feature==='bodyType'?bodySizeTile(key):feature==='pose'?poseTile(key):feature==='head'?headTile(key):feature==='mouth'?mouthStyleTile(key):['shirt','bottom','dress'].includes(feature)?clothingTile(key,feature):feature==='eyes'?`<svg viewBox="425 520 405 170">${eyesSvg('open',key)}</svg>`:smallTile(feature,key);
 b.innerHTML=art+`<span>${label}</span>`;b.onclick=()=>{checkpoint();stopDemo();if(feature==='mouth')state.mouthStyle=key;else if(feature==='eyes')state.eyeStyle=key;else if(feature==='brows')state.browStyle=key;else if(feature==='facialHair'){state.facialHair=key;const look=facialHairLooks[key];state.beard=look.beard;state.moustache=look.moustache;state.beardColour=state.moustacheColour=state.facialHairColour}else if(feature==='headwear'){state.headwear=key}else{if(feature==='bottom'&&garmentDesign().template==='dress')state.shirt='crew';state[feature==='dress'?'shirt':feature]=key;if(['shirt','dress'].includes(feature)&&WARDROBE[key]?.suggestedColour)state.shirtColour=WARDROBE[key].suggestedColour;if(['shirt','dress'].includes(feature)&&WARDROBE[key]?.outfitDefaults){Object.assign(state,WARDROBE[key].outfitDefaults);state.framing='full';}if(['bottom','dress','bodyType'].includes(feature))state.framing='full';if(feature==='hair')state.headwear='none'}updateApp()};root.append(b)}
}
function setColour(c){if(feature==='eyes')state.eyeColour=c;else if(feature==='mouth')state.lipColour=c;else state[feature==='bottom'?'trouserColour':feature==='dress'?'shirtColour':feature==='accessories'?'accessoryColour':feature+'Colour']=c;if(feature==='facialHair')state.beardColour=state.moustacheColour=c;applyColours();document.getElementById('partColor').value=c;syncEyeSwatches();syncLipSwatches();}
function applyColours(skipPreviewTiles=false){const backdrop=state.backgroundColour||'#229af0';document.getElementById('background').setAttribute('fill',backdrop);document.getElementById('stage').style.background=backdrop;render(skipPreviewTiles)}
for(const [id,key] of [['lensColor','lensColour'],['lensOpacity','lensOpacity']]){const input=document.getElementById(id);input.onpointerdown=checkpoint;input.oninput=()=>{state[key]=key==='lensOpacity'?+input.value:input.value;render();drawDesigns()}}
const facialHairSettings=document.createElement('div');
facialHairSettings.id='facialHairSettings';facialHairSettings.className='studio-subpanel';facialHairSettings.hidden=true;
facialHairSettings.innerHTML='<label><input id="greyFacialHair" type="checkbox"> Salt &amp; pepper grey streaks</label><label id="greyColourWrap" class="colorLabel" hidden>Grey tint <input id="greyFacialHairColour" type="color" aria-label="Grey streak tint"></label><label id="thathaBandWrap" class="colorLabel" hidden>Thatha band <input id="thathaColour" type="color" aria-label="Thatha cloth colour"></label>';
for(const [key,title] of [['beard','Beard'],['moustache','Moustache']]){
 const label=document.createElement('label'),select=document.createElement('select');
 label.textContent=title+' ';
 select.id=key+'Choice';
 for(const [value,name] of Object.entries(catalogs[key]))select.add(new Option(name,value));
 select.onchange=()=>{
  checkpoint();stopDemo();state[key]=select.value;
  state.facialHair=Object.keys(facialHairLooks).find(id=>{
   const look=facialHairLooks[id];
   return look.beard===state.beard&&look.moustache===state.moustache;
  })||'custom';
  updateApp();
 };
 label.append(select);facialHairSettings.append(label);
}
document.getElementById('designs').before(facialHairSettings);
document.getElementById('greyFacialHair').onchange=e=>{checkpoint();state.greyFacialHair=e.target.checked;updateApp();};
for(const key of ['greyFacialHairColour','thathaColour']){
 const input=document.getElementById(key);
 input.onpointerdown=checkpoint;
 input.oninput=e=>{state[key]=e.target.value;render();};
}

const turbanSettings=document.createElement('div');
turbanSettings.id='turbanSettings';turbanSettings.className='studio-subpanel';turbanSettings.hidden=true;
turbanSettings.innerHTML=`<label id="headwearPatternWrap">Cloth pattern <select id="headwearPattern" aria-label="Headwear cloth pattern">${Object.entries(headwearPatternStyles).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><label id="fiftyToggleWrap"><input id="fiftyEnabled" type="checkbox"> Fifty underscarf</label><label id="fiftyColorWrap" class="colorLabel" hidden>Fifty colour <input id="fiftyColour" type="color" aria-label="Fifty underscarf colour"></label>`;
document.getElementById('designs').before(turbanSettings);
document.getElementById('headwearPattern').onchange=e=>{checkpoint();state.headwearPattern=e.target.value;updateApp();};
document.getElementById('fiftyEnabled').onchange=e=>{checkpoint();state.fiftyEnabled=e.target.checked;updateApp();};
document.getElementById('fiftyColour').onpointerdown=checkpoint;
document.getElementById('fiftyColour').oninput=e=>{state.fiftyColour=e.target.value;render();};

const accessoriesSettings=document.createElement('div');
accessoriesSettings.id='accessoriesSettings';accessoriesSettings.className='studio-subpanel';accessoriesSettings.hidden=true;
accessoriesSettings.innerHTML='<label>Prop &amp; gesture hand <select id="propHandSide" aria-label="Prop and gesture hand"><option value="-1">Left hand</option><option value="1">Right hand</option></select></label><span style="font-size:11px;color:#6d7680">Kara sits on the right wrist; watch sits on the left wrist.</span>';
document.getElementById('designs').before(accessoriesSettings);
document.getElementById('propHandSide').onchange=e=>{checkpoint();state.gestureSide=Number(e.target.value)===1?1:-1;updateApp();};

const chunniSettings=document.createElement('div');
chunniSettings.id='chunniSettings';chunniSettings.className='studio-subpanel';chunniSettings.hidden=true;
chunniSettings.innerHTML=`<label>Chunni style <select id="chunniStyle">${Object.entries(chunniStyles).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label>
 <label class="colorLabel">Border colour <input id="chunniBorderColour" type="color"></label>
 <label>Keski underneath <select id="chunniKeski">${Object.entries(chunniKeskiStyles).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label>
 <label class="colorLabel">Keski colour <input id="chunniKeskiColour" type="color"></label>
 <label>Wind <input id="chunniWind" type="range" min="-100" max="100" step="5" value="0"></label>`;
document.getElementById('designs').before(chunniSettings);
chunniSettings.querySelector('#chunniStyle').onchange=e=>{checkpoint();state.chunniStyle=e.target.value;updateApp();};
document.getElementById('chunniKeski').onchange=e=>{checkpoint();state.chunniKeski=e.target.value;updateApp();};
for(const key of ['chunniBorderColour','chunniKeskiColour','chunniWind']){
 const input=document.getElementById(key);
 input.onpointerdown=checkpoint;
 input.oninput=()=>{state[key]=key==='chunniWind'?Number(input.value):input.value;render();};
}
const fabricSettings=document.createElement('div');
fabricSettings.id='fabricSettings';fabricSettings.className='studio-subpanel';fabricSettings.hidden=true;
fabricSettings.innerHTML=`<label>Fabric <select id="fabricDrape">${Object.entries(fabricMaterials).map(([key,material])=>
 `<option value="${key}">${material.label}</option>`).join('')}</select></label>`;
document.getElementById('designs').before(fabricSettings);
fabricSettings.querySelector('select').onchange=e=>{
 checkpoint();state.fabricDrape=e.target.value;render();
};
const framingRow=document.createElement('div');framingRow.className='camera-row';framingRow.innerHTML='<span class="camera-label">FRAMING</span><div class="camera-options" role="group" aria-label="Character framing"><button data-framing="head">Headshot</button><button data-framing="full">Full body</button></div>';cameraRow.before(framingRow);
framingRow.querySelectorAll('button').forEach(b=>b.onclick=()=>{checkpoint();state.framing=b.dataset.framing;render()});
const bottomSettings=document.createElement('div');bottomSettings.id='bottomSettings';bottomSettings.hidden=true;bottomSettings.innerHTML='<label class="colorLabel" style="margin:0 0 15px">Shoe colour <input id="shoeColor" type="color" aria-label="Shoe colour"></label>';document.getElementById('designs').before(bottomSettings);
document.getElementById('shoeColor').onpointerdown=checkpoint;document.getElementById('shoeColor').oninput=e=>{state.shoeColour=e.target.value;render();};
const headSettings=document.createElement('div');headSettings.id='headSettings';headSettings.hidden=true;
headSettings.innerHTML='<label>Head size <output id="headSizeValue">100%</output><input id="headSize" aria-label="Head size" type="range" min="75" max="103" value="100" style="width:100%;margin:16px 0"></label><p class="hint">Full-body heads are now scaled to match the shoulders. Hair, facial features and headwear stay aligned; use this slider to adjust further.</p>';
const proportions=document.createElement('div');
proportions.style='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px;font-size:13px';
headSettings.append(proportions);
for(const [key,label] of Object.entries(faceControls)){
 proportions.insertAdjacentHTML('beforeend',`<label>${label} <output id="${key}Value">0</output><input type="range" id="${key}" aria-label="${label}" min="-100" max="100" value="0" style="width:100%;margin:8px 0"></label>`);
 const input=headSettings.querySelector('#'+key);
 input.onpointerdown=checkpoint;
 input.onkeydown=e=>{if(e.key.startsWith('Arrow'))checkpoint()};
 input.oninput=()=>{state[key]=Number(input.value);document.getElementById(key+'Value').value=input.value;render()};
}
const resetFace=document.createElement('button');
resetFace.textContent='Reset proportions';
resetFace.onclick=()=>{checkpoint();for(const key of Object.keys(faceControls))state[key]=0;updateApp()};
headSettings.append(resetFace);
document.getElementById('designs').before(headSettings);
document.getElementById('headSize').onpointerdown=checkpoint;
document.getElementById('headSize').onkeydown=e=>{if(e.key.startsWith('Arrow'))checkpoint()};
document.getElementById('headSize').oninput=e=>{state.headSize=+e.target.value;render();document.getElementById('headSizeValue').textContent=state.headSize+'%'};
const gazeSettings=document.createElement('div');gazeSettings.id='gazeSettings';gazeSettings.hidden=true;
gazeSettings.innerHTML=`<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap"><div><span style="font-size:12px">Look direction</span><div role="group" aria-label="Look direction" style="display:grid;grid-template-columns:repeat(3,44px);gap:5px;margin:10px 0"></div></div><div class="studio-subpanel" style="padding:0;flex-direction:column;align-items:flex-start;gap:10px"><label>Eyelash length <select id="eyelashLength" aria-label="Eyelash length">${Object.entries(eyelashLengths).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><div><span style="font-size:12px;display:block;margin-bottom:6px">Iris colour</span><div id="eyeSwatches" role="group" aria-label="Iris colour presets" style="display:flex;gap:6px;flex-wrap:wrap"></div></div></div></div><p class="hint">Neutral eyes follow the camera direction. These controls offset the gaze; blinks and reactions still work.</p>`;
document.getElementById('designs').before(gazeSettings);
document.getElementById('eyelashLength').onchange=e=>{checkpoint();state.eyelashLength=e.target.value;updateApp();};
for(const [col,label] of [['#4a3022','Warm brown'],['#2a1b16','Deep espresso'],['#6e4726','Amber hazel'],['#5a6e42','Olive green'],['#456f8e','Steel blue'],['#5c6873','Slate grey']]){
 const b=document.createElement('button');b.type='button';b.dataset.eyeCol=col;b.title=label;b.setAttribute('aria-label',label+' iris');
 b.style.cssText=`width:26px;height:26px;border-radius:50%;border:2px solid #d7dcd8;background:${col};cursor:pointer`;
 b.onclick=()=>{checkpoint();state.eyeColour=col;applyColours();document.getElementById('partColor').value=col;syncEyeSwatches();drawDesigns();};
 gazeSettings.querySelector('#eyeSwatches').append(b);
}
function syncEyeSwatches(){const cur=(state.eyeColour||'#4a3022').toLowerCase();document.querySelectorAll('[data-eye-col]').forEach(b=>{const sel=b.dataset.eyeCol.toLowerCase()===cur;b.setAttribute('aria-pressed',String(sel));b.style.outline=sel?'2px solid #2476de':'none';b.style.outlineOffset='2px';});}
const mouthSettings=document.createElement('div');mouthSettings.id='mouthSettings';mouthSettings.className='studio-subpanel';mouthSettings.hidden=true;
mouthSettings.innerHTML='<span style="font-size:12px">Lip tone</span><div id="lipSwatches" role="group" aria-label="Lip tone presets" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"></div>';
document.getElementById('designs').before(mouthSettings);
for(const [col,label] of [['','Auto'],['#c88b78','Nude'],['#c96d78','Soft rose'],['#d66a5c','Warm coral'],['#9b3b52','Berry'],['#6d2c44','Plum']]){
 const b=document.createElement('button');b.type='button';b.dataset.lipCol=col;b.title=label;b.setAttribute('aria-label',label+' lip tone');
 if(!col){b.textContent='Auto';b.style.cssText='padding:4px 10px;border-radius:999px;border:1px solid #cbd2d9;background:#fff;font-size:11px;font-weight:600;color:#2b3540;cursor:pointer';}
 else{b.style.cssText=`width:24px;height:24px;border-radius:50%;border:2px solid #d7dcd8;background:${col};cursor:pointer`;}
 b.onclick=()=>{checkpoint();state.lipColour=col;applyColours();document.getElementById('partColor').value=col||'#c97776';syncLipSwatches();drawDesigns();};
 mouthSettings.querySelector('#lipSwatches').append(b);
}
function syncLipSwatches(){const cur=(state.lipColour||'').toLowerCase();document.querySelectorAll('[data-lip-col]').forEach(b=>{const sel=b.dataset.lipCol.toLowerCase()===cur;b.setAttribute('aria-pressed',String(sel));b.style.outline=sel?'2px solid #2476de':'none';b.style.outlineOffset='2px';});}
for(const [x,y,label,symbol] of [[-100,-100,'Up left','↖'],[0,-100,'Up','↑'],[100,-100,'Up right','↗'],[-100,0,'Left','←'],[0,0,'Centre','•'],[100,0,'Right','→'],[-100,100,'Down left','↙'],[0,100,'Down','↓'],[100,100,'Down right','↘']]){const b=document.createElement('button');b.textContent=symbol;b.setAttribute('aria-label','Look '+label.toLowerCase());b.dataset.gaze=x+','+y;b.style.cssText='height:40px;border:1px solid #ccc;border-radius:12px;background:#fff;color:#20272b;font-size:20px';b.onclick=()=>{checkpoint();state.gazeX=x;state.gazeY=y;if(['left','right'].includes(state.eyes))state.eyes='open';render();syncGaze()};gazeSettings.querySelector('[role=group]').append(b)}
function syncGaze(){document.querySelectorAll('[data-gaze]').forEach(b=>{const selected=b.dataset.gaze===state.gazeX+','+state.gazeY;b.setAttribute('aria-pressed',String(selected));b.style.background=selected?'#eee5d5':'#fff'})}
document.getElementById('partColor').oninput=e=>setColour(e.target.value);
document.getElementById('partColor').onpointerdown=checkpoint;
document.getElementById('undoCharacter').onclick=()=>{if(!history.length)return;for(const k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(history.pop()));document.getElementById('background').setAttribute('fill','#229af0');document.getElementById('width').value=state.width;document.getElementById('position').value=state.position;applyColours();updateApp();if((libraryMode==='characters'||libraryMode==='sikh')&&typeof drawLibrary==='function')drawLibrary();if(document.querySelector('.animating-screen')&&typeof drawAnimationPosters==='function')drawAnimationPosters()};
document.getElementById('talkPreview').onclick=()=>{expression='neutral';reaction.button.disabled=true;document.getElementById('demo').click()};
document.getElementById('blinkPreview').onclick=()=>document.getElementById('blink').click();

/**
 * Generate a whole character exclusively from the same editable SVG catalogs as
 * the manual pickers. Preserves the current camera view, but presents the result
 * full-body. Each click creates one undo checkpoint; nothing is autosaved.
 */
const randomAppearancePalettes=[
 {skin:'#f8d8ba',hair:'#442d26',shirt:'#c35c63',trousers:'#36485c',shoes:'#e8dfd1',background:'#e6f0ed',headwear:'#744d67'},
 {skin:'#eebd93',hair:'#24201e',shirt:'#3183a2',trousers:'#4b3d4a',shoes:'#f6eee0',background:'#f8e8d9',headwear:'#234b6b'},
 {skin:'#cf966b',hair:'#211c1c',shirt:'#e0a52e',trousers:'#355248',shoes:'#ece6df',background:'#dce9ed',headwear:'#933f41'},
 {skin:'#a66d4c',hair:'#2c211d',shirt:'#5c799a',trousers:'#40383b',shoes:'#e6d8bf',background:'#f4e9d9',headwear:'#27475b'},
 {skin:'#784e37',hair:'#1a1b22',shirt:'#cf7771',trousers:'#293b51',shoes:'#ded2bd',background:'#e0ebe5',headwear:'#ad8f50'},
 {skin:'#5c3c2c',hair:'#15171b',shirt:'#77a787',trousers:'#474250',shoes:'#f1e3ce',background:'#f3e2df',headwear:'#433858'},
 {skin:'#e6b19c',hair:'#704d36',shirt:'#ab85b8',trousers:'#344d61',shoes:'#eee8de',background:'#eaf1d9',headwear:'#774e6b'},
 {skin:'#b67d59',hair:'#51332b',shirt:'#d17536',trousers:'#354350',shoes:'#eae2d7',background:'#dfe9f7',headwear:'#445e44'}
];
function randomChoice(arr){return arr[Math.floor(Math.random()*arr.length)];}
function randomAppearance(){
 checkpoint();
 stopDemo();
 const palette=randomChoice(randomAppearancePalettes);
 const glassesOn=Math.random()<.25,coveringOn=Math.random()<.18,facialHairOn=Math.random()<.32;
 const eyeChoices=Object.keys(eyeStyles).filter(k=>k!=='naturalToddler'&&k!=='naturalChild');
 const eyeColours=['#4a3022','#4a3022','#2a1b16','#2a1b16','#6e4726','#5a6e42','#456f8e','#5c6873'];
 const hairstyles=Object.keys(catalogs.hair);
 const facialHairChoices=Object.keys(catalogs.facialHair).filter(k=>k!=='none'&&k!=='savedCustom');
 const coveringChoices=Object.keys(catalogs.headwear).filter(k=>k!=='none');
 const posture=randomChoice(['relaxed','straight','wide','hip']);
 const gestureSide=posture==='hip'?-1:randomChoice([-1,1]);
 const facialHair=facialHairOn&&facialHairChoices.length?randomChoice(facialHairChoices):'none';
 const look=facialHairLooks[facialHair]||facialHairLooks.none;
 const headwear=coveringOn&&coveringChoices.length?randomChoice(coveringChoices):'none';
 const lipOptions=['','','','#c88b78','#c96d78','#b85d68','#9b3b52'];
 const next={
  framing:'full',pose:posture,armPose:randomChoice(['rest','rest','explain','present','point']),gestureSide,
  head:randomChoice(Object.keys(catalogs.head)),headSize:randomChoice([86,90,94,97,100]),
  ...Object.fromEntries(Object.keys(faceControls).map(key=>[key,randomChoice([-40,-20,0,20,40])])),
  hair:randomChoice(hairstyles),headwear,headwearColour:palette.headwear,
  faceColour:palette.skin,skinColour:palette.skin,hairColour:palette.hair,
  mouth:'smile',mouthStyle:randomChoice(Object.keys(mouthStyles)),lipColour:facialHairOn?'':randomChoice(lipOptions),
  width:randomChoice([95,102,108,114]),position:randomChoice([-1,2,5,8]),
  eyes:'open',eyeStyle:randomChoice(eyeChoices),eyeColour:randomChoice(eyeColours),
  gazeX:randomChoice([-25,0,0,0,25]),gazeY:0,
  brows:randomChoice(['neutral','neutral','raised','oneRaised']),
  browStyle:randomChoice(Object.keys(browStyles)),
  nose:randomChoice(Object.keys(catalogs.nose)),ears:randomChoice(Object.keys(catalogs.ears)),
  facialHair,beard:look.beard,moustache:look.moustache,
  facialHairColour:palette.hair,beardColour:palette.hair,moustacheColour:palette.hair,
  glasses:glassesOn?randomChoice(Object.keys(catalogs.glasses).filter(k=>k!=='none')):'none',
  glassesColour:randomChoice(['#232b34','#563c2e','#8e663f']),
  lensColour:'#7c8b98',lensOpacity:15,
  eyelashLength:facialHairOn?randomChoice(['natural','subtle']):randomChoice(['natural','natural','subtle','full','long']),
  headwearPattern:'solid',
  fiftyEnabled:/patialaDastaar|punjabiTurban|morniPagri/.test(headwear)&&Math.random()<.4,
  greyFacialHair:facialHairOn&&Math.random()<.2,
  earrings:'none',wristAccessory:/dastaar|dumalla|punjabiTurban|morniPagri|wattanPagri|patka|keski/.test(headwear)?'kara':'none',
  necklace:'none',handProp:'none',
  detailFreckles:Math.random()<.16,detailMole:Math.random()<.14,detailBlush:Math.random()<.24,
  detailCheekContour:Math.random()<.30,detailChinCleft:Math.random()<.14,detailUnderEye:Math.random()<.18,
  detailDimples:Math.random()<.22,detailSmileLines:false,detailBindi:false,detailTilak:false,
  detailKajal:!facialHairOn&&Math.random()<.20,
  shirt:randomChoice(Object.keys(catalogs.shirt)),shirtColour:palette.shirt,
  trouserColour:palette.trousers,shoeColour:palette.shoes,backgroundColour:palette.background
 };
 Object.assign(state,next);
 for(const key of adjustableFeatures)Object.assign(state,{[key+'X']:0,[key+'Y']:0,[key+'W']:100,[key+'H']:100});
 // Subtle facial spacing & scale variations make every generated face distinct while keeping alignment clean.
 Object.assign(state,{
  eyesY:randomChoice([-4,-2,0,2,4]),eyesW:randomChoice([95,98,100,103,106]),eyesH:randomChoice([95,98,100,103,106]),
  noseY:randomChoice([-4,-2,0,2,4]),noseW:randomChoice([94,98,100,104,108]),
  mouthY:randomChoice([-3,0,2,5]),mouthW:randomChoice([95,98,100,104])
 });
 document.getElementById('width').value=state.width;
 document.getElementById('position').value=state.position;
 applyColours();
 updateApp();
 document.getElementById('saveStatus').textContent='New character created · Customize or Save character';
}
document.getElementById('randomCharacter').onclick=randomAppearance;


const premadeCharacters=[
 {"id":"kid-amir","category":"kids","name":"Amir","changes":{"skinColour":"#c08b63","hair":"curlyFringe","hairColour":"#25201f","head":"round","headSize":88,"eyeStyle":"button","brows":"raised","mouth":"smile","shirt":"hoodie","shirtColour":"#5c97b9","backgroundColour":"#e5f2f8"}},
 {"id":"kid-sofia","category":"kids","name":"Sofia","changes":{"skinColour":"#f0c8a1","hair":"twinBraids","hairColour":"#4d3026","headwear":"headband","headwearColour":"#e89771","head":"petite","headSize":92,"eyeStyle":"wideOval","mouth":"smile","shirt":"dress","shirtColour":"#b998c6","backgroundColour":"#fff0ed"}},
 {"id":"kid-meher","category":"kids","name":"Meher","changes":{"skinColour":"#c18a60","hair":"sideBraid","hairColour":"#252026","head":"soft","headSize":90,"eyeStyle":"almond","mouth":"smile","shirt":"kurti","shirtColour":"#e2aa4a","backgroundColour":"#f3f2dc"}},
 {"id":"kid-oliver","category":"kids","name":"Oliver","changes":{"skinColour":"#f0c39e","hair":"windswept","hairColour":"#b17746","head":"bold","headSize":84,"eyeStyle":"toon","mouth":"smile","shirt":"tee","shirtColour":"#61a5ad","backgroundColour":"#e7f6e9"}},
 {"id":"kid-zoya","category":"kids","name":"Zoya","changes":{"skinColour":"#ba7b54","hair":"longBluntBangs","hairColour":"#171c22","head":"oval","headSize":89,"eyeStyle":"round","mouth":"smile","shirt":"vneck","shirtColour":"#c96d8f","backgroundColour":"#f9ebf2"}},
 {"id":"kid-kiara","category":"kids","name":"Kiara","changes":{"skinColour":"#8c5a45","hair":"afro","hairColour":"#202024","head":"round","headSize":94,"eyeStyle":"wideOval","brows":"raised","mouth":"smile","shirt":"hoodie","shirtColour":"#e5a74f","backgroundColour":"#eef6ec"}},
 {"id":"kid-leo","category":"kids","name":"Leo","changes":{"skinColour":"#ddb18b","hair":"spiked","hairColour":"#62462d","head":"slender","headSize":91,"eyeStyle":"bold","mouth":"smile","shirt":"polo","shirtColour":"#6b81c1","backgroundColour":"#e8edfd"}},
 {"id":"kid-noor","category":"kids","name":"Noor","changes":{"skinColour":"#d49e78","hair":"shoulderLayers","hairColour":"#47312e","headwear":"headband","headwearColour":"#65a4a6","head":"petite","headSize":93,"eyeStyle":"oval","mouth":"smile","shirt":"cardigan","shirtColour":"#dc8c85","backgroundColour":"#f2f7ea"}},
 {"id":"adult-priya","category":"adults","name":"Priya","changes":{"skinColour":"#b17b55","hair":"longSoftWaves","hairColour":"#262125","head":"diamond","headSize":98,"eyeStyle":"catUpturned","eyeColour":"#3a241b","browStyle":"arched","nose":"slender","mouthStyle":"bow","eyelashLength":"full","detailKajal":true,"detailCheekContour":true,"mouth":"smile","shirt":"kurti","shirtColour":"#8b72b3","backgroundColour":"#efebfa"}},
 {"id":"kalu-rasgolla-chase","category":"adults","name":"Kalu · Rasgolla Chase","changes":{"skinColour":"#a96847","hair":"tightCurls","hairColour":"#292629","headwear":"none","head":"bold","headSize":98,"eyeStyle":"bold","facialHair":"beard_short","beard":"short","beardColour":"#292629","moustache":"natural","moustacheColour":"#292629","shirt":"rolledShirt","shirtColour":"#426f77","bottom":"trousers","trouserColour":"#514352","shoeColour":"#643c29","bodyType":"short","visualStyle":"farside","backgroundColour":"#eadbc3"}},
 {"id":"adult-harpreet","category":"adults","name":"Harpreet Singh","changes":{"skinColour":"#b4805f","hair":"crop","hairColour":"#212124","headwear":"dumalla","headwearColour":"#4f648f","head":"broad","headSize":98,"facialHair":"beard_sikhTapered","beard":"sikhTapered","moustache":"sikhCurled","beardColour":"#282322","moustacheColour":"#302a27","shirt":"button","shirtColour":"#738d92","backgroundColour":"#e5ede9"}},
 {"id":"adult-fatima","category":"adults","name":"Fatima","changes":{"skinColour":"#af775a","headwear":"wrappedHijab","headwearColour":"#ad768d","hairColour":"#221f20","head":"soft","headSize":96,"eyeStyle":"doeRound","eyeColour":"#2f1f18","browStyle":"softRounded","nose":"petite","mouthStyle":"heart","eyelashLength":"long","detailBlush":true,"lipColour":"#b55f6b","mouth":"smile","shirt":"dress","shirtColour":"#e2bca0","backgroundColour":"#fff3e9"}},
 {"id":"adult-omar","category":"adults","name":"Omar","changes":{"skinColour":"#7c5039","hair":"highFade","hairColour":"#19181d","head":"chiseled","headSize":98,"eyeStyle":"deepSetBold","eyeColour":"#2b1e19","browStyle":"thick","nose":"aquiline","facialHair":"beard_boxed","beard":"boxed","moustache":"natural","beardColour":"#201c1e","moustacheColour":"#201c1e","shirt":"blazer","shirtColour":"#46516b","backgroundColour":"#e9edf5"}},
 {"id":"adult-carmen","category":"adults","name":"Carmen","changes":{"skinColour":"#d69c79","hair":"wavyLob","hairColour":"#603d2d","head":"heart","eyeStyle":"catUpturned","eyeColour":"#5c3c24","browStyle":"angled","nose":"straight","mouthStyle":"bow","eyelashLength":"full","detailMole":true,"detailCheekContour":true,"lipColour":"#c65d58","mouth":"smile","shirt":"vneck","shirtColour":"#e1957d","backgroundColour":"#fdf0e6"}},
 {"id":"adult-jun","category":"adults","name":"Jun","changes":{"skinColour":"#edc49b","hair":"sidePart","hairColour":"#252b32","head":"chiseled","eyeStyle":"monolidAlmond","eyeColour":"#271c19","browStyle":"straight","nose":"slender","mouthStyle":"classic","detailUnderEye":true,"mouth":"smile","shirt":"crew","shirtColour":"#64918e","backgroundColour":"#e8f1f1"}},
 {"id":"adult-aisha","category":"adults","name":"Aisha","changes":{"skinColour":"#704936","hair":"curlyUpdo","hairColour":"#20191b","headwear":"headband","headwearColour":"#f0ba64","head":"pear","eyeStyle":"doeRound","eyeColour":"#2a1b16","browStyle":"thick","nose":"broad","mouthStyle":"full","eyelashLength":"long","detailDimples":true,"lipColour":"#9b3b52","mouth":"smile","shirt":"cardigan","shirtColour":"#b77f8f","backgroundColour":"#f1e9e3"}},
 {"id":"adult-sam","category":"adults","name":"Sam","changes":{"skinColour":"#e7b693","hair":"tousled","hairColour":"#6a4738","head":"balanced","eyeStyle":"heavyRelaxed","eyeColour":"#456f8e","browStyle":"bushy","nose":"round","mouthStyle":"wide","detailFreckles":true,"detailChinCleft":true,"glasses":"rectangle","glassesColour":"#2f3237","lensOpacity":10,"mouth":"smile","shirt":"hoodie","shirtColour":"#7a9bce","backgroundColour":"#edf2fa"}},
 {"id":"adult-nisha","category":"adults","name":"Nisha","changes":{"skinColour":"#966247","hair":"sleekLob","hairColour":"#211c24","head":"petite","eyeStyle":"hoodedSleek","eyeColour":"#3e271c","browStyle":"thin","nose":"snub","mouthStyle":"wide","eyelashLength":"full","detailCheekContour":true,"mouth":"smile","shirt":"dress","shirtColour":"#55a497","backgroundColour":"#e8f7ef"}},
 {"id":"adult-marcus","category":"adults","name":"Marcus","changes":{"skinColour":"#754b38","hair":"tightCurls","hairColour":"#1b2021","head":"bold","eyeStyle":"naturalStrong","eyeColour":"#2b1d17","browStyle":"bushy","nose":"broad","detailChinCleft":true,"facialHair":"beard_short","beard":"short","moustache":"natural","beardColour":"#24211f","moustacheColour":"#24211f","mouth":"smile","shirt":"polo","shirtColour":"#c5874f","backgroundColour":"#f6eadc"}},
 {"id":"elder-bibi","category":"elders","name":"Bibi Ji","changes":{"skinColour":"#b98767","hair":"lowBun","hairColour":"#85888a","headwear":"chunni","headwearColour":"#c77f88","head":"soft","headSize":97,"glasses":"oval","glassesColour":"#5b564d","lensOpacity":7,"eyeStyle":"droop","mouth":"smile","shirt":"kurti","shirtColour":"#5f958d","backgroundColour":"#f2eee6"}},
 {"id":"elder-baldev","category":"elders","name":"Baldev","changes":{"skinColour":"#bc855e","headwear":"dastaar","headwearColour":"#b9a389","head":"round","headSize":97,"facialHair":"tiedNatural","beard":"tied","moustache":"sikhFull","beardColour":"#777579","moustacheColour":"#918e91","eyeStyle":"hooded","shirt":"crew","shirtColour":"#728b75","backgroundColour":"#eff3e8"}},
 {"id":"elder-rosa","category":"elders","name":"Rosa","changes":{"skinColour":"#d3a082","hair":"bobSide","hairColour":"#98979a","head":"oval","eyeStyle":"gentleDownturned","eyeColour":"#5e4531","browStyle":"thin","nose":"aquiline","mouthStyle":"mature","detailSmileLines":true,"glasses":"catEye","glassesColour":"#795755","lensOpacity":4,"mouth":"smile","shirt":"cardigan","shirtColour":"#b68eab","backgroundColour":"#f8eff1"}},
 {"id":"elder-kenji","category":"elders","name":"Kenji","changes":{"skinColour":"#e2b38d","hair":"receding","hairColour":"#8a8b8e","head":"slender","headSize":97,"eyeStyle":"narrowCalm","browStyle":"straight","nose":"slender","detailSmileLines":true,"glasses":"rectangle","glassesColour":"#4a4644","lensOpacity":8,"mouth":"smile","shirt":"button","shirtColour":"#68899c","backgroundColour":"#eaf4f5"}},
 {"id":"elder-mary","category":"elders","name":"Mary","changes":{"skinColour":"#f0c19d","hair":"shortTucked","hairColour":"#b0aa9e","head":"round","headSize":95,"eyeStyle":"doeRound","eyeColour":"#456f8e","browStyle":"softRounded","nose":"button","mouthStyle":"mature","detailBlush":true,"detailSmileLines":true,"mouth":"smile","shirt":"vneck","shirtColour":"#9a80ae","backgroundColour":"#f2edf5"}},
 {"id":"elder-hassan","category":"elders","name":"Hassan","changes":{"skinColour":"#967053","headwear":"kufi","headwearColour":"#e3ded2","head":"broad","headSize":96,"facialHair":"beard_round","beard":"round","moustache":"natural","beardColour":"#999a99","moustacheColour":"#999a99","eyeStyle":"hooded","mouth":"smile","shirt":"cardigan","shirtColour":"#718d84","backgroundColour":"#e8efeb"}},
 {id:'kid-ava',category:'kids',name:'Ava',changes:{skinColour:'#e6aa7b',hairColour:'#28242b',hair:'bun',head:'soft',headSize:91,shirt:'hoodie',shirtColour:'#d77a8c',mouth:'smile',eyeStyle:'doeRound',eyeColour:'#5c422a',browStyle:'softRounded',nose:'button',detailFreckles:true,backgroundColour:'#e9f0ff'}},
 {id:'kid-noah',category:'kids',name:'Noah',changes:{skinColour:'#dc965f',hairColour:'#262329',hair:'crop',head:'round',headSize:88,shirt:'polo',shirtColour:'#3675cb',mouth:'smile',eyeStyle:'naturalChild',eyeColour:'#4a3022',browStyle:'thick',nose:'snub',backgroundColour:'#eef2ff'}},
 {id:'kid-rohan',category:'kids',name:'Rohan',changes:{skinColour:'#a86e4c',hairColour:'#282020',hair:'crop',head:'balanced',headSize:93,shirt:'hoodie',shirtColour:'#e3b12e',eyeStyle:'naturalChild',eyeColour:'#2f1f18',browStyle:'natural',nose:'round',detailDimples:true,mouth:'smile',backgroundColour:'#fff2d5'}},
 {id:'kid-maya',category:'kids',name:'Maya',changes:{skinColour:'#efbd99',hairColour:'#4c342c',hair:'long',head:'petite',headSize:95,shirt:'dress',shirtColour:'#f1e5d7',eyeStyle:'naturalYouth',eyeColour:'#5a6e42',browStyle:'thin',nose:'petite',detailBlush:true,mouth:'smile',backgroundColour:'#f5e9f1'}},
 {id:'adult-gurmeet',category:'adults',name:'Gurmeet Singh',changes:{skinColour:'#c98b62',hairColour:'#2a241f',headwear:'punjabiTurban',headwearColour:'#de822a',facialHair:'beard_flowing',beard:'flowing',moustache:'thick',beardColour:'#28221f',moustacheColour:'#28221f',shirt:'button',shirtColour:'#52818a',head:'broad',mouth:'smile',backgroundColour:'#eef4ef'}},
 {id:'adult-anaya',category:'adults',name:'Anaya',changes:{skinColour:'#b47655',hairColour:'#211b1e',hair:'long',shirt:'kurti',shirtColour:'#bc8a6b',eyeStyle:'naturalGraceful',eyeColour:'#4a3022',browStyle:'arched',nose:'aquiline',mouthStyle:'heart',eyelashLength:'long',detailKajal:true,head:'oval',mouth:'smile',backgroundColour:'#f7eeea'}},
 {id:'adult-yusuf',category:'adults',name:'Yusuf',changes:{skinColour:'#c28a65',headwear:'kufi',headwearColour:'#eee9da',facialHair:'beard_short',beard:'short',moustache:'natural',beardColour:'#282a2c',moustacheColour:'#282a2c',shirt:'crew',shirtColour:'#455363',head:'balanced',browStyle:'thick',nose:'straight',backgroundColour:'#eaf2f5'}},
 {id:'adult-sara',category:'adults',name:'Sara',changes:{skinColour:'#ce9a78',headwear:'hijab',headwearColour:'#373941',shirt:'dress',shirtColour:'#835f52',head:'heart',eyeStyle:'narrowCalm',eyeColour:'#4d3a27',browStyle:'straight',nose:'slender',mouthStyle:'petite',eyelashLength:'subtle',detailUnderEye:true,mouth:'smile',backgroundColour:'#eae7f1'}},
 {id:'adult-leena',category:'adults',name:'Leena',changes:{skinColour:'#d3a07a',hair:'long',hairColour:'#322928',head:'round',eyeStyle:'gentleDownturned',eyeColour:'#5b442b',browStyle:'softRounded',nose:'round',mouthStyle:'full',detailFreckles:true,detailBlush:true,shirt:'cardigan',shirtColour:'#907ab5',mouth:'smile',backgroundColour:'#e6f3eb'}},
 {id:'elder-patel',category:'elders',name:'Mr. Patel',changes:{skinColour:'#b7815f',hair:'crop',hairColour:'#777778',head:'slender',nose:'aquiline',browStyle:'thick',detailSmileLines:true,shirt:'blazer',shirtColour:'#4d5263',glasses:'round',glassesColour:'#343b40',lensOpacity:5,facialHair:'moustache_short',beard:'none',moustache:'short',moustacheColour:'#777778',backgroundColour:'#e9eef7'}},
 {id:'elder-kaur',category:'elders',name:'Mrs. Kaur',changes:{skinColour:'#c89975',hairColour:'#77747b',hair:'sweptLowBun',headwear:'none',head:'soft',headSize:97,eyeStyle:'naturalMature',shirt:'phulkariKameez',shirtColour:'#82536c',bottom:'salwar',trouserColour:'#e6d8cb',shoeColour:'#694b50',bodyType:'classic',glasses:'oval',glassesColour:'#635953',lensOpacity:3,mouth:'smile',backgroundColour:'#eee8e1'}},
 {id:'elder-david',category:'elders',name:'David',changes:{skinColour:'#e2b08e',hair:'crop',hairColour:'#88898c',head:'broad',nose:'broad',browStyle:'bushy',detailSmileLines:true,shirt:'button',shirtColour:'#a09caa',glasses:'browline',glassesColour:'#464045',lensOpacity:5,facialHair:'beard_light',beard:'light',moustache:'natural',beardColour:'#89868a',moustacheColour:'#89868a',mouth:'smile',backgroundColour:'#eef2e8'}}
];
premadeCharacters.push(...[
 ['meera','Meera','adults','indianSilky','kurti','#c56a80','#bd875f',{head:'heart',eyeStyle:'naturalGraceful',eyeColour:'#3b2419',browStyle:'arched',nose:'petite',mouthStyle:'heart',eyelashLength:'long',detailKajal:true,detailBindi:true,lipColour:'#b85864'}],
 ['kavya','Kavya','adults','indianWaves','kurti','#397c78','#a96c47',{head:'diamond',eyeStyle:'catUpturned',eyeColour:'#2b1a14',browStyle:'angled',nose:'slender',mouthStyle:'bow',eyelashLength:'full',detailCheekContour:true,detailMole:true}],
 ['simran','Simran','adults','indianSideBraid','kurti','#d5a141','#d19a73',{head:'round',eyeStyle:'doeRound',eyeColour:'#4a3022',browStyle:'softRounded',nose:'button',mouthStyle:'wide',eyelashLength:'natural',detailDimples:true,detailBlush:true}],
 ['isha','Isha','kids','indianTwinBraids','dress','#6f86ba','#c98c61',{head:'petite',eyeStyle:'naturalChild',eyeColour:'#3d271c',browStyle:'softRounded',nose:'snub',mouthStyle:'youth',detailFreckles:true,detailBlush:true}],
 ['priya','Priya','adults','indianPonytail','hoodie','#a15f85','#9c6446',{head:'oval',eyeStyle:'hoodedSleek',eyeColour:'#4f3524',browStyle:'straight',nose:'straight',mouthStyle:'full',eyelashLength:'full',detailUnderEye:true,lipColour:'#9d4b5a'}],
 ['lakshmi','Lakshmi','adults','indianJasmine','kurti','#a65343','#865239',{head:'soft',eyeStyle:'warmAlmond',eyeColour:'#2a1b16',browStyle:'natural',nose:'aquiline',mouthStyle:'soft',eyelashLength:'full',detailBindi:true,detailKajal:true,detailDimples:true}],
 ['arjun','Naveen','adults','crop','button','#478080','#b77c52',{head:'chiseled',eyeStyle:'naturalStrong',eyeColour:'#362219',browStyle:'thick',nose:'aquiline',mouthStyle:'classic',detailChinCleft:true,detailCheekContour:true}],
 ['gurleen','Gurleen','kids','indianSideBraid','kurti','#9c79b7','#cf946c',{head:'soft',eyeStyle:'naturalYouth',eyeColour:'#543825',browStyle:'natural',nose:'petite',mouthStyle:'youth',detailDimples:true}]
].map(([id,name,category,hair,shirt,shirtColour,skinColour,face])=>({id:'india-'+id,name,category,changes:{hair,shirt,shirtColour,skinColour,hairColour:'#26201d',headwear:'none',headSize:category==='kids'?92:98,mouth:'smile',backgroundColour:'#edf1e9',...face}})));
const worldCharacters=[["Avery","Canada","adults","shoulderLayers","cardigan","#9670ac","#e1ae89","soft","wideOval","#704d36"],["Jordan","United States","adults","tightCurls","hoodie","#ca7558","#8b5b43","balanced","toon","#201b1b"],["Valeria","Mexico","adults","longSoftWaves","vneck","#d99442","#c48d68","oval","almond","#30231f"],["Rafael","Brazil","adults","curlyFringe","polo","#4c9b80","#aa7354","broad","bold","#251f1e"],["Lucia","Colombia","adults","indianWaves","tee","#bd6893","#cd9a78","soft","round","#3c2820"],["Amelia","United Kingdom","adults","bobSide","blazer","#65768f","#ebbd9e","slender","oval","#8c4a32"],["Camille","France","adults","chinBob","stripeTank","#568c98","#ddb08d","petite","wideOval","#473027"],["Diego","Spain","adults","sideFringe","button","#9c7a59","#d49c71","balanced","tapered","#302620"],["Lukas","Germany","adults","quiff","crew","#6b876c","#efc6a5","broad","toon","#9f763e"],["Freja","Sweden","adults","indianSilky","cardigan","#7a84b2","#f0c9ad","oval","ring","#b28a50"],["Giulia","Italy","adults","wavyLob","dress","#af5e64","#d5a180","soft","almond","#3c2924"],["Eleni","Greece","adults","longLooseCurls","vneck","#4c879f","#d09c78","balanced","round","#28201f"],["Amara","Nigeria","adults","volumeCurls","blazer","#c68b3b","#70452f","round","wideOval","#1c181c"],["Kwame","Ghana","adults","crop","button","#5d9183","#6e4937","broad","bold","#201c1c"],["Wanjiku","Kenya","adults","bun","dress","#b66784","#85543d","oval","round","#201a1b"],["Hana","Ethiopia","adults","shoulderCurls","cardigan","#6d87a5","#9a654b","slender","almond","#25201d"],["Omar","Egypt","adults","crop","polo","#c08a58","#b98059","broad","hooded","#24201f"],["Salma","Morocco","adults","longSideSweep","kurti","#648f96","#c18a69","soft","wideOval","#2b2320"],["Yara","Lebanon","adults","softLongLayers","blazer","#a17aab","#d5aa87","petite","round","#362622"],["Deniz","Turkey","adults","sweptWave","hoodie","#ba7757","#d3a27f","balanced","toon","#3b2923"],["Haruka","Japan","adults","longBluntBangs","cardigan","#779886","#e8b996","oval","tapered","#211d21"],["Min-jun","South Korea","adults","centerPart","crew","#7c89aa","#e3b18c","slender","lowAlmond","#252028"],["Mei","China","adults","sleekLob","blazer","#b46d6b","#dfae86","soft","almond","#242024"],["Mika","Philippines","adults","indianPonytail","tee","#b5964c","#bd875e","round","toon","#2c221f"],["Putri","Indonesia","adults","longStraight","dress","#668ca0","#bd8b69","oval","round","#262020"],["Isla","Australia","kids","shoulderWave","hoodie","#b97495","#eabd99","soft","button","#98623e"],["Aria","New Zealand","kids","bobBangs","tee","#65938b","#b88361","round","wideOval","#33241f"],["Santiago","Argentina","elders","receding","cardigan","#7b899a","#dab08e","broad","hooded","#9b9590"]].map(([name,country,category,hair,shirt,shirtColour,skinColour,head,eyeStyle,hairColour],i)=>({id:'world-'+i,name,country,category,changes:{hair,shirt,shirtColour,skinColour,head,eyeStyle,hairColour,headSize:category==='kids'?91:97,mouth:'smile',backgroundColour:['#eaf1ec','#f3eee5','#eaf0f7','#f5eaf0'][i%4]}}));
premadeCharacters.push(...worldCharacters,
 {id:'kid-sidak',category:'kids',name:'Sidak',changes:{skinColour:'#bc885f',hair:'crop',hairColour:'#2c2119',headwear:'patka',headwearColour:'#344a74',head:'round',headSize:89,eyeStyle:'almond',mouth:'smile',shirt:'kurta',shirtColour:'#a9553d',bottom:'salwar',trouserColour:'#ddc397',shoeColour:'#6a4536',bodyType:'short',backgroundColour:'#eee2c8'}},
 {id:'elder-bibi-ji',category:'elders',name:'Bibi Ji',changes:{skinColour:'#bd8c69',hair:'bun',hairColour:'#77727a',headwear:'chunni',headwearColour:'#c77f88',head:'round',headSize:96,eyeStyle:'hooded',mouth:'smile',shirt:'salwarChunni',shirtColour:'#5f958d',bottom:'salwar',trouserColour:'#b7d1c6',shoeColour:'#5a4036',bodyType:'classic',backgroundColour:'#eee2d9'}}
);
const worldWardrobe={
 'Avery':{shirt:'overshirt',bottom:'jeans',head:'heart',eyeColour:'#5a6e42',browStyle:'softRounded',nose:'snub',mouthStyle:'wide',detailFreckles:true},
 'Jordan':{shirt:'hoodie',head:'chiseled',eyeColour:'#2a1b16',browStyle:'thick',nose:'broad',mouthStyle:'classic',detailChinCleft:true},
 'Valeria':{shirt:'huipil',bottom:'straight',shirtColour:'#c46b76',head:'diamond',eyeStyle:'catUpturned',eyeColour:'#3b2419',browStyle:'arched',nose:'straight',mouthStyle:'heart',eyelashLength:'long',lipColour:'#c65d58',detailCheekContour:true},
 'Rafael':{shirt:'sportTee',bottom:'shorts',shirtColour:'#dbb449',head:'chiseled',eyeStyle:'deepSetBold',eyeColour:'#4f3524',browStyle:'bushy',nose:'broad',mouthStyle:'wide',detailDimples:true},
 'Lucia':{shirt:'guayabera',bottom:'chinos',head:'pear',eyeStyle:'doeRound',eyeColour:'#2f1f18',browStyle:'natural',nose:'button',mouthStyle:'full',eyelashLength:'full',detailBlush:true,lipColour:'#c96d78'},
 'Amelia':{head:'slender',eyeColour:'#5a6e42',browStyle:'thin',nose:'snub',mouthStyle:'petite',detailFreckles:true,detailCheekContour:true},
 'Camille':{shirt:'breton',bottom:'wide',head:'heart',eyeStyle:'wideSparkle',eyeColour:'#456f8e',browStyle:'arched',nose:'petite',mouthStyle:'bow',eyelashLength:'full',detailMole:true,lipColour:'#b54b58'},
 'Diego':{head:'chiseled',eyeStyle:'deepSetBold',eyeColour:'#4a3022',browStyle:'angled',nose:'aquiline',mouthStyle:'classic',detailChinCleft:true},
 'Lukas':{head:'broad',eyeColour:'#456f8e',browStyle:'straight',nose:'straight',mouthStyle:'classic'},
 'Freja':{shirt:'sweatshirt',bottom:'jeans',head:'heart',eyeStyle:'narrowCalm',eyeColour:'#456f8e',browStyle:'thin',nose:'slender',mouthStyle:'soft',eyelashLength:'subtle',detailBlush:true,lipColour:'#c88b78'},
 'Giulia':{head:'diamond',eyeStyle:'catUpturned',eyeColour:'#3a241b',browStyle:'arched',nose:'aquiline',mouthStyle:'bow',eyelashLength:'long',detailCheekContour:true,lipColour:'#9b3b52'},
 'Eleni':{head:'oval',eyeStyle:'heavyRelaxed',eyeColour:'#2a1b16',browStyle:'thick',nose:'aquiline',mouthStyle:'full',eyelashLength:'full',detailUnderEye:true},
 'Amara':{shirt:'dashiki',bottom:'wide',shirtColour:'#bc8142',head:'pear',eyeStyle:'doeRound',eyeColour:'#2a1b16',browStyle:'thick',nose:'broad',mouthStyle:'full',eyelashLength:'long',detailCheekContour:true,lipColour:'#6d2c44'},
 'Kwame':{shirt:'dashiki',bottom:'straight',shirtColour:'#458c79',head:'bold',eyeColour:'#2a1b16',browStyle:'bushy',nose:'broad',mouthStyle:'wide'},
 'Wanjiku':{head:'oval',eyeStyle:'naturalGraceful',eyeColour:'#2a1b16',browStyle:'arched',nose:'round',mouthStyle:'heart',eyelashLength:'long',detailDimples:true,lipColour:'#9b3b52'},
 'Hana':{head:'diamond',eyeStyle:'doeRound',eyeColour:'#3a241b',browStyle:'thin',nose:'slender',mouthStyle:'bow',eyelashLength:'long',detailCheekContour:true},
 'Omar':{shirt:'linenTunic',bottom:'chinos',head:'chiseled',eyeColour:'#2b1e19',browStyle:'thick',nose:'aquiline',detailUnderEye:true},
 'Salma':{shirt:'kaftan',bottom:'leggings',shirtColour:'#559493',head:'soft',eyeStyle:'catUpturned',eyeColour:'#4a3022',browStyle:'angled',nose:'petite',mouthStyle:'heart',eyelashLength:'long',detailKajal:true,lipColour:'#b55f6b'},
 'Yara':{shirt:'abaya',bottom:'leggings',head:'heart',eyeStyle:'wideSparkle',eyeColour:'#6e4726',browStyle:'arched',nose:'slender',mouthStyle:'full',eyelashLength:'long',detailCheekContour:true,lipColour:'#c96d78'},
 'Deniz':{shirt:'bandCollar',bottom:'chinos',head:'chiseled',eyeColour:'#5c6873',browStyle:'straight',nose:'straight',mouthStyle:'classic'},
 'Haruka':{shirt:'happi',bottom:'hakama',head:'petite',eyeStyle:'narrowCalm',eyeColour:'#2a1b16',browStyle:'straight',nose:'petite',mouthStyle:'petite',eyelashLength:'subtle',detailBlush:true},
 'Min-jun':{head:'slender',eyeStyle:'monolidAlmond',eyeColour:'#2a1b16',browStyle:'straight',nose:'slender',mouthStyle:'classic'},
 'Mei':{shirt:'qipao',bottom:'leggings',head:'diamond',eyeStyle:'monolidAlmond',eyeColour:'#2a1b16',browStyle:'thin',nose:'snub',mouthStyle:'bow',eyelashLength:'full',lipColour:'#c65d58'},
 'Mika':{shirt:'barong',bottom:'straight',shirtColour:'#dfcba0',head:'round',eyeStyle:'doeRound',eyeColour:'#3b2419',browStyle:'softRounded',nose:'button',mouthStyle:'wide',detailDimples:true},
 'Putri':{shirt:'batik',bottom:'wide',head:'soft',eyeStyle:'gentleDownturned',eyeColour:'#2f1f18',browStyle:'natural',nose:'round',mouthStyle:'heart',eyelashLength:'full',detailBlush:true},
 'Isla':{head:'soft',eyeStyle:'naturalChild',eyeColour:'#456f8e',browStyle:'softRounded',nose:'button',detailFreckles:true,detailBlush:true},
 'Aria':{head:'round',eyeStyle:'naturalChild',eyeColour:'#4a3022',browStyle:'thick',nose:'snub',detailDimples:true},
 'Santiago':{shirt:'guayabera',bottom:'chinos',shirtColour:'#c8ba9e',head:'broad',eyeStyle:'heavyRelaxed',eyeColour:'#5c422a',browStyle:'bushy',nose:'aquiline',detailSmileLines:true}
};
for(const preset of worldCharacters)if(worldWardrobe[preset.name])Object.assign(preset.changes,worldWardrobe[preset.name]);
for(const preset of premadeCharacters)if(preset.id==='india-meera')Object.assign(preset.changes,{shirt:'kurtaChunni',bottom:'salwar'});
for(const preset of premadeCharacters)if(preset.id==='india-arjun'||preset.id==='adult-gurmeet')Object.assign(preset.changes,{shirt:'embroideredKurta',bottom:'straight'});

const referenceOutfits={'adult-harpreet':'punjabiVestKurta','adult-omar':'suitTie','adult-jun':'rolledShirt','adult-marcus':'formalVest','india-arjun':'sherwani','world-7':'shirtTie','world-8':'safetyVest','world-21':'utilityVest'};
for(const p of premadeCharacters)if(referenceOutfits[p.id]){p.changes.shirt=referenceOutfits[p.id];p.changes.shirtColour=WARDROBE[p.changes.shirt].suggestedColour;}

for(const p of premadeCharacters)if(p.category==='kids')p.changes.bodyType='child';
const variedBodies={'adult-harpreet':'broad','adult-omar':'slim','adult-marcus':'broad','adult-aisha':'rounded','adult-carmen':'short','world-8':'tall','world-10':'rounded','world-15':'slim','world-27':'short'};
for(const p of premadeCharacters)if(variedBodies[p.id])p.changes.bodyType=variedBodies[p.id];
Object.assign(premadeCharacters.find(p=>p.id==='adult-harpreet').changes,{bodyType:'classic',bottom:'salwar',headSize:94,skinColour:'#c79559',headwearColour:'#58688e',shirtColour:'#b99a32',trouserColour:'#f3efe4',shoeColour:'#79552e',pose:'relaxed',eyeStyle:'warmAlmond'});
premadeCharacters.push(...[
 {id:'toddler-milo',name:'Milo',category:'kids',changes:{bodyType:'toddler',hair:'crop',shirt:'hoodie',shirtColour:'#d89a47',skinColour:'#d8a07b',headSize:97,mouth:'smile'}},
 {id:'toddler-asha',name:'Asha',category:'kids',changes:{bodyType:'toddler',hair:'bobBangs',shirt:'dress',shirtColour:'#9274bd',skinColour:'#b8805c',headSize:97,mouth:'smile'}}
]);

premadeCharacters.push(...[
 {id:'sikh-nihang',category:'sikh',name:'Jasdeep Singh',changes:{skinColour:'#a9764f',headwear:'dumalla',headwearColour:'#1d3a6e',hair:'bald',facialHair:'beard_extraLong',beard:'extraLong',moustache:'thick',beardColour:'#201a17',moustacheColour:'#201a17',head:'bold',headSize:98,eyeStyle:'bold',mouth:'smile',shirt:'embroideredKurta',shirtColour:'#274067',bottom:'straight',trouserColour:'#e8e2d2',shoeColour:'#5a4036',bodyType:'broad',backgroundColour:'#e8edf5'}},
 {id:'sikh-grandfather',category:'sikh',name:'Dada Ji',changes:{skinColour:'#bb855c',headwear:'dastaar',headwearColour:'#e9e2d0',hair:'bald',facialHair:'beard_sikhLong',beard:'sikhLong',moustache:'sikhFull',beardColour:'#c2bdb2',moustacheColour:'#d3cdbf',head:'round',headSize:97,eyeStyle:'droop',glasses:'round',glassesColour:'#5c514b',lensOpacity:6,mouth:'smile',shirt:'embroideredKurta',shirtColour:'#c9c0a8',bottom:'salwar',trouserColour:'#efe9da',shoeColour:'#6a4536',bodyType:'classic',backgroundColour:'#f2efe6'}},
 {id:'sikh-grandmother',category:'sikh',name:'Bibi Ji',changes:{skinColour:'#c1906c',headwear:'chunni',headwearColour:'#c77f88',hair:'lowBun',hairColour:'#85888a',head:'soft',headSize:96,eyeStyle:'droop',glasses:'oval',glassesColour:'#5b564d',lensOpacity:7,mouth:'smile',shirt:'salwarChunni',shirtColour:'#5f958d',bottom:'salwar',trouserColour:'#b7d1c6',shoeColour:'#5a4036',bodyType:'classic',backgroundColour:'#f2eee6'}},
 {id:'sikh-young-man',category:'sikh',name:'Gurpreet',changes:{skinColour:'#c79559',headwear:'dastaar',headwearColour:'#58688e',hair:'bald',facialHair:'beard_short',beard:'short',moustache:'natural',beardColour:'#282322',moustacheColour:'#282322',head:'balanced',headSize:97,eyeStyle:'almond',mouth:'smile',shirt:'kurtaChunni',shirtColour:'#487d80',bottom:'salwar',trouserColour:'#e6ddc6',shoeColour:'#79552e',bodyType:'slim',backgroundColour:'#e9f1ef'}},
 {id:'sikh-young-woman',category:'sikh',name:'Simran Kaur',changes:{skinColour:'#c98b62',headwear:'chunni',headwearColour:'#a5647e',hair:'indianSilky',hairColour:'#26201d',head:'heart',headSize:97,eyeStyle:'almond',eyeColour:'#3b2419',browStyle:'arched',nose:'slender',mouthStyle:'heart',eyelashLength:'full',detailDimples:true,detailKajal:true,mouth:'smile',shirt:'salwarChunni',shirtColour:'#a5647e',bottom:'salwar',trouserColour:'#a5647e',shoeColour:'#5a4036',bodyType:'slim',backgroundColour:'#f7ecf1'}},
 {id:'sikh-boy',category:'sikh',name:'Ekam',changes:{skinColour:'#bc885f',headwear:'patka',headwearColour:'#e07a2f',hair:'bald',head:'round',headSize:90,eyeStyle:'round',brows:'raised',mouth:'smile',shirt:'tee',shirtColour:'#3aa2fd',bottom:'shorts',trouserColour:'#34465d',shoeColour:'#f6f2e9',bodyType:'child',backgroundColour:'#e7f2fb'}},
 {id:'sikh-girl',category:'sikh',name:'Amrit Kaur',changes:{skinColour:'#c98c61',headwear:'patka',headwearColour:'#c56a80',hair:'bald',head:'petite',headSize:91,eyeStyle:'wideOval',browStyle:'softRounded',nose:'button',detailBlush:true,mouth:'smile',shirt:'kurti',shirtColour:'#d5a141',bottom:'salwar',trouserColour:'#e8d3b0',shoeColour:'#6a4536',bodyType:'child',backgroundColour:'#fdf0dc'}}
]);
premadeCharacters.push(...[
 {id:'sikh-bride',category:'sikh',name:'Navjot Kaur',changes:{skinColour:'#c98b62',headwear:'chunni',headwearColour:'#b8434e',hair:'indianJasmine',hairColour:'#26201d',head:'oval',headSize:97,eyeStyle:'almond',eyeColour:'#2f1f18',browStyle:'arched',nose:'petite',mouthStyle:'bow',eyelashLength:'long',detailKajal:true,detailBindi:true,lipColour:'#9b3b52',mouth:'smile',shirt:'salwarChunni',shirtColour:'#923841',bottom:'salwar',trouserColour:'#a03d48',shoeColour:'#79552e',bodyType:'slim',backgroundColour:'#fdeef0'}},
 {id:'sikh-groom',category:'sikh',name:'Harman Singh',changes:{skinColour:'#c08a5e',headwear:'punjabiTurban',headwearColour:'#c56a80',hair:'bald',facialHair:'beard_short',beard:'short',moustache:'natural',beardColour:'#26201c',moustacheColour:'#26201c',head:'broad',headSize:98,eyeStyle:'hooded',mouth:'smile',shirt:'sherwani',shirtColour:'#70436e',bottom:'straight',trouserColour:'#e8e2d2',shoeColour:'#79552e',bodyType:'classic',backgroundColour:'#f7ecf1'}},
 {id:'sikh-farmer',category:'sikh',name:'Balbir Singh',changes:{skinColour:'#a9764f',headwear:'punjabiTurban',headwearColour:'#3f7d4e',hair:'bald',facialHair:'wideCurled',beard:'wide',moustache:'handlebar',beardColour:'#201a17',moustacheColour:'#201a17',head:'bold',headSize:98,eyeStyle:'bold',mouth:'smile',shirt:'embroideredKurta',shirtColour:'#d5a141',bottom:'salwar',trouserColour:'#e6ddc6',shoeColour:'#6a4536',bodyType:'broad',backgroundColour:'#eef4e9'}},
 {id:'sikh-granthi',category:'sikh',name:'Gyani Ji',changes:{skinColour:'#bb855c',headwear:'dastaar',headwearColour:'#f3efe4',hair:'bald',facialHair:'beard_round',beard:'round',moustache:'thick',beardColour:'#3a3430',moustacheColour:'#3a3430',head:'round',headSize:97,eyeStyle:'hooded',mouth:'smile',shirt:'kurtaDress',shirtColour:'#f3efe4',bottom:'straight',trouserColour:'#efe9da',shoeColour:'#6a4536',bodyType:'classic',backgroundColour:'#f2efe6'}},
 {id:'sikh-uncle',category:'sikh',name:'Jaswant Singh',changes:{skinColour:'#c79559',headwear:'dumalla',headwearColour:'#4f648f',hair:'bald',facialHair:'beard_boxed',beard:'boxed',moustache:'natural',beardColour:'#282322',moustacheColour:'#282322',head:'balanced',headSize:97,eyeStyle:'gentleDownturned',mouth:'smile',shirt:'nehruVest',shirtColour:'#bb9140',bottom:'straight',trouserColour:'#e8e2d2',shoeColour:'#79552e',bodyType:'classic',backgroundColour:'#e9f1ef'}},
 {id:'sikh-teen-boy',category:'sikh',name:'Sukhman Singh',changes:{skinColour:'#bc885f',headwear:'patka',headwearColour:'#344a74',hair:'bald',head:'round',headSize:91,eyeStyle:'almond',browStyle:'natural',nose:'straight',mouth:'smile',shirt:'hoodie',shirtColour:'#5c97b9',bottom:'jeans',trouserColour:'#34465d',shoeColour:'#f6f2e9',bodyType:'child',backgroundColour:'#e7f2fb'}},
 {id:'sikh-teen-girl',category:'sikh',name:'Jasleen Kaur',changes:{skinColour:'#c98c61',hair:'indianTwinBraids',hairColour:'#26201d',head:'petite',headSize:92,eyeStyle:'round',eyeColour:'#4f3524',browStyle:'softRounded',nose:'button',mouthStyle:'youth',detailBlush:true,mouth:'smile',shirt:'kurti',shirtColour:'#c56a80',bottom:'salwar',trouserColour:'#e8d3b0',shoeColour:'#6a4536',bodyType:'child',backgroundColour:'#fdf0dc'}},
 {id:'sikh-toddler',category:'sikh',name:'Manpreet Singh',changes:{skinColour:'#d8a07b',headwear:'patka',headwearColour:'#e07a2f',hair:'bald',head:'round',headSize:97,eyeStyle:'button',brows:'raised',mouth:'smile',shirt:'hoodie',shirtColour:'#d89a47',bottom:'shorts',trouserColour:'#34465d',shoeColour:'#f6f2e9',bodyType:'child',backgroundColour:'#fff2d5'}},
 {id:'sikh-dadi',category:'sikh',name:'Dadi Ji',changes:{skinColour:'#bd8c69',headwear:'chunni',headwearColour:'#c9c0a8',hair:'lowBun',hairColour:'#98969a',head:'soft',headSize:96,eyeStyle:'droop',glasses:'oval',glassesColour:'#5b564d',lensOpacity:7,mouth:'smile',shirt:'salwarChunni',shirtColour:'#5f958d',bottom:'salwar',trouserColour:'#b7d1c6',shoeColour:'#5a4036',bodyType:'classic',backgroundColour:'#f2eee6'}},
 {id:'sikh-nihang-kaur',category:'sikh',name:'Bibi Fateh Kaur',changes:{skinColour:'#a8704c',headwear:'nihangDumalla',headwearColour:'#1f3b6d',fiftyEnabled:true,fiftyColour:'#e5dcc8',hair:'bald',head:'chiseled',headSize:97,eyeStyle:'deepSetBold',eyeColour:'#2b1d17',browStyle:'angled',nose:'aquiline',mouthStyle:'classic',eyelashLength:'subtle',detailCheekContour:true,mouth:'smile',shirt:'kalidarAnarkali',shirtColour:'#244b57',bottom:'churidar',trouserColour:'#f0dfbe',shoeColour:'#77542d',wristAccessory:'kara',bodyType:'tall',backgroundColour:'#e7edf4'}},
 {id:'sikh-patiala-man',category:'sikh',name:'Gursimran Singh',changes:{skinColour:'#bf875d',headwear:'patialaDastaar',headwearColour:'#7d2d3d',fiftyEnabled:true,fiftyColour:'#f1e8d8',hair:'bald',facialHair:'beard_boxed',beard:'boxed',moustache:'natural',beardColour:'#231d1b',moustacheColour:'#231d1b',head:'diamond',headSize:98,eyeStyle:'deepSetBold',eyeColour:'#3b2419',browStyle:'thick',nose:'straight',mouthStyle:'classic',detailCheekContour:true,mouth:'smile',shirt:'formalAchkan',shirtColour:'#284263',bottom:'churidar',trouserColour:'#f1e5cf',shoeColour:'#77542d',wristAccessory:'karaGold',bodyType:'muscular',backgroundColour:'#f4ebed'}},
 {id:'sikh-morni-groom',category:'sikh',name:'Jaskaran Singh',changes:{skinColour:'#cfa078',headwear:'morniPagri',headwearColour:'#d49a35',fiftyEnabled:true,fiftyColour:'#f7f1e3',hair:'bald',facialHair:'tuckedCurled',beard:'rolled',moustache:'punjabi',beardColour:'#27211f',moustacheColour:'#27211f',head:'slender',headSize:97,eyeStyle:'warmAlmond',eyeColour:'#6e4726',browStyle:'arched',nose:'slender',mouthStyle:'soft',detailChinCleft:true,mouth:'smile',shirt:'suitTie',shirtColour:'#364e62',bottom:'slim',trouserColour:'#2c3d4d',shoeColour:'#5a4036',wristAccessory:'watch',bodyType:'slim',backgroundColour:'#f7f1e3'}},
 {id:'sikh-doctor-kaur',category:'sikh',name:'Dr. Harmanpreet Kaur',changes:{skinColour:'#c48e67',headwear:'womensKeski',headwearColour:'#336e73',hair:'lowBun',hairColour:'#25201f',head:'oval',headSize:96,eyeStyle:'wideSparkle',eyeColour:'#4a3022',browStyle:'softRounded',nose:'petite',mouthStyle:'bow',eyelashLength:'full',glasses:'catEye',glassesColour:'#3e2e2b',lensOpacity:6,detailMole:true,mouth:'smile',shirt:'labCoat',shirtColour:'#e8edef',bottom:'straight',trouserColour:'#384b5c',shoeColour:'#5a4036',wristAccessory:'kara',handProp:'pen',bodyType:'female',backgroundColour:'#e7f3f3'}},
 {id:'sikh-doctor-singh',category:'sikh',name:'Dr. Tejinder Singh',changes:{skinColour:'#b37b56',headwear:'keskiCross',headwearColour:'#475975',hair:'bald',facialHair:'beard_sikhCoiled',beard:'sikhCoiled',moustache:'sikhTightCurl',beardColour:'#282220',moustacheColour:'#282220',head:'chiseled',headSize:97,eyeStyle:'hoodedSleek',eyeColour:'#2f1f18',browStyle:'straight',nose:'aquiline',mouthStyle:'classic',glasses:'rectangle',glassesColour:'#2b3036',lensOpacity:8,mouth:'smile',shirt:'scrubs',shirtColour:'#499482',bottom:'straight',trouserColour:'#3b7a6b',shoeColour:'#f0ece1',wristAccessory:'kara',bodyType:'classic',backgroundColour:'#e8f4f0'}},
 {id:'sikh-wattan-artist',category:'sikh',name:'Karamvir Singh',changes:{skinColour:'#dcab84',headwear:'wattanPagri',headwearColour:'#b8583c',fiftyEnabled:true,fiftyColour:'#f3ead9',hair:'bald',facialHair:'wavySwept',beard:'wavy',moustache:'sikhSwept',beardColour:'#352a24',moustacheColour:'#352a24',head:'pear',headSize:98,eyeStyle:'heavyRelaxed',eyeColour:'#5a6e42',browStyle:'bushy',nose:'broad',mouthStyle:'wide',detailDimples:true,mouth:'smile',shirt:'rolledShirt',shirtColour:'#5a8585',bottom:'chinos',trouserColour:'#b79e78',shoeColour:'#6e4930',wristAccessory:'kara',bodyType:'broad',backgroundColour:'#f5ece5'}},
 {id:'sikh-bhangra-kaur',category:'sikh',name:'Roopinder Kaur',changes:{skinColour:'#ba7e59',headwear:'chunni',headwearColour:'#c23e68',chunniStyle:'phulkari',chunniBorderColour:'#e9be58',hair:'indianSideBraid',hairColour:'#221c1b',head:'heart',headSize:96,eyeStyle:'doeRound',eyeColour:'#2a1b16',browStyle:'arched',nose:'snub',mouthStyle:'heart',eyelashLength:'long',detailKajal:true,detailDimples:true,lipColour:'#9b3b52',mouth:'smile',shirt:'patialaShahiDress',shirtColour:'#b83a5b',bottom:'salwar',trouserColour:'#f3e5c7',shoeColour:'#8a4d2b',earrings:'jhumka',wristAccessory:'kangan',bodyType:'female',backgroundColour:'#fbeff3'}},
 {id:'sikh-keski-student',category:'sikh',name:'Nimar Kaur',changes:{skinColour:'#d5a07a',headwear:'keskiRaised',headwearColour:'#7a3b4e',hair:'lowBun',hairColour:'#2a2220',head:'diamond',headSize:96,eyeStyle:'catUpturned',eyeColour:'#4f3524',browStyle:'angled',nose:'slender',mouthStyle:'petite',eyelashLength:'full',glasses:'round',glassesColour:'#694b3a',lensOpacity:5,detailFreckles:true,mouth:'smile',shirt:'cardigan',shirtColour:'#5c7d99',bottom:'jeans',trouserColour:'#34465d',shoeColour:'#eae2d7',wristAccessory:'kara',handProp:'book',bodyType:'slim',backgroundColour:'#eef2f7'}},
 {id:'sikh-joora-boy',category:'sikh',name:'Fatehbir Singh',changes:{skinColour:'#cc936a',headwear:'joora',headwearColour:'#df7b2d',hair:'bald',head:'round',headSize:90,eyeStyle:'naturalChild',eyeColour:'#6e4726',browStyle:'thick',nose:'button',mouthStyle:'youth',detailFreckles:true,detailDimples:true,brows:'raised',mouth:'smile',shirt:'sportTee',shirtColour:'#2e7d6b',bottom:'shorts',trouserColour:'#2c3d4f',shoeColour:'#f6f2e9',wristAccessory:'kara',bodyType:'boy',backgroundColour:'#e8f5ef'}},
 {id:'sikh-ragi-elder',category:'sikh',name:'Bhai Sahib Ji',changes:{skinColour:'#b6825c',headwear:'keski',headwearColour:'#efe8d8',headwearPattern:'wovenBorder',hair:'bald',facialHair:'beard_sikhRinglets',beard:'sikhRinglets',moustache:'sikhSwept',beardColour:'#9a999e',moustacheColour:'#a6a5aa',head:'soft',headSize:97,eyeStyle:'naturalMature',eyeColour:'#3d2b22',browStyle:'natural',nose:'round',mouthStyle:'mature',detailSmileLines:true,mouth:'smile',shirt:'kurtaDress',shirtColour:'#e9e1cf',bottom:'salwar',trouserColour:'#efe9da',shoeColour:'#6a4536',necklace:'mala',wristAccessory:'kara',bodyType:'classic',backgroundColour:'#f4f0e7'}},
 {id:'sikh-cotton-kaur',category:'sikh',name:'Prabhjot Kaur',changes:{skinColour:'#cfa07b',headwear:'chunni',headwearColour:'#f2ead7',chunniStyle:'everyday',chunniBorderColour:'#3e756e',hair:'shoulderLayers',hairColour:'#2e2421',head:'round',headSize:96,eyeStyle:'gentleDownturned',eyeColour:'#5c422a',browStyle:'softRounded',nose:'round',mouthStyle:'soft',detailBlush:true,mouth:'smile',shirt:'punjabiCottonSuit',shirtColour:'#4b857e',bottom:'salwar',trouserColour:'#f7f1e3',shoeColour:'#7c5334',earrings:'stud',wristAccessory:'kara',handProp:'teacup',bodyType:'xlFemale',backgroundColour:'#edf5f2'}},
 {id:'sikh-toddler-girl',category:'sikh',name:'Sehaj Kaur',changes:{skinColour:'#dcb08b',headwear:'patka',headwearColour:'#d86c87',hair:'bald',head:'petite',headSize:95,eyeStyle:'naturalToddler',eyeColour:'#3b2419',browStyle:'softRounded',nose:'button',mouthStyle:'youth',detailBlush:true,mouth:'smile',shirt:'playsuit',shirtColour:'#e6a45b',bottom:'joggers',trouserColour:'#e6a45b',shoeColour:'#f3ecdc',bodyType:'toddler',backgroundColour:'#fdf3e7'}},
 {id:'sikh-gol-athlete',category:'sikh',name:'Angad Singh',changes:{skinColour:'#b88159',headwear:'keskiGol',headwearColour:'#2b4a78',hair:'bald',facialHair:'beard_short',beard:'short',moustache:'natural',beardColour:'#231d1b',moustacheColour:'#231d1b',head:'chiseled',headSize:97,eyeStyle:'wideSparkle',eyeColour:'#3b2419',browStyle:'thick',nose:'straight',mouthStyle:'wide',detailChinCleft:true,mouth:'smile',shirt:'sportTee',shirtColour:'#d97434',bottom:'shorts',trouserColour:'#283548',shoeColour:'#f5f1e6',wristAccessory:'kara',bodyType:'tall',backgroundColour:'#eef2f8'}},
 structuredClone(globalThis.UmtoMalkiat),
 {id:'sikh-lehenga-dancer',category:'sikh',name:'Mehakpreet Kaur',changes:{skinColour:'#cf9670',headwear:'chunni',headwearColour:'#9b2f4d',chunniStyle:'elegant',chunniBorderColour:'#f2cf78',hair:'indianWaves',hairColour:'#221b1a',head:'heart',headSize:96,eyeStyle:'catUpturned',eyeColour:'#3d271d',browStyle:'arched',nose:'slender',mouthStyle:'heart',eyelashLength:'long',detailKajal:true,detailDimples:true,lipColour:'#a43850',mouth:'smile',shirt:'punjabiLehenga',shirtColour:'#2c6d63',bottom:'salwar',trouserColour:'#265b53',shoeColour:'#8e5a31',earrings:'jhumka',wristAccessory:'kangan',necklace:'choker',bodyType:'female',backgroundColour:'#f8eef1'}},
 {id:'sikh-sharara-sister',category:'sikh',name:'Harsimrat Kaur',changes:{skinColour:'#d8a57e',headwear:'womensKeski',headwearColour:'#624d7c',hair:'lowBun',hairColour:'#2a221f',head:'oval',headSize:96,eyeStyle:'monolidAlmond',eyeColour:'#452e22',browStyle:'angled',nose:'petite',mouthStyle:'bow',eyelashLength:'long',detailMole:true,mouth:'smile',shirt:'punjabiSharara',shirtColour:'#d28f52',bottom:'palazzo',trouserColour:'#f1dfc2',shoeColour:'#7b4e2f',earrings:'drop',wristAccessory:'karaGold',necklace:'pendant',bodyType:'slim',backgroundColour:'#f4eff8'}},
 {id:'sikh-blazer-architect',category:'sikh',name:'Sartaj Singh',changes:{skinColour:'#c28b63',headwear:'wattanPagri',headwearColour:'#3f566c',fiftyEnabled:true,fiftyColour:'#ebe4d6',hair:'bald',facialHair:'beard_sikhTapered',beard:'sikhTapered',moustache:'sikhCurled',beardColour:'#27211f',moustacheColour:'#27211f',head:'slender',headSize:97,eyeStyle:'narrowCalm',eyeColour:'#3d2b22',browStyle:'straight',nose:'aquiline',mouthStyle:'classic',glasses:'browline',glassesColour:'#2f2a29',lensOpacity:6,mouth:'smile',shirt:'blazer',shirtColour:'#334454',bottom:'chinos',trouserColour:'#c5b69a',shoeColour:'#593e2e',wristAccessory:'watch',bodyType:'tall',backgroundColour:'#eef2f5'}},
 {id:'sikh-grandma-weaver',category:'sikh',name:'Bebe Surjit Kaur',changes:{skinColour:'#bd8965',headwear:'chunni',headwearColour:'#b87c6a',chunniStyle:'everyday',chunniBorderColour:'#e8d6a8',hair:'sweptLowBun',hairColour:'#a4a3a7',head:'soft',headSize:96,eyeStyle:'gentleDownturned',eyeColour:'#4a3528',browStyle:'thin',nose:'round',mouthStyle:'mature',glasses:'oval',glassesColour:'#69594b',lensOpacity:6,detailSmileLines:true,mouth:'smile',shirt:'phulkariKameez',shirtColour:'#7c3f49',bottom:'salwar',trouserColour:'#f2e7d2',shoeColour:'#6a4536',wristAccessory:'kara',bodyType:'rounded',backgroundColour:'#f6efe9'}},
 {id:'sikh-denim-musician',category:'sikh',name:'Ranjit Singh',changes:{skinColour:'#c98f66',headwear:'dastaar',headwearColour:'#b5553e',fiftyEnabled:true,fiftyColour:'#f3ebd9',hair:'bald',facialHair:'flowingCurled',beard:'flowing',moustache:'punjabi',beardColour:'#261f1d',moustacheColour:'#261f1d',head:'diamond',headSize:97,eyeStyle:'heavyRelaxed',eyeColour:'#635535',browStyle:'natural',nose:'straight',mouthStyle:'soft',detailCheekContour:true,mouth:'smile',shirt:'denimJacket',shirtColour:'#3b587b',bottom:'jeans',trouserColour:'#2c3d52',shoeColour:'#6e4930',wristAccessory:'kara',handProp:'microphone',bodyType:'classic',backgroundColour:'#f5ede9'}},
 {id:'sikh-bridal-bagh',category:'sikh',name:'Kirandeep Kaur',changes:{skinColour:'#c48860',headwear:'chunni',headwearColour:'#b22f3c',chunniStyle:'phulkari',chunniBorderColour:'#f4cf6a',hair:'indianJasmine',hairColour:'#201a19',head:'oval',headSize:96,eyeStyle:'doeRound',eyeColour:'#2b1d17',browStyle:'arched',nose:'slender',mouthStyle:'full',eyelashLength:'long',detailKajal:true,lipColour:'#9d2e3d',mouth:'smile',shirt:'phulkariBridalSuit',shirtColour:'#9b2835',bottom:'salwar',trouserColour:'#f2dcb4',shoeColour:'#8d5a2b',earrings:'jhumka',wristAccessory:'kangan',necklace:'choker',bodyType:'female',backgroundColour:'#fdedee'}},
 {id:'sikh-teen-archer',category:'sikh',name:'Abhayjot Singh',changes:{skinColour:'#cc946a',headwear:'keskiCross',headwearColour:'#3b6d5a',hair:'bald',head:'balanced',headSize:91,eyeStyle:'naturalYouth',eyeColour:'#4f3524',browStyle:'thick',nose:'snub',mouthStyle:'youth',detailFreckles:true,mouth:'smile',shirt:'bomber',shirtColour:'#495c78',bottom:'joggers',trouserColour:'#2d3540',shoeColour:'#f2ede2',wristAccessory:'kara',bodyType:'child',backgroundColour:'#eaf3ef'}},
 {id:'sikh-girl-scholar',category:'sikh',name:'Anhad Kaur',changes:{skinColour:'#d6a079',headwear:'patka',headwearColour:'#7a5792',hair:'bald',head:'petite',headSize:91,eyeStyle:'wideSparkle',eyeColour:'#3d271d',browStyle:'softRounded',nose:'button',mouthStyle:'youth',glasses:'round',glassesColour:'#493b37',lensOpacity:5,detailBlush:true,mouth:'smile',shirt:'patialaSuit',shirtColour:'#d18d4b',bottom:'salwar',trouserColour:'#f4e8d1',shoeColour:'#6a4536',wristAccessory:'kara',handProp:'book',bodyType:'girl',backgroundColour:'#f3eff8'}},
 {id:'sikh-professor-singh',category:'sikh',name:'Prof. Harbans Singh',changes:{skinColour:'#b8845d',headwear:'morniPagri',headwearColour:'#624438',fiftyEnabled:true,fiftyColour:'#efe8da',hair:'bald',facialHair:'tiedNatural',beard:'tied',moustache:'sikhFull',beardColour:'#a6a6ac',moustacheColour:'#b4b4ba',head:'pear',headSize:97,eyeStyle:'naturalMature',eyeColour:'#3d2b22',browStyle:'bushy',nose:'aquiline',mouthStyle:'mature',glasses:'round',glassesColour:'#4a3f38',lensOpacity:6,detailSmileLines:true,mouth:'smile',shirt:'formalVest',shirtColour:'#4c5e54',bottom:'chinos',trouserColour:'#d8ccb6',shoeColour:'#5a4036',wristAccessory:'kara',handProp:'book',bodyType:'classic',backgroundColour:'#f2efe9'}},
 {id:'sikh-journalist-kaur',category:'sikh',name:'Tavleen Kaur',changes:{skinColour:'#cfa07b',hair:'indianPonytail',hairColour:'#251f1e',head:'chiseled',headSize:96,eyeStyle:'heavyRelaxed',eyeColour:'#3b2419',browStyle:'angled',nose:'slender',mouthStyle:'classic',eyelashLength:'full',detailCheekContour:true,mouth:'smile',shirt:'rolledShirt',shirtColour:'#4d728a',bottom:'wide',trouserColour:'#2d3642',shoeColour:'#5a4036',earrings:'hoop',wristAccessory:'kara',handProp:'microphone',bodyType:'female',backgroundColour:'#eaf1f6'}},
 {id:'world-28',name:'Ines',country:'Portugal',category:'adults',changes:{hair:'wavyLob',shirt:'blouse',shirtColour:'#a15f85',skinColour:'#d5a180',head:'diamond',eyeStyle:'catUpturned',eyeColour:'#4a3022',browStyle:'arched',nose:'slender',mouthStyle:'heart',eyelashLength:'long',detailCheekContour:true,lipColour:'#b55f6b',hairColour:'#3c2924',mouth:'smile',backgroundColour:'#f5eaf0'}},
 {id:'world-29',name:'Tomas',country:'Czechia',category:'adults',changes:{hair:'sidePart',shirt:'turtleneck',shirtColour:'#6b876c',skinColour:'#efc6a5',head:'chiseled',eyeStyle:'hoodedSleek',eyeColour:'#5c6873',browStyle:'straight',nose:'straight',mouthStyle:'classic',detailChinCleft:true,hairColour:'#9f763e',mouth:'smile',backgroundColour:'#eaf1ec'}},
 {id:'world-30',name:'Aiko',country:'Japan',category:'kids',changes:{hair:'bobBangs',shirt:'dress',shirtColour:'#b97495',skinColour:'#e8b996',head:'round',eyeStyle:'naturalChild',eyeColour:'#2a1b16',browStyle:'softRounded',nose:'petite',detailBlush:true,hairColour:'#211d21',mouth:'smile',backgroundColour:'#f3eee5'}},
 {id:'world-31',name:'Kofi',country:'Ghana',category:'kids',changes:{hair:'tightCurls',shirt:'tee',shirtColour:'#dbb449',skinColour:'#6e4937',head:'round',eyeStyle:'naturalChild',eyeColour:'#2a1b16',browStyle:'thick',nose:'broad',detailDimples:true,hairColour:'#201c1c',mouth:'smile',backgroundColour:'#eaf0f7'}},
 {id:'elder-ingrid',name:'Ingrid',category:'elders',changes:{hair:'shortTucked',hairColour:'#b0aa9e',shirt:'cardigan',shirtColour:'#7a84b2',skinColour:'#f0c9ad',head:'oval',eyeStyle:'gentleDownturned',eyeColour:'#456f8e',browStyle:'thin',nose:'slender',detailSmileLines:true,glasses:'oval',glassesColour:'#5c514b',lensOpacity:6,mouth:'smile',backgroundColour:'#eef2e8'}},
 {id:'elder-ram',name:'Ram',category:'elders',changes:{hair:'receding',hairColour:'#8a8b8e',shirt:'kurtaDress',shirtColour:'#c9c0a8',skinColour:'#b7815f',head:'slender',eyeStyle:'naturalMature',browStyle:'thick',nose:'aquiline',detailSmileLines:true,facialHair:'moustache_short',beard:'none',moustache:'short',moustacheColour:'#8a8b8e',mouth:'smile',backgroundColour:'#f2efe6'}},
 {id:'adult-zainab',name:'Zainab',category:'adults',changes:{headwear:'wrappedHijab',headwearColour:'#397c78',shirt:'abaya',shirtColour:'#394454',skinColour:'#af775a',head:'diamond',eyeStyle:'naturalGraceful',eyeColour:'#302119',browStyle:'arched',nose:'aquiline',mouthStyle:'bow',eyelashLength:'full',detailCheekContour:true,mouth:'smile',backgroundColour:'#e8f1f1'}},
 {id:'adult-chen',name:'Chen',category:'adults',changes:{hair:'sidePart',hairColour:'#252b32',shirt:'bandCollar',shirtColour:'#455363',skinColour:'#edc49b',head:'balanced',eyeStyle:'monolidAlmond',browStyle:'straight',nose:'slender',mouthStyle:'classic',mouth:'smile',backgroundColour:'#eaf2f5'}},
 {id:'kid-tara',name:'Tara',category:'kids',changes:{hair:'indianTwinBraids',hairColour:'#26201d',shirt:'dress',shirtColour:'#6f86ba',skinColour:'#c98c61',head:'petite',eyeStyle:'doeRound',browStyle:'softRounded',nose:'button',detailBlush:true,mouth:'smile',backgroundColour:'#fff2d5'}},
 {id:'kid-felix',name:'Felix',category:'kids',changes:{hair:'windswept',hairColour:'#b17746',shirt:'stripedTee',shirtColour:'#61a5ad',skinColour:'#f0c39e',head:'bold',eyeStyle:'warmAlmond',eyeColour:'#5a6e42',browStyle:'bushy',nose:'snub',detailFreckles:true,mouth:'smile',backgroundColour:'#e7f6e9'}}
]);
// Keep the characters selectable by the same IDs in Studio and Timeline.
const kaurCast=[
 ['sehaj-seva','Gurleen Kaur','sikh-cotton-kaur','shoulder','round','#f6f0df','#203961','#be9551','punjabiCottonSuit','#345878'],
 ['kirtan-student','Harnoor Kaur','sikh-girl-scholar','pleated','cross','#eda64a','#213963','#fff0c5','patialaSuit','#235777'],
 ['family-elder','Bibi Amro Kaur','sikh-dadi','openEnds','round','#bad8ce','#f7f1df','#42756a','punjabiCottonSuit','#36655b'],
 ['wedding-guest','Jaskeerat Kaur','sikh-young-woman','veil','raised','#922849','#f4dec0','#f4c468','kalidarAnarkali','#7d2947'],
 ['library-reader','Kirandeep Kaur','sikh-keski-student','openEnds','none','#9272ac','#243555','#f0d5b3','wovenKameez','#543669'],
 ['langar-seva','Jeevan Kaur','sikh-teen-girl','tucked','raised','#f7edd6','#264b75','#d29439','kurtaDress','#49657e']
];
for(const [id,name,source,chunniStyle,chunniKeski,headwearColour,chunniKeskiColour,chunniBorderColour,shirt,shirtColour] of kaurCast){
 const base=premadeCharacters.find(p=>p.id===source);
 premadeCharacters.push({id:'sikh-'+id,name,category:'sikh',changes:{...base.changes,
  headwear:'chunni',chunniStyle,chunniKeski,headwearColour,chunniKeskiColour,chunniBorderColour,
  shirt,shirtColour,bottom:'salwar',trouserColour:'#f2ead7',handProp:'none',wristAccessory:'kara',earrings:'none'}});
}
// Keep existing preset IDs and age categories stable for Little Panth. The
// dedicated Sikh gallery includes the Sikh collection and earlier story presets.
// Curated portrait styles: retain distinct character proportions, avoid the
// old dot-like pupils and oversized/flat eyelid shapes in this collection.
const portraitShapes={
 'sikh-sehaj-seva':{head:'button',asymmetry:22,foreheadHeight:28,eyeSpacing:-22},
 'sikh-kirtan-student':{head:'kite',chinLength:-42},
 'sikh-family-elder':{head:'pear',jawWidth:38,cheekFullness:40,chinLength:-24},
 'sikh-wedding-guest':{head:'diamond',cheekbones:34,noseBridge:42,eyeSpacing:36,chinLength:40},
 'sikh-library-reader':{head:'oval',jawWidth:-28,eyeSpacing:-42},
 'sikh-langar-seva':{head:'round',cheekFullness:38,eyeSpacing:31},
 'sikh-grandfather':{head:'lantern',noseBridge:52,asymmetry:-33,foreheadHeight:24},
 'sikh-young-man':{head:'triangle',cheekbones:30,asymmetry:28,noseBridge:-30}
};
const sikhPortraitEyeStyles={
  "kid-meher": "naturalYouth",
  "elder-baldev": "naturalMature",
  "adult-gurmeet": "naturalStrong",
  "elder-kaur": "naturalMature",
  "kid-sidak": "naturalChild",
  "elder-bibi-ji": "naturalMature",
  "sikh-nihang": "naturalStrong",
  "sikh-grandfather": "naturalMature",
  "sikh-young-man": "warmAlmond",
  "sikh-young-woman": "catUpturned",
  "sikh-boy": "naturalChild",
  "sikh-girl": "doeRound",
  "sikh-bride": "wideSparkle",
  "sikh-groom": "hoodedSleek",
  "sikh-farmer": "heavyRelaxed",
  "sikh-granthi": "naturalMature",
  "sikh-uncle": "gentleDownturned",
  "sikh-teen-boy": "naturalYouth",
  "sikh-teen-girl": "naturalGraceful",
  "sikh-toddler": "naturalToddler"
};
for(const preset of premadeCharacters){
 const c=preset.changes;
 Object.assign(c,portraitShapes[preset.id]);
 c.eyeStyle=normalizeEyeStyle(sikhPortraitEyeStyles[preset.id]||c.eyeStyle,preset.category,c.bodyType);
 c.browStyle=normalizeBrowStyle(c.browStyle,preset.category,c.bodyType);
 // Assign age-appropriate natural profiles wherever no explicit mouth was chosen.
 c.mouthStyle=normalizeMouthStyle(c.mouthStyle||(c.beard&&c.beard!=='none'?'classic':undefined),preset.category,c.bodyType);
}
const sikhStoryPresets=new Set(['adult-harpreet','adult-gurmeet','kid-sidak','kid-meher','elder-baldev','elder-bibi','elder-bibi-ji','elder-kaur']);
const isSikhGalleryPreset=p=>p.category==='sikh'||sikhStoryPresets.has(p.id);
// Retire duplicate gallery looks without breaking existing scene/story preset IDs.
const retiredGalleryPresets=new Set(['elder-bibi','sikh-grandmother','sikh-dadi']);
// Archived looks are addressable by old story IDs only, not new character pickers.
const archivedCharacterPresets=premadeCharacters.filter(p=>retiredGalleryPresets.has(p.id));
for(let i=premadeCharacters.length-1;i>=0;i--)if(retiredGalleryPresets.has(premadeCharacters[i].id))premadeCharacters.splice(i,1);
const characterBasePresets=Object.entries(CHARACTER_BASES).map(([bodyType,{label,example}])=>{
 const preset=premadeCharacters.find(p=>p.id===example);
 const changes={...preset.changes,bodyType};
 if(bodyType==='tallStout')Object.assign(changes,{head:'balanced',headSize:100});
 if(bodyType==='tallStoutFemale')Object.assign(changes,{head:'oval',headSize:99,shirt:'cardigan',shirtColour:'#86619a'});
 if(bodyType==='baby')Object.assign(changes,{
  head:'soft',headSize:94,eyeStyle:'naturalToddler',shirt:'playsuit',bottom:'joggers',
  shirtColour:'#79b9aa',trouserColour:'#79b9aa',shoeColour:'#f3ecdc',backgroundColour:'#eaf4ef'
 });
 return {id:'base-'+bodyType,name:label,category:preset.category,changes,base:true};
});
const libraryCategories={bases:'Character bases',all:'All',world:'World',mine:'My Characters',kids:'Kids',adults:'Adults',elders:'Elders',custom:'Custom'};
const libraryStorageKey='anitoons-library-v1';
let libraryCategory='bases',libraryMode='characters',selectedCharacterId='';
function readCharacterLibrary(){
 try{const val=JSON.parse(localStorage.getItem(libraryStorageKey)||'[]');return Array.isArray(val)?val.filter(p=>p&&p.id&&p.changes).slice(0,40).map(p=>({...p,changes:{...p.changes,eyeStyle:normalizeEyeStyle(p.changes.eyeStyle,p.category,p.changes.bodyType),browStyle:normalizeBrowStyle(p.changes.browStyle,p.category,p.changes.bodyType),mouthStyle:normalizeMouthStyle(p.changes.mouthStyle,p.category,p.changes.bodyType)}})):[]}catch{return []}
}
function writeCharacterLibrary(list){
 try{localStorage.setItem(libraryStorageKey,JSON.stringify(list.slice(0,40)));return true}catch{return false}
}
function applyPremade(preset){
 Object.assign(state,JSON.parse(JSON.stringify(freshCharacterDefaults)));
 for(const [k,v] of Object.entries(preset.changes)){
  if(Object.hasOwn(freshCharacterDefaults,k)&&typeof v===typeof freshCharacterDefaults[k])state[k]=v;
 }
 state.eyeStyle=normalizeEyeStyle(state.eyeStyle,preset.category,state.bodyType);
 state.browStyle=normalizeBrowStyle(state.browStyle,preset.category,state.bodyType);
 state.mouthStyle=normalizeMouthStyle(state.mouthStyle,preset.category,state.bodyType);
 if(!preset.saved)state.framing='full';
}
function switchStudioMode(mode){
 stopDemo();
 libraryMode=['customize','animations','sikh'].includes(mode)?mode:'characters';
 const galleryMode=libraryMode==='characters'||libraryMode==='sikh';
 const animationPanel=document.getElementById('animationPanel');
 if(animationPanel)animationPanel.hidden=libraryMode!=='animations';
 const nextButton=document.getElementById('nextAnimations');if(nextButton)nextButton.hidden=libraryMode==='animations';
 const animationsTab=document.getElementById('animationsMode');if(animationsTab)animationsTab.setAttribute('aria-selected',String(libraryMode==='animations'));
 document.querySelector('.app').classList.toggle('animating-screen',libraryMode==='animations');if(libraryMode!=='animations')delete svg.dataset.animationFrame;
 if(libraryMode==='animations')document.getElementById('saveStatus').textContent='Your character · choose an animation to preview';
 if(libraryMode==='animations'){applyAnimationFraming();render();drawAnimationPosters();}else if(typeof animationPosterRevision!=='undefined'){++animationPosterRevision;}
 document.getElementById('characterLibrary').hidden=!galleryMode;
 document.getElementById('editorPanel').hidden=libraryMode!=='customize';
 if(typeof featureControls!=='undefined')featureControls.hidden=libraryMode!=='customize'||!adjustableFeatures.includes(feature);
 document.getElementById('charactersMode').setAttribute('aria-selected',String(libraryMode==='characters'));
 document.getElementById('customizeMode').setAttribute('aria-selected',String(libraryMode==='customize'));
 document.getElementById('sikhCharactersMode').setAttribute('aria-selected',String(libraryMode==='sikh'));
 if(galleryMode){try{drawLibrary()}catch(error){console.error('Anitoons character library failed to render:',error);document.getElementById('presetGrid').textContent='Character previews could not load. Choose Customize to continue editing.';}}
}
document.getElementById('charactersMode').onclick=()=>switchStudioMode('characters');
document.getElementById('sikhCharactersMode').onclick=()=>switchStudioMode('sikh');
document.getElementById('customizeMode').onclick=()=>switchStudioMode('customize');
function chooseLibraryCharacter(preset){
 checkpoint();stopDemo();const previousStyle=normalizeVisualStyle(state.visualStyle);applyPremade(preset);if(!preset.saved)state.visualStyle=previousStyle;selectedCharacterId=preset.id;
 document.getElementById('width').value=state.width;document.getElementById('position').value=state.position;
 applyColours();updateApp();
 document.querySelectorAll('.preset-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.characterId===preset.id)));
 document.getElementById('saveStatus').textContent='Selected '+preset.name+' · click Next: Animations when ready';
}
function libraryThumbnail(preset,i){
 const snapshot=JSON.parse(JSON.stringify(state)),previousView=cameraView;
 try{
  applyPremade(preset);if(!preset.saved)state.visualStyle=normalizeVisualStyle(snapshot.visualStyle);state.framing=preset.base?'full':'head';cameraView='front';applyColours(true);
  const clone=svg.cloneNode(true);clone.removeAttribute('id');
  clone.setAttribute('viewBox',preset.base?'-150 -200 1554 2570':'130 15 994 1240');clone.setAttribute('role','img');
  clone.setAttribute('aria-label',preset.name+' portrait');
  const ids=new Map();
  for(const el of clone.querySelectorAll('[id]')){const id=el.id;ids.set(id,'preset-'+i+'-'+id);el.id=ids.get(id);}
  for(const el of [clone,...clone.querySelectorAll('*')])for(const attr of [...el.attributes]){
   let val=attr.value;
   for(const [key,value] of ids){val=val.replaceAll('url(#'+key+')','url(#'+value+')');if(val==='#'+key)val='#'+value;}
   if(val!==attr.value)el.setAttribute(attr.name,val);
  }
  return clone;
 }finally{
  for(const k of Object.keys(state))delete state[k];
  Object.assign(state,snapshot);cameraView=previousView;applyColours(true);
 }
}
let galleryObserver=null;
let galleryRevision=0;
function drawLibrary(){
 ++galleryRevision;
 if(galleryObserver){galleryObserver.disconnect();galleryObserver=null;}
 const tabs=document.getElementById('libraryTabs'),grid=document.getElementById('presetGrid');
 if(!tabs.childElementCount)for(const [id,label] of Object.entries(libraryCategories)){
  const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.dataset.category=id;btn.setAttribute('role','tab');
  btn.onclick=()=>{libraryCategory=id;drawLibrary()};tabs.append(btn);
 }
 tabs.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-selected',String(btn.dataset.category===libraryCategory)));
 const mine=readCharacterLibrary();
 const current={id:'current',name:'Current character',category:'custom',saved:true,changes:JSON.parse(JSON.stringify(state))};
 const sikh=libraryMode==='sikh',galleryPresets=premadeCharacters,general=galleryPresets.filter(p=>!isSikhGalleryPreset(p));
 tabs.hidden=sikh;
 document.getElementById('characterGalleryTitle').textContent=sikh?'Sikh Characters':'Characters';
 document.getElementById('characterGalleryDescription').textContent=sikh?'Explore the dedicated Sikh character collection, including Little Panth favourites. Choose a character to customize and animate.':'Choose a starting character, then customize every detail.';
 const newCast=new Set(kaurCast.map(([id])=>'sikh-'+id));
 const items=sikh?galleryPresets.filter(isSikhGalleryPreset).sort((a,b)=>Number(newCast.has(b.id))-Number(newCast.has(a.id))):
  libraryCategory==='bases'?characterBasePresets:
  libraryCategory==='all'?[...general,...mine]:
  libraryCategory==='world'?general.filter(p=>p.country):libraryCategory==='mine'?mine:libraryCategory==='custom'?[current]:
  general.filter(p=>p.category===libraryCategory);
 const fragment=document.createDocumentFragment();
 const queuedThumbnails=[];
 for(const [i,preset] of items.entries()){
  const wrap=document.createElement('div');wrap.className='preset-wrap';
  const card=document.createElement('button');card.type='button';card.className='preset-card';card.title='Use '+preset.name;
  card.dataset.characterId=preset.id;card.setAttribute('aria-pressed',String(selectedCharacterId===preset.id));
  const art=document.createElement('div');art.className=preset.base?'preset-art base-art':'preset-art';
  // Placeholder first; generate only visible actual SVG portraits to keep the
  // larger character library responsive on phones and low-power devices.
  art.setAttribute('aria-label',preset.name+' portrait');
  queuedThumbnails.push({art,preset,index:i});
  const label=document.createElement('span');label.className='preset-name';label.textContent=preset.name;
  card.append(art,label);if(preset.country){const country=document.createElement('small');country.className='preset-country';country.textContent=preset.country;card.append(country);card.title=preset.name+' · '+preset.country;}card.onclick=()=>chooseLibraryCharacter(preset);wrap.append(card);
  if(preset.saved&&preset.id!=='current'){
   const del=document.createElement('button');del.className='preset-delete';del.textContent='×';del.type='button';del.title='Delete saved character';del.setAttribute('aria-label','Delete '+preset.name);
   del.onclick=()=>{if(writeCharacterLibrary(readCharacterLibrary().filter(item=>item.id!==preset.id)))drawLibrary();};
   wrap.append(del);
  }
  fragment.append(wrap);
 }
 if(!items.length){const msg=document.createElement('p');msg.className='preset-empty';msg.textContent='No saved characters yet. Customize a premade character, then click Save character.';fragment.append(msg);}
 grid.replaceChildren(fragment);
 const revision=galleryRevision;
 const paint=(item)=>{
  if(revision!==galleryRevision||!grid.contains(item.art))return;
  try{item.art.replaceChildren(libraryThumbnail(item.preset,item.index))}
  catch(error){console.error('Character thumbnail failed:',item.preset.id,error);item.art.textContent='Preview unavailable';}
 };
 if(typeof IntersectionObserver==='function'){
  const pending=new Map(queuedThumbnails.map(item=>[item.art,item]));
  galleryObserver=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    const item=pending.get(entry.target);
    if(!item)continue;
    pending.delete(entry.target);
    galleryObserver?.unobserve(entry.target);
    paint(item);
   }
  },{root:grid,rootMargin:'100px 0px'});
  for(const item of queuedThumbnails)galleryObserver.observe(item.art);
 }else{
  // Fallback: three portraits per frame rather than blocking startup.
  let cursor=0;
  const next=()=>{
   if(revision!==galleryRevision)return;
   for(let count=0;count<3&&cursor<queuedThumbnails.length;count++)paint(queuedThumbnails[cursor++]);
   if(cursor<queuedThumbnails.length)requestAnimationFrame(next);
  };
  requestAnimationFrame(next);
 }
 document.getElementById('libraryCount').textContent=items.length+' character'+(items.length===1?'':'s');
}
function saveCurrentCharacter(){
 const items=readCharacterLibrary(),now=new Date(),id='saved-'+now.getTime()+'-'+Math.random().toString(36).slice(2,6);
 const label='My character · '+now.toLocaleDateString();
 const saved=writeCharacterLibrary([{id,name:label,category:'mine',saved:true,changes:JSON.parse(JSON.stringify(state))},...items]);
 document.getElementById('saveStatus').textContent=saved?'Saved to My Characters on this device':'Unable to save locally · use Save rig JSON';
 return saved;
}
document.getElementById('saveToMyCharacters').onclick=()=>{if(saveCurrentCharacter()){libraryCategory='mine';switchStudioMode('characters');}};

document.getElementById('saveCharacter').onclick=()=>{try{localStorage.setItem('anitoons-character-v21',JSON.stringify(state));saveCurrentCharacter()}catch{document.getElementById('saveStatus').textContent='Device storage unavailable — use Save rig JSON below'}};
try{const saved=JSON.parse(localStorage.getItem('anitoons-character-v21'));if(saved&&typeof saved==='object'){saved.eyeStyle=normalizeEyeStyle(saved.eyeStyle,'',saved.bodyType);saved.browStyle=normalizeBrowStyle(saved.browStyle,'',saved.bodyType);saved.mouthStyle=normalizeMouthStyle(saved.mouthStyle,'',saved.bodyType);if(['pointed','hook','angular'].includes(saved.nose))saved.nose='soft';if(['braid','doubleBraid'].includes(saved.beard)){saved.beard='flowing';saved.facialHair='beard_flowing'}for(const k of Object.keys(state))if(typeof saved[k]===typeof state[k]){if(typeof state[k]==='boolean'){state[k]=saved[k]}else if(k==='gestureSide'){if(saved[k]===-1||saved[k]===1)state[k]=saved[k]}else if([...Object.keys(faceControls),'gazeX','gazeY','headSize','chunniWind'].includes(k)){if(Number.isFinite(saved[k]))state[k]=k==='headSize'?Math.max(75,Math.min(103,saved[k])):Math.max(-100,Math.min(100,saved[k]))}else if(k==='lensOpacity'){if(Number.isFinite(saved[k]))state[k]=Math.max(0,Math.min(100,saved[k]))}else if(k==='width'||k==='position'||/^(mouth|eyes|brows|nose|ears|glasses)[XYWH]$/.test(k)){if(Number.isFinite(saved[k]))state[k]=/^(mouth|eyes|brows|nose|ears|glasses)[XY]$/.test(k)?Math.max(-70,Math.min(70,saved[k])):/^(mouth|eyes|brows|nose|ears|glasses)[WH]$/.test(k)?Math.max(65,Math.min(140,saved[k])):saved[k]}else if(k==='facialHair'&&saved[k]==='custom')state[k]='custom';else if(k==='visualStyle'?Object.hasOwn(CHARACTER_VISUAL_STYLES,saved[k]):k==='fabricDrape'?Object.hasOwn(fabricMaterials,saved[k]):k==='chunniStyle'?chunniStyles[saved[k]]:k==='chunniKeski'?Object.hasOwn(chunniKeskiStyles,saved[k]):k==='mouthStyle'?mouthStyles[saved[k]]:k==='eyeStyle'?eyeStyles[saved[k]]:k==='browStyle'?browStyles[saved[k]]:k==='bodyType'?Object.hasOwn(CHARACTER_BASES,saved[k])||Object.hasOwn(BODY_PROFILES,saved[k]):catalogs[k]?.[saved[k]])state[k]=saved[k]}for(const k of ['trouserColour','shoeColour','skinColour','shirtColour','hairColour','backgroundColour','headwearColour','chunniBorderColour','chunniKeskiColour','beardColour','moustacheColour','facialHairColour','greyFacialHairColour','thathaColour','fiftyColour','accessoryColour','glassesColour','lensColour','eyeColour','lipColour'])if(/^#[0-9a-f]{6}$/i.test(saved[k])||(k==='lipColour'&&saved[k]===''))state[k]=saved[k]}}catch{}
const requestedStyle=new URLSearchParams(location.search).get('style');
if(Object.hasOwn(CHARACTER_VISUAL_STYLES,requestedStyle))state.visualStyle=requestedStyle;
// Migrate existing separately selected facial hair without discarding the saved look.
if(state.facialHair==='none'&&(state.beard!=='none'||state.moustache!=='none')){const match=Object.entries(facialHairLooks).find(([,v])=>v.beard===state.beard&&v.moustache===state.moustache);if(match)state.facialHair=match[0];else{facialHairLooks.savedCustom={label:'Saved custom look',beard:state.beard,moustache:state.moustache};catalogs.facialHair.savedCustom='Saved custom look';state.facialHair='savedCustom'}state.facialHairColour=state.beard!=='none'?state.beardColour:state.moustacheColour}
document.getElementById('width').value=state.width;document.getElementById('position').value=state.position;
for(const id of ['width','position'])document.getElementById(id).addEventListener('pointerdown',checkpoint);
applyColours();updateApp();
try{const previousCamera=localStorage.getItem('anitoons-camera-view');if(Object.hasOwn(cameraDirections,previousCamera))selectCameraView(previousCamera)}catch{}
switchStudioMode(new URLSearchParams(location.search).get('gallery')==='sikh'?'sikh':'characters');

// Transfer only the shared palette. The rest of the 2D rig stays in this editor.
const bridgeParams=new URLSearchParams(location.search);
const bridgePreset=characterId=>characterId===UmtoMalkiat.id?UmtoMalkiat:
 characterId==='sikh-young-woman'?premadeCharacters.find(c=>c.id===characterId):null;
const bridgeKeys=id=>id===UmtoMalkiat.id?UmtoPaletteKeys:UmtoPaletteKeys.map(k=>k==='beardColour'?'hairColour':k);
const incoming=bridgePreset(bridgeParams.get('character'));
if(incoming){
 const changes={...incoming.changes};
 for(const key of bridgeKeys(incoming.id)){
  const hex=bridgeParams.get(key);
  if(/^[0-9a-f]{6}$/i.test(hex))changes[key]='#'+hex;
 }
 if(incoming===UmtoMalkiat)changes.moustacheColour=changes.beardColour;
 chooseLibraryCharacter({...incoming,changes});
}
document.getElementById('open3d').addEventListener('click',event=>{
 const url=new URL('studio-3d/',location.href);
 if(bridgePreset(selectedCharacterId)){
  url.searchParams.set('character',selectedCharacterId);
  for(const key of bridgeKeys(selectedCharacterId))url.searchParams.set(key,state[key].slice(1));
 }
 event.currentTarget.href=url.href;
});

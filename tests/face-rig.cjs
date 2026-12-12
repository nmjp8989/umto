// Run with Playwright Chromium or CHROMIUM_PATH pointing to a local browser.
const {chromium}=require('playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  const count=await page.evaluate(()=>{
   for(const key of ['golDastaar','fanDastaar']){
    if(!catalogs.headwear[key]||!profileHeadwearLayer('headwearFront',key)?.includes(key))throw Error(key);
   }
   const check=svg=>{if(!svg||/NaN|Infinity|undefined/.test(svg))throw Error('Invalid geometry '+svg.slice(0,120))};
   for(const head of Object.keys(headPresets)){
    state.head=head;
    if(profileFaceContour(head,'soft',true)!==profileFaceContour(head,'soft',false))throw Error('Clothing changed jaw');
    const contours=new Set();
    for(const amount of [-100,0,100]){
     for(const key of Object.keys(faceControls))state[key]=amount;
     for(const path of [headFaceContour(),profileFaceContour()]){
      check(path);
      contours.add(path);
     }
    }
    if(contours.size!==6)throw Error('Unresponsive contours '+head);
   }
   for(const visualStyle of Object.keys(CHARACTER_VISUAL_STYLES)){
    state.visualStyle=visualStyle;
    for(const cue of ['smile','laugh','sad'])for(const t of [0,.25,.5,.75,1])check(profileMouthSvg(cue,'smile',t));
   }
   state.head='balanced';
   for(const view of ['front','right','left']){
    state.eyeSpacing=0;
    const normal=projectCameraMarkup('eyeGroup','<path/>',view);
    state.eyeSpacing=55;
    if(normal===projectCameraMarkup('eyeGroup','<path/>',view))throw Error('Eye spacing '+view);
   }
   const settings=document.getElementById('headSettings');
   for(const key of Object.keys(faceControls)){
    const input=settings.querySelector('#'+key);
    input.value='37';input.dispatchEvent(new Event('input'));
    if(state[key]!==37)throw Error(key);
   }
   settings.querySelector('button').click();
   if(Object.keys(faceControls).some(k=>state[k]!==0))throw Error('Reset proportions');
   for(const [key,value] of [['beard','sikhRiver'],['moustache','arc']]){
    const select=document.getElementById(key+'Choice');
    select.value=value;select.dispatchEvent(new Event('change'));
   }
   if(state.beard!=='sikhRiver'||state.moustache!=='arc')throw Error('Custom pairing');
   for(const head of Object.keys(headPresets)){
    state.head=head;
    for(const beard of Object.keys(beardNames)){
     if(beard==='none')continue;
     state.beard=beard;
     check(fitBeardLength(beardSvg(beard),false));
     check(fitBeardLength(profileBeardSvg(beard),true));
    }
   }
   for(const key of Object.keys(moustacheNames)){
    if(key==='none')continue;
    check(moustacheSvg(key));
    check(profileMoustacheSvg(key));
   }
   for(const style of Object.keys(mouthProfiles)){
    state.mouthStyle=style;
    for(const mouth of Object.keys(mouthCues)){
     check(profileMouthSvg(mouth,'closed',.75));
     check(mouthSvg(mouth,style,'closed',.75));
    }
   }
   for(const view of ['front','left','right','profileLeft','profileRight']){
    for(const [i,beard] of ['bushyReference','sikhRiver','sikhFan','short','none','softBox','spade'].entries()){
     const actor=newSceneActor('sikh-parna-builder',i);
     actor.view=view;
     Object.assign(actor.appearance,{beard,head:['broad','kite','petite','bold','balanced','slender','triangle'][i]});
     const node=createSceneActor(actor,i);
     document.body.append(node.svg);
     sceneWithState(actor,()=>{
      const shape=()=>node.layers.face.querySelector('path[fill="url(#'+node.prefix+'skinFill)"]');
      const read=mouth=>{
       paintCharacterFrame(node,{...reactionPose('neutral',0),mouth,mouthFrom:mouth,mouthMix:1});
       const d=shape().getAttribute('d');
       if(view.startsWith('profile')&&node.svg.querySelector('[id$="anitoonsProfileFace"] path').getAttribute('d')!==d)throw Error('Lip mask drift');
       return [shape().getBBox().height,node.layers.beardGroup.querySelector('path')?.getAttribute('d')];
      };
      const rest=read('closed'),open=read('A'),closed=read('MBP');
      if(open[0]<rest[0]+10||closed[0]!==rest[0]||beard!=='none'&&open[1]===rest[1])throw Error('Jaw travel '+beard+' '+view);
     });
     node.svg.remove();
    }
   }
   return {heads:Object.keys(headPresets).length,beards:Object.keys(beardNames).length-1,moustaches:Object.keys(moustacheNames).length-1,mouths:Object.keys(mouthProfiles).length};
  });
  assert.deepEqual(errors,[]);
  console.log('PASS face and speech rig',count);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

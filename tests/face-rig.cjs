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
   return Object.keys(headPresets).length;
  });
  assert.deepEqual(errors,[]);
  console.log(count,'heads, expressions, eye spacing, controls and turbans passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

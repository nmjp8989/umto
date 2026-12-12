const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  await page.click('#scenesMode');
  const saved=await page.evaluate(()=>{
   const api=UmtoSceneProps,actor=scene.cast[0],id=actor.entityId,objects=api.getState().objects;
   let now=performance.now();
   performance.now=()=>now;
   function tick(ms){now+=ms;paintScene(scene.elapsed)}
   function check(ok,label){if(!ok)throw Error(label+' '+document.querySelector('#propStatus').textContent)}
   function view(v){actor.view=v;actor.action='idle';rebuildSceneCast()}
   function doAction(k,obj,hand='rightHand',surface){return api.action(k,obj,id,hand,surface)}
   const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
   const palm=side=>UmtoInteraction.hand(sceneCanvas,scene.nodes[0],side);
   for(const v of ['front','right','left','profileRight','profileLeft']){
    view(v);
    const counter=api.add('counter'),apple=api.add('apple');
    check(api.attach(apple,counter,'surface'),'surface');
    const before=api.world(apple);
    check(doAction('pick',apple),v+' reach');
    tick(750);
    check(objects[apple].parent.entity===counter,'grabbed before contact');
    tick(90);
    const after=api.world(apple);
    check(Math.hypot(after[4]-before[4],after[5]-before[5])<5,v+' jump');
    tick(900);
    check(objects[apple].parent.entity===id,'pickup');
    check(doAction('eat',apple),'bite');
    for(let k=0;k<20;k++){
     tick(50);
     const arm=scene.nodes[0].layers.torso.querySelector('[data-rig-arm="1"]');
     const s=UmtoInteraction.shoulder(sceneCanvas,scene.nodes[0],1);
     const e=UmtoInteraction.point(sceneCanvas,arm.querySelector('[data-rig-elbow]'),0,0);
     check(e.y>s.y-1&&Math.abs(e.x-s.x)<s.radius*.55,v+' elbow lifted or flared at '+k);
    }
    const m=scene.nodes[0].layers.mouthGroup.getBoundingClientRect(),w=api.world(apple);
    const lip=new DOMPoint(m.left+m.width/2,m.top+m.height/2).matrixTransform(sceneCanvas.getScreenCTM().inverse());
    check(dist({x:w[4],y:w[5]-39},lip)<17,v+' mouth');
    tick(1300);check(objects[apple].bitten&&!doAction('eat',apple),'repeat bite');
    check(doAction('place',apple,'rightHand',counter),'place');tick(1700);
    check(objects[apple].parent.entity===counter,'release');
    api.remove(apple);api.remove(counter);
    const door=api.add('door');
    if(!v.startsWith('profile')){
     check(!doAction('door',door),'cannot reach behind while facing camera');
     api.remove(door);continue;
    }
    const x=objects[door].transform[4];
    objects[door].transform[4]=x+(v==='profileLeft'?130:-130);
    check(!doAction('door',door),'handle behind shoulder');
    objects[door].transform[4]=x;
    for(const open of [true,false]){
     check(doAction('door',door),'door');tick(450);
     const knob=sceneCanvas.querySelector('[data-entity="'+door+'"] circle');
     for(let t=0;t<=750;t+=75){
      if(t)tick(75);
      check(dist(palm(1),UmtoInteraction.point(sceneCanvas,knob,-85,-235))<6,v+' knob '+t);
     }
     tick(500);check(objects[door].open===open,'door state');
    }
    api.remove(door);
   }
   view('front');
   const tray=api.add('tray'),cup=api.add('cup');
   check(api.attach(tray,id,'bothHands'),'two hands');
   for(const h of ['rightHand','leftHand'])check(!api.attach(cup,id,h),'reserved '+h);
   for(const v of ['front','right','profileRight','profileLeft']){
    view(v);actor.action='walk';
    for(const t of [0,.2,.45]){
     paintScene(t);const w=api.world(tray);
     for(const side of [-1,1])check(dist(palm(side),{x:w[4]+66*side*w[0],y:w[5]-7})<9,v+' tray contact '+side);
    }
   }
   view('front');
   const counter=api.add('counter'),c=objects[counter].transform;
   c[4]=api.world(tray)[4];tick(1);
   check(doAction('place',tray,'bothHands',counter),'tray set down');tick(811);
   const mid=api.world(tray);tick(30);
   const end=api.world(tray);
   check(Math.hypot(mid[4]-end[4],mid[5]-end[5])<5,'two-handed release jumped');
   tick(900);
   check(doAction('pick',tray,'bothHands'),'tray lift');tick(1700);
   api.detach(tray);objects[tray].transform[4]=1100;
   check(!doAction('pick',tray,'bothHands'),'too far');
   view('profileRight');
   const apple=api.add('apple'),door=api.add('door');
   check(doAction('door',door),'open');tick(1700);
   check(doAction('pick',apple),'loose pick');tick(1700);
   check(doAction('eat',apple),'bite');tick(2300);api.save();
   return {apple,door};
  });
  await page.reload();await page.click('#scenesMode');
  assert(await page.evaluate(({apple,door})=>{const {objects}=UmtoSceneProps.getState();return objects[apple].bitten&&objects[door].open},saved));
  assert.deepEqual(errors,[]);
  console.log('PASS: pickup, release, mouth and door contact, two-hand carry, reach limits and reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

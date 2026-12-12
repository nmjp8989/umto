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
  await page.addScriptTag({path:path.resolve(__dirname,'../characters/asset-grid-rig.js')});
  const summary=await page.evaluate(()=>{
   let actors=0,frames=0;
   const cuts=[...Object.keys(chunniStyles),'hijab','wrappedHijab'];
   const views=['front','left','right','profileLeft','profileRight'];
   const styles=Object.keys(CHARACTER_VISUAL_STYLES);
   const types=Object.keys({...BODY_PROFILES,...CHARACTER_BASES});
   for(const [i,type] of types.entries())for(const [j,view] of views.entries()){
    const shapes=new Set();
    for(const [k,cut] of cuts.entries()){
     const profile=view.startsWith('profile'),hijab=/hijab/i.test(cut);
     const actor=newSceneActor('sikh-young-woman',1);
     actor.view=view;actor.action=profile?'mathaTek':'walk';
     const style=styles[(i+j+k)%styles.length];
     const keski=Object.keys(chunniKeskiStyles)[(i+j+k)%4];
     const context=[cut,type,view,style,keski].join(' ');
     Object.assign(actor.appearance,{bodyType:type,visualStyle:style,headwear:hijab?cut:'chunni',
      chunniKeski:keski,chunniKeskiColour:'#273655',headSize:[75,96,103][(i+j)%3],chunniStyle:hijab?'original':cut,chunniBorderColour:'#d4ba84',
      headwearPattern:i%3===0?'houndstooth':'solid',chunniWind:i%2?65:-65});
     const node=createSceneActor(actor,++actors),front=node.layers.headwearFront;
     document.body.append(node.svg);
     const fabric=front.querySelector('[data-chunni-fabric],[data-hijab-fabric],[data-chunni-head] path');
     if(!fabric||!fabric.dataset.chunniSource)throw Error('Missing fabric '+context);
     if(!hijab&&!front.querySelector('[stroke="#d4ba84"]'))throw Error('Missing trim '+context);
     if(hijab&&node.svg.querySelector('[data-profile-ear],[data-chunni-hairline]'))throw Error('Uncovered ear or hair '+context);
     if(front.querySelector('pattern [data-chunni-source]'))throw Error('Pattern was deformed '+context);
     const wrap=front.querySelector('[data-under-chunni] > path');
     if(!!wrap!==(!hijab&&keski!=='none'))throw Error('Incorrect keski layer '+context);
     if(wrap&&(wrap.getAttribute('fill')!=='#273655'||front.querySelector('[data-chunni-hairline]')))throw Error('Incorrect keski colour or hair '+context);
     shapes.add(fabric.dataset.chunniSource);
     const samples=profile?[['mathaTek',0],['mathaTek',2.4],['mathaTek',3.65],['mathaTek',6.2]]:
      [['walk',.12],['nod',.45],['wave',1],['walk',.12]];
     let start;
     for(const [key,t] of samples){
      actor.action=key;
      assetGridRig.paint({actor,node,part:'animation',key},key,t);
      const d=fabric.getAttribute('d');
      if(!d||/NaN|undefined|Infinity/.test(front.innerHTML))throw Error('Invalid geometry '+context);
      if(key==='walk'&&start&&start!==d)throw Error('Seek drift '+context);
      start??=d;
      if(key!=='mathaTek'||!t)sceneWithState(actor,()=>{
       const pose=reactionPose(key,t);
       if(wrap){
        // Sample across the opening and into the covered crown at the same
        // head coordinates for every build, including mirrored profiles.
        const x=profile?32:52;
        for(let y=8;y<=40;y+=2){
         const {x:u,y:v}=chunniPoint(x,y,pose,pose.body||0),point=new DOMPoint(u,v);
         if(!wrap.isPointInFill(point)&&!fabric.isPointInFill(point))throw Error('Crown gap '+context+' '+y);
        }
       }
       for(const [x,y] of profile?[[34,80],[36,102]]:[[34,78],[68,78],[52,109]]){
        const pt=chunniPoint(x,y,pose,pose.body||0);
        if([fabric,wrap].some(p=>p?.isPointInFill(new DOMPoint(pt.x,pt.y))))throw Error('Face covered '+context+' '+key+' '+x+','+y);
       }
      });
      frames++;
     }
     node.svg.remove();
    }
    if(shapes.size!==cuts.length)throw Error('Duplicate cut '+type+' '+view);
   }
   let bows=0;
   for(const [id] of kaurCast)for(const view of ['profileLeft','profileRight']){
    const card=assetGridRig.build('sikh-'+id,'animation','mathaTek','mathaTek',view);
    const {svg,layers}=card.node;
    document.body.append(svg);
    const group=layers.torso.querySelector('[data-upper-body] [data-moving-garment]');
    for(const t of [0,1.5,1.95,2.8,3.8,5.6,6.2,7.1]){
     assetGridRig.paint(card,'mathaTek',t);
     for(const path of group.querySelectorAll('path[d]')){
      if(path.closest('defs'))continue;
      const matrix=rigLocalMatrix(path,svg.querySelector('[data-character-facing]')||svg);
      const length=path.getTotalLength();
      for(let n=0;n<=24;n++){
       const point=matrix.transformPoint(path.getPointAtLength(n*length/24));
       if(point.y>mathaGround+1)throw Error('Hem below floor '+[id,view,t,point.y].join(' '));
      }
     }
     bows++;
    }
    svg.remove();
   }
   return {bows,cuts:cuts.length,types:types.length,views:views.length,styles:styles.length,actors,frames};
  });
  assert.deepEqual(errors,[]);
  console.log('PASS',summary);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

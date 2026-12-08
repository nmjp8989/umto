// Run with playwright-core and a local Chromium install. PNG atlas packing uses Pillow.
const { chromium } = require('playwright-core');
const { execFileSync } = require('node:child_process');
const { mkdtempSync,writeFileSync,rmSync } = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
(async()=>{
 const dir=path.resolve(__dirname,'..'), tmp=mkdtempSync(path.join(require('os').tmpdir(),'rasgolla-art-'));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.goto(pathToFileURL(path.join(dir,'index.html')).href,{waitUntil:'domcontentloaded'});
  await page.addScriptTag({path:path.resolve(dir,'../../characters/arms/renderer.js')});
  await page.addScriptTag({path:path.resolve(dir,'../../characters/legs/renderer.js')});
  await page.addScriptTag({path:path.join(__dirname,'art-source.js')});
  for(const name of ['pinku','tuni','beeji','chacha','halwai'])await page.addScriptTag({path:path.join(dir,'story-cast',name+'.js')});
  const data=await page.evaluate(async()=>{
   const frames={},locations={},grips={};
   async function bake(key,markup,box){
    const [x,y,w,h]=box, img=new Image();
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+box.join(' ')+'">'+markup+'</svg>');
    await img.decode();
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    cv.getContext('2d').drawImage(img,0,0);
    frames[key]={x,y,png:cv.toDataURL().split(',')[1]};
   }
   // Separate moving artwork while retaining its exact draw order and inherited styling.
   async function scenery(key,markup,defs){
    const group=el(markup),parts=[];let batch='';
    async function flush(){
     if(!batch)return;
     const name=key+parts.length;
     await bake(name,defs+batch,[0,0,540,960]);parts.push({name});batch='';
    }
    async function collect(node,parents){
     const wrap=html=>parents.reduceRight((s,p)=>p.outerHTML.replace('</g>',s+'</g>'),html);
     const animations=[...node.children].filter(c=>c.localName.startsWith('animate'));
     if(animations.length){
      await flush();
      const spec=animations.map(a=>({attr:a.getAttribute('attributeName'),values:a.getAttribute('values'),seconds:parseFloat(a.getAttribute('dur'))}));
      animations.forEach(a=>a.remove());
      // Bird paths start at the local origin. Add margin for strokes above zero.
      const name=key+parts.length;
      await bake(name,defs+wrap(node.outerHTML),[-20,-25,580,1010]);parts.push({name,spec});
     }else if(node.querySelector('animate,animateTransform')){
      for(const child of Array.from(node.children))await collect(child,[...parents,node.cloneNode(false)]);
     }else batch+=wrap(node.outerHTML);
    }
    for(const child of Array.from(group.children))await collect(child,[]);
    await flush();return parts;
   }
   for(const [key,s] of Object.entries(SCN)){
    const defs=el(sky(s.a,s.b,s.c)).firstChild.outerHTML;
    locations[key]={bg:await scenery(key+'bg',sky(s.a,s.b,s.c).replace(defs,'')+s.art(),defs)};
    if(s.far)locations[key].far=await scenery(key+'far',s.far(),defs);
    if(s.tile)locations[key].near=await scenery(key+'near',s.tile(),defs);
   }
   for(const [id,views] of Object.entries(BANK)){
    for(const [view,slot] of Object.entries(views)){
     if(!slot.frames)continue;
     for(const name of ['idle','wonder','celebrate','point','concern','happy','alarm','talkA','talkEE','talkO',...WALK]){
      const fr=slot.frames[name];if(!fr)continue;
      const group=el('<ellipse cx="0" cy="4" rx="68" ry="8" fill="#000" opacity=".22"/><svg x="-98" y="-366" width="196" height="400" overflow="visible">'+slot.base+'</svg>');
      const layers=new Map([...group.querySelectorAll('[data-scene-layer]')].map(e=>[e.dataset.sceneLayer,e]));
      for(const [k,v] of Object.entries(fr.parts))if(layers.has(k))layers.get(k).innerHTML=v;
      for(const k of slot.headLayers)layers.get(k)?.setAttribute('transform',fr.head);
      const key=id+'/'+view+'/'+name,box=[-245,-435,490,490];
      await bake(key,group.innerHTML,box);
      if(view==='right'&&name==='idle'&&['pinku','tuni'].includes(id)){
       // Use the native hip-to-ankle contour so the trouser and shoe stay joined.
       function soleHeight(actor){
        document.querySelector('#stage').append(actor);
        const inverse=actor.getScreenCTM().inverse();
        const height=Math.max(...[...actor.querySelectorAll('[data-rig-foot]')].map(foot=>{
         const box=foot.getBBox(),matrix=inverse.multiply(foot.getScreenCTM());
         return Math.max(...[box.x,box.x+box.width].map(x=>new DOMPoint(x,box.y+box.height).matrixTransform(matrix).y));
        }));
        actor.remove();return height;
       }
       const standingSole=soleHeight(group);
       for(const [pose,bend,swing] of [['launch',.24,22],['tuck',1,58],['reach',.44,34],['land',.55,12]]){
        const jump=group.cloneNode(true);jump.firstElementChild.remove();
        jump.querySelectorAll('[data-ground-shadow]').forEach(node=>node.remove());
        for(const leg of jump.querySelectorAll('[data-rig-leg]')){
         const side=Number(leg.dataset.rigLeg),surface=leg.querySelector('[data-leg-surface]');
         const hip=Number(surface.getAttribute('d').match(/H\s*([\d.]+)/)[1]);
         const kneeJoint=leg.querySelector('[data-rig-knee]'),ankle=leg.querySelector('[data-rig-ankle]');
         const rest=kneeJoint.transform.baseVal.consolidate().matrix.e;
         const footRest=rest+ankle.transform.baseVal.getItem(0).matrix.e;
         const fold=bend*(side===1?1:.73);
         const knee={x:rest+side*145*fold,y:380-110*fold};
         const foot={x:footRest-side*56*fold,y:740-306*fold};
         surface.setAttribute('d',legOutline({hip,knee:hip*.47,cuff:hip*.38},knee,foot));
         const dx=(foot.x-knee.x)/360,dy=(foot.y-knee.y)/360;
         kneeJoint.setAttribute('transform',`matrix(1 0 ${dx} ${dy} ${knee.x} ${knee.y})`);
         ankle.setAttribute('transform',`translate(0 360) matrix(1 0 ${-dx/dy} ${1/dy} 0 0) scale(${side===1?1:-1} 1)`);
        }
        for(const arm of jump.querySelectorAll('[data-rig-arm]')){
         const side=Number(arm.dataset.rigArm);
         const angle=id==='pinku'?swing*(side===1?-1:.45):-swing*(side===1?.55:1.15);
         arm.querySelector('[data-rig-shoulder]').setAttribute('transform',`rotate(${angle} 0 48)`);
         for(const joint of arm.querySelectorAll('[data-rig-elbow],[data-sleeve-elbow],[data-wrist-elbow]'))joint.setAttribute('transform',`rotate(${-swing*.48})`);
        }
        if(pose==='land'||pose==='launch'){
         // Register the low point of the bent legs to the original ground line.
         const inner=jump.firstElementChild;inner.setAttribute('y',String(-366+standingSole-soleHeight(jump)));
        }
        await bake(id+'/'+view+'/'+pose,jump.innerHTML,box);
       }
      }
      if(key==='beeji/left/point'){
       document.querySelector('#stage').append(group);
       let tip;
       for(const path of group.querySelectorAll('[data-action-hand] path')){
        const length=path.getTotalLength();if(!length)continue;
        const transform=group.getScreenCTM().inverse().multiply(path.getScreenCTM());
        for(let i=0;i<=80;i++){
         const point=path.getPointAtLength(length*i/80).matrixTransform(transform);
         if(!tip||point.x<tip.x)tip=point;
        }
       }
       grips[key]=[tip.x,tip.y];group.remove();
      }
      if(['pinku','halwai','chacha'].includes(id)){
       document.querySelector('#stage').append(group);
       const grip=carryingGrip(group,layers.get('torso'),id);
       grips[key]=[grip.x,grip.y];
       await bake(key+'/carry',group.innerHTML,box);
       group.remove();
      }
     }
    }
   }
   for(const [name,markup,box] of [
    ['crate',crateSvg(),[-132,-150,268,165]],['cart',cartSvg(),[-132,-150,268,165]],['cow',cowSvg(),[-132,-150,268,165]],['wheel',wheel(0),[-48,-48,96,96]],
    ['coin',coinSvg,[-12,-12,24,24]],['closed',boxSvg(false),[-42,-44,84,80]],['open',boxSvg(true),[-42,-44,84,80]],
    ['heldClosed',boxSvg(false,true),[-42,-44,84,80]],['heldOpen',boxSvg(true,true),[-42,-44,84,80]],
    ['train',trainSvg(),[-10,-275,1290,315]],['bareBike',bike().replace(/<g class="wh".*?<\/g><\/g>/g,''),[-145,-170,270,230]],
    ['gate','<g '+O+'><path d="M0 800V560" stroke-width="12"/><rect x="-18" y="520" width="36" height="52" rx="6" fill="#2a2a30"/></g>',[-24,514,48,296]],
    ['boom','<g '+O+'><rect x="0" y="-8" width="230" height="16" fill="#fffaf0"/>'+[0,1,2,3].map(i=>'<rect x="'+(20+i*52)+'" y="-8" width="26" height="16" fill="#c4452d"/>').join('')+'</g>',[-4,-12,239,24]]
   ])await bake(name,markup,box);
   return {frames,locations,grips};
  });
  writeFileSync(path.join(tmp,'frames.json'),JSON.stringify(data));
  execFileSync('python3',[path.join(__dirname,'pack-story.py'),tmp,path.join(dir,'pixi','story-art.js')],{stdio:'inherit'});
 }finally{await browser.close();rmSync(tmp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});

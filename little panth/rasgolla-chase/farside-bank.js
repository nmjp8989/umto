/* Build pose banks from the real Umto renderer, not a colour filter. */
let farSideBankPromise;
function loadFarSideBank(){
 if(farSideBankPromise)return farSideBankPromise;
 farSideBankPromise=(async()=>{
  const frame=document.createElement('iframe');
  frame.style.cssText='position:fixed;left:-12000px;top:0;width:1280px;height:900px;pointer-events:none';
  frame.setAttribute('aria-hidden','true');
  try{
   await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Character studio load timed out')),45000);
    frame.onload=()=>{clearTimeout(timer);resolve()};
    frame.onerror=()=>{clearTimeout(timer);reject(Error('Character studio failed to load'))};
    frame.src='../../index.html?rasgollaStyle=farside';document.body.append(frame);
   });
   const w=frame.contentWindow;
   const defs={
    pinku:['kid-sidak',{shirt:'crew',bodyType:'child'}],
    tuni:['kid-meher',{shirt:'kurtaChunni',shirtColour:'#d9487b',bottom:'salwar',trouserColour:'#305e60',bodyType:'short'}],
    beeji:['elder-bibi-ji',{}],
    chacha:['adult-harpreet',{skinColour:'#c79559',shirt:'crew',shirtColour:'#e8dcc0',trouserColour:'#5b4a3a',headwearColour:'#c4452d',bodyType:'classic'}],
    halwai:['elder-baldev',{shirt:'crew',shirtColour:'#fffaf0',trouserColour:'#e8e1cd',headwearColour:'#f2a93b',bodyType:'classic'}]
   };
   const reactions={happy:'smile',celebrate:'celebrate',concern:'sad',wonder:'shrug',alarm:'stop',point:'point'};
   const keys=['idle','blink','talkA','talkEE','talkO',...Object.keys(reactions),'walk0','walk2','walk4','walk6','walk8','walk10'];
   let serial=5000;
   const result={};
   for(const [id,[preset,changes]] of Object.entries(defs)){
    result[id]={};
    for(const view of ['left','right']){
     const actor=w.newSceneActor(preset,0);
     actor.view=view;Object.assign(actor.appearance,changes,{visualStyle:'farside',framing:'full',pose:'relaxed'});
     const base=w.createSceneActor(actor,serial++);
     base.svg.setAttribute('viewBox','100 100 1080 2300');base.svg.setAttribute('width','100%');base.svg.setAttribute('height','100%');
     base.svg.querySelectorAll('style').forEach(e=>e.remove());
     if(base.svg.getAttribute('data-visual-style')!=='farside')throw Error('Native Far Side renderer not active');
     const pinned=actor.appearance.headwear==='chunni';
     const cloth=pinned?['headwearBack','headwearFront']:[];
     const headLayers=['hairBack','headwearBack','earLeft','earRight','eyebrowGroup','eyeGroup','noseGroup','beardGroup','moustacheGroup','mouthGroup','glassesGroup','frontHair','headwearFront','face'].filter(k=>!cloth.includes(k));
     const slot={base:base.svg.outerHTML,frames:{},headLayers};result[id][view]=slot;
     for(const key of keys){
      const copy=base.svg.cloneNode(true);
      const layers=Object.fromEntries([...copy.querySelectorAll('[data-scene-layer]')].map(e=>[e.dataset.sceneLayer,e]));
      const scope={querySelector:s=>copy.querySelector(s.replace(/#torso/g,'[data-scene-layer="torso"]')),querySelectorAll:s=>copy.querySelectorAll(s.replace(/#torso/g,'[data-scene-layer="torso"]'))};
      let head;
      w.sceneWithState(actor,()=>{
       const p=w.reactionPose(reactions[key]||'smile',.72);
       if(!reactions[key])Object.assign(p,{mouth:key.startsWith('talk')?key.slice(4):'closed',eyes:key==='blink'?'closed':'open',brows:'neutral',gazeX:0});
       if(key==='alarm')Object.assign(p,{mouth:'O',eyes:'surprised',brows:'raised',y:-8,angle:-4});
       if(key==='concern')Object.assign(p,{mouth:'sad',eyes:'open',brows:'sad'});
       if(key==='happy')Object.assign(p,{mouth:'smile',eyes:'happy',brows:'raised'});
       if(key.startsWith('walk'))w.poseWalking(Number(key.slice(4))*.1,scope);
       else w.setBodyArmPose(reactions[key]?(p.arms||w.restingBodyPose()):{left:[-3,0,0],right:[-3,0,0]},p.hands||{},scope);
       const state=w.eval('state');
       for(const [part,art] of Object.entries({eyeGroup:w.animationEyesSvg(p),eyebrowGroup:w.browSvg(p.brows),mouthGroup:'<g transform="translate(627 '+(756+state.position)+') scale('+(state.width/100)+' 1)">'+w.mouthSvg(p.mouth)+'</g>',beardGroup:w.jawBeardSvg(p.mouth),moustacheGroup:w.moustacheSvg(state.moustache)})){
        if(layers[part]){layers[part].innerHTML=w.cameraMarkup(part,art);w.remapSceneRefs(layers[part],base.prefix);}
       }
       for(const e of copy.querySelectorAll('[data-hand-action]'))w.remapSceneRefs(e,base.prefix);
       if(pinned)w.poseChunniDrape(layers,p);
       head='translate('+(p.x||0)+' '+(p.y||0)+') rotate('+(p.angle||0)+' 627 '+w.bodyHeadPivot()+')';
      });
      const parts=Object.fromEntries(['torso','eyeGroup','eyebrowGroup','mouthGroup','beardGroup','moustacheGroup',...cloth].filter(k=>layers[k]).map(k=>[k,layers[k].innerHTML]));
      slot.frames[key]={parts,head};
     }
     await new Promise(r=>setTimeout(r,0));
    }
   }
   Object.assign(BANK,result);
  }finally{frame.remove();}
 })().catch(e=>{farSideBankPromise=null;throw e});
 return farSideBankPromise;
}

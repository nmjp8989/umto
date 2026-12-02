'use strict';
// Loaded only for the left-profile review route after the studio has initialized.
(()=>{
 stopDemo(false);
 switchStudioMode('customize');
 const panel=document.createElement('main');
 panel.className='profile-review';
 panel.innerHTML=`<nav><a href="asset-grid.html">Front and side assets</a><a href="animation-grid.html">Front and side animations</a><a href="character-views.html">← Character views</a><a href="./">Open studio</a></nav>
 <h1>Left profile</h1><div class="review-workspace"><section class="review-art" aria-label="Character preview"></section>
 <section class="review-tools"><label>Character<select name="person"></select></label>
 <label>Part<select name="part"></select></label><label>Style<select name="variant"></select></label>
 <label>Framing<select name="framing"><option value="full">Full body</option><option value="head">Face close-up</option></select></label>
 <label>Layers<select name="layer"><option value="">Complete character</option><option value="hairBack frontHair">Hair only</option><option value="headwearBack headwearFront">Headwear only</option><option value="face eyebrowGroup eyeGroup noseGroup mouthGroup earLeft earRight">Face only</option><option value="beardGroup moustacheGroup">Facial hair only</option><option value="glassesGroup">Glasses only</option><option value="torso">Body and costume only</option><option value="garments">Garments only</option><option value="arms">Arms and hands only</option><option value="legs">Legs and shoes only</option><option value="feet">Shoes only</option></select></label>
 <label>Animation<select name="action"><option value="">Standing</option></select></label>
 <label>Time <output>0.00 s</output><input name="time" type="range" min="0" max="3.6" step=".02" value="0"></label>
 <button type="button" id="reviewPlay">Play</button></section></div>`;
 const style=document.createElement('style');
 style.textContent=`body{background:#f7f5ef}.profile-review{max-width:1040px;margin:auto;padding:24px;color:#23302c;font:16px system-ui}
 .profile-review nav{display:flex;justify-content:space-between;border-bottom:1px solid #c7cdc2;padding-bottom:14px}.profile-review a{color:#305945}
 .profile-review h1{font:600 40px Georgia,serif;margin:18px 0}.review-workspace{display:grid;grid-template-columns:2fr 1fr;gap:20px}
 .review-art{background:#e9eae2;border-radius:16px;overflow:hidden}.review-art #character{display:block;width:100%;height:min(70vh,720px)}
 .review-tools{display:grid;align-content:start;gap:14px}.review-tools label{display:grid;gap:4px;font-weight:600}.review-tools select,.review-tools button{padding:10px;border-radius:8px;border:1px solid #abb6aa;background:white;color:inherit;font:inherit}
 .review-tools button{background:#26493d;color:white}.review-tools output{font-weight:400}.review-tools :disabled{opacity:.5}
 @media(max-width:620px){.profile-review{padding:12px}.review-workspace{grid-template-columns:1fr}.review-art #character{height:44vh}.review-tools{grid-template-columns:1fr 1fr}.review-tools select{width:100%}}`;
 document.head.append(style);
 // Retain the studio DOM for its rig and motion controls, but use its actual SVG here.
 document.querySelector('.app').hidden=true;
 panel.querySelector('.review-art').append(svg);
 document.body.append(panel);
 const input=name=>panel.querySelector('[name="'+name+'"]');
 const person=input('person'),part=input('part'),variant=input('variant'),time=input('time'),action=input('action'),frame=input('framing');
 const button=panel.querySelector('button'),clock=panel.querySelector('output');
 const choices={head:catalogs.head,bodyType:catalogs.bodyType,hair:catalogs.hair,headwear:catalogs.headwear,eyes:eyeStyles,brows:catalogs.brows,ears:catalogs.ears,nose:catalogs.nose,mouth:mouthStyles,glasses:catalogs.glasses,beard:beardNames,moustache:moustacheNames,shirt:topNames,dress:dressNames,bottom:catalogs.bottom,handPose:catalogs.handPose,handSurface:catalogs.handSurface};
 for(const [key] of Object.entries(choices))part.add(new Option(featureNames[key]||{beard:'Beard',moustache:'Moustache',handPose:'Hand pose',handSurface:'Hand view'}[key],key));
 for(const p of premadeCharacters)person.add(new Option(p.name,p.id));
 for(const [id,label] of [['talk','Talking'],...headshotAnimations])action.add(new Option(label,id));
 person.value='kid-meher';part.value='hair';
 const field=()=>({eyes:'eyeStyle',mouth:'mouthStyle',dress:'shirt'})[part.value]||part.value;
 function styles(){
  variant.replaceChildren();
  for(const [id,label] of Object.entries(choices[part.value]))variant.add(new Option(typeof label==='string'?label:label.label||id,id));
  variant.value=state[field()];
 }
 let playing=false,raf=0;
 function pause(){playing=false;cancelAnimationFrame(raf);button.textContent='Play';}
 function pose(){
  const t=Number(time.value);clock.textContent=t.toFixed(2)+' s';
  if(action.value){
   reaction.key=action.value;reaction.playing=true;reaction.started=0;reactionTick(t*1000);
   reaction.playing=false;cancelAnimationFrame(reaction.raf);
  }
 }
 function draw(){
  pause();stopReaction(false);cameraView='profileLeft';state.framing=frame.value;
  delete svg.dataset.animationFrame;applyColours(true);
  svg.setAttribute('viewBox',frame.value==='full'?'10 -210 1234 2540':'160 -10 934 1240');
  // A static illustration uses the panel colour and keeps the original SVG paint servers.
  svg.querySelector('#background').style.visibility='hidden';
  button.disabled=time.disabled=!action.value;pose();layers();
 }
 function character(){
  applyPremade(premadeCharacters.find(p=>p.id===person.value));styles();time.value=0;draw();
 }
 function layers(){
  const value=input('layer').value;
  const parts={garments:'[data-moving-garment]',arms:'[data-rig-arm]',legs:'[data-rig-leg]',feet:'[data-rig-foot]'};
  const visible=parts[value]?['torso']:value.split(' ');
  for(const id of [...cameraAnimatedLayerIds,'face','torso'])document.getElementById(id).style.visibility=visible[0]&&!visible.includes(id)?'hidden':'visible';
  const body=document.getElementById('torso');
  body.querySelectorAll('[data-review-visible]').forEach(node=>{node.style.removeProperty('visibility');node.removeAttribute('data-review-visible')});
  if(parts[value]){
   body.style.visibility='hidden';
   for(const node of body.querySelectorAll(parts[value])){node.style.visibility='visible';node.setAttribute('data-review-visible','')}
  }
 }
 input('layer').onchange=layers;
 person.onchange=character;part.onchange=styles;
 variant.onchange=()=>{
  state[field()]=variant.value;
  if(part.value==='hair')state.headwear='none';
  if(part.value==='bottom'&&garmentDesign().template==='dress')state.shirt='crew';
  if(['shirt','dress'].includes(part.value))Object.assign(state,WARDROBE[variant.value]?.outfitDefaults||{});
  draw();
 };
 action.onchange=()=>{time.value=0;time.max=action.value==='walk'?'1.2':'3.6';draw()};
 frame.onchange=draw;time.oninput=()=>{pause();pose()};
 button.onclick=()=>{
  if(playing){pause();return}
  playing=true;button.textContent='Pause';
  const start=performance.now()-Number(time.value)*1000;
  function tick(now){if(!playing)return;time.value=((now-start)/1000)%Number(time.max);pose();raf=requestAnimationFrame(tick);}
  raf=requestAnimationFrame(tick);
 };
 character();
})();

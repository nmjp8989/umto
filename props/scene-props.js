/* Scene objects and live rig anchors. Character drawing functions stay unchanged. */
(function(){
 'use strict';
 if(new URLSearchParams(location.search).has('missionBridge'))return;
 const A=UmtoAttachments,assets=UMTO_PROPS,NS='http://www.w3.org/2000/svg',KEY='umto-worlds-v1';
 const I=()=>[1,0,0,1,0,0],uid=()=>crypto.randomUUID?crypto.randomUUID():'e-'+Date.now()+'-'+Math.random().toString(36).slice(2);
 const isVehicle=asset=>(assets[asset]?.tags||[]).includes('vehicle');
 let worlds={},active=null,objects={},actors={},seats={},selected=null,drag=null,loading=false;
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved?.version===1&&saved.worlds)worlds=saved.worlds;}catch{}
 const back=document.createElementNS(NS,'g'),front=document.createElementNS(NS,'g'),guides=document.createElementNS(NS,'g');
 back.id='scenePropsBack';front.id='scenePropsFront';guides.id='scenePropGuides';guides.setAttribute('pointer-events','none');
 sceneCanvas.insertBefore(back,document.getElementById('sceneActors'));sceneCanvas.append(front,guides);
 const panel=document.createElement('section');panel.className='prop-panel';panel.innerHTML='<h3>Props & furniture</h3><p class="scene-note">Add an object, then drag it. Try adding a counter and an apple. Select the apple, choose Pick up, then Take a bite or Put down on.</p><div id="propPicker" class="prop-picker"></div><div id="propInspector"></div><p id="propStatus" class="scene-note" role="status">Choose a prop to get started.</p>';
 scenePanel.insertBefore(panel,scenePanel.querySelector('.scene-controls'));
 const css=document.createElement('style');css.textContent='.prop-panel{margin:18px 0;padding-top:10px;border-top:1px solid #ddd}.prop-picker{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.prop-picker button,.prop-panel button,.prop-panel select{background:#fff;border:1px solid #ccd5da;border-radius:9px;padding:8px;font-size:12px}.prop-picker svg{width:100%;height:55px;display:block}.prop-inspector{background:#f1f5f4;border-radius:12px;padding:12px;margin-top:12px;display:grid;gap:8px}.prop-inspector label{font-size:12px;display:grid;gap:5px}.prop-inspector select{width:100%}.prop-actions{display:flex;gap:6px;flex-wrap:wrap}#sceneCanvas{touch-action:none}#sceneCanvas [data-entity]{cursor:grab}#sceneCanvas [data-entity]:active{cursor:grabbing}.prop-panel button:focus-visible{outline:3px solid #2476de}';document.head.append(css);
 const status=t=>document.getElementById('propStatus').textContent=t;
 const clone=x=>JSON.parse(JSON.stringify(x));
 const validMatrix=m=>Array.isArray(m)&&m.length===6&&m.every(x=>Number.isFinite(x)&&Math.abs(x)<1e6);
 const matrix=m=>[m.a,m.b,m.c,m.d,m.e,m.f];
 const transform=m=>'matrix('+m.join(' ')+')';
 function relative(node){return sceneCanvas.getScreenCTM().inverse().multiply(node.getScreenCTM());}
 function point(node,x,y){return new DOMPoint(x,y).matrixTransform(relative(node));}
 function actorId(actor){return actor.entityId||(actor.entityId=uid());}
 function metadata(asset){return Object.fromEntries(Object.entries(assets[asset].anchors).map(([k,v])=>[k,v.matrix]));}
 function all(){const e={...objects};for(const actor of scene.cast){const id=actorId(actor);e[id]={transform:I(),anchors:actors[id]?.anchors||{}};}return e;}
 function world(id){try{return A.world(all(),id);}catch{return objects[id]?.transform||I();}}
 function save(){if(loading||!active)return;worlds[active]={cast:clone(scene.cast),objects:clone(objects),actors:clone(actors),seats:clone(seats)};try{localStorage.setItem(KEY,JSON.stringify({version:1,worlds}));}catch{status('Storage is full. Keep this tab open to preserve your scene.');}}
 function normalize(){
  const ids=new Set();for(const a of scene.cast){if(!a.entityId||ids.has(a.entityId))a.entityId=uid();ids.add(a.entityId);actors[a.entityId]||={};}
  const entities=all();for(const [id,o] of Object.entries(objects)){
   try{if(o.parent){if(ids.has(o.parent.entity)){if(!['leftHand','rightHand','bothHands','shoulder'].includes(o.parent.anchor))throw Error('anchor');}else{A.world(entities,id);}}}catch{o.parent=null;o.transform=validMatrix(o.transform)?o.transform:[1,0,0,1,640,650];}
  }
  for(const id of Object.keys(actors))if(!ids.has(id))delete actors[id];
  for(const [id,parent] of Object.entries(seats))if(!ids.has(id)||!objects[parent]?.anchors?.seat)delete seats[id];
 }
 function loadLocation(){
  if(active===scene.location)return;
  daily=passing=drinking=moving=null;
  save();active=scene.location;loading=true;selected=null;guides.replaceChildren();
  const w=worlds[active];objects={};actors={};seats={};
  if(w){
   if(Array.isArray(w.cast)&&w.cast.length&&w.cast.length<=4){const cast=w.cast.filter(a=>a&&a.appearance&&sceneActions[a.action]&&Object.hasOwn(cameraDirections,a.view)).map((a,i)=>{const fresh=newSceneActor(a.id,i);for(const [k,v] of Object.entries(a.appearance))if(Object.hasOwn(freshCharacterDefaults,k)&&typeof v===typeof freshCharacterDefaults[k])fresh.appearance[k]=v;return {...fresh,entityId:typeof a.entityId==='string'?a.entityId:uid(),view:a.view,action:a.action,position:Math.max(0,Math.min(100,Number(a.position)||50))};});if(cast.length)scene.cast=cast;}
   for(const [id,o] of Object.entries(w.objects||{}))if(assets[o.asset]&&validMatrix(o.transform))objects[id]={id,asset:o.asset,open:!!o.open,hinge:o.hinge===-1?-1:1,bitten:!!o.bitten,transform:o.transform,parent:o.parent&&typeof o.parent.entity==='string'?o.parent:null,anchors:metadata(o.asset)};
   for(const a of scene.cast){const old=w.actors?.[actorId(a)]||{};actors[a.entityId]={x:Number.isFinite(old.x)?old.x:null,y:Number.isFinite(old.y)?old.y:null,standing:old.standing&&typeof old.standing.view==='string'&&typeof old.standing.action==='string'?old.standing:null};}
   seats=w.seats&&typeof w.seats==='object'?w.seats:{};
  }else{scene.cast=scene.cast.map(a=>({...a,entityId:uid()}));}
  normalize();loading=false;drawObjects();inspect();
 }
 function drawObjects(){back.replaceChildren();front.replaceChildren();for(const o of Object.values(objects)){
  const group=document.createElementNS(NS,'g');group.dataset.entity=o.id;group.setAttribute('tabindex','0');group.setAttribute('role','button');group.setAttribute('aria-label',assets[o.asset].label+'; select to move or attach');
  const parsed=new DOMParser().parseFromString(assets[o.asset].svg,'image/svg+xml').documentElement;
  for(const child of [...parsed.children])if(child.tagName!=='title')group.append(document.importNode(child,true));
  (assets[o.asset].tags.some(tag=>['furniture','vehicle'].includes(tag))?back:front).append(group);
 }renderObjects();}
 function renderObjects(seconds=scene.elapsed){for(const o of Object.values(objects)){
  const g=sceneCanvas.querySelector('[data-entity="'+o.id+'"]');if(!g)continue;g.setAttribute('transform',transform(world(o.id)));
  if(o.asset==='door'&&daily?.id!==o.id)g.querySelector('[data-leaf]').setAttribute('transform',doorTransform(o,+!!o.open));
  if(o.asset==='apple'){
   g.querySelector('[data-whole]').setAttribute('display',o.bitten?'none':'inline');
   g.querySelector('[data-bitten]').setAttribute('display',o.bitten?'inline':'none');
  }
  if(isVehicle(o.asset)&&(scene.playing||moving?.prop===o.id)&&Object.values(seats).includes(o.id))for(const el of g.querySelectorAll('[data-wheel-spoke]'))el.setAttribute('transform',`rotate(${(moving?performance.now()/1000:seconds)*240} ${el.dataset.cx||(el.dataset.wheelSpoke==='rear'?-135:135)} ${el.dataset.cy||-35})`);
 }selection();}
 function selection(){guides.replaceChildren();if(!selected)return;const node=sceneCanvas.querySelector('[data-entity="'+selected+'"]');if(!node)return;
 try{const box=node.getBBox(),m=relative(node),r=document.createElementNS(NS,'rect');for(const [k,v] of Object.entries({x:box.x-8,y:box.y-8,width:box.width+16,height:box.height+16,rx:8,fill:'none',stroke:'#2785cf','stroke-width':2,'stroke-dasharray':'6 5',transform:transform(matrix(m))}))r.setAttribute(k,v);guides.append(r);}catch{}
 }
 function detach(id){const e=all();try{A.detach(e,id);}catch{objects[id].parent=null;}drawObjects();save();inspect();}
 function compatible(id,parent,anchor){
  const o=objects[id];if(!o||id===parent)return false;
  if(objects[parent]){const rule=assets[objects[parent].asset].anchors[anchor];return !!rule&&(anchor!=='surface'||slots(id,parent).length>0)&&assets[o.asset].tags.some(t=>rule.accepts.includes(t))&&Object.values(objects).filter(p=>p.id!==id&&p.parent?.entity===parent&&p.parent.anchor===anchor).length<rule.capacity;}
  if(!scene.cast.some(a=>a.entityId===parent))return false;
  if(both(o))return anchor==='bothHands'&&free(parent,anchor,id);
  if(isHand(anchor)&&!free(parent,anchor,id))return false;
  return assets[o.asset].tags.includes('handheld')&&['leftHand','rightHand',...(assets[o.asset].tags.includes('wearable')?['shoulder']:[])].includes(anchor)&&!Object.values(objects).some(p=>p.id!==id&&p.parent?.entity===parent&&p.parent.anchor===anchor);
 }
 function snap(id,parent,anchor){
  A.attach(all(),id,parent,anchor);
  const o=objects[id],grip=assets[o.asset].grip;
  if(grip&&isHand(anchor)){
   o.transform[4]=-grip[0];o.transform[5]=-grip[1];
  }
 }
 function attach(id,parent,anchor){
  updateAnchors();if(!compatible(id,parent,anchor)){status('That attachment point is unavailable.');return false;}
  try{snap(id,parent,anchor);if(anchor==='surface'){
   const options=slots(id,parent);
   objects[id].transform[4]=(objects[parent].asset==='counter'&&scene.cast[0]?.view==='profileLeft'?options.at(-1):options[0])??0;
  }paintScene(scene.elapsed);drawObjects();save();inspect();status('Attached. The object follows its attachment point.');return true;}catch(e){status(e.message);return false;}
 }
 function seatAvailable(actor,prop){
  return scene.cast.some(a=>actorId(a)===actor)&&!!objects[prop]?.anchors.seat
   &&!Object.entries(seats).some(([other,p])=>other!==actor&&p===prop);
 }
 function sit(actor,prop){
  if(!seatAvailable(actor,prop)){status('Choose an unoccupied sofa or scooter for this character.');return false;}
  if(seats[actor]===prop)return true;
  const a=scene.cast.find(a=>actorId(a)===actor);
  if(!a)return false;
  // A seated person keeps their bag, cup and other held objects. Wrist anchors remain live.
  actors[actor]||={};
  if(!seats[actor]&&!actors[actor].standing)actors[actor].standing={view:a.view,action:a.action};
  seats[actor]=prop;
  a.action='smile';a.view=isVehicle(objects[prop].asset)?'right':'front';
  rebuildSceneCast();drawSceneCastControls();save();inspect();
  status(isVehicle(objects[prop].asset)?'Riding: character snapped to the seat, hands on the handlebars and feet on the footrest.':'Sitting: character snapped to the sofa. Drag the furniture to move them together.');
  return true;
 }
 function stand(id){
  const node=scene.nodes[scene.cast.findIndex(a=>actorId(a)===id)];
  if(node){actors[id]||={};actors[id].x=Number(node.svg.getAttribute('x'));actors[id].y=Number(node.svg.getAttribute('y'));}
  const a=scene.cast.find(a=>actorId(a)===id),original=actors[id]?.standing;
  if(a&&original&&Object.hasOwn(cameraDirections,original.view)&&sceneActions[original.action]){a.view=original.view;a.action=original.action;}
  if(actors[id])delete actors[id].standing;
  delete seats[id];rebuildSceneCast();drawSceneCastControls();save();inspect();status('Character is standing again.');
 }
 function remove(id){
  if(!objects[id])return;for(const o of Object.values(objects))if(o.parent?.entity===id)detach(o.id);
  for(const [actor,p] of Object.entries({...seats}))if(p===id)stand(actor);
  delete objects[id];selected=null;rebuildSceneCast();drawSceneCastControls();drawObjects();save();inspect();
 }
 function add(asset){
  pauseScene();
  const id=uid(),first=scene.nodes[0];
  let x=520+(Object.keys(objects).length%4)*80,y=assets[asset].tags.includes('handheld')?570:700;
  if(first&&['door','counter','apple'].includes(asset)){
   const joint=rig.shoulder(sceneCanvas,first,1);
   if(asset==='door'){
    const dir=['left','profileLeft'].includes(scene.cast[0].view)?-1:1;
    const centre=(joint.x+rig.shoulder(sceneCanvas,first,-1).x)/2;
    x=centre+dir*(85*.5+Math.min(70,joint.radius*.76));y=joint.y+255;
   }
   const sign=scene.cast[0].view==='profileLeft'?-1:1;
   const gap=scene.cast[0].view.startsWith('profile')?joint.radius*.65:joint.radius*.32;
   if(asset==='counter'){x=joint.x+sign*(88+gap);y=joint.y+285}
   if(asset==='apple'){x=joint.x+sign*gap;y=joint.y+65}
  }
  if(first&&asset==='tray'){
   const m=trayPose(first,scene.cast[0]);x=m[4];y=m[5]+32;
  }
  objects[id]={id,asset,transform:[1,0,0,1,x,y],parent:null,anchors:metadata(asset)};
  if(asset==='door')objects[id].transform[0]=.5;
  if(asset==='door')objects[id].hinge=['left','profileLeft'].includes(scene.cast[0]?.view)?-1:1;
  selected=id;drawObjects();save();inspect();status('Drag '+assets[asset].label.toLowerCase()+' or choose an attachment below.');return id;}
 for(const [id,asset] of Object.entries(assets)){const b=document.createElement('button');b.type='button';b.innerHTML=asset.svg+'<span></span>';b.querySelector('span').textContent=asset.label;b.onclick=()=>add(id);document.getElementById('propPicker').append(b);}
 function inspect(){
  const root=document.getElementById('propInspector');root.replaceChildren();if(!selected)return;
  const o=objects[selected],actor=scene.cast.find(a=>actorId(a)===selected);if(!o&&!actor)return;
  const card=document.createElement('div');card.className='prop-inspector';const title=document.createElement('strong');title.textContent=o?assets[o.asset].label:'Character '+(scene.cast.indexOf(actor)+1);card.append(title);
  const buttons=document.createElement('div');buttons.className='prop-actions';
  const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;buttons.append(b);};
  const chooser=(label,entries,fn)=>{const wrap=document.createElement('label');wrap.textContent=label;const s=document.createElement('select');s.add(new Option('Choose…',''));for(const [v,t] of entries)s.add(new Option(t,v));s.onchange=()=>{if(s.value)fn(s.value);s.value='';};wrap.append(s);card.append(wrap);};
  if(o){
   const entries=[];for(const [i,a] of scene.cast.entries())for(const anchor of ['leftHand','rightHand','bothHands','shoulder'])if(compatible(o.id,actorId(a),anchor))entries.push([actorId(a)+'|'+anchor,`Character ${i+1} · ${anchor.replace(/([A-Z])/g,' $1').toLowerCase()}`]);
   for(const p of Object.values(objects))for(const anchor of Object.keys(p.anchors))if(compatible(o.id,p.id,anchor))entries.push([p.id+'|'+anchor,assets[p.asset].label+' · '+anchor]);
   if(entries.length)chooser('Attach to',entries,v=>attach(o.id,...v.split('|')));
   const handEntries=entries.filter(([v])=>isHand(v.split('|')[1]));
   if((!o.parent||o.parent.anchor==='surface')&&handEntries.length)chooser('Pick up',handEntries,v=>action('pick',o.id,...v.split('|')));
   if(isHand(o.parent?.anchor)){
    const surfaces=entries.filter(([v])=>v.endsWith('|surface'));
    if(surfaces.length)chooser('Put down on',surfaces,v=>action('place',o.id,o.parent.entity,o.parent.anchor,v.split('|')[0]));
    if(o.asset==='apple'&&!o.bitten)button('Take a bite',()=>action('eat',o.id,o.parent.entity,o.parent.anchor));
   }
   if(o.asset==='door'){
    const facing=o.hinge===-1?'profileLeft':'profileRight';
    scene.cast.forEach((a,i)=>{
     if(seats[actorId(a)])return;
     if(a.view!==facing){
      button('Face character '+(i+1)+' '+(o.hinge===-1?'left':'right'),()=>{
       pauseScene();a.view=facing;a.action='idle';rebuildSceneCast();drawSceneCastControls();inspect();save();
      });
     }else if(free(actorId(a),'rightHand')){
      button((o.open?'Close':'Open')+' door · Character '+(i+1),()=>action('door',o.id,actorId(a),'rightHand'));
     }
    });
    button('Reverse hinge',()=>{if(!daily){o.hinge=o.hinge===-1?1:-1;drawObjects();inspect();save()}});
   }
   if(o.parent){const p=document.createElement('small');p.textContent='Attached to '+o.parent.anchor;card.append(p);button('Detach',()=>detach(o.id));}
   if(o.anchors.seat){for(const [i,a] of scene.cast.entries())if(seatAvailable(actorId(a),o.id))button((isVehicle(o.asset)?'Ride with':'Seat')+' character '+(i+1),()=>sit(actorId(a),o.id));}
   if(o.parent&&['leftHand','rightHand'].includes(o.parent.anchor)){
    const recipients=entries.filter(([key])=>{
     const [id,anchor]=key.split('|');
     return id!==o.parent.entity&&!objects[id]&&anchor.endsWith('Hand');
    });
    if(recipients.length)chooser('Pass to',recipients,v=>pass(o.id,...v.split('|')));
    if(assets[o.asset].tags.includes('drink'))button('Drink',()=>drink(o.parent.entity,o.id));
   }
   if(isVehicle(o.asset)&&Object.values(seats).includes(o.id))button('Ride across scene',()=>ride(o.id));
   button('Remove',()=>remove(o.id));
  }else{
   if(seats[selected])button('Stand up',()=>stand(selected));
   for(const o of Object.values(objects))if(seatAvailable(selected,o.id))button((isVehicle(o.asset)?'Ride ':'Sit on ')+assets[o.asset].label,()=>sit(selected,o.id));
  }
  card.append(buttons);root.append(card);
 }
 function updateAnchors(){
  if(!sceneCanvas.getScreenCTM())return;
  scene.nodes.forEach((node,i)=>{const actor=scene.cast[i],id=actorId(actor);actors[id]||={};const anchors={};
   for(const [name,side] of [['leftHand',-1],['rightHand',1]]){const wrist=node.svg.querySelector(`[data-rig-arm="${side}"] [data-rig-wrist]`);if(wrist){const p=point(wrist,0,40);anchors[name]=[1,0,0,1,p.x,p.y];}}
   // During a two-hand lift the wrists leave the resting carry position.
   // Follow their midpoint so the tray stays level through the contact frame.
   if(anchors.leftHand&&anchors.rightHand){
    const l=anchors.leftHand,r=anchors.rightHand;
    anchors.bothHands=[trayScale(actor),0,0,1,(l[4]+r[4])/2,(l[5]+r[5])/2];
   }
   const shoulder=point(node.svg,820,1030);anchors.shoulder=[1,0,0,1,shoulder.x,shoulder.y];actors[id].anchors=anchors;
  });
 }
 // Two-link arm solver operates in each existing arm's local coordinate system.
 function reach(node,side,target){
  const arm=node.svg.querySelector(`[data-rig-arm="${side}"]`);if(!arm)return [0,0,0];
  const local=new DOMPoint(target.x,target.y).matrixTransform(relative(arm).inverse());
  const x=local.x,y=local.y-48,l1=BODY_RIG.upperArm-48,l2=BODY_RIG.forearm;
  const elbow=-Math.acos(Math.max(-1,Math.min(1,(x*x+y*y-l1*l1-l2*l2)/(2*l1*l2))));
  const shoulder=Math.atan2(y,x)-Math.PI/2-Math.atan2(l2*Math.sin(elbow),l1+l2*Math.cos(elbow));
  return [shoulder*180/Math.PI,elbow*180/Math.PI,-(shoulder+elbow)*180/Math.PI];
 }
 let drinking=null,moving=null,animation=0;
 // A surface action changes the parent at contact. Until then, the original
 // attachment keeps moving with its own surface or wrist.
 const rig=UmtoInteraction;
 let daily=null;
 const both=o=>assets[o.asset].tags.includes('twoHands');
 const isHand=s=>['leftHand','rightHand','bothHands'].includes(s);
 function free(actor,hand,except){
  return !Object.values(objects).some(p=>p.id!==except&&p.parent?.entity===actor&&isHand(p.parent.anchor)&&
   (hand==='bothHands'||p.parent.anchor==='bothHands'||p.parent.anchor===hand));
 }
 function slots(id,parent){
  const used=Object.values(objects).filter(o=>o.id!==id&&o.parent?.entity===parent);
  const offsets=objects[parent].asset==='counter'?[-88,0,88]:[-90,-30,30,90];
  return offsets.filter(x=>!used.some(o=>Math.abs(o.transform[4]-x)<(both(o)||both(objects[id])?104:40)));
 }
 function trayScale(actor){
  if(actor.view.startsWith('profile'))return .58;
  return actor.view==='front'?1:.82;
 }
 function trayPose(node,actor){
  const l=rig.shoulder(sceneCanvas,node,-1),r=rig.shoulder(sceneCanvas,node,1);
  const profile=actor.view.startsWith('profile'),dir=actor.view.toLowerCase().includes('right')?1:-1;
  const scale=trayScale(actor);
  return [scale,0,0,1,(l.x+r.x)/2+(profile?dir*42:actor.view==='front'?0:dir*14),(l.y+r.y)/2+.48*r.radius];
 }
 function hands(node,actor,anchor,target,amount,closed){
  if(amount<=0)return;
  const scale=trayScale(actor);
  for(const side of anchor==='bothHands'?[-1,1]:[anchor==='leftHand'?-1:1]){
   const origin=rig.hand(sceneCanvas,node,side);
   const dx=anchor==='bothHands'?side*66*scale:0;
   const arc=closed&&anchor!=='bothHands'&&Math.abs(origin.x-target.x)>40?16:5;
   const goal=rig.move(origin,{x:target.x+dx,y:target.y},amount,arc);
   sceneWithState(actor,()=>anchor==='bothHands'?rig.reach(sceneCanvas,node,side,goal,actor.view.startsWith('profile')?1:-1,closed):rig.guidedReach(sceneCanvas,node,side,goal,closed));
  }
 }
 function handle(o,open){
  const m=world(o.id);
  return {x:m[4]+m[0]*(o.hinge||1)*(-85+26*open),y:m[5]-235};
 }
 function action(kind,id,actorId,anchor,table){
  const o=objects[id],i=scene.cast.findIndex(a=>a.entityId===actorId),node=scene.nodes[i],actor=scene.cast[i];
  if(!o||!node||!isHand(anchor))return false;
  if(daily||passing||drinking||moving){status('Let the current action finish first.');return false}
  if(!['door','eat'].includes(kind)&&both(o)&&actor.view!=='front'){status('Face forward to pick up or set down a wide tray.');return false}
  const held=o.parent?.entity===actorId&&o.parent.anchor===anchor;
  const grip=assets[o.asset].grip||[0,0];
  const joint=rig.shoulder(sceneCanvas,node,anchor==='leftHand'?-1:1);
  let target,slot;
  if(kind==='pick'){
   if((o.parent&&o.parent.anchor!=='surface')||!compatible(id,actorId,anchor))return false;
   const m=world(id);target={x:m[4]+grip[0],y:m[5]+grip[1]};
  }else if(kind==='place'){
   if(!held||!objects[table]||!compatible(id,table,'surface'))return false;
   const m=A.multiply(world(table),objects[table].anchors.surface);
   const x=both(o)?trayPose(node,actor)[4]:joint.x;
   slot=slots(id,table).sort((a,b)=>Math.abs(m[4]+a-x)-Math.abs(m[4]+b-x))[0];
   if(slot===undefined){status('Make space on the surface first.');return false}
   target={x:m[4]+slot+grip[0],y:m[5]+grip[1]};
  }else if(kind==='door'){
   if(o.asset!=='door'||anchor!=='rightHand'||seats[actorId]||!free(actorId,anchor))return false;
   const dir=o.hinge||1;
   if(actor.view!==(dir===1?'profileRight':'profileLeft')||
      (handle(o,0).x-joint.x)*dir<joint.radius*.64){
    status('Stand beside the door in profile with the handle ahead of the near hand.');return false;
   }
   target=handle(o,+!!o.open);
  }else if(kind==='eat'){
   if(!held||o.asset!=='apple'||o.bitten)return false;
  }else return false;
  if(target){
   const targets=kind==='door'?[target,handle(o,+!o.open)]:[target];
   for(const side of both(o)?[-1,1]:[anchor==='leftHand'?-1:1]){
    const s=rig.shoulder(sceneCanvas,node,side);
    const dx=both(o)?side*66*trayScale(actor):0;
    if(targets.some(p=>Math.hypot(p.x+dx-s.x,p.y-s.y-9)>s.radius)){
     status('Out of reach. Move the object closer to the hand or choose a higher surface.');return false;
    }
   }
  }
  pauseScene();
  daily={kind,id,actor,node,anchor,table,slot,target,source:o.parent,start:performance.now(),done:false};
  status('Playing action…');animate();return true;
 }
 function poseDaily(){
  const d=daily,{kind,id,actor,node,anchor,table,slot,target}=d,o=objects[id];
  const u=Math.min(1,(performance.now()-d.start)/(kind==='eat'?2200:1650));
  const phase=(a,b)=>rig.phase(u,a,b);
  if(!o||!scene.nodes.includes(node)||o.parent!==d.source||
     (kind==='place'&&!d.done&&(!objects[table]||!slots(id,table).includes(slot)))||
     (table&&!objects[table])||!free(actor.entityId,anchor,id)){
   daily=null;status('Action interrupted.');return;
  }
  const el=sceneCanvas.querySelector('[data-entity="'+id+'"]');
  if(kind==='door'){
   const swing=phase(.27,.73);
   const open=o.open?1-swing:swing;
   el.querySelector('[data-leaf]').setAttribute('transform',doorTransform(o,open));
   hands(node,actor,anchor,handle(o,open),phase(0,.27)-phase(.73,1),u>.22&&u<.78);
   if(u===1)o.open=!o.open;
  }else if(kind==='eat'){
   sceneWithState(actor,()=>{
    const p=reactionPose('idle',u*2.2);
    const nod=phase(.10,.4)-phase(.55,.85);
    const facing=actor.view==='profileLeft'?-1:actor.view==='profileRight'?1:0;
    p.y+=53*nod;p.angle+=(facing||1)*6*nod;
    p.x+=(facing?12*facing:anchor==='rightHand'?32:-32)*nod;
    p.gazeY=9*nod;
    Object.assign(p,UmtoMotion.speechPose(['closed','closed','closed','O','A','closed','MBP','O','MBP','O','MBP','closed'],u,11));
    paintCharacterFrame(node,p,p.body);
   });
   const m=node.layers.mouthGroup.getBoundingClientRect();
   const lip=new DOMPoint(m.left+m.width/2,m.top+m.height/2).matrixTransform(sceneCanvas.getScreenCTM().inverse());
   const profile=actor.view==='profileRight'?1:actor.view==='profileLeft'?-1:0;
   hands(node,actor,anchor,{x:lip.x+profile*12,y:lip.y+44-Math.abs(profile)*6-o.transform[5]},phase(0,.36)-phase(.52,.9),true);
   if(u>=.43)o.bitten=true;
  }else{
   if(!d.done&&u>=.5){
    if(kind==='pick')snap(id,actor.entityId,anchor);
    else{snap(id,table,'surface');o.transform[4]=slot}
    d.source=o.parent;d.done=true;inspect();
   }
   hands(node,actor,anchor,target,phase(0,.46)-phase(.54,1),kind==='pick'?u>.42:u<.58);
  }
  if(u===1){daily=null;inspect();status('Action complete.');save()}
 }
 const doorTransform=(o,open)=>`scale(${o.hinge||1} 1) translate(95 0) scale(${1-26/180*open} 1) translate(-95 0)`;
 let passing=null;
 function pass(id,to,anchor){
  const o=objects[id],source=o?.parent;
  if(!source||!['leftHand','rightHand'].includes(source.anchor)||!['leftHand','rightHand'].includes(anchor)||
    to===source.entity||!compatible(id,to,anchor)||passing||drinking||daily)return false;
  const rig=UmtoInteraction;
  const pair=[source,{entity:to,anchor}].map(p=>{
   const i=scene.cast.findIndex(a=>actorId(a)===p.entity);
   if(i<0)return null;
   const node=scene.nodes[i],side=p.anchor==='leftHand'?-1:1;
   return {node,side,actor:scene.cast[i],joint:rig.shoulder(sceneCanvas,node,side)};
  });
  if(pair.some(p=>!p))return false;
  const [a,b]=pair.map(p=>p.joint);
  const meet=rig.move(a,b,a.radius/(a.radius+b.radius));
  meet.y+=35;
  if(pair.some(({joint})=>Math.hypot(meet.x-joint.x,meet.y-joint.y)>joint.radius*.98)){
   status('Move the characters closer or choose their nearer hands.');return false;
  }
  pauseScene();
  passing={id,to,anchor,source,pair,meet,start:performance.now(),given:false};
  status('Passing '+assets[o.asset].label+'…');animate();return true;
 }
 function posePass(){
  const {id,to,anchor,source,pair,meet,start,given}=passing;
  const o=objects[id],t=Math.min(1,(performance.now()-start)/1800);
  if(!o||pair.some(p=>!scene.nodes.includes(p.node))||o.parent?.entity!==(given?to:source.entity)||
     o.parent?.anchor!==(given?anchor:source.anchor)||(!given&&!compatible(id,to,anchor))){
   passing=null;return;
  }
  const rig=UmtoInteraction;
  const rests=pair.map(p=>rig.hand(sceneCanvas,p.node,p.side));
  const pose=rig.transfer(rests[0],rests[1],meet,t);
  if(!given&&pose.owner==='receiver'){
   snap(id,to,anchor);passing.given=true;save();inspect();
  }
  for(const [i,p] of pair.entries()){
   const amount=i?pose.receiver:pose.giver;
   const holds=i===Number(passing.given);
   const target=holds?pose.point:rig.move(rests[i],meet,amount);
   const dx=(meet.x-p.joint.x)*p.side*(p.actor.view==='profileRight'?-1:1);
   if(amount>0)sceneWithState(p.actor,()=>rig.reach(sceneCanvas,p.node,p.side,target,dx>0?-1:1,holds||amount>.8));
  }
  if(t===1){passing=null;status('Passed to the other character.');save()}
 }
 function drink(actor,prop){if(passing||daily)return;pauseScene();drinking={actor,prop,start:performance.now()};animate();}
 function ride(prop){if(daily)return;pauseScene();const o=objects[prop];moving={prop,start:performance.now(),x:o.transform[4],y:o.transform[5]};animate();}
 function animate(){if(animation)return;function tick(now){animation=0;paintScene(scene.elapsed);if(drinking||moving||passing||daily)animation=requestAnimationFrame(tick);else save();}animation=requestAnimationFrame(tick);}
 function seatedLegs(node,actor,prop){
  const lower=node.svg.querySelector('[data-lower-body]');if(lower)lower.setAttribute('display','none');
  const pelvis=node.svg.querySelector('[data-rig-pelvis]');if(pelvis)pelvis.setAttribute('display','none');
  const shape=node.svg.querySelector('[data-body-shape] > g');if(!shape)return;
  const group=document.createElementNS(NS,'g');group.dataset.seatedLegs='';
  const riding=isVehicle(prop.asset),c=actor.appearance.trouserColour||'#52645b',shoe=actor.appearance.shoeColour||'#e6dfce';
  const art=riding
   ?`<path d="M470 1390Q625 1365 770 1410Q870 1450 928 1575L1015 1745L925 1795L836 1645Q795 1580 680 1550L495 1500Z" fill="${c}"/><path d="M930 1765L1018 1744L1100 1805Q1120 1837 1080 1847H920Z" fill="${shoe}"/>`
   :`<path d="M490 1395Q575 1380 635 1430L626 1490Q570 1530 525 1610L508 1835H403L405 1630Q407 1532 438 1480Z" fill="${c}"/><path d="M630 1430Q715 1380 793 1400L837 1490Q878 1545 865 1640L857 1835H745L735 1625Q733 1555 675 1525Z" fill="${c}"/><path d="M412 1822H514L544 1873Q547 1903 518 1908H365Q343 1886 371 1861Z M748 1822H853L895 1863Q922 1899 882 1908H727Z" fill="${shoe}"/><path d="M518 1565Q506 1588 506 1612M775 1565Q796 1580 799 1610" stroke="#43505b" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // Use the same shared body outline: no per-limb filter changes.
  group.innerHTML=bodySurfaceSvg(art,cameraDirections[actor.view]||0);shape.insertBefore(group,shape.firstChild);
 }
 // Hands can perform actions in all poses. A held item wins over the seat's default hand gesture.
 function poseHeldHands(node,id,prop,poses,hands){
  const held=Object.values(objects).filter(o=>o.parent?.entity===id&&['leftHand','rightHand'].includes(o.parent.anchor));
  for(const o of held){
   const side=o.parent.anchor==='leftHand'?-1:1,which=side===-1?'left':'right';
   const carrying=point(node.svg,side===-1?510:780,prop&&isVehicle(prop.asset)?1125:1245);
   if(prop)poses[which]=reach(node,side,carrying);
   else poses[which]=[-10,-95,0];
   hands[which]={pose:'fist',view:prop&&isVehicle(prop.asset)?'edge':'palm'};
   if(drinking?.actor===id&&drinking.prop===o.id){
    const t=Math.min(1,(performance.now()-drinking.start)/2400),lift=Math.sin(t*Math.PI);
    const rect=node.layers.mouthGroup.getBoundingClientRect();
    const mouth=new DOMPoint(rect.x+rect.width/2,rect.y+rect.height/2).matrixTransform(sceneCanvas.getScreenCTM().inverse());
    const rim=assets[o.asset].rim||[-28,-43];
    const wrist=node.svg.querySelector(`[data-rig-arm="${side}"] [data-rig-wrist]`);
    const rest=prop?carrying:point(wrist,0,0);
    poses[which]=reach(node,side,{x:rest.x*(1-lift)+(mouth.x-rim[0])*lift,y:rest.y*(1-lift)+(mouth.y-rim[1]-11-o.transform[5])*lift});
    if(t>=1)drinking=null;
   }
  }
 }
 function poseScooterLegs(node,actor,prop){
  const foot=A.multiply(world(prop.id),prop.anchors.footrest),g=node.svg.querySelector('[data-seated-legs]');
  if(!g)return;
  const local=new DOMPoint(foot[4],foot[5]).matrixTransform(relative(g).inverse());
  if(!Number.isFinite(local.x)||!Number.isFinite(local.y))return;
  const x=local.x,y=local.y,kx=750+(x-750)*.36,ky=1570+(y-1570)*.23;
  const cloth=actor.appearance.trouserColour||'#52645b',shoe=actor.appearance.shoeColour||'#e6dfce';
  // Two overlapping bent legs: hips -> knees -> the vehicle's moving footrest.
  g.innerHTML=`<path d="M500 1395Q615 1370 745 1420Q820 1455 ${kx} ${ky-22}Q${kx+40} ${ky+22} ${x-58} ${y-45}L${x-102} ${y-3}Q${kx-12} ${ky+80} 605 1547L477 1480Z" fill="${cloth}"/><path d="M586 1415Q685 1388 787 1452Q835 1472 ${kx+24} ${ky-8}Q${kx+72} ${ky+35} ${x+4} ${y-31}L${x-53} ${y+10}Q${kx+12} ${ky+91} 637 1552L578 1483Z" fill="${cloth}"/><path d="M${x-100} ${y-31}Q${x-45} ${y-63} ${x+10} ${y-34}L${x+65} ${y+1}Q${x+78} ${y+22} ${x+40} ${y+25}H${x-100}Z" fill="${shoe}"/>`;
 }
 // The far sleeve normally sits behind the torso. Move its rendering
 // forward while the forearm crosses the chest, keeping one live rig.
 function overlap(node,actor){
  const previous=node.svg.querySelector('[data-held-sleeve]');
  if(previous){
   previous.remove();
   node.svg.querySelector('[data-hidden-sleeve]')?.removeAttribute('visibility');
   node.svg.querySelector('[data-hidden-sleeve]')?.removeAttribute('data-hidden-sleeve');
  }
  const side=actor.view==='right'?1:actor.view==='left'?-1:0;
  if(!side)return;
  const anchor=side===1?'rightHand':'leftHand';
  if(!Object.values(objects).some(o=>o.parent?.entity===actor.entityId&&o.parent.anchor===anchor)&&
     !(daily?.node===node&&daily.anchor===anchor))return;
  const arm=node.layers.torso.querySelector('[data-rig-arm="'+side+'"]');
  const use=document.createElementNS(NS,'use');
  arm.id=node.prefix+'reaching'+side;
  arm.parentNode.dataset.hiddenSleeve='';
  arm.parentNode.setAttribute('visibility','hidden');
  use.dataset.heldSleeve='';
  use.setAttribute('href','#'+arm.id);
  const m=node.svg.getScreenCTM().inverse().multiply(arm.parentNode.getScreenCTM());
  use.setAttribute('transform',transform(matrix(m)));
  node.layers.torso.after(use);
 }
 function poseAttachments(seconds){
  if(drinking&&(!objects[drinking.prop]||objects[drinking.prop].parent?.entity!==drinking.actor||performance.now()-drinking.start>2500))drinking=null;
  if(moving){const t=Math.min(1,(performance.now()-moving.start)/2600),o=objects[moving.prop];if(!o)moving=null;else{o.transform[4]=moving.x+Math.min(260,1040-moving.x)*(t*t*(3-2*t));o.transform[5]=moving.y-Math.sin(t*Math.PI)*3;if(t>=1)moving=null;}}
  scene.nodes.forEach((node,i)=>{
   const actor=scene.cast[i],id=actorId(actor),meta=actors[id]||{},prop=objects[seats[id]];
   if(Number.isFinite(meta.x))node.svg.setAttribute('x',meta.x);
   if(Number.isFinite(meta.y))node.svg.setAttribute('y',meta.y);
   sceneWithState(actor,()=>{
    if(prop){
     if(!node.svg.querySelector('[data-seated-legs]'))seatedLegs(node,actor,prop);
     const seat=A.multiply(world(prop.id),prop.anchors.seat),shape=node.svg.querySelector('[data-body-shape]');
     const pelvis=point(shape||node.svg,bodyCameraX(627,cameraDirections[actor.view]||0),1450);
     node.svg.setAttribute('x',Number(node.svg.getAttribute('x'))+seat[4]-pelvis.x);
     node.svg.setAttribute('y',Number(node.svg.getAttribute('y'))+seat[5]-pelvis.y);
     const poses={},hands={};
     if(isVehicle(prop.asset)){
      // Independently pose the arms: no artificial merging of shoulder sockets.
      const m=A.multiply(world(prop.id),prop.anchors.handlebar),target={x:m[4],y:m[5]-14};
      poses.left=reach(node,-1,{x:target.x-14,y:target.y+9});
      poses.right=reach(node,1,{x:target.x+6,y:target.y+3});
      hands.left={pose:'fist',view:'edge'};
      hands.right={pose:'fist',view:'edge'};
      poseScooterLegs(node,actor,prop);
     }else{
      // Rest the forearms over the seated thighs, rather than leaving the arms upright.
      poses.left=reach(node,-1,point(node.svg,498,1470));
      poses.right=reach(node,1,point(node.svg,755,1470));
      hands.left={pose:'relaxed',view:'back'};
      hands.right={pose:'relaxed',view:'back'};
     }
     poseHeldHands(node,id,prop,poses,hands);
     setBodyArmPose(poses,hands,node.scope);
    }else{
     const held=Object.values(objects).some(o=>o.parent?.entity===id&&['leftHand','rightHand'].includes(o.parent.anchor));
     if(held){
      const poses={left:[-3,0,0],right:[-3,0,0]},hands={};
      poseHeldHands(node,id,null,poses,hands);
      setBodyArmPose(poses,hands,node.scope);
     }
    }
    for(const el of node.svg.querySelectorAll('[data-hand-action]'))remapSceneRefs(el,node.prefix);
   });
  });
  for(const [i,actor] of scene.cast.entries()){
   if(!seats[actor.entityId])for(const o of Object.values(objects)){
    if(o.parent?.entity!==actor.entityId||!isHand(o.parent.anchor)||both(o)||drinking?.prop===o.id)continue;
    const node=scene.nodes[i],side=o.parent.anchor==='leftHand'?-1:1;
    const s=rig.shoulder(sceneCanvas,node,side);
    const dir=actor.view==='profileRight'?1:actor.view==='profileLeft'?-1:0;
    hands(node,actor,o.parent.anchor,{x:s.x+(dir?dir*.61:-side*.36)*s.radius,y:s.y+.35*s.radius},1,true);
   }
   if(Object.values(objects).some(o=>o.parent?.entity===actor.entityId&&o.parent.anchor==='bothHands')){
    const node=scene.nodes[i],m=trayPose(node,actor);
    hands(node,actor,'bothHands',{x:m[4],y:m[5]},1,true);
   }
  }
  if(daily)poseDaily();
  if(passing)posePass();
  scene.nodes.forEach((node,i)=>overlap(node,scene.cast[i]));
  updateAnchors();renderObjects(seconds);
 }
 const basePaint=paintScene;paintScene=function(seconds){basePaint(seconds);if(active)poseAttachments(seconds);};
 const baseLayout=layoutSceneActors;layoutSceneActors=function(){baseLayout();if(active)poseAttachments(scene.elapsed);};
 const baseRebuild=rebuildSceneCast;rebuildSceneCast=function(){normalize();baseRebuild();scene.nodes.forEach((n,i)=>{n.svg.dataset.entity=actorId(scene.cast[i]);n.svg.setAttribute('tabindex','0');});poseAttachments(scene.elapsed);drawObjects();};
 const baseBackground=drawSceneBackground;drawSceneBackground=function(){const changed=active!==scene.location;loadLocation();baseBackground();if(changed&&scene.nodes.length){drawSceneCastControls();rebuildSceneCast();}inspect();};
 const basePersist=persistScene;persistScene=function(){basePersist();save();};
 // Detach children before the old character removal handler drops their rig.
 const baseControls=drawSceneCastControls;drawSceneCastControls=function(){baseControls();for(const [i,card] of [...document.querySelectorAll('.scene-cast-card')].entries()){
  const a=scene.cast[i];actorId(a);const facing=card.querySelector('select[aria-label^="Facing"]');if(facing)facing.disabled=!!seats[a.entityId];const remove=card.querySelector('.scene-cast-top button'),old=remove.onclick;remove.onclick=()=>{for(const o of Object.values(objects))if(o.parent?.entity===a.entityId)detach(o.id);old();};
  const slider=card.querySelector('input[type="range"]'),oldSlide=slider.oninput;slider.oninput=()=>{actors[a.entityId]||={};actors[a.entityId].x=null;actors[a.entityId].y=null;oldSlide();};
 }};
 // Resolve the live pelvis in canvas coordinates, not the character SVG's top-left corner.
 function actorHip(id){
  const index=scene.cast.findIndex(a=>actorId(a)===id),node=scene.nodes[index];
  if(!node)return null;
  const actor=scene.cast[index],shape=node.svg.querySelector('[data-body-shape]');
  return point(shape||node.svg,bodyCameraX(627,cameraDirections[actor.view]||0),1450);
 }
 function seatPoint(prop){
  const o=objects[prop];if(!o?.anchors.seat)return null;
  const matrix=A.multiply(world(prop),o.anchors.seat);
  return {x:matrix[4],y:matrix[5]};
 }
 // A seat is an area, not a tiny point. Dropping either the actor or the furniture works.
 function seatScore(actor,prop,release,draggingActor){
  if(!seatAvailable(actor,prop))return Infinity;
  const hip=actorHip(actor),seat=seatPoint(prop);
  if(!hip||!seat)return Infinity;
  const halfWidth=objects[prop].asset==='sofa'?225:185,halfHeight=190;
  const score=(p,xPad=0,yPad=0)=>Math.hypot((p.x-seat.x)/(halfWidth+xPad),(p.y-seat.y)/(halfHeight+yPad));
  // Dragging a person by their head must still count if the pointer lands on the seat.
  return draggingActor&&release?Math.min(score(hip),score(release,0,35)):score(hip);
 }
 function nearestSeat(actor,release){
  let best=null;
  for(const o of Object.values(objects)){
   const score=seatScore(actor,o.id,release,true);
   if(score<1.15&&(!best||score<best.score))best={actor,prop:o.id,score};
  }
  return best;
 }
 function nearestActor(prop){
  let best=null;
  for(const actor of scene.cast){
   const id=actorId(actor),score=seatScore(id,prop,null,false);
   if(score<1.15&&(!best||score<best.score))best={actor:id,prop,score};
  }
  return best;
 }
 function showTargets(id){
  const entities=all(),isProp=!!objects[id];
  if(isProp&&objects[id].anchors.seat){
   for(const actor of scene.cast){const actorID=actorId(actor);if(!seatAvailable(actorID,id))continue;const hip=actorHip(actorID);if(!hip)continue;
    const ring=document.createElementNS(NS,'circle');
    for(const [k,v] of Object.entries({cx:hip.x,cy:hip.y,r:28,fill:'#e9fff2',stroke:'#349b6a','stroke-width':3,opacity:.85}))ring.setAttribute(k,v);guides.append(ring);
   }
  }
  for(const [parent,en] of Object.entries(entities))for(const [anchor,local] of Object.entries(en.anchors||{})){
   const valid=isProp?compatible(id,parent,anchor):anchor==='seat'&&seatAvailable(id,parent);if(!valid)continue;
   const m=A.multiply(A.world(entities,parent),local),circle=document.createElementNS(NS,'circle');
   for(const [k,v] of Object.entries({cx:m[4],cy:m[5],r:anchor==='seat'?27:17,fill:'#e9fff2',stroke:'#349b6a','stroke-width':3,opacity:.85}))circle.setAttribute(k,v);guides.append(circle);
  }
 }
 // Give a handheld prop to someone by dropping anywhere over their upper body.
 // Exact wrist snapping still takes priority; this handles the intuitive "give cup" gesture.
 function characterDropTarget(id,release){
  const o=objects[id];if(!o||!assets[o.asset].tags.includes('handheld'))return null;
  let best=null;
  scene.cast.forEach((actor,i)=>{
   const actorID=actorId(actor),node=scene.nodes[i];if(!node)return;
   const points=[[627,750],[627,1120],[627,1440]].map(([x,y])=>point(node.svg,x,y));
   const bodyDistance=Math.min(...points.map(p=>Math.hypot(release.x-p.x,release.y-p.y)));
   if(bodyDistance>145)return;
   const anchors=both(o)?['bothHands']:assets[o.asset].tags.includes('wearable')?['shoulder','rightHand','leftHand']:['rightHand','leftHand'];
   for(const anchor of anchors){
    if(!compatible(id,actorID,anchor))continue;
    const wrist=actors[actorID]?.anchors?.[anchor];
    if(!wrist)continue;
    const distance=Math.hypot(release.x-wrist[4],release.y-wrist[5]);
    const score=bodyDistance+distance*.15+(anchor==='shoulder'?0:2);
    if(!best||score<best.score)best={parent:actorID,anchor,score};
   }
  });
  return best;
 }
 function canvasPoint(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(sceneCanvas.getScreenCTM().inverse());}
 sceneCanvas.addEventListener('pointerdown',e=>{
  const el=e.target.closest('[data-entity]');if(!el)return;daily=null;pauseScene();selected=el.dataset.entity;inspect();selection();const p=canvasPoint(e);const o=objects[selected];
  
  const start=o?world(selected):[1,0,0,1,Number(el.getAttribute('x')),Number(el.getAttribute('y'))];drag={id:selected,start,p,moved:false};sceneCanvas.setPointerCapture(e.pointerId);e.preventDefault();
 });
 sceneCanvas.addEventListener('pointermove',e=>{if(!drag)return;const p=canvasPoint(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y;if(Math.hypot(dx,dy)>4&&!drag.moved){drag.moved=true;if(objects[drag.id]?.parent)detach(drag.id);if(seats[drag.id])stand(drag.id);}if(!drag.moved)return;const o=objects[drag.id];
  if(o){o.transform=[...drag.start];o.transform[4]=Math.max(20,Math.min(1260,drag.start[4]+dx));o.transform[5]=Math.max(30,Math.min(780,drag.start[5]+dy));}
  else{actors[drag.id]||={};actors[drag.id].x=drag.start[4]+dx;actors[drag.id].y=drag.start[5]+dy;}
  paintScene(scene.elapsed);showTargets(drag.id);
 });
 function drop(e){
  if(!drag)return;
  const d=drag;drag=null;
  if(sceneCanvas.hasPointerCapture(e.pointerId))sceneCanvas.releasePointerCapture(e.pointerId);
  if(d.moved){
   if(objects[d.id]){
    const o=objects[d.id];
    if(o.anchors.seat){
     // Furniture can be dragged to the character as well as the other way around.
     if(!Object.values(seats).includes(d.id)){const target=nearestActor(d.id);if(target)sit(target.actor,target.prop);}
    }else{
     const m=world(d.id),entities=all();let best=null;
     for(const [parent,en] of Object.entries(entities))for(const [anchor,local] of Object.entries(en.anchors||{}))if(compatible(d.id,parent,anchor)){
      const target=A.multiply(A.world(entities,parent),local),distance=Math.hypot(m[4]-target[4],m[5]-target[5]);
      if(distance<100&&(!best||distance<best.distance))best={parent,anchor,distance};
     }
     if(!best)best=characterDropTarget(d.id,canvasPoint(e));
     if(best)attach(d.id,best.parent,best.anchor);
    }
   }else{
    const target=nearestSeat(d.id,canvasPoint(e));
    if(target)sit(target.actor,target.prop);
   }
  }
  save();inspect();selection();
 }
 sceneCanvas.addEventListener('pointerup',drop);sceneCanvas.addEventListener('pointercancel',()=>{drag=null;save();});
 sceneCanvas.addEventListener('keydown',e=>{const el=e.target.closest('[data-entity]');if(!el)return;selected=el.dataset.entity;if(e.key==='Enter'||e.key===' '){e.preventDefault();inspect();selection();}if(e.key==='Escape'){selected=null;inspect();selection();}if(e.key==='Delete'&&objects[selected])remove(selected);if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();pauseScene();const dx=e.key==='ArrowLeft'?-10:e.key==='ArrowRight'?10:0,dy=e.key==='ArrowUp'?-10:e.key==='ArrowDown'?10:0;if(objects[selected]){if(objects[selected].parent)detach(selected);objects[selected].transform[4]+=dx;objects[selected].transform[5]+=dy;}else{if(seats[selected])stand(selected);actors[selected]||={};actors[selected].x=Number(el.getAttribute('x'))+dx;actors[selected].y=Number(el.getAttribute('y'))+dy;}paintScene(scene.elapsed);save();}});
 // Selection guides are editor-only and never appear in picture/SVG exports.
 for(const id of ['sceneSaveSvg','sceneSaveImage']){const b=document.getElementById(id),old=b.onclick;b.onclick=()=>{guides.replaceChildren();old();requestAnimationFrame(selection);};}
 window.UmtoSceneProps={add,attach,detach,action,pass,sit,stand,remove,world,save,drink,ride,getState:()=>({objects,actors,seats,active}),select:id=>{selected=id;inspect();selection();}};
})();

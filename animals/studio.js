(() => {
'use strict';
const base=new URL('./',document.currentScript.src),NS='http://www.w3.org/2000/svg';
const catalog=window.UmtoAnimalCatalog,rigs=window.UmtoAnimalRigs;
const svgEl=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
if(!catalog||!rigs)return;
const cache=new Map();
const sourceURL=file=>{const url=new URL(file,base),version=catalog.find(e=>e.file===file||(e.rig==='sheep'&&file.startsWith('sheep/')))?.sourceVersion;if(version)url.searchParams.set('v',version);return url;};
async function source(file){
 if(!cache.has(file))cache.set(file,fetch(sourceURL(file),{cache:'no-cache'}).then(async response=>{
  if(!response.ok)throw Error('Unable to load '+file);
  const raw=await response.text(),doc=new DOMParser().parseFromString(raw,'image/svg+xml');
  if(doc.querySelector('parsererror')||doc.documentElement.localName!=='svg')throw Error('Invalid SVG: '+file);
  return {raw,doc};
 }).catch(e=>{cache.delete(file);throw e;}));
 return cache.get(file);
}
const palettes={
 goat:{'--goat-coat':'#f4e4c8','--goat-shade':'#d7b994','--goat-accent':'#fff8e2','--goat-outline':'#a58a6d','--goat-light':'#fff5db','--goat-head-light':'#fff9e7','--goat-head':'#f6e4c7','--goat-head-shade':'#dfbf9b','--goat-collar':'#ab6379'},
 monkey:{'--monkey-fur':'#bc8b58','--monkey-edge':'#80563d','--monkey-light':'#ecd0a7'},
 mouse:{'--coat':'#c6a083','--edge':'#8a716b','--light':'#edd0a9','--ear':'#da9fa1','--tail':'#b68b8e'}
};
function addDefs(defs,doc){
 const original=doc.querySelector('defs');
 for(const child of original?.children||[])if(!child.id||![...defs.children].some(n=>n.id===child.id))defs.append(document.importNode(child,true));
}
async function makeModel(entry){
 const {doc}=await source(entry.file),drawing=svgEl('svg',{viewBox:'-260 -260 520 520',role:'img','aria-label':entry.name,'preserveAspectRatio':'xMidYMid meet'});
 const defs=svgEl('defs'),frame=svgEl('g'),actorLayer=svgEl('g');drawing.append(defs,frame);frame.append(actorLayer);addDefs(defs,doc);
 let root;
 if(entry.rig==='sheep'){
  for(const [file,id] of [['sheep/wool.svg','sheep-wool'],['sheep/leg.svg','sheep-leg'],['sheep/face.svg','sheep-face']]){const {doc:d}=await source(file);addDefs(defs,d);defs.append(document.importNode(d.getElementById(id),true));}
  const copy=(id,attrs)=>{const node=[...defs.children].find(e=>e.id===id).cloneNode(true);node.removeAttribute('id');for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);return node;};
  root=svgEl('g',{id:'sheep'});for(let i=0;i<4;i++)root.append(copy('sheep-leg',{'data-leg':''}));root.append(copy('sheep-wool',{'data-sheep-body':''}),copy('sheep-face',{'data-head':''}));
 }else{
  const found=doc.getElementById(entry.root);if(!found)throw Error('Missing rig root '+entry.root);
  root=document.importNode(found,true);
 }
 // Remove scene placement while retaining original internal limb/face transforms.
 root.removeAttribute('transform');root.setAttribute('opacity','1');root.setAttribute('visibility','visible');
 for(const [key,value] of Object.entries(palettes[entry.palette]||{})){root.style.setProperty(key,value);defs.style.setProperty(key,value);drawing.style.setProperty(key,value);}
 actorLayer.append(root);
 const parts=Object.fromEntries([...drawing.querySelectorAll('[id]')].map(n=>[n.id,n]));
 const object={entry,drawing,frame,actorLayer,root,parts,box:null,error:null};
 try{if(typeof rigs[entry.rig]!=='function')throw Error('Motion rig not loaded: '+entry.rig+'. Refresh the studio to load the latest scripts.');rigs[entry.rig](parts,root,'idle',200);}catch(e){object.error=e;console.warn('Animal rig preview unavailable:',entry.name,e.message);}
 return object;
}
function boxFor(object,motion='idle'){
 const bounds=object.entry.motionBounds?.[motion];
 if(bounds){const [x,y,width,height]=bounds;object.box={cx:x+width/2,cy:y+height/2,width,height};return object.box;}
 let b;try{b=object.actorLayer.getBBox();}catch{}
 if(!b||!Number.isFinite(b.width)||b.width<=0||b.height<=0)b={x:-160,y:-180,width:320,height:360};
 const cx=b.x+b.width/2,cy=b.y+b.height/2,pad=Math.max(b.width,b.height)*.16+8;
 object.box={cx,cy,width:b.width+pad*2,height:b.height+pad*2};return object.box;
}
function viewFor(object,scale=1,flipped=false){
 const b=object.box||boxFor(object);object.frame.setAttribute('transform',flipped?'translate('+(2*b.cx)+' 0) scale(-1 1)':'');
 object.drawing.setAttribute('viewBox',[b.cx-b.width/2/scale,b.cy-b.height/2/scale,b.width/scale,b.height/scale].join(' '));
}
const labels={idle:'Idle',walk:'Walk',crawl:'Crawl',trot:'Trot',climb:'Climb uphill',strut:'Strut',run:'Run',charge:'Charge',headbutt:'Headbutt',threat:'Lower head',paw:'Paw ground',stalk:'Stalk',pounce:'Pounce',play:'Play bow',talk:'Talk',roar:'Roar',bellow:'Bellow',howl:'Howl',sleep:'Sleep',curl:'Curl into ball',defend:'Raise quills',dig:'Dig',root:'Root',groom:'Groom',sniff:'Sniff',alert:'Alert',sting:'Sting pose',feed:'Feed',nibble:'Nibble',peck:'Peck',crow:'Crow',flap:'Flap wings',forage:'Forage',fish:'Fish',call:'Call',croak:'Croak',sing:'Sing',songflight:'Song flight',cluck:'Cluck',bark:'Bark',bray:'Bray',bleat:'Bleat',moo:'Moo',grunt:'Grunt',pant:'Pant',fly:'Fly',flush:'Burst flight',hover:'Hover',land:'Land',unfold:'Open wings',open:'Open shell',close:'Close shell',snap:'Snap shut',retract:'Retract into shell',emerge:'Emerge',hide:'Hide and emerge',glide:'Glide',soar:'Soar',bank:'Bank',swoop:'Swoop',perch:'Perch',graze:'Graze',ruminate:'Chew cud','trunk-lift':'Raise trunk',sit:'Sit',kneel:'Kneel',hang:'Hang',spin:'Spin silk',rest:'Rest wings',swim:'Swim',dart:'Dart',leap:'Leap',breach:'Breach',spout:'Spout',dive:'Dive',turn:'Turn',hop:'Hop',jump:'Jump',slither:'Slither',display:'Display fan',wave:'Wave',pinch:'Pinch',sway:'Sway'};
window.UmtoAnimalPlayer=Object.freeze({
 catalogue:catalog,
 label:mode=>labels[mode]||mode,
 create:makeModel,
 pose(model,motion,milliseconds){
  if(!model.error)rigs[model.entry.rig](model.parts,model.root,motion,milliseconds);
 }
});
// The character bridge shares the renderer without mounting the standalone library.
if(new URLSearchParams(location.search).has('missionBridge'))return;
const app=document.querySelector('.app'),switcher=app?.querySelector('.studio-switch'),portrait=app?.querySelector('.portrait'),customizer=app?.querySelector('.customizer');
if(!switcher||!portrait||!customizer)return;
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n;};
const tab=el('button',{id:'animalsMode',type:'button',role:'tab','aria-selected':'false','aria-controls':'animalLibrary'},'Animals & Birds');
switcher.insertBefore(tab,document.getElementById('customizeMode'));
const preview=el('section',{id:'animalPreviewPanel',hidden:'','aria-label':'Animal character preview'});
preview.innerHTML='<div class="animal-preview-head"><div><span class="animal-kicker">CHARACTER PREVIEW</span><h2 id="animalName">Sheru · Dog</h2></div><span id="animalRigBadge" class="animal-badge">SVG RIG</span></div><div id="animalCanvas" class="animal-canvas" aria-label="Selected animal artwork"></div><div class="animal-controls"><button type="button" id="animalPlay">Pause</button><button type="button" id="animalReset">Reset</button><label>Speed <select id="animalSpeed"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><label>Zoom <input id="animalZoom" type="range" min="65" max="170" value="100" aria-label="Zoom animal artwork"></label></div><div class="animal-view"><span>VIEW</span><button type="button" id="animalOriginal" aria-pressed="true">Original</button><button type="button" id="animalMirror" aria-pressed="false">Mirrored</button></div><p id="animalStatus" role="status" class="animal-status"></p><div id="animalMotions" class="animal-motions" role="group" aria-label="Animation previews"></div><div class="animal-exports"><button type="button" id="animalSave">Export current pose SVG</button><button type="button" id="animalSourceSave">Save source SVG</button></div><p class="animal-footnote">Motion previews are silent. Mirrored artwork is not a new front or three-quarter drawing.</p>';
portrait.append(preview);
const panel=el('section',{id:'animalLibrary',role:'tabpanel','aria-labelledby':'animalsMode',hidden:''});
panel.innerHTML='<div class="library-heading"><h2>Animals &amp; Birds</h2><p>Explore the reusable SVG library, select a character, and preview its existing rig.</p></div><label class="animal-search"><span>Search characters</span><input type="search" id="animalSearch" placeholder="Search dog, fox, crow…" autocomplete="off"></label><div class="animal-filters" id="animalFilters" role="group" aria-label="Filter by category"></div><div id="animalCount" class="animal-count"></div><div id="animalGrid" class="animal-grid" aria-label="Animal characters"></div><div id="animalDetails" class="animal-details"></div>';
customizer.append(panel);
const $=id=>document.getElementById(id);
const host=$('animalCanvas').attachShadow({mode:'open'});
host.innerHTML='<style>:host{display:block;min-height:0;height:100%}svg{display:block;width:100%;height:100%;overflow:hidden}</style>';
const thumbMount=el('div',{class:'animal-thumb-mount','aria-hidden':'true'});document.body.append(thumbMount);
const thumbRoot=thumbMount.attachShadow({mode:'open'});thumbRoot.innerHTML='<style>svg{width:260px;height:220px;display:block}</style>';
const thumbnails=new Map();
let active=false,selected=catalog[0],category='all',model=null,mode='idle',playing=false,mirror=false,zoom=1,time=0,last=0,raf=0,serial=0,thumbStarted=false;
let transition=null;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function capturePose(){const a=[];if(!model)return a;for(const el of [model.root,...model.root.querySelectorAll('[d],[transform]')])for(const key of ['d','transform']){const v=el.getAttribute(key);if(v!==null)a.push([el,key,v]);}return a;}
function frame(){
 if(!active||!model||model.error)return;
 try{rigs[selected.rig](model.parts,model.root,mode,time+200);if(transition){const weight=UmtoMotion.smooth(time/200);for(const [el,k,from] of transition){const to=el.getAttribute(k);if(to!==null)UmtoMotion.attr(el,k,UmtoMotion.interpolateAttribute(from,to,weight));}if(weight>=1)transition=null;}}catch(e){model.error=e;playing=false;$('animalStatus').textContent='Animation error: '+e.message+' — source SVG remains available.';console.warn(e);motionButtons();syncPlay();}
}
function tick(now){raf=0;if(!active||!playing||document.hidden)return;time+=last?Math.min(250,Math.max(0,now-last))*Number($('animalSpeed').value):0;last=now;frame();if(playing)raf=requestAnimationFrame(tick);}
function stop(){playing=false;last=0;if(raf)cancelAnimationFrame(raf);raf=0;syncPlay();}
function start(){if(!active||!model||model.error||selected.rig==='static')return;playing=true;last=0;syncPlay();if(!raf)raf=requestAnimationFrame(tick);}
function syncPlay(){$('animalPlay').textContent=playing?'Pause':'Play';$('animalPlay').disabled=!model||Boolean(model.error)||selected.rig==='static';}
function save(text,name){const url=URL.createObjectURL(new Blob([text],{type:'image/svg+xml'})),a=el('a',{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function details(){
 const d=$('animalDetails');d.replaceChildren(el('strong',{},selected.name),el('p',{},'Source: animals/'+selected.file));
 const link=el('a',{href:sourceURL(selected.file).href,target:'_blank',rel:'noopener'},'Open source SVG ↗');d.append(link);
 if(selected.rig==='sheep'){for(const file of ['sheep/leg.svg','sheep/face.svg'])d.append(el('a',{href:sourceURL(file).href,target:'_blank',rel:'noopener'},' · '+file.split('/')[1]));}
 if(Number.isInteger(selected.mission)){
  const mission=new URL('../little panth/mission-'+String(selected.mission).padStart(3,'0')+'/',base);
  d.append(el('a',{href:mission.href,target:'_blank',rel:'noopener',class:'animal-story'},'View character in its original story ↗'));
 }else d.append(el('p',{},'Reusable library character · not yet assigned to a story.'));
}
function motionButtons(){
 const box=$('animalMotions');box.replaceChildren();
 for(const m of selected.modes){const b=el('button',{type:'button','aria-pressed':String(m===mode)},labels[m]||m);b.disabled=!model||Boolean(model.error);if(b.disabled)b.title=model?.error?.message||'Character is still loading';b.onclick=()=>{transition=!reduced&&m!==mode?capturePose():null;mode=m;time=0;last=0;frame();if(model&&selected.motionBounds){boxFor(model,mode);viewFor(model,zoom,mirror);}motionButtons();start();};box.append(b);}
}
async function select(entry){
 selected=entry;const token=++serial;stop();model=null;transition=null;mode=reduced?'idle':(entry.defaultMode||'idle');time=0;mirror=false;zoom=1;$('animalZoom').value='100';$('animalOriginal').setAttribute('aria-pressed','true');$('animalMirror').setAttribute('aria-pressed','false');$('animalName').textContent=entry.name;$('animalStatus').textContent='Loading original SVG…';$('animalRigBadge').textContent=entry.rig==='static'?'STATIC SVG':'SVG RIG';$('animalSave').disabled=true;details();motionButtons();renderSelection();
 for(const n of [...host.querySelectorAll('svg')])n.remove();
 try{const object=await makeModel(entry);if(token!==serial||!active)return;model=object;host.append(model.drawing);frame();boxFor(model,mode);viewFor(model);$('animalSave').disabled=false;
 $('animalStatus').textContent=model.error?'Animation error: '+model.error.message:entry.rig==='static'?'Static source artwork. No separate motion rig is available.':'Original vector character · '+entry.modes.length+' preview '+(entry.modes.length===1?'mode':'modes');
 motionButtons();syncPlay();if(!reduced&&!model.error&&entry.rig!=='static')start();
 }catch(e){if(token===serial){$('animalStatus').textContent=e.message;syncPlay();}}
}
function renderSelection(){for(const b of $('animalGrid').querySelectorAll('[data-animal]'))b.setAttribute('aria-pressed',String(b.dataset.animal===selected.id));}
const filters=[['all','All'],['mammals','Mammals'],['birds','Birds'],['reptiles','Reptiles'],['amphibians','Amphibians'],['insects','Insects'],['arachnids','Arachnids'],['crustaceans','Crustaceans'],['molluscs','Molluscs'],['fish','Fish'],['nature','Nature']];
for(const [id,label] of filters){const b=el('button',{type:'button','data-filter':id,'aria-pressed':String(id==='all')},label);b.onclick=()=>{category=id;for(const item of $('animalFilters').children)item.setAttribute('aria-pressed',String(item.dataset.filter===id));renderGrid();};$('animalFilters').append(b);}
function renderGrid(){
 const q=$('animalSearch').value.trim().toLowerCase(),filtered=catalog.filter(e=>(category==='all'||category===e.category)&&(!q||(e.name+' '+e.file+' '+e.category).toLowerCase().includes(q)));
 $('animalCount').textContent=filtered.length+' of '+catalog.length+' character variants';const grid=$('animalGrid');grid.replaceChildren();
 for(const e of filtered){const b=el('button',{type:'button',class:'animal-card','data-animal':e.id,'aria-pressed':String(e.id===selected.id)}),image=el('div',{class:'animal-card-image'});const url=thumbnails.get(e.id);if(url)image.append(el('img',{src:url,alt:'',loading:'lazy'}));else image.append(el('span',{class:'animal-placeholder'},'SVG'));
 b.append(image,el('strong',{},e.name),el('small',{},e.category==='nature'?'Nature':e.category.charAt(0).toUpperCase()+e.category.slice(1)));b.onclick=()=>select(e);grid.append(b);}
 if(!filtered.length)grid.append(el('p',{class:'animal-empty'},'No characters match your search.'));
}
async function loadThumbs(){
 if(thumbStarted)return;thumbStarted=true;
 for(const e of catalog){
  try{const object=await makeModel(e);thumbRoot.append(object.drawing);boxFor(object);viewFor(object);const raw=new XMLSerializer().serializeToString(object.drawing);object.drawing.remove();const url=URL.createObjectURL(new Blob([raw],{type:'image/svg+xml'}));thumbnails.set(e.id,url);
   const b=[...$('animalGrid').querySelectorAll('[data-animal]')].find(n=>n.dataset.animal===e.id);if(b)b.querySelector('.animal-card-image').replaceChildren(el('img',{src:url,alt:'',loading:'lazy'}));
  }catch(err){console.warn('Thumbnail:',e.name,err.message);}
 }
}
$('animalSearch').addEventListener('input',renderGrid);
$('animalPlay').onclick=()=>playing?stop():start();
$('animalReset').onclick=()=>{transition=null;time=0;last=0;frame();};
$('animalZoom').oninput=()=>{zoom=Number($('animalZoom').value)/100;if(model)viewFor(model,zoom,mirror);};
function flip(value){mirror=value;$('animalOriginal').setAttribute('aria-pressed',String(!value));$('animalMirror').setAttribute('aria-pressed',String(value));if(model)viewFor(model,zoom,mirror);}
$('animalOriginal').onclick=()=>flip(false);$('animalMirror').onclick=()=>flip(true);
$('animalSave').onclick=()=>{if(model){const copy=model.drawing.cloneNode(true);const b=model.box;copy.setAttribute('viewBox',[b.cx-b.width/2,b.cy-b.height/2,b.width,b.height].join(' '));save(new XMLSerializer().serializeToString(copy),selected.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-pose.svg');}};
$('animalSourceSave').onclick=async()=>{const current=selected;try{const {raw}=await source(current.file);save(raw,current.file.split('/').join('-'));}catch(e){$('animalStatus').textContent=e.message;}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}else if(active&&playing&&!raf)raf=requestAnimationFrame(tick);});
const previousSwitch=switchStudioMode;
switchStudioMode=function(requested){
 if(requested==='animals'){
  if(active)return;
  previousSwitch('characters');active=true;libraryMode='animals';app.classList.add('animal-screen');preview.hidden=false;panel.hidden=false;
  for(const n of switcher.querySelectorAll('[role="tab"]'))n.setAttribute('aria-selected',String(n===tab));
  renderGrid();select(selected);loadThumbs();
 }else{
  active=false;++serial;stop();app.classList.remove('animal-screen');preview.hidden=true;panel.hidden=true;tab.setAttribute('aria-selected','false');previousSwitch(requested);
 }
};
tab.onclick=()=>switchStudioMode('animals');
if(new URLSearchParams(location.search).get('studio')==='animals')switchStudioMode('animals');
window.UmtoAnimalStudio={catalog,open:()=>switchStudioMode('animals'),select:id=>{if(!active)switchStudioMode('animals');const entry=catalog.find(e=>e.id===id);if(entry)return select(entry);},status:()=>({active,selected:selected.id,mode,loaded:Boolean(model),error:model?.error?.message||null,thumbnailCount:thumbnails.size})};
})();


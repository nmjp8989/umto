/* Umto Environmental Animation — deterministic, editable SVG layers.
   Mount with UmtoEnvironment.create(svg, config), then call .paint(seconds, config).
   Design space: 1280 x 800. No assets, network, audio or random state at render time. */
(function(g){
'use strict';
const NS='http://www.w3.org/2000/svg',W=1280,H=800,VERSION=1;
let sequence=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),finite=(v,d)=>Number.isFinite(Number(v))?Number(v):d,mod=(v,m)=>((v%m)+m)%m,num=v=>Math.round(v*100)/100;
const rnd=(seed)=>{let x=seed>>>0;return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296;};};
const node=(tag,a={},parent)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(parent)parent.append(n);return n;};
const put=(n,k,v)=>{const s=String(typeof v==='number'?num(v):v);if(n.getAttribute(k)!==s)n.setAttribute(k,s);};
const show=(n,v)=>put(n,'display',v?'inline':'none');
const transform=(n,x,y,extra='')=>put(n,'transform','translate('+num(x)+' '+num(y)+')'+extra);
const EFFECTS=[
{id:'rain',name:'Rain',description:'Slanted drops, showers and soft ground splashes.',intensity:.48,speed:1,direction:1},
{id:'snow',name:'Snow',description:'Three depths of drifting snowfall, with winter landscape cover.',intensity:.52,speed:1,direction:0},
{id:'wind',name:'Wind',description:'Moving gusts, swaying tree canopy and reeds.',intensity:.48,speed:1,direction:1},
{id:'water',name:'Flowing water',description:'Curving currents, traveling foam, reflections and bank eddies.',intensity:.58,speed:1,direction:-1},
{id:'leaves',name:'Falling leaves',description:'Fluttering, tumbling autumn leaves.',intensity:.55,speed:1,direction:1},
{id:'clouds',name:'Clouds',description:'Eleven distinct cloud designs, five cloud families, mixed skies and natural depth-aware drift.',intensity:.55,speed:1,direction:1},
{id:'lightning',name:'Lightning',description:'Branching cloud-to-ground strikes, localized cloud light and a lingering afterglow.',intensity:.65,speed:1,direction:0}
];
const CLOUD_STYLES=Object.freeze([
 {id:'mixed',name:'Mixed sky',description:'A natural mix of high wisps, scattered puffs and broad clouds.'},
 {id:'cumulus',name:'Fluffy cumulus',description:'Rounded, billowing clouds with bright tops and soft shaded bases.'},
 {id:'cirrus',name:'Wispy cirrus',description:'Thin feather-like trails, high in the sky.'},
 {id:'altocumulus',name:'Scattered altocumulus',description:'Small clustered cloudlets and rippling cloud banks.'},
 {id:'stratus',name:'Layered stratus',description:'Long, low, gently shaded overcast sheets.'},
 {id:'storm',name:'Storm clouds',description:'Dark, towering thunderheads and dense rain clouds.'}
].map(x=>Object.freeze(x)));
function defaults(){return {version:VERSION,backdrop:'landscape',effects:Object.fromEntries(EFFECTS.map(e=>[e.id,{enabled:false,intensity:e.intensity,speed:e.speed,direction:e.direction,...(e.id==='clouds'?{style:'mixed'}:{})}]))};}
function normalize(input={}){
 const c=defaults();c.backdrop=input.backdrop==='transparent'?'transparent':'landscape';
 for(const e of EFFECTS){const v=input.effects?.[e.id];if(!v)continue;const x=c.effects[e.id];x.enabled=Boolean(v.enabled);x.intensity=clamp(finite(v.intensity,e.intensity),0,1);x.speed=clamp(finite(v.speed,e.speed),.25,2.5);x.direction=e.id==='lightning'?0:(finite(v.direction,e.direction)<0?-1:finite(v.direction,e.direction)>0?1:0);if(!['rain','snow','leaves','lightning'].includes(e.id)&&x.direction===0)x.direction=e.direction;if(e.id==='clouds')x.style=CLOUD_STYLES.some(s=>s.id===v.style)?v.style:'mixed';}
 return c;
}
const PRESETS=[
{id:'shower',name:'Gentle shower',effects:{rain:.52,clouds:.66,water:.47}},
{id:'breeze',name:'Breezy day',effects:{wind:.67,clouds:.45,water:.42}},
{id:'river',name:'River current',effects:{water:.84}},
{id:'snowfall',name:'Gentle snowfall',effects:{snow:.55,clouds:.55,water:.32}},
{id:'snowstorm',name:'Snowstorm',effects:{snow:.94,wind:.72,clouds:.85}},
{id:'autumn',name:'Autumn breeze',effects:{leaves:.8,wind:.55,clouds:.3}},
{id:'clouds',name:'Cloud drift',effects:{clouds:.88}},
{id:'highclouds',name:'High wispy clouds',cloudStyle:'cirrus',effects:{clouds:.72}},
{id:'overcast',name:'Overcast sky',cloudStyle:'stratus',effects:{clouds:.86}},
{id:'storm',name:'Distant storm',cloudStyle:'storm',effects:{rain:.84,wind:.76,clouds:.9,lightning:.75,water:.69}}
];
function preset(id){const c=defaults(),p=PRESETS.find(p=>p.id===id)||PRESETS[0];for(const [k,intensity] of Object.entries(p.effects)){c.effects[k].enabled=true;c.effects[k].intensity=intensity;}if(p.id==='snowstorm'){c.effects.snow.direction=1;c.effects.clouds.style='stratus';}if(p.cloudStyle)c.effects.clouds.style=p.cloudStyle;return c;}
const RIVER='M1280 393C1104 397 1008 429 904 473C788 522 645 538 508 591C372 644 267 700 162 800H1280V612C1120 588 1030 567 1015 541C980 505 1104 456 1280 420Z';
// River coordinates sampled along the curved banks; perspective increases toward foreground.
const RIVER_SECTIONS=[[390,1260,1289],[421,1084,1280],[450,956,1192],[480,883,1120],[510,810,1049],[540,702,1015],[570,568,1064],[600,489,1205],[640,392,1288],[680,318,1295],[720,254,1300],[760,204,1310],[800,162,1320],[855,110,1340]];
function riverPoint(s,lane){
 const y=390+465*(.35*s+.65*s*s);let i=0;while(i<RIVER_SECTIONS.length-2&&y>RIVER_SECTIONS[i+1][0])i++;
 const a=RIVER_SECTIONS[i],b=RIVER_SECTIONS[i+1],u=clamp((y-a[0])/(b[0]-a[0]),0,1),left=a[1]+(b[1]-a[1])*u,right=a[2]+(b[2]-a[2])*u;
 return {x:left+(right-left)*lane,y,k:.16+.84*s};
}
function streamPath(lane){return Array.from({length:45},(_,i)=>{const p=riverPoint(i/44,lane);return (i?'L':'M')+num(p.x)+' '+num(p.y);}).join(' ');}
// Individually drawn silhouettes and interior tonal shapes; no raster
// textures or repeating outline. Every shape uses a common local coordinate
// system, with its approximate base at y=25 and its center at x=0.
const CLOUD_ART=[
 {id:'cumulus-wide',family:'cumulus',
 d:'M-162 20C-177 5-161-17-139-20C-143-43-120-61-92-54C-77-84-34-91-10-65C15-102 70-91 86-55C110-68 147-48 145-24C172-20 187 5 166 24C149 40 111 38 94 31C70 45 27 46 0 34C-31 46-77 42-98 32C-125 40-151 37-162 20Z',
 shade:'M-177 14C-139 22-134-1-111-4C-97 23-51 20-35 4C-18 28 23 29 48 8C73 24 111 18 124 3C147 18 170 13 185 1L190 64H-190Z',
 light:'M-143-24C-124-37-102-35-91-21C-85-62-37-83-12-50C9-79 51-83 73-57C83-39 79-28 68-17C42-28 15-21-3-2C-25-30-59-30-79-12C-102-21-123-16-143-24Z'},
 {id:'cumulus-tower',family:'cumulus',
 d:'M-132 24C-151 13-146-12-122-23C-125-50-100-66-77-59C-85-94-59-122-27-118C-10-146 39-140 56-112C74-101 77-81 69-68C100-77 127-55 125-29C152-24 165 0 151 20C138 38 107 39 83 31C52 48 16 43-5 35C-35 46-74 39-89 32C-106 37-123 33-132 24Z',
 shade:'M-152 15C-122 20-116-1-100-3C-82 23-46 16-30 4C-11 26 21 24 40 1C63 19 99 15 108-5C126 15 149 8 165-3L170 64H-160Z',
 light:'M-76-62C-81-91-61-112-37-104C-17-131 22-133 44-111C57-96 58-83 44-70C18-86-7-67-10-47C-31-63-57-51-76-62Z'},
 {id:'cumulus-round',family:'cumulus',
 d:'M-119 19C-137 7-130-17-107-23C-113-52-84-71-56-56C-47-96 5-112 31-77C59-88 89-65 88-40C112-39 124-21 120-7C145-1 149 20 131 32C115 43 90 37 71 31C44 46 10 45-7 34C-29 44-64 41-78 30C-97 35-110 28-119 19Z',
 shade:'M-134 11C-104 22-86 5-81-7C-66 20-33 18-18 1C0 25 34 21 53 6C71 21 100 14 112 3L151 19V59H-140Z',
 light:'M-100-27C-88-48-69-51-55-32C-42-77-2-88 21-64C40-42 14-25-4-17C-30-32-46-21-60-14C-73-30-86-23-100-27Z'},
 {id:'cirrus-feather',family:'cirrus',
 d:'M-202 9C-164-10-135-5-103-17C-65-31-29-35 3-27C40-21 73-32 105-36C148-40 187-30 212-14C169-29 134-25 99-17C54-4 23 2-12-7C-60-16-84 6-132 12C-156 16-180 15-202 9ZM-135 26C-95 14-62 20-29 10C1 2 28 2 51 9C14 7-14 26-48 28C-81 32-107 29-135 26ZM59-1C93-13 127-9 168-1C126-4 98 5 59-1Z',
 shade:'M-215 10C-137 4-104-19-37-9C38 5 99-29 215-15L222 39H-220Z',
 light:'M-187 6C-106-22-72-32-10-22C56-12 112-46 195-18C117-27 77-8 25-7C-27-14-80-19-119 1C-149 8-177 10-187 6Z'},
 {id:'cirrus-fork',family:'cirrus',
 d:'M-189 18C-158 3-129 1-103-7C-60-20-30-38 8-32C39-28 65-12 89-17C124-25 153-45 195-36C151-32 137-11 108-5C71 5 48-10 17-11C-31-19-55 4-99 10C-133 17-162 14-189 18ZM-96 30C-56 12-16 3 25 12C46 18 81 18 116 8C84 28 49 30 17 24C-24 14-60 28-96 30ZM-21-30C9-45 38-49 73-41C45-41 22-29 4-26Z',
 shade:'M-198 14C-121 5-73-16-9-16C42-16 63 0 102-9L211-40V55H-200Z',
 light:'M-174 11C-127-5-84-17-51-28C-19-43 12-36 34-21C-19-32-51-11-87-5C-124 4-148 8-174 11Z'},
 {id:'alto-scallops',family:'altocumulus',
 d:'M-175 17C-184 1-162-18-139-11C-132-37-91-41-75-19C-63-36-31-37-19-19C-6-42 30-43 44-21C60-39 89-33 99-16C124-27 152-11 148 8C168 9 178 24 164 34C139 43 115 35 101 31C76 45 45 36 34 29C9 43-19 36-35 29C-62 40-88 38-99 26C-132 41-160 34-175 17ZM-88-49C-87-62-66-72-48-64C-32-77-5-73 4-60C21-64 42-50 38-39C18-30 0-38-16-40C-40-30-72-32-88-49Z',
 shade:'M-185 12Q-145 25-125 9Q-105 26-80 5Q-50 27-27 8Q4 26 28 5Q59 25 86 5Q110 25 144 10L183 13V54H-185Z',
 light:'M-152-11Q-131-34-107-17Q-84-38-66-12Q-45-32-26-14Q-4-38 18-17Q35-34 55-14Q78-35 93-9Q111-26 133-6Q76-16 44-1Q2-15-30-2Q-73-16-106-1Z'},
 {id:'alto-islands',family:'altocumulus',
 d:'M-162 5C-180-6-161-27-140-23C-127-51-93-48-81-23C-54-25-48-4-69 8C-91 23-143 21-162 5ZM-55-29C-63-43-40-59-24-53C-12-73 23-70 34-48C57-51 69-29 49-18C21-6-39-8-55-29ZM26 27C10 9 32-8 51-3C66-30 101-27 111-5C137-12 162 6 152 25C137 43 45 47 26 27ZM-49 28C-61 16-43 4-27 9C-16-7 6-4 13 12C28 22 13 36-4 37C-25 40-40 36-49 28Z',
 shade:'M-180 1Q-120 7-65-4L-47-17Q-3-14 56-28L74 5Q111 15 163 10L175 55H-180Z',
 light:'M-158-12Q-141-37-120-22Q-97-43-81-19Q-127-24-158-12ZM-48-37Q-21-62-5-45Q17-62 39-39Q8-47-48-37ZM33 8Q52-14 72-3Q92-20 112 5Q78-2 33 8Z'},
 {id:'stratus-sheet',family:'stratus',
 d:'M-217 6C-205-13-171-21-145-14C-114-30-73-30-49-20C-12-42 39-41 64-23C98-35 142-25 154-13C179-19 212-7 218 9C213 27 186 30 158 27C120 37 91 28 70 29C36 39-8 33-38 28C-82 34-110 29-136 27C-172 31-208 24-217 6Z',
 shade:'M-225 8C-168 17-118 7-75 14C-22 23 29 8 78 14C129 22 184 10 225 6V49H-225Z',
 light:'M-198-3C-150-21-106-19-57-11C-8-31 30-33 67-13C110-25 163-13 196-2C140-10 96 2 62 1C17-15-16-5-58 0C-111-5-154-7-198-3Z'},
 {id:'stratus-layered',family:'stratus',
 d:'M-210-6C-192-25-152-29-119-23C-71-47-23-39 7-31C40-46 89-37 117-22C149-27 194-19 210-4C201 14 159 14 123 12C80 23 29 13-6 15C-51 24-100 15-133 11C-169 16-202 11-210-6ZM-171 26C-126 13-90 21-56 22C-24 15 24 20 52 24C89 19 131 22 162 30C136 44 76 43 45 37C9 44-28 39-63 35C-101 41-146 37-171 26Z',
 shade:'M-220-3Q-159 11-104 1Q-32 14 24 3Q84 13 133 0Q176 7 215-2V50H-220Z',
 light:'M-198-12Q-154-30-118-18Q-52-41 5-21Q51-39 115-13Q166-22 198-7Q149-14 114-5Q61-21 5-9Q-49-22-120-7Q-168-14-198-12Z'},
 {id:'storm-anvil',family:'storm',
 d:'M-201-57C-188-76-152-83-112-81C-83-100-41-101-18-91C9-123 53-124 79-106C111-112 136-99 145-79C169-80 199-70 210-57C183-37 142-34 107-36C107-13 127 0 150 10C161 28 127 45 99 38C68 56 22 49-6 40C-38 49-74 42-100 34C-142 42-170 22-157 2C-130-10-113-24-110-38C-149-38-183-43-201-57Z',
 shade:'M-169-4C-140 18-112 6-88-7C-60 31-30 23-9 4C17 28 42 24 69 4C99 27 130 14 157 8L170 64H-180Z',
 light:'M-181-58C-146-78-106-68-82-63C-55-91-13-88 3-69C19-102 58-109 81-86C98-81 115-79 130-69C165-75 184-64 197-58C144-47 108-61 68-50C25-66 6-49-28-48C-87-64-125-49-181-58Z'},
 {id:'storm-heavy',family:'storm',
 d:'M-194 26C-207 8-187-16-161-18C-166-47-135-71-103-60C-105-92-64-110-38-87C-16-123 30-126 52-92C82-110 124-87 127-56C154-62 185-40 179-16C211-3 218 24 192 37C169 49 133 44 111 36C75 53 32 51 6 42C-33 55-81 48-103 36C-138 47-180 43-194 26Z',
 shade:'M-209 13Q-170 29-140 5Q-108 30-76 8Q-42 34-9 9Q26 37 61 6Q96 27 128 0Q163 29 207 10V64H-210Z',
 light:'M-157-28Q-134-57-106-36Q-104-81-65-83Q-40-80-28-54Q-7-99 29-99Q51-96 63-73Q103-93 126-61Q130-41 112-27Q81-44 55-28Q18-58-13-34Q-44-55-77-25Q-117-43-157-28Z'}
];
const CLOUD_FAMILIES=Object.freeze({
 mixed:['cirrus-feather','alto-islands','cumulus-round','stratus-layered','cirrus-fork','cumulus-tower','alto-scallops','cumulus-wide','stratus-sheet'],
 cumulus:['cumulus-wide','cumulus-round','cumulus-tower'],
 cirrus:['cirrus-feather','cirrus-fork'],
 altocumulus:['alto-islands','alto-scallops'],
 stratus:['stratus-sheet','stratus-layered'],
 storm:['storm-heavy','storm-anvil']
});
const CLOUD_MIXED_DEPTHS=[
 ['cirrus-feather','alto-islands','cirrus-fork','alto-scallops','stratus-layered'],
 ['cumulus-round','alto-scallops','cumulus-wide','stratus-sheet','alto-islands'],
 ['cumulus-wide','cumulus-tower','stratus-layered','cumulus-round','alto-scallops']
];
// Palette changes continuously with rain, snow and lightning instead of
// jumping between flat solid fills. Warm highlights, cool blue-gray bases.
const CLOUD_PALETTES={
 cumulus:{day:['#fffef8','#f0f3f3','#aebfcd'],wet:['#c0ccd3','#93a5b5','#637d91'],shade:'#849caf'},
 cirrus:{day:['#fbfdff','#e1edf4','#bacfda'],wet:['#c5d2db','#a5b9c9','#8097a9'],shade:'#a8bdcb'},
 altocumulus:{day:['#fbfcf9','#e0e8eb','#b1c3d0'],wet:['#bac8d2','#99acba','#738a9c'],shade:'#91a7b6'},
 stratus:{day:['#edf1f1','#cbd8df','#9eafbf'],wet:['#aebec9','#879dae','#637e90'],shade:'#7c97a9'},
 storm:{day:['#9faebb','#75889c','#4f6278'],wet:['#8193a8','#5f7289','#405268'],shade:'#43586e'}
};
function cloudColor(a,b,t){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),c=k=>Math.round(((x>>k)&255)*(1-t)+((y>>k)&255)*t).toString(16).padStart(2,'0');
 return '#'+c(16)+c(8)+c(0);
}
const leafPaths=['M0-17Q14-12 14 1Q11 13 0 18Q-13 11-14-1Q-13-10 0-17Z','M0-17Q6-12 7-7L13-10Q15-1 9 5L12 9Q5 17 0 19Q-7 15-12 7L-8 4Q-15-3-11-10L-5-7Z','M0-16Q10-9 12 2Q9 13 0 17Q-10 11-12 0Q-10-9 0-16Z'];
// Seeded irregular fracture paths: each strike has its own leader, forks and fine channels.
const LIGHTNING_PERIOD=12;
function jagged(a,b,detail,jitter,random){
 let points=[a,b];
 for(let level=0;level<detail;level++){
  const next=[points[0]];
  for(let i=0;i<points.length-1;i++){
   const p=points[i],q=points[i+1],f=.40+random()*.20,dx=q[0]-p[0],dy=q[1]-p[1],length=Math.hypot(dx,dy)||1;
   const offset=(random()*2-1)*jitter*Math.pow(.50,level);
   // Deflect across the segment rather than using a regular sawtooth.
   next.push([p[0]+dx*f-dy/length*offset,p[1]+dy*f+dx/length*offset],q);
  }
  points=next;
 }
 return points;
}
const linePath=points=>points.map((p,i)=>(i?'L':'M')+num(p[0])+' '+num(p[1])).join(' ');
function lightningShape(hit){
 const random=rnd(7349+hit*10337),x=742+random()*290,y=112+random()*37;
 const tip=[clamp(x+(random()*2-1)*164,495,1190),446+random()*73];
 const bend=[x+(random()*2-1)*53,221+random()*34];
 const top=jagged([x,y],bend,3,28,random),bottom=jagged(bend,tip,4,43,random),main=top.concat(bottom.slice(1));
 const forks=[],twigs=[];
 for(let i=0;i<5;i++){
  const at=clamp(Math.floor((.17+i*.135+random()*.045)*(main.length-1)),1,main.length-3),p=main[at];
  const sign=(i%2===0?1:-1)*(hit%2===0?1:-1),reach=64+random()*118,drop=(.48+random()*.52)*reach;
  const end=[clamp(p[0]+sign*reach,70,1210),Math.min(474,p[1]+drop)];
  const branch=jagged(p,end,3,18+random()*15,random);
  forks.push(branch);
  if(i!==4){
   const q=branch[2+Math.floor(random()*4)],side=random()>.37?sign:-sign;
   twigs.push(jagged(q,[clamp(q[0]+side*(26+random()*58),40,1240),Math.min(485,q[1]+22+random()*60)],2,11,random));
  }
 }
 const ranges=[main.slice(0,Math.ceil(main.length*.40)),main.slice(Math.ceil(main.length*.40)-1,Math.ceil(main.length*.77)),main.slice(Math.ceil(main.length*.77)-1)];
 return {x,y,tip,main:linePath(main),sections:ranges.map(linePath),forks:forks.map(linePath),twigs:twigs.map(linePath),all:[main,...forks,...twigs].map(linePath).join(' ')};
}
function create(svg,initial=defaults()){
 if(!svg||svg.namespaceURI!==NS)throw Error('UmtoEnvironment.create requires an SVG element');
 const prefix='umto-env-'+(++sequence)+'-',root=node('g',{'data-umto-environment':'v1'},svg),defs=node('defs',{},root);
 const grad=(id,stops,vertical=true)=>{const a=node('linearGradient',{id:prefix+id,x1:'0%',y1:'0%',x2:vertical?'0%':'100%',y2:vertical?'100%':'0%'},defs);for(const [offset,color] of stops)node('stop',{offset,'stop-color':color},a);return 'url(#'+prefix+id+')';};
 const sky=grad('sky',[['0%','#8ebecf'],['53%','#c9e0da'],['100%','#f1e4be']]);
 const hill=grad('hill',[['0%','#9bad88'],['100%','#78956e']]);
 const field=grad('field',[['0%','#a2b78a'],['100%','#758f62']]);
 const river=grad('river-fill',[['0%','#a2c7c1'],['47%','#73a9ad'],['100%','#4e8c99']]);
 const bark=grad('bark',[['0%','#80674e'],['45%','#a1835f'],['100%','#6d5747']],false);
 const clip=node('clipPath',{id:prefix+'frame'},defs);node('rect',{width:W,height:H},clip);
 const waterClip=node('clipPath',{id:prefix+'river'},defs);node('path',{d:RIVER},waterClip);
 const frame=node('g',{'clip-path':'url(#'+prefix+'frame)'},root);
 const bg=node('g',{'data-environment-backdrop':'sky'},frame);
 node('rect',{width:W,height:H,fill:sky},bg);
 node('circle',{cx:1028,cy:151,r:62,fill:'#f7eac2',opacity:.86},bg);
 node('circle',{cx:1028,cy:151,r:82,fill:'none',stroke:'#f4e8c5','stroke-width':2,opacity:.33},bg);
 const dim=node('rect',{width:W,height:H,fill:'#586b80',opacity:0},bg);
 const cloudGroup=node('g',{'data-environment-effect':'clouds'},frame),clouds=[];
 const cloudPalettes=new Map(),cloudArt=new Map();
 for(const [family,palette] of Object.entries(CLOUD_PALETTES)){
  const id=prefix+'cloud-'+family,base=node('linearGradient',{id:id+'-body',x1:'12%',y1:'0%',x2:'44%',y2:'100%'},defs);
  const stops=['0%','48%','100%'].map((offset,i)=>node('stop',{offset,'stop-color':palette.day[i]},base));
  const shade=node('linearGradient',{id:id+'-shade',x1:'0%',y1:'0%',x2:'0%',y2:'100%'},defs);
  node('stop',{offset:'0%','stop-color':palette.shade,'stop-opacity':0},shade);
  node('stop',{offset:'50%','stop-color':palette.shade,'stop-opacity':.28},shade);
  const shadeStop=node('stop',{offset:'100%','stop-color':palette.shade,'stop-opacity':.59},shade);
  const light=node('linearGradient',{id:id+'-light',x1:'22%',y1:'0%',x2:'48%',y2:'100%'},defs);
  const lightStop=node('stop',{offset:'0%','stop-color':family==='storm'?'#d6e0ed':'#ffffff','stop-opacity':.72},light);
  node('stop',{offset:'100%','stop-color':'#ffffff','stop-opacity':0},light);
  cloudPalettes.set(family,{palette,stops,shadeStop,lightStop,body:'url(#'+id+'-body)',shade:'url(#'+id+'-shade)',light:'url(#'+id+'-light)'});
 }
 for(const art of CLOUD_ART){
  const id=prefix+'cloud-art-'+art.id,p=cloudPalettes.get(art.family),shape=node('g',{id,'data-cloud-design':art.id},defs);
  const clip=node('clipPath',{id:id+'-clip'},defs);node('path',{d:art.d},clip);
  node('path',{d:art.d,fill:p.body},shape);
  const interior=node('g',{'clip-path':'url(#'+id+'-clip)'},shape);
  node('path',{d:art.shade,fill:p.shade},interior);
  node('path',{d:art.light,fill:p.light},interior);
  cloudArt.set(art.id,{id,family:art.family});
 }
 const cr=rnd(411);
 // Three distinct altitude bands, deliberately staggered horizontally.
 // Scale and drift vary within each band; wrap happens beyond the frame.
 const lanes=[{y:62,scale:.44,spread:.15,velocity:7.2},{y:131,scale:.68,spread:.19,velocity:12},{y:205,scale:.92,spread:.19,velocity:19}];
 const slots=[115,725,420,1055,1450];
 for(let depth=0;depth<lanes.length;depth++)for(let i=0;i<slots.length;i++){
  const l=lanes[depth],q=node('g',{'data-cloud-depth':depth},cloudGroup),art=node('use',{},q);
  clouds.push({q,art,depth,index:i,design:null,x:slots[i]+[0,104,-87][depth]+(cr()-.5)*62,y:l.y+(cr()-.5)*26,scale:l.scale+cr()*l.spread,velocity:l.velocity*(.81+cr()*.38),alpha:[.65,.88,.97][depth]*(.88+cr()*.12),phase:cr()*Math.PI*2});
 }
 const stormClouds=node('g',{'data-environment-lightning-cloudbank':'true'},frame);
 // Varied thunderhead silhouettes in the strike bank, independent from
 // the optional drifting cloud layer. Keep the leader origins under cloud.
 const cloudBank=[
  [680,103,.94,'storm-heavy'],[847,92,1.15,'storm-anvil'],[1035,106,1.04,'storm-heavy'],[1188,125,.83,'storm-anvil']
 ];
 for(const [x,y,s,design] of cloudBank){
  const q=node('g',{transform:'translate('+x+' '+y+') scale('+s+')'},stormClouds);
  node('use',{href:'#'+cloudArt.get(design).id},q);
 }
 let previousCloudWeather=-1;
 function shadeClouds(storm){
  if(Math.abs(storm-previousCloudWeather)<.003)return;previousCloudWeather=storm;
  const blend=clamp(storm/0.8,0,1);
  for(const [family,p] of cloudPalettes){
   p.stops.forEach((n,i)=>put(n,'stop-color',cloudColor(p.palette.day[i],p.palette.wet[i],blend)));
   put(p.shadeStop,'stop-opacity',.48+.24*blend);
   put(p.lightStop,'stop-opacity',(family==='storm'?.36:.72)*(1-.48*blend));
  }
 }
 const lightningGroup=node('g',{'data-environment-effect':'lightning',opacity:0},frame);
 const halo=(id,color)=>{const r=node('radialGradient',{id:prefix+id},defs);
  for(const [offset,opacity] of [['0%',.84],['28%',.45],['66%',.14],['100%',0]])node('stop',{offset,'stop-color':color,'stop-opacity':opacity},r);
  return 'url(#'+prefix+id+')';};
 const cloudLight=node('ellipse',{rx:242,ry:139,fill:halo('cloud-light','#c1d8ff'),opacity:0},lightningGroup);
 const strikeLight=node('ellipse',{rx:133,ry:188,fill:halo('strike-light','#bdceff'),opacity:0},lightningGroup);
 const makeChannel=(parent,color,width,opacity=1)=>node('path',{fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',opacity},parent);
 const outerGlow=makeChannel(lightningGroup,'#8faff8',24,.13);
 const midGlow=makeChannel(lightningGroup,'#aec8ff',12,.26);
 const closeGlow=makeChannel(lightningGroup,'#c9d8ff',5.8,.66);
 const twigGroup=node('g',{},lightningGroup),twigChannels=Array.from({length:4},()=>makeChannel(twigGroup,'#d5e5ff',.85,.74));
 const branchGroup=node('g',{},lightningGroup),branchChannels=Array.from({length:5},(_,i)=>makeChannel(branchGroup,'#e4edff',2.1-i*.19,.94));
 const mainChannels=[makeChannel(lightningGroup,'#fffdf5',4.25),makeChannel(lightningGroup,'#f7fbff',3.05),makeChannel(lightningGroup,'#eff7ff',1.85)];
 let currentStrike=-1,strikeGeometry=null;
 const terrain=node('g',{'data-environment-backdrop':'terrain'},frame);
 node('path',{d:'M0 365L0 246Q122 191 264 283Q363 345 466 266Q588 169 732 270Q825 338 937 263Q1084 192 1280 280V463H0Z',fill:'#91b1ae',opacity:.77},terrain);
 node('path',{d:'M0 357Q150 250 319 328Q467 389 590 304Q721 236 838 340Q1014 249 1280 333V490H0Z',fill:'#8ba79c'},terrain);
 node('path',{d:'M0 380Q160 307 306 370Q444 433 579 367Q726 303 865 389Q1069 326 1280 367V540H0Z',fill:hill},terrain);
 node('path',{d:'M0 453Q198 391 351 432Q478 476 622 439Q790 391 960 418Q1131 379 1280 406V800H0Z',fill:field},terrain);
 const fr=rnd(211);
 for(let i=0;i<28;i++){const x=fr()*1280,y=407+fr()*256,w=30+fr()*102;node('path',{d:'M'+num(x)+' '+num(y)+'q'+num(w*.52)+' -'+num(8+fr()*8)+' '+num(w)+' -'+num(1+fr()*8),fill:'none',stroke:i%3===0?'#d1cf91':'#779461','stroke-width':1+fr()*2,opacity:.19+fr()*.21,'stroke-linecap':'round'},terrain);}
 node('path',{d:'M0 635Q192 551 402 560Q484 564 551 575Q419 635 344 688Q242 749 162 800H0Z',fill:'#829b68'},terrain);
 node('path',{d:'M0 711Q117 682 232 721Q183 763 162 800H0Z',fill:'#9bae75'},terrain);
 const snowTerrain=node('g',{'data-environment-snow-cover':'banks'},terrain);
 node('path',{d:'M0 380Q160 307 306 370Q444 433 579 367Q726 303 865 389Q1069 326 1280 367L1280 405Q1131 379 960 418Q790 391 622 439Q478 476 351 432Q198 391 0 453Z',fill:'#d7e4e2',opacity:.86},snowTerrain);
 node('path',{d:'M0 453Q198 391 351 432Q478 476 622 439Q790 391 960 418Q1131 379 1280 406V800H0Z',fill:'#e4ebe5',opacity:.93},snowTerrain);
 node('path',{d:'M0 635Q192 551 402 560Q484 564 551 575Q419 635 344 688Q242 749 162 800H0Z',fill:'#eff4ec'},snowTerrain);
 node('path',{d:'M0 711Q117 682 232 721Q183 763 162 800H0Z',fill:'#f8faf5'},snowTerrain);
 for(let j=0;j<15;j++){const x=fr()*1280,y=420+fr()*340;node('path',{d:'M'+num(x)+' '+num(y)+'q35 -6 65 0',stroke:'#a7bdc2','stroke-width':1.5,opacity:.33,fill:'none','stroke-linecap':'round'},snowTerrain);}
 const waterBase=node('g',{'data-environment-water-region':'river'},frame);
 node('path',{d:RIVER,fill:river,stroke:'#8bb3ad','stroke-width':3},waterBase);
 node('path',{d:'M1280 395Q1105 401 904 473Q781 526 508 591Q326 664 164 800',fill:'none',stroke:'#e0d5a8','stroke-width':5,opacity:.72},waterBase);
 node('path',{d:'M1280 419Q1048 486 1015 541Q1049 578 1280 612',fill:'none',stroke:'#9bb8a5','stroke-width':3,opacity:.66},waterBase);
 const waterGroup=node('g',{'data-environment-effect':'water','clip-path':'url(#'+prefix+'river)'},frame),wr=rnd(729);
 const flowShade=node('g',{'data-river-layer':'depth-bands'},waterGroup),ribbons=[];
 for(let i=0;i<13;i++){
  const lane=.035+i*.074,alpha=.05+wr()*.075,d=streamPath(lane);
  const q=node('path',{d,fill:'none',stroke:i%3===0?'#365e79':i%3===1?'#e2efdb':'#7dc0c2','stroke-width':8+i%4*8,'stroke-linecap':'round',opacity:alpha},flowShade);
  const dash=node('path',{d:streamPath(lane+.016),fill:'none',stroke:i%3===0?'#e6f2e1':'#96c8c7','stroke-width':1.8+i%4*.55,'stroke-linecap':'round','stroke-dasharray':(34+wr()*120)+' '+(55+wr()*115),opacity:.22},flowShade);
  ribbons.push({q,dash,alpha,phase:wr()*6.28,velocity:36+wr()*48});
 }
 const reflection=node('g',{'data-river-layer':'reflections'},waterGroup),reflectionBands=[];
 for(let i=0;i<22;i++){const q=node('ellipse',{fill:i%4===0?'#f3e6b2':'#c9e2d9',opacity:.18},reflection);reflectionBands.push({q,s:.11+i*.041,lane:.67+wr()*.09,phase:wr()*6.28,len:17+wr()*100});}
 const surface=node('g',{'data-river-layer':'flowing-ripples'},waterGroup),waves=[];
 for(let i=0;i<118;i++){const q=node('path',{fill:'none',stroke:i%5===0?'#346f83':i%3===0?'#eaf4e4':'#b9ded8','stroke-linecap':'round'},surface);waves.push({q,s:wr(),lane:.035+wr()*.93,len:18+wr()*61,phase:wr()*6.28,velocity:.026+wr()*.049,alpha:.25+wr()*.50});}
 const foamGroup=node('g',{'data-river-layer':'foam'},waterGroup),foam=[];
 for(let j=0;j<31;j++){const q=node('g',{},foamGroup),trail=node('path',{fill:'none',stroke:'#edf4df','stroke-linecap':'round','stroke-linejoin':'round'},q),specks=[];for(let i=0;i<4;i++)specks.push(node('ellipse',{fill:'#f4f6e7'},q));foam.push({q,trail,specks,s:wr(),lane:j<16?.035+wr()*.13:.22+wr()*.7,len:15+wr()*59,phase:wr()*6.28,velocity:.036+wr()*.061,alpha:.40+wr()*.48});}
 const eddyGroup=node('g',{'data-river-layer':'bank-eddies'},waterGroup),eddies=[];
 for(const [s,lane] of [[.39,.88],[.61,.13],[.82,.80]]){const p=riverPoint(s,lane),q=node('g',{transform:'translate('+num(p.x)+' '+num(p.y)+')'},eddyGroup),arcs=[];for(let i=0;i<3;i++)arcs.push(node('path',{fill:'none',stroke:i===1?'#a2cbcb':'#e4f0df','stroke-width':1.5,'stroke-linecap':'round'},q));eddies.push({q,arcs,s,lane,phase:wr()*6.28});}
 const impactGroup=node('g',{'data-river-layer':'rain-ripples'},waterGroup),impacts=[];
 for(let i=0;i<36;i++){const q=node('ellipse',{fill:'none',stroke:'#e8f3ec','stroke-width':1.1},impactGroup);impacts.push({q,s:.15+wr()*.83,lane:.06+wr()*.88,phase:wr(),rate:.6+wr()*.8});}
 const landFront=node('g',{'data-environment-backdrop':'foreground'},frame);
 node('path',{d:'M0 794Q78 741 171 756Q236 773 240 800H0Z',fill:'#6f8b5d'},landFront);
 node('path',{d:'M52 653Q104 637 151 648Q212 630 277 649Q260 661 201 670Q94 670 52 653Z',fill:'#657f58',opacity:.31},landFront);
 const trunk=node('path',{d:'M143 652Q166 610 161 559Q155 525 166 482Q172 451 166 411L192 398Q192 455 190 478Q198 523 192 558Q188 612 217 652Q182 670 143 652Z',fill:bark,stroke:'#735f4b','stroke-width':2.2,'stroke-linejoin':'round'},landFront);
 node('path',{d:'M169 644Q180 602 174 562Q169 521 178 486',fill:'none',stroke:'#c1a17a','stroke-width':3,'stroke-linecap':'round',opacity:.75},landFront);
 const canopy=node('g',{'data-environment-wind-target':'tree'},landFront);
 node('path',{d:'M174 510Q164 455 111 418Q97 402 89 371L103 361Q124 396 174 430Q179 401 166 349L181 337Q205 388 198 434Q233 414 256 373L268 381Q250 430 190 478L187 514Z',fill:bark,stroke:'#735f4b','stroke-width':2.4,'stroke-linejoin':'round'},canopy);
 const tr=rnd(321);
 const crown=[[-4,365,106,67],[68,309,95,74],[146,302,100,79],[230,313,104,76],[300,367,92,72],[246,403,104,65],[152,392,108,70],[67,409,88,61]];
 for(let i=0;i<crown.length;i++){const [x,y,rx,ry]=crown[i];const q=node('g',{transform:'translate('+x+' '+y+')'},canopy);
 node('path',{d:'M'+(-rx)+' 10Q'+(-rx-5)+' -'+num(ry*.68)+' '+num(-rx*.46)+' -'+num(ry*.7)+'Q0 -'+(ry+8)+' '+num(rx*.53)+' -'+num(ry*.61)+'Q'+(rx+8)+' -'+num(ry*.42)+' '+rx+' 11Q'+num(rx*.79)+' '+num(ry*.72)+' '+num(rx*.34)+' '+num(ry*.72)+'Q0 '+num(ry*.99)+' '+num(-rx*.55)+' '+num(ry*.62)+'Q'+(-rx-1)+' '+num(ry*.44)+' '+(-rx)+' 10Z',fill:['#668e61','#7ea46b','#80a96e','#719e63'][i%4],stroke:'#678b60','stroke-width':1.3},q);
 for(let j=0;j<12;j++){const a=tr()*Math.PI*2,r=Math.sqrt(tr())*.8,xx=Math.cos(a)*rx*r,yy=Math.sin(a)*ry*r,s=6+tr()*8;
 node('path',{d:'M'+num(xx-s)+' '+num(yy)+'q'+num(s)+' -'+num(s*1.4)+' '+num(s*2)+' -'+num(s*.22)+'q'+num(-s)+' '+num(s*.8)+' '+num(-s*2)+' '+num(s*.22)+'Z',fill:j%3===0?'#b9ca82':'#94b675',opacity:.46+tr()*.26},q);}}
 const snowCanopy=node('g',{'data-environment-snow-cover':'canopy'},canopy);
 for(const [x,y,rx,ry] of crown){
  const q=node('g',{transform:'translate('+x+' '+y+')'},snowCanopy);
  node('path',{d:'M'+num(-rx*.80)+' '+num(-ry*.13)+'Q'+num(-rx*.72)+' '+num(-ry*.74)+' '+num(-rx*.32)+' '+num(-ry*.78)+'Q0 '+num(-ry-9)+' '+num(rx*.48)+' '+num(-ry*.59)+'Q'+num(rx*.80)+' '+num(-ry*.48)+' '+num(rx*.85)+' '+num(-ry*.14)+'Q'+num(rx*.5)+' '+num(-ry*.21)+' '+num(rx*.29)+' '+num(ry*.02)+'Q'+num(rx*.05)+' '+num(-ry*.18)+' '+num(-rx*.2)+' '+num(ry*.06)+'Q'+num(-rx*.48)+' '+num(-ry*.14)+' '+num(-rx*.80)+' '+num(-ry*.13)+'Z',fill:'#eef4ef',stroke:'#c7d9d8','stroke-width':1.15,opacity:.94},q);
 }
 const snowForeground=node('g',{'data-environment-snow-cover':'foreground'},landFront);
 node('path',{d:'M0 794Q78 741 171 756Q236 773 240 800H0Z',fill:'#e3ece5',opacity:.95},snowForeground);
 node('path',{d:'M39 658Q86 638 149 645Q214 628 279 649Q257 664 203 668Q110 666 39 658Z',fill:'#e8eee5',opacity:.7},snowForeground);
 const reeds=[],gr=rnd(115);
 for(let i=0;i<22;i++){const x=i<12?24+gr()*245:285+gr()*190,y=i<12?675+gr()*75:608+gr()*44,h=14+gr()*30;
 const q=node('g',{'data-environment-wind-target':'grass',transform:'translate('+num(x)+' '+num(y)+')'},landFront);
 node('path',{d:'M0 0Q-5 -'+num(h*.7)+' -'+num(8+gr()*12)+' -'+num(h)+'M0 0Q3 -'+num(h*.58)+' '+num(8+gr()*10)+' -'+num(h*.8)+'M0 0Q1 -'+num(h*.64)+' 0 -'+num(h*1.13),fill:'none',stroke:i%3===0?'#b1bf7d':'#577b52','stroke-width':2,'stroke-linecap':'round'},q);
 reeds.push({q,x,y,h,phase:gr()*6.28});}
 const windGroup=node('g',{'data-environment-effect':'wind'},frame),gusts=[],gu=rnd(515);
 for(let i=0;i<17;i++){const q=node('g',{},windGroup),length=75+gu()*140;
 node('path',{d:'M0 0Q'+num(length*.35)+' -18 '+num(length*.67)+' -2Q'+num(length*.9)+' 7 '+num(length)+' -5',stroke:'#edf3e7','stroke-width':1.5+gu()*1.8,fill:'none','stroke-linecap':'round'},q);
 node('path',{d:'M10 13Q'+num(length*.38)+' 3 '+num(length*.66)+' 12',stroke:'#ecf0e0','stroke-width':1.1,opacity:.72,fill:'none','stroke-linecap':'round'},q);
 gusts.push({q,x:gu()*(W+400)-200,y:180+gu()*475,length,velocity:98+gu()*100,phase:gu()*6.28});}
 const leafGroup=node('g',{'data-environment-effect':'leaves'},frame),leaves=[],lr=rnd(888),palette=['#b76f48','#d6a353','#c8894d','#ac8350','#d6b16b','#8c985a'];
 for(let i=0;i<52;i++){const q=node('g',{},leafGroup),color=palette[i%palette.length];
 node('path',{d:leafPaths[i%3],fill:color,stroke:'#896345','stroke-width':.75,'stroke-linejoin':'round'},q);
 node('path',{d:'M0-13Q-1 1 0 19M0-3L6-6M0 4L-6 1',fill:'none',stroke:'#f5ddad','stroke-width':.9,opacity:.7,'stroke-linecap':'round'},q);
 leaves.push({q,x:lr()*(W+180)-90,y:lr()*(H+90),scale:.36+lr()*.77,fall:38+lr()*67,drift:36+lr()*76,phase:lr()*6.28,spin:30+lr()*100});}
 const rainGroup=node('g',{'data-environment-effect':'rain'},frame),drops=[],splashes=[],rr=rnd(611);
 for(let i=0;i<220;i++){const l=8+rr()*29,q=node('path',{d:'M0 0L0 '+num(l),stroke:i%3===0?'#e7f5f4':'#d2e6e8','stroke-width':.9+rr()*1.2,'stroke-linecap':'round',fill:'none'},rainGroup);drops.push({q,x:rr()*(W+280)-140,y:rr()*(H+85),length:l,rate:460+rr()*450,alpha:.28+rr()*.44});}
 for(let i=0;i<42;i++){const q=node('g',{},rainGroup),ring=node('ellipse',{cx:0,cy:0,rx:2,ry:1,fill:'none',stroke:'#ecf6ee','stroke-width':1.2},q),spray=node('path',{d:'M-5-3L-2-1M2-1L5-4',stroke:'#e2f2ef','stroke-width':1,fill:'none','stroke-linecap':'round'},q);splashes.push({q,ring,spray,x:rr()*W,y:560+rr()*230,phase:rr(),rate:.8+rr()*.9});}
 const snowGroup=node('g',{'data-environment-effect':'snow'},frame),snowflakes=[],sr=rnd(9187);
 for(let depth=0;depth<3;depth++){
  const layer=node('g',{'data-snow-depth':['far','middle','near'][depth]},snowGroup),count=[105,78,36][depth];
  for(let i=0;i<count;i++){
   const q=node('g',{},layer),radius=depth===0?.85+sr()*1.3:depth===1?1.8+sr()*2.2:3.5+sr()*4.6;
   if(depth===2&&i%3===0){
    for(let arm=0;arm<6;arm++){const branch=node('g',{transform:'rotate('+(arm*60)+')'},q);node('path',{d:'M0 0V-'+num(radius)+'M0 -'+num(radius*.62)+'L-'+num(radius*.30)+' -'+num(radius*.86)+'M0 -'+num(radius*.62)+'L'+num(radius*.30)+' -'+num(radius*.86),stroke:'#fffdf6','stroke-width':Math.max(.85,radius*.145),'stroke-linecap':'round',fill:'none'},branch);}
   }else{node('circle',{cx:0,cy:0,r:radius,fill:'#fefdf7',stroke:'#b5d1d8','stroke-width':depth===0?.35:.55,opacity:depth===2?.88:1},q);if(depth===2)node('circle',{cx:-radius*.23,cy:-radius*.21,r:radius*.42,fill:'#ffffff',opacity:.52},q);}
   snowflakes.push({q,depth,index:i,count,x:sr()*(W+180)-90,y:sr()*(H+100)-50,fall:[17,33,61][depth]+sr()*[17,28,39][depth],drift:[8,20,37][depth]+sr()*22,phase:sr()*6.28,alpha:[.52,.72,.92][depth],spin:12+sr()*28});
  }
 }
 let config=normalize(initial),elapsed=0;
 const visible=(id)=>config.effects[id].enabled&&config.effects[id].intensity>0;
 function paint(seconds=0,next=config){
  config=normalize(next);elapsed=clamp(finite(seconds,0),0,1e7);const c=config.effects,land=config.backdrop==='landscape';
  const strength=id=>visible(id)?c[id].intensity:0,clock=id=>elapsed*c[id].speed;
  const rainI=strength('rain'),windI=strength('wind'),lightI=strength('lightning'),cloudI=strength('clouds');
  const snowI=strength('snow'),storm=clamp(rainI*.62+lightI*.43+snowI*.23,0,.8);
  const cover=clamp(snowI*1.32,0,1);for(const q of [snowTerrain,snowCanopy,snowForeground]){show(q,land&&snowI>0);put(q,'opacity',cover);}
  show(bg,land);show(terrain,land);show(landFront,land);show(waterBase,land||visible('water'));
  put(dim,'opacity',storm*.75);put(dim,'fill',snowI>rainI?'#c9dce5':'#586b80');
  show(cloudGroup,visible('clouds'));
  shadeClouds(storm);
  if(visible('clouds')){
   const t=clock('clouds'),d=c.clouds.direction,style=c.clouds.style,density=1.45+3.55*cloudI;
   clouds.forEach(v=>{
    const opacity=clamp(density-v.index,0,1);show(v.q,opacity>0);if(opacity<=0)return;
    const pool=style==='mixed'?CLOUD_MIXED_DEPTHS[v.depth]:CLOUD_FAMILIES[style];
    const design=pool[(v.index+(style==='mixed'?0:v.depth))%pool.length],art=cloudArt.get(design);
    if(v.design!==design){v.design=design;put(v.art,'href','#'+art.id);put(v.q,'data-cloud-type',art.family);}
    // Distant wisps remain high; stratus stretches along the horizon.
    // Storm clouds are broader and heavier than the fair-weather shapes.
    const family=art.family,high=family==='cirrus',low=family==='stratus',heavy=family==='storm';
    const sx=v.scale*(high?1.18:low?1.26:heavy?1.12:1);
    const sy=v.scale*(high?.68:low?.72:heavy?1.02:1);
    const y=high?43+v.depth*28+(v.y-lanes[v.depth].y)*.6:low?111+v.depth*35:heavy?v.y+9:v.y;
    const x=mod(v.x+320+d*t*v.velocity*(high?.72:low?.83:1),W+640)-320;
    const breath=1+.013*Math.sin(t*.12+v.phase);
    transform(v.q,x,y+Math.sin(t*.065+v.phase)*(high?1.7:3.2),' scale('+num(sx*breath)+' '+num(sy/breath)+')');
    put(v.q,'opacity',opacity*v.alpha*(.78+.22*cloudI)*(high?.82:1));
   });
  }
  // A single fast onset and continuous decay, not a strobe. No full-screen flashes.
  show(stormClouds,land&&visible('lightning'));
  put(stormClouds,'opacity',lightI*(.68+.32*storm));
  show(lightningGroup,visible('lightning'));
  if(visible('lightning')){
   const t=clock('lightning'),phase=mod(t,LIGHTNING_PERIOD),hit=Math.floor(t/LIGHTNING_PERIOD);
   const attack=phase<.09?Math.sin(phase/.09*Math.PI/2):1;
   const tail=phase<.13?1:Math.exp(-(phase-.13)*5.5);
   const envelope=phase<1.12?attack*tail*clamp((1.12-phase)/.24,0,1):0;
   const strength=.38+.62*lightI;
   put(lightningGroup,'opacity',envelope*strength);
   if(envelope>.002){
    if(currentStrike!==hit||!strikeGeometry){
     currentStrike=hit;strikeGeometry=lightningShape(hit);
     const shape=strikeGeometry;
     put(outerGlow,'d',shape.all);put(midGlow,'d',[shape.main,...shape.forks].join(' '));put(closeGlow,'d',shape.main);
     mainChannels.forEach((p,i)=>put(p,'d',shape.sections[i]));
     branchChannels.forEach((p,i)=>put(p,'d',shape.forks[i]));
     twigChannels.forEach((p,i)=>put(p,'d',shape.twigs[i]));
     put(cloudLight,'cx',shape.x);put(cloudLight,'cy',shape.y+10);
     put(strikeLight,'cx',(shape.x+shape.tip[0])/2);put(strikeLight,'cy',(shape.y+shape.tip[1])/2);
    }
    const after=phase<.20?1:Math.exp(-(phase-.20)*2.25);
    put(cloudLight,'opacity',.68*after);put(strikeLight,'opacity',.42*after);
    put(outerGlow,'opacity',.13*after);put(midGlow,'opacity',.26*after);
    put(closeGlow,'opacity',.68*Math.max(.3,tail));put(twigGroup,'opacity',Math.max(.25,tail));
    put(branchGroup,'opacity',Math.max(.40,tail));
    mainChannels.forEach((p,i)=>put(p,'stroke-width',[4.25,3.05,1.85][i]*(.72+.28*lightI)));
   }
  }else{put(lightningGroup,'opacity',0);}
  show(waterGroup,visible('water'));
  if(visible('water')){
   const t=clock('water'),i=strength('water'),d=-c.water.direction,current=.48+i*.92,travel=(s,speed)=>mod(s+d*t*speed*current,1);
   ribbons.forEach(v=>{put(v.q,'opacity',v.alpha*(.65+.35*i)*(1+.19*Math.sin(t*.62+v.phase)));put(v.dash,'stroke-dashoffset',-d*t*v.velocity*current);put(v.dash,'opacity',(.13+i*.19)*(.7+.3*Math.sin(t*.55+v.phase)**2));});
   reflectionBands.forEach(v=>{const p=riverPoint(clamp(v.s,.03,.98),v.lane),flicker=.5+.5*Math.sin(t*.89+v.phase);put(v.q,'cx',p.x+Math.sin(t*.6+v.phase)*p.k*10);put(v.q,'cy',p.y);put(v.q,'rx',Math.max(2,v.len*p.k*(.75+.25*flicker)));put(v.q,'ry',.8+p.k*2.2);put(v.q,'opacity',(.08+.13*flicker)*(1-.66*storm));});
   waves.forEach((v,j)=>{
    const on=j<Math.ceil(30+88*i);show(v.q,on);if(!on)return;
    const s=travel(v.s,v.velocity),p=riverPoint(s,v.lane),k=p.k,len=v.len*k*(.75+.25*Math.sin(t*.75+v.phase)**2),fade=clamp(Math.min(s,1-s)*12,0,1);
    transform(v.q,p.x+Math.sin(t*.85+v.phase)*3*k,p.y+Math.sin(t*1.2+v.phase)*2.3*k);
    put(v.q,'d','M'+num(-len/2)+' 0Q'+num(-len*.24)+' '+num(-2.9*k)+' 0 '+num(.7*k)+'Q'+num(len*.28)+' '+num(2*k)+' '+num(len/2)+' '+num(-.7*k));put(v.q,'stroke-width',.6+1.7*k);put(v.q,'opacity',fade*v.alpha*(.37+i*.53)*(.78+.22*Math.sin(t*1.1+v.phase)));
   });
   foam.forEach((v,j)=>{
    const on=j<Math.ceil(7+24*i);show(v.q,on);if(!on)return;
    const s=travel(v.s,v.velocity),p=riverPoint(s,v.lane),before=riverPoint(Math.max(0,s-.003),v.lane),after=riverPoint(Math.min(1,s+.003),v.lane),angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI+(d<0?180:0),k=p.k,len=v.len*k*(.8+.2*Math.sin(t+v.phase)),fade=clamp(Math.min(s,1-s)*13,0,1);
    transform(v.q,p.x,p.y,' rotate('+num(angle)+')');put(v.q,'opacity',fade*v.alpha*(.32+.68*i));put(v.trail,'d','M'+num(-len)+' 0Q'+num(-len*.67)+' '+num(-3*k)+' '+num(-len*.4)+' '+num(.4*k)+'Q'+num(-len*.17)+' '+num(3*k)+' 0 0');put(v.trail,'stroke-width',.6+2.2*k);
    v.specks.forEach((q,n)=>{const pulse=Math.sin(t*1.5+v.phase+n);put(q,'cx',-len*(.16+n*.21));put(q,'cy',(n%2?1:-1)*(2+n*.8)*k+pulse*k);put(q,'rx',(1.7+n*.55)*k);put(q,'ry',(.75+n*.14)*k);put(q,'opacity',.35+.25*pulse);});
   });
   eddies.forEach(v=>{const p=riverPoint(v.s,v.lane),k=p.k;v.arcs.forEach((q,j)=>{const a=d*t*(1.1+i*.6)+v.phase+j*.56,rx=(14+j*10)*k*(1+.08*Math.sin(t+j)),ry=rx*.26,end=a+Math.PI*1.25;put(q,'d','M'+num(rx*Math.cos(a))+' '+num(ry*Math.sin(a))+'A'+num(rx)+' '+num(ry)+' 0 1 1 '+num(rx*Math.cos(end))+' '+num(ry*Math.sin(end)));put(q,'opacity',(.15+.32*i)*(.7+.3*Math.sin(t*.5+j)**2));});});
   show(impactGroup,rainI>0);
   if(rainI>0)impacts.forEach((v,j)=>{const p=riverPoint(v.s,v.lane),f=mod(v.phase+clock('rain')*v.rate,1);show(v.q,j<Math.ceil(36*rainI));put(v.q,'cx',p.x);put(v.q,'cy',p.y);put(v.q,'rx',(2+18*f)*p.k);put(v.q,'ry',(.7+5*f)*p.k);put(v.q,'opacity',Math.sin(Math.PI*f)*rainI*.76);});
  }
  show(windGroup,visible('wind'));
  const wt=clock('wind'),wd=c.wind.direction,sway=windI*wd*(2.5+3.1*Math.sin(wt*1.35)+1.05*Math.sin(wt*2.9));
  put(canopy,'transform','rotate('+num(sway)+' 177 501)');
  reeds.forEach(v=>put(v.q,'transform','translate('+num(v.x)+' '+num(v.y)+') rotate('+num(windI*wd*(9+11*Math.sin(wt*1.9+v.phase)))+')'));
  if(visible('wind'))gusts.forEach((v,j)=>{const on=j<Math.ceil(2+15*windI);show(v.q,on);if(!on)return;const x=mod(v.x+wd*wt*v.velocity*(.55+windI*.7),W+420)-210;transform(v.q,x,v.y+10*Math.sin(wt*.6+v.phase),' scale('+wd+' 1)');put(v.q,'opacity',(.12+.24*windI)*(.65+.35*Math.sin(wt*1.2+v.phase)));});
  show(leafGroup,visible('leaves'));
  if(visible('leaves')){const t=clock('leaves'),i=strength('leaves'),d=c.leaves.direction;leaves.forEach((v,j)=>{const on=j<Math.ceil(5+47*i);show(v.q,on);if(!on)return;
   const y=mod(v.y+t*v.fall*(.7+.6*i),H+90)-45,x=mod(v.x+d*t*v.drift+47*Math.sin(t*1.1+v.phase),W+180)-90;
   const flip=.24+.76*Math.abs(Math.sin(t*2.8+v.phase)),a=mod(t*v.spin+v.phase*57,360)+34*Math.sin(t*2+v.phase),fade=clamp((H+25-y)/65,0,1)*clamp((y+40)/40,0,1);
   transform(v.q,x,y,' rotate('+num(a)+') scale('+num(v.scale*flip)+' '+num(v.scale)+')');put(v.q,'opacity',fade*(.7+.3*i));});}
  show(rainGroup,visible('rain'));
  if(visible('rain')){const t=clock('rain'),d=c.rain.direction;drops.forEach((v,j)=>{const on=j<Math.ceil(20+200*rainI);show(v.q,on);if(!on)return;
   const drift=d*(100+windI*160),y=mod(v.y+t*v.rate*(.72+.45*rainI),H+100)-50,x=mod(v.x+t*drift,W+280)-140;transform(v.q,x,y,' rotate('+num(-d*(13+windI*22))+')');put(v.q,'opacity',v.alpha*(.55+.45*rainI));});
   splashes.forEach((v,j)=>{const on=j<Math.ceil(5+37*rainI);show(v.q,on);if(!on)return;const p=mod(v.phase+t*v.rate,1),alpha=Math.sin(Math.PI*p)*rainI*.67;transform(v.q,v.x,v.y);put(v.q,'opacity',alpha);put(v.ring,'rx',2+12*p);put(v.ring,'ry',.8+3*p);put(v.spray,'opacity',Math.max(0,1-3*p));});}
  show(snowGroup,visible('snow'));
  if(visible('snow')){const t=clock('snow'),d=c.snow.direction,gust=windI*c.wind.direction;
   snowflakes.forEach(v=>{const on=v.index<Math.ceil(v.count*(.10+.90*snowI));show(v.q,on);if(!on)return;
    const y=mod(v.y+t*v.fall*(.68+snowI*.55),H+100)-50,drift=d*v.drift*(.65+snowI*.8)+gust*(22+v.depth*21),sway=(10+v.depth*13+windI*18)*Math.sin(t*(.65+v.depth*.13)+v.phase),x=mod(v.x+t*drift+sway,W+180)-90,fade=clamp((y+40)/40,0,1)*clamp((H+40-y)/50,0,1);
    transform(v.q,x,y,' rotate('+num(t*v.spin+16*Math.sin(t*.72+v.phase))+')');put(v.q,'opacity',fade*v.alpha*(.77+.23*Math.sin(t*.85+v.phase)**2));
   });
  }
  return config;
 }
 paint(0,config);
 return Object.freeze({root,paint,getConfig:()=>normalize(config),getTime:()=>elapsed,destroy:()=>root.remove()});
}
g.UmtoEnvironment=Object.freeze({version:VERSION,width:W,height:H,effects:Object.freeze(EFFECTS.map(x=>Object.freeze({...x}))),presets:Object.freeze(PRESETS.map(x=>Object.freeze({...x,effects:Object.freeze({...x.effects})}))),defaults,normalize,preset,create,lightningPeriod:LIGHTNING_PERIOD,cloudStyles:CLOUD_STYLES});
})(globalThis);

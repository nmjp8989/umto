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
{id:'wind',name:'Wind',description:'Moving gusts, swaying tree canopy and reeds.',intensity:.48,speed:1,direction:1},
{id:'water',name:'Flowing water',description:'Layered current, ripples and moving highlights.',intensity:.58,speed:1,direction:-1},
{id:'leaves',name:'Falling leaves',description:'Fluttering, tumbling autumn leaves.',intensity:.55,speed:1,direction:1},
{id:'clouds',name:'Clouds',description:'Slow, layered drift and weather-responsive shading.',intensity:.55,speed:1,direction:1},
{id:'lightning',name:'Lightning',description:'Branching cloud-to-ground strikes, localized cloud light and a lingering afterglow.',intensity:.65,speed:1,direction:0}
];
function defaults(){return {version:VERSION,backdrop:'landscape',effects:Object.fromEntries(EFFECTS.map(e=>[e.id,{enabled:false,intensity:e.intensity,speed:e.speed,direction:e.direction}]))};}
function normalize(input={}){
 const c=defaults();c.backdrop=input.backdrop==='transparent'?'transparent':'landscape';
 for(const e of EFFECTS){const v=input.effects?.[e.id];if(!v)continue;const x=c.effects[e.id];x.enabled=Boolean(v.enabled);x.intensity=clamp(finite(v.intensity,e.intensity),0,1);x.speed=clamp(finite(v.speed,e.speed),.25,2.5);x.direction=e.id==='lightning'?0:(finite(v.direction,e.direction)<0?-1:finite(v.direction,e.direction)>0?1:0);if(!['rain','leaves','lightning'].includes(e.id)&&x.direction===0)x.direction=e.direction;}
 return c;
}
const PRESETS=[
{id:'shower',name:'Gentle shower',effects:{rain:.52,clouds:.66,water:.47}},
{id:'breeze',name:'Breezy day',effects:{wind:.67,clouds:.45,water:.42}},
{id:'river',name:'River current',effects:{water:.84}},
{id:'autumn',name:'Autumn breeze',effects:{leaves:.8,wind:.55,clouds:.3}},
{id:'clouds',name:'Cloud drift',effects:{clouds:.88}},
{id:'storm',name:'Distant storm',effects:{rain:.84,wind:.76,clouds:.9,lightning:.75,water:.69}}
];
function preset(id){const c=defaults(),p=PRESETS.find(p=>p.id===id)||PRESETS[0];for(const [k,intensity] of Object.entries(p.effects)){c.effects[k].enabled=true;c.effects[k].intensity=intensity;}return c;}
const RIVER='M1280 393C1104 397 1008 429 904 473C788 522 645 538 508 591C372 644 267 700 162 800H1280V612C1120 588 1030 567 1015 541C980 505 1104 456 1280 420Z';
const CLOUD='M-142 21C-162 12-153-10-133-17Q-123-49-86-47Q-66-76-28-65Q3-100 40-78Q73-82 92-51Q128-51 137-23Q168-13 161 10Q157 32 116 34L-109 35Q-133 34-142 21Z';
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
 const river=grad('river',[['0%','#a2c7c1'],['47%','#73a9ad'],['100%','#4e8c99']]);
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
 const cr=rnd(411);
 for(let i=0;i<7;i++){const q=node('g',{},cloudGroup),shadow=node('path',{d:CLOUD,transform:'translate(5 9)',fill:'#9fb8be',opacity:.22},q),body=node('path',{d:CLOUD,fill:'#f4f1e1',stroke:'#d0d9d0','stroke-width':1.2},q),shine=node('path',{d:'M-127-11Q-114-39-86-35Q-62-63-30-53Q2-83 35-67Q72-70 88-41Q118-40 134-16',fill:'none',stroke:'#fffaf0','stroke-width':5,opacity:.53,'stroke-linecap':'round'},q);
 clouds.push({q,body,shadow,shine,x:i*242+cr()*115,y:90+cr()*138,scale:.53+cr()*.66,velocity:12+cr()*15,alpha:.5+cr()*.43});}
 const stormClouds=node('g',{'data-environment-lightning-cloudbank':'true'},frame);
 const stormCloudFill=grad('lightning-cloud',[['0%','#718697'],['52%','#8c9ca9'],['100%','#5f7489']]);
 const cloudBank=[
  [720,100,1.0],[856,77,1.24],[1002,100,1.14],[1125,126,.88]
 ];
 const cloudBodies=[];
 for(const [x,y,s] of cloudBank){
  const c=node('g',{transform:'translate('+x+' '+y+') scale('+s+')'},stormClouds);
  node('path',{d:CLOUD,fill:'#52677c',opacity:.21,transform:'translate(7 13)'},c);
  cloudBodies.push(node('path',{d:CLOUD,fill:stormCloudFill,stroke:'#879ba8','stroke-width':.8},c));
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
 const waterBase=node('g',{'data-environment-water-region':'river'},frame);
 node('path',{d:RIVER,fill:river,stroke:'#8bb3ad','stroke-width':3},waterBase);
 node('path',{d:'M1280 395Q1105 401 904 473Q781 526 508 591Q326 664 164 800',fill:'none',stroke:'#e0d5a8','stroke-width':5,opacity:.72},waterBase);
 node('path',{d:'M1280 419Q1048 486 1015 541Q1049 578 1280 612',fill:'none',stroke:'#9bb8a5','stroke-width':3,opacity:.66},waterBase);
 const waterGroup=node('g',{'data-environment-effect':'water','clip-path':'url(#'+prefix+'river)'},frame),waves=[];
 const wr=rnd(729);
 for(let i=0;i<74;i++){const y=390+wr()*430,k=.24+.76*(y-390)/430,len=(23+wr()*103)*k;
 const q=node('path',{d:'M0 0Q'+num(len*.25)+' '+num(-3.2*k)+' '+num(len*.51)+' '+num(-.6*k)+'T'+num(len)+' '+num(-1.8*k),fill:'none',stroke:i%4===0?'#e6e6cb':i%3===0?'#376f84':'#d4e8dc','stroke-width':.7+k*(i%5===0?2.4:1.05),'stroke-linecap':'round'},waterGroup);
 waves.push({q,x:wr()*(W+200)-100,y,k,len,alpha:.27+wr()*.47,velocity:(20+wr()*46)*k});}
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
 let config=normalize(initial),elapsed=0;
 const visible=(id)=>config.effects[id].enabled&&config.effects[id].intensity>0;
 function paint(seconds=0,next=config){
  config=normalize(next);elapsed=clamp(finite(seconds,0),0,1e7);const c=config.effects,land=config.backdrop==='landscape';
  const strength=id=>visible(id)?c[id].intensity:0,clock=id=>elapsed*c[id].speed;
  const rainI=strength('rain'),windI=strength('wind'),lightI=strength('lightning'),cloudI=strength('clouds');
  const storm=clamp(rainI*.62+lightI*.43,0,.8);
  show(bg,land);show(terrain,land);show(landFront,land);show(waterBase,land||visible('water'));
  put(dim,'opacity',storm*.75);
  show(cloudGroup,visible('clouds'));
  if(visible('clouds')){const t=clock('clouds'),d=c.clouds.direction;clouds.forEach((v,i)=>{const on=i<Math.ceil(2+cloudI*5);show(v.q,on);if(!on)return;
   const x=mod(v.x+d*t*v.velocity,W+410)-205;transform(v.q,x,v.y+Math.sin(t*.08+i)*3,' scale('+num(v.scale)+')');
   put(v.q,'opacity',v.alpha*(.48+cloudI*.52));put(v.body,'fill',storm>.52?'#a2b1bb':storm>.19?'#c8d3d3':'#f4f1e1');put(v.shadow,'opacity',.22+storm*.24);put(v.shine,'opacity',.53-storm*.38);});}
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
  if(visible('water')){const t=clock('water'),i=strength('water'),d=c.water.direction;waves.forEach((v,j)=>{const on=j<Math.ceil(10+64*i);show(v.q,on);if(!on)return;const x=mod(v.x+d*t*v.velocity*(.55+i*.65),W+220)-110;transform(v.q,x,v.y+Math.sin(t*.7+j*.47)*2.8*v.k);
    put(v.q,'opacity',v.alpha*(.3+.7*i)*(.81+.19*Math.sin(t*.8+j)));});}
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
  return config;
 }
 paint(0,config);
 return Object.freeze({root,paint,getConfig:()=>normalize(config),getTime:()=>elapsed,destroy:()=>root.remove()});
}
g.UmtoEnvironment=Object.freeze({version:VERSION,width:W,height:H,effects:Object.freeze(EFFECTS.map(x=>Object.freeze({...x}))),presets:Object.freeze(PRESETS.map(x=>Object.freeze({...x,effects:Object.freeze({...x.effects})}))),defaults,normalize,preset,create,lightningPeriod:LIGHTNING_PERIOD});
})(globalThis);

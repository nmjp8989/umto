'use strict';

// A studio model sheet, independent of the acting camera and timeline.
const turnaroundAngles=[
 ['front','Front'],['right','Right ¾'],['profileRight','Right profile'],
 ['left','Rear right ¾',1],['front','Back',0],['right','Rear left ¾',-1],
 ['profileLeft','Left profile'],['left','Left ¾']
];

function turnaroundShirt(){
 const t=garmentTemplate(),h=t.hem,w=218+t.flare,c=rigCloth(),shade=bodyShade(c,.22);
 const body=`M542 1003 Q627 1034 712 1003 C794 1034 885 1017 922 1100 L828 1194
 C809 1274 ${627+w} ${h-98} ${627+w} ${h} Q627 ${h+28} ${627-w} ${h}
 C${627-w} ${h-98} 445 1274 426 1194 L332 1100 C369 1017 460 1034 542 1003Z`;
 const vest=t.layeredVest?premiumSurface('M542 1003 Q627 1040 712 1003 Q833 1028 880 1063 L823 1194 Q806 1323 855 1485 Q627 1527 399 1485 Q448 1323 431 1194 L374 1063 Q421 1028 542 1003Z',c,'rearVest'):'';
 const hood=t.neck==='hood'?rigFill('M457 1035 Q627 965 797 1035 Q783 1163 627 1210 Q471 1163 457 1035',shade):'';
 const yoke=t.template==='jacket'||t.buttons?'M411 1100 Q627 1131 843 1100 M627 1116 V1184':'';
 return rigFill('M553 775 H701 L700 969 Q708 1003 735 1015 L702 1080 H552 L519 1015 Q546 1003 554 969Z','url(#skinFill)')+
  premiumSurface(body,t.layeredVest?t.sleeveColour:c,'premiumBodice')+vest+
  `<path d="M529 1012 Q627 1054 725 1012 M${641-w} ${h-18} Q627 ${h+8} ${613+w} ${h-18} ${yoke}" fill="none" stroke="${shade}" stroke-width="5"/>
   <path fill="${shade}" opacity=".53" d="M430 1184 Q527 1227 511 1330 Q506 1249 430 1184 M824 1184 Q729 1227 744 1330 Q756 1249 824 1184"/>`+hood;
}

function turnaroundScarf(view,side){
 const hijab=isHijab(),style=state.chunniStyle;
 const drop=hijab?201:state.headwear==='keffiyeh'?224:({tucked:198,openEnds:212,shoulder:307,veil:354,elegant:285,pleated:254})[style]||268;
 const top=underChunniKeski()?5:19,trim=hijab?bodyShade(state.headwearColour,.28):scarfBorder();
 const x=-side*18,trail=style==='shoulder'&&!hijab?30:0;
 const hem=`M-22 ${drop-17-trail} Q${46-trail} ${drop+21} 125 ${drop-17}`;
 const cut=`M-22 ${drop-17-trail} C-5 167 -10 119 -8 79 C-8 ${top} 25 ${top} ${50+x} ${top} C95 ${top} 114 45 110 93 C106 149 123 171 125 ${drop-17} Q${46-trail} ${drop+21} -22 ${drop-17-trail}Z`;
 const folds=`M5 64 C-8 126 33 150 7 ${drop} C17 167 -14 133 5 64 M100 79 Q81 159 110 ${drop} Q66 177 100 79 M30 103 Q65 141 47 ${drop} Q54 146 30 103`;
 const detail=(side?coveringLines(`M${side>0?90:10} 32 Q${side>0?128:-26} 98 ${side>0?94:6} ${drop-12}`,trim,3):'')+
  (style==='phulkari'||style==='veil'?chunniFlowers([[15,105],[42,140],[74,97],[93,164],[15,211],[65,235],[95,259],[49,294]],trim):'')+
  coveringLines(hem,trim,5)+coveringLines(`M-14 ${drop-24-trail} Q48 ${drop+8} 122 ${drop-24}`,trim,1.3);
 const art=scarfSurface(cut,folds,'M24 43 Q63 6 96 49 Q61 17 24 43Z',coveringLines(cut,characterStyle().ink,1.2),detail,'data-rear-scarf=""');
 return projectedChunniSvg(`<g transform="translate(377 210) scale(5)">${art}</g>`,view);
}

function turnaroundCrown(side){
 const key=state.headwear,c=key==='joora'?state.hairColour:state.headwearColour,dark=bodyShade(c,.32);
 const tall=/dumalla/i.test(key),low=/keski|patka|kufi|joora/i.test(key);
 const top=tall?-19:low?12:key==='fanDastaar'?-22:key==='morniPagri'?-15:0;
 const left=low?6:1,right=low?96:102,peak=key==='fanDastaar'?72:51;
 const base=`M${left} 54 C${left} 21 20 ${top} ${peak} ${top} C88 ${top} ${right} 27 ${right} 55
 Q${right} 84 ${86-side*7} 98 Q${50-side*15} 117 ${16-side*6} 98 Q${left} 82 ${left} 54Z`;
 const id='reverse-wrap-'+(++headwearSerial);
 const folds=Array.from({length:tall?9:low?4:7},(_,i)=>{
  const y=top+16+i*(low?20:15),slope=(key==='golDastaar'||tall?0:14)+side*9;
  return `M-5 ${y-slope} Q${45-side*24} ${y+17} 110 ${y+slope}`;
 }).join(' ');
 const knot=key==='patka'||key==='joora'?`<ellipse cx="52" cy="16" rx="21" ry="17" fill="${c}" stroke="${characterStyle().ink}" stroke-width="1.6"/>`:'';
 const tail=key==='parna'||key==='patka'?`<path d="M24 84 Q41 113 14 140 L36 148 Q57 107 48 86Z" fill="${dark}"/>`:'';
 return `<g data-rear-wrap="${key}" transform="translate(377 210) scale(5)">${tail}
  <defs><clipPath id="${id}"><path d="${base}"/></clipPath></defs>
  <path d="${base}" fill="${c}" stroke="${characterStyle().ink}" stroke-width="1.6"/>
  <g clip-path="url(#${id})">${clothPatternOverlaySvg(state.headwearPattern,c,[base],1,'.68')}
   <path fill="${dark}" opacity=".5" d="M75 -10 Q119 53 54 116 H110 V-10Z"/>
   <path d="${folds}" fill="none" stroke="${dark}" stroke-width="1.3"/>
   <path d="${folds}" transform="translate(0 1.5)" fill="none" stroke="#fff" stroke-opacity=".12"/>
   <path d="M5 62 Q42 91 110 71 Q49 112 5 62" fill="${dark}" opacity=".48"/>
  </g>${knot}</g>`;
}

function turnaroundHair(side){
 const key=state.hair,c=state.hairColour,ink=characterStyle().ink;
 if(key==='bald')return '';
 const long=/long|indianSilky|indianWaves|halfUp|mullet|dreads/i.test(key);
 const mid=/shoulder|bob|lob|layers/i.test(key),curl=/curl|afro|wave|dreads/i.test(key);
 const drop=long?1200:mid?961:786,width=key==='afro'?279:curl?239:216;
 const x=627-side*39,l=x-width,r=x+width,top=key==='afro'?190:curl?248:286;
 const edge=curl?`Q${r+42} ${drop-55} ${r-37} ${drop} Q${r-78} ${drop+62} ${x+31} ${drop+24} Q${x-47} ${drop+72} ${x-100} ${drop+25} Q${l-42} ${drop+55} ${l} ${drop-102}`:
 `Q${r-20} ${drop} ${x+76} ${drop} L${x+87} ${drop-20} Q${x} ${drop+34} ${l+46} ${drop-12} L${l} ${drop-90}`;
 const shell=`M${l} 568 C${l-21} 362 ${x-145} ${top} ${x} ${top} C${x+148} ${top} ${r+24} 383 ${r} 564 L${r} ${drop-97} ${edge}Z`;
 const strands=[-1,-.6,.65,1].map(k=>`M${x+88*k} ${top+56} Q${x+202*k} 501 ${x+145*k} ${drop-74}`).join(' ');
 const bun=/bun|knot|updo|jasmine/i.test(key),braid=/braid/i.test(key),pony=/pony/i.test(key);
 const tieY=/low|braid/i.test(key)?711:pony?465:301;
 let tie='';
 if(bun)tie=`<circle cx="${x}" cy="${tieY}" r="108" fill="${c}" stroke="${ink}" stroke-width="9"/><path d="M${x-65} ${tieY} q60 -110 130 0 q-50 99 -81 12" fill="none" stroke="${ink}" stroke-width="6"/>`;
 if(pony||braid)tie=(/twin/i.test(key)?[-139,139]:[0]).map(dx=>`<g transform="translate(${x+dx} ${tieY})"><path d="M-51 0 Q-120 85 -53 234 Q-10 321 -55 421 Q113 307 71 157 L49 0Z" fill="${c}" stroke="${ink}" stroke-width="8"/>${braid?Array.from({length:6},(_,i)=>`<path d="M-53 ${i*49+29} q43 43 106 2" fill="none" stroke="${ink}" stroke-width="9"/>`).join(''):''}<rect x="-60" width="120" height="25" rx="11" fill="${rigCloth()}"/></g>`).join('');
 return `<path d="${shell}" fill="${c}" stroke="${ink}" stroke-width="8"/><path d="${strands}" stroke="#fff" opacity=".10" stroke-width="6" fill="none"/>${tie}`;
}

function turnaroundRear(node,view,side){
 const {layers,svg:root,prefix}=node;
 for(const id of reactionHeadIds)layers[id].replaceChildren();
 const shirt=layers.torso.querySelector('[data-upper-body] > [data-moving-garment]');
 shirt.innerHTML=bodySurfaceSvg(turnaroundShirt(),view);
 for(const foot of layers.torso.querySelectorAll('[data-rig-foot]')){
  const colour=state.shoeColour||'#403735';
  foot.innerHTML=rigFill('M-53 -7 Q-73 41 -65 94 Q0 113 65 94 Q73 41 53 -7 Q0 15 -53 -7Z',colour)+
   rigFill('M-66 79 Q0 99 66 79 L67 103 Q0 119 -67 103Z',characterStyle().shoe?.sole||'#eee6d6')+
   rigDetail('M-47 24 Q0 39 47 24 M0 33 V77',3);
 }
 const key=state.headwear,wrap=key!=='none'&&key!=='headband',scarf=key==='chunni'||isHijab()||key==='keffiyeh';
 const fit=art=>fittedHeadSvg('face',art,state.head,state.headSize,view);
 if(scarf){
  layers.headwearFront.innerHTML=turnaroundScarf(view,side);
 }else{
  const ink=characterStyle().ink;
  const head=`<path d="M418 568 C409 400 492 324 627 324 C764 324 849 422 838 578 Q829 835 627 850 Q423 838 418 568Z" fill="url(#skinFill)" stroke="${ink}" stroke-width="8"/>`;
  const ears=state.ears==='none'?'':(side?[side]:[-1,1]).map(sign=>{
   const x=627+sign*(side?156:199);
   return `<g transform="translate(${x} 649) scale(${sign} 1)"><path d="M-17 -52 C42 -91 83 -47 57 17 Q37 66 -7 43Z" fill="url(#skinFill)" stroke="${ink}" stroke-width="7"/>
    <path d="M11 -34 Q53 -41 31 13" stroke="${ink}" opacity=".45" stroke-width="6" fill="none"/></g>`;
  }).join('');
  const short=wrap||!/long|bob|shoulder|lob|afro|indianWaves|indianSilky|braid/i.test(state.hair);
  const hair=wrap?turnaroundCrown(side):turnaroundHair(side)+(key==='headband'?headwearSvg(key):'');
  const nape=wrap?`<path d="M422 585 Q408 795 627 850 Q846 795 834 585Z" fill="${state.hairColour}"/>`:'';
  // A cheek and sideburn remain visible as the head passes profile.
  const cheek=side?`<g transform="translate(627 0) scale(${side} 1)">
   <path d="M121 495 Q215 497 223 614 Q228 739 132 830 L52 801Z" fill="url(#skinFill)" stroke="${ink}" stroke-width="8"/>
   ${state.beard!=='none'&&!['light','soul','goatee','sideburns'].includes(state.beard)?
    `<path d="M136 650 Q178 724 222 694 Q244 796 190 849 Q158 ${fittedFullBeards.has(state.beard)?902:867} 77 833 Q106 750 105 729Z" fill="${state.beardColour}" stroke="${ink}" stroke-width="6"/>`:''}
   </g>`:'';
  const crown=`<g transform="translate(${-side*25} 0)">${head+nape}</g>`;
  const top=wrap?`<g transform="translate(${-side*32} 0)">${hair}</g>`:hair;
  layers.face.innerHTML=fit(crown+cheek+(short?top+ears:ears+top));
 }
 root.dataset.rearView='true';
 remapSceneRefs(root,prefix);
}

function turnaroundFrame(appearance,index,serial=9000){
 const [view,label,side]=turnaroundAngles[index];
 const actor={id:'current',view,action:'stand',appearance:{...appearance,shirtColour:appearance.shirtColour||'#829bc5',pose:'relaxed',armPose:'rest',handPose:'auto',handProp:'none',framing:'full'}};
 // Scene actors supply fallback colours that may be absent on a fresh editor.
 const original=new Set(Object.keys(state));
 let node;
 try{
  node=createSceneActor(actor,serial+index);
  if(side!==undefined)sceneWithState(actor,()=>turnaroundRear(node,view,side));
 }finally{
  for(const key of Object.keys(state))if(!original.has(key))delete state[key];
 }
 const root=node.svg;
 root.setAttribute('aria-label',label);
 root.setAttribute('viewBox','-90 -180 1434 2500');
 root.setAttribute('width','717');root.setAttribute('height','1250');
 return root;
}

async function saveTurnaround(frames){
 const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=2020;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#f7f5ef';ctx.fillRect(0,0,2400,2020);
 ctx.textAlign='center';ctx.font='600 30px system-ui';ctx.fillStyle='#263a45';
 for(const [i,frame] of frames.entries()){
  const x=i%4*600,y=Math.floor(i/4)*1010;
  const image=new Image();
  const copy=frame.cloneNode(true);copy.style.cssText='';copy.removeAttribute('hidden');
  const url=URL.createObjectURL(new Blob([toSVGString(copy)],{type:'image/svg+xml'}));
  try{
   image.src=url;await image.decode();
   ctx.drawImage(image,x+36,y+16,528,920);
   ctx.fillText(i*45+'°   '+turnaroundAngles[i][1],x+300,y+958);
  }finally{URL.revokeObjectURL(url)}
 }
 const blob=await new Promise(resolve=>canvas.toBlob(resolve));
 if(!blob)throw Error('Image export failed');
 saveFile(blob,'Umto-Turnaround.png','image/png');
}

// Match the ordered boundaries across each pair of vector views. Store a
// symmetric displacement field at the halfway angle. The same field works
// in reverse when dragging, including the last sector back to the front.
function turnField(a,b,width,height){
 const n=width/3,m=height/3,limit=Math.ceil(n*.34);
 const field=new Float32Array(n*m),work=new Float32Array(n*m);
 const costs=new Float32Array(n*n),steps=new Int8Array(n*n);
 // Work on a low resolution feature map. The extra channel identifies
 // the outer contour, including pale sleeves on a pale background.
 function features(data){
  const pixels=new Float32Array(n*m*4);
  for(let y=0;y<m;y++){
   let left=n,right=-1;
   for(let x=0;x<n;x++){
    const k=4*(y*n+x);
    let alpha=0;
    for(let r=-1;r<=1;r++){
     const i=4*((3*y+1+r*3)*width+3*x+1);
     if(i<0||i>=data.length)continue;
     const w=r?.25:.5;
     alpha+=data[i+3]*w;
     for(let c=0;c<3;c++)pixels[k+c]+=data[i+c]*w;
    }
    if(alpha>124){left=Math.min(left,x);right=x}
   }
   for(let x=left;x<=right;x++)pixels[4*(y*n+x)+3]=1;
  }
  return pixels;
 }
 const first=features(a),second=features(b);
 for(let y=0;y<m;y++){
  for(let x=0;x<n;x++){
   const i=4*(y*n+x);
   for(let v=Math.max(0,x-limit);v<=Math.min(n-1,x+limit);v++){
    const j=4*(y*n+v),k=x*n+v;
    const difference=Math.abs(first[i]-second[j])+Math.abs(first[i+1]-second[j+1])+Math.abs(first[i+2]-second[j+2]);
    const diag=x&&v?costs[k-n-1]:k?Infinity:0;
    const left=v&&v-x>-limit?costs[k-1]+32:Infinity;
    const above=x&&x-v>-limit?costs[k-n]+32:Infinity;
    const best=Math.min(diag,left,above);
    costs[k]=best+Math.min(120,difference)+.009*(x-v)**2+(first[i+3]===second[j+3]?0:2200);
    steps[k]=best===diag?0:best===left?1:2;
   }
  }
  let x=n-1,v=n-1;
  while(x||v){
   const step=steps[x*n+v];
   field[y*n+((x+v)>>1)]=(v-x)*3;
   if(step!==1)x--;
   if(step!==2)v--;
  }
 }
 // Smooth across scanlines while preserving monotonic horizontal mappings.
 for(let pass=0;pass<21;pass++){
  for(let k=0;k<field.length;k++){
   const x=k%n;
   work[k]=(field[k]*2+field[x?k-1:k]+field[x<n-1?k+1:k])*.25;
  }
  for(let k=0;k<field.length;k++){
   field[k]=(work[k]*2+work[k>=n?k-n:k]+work[k+n<field.length?k+n:k])*.25;
  }
 }
 return field;
}

async function turnTexture(frame,ctx){
 const url=URL.createObjectURL(new Blob([toSVGString(frame)],{type:'image/svg+xml'}));
 try{
  const image=new Image();image.src=url;await image.decode();
  const {width,height}=ctx.canvas;
  ctx.clearRect(0,0,width,height);
  ctx.drawImage(image,0,0,width,height);
  const data=ctx.getImageData(0,0,width,height).data;
  return data;
 }finally{URL.revokeObjectURL(url)}
}

function drawTurn(ctx,output,a,b,field,t){
 const {width,height,data}=output,n=width/3;
 const mix=Math.max(0,Math.min(1,(t-.41)/.18)),weight=mix*mix*(3-2*mix);
 for(let y=0;y<height;y++){
  const row=Math.max(0,(y-1)/3),lo=Math.floor(row)*n,hi=Math.min(lo+n,field.length-n),f=row%1;
  let left=0,last=0;
  for(let k=1;k<=n;k++){
   const d=k===n?0:field[lo+k]*(1-f)+field[hi+k]*f;
   const right=k===n?width:3*k+1+(t-.5)*d;
   const slope=(d-last)/(right-left);
   for(let x=Math.ceil(left);x<right;x++){
    const delta=last+slope*(x-left);
    const u=Math.max(0,Math.min(width-1,x-t*delta)),v=Math.max(0,Math.min(width-1,x+(1-t)*delta));
    const p=(y*width+x)*4,i=(y*width+Math.floor(u))*4,j=(y*width+Math.floor(v))*4;
    const du=u-Math.floor(u),dv=v-Math.floor(v);
    for(let c=0;c<4;c++){
     const s=a[i+c]+du*((a[i+c+4]??a[i+c])-a[i+c]);
     const e=b[j+c]+dv*((b[j+c+4]??b[j+c])-b[j+c]);
     data[p+c]=s+(e-s)*weight;
    }

   }
   left=right;last=d;
  }
 }
 ctx.putImageData(output,0,0);
}

// Keep articulated arms separate. Across profile, the same shoulder moves
// from the left of the chest to the right of the back (and vice versa).
async function turnLayers(frame,ctx){
 const body=frame.cloneNode(true);
 const arms=[...body.querySelectorAll('[data-scapula]')];
 const shots=arms.map(async arm=>{
  const layer=frame.cloneNode(true);
  for(const group of layer.querySelectorAll('[data-scene-layer]')){
   if(reactionHeadIds.includes(group.dataset.sceneLayer))group.replaceChildren();
  }
  const limb=layer.querySelector('[data-scapula="'+arm.dataset.scapula+'"]');
  for(let el=limb;el!==layer;el=el.parentNode){
   for(const sibling of el.parentNode.children){
    if(sibling!==el&&sibling.localName!=='defs')sibling.setAttribute('visibility','hidden');
   }
  }
  const pixels=await turnTexture(layer,ctx);
  const {width,height}=ctx.canvas;
  let left=width,right=0,top=height,bottom=0;
  for(let p=3;p<pixels.length;p+=4){
   if(!pixels[p])continue;
   const x=(p>>2)%width,y=Math.floor((p>>2)/width);
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  const image=document.createElement('canvas');
  image.width=Math.max(1,right-left+1);image.height=Math.max(1,bottom-top+1);
  image.getContext('2d').putImageData(new ImageData(pixels,width,height),-left,-top);
  return {image,x:left+image.width/2,y:top};
 });
 for(const arm of arms)arm.remove();
 const pixels=await turnTexture(body,ctx);
 const top=Math.max(0,Math.floor(pixels.findIndex((v,i)=>i%4===3&&v>120)/(4*ctx.canvas.width)));
 return {pixels,top,arms:await Promise.all(shots)};
}

function paintTurnLimb(ctx,buffer,a,b,t,behind){
 const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;
 const width=a.image.width+(b.image.width-a.image.width)*t;
 const height=a.image.height+(b.image.height-a.image.height)*t;
 buffer.clearRect(0,0,buffer.canvas.width,buffer.canvas.height);
 buffer.globalCompositeOperation='lighter';
 const blend=t*t*(3-2*t);
 buffer.globalAlpha=1-blend;buffer.drawImage(a.image,x-width/2,y,width,height);
 buffer.globalAlpha=blend;buffer.drawImage(b.image,x-width/2,y,width,height);
 if(behind){ctx.globalCompositeOperation='destination-over';ctx.drawImage(buffer.canvas,0,0)}
 if(behind<1){
  ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=1-behind;
  ctx.drawImage(buffer.canvas,0,0);
  ctx.globalAlpha=1;
 }
}

async function turnPlayer(frames,signal){
 const canvas=document.createElement('canvas');
 canvas.width=414;canvas.height=720;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const buffer=canvas.cloneNode().getContext('2d');
 const textures=await Promise.all(frames.map(frame=>turnLayers(frame,ctx)));
 if(signal.aborted)return;
 const output=ctx.createImageData(canvas.width,canvas.height),fields=[];
 // Register the crown vertically before matching rows. Heights vary
 // between front and profile art, especially on tall head coverings.
 const top=Math.min(...textures.map(t=>t.top));
 const pivot=Math.max(...textures.map(t=>t.top))+105;
 const normalized=canvas.cloneNode(),nc=normalized.getContext('2d',{willReadFrequently:true});
 for(const view of textures){
  if(view.top===top)continue;
  ctx.putImageData(new ImageData(view.pixels,canvas.width,canvas.height),0,0);
  nc.clearRect(0,0,canvas.width,canvas.height);
  nc.drawImage(canvas,0,view.top,canvas.width,pivot-view.top,0,top,canvas.width,pivot-top);
  view.pixels.set(nc.getImageData(0,0,canvas.width,pivot).data);
 }
 function field(i){
  return fields[i]??=turnField(textures[i].pixels,textures[(i+1)%8].pixels,canvas.width,canvas.height);
 }
 // Warm the next sectors between paints, keeping the initial view responsive.
 let next=0;
 function warm(){
  if(signal.aborted||next===8)return;
  field(next++);
  setTimeout(warm,100);
 }
 setTimeout(warm,0);
 return {canvas,paint(angle){
  const sector=Math.floor(angle/45)%8,t=angle/45%1;
  const a=textures[sector],b=textures[(sector+1)%8];
  if(t)drawTurn(ctx,output,a.pixels,b.pixels,field(sector),t);
  else ctx.putImageData(new ImageData(a.pixels,canvas.width,canvas.height),0,0);
  const crown=a.top+(b.top-a.top)*t;
  if(crown>top){
   nc.clearRect(0,0,canvas.width,pivot);
   nc.drawImage(canvas,0,top,canvas.width,pivot-top,0,crown,canvas.width,pivot-crown);
   ctx.clearRect(0,0,canvas.width,pivot);
   ctx.globalCompositeOperation='source-over';
   ctx.drawImage(normalized,0,0,canvas.width,pivot,0,0,canvas.width,pivot);
  }
  // In three-quarter and profile views the rig emits the far arm first.
  // At front/back the two arms are ordered by side instead.
  const farA=0,farB=sector%4===3?1:0;
  const behind=sector%4===0?Math.min(1,t*2):sector%4===3?Math.min(1,(1-t)*2):1;
  paintTurnLimb(ctx,buffer,a.arms[farA],b.arms[farB],t,behind);
  paintTurnLimb(ctx,buffer,a.arms[1-farA],b.arms[1-farB],t,0);
 }};
}
function installTurnaround(){
 const trigger=document.createElement('button');
 trigger.type='button';trigger.id='turnaroundButton';trigger.textContent='↻ 360° view';
 styleRow.append(trigger);
 const dialog=document.createElement('dialog');
 dialog.id='turnaround';dialog.setAttribute('aria-labelledby','turnTitle');
 dialog.innerHTML=`<header><strong id="turnTitle">Character turnaround</strong><button aria-label="Close" data-close>✕</button></header>
  <div class="turn-stage" aria-label="Drag to rotate"></div>
  <div class="turn-controls"><button data-prev aria-label="Previous angle">←</button><output></output><button data-next aria-label="Next angle">→</button></div>
  <input type="range" min="0" max="359" step="1" value="0" aria-label="Viewing angle">
  <footer><button data-play>Play</button><button data-sheet>Save 8 views · PNG</button></footer>
  <small>Rear views are illustrated estimates. Props are hidden.</small>`;
 document.body.append(dialog);
 const find=s=>dialog.querySelector(s),stage=find('.turn-stage'),range=find('input'),play=find('[data-play]');
 let frames=[],angle=0,timer=0,lastTime=0,player,session;
 function pause(){cancelAnimationFrame(timer);timer=0;play.textContent='Play'}
 function show(value){
  angle=(value%360+360)%360;
  const degree=Math.floor(angle);
  if(player)player.paint(angle);
  else stage.replaceChildren(frames[Math.round(angle/45)%8]);
  range.value=degree;
  const title=degree+'°'+(degree%45?'':' · '+turnaroundAngles[degree/45][1]);
  find('output').textContent=title;range.setAttribute('aria-valuetext',title);
 }
 function step(value){pause();show(value)}
 function snap(direction){
  step(45*(direction>0?Math.floor(angle/45)+1:Math.ceil(angle/45)-1));
 }
 function tick(now){
  if(!dialog.open)return pause();
  const elapsed=Math.min(80,Math.max(0,now-lastTime));
  lastTime=now;show(angle+elapsed*.05);
  timer=requestAnimationFrame(tick);
 }
 function toggle(){
  if(timer)return pause();
  lastTime=performance.now();play.textContent='Pause';timer=requestAnimationFrame(tick);
 }
 trigger.onclick=async()=>{
  if(dialog.open)return;
  session?.abort();pause();player=null;session=new AbortController();
  const {signal}=session;
  frames=turnaroundAngles.map((_,i)=>turnaroundFrame(state,i));
  dialog.showModal();show(0);
  find('small').textContent='Rear views are illustrated estimates. Props are hidden.';
  const autoplay=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{
   const ready=await turnPlayer(frames,signal);
   if(signal.aborted)return;
   player=ready;stage.replaceChildren(player.canvas);show(angle);
   if(autoplay&&!timer&&!session.interacted)toggle();
  }catch(error){
   if(signal.aborted)return;
   find('small').textContent='Smooth playback unavailable. Use the eight illustrated views.';
   console.error(error);
  }
 };
 dialog.onpointerdown=()=>{session.interacted=true};
 find('[data-close]').onclick=()=>dialog.close();
 dialog.onclose=()=>{if(dialog.open)return;session.abort();pause();stage.replaceChildren();frames=[];player=null};
 find('[data-prev]').onclick=()=>snap(-1);
 find('[data-next]').onclick=()=>snap(1);
 range.oninput=()=>{session.interacted=true;step(+range.value)};
 play.onclick=toggle;
 dialog.onkeydown=e=>{
  session.interacted=true;
  if(e.target!==range&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();snap(e.key==='ArrowLeft'?-1:1);
  }
 };
 let start,initial;
 stage.onpointerdown=e=>{pause();stage.setPointerCapture(e.pointerId);start=e.clientX;initial=angle};
 stage.onpointermove=e=>{
  if(stage.hasPointerCapture(e.pointerId))step(initial+(e.clientX-start)*360/stage.clientWidth);
 };
 find('[data-sheet]').onclick=async e=>{
  pause();const button=e.currentTarget;button.disabled=true;button.textContent='Preparing…';
  try{await saveTurnaround(frames);button.textContent='Save 8 views · PNG'}
  catch(error){button.textContent='Retry PNG';console.error(error)}
  finally{button.disabled=false}
 };
 if(new URLSearchParams(location.search).get('turnaround')==='1')trigger.click();
}
installTurnaround();

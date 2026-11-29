'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
const mouthStyles={soft:'Soft lips',classic:'Clean ink',petite:'Petite lips',fine:'Fine line',full:'Full lips',bow:'Cupid bow',wide:'Broad cartoon',smirk:'Slanted smile',gap:'Gap tooth'};
const mouthProfiles={
 fine:{width:76,lip:0,colour:'#c8757c',slant:0},
 full:{width:78,lip:11,colour:'#d85d65',slant:0},
 bow:{width:69,lip:8,colour:'#d65465',slant:0,bow:true},
 wide:{width:96,lip:0,colour:'#c8757c',slant:0,teeth:true},
 smirk:{width:84,lip:0,colour:'#c8757c',slant:-.12,teeth:true},
 gap:{width:80,lip:0,colour:'#c8757c',slant:0,gap:true,teeth:true}
};
// Each appearance is a complete family, registered to the same mouth anchor.
// Aperture, teeth and tongue are derived from the cue, never from a static icon.
function styledMouthSvg(key,p){
 const w=p.width, L=p.lip, paint=p.colour;
 let art='';
 if(key==='closed'||key==='MBP'||key==='sad'){
  const sad=key==='sad',pressed=key==='MBP';
  const y=sad?9:0,curve=sad?-15:pressed?2:10;
  if(L){
   const top=p.bow?`C${-w*.6} ${y-7-L} -18 ${y-13-L} -9 ${y-7} Q0 ${y-1} 9 ${y-7} C18 ${y-13-L} ${w*.6} ${y-7-L} ${w} ${y}`:`Q0 ${y-L*2} ${w} ${y}`;
   art+=shape(`M${-w} ${y} ${top} Q0 ${y+L*2+5} ${-w} ${y}Z`,paint,5);
  }
  art+=line(`M${-w} ${y} Q0 ${curve} ${w} ${y}`,pressed?6:5);
  if(!pressed)art+=line(`M${-w-4} ${y-3} q-4 4 0 9 M${w+4} ${y-3} q4 4 0 9`,3);
 }else{
  const round=key==='O'||key==='U',fv=key==='FV',ee=key==='EE',smile=key==='smile',laugh=key==='laugh';
  const width=round?w*(key==='O'?.48:.34):ee?w*1.04:fv?w*.88:w;
  const top=round?(key==='O'?-31:-19):laugh?-18:smile?-14:ee?-9:fv?-7:-16;
  const topControl=round?top-22:top+(smile||laugh?22:ee?8:-3);
  const bottom=round?(key==='O'?67:38):laugh?73:smile?42:ee?24:fv?25:67;
  const d=round?`M0 ${top-11} C${width*.78} ${top-11} ${width} ${top+2} ${width} ${(top+bottom)/2} C${width} ${bottom-3} ${width*.5} ${bottom} 0 ${bottom} C${-width*.5} ${bottom} ${-width} ${bottom-3} ${-width} ${(top+bottom)/2} C${-width} ${top+2} ${-width*.78} ${top-11} 0 ${top-11}Z`:`M${-width} ${top} Q0 ${topControl} ${width} ${top} C${width*1.08} ${bottom*.45} ${width*.5} ${bottom} 0 ${bottom} C${-width*.5} ${bottom} ${-width*1.08} ${bottom*.45} ${-width} ${top}Z`;
  if(L)art+=`<g transform="translate(0 4) scale(${1+L/Math.max(width,30)} ${1+L/85})">${shape(d,paint,5)}</g>`;
  art+=shape(d,inner,5.5);
  if(!round){
   const t=width-5,lower=ee?13:fv?8:top+20;
   const upper=top+2,mid=topControl+2;
   if(p.gap){
    // Open central gap remains dark at every speaking aperture.
    art+=shape(`M${-t} ${upper} Q${-t*.5} ${mid} -5 ${upper+(mid-upper)*.5} L-5 ${lower+3} Q${-t*.5} ${lower+3} ${-t+8} ${lower}Z`,white,2);
    art+=shape(`M5 ${upper+(mid-upper)*.5} Q${t*.5} ${mid} ${t} ${upper} L${t-8} ${lower} Q${t*.5} ${lower+3} 5 ${lower+3}Z`,white,2);
   }else art+=shape(`M${-t} ${upper} Q0 ${mid} ${t} ${upper} L${t-8} ${lower} Q0 ${lower+9} ${-t+8} ${lower}Z`,white,2.2);
   if(p.teeth)for(const ratio of [-.55,-.28,.28,.55]){
    const x=t*ratio;
    art+=line(`M${x} ${upper+(mid-upper)*(1-ratio*ratio)/2} L${x*.92} ${lower+3}`,1.7);
   }
  }
  if(!ee&&!fv&&key!=='U'&&!smile){
   const t=width*.43,y=bottom-13;
   art+=shape(`M${-t} ${y} Q0 ${y-20} ${t} ${y} Q0 ${bottom+1} ${-t} ${y}Z`,tongue,1.8);
  }
  if(fv)art+=line(`M${-width*.72} 12 Q0 30 ${width*.72} 12`,4.5);
  if(smile||laugh)art+=line(`M${-width-3} ${top} l-6 -5 M${width+3} ${top} l6 -5`,3.2);
 }
 return `<g transform="matrix(1 ${p.slant} 0 1 0 0)">${art}</g>`;
}

const roundedMouthProfiles={
 soft:{w:32,h:48,top:-9,bow:1,lip:4,c:'#c8757c'},
 classic:{w:42,h:29,top:-6,bow:0,lip:0,c:'#c8757c'},
 petite:{w:24,h:32,top:-7,bow:1,lip:3,c:'#c8757c'},
 fine:{w:29,h:43,top:-12,bow:-3,lip:0,c:'#c8757c'},
 full:{w:40,h:35,top:-10,bow:2,lip:7,c:'#d85d65'},
 bow:{w:32,h:42,top:-9,bow:8,lip:5,c:'#d65465'},
 wide:{w:50,h:32,top:-5,bow:-3,lip:0,c:'#c8757c',teeth:true},
 smirk:{w:40,h:35,top:-8,bow:2,lip:0,c:'#c8757c',slant:-.12},
 gap:{w:43,h:34,top:-8,bow:1,lip:0,c:'#c8757c',gap:true}
};
function roundedMouthSvg(key,style){
 const p=roundedMouthProfiles[style]||roundedMouthProfiles.soft;
 const puckered=key==='U',w=p.w*(puckered?.72:1),h=p.h*(puckered?.55:1),top=p.top+(puckered?3:0),b=p.bow;
 // Corners pull inward; the lower aperture broadens with the dropped jaw.
 const d=`M${-w} 3 C${-w*.95} ${top-3} ${-w*.45} ${top-7} -8 ${top+b} Q0 ${top+b+3} 8 ${top+b} C${w*.45} ${top-7} ${w*.95} ${top-3} ${w} 3 C${w*1.06} ${h*.5} ${w*.62} ${h} 0 ${h} C${-w*.62} ${h} ${-w*1.06} ${h*.5} ${-w} 3Z`;
 let art='';
 if(p.lip){
  art+=`<path d="M${-w-2} 1 C${-w*.8} ${top-p.lip} -15 ${top-p.lip-4} -8 ${top+b-2} Q0 ${top+b+1} 8 ${top+b-2} C15 ${top-p.lip-4} ${w*.8} ${top-p.lip} ${w+2} 1 L${w-2} 3 Q0 ${top} ${-w+2} 3Z" fill="${p.c}"/>`;
  art+=`<path d="M${-w*.82} ${h-6} Q0 ${h+5+p.lip*2} ${w*.82} ${h-6} Q0 ${h+1} ${-w*.82} ${h-6}Z" fill="${p.c}"/>`;
 }
 art+=shape(d,inner,4.7);
 if(!puckered&&(p.teeth||p.gap)){
  const t=w*.65,ty=top+5;
  if(p.gap)art+=shape(`M${-t} ${ty} Q${-t*.5} ${ty+3} -4 ${ty+3} L-4 ${ty+10} L${-t+3} ${ty+8}Z`,white,1.3)+shape(`M4 ${ty+3} Q${t*.5} ${ty+3} ${t} ${ty} L${t-3} ${ty+8} L4 ${ty+10}Z`,white,1.3);
  else art+=shape(`M${-t} ${ty} Q0 ${ty+5} ${t} ${ty} L${t-4} ${ty+8} Q0 ${ty+12} ${-t+4} ${ty+8}Z`,white,1.3);
 }
 if(!puckered){const t=w*.43,y=h-8;art+=`<path d="M${-t} ${y} Q0 ${y-10} ${t} ${y} Q0 ${h-1} ${-t} ${y}Z" fill="${tongue}"/>`;}
 if(!p.lip)art+=`<path d="M${-w*.4} ${h+7} Q0 ${h+11} ${w*.4} ${h+7}" fill="none" stroke="#a76c53" stroke-width="2" opacity=".5" stroke-linecap="round"/>`;
 return `<g transform="matrix(1 ${p.slant||0} 0 1 0 0)">${art}</g>`;
}
function mouthStyleTile(style){
 return `<svg viewBox="-125 -45 250 178" aria-hidden="true"><g transform="translate(0 -1) scale(.98)">${mouthSvg('closed',style)}</g><g transform="translate(-61 66) scale(.48)">${mouthSvg('smile',style)}</g><g transform="translate(61 66) scale(.48)">${mouthSvg('A',style)}</g><g fill="#68717d" font-family="sans-serif" font-size="12" text-anchor="middle"><text y="35">REST</text><text x="-61" y="122">SMILE</text><text x="61" y="122">TALK</text></g></svg>`;
}
function mouthSvg(key,style=state.mouthStyle){
 if(key==='O'||key==='U')return roundedMouthSvg(key,style);
 if(mouthProfiles[style])return styledMouthSvg(key,mouthProfiles[style]);
 let art=baseMouthSvg(key);
 if(style==='classic')art=art.replaceAll(lip,state.skinColour||skin);
 const scale=style==='petite'?'0.78 0.82':style==='classic'?'1.08 0.88':'1 1';
 return `<g transform="scale(${scale})">${art}</g>`;
}
function baseMouthSvg(key){return globalThis.UmtoArtwork.mouth[key]||'';}

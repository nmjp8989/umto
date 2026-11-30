'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
function baseEyesSvg(key){
 let out='';
 for(const [cx,side] of [[546,-1],[711,1]]){
   const cy=607,looking=eyeGaze(key).x*24,lookY=eyeGaze(key).y*23,closed=key==='closed',happy=key==='happy';
   if(closed||happy){
     const curve=happy?-42:18;
     out+=line(`M${cx-60} ${cy+1} Q${cx} ${cy+curve} ${cx+60} ${cy+1}`,9.5);
     if(happy)out+=`<path d="M${cx-39} ${cy-3} Q${cx} ${cy-24} ${cx+37} ${cy-3}" stroke="#ab6b50" stroke-width="3" opacity=".8" fill="none"/>`;
   }else{
     const wide=key==='surprised',half=key==='sleepy';
     const w=wide?57:58,h=wide?58:40;
     const upper=`M${cx-w} ${cy-9} Q${cx-w+11} ${cy-h-12} ${cx} ${cy-h-12} Q${cx+w-13} ${cy-h-10} ${cx+w} ${cy-9}`;
     const p=`${upper} Q${cx+w-10} ${cy+h-8} ${cx} ${cy+h-6} Q${cx-w+8} ${cy+h-7} ${cx-w} ${cy-9}Z`;
     out+=shape(p,'#fffefa',9.2);
     // A large expressive iris fills most of the opening; pupil and catchlights
     // travel with the gaze and stay clipped inside the lid across visemes.
     const ix=cx+looking,iy=cy-8+lookY,ir=wide?26:28,clip=`base-eye-${cx}-${key}`;
     out+=`<defs><clipPath id="${clip}"><path d="${p}"/></clipPath></defs><g clip-path="url(#${clip})">`;
     out+=`<circle cx="${ix}" cy="${iy}" r="${ir}" fill="#3a2a23"/>`;
     out+=`<circle cx="${ix}" cy="${iy}" r="${ir-1.5}" fill="none" stroke="#1a1210" stroke-width="3" opacity=".5"/>`;
     out+=`<circle cx="${ix}" cy="${iy+2}" r="${(ir*.5).toFixed(1)}" fill="#1a1210"/>`;
     out+=`<path d="M${(ix-ir*.936).toFixed(1)} ${(iy-ir*.35).toFixed(1)} A${ir} ${ir} 0 0 1 ${(ix+ir*.936).toFixed(1)} ${(iy-ir*.35).toFixed(1)}Z" fill="#1a1210" opacity=".22"/>`;
     out+=`<circle cx="${(ix-ir*.34).toFixed(1)} ${(iy-ir*.4).toFixed(1)}" r="${(ir*.24).toFixed(1)}" fill="#fff"/>`;
     out+=`<circle cx="${(ix+ir*.32).toFixed(1)} ${(iy+ir*.36).toFixed(1)}" r="${(ir*.11).toFixed(1)}" fill="#fff" opacity=".75"/>`;
     out+=`</g>`;
     if(half){
       out+=shape(`${upper} Q${cx+24} ${cy+7} ${cx} ${cy+4} Q${cx-24} ${cy+7} ${cx-w} ${cy-9}Z`,'url(#skinFill)',5.3);
     }else{
       out+=line(upper,7);
     }
     out+=`<path d="M${cx-34} ${cy+h-2} Q${cx} ${cy+h+5} ${cx+34} ${cy+h-2}" stroke="#b97954" stroke-width="2.5" opacity=".32" fill="none"/>`;
   }
   // Both lashes start at the actual outer corner of the current eyelid.
   const x=cx+side*(closed||happy?60:key==='surprised'?57:58);
   const y=cy+(closed||happy?1:-9);
   out+=line(`M${x} ${y} Q${x+side*12} ${y-1} ${x+side*18} ${y-17}`,6.2);
   out+=line(`M${x} ${y} Q${x+side*13} ${y+5} ${x+side*21} ${y-5}`,4.8);
 }
 return out;
}

function eyeGaze(key){
 // Neutral gaze follows the face yaw; deliberate looks and expression offsets remain available.
 const turn=cameraDirections[cameraView]||0,offset=(state.gazeX||0)/100;
 return {x:key==='left'?-1:key==='right'?1:Math.max(-1,Math.min(1,turn*.8+offset)),y:Math.max(-1,Math.min(1,(state.gazeY||0)/100))};
}

const eyeStyles={halfCircle:'Flat-top half circle',lowAlmond:'Low almond',slit:'Narrow crescent',heavyLid:'Heavy-lid cartoon',round:'Round lashes',almond:'Almond lashes',compact:'Compact lashes',toon:'Classic cartoon',oval:'Tall oval',wideOval:'Soft oval',button:'Button eyes',dot:'Dot eyes',bold:'Bold pupils',hooded:'Hooded',tapered:'Tapered',droop:'Gentle droop',ring:'Ring iris',warmAlmond:'Warm natural almond',naturalChild:'Natural round child',naturalYouth:'Youthful almond',naturalSoft:'Soft expressive almond',naturalStrong:'Defined almond',naturalMature:'Gentle mature eyes',naturalToddler:'Gentle toddler eyes'};
const eyeProfiles={
 toon:{w:70,h:64,pupil:14},oval:{w:51,h:70,pupil:15,vertical:true},wideOval:{w:70,h:44,pupil:14},
 button:{w:43,h:44,pupil:12,iris:true},dot:{w:43,h:40,pupil:13,dot:true},
 bold:{w:58,h:64,pupil:32},hooded:{w:69,h:49,pupil:20,lid:.48},
 tapered:{w:70,h:36,pupil:15,slant:-.13},droop:{w:64,h:42,pupil:14,slant:.18},
 ring:{w:56,h:51,pupil:15,iris:true}
};
function styledEyesSvg(key,p){
 let out='';
 for(const [cx,side] of [[546,-1],[711,1]]){
  const cy=607,closed=key==='closed',happy=key==='happy',wide=key==='surprised',sleepy=key==='sleepy';
  const w=p.w,h=p.h*(wide?1.18:1),slant=(p.slant||0)*-side;
  let eye='';
  if(closed||happy){
   const arch=happy?-h*.8:h*.32;
   eye+=line(`M${-w} 3 Q0 ${arch} ${w} 3`,p.dot?5:6.5);
   if(happy&&!p.dot)eye+=`<path d="M${-w*.65} ${-h*.20} Q0 ${-h*.63} ${w*.65} ${-h*.20}" fill="none" stroke="#a76c53" stroke-width="2.3" opacity=".45"/>`;
  }else{
   const gaze=eyeGaze(key),dx=gaze.x*Math.min(25,w*.35),dy=gaze.y*Math.min(22,h*.36);
   const r=p.pupil*(wide?.77:1);
   if(!p.dot){
    const d=p.slant?`M${-w} 0 Q${-w*.55} ${-h} 0 ${-h*.82} Q${w*.65} ${-h*.75} ${w} 0 Q${w*.6} ${h} 0 ${h} Q${-w*.5} ${h} ${-w} 0Z`:`M${-w} 0 C${-w} ${-h*.68} ${-w*.5} ${-h} 0 ${-h} C${w*.5} ${-h} ${w} ${-h*.68} ${w} 0 C${w} ${h*.68} ${w*.5} ${h} 0 ${h} C${-w*.5} ${h} ${-w} ${h*.68} ${-w} 0Z`;
    eye+=shape(d,white,6.5)+`<defs><clipPath id="gaze-${cx}-${key}-${w}-${h}"><path d="${d}"/></clipPath></defs><g clip-path="url(#gaze-${cx}-${key}-${w}-${h})">`;
    if(p.iris)eye+=`<circle cx="${dx}" cy="${1+dy}" r="${Math.min(w*.62,h*.72,r+9)}" fill="#fffdfa" stroke="${ink}" stroke-width="3"/>`;
   }
   eye+=p.vertical?`<ellipse cx="${dx}" cy="${1+dy}" rx="${r*.72}" ry="${r*1.2}" fill="${ink}"/>`:`<circle cx="${dx}" cy="${1+dy}" r="${r}" fill="${ink}"/>`;
   if(p.pupil>20)eye+=`<circle cx="${dx-r*.3}" cy="${-r*.35+dy}" r="${r*.18}" fill="white"/>`;
   if(!p.dot)eye+='</g>';
   if(!p.dot&&(sleepy||p.lid)){
    const lidY=sleepy?h*.12:-h*(1-(p.lid||0));
    // The eyelid follows the original upper eye contour and meets its corners.
    const top=p.slant?`Q${-w*.55} ${-h} 0 ${-h*.82} Q${w*.65} ${-h*.75} ${w} 0`:`C${-w} ${-h*.68} ${-w*.5} ${-h} 0 ${-h} C${w*.5} ${-h} ${w} ${-h*.68} ${w} 0`;
    eye+=shape(`M${-w} 0 ${top} Q${w*.45} ${lidY} 0 ${lidY} Q${-w*.45} ${lidY} ${-w} 0Z`,'url(#skinFill)',4);
   }
   if(p.dot&&sleepy)eye+=line(`M${-r-3+dx} -4 H${r+3+dx}`,3);
  }
  out+=`<g transform="translate(${cx} ${cy}) matrix(1 ${slant} 0 1 0 0)">${eye}</g>`;
 }
 return out;
}

function eyesSvg(key,style=state.eyeStyle){
 if(style==='warmAlmond')return warmAlmondEyesSvg(key);
 if(Object.hasOwn(naturalEyeProfiles,style))return naturalPortraitEyesSvg(key,style);
 if(['halfCircle','lowAlmond','slit','heavyLid'].includes(style))return referenceEyesSvg(key,style);
 if(eyeProfiles[style])return styledEyesSvg(key,eyeProfiles[style]);
 const scale=style==='almond'?'1.16 .78':style==='compact'?'.92 .95':'1.12 1.12';
 return `<g transform="translate(627 607) scale(${scale}) translate(-627 -607)">${baseEyesSvg(key)}</g>`;
}


function referenceEyesSvg(key,style){
 return [546,711].map(cx=>{
  const dx=eyeGaze(key).x*25,dy=eyeGaze(key).y*14,wide=key==='surprised',sleepy=key==='sleepy';
  const w=style==='slit'?66:64;
  if(key==='closed'||key==='happy')return `<g transform="translate(${cx} 607)">${line(key==='happy'?`M-${w} 12 Q0 -35 ${w} 12`:`M-${w} 4 Q0 17 ${w} 4`,7)}</g>`;
  let d;
  if(style==='halfCircle'||style==='heavyLid'){
   const top=style==='heavyLid'?0:-15,h=wide?67:sleepy?24:47;
   d=`M-${w} ${top} H${w} C${w-4} ${h} ${-w+4} ${h} -${w} ${top}Z`;
  }else{
   const up=wide?56:sleepy?14:style==='slit'?19:42,low=wide?29:style==='slit'?11:8;
   d=`M-${w} 9 Q-5 ${-up} ${w} 9 Q0 ${low} -${w} 9Z`;
  }
  const id=`reference-eye-${style}-${key}-${cx}`,r=style==='slit'?21:30;
  return `<g transform="translate(${cx} 607)"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${white}"/><g clip-path="url(#${id})"><circle cx="${dx}" cy="${(style==='halfCircle'?-14:style==='heavyLid'?-2:-4)+dy}" r="${r}" fill="${ink}"/></g><path d="${d}" fill="none" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/></g>`;
 }).join('');
}


// A softer adult eye, with a curved upper lid, clean corners and warm brown
// irises. Designed for Harpreet without changing other presets or eye styles.
// Register both eyes on the same shared centres as the original rig.
function warmAlmondEyesSvg(key){
 const gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy';
 const wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const w=57,upper=wide?48:sleepy?17:33,lower=wide?35:sleepy?15:23;
  const tilt=side*-0.035;
  const wrap=art=>`<g transform="translate(${cx} 607) matrix(1 ${tilt} 0 1 0 0)">${art}</g>`;
  if(closed||happy){
   const arch=happy?-32:12;
   return wrap(line(`M-${w} 1 Q-4 ${arch} ${w} 1`,6.5)+(happy?`<path d="M-35 -5 Q0 -24 35 -5" fill="none" stroke="#9c6446" stroke-width="2.5" opacity=".45"/>`:''));
  }
  const top=`M-${w} 2 C-42 ${-upper*.78} -19 ${-upper} 1 ${-upper} C23 ${-upper} 43 ${-upper*.72} ${w} 2`;
  const contour=`${top} C40 ${lower*.86} 19 ${lower} 0 ${lower} C-24 ${lower} -42 ${lower*.73} -${w} 2Z`;
  const id=`warm-eye-${cx}-${key}`,dx=gaze.x*21,dy=gaze.y*13-2,r=wide?24:sleepy?23:26;
  const iris=`<circle cx="${dx}" cy="${dy}" r="${r}" fill="#3e2b22" stroke="#241813" stroke-width="2.4"/><circle cx="${dx}" cy="${dy+3}" r="${r*.73}" fill="#67452e"/><circle cx="${dx}" cy="${dy+1}" r="${r*.49}" fill="#1d1512"/><circle cx="${dx-r*.33}" cy="${dy-r*.36}" r="${r*.20}" fill="#fffdf6"/><circle cx="${dx+r*.30}" cy="${dy+r*.30}" r="${r*.085}" fill="#fffdf6" opacity=".78"/>`;
  // Fine lower outline; the upper lid provides the visual weight. No
  // exaggerated outer eyelashes, and no disconnected details.
  return wrap(`<defs><clipPath id="${id}"><path d="${contour}"/></clipPath></defs><path d="${contour}" fill="#fffaf3" stroke="#372821" stroke-width="4.1" stroke-linejoin="round"/><g clip-path="url(#${id})">${iris}</g><path d="${top}" stroke="#241914" stroke-width="6.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-32 ${lower+8} Q0 ${lower+15} 32 ${lower+8}" stroke="#a7684b" stroke-width="2.4" fill="none" opacity=".40" stroke-linecap="round"/>`);
 }).join('');
}

// Shared natural eye family for gallery presets. Keep the same head anchors and
// eye rig contracts. Profiles change the actual lid contours and iris size,
// rather than scaling both eyes or putting a detached dot on the sclera.
const naturalEyeProfiles={
 naturalChild:{w:55,up:40,low:30,iris:30,tilt:.018,stroke:5.4,round:.64,crease:0},
 naturalYouth:{w:57,up:35,low:25,iris:27,tilt:.028,stroke:5.5,round:.53,crease:0},
 naturalSoft:{w:58,up:34,low:24,iris:26,tilt:.045,stroke:5.3,round:.49,crease:.14},
 naturalStrong:{w:59,up:31,low:22,iris:25,tilt:.014,stroke:6.2,round:.48,crease:.28},
 naturalMature:{w:55,up:29,low:23,iris:25,tilt:-.018,stroke:5,round:.52,crease:.65},
 naturalToddler:{w:49,up:36,low:30,iris:28,tilt:0,stroke:5.1,round:.72,crease:0}
};
function naturalPortraitEyesSvg(key,style){
 const p=naturalEyeProfiles[style],gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy',wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 const w=p.w,up=wide?p.up*1.32:sleepy?p.up*.55:p.up,low=wide?p.low*1.22:sleepy?p.low*.70:p.low;
 const fmt=n=>Number(n.toFixed(2));
 const curve=(start,control1,control2,end)=>'C'+[control1,control2,end].map(v=>v.map(fmt).join(' ')).join(' ');
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const tilt=-side*p.tilt,wrap=a=>`<g transform="translate(${cx} 607) matrix(1 ${tilt} 0 1 0 0)">${a}</g>`;
  const stroke=(d,c,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(closed||happy){
   const arch=happy?-p.up*.94:p.low*.46;
   let a=stroke(`M-${w} 1 Q0 ${fmt(arch)} ${w} 1`,'#2b201c',p.stroke);
   if(happy&&p.crease)a+=stroke(`M${fmt(-w*.61)} 5 Q0 ${fmt(arch*.54+7)} ${fmt(w*.61)} 5`,'#a16a51',2.2,.30);
   return wrap(a);
  }
  // Both corners stay attached as upper/lower lids vary. Curved adult and
  // rounder child contours keep the irises contained even at extreme gaze.
  const shoulder=w*p.round,inner=side*1.5;
  const top=`M-${w} 2 `+curve(null,[-w*.89,-up*.64],[-shoulder,-up],[inner,-up])+curve(null,[shoulder,-up],[w*.89,-up*.64],[w,2]);
  const d=top+curve(null,[w*.82,low*.80],[shoulder,low],[0,low])+curve(null,[-shoulder,low],[-w*.82,low*.80],[-w,2])+'Z';
  const r=p.iris*(wide?.94:1),dx=fmt(gaze.x*Math.min(23,w-r*.65)),dy=fmt(gaze.y*Math.min(14,(up+low)*.22)-2);
  const id=`natural-eye-${style}-${cx}-${key}`,circle=(x,y,rad,fill,attrs='')=>`<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${fmt(rad)}" fill="${fill}" ${attrs}/>`;
  const iris=circle(dx,dy,r,'#3b2b23','stroke="#261c18" stroke-width="1.8"')+
   circle(dx,dy+1,r*.80,'#68492f')+
   circle(dx,dy-1,r*.55,'#211714')+
   circle(dx-r*.32,dy-r*.35,r*.20,'#fffdf6')+
   circle(dx+r*.32,dy+r*.32,r*.085,'#fffdf6','opacity=".76"');
  let a=`<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#fffaf5" stroke="#392b25" stroke-width="3.9" stroke-linejoin="round"/><g clip-path="url(#${id})">${iris}</g>`;
  a+=stroke(top,'#2b201c',p.stroke);
  if(p.crease){
   a+=stroke(`M${fmt(-w*.70)} ${fmt(-up*.65-9)} Q0 ${fmt(-up-19)} ${fmt(w*.70)} ${fmt(-up*.65-9)}`,'#9d6048',2.4,p.crease*.64);
   a+=stroke(`M${fmt(-w*.52)} ${fmt(low+7)} Q0 ${fmt(low+13)} ${fmt(w*.52)} ${fmt(low+7)}`,'#a66a50',2.1,p.crease*.62);
  }
  return wrap(a);
 }).join('');
}

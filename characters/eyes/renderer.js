'use strict';
// Shared natural eye component. Preserve the common face registration.
function eyeGaze(key){
 // Neutral gaze follows the face yaw; deliberate looks and expression offsets remain available.
 const turn=cameraDirections[artworkView()]||0,offset=(state.gazeX||0)/100;
 const mirror=artworkView()==='profileLeft'?-1:1;
 return {x:mirror*(key==='left'?-1:key==='right'?1:Math.max(-1,Math.min(1,turn*.8+offset))),y:Math.max(-1,Math.min(1,(state.gazeY||0)/100))};
}


const eyeStyles={
 warmAlmond:'Warm natural almond',
 naturalChild:'Natural round child',
 naturalYouth:'Youthful almond',
 naturalSoft:'Soft expressive almond',
 naturalStrong:'Defined almond',
 naturalMature:'Gentle mature eyes',
 naturalToddler:'Gentle toddler eyes'
};
// Compatibility aliases only: obsolete styles have no artwork or picker tile.
// Existing exported rigs and story JSON are upgraded at the renderer boundary.
const legacyEyeReplacements=Object.freeze({
 halfCircle:'naturalMature',lowAlmond:'naturalYouth',slit:'naturalYouth',
 heavyLid:'naturalMature',round:'naturalSoft',almond:'naturalSoft',
 compact:'naturalYouth',toon:'warmAlmond',oval:'naturalSoft',
 wideOval:'naturalSoft',button:'naturalChild',dot:'naturalChild',
 bold:'naturalStrong',hooded:'naturalStrong',tapered:'naturalYouth',
 droop:'naturalMature',ring:'warmAlmond'
});
function normalizeEyeStyle(style,category='',bodyType=''){
 if(Object.hasOwn(eyeStyles,style))return style;
 if(bodyType==='toddler')return 'naturalToddler';
 if(category==='elders')return 'naturalMature';
 if(category==='kids'||bodyType==='child'){
  return ['almond','lowAlmond','slit','tapered','compact','hooded'].includes(style)?'naturalYouth':'naturalChild';
 }
 return Object.hasOwn(legacyEyeReplacements,style)?legacyEyeReplacements[style]:'naturalSoft';
}
function eyesSvg(key,style=state.eyeStyle){
 const selected=normalizeEyeStyle(style,'',state.bodyType);
 return selected==='warmAlmond'?warmAlmondEyesSvg(key):naturalPortraitEyesSvg(key,selected);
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

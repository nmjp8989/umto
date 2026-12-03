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
 naturalGraceful:'Soft tapered almond',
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
 const visualStyle=normalizeVisualStyle(state.visualStyle);
 if(visualStyle!=='cinematic')return inkedEyesSvg(key,selected,visualStyle);
 return selected==='warmAlmond'?warmAlmondEyesSvg(key):naturalPortraitEyesSvg(key,selected);
}

// A softer adult eye, with a curved upper lid, clean corners and warm brown
// irises. Designed for Harpreet without changing other presets or eye styles.
// Register both eyes on the same shared centres as the original rig.
function warmAlmondEyesSvg(key){
 const gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy';
 const wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const w=57,upper=wide?48:sleepy?17:33,lower=wide?35:sleepy?15:happy?17:23;
  const tilt=side*-0.035;
  const wrap=art=>`<g transform="translate(${cx} 607) matrix(1 ${tilt} 0 1 0 0)">${art}</g>`;
  if(closed)return wrap(line(`M-${w} 1 Q-4 12 ${w} 1`,6.5));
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
const premiumAlmondEye={w:57,up:33,low:23,iris:26,tilt:.035,round:.41};
const naturalEyeProfiles={
 naturalChild:{w:55,up:40,low:30,iris:30,tilt:.018,stroke:5.4,round:.64,crease:0},
 naturalYouth:{w:57,up:35,low:25,iris:27,tilt:.028,stroke:5.5,round:.53,crease:0},
 naturalSoft:{w:58,up:34,low:24,iris:26,tilt:.045,stroke:5.3,round:.49,crease:.14},
 naturalGraceful:{w:54,up:28,low:18,iris:22,tilt:.058,stroke:4.4,round:.40,crease:.23},
 naturalStrong:{w:59,up:31,low:22,iris:25,tilt:.014,stroke:6.2,round:.48,crease:.28},
 naturalMature:{w:55,up:29,low:23,iris:25,tilt:-.018,stroke:5,round:.52,crease:.65},
 naturalToddler:{w:49,up:36,low:30,iris:28,tilt:0,stroke:5.1,round:.72,crease:0}
};
const inkedEyeStyles={
 premium:{width:7,upper:1.35,lower:1.05,stroke:7.5,pupil:.57,sclera:'#fffdf6'},
 clearLine:{width:0,upper:.94,lower:.93,stroke:5.5,pupil:.54,sclera:'#fffdf4',iris:'#795741'},
 sundayComics:{width:-10,upper:.80,lower:.76,stroke:10,pupil:.43,sclera:'#fff0d3'},
 physicalComedy:{width:-2,upper:1.68,lower:1.27,stroke:8,pupil:.70,sclera:'#fffdf6'}
};
// Keep the existing eye anchors so gaze, blinks and profile projection work for each drawing.
function inkedEyesSvg(key,style,visualStyle){
 const profile=naturalEyeProfiles[style]||premiumAlmondEye,design=inkedEyeStyles[visualStyle];
 const inkColour=CHARACTER_STYLE_ART[visualStyle].ink;
 const gaze=eyeGaze(key),closed=key==='closed'||key==='blink';
 const wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 const w=profile.w+design.width,shoulder=w*(.47+profile.round*.37),radius=profile.iris*design.pupil;
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const comedy=visualStyle==='physicalComedy',offset=comedy?side*9:0;
  const up=profile.up*(wide?(visualStyle==='premium'?1.70:design.upper*1.26):sleepy?.58:design.upper)+offset;
  const low=profile.low*(wide?(visualStyle==='premium'?1.30:design.lower*1.24):key==='happy'?.55:design.lower);
  const tilt=-side*profile.tilt+(comedy?.09:0);
  const wrap=art=>`<g transform="translate(${cx} ${607-offset*.55}) matrix(1 ${tilt} 0 1 0 0)">${art}</g>`;
  const contourPath=(d,fill,stroke)=>`<path d="${d}" fill="${fill}" stroke="${inkColour}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(closed)return wrap(contourPath(`M-${w} 1 Q0 ${low*.76} ${w} 1`,'none',design.stroke*1.2));
  const end=visualStyle==='clearLine'?w*.83:w;
  const top=`M-${w} 2 C-${end} ${-up*.70} -${shoulder} ${-up} 0 ${-up} C${shoulder} ${-up} ${end} ${-up*.70} ${w} 2`;
  const contour=top+` C${end} ${low*.73} ${shoulder} ${low} 0 ${low} C-${shoulder} ${low} -${end} ${low*.73} -${w} 2Z`;
  const id=`${visualStyle}-eye-${cx}-${key}`,dx=gaze.x*(w-radius)*.72,dy=gaze.y*Math.min(18,(up+low)*.24)-3;
  const iris=design.iris?`<circle cx="${dx}" cy="${dy}" r="${radius*1.36}" fill="${design.iris}"/>`:'';
  const glint=visualStyle==='sundayComics'?'':`<circle cx="${dx-radius*.27}" cy="${dy-radius*.32}" r="${radius*.21}" fill="#fffdf6"/>`;
  return wrap(`<defs><clipPath id="${id}"><path d="${contour}"/></clipPath></defs>`+
   contourPath(contour,design.sclera,design.stroke)+`<g clip-path="url(#${id})">${iris}<circle cx="${dx}" cy="${dy}" r="${radius}" fill="${inkColour}"/>${glint}</g>`);
 }).join('');
}
function naturalPortraitEyesSvg(key,style){
 const p=naturalEyeProfiles[style],gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy',wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 // A smile lifts the cheek and lower lid slightly; the iris stays visible.
 const w=p.w,up=wide?p.up*1.32:sleepy?p.up*.55:p.up,low=p.low*(wide?1.22:sleepy?.70:happy?.77:1);
 const fmt=n=>Number(n.toFixed(2));
 const curve=(start,control1,control2,end)=>'C'+[control1,control2,end].map(v=>v.map(fmt).join(' ')).join(' ');
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const tilt=-side*p.tilt,wrap=a=>`<g transform="translate(${cx} 607) matrix(1 ${tilt} 0 1 0 0)">${a}</g>`;
  const stroke=(d,c,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(closed)return wrap(stroke(`M-${w} 1 Q0 ${fmt(p.low*.46)} ${w} 1`,'#2b201c',p.stroke));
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

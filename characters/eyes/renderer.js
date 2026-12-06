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
let eyeArtSerial=0;
function eyesSvg(key,style=state.eyeStyle){
 const selected=normalizeEyeStyle(style,'',state.bodyType);
 const visualStyle=globalThis.UmtoCharacterStyles.normalize(state.visualStyle);
 if(visualStyle==='storybook')return storybookEyesSvg(key,selected);
 if(visualStyle==='farside')return farsideEyesSvg(key,selected);
 if(visualStyle!=='cinematic')return inkedEyesSvg(key,selected,visualStyle);
 return selected==='warmAlmond'?warmAlmondEyesSvg(key):naturalPortraitEyesSvg(key,selected);
}

function eyelashAndKajalSvg(w,up,low,side,ink='#241914',sx=v=>v){
 const lash=typeof state!=='undefined'?(state.eyelashLength||'natural'):'natural';
 const kajal=typeof state!=='undefined'&&!!state.detailKajal;
 const fmt=n=>Number(n.toFixed(2));
 let out='';
 if(kajal){
  out+=`<path data-eye-kajal="" d="M${sx(fmt(-w*.86))} ${fmt(low*.42)} Q0 ${fmt(low+2.2)} ${sx(fmt(w*.92))} ${fmt(low*.38)} L${sx(fmt(w+9))} ${fmt(-2)} Q${sx(fmt(w*.88))} ${fmt(low*.12)} ${sx(fmt(w*.74))} ${fmt(low*.35)}" fill="none" stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>`;
 }
 if(lash==='subtle'){
  // Soften heavy crest slightly via no extra lashes.
  return out;
 }
 if(lash==='full'||lash==='long'){
  const len=lash==='long'?15.5:9.5;
  const thick=lash==='long'?3.4:2.5;
  const f1=sx(fmt(w*.62)),f2=sx(fmt(w*.82)),f3=sx(fmt(w*.96));
  const y1=fmt(-up*.62),y2=fmt(-up*.34),y3=fmt(-2);
  out+=`<path data-eye-lashes="${lash}" d="M${f1} ${y1} Q${sx(fmt(w*.76))} ${fmt(y1-len*.75)} ${sx(fmt(w*.88))} ${fmt(y1-len)} M${f2} ${y2} Q${sx(fmt(w*.98))} ${fmt(y2-len*.55)} ${sx(fmt(w*1.10))} ${fmt(y2-len*.75)} M${f3} ${y3} Q${sx(fmt(w+len*.72))} ${fmt(y3-len*.28)} ${sx(fmt(w+len))} ${fmt(y3-len*.45)}" fill="none" stroke="${ink}" stroke-width="${thick}" stroke-linecap="round"/>`;
  if(lash==='long'){
   out+=`<path d="M${sx(fmt(w*.34))} ${fmt(-up*.94)} Q${sx(fmt(w*.45))} ${fmt(-up*.94-len*.65)} ${sx(fmt(w*.56))} ${fmt(-up*.94-len*.85)}" fill="none" stroke="${ink}" stroke-width="2.7" stroke-linecap="round"/>`;
  }
 }
 return out;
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
  const lashW=(typeof state!=='undefined'&&state.eyelashLength==='subtle')?4.4:6.4;
  return wrap(`<defs><clipPath id="${id}"><path d="${contour}"/></clipPath></defs><path d="${contour}" fill="#fffaf3" stroke="#372821" stroke-width="4.1" stroke-linejoin="round"/><g clip-path="url(#${id})">${iris}</g><path d="${top}" stroke="#241914" stroke-width="${lashW}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-32 ${lower+8} Q0 ${lower+15} 32 ${lower+8}" stroke="#a7684b" stroke-width="2.4" fill="none" opacity=".40" stroke-linecap="round"/>${eyelashAndKajalSvg(w,upper,lower,side,'#241914',v=>v*side)}`);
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
   contourPath(contour,design.sclera,design.stroke)+`<g clip-path="url(#${id})">${iris}<circle cx="${dx}" cy="${dy}" r="${radius}" fill="${inkColour}"/>${glint}</g>${eyelashAndKajalSvg(w,up,low,side,inkColour,v=>v*side)}`);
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
  a+=stroke(top,'#2b201c',typeof state!=='undefined'&&state.eyelashLength==='subtle'?p.stroke*.74:p.stroke);
  if(p.crease){
   a+=stroke(`M${fmt(-w*.70)} ${fmt(-up*.65-9)} Q0 ${fmt(-up-19)} ${fmt(w*.70)} ${fmt(-up*.65-9)}`,'#9d6048',2.4,p.crease*.64);
   a+=stroke(`M${fmt(-w*.52)} ${fmt(low+7)} Q0 ${fmt(low+13)} ${fmt(w*.52)} ${fmt(low+7)}`,'#a66a50',2.1,p.crease*.62);
  }
  a+=eyelashAndKajalSvg(w,up,low,side,'#2b201c',v=>v*side);
  return wrap(a);
 }).join('');
}
function storybookEyesSvg(key,style){
 const p=naturalEyeProfiles[style]||premiumAlmondEye;
 const gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy';
 const wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 const w=p.w+1,up=wide?p.up*1.36:sleepy?p.up*.54:p.up*1.12;
 const low=p.low*(wide?1.24:sleepy?.72:happy?.74:1.06);
 const fmt=n=>Number(n.toFixed(2));
 const wing=['naturalGraceful','naturalSoft'].includes(style)?7.5:['naturalChild','naturalToddler'].includes(style)?4.0:5.5;
 const crest=Math.max(4.8,(p.stroke||5.4)*1.2);
 return [[546,-1],[711,1]].map(([cx,side])=>{
  const tilt=-side*p.tilt,sx=v=>fmt(side*v);
  const wrap=a=>`<g transform="translate(${cx} 607) matrix(1 ${tilt} 0 1 0 0)">${a}</g>`;
  const stroke=(d,c,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(closed){
   const cy=fmt(p.low*.56),wingOut=sx(w+wing*.7),wingY=fmt(-2.5);
   const lidWash=`M${sx(-w*.85)} 0 Q0 ${fmt(-p.up*.46)} ${sx(w*.85)} 0 Q0 ${cy} ${sx(-w*.85)} 0Z`;
   const ribbon=`M${sx(-w)} 1 Q0 ${fmt(cy+2.8)} ${sx(w)} 0 Q${sx(w+wing*.45)} -1 ${wingOut} ${wingY} Q${sx(w)} ${fmt(cy*.22)} ${sx(w*.74)} ${fmt(cy*.34)} Q0 ${fmt(cy-1.8)} ${sx(-w)} 1Z`;
   const lash2=`M${sx(w*.88)} 2 Q${sx(w+wing*.55)} 4 ${sx(w+wing*.82)} 2`;
   return wrap(`<path d="${lidWash}" fill="#b86b59" opacity=".16"/><path d="${ribbon}" fill="#3a2224"/><path d="${lash2}" fill="none" stroke="#3a2224" stroke-width="2.4" stroke-linecap="round"/>`);
  }
  if(happy){
   const peak=fmt(-p.up*.94),arch=`M${sx(-w*.92)} 5 Q0 ${peak} ${sx(w*.92)} 5`;
   const ribbon=`M${sx(-w*.94)} 5 Q0 ${fmt(peak-6.2)} ${sx(w*.94)} 4 Q${sx(w+wing*.65)} 0 ${sx(w+wing*.85)} -3 Q${sx(w*.90)} 3 ${sx(w*.86)} 6 Q0 ${fmt(peak+1.2)} ${sx(-w*.94)} 5Z`;
   const cheekLift=stroke(`M${sx(-w*.68)} 13 Q0 3 ${sx(w*.68)} 13`,'#bf6858',2.6,.46);
   return wrap(`<path d="${ribbon}" fill="#3a2224"/>`+stroke(arch,'#3a2224',2.2)+cheekLift);
  }
  const shoulder=w*p.round,lidW=wide?wing*.45:sleepy?wing*.65:wing;
  const top=`M${sx(-w)} 2 C${sx(-w*.86)} ${fmt(-up*.66)} ${sx(-shoulder)} ${fmt(-up)} 0 ${fmt(-up)} C${sx(shoulder)} ${fmt(-up)} ${sx(w*.86)} ${fmt(-up*.62)} ${sx(w)} 2`;
  const contour=`${top} C${sx(w*.82)} ${fmt(low*.82)} ${sx(shoulder)} ${fmt(low)} 0 ${fmt(low)} C${sx(-shoulder)} ${fmt(low)} ${sx(-w*.82)} ${fmt(low*.80)} ${sx(-w)} 2Z`;
  const lash=`M${sx(-w-1)} 2 C${sx(-w*.86)} ${fmt(-up*.66-crest*.48)} ${sx(-shoulder)} ${fmt(-up-crest)} 0 ${fmt(-up-crest*.92)} C${sx(shoulder)} ${fmt(-up-crest)} ${sx(w*.88)} ${fmt(-up*.62-crest*.56)} ${sx(w+lidW)} ${fmt(-2-lidW*.38)} Q${sx(w+lidW*.42)} 2 ${sx(w)} 2.5 C${sx(w*.86)} ${fmt(-up*.62+1.2)} ${sx(shoulder)} ${fmt(-up+1.4)} 0 ${fmt(-up+1.4)} C${sx(-shoulder)} ${fmt(-up+1.4)} ${sx(-w*.86)} ${fmt(-up*.66+1.2)} ${sx(-w)} 2Z`;
  const serial=++eyeArtSerial;
  const clipId=`sb-eye-clip-${serial}`,scleraId=`sb-eye-sclera-${serial}`,irisId=`sb-eye-iris-${serial}`;
  const r=p.iris*(wide?.94:1.07);
  const dx=fmt(gaze.x*Math.min(22,w-r*.62)),dy=fmt(gaze.y*Math.min(13,(up+low)*.20)-2);
  const defs=`<defs><clipPath id="${clipId}"><path d="${contour}"/></clipPath><linearGradient id="${scleraId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ebd9ce"/><stop offset="28%" stop-color="#fffaf1"/><stop offset="100%" stop-color="#fffdf9"/></linearGradient><radialGradient id="${irisId}" cx="50%" cy="42%" r="58%"><stop offset="0%" stop-color="#4e2b21"/><stop offset="68%" stop-color="#6e3e29"/><stop offset="100%" stop-color="#2c1718"/></radialGradient></defs>`;
  const lidShadow=`<path d="M-85 -85 H85 V${fmt(-up*.28)} Q0 ${fmt(-up*.10)} -85 ${fmt(-up*.28)}Z" fill="#c79586" opacity=".28"/>`;
  const tearCorner=`<circle cx="${sx(-w+5)}" cy="2" r="5.5" fill="#e59784" opacity=".44"/>`;
  const irisGlow=`<path d="M${fmt(Number(dx)-r*.64)} ${fmt(Number(dy)+r*.16)} Q${dx} ${fmt(Number(dy)+r*.86)} ${fmt(Number(dx)+r*.64)} ${fmt(Number(dy)+r*.16)} Q${dx} ${fmt(Number(dy)+r*.50)} ${fmt(Number(dx)-r*.64)} ${fmt(Number(dy)+r*.16)}Z" fill="#d99455" opacity=".56"/>`;
  const iris=`<circle cx="${dx}" cy="${dy}" r="${fmt(r)}" fill="url(#${irisId})" stroke="#261417" stroke-width="2.2"/>${irisGlow}<circle cx="${dx}" cy="${fmt(Number(dy)-.5)}" r="${fmt(r*.46)}" fill="#190d10"/><ellipse cx="${fmt(Number(dx)-r*.31)}" cy="${fmt(Number(dy)-r*.34)}" rx="${fmt(r*.24)}" ry="${fmt(r*.18)}" transform="rotate(-22 ${fmt(Number(dx)-r*.31)} ${fmt(Number(dy)-r*.34)})" fill="#fffef9"/><circle cx="${fmt(Number(dx)+r*.30)}" cy="${fmt(Number(dy)+r*.29)}" r="${fmt(r*.095)}" fill="#fff8eb" opacity=".86"/><circle cx="${fmt(Number(dx)-r*.03)}" cy="${fmt(Number(dy)-r*.48)}" r="${fmt(r*.055)}" fill="#ffffff" opacity=".78"/>`;
  const crease=stroke(`M${sx(-w*.68)} ${fmt(-up*.62-crest-4)} Q0 ${fmt(-up-crest-13)} ${sx(w*.74)} ${fmt(-up*.60-crest-4)}`,'#a35a4b',2.3,p.crease?Math.min(.78,.42+p.crease*.45):.40);
  const underWarm=stroke(`M${sx(-w*.52)} ${fmt(low+7)} Q0 ${fmt(low+13)} ${sx(w*.56)} ${fmt(low+7)}`,'#b56854',2.1,p.crease?Math.min(.62,.32+p.crease*.35):.30);
  const lowerLash=stroke(`M${sx(-w*.78)} ${fmt(low*.66)} Q0 ${fmt(low+1)} ${sx(w*.82)} ${fmt(low*.66)}`,'#5e3834',2.3,.64);
  const lashLength=typeof state!=='undefined'?(state.eyelashLength||'natural'):'natural';
  const showWing=lashLength!=='subtle';
  const feather=showWing?stroke(`M${sx(w+1)} 2 Q${sx(w+lidW*.75)} 2 ${sx(w+lidW*1.06)} -1`,'#3a2224',2.3,.85):'';
  return wrap(`${defs}<path d="${contour}" fill="url(#${scleraId})" stroke="#5e3a35" stroke-width="2.8" stroke-linejoin="round"/><g clip-path="url(#${clipId})">${lidShadow}${tearCorner}${iris}</g>${lowerLash}${showWing?`<path d="${lash}" fill="#321c1e"/>`:''}${feather}${crease}${underWarm}${eyelashAndKajalSvg(w,up,low,side,'#3a2224',sx)}`);
 }).join('');
}
function farsideEyesSvg(key,style){
 const p=naturalEyeProfiles[style]||premiumAlmondEye;
 const gaze=eyeGaze(key),closed=key==='closed'||key==='blink',happy=key==='happy';
 const wide=key==='surprised'||key==='wide',sleepy=key==='sleepy'||key==='half';
 const fmt=n=>Number(n.toFixed(2));
 const ink='#1c1816',sclera='#fffdf4',lidTone='#e6c3a4',bagTone='#755849';
 const w=Math.max(41,Math.min(52,p.w*.78));
 const baseH=wide?49:sleepy?27:Math.max(36,p.up*1.12);
 const lowH=wide?40:sleepy?25:Math.max(30,p.low*1.28);
 return [[560,-1],[697,1]].map(([cx,side])=>{
  const sx=v=>fmt(side*v);
  const tilt=side*-.025;
  const wrap=a=>`<g transform="translate(${cx} 604) matrix(1 ${tilt} 0 1 0 0)">${a}</g>`;
  if(closed){
   const cy=fmt(p.low*.42);
   return wrap(`<path d="M${-w} 0 Q0 ${cy} ${w} 0" fill="none" stroke="${ink}" stroke-width="6.8" stroke-linecap="round"/><path d="M${sx(-w*.68)} ${fmt(cy+11)} Q0 ${fmt(cy+17)} ${sx(w*.62)} ${fmt(cy+9)}" fill="none" stroke="${bagTone}" stroke-width="2.8" opacity=".55" stroke-linecap="round"/>`);
  }
  if(happy){
   const arch=fmt(-baseH*.66);
   return wrap(`<path d="M${-w*.92} 6 Q0 ${arch} ${w*.92} 6" fill="none" stroke="${ink}" stroke-width="7.2" stroke-linecap="round"/><path d="M${-w*.64} 14 Q0 4 ${w*.64} 14" fill="none" stroke="${bagTone}" stroke-width="3.0" opacity=".58" stroke-linecap="round"/><path d="M${sx(w*.90)} 3 l${sx(8)} -4 M${sx(w*.92)} 9 l${sx(8)} 2" fill="none" stroke="${ink}" stroke-width="3.0" stroke-linecap="round"/>`);
  }
  const top=`M${-w} 2 C${-w} ${fmt(-baseH*.88)} ${-w*.52} ${fmt(-baseH)} 0 ${fmt(-baseH)} C${w*.52} ${fmt(-baseH)} ${w} ${fmt(-baseH*.88)} ${w} 2`;
  const contour=`${top} C${w} ${fmt(lowH*.86)} ${w*.52} ${fmt(lowH)} 0 ${fmt(lowH)} C${-w*.52} ${fmt(lowH)} ${-w} ${fmt(lowH*.86)} ${-w} 2Z`;
  const serial=++eyeArtSerial;
  const clipId=`fs-eye-clip-${serial}`;
  const pr=wide?5.2:['naturalChild','naturalToddler'].includes(style)?6.4:5.8;
  const dx=fmt(gaze.x*(w-pr*2.2)*.78),dy=fmt(gaze.y*Math.min(18,(baseH+lowH)*.28)+1);
  // Heavy deadpan upper lid for mature/strong/sleepy eyes; wide popping oval for neutral/surprised.
  const deadpanDrop=sleepy?.18:(p.crease>.22&&!wide)?-.26:null;
  const lidBlock=deadpanDrop!==null?`<path d="M${-w-6} ${-baseH-6} H${w+6} V${fmt(baseH*deadpanDrop)} Q0 ${fmt(baseH*deadpanDrop+4)} ${-w-6} ${fmt(baseH*deadpanDrop)}Z" fill="${lidTone}" opacity=".90"/><path d="M${-w-2} ${fmt(baseH*deadpanDrop)} Q0 ${fmt(baseH*deadpanDrop+4)} ${w+2} ${fmt(baseH*deadpanDrop)}" fill="none" stroke="${ink}" stroke-width="5.2" stroke-linecap="round"/>`:'';
  const ring=wide?`<circle cx="${dx}" cy="${dy}" r="${fmt(pr*1.9)}" fill="none" stroke="${ink}" stroke-width="2.1" opacity=".35"/>`:'';
  const pupil=`${ring}<circle cx="${dx}" cy="${dy}" r="${pr}" fill="${ink}"/><circle cx="${fmt(Number(dx)-1.7)}" cy="${fmt(Number(dy)-1.9)}" r="1.4" fill="#fffdf6"/>`;
  const topShadow=`<path d="M${-w+4} ${fmt(-baseH*.72)} Q0 ${fmt(-baseH*.92)} ${w-4} ${fmt(-baseH*.72)}" fill="none" stroke="#c8b39a" stroke-width="4.2" opacity=".45" stroke-linecap="round"/>`;
  const bag=`<path d="M${sx(-w*.58)} ${fmt(lowH+10)} Q0 ${fmt(lowH+19)} ${sx(w*.56)} ${fmt(lowH+9)}" fill="none" stroke="${bagTone}" stroke-width="3.0" opacity=".56" stroke-linecap="round"/>`+
   (p.crease?`<path d="M${sx(-w*.42)} ${fmt(lowH+19)} Q0 ${fmt(lowH+25)} ${sx(w*.40)} ${fmt(lowH+18)}" fill="none" stroke="${bagTone}" stroke-width="2.3" opacity=".38" stroke-linecap="round"/>`:'');
  const shock=wide?`<path d="M${sx(w*.74)} ${fmt(-baseH-7)} l${sx(6)} -10 M${sx(w*1.04)} ${fmt(-baseH*.52)} l${sx(10)} -4" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`:'';
  return wrap(`<defs><clipPath id="${clipId}"><path d="${contour}"/></clipPath></defs><path d="${contour}" fill="${sclera}"/><g clip-path="url(#${clipId})">${topShadow}${pupil}${lidBlock}</g><path d="${contour}" fill="none" stroke="${ink}" stroke-width="6.0" stroke-linejoin="round"/><path d="${top}" fill="none" stroke="${ink}" stroke-width="7.2" stroke-linecap="round"/>${bag}${shock}${eyelashAndKajalSvg(w,baseH,lowH,side,ink,sx)}`);
 }).join('');
}


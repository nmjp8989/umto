'use strict';
// Natural portrait mouth family. Local anchor (0,0) and existing cue IDs
// are shared by every character, expression and speech pose.
const mouthStyles={
 soft:'Natural soft lips',
 classic:'Subtle natural lips',
 petite:'Petite natural lips',
 full:'Full soft lips',
 bow:'Defined cupid bow',
 heart:'Heart / plump bow',
 wide:'Broad warm smile',
 youth:'Youthful expressive lips',
 mature:'Gentle mature lips'
};
const mouthProfiles=Object.freeze({
 soft:{w:65,up:6.4,low:9.5,bow:2.8,tint:.34,stroke:4.1,aperture:1},
 classic:{w:68,up:3.8,low:6.2,bow:1.0,tint:.14,stroke:4.4,aperture:.98},
 petite:{w:53,up:5.2,low:7.2,bow:2.8,tint:.31,stroke:3.8,aperture:.92},
 full:{w:70,up:9.6,low:13.4,bow:3.2,tint:.46,stroke:4.2,aperture:1.02},
 bow:{w:62,up:7.4,low:10.0,bow:5.6,tint:.42,stroke:4.0,aperture:1},
 heart:{w:59,up:8.2,low:12.2,bow:5.2,tint:.46,stroke:4.1,aperture:.96},
 wide:{w:74,up:5.2,low:8.0,bow:2.0,tint:.24,stroke:4.2,aperture:1.06},
 youth:{w:63,up:4.8,low:7.4,bow:1.8,tint:.25,stroke:4.1,aperture:1.05},
 mature:{w:61,up:3.3,low:5.6,bow:1.4,tint:.18,stroke:3.8,aperture:.91}
});
const legacyMouthReplacements=Object.freeze({fine:'classic',smirk:'soft',gap:'youth'});
// Shared jaw-drop weights so beard, moustache and socket shadow follow the same cue.
const mouthOpenings=Object.freeze({closed:0,MBP:0,EE:.15,A:.8,E:.44,I:.18,O:.65,U:.2,FV:.1,L:.48,TH:.26,SH:.24,smile:.2,sad:0,laugh:1});
function normalizeMouthStyle(style,category='',bodyType=''){
 if(Object.hasOwn(mouthStyles,style))return style;
 if(Object.hasOwn(legacyMouthReplacements,style))return legacyMouthReplacements[style];
 if(category==='elders')return 'mature';
 if(category==='kids'||bodyType==='child'||bodyType==='toddler')return 'youth';
 return 'soft';
}
// Consistent corners, upper lip and jaw motion. Every phoneme retains its own
// geometry; all teeth and tongue details remain inside the mouth cavity.
const mouthCues=Object.freeze({
 closed:{closed:true,w:1,c:0,seam:3},
 MBP:{closed:true,w:.89,c:1,seam:.4,press:true},
 sad:{closed:true,w:.86,c:8,seam:-9},
 smile:{w:1.04,c:-10,top:4,low:28,round:.32,teeth:15},
 laugh:{w:1.06,c:-13,top:-2,low:50,round:.62,teeth:12,tongue:'low'},
 A:{w:.90,c:0,top:-14,low:53,round:.58,teeth:0,tongue:'low'},
 E:{w:.99,c:-3,top:-7,low:33,round:.30,teeth:12,tongue:'low'},
 I:{w:.93,c:-2,top:-4,low:20,round:.23,teeth:12,lowerTeeth:true},
 EE:{w:1.03,c:-4,top:-5,low:21,round:.24,teeth:14,lowerTeeth:true},
 O:{w:.47,c:13,top:-14,low:48,round:.96,tongue:'low'},
 U:{w:.32,c:8,top:-9,low:28,round:1,pucker:1.25},
 SH:{w:.48,c:5,top:-6,low:27,round:.76,teeth:9,pucker:1.14},
 FV:{w:.86,c:0,top:-8,low:18,round:.29,teeth:15,bite:true},
 L:{w:.89,c:-1,top:-10,low:37,round:.38,teeth:2,tongue:'raised'},
 TH:{w:.83,c:-1,top:-7,low:24,round:.35,teeth:9,tongue:'forward'}
});
let mouthArtSerial=0;
const mouthNum=n=>Number(n.toFixed(2));
function mouthMix(a,b,t){
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#c58b65';
 a=hex(a);b=hex(b);
 return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function mouthPaint(profile){
 const complexion=state.skinColour||'#c58b65',t=profile.tint;
 const look=characterStyle();
 const visual=globalThis.UmtoCharacterStyles?.normalize(state.visualStyle)||'premium';
 if(visual!=='premium'&&visual!=='premiumPop'&&visual!=='cinematic'&&visual!=='storybook'&&visual!=='farside'&&look.mouth){
  return {cartoon:true,edge:look.ink,cavity:'#38232a',tongue:'#ed777e',teeth:'#fffdf6',shade:mouthMix(complexion,'#7a443c',.45)};
 }
 if(visual==='farside'){
  return {
   farside:true,cartoon:true,
   edge:'#1c1816',cavity:'#25191b',tongue:'#d47676',teeth:'#fffdf4',
   shade:mouthMix(complexion,'#633e34',.56)
  };
 }
 const customLip=/^#[0-9a-f]{6}$/i.test(state.lipColour||'')?state.lipColour:'';
 const upperTarget=customLip?mouthMix(customLip,'#4d1822',.18):'#8e454b';
 const lowerTarget=customLip||'#c97776';
 const tintWeight=customLip?Math.max(.36,t+.22):t;
 if(visual==='storybook'){
  return {
   storybook:true,
   upper:mouthMix(complexion,customLip?upperTarget:'#a4464e',Math.min(.88,tintWeight+.17)),
   lower:mouthMix(complexion,customLip?lowerTarget:'#dc7d7b',Math.min(.84,tintWeight+.13)),
   edge:mouthMix(complexion,'#3a2224',.80),
   shade:mouthMix(complexion,'#944139',.56),
   light:mouthMix(complexion,'#fff5e4',.58),
   cavity:'#461b26',tongue:'#da747d',tongueLight:'#f2aab0',teeth:'#fffaf0'
  };
 }
 if(visual==='premium'||visual==='premiumPop'){
  return {
   premium:true,
   upper:mouthMix(complexion,upperTarget,Math.min(.86,tintWeight+.14)),
   lower:mouthMix(complexion,lowerTarget,Math.min(.82,tintWeight+.09)),
   lipEdge:mouthMix(complexion,customLip?upperTarget:'#6f3539',Math.min(.78,tintWeight+.30)),
   edge:look.ink||'#161011',
   shade:mouthMix(complexion,'#84433a',.48),
   light:mouthMix(complexion,'#fff2e2',.44),
   cavity:'#47222a',tongue:'#d1747a',tongueLight:'#eda5a7',teeth:'#fffaf0'
  };
 }
 return {
  upper:mouthMix(complexion,upperTarget,Math.min(.85,tintWeight+.13)),
  lower:mouthMix(complexion,lowerTarget,Math.min(.80,tintWeight+.08)),
  edge:mouthMix(complexion,'#482824',.78),
  shade:mouthMix(complexion,'#9a5146',.55),
  light:mouthMix(complexion,'#fff1db',.38),
  cavity:'#49282d',tongue:'#c87579',tongueLight:'#e49b9b',teeth:'#fff8eb'
 };
}
function mouthPath(d,fill,stroke='none',width=0,opacity=1){
 return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function mouthLine(d,stroke,width,opacity=1){return mouthPath(d,'none',stroke,width,opacity);}
function mouthArch(w,c,y,round,reverse=false){
 const a=w*(.71+.27*round),b=w*(.40+.10*round),z=c+(y-c)*(.54+.18*round),n=mouthNum;
 if(reverse)return `C${n(a)} ${n(z)} ${n(b)} ${n(y)} 0 ${n(y)} C${n(-b)} ${n(y)} ${n(-a)} ${n(z)} ${n(-w)} ${n(c)}`;
 return `C${n(-a)} ${n(z)} ${n(-b)} ${n(y)} 0 ${n(y)} C${n(b)} ${n(y)} ${n(a)} ${n(z)} ${n(w)} ${n(c)}`;
}
function mouthUpper(w,c,y,bow,round=0){
 const n=mouthNum,b=Math.min(bow,Math.abs(c-y)*.36),k=w*.15;
 if(round>.65||b<.4)return mouthArch(w,c,y,round);
 return `C${n(-w*.75)} ${n(c+(y-c)*.65)} ${n(-w*.45)} ${n(y-b)} ${n(-k)} ${n(y-b)} Q${n(-k*.40)} ${n(y-b)} 0 ${n(y)} Q${n(k*.40)} ${n(y-b)} ${n(k)} ${n(y-b)} C${n(w*.45)} ${n(y-b)} ${n(w*.75)} ${n(c+(y-c)*.65)} ${n(w)} ${n(c)}`;
}
// A short coarticulation interval changes a single mouth's dimensions.
// At both endpoints, preserve the original reference cue geometry.
function mouthCueBlend(from,to,t,aperture=1){
 const a=mouthCues[from]||mouthCues.closed,b=mouthCues[to]||mouthCues.closed;
 if(from===to||t>=1)return b;if(t<=0)return a;
 const k=t*t*(3-2*t),mix=(x,y)=>x+(y-x)*k,top=q=>q.closed?q.seam/aperture:q.top,low=q=>q.closed?q.seam/aperture:q.low;
 const out={w:mix(a.w,b.w),c:mix(a.c,b.c),top:mix(top(a),top(b)),low:mix(low(a),low(b)),round:mix(a.round||.24,b.round||.24),pucker:mix(a.pucker||1,b.pucker||1),pressure:mix(a.press?.58:1,b.press?.58:1),teeth:mix(a.teeth??top(a),b.teeth??top(b)),teethAlpha:mix(Number.isFinite(a.teeth)?1:0,Number.isFinite(b.teeth)?1:0),lowerAlpha:mix(a.lowerTeeth?1:0,b.lowerTeeth?1:0),tongueAlpha:mix(a.tongue?1:0,b.tongue?1:0),tongue:k<.5?a.tongue||b.tongue:b.tongue||a.tongue,bite:k<.5?a.bite:b.bite};
 if(a.closed&&b.closed){out.closed=true;out.seam=mix(a.seam,b.seam);}
 return out;
}
function mouthOpeningFor(viseme,from=viseme,t=1){const k=Math.max(0,Math.min(1,t)),w=k*k*(3-2*k),a=mouthOpenings[from]||0,b=mouthOpenings[viseme]||0;return a+(b-a)*w;}
// Profile projection reads the current speech cue from this record; every
// generate-then-project pass (render, composeMouth, scenes, previews) sets it
// in mouthGroupMarkup before the camera projection runs.
const liveMouthCue={key:'closed',from:'closed',t:1};
// The mouth is drawn on the near cheek. Its front edge stays at the lip
// silhouette as the corner pulls back and up into a smile.
function speechPucker(key,from=key,t=1){
 const amount=k=>k==='U'?10:k==='O'?7:k==='SH'?5:0;
 const a=Math.max(0,Math.min(1,t));
 return amount(from)+(amount(key)-amount(from))*a*a*(3-2*a);
}
function profileMouthSvg(key=liveMouthCue.key,from=liveMouthCue.from,t=liveMouthCue.t){
 const style=mouthProfiles[normalizeMouthStyle(state.mouthStyle,'',state.bodyType)];
 const paint=mouthPaint(style),n=mouthNum,cartoon=!!paint.cartoon;
 const stroke=paint.farside?6.2:paint.cartoon?(characterStyle().mouth?.line??style.stroke):paint.premium?Math.max(4.4,style.stroke*1.12):style.stroke;
 const cue=mouthCueBlend(from,key,t,style.aperture);
 const time=Math.max(0,Math.min(1,t)),mix=time*time*(3-2*time);
 const weight=name=>(from===name?1-mix:0)+(key===name?mix:0);
 const smile=weight('smile'),laugh=weight('laugh'),sad=weight('sad');
 const grin=smile+laugh,round=Math.max(0,((cue.round||.24)-.3)/.7)*(1-grin);
 const opening=mouthOpeningFor(key,from,time);
 const comedy=state.visualStyle==='physicalComedy';
 // The visible side of a smile has a curved wedge of teeth and a
 // relaxed lower lip. Keep speech and beard jaw-drop weights independent.
 const depth=(opening*(60-16*laugh)+smile*15)*style.aperture*(comedy?1.18:1);
 const seam=746+(state.position||0),front=794+speechPucker(key,from,time),corner=742+16*round-18*opening*(1-round)*(1-grin)-(comedy?51:36)*grin-(style.w-65)*.9*grin;
 const span=front-corner,cornerY=seam-(comedy?22:15)*smile-24*laugh+13*sad;
 const top=seam-2-7*opening-1*grin,low=top+depth;
 const point=(u,y)=>n(corner+span*u)+' '+n(y);
 // The corner is a single pinch point, even at the largest jaw opening.
 const start='M'+point(0,cornerY);
 const roof=' C'+point(.22,cornerY+4+8*smile+14*laugh-9*sad)+' '+point(.65,top+3+3*grin)+' '+point(1,top);
 const floor=' C'+point(.72,low+3+4*grin)+' '+point(.29,cornerY+5+12*grin+depth*.87)+' '+point(0,cornerY);
 const upperLip=style.up+2,lowerLip=style.low*.8+1;
 const width=(state.width||100)/100;
 let art=`<g transform="translate(${front} 0) scale(${width} 1) translate(${-front} 0)">`;
 if(!cartoon){
  const lipStroke=paint.premium&&style.tint>.22?paint.lipEdge:'none';
  const lipW=paint.premium&&style.tint>.22?1.8:0;
  art+=mouthPath(start+roof+' L'+point(1,top-upperLip)+' C'+point(.70,top-upperLip+5*grin)+' '+point(.45,cornerY+10*grin)+' '+point(0,cornerY)+'Z',paint.upper,lipStroke,lipW);
  art+=mouthPath('M'+point(1,low)+floor+' C'+point(.31,cornerY+8+13*grin+depth*.9)+' '+point(.72,low+lowerLip+4*grin)+' '+point(1,low+lowerLip)+'Z',paint.lower,lipStroke,lipW);
 }
 if(depth>1){
  const cavity=start+roof+' L'+point(1,low)+floor+'Z';
  const id='profile-mouth-'+(++mouthArtSerial);
  art+=`<defs><clipPath id="${id}"><path d="${cavity}"/></clipPath></defs>`+mouthPath(cavity,paint.cavity)+`<g clip-path="url(#${id})">`;
  if(Number.isFinite(cue.teeth)&&(cue.teethAlpha??1)>.005){
   const band=Math.min(15,depth*(.38+.16*smile));
   art+=mouthPath(start+roof+' L'+point(1,top+band)+' C'+point(.67,top+band+5*grin)+' '+point(.3,cornerY+7+12*grin+band*.45)+' '+point(0,cornerY)+'Z',paint.teeth,'none',0,cue.teethAlpha??1);
  }
  if(cue.tongue&&(cue.tongueAlpha??1)>.005){
   art+=mouthPath('M'+point(.20,low+7)+' Q'+point(.52,low-12)+' '+point(.94,low-7)+' L'+point(1,low+9)+'Z',paint.tongue,'none',0,cue.tongueAlpha??1);
  }
  art+='</g>'+mouthPath(cavity,'none',paint.edge,stroke);
 }else art+=mouthLine(start+roof,paint.edge,stroke+grin);
 if(grin>.02){
  // A short cheek crease remains visible above a full beard or moustache.
  art+=mouthLine(`M${n(corner+8)} ${n(cornerY-9)} Q${n(corner-1)} ${n(cornerY-7)} ${n(corner-5)} ${n(cornerY+1)}`,cartoon?paint.edge:paint.shade,paint.farside?3.6:cartoon?(characterStyle().mouth?.line||6)*.53:2.8,grin*.68);
 }
 if(paint.farside){
  const chinY=depth>1?low+10:seam+12;
  art+=mouthLine(`M${n(corner-2)} ${n(cornerY-4)} Q${n(corner-6)} ${n(cornerY+1)} ${n(corner-3)} ${n(cornerY+6)}`,paint.edge,3.0,.75);
  art+=mouthLine(`M${point(.66,chinY)} Q${point(.80,chinY+4)} ${point(.92,chinY)}`,paint.edge,2.5,.45);
 }
 if((paint.storybook||paint.premium)&&!cartoon){
  art+=mouthLine(`M${point(.52,low+lowerLip*.60)} Q${point(.76,low+lowerLip*.64)} ${point(.92,low+lowerLip*.40)}`,paint.light,2.2,state.visualStyle==='premiumPop'?.2:.52);
  art+=mouthLine(`M${point(.58,low+lowerLip+3.5)} Q${point(.76,low+lowerLip+6)} ${point(.92,low+lowerLip+2)}`,paint.shade,2.6,.34);
 }
 return art+'</g>';
}
function mouthSvg(key,style=state.mouthStyle,from=key,t=1){
 const selected=normalizeMouthStyle(style,'',state.bodyType),profile=mouthProfiles[selected],cue=mouthCueBlend(from,key,t,profile.aperture);
 const p=mouthPaint(profile),n=mouthNum,cartoon=!!p.cartoon;
 const look=characterStyle();
 const stroke=p.farside?6.2:p.cartoon?(look.mouth?.line??profile.stroke):p.premium?Math.max(4.4,profile.stroke*1.15):profile.stroke;
 const w=profile.w*cue.w*(p.farside?1.04:(look.mouth?.width??1));
 const c=cue.c*(p.farside?1.18:(look.mouth?.expression??1)),round=cue.round||.24;
 const pressure=cue.pressure??(cue.press?.58:1),pucker=cue.pucker||1,u=profile.up*pressure*pucker,l=profile.low*pressure*pucker;
 const left=`M${n(-w)} ${n(c)} `;
 const lipOutlineCol=p.premium&&profile.tint>.22?p.lipEdge:'none';
 const lipOutlineW=p.premium&&profile.tint>.22?2.1:0;
 if(cue.closed){
  const seam=cue.seam,top=seam-u,bottom=seam+l,forward=mouthArch(w,c,seam,round),reverse=mouthArch(w,c,seam,round,true);
  if(p.farside){
   const rest=key==='closed'?seam+2:seam;
   const arch=mouthArch(w,c+(key==='closed'?4:0),rest,round);
   const cornerTicks=mouthLine(`M${n(-w-4)} ${n(c+(key==='closed'?1:-3))} Q${n(-w)} ${n(c+5)} ${n(-w+6)} ${n(c+6)}`,p.edge,3.0,.75)+
    mouthLine(`M${n(w+4)} ${n(c+(key==='closed'?1:-3))} Q${n(w)} ${n(c+5)} ${n(w-6)} ${n(c+6)}`,p.edge,3.0,.75);
   const chinHatch=mouthLine(`M${n(-w*.24)} ${n(rest+15)} Q0 ${n(rest+20)} ${n(w*.24)} ${n(rest+15)} M${n(-w*.12)} ${n(rest+21)} l-3 6 M${n(w*.08)} ${n(rest+21)} l-3 6`,p.edge,2.5,.45);
   return mouthLine(left+arch,p.edge,stroke*(cue.press?1.18:1))+cornerTicks+chinHatch;
  }
  if(cartoon)return mouthLine(left+forward,p.edge,stroke*(cue.press?1.18:1));
  const upperPath=left+mouthUpper(w,c,top,profile.bow*pressure)+reverse+'Z';
  const lowerPath=left+forward+mouthArch(w,c,bottom,round,true)+'Z';
  let a=mouthPath(upperPath,p.upper,lipOutlineCol,lipOutlineW);
  a+=mouthPath(lowerPath,p.lower,lipOutlineCol,lipOutlineW);
  a+=mouthLine(left+forward,p.edge,stroke*(cue.press?1.18:1));
  if(p.storybook||p.premium){
   if(profile.tint>.25)a+=mouthLine(`M${n(-w*.24)} ${n(top+1.6)} Q0 ${n(top+3.8)} ${n(w*.24)} ${n(top+1.6)}`,p.light,1.6,.38);
   if(!cue.press)a+=mouthLine(`M${n(-w*.42)} ${n(seam+l*.64)} Q0 ${n(seam+l*.90)} ${n(w*.42)} ${n(seam+l*.64)}`,p.light,2.3,.54);
   a+=mouthLine(`M${n(-w*.30)} ${n(bottom+5.2)} Q0 ${n(bottom+9.2)} ${n(w*.30)} ${n(bottom+5.2)}`,p.shade,2.3,.32);
   if(key==='smile'||c<0)a+=mouthLine(`M${n(-w-5)} ${n(c-1)} Q${n(-w)} ${n(c+4)} ${n(-w+6)} ${n(c+5)}`,p.shade,2.2,.44)+mouthLine(`M${n(w+5)} ${n(c-1)} Q${n(w)} ${n(c+4)} ${n(w-6)} ${n(c+5)}`,p.shade,2.2,.44);
  }else if(!cue.press)a+=mouthLine(`M${n(-w*.40)} ${n(seam+l*.68)} Q0 ${n(seam+l*.91)} ${n(w*.40)} ${n(seam+l*.68)}`,p.light,1.9,.40);
  if(selected==='mature'||key==='sad')a+=mouthLine(`M${n(-w*.45)} ${n(bottom+7)} Q0 ${n(bottom+11)} ${n(w*.45)} ${n(bottom+7)}`,p.shade,1.9,.36);
  return a;
 }
 const phase=Math.max(0,Math.min(1,t)),ease=phase*phase*(3-2*phase);
 const smileMix=state.visualStyle==='premiumPop'?((from==='smile'?1-ease:0)+(key==='smile'?ease:0)):0;
 const top=cue.top*profile.aperture,low=cue.low*profile.aperture*(state.visualStyle==='physicalComedy'?1.22:1+smileMix*.24);
 const upper=mouthArch(w,c,top,round),lower=mouthArch(w,c,low,round,true),d=left+upper+lower+'Z';
 let a='';
 if(!cartoon){
  a+=mouthPath(left+mouthUpper(w,c,top-u,profile.bow,round)+mouthArch(w,c,top,round,true)+'Z',p.upper,lipOutlineCol,lipOutlineW);
  a+=mouthPath(left+mouthArch(w,c,low,round)+mouthArch(w,c,low+l,round,true)+'Z',p.lower,lipOutlineCol,lipOutlineW);
 }
 const id='mouth-cavity-'+(++mouthArtSerial);
 a+=`<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>`+mouthPath(d,p.cavity)+`<g clip-path="url(#${id})">`;
 if(!cartoon){
  a+=mouthPath(left+upper+mouthArch(w,c,Math.min(low,top+12),round,true)+'Z','#301c22','none',0,.6);
  a+=mouthLine(`M${n(-w)} ${n(c)} Q${n(-w+8)} ${n(c+3)} ${n(-w+13)} ${n(c+9)}`,'#301c22',3,.5);
  a+=mouthLine(`M${n(w)} ${n(c)} Q${n(w-8)} ${n(c+3)} ${n(w-13)} ${n(c+9)}`,'#301c22',3,.5);
 }
 if(Number.isFinite(cue.teeth)&&(cue.teethAlpha??1)>.005){
  a+=`<g opacity="${n(cue.teethAlpha??1)}">`;
  const ty=cue.teeth*profile.aperture,tw=w*.86;
  a+=mouthPath(`M${n(-tw)} ${n(top-8)} Q0 ${n(top-4)} ${n(tw)} ${n(top-8)} L${n(tw*.92)} ${n(ty-5)} Q0 ${n(ty+6)} ${n(-tw*.92)} ${n(ty-5)}Z`,p.teeth);
  if(!cartoon)a+=mouthLine(`M${n(-tw*.92)} ${n(ty-5)} Q0 ${n(ty+6)} ${n(tw*.92)} ${n(ty-5)}`,'#baab9b',1.4,.8);
  if(!cartoon)a+=mouthLine(`M0 ${n(ty-9)} L0 ${n(ty-1)}`,'#baab9b',1.2,.45);
  a+='</g>';
 }
 if((cue.lowerAlpha??(cue.lowerTeeth?1:0))>.005){
  const tw=w*.68;
  a+=mouthPath(`M${n(-tw)} ${n(low+6)} Q0 ${n(low-8)} ${n(tw)} ${n(low+6)} L${n(tw)} ${n(low+15)} H${n(-tw)}Z`,'#f5eadb','none',0,cue.lowerAlpha??1);
 }
 if(cue.tongue&&(cue.tongueAlpha??1)>.005){
  a+=`<g opacity="${n(cue.tongueAlpha??1)}">`;
  const mode=cue.tongue,tw=w*(mode==='raised'?.30:mode==='forward'?.47:.60),y=mode==='raised'?top+7:mode==='forward'?Math.max(5,top+14):low-12;
  a+=mouthPath(`M${n(-tw)} ${n(low+3)} C${n(-tw*1.16)} ${n(y+5)} ${n(-tw*.50)} ${n(y-3)} 0 ${n(y)} C${n(tw*.50)} ${n(y-3)} ${n(tw*1.16)} ${n(y+5)} ${n(tw)} ${n(low+3)} Q0 ${n(low+15)} ${n(-tw)} ${n(low+3)}Z`,p.tongue);
  if(!cartoon)a+=mouthLine(`M${n(-tw*.40)} ${n(y+5)} Q0 ${n(y+1)} ${n(tw*.40)} ${n(y+5)}`,p.tongueLight,2,.65);
  if(mode==='raised')a+=mouthLine(`M0 ${n(y+5)} Q-2 ${n((y+low)/2)} 0 ${n(low-3)}`,'#925155',1.4,.55);
  a+='</g>';
 }
 a+='</g>'+mouthPath(d,'none',p.edge,stroke);
 if(cartoon)return a;
 if(c<0)a+=mouthLine(`M${n(-w-7)} ${n(c-1)} Q${n(-w-2)} ${n(c+4)} ${n(-w+5)} ${n(c+6)}`,p.shade,2.4,.5)+mouthLine(`M${n(w+7)} ${n(c-1)} Q${n(w+2)} ${n(c+4)} ${n(w-5)} ${n(c+6)}`,p.shade,2.4,.5);
 if(cue.bite)a+=mouthLine(`M${n(-w*.59)} ${n(low+2)} Q0 ${n(low+l*.5)} ${n(w*.59)} ${n(low+2)}`,p.shade,2,.55);
 else if(p.storybook||p.premium){
  a+=mouthLine(`M${n(-w*.40)} ${n(low+l*.58)} Q0 ${n(low+l*.84)} ${n(w*.40)} ${n(low+l*.58)}`,p.light,2.3,.54);
  a+=mouthLine(`M${n(-w*.28)} ${n(low+l+5)} Q0 ${n(low+l+8.5)} ${n(w*.28)} ${n(low+l+5)}`,p.shade,2.3,.30);
 }else a+=mouthLine(`M${n(-w*.38)} ${n(low+l*.60)} Q0 ${n(low+l*.84)} ${n(w*.38)} ${n(low+l*.60)}`,p.light,1.9,.46);
 return a;
}
function mouthStyleTile(style){
 return `<svg viewBox="-105 -39 210 155" aria-hidden="true"><g transform="translate(0 -1) scale(.92)">${mouthSvg('closed',style)}</g><g transform="translate(-52 59) scale(.56)">${mouthSvg('smile',style)}</g><g transform="translate(52 59) scale(.56)">${mouthSvg('A',style)}</g><g fill="#68717d" font-family="sans-serif" font-size="11" text-anchor="middle"><text y="29">REST</text><text x="-52" y="105">SMILE</text><text x="52" y="105">TALK</text></g></svg>`;
}

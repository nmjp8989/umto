'use strict';
const browStyles=Object.freeze({
 natural:'Natural curved',
 arched:'Defined arch',
 softRounded:'Soft rounded',
 straight:'Straight & calm',
 thick:'Thick bold',
 thin:'Fine delicate',
 angled:'Sharp angled',
 bushy:'Full expressive'
});
const browProfiles=Object.freeze({
 natural:{w:51,tIn:12.5,tMid:10.5,tOut:4.2,arch:1,peak:.12,tilt:0,feather:1},
 arched:{w:51,tIn:10.5,tMid:9.2,tOut:3.2,arch:1.45,peak:.24,tilt:-2,feather:0},
 softRounded:{w:49,tIn:10.8,tMid:9.5,tOut:4.6,arch:1.15,peak:-.04,tilt:1,feather:0},
 straight:{w:53,tIn:11.5,tMid:10.5,tOut:5.4,arch:.38,peak:.05,tilt:2,feather:1},
 thick:{w:54,tIn:16.5,tMid:14.2,tOut:7.0,arch:.82,peak:.14,tilt:0,feather:1},
 thin:{w:48,tIn:7.2,tMid:6.0,tOut:2.6,arch:1.18,peak:.20,tilt:-1,feather:0},
 angled:{w:52,tIn:11.2,tMid:9.6,tOut:3.0,arch:1.38,peak:.36,tilt:-3,feather:0},
 bushy:{w:56,tIn:18.0,tMid:15.5,tOut:8.2,arch:.74,peak:.08,tilt:1,feather:2}
});
function normalizeBrowStyle(style,category='',bodyType=''){
 if(Object.hasOwn(browStyles,style))return style;
 if(category==='elders')return 'natural';
 if(bodyType==='toddler'||bodyType==='baby'||category==='kids')return 'softRounded';
 return 'natural';
}
function browMix(a,b,t){
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#2b2727';
 a=hex(a);b=hex(b);
 return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function premiumBrowSvg(key,styleOverride){
 const styleKey=normalizeBrowStyle(styleOverride||(typeof state!=='undefined'?state.browStyle:'natural'),'',typeof state!=='undefined'?state.bodyType:'');
 const bp=browProfiles[styleKey]||browProfiles.natural;
 const hair=(typeof state!=='undefined'&&/^#[0-9a-f]{6}$/i.test(state.hairColour||''))?state.hairColour:'#2b2727';
 const pop=state.visualStyle==='premiumPop';
 const ink=pop?characterStyle().ink:(typeof CHARACTER_STYLE_ART!=='undefined'&&CHARACTER_STYLE_ART.premium?.ink)||'#161011';
 const fill=browMix(hair,'#1d1513',.24);
 const edge=browMix(hair,ink,.62);
 const sheen=browMix(hair,'#fff3e0',.30);
 const specs={
  neutral:pop?[{yO:506,yA:488,yI:503,t:0},{yO:506,yA:488,yI:503,t:0}]:[{yO:494,yA:469,yI:492,t:0},{yO:494,yA:469,yI:492,t:0}],
  raised:[{yO:470,yA:440,yI:465,t:0},{yO:470,yA:440,yI:465,t:0}],
  angry:[{yO:490,yA:462,yI:508,t:1},{yO:490,yA:462,yI:508,t:1}],
  worried:[{yO:500,yA:467,yI:468,t:-1},{yO:500,yA:467,yI:468,t:-1}],
  sad:[{yO:507,yA:476,yI:474,t:-1},{yO:507,yA:476,yI:474,t:-1}],
  oneRaised:[{yO:466,yA:437,yI:463,t:0},{yO:496,yA:471,yI:494,t:0}],
  one:[{yO:466,yA:437,yI:463,t:0},{yO:496,yA:471,yI:494,t:0}]
 };
 const pair=specs[key]||specs.neutral;
 const fmt=n=>Number(n.toFixed(2));
 return [[546,-1,pair[0]],[711,1,pair[1]]].map(([cx,side,ex])=>{
  const sx=v=>fmt(cx+side*v);
  const baseMid=(ex.yO+ex.yI)*.5;
  const archDip=(baseMid-ex.yA)*bp.arch;
  const yI=ex.yI-(ex.t===0?bp.tilt:0);
  const yO=ex.yO+(ex.t===0?bp.tilt*.6:0);
  const yA=baseMid-archDip;
  const w=bp.w*(pop?1.13:1),pk=w*bp.peak;
  const tIn=bp.tIn*(ex.t>0?1.12:1),tMid=bp.tMid*(pop?1.38:1),tOut=bp.tOut;
  // Build upper & lower contour from inner head (-w) to arch peak (pk) to outer tail (+w)
  const inX=-w,outX=w;
  const d=`M${sx(inX)} ${fmt(yI+tIn*.36)} `+
   `Q${sx(inX-3)} ${fmt(yI-tIn*.32)} ${sx(inX+7)} ${fmt(yI-tIn*.64)} `+
   `C${sx(inX+w*.42)} ${fmt(yI-tIn*.74)} ${sx(pk-w*(pop?.53:.30))} ${fmt(yA-tMid*.54)} ${sx(pk)} ${fmt(yA-tMid*.52)} `+
   `C${sx(pk+w*(pop?.48:.34))} ${fmt(yA-tMid*.46)} ${sx(outX-w*.22)} ${fmt(yO-tOut*.62)} ${sx(outX)} ${fmt(yO)} `+
   `Q${sx(outX+2)} ${fmt(yO+tOut*.52)} ${sx(outX-7)} ${fmt(yO+tOut*.50)} `+
   `C${sx(outX-w*.28)} ${fmt(yO+tOut*.15)} ${sx(pk+w*(pop?.46:.26))} ${fmt(yA+tMid*.42)} ${sx(pk)} ${fmt(yA+tMid*.45)} `+
   `C${sx(pk-w*(pop?.51:.32))} ${fmt(yA+tMid*.46)} ${sx(inX+w*.36)} ${fmt(yI+tIn*.50)} ${sx(inX)} ${fmt(yI+tIn*.36)}Z`;
  let out=`<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  out+=`<path d="M${sx(inX+12)} ${fmt(yI-tIn*.24)} Q${sx(pk)} ${fmt(yA-tMid*.24)} ${sx(outX-14)} ${fmt(yO-tOut*.1)}" fill="none" stroke="${sheen}" stroke-width="${fmt(Math.max(1.4,tMid*.22))}" opacity=".26" stroke-linecap="round"/>`;
  if(bp.feather){
   const strokes=[];
   const count=bp.feather>1?4:2;
   for(let i=0;i<count;i++){
    const hx=inX+5+i*7;
    strokes.push(`M${sx(hx)} ${fmt(yI+tIn*.26)} l${fmt(side*3.2)} ${fmt(-tIn*.78)}`);
   }
   if(bp.feather>1){
    strokes.push(`M${sx(pk-8)} ${fmt(yA-tMid*.15)} l${fmt(side*6)} ${fmt(-tMid*.45)}`);
    strokes.push(`M${sx(pk+8)} ${fmt(yA-tMid*.10)} l${fmt(side*7)} ${fmt(-tMid*.35)}`);
   }
   out+=`<path d="${strokes.join(' ')}" fill="none" stroke="${edge}" stroke-width="2.1" opacity=".60" stroke-linecap="round"/>`;
  }
  return out;
 }).join('');
}
function storybookBrowSvg(key){
 const hair=state.hairColour||'#2b2727';
 const fill=browMix(hair,'#3a2224',.36),edge=browMix(hair,'#2a1719',.68),sheen=browMix(hair,'#fff1dc',.38);
 const specs={
  neutral:[{yO:495,yA:466,yI:493,tilt:0},{yO:495,yA:466,yI:493,tilt:0}],
  raised:[{yO:470,yA:438,yI:466,tilt:0},{yO:470,yA:438,yI:466,tilt:0}],
  angry:[{yO:492,yA:458,yI:506,tilt:1},{yO:492,yA:458,yI:506,tilt:1}],
  worried:[{yO:500,yA:465,yI:468,tilt:-1},{yO:500,yA:465,yI:468,tilt:-1}],
  sad:[{yO:506,yA:473,yI:474,tilt:-1},{yO:506,yA:473,yI:474,tilt:-1}],
  oneRaised:[{yO:466,yA:435,yI:465,tilt:0},{yO:496,yA:468,yI:494,tilt:0}],
  one:[{yO:466,yA:435,yI:465,tilt:0},{yO:496,yA:468,yI:494,tilt:0}]
 };
 const pair=specs[key]||specs.neutral;
 return [[546,-1,pair[0]],[711,1,pair[1]]].map(([cx,side,p])=>{
  const sx=v=>Number((cx+side*v).toFixed(2));
  const yOut=p.yO,yArch=p.yA,yIn=p.yI;
  const thick=p.tilt>0?15:13.5;
  const d=`M${sx(52)} ${yOut} C${sx(34)} ${yArch-3} ${sx(8)} ${yArch-8} ${sx(-20)} ${yArch-2} C${sx(-38)} ${yIn-thick*.68} ${sx(-50)} ${yIn-thick*.56} ${sx(-52)} ${yIn-2} Q${sx(-54)} ${yIn+5} ${sx(-47)} ${yIn+7} C${sx(-32)} ${yIn+3} ${sx(-14)} ${yArch+9} ${sx(8)} ${yArch+6} C${sx(27)} ${yArch+7} ${sx(40)} ${yOut-2} ${sx(52)} ${yOut}Z`;
  const topSheen=`M${sx(36)} ${yArch+1} Q${sx(-6)} ${yArch-4} ${sx(-42)} ${yIn-3}`;
  const feather=`M${sx(-47)} ${yIn+4} l${side*-2} -9 M${sx(-39)} ${yIn} l${side*-2} -8`;
  return `<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="${topSheen}" fill="none" stroke="${sheen}" stroke-width="2.3" opacity=".44" stroke-linecap="round"/><path d="${feather}" fill="none" stroke="${edge}" stroke-width="2.1" opacity=".62" stroke-linecap="round"/>`;
 }).join('');
}
function farsideBrowSvg(key){
 const hair=state.hairColour||'#2b2727';
 const ink=browMix(hair,'#1c1816',.68);
 const specs={
  neutral:[{yO:498,yA:474,yI:492,t:0},{yO:498,yA:474,yI:492,t:0}],
  raised:[{yO:464,yA:432,yI:456,t:0},{yO:464,yA:432,yI:456,t:0}],
  angry:[{yO:480,yA:466,yI:512,t:1},{yO:480,yA:466,yI:512,t:1}],
  worried:[{yO:508,yA:476,yI:462,t:-1},{yO:508,yA:476,yI:462,t:-1}],
  sad:[{yO:514,yA:482,yI:468,t:-1},{yO:514,yA:482,yI:468,t:-1}],
  oneRaised:[{yO:460,yA:430,yI:454,t:0},{yO:502,yA:482,yI:496,t:0}],
  one:[{yO:460,yA:430,yI:454,t:0},{yO:502,yA:482,yI:496,t:0}]
 };
 const pair=specs[key]||specs.neutral;
 let out=[[560,-1,pair[0]],[697,1,pair[1]]].map(([cx,side,p])=>{
  const sx=v=>Number((cx+side*v).toFixed(2));
  const thick=p.t>0?14:11.5;
  const d=`M${sx(46)} ${p.yO} C${sx(28)} ${p.yA-3} ${sx(2)} ${p.yA-6} ${sx(-20)} ${p.yA-1} C${sx(-35)} ${p.yI-thick*.6} ${sx(-44)} ${p.yI-thick*.4} ${sx(-45)} ${p.yI+1} Q${sx(-44)} ${p.yI+8} ${sx(-36)} ${p.yI+7} C${sx(-18)} ${p.yA+8} ${sx(4)} ${p.yA+6} ${sx(28)} ${p.yA+7} Q${sx(40)} ${p.yO+2} ${sx(46)} ${p.yO}Z`;
  let extra='';
  if(p.t>0)extra=`<path d="M${sx(-48)} ${p.yI-6} l${side*3} 14 M${sx(-54)} ${p.yI-2} l${side*2} 10" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
  else if(p.t<0)extra=`<path d="M${sx(-47)} ${p.yI-5} q${side*4} 6 0 11" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  else if(p.yA<450)extra=`<path d="M${sx(34)} ${p.yA-10} l${side*6} -8" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  return `<path d="${d}" fill="${ink}" stroke="#1c1816" stroke-width="2.6" stroke-linejoin="round"/>${extra}`;
 }).join('');
 return out;
}
function browSvg(key,styleOverride){
 const vs=globalThis.UmtoCharacterStyles?.normalize(state.visualStyle);
 if(vs==='storybook')return storybookBrowSvg(key);
 if(vs==='farside')return farsideBrowSvg(key);
 if(vs==='premium'||vs==='premiumPop')return premiumBrowSvg(key,styleOverride);
 if(state.visualStyle==='physicalComedy'&&(key==='neutral'||key==='raised'||key==='oneRaised')){
  const right=key==='raised'?486:518;
  return line('M492 515 Q535 448 599 498',13)+line(`M662 ${right+14} Q705 ${right-44} 763 ${right}`,14);
 }
 return globalThis.UmtoArtwork.brows[key]||globalThis.UmtoArtwork.brows.neutral;
}

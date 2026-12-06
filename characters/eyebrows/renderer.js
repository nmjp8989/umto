'use strict';
function browMix(a,b,t){
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#2b2727';
 a=hex(a);b=hex(b);
 return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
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
function browSvg(key){
 const vs=globalThis.UmtoCharacterStyles?.normalize(state.visualStyle);
 if(vs==='storybook')return storybookBrowSvg(key);
 if(vs==='farside')return farsideBrowSvg(key);
 if(state.visualStyle==='physicalComedy'&&(key==='neutral'||key==='raised'||key==='oneRaised')){
  const right=key==='raised'?486:518;
  return line('M492 515 Q535 448 599 498',13)+line(`M662 ${right+14} Q705 ${right-44} 763 ${right}`,14);
 }
 return globalThis.UmtoArtwork.brows[key]||globalThis.UmtoArtwork.brows.neutral;
}

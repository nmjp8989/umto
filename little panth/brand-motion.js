/* Shared deterministic animation of the supplied Little Panth SVG for web and MP4. */
globalThis.LPLogoMotion=(function createMotion(){
 'use strict';
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
 const back=x=>{x=clamp(x)-1;return 1+2.35*x*x*x+1.35*x*x;};
 const num=x=>Math.abs(x)<.00005?'0':Number(x.toFixed(4)).toString();
 const mix=(a,b,f)=>a+(b-a)*f;
 const group=(key,body)=>`<g data-motion="${key}">${body}</g>`;
 const use=(id,attrs='')=>`<use href="#${id}" xlink:href="#${id}"${attrs}/>`;
 const neutral=opacity=>({dx:0,dy:0,sx:1,sy:1,angle:0,opacity});
 const centres=[88,170,235,325,395,464,560,655,751,832,913];
 const letterIds=[['letterL'],['letterIDot','letterIStem'],[],[],['letterSmallL'],['letterE'],['letterP'],['letterA'],['letterN'],['letterT'],['letterH']];
 let rules={};
 function timing(intro){return intro?{duration:4.5,animation:2.15,fade:.5,voiceAt:1.35}:{duration:3,animation:1.25,fade:.4,voiceAt:.82};}
 function progressAt(seconds,intro){return clamp(seconds/timing(intro).duration);}
 function transform(x,y,dx=0,dy=0,sx=1,sy=sx,angle=0){
  if(dx===0&&dy===0&&sx===1&&sy===1&&angle===0)return '';
  return `translate(${num(dx)} ${num(dy)}) translate(${x} ${y}) rotate(${num(angle)}) scale(${num(sx)} ${num(sy)}) translate(${-x} ${-y})`;
 }
 // Sample the exact keyframe percentages and per-class timing from the supplied
 // stylesheet. Emit SVG attributes, rather than relying on CSS animation support
 // in librsvg/FFmpeg. The browser uses these same sampled poses.
 function parseStyles(css){
  const frames={};
  for(const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)){
   const points=[];
   for(const k of m[2].matchAll(/([\d%.,\s]+)\{([^{}]+)\}/g)){
    const v=neutral(1),o=k[2].match(/opacity:\s*([\d.]+)/);
    if(o)v.opacity=Number(o[1]);
    for(const f of k[2].matchAll(/(translateX|translateY|rotate|scaleX|scaleY|scale)\((-?[\d.]+)(?:px|deg)?\)/g)){
     const n=Number(f[2]);switch(f[1]){case 'translateX':v.dx=n;break;case 'translateY':v.dy=n;break;case 'rotate':v.angle=n;break;case 'scaleX':v.sx=n;break;case 'scaleY':v.sy=n;break;case 'scale':v.sx=v.sy=n;break;}
    }
    for(const pct of k[1].matchAll(/([\d.]+)%/g))points.push({at:Number(pct[1])/100,v});
   }
   frames[m[1]]=points.sort((a,b)=>a.at-b.at);
  }
  const result={};
  for(const m of css.matchAll(/\.(anim-[\w-]+)\s*\{([^{}]+)\}/g)){
   const a=m[2].match(/animation:\s*([\w-]+)\s+([\d.]+)s\s+ease-in-out\s+infinite(?:\s+(-?[\d.]+)s)?\s*;/);
   const o=m[2].match(/transform-origin:\s*(-?[\d.]+)px\s+(-?[\d.]+)px/);
   if(!a||!frames[a[1]]||frames[a[1]].length<2)throw Error('Unsupported Little Panth animation '+m[1]);
   result[m[1]]={frames:frames[a[1]],period:Number(a[2]),delay:Number(a[3]||0),x:o?Number(o[1]):0,y:o?Number(o[2]):0};
  }
  if(Object.keys(frames).length!==13||Object.keys(result).length<20)throw Error('Incomplete supplied logo animation stylesheet');
  return result;
 }
 function build(svg){
  const css=svg.match(/<style><!\[CDATA\[([\s\S]*?)\]\]><\/style>/);
  const d=svg.match(/<defs>([\s\S]*?)<\/defs>/);
  if(!css||!d||!svg.includes('viewBox="64 38 900 296"'))throw Error('Expected supplied animated Little Panth logo');
  rules=parseStyles(css[1]);
  let body=svg.slice(d.index+d[0].length,svg.lastIndexOf('</svg>'));
  // Use the original definitions and both the white outline and colour layers.
  // The two characters occupy the two t positions in the wordmark.
  body=body.replace(/<use href="#letters(Orange|Blue)"([^>]*?)\/>/g,(_,colour,attrs)=>{
   const range=colour==='Orange'?[0,1,4,5]:[6,7,8,9,10];
   return range.map(i=>group('l'+i,letterIds[i].map(id=>use(id,attrs)).join(''))).join('');
  });
  const boy=body.indexOf('<!-- Boy Synced Silhouette -->'),girl=body.indexOf('<!-- Girl Synced Silhouette -->');
  const next=body.indexOf('<!-- ==================== 2.');
  const outlineEnd=body.lastIndexOf('</g>',next);
  if(boy<0||girl<=boy||outlineEnd<=girl||next<=outlineEnd)throw Error('Missing supplied character outlines');
  body=body.slice(0,boy)+group('l2',body.slice(boy,girl))+group('l3',body.slice(girl,outlineEnd))+body.slice(outlineEnd);
  body=body.replace('<g id="boyCharacter">','<g id="boyCharacter" data-motion="l2">').replace('<g id="girlCharacter">','<g id="girlCharacter" data-motion="l3">');
  body=body.replace(/<use href="#(sp[123]|bottomArch)"([^>]*?)\/>/g,(_,id,attrs)=>group(id==='bottomArch'?'s':'r'+(Number(id[2])-1),use(id,attrs)));
  body=body.replace(/class="(anim-[\w-]+)"/g,(_,key)=>{if(!rules[key])throw Error('Unknown animation '+key);return `data-motion="${key}"`;});
  // 84.4% of the 16:9 frame width; enough space for the entry bounce and sparkles.
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="1080" viewBox="0 0 960 540" role="img" aria-label="Little Panth"><defs>${d[1]}</defs><rect width="960" height="540" fill="white"/><g transform="translate(480 270) scale(.9) translate(-514 -186)">${group('all',body)}</g></svg>`;
 }
 // Cubic-bezier(.42,0,.58,1), CSS ease-in-out.
 function ease(x){
  x=clamp(x);let lo=0,hi=1;
  for(let i=0;i<14;i++){const u=(lo+hi)/2,v=1-u,b=3*v*v*u*.42+3*v*u*u*.58+u*u*u;if(b<x)lo=u;else hi=u;}
  const u=(lo+hi)/2;return u*u*(3-2*u);
 }
 function sample(rule,t,rest){
  if(t<rule.delay)return rest;
  const phase=((t-rule.delay)/rule.period)%1,pts=rule.frames;
  let a=pts[0],b=pts[pts.length-1];
  for(let i=1;i<pts.length;i++)if(phase<=pts[i].at){a=pts[i-1];b=pts[i];break;}
  const f=ease(clamp((phase-a.at)/(b.at-a.at))),v={};
  for(const k of Object.keys(rest))v[k]=mix(a.v[k],b.v[k],f);
  return v;
 }
 function poses(progress,intro,hold=false){
  const clock=timing(intro),p=clamp(progress),t=p*clock.duration,fadeAt=clock.duration-clock.fade;
  const out={},activity=1-smooth((t-(fadeAt-.40))/.40);
  // Additional coordinated wordmark entrance: a gentle scale-in and staggered
  // letter/character arrivals, followed by the supplied body/face/arm loops.
  const full=.91+.09*back(t/(intro?.72:.50));
  out.all={transform:transform(514,186,0,0,full,full),opacity:hold?1:1-smooth((t-fadeAt)/clock.fade)};
  centres.forEach((x,i)=>{
   const u=clamp((t-i*(intro?.085:.048))/(intro?.64:.46)),v=back(u),s=.62+.38*v;
   out['l'+i]={transform:transform(x,265,(i%2?-1:1)*9*(1-v),(i===2||i===3?-28:42)*(1-v),s,s,(i%2?-4:4)*(1-v)),opacity:smooth(u/.28)};
  });
  const arch=smooth((t-(intro?.74:.45))/(intro?.56:.43));
  out.s={transform:transform(513,312,0,0,.12+.88*arch,1),opacity:smooth(arch/.35)};
  [[862,87],[904,81],[932,114]].forEach(([x,y],i)=>{
   const u=clamp((t-(intro?.96:.57)-i*.10)/(intro?.48:.37)),v=back(u);
   out['r'+i]={transform:transform(x,y,0,-14*(1-v),.3+.7*v,.3+.7*v,(i-1)*9*(1-v)),opacity:smooth(u/.28)};
  });
  // Preserve the uploaded loops with their original delays, pivots and
  // durations. Mouth movement belongs to the girl during the opening voice
  // window; the boy and both characters in transitions keep a happy smile.
  for(const [key,rule] of Object.entries(rules)){
   const rest=neutral(key.includes('-happy-')?0:1);
   let amount=activity,local=t;
   if(key.endsWith('-mouth')){
    if(!intro||key.includes('boy'))amount=0;
    else{local=t-clock.voiceAt;amount*=smooth(local/.10)*(1-smooth((local-1.65)/.25));}
   }
   const target=sample(rule,local,rest),v={};
   for(const k of Object.keys(rest))v[k]=mix(rest[k],target[k],amount);
   out[key]={transform:transform(rule.x,rule.y,v.dx,v.dy,v.sx,v.sy,v.angle),opacity:v.opacity};
  }
  return out;
 }
 function frame(template,progress,intro,hold=false){
  const pose=poses(progress,intro,hold);
  return template.replace(/data-motion="([\w-]+)"/g,(_,id)=>{const v=pose[id];if(!v)throw Error('Missing pose '+id);return `transform="${v.transform}" opacity="${num(v.opacity)}"`;});
 }
 function mount(parent,template){
  parent.innerHTML=template;
  const svg=parent.querySelector('svg');svg.style.cssText='display:block;width:100%;height:100%';
  const elements=[...svg.querySelectorAll('[data-motion]')].map(node=>[node,node.getAttribute('data-motion')]);
  return (progress,intro,hold=false)=>{const state=poses(progress,intro,hold);for(const [node,key] of elements){const v=state[key];node.setAttribute('transform',v.transform);node.setAttribute('opacity',num(v.opacity));}};
 }
 return {build,poses,frame,mount,timing,progressAt};
})();

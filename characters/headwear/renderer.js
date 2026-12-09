'use strict';
let headwearSerial=0;

const EXTRA_HEADWEAR_LABELS=Object.freeze({
 morniPagri:'Morni Pagri',
 wattanPagri:'Wattan Wali Pagri',
 parna:'Parna (casual wrap)',
 nihangDumalla:'Nihang / Bana Dumalla',
 joora:'Joora (topknot hair)'
});

const FIFTY_SUPPORTED_HEADWEAR=new Set([
 'patialaDastaar','punjabiTurban','dastaar','keski','keskiRaised','keskiCross',
 'morniPagri','wattanPagri','dumalla','nihangDumalla'
]);

const EXTRA_HEADWEAR_ART={
 morniPagri:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round">
  <path d="M13 78 C4 64 1 45 5 28 C10 11 26 0 44 -14 Q52 -21 60 -14 C78 0 94 11 99 28 C103 45 100 64 91 78 L58 40 Q52 36 46 40 L13 78Z" fill="#5a4f91" stroke="#211d1d" stroke-width="1.75"/>
  <path d="M5 32 Q25 14 48 -10 Q38 14 21 38 L8 50Z" fill="#463d70" opacity=".48"/>
  <path d="M99 32 Q79 14 56 -10 Q66 14 83 38 L96 50Z" fill="#463d70" opacity=".52"/>
  <path d="M11 66 Q30 43 52 24 L47 39 Q27 56 14 75Z" fill="#3a335e" opacity=".46"/>
  <path d="M93 66 Q74 43 52 24 L57 39 Q77 56 90 75Z" fill="#3a335e" opacity=".54"/>
  <path d="M8 48 Q29 27 52 10 Q75 27 96 48" fill="none" stroke="#211d1d" stroke-width="1.35"/>
  <path d="M10 60 Q31 39 52 22 Q73 39 94 60" fill="none" stroke="#211d1d" stroke-width="1.35"/>
  <path d="M14 72 Q33 50 52 35 Q71 50 90 72" fill="none" stroke="#211d1d" stroke-width="1.3"/>
  <path d="M22 24 Q37 9 52 -6 Q67 9 82 24" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.15"/>
 </g>`,
 wattanPagri:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 76 C2 64 -2 46 1 28 C4 8 22 -8 52 -10 C82 -8 100 8 103 28 C106 46 102 64 92 76 L58 43 Q52 39 46 43 L12 76Z" fill="#5a4f91" stroke="#211d1d" stroke-width="1.7"/>
  <path d="M4 34 Q28 11 55 19 Q80 11 100 34" fill="none" stroke="#3a335e" stroke-width="1.25" opacity=".78"/>
  <path d="M3 45 Q27 21 54 27 Q78 21 101 45" fill="none" stroke="#3a335e" stroke-width="1.25" opacity=".78"/>
  <path d="M5 56 Q28 32 53 35 Q76 32 99 56" fill="none" stroke="#3a335e" stroke-width="1.2" opacity=".76"/>
  <path d="M9 66 Q29 44 52 40 Q74 44 95 66" fill="none" stroke="#3a335e" stroke-width="1.15" opacity=".75"/>
  <path d="M10 21 Q32 4 56 9 Q78 4 94 21" fill="none" stroke="#3a335e" stroke-width="1.15" opacity=".7"/>
  <path d="M16 12 Q35 -1 53 1 Q72 -1 88 12" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.2"/>
  <path d="M14 40 Q27 29 40 31 M16 51 Q29 41 42 42 M66 31 Q78 30 90 40 M64 42 Q76 41 88 51" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width=".9"/>
 </g>`,
 parna:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 63 C5 50 7 31 19 20 C33 7 69 7 85 20 C97 31 99 50 92 63 Q75 49 52 46 Q29 49 12 63Z" fill="#5a4f91" stroke="#211d1d" stroke-width="1.65"/>
  <path d="M11 45 Q36 31 66 28 Q83 27 95 38" fill="none" stroke="#3a335e" stroke-width="1.3" opacity=".78"/>
  <path d="M14 55 Q37 40 62 38 Q81 38 92 52" fill="none" stroke="#3a335e" stroke-width="1.25" opacity=".75"/>
  <path d="M18 32 Q42 18 70 19 Q82 19 90 28" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.15"/>
  <path d="M77 26 Q86 35 88 49" fill="none" stroke="#3a335e" stroke-width="1.4" opacity=".68"/>
 </g>`,
 nihangDumalla:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 68 C4 54 -4 31 0 11 C4 -11 22 -30 52 -32 C82 -30 100 -11 104 11 C108 31 100 54 90 68 Q72 48 52 45 Q32 48 14 68Z" fill="#5a4f91" stroke="#211d1d" stroke-width="1.8"/>
  <path d="M8 22 Q52 4 96 22 M5 37 Q52 19 99 37 M8 51 Q52 33 96 51" fill="none" stroke="#3a335e" stroke-width="1.45" opacity=".85"/>
  <path d="M14 6 Q52 -12 90 6 M22 -10 Q52 -24 82 -10" fill="none" stroke="#3a335e" stroke-width="1.35" opacity=".82"/>
  <path d="M18 60 L76 -16 M86 60 L28 -16" fill="none" stroke="#211d1d" stroke-width="1.65" opacity=".76"/>
  <path d="M47 -17 L52 -28 L57 -17 L52 -8Z" fill="#e5c878" stroke="#211d1d" stroke-width=".95"/>
  <path d="M22 -12 Q52 -25 82 -12" fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="1.3"/>
 </g>`,
 joora:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 77 C4 54 11 28 28 17 Q51 4 74 17 C93 28 102 54 96 76 L93 84 L88 65 Q87 48 77 43 Q64 41 51 42 Q38 41 26 43 Q17 48 18 65 L14 84Z" fill="#392b25" stroke="#211d1d" stroke-width="1.5"/>
  <path d="M35 19 C32 5 39 -9 51 -10 C63 -9 70 5 67 19 Q51 24 35 19Z" fill="#392b25" stroke="#211d1d" stroke-width="1.55"/>
  <path d="M33 17 Q51 23 69 17 Q68 23 51 26 Q34 23 33 17Z" fill="#5a4f91" stroke="#211d1d" stroke-width="1.05"/>
  <path d="M23 35 Q36 22 46 25 M57 25 Q68 23 81 36 M51 40 Q51 27 51 23 M20 51 Q21 43 26 40 M82 51 Q81 43 76 40" fill="none" stroke="#2a1f1b" stroke-width="1.05" opacity=".7"/>
  <path d="M40 6 Q51 1 62 6 M42 12 Q51 8 60 12" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.05"/>
 </g>`
};

const EXTRA_HEADWEAR_BACK_ART={
 morniPagri:`<g transform="translate(377 210) scale(5)"><path d="M10 35 C4 55 8 76 18 85 H86 C96 76 100 55 94 35Z" fill="#3a335e" stroke="#211d1d" stroke-width="1.5"/></g>`,
 wattanPagri:`<g transform="translate(377 210) scale(5)"><path d="M8 35 C4 58 8 78 18 86 H86 C96 78 100 58 96 35Z" fill="#3a335e" stroke="#211d1d" stroke-width="1.5"/></g>`,
 parna:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round"><path d="M14 42 C10 66 13 92 22 104 L42 98 C50 93 74 96 86 116 Q96 104 94 84 C94 68 90 50 86 40Z" fill="#463d70" stroke="#211d1d" stroke-width="1.45"/><path d="M82 78 C87 95 92 109 86 122" fill="none" stroke="#3a335e" stroke-width="1.2"/></g>`,
 nihangDumalla:`<g transform="translate(377 210) scale(5)"><path d="M8 22 C4 56 12 80 22 88 H82 C92 80 100 56 96 22Z" fill="#3a335e" stroke="#211d1d" stroke-width="1.5"/></g>`,
 joora:`<g transform="translate(377 210) scale(5)" stroke-linecap="round" stroke-linejoin="round"><path d="M10 40 C3 64 6 88 16 105 L28 102 L34 86 H68 L74 102 L86 105 C96 88 99 64 92 40 C78 21 24 21 10 40Z" fill="#2a1f1b" stroke="#211d1d" stroke-width="1.5"/></g>`
};

if(globalThis.UmtoArtwork?.headwear){
 Object.assign(globalThis.UmtoArtwork.headwear,EXTRA_HEADWEAR_ART);
}
if(globalThis.UmtoArtwork?.headwearBack){
 Object.assign(globalThis.UmtoArtwork.headwearBack,EXTRA_HEADWEAR_BACK_ART);
}

function clothPatternDefs(patternKey,baseColour,patternId,scale=1){
 if(!patternKey||patternKey==='solid')return '';
 const s=scale;
 const shade=bodyShade(baseColour,.28);
 const deep=bodyShade(baseColour,.44);
 const light=mouthMix(baseColour,'#fff7ea',.34);
 if(patternKey==='camo'){
  return `<pattern id="${patternId}" width="${24*s}" height="${24*s}" patternUnits="userSpaceOnUse">`+
   `<path d="M0 ${8*s} Q${7*s} ${2*s} ${13*s} ${9*s} Q${17*s} ${15*s} ${8*s} ${18*s} Q${1*s} ${15*s} 0 ${8*s}Z" fill="${shade}" opacity=".62"/>`+
   `<path d="M${13*s} 0 Q${22*s} ${3*s} ${24*s} ${11*s} Q${16*s} ${16*s} ${12*s} ${7*s}Z" fill="${deep}" opacity=".45"/>`+
   `<path d="M${6*s} ${19*s} Q${14*s} ${14*s} ${21*s} ${21*s} Q${15*s} ${24*s} ${6*s} ${19*s}Z" fill="${light}" opacity=".34"/>`+
   `</pattern>`;
 }
 if(patternKey==='houndstooth'){
  const u=12*s;
  return `<pattern id="${patternId}" width="${u}" height="${u}" patternUnits="userSpaceOnUse">`+
   `<path d="M0 ${u*.5} L${u*.5} 0 H${u*.75} L${u*.5} ${u*.25} L${u*.75} ${u*.5} H${u} V${u*.75} L${u*.75} ${u} H${u*.5} L${u*.5} ${u*.75} L${u*.25} ${u} H0 Z" fill="${deep}" opacity=".36"/>`+
   `</pattern>`;
 }
 if(patternKey==='polka'){
  const u=11*s;
  return `<pattern id="${patternId}" width="${u}" height="${u}" patternUnits="userSpaceOnUse">`+
   `<circle cx="${u*.28}" cy="${u*.28}" r="${1.35*s}" fill="${light}" opacity=".56"/>`+
   `<circle cx="${u*.78}" cy="${u*.78}" r="${1.35*s}" fill="${light}" opacity=".56"/>`+
   `</pattern>`;
 }
 if(patternKey==='wovenBorder'){
  const u=14*s;
  return `<pattern id="${patternId}" width="${u}" height="${u}" patternUnits="userSpaceOnUse">`+
   `<path d="M0 ${u*.5} L${u*.5} 0 L${u} ${u*.5} L${u*.5} ${u}Z" fill="none" stroke="${light}" stroke-width="${.95*s}" opacity=".38"/>`+
   `<circle cx="${u*.5}" cy="${u*.5}" r="${1.05*s}" fill="${deep}" opacity=".32"/>`+
   `</pattern>`;
 }
 return '';
}

function clothPatternOverlaySvg(patternKey,baseColour,pathDs,scale=1,opacity='.85'){
 if(!patternKey||patternKey==='solid'||!pathDs||!pathDs.length)return '';
 const id='cloth-pat-'+(++headwearSerial);
 const defs=clothPatternDefs(patternKey,baseColour,id,scale);
 if(!defs)return '';
 return `<defs>${defs}</defs>${pathDs.map(d=>`<path data-cloth-pattern="${patternKey}" d="${d}" fill="url(#${id})" opacity="${opacity}" stroke="none"/>`).join('')}`;
}

function recolourHeadwear(art,colour){
 const hairCol=state.hairColour||'#77727a';
 const base='#5a4f91',palette={[base]:colour,'#392b25':hairCol,'#2a1f1b':bodyShade(hairCol,.25)};
 const style=normalizeVisualStyle(state.visualStyle),cinematic=style==='cinematic',storybook=style==='storybook',farside=style==='farside',sunday=style==='sundayComics';
 for(const [shade,depth] of [[.17,.23],[.22,.29],[.32,.39]]){
  palette[bodyShade(base,shade)]=cinematic&&/^#[0-9a-f]{6}$/i.test(colour)?cinematicLighting(colour,depth+.10,false)
   :storybook&&/^#[0-9a-f]{6}$/i.test(colour)?mixToonColour(colour,depth+.08,[58,28,44])
   :farside&&/^#[0-9a-f]{6}$/i.test(colour)?mixToonColour(colour,depth+.06,[44,38,34])
   :sunday&&/^#[0-9a-f]{6}$/i.test(colour)?mixToonColour(colour,depth+.08,[36,20,26])
   :bodyShade(colour,depth);
 }
 // Also replace any extra #463d70/#3a335e darker folds authored in extra artwork.
 palette['#463d70']=bodyShade(colour,.22);
 palette['#3a335e']=bodyShade(colour,.33);
 const cfg=characterStyle().headwear||{},ink=characterStyle().ink||'#211d1d',scale=cfg.strokeScale??1;
 let out=art.replace(/#[0-9a-f]{6}/gi,c=>Object.hasOwn(palette,c.toLowerCase())?palette[c.toLowerCase()]:c);
 out=out.replace(/#(?:211d1d|292525|25232a|171414|161011)/gi,ink);
 if(scale!==1){
  out=out.replace(/stroke-width="([\d.]+)"/g,(_,w)=>`stroke-width="${Number((Number(w)*scale).toFixed(2))}"`);
 }
 return out;
}

function fiftyUnderscarfFrontSvg(key){
 if(!state.fiftyEnabled||!FIFTY_SUPPORTED_HEADWEAR.has(key))return '';
 const col=/^#[0-9a-f]{6}$/i.test(state.fiftyColour||'')?state.fiftyColour:'#e6dfd1';
 const ink=characterStyle().ink||'#211d1d';
 const notchY=key==='punjabiTurban'?26:key==='keski'||key==='keskiGol'?43:key==='morniPagri'?37:41;
 const peak=`M38 ${notchY+12} Q53 ${notchY+2} 68 ${notchY+12} L53 ${notchY+2}Z`;
 return `<g data-fifty-underscarf="front"><path d="M33 ${notchY+14} Q53 ${notchY-5} 73 ${notchY+14} L65 ${notchY+18} Q53 ${notchY+6} 41 ${notchY+18}Z" fill="${col}" stroke="${ink}" stroke-width="1.25" stroke-linejoin="round"/><path d="M40 ${notchY+14} Q53 ${notchY+3} 66 ${notchY+14}" fill="none" stroke="${bodyShade(col,.22)}" stroke-width=".85"/><path d="${peak}" fill="${mouthMix(col,'#ffffff',.3)}" opacity=".25"/></g>`;
}

function styleHeadwearFrontOverlay(key,paths,colour,isScaled){
 if(!key||key==='none'||key==='headband'||key==='chunni'||!paths.length)return '';
 const style=characterStyle(),cfg=style.headwear||{},visual=normalizeVisualStyle(state.visualStyle),ink=style.ink||'#211d1d';
 const clipId='hw-style-clip-'+(++headwearSerial);
 const sheenCol=cfg.sheen||'#fff9ef',hiOp=cfg.highlightOpacity??.20;
 const baseCol=key==='joora'?(state.hairColour||'#77727a'):colour;
 const shadow=bodyShade(baseCol,.30);
 const s=isScaled?1:5;
 const gx=x=>isScaled?x:377+x*5,gy=y=>isScaled?y:210+y*5;
 let inner='';
 if(cfg.hatch==='pen'){
  const ticks=[];
  for(let x=14;x<=88;x+=8)ticks.push(`M${gx(x)} ${gy(24)} L${gx(x)+3*s} ${gy(24)+5*s}`);
  for(let y=22;y<=58;y+=8)ticks.push(`M${gx(86)} ${gy(y)} L${gx(86)+6*s} ${gy(y)+2*s}`);
  inner+=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width="${(.62*s).toFixed(2)}" stroke-linecap="round" opacity=".36"/>`;
  inner+=`<path d="M${gx(18)} ${gy(18)} Q${gx(52)} ${gy(3)} ${gx(84)} ${gy(18)}" fill="none" stroke="${sheenCol}" stroke-width="${(1.1*s).toFixed(2)}" stroke-linecap="round" opacity="${hiOp}"/>`;
 }else if(cfg.hatch==='gouache'){
  inner+=`<path d="M${gx(72)} ${gy(-20)} Q${gx(112)} ${gy(26)} ${gx(96)} ${gy(84)} L${gx(120)} ${gy(84)} L${gx(120)} ${gy(-30)}Z" fill="${shadow}" opacity=".24"/>`;
  inner+=`<ellipse cx="${gx(42)}" cy="${gy(14)}" rx="${22*s}" ry="${9*s}" fill="${sheenCol}" opacity="${hiOp}"/>`;
 }else if(cfg.hatch==='comic'){
  inner+=`<path d="M${gx(74)} ${gy(-20)} Q${gx(110)} ${gy(25)} ${gx(96)} ${gy(82)} L${gx(120)} ${gy(82)} L${gx(120)} ${gy(-30)}Z" fill="${shadow}" opacity=".26"/>`;
  inner+=`<path d="M${gx(20)} ${gy(15)} Q${gx(48)} ${gy(-2)} ${gx(76)} ${gy(12)}" fill="none" stroke="${sheenCol}" stroke-width="${(1.6*s).toFixed(2)}" stroke-linecap="round" opacity="${hiOp}"/>`;
 }else if(cfg.highlightOpacity){
  inner+=`<path d="M${gx(20)} ${gy(14)} Q${gx(50)} ${gy(0)} ${gx(80)} ${gy(14)}" fill="none" stroke="${sheenCol}" stroke-width="${(1.3*s).toFixed(2)}" stroke-linecap="round" opacity="${hiOp}"/>`;
  inner+=`<path d="M${gx(78)} ${gy(-10)} Q${gx(108)} ${gy(30)} ${gx(96)} ${gy(76)} L${gx(118)} ${gy(76)} L${gx(118)} ${gy(-24)}Z" fill="${shadow}" opacity="${cfg.shadeOpacity??.14}"/>`;
 }
 if(!inner)return '';
 return `<defs><clipPath id="${clipId}">${paths.map(d=>`<path d="${d}"/>`).join('')}</clipPath></defs><g data-headwear-style="${visual}" clip-path="url(#${clipId})">${inner}</g>`;
}

function headwearBackSvg(key,colour=state.headwearColour){
 if(!key||key==='none')return '';
 let out=recolourHeadwear(globalThis.UmtoArtwork.headwearBack[key]||'',colour);
 if(!out)return '';
 const pat=typeof state!=='undefined'?state.headwearPattern:'solid';
 if(pat&&pat!=='solid'&&key!=='joora'){
  const paths=[...out.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(m=>m[1]).filter(Boolean);
  const isScaled=/scale\(5\)/.test(out);
  const patSvg=clothPatternOverlaySvg(pat,colour,paths,isScaled?1:5,'.72');
  if(patSvg){
   const idx=out.lastIndexOf('</g>');
   out=idx>0?out.slice(0,idx)+patSvg+out.slice(idx):out+patSvg;
  }
 }
 return out;
}

function activeChunniBorderColour(){
 if(typeof state!=='undefined'&&/^#[0-9a-f]{6}$/i.test(state.chunniBorderColour||''))return state.chunniBorderColour;
 return typeof chunniTrim!=='undefined'?chunniTrim:'#edcda2';
}

function chunniHeadDetailsSvg(style,borderCol,cloth){
 const shade=bodyShade(cloth,.22);
 if(style==='everyday'){
  const inner='M2.5 168 C0 156 10 140 7 121 C2 102 -1 81 4 63 C9 42 29 29 52 29 C74 28 92 40 100 58 C110 79 102 106 96 127 C94 144 102 155 100 169';
  return `<path data-chunni-everyday-trim="" d="${inner}" fill="none" stroke="${borderCol}" stroke-width="0.55" stroke-linecap="round" opacity=".68"/>`;
 }
 if(style==='phulkari'){
  const pts=[[24,25],[46,16],[72,18],[93,31],[106,56],[104,84],[3,88],[2,118]];
  const flowers=pts.map(([x,y])=>`M${x} ${y-2.5} Q${x+.5} ${y-.5} ${x+2.4} ${y} Q${x+.5} ${y+.5} ${x} ${y+2.5} Q${x-.5} ${y+.5} ${x-2.4} ${y} Q${x-.5} ${y-.5} ${x} ${y-2.5}Z`).join(' ');
  const rim='M6.4 169.6 C1.1 159.6 15 143 12 123 C6 104 2 83 7 65 C12 44 32 32 52 32 C72 31 89 42 97 59 C108 80 99 106 92 127 C90 144 100 153 98.4 169.6';
  return `<path data-chunni-stitch="" d="${rim}" fill="none" stroke="${shade}" stroke-width="0.6" stroke-dasharray="1.3 2.1" stroke-linecap="round"/><path data-chunni-embroidery="" d="${flowers}" fill="${borderCol}" opacity=".82"/>`;
 }
 if(style==='elegant'){
  const inner='M3 168 C0 156 10 140 7 121 C2 102 -1 81 4 63 C9 42 29 29 52 29 C74 28 92 40 100 58 C110 79 102 106 96 127 C94 144 102 155 100 169';
  return `<path data-chunni-elegant-trim="" d="${inner}" fill="none" stroke="${borderCol}" stroke-width="0.7" stroke-dasharray=".8 1.5" stroke-linecap="round" opacity=".88"/>`;
 }
 return '';
}

function headwearSvg(key,colour=state.headwearColour){
 if(!key||key==='none')return '';
 let art=globalThis.UmtoArtwork.headwear[key]||'';
 if(!art)return '';
 if(art.includes('turban-edge-1'))art=art.replaceAll('turban-edge-1','turban-edge-'+(++headwearSerial));
 let out=recolourHeadwear(art,colour);
 const cStyle=typeof state!=='undefined'?(state.chunniStyle||'original'):'original';
 const borderCol=activeChunniBorderColour();
 if(key==='chunni')out=out.replaceAll('stroke="#edcda2"',`stroke="${borderCol}"`);
 const isScaled=/scale\(5\)/.test(out);
 const paths=[...out.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(m=>m[1]).filter(Boolean);
 const pat=typeof state!=='undefined'?state.headwearPattern:'solid';
 const patSvg=(pat&&pat!=='solid'&&key!=='joora')?clothPatternOverlaySvg(pat,colour,paths.slice(0,1),isScaled?1:5,'.86'):'';
 const styleSvg=styleHeadwearFrontOverlay(key,paths.slice(0,1),colour,isScaled);
 const chunniDetailSvg=key==='chunni'?chunniHeadDetailsSvg(cStyle,borderCol,colour):'';
 const fiftySvg=isScaled?fiftyUnderscarfFrontSvg(key):'';
 if(patSvg||styleSvg||fiftySvg||chunniDetailSvg){
  const idx=out.lastIndexOf('</g>');
  if(idx>0){
   let injected=out;
   if(fiftySvg){
    const firstPath=injected.indexOf('<path');
    if(firstPath>0)injected=injected.slice(0,firstPath)+fiftySvg+injected.slice(firstPath);
   }
   const endIdx=injected.lastIndexOf('</g>');
   out=injected.slice(0,endIdx)+patSvg+styleSvg+chunniDetailSvg+injected.slice(endIdx);
  }else{
   out=fiftySvg+out+patSvg+styleSvg+chunniDetailSvg;
  }
 }
 return out;
}

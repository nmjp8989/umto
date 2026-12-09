'use strict';

// Cloth coordinates are anchored at the forehead (85,66) and near ear (38,96).
// The camera reflects this side elevation for a character facing left.
const sideWrapPatterns={
 keski:{
  shell:'M16 89 Q8 80 10 62 C10 41 21 24 39 20 Q58 12 77 20 Q89 25 91 44 L89 64 Q74 61 57 69 Q39 78 24 90 Q20 94 16 89Z',
  bands:[
   'M12 78 Q43 60 90 48 L90 57 Q46 65 18 87Z',
   'M10 63 Q41 43 88 34 L91 44 Q50 51 11 71Z',
   'M17 42 Q42 29 77 21 L84 27 Q47 35 14 50Z'
  ]
 },
 womensKeski:{
  shell:'M18 90 Q8 82 8 63 Q7 37 27 21 Q42 10 63 12 Q82 12 89 25 Q96 38 90 61 Q78 61 66 65 C51 70 35 80 24 91Z',
  bands:[
   'M11 77 Q35 61 57 55 Q77 49 92 41 L91 53 Q75 63 57 66 Q36 72 19 87Z',
   'M8 61 Q23 48 46 39 Q73 29 86 21 L90 29 Q78 40 52 47 Q27 54 9 69Z',
   'M15 37 Q38 22 65 16 Q72 15 77 16 Q64 25 48 29 Q28 33 11 47Z'
  ]
 },
 keskiGol:{
  shell:'M17 89 C5 82 4 66 7 51 C10 31 23 15 44 12 C61 8 81 14 88 30 Q96 46 90 63 Q73 63 59 69 Q39 81 24 90Z',
  bands:[
   'M9 77 Q43 69 92 49 L91 58 Q47 77 16 85Z',
   'M6 64 Q47 56 91 38 L93 45 Q46 66 7 72Z',
   'M7 51 Q45 45 85 27 L89 34 Q52 51 6 59Z',
   'M14 35 Q46 31 74 18 L81 23 Q52 38 10 43Z'
  ]
 },
 keskiCross:{
  shell:'M17 89 C9 79 9 61 13 42 C18 22 36 12 58 12 Q81 12 90 29 Q95 45 89 63 Q72 60 55 68 Q37 77 24 90Z',
  bands:[
   'M12 75 Q44 45 86 24 L90 32 Q48 56 17 84Z',
   'M14 48 Q47 46 89 51 L89 60 Q48 56 13 58Z',
   'M22 25 Q54 20 82 36 L77 43 Q49 28 17 34Z'
  ]
 },
 tuckedChunni:{
  shell:'M18 92 C7 84 6 60 11 40 C16 20 35 12 56 12 C76 12 88 22 92 40 Q94 55 88 64 Q75 56 64 59 C52 63 40 77 28 91Z',
  bands:[
   'M13 78 Q38 62 66 54 Q79 50 90 51 L89 59 Q76 58 63 62 Q38 71 21 88Z',
   'M11 56 Q39 39 74 31 L84 37 Q44 46 13 65Z'
  ]
 },
 parna:{
  shell:'M17 87 C8 76 9 57 15 39 C22 21 40 13 61 14 Q81 14 89 30 Q94 46 89 62 Q73 60 57 67 Q39 75 23 89Z',
  bands:[
   'M13 70 Q43 53 88 42 L90 50 Q46 61 17 79Z',
   'M15 49 Q45 34 83 25 L87 33 Q48 42 14 58Z'
  ]
 }
};

// A turn's exposed upper lip catches light. The shaded lower lip gets occluded
// by the next turn at the rear and tapers into the front tuck.
const profileWrapFinish={
 keski:'M86 25 Q82 30 70 33 Q81 33 89 29Z',
 womensKeski:'M84 21 Q82 28 71 34 Q82 32 89 26Z',
 keskiGol:'M88 33 Q83 38 76 40 Q85 40 90 37Z',
 keskiCross:'M86 24 Q81 31 69 35 Q81 35 90 29Z',
 tuckedChunni:'M86 30 Q79 37 68 41 Q80 41 90 35Z',
 parna:'M85 26 Q80 32 68 35 Q79 35 88 30Z'
};

// Each outline is built from the cloth turns themselves. The exposed
// forehead band sits behind them; the last turn overlaps the near ear.
const foldedProfileWraps={
 dastaar:{
  lining:'M16 85 Q13 69 18 48 Q30 17 59 14 Q81 10 93 30 Q91 51 86 63 Q83 61 78 62 Q58 69 32 92Z',
  crown:'M12 60 Q6 44 15 30 Q24 13 44 8 Q63 1 74 4 Q86 7 94 23 L91 43 Q59 62 22 71Z',
  turns:[
   'M12 51 Q23 31 43 20 Q55 13 66 7 C50 23 39 34 30 49 L18 65 Q10 62 12 51Z',
   'M9 62 C18 46 39 30 58 22 Q76 14 86 14 Q90 17 94 25 C67 30 35 52 15 75 Q10 71 9 62Z',
   'M11 74 C29 55 47 41 69 33 Q86 26 93 23 Q98 26 96 32 C86 36 70 44 56 55 Q35 70 20 86 Q11 83 11 74Z',
   'M14 83 Q32 66 50 56 C70 43 84 40 96 31 L98 41 Q97 49 88 55 C75 57 55 68 40 81 L25 95 Q17 93 14 83Z',
   'M24 91 C42 72 63 59 80 53 Q94 48 98 40 Q97 54 90 61 Q73 62 55 74 Q35 88 29 96Z'
  ],
  tuck:'M88 16 Q93 18 95 25 L96 33 Q94 38 88 41 Q90 34 90 31 Q93 24 88 16Z',
  creases:'M23 48 Q40 30 61 18 M32 60 Q58 38 85 28 M36 69 Q62 47 86 40 M73 62 Q86 56 90 52'
 },
 punjabiTurban:{
  lining:'M15 90 L12 63 Q18 32 48 17 Q77 8 96 35 Q92 58 86 63 Q80 60 75 64 Q49 79 29 97Z',
  crown:'M7 66 Q0 44 14 22 Q29 2 59 0 Q80-2 91 11 L98 32 Q93 41 77 47Z',
  turns:[
   'M6 53 Q11 32 27 17 Q39 7 52 4 Q29 23 22 42 L13 62Z',
   'M4 64 Q14 44 33 29 Q49 15 76 4 L84 7 Q65 15 41 35 Q24 48 11 69Z',
   'M5 73 Q18 48 52 29 Q74 16 86 7 L93 13 C88 25 73 33 49 45 Q29 57 13 79Z',
   'M8 80 Q26 58 48 47 C66 38 90 23 93 13 L98 22 Q97 35 78 44 Q43 61 20 87Z',
   'M12 85 Q33 64 55 54 Q88 37 98 23 L101 31 Q101 40 89 48 Q52 67 25 94Z',
   'M19 91 Q44 69 64 59 Q90 47 100 34 Q101 43 97 50 Q94 54 83 58 Q57 70 34 93 L28 98Z'
  ],
  tuck:'M86 7 Q93 10 96 16 L100 28 Q98 32 95 34 Q97 27 92 20 Q93 18 86 7Z',
  creases:'M20 53 Q39 32 61 20 M33 56 Q55 39 76 29 M45 61 Q67 48 84 38 M75 63 Q87 56 91 51'
 },
 morniPagri:{
  lining:'M14 90 L13 58 Q21 26 52 14 Q81 6 97 32 Q93 56 87 63 Q80 61 73 65 Q48 80 27 96Z',
  crown:'M8 63 Q4 37 22 14 Q41 -4 68 -5 Q85 -4 95 11 L98 31 Q88 41 72 47Z',
  turns:[
   'M7 49 Q16 25 38 8 Q51 -2 64 -4 Q44 15 27 36 L14 58Z',
   'M5 61 Q19 37 42 20 Q62 5 83 1 L90 7 Q66 20 42 38 Q22 52 11 68Z',
   'M6 72 Q24 46 53 31 Q77 17 91 9 L96 17 Q77 32 49 46 Q27 60 13 79Z',
   'M10 81 Q31 58 55 46 Q81 33 96 19 L99 28 Q84 42 54 57 Q31 69 19 88Z',
   'M18 89 Q42 66 64 56 Q87 45 98 32 L98 44 Q88 54 67 62 Q43 74 26 95Z'
  ],
  tuck:'M87 6 Q95 9 98 16 L99 28 Q97 33 92 36 Q95 28 92 21 Q93 14 87 6Z',
  creases:'M22 45 Q44 21 68 9 M28 57 Q53 37 82 22 M39 67 Q64 49 87 37'
 },
 wattanPagri:{
  lining:'M13 91 L10 60 Q22 22 55 12 Q81 6 96 29 Q94 56 87 64 Q79 62 72 66 Q47 80 26 98Z',
  crown:'M4 69 C2 41 12 16 33 4 C51 -6 74 -5 89 6 Q99 13 101 28 L98 46 Q62 59 20 82Z',
  turns:[
   'M5 47 Q17 24 41 11 Q62 1 82 5 L86 11 Q56 15 34 30 Q18 41 7 55Z',
   'M4 58 Q18 35 46 22 Q72 11 93 11 L97 19 Q69 24 42 37 Q22 49 7 66Z',
   'M5 68 Q21 47 50 35 Q76 24 98 20 L100 28 Q75 34 48 45 Q24 57 10 76Z',
   'M8 77 Q28 57 54 47 Q80 37 100 30 L100 39 Q79 47 52 57 Q28 68 15 86Z',
   'M14 85 Q36 67 60 58 Q83 49 99 42 L97 52 Q79 60 56 67 Q36 77 22 94Z'
  ],
  tuck:'M92 14 Q99 17 101 25 L99 36 Q96 42 90 43 Q94 34 94 26Z',
  creases:'M14 40 Q38 18 65 11 M12 52 Q38 30 69 22 M14 63 Q41 42 74 33 M19 74 Q46 53 80 44 M32 80 Q58 63 86 55'
 },
 keskiRaised:{
  lining:'M17 88 Q7 64 18 41 Q31 19 56 18 Q81 12 90 34 Q91 54 86 63 Q75 61 59 70 L26 93Z',
  crown:'M18 46 Q20 26 34 17 Q37 2 47-4 C61-12 76-5 78 10 Q91 17 91 36 Q72 57 28 62Z',
  turns:[
   'M34 21 Q50 9 74 6 Q80 8 81 14 Q51 17 34 28Z',
   'M16 43 Q32 24 54 21 Q72 19 83 12 Q89 17 91 24 C84 31 63 34 47 39 Q24 45 14 58Z',
   'M11 66 Q13 48 30 39 Q53 29 79 28 L91 23 Q95 28 93 37 Q78 45 60 49 Q37 55 18 73Z',
   'M14 78 Q29 62 46 55 Q67 46 81 42 Q90 39 94 33 Q96 45 91 52 Q82 58 69 61 Q43 68 23 88Z',
   'M20 85 Q38 71 54 65 Q78 57 91 51 L90 60 Q72 62 59 70 L29 92Z'
  ],
  tuck:'M86 23 Q91 24 93 30 Q94 35 90 39 Q91 32 86 29Z',
  creases:'M45 8 Q57 0 69 0 M25 48 Q40 37 63 33 M27 64 Q43 52 63 47 M48 67 Q67 60 80 54'
 },
 patialaDastaar:{
  lining:'M13 92 L9 61 Q26 20 57 10 Q81 5 96 28 Q96 56 86 65 Q84 62 81 60 Q63 70 42 88 L26 100Z',
  crown:'M3 71 L3 46 Q4 20 25 9 C39 1 53-2 64-2 Q80-4 88 5 Q98 10 101 25 L99 44 Q65 58 22 83Z',
  turns:[
   'M3 49 Q6 34 16 24 Q34 8 55 3 Q62 1 67 0 Q51 15 28 29 Q15 39 5 56Z',
   'M3 62 Q8 39 30 27 Q42 20 59 16 Q77 11 87 4 Q95 7 98 15 C82 26 68 29 51 37 Q22 48 7 70Z',
   'M3 73 Q9 55 29 45 Q43 37 60 32 C78 27 95 21 98 15 Q104 22 102 31 C96 35 84 39 72 41 Q48 47 29 62 Q14 72 10 82Z',
   'M4 80 Q17 63 38 52 Q53 44 76 39 Q93 36 102 30 Q104 37 100 44 Q92 49 78 51 Q49 57 30 72 L14 90Z',
   'M8 86 Q29 68 47 61 C62 55 82 52 94 46 Q99 43 101 40 Q104 47 99 53 Q91 59 79 59 Q61 60 46 72 L23 97Z',
   'M16 91 Q28 78 45 71 Q60 64 76 62 Q91 60 97 53 Q95 61 88 65 Q80 67 71 66 Q56 71 39 87 L27 100Z'
  ],
  tuck:'M96 15 C99 18 103 23 102 30 Q99 36 91 39 Q91 35 96 29 Q98 23 96 15Z',
  creases:'M15 33 Q28 18 45 13 M11 53 Q24 36 46 30 M17 63 Q38 45 63 40 M22 74 Q44 55 70 50 M46 73 Q62 63 77 62'
 },
 nihangDumalla:{
  lining:'M16 90 C9 66 10 38 24 16 Q48 -2 76 6 Q93 17 95 44 Q91 58 86 63 Q74 62 59 69 Q41 79 27 94Z',
  crown:'M14 58 C5 34 6 2 22 -18 C36 -33 63 -34 78 -17 C92 -2 95 26 91 46 Q62 59 19 72Z',
  turns:[
   'M17 4 C35 -12 65 -14 83 0 L86 9 C62 -1 38 1 15 14Z',
   'M11 22 C34 6 66 3 90 15 L92 24 C67 14 37 17 9 32Z',
   'M8 40 C34 24 67 20 93 29 L94 38 C68 30 37 35 9 49Z',
   'M10 58 C36 42 68 38 92 46 L91 55 C67 48 39 53 13 67Z',
   'M16 74 C39 59 67 54 89 58 L87 64 Q67 60 47 70 Q31 79 21 89Z'
  ],
  tuck:'M82 -4 Q90 3 93 16 L92 31 Q89 35 85 37 Q88 26 86 14Z',
  creases:'M22 0 Q52 -13 78 -2 M16 17 Q50 5 84 13 M15 34 Q51 22 86 28 M20 51 Q53 40 84 44',
  crossover:'M30 56 L77 -6 M38 64 L84 4'
 }
};

function fiftyUnderscarfProfileSvg(key,ink){
 if(!state.fiftyEnabled||typeof FIFTY_SUPPORTED_HEADWEAR==='undefined'||!FIFTY_SUPPORTED_HEADWEAR.has(key))return '';
 const col=/^#[0-9a-f]{6}$/i.test(state.fiftyColour||'')?state.fiftyColour:'#e6dfd1';
 return `<path data-fifty-underscarf="profile" d="M77 33 Q89 36 92 49 L90 64 Q83 62 76 62 Q82 48 77 33Z" fill="${col}" stroke="${ink}" stroke-width=".95" stroke-linejoin="round"/>`;
}

function styleProfileHeadwearOverlay(key,paths,colour,ink){
 if(!paths.length||key==='headband')return '';
 const style=characterStyle(),cfg=style.headwear||{},visual=normalizeVisualStyle(state.visualStyle);
 const baseCol=key==='joora'?(state.hairColour||'#77727a'):colour;
 const sheen=cfg.sheen||'#fff9ef',hiOp=cfg.highlightOpacity??.20,shadow=bodyShade(baseCol,.30);
 const clipId='prof-hw-style-'+(++headwearSerial);
 let inner='';
 if(cfg.hatch==='pen'){
  const ticks=[];
  for(let y=18;y<=64;y+=8)ticks.push(`M22 ${y} l9 4`);
  for(let x=26;x<=76;x+=9)ticks.push(`M${x} 52 l5 7`);
  inner+=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width=".68" stroke-linecap="round" opacity=".38"/>`;
  inner+=`<path d="M24 26 Q52 12 80 18" fill="none" stroke="${sheen}" stroke-width="1.05" stroke-linecap="round" opacity="${hiOp}"/>`;
 }else if(cfg.hatch==='gouache'){
  inner+=`<path d="M10 48 Q45 55 88 45 L92 92 H8Z" fill="${shadow}" opacity=".22"/>`;
  inner+=`<ellipse cx="48" cy="22" rx="21" ry="8" transform="rotate(-12 48 22)" fill="${sheen}" opacity="${hiOp}"/>`;
 }else if(cfg.hatch==='comic'){
  inner+=`<path d="M12 52 Q48 60 92 48 V92 H10Z" fill="${shadow}" opacity=".24"/>`;
  inner+=`<path d="M22 26 Q50 10 78 16" fill="none" stroke="${sheen}" stroke-width="1.5" stroke-linecap="round" opacity="${hiOp}"/>`;
 }else if(cfg.highlightOpacity){
  inner+=`<path d="M24 24 Q50 11 76 16" fill="none" stroke="${sheen}" stroke-width="1.2" stroke-linecap="round" opacity="${hiOp}"/>`;
 }
 if(!inner)return '';
 return `<defs><clipPath id="${clipId}">${paths.map(d=>`<path d="${d}"/>`).join('')}</clipPath></defs><g data-headwear-style="${visual}" clip-path="url(#${clipId})">${inner}</g>`;
}

function profileHeadwearLayer(id,key,colour=state.headwearColour){
 if(!key||key==='none')return id==='headwearFront'||id==='headwearBack'?'':null;
 const front=id==='headwearFront',wrap=sideWrapPatterns[key];
 const cfg=characterStyle().headwear||{},ink=characterStyle().ink||'#26242b',scale=cfg.strokeScale??1;
 const shade=bodyShade(colour,.19),deep=bodyShade(colour,.36);
 const pat=typeof state!=='undefined'?state.headwearPattern:'solid';
 const shape=(d,fill,outline='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${outline}" stroke-width="${(width*scale).toFixed(2)}" stroke-linejoin="round"/>`;
 const line=(d,stroke,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${(width*scale).toFixed(2)}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const place=art=>`<g transform="translate(355 175) scale(5)" data-profile-cover="${key}">${art}</g>`;

 if(key==='parna'&&!front){
  const tail='M14 48 C8 74 9 102 18 118 L34 110 C27 92 26 68 28 48Z';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[tail],1,'.72'):'';
  return place(shape(tail,shade,ink,1.05)+patSvg+line('M18 68 C15 86 17 103 24 112',deep,.75,.85));
 }

 const folded=foldedProfileWraps[key];
 if(folded){
  if(!front)return '';
  const fifty=fiftyUnderscarfProfileSvg(key,ink);
  const under=shape(folded.lining,bodyShade(colour,.39),ink,.8);
  const crown=shape(folded.crown,colour,deep,1.05);
  const turns=folded.turns.map((d,i)=>shape(d,bodyShade(colour,i%2===0?.07:.01),deep,.77)).join('');
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[folded.crown,...folded.turns],1,'.78'):'';
  const styleOver=styleProfileHeadwearOverlay(key,[folded.crown],colour,ink);
  const cross=folded.crossover?line(folded.crossover,ink,1.2,.75):'';
  const crestBadge=key==='nihangDumalla'?shape('M79 -9 L86 -17 L89 -6 L82 0Z','#e5c878',ink,.55):'';
  return place(fifty+under+crown+turns+patSvg+styleOver+shape(folded.tuck,shade,deep,.53)+cross+crestBadge+line(folded.creases,cfg.sheen||'#fff6e8',.6,cfg.highlightOpacity??.34));
 }
 if(wrap){
  if(!front)return '';
  const fifty=fiftyUnderscarfProfileSvg(key,ink);
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[wrap.shell],1,'.78'):'';
  const styleOver=styleProfileHeadwearOverlay(key,[wrap.shell],colour,ink);
  const bands=wrap.bands.map(d=>{
   const segments=d.match(/[MLQC][^MLQCZ]*/g);
   const fold=segments.slice(0,segments[1].startsWith('L')?3:2).join(' ');
   return shape(d,bodyShade(colour,.09))+line(fold,deep,.68,.88)+line(fold,cfg.sheen||'#fff2de',.42,cfg.highlightOpacity??.28).replace('<path','<path transform="translate(0 1.05)"');
  }).join('');
  return place(fifty+shape(wrap.shell,colour,ink,1.1)+bands+patSvg+styleOver+shape(profileWrapFinish[key],shade)+line(wrap.shell,deep,.65));
 }
 if(key==='kufi'){
  if(!front)return '';
  const dome='M18 52 C14 31 28 14 54 13 C75 12 91 25 91 50 Q56 44 18 52Z';
  const rim='M19 46 Q55 39 90 45';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[dome],1,'.78'):'';
  const styleOver=styleProfileHeadwearOverlay(key,[dome],colour,ink);
  const stitch='M26 42 L30 39 L34 42 M40 40 L44 37 L48 40 M54 39 L58 36 L62 39 M68 40 L72 37 L76 40 M81 42 L84 39 L87 43';
  return place(shape(dome,colour,ink,1.15)+patSvg+styleOver+line(rim,deep,1.1,.85)+line(stitch,mouthMix(colour,'#fff4d6',.45),.75,.8));
 }
 if(key==='headband'){
  if(!front)return '';
  const band='M29 73 Q40 40 73 25 L80 31 Q50 47 39 77Z';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[band],1,'.85'):'';
  return place(shape(band,colour,ink,1.05)+patSvg+line('M34 73 Q46 43 76 28',cfg.sheen||'#fff6ea',.55,.32));
 }
 if(key==='joora'){
  const hairCol=state.hairColour||'#2b2727';
  const napeHair=bodyShade(hairCol,.25);
  if(!front){
   const nape='M16 68 C10 88 15 110 29 116 L43 108 L40 68Z';
   return place(shape(nape,napeHair,ink,1.05));
  }
  const scalp='M14 96 C8 76 11 49 23 34 C35 20 53 17 70 23 C82 28 89 40 87 56 Q87 63 85 67 Q77 56 69 51 Q60 66 51 74 Q45 81 43 88 Q42 94 41 97 Q37 83 31 87 Q27 97 33 108 Q21 111 14 96Z';
  const bun='M43 22 C39 9 46 -5 57 -6 C68 -5 75 9 71 22 Q57 26 43 22Z';
  const band='M41 20 Q57 25 73 20 Q72 25 57 28 Q42 25 41 20Z';
  const styleOver=styleProfileHeadwearOverlay('joora',[scalp,bun],hairCol,ink);
  return place(shape(scalp,hairCol,ink,1.08)+shape(bun,hairCol,ink,1.12)+styleOver+shape(band,colour,ink,.95)+line('M25 65 Q38 41 53 26 M48 64 Q56 44 61 27 M70 46 Q68 35 65 26',napeHair,.8,.68)+line('M46 9 Q57 4 68 9 M48 15 Q57 11 66 15',cfg.sheen||'#fff7ee',.75,.25));
 }
 if(key==='patka'){
  if(!front)return '';
  const cap='M14 84 Q8 75 12 54 Q17 32 36 25 Q50 19 64 22 Q74 20 83 26 Q90 33 91 47 L89 65 Q76 63 62 68 Q40 75 21 90Z';
  const knot='M53 27 C50 21 50 14 54 11 Q62 4 71 7 Q81 9 81 17 Q82 23 77 27 Q64 31 53 27Z';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[cap,knot],1,'.78'):'';
  const styleOver=styleProfileHeadwearOverlay(key,[cap],colour,ink);
  return place(shape(cap,colour,ink,1.15)+shape(knot,colour,ink,1.15)+patSvg+styleOver+line('M51 26 Q66 32 80 26 M55 28 Q51 37 46 42 M79 27 Q85 34 86 39',shade,1.05)+shape('M12 72 Q41 62 89 52 L89 59 Q47 65 15 80Z',shade)+line('M15 81 Q39 69 68 65',deep,.7));
 }
 if(key==='keffiyeh'){
  const patBack='M21 46 Q40 25 68 34 Q84 49 79 82 L78 132 Q63 136 50 145 L26 138 L9 153 Q12 124 13 103 Q13 77 21 46Z';
  if(!front){
   const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,shade,[patBack],1,'.68'):'';
   return place(shape(patBack,shade,ink,1.05)+patSvg);
  }
  const cloth='M7 147 Q14 113 11 92 Q7 67 12 48 Q16 31 30 25 Q51 17 68 24 Q88 28 93 48 Q91 56 86 59 Q75 53 68 51 C57 61 56 81 52 102 Q46 125 37 144 L27 135 L18 151 L15 141Z';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,colour,[cloth],1,'.72'):'';
  const weave='M13 77 L20 83 L29 76 L37 82 L46 75 M13 84 L20 90 L29 83 L37 89 L45 82 M15 98 L22 104 L29 97 L37 103 L42 98 M16 114 L21 120 L29 113 L36 118 M17 127 L22 132 L28 127 L33 131';
  const agal='M13 48 Q40 39 68 40 Q84 40 92 44 M13 53 Q42 44 67 45 Q83 45 93 49';
  return place(shape(cloth,colour,ink,1.1)+patSvg+line(weave,deep,.72,.86)+line('M32 56 Q24 73 25 95 Q28 121 18 145 M57 55 Q44 78 45 97',shade,1.05)+line(agal,'#292629',3.1)+line('M18 47 Q45 39 68 40','#a8a09b',.4,.7));
 }
 return null;
}

// Canonical left profile. The lower edges meet the drape at the chest
// and shoulder, independent of the selected kameez or the head size.
const profileChunniJoins=Object.freeze({front:482,back:760,y:1058});
function leftChunniLayer(id,cloth=state.headwearColour){
 const shade=bodyShade(cloth,.22),deep=bodyShade(cloth,.32);
 const pat=typeof state!=='undefined'?state.headwearPattern:'solid';
 const cStyle=typeof state!=='undefined'?(state.chunniStyle||'original'):'original';
 const borderCol=(typeof state!=='undefined'&&/^#[0-9a-f]{6}$/i.test(state.chunniBorderColour||''))?state.chunniBorderColour:chunniTrim;
 if(id==='headwearBack'){
  const back='M55 35 C68 16 97 17 108 40 C119 60 113 94 112 118 C111 139 111 154 118 171 C110 176 97 174 87 170 C67 163 54 149 53 128 C52 99 67 68 55 35Z';
  const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,shade,[back],1,'.65'):'';
  return `<g transform="translate(377 210) scale(5)" data-chunni-back="">${coveringShape(back,shade,1)}${patSvg}${coveringLines('M105 86 C108 115 100 141 110 165',deep,1)}</g>`;
 }
 const panel='M19 47 C20 31 34 17 54 13 C75 9 96 17 106 34 C118 55 113 83 109 106 C105 127 101 150 106 171 Q98 179 83 174 C69 170 64 160 61 151 C49 159 34 169 20 175 Q10 176 9 170 C23 159 39 147 52 133 C67 116 73 97 74 77 C75 58 68 48 57 42 C43 34 29 38 19 47Z';
 const inner='M70 57 C83 76 83 107 73 125 Q66 138 61 151 C65 163 76 172 91 174 C79 164 72 155 73 147 C84 127 90 98 83 75 Q79 64 70 57Z';
 const crownLight='M23 40 Q34 20 57 16 Q78 13 94 25 Q75 18 57 21 Q39 23 23 40Z';
 const front=(profileChunniJoins.front-377)/5,back=(profileChunniJoins.back-377)/5,y=(profileChunniJoins.y-210)/5;
 const edging=`M${front} ${y} C41 157 65 136 73 113 C81 92 81 62 66 46 Q43 29 20 45 M65 151 Q69 164 ${back} ${y}`;
 const hairline=['none','bald','baldSides'].includes(state.hair)?'':coveringShape('M21 46 C32 32 52 33 66 43 Q76 52 77 65 Q67 50 58 47 Q44 36 22 47Z',state.hairColour,0).replace('<path','<path data-chunni-hairline=""');
 const patSvg=pat&&pat!=='solid'?clothPatternOverlaySvg(pat,cloth,[panel],1,'.72'):'';
 let styleDetail='';
 if(cStyle==='everyday'){
  styleDetail=coveringLines(`M${front+2.5} ${y} C44 157 68 136 76 113 C84 92 84 62 68 44 Q44 26 20 42`,borderCol,.55);
 }else if(cStyle==='phulkari'){
  const pts=[[42,22],[68,20],[92,35],[98,64],[95,98],[88,132]];
  const flowers=pts.map(([x,py])=>`M${x} ${py-2.4} Q${x+.5} ${py-.5} ${x+2.3} ${py} Q${x+.5} ${py+.5} ${x} ${py+2.4} Q${x-.5} ${py+.5} ${x-2.3} ${py} Q${x-.5} ${py-.5} ${x} ${py-2.4}Z`).join(' ');
  styleDetail=`<path data-chunni-embroidery="" d="${flowers}" fill="${borderCol}" opacity=".82"/>`;
 }else if(cStyle==='elegant'){
  styleDetail=coveringLines(edging,borderCol,.65).replace('<path','<path stroke-dasharray=".8 1.5"');
 }
 return `<g transform="translate(377 210) scale(5)" data-chunni-head="">${coveringShape(panel,cloth,1.05)}${patSvg}${coveringShape(inner,shade,0)}${coveringShape(crownLight,'#fff7e9',0).replace('<path','<path data-chunni-highlight="" opacity=".19"')}${hairline}${coveringLines('M98 46 C106 73 96 102 94 124 Q89 149 98 167 M88 92 Q89 120 79 141',shade,1.1)}${coveringLines(edging,borderCol,1.25).replace('<path','<path data-chunni-edge="head"')}${styleDetail}</g>`;
}

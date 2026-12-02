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
};

// A turn's exposed upper lip catches light. The shaded lower lip gets occluded
// by the next turn at the rear and tapers into the front tuck.
const profileWrapFinish={
 keski:'M86 25 Q82 30 70 33 Q81 33 89 29Z',
 womensKeski:'M84 21 Q82 28 71 34 Q82 32 89 26Z',
 keskiGol:'M88 33 Q83 38 76 40 Q85 40 90 37Z',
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
 }
};

function profileHeadwearLayer(id,key,colour=state.headwearColour){
 const front=id==='headwearFront',wrap=sideWrapPatterns[key];
 const shade=bodyShade(colour,.19),deep=bodyShade(colour,.36);
 const shape=(d,fill,outline='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${outline}" stroke-width="${width}" stroke-linejoin="round"/>`;
 const line=(d,stroke,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const place=art=>`<g transform="translate(355 175) scale(5)" data-profile-cover="${key}">${art}</g>`;
 const folded=foldedProfileWraps[key];
 if(folded){
  if(!front)return '';
  const under=shape(folded.lining,bodyShade(colour,.39),'#30282c',.8);
  const crown=shape(folded.crown,colour,deep,1.05);
  const turns=folded.turns.map((d,i)=>shape(d,bodyShade(colour,i%2===0?.07:.01),deep,.77)).join('');
  return place(under+crown+turns+shape(folded.tuck,shade,deep,.53)+line(folded.creases,'#fff6e8',.6,.34));
 }
 if(wrap){
  if(!front)return '';
  const bands=wrap.bands.map(d=>{
   const segments=d.match(/[MLQC][^MLQCZ]*/g);
   const fold=segments.slice(0,segments[1].startsWith('L')?3:2).join(' ');
   return shape(d,bodyShade(colour,.09))+line(fold,deep,.68,.88)+line(fold,'#fff2de',.42,.28).replace('<path','<path transform="translate(0 1.05)"');
  }).join('');
  return place(shape(wrap.shell,colour,'#26242b',1.1)+bands+shape(profileWrapFinish[key],shade)+line(wrap.shell,deep,.65));
 }
 if(key==='patka'){
  if(!front)return '';
  const cap='M14 84 Q8 75 12 54 Q17 32 36 25 Q50 19 64 22 Q74 20 83 26 Q90 33 91 47 L89 65 Q76 63 62 68 Q40 75 21 90Z';
  const knot='M53 27 C50 21 50 14 54 11 Q62 4 71 7 Q81 9 81 17 Q82 23 77 27 Q64 31 53 27Z';
  return place(shape(cap,colour,'#29252a',1.15)+shape(knot,colour,'#29252a',1.15)+line('M51 26 Q66 32 80 26 M55 28 Q51 37 46 42 M79 27 Q85 34 86 39',shade,1.05)+shape('M12 72 Q41 62 89 52 L89 59 Q47 65 15 80Z',shade)+line('M15 81 Q39 69 68 65',deep,.7));
 }
 if(key==='keffiyeh'){
  if(!front)return place(shape('M21 46 Q40 25 68 34 Q84 49 79 82 L78 132 Q63 136 50 145 L26 138 L9 153 Q12 124 13 103 Q13 77 21 46Z',shade,'#332d30',1.05));
  const cloth='M7 147 Q14 113 11 92 Q7 67 12 48 Q16 31 30 25 Q51 17 68 24 Q88 28 93 48 Q91 56 86 59 Q75 53 68 51 C57 61 56 81 52 102 Q46 125 37 144 L27 135 L18 151 L15 141Z';
  const weave='M13 77 L20 83 L29 76 L37 82 L46 75 M13 84 L20 90 L29 83 L37 89 L45 82 M15 98 L22 104 L29 97 L37 103 L42 98 M16 114 L21 120 L29 113 L36 118 M17 127 L22 132 L28 127 L33 131';
  const agal='M13 48 Q40 39 68 40 Q84 40 92 44 M13 53 Q42 44 67 45 Q83 45 93 49';
  return place(shape(cloth,colour,'#332d30',1.1)+line(weave,deep,.72,.86)+line('M32 56 Q24 73 25 95 Q28 121 18 145 M57 55 Q44 78 45 97',shade,1.05)+line(agal,'#292629',3.1)+line('M18 47 Q45 39 68 40','#a8a09b',.4,.7));
 }
 return null;
}

// The veil follows the head above the jaw. Its two lower border endpoints
// use the same cloth anchors as the moving garment at (409,1058) and (869,1058).
function leftChunniLayer(id,cloth=state.headwearColour){
 const shade=bodyShade(cloth,.22);
 if(id==='headwearBack'){

  const back='M22 43 C23 26 43 14 63 14 C90 13 108 35 112 60 C117 88 108 114 114 145 Q117 165 129 186 Q109 194 94 186 Q81 179 70 178 Q46 180 23 181 Q11 181 2 172 Q20 156 37 148 C53 135 62 110 64 91 C65 69 60 48 42 42 Q32 40 22 43Z';
  return `<g transform="translate(377 210) scale(5)" data-chunni-back="">${coveringShape(back,cloth,1.05)}${coveringLines('M99 52 C112 85 101 112 111 151 Q115 168 122 181 M99 130 Q99 151 106 169',shade,1.1)}</g>`;
 }
 const panel='M19 47 C20 30 33 17 54 13 C75 9 96 17 106 34 Q118 54 113 81 C108 108 103 128 108 150 Q112 167 120 183 Q109 188 96 180 L89 171 Q81 159 78 147 Q57 159 37 172 Q20 181 3 174 L1 168 Q29 153 51 139 Q70 125 75 100 C81 77 78 55 63 45 C49 34 33 37 19 47Z';
 const frontShadow='M78 146 C94 122 89 104 94 81 Q96 111 88 131 Q84 140 84 147 Q88 163 98 173 Q81 162 78 146Z';
 const crownLight='M22 40 Q34 19 56 17 Q75 14 91 22 Q72 17 57 21 Q41 23 22 40Z';
 const edging='M6.4 169.6 Q31 158 53 141 C71 127 75 115 78 97 C83 73 78 52 65 43 Q43 28 20 45 M77 145 Q79 158 98.4 169.6';
 // A slim crescent of the hair at the temple makes the veil sit over the
 // skull; it travels with the rest of the opening when the actor nods.
 const hairline=['none','bald','baldSides'].includes(state.hair)?'':coveringShape('M21 46 C32 32 52 33 66 43 Q78 55 79 68 C72 55 66 51 59 49 Q44 36 22 47Z',state.hairColour,0).replace('<path','<path data-chunni-hairline=""');
 const shadow=coveringShape(frontShadow,shade,0);
 const shine=coveringShape(crownLight,'#fff7e9',0).replace('<path','<path data-chunni-highlight="" opacity=".19"');
 return `<g transform="translate(377 210) scale(5)" data-chunni-head="">${coveringShape(panel,cloth,1.12)}${shadow}${shine}${hairline}${coveringLines('M90 36 Q104 54 99 81 M107 142 Q109 164 116 178 M20 173 Q34 169 44 164',shade,1.05)}${coveringLines(edging,chunniTrim,1.45).replace('<path','<path data-chunni-edge="head"')}</g>`;
}

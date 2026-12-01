'use strict';

// Cloth coordinates are anchored at the forehead (85,66) and near ear (38,96).
// The camera reflects this side elevation for a character facing left.
const sideWrapPatterns={
 dastaar:{
  shell:'M16 88 C6 77 5 59 10 44 Q19 17 42 9 Q59 3 78 8 Q91 14 94 30 Q99 48 91 64 Q81 61 72 63 Q53 69 35 83 Q24 91 19 95Z',
  bands:[
   'M13 82 Q40 55 92 47 L92 56 Q51 61 21 91Z',
   'M8 69 Q38 43 94 34 L95 42 Q50 47 11 78Z',
   'M8 55 Q37 33 89 21 L93 29 Q47 37 8 63Z',
   'M13 40 Q40 22 79 11 L86 16 Q49 24 10 48Z'
  ]
 },
 punjabiTurban:{
  shell:'M16 88 Q5 81 3 66 Q-1 48 10 33 Q24 13 43 10 Q60 6 83 11 L96 23 Q102 42 95 59 Q87 59 76 63 Q49 74 25 93 Q20 96 16 88Z',
  bands:[
   'M9 82 Q32 66 62 56 L97 43 L94 52 Q55 64 18 90Z',
   'M5 71 Q32 55 64 44 L98 32 L99 38 Q44 56 7 77Z',
   'M4 61 Q33 44 66 34 L94 23 L97 28 Q44 45 4 66Z',
   'M5 50 Q35 34 86 15 L90 20 Q44 37 4 56Z',
   'M10 37 Q36 22 65 12 L78 13 Q40 26 7 43Z'
  ]
 },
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
 keskiRaised:{
  shell:'M16 89 Q5 77 9 53 Q12 24 31 10 Q48-3 67 3 Q88 7 92 32 Q96 48 89 63 C67 64 48 72 26 90Z',
  bands:[
   'M10 77 Q43 58 91 45 L91 54 Q49 65 17 86Z',
   'M8 64 Q41 44 93 32 L94 39 Q50 51 9 72Z',
   'M11 49 Q44 28 87 18 L91 25 Q49 37 9 57Z',
   'M18 33 Q41 17 75 8 L82 12 Q48 24 14 40Z'
  ]
 },
 patialaDastaar:{
  shell:'M15 88 L4 77 Q-3 59 3 43 Q10 24 26 16 Q42 9 56 8 Q76 5 87 0 Q97 8 100 22 Q104 39 97 57 L87 61 Q72 63 59 69 L29 87 Q21 94 15 88Z',
  bands:[
   'M7 79 L35 64 Q63 50 99 37 L98 47 Q53 62 17 87Z',
   'M2 68 Q29 53 56 43 L101 25 L102 33 Q57 50 4 75Z',
   'M1 55 Q28 42 59 30 Q82 22 99 14 L101 21 Q57 39 1 63Z',
   'M5 42 Q28 30 56 22 Q80 13 92 6 L96 11 Q63 27 3 49Z',
   'M16 27 Q40 16 59 12 Q75 8 86 3 L88 5 Q70 14 53 18 Q33 23 10 33Z'
  ]
 }
};

// A turn's exposed upper lip catches light. The shaded lower lip gets occluded
// by the next turn at the rear and tapers into the front tuck.
const profileWrapFinish={
 dastaar:'M92 32 Q88 43 72 55 Q86 51 95 42Z',
 punjabiTurban:'M96 23 Q88 30 80 32 Q92 31 99 28Z',
 keski:'M86 25 Q82 30 70 33 Q81 33 89 29Z',
 womensKeski:'M84 21 Q82 28 71 34 Q82 32 89 26Z',
 keskiGol:'M88 33 Q83 38 76 40 Q85 40 90 37Z',
 keskiRaised:'M86 15 Q81 22 68 27 Q80 25 90 20Z',
 patialaDastaar:'M87 1 Q88 8 81 16 Q92 13 96 10 Q93 5 87 1Z'
};

function profileHeadwearLayer(id,key,colour=state.headwearColour){
 const front=id==='headwearFront',wrap=sideWrapPatterns[key];
 const shade=bodyShade(colour,.19),deep=bodyShade(colour,.36);
 const shape=(d,fill,outline='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${outline}" stroke-width="${width}" stroke-linejoin="round"/>`;
 const line=(d,stroke,width,opacity=1)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const place=art=>`<g transform="translate(355 175) scale(5)" data-profile-cover="${key}">${art}</g>`;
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
  const back='M22 48 C25 27 43 15 65 18 C91 19 106 42 107 68 Q109 117 110 155 Q111 169 103 180 C90 173 78 171 68 173 Q41 182 17 175 L5 170 Q26 148 40 122 Q49 102 45 76 Q42 55 22 48Z';
  return `<g transform="translate(377 210) scale(5)" data-chunni-back="">${coveringShape(back,cloth,1.2)}${coveringLines('M90 49 C101 85 95 125 104 163',shade,1.4)}</g>`;
 }
 const shell='M18 51 C16 39 26 26 40 19 C60 9 82 13 94 27 C108 42 110 61 109 81 C106 114 109 151 105 178 Q98 178 91 173 Q73 162 65 148 Q51 156 38 164 Q20 178 6.4 174 L4 168 Q29 151 46 136 Q59 123 61 100 C64 76 62 60 54 51 Q42 40 32 42 Q24 43 18 51Z';
 const edging='M6.4 169.6 Q30 153 48 136 C61 121 64 97 63 77 Q62 53 48 45 Q34 36 19 49 M63 143 Q75 159 98.4 169.6';
 return `<g transform="translate(377 210) scale(5)" data-chunni-head="">${coveringShape(shell,cloth,1.2)}${coveringLines(edging,chunniTrim,1.45).replace('<path','<path data-chunni-edge="head"')}${coveringLines('M74 27 C91 41 92 62 88 86 Q82 123 85 141 M102 104 Q97 138 103 158',shade,1.15)}</g>`;
}

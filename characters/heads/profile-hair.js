'use strict';
// Local artist coordinates follow the profile skull: ear (32,89), nape
// (20,104) and brow (75,71). The stage reflects the art for a left view.
const profileHairArt=(()=>{
 const fill='url(#hairFill)',ink='#241f20';
 const shape=(d,c=fill,w=1.2)=>`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const line=(d,w=.82)=>`<path d="${d}" fill="none" stroke="#ffefd9" stroke-opacity=".19" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const seam=(d,w=.7)=>`<path d="${d}" fill="none" stroke="${ink}" stroke-opacity=".74" stroke-width="${w}" stroke-linecap="round"/>`;
 // Each crown runs from the nape to the front hairline. Fringe paths return
 // to the nape around the near ear; the long nape pieces sit behind the body.
 const crowns={
  smooth:'M20 106 C10 100 7 83 8 68 C7 44 19 23 41 18 C62 12 82 28 84 50',
  parted:'M20 106 C9 101 6 82 8 65 C9 42 19 24 40 19 Q49 15 56 19 C68 17 82 31 84 49',
  sweep:'M20 106 C9 100 7 85 8 68 C7 43 21 23 43 18 C55 11 70 16 78 26 Q88 34 85 51',
  airy:'M20 106 Q10 107 8 96 Q4 88 7 78 Q2 70 7 61 Q5 52 11 44 C13 31 24 20 37 18 Q48 11 58 16 Q72 14 78 27 Q88 34 85 51',
  waves:'M20 106 Q10 110 8 99 Q2 95 6 84 Q1 78 5 68 Q2 59 9 50 Q7 40 16 35 Q17 24 29 22 Q38 13 49 17 Q59 10 69 21 Q81 20 82 31 Q90 40 85 51',
  curls:'M20 106 Q14 112 9 105 Q1 106 3 96 Q-3 92 2 84 Q-5 77 2 69 Q-2 58 6 54 Q3 43 13 39 Q11 29 23 27 Q25 16 36 18 Q42 9 51 15 Q62 7 69 18 Q80 13 84 26 Q94 29 90 39 Q97 47 85 54',
  plush:'M21 107 Q10 117 5 106 Q-6 110 -6 96 Q-16 94 -10 83 Q-19 74 -11 64 Q-15 51 -4 46 Q-6 32 8 29 Q9 15 24 15 Q31 3 43 8 Q54 -1 65 10 Q78 4 84 17 Q98 17 96 30 Q108 35 100 47 Q103 57 87 58',
  tight:'M20 105 Q11 105 10 96 Q5 94 8 85 Q3 79 8 73 Q5 63 10 58 Q8 49 16 45 Q15 36 23 33 Q23 24 34 24 Q39 16 47 20 Q54 13 62 20 Q72 16 77 26 Q88 27 85 37 Q93 42 84 51',
  close:'M20 105 C11 99 9 81 11 63 C13 42 27 25 46 23 C65 19 80 34 82 52',
  slick:'M20 105 C11 100 6 81 9 62 C13 40 26 23 45 21 C65 17 81 31 83 51',
  layers:'M20 106 L15 104 L10 107 L11 98 Q6 94 8 87 L4 89 Q7 82 6 73 C5 51 15 31 30 23 Q43 12 57 18 Q69 13 80 28 Q88 37 84 51'
 };
 const fringes={
  natural:'Q83 56 80 59 Q76 51 69 50 Q58 52 54 61 Q48 69 40 71 Q35 74 35 82 Q30 78 26 84 Q23 89 27 97 L24 105 L20 106Z',
  middle:'Q84 56 81 60 Q77 55 73 48 Q67 44 61 48 C55 61 49 65 41 69 Q35 75 34 82 Q29 78 25 84 Q23 94 26 99 L21 106Z',
  swept:'Q86 58 82 65 Q79 61 76 51 C70 55 62 66 51 70 Q40 73 36 83 Q29 78 25 86 Q23 94 26 99 L21 106Z',
  deep:'Q87 54 82 69 L79 61 Q74 70 64 74 Q68 67 68 62 Q53 73 42 74 Q37 76 34 83 Q29 78 25 86 L25 98 L21 106Z',
  blunt:'Q86 58 84 64 Q78 66 71 64 L70 60 L68 65 L61 64 L60 60 L58 65 L50 63 Q45 69 43 81 L36 92 Q37 85 33 82 Q26 78 24 88 L25 101 L21 106Z',
  soft:'Q88 56 83 65 Q82 61 80 60 Q78 66 72 65 L72 60 Q68 66 61 67 L62 62 Q57 67 51 67 Q46 72 43 81 L37 87 Q35 80 30 82 Q23 84 26 96 L21 106Z',
  curly:'Q91 56 85 62 Q89 68 82 70 Q77 71 77 64 Q68 71 65 64 Q58 72 54 65 Q51 75 44 73 Q45 81 38 83 Q35 89 32 86 Q33 79 27 83 Q23 86 26 96 L22 106Z',
  combed:'Q83 55 80 57 C73 48 67 47 60 50 Q53 54 50 62 C47 70 40 72 36 78 L34 85 Q29 78 25 84 Q22 90 26 97 L21 106Z',
  tucked:'Q84 56 80 60 C70 46 65 48 57 57 C47 70 39 72 34 78 Q31 81 32 84 Q27 78 24 85 Q22 92 26 98 Q23 100 21 106Z',
  jagged:'L84 62 L78 56 L75 64 L71 57 Q67 63 60 66 L62 59 Q54 66 48 67 L49 62 Q41 69 38 79 L34 85 Q31 78 26 83 Q22 90 26 98 L21 106Z',
  raised:'Q84 54 80 56 Q77 45 70 44 Q56 47 50 62 Q45 70 39 72 L35 84 Q30 79 26 84 L25 98 L21 106Z',
  peak:'Q83 55 81 57 Q75 48 70 47 L66 55 L61 48 Q48 54 44 68 L38 73 L35 84 Q29 78 25 84 L25 98 L21 106Z',
  fade:'Q83 56 80 58 Q77 48 70 46 Q57 48 50 55 Q42 64 35 68 Q29 71 24 81 Q18 91 22 101 L20 106Z'
 };
 const detail={
  natural:'M16 58 C21 39 34 28 48 26 M55 30 Q70 27 78 42',middle:'M56 22 C55 30 58 38 62 45 M51 26 C38 32 29 45 26 54 M61 25 Q74 29 78 40',
  swept:'M67 28 C57 32 47 44 41 55 M62 32 Q52 48 43 59',deep:'M70 26 C61 27 58 46 44 58 M65 35 Q58 53 48 61',
  blunt:'M22 54 Q28 34 43 29 M64 36 Q73 44 74 55 M54 45 L56 54',soft:'M21 53 Q29 33 44 28 M67 40 Q72 45 72 54',
  curly:'M16 54 Q13 48 19 46 Q24 45 23 39 M38 32 Q41 25 48 28 M68 35 Q74 31 78 38 M65 54 Q71 48 76 53',
  combed:'M74 38 C61 27 47 31 33 41 M62 37 Q41 37 24 59 M58 42 Q40 45 29 58',tucked:'M68 32 Q49 30 37 48 M57 43 Q46 56 33 63',
  jagged:'M20 53 Q23 43 36 36 M55 34 Q65 29 75 37',raised:'M23 53 Q33 37 52 30 M57 28 Q73 25 78 37',
  peak:'M20 58 Q29 38 49 31 M73 33 Q68 30 61 30',fade:'M31 46 Q40 33 56 30 M58 30 Q68 28 75 36'
 };
 function cap(c,f){return shape(crowns[c]+fringes[f])+line(detail[f]);}
 function loose(y,w,type){
  const x=8-w;
  const curves={
   straight:`C${x} 74 ${x+1} ${y-34} ${x-4} ${y-9} Q${x+8} ${y-6} ${x+16} ${y-3} L${x+14} ${y-9} Q${x+25} ${y-2} 39 ${y} C37 ${y-33} 42 100 54 66`,
   feather:`C${x-2} 80 ${x+7} ${y-31} ${x-7} ${y-9} Q${x+2} ${y-9} ${x+7} ${y-17} L${x+3} ${y-3} Q${x+17} ${y-7} ${x+22} ${y-18} L${x+19} ${y+1} Q37 ${y-8} 40 ${y-23} C41 ${y-43} 43 94 54 66`,
   wave:`C${x-8} 81 ${x+8} 93 ${x+2} 109 C${x-8} 129 ${x+7} ${y-28} ${x-3} ${y-15} Q${x-8} ${y-6} ${x+6} ${y-3} Q${x+17} ${y+4} ${x+24} ${y-7} Q${x+32} ${y-1} 40 ${y-7} C33 ${y-24} 49 105 54 66`,
   lob:`C${x-4} 78 ${x+6} 88 ${x} 99 Q${x-7} 112 ${x+2} ${y-11} Q${x-1} ${y-2} ${x+10} ${y-4} Q${x+24} ${y+5} 40 ${y-4} C33 ${y-14} 48 88 54 66`,
   curls:`Q${x-8} 73 ${x-1} 82 Q${x-11} 90 ${x-4} 99 Q${x-13} 110 ${x-5} 117 Q${x-13} ${y-21} ${x-5} ${y-17} Q${x-10} ${y-7} ${x+1} ${y-7} Q${x+5} ${y+2} ${x+15} ${y-3} Q${x+22} ${y+4} ${x+27} ${y-4} Q${x+36} ${y} 40 ${y-10} Q35 ${y-24} 43 ${y-37} Q39 ${y-45} 46 94 L54 66`,
   bob:`C${x-3} 83 ${x+1} ${y-12} ${x+9} ${y-4} Q${x+21} ${y+4} 42 ${y-1} Q37 ${y-17} 47 87 L54 66`,
   angle:`Q${x-4} 88 ${x+5} ${y-15} Q${x+17} ${y-12} 44 ${y+3} Q37 ${y-7} 46 91 L54 66`
  };
  const lines={
   straight:`M${x+8} 74 Q${x+4} 99 ${x+8} ${y-18} M${x+18} ${y-34} L${x+17} ${y-17}`,feather:`M${x+7} 76 Q${x+15} 105 ${x+5} ${y-18} M${x+24} ${y-34} Q${x+25} ${y-22} ${x+19} ${y-14}`,
   wave:`M${x+8} 75 Q${x+16} 89 ${x+9} 105 Q${x+3} 115 ${x+7} 126 M${x+12} ${y-37} Q${x+18} ${y-19} ${x+8} ${y-12}`,
   lob:`M${x+8} 76 Q${x+15} 89 ${x+9} 100 Q${x+4} 110 ${x+8} ${y-11}`,curls:`M${x+6} 78 Q${x+12} 85 ${x+5} 91 M${x+10} 103 Q${x+15} 109 ${x+8} 116`,
   bob:`M${x+6} 74 Q${x+3} ${y-21} ${x+12} ${y-9}`,angle:`M${x+7} 76 Q${x+4} ${y-19} ${x+19} ${y-12}`
  };
  return shape(`M48 28 Q${x+2} 27 ${x} 62 ${curves[type]}Z`)+line(lines[type]);
 }
 const lengths={
  longStraight:['smooth','natural',170,7,'straight'],longSideSweep:['sweep','deep',169,9,'feather'],longBluntBangs:['smooth','blunt',163,7,'straight'],
  longSoftWaves:['airy','middle',171,10,'wave'],longWavyBangs:['waves','soft',165,11,'wave'],longLooseCurls:['waves','natural',170,14,'curls'],
  volumeCurls:['plush','curly',165,20,'curls'],shoulderCurls:['curls','curly',136,10,'curls'],shoulderLayers:['layers','swept',134,8,'feather'],
  shoulderStraight:['smooth','middle',130,4,'straight'],shoulderBangs:['parted','blunt',131,5,'straight'],chinBob:['smooth','natural',119,6,'bob'],
  bobSide:['sweep','deep',117,6,'bob'],bobBangs:['smooth','blunt',116,8,'bob'],angledBob:['parted','swept',123,5,'angle'],
  wavyLob:['waves','middle',132,8,'lob'],layeredLob:['layers','deep',130,6,'feather'],softLongLayers:['layers','natural',163,11,'feather'],
  curlyBangs:['curls','curly',151,12,'curls'],asymmetricCurls:['plush','deep',129,12,'curls'],long:['waves','natural',156,9,'wave'],
  shoulderWave:['airy','swept',137,7,'lob'],indianSilky:['parted','middle',196,9,'straight'],indianWaves:['waves','middle',194,14,'wave'],mullet:['layers','jagged',139,3,'feather']
 };
 const shortCuts={
  shortTucked:['slick','tucked'],crop:['close','jagged'],classicShort:['smooth','combed'],sidePart:['parted','swept'],
  curlyFringe:['curls','curly'],tousled:['airy','jagged'],messy:['layers','jagged'],flatCurls:['tight','jagged'],
  widowPeak:['slick','peak'],bluntFringe:['close','blunt'],centerPart:['parted','middle'],sideFringe:['sweep','deep']
 };
 const shortDetails={
  sidePart:'M65 26 Q49 28 39 40',centerPart:'M57 21 Q57 29 60 38',
  buzz:'M22 67 L23 64 M27 57 L29 54 M33 64 L35 61 M45 51 L47 49 M55 42 L56 41 M64 39 L66 38',
  highFade:'M21 69 Q35 54 50 52 M21 73 Q29 64 36 62',crew:'M46 30 L48 26 M53 30 L55 26 M61 32 L63 28',
  flatCurls:'M30 34 Q37 27 44 33 M47 27 Q54 23 59 29',messy:'M26 46 L35 36 L34 40 M55 29 L61 25'
 };
 const sculpted={
  quiff:['M20 106 C8 99 7 78 9 62 Q11 34 36 27 Q51 25 62 14 Q72 3 68 -1 Q83 4 87 14 Q98 24 87 40 Q85 46 84 50','raised','M41 32 Q63 30 74 15 M61 34 Q75 30 79 22'],
  sweptSpikes:['M20 106 Q9 100 9 87 L4 90 L8 69 L1 73 L11 54 L6 53 L22 36 L14 35 L38 24 L32 21 L54 20 L66 9 L66 18 L82 10 L79 22 L92 21 L85 36 L91 36 L84 51','jagged','M22 53 L39 39 M41 37 L57 29 M67 30 L79 23'],
  spiked:['M20 106 Q8 99 10 78 L6 81 L13 59 L8 60 L20 43 L17 32 L29 38 L30 18 L40 29 L49 3 L54 27 L66 8 L67 28 L80 16 L79 35 L91 29 L84 51','jagged','M36 41 L38 34 M49 33 L51 18 M63 37 L65 31'],
  punkSpikes:['M20 106 L7 97 L-5 101 L5 82 L-12 83 L4 67 L-17 60 L10 49 L-7 31 L25 35 L13 8 L39 25 L43 -7 L52 16 L70 -8 L68 18 L92 2 L79 27 L104 25 L85 41 L96 44 L84 53','jagged','M17 51 L7 48 M30 38 L23 29 M48 28 L46 17 M65 27 L67 19'],
  windswept:['M20 106 Q11 102 10 90 L0 95 L8 79 L-4 83 L5 70 L-8 74 L3 56 L-6 57 Q8 44 18 40 L4 38 Q20 30 37 27 L23 23 Q43 17 53 21 Q74 12 85 33 L84 51','swept','M12 57 Q31 34 51 33 M27 34 Q41 27 54 27'],
  sweptWave:['M20 106 Q8 98 9 81 Q3 60 15 43 Q14 27 35 25 Q42 13 57 19 Q67 20 77 12 Q91 15 90 27 Q96 34 87 42 L84 51','swept','M29 38 Q44 28 55 31 Q68 33 79 24'],
  afro:['M20 107 Q9 116 2 106 Q-12 111 -15 99 Q-29 96 -23 82 Q-37 74 -28 61 Q-38 49 -24 40 Q-28 24 -10 23 Q-8 6 10 9 Q17 -6 32 0 Q44 -13 58 -4 Q73 -12 82 3 Q99 -1 105 15 Q121 18 117 34 Q129 45 118 56 Q124 72 110 78 Q103 87 90 82 Q90 69 83 66','curly','M-15 40 Q-9 32 -2 35 M13 16 Q21 9 28 13 M45 10 Q54 4 61 12 M80 16 Q90 14 93 22 M100 39 Q110 44 103 52 M0 86 Q-8 83 -6 74']
 };
 const barePatch='M20 106 Q7 96 10 77 Q10 64 17 55 Q23 49 30 48 Q26 55 23 60 Q38 55 42 60 Q36 64 34 75 L33 82 Q27 77 24 85 Q22 92 26 98Z';
 const tuft='M35 26 Q43 25 48 22 Q45 13 51 9 Q49 18 56 18 Q66 11 64 5 Q79 15 68 25 Q59 30 49 27 L40 30Z';
 const partial={
  receding:()=>shape('M20 106 C8 98 7 76 11 57 C15 41 27 28 39 26 Q35 33 31 38 Q44 31 53 32 Q48 37 45 40 Q54 38 60 41 Q48 48 44 62 Q42 69 35 77 L33 84 Q29 78 25 85 L26 97Z')+line('M18 60 Q24 45 36 42'),
  crownTuft:()=>shape(tuft)+line('M54 23 Q62 23 65 18'),baldSides:()=>shape(barePatch)+line('M16 75 Q19 63 29 59'),
  tuftSides:()=>shape(barePatch)+shape(tuft)+line('M54 23 Q62 23 65 18'),
  clown:()=>shape('M20 106 Q11 112 6 104 Q-5 109 -8 98 Q-20 97 -17 86 Q-28 78 -19 70 Q-21 59 -8 57 Q-5 47 6 51 Q16 43 22 55 Q31 56 28 67 Q35 72 32 82 Q27 79 24 86 Q22 94 26 98Z')+line('M-13 77 Q-16 66 -6 66 M-3 59 Q6 55 13 64')
 };
 function pony(kind){
  const styles={
   high:['M24 40 Q11 22 -3 28 C-24 32 -24 59 -20 78 Q-15 95 -22 112 Q-32 133 -22 151 Q-16 166 -4 164 Q-13 154 -8 141 C4 120 -3 104 0 87 C5 69 0 50 18 49Z','M-10 43 Q-20 58 -13 81 M-11 100 Q-7 122 -17 141','M16 36 L9 46'],
   wavy:['M22 41 C9 19 -9 23 -18 35 C-28 46 -20 60 -28 70 Q-38 81 -29 96 C-20 111 -34 118 -28 134 Q-25 151 -11 156 Q-17 145 -12 138 Q2 127 -5 109 Q-10 98 -5 89 Q5 77 -1 62 Q-7 49 15 51Z','M-14 41 Q-23 52 -19 66 M-20 79 Q-28 92 -20 102 M-17 125 Q-23 134 -18 144','M12 34 L6 46'],
   low:['M20 85 Q2 76 -7 86 Q-15 95 -7 112 C2 133 -12 151 -6 165 Q-1 177 10 178 Q2 166 11 154 C22 137 10 114 19 98Z','M1 92 Q-5 97 2 111 M6 128 Q12 142 1 158','M11 84 L7 95'],
   long:['M23 77 Q1 55 -11 74 C-23 89 -8 112 -14 131 Q-23 158 -15 184 Q-11 199 1 207 Q-4 194 1 184 C11 160 4 142 7 120 Q13 86 24 88Z','M-8 83 Q-13 94 -7 114 M-6 136 Q-12 162 -6 181','M12 70 L7 82']
  };
  const [d,marks,band]=styles[kind];return shape(d)+line(marks)+seam(band,3.1)+line(band,.65);
 }
 function bun(kind){
  const styles={
   messy:['M20 49 Q9 50 5 43 Q-6 46 -8 36 Q-18 29 -9 21 Q-12 9 1 8 Q4 -2 14 3 Q28 -2 32 12 Q39 20 31 30 Q31 43 20 49Z','M-3 26 Q-9 19 2 13 Q17 8 21 17 Q25 23 14 27 Q5 28 4 22 M24 38 Q16 44 10 38'],
   high:['M21 39 C-2 41 -11 26 -5 13 Q3 -4 21 3 Q40 7 36 25 Q35 36 21 39Z','M0 23 Q0 9 14 8 Q28 7 29 20 Q29 29 19 29 Q13 29 12 24'],
   sleek:['M25 34 C4 37 -3 26 0 13 Q3 0 18 -1 C36 -2 44 14 37 25 Q33 32 25 34Z','M5 16 Q10 3 24 7 Q37 12 30 24 Q26 29 17 26 M8 24 Q8 12 20 12'],
   low:['M18 75 Q8 68 -2 73 C-20 82 -17 103 -2 108 Q13 113 24 97 Q27 85 18 75Z','M-10 91 Q-9 79 2 79 Q14 80 13 89 Q12 98 2 98 Q-4 97 -3 91'],
   knot:['M25 36 Q8 34 6 24 Q2 16 10 10 Q13 6 23 9 Q19 -1 26 -5 Q26 2 32 6 Q43 11 39 21 Q39 31 25 36Z','M12 19 Q19 13 27 17 Q35 21 30 25 M16 29 Q21 31 28 29'],
   curly:['M17 47 Q8 52 3 44 Q-6 48 -9 38 Q-19 37 -16 25 Q-24 15 -14 9 Q-15 -3 -3 -1 Q3 -12 12 -6 Q23 -13 30 -3 Q42 -1 39 10 Q48 17 40 25 Q41 38 29 36 Q25 46 17 47Z','M-10 18 Q-12 10 -3 8 M8 3 Q16 -1 21 6 M25 19 Q32 14 34 22'],
   swept:['M18 77 Q5 71 -6 76 C-24 88 -15 109 1 109 Q19 110 25 95 Q25 84 18 77Z','M-11 89 Q-4 76 9 83 Q21 90 11 99 Q4 105 -3 98 M-6 94 Q1 85 9 88']
  };
  const [d,marks]=styles[kind];return shape(d)+line(marks);
 }
 function braid(x,y,count,width,lean,flowers=false){
  let art='';
  for(let i=0;i<count;i++){
   const r=width*(1-.48*i/count),h=width*1.48*(1-.30*i/count);
   art+=shape(`M${x} ${y} q${r*1.7} 1 ${r} ${h*.72} Q${x+r*.6} ${y+h} ${x+lean} ${y+h*1.23} Q${x-r*1.5} ${y+h*.72} ${x-r} ${y+h*.3} Q${x-r*.85} ${y} ${x} ${y}Z`,fill,.8);
   art+=seam(`M${x-r*.75} ${y+h*.26} Q${x} ${y+h*.4} ${x+r*.55} ${y+h*.89}`,.6);
   if(flowers&&i%2===0){
    const fx=x-r*.62,fy=y+h*.43;
    art+=`<g fill="#fff8e1" stroke="#ad946c" stroke-width=".36"><ellipse cx="${fx-1.5}" cy="${fy}" rx="1.8" ry="1.2"/><ellipse cx="${fx+1.4}" cy="${fy}" rx="1.8" ry="1.2"/><ellipse cx="${fx}" cy="${fy-1.4}" rx="1.2" ry="1.65"/><ellipse cx="${fx}" cy="${fy+1.4}" rx="1.2" ry="1.65"/></g>`;
   }
   x+=lean;y+=h;
  }
  return art+shape(`M${x-2.2} ${y} q0 6 -2 10 q6 -2 7 -10Z`,fill,.65)+seam(`M${x-2.6} ${y} l5.3 .3`,1.8);
 }
 const ties={
  highPony:['slick','combed',()=>pony('high')],wavyPony:['waves','tucked',()=>pony('wavy')],lowPony:['smooth','middle',()=>pony('low')],
  indianPonytail:['parted','middle',()=>pony('long')],messyBun:['airy','swept',()=>bun('messy')],bunBangs:['smooth','soft',()=>bun('high')],
  sleekHighBun:['slick','combed',()=>bun('sleek')],lowBun:['smooth','middle',()=>bun('low')],bun:['slick','tucked',()=>bun('high')],topKnot:['close','fade',()=>bun('knot')],
  sweptLowBun:['sweep','combed',()=>bun('swept')],curlyUpdo:['curls','curly',()=>bun('curly')],halfUp:['parted','swept',()=>loose(152,6,'wave')+pony('wavy')],
  twinBraids:['parted','combed',()=>braid(10,79,7,6,-.6)+braid(19,81,7,7.1,.55)],
  indianTwinBraids:['parted','middle',()=>braid(10,75,11,6.4,-.85)+braid(20,81,11,7,.35)],
  indianJasmine:['slick','middle',()=>braid(10,76,11,8.3,-.50,true)]
 };
 const hats={
  beanie:()=>shape('M5 67 C-4 46 1 21 15 10 Q31 -4 51 2 Q80 8 86 36 L86 52 L81 62 Q54 52 23 69Z')+shape('M4 58 Q35 43 84 45 L85 60 Q50 52 9 73 Q5 70 4 58Z')+line('M11 52 Q7 29 22 17 M23 46 Q21 23 36 12 M38 42 Q39 21 48 12 M57 41 Q58 25 55 16 M71 41 Q72 31 67 22 M9 62 Q42 48 79 51'),
  backCap:()=>shape('M8 54 Q-5 55 -19 60 Q-27 62 -32 57 Q-32 51 -18 48 Q-2 44 13 44Z')+shape('M7 62 C1 40 12 18 34 13 C57 7 81 21 86 45 L85 61 L72 58 Q68 41 57 41 Q47 41 45 56 Q23 56 8 66Z')+seam('M10 55 Q25 50 42 51 M47 51 Q64 50 82 54',1.35)+line('M38 16 Q23 25 21 45 M43 16 Q59 16 70 34 M-22 53 L4 50'),
  cowboy:()=>shape('M8 47 L13 12 Q15 3 23 7 L38 15 Q45 16 54 7 Q64 -2 70 7 L82 41 Q91 46 103 39 Q112 33 117 36 Q120 44 109 51 Q95 62 77 59 Q40 51 17 63 Q-3 74 -18 64 Q-29 56 -23 44 Q-20 40 -15 47 Q-8 54 8 47Z')+seam('M10 38 Q42 46 78 33 L80 42 Q43 55 9 46Z',1.1)+line('M18 15 Q22 9 30 15 M53 15 Q63 0 68 14 M-19 52 Q-8 69 16 56 M86 54 Q104 53 112 42')
 };
 // Loose cuts can fall past the near ear. The temple lock is painted last
 // so a bob can frame the cheek while the longer rear mass stays behind it.
 function templeLock(depth,cut){
  const tip=cut==='curl'?`C28 ${depth-14} 31 ${depth-4} 39 ${depth-7} Q38 ${depth+2} 29 ${depth-1} Q21 ${depth-4} 23 ${depth-18}`
   :cut==='angle'?`C34 ${depth-16} 40 ${depth-8} 42 ${depth} Q29 ${depth-7} 23 ${depth-16}`
   :`C31 ${depth-13} 31 ${depth-6} 35 ${depth} Q22 ${depth-6} 21 ${depth-17}`;
  // This is a strand on the crown, so only its exposed bottom edge is inked.
  const edge=`M42 73 Q38 81 35 93 ${tip}`;
  return `<path d="${edge} Q19 80 31 64Z" fill="${fill}"/>`+
   seam(edge,.85)+line(`M37 75 Q27 90 28 ${depth-13}`,.58);
 }
 const locks={
  longStraight:[128,'straight'],longSideSweep:[141,'angle'],longBluntBangs:[124,'straight'],
  longSoftWaves:[129,'curl'],longWavyBangs:[131,'curl'],longLooseCurls:[124,'curl'],
  shoulderLayers:[118,'angle'],shoulderStraight:[121,'straight'],shoulderBangs:[119,'straight'],
  chinBob:[118,'straight'],bobSide:[122,'angle'],bobBangs:[114,'straight'],angledBob:[129,'angle'],
  wavyLob:[124,'curl'],layeredLob:[125,'angle'],softLongLayers:[131,'angle'],asymmetricCurls:[116,'curl'],
  long:[125,'curl'],shoulderWave:[121,'curl'],indianSilky:[142,'straight'],indianWaves:[134,'curl']
 };
 const clippedSides={
  buzz:'M20 105 C10 99 9 82 11 65 Q13 43 30 31 C47 18 66 23 76 37 Q82 46 81 53 Q73 40 64 40 Q51 41 45 54 Q37 64 28 69 Q20 79 20 91Z',
  highFade:'M20 105 C13 100 11 90 11 79 Q11 69 16 60 Q19 48 24 42 Q37 41 43 39 Q58 35 72 43 Q51 45 43 58 Q35 68 27 73 Q20 83 22 98Z',
  mohawk:'M19 104 Q12 98 11 82 Q10 66 17 52 Q22 43 28 41 Q41 36 49 39 Q37 51 32 63 Q28 72 23 78 Q19 87 22 99Z'
 };
 function stubble(d){return `<path d="${d}" fill="${fill}" opacity=".32"/>`;}
 const styles=Object.create(null);
 for(const [key,[c,f,y,w,type]] of Object.entries(lengths))styles[key]=[loose(y,w,type),cap(c,f)+(locks[key]?templeLock(...locks[key]):'')];
 for(const [key,[c,f]] of Object.entries(shortCuts))styles[key]=['',cap(c,f)+(shortDetails[key]?line(shortDetails[key]):'')];
 for(const [key,[outline,f,marks]] of Object.entries(sculpted))styles[key]=['',shape(outline+fringes[f])+line(marks)];
 // Shaved hair follows the scalp, and the fade has a separate lifted top.
 styles.buzz=['',stubble(clippedSides.buzz)+seam(shortDetails.buzz,.55)];
 styles.highFade=['',stubble(clippedSides.highFade)+shape('M16 60 Q18 38 34 27 Q48 18 59 21 Q68 17 76 25 Q84 32 84 48 L81 53 Q72 45 66 44 Q51 44 41 51 Q30 56 16 60Z')+line('M30 44 Q43 32 61 31')];
 styles.crew=['',shape('M20 103 Q11 94 11 79 Q9 62 16 48 L22 37 Q31 31 37 27 L40 25 L44 26 L49 23 L54 24 L58 22 L64 24 L68 23 Q79 31 82 47 L81 52 Q74 45 66 44 Q56 45 49 56 Q42 65 35 70 L32 82 Q27 79 24 85 Q22 93 25 97Z')+line(shortDetails.crew)];
 const ridge='M17 101 Q9 96 10 80 L4 86 L9 67 L2 65 L13 47 L8 37 L22 33 L19 19 L33 23 L38 8 L48 18 L58 1 L61 16 L70 6 L72 23 L83 17 L79 32 L87 28 Q85 41 78 45 Q65 36 48 42 Q33 48 23 66 Q14 85 17 101Z';
 styles.mohawk=['',stubble(clippedSides.mohawk)+shape(ridge)+line('M21 46 L30 36 M39 35 L46 25 M59 29 L63 22')];
 for(const [key,draw] of Object.entries(partial))styles[key]=['',draw()];
 for(const [key,[c,f,rear]] of Object.entries(ties))styles[key]=[rear(),cap(c,f)];
 for(const [key,draw] of Object.entries(hats))styles[key]=['',draw()];
 return (key,layer)=>{
  const pair=styles[key];
  if(!pair)return null;
  const art=pair[layer==='frontHair'?1:0];
  return art?`<g transform="translate(377 210) scale(5)">${art}</g>`:'';
 };
})();

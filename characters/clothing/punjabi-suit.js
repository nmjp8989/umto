'use strict';

// A fitted yoke and slightly flared kameez with a slit at the side seam.
// Both views use the live garment palette and the existing moving sleeve rig.
function wovenKameezSvg(profile){
 const cloth=rigCloth(),shade=bodyShade(cloth,.16),thread=mouthMix(cloth,'#ffdfaa',.77);
 const neck=profile
  ?'M552 825 Q607 846 681 829 C675 891 669 947 691 985 L711 1025 L618 1092 L490 1104 Q535 1032 552 948Z'
  :'M548 826 H706 C699 885 695 937 700 963 Q705 987 727 1007 L699 1111 H555 L527 1007 Q551 982 554 961Z';
 const silhouette=profile
  ?'M540 993 Q548 1034 505 1057 Q560 1080 656 994 C713 991 767 1019 778 1077 C782 1122 761 1177 755 1214 C746 1260 756 1314 756 1361 C762 1511 794 1680 812 1834 Q762 1868 701 1862 L680 1646 Q668 1758 667 1853 Q529 1856 407 1827 C420 1693 438 1505 441 1358 Q446 1283 434 1229 C419 1160 457 1059 540 993Z'
  :'M539 1001 Q627 1067 715 1001 C769 1008 832 1008 871 1028 Q910 1044 923 1086 Q871 1158 824 1189 C821 1260 811 1327 820 1393 C827 1512 857 1693 881 1823 Q627 1880 373 1823 C397 1693 427 1512 434 1393 C443 1327 433 1260 430 1189 Q383 1158 331 1086 Q344 1044 383 1028 C422 1008 485 1008 539 1001Z';
 const yoke=profile
  ?'M533 1017 Q515 1040 501 1062 Q560 1088 660 1013 Q620 1086 589 1124 Q548 1176 481 1184 Q483 1094 533 1017Z'
  :'M537 1013 Q627 1076 717 1013 Q707 1115 627 1180 Q549 1114 537 1013Z';
 const seam=profile
  ?'M543 1024 Q509 1065 483 1147 Q482 1161 481 1177 Q579 1164 659 1016 M681 1660 L698 1841 M414 1804 Q530 1836 661 1831 M705 1838 Q759 1839 805 1813'
  :'M541 1021 Q548 1114 627 1173 Q707 1114 713 1021 M384 1794 Q627 1852 870 1794';
 const innerHem=profile?'M415 1775 Q541 1805 660 1802 M702 1810 Q765 1811 804 1784':'M382 1760 Q627 1820 872 1760';
 const band=profile?'M397 1771 Q540 1805 669 1798 L666 1858 Q532 1860 401 1828Z M696 1806 Q756 1811 813 1781 L821 1853 Q750 1878 701 1862Z'
  :'M363 1757 Q627 1819 892 1757 L895 1830 Q627 1890 358 1831Z';
 const hemMotifs=(profile?[[448,1798],[488,1808],[528,1813],[568,1818],[608,1818],[648,1815],[726,1824],[762,1818],[794,1808]]
  :[408,452,496,540,584,628,672,716,760,804,848].map(x=>[x,1809-((x-627)/220)**2*28]));
 const weave=hemMotifs.map(([x,y])=>sideClothLine(`M${x-9} ${y} Q${x} ${y-14} ${x+9} ${y} Q${x} ${y+14} ${x-9} ${y}Z`,thread,3.5,.92)).join('');
 const fold=profile?'M476 1261 C461 1452 446 1666 437 1778 M742 1343 Q746 1572 777 1761'
  :'M470 1282 Q456 1485 414 1754 M784 1282 Q798 1485 840 1754';
 const floral=profile?[[511,1138],[543,1123],[574,1099]]:[[569,1097],[590,1126],[627,1150],[664,1126],[685,1097]];
 const embroidery=floral.map(([x,y])=>sideClothLine(`M${x-7} ${y} L${x} ${y-8} L${x+7} ${y} L${x} ${y+8}Z`,thread,3)).join('');
 return '<g data-woven-kameez="">'+rigFill(neck,'url(#skinFill)')+(typeof chinNeckShadowSvg==='function'?chinNeckShadowSvg(neck,profile):'')+premiumSurface(silhouette,cloth,'premiumBodice')+
  `<defs><clipPath id="wovenKameezCut"><path d="${silhouette}"/></clipPath></defs><g clip-path="url(#wovenKameezCut)">`+
  rigFill(yoke,shade)+rigFill(band,shade)+weave+sideClothLine(fold,shade,8,.78)+sideClothLine(seam,thread,6,.94)+
  sideClothLine(innerHem,thread,2.8,.84)+sideClothLine(profile?'M553 1250 C536 1430 548 1574 521 1706':'M554 1228 C515 1349 534 1462 489 1611 M751 1283 Q736 1476 791 1620',mouthMix(cloth,'#fff1d9',.24),8,.46)+embroidery+'</g></g>';
}

// Pattern coordinates use the headwear grid (5 artwork units per unit).
// The opening stays with the face. The yoke turns with the chest and the
// two unequal ends hang vertically inside the moving arm silhouettes.
function isHijab(){return state.headwear==='hijab'||state.headwear==='wrappedHijab';}
function scarfBorder(){
 return /^#[0-9a-f]{6}$/i.test(state.chunniBorderColour)?state.chunniBorderColour:chunniTrim;
}
function scarfSurface(cut,folds,lights,edge,detail,tag,cloth=state.headwearColour){
 const shade=bodyShade(cloth,.21);
 const pattern=clothPatternOverlaySvg(state.headwearPattern,cloth,[cut],1,'.59')
  .replace('data-cloth-pattern=', 'fill-rule="evenodd" data-cloth-pattern=');
 const satin=['premiumPop','premium','cinematic','storybook'].includes(state.visualStyle);
 // Clip the satin sheen and the fold shadows to the same animated cut.
 const id='scarf-'+(++headwearSerial);
 const light=satin?`<linearGradient id="${id}-silk" x2="97%" y2="25%">
  <stop stop-color="${shade}"/><stop offset=".32" stop-color="${mouthMix(cloth,'#fff3e4',.14)}"/>
  <stop offset=".65" stop-color="${cloth}"/><stop offset="1" stop-color="${bodyShade(cloth,.15)}"/>
 </linearGradient>`:'';
 const tint=satin?` style="fill:url(#${id}-silk)"`:'';
 const base=coveringShape(cut,cloth,.94).replace('<path','<path '+tag+tint);
 return `<defs>${light}<clipPath id="${id}"><path clip-rule="evenodd" d="${cut}"/></clipPath></defs>`+
  base+pattern+`<g clip-path="url(#${id})">
  <path d="${folds}" fill="${shade}" opacity=".86"/>
  <path d="${lights}" fill="#fff7e5" opacity=".18"/>
  ${detail}</g>`+edge;
}
// The inner wrap occupies the opening below a raised chunni crown. Both
// layers use the same skull projection and the same animated head pivot.
function underChunniKeski(){
 return state.headwear==='chunni'&&['round','cross','raised'].includes(state.chunniKeski);
}
function layeredChunni(art,view){
 if(!underChunniKeski())return art;
 const profile=view==='profileLeft',cross=state.chunniKeski==='cross',raised=state.chunniKeski==='raised';
 const cloth=/^#[0-9a-f]{6}$/i.test(state.chunniKeskiColour)?state.chunniKeskiColour:'#263f69';
 const dark=bodyShade(cloth,.32),mid=bodyShade(cloth,.15),gleam=mouthMix(cloth,'#fff5e1',.31);
 const lift=raised?42:cross?31:26;
 const crown=(x,y)=>{
  const w=UmtoMotion.smooth((79-y)/46);
  return {x:x+(x-51)*.05*w,y:y-lift*w};
 };
 const outer=art.replace(/<path\b[^>]*data-chunni-hairline[^>]*\/>/g,'')
  .replace(/<pattern\b[\s\S]*?<\/pattern>| d="([^"]+)"/g,(m,d)=>d?` d="${mapRigPath(d,crown)}"`:m);
 const top=raised?-20:cross?-9:-3;
 const wrap=profile
  ?`M19 51 C17 ${top+6} 43 ${top} 62 ${top} Q88 ${top} 87 55 L65 77 Q47 49 19 51Z`
  :`M10 71 C9 32 20 ${top} 52 ${top} C82 ${top} 96 27 95 71 Q78 49 53 ${cross?49:44} Q29 47 10 71Z`;
 const pleats=profile
  ?(cross?'M20 44 Q42 32 71 23 M19 50 Q47 41 72 30 M31 48 Q55 43 70 39 M41 52 L66 46':
   'M20 40 Q41 27 76 48 M22 31 Q45 18 74 39 M28 22 Q47 11 74 31 M39 13 Q55 6 74 23')
  :raised?'M11 62 Q52 21 75 -4 M11 51 Q45 22 64 -3 M16 36 Q46 11 55 -4 M46 27 Q73 39 93 60 M54 19 Q76 30 91 49 M61 11 Q80 22 89 36':
   cross?'M11 60 Q47 33 82 17 M10 51 Q32 35 73 13 M14 40 Q39 21 61 11 M54 33 Q73 43 93 58 M62 29 Q80 37 92 47 M70 24 Q83 30 92 38':
   'M11 60 Q52 16 94 60 M11 47 Q52 13 94 47 M17 33 Q52 9 88 33 M23 21 Q52 5 81 21 M31 10 Q52 1 73 10';
 const overlap=profile?'M20 49 Q39 40 70 55 L65 77 Q47 49 19 51Z':
  cross?'M11 69 Q40 41 81 21 L83 29 Q53 41 50 49 Q27 51 11 69Z':'M11 69 Q52 17 94 69 Q52 25 11 69Z';
 const id='inner-keski-'+(++headwearSerial);
 const inner=coveringShape(wrap,cloth,.95)+
  `<defs><clipPath id="${id}"><path d="${wrap}"/></clipPath></defs><g clip-path="url(#${id})">`+
  coveringShape(overlap,mid,0)+coveringLines(pleats,dark,1.45)+
  coveringLines(mapRigPath(pleats,(x,y)=>({x,y:y-1.4})),gleam,.86)+'</g>';
 return `<g data-under-chunni="${state.chunniKeski}" transform="translate(377 210) scale(5)">${inner}</g>`+outer;
}

// Each cut is defined by its outer hem and a matching inset seam. All the
// points stay in pattern coordinates until they reach the shared cloth rig.
function additionalChunniCut(style,profile){
 switch(style){
 case 'shoulder':
  return profile?{
   hem:'C134 198 107 253 136 336 Q112 350 90 338 C88 282 77 238 73 209 Q42 224 16 200 Q8 185 17 163',
   seam:'M16 200 Q42 224 73 209 C77 238 88 282 90 338 Q112 350 136 336',
   lines:'M22 189 Q72 195 104 157 M98 207 Q102 289 119 331'
  }:{
   hem:'C133 218 120 276 136 344 Q109 358 74 343 C83 297 86 260 77 226 Q23 220 -17 174',
   seam:'M-17 174 Q23 220 77 226 C86 260 83 297 74 343 Q109 358 136 344',
   lines:'M-9 171 Q47 218 103 194 M90 334 Q108 250 96 207 M121 328 Q111 264 118 202'
  };
 case 'openEnds':
  return profile?{
   hem:'C124 201 114 244 134 316 Q113 332 95 320 C86 276 91 230 78 193 Q56 190 40 204 C29 235 41 269 31 291 Q15 304 -2 288 C8 250 -1 196 17 163',
   seam:'M-2 288 Q15 304 31 291 C41 269 29 235 40 204 Q56 190 78 193 C91 230 86 276 95 320 Q113 332 134 316',
   lines:'M12 281 C22 242 9 221 28 181 M103 185 C111 243 101 268 118 306 M2 280 Q16 293 31 283 M95 310 Q114 321 131 306'
  }:{
   hem:'C146 215 118 272 139 326 Q111 340 85 327 C76 290 96 239 78 187 Q52 162 25 188 C7 235 29 259 15 296 Q-12 311 -38 292 C-20 255 -47 218 -17 174',
   seam:'M-38 292 Q-12 311 15 296 C29 259 7 235 25 188 Q52 162 78 187 C96 239 76 290 85 327 Q111 340 139 326',
   lines:'M-19 284 C-7 244 -24 223 -7 186 M4 287 C10 257 -5 222 14 184 M100 315 C94 271 113 248 90 188 M123 317 C114 282 129 227 111 192 M-34 282 Q-10 299 17 286 M84 316 Q111 329 135 315'
  };
 case 'veil':
  return profile?{
   hem:'C147 219 117 281 151 365 Q119 384 76 370 Q91 291 64 217 Q36 237 14 217 Q7 187 17 163',
   seam:'M14 217 Q36 237 64 217 Q91 291 76 370 Q119 384 151 365',
   lines:'M29 201 Q75 199 96 143 M97 215 Q107 273 94 359 M121 243 Q111 295 133 357'
  }:{
   hem:'C143 207 127 283 139 367 Q111 382 81 367 Q95 293 84 211 C52 246 9 213 -17 174',
   seam:'M-17 174 C9 213 52 246 84 211 Q95 293 81 367 Q111 382 139 367',
   lines:'M-12 172 Q49 226 101 184 M98 361 Q122 302 106 206 M126 354 Q115 277 123 218'
  };
 case 'pleated':
  return profile?{
   hem:'C125 171 103 214 121 250 Q95 261 62 231 Q39 245 16 228 Q6 180 17 163',
   seam:'M16 228 Q39 245 62 231 Q95 261 121 250',
   lines:'M15 180 Q50 193 102 149 M16 191 Q44 210 101 161 M16 206 Q45 226 104 172 M18 218 Q51 241 108 184'
  }:{
   hem:'C138 208 128 242 136 265 Q112 275 83 262 L80 235 C48 253 28 246 9 223 Q-21 204 -17 174',
   seam:'M-17 174 Q-21 204 9 223 C28 246 48 253 80 235 L83 262 Q112 275 136 265',
   lines:'M-8 166 Q47 215 111 164 M-10 176 Q47 233 116 173 M-8 187 Q45 253 119 184 M-4 200 Q47 267 122 196'
  };
 }
}

function wovenChunniSvg(view){
 const profile=view==='profileLeft',turn=profile?0:(cameraDirections[view]||0);
 const style=state.chunniStyle;
 const festive=style==='phulkari',silk=style==='elegant',tucked=style==='tucked';
 const trim=scarfBorder(),cloth=state.headwearColour,deep=bodyShade(cloth,.36);
 const drop=silk?273:festive?325:295;
 const right=silk?360:festive?336:342;
 const opening=profile
  ?'M21 51 C42 44 70 64 64 90 C59 124 29 150 17 163'
  :'M25 148 C14 139 6 106 10 75 C13 48 31 35 51 35 C73 35 92 50 95 76 C99 103 91 134 81 148';
 const neckline=silk?'C65 171 47 165 25 148':festive?'C65 167 42 165 25 148':tucked?'C60 160 39 159 25 148':'C68 163 42 165 25 148';
 const crown=profile
  ?'M21 51 C27 32 45 21 65 21 C94 21 112 43 113 70 C114 102 100 123 110 151'
  :'M-17 174 C-3 147 -8 116 -9 88 C-11 44 13 19 51 19 C92 19 116 47 114 87 C112 119 103 139 119 174';
 const crossing=silk?'C58 246 42 223 4 192':festive?'C74 267 34 259 10 232':'C68 247 32 252 10 215';
 const cut=additionalChunniCut(style,profile);
 const hem=cut?cut.hem:tucked?(profile
  ?'C112 171 119 175 112 187 Q55 210 17 191 Q12 181 17 163'
  :'Q127 187 103 191 C60 199 49 215 16 205 Q-26 188 -17 174'):profile
  ?`C126 182 117 221 122 258 Q125 306 130 ${right-8} Q119 ${right+2} 96 ${right-3} C91 302 87 257 66 228 Q42 250 17 230 C10 209 5 183 17 163`
  :`C133 193 127 213 130 247 Q132 300 136 ${right-6} Q119 ${right+4} 91 ${right-1} C85 303 92 264 90 236 ${crossing} Q7 ${drop-38} 9 ${drop-3} Q-12 ${drop+5} -36 ${drop-4} C-32 238 -38 190 -17 174`;
 const outline=crown+' '+hem+(profile?' C29 150 59 124 64 90 C70 64 42 44 21 51Z':'Z '+opening+' '+neckline+'Z');
 const folds=profile
  ?'M104 42 C112 102 71 131 95 166 C86 125 121 103 104 42Z M13 177 Q65 169 91 117 Q85 166 13 192Z M16 218 C56 238 68 181 114 174 Q83 192 72 231 Q46 249 16 218Z M108 206 C88 248 119 302 109 369 L94 364 Q76 240 108 206Z'
  :'M4 56 C-7 104 20 143 -11 177 Q2 143 -5 107 Q-10 82 4 56Z M105 62 Q114 99 98 156 L115 180 Q105 149 110 111Z M-14 166 C22 146 44 202 111 163 C48 215 25 170 -14 166Z M-14 184 C33 181 40 261 116 193 C93 244 46 248 16 208 Q-2 190 -14 184Z M-22 183 C-4 195 -12 254 -20 365 L-35 365 C-23 285 -29 211 -22 183Z M111 191 Q89 236 107 369 L89 374 Q76 229 111 191Z';
 const lights=profile
  ?'M27 43 C39 20 77 15 95 40 C67 23 43 36 27 43Z M21 202 Q55 185 75 161 Q60 192 21 202Z M109 181 C99 217 126 279 118 322 Q116 271 104 232 Q98 202 109 181Z'
  :'M2 57 C16 17 75 10 98 48 C59 19 29 33 2 57Z M-4 81 Q6 117 1 135 Q2 120 -4 81Z M6 170 Q46 200 72 189 Q48 206 6 170Z M-12 204 C1 242 -9 284 -5 310 Q-18 248 -12 204Z M112 205 Q106 265 121 342 Q121 266 112 205Z';
 const rim=cut?opening+(profile?'':(' '+neckline))+' '+cut.seam:tucked?(profile?opening+' M112 187 Q55 210 17 191':opening+' '+neckline+' M103 191 C60 199 49 215 16 205'):profile?opening+' M17 230 Q42 250 66 228 M96 '+(right-3)+' Q119 '+(right+2)+' 130 '+(right-8):
  opening+' '+neckline+' M90 236 '+crossing+' M-36 '+(drop-4)+' Q-12 '+(drop+5)+' 9 '+(drop-3)+' M91 '+(right-1)+' Q119 '+(right+4)+' 136 '+(right-6);
 const w=festive?4.6:style==='veil'?5.5:style==='pleated'?3:silk?2.5:1.25;
 const edge=coveringLines(rim,deep,w+1.3)+coveringLines(rim,trim,w)+
  ((festive||style==='veil'||style==='pleated')?coveringLines(rim,cloth,2).replace('<path','<path stroke-dasharray="1 3"'):'');
 const trimLine=profile?'M37 38 Q97 50 68 112 M87 212 Q108 281 102 340':
  'M4 84 C4 16 101 19 101 80 M-23 191 Q-15 227 -29 306 M121 194 Q119 262 129 333';
 const ornament=festive?chunniFlowers(profile?[[54,33],[82,45],[94,72],[86,103],[76,137],[49,179],[30,209],[67,201],[102,245],[110,282],[115,317]]:
  [[19,46],[40,31],[63,31],[87,46],[1,87],[104,88],[5,123],[99,125],[-10,164],[110,166],[14,188],[35,207],[58,217],[80,209],[104,192],...Array.from({length:4},(_,i)=>[[-14,219+25*i],[111,227+28*i]]).flat()],trim):'';
 const veil=style==='veil'?chunniFlowers(profile?[[48,37],[79,49],[86,109],[46,190],[104,238],[110,279],[112,320],[106,353]]:
  [[22,44],[51,28],[82,44],[3,111],[104,111],[16,185],[47,201],[79,188],[111,243],[112,284],[114,324],[114,354]],trim):'';
 const detail=cut?coveringLines(cut.lines,deep,2.7)+coveringLines(cut.lines,trim,1.15)+veil:tucked?coveringLines(profile?'M19 182 Q57 181 93 151':'M-9 179 Q27 213 102 178',trim,1.4):coveringLines(trimLine,silk?trim:deep,silk?1.1:.65)+ornament;
 const hair=profile?'M22 52 Q46 39 65 71 Q60 77 59 77 Q49 54 22 56Z':
  'M11 71 Q15 32 51 33 Q88 32 95 73 C84 46 68 49 52 40 C40 47 22 45 11 71Z';
 const art=(underChunniKeski()||['none','bald','baldSides'].includes(state.hair)?'':`<path d="${hair}" fill="${state.hairColour}"/>`)+
  scarfSurface(outline,folds,lights,edge,detail,'data-chunni-fabric=""');
 const skew=(x,y)=>{
  const depth=turn*UmtoMotion.smooth((y-130)/80)*(1-UmtoMotion.smooth((y-259)/96));
  return {x:x+depth*((x-50)*turn<0?-9:-4),y:y+depth*(x-50)*.12};
 };
 const turned=turn?art.replace(/<pattern\b[\s\S]*?<\/pattern>| d="([^"]+)"/g,(m,d)=>d?` d="${mapRigPath(d,skew)}"`:m):art;
 return `<g data-woven-chunni="${style}" ${profile?'data-profile-chunni-drape=""':''} transform="translate(377 210) scale(5)">${turned}</g>`;
}
function chunniFlowers(points,colour){
 // Four diamond stitches around a contrasting central eye.
 const diamonds=points.map(([x,y])=>[[0,-3],[3,0],[0,3],[-3,0]].map(([dx,dy])=>
  `M${x+dx} ${y+dy-2.6} L${x+dx+2.4} ${y+dy} L${x+dx} ${y+dy+2.6} L${x+dx-2.4} ${y+dy}Z`).join(' ')).join(' ');
 const eyes=points.map(([x,y])=>`M${x-1.6} ${y} L${x} ${y-1.6} L${x+1.6} ${y} L${x} ${y+1.6}Z`).join(' ');
 return `<path data-chunni-embroidery="" fill="${colour}" d="${diamonds}"/><path fill="#fff4ce" d="${eyes}"/>`;
}
function wovenChunniLiningSvg(){
 if(state.chunniStyle==='veil'){
  const back='M1 72 Q50 27 104 74 C110 180 140 280 160 353 Q57 392 -59 356 C-37 261 -5 143 1 72Z';
  return `<g data-veil-back="" transform="translate(377 210) scale(5)">${coveringShape(back,bodyShade(state.headwearColour,.18),1)}${coveringLines('M-56 351 Q57 386 157 348',scarfBorder(),3)}</g>`;
 }
 const neck='M4 77 Q49 50 103 77 L101 175 Q57 199 2 174Z';
 return `<g transform="translate(377 210) scale(5)">${coveringShape(neck,bodyShade(state.headwearColour,.30),0)}</g>`;
}

// A close face opening covers the hair and ears. The wrapped cut ends at
// the collar, while the draped cut crosses the chest to the other shoulder.
function hijabSvg(view,wrapped,cloth=state.headwearColour){
 const profile=view==='profileLeft',dark=bodyShade(cloth,.32);
 const face=profile?'M23 50 C45 43 63 64 61 86 C60 108 42 126 25 127':
  'M13 79 C13 49 32 35 52 35 C76 35 91 52 92 82 C93 109 69 135 52 135 C34 135 11 108 13 79Z';
 const top=profile?'M23 50 C30 27 50 18 69 20 C98 21 112 44 109 75':
  'M-6 84 C-6 40 15 19 51 18 C91 17 113 43 110 87';
 const hem=profile?(wrapped
  ?'C106 106 88 126 99 154 Q104 168 89 176 Q49 189 18 169 Q9 161 25 127'
  :'C106 102 91 122 103 150 Q112 175 118 189 C88 186 43 228 9 219 C-4 193 19 165 25 127'):
  (wrapped?'C103 121 96 130 109 152 C120 172 85 190 55 195 Q18 191 -2 171 Q-9 164 -3 150 C7 127 -2 111 -6 84':
  'C105 126 107 134 124 172 C131 188 113 192 94 204 Q70 218 43 245 C25 245 4 221 -19 202 Q-30 192 -14 163 C2 134 -4 107 -6 84');
 const shape=top+' '+hem+(profile?' C42 126 60 108 61 86 C63 64 45 43 23 50Z':'Z '+face);
 const tuck=profile?'M22 51 Q39 35 60 62 L60 75 Q47 49 22 56Z':
  'M13 74 Q13 29 52 30 Q88 29 92 74 C83 25 21 25 13 74Z';
 const folds=profile?(wrapped
  ?'M24 128 C64 129 91 94 104 60 C99 113 63 131 18 147Z M17 164 Q69 157 94 125 Q85 161 30 176Z M96 149 Q82 172 49 183 L96 175Z'
  :'M97 59 Q88 128 21 144 L19 159 Q97 135 97 59Z M9 188 Q50 182 98 124 Q88 171 9 205Z M44 215 Q75 171 110 170 L115 190Z'):
  (wrapped?'M-4 84 Q0 141 103 161 Q52 164 8 131Z M108 92 Q103 148 0 171 Q97 170 105 124Z M3 173 Q62 192 105 149 Q94 183 32 191Z':
  'M-1 103 Q11 153 93 169 Q42 179 2 136Z M107 95 C98 151 29 170 -8 191 C39 179 94 161 107 127Z M120 158 C98 186 37 187 13 228 Q59 202 119 182Z M82 202 Q51 213 33 243 L48 252Z');
 const shine=profile?'M30 45 Q61 0 98 45 Q67 19 30 45Z M31 151 Q74 136 88 114 Q75 146 31 151Z':
  'M4 59 C10 25 57 5 91 42 Q47 17 4 59Z M8 104 Q19 131 61 143 Q19 139 8 104Z M13 173 Q62 161 88 143 Q68 164 13 173Z';
 const seam=profile?(wrapped?'M26 156 Q75 144 93 108 M42 173 Q81 159 93 142':'M21 164 Q77 142 89 119 M19 208 Q62 172 96 168'):
  (wrapped?'M6 63 Q26 13 98 44 M6 155 Q78 180 104 131 M12 173 Q61 191 98 159':'M3 133 Q34 166 88 163 M-7 202 Q18 179 82 166 M25 227 Q49 203 85 191');
 const art=scarfSurface(shape,folds,shine,coveringLines(face,dark,1.25),coveringLines(seam,dark,1.1),'data-hijab-fabric=""',cloth);
 return `<g data-scarf-cut="${wrapped?'wrapped':'draped'}" transform="translate(377 210) scale(5)">${coveringShape(tuck,bodyShade(cloth,.18),0)}${art}</g>`;
}

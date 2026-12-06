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

// The one-piece chunni has an inset face opening and a wide fold across the
// shoulders. The native profile shows the same cloth falling down the back.
function wovenChunniSvg(view){
 const profile=view==='profileLeft',turn=profile?0:(cameraDirections[view]||0);
 const style=state.chunniStyle==='original'?'everyday':state.chunniStyle;
 const border=/^#[0-9a-f]{6}$/i.test(state.chunniBorderColour)?state.chunniBorderColour:chunniTrim;
 const cloth=state.headwearColour,shade=bodyShade(cloth,.17),deep=bodyShade(cloth,.29);
 const light=mouthMix(cloth,'#fff4dc',.20);
 const faceEdge=profile
  ?'C29 162 47 142 56 120 C64 99 66 77 60 66 C52 53 36 46 22 50'
  :'C75 184 45 190 22 166 C24 152 20 133 16 114 C12 96 8 86 10 75 C15 55 30 43 51 42 C75 41 90 54 95 74 C99 90 92 107 91 125 C89 148 94 156 96 170';
 const hemEdge=profile
  ?'C92 337 92 313 87 290 C80 263 73 236 57 226 C48 220 41 242 28 240 C17 238 22 222 15 211 Q8 200 19 182'
  :'C114 295 115 265 101 244 C89 225 81 250 59 257 C38 263 22 239 8 242 C-11 246 -13 288 -19 308 Q-25 334 -31 342';
 const cut=profile
  ?`M22 50 C25 37 42 27 62 25 C85 22 108 37 111 60 C116 88 105 122 109 145 C112 160 122 177 121 196 C120 225 112 238 120 271 C126 297 120 315 132 335 C134 343 115 353 101 346 ${hemEdge} ${faceEdge}Z`
  :`M-31 342 C-43 338 -37 312 -38 288 C-39 253 -35 221 -32 196 C-27 167 -17 157 -12 132 C-6 106 -12 81 -5 59 C5 33 26 22 52 22 C79 20 101 33 109 55 C119 79 110 99 113 125 C114 144 125 159 130 186 C135 214 130 234 135 259 C139 280 141 296 133 307 ${hemEdge}Z M96 170 ${faceEdge}Z`;
 const broadFolds=profile
  ?'M98 56 C111 84 93 119 101 145 C95 157 85 158 78 164 C91 139 84 127 92 101 C96 87 101 71 98 56Z M113 167 C104 156 93 153 76 161 C56 170 43 194 26 200 C51 199 65 172 89 170 Q106 167 118 184Z M108 189 C106 203 91 210 78 223 Q64 238 56 225 C69 226 77 204 89 193 Q101 184 108 189Z M105 236 C101 271 118 306 115 341 C111 344 107 345 104 344 C105 313 88 275 92 252 Q97 241 105 236Z'
  :'M-24 178 C-4 151 10 165 28 177 C54 193 72 184 92 172 C106 164 117 161 125 176 C99 173 83 204 58 201 C20 196 6 171 -24 178Z M-10 187 C13 185 34 215 56 216 C85 219 95 185 119 185 C108 199 97 221 75 232 C49 246 27 221 10 206 Q-1 196 -10 187Z M-16 199 C-20 234 -32 243 -27 289 C-36 266 -26 226 -16 199Z M105 202 Q127 216 123 254 Q114 231 105 225Z';
 const softFolds=profile
  ?'M89 154 C68 157 51 179 39 187 M104 180 C90 178 74 193 65 206 M114 223 C102 251 119 290 120 313'
  :'M-22 176 C-4 161 8 167 24 175 M4 189 C18 197 42 226 62 225 C78 223 84 215 89 208 M43 237 C60 251 80 231 92 224 M118 229 Q128 255 127 279';
 const hair=profile
  ?'M22 51 C37 40 60 51 65 66 C62 69 59 73 56 78 C50 65 38 54 22 56Z'
  :'M15 67 C23 46 37 40 51 42 C74 39 89 53 95 72 C78 61 63 62 52 48 C45 57 31 61 15 72Z';
 const rim=profile?`M101 346 ${hemEdge} ${faceEdge}`:`M133 307 ${hemEdge} M96 170 ${faceEdge}Z`;
 const borderWidth={everyday:1.5,elegant:2.45,phulkari:3.4}[style]||1.5;
 const stitch=style==='everyday'?'':coveringLines(rim,border,style==='phulkari'?1.55:.85)
  .replace('<path',`<path stroke-dasharray="${style==='phulkari'?'1.4 2.4':'.6 1.8'}"`);
 const embroidery=style==='phulkari'?chunniFlowers(profile?[[84,68],[84,95],[78,127],[56,169],[90,190],[105,246],[109,274],[118,318]]:
  [[39,29],[65,29],[-1,121],[103,114],[11,190],[39,203],[63,211],[89,196],[-11,230],[115,227],[-23,273],[124,271]],border):'';
 const paint=`<defs><linearGradient id="wovenChunniFold" x1="0%" y1="0%" x2="82%" y2="100%">
  <stop stop-color="${shade}" stop-opacity=".6"/><stop offset=".54" stop-color="${shade}"/>
  <stop offset="1" stop-color="${deep}" stop-opacity=".88"/>
 </linearGradient></defs>`;
 const details=`<path d="${broadFolds}" fill="url(#wovenChunniFold)"/>`+coveringLines(softFolds,light,1.15)+
  coveringLines(rim,deep,borderWidth+1)+coveringLines(rim,border,borderWidth)+
  (stitch?coveringLines(rim,shade,borderWidth*.65)+stitch:'')+embroidery;
 // A turn pushes the near-side fabric onto the visible shoulder and pulls
 // the far fold towards the side seam. The face opening stays on the skull.
 const skew=(x,y)=>{
  const depth=turn*UmtoMotion.smooth((y-130)/80)*(1-UmtoMotion.smooth((y-259)/96));
  const near=(x-50)*turn<0;
  return {x:x+depth*(near?-9:-4),y:y+depth*(x-50)*.12};
 };
 const chunniPat=(typeof state!=='undefined'&&state.headwearPattern&&state.headwearPattern!=='solid'&&typeof clothPatternOverlaySvg==='function')?clothPatternOverlaySvg(state.headwearPattern,cloth,[cut],1,'.72'):'';
 const art=(state.hair==='bald'?'':`<path d="${hair}" fill="url(#hairFill)"/>`)+
  coveringShape(cut,cloth,.83).replace('<path','<path data-chunni-fabric=""')+chunniPat+details;
 const turned=turn?art.replace(/ d="([^"]+)"/g,(_,d)=>` d="${mapRigPath(d,skew)}"`):art;
 return `<g data-woven-chunni="${style}" ${profile?'data-profile-chunni-drape=""':''} transform="translate(377 210) scale(5)">${paint}${turned}</g>`;
}

function chunniFlowers(points,colour){
 const flowers=points.map(([x,y])=>`M${x} ${y-2.7} Q${x+.5} ${y-.6} ${x+2.5} ${y}
  Q${x+.6} ${y+.6} ${x} ${y+2.7} Q${x-.6} ${y+.6} ${x-2.5} ${y} Q${x-.6} ${y-.6} ${x} ${y-2.7}Z`).join(' ');
 return `<path data-chunni-embroidery="" d="${flowers}" fill="${colour}" opacity=".72"/>`;
}

// The reverse side peeks through behind the neck and below the folded hem.
function wovenChunniLiningSvg(){
 const shade=bodyShade(state.headwearColour,.25);
 const neck='M7 87 C16 100 31 115 51 118 C71 120 88 106 100 88 L112 191 Q58 210 13 187Z';
 const tails='M-27 277 C-7 306 -5 332 9 350 Q0 355 -12 352 C-20 344 -27 328 -33 311Z M121 260 L134 288 C132 306 126 324 117 334 Q108 340 96 337 C109 317 115 289 121 260Z';
 const hem='M-23 331 Q-10 350 5 348 M100 335 Q119 333 127 311';
 return `<g transform="translate(377 210) scale(5)"><path d="${neck}" fill="${shade}"/>`+
  coveringShape(tails,shade,.95)+coveringLines(hem,/^#[0-9a-f]{6}$/i.test(state.chunniBorderColour)?state.chunniBorderColour:chunniTrim,1.1)+'</g>';
}

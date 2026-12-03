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
  :'M539 1001 Q627 1095 715 1001 C769 1008 832 1008 871 1028 Q910 1044 923 1086 Q871 1158 824 1189 C821 1260 811 1327 820 1393 C827 1512 857 1693 881 1823 Q627 1880 373 1823 C397 1693 427 1512 434 1393 C443 1327 433 1260 430 1189 Q383 1158 331 1086 Q344 1044 383 1028 C422 1008 485 1008 539 1001Z';
 const yoke=profile
  ?'M533 1017 Q515 1040 501 1062 Q560 1088 660 1013 Q620 1086 589 1124 Q548 1176 481 1184 Q483 1094 533 1017Z'
  :'M537 1013 Q627 1097 717 1013 Q707 1115 627 1180 Q549 1114 537 1013Z';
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
 return '<g data-woven-kameez="">'+rigFill(neck,'url(#skinFill)')+premiumSurface(silhouette,cloth,'premiumBodice')+
  `<defs><clipPath id="wovenKameezCut"><path d="${silhouette}"/></clipPath></defs><g clip-path="url(#wovenKameezCut)">`+
  rigFill(yoke,shade)+rigFill(band,shade)+weave+sideClothLine(fold,shade,8,.78)+sideClothLine(seam,thread,6,.94)+
  sideClothLine(innerHem,thread,2.8,.84)+embroidery+'</g></g>';
}

// The one-piece chunni has an inset face opening and a wide fold across the
// shoulders. The native profile shows the same cloth falling down the back.
function wovenChunniSvg(profile){
 const cloth=state.headwearColour,shade=bodyShade(cloth,.17),deep=bodyShade(cloth,.29);
 const light=mouthMix(cloth,'#fff4dc',.16);
 const faceEdge=profile
  ?'C23 161 46 145 57 119 C67 95 73 74 63 60 C54 46 32 39 17 48'
  :'C73 191 43 190 19 169 C24 153 20 134 16 114 C12 96 7 85 9 74 C12 52 30 37 51 37 C72 36 91 51 96 71 C100 87 94 105 92 123 C88 144 92 159 94 174';
 const hemEdge=profile
  ?'C95 326 88 285 78 256 C69 227 60 220 49 232 C37 246 23 248 19 230 C17 215 9 206 16 184'
  :'C120 304 117 275 105 252 C93 229 78 254 55 256 C32 259 19 231 6 244 C-6 255 -14 281 -18 298 Q-22 319 -28 330';
 const cut=profile
  ?`M17 48 C18 31 40 15 65 16 C96 14 117 35 119 58 C124 87 108 121 112 151 C116 178 126 205 124 228 C123 264 135 305 141 328 C143 339 123 355 103 346 ${hemEdge} ${faceEdge}Z`
  :`M-28 330 C-41 324 -38 299 -37 276 C-36 245 -34 219 -31 195 C-29 168 -15 156 -11 132 C-5 109 -13 78 -6 56 C3 24 24 12 53 12 C83 11 104 26 112 48 C122 72 112 97 114 122 C114 151 132 168 133 193 C138 225 134 258 138 282 C141 301 142 319 134 330 ${hemEdge}Z M94 174 ${faceEdge}Z`;
 const broadFolds=profile
  ?'M96 72 C92 111 78 143 48 158 C65 143 80 120 87 96 Q92 79 88 67Z M111 158 C106 153 96 152 83 157 C55 168 42 196 21 202 C41 206 52 180 80 169 C95 164 108 164 117 177Z M114 196 C105 177 89 171 80 177 C71 184 71 203 57 216 C72 211 79 190 92 191 Q105 191 118 207Z M113 218 C105 245 112 265 118 286 C124 307 126 330 116 343 Q106 341 103 346 C101 314 91 283 88 263 C84 245 92 230 102 219Z'
  :'M-18 169 C3 148 15 169 33 178 C61 193 83 181 106 165 Q117 159 125 174 C99 177 80 204 52 202 C22 200 7 174 -18 169Z M-12 180 C8 184 33 210 53 212 C76 215 96 187 119 180 C103 197 90 224 62 225 C37 224 11 199 -12 180Z M-11 195 C12 213 34 234 56 236 C81 237 99 213 116 195 C103 219 90 246 59 250 C32 249 3 217 -11 195Z M-27 207 C-23 242 -21 268 -26 302 C-32 275 -30 242 -27 207Z M119 200 Q127 227 127 257 Q123 244 115 233Z';
 const softFolds=profile
  ?'M103 36 C122 63 103 114 104 139 C108 151 112 159 113 172 M94 163 C76 158 56 182 43 204 M108 180 Q63 186 44 222 M122 220 C117 261 131 309 134 331'
  :'M-23 176 C3 156 24 194 51 195 C85 198 103 163 126 178 M-8 188 C13 197 36 220 56 221 C80 223 101 194 115 190 M-3 208 C20 228 39 242 56 244 Q86 246 111 210';
 const rim=profile?`M103 346 ${hemEdge} ${faceEdge}`:`M134 330 ${hemEdge} M94 174 ${faceEdge}Z`;
 const stitches=coveringLines(rim,chunniTrim,1.55).replace('<path','<path stroke-dasharray="1.1 2.3"');
 return `<g data-woven-chunni="" ${profile?'data-profile-chunni-drape=""':''} transform="translate(377 210) scale(5)">`+
  coveringShape(cut,cloth,1.04).replace('<path','<path data-chunni-fabric=""')+
  `<path d="${broadFolds}" fill="${shade}"/>`+coveringLines(softFolds,light,1.24)+
  coveringLines(rim,deep,5.8)+coveringLines(rim,chunniTrim,4.6)+coveringLines(rim,shade,3.1)+stitches+'</g>';
}

// The reverse side peeks through behind the neck and below the folded hem.
function wovenChunniLiningSvg(){
 const shade=bodyShade(state.headwearColour,.25);
 const neck='M7 87 C16 100 31 115 51 118 C71 120 88 106 100 88 L112 191 Q58 210 13 187Z';
 const tails='M-24 274 C-7 300 -4 324 9 347 Q0 351 -13 347 C-18 340 -26 325 -29 310Z M123 277 L135 302 C132 321 126 337 119 348 Q108 355 96 351 C107 330 118 304 123 277Z';
 const hem='M-23 324 Q-10 346 5 345 M100 348 Q119 348 127 326';
 return `<g transform="translate(377 210) scale(5)"><path d="${neck}" fill="${shade}"/>`+
  coveringShape(tails,shade,.95)+coveringLines(hem,chunniTrim,1.65)+'</g>';
}

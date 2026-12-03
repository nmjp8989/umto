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

// The whole cloth is drawn on one surface. Its crown follows the head while
// the same paths ease into the shoulder and torso deformation down the length.
function wovenChunniSvg(profile){
 const cloth=state.headwearColour,shade=bodyShade(cloth,.19),deep=bodyShade(cloth,.30);
 const clothCut=profile
  ?'M17 48 C20 29 41 16 65 16 C92 16 111 32 116 58 C121 84 103 121 110 149 C116 174 123 180 124 206 C124 254 136 304 144 341 Q126 352 106 347 C95 314 85 270 80 232 C75 214 65 205 52 204 C42 235 42 273 46 308 Q34 318 20 312 C18 280 17 247 20 217 C21 180 39 153 53 128 C62 110 72 87 66 68 C60 49 38 35 17 48Z'
  :'M4 341 C0 294 -1 251 -11 229 C-20 210 -24 197 -23 187 C-21 168 -15 150 -11 132 C-5 109 -13 78 -6 56 C3 24 24 12 53 12 C83 11 104 26 112 48 C122 72 112 97 114 122 C114 151 126 173 126 195 C126 216 112 229 107 247 C101 267 101 287 102 310 Q91 319 76 314 C75 282 79 248 88 221 C71 227 43 224 23 213 C25 253 23 294 30 343 Q17 351 4 341Z M8 74 C11 49 30 37 50 37 C71 36 91 51 96 71 C101 93 93 115 92 132 C90 157 101 170 106 184 C87 199 49 198 20 181 C26 163 22 146 17 123 C13 105 6 87 8 74Z';
 const shadedFold=profile
  ?'M104 52 C112 86 99 119 103 143 C106 170 114 185 116 207 C118 256 130 310 140 342 Q132 346 126 346 C113 311 101 255 98 216 C97 181 86 166 87 137 C88 104 108 73 104 52Z'
  :'M104 48 C116 70 107 99 108 127 C109 156 122 178 122 201 C121 216 107 232 103 249 C98 271 96 295 97 313 Q93 315 89 316 C87 288 91 265 97 242 C100 223 113 218 111 200 C109 179 99 155 99 128 C99 94 109 67 104 48Z M-18 203 C-21 184 -9 162 -2 150 C-1 175 -15 187 -11 207 C-9 224 2 242 6 255 C12 281 10 315 17 345 Q12 345 7 341 C2 301 4 274 -4 247 C-10 229 -16 219 -18 203Z';
 const innerFold=profile
  ?'M79 48 C94 68 87 105 74 133 C64 154 46 178 40 204 C33 236 31 271 33 298 M97 138 C96 171 106 186 108 215 C111 258 114 291 126 326 M55 193 Q74 195 85 218'
  :'M0 137 C3 162 -13 186 -9 207 C-6 229 11 242 13 269 Q14 293 18 323 M16 193 C41 208 73 215 104 201 M19 200 Q55 223 96 212 M102 232 Q89 262 88 300';
 const trim=profile
  ?'M22 43 C42 32 61 43 69 61 C79 83 68 111 56 132 C44 154 29 181 26 214 C23 245 23 278 25 307 Q33 308 41 304 M108 342 Q125 346 139 340 C130 302 120 252 118 207 C116 178 105 160 103 142'
  :'M9 338 C4 300 8 262 -5 234 C-14 214 -19 202 -17 187 C-15 170 -9 151 -5 133 C0 109 -8 81 -1 56 C7 27 27 17 53 17 C81 16 101 31 107 51 C116 73 106 98 108 124 C109 153 121 176 121 196 C120 218 107 226 102 244 C96 266 95 287 97 308 Q91 312 81 311 M9 338 Q17 344 26 339 M20 181 C49 198 87 199 106 184';
 return `<g data-woven-chunni="" ${profile?'data-profile-chunni-drape=""':''} transform="translate(377 210) scale(5)">`+
  coveringShape(clothCut,cloth,1.04).replace('<path','<path data-chunni-fabric=""')+
  `<path d="${shadedFold}" fill="${shade}"/>`+
  coveringLines(innerFold,shade,1.15)+coveringLines(trim,deep,1.9)+coveringLines(trim,chunniTrim,.9)+'</g>';
}


// This fold sits behind the neck, inside the opening of the front drape.
function wovenChunniNeckSvg(){
 const d='M7 87 C16 100 31 115 51 118 C71 120 88 106 100 88 L112 191 Q58 210 13 187Z';
 return `<g transform="translate(377 210) scale(5)"><path d="${d}" fill="${bodyShade(state.headwearColour,.25)}"/></g>`;
}

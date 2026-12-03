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

function wovenShoulderChunniSvg(profile){
 const cloth=state.headwearColour,shade=bodyShade(cloth,.19),thread=chunniTrim;
 // The curved chest fold lies on the kameez. The broader end descends
 // from the shoulder behind the arm, with a shorter fold across the front.
 const panel=profile
  ?'M457 1052 C475 1027 508 1032 538 1051 C584 1080 628 1072 674 1033 C700 1010 737 997 768 1013 C791 1027 792 1052 791 1079 C799 1220 809 1363 847 1532 C873 1654 894 1777 905 1915 Q833 1951 739 1927 C748 1794 741 1667 724 1535 C707 1403 689 1291 687 1161 C633 1211 560 1237 503 1211 Q466 1191 453 1157 C439 1126 435 1080 457 1052Z'
  :'M350 1033 C371 991 411 978 458 987 C508 994 542 1028 596 1062 C653 1095 706 1108 759 1065 C799 1025 825 992 870 1002 Q900 1013 903 1049 C896 1118 861 1190 848 1280 C833 1410 835 1568 868 1710 Q829 1731 786 1714 C763 1564 767 1408 790 1240 C694 1291 570 1284 468 1212 C455 1350 456 1477 468 1588 Q483 1760 497 1913 Q419 1945 337 1915 C352 1749 354 1600 354 1483 C356 1351 363 1230 382 1128 Q341 1092 350 1033Z';
 const shadow=profile
  ?'M770 1021 C792 1038 785 1092 794 1176 C807 1313 836 1478 863 1606 Q893 1750 905 1915 Q877 1929 854 1932 C843 1795 807 1628 783 1508 C755 1359 737 1240 753 1139Z'
  :'M380 1012 C383 1093 426 1168 468 1212 C453 1366 456 1506 470 1614 L497 1913 Q474 1925 453 1928 C428 1739 416 1584 418 1447 Q419 1306 429 1219 C392 1180 360 1125 358 1077Z';
 const folds=profile
  ?'M489 1093 C511 1170 566 1203 648 1163 M501 1137 Q563 1212 656 1181 M744 1241 C745 1474 816 1654 818 1871'
  :'M411 1067 C493 1187 628 1228 748 1169 M448 1119 C544 1231 663 1257 769 1206 M380 1343 C362 1533 366 1709 356 1887 M808 1340 Q795 1533 826 1694';
 const near=profile
  ?'M482 1058 C472 1127 501 1181 547 1197 Q621 1212 692 1154'
  :'M409 1058 C396 1188 393 1356 395 1505 C398 1713 373 1812 359 1902 Q410 1924 479 1904';
 const far=profile
  ?'M760 1058 C752 1228 771 1394 808 1558 C839 1708 863 1822 879 1908 Q820 1934 757 1919'
  :'M869 1058 C842 1160 821 1196 781 1224 Q666 1271 501 1190';
 const mark=(path,name)=>sideClothLine(path,shade,10)+
  sideClothLine(path,thread,5.2).replace('<path',`<path data-chunni-edge="${name}"`);
 return `<g data-chunni-shoulders="" data-woven-chunni="" ${profile?'data-profile-chunni-drape=""':''}>`+
  coveringShape(panel,cloth,4.5*(characterStyle().outline.silhouetteStroke??1))+rigFill(shadow,shade)+
  sideClothLine(folds,shade,6,.76)+mark(near,'near')+mark(far,'far')+'</g>';
}

function wovenChunniHeadSvg(id,profile){
 const cloth=state.headwearColour,shadow=bodyShade(cloth,.20);
 if(id==='headwearBack'){
  const back=profile
   ?'M28 33 C49 13 82 16 101 38 C116 59 108 91 109 117 C108 140 103 156 93 170 Q82 172 73 162 C62 151 56 136 55 117 C50 88 59 52 28 33Z'
   :'M-3 54 C12 13 58 6 87 23 C112 37 115 76 109 109 Q105 142 111 172 C87 183 77 173 54 168 Q28 174 -11 181 C-6 158 -12 106 -7 77Z';
  return `<g data-chunni-back="" transform="translate(377 210) scale(5)">${coveringShape(back,shadow,1)}</g>`;
 }
 const panel=profile
  ?'M17 48 C16 34 34 18 53 14 C75 10 96 17 108 36 C117 60 107 96 106 117 C105 138 100 155 89 167 Q82 175 74 165 C66 154 66 139 66 131 C60 144 47 156 32 170 Q24 178 13 175 Q11 171 17 163 C29 149 42 139 53 123 C64 108 66 97 68 83 C71 64 65 52 54 45 Q31 32 17 48Z'
  :'M-7 164 C-10 145 -2 125 -7 100 C-13 64 -4 39 15 24 C36 6 72 9 94 25 C116 43 118 72 109 101 C101 127 111 145 108 169 Q108 178 99 178 Q87 168 86 151 C82 136 96 106 96 87 C97 61 83 45 62 40 C39 33 21 43 13 59 C4 77 12 100 16 119 Q23 143 12 166 Q5 179 -8 176Z';
 const edge=profile
  ?'M21 169.6 C41 154 56 136 65 117 Q75 93 71 72 C70 59 64 50 55 43 Q34 31 18 46 M67 141 Q68 159 76.6 169.6'
  :'M6.4 169.6 C19 148 15 131 10 110 Q1 89 5 74 C7 50 26 38 48 36 C73 33 92 48 97 67 C103 88 94 114 91 133 Q87 148 98.4 169.6';
 const pleat=profile?'M97 42 Q109 73 99 110 Q95 139 87 160 M76 119 Q75 142 81 154':'M1 53 Q19 24 52 23 Q81 21 101 45 M1 111 Q8 137 0 157 M105 111 Q98 140 103 155';
 return `<g data-chunni-head="" transform="translate(377 210) scale(5)">${coveringShape(panel,cloth,1.1)}${coveringLines(pleat,shadow,1.18)}${coveringLines(edge,shadow,2.6)}${coveringLines(edge,chunniTrim,1.05).replace('<path','<path data-chunni-edge="head"')}</g>`;
}

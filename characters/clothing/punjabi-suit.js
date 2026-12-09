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

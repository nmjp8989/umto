'use strict';
const fittedFullBeards=new Set(['sikhRiver','sikhFan','sikhLong','sikhTapered','tied','tiedThatha','khullaNatural','sikhCoiled','sikhRinglets','curly','wavy']);
let beardSerial=0;

const EXTRA_BEARD_STYLES=Object.freeze({
 sikhRiver:'Sikh long loose waves',
 sikhFan:'Sikh full fan',
 softBox:'Soft square beard',
 spade:'Sculpted spade',
 tiedThatha:'Tied beard + Thatha band',
 khullaNatural:'Natural khulla darha',
 ducktail:'French / ducktail beard',
 stubbleFade:'Stubble + sharp jawline fade'
});

// The upper edge leaves space for the lips. Each cut has an independent
// lower silhouette and grain, with a matching side elevation below.
function shapedBeard(edge,grain){
 const top='M439 630 C469 693 496 726 546 748 Q627 786 708 748 C758 726 785 693 825 630';
 return `<path data-beard-silhouette="" d="${top} ${edge}Z" fill="#4e362a" stroke="#161011" stroke-width="6" stroke-linejoin="round"/>
 <path d="${grain}" fill="none" stroke="#362821" opacity=".79" stroke-width="6" stroke-linecap="round"/>
 <path d="${grain}" transform="translate(4 -2)" fill="none" stroke="#fff" opacity=".085" stroke-width="2.5"/>`;
}
const EXTRA_BEARD_ART={
 sikhRiver:shapedBeard(
  'C838 741 800 795 816 866 C839 964 778 988 788 1050 Q773 1023 772 1010 C763 1121 698 1119 689 1182 Q680 1165 683 1146 Q667 1199 622 1221 Q638 1197 631 1173 Q603 1202 562 1193 Q578 1184 581 1167 C502 1135 545 1062 469 1018 Q491 1023 497 1033 C430 958 473 923 446 848 Q417 777 439 630',
  'M464 743 C460 845 551 866 517 959 M499 775 C488 889 620 896 563 1034 Q550 1091 595 1138 M571 797 C553 888 662 913 621 1043 Q602 1107 642 1151 M665 811 C636 912 743 966 680 1091 M730 785 C702 875 794 919 731 1007 M784 735 Q757 807 778 867'),
 sikhFan:shapedBeard(
  'C830 753 879 858 846 950 L843 925 Q820 993 774 1018 L784 999 Q699 1062 631 1051 Q555 1064 489 1007 L502 1028 Q439 1005 414 925 L413 954 C380 850 436 778 439 630',
  'M456 760 Q469 794 435 898 M503 774 Q488 911 529 970 M559 793 Q529 896 589 1015 M628 815 Q647 912 624 1027 M686 787 Q722 867 672 1012 M749 767 Q778 828 735 970 M790 751 Q792 841 817 896'),
 softBox:shapedBeard(
  'Q832 807 769 885 Q740 913 684 914 L565 914 Q507 914 480 876 Q422 809 439 630',
  'M477 772 Q487 821 513 841 M532 820 L554 872 M599 817 L609 889 M678 821 L663 889 M734 810 L711 871 M784 767 Q776 822 748 844'),
 spade:shapedBeard(
  'Q827 794 758 854 L668 969 Q628 1014 587 968 L494 851 Q425 786 439 630',
  'M474 765 L526 838 M529 802 Q546 865 599 920 M596 808 Q591 884 627 962 M678 811 Q673 886 645 938 M741 780 Q734 831 688 888'),
 khullaNatural:`  <path data-beard-silhouette="" d="M440 622 C454 654 468 688 493 715 C512 732 528 742 548 750 C571 756 598 765 627 765 C657 765 685 757 708 748 C731 738 747 725 764 709 C788 686 800 652 832 622 C838 669 829 717 836 771 C847 858 830 946 802 1018 Q795 1044 798 1068 Q780 1054 774 1078 Q758 1110 733 1119 Q721 1143 704 1141 Q687 1164 667 1152 Q647 1173 628 1156 Q607 1172 587 1151 Q565 1162 548 1138 Q522 1136 508 1110 Q482 1094 472 1064 Q455 1048 446 1017 C413 941 402 854 418 768 C426 714 440 668 440 622Z" fill="#4e362a" stroke="#231c1b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M422 770 C419 852 431 927 458 991 C483 1051 516 1106 565 1134 Q594 1150 615 1156 Q574 1154 548 1138 Q522 1136 508 1110 Q482 1094 472 1064 C432 987 407 880 422 770Z" fill="#362821" opacity=".68"/>
  <path d="M456 760 C434 831 452 932 498 999 Q515 1029 522 1063 M495 802 C487 891 536 961 545 1030 Q551 1076 575 1114 M556 809 C558 892 604 940 607 1022 Q606 1081 624 1131 M638 836 C649 906 631 974 657 1046 Q664 1078 658 1121 M703 796 C726 882 696 939 683 1002 M772 757 C796 836 783 914 742 982 Q719 1024 715 1084" fill="none" stroke="#362821" stroke-width="5.2" stroke-linecap="round" opacity=".66"/>
  <path d="M456 760 C434 831 452 932 498 999 Q515 1029 522 1063 M495 802 C487 891 536 961 545 1030 Q551 1076 575 1114 M556 809 C558 892 604 940 607 1022 Q606 1081 624 1131 M638 836 C649 906 631 974 657 1046 Q664 1078 658 1121 M703 796 C726 882 696 939 683 1002 M772 757 C796 836 783 914 742 982 Q719 1024 715 1084" transform="translate(3 -2)" fill="none" stroke="#fff5e8" stroke-width="2.4" stroke-linecap="round" opacity=".22"/>`,
 tiedThatha:`  <path data-beard-silhouette="" d="M440 629 C458 668 482 712 510 727 Q535 749 565 754 Q597 767 627 766 Q667 764 703 751 Q732 742 752 721 C778 695 796 659 832 629 C836 671 823 716 819 761 C824 826 801 878 762 919 Q716 964 664 980 Q658 984 654 993 Q650 1012 627 1019 Q605 1015 599 995 Q597 985 588 982 Q533 964 486 923 C443 882 418 823 425 767 C431 709 445 670 440 629Z" fill="#4e362a" stroke="#231c1b" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M425 768 C430 833 466 899 509 931 Q553 965 604 986 Q617 1006 629 1018 Q605 1015 599 995 Q597 985 588 982 Q533 964 486 923 C443 882 418 823 425 768Z" fill="#362821" opacity=".80"/>
  <path d="M470 773 C474 835 516 876 548 907 M526 800 C549 865 595 897 618 942 M701 785 C689 871 676 903 656 943 M780 771 C766 850 720 916 678 944" fill="none" stroke="#362821" stroke-width="5.5" stroke-linecap="round" opacity=".68"/>`,
 ducktail:`  <path data-beard-silhouette="" d="M443 651 Q458 696 490 719 Q513 736 533 766 Q568 784 627 788 Q686 784 721 766 Q741 736 764 719 Q796 696 833 651 C837 740 818 814 780 864 C740 916 680 946 627 965 C574 946 514 916 474 864 C436 814 439 740 443 651Z" fill="#4e362a" stroke="#161011" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M466 841 C516 896 572 930 627 955 C566 939 509 910 472 862Z" fill="#362821" opacity=".52"/>
  <path d="M564 812 Q575 882 612 936 M690 812 Q679 882 642 936 M627 838 V948" fill="none" stroke="#362821" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>`,
 stubbleFade:`  <path data-beard-silhouette="" d="M446 654 Q464 710 501 732 Q528 749 544 779 Q582 794 627 794 Q672 794 710 779 Q726 749 753 732 Q790 710 826 654 C828 730 812 798 776 842 C735 889 679 912 627 914 C575 912 519 889 478 842 C442 798 444 730 446 654Z" fill="#4e362a" fill-opacity=".22" stroke="none"/>
  <path d="M449 746 Q468 824 522 864 Q576 901 627 903 Q678 901 732 864 Q786 824 805 746 C794 820 747 879 685 901 Q627 921 569 901 C507 879 460 820 449 746Z" fill="#4e362a" fill-opacity=".78" stroke="#161011" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`
};

if(globalThis.UmtoArtwork?.beard){
 Object.assign(globalThis.UmtoArtwork.beard,EXTRA_BEARD_ART);
}

function activeBeardInk(baseInk){
 const visual=normalizeVisualStyle(state.visualStyle);
 if(visual==='storybook'||visual==='farside'||visual==='sundayComics'||visual==='cinematic'||visual==='clearLine'){
  return characterStyle().ink||baseInk;
 }
 return baseInk;
}

function thathaBandColour(){
 const col=state.thathaColour;
 return /^#[0-9a-f]{6}$/i.test(col||'')?col:'#20242c';
}

function thathaFrontBandSvg(ink,strokeW){
 const band=thathaBandColour();
 const shade=bodyShade(band,.26);
 const sheen=mouthMix(band,'#ffffff',.22);
 // Cloth band wrapping neatly under the chin and rising over cheeks toward temples.
 const cloth='M425 654 C446 720 479 791 524 839 C564 881 598 902 627 904 C656 902 690 881 730 839 C775 791 808 720 829 654 L836 694 C814 776 774 848 723 894 C682 930 651 945 627 945 C603 945 572 930 531 894 C480 848 440 776 418 694Z';
 const folds='M441 720 C486 802 552 886 627 918 C702 886 768 802 813 720 M481 804 Q556 894 627 928 Q698 894 773 804';
 const highlight='M524 866 Q576 904 627 909 Q678 904 730 866';
 const underChin='M534 892 Q627 945 720 892 L710 912 Q627 952 544 912Z';
 return `<g data-thatha-band="">`+
  `<path d="${cloth}" fill="${band}" stroke="${ink}" stroke-width="${(strokeW*1.02).toFixed(2)}" stroke-linejoin="round"/>`+
  `<path d="${underChin}" fill="${shade}" opacity=".62"/>`+
  `<path d="${folds}" fill="none" stroke="${shade}" stroke-width="${(strokeW*.58).toFixed(2)}" stroke-linecap="round" opacity=".72"/>`+
  `<path d="${highlight}" fill="none" stroke="${sheen}" stroke-width="${(strokeW*.42).toFixed(2)}" stroke-linecap="round" opacity=".32"/>`+
  `</g>`;
}

function thathaProfileBandSvg(ink,strokeW,travel=0){
 const band=thathaBandColour();
 const shade=bodyShade(band,.26);
 const sheen=mouthMix(band,'#ffffff',.22);
 const drop=travel*.45;
 const cloth=`M555 622 C568 690 595 752 639 798 C678 838 717 854 756 854 L748 892 C700 894 654 872 608 824 C564 778 544 714 542 652Z`;
 const fold=`M556 680 C578 756 636 838 740 870`;
 const edge=`M644 824 Q692 862 742 862`;
 return `<g data-thatha-band="profile" transform="translate(0 ${drop.toFixed(2)})">`+
  `<path d="${cloth}" fill="${band}" stroke="${ink}" stroke-width="${(strokeW*.95).toFixed(2)}" stroke-linejoin="round"/>`+
  `<path d="${fold}" fill="none" stroke="${shade}" stroke-width="${(strokeW*.55).toFixed(2)}" stroke-linecap="round" opacity=".75"/>`+
  `<path d="${edge}" fill="none" stroke="${sheen}" stroke-width="${(strokeW*.4).toFixed(2)}" stroke-linecap="round" opacity=".32"/>`+
  `</g>`;
}

function beardCheekFadeSvg(key,colour,profile=false){
 if(['none','light','heavy','soul','sideburns','mutton','goatee','longGoatee','circle','anchor','chinstrap','chinCurtain'].includes(key))return '';
 const dense=key==='stubbleFade';
 const dots=[];
 if(profile){
  const pts=[[571,636],[579,656],[591,678],[608,696],[629,711],[652,721],[676,727],[698,732]];
  for(const [i,[x,y]] of pts.entries()){
   dots.push(`M${x} ${y-7} l2 5 M${x+6} ${y-2} l2 5`);
   if(dense||i%2===0)dots.push(`M${x-4} ${y+3} l2 5 M${x+10} ${y-8} l2 4`);
  }
  return `<path data-beard-cheek-fade="profile" d="${dots.join(' ')}" fill="none" stroke="${colour}" stroke-width="${dense?3.2:2.6}" stroke-linecap="round" opacity="${dense?.62:.44}"/>`;
 }
 const leftPts=[[448,652],[462,676],[479,698],[500,717],[522,732],[546,743],[572,750]];
 for(const [i,[x,y]] of leftPts.entries()){
  const rx=1254-x;
  dots.push(`M${x} ${y-8} l2 6 M${x+7} ${y-3} l2 6 M${rx} ${y-8} l-2 6 M${rx-7} ${y-3} l-2 6`);
  if(dense||i%2===0)dots.push(`M${x-5} ${y+2} l2 5 M${rx+5} ${y+2} l-2 5`);
 }
 if(dense){
  for(let x=466;x<=788;x+=18){
   const y=740+Math.round((1-Math.pow((x-627)/165,2))*56);
   dots.push(`M${x} ${y} l0 6 M${x+8} ${y-14} l1 5`);
  }
 }
 return `<path data-beard-cheek-fade="front" d="${dots.join(' ')}" fill="none" stroke="${colour}" stroke-width="${dense?3.4:2.8}" stroke-linecap="round" opacity="${dense?.68:.44}"/>`;
}

function beardWispyLocksSvg(key,colour,ink,profile=false){
 if(!['sikhLong','khullaNatural','flowing','wavy','curly','sikhTapered','sikhRinglets','sikhCoiled'].includes(key))return '';
 const shade=bodyShade(colour,.22);
 if(profile){
  if(key==='sikhLong'||key==='khullaNatural'){
   return `<path data-beard-wisps="profile" d="M686 1126 Q698 1161 705 1170 M718 1122 Q730 1152 738 1160 M654 1118 Q662 1151 667 1162 M761 1084 Q779 1110 788 1120" fill="none" stroke="${shade}" stroke-width="3.6" stroke-linecap="round" opacity=".74"/>`;
  }
  return '';
 }
 if(['sikhLong','khullaNatural','flowing','wavy'].includes(key)){
  return `<path data-beard-wisps="front" d="M518 1118 Q509 1144 503 1156 M552 1134 Q547 1164 544 1176 M592 1145 Q590 1175 591 1188 M631 1148 Q633 1179 635 1190 M669 1140 Q674 1170 679 1181 M711 1126 Q720 1154 727 1165" fill="none" stroke="${shade}" stroke-width="4.0" stroke-linecap="round" opacity=".76"/>`+
   `<path d="M518 1118 Q509 1144 503 1156 M631 1148 Q633 1179 635 1190 M711 1126 Q720 1154 727 1165" fill="none" stroke="${ink}" stroke-width="2.1" stroke-linecap="round" opacity=".48"/>`;
 }
 return '';
}

function beardGreyStreaksSvg(key,mainPathD,colour,profile=false){
 if(!state.greyFacialHair||key==='none')return '';
 const silver=/^#[0-9a-f]{6}$/i.test(state.greyFacialHairColour||'')?state.greyFacialHairColour:'#d4d6dc';
 const silverSoft=mouthMix(silver,colour,.24);
 if(key==='light'||key==='heavy'||key==='stubbleFade'){
  const lines=profile
   ?'M569 642 l2 6 M575 668 l2 6 M594 704 l3 5 M745 785 l2 7 M761 798 l2 6 M753 822 l2 7'
   :'M454 662 l2 6 M464 688 l2 6 M800 662 l-2 6 M790 688 l-2 6 M614 824 l0 7 M627 836 l0 8 M640 824 l0 7';
  return `<path data-beard-grey="${key}" d="${lines}" fill="none" stroke="${silver}" stroke-width="4.2" stroke-linecap="round" opacity=".78"/>`;
 }
 const clipId='beard-grey-clip-'+(++beardSerial);
 const isLong=['sikhLong','khullaNatural','flowing','extraLong','wavy','curly','sikhTapered','sikhRinglets','sikhCoiled','longGoatee','fork'].includes(key);
 let streaks='';
 if(profile){
  streaks=`M563 632 C558 688 575 748 614 804 M584 654 C578 724 606 792 649 846 M735 768 C749 814 756 854 745 894`;
  if(isLong)streaks+=` M580 792 C586 882 628 960 662 1044 M696 862 C724 934 736 1004 718 1072 M754 892 Q768 958 750 1018`;
 }else{
  streaks=`M448 656 C440 732 454 802 486 860 M468 692 C464 758 486 822 522 874 M806 656 C814 732 800 802 768 860 M786 692 C790 758 768 822 732 874 M596 786 Q586 842 598 892 M658 786 Q668 842 656 892`;
  if(isLong)streaks+=` M488 796 C484 896 524 992 562 1078 M766 796 C770 896 730 992 692 1078 M627 816 C621 912 634 1018 628 1108`;
 }
 const clipTag=mainPathD?`<defs><clipPath id="${clipId}"><path d="${mainPathD}"/></clipPath></defs><g data-beard-grey="${key}" clip-path="url(#${clipId})">`:`<g data-beard-grey="${key}">`;
 return `${clipTag}<path d="${streaks}" fill="none" stroke="${silverSoft}" stroke-width="${profile?7.5:8.5}" stroke-linecap="round" opacity=".46"/><path d="${streaks}" fill="none" stroke="${silver}" stroke-width="${profile?4.2:4.6}" stroke-linecap="round" opacity=".70"/></g>`;
}

function styleBeardOverlaySvg(key,mainPathD,colour,profile=false){
 if(!mainPathD||key==='none'||key==='light'||key==='heavy')return '';
 const style=characterStyle(),cfg=style.beard||{},visual=normalizeVisualStyle(state.visualStyle),ink=activeBeardInk(style.ink||'#161011');
 const clipId='beard-style-clip-'+(++beardSerial);
 const sheenCol=cfg.sheen||'#fff7ee',sheenOp=cfg.sheenOpacity??.20;
 const deep=mouthMix(colour,visual==='storybook'?'#4f2026':ink,.34);
 let inner='';
 if(cfg.hatch==='gouache'){
  if(profile){
   inner+=`<path d="M530 742 Q615 845 776 838 L786 1180 H520Z" fill="${deep}" opacity=".24"/>`;
   inner+=`<path d="M582 722 Q646 772 720 790" fill="none" stroke="${sheenCol}" stroke-width="11" stroke-linecap="round" opacity="${(sheenOp*.9).toFixed(2)}"/>`;
  }else{
   inner+=`<path d="M412 752 C434 868 512 930 627 944 C535 975 436 922 405 812Z" fill="${deep}" opacity=".24"/>`;
   inner+=`<path d="M405 900 H850 V1200 H405Z" fill="${deep}" opacity=".16"/>`;
   inner+=`<path d="M500 784 Q562 824 627 830 Q692 824 754 784" fill="none" stroke="${sheenCol}" stroke-width="12" stroke-linecap="round" opacity="${(sheenOp*.85).toFixed(2)}"/>`;
  }
 }else if(cfg.hatch==='pen'){
  const ticks=[];
  if(profile){
   for(let y=774;y<=894;y+=16)ticks.push(`M560 ${y} l24 10`);
   for(let x=612;x<=738;x+=18)ticks.push(`M${x} 842 l-6 18`);
  }else{
   for(let y=772;y<=908;y+=18)ticks.push(`M444 ${y} l24 11 M810 ${y} l-24 11`);
   for(let x=548;x<=706;x+=18)ticks.push(`M${x} 842 l-4 18`);
  }
  inner+=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width="2.7" stroke-linecap="round" opacity=".46"/>`;
  inner+=`<path d="${profile?'M586 734 Q650 778 722 794':'M506 786 Q568 824 627 829'}" fill="none" stroke="${sheenCol}" stroke-width="6" stroke-linecap="round" opacity="${sheenOp}"/>`;
 }else if(cfg.hatch==='comic'){
  if(profile){
   inner+=`<path d="M530 740 Q596 864 776 860 V1190 H520Z" fill="${deep}" opacity=".26"/>`;
  }else{
   inner+=`<path d="M400 760 C435 882 520 946 627 952 L627 1190 H395Z" fill="${deep}" opacity=".24"/>`;
   inner+=`<path d="M686 792 Q745 814 788 766" fill="none" stroke="${sheenCol}" stroke-width="9" stroke-linecap="round" opacity="${sheenOp}"/>`;
  }
 }else if(cfg.shadeOpacity){
  const glow=profile?'M588 730 Q656 776 724 792':'M508 784 Q568 824 627 830 Q686 824 746 784';
  inner+=`<path d="${glow}" fill="none" stroke="${sheenCol}" stroke-width="${profile?7:9}" stroke-linecap="round" opacity="${sheenOp}"/>`;
 }
 if(!inner)return '';
 return `<defs><clipPath id="${clipId}"><path d="${mainPathD}"/></clipPath></defs><g data-beard-style="${visual}" clip-path="url(#${clipId})">${inner}</g>`;
}

// Keep the ears, moustache and mouth in face space. Only the free
// length below the jaw is fitted to the available chest on short builds.
// Sample the authored jaw once per preset. Custom adjustments are applied
// separately so dragging a slider never adds another outline to the cache.
const beardAnchors=new Map();
function beardAnchor(preset,profile){
 const key=preset+':'+profile;
 if(beardAnchors.has(key))return beardAnchors.get(key);
 const head=headPresetSpec(preset);
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d',profile?'M783 786 '+head.profileJaw:head.front);
 const length=path.getTotalLength(),rows=profile?[820]:[650,730,810];
 const anchor=rows.map(y=>{
  let lo=0,hi=length;
  // On the front path the first half traces the crown and right cheek.
  if(!profile){lo=length*.45;hi=length*.8}
  for(let i=0;i<13;i++){
   const mid=(lo+hi)/2;
   if(path.getPointAtLength(mid).y<y)lo=mid;else hi=mid;
  }
  return path.getPointAtLength(hi).x;
 });
 beardAnchors.set(key,anchor);
 return anchor;
}
function fitBeardLength(art,profile=false){
 if(!art||state.beard==='none')return art;
 let length=1;
 if(state.framing==='full'&&fittedFullBeards.has(state.beard)){
  const b=bodyShapeProfile(),style=styleHeadScale(state.visualStyle);
  const height=b.head*style.h*headPresetSpec(state.head).h*(state.headSize||100)/100;
  length=UmtoMotion.clamp((b.height-(b.headDrop||0)/320)/height,.49,1);
 }
 const warp=faceWarp(state.head,profile);
 const opening=mouthOpeningFor(liveMouthCue.key,liveMouthCue.from,liveMouthCue.t);
 if(!opening&&!warp&&length>=.999&&state.head==='balanced')return art;
 const reference=beardAnchor('balanced',profile);
 const delta=beardAnchor(state.head,profile).map((v,i)=>v-reference[i]);
 const ramp=t=>Math.max(0,Math.min(1,t));
 const fit=(x,y)=>{
  const contact=ramp((980-y)/145);
  const offset=profile?delta[0]*ramp((y-780)/40)*ramp((x-660)/110)
   :(delta[0]+(delta[1]-delta[0])*ramp((y-650)/80)+(delta[2]-delta[1])*ramp((y-730)/80))*Math.max(-1,Math.min(1,(x-627)/150));
  const point=warp?warp(x,y):{x,y};
  const fittedX=x+(point.x-x+offset)*contact;
  const speech=speechPoint(fittedX,y,opening,profile);
  return {x:speech.x,y:speech.y+(point.y-y)-Math.max(0,y-848)*(1-length)};
 };
 return art.replace(/ d="([^"]+)"/g,(tag,d)=>/[aA]/.test(d)?tag:' d="'+mapRigPath(d,fit)+'"');
}
function beardSvg(key,c=state.beardColour){
 if(!key||key==='none')return '';
 const raw=globalThis.UmtoArtwork.beard[key]||'';
 if(!raw)return '';
 const ink=activeBeardInk('#161011'),cfg=characterStyle().beard||{};
 const scale=cfg.strokeScale??1;
 let art=raw.replaceAll('#4e362a',c).replaceAll('#362821',bodyShade(c,.26))
  .replace(/#(?:161011|231c1b|28201d|211b19)/gi,ink)
  .replace(/stroke-width="([\d.]+)"/g,(_,w)=>`stroke-width="${Number((Number(w)*scale).toFixed(2))}"`);
 const primaryMatch=art.match(/<path\b[^>]*\bd="([^"]+)"/);
 const mainD=primaryMatch?primaryMatch[1]:'';
 const styleOverlay=styleBeardOverlaySvg(key,mainD,c,false);
 const greyStreaks=beardGreyStreaksSvg(key,mainD,c,false);
 const cheekFade=beardCheekFadeSvg(key,c,false);
 const wisps=beardWispyLocksSvg(key,c,ink,false);
 const thatha=key==='tiedThatha'?thathaFrontBandSvg(ink,(6.2*scale)):'' ;
 return art+styleOverlay+greyStreaks+cheekFade+wisps+thatha;
}

// Draw in anatomical right-facing coordinates; the camera mirrors this layer.
function profileBeardSvg(key,c=state.beardColour,viseme=state.mouth,from=viseme,t=1){
 if(!key||key==='none')return '';
 const o=mouthOpeningFor(viseme,from,t);
 if(key==='light'||key==='heavy'||Object.hasOwn(profileJawStyles,key))return fittedProfileJaw(key,c,o);

 const top='M560 642 Q612 682 664 706 Q706 726 744 748 Q742 764 752 778 Q768 776 780 782 Q786 796 775 812 L762 840';
 let d='';
 if(key==='sideburns')d='M540 620 Q566 630 578 648 L582 700 Q566 710 552 700 L540 660Z';
 else if(key==='mutton')d='M540 620 Q576 634 596 656 L624 784 Q600 796 576 780 L548 680Z';
 else if(key==='soul')d='M752 792 Q768 788 778 796 L776 812 Q764 818 754 810Z';
 else if(key==='goatee')d='M744 780 Q770 776 782 788 L780 840 Q770 872 752 872 Q740 840 742 800Z';
 else if(key==='longGoatee')d='M744 780 Q770 776 782 788 L782 880 Q772 952 754 952 Q740 880 742 800Z';
 else if(key==='anchor')d='M744 780 Q770 776 782 788 L780 840 Q772 880 760 884 L756 906 L748 880 Q740 840 742 800Z';
 else if(key==='circle')d='M744 780 Q770 776 782 788 L780 840 Q768 874 750 872 Q738 840 742 800Z M744 748 Q730 764 736 782 L744 780Z';
 else{
  // Each contour starts under the lip and returns to the sideburn. Keep the
  // mouth notch shared so every length follows the same animated jaw.
  d=top+(profileBeardContours[key]||profileBeardContours.square);
 }

 const marks=profileBeardFolds[key];
 const cfg=characterStyle().beard||{},ink=activeBeardInk('#161011'),scale=cfg.strokeScale??1;
 const detail=marks?`<path d="${marks}" fill="none" stroke="${cfg.sheen||'#fff'}" stroke-opacity="${cfg.sheenOpacity??.14}" stroke-width="3" stroke-linecap="round"/>`:'';
 const styleOverlay=styleBeardOverlaySvg(key,d,c,true);
 const greyStreaks=beardGreyStreaksSvg(key,d,c,true);
 const cheekFade=beardCheekFadeSvg(key,c,true);

 return `<g><path d="${d}" fill="${c}" stroke="${ink}" stroke-width="${(5*scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>${styleOverlay}${greyStreaks}${detail}${cheekFade}</g>`;
}

const profileBeardContours={
 square:'L751 900 Q749 912 736 914 L627 914 Q609 914 599 891 L562 755Z',
 pointed:'Q756 872 736 930 L716 962 Q700 930 664 918 Q620 906 608 872 L560 780Z',
 ducktail:'Q762 854 734 904 Q706 944 670 955 Q644 920 606 892 Q572 864 553 812 Q546 765 560 704Z',
 wide:'Q778 892 748 920 Q695 946 629 923 Q565 902 548 835 Q540 771 560 688Z',
 bushyReference:'Q780 857 771 884 L780 898 L761 911 Q759 936 739 931 Q717 955 690 944 Q662 958 645 937 L625 941 Q587 922 575 888 Q546 860 550 829 Q538 776 560 686Z',
 connectedReference:'Q778 875 746 895 Q709 919 662 904 Q618 892 597 851 Q568 806 559 729Z',
};
const profileBeardFolds={
 bushyReference:'M568 827 Q575 854 588 864 M625 901 Q637 920 654 920',
 ducktail:'M605 836 Q635 888 672 932 M695 854 Q686 902 674 934'
};

// Paths use the profile face coordinates: the near ear ends at (560,700),
// the closed mouth is at (745,746), and the front of the chin at (775,810).
// Keep the temple fixed. Only the under-lip hairs travel the full jaw distance.
const fullProfileCheek='M549 609 Q565 606 578 625 C587 651 600 671 623 686 Q653 705 687 713 Q709 722 728 744';
const fullProfileEarJoin='Q541 725 541 699 C547 681 548 662 546 645 Q542 626 549 609Z';
const profileJawStyles={
 sikhRiver:{
  edge:'C775 913 824 973 791 1052 Q803 1013 781 1004 C793 1118 743 1120 724 1196 L721 1168 Q698 1210 660 1214 Q681 1182 674 1160 Q653 1183 629 1185 C658 1119 570 1115 575 1024 Q559 1033 566 1057 C517 974 575 925 542 841 Q524 802 550 733',
  grain:'M561 774 C539 860 632 868 593 993 M600 802 C583 882 677 923 632 1036 Q615 1078 669 1112 M680 815 C648 924 747 963 695 1093 M733 810 Q789 986 748 1045'
 },
 sikhFan:{
  edge:'C786 906 820 973 765 1020 L772 997 Q730 1055 657 1047 Q579 1048 536 961 L543 996 Q479 916 550 733',
  grain:'M558 784 Q524 849 551 923 M610 788 Q570 941 634 996 M685 816 Q713 892 684 1010 M736 824 Q772 934 739 980'
 },
 softBox:{
  cheek:fullProfileCheek,edge:'Q781 891 750 902 L687 904 Q568 855 544 775 L541 739 '+fullProfileEarJoin,
  grain:'M574 727 L591 775 M630 789 L658 844 M713 826 L721 879'
 },
 spade:{
  cheek:fullProfileCheek,edge:'L771 944 Q765 987 731 962 L570 837 Q528 794 548 729 '+fullProfileEarJoin,
  grain:'M591 745 Q596 812 685 885 M661 789 L737 930 M736 815 L753 907'
 },
 short:{
  cheek:'M561 612 Q572 610 580 632 C581 658 587 685 609 704 C633 726 662 734 690 737 Q708 740 721 745',
  edge:'Q777 848 744 862 Q711 878 673 867 Q630 860 595 833 Q563 807 551 779 C542 752 550 724 555 704 Q566 686 563 666 Q556 643 561 612Z',
  grain:'M576 716 q5 12 12 17 M598 754 q8 12 15 15 M634 821 q10 9 20 11 M700 846 q10 2 19 -1'
 },
 stubbleFade:{
  cheek:'M563 618 Q576 620 583 644 C584 668 594 694 615 712 C642 734 669 740 698 742 Q712 745 724 749',
  edge:'Q776 847 744 862 Q711 877 672 867 Q631 860 596 833 Q565 807 553 779 C544 753 552 725 557 704 Q567 687 564 667 Q557 645 563 618Z',
  grain:'M579 730 q8 12 17 17 M604 770 q10 14 21 16 M646 830 q12 10 25 11',
  fade:true
 },
 boxed:{
  cheek:'M563 609 L582 618 L584 657 Q587 678 602 693 L657 726 Q674 733 698 734 L720 742',
  edge:'L771 850 L745 868 L711 880 L662 869 L607 843 L573 817 Q551 797 547 764 L555 705 Q565 681 562 663Z',
  grain:'M579 706 l8 13 M597 735 l10 11 M624 828 l19 9 M679 857 l16 3 M732 858 l12 -6'
 },
 round:{
  cheek:'M562 607 Q576 605 582 622 C584 654 587 674 607 693 C630 715 657 722 686 727 Q704 731 721 741',
  edge:'C788 860 775 898 742 918 Q711 939 669 925 C608 908 558 855 547 805 Q536 764 549 725 Q562 695 561 674 Q554 638 562 607Z',
  grain:'M567 765 q2 27 18 46 M588 813 q8 29 36 52 M649 894 q20 17 39 18 M748 880 q13 -16 14 -37'
 },
 rolled:{
  cheek:'M562 605 Q579 604 586 630 C586 658 597 679 619 697 Q647 721 689 725 Q710 727 722 741',
  edge:'Q785 849 772 870 Q759 893 731 901 C685 918 629 900 594 876 Q558 851 549 815 Q537 778 548 737 Q561 705 563 681 Q558 653 562 605Z',
  grain:'M557 782 C561 832 611 876 670 883 Q723 891 753 866 M578 837 Q620 901 691 895'
 },
 flowing:{
  cheek:'M560 600 Q579 597 586 620 C590 649 597 667 617 684 Q649 711 682 712 Q705 716 724 739',
  edge:'C786 858 804 904 803 948 Q802 986 817 1014 Q807 1010 801 1004 Q803 1035 785 1069 Q782 1053 776 1050 Q769 1084 742 1105 Q745 1094 740 1088 Q721 1100 699 1103 Q697 1089 683 1084 Q639 1066 614 1031 Q580 985 569 934 C554 892 539 856 539 811 Q535 763 550 729 Q563 694 560 670Z',
  grain:'M558 794 C554 860 600 895 606 944 M582 823 C586 908 638 939 648 1006 Q655 1043 681 1069 M625 861 C635 925 702 967 699 1027 M693 913 C718 949 740 1004 737 1043 M771 876 Q793 937 778 983'
 },
 extraLong:{
  cheek:'M560 600 Q579 595 588 620 C590 652 605 671 625 687 Q650 707 690 710 Q708 714 724 737',
  edge:'C795 863 810 916 812 979 C816 1039 808 1064 820 1090 Q813 1088 807 1081 Q811 1122 786 1177 Q784 1164 779 1160 Q770 1195 744 1210 Q745 1197 740 1193 Q722 1202 709 1204 Q705 1182 688 1174 C634 1141 600 1075 588 1016 C575 958 548 897 539 841 Q533 793 547 746 Q559 709 561 679Z',
  grain:'M556 796 C548 885 603 955 608 1019 M587 820 C586 919 660 983 650 1070 Q657 1110 682 1136 M630 873 C658 951 689 984 694 1049 Q697 1115 728 1167 M681 885 C717 958 766 1044 746 1136 M773 906 Q800 992 779 1063'
 },
 fork:{
  cheek:'M561 604 Q578 600 585 623 C588 653 601 678 623 693 Q650 713 689 717 Q711 718 724 742',
  edge:'Q788 874 798 941 Q809 1007 783 1085 Q770 1078 760 1064 Q742 1039 723 1000 Q720 1048 701 1086 Q671 1072 649 1048 Q605 1007 583 941 Q556 885 544 837 Q536 787 550 737 Q563 698 562 670Z',
  grain:'M556 790 Q553 859 603 930 M593 848 C594 924 670 973 684 1045 M674 866 Q695 916 715 947 M756 888 Q794 967 776 1039'
 },
 sikhLong:{
  edge:'C784 866 796 911 797 967 C797 1025 782 1096 743 1127 Q725 1142 708 1141 Q689 1156 673 1148 C633 1129 608 1096 584 1042 C553 977 540 914 534 870 C529 814 535 769 551 729',
  grain:'M557 760 C542 840 571 923 597 974 Q604 1005 615 1024 M580 790 C576 870 628 941 633 1014 Q640 1083 677 1119 M629 798 C637 893 686 939 682 1020 Q685 1070 701 1099 M728 829 C761 890 749 932 746 998 M758 895 Q776 987 747 1056'
 },
 khullaNatural:{
  edge:'C786 868 800 916 799 974 Q800 1020 788 1055 Q775 1084 756 1114 Q741 1138 721 1137 Q704 1158 686 1149 Q668 1166 649 1146 Q622 1132 595 1084 C561 1015 544 934 535 876 C528 818 534 771 551 729',
  grain:'M556 762 C540 845 572 930 600 982 Q608 1015 620 1044 M581 792 C577 876 629 948 636 1023 Q645 1090 682 1128 M630 801 C639 896 688 945 685 1026 M729 832 C763 894 751 938 748 1006 M759 898 Q776 984 749 1058'
 },
 sikhTapered:{
  edge:'C786 861 785 907 763 948 C740 992 715 1035 690 1067 C660 1053 632 1039 608 1014 C569 975 544 929 535 877 C526 826 535 773 548 738',
  grain:'M553 767 C543 824 563 894 590 932 M582 805 C593 884 636 923 647 974 Q659 1019 686 1039 M624 807 C632 884 684 915 687 976 M730 836 Q753 888 730 938 M719 948 Q720 980 700 1011'
 },
 tied:{
  edge:'Q781 860 758 903 Q734 945 711 964 Q697 975 697 989 Q695 1011 674 1019 Q650 1013 641 993 Q636 975 625 966 C582 938 551 901 540 858 C528 809 537 765 550 733',
  grain:'M554 769 C545 831 585 905 621 933 M585 791 C590 870 650 902 659 949 M632 806 C640 860 686 900 682 944 M752 846 C747 885 724 923 701 943 M644 973 Q672 990 697 975 M650 987 Q672 1001 694 988'
 },
 tiedThatha:{
  edge:'Q781 860 758 903 Q734 945 711 964 Q697 975 697 989 Q695 1011 674 1019 Q650 1013 641 993 Q636 975 625 966 C582 938 551 901 540 858 C528 809 537 765 550 733',
  grain:'M554 769 C545 831 585 905 621 933 M585 791 C590 870 650 902 659 949 M752 846 C747 885 724 923 701 943'
 },
 sikhCoiled:{
  edge:'Q786 841 774 861 Q784 884 766 898 Q766 921 743 930 Q739 953 716 954 Q707 980 682 976 Q661 1009 637 992 Q613 1006 598 981 Q572 980 569 955 Q547 946 548 926 Q525 908 533 880 Q516 855 527 833 Q517 802 534 776 Q527 751 541 737',
  grain:'M559 770 Q537 800 558 815 Q572 821 577 807 M585 803 Q565 837 591 851 Q607 857 616 842 M627 821 Q610 851 638 865 Q653 873 662 852 M691 817 Q676 848 699 858 Q718 865 724 847 M738 836 Q730 861 749 870 M566 868 Q556 902 581 911 Q596 914 598 899 M610 884 Q593 920 622 929 Q637 933 646 913 M655 899 Q637 934 667 942 Q685 948 690 929 M706 894 Q695 920 717 932'
 },
 sikhRinglets:{
  edge:'C788 865 798 904 786 938 Q804 970 791 1001 Q803 1038 788 1066 Q787 1104 761 1122 Q754 1150 728 1148 Q708 1185 682 1168 Q654 1187 636 1159 Q606 1154 597 1123 Q571 1107 572 1078 Q546 1055 551 1024 Q532 994 541 966 Q519 938 531 902 Q515 873 528 844 Q514 815 526 790 Q520 760 541 737',
  grain:'M550 766 C529 833 579 867 563 928 Q555 968 578 999 Q595 1021 581 1050 M577 798 C569 851 627 894 611 945 Q597 993 620 1025 Q639 1050 633 1087 Q633 1128 658 1117 Q672 1109 661 1097 M623 814 C616 866 670 897 657 956 Q644 1007 673 1043 Q695 1073 682 1110 M680 821 C681 870 728 900 714 956 Q699 999 728 1031 Q748 1065 729 1095 M749 853 C770 899 751 935 761 970 Q775 1003 762 1046'
 },
 curly:{
  edge:'Q790 851 776 876 Q787 903 766 927 Q772 953 749 968 Q747 996 721 1003 Q706 1034 679 1030 Q655 1062 632 1045 Q604 1054 585 1028 Q559 1017 556 986 Q534 970 541 941 Q521 918 531 888 Q515 861 529 830 Q518 794 540 737',
  grain:'M556 766 C535 809 569 842 590 829 Q603 821 592 808 M588 806 C573 851 603 881 624 866 Q638 858 623 844 M633 815 C621 861 656 891 676 873 Q687 864 674 851 M698 817 C682 859 721 891 744 869 M550 869 C540 909 575 935 596 916 Q609 903 595 890 M604 898 C592 941 626 970 648 955 Q660 945 647 934 M659 906 C648 951 677 980 700 961 Q708 952 699 940 M727 904 Q714 952 747 959'
 },
 wavy:{
  edge:'C787 862 801 897 787 937 C777 965 806 998 789 1034 C777 1058 788 1086 760 1100 Q742 1111 724 1112 Q705 1141 677 1130 Q649 1156 619 1129 C584 1122 570 1095 563 1063 C548 1040 549 1008 537 980 Q521 950 529 914 Q508 875 525 847 Q516 808 530 774 L540 737',
  grain:'M553 770 C540 833 574 859 562 918 Q554 970 582 1005 M578 794 C565 855 621 895 609 948 Q600 1008 640 1068 M622 824 C625 877 668 911 653 971 Q646 1020 680 1094 M677 831 C698 877 736 918 718 969 Q705 1019 731 1056 M749 854 C764 903 752 941 762 984'
 },
 chinCurtain:{
  cheek:'M563 638 Q576 639 578 659 C575 712 591 755 625 783 Q671 817 711 813 Q723 811 736 803',
  edge:'Q778 855 748 882 Q711 907 672 890 C621 870 580 841 559 809 Q542 777 551 746 Q564 695 563 638Z',
  bare:true,grain:'M558 749 q3 38 34 65 M595 834 q27 24 43 29 M681 881 q20 8 38 1'
 },
 chinstrap:{
  cheek:'M561 649 Q571 652 571 675 C565 724 582 771 624 805 Q671 841 713 837 Q743 834 758 815',
  edge:'Q777 843 747 857 Q713 873 683 867 C630 859 588 828 564 794 Q548 769 551 744 Q559 704 561 649Z',
  bare:true
 }
};

// Interpolate between the cheek line and the silhouette so short hairs never
// spill onto the ear or neck. Density and grain both change towards the chin.
const profileStubbleBand=[
 [568,637,565,682],[573,661,555,714],[581,686,551,750],[595,705,556,771],
 [614,720,568,790],[635,733,582,805],[657,742,604,822],[681,748,627,836],
 [705,750,654,847],[723,754,679,854],[736,769,703,855],[747,774,729,851],
 [763,775,749,837],[774,779,767,824]
];
function profileStubbleSvg(heavy,colour,travel){
 const hairs=[],soft=[];
 const rows=heavy?8:5;
 const silver=state.greyFacialHair?(/^#[0-9a-f]{6}$/i.test(state.greyFacialHairColour||'')?state.greyFacialHairColour:'#d4d6dc'):'';
 const greyHairs=[];
 for(let i=0;i<profileStubbleBand.length-1;i++){
  const a=profileStubbleBand[i],b=profileStubbleBand[i+1];
  for(let j=0;j<rows;j++){
   const noise=((i+11)*37+(j+7)*61+i*j*23)%113/113;
   const u=.1+.8*noise,v=(j+.24+.53*(((i+3)*17+j*31+i*j*7)%67/67))/rows;
   const topX=a[0]+u*(b[0]-a[0]),topY=a[1]+u*(b[1]-a[1]);
   const lowX=a[2]+u*(b[2]-a[2]),lowY=a[3]+u*(b[3]-a[3]);
   const x=topX+(lowX-topX)*v;
   const y=topY+(lowY-topY)*v+travel*Math.max(0,(topX-731)/47)*(1-v);
   const dx=1.1+(i<6?1.8:-1.9)*v+noise*1.3,dy=2+v*3.4+noise*(heavy?2.3:1.2);
   const stroke=`M${x.toFixed(1)} ${y.toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}`;
   if(silver&&(i+j)%4===0)greyHairs.push(stroke);
   else (v<.27||noise<.23?soft:hairs).push(stroke);
  }
 }
 const field=`M568 631 C575 667 591 706 625 724 Q667 746 711 748 Q731 749 738 ${765+travel*.38} Q750 ${782+travel} 775 ${775+travel} Q779 805 774 826 Q761 851 725 857 Q670 866 619 836 C575 812 553 790 548 760 Q548 722 559 701Z`;
 return `<g clip-path="url(#anitoonsProfileFace)" fill="none"><path d="${field}" fill="${colour}" opacity="${heavy?.23:.07}"/><g stroke="${colour}" stroke-linecap="round"><path d="${soft.join(' ')}" opacity="${heavy?.43:.30}" stroke-width="${heavy?3.8:2.7}"/><path d="${hairs.join(' ')}" opacity="${heavy?.71:.50}" stroke-width="${heavy?4.1:2.9}"/></g>${greyHairs.length?`<path d="${greyHairs.join(' ')}" stroke="${silver}" stroke-linecap="round" opacity=".72" stroke-width="${heavy?3.8:2.7}"/>`:''}</g>`;
}
function fittedProfileJaw(key,colour,opening){
 const travel=Math.max(-15,Math.min(49,(state.position||0)*.8+opening*13));
 if(key==='light'||key==='heavy')return profileStubbleSvg(key==='heavy',colour,travel);
 const pStyle=profileJawStyles[key];
 const cfg=characterStyle().beard||{},scale=cfg.strokeScale??1,ink=activeBeardInk('#231c1b');
 const notch=pStyle.bare
  ? `Q755 ${806+travel*.27} 772 ${803+travel*.29} Q777 ${818+travel*.15} 773 ${828+travel*.13}`
  : `Q733 ${750+travel*.45} 739 ${766+travel*.8} Q744 ${779+travel} 755 ${780+travel} Q769 ${783+travel} 780 ${772+travel} Q774 ${799+travel*.75} 780 ${819+travel*.38}`;
 if(fittedFullBeards.has(key)){
  const silhouette=`${fullProfileCheek} ${notch} ${pStyle.edge} ${fullProfileEarJoin}`;
  const texture=bodyShade(colour,.26);
  const styleOverlay=styleBeardOverlaySvg(key,silhouette,colour,true);
  const greyStreaks=beardGreyStreaksSvg(key,silhouette,colour,true);
  const cheekFade=beardCheekFadeSvg(key,colour,true);
  const wisps=beardWispyLocksSvg(key,colour,ink,true);
  const thatha=key==='tiedThatha'?thathaProfileBandSvg(ink,5.5*scale,travel):'';
  return `<path data-beard-silhouette="" d="${silhouette}" fill="${colour}" stroke="${ink}" stroke-width="${(5.5*scale).toFixed(2)}" stroke-linejoin="round"/>`+
   styleOverlay+greyStreaks+
   `<path d="${pStyle.grain}" fill="none" stroke="${texture}" stroke-opacity=".76" stroke-width="6" stroke-linecap="round"/>`+
   `<path d="${pStyle.grain}" transform="translate(3 -2)" fill="none" stroke="${cfg.sheen||'#fff5e8'}" stroke-opacity="${cfg.sheenOpacity??.23}" stroke-width="2.6" stroke-linecap="round"/>`+
   cheekFade+wisps+thatha;
 }
 const d=`${pStyle.cheek} ${notch} ${pStyle.edge}`;
 const styleOverlay=styleBeardOverlaySvg(key,d,colour,true);
 const greyStreaks=beardGreyStreaksSvg(key,d,colour,true);
 const cheekFade=pStyle.fade?beardCheekFadeSvg('stubbleFade',colour,true):'';
 const grain=pStyle.grain?`<path d="${pStyle.grain}" fill="none" stroke="${cfg.sheen||'#fff9ec'}" stroke-opacity="${cfg.sheenOpacity??.20}" stroke-width="3" stroke-linecap="round"/>`:'';
 if(pStyle.fade){
  return `<path d="${d}" fill="${colour}" fill-opacity=".28" stroke="none"/>`+
   `<path d="M555 712 Q572 798 634 838 Q694 868 746 854 Q766 842 773 822 Q745 876 668 866 Q602 848 564 794Z" fill="${colour}" fill-opacity=".78" stroke="${ink}" stroke-width="${(3.4*scale).toFixed(2)}" stroke-linejoin="round"/>`+
   greyStreaks+grain+cheekFade;
 }
 return `<path d="${d}" fill="${colour}" stroke="${ink}" stroke-width="${(4*scale).toFixed(2)}" stroke-linejoin="round"/>${styleOverlay}${greyStreaks}${grain}`;
}

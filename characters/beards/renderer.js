'use strict';
const fittedFullBeards=new Set(['sikhLong','sikhTapered','tied','sikhCoiled','sikhRinglets','curly','wavy']);
function beardSvg(key,c=state.beardColour){
 return (globalThis.UmtoArtwork.beard[key]||'').replaceAll('#4e362a',c).replaceAll('#362821',bodyShade(c,.26));
}
// Draw in anatomical right-facing coordinates; the camera mirrors this layer.
function profileBeardSvg(key,c=state.beardColour,viseme=state.mouth,from=viseme,t=1){
 if(key==='none')return '';
 const o=mouthOpeningFor(viseme,from,t);
 if(key==='light'||key==='heavy'||Object.hasOwn(profileJawStyles,key))return fittedProfileJaw(key,c,o);
 const fixed=key==='sideburns'||key==='mutton';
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
 const stretch=fixed?0:o*.07;
 const marks=profileBeardFolds[key];
 const detail=marks?`<path d="${marks}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>`:'';

 return `<g transform="translate(0 ${650+o*4}) scale(1 ${1+stretch}) translate(0 -650)"><path d="${d}" fill="${c}" stroke="${state.visualStyle==='storybook'||state.visualStyle==='farside'?characterStyle().ink:'#161011'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${detail}</g>`;
}

const profileBeardContours={
 square:'L751 900 Q749 912 736 914 L627 914 Q609 914 599 891 L562 755Z',
 pointed:'Q756 872 736 930 L716 962 Q700 930 664 918 Q620 906 608 872 L560 780Z',
 wide:'Q778 892 748 920 Q695 946 629 923 Q565 902 548 835 Q540 771 560 688Z',
 bushyReference:'Q780 857 771 884 L780 898 L761 911 Q759 936 739 931 Q717 955 690 944 Q662 958 645 937 L625 941 Q587 922 575 888 Q546 860 550 829 Q538 776 560 686Z',
 connectedReference:'Q778 875 746 895 Q709 919 662 904 Q618 892 597 851 Q568 806 559 729Z',
};
const profileBeardFolds={
 bushyReference:'M568 827 Q575 854 588 864 M625 901 Q637 920 654 920'
};

// Paths use the profile face coordinates: the near ear ends at (560,700),
// the closed mouth is at (745,746), and the front of the chin at (775,810).
// Keep the temple fixed. Only the under-lip hairs travel the full jaw distance.
const fullProfileCheek='M549 609 Q565 606 578 625 C587 651 600 671 623 686 Q653 705 687 713 Q709 722 728 744';
const fullProfileEarJoin='Q541 725 541 699 C547 681 548 662 546 645 Q542 626 549 609Z';
const profileJawStyles={
 short:{
  cheek:'M561 612 Q572 610 580 632 C581 658 587 685 609 704 C633 726 662 734 690 737 Q708 740 721 745',
  edge:'Q777 848 744 862 Q711 878 673 867 Q630 860 595 833 Q563 807 551 779 C542 752 550 724 555 704 Q566 686 563 666 Q556 643 561 612Z',
  grain:'M576 716 q5 12 12 17 M598 754 q8 12 15 15 M634 821 q10 9 20 11 M700 846 q10 2 19 -1'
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
 sikhTapered:{
  edge:'C786 861 785 907 763 948 C740 992 715 1035 690 1067 C660 1053 632 1039 608 1014 C569 975 544 929 535 877 C526 826 535 773 548 738',
  grain:'M553 767 C543 824 563 894 590 932 M582 805 C593 884 636 923 647 974 Q659 1019 686 1039 M624 807 C632 884 684 915 687 976 M730 836 Q753 888 730 938 M719 948 Q720 980 700 1011'
 },
 tied:{
  edge:'Q781 860 758 903 Q734 945 711 964 Q697 975 697 989 Q695 1011 674 1019 Q650 1013 641 993 Q636 975 625 966 C582 938 551 901 540 858 C528 809 537 765 550 733',
  grain:'M554 769 C545 831 585 905 621 933 M585 791 C590 870 650 902 659 949 M632 806 C640 860 686 900 682 944 M752 846 C747 885 724 923 701 943 M644 973 Q672 990 697 975 M650 987 Q672 1001 694 988'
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
   (v<.27||noise<.23?soft:hairs).push(stroke);
  }
 }
 const field=`M568 631 C575 667 591 706 625 724 Q667 746 711 748 Q731 749 738 ${765+travel*.38} Q750 ${782+travel} 775 ${775+travel} Q779 805 774 826 Q761 851 725 857 Q670 866 619 836 C575 812 553 790 548 760 Q548 722 559 701Z`;
 return `<g clip-path="url(#anitoonsProfileFace)" fill="none"><path d="${field}" fill="${colour}" opacity="${heavy?.23:.07}"/><g stroke="${colour}" stroke-linecap="round"><path d="${soft.join(' ')}" opacity="${heavy?.43:.30}" stroke-width="${heavy?3.8:2.7}"/><path d="${hairs.join(' ')}" opacity="${heavy?.71:.50}" stroke-width="${heavy?4.1:2.9}"/></g></g>`;
}
function fittedProfileJaw(key,colour,opening){
 const travel=Math.max(-15,Math.min(49,(state.position||0)*.8+opening*45));
 if(key==='light'||key==='heavy')return profileStubbleSvg(key==='heavy',colour,travel);
 const style=profileJawStyles[key];
 const notch=style.bare
  ? `Q755 ${806+travel*.27} 772 ${803+travel*.29} Q777 ${818+travel*.15} 773 ${828+travel*.13}`
  : `Q733 ${750+travel*.45} 739 ${766+travel*.8} Q744 ${779+travel} 755 ${780+travel} Q769 ${783+travel} 780 ${772+travel} Q774 ${799+travel*.75} 780 ${819+travel*.38}`;
 if(fittedFullBeards.has(key)){
  const silhouette=`${fullProfileCheek} ${notch} ${style.edge} ${fullProfileEarJoin}`;
  const texture=bodyShade(colour,.26);
  return `<path data-beard-silhouette="" d="${silhouette}" fill="${colour}" stroke="${state.visualStyle==='storybook'||state.visualStyle==='farside'?characterStyle().ink:'#231c1b'}" stroke-width="5.5" stroke-linejoin="round"/><path d="${style.grain}" fill="none" stroke="${texture}" stroke-opacity=".76" stroke-width="6" stroke-linecap="round"/><path d="${style.grain}" transform="translate(3 -2)" fill="none" stroke="#fff5e8" stroke-opacity=".23" stroke-width="2.6" stroke-linecap="round"/>`;
 }
 const grain=style.grain?`<path d="${style.grain}" fill="none" stroke="#fff9ec" stroke-opacity=".20" stroke-width="3" stroke-linecap="round"/>`:'';
 return `<path d="${style.cheek} ${notch} ${style.edge}" fill="${colour}" stroke="${state.visualStyle==='storybook'||state.visualStyle==='farside'?characterStyle().ink:'#28201d'}" stroke-width="4" stroke-linejoin="round"/>${grain}`;
}

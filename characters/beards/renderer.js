'use strict';
function beardSvg(key,c=state.beardColour){return (globalThis.UmtoArtwork.beard[key]||'').replaceAll('#4e362a',c);}
// Right-facing profile beard: top edge follows the cheek/jaw from the sideburn
// to a mouth notch (no straight cheek line, no horns), then hangs below the
// chin per style family. Speech stretch mirrors jawBeardSvg.
function profileBeardSvg(key,c=state.beardColour,viseme=state.mouth,from=viseme,t=1){
 if(key==='none')return '';
 const o=mouthOpeningFor(viseme,from,t);
 if(key==='light'||key==='heavy'||Object.hasOwn(profileJawStyles,key))return fittedProfileJaw(key,c,o);
 const fixed=key==='sideburns'||key==='mutton';
 const top='M560 642 Q612 682 664 706 Q706 726 744 748 Q742 764 752 778 Q768 776 780 782 Q786 796 775 812 L762 840';
 let d='';
 if(key==='sideburns')d='M540 620 Q566 630 578 648 L582 700 Q566 710 552 700 L540 660Z';
 else if(key==='mutton')d='M540 620 Q576 634 596 656 L624 784 Q600 796 576 780 L548 680Z';
 else if(key==='chinstrap')d=top+'Q700 838 664 820 C610 788 578 724 566 668Z';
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

 return `<g transform="translate(0 ${650+o*4}) scale(1 ${1+stretch}) translate(0 -650)"><path d="${d}" fill="${c}" stroke="#161011" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${detail}</g>`;
}

const profileBeardContours={
 square:'L751 900 Q749 912 736 914 L627 914 Q609 914 599 891 L562 755Z',
 pointed:'Q756 872 736 930 L716 962 Q700 930 664 918 Q620 906 608 872 L560 780Z',
 flowing:'C759 892 748 970 719 997 Q698 1018 679 1009 Q634 991 610 935 C576 874 550 778 560 690Z',
 wide:'Q778 892 748 920 Q695 946 629 923 Q565 902 548 835 Q540 771 560 688Z',
 extraLong:'C768 918 761 1036 725 1097 Q701 1134 675 1110 C624 1052 586 960 570 877 Q551 792 560 690Z',
 wavy:'C773 872 748 909 755 934 Q751 955 731 966 Q716 996 687 977 Q663 986 648 960 Q618 958 612 923 C583 900 597 874 578 849 Q551 788 560 694Z',
 curly:'Q778 862 765 876 Q778 895 758 901 Q759 925 736 925 Q730 948 705 938 Q681 955 662 938 Q637 946 627 924 Q603 923 604 904 Q578 899 581 875 Q557 858 566 838 Q546 807 556 780 Q548 743 560 691Z',
 tied:'Q762 876 708 919 Q701 929 700 940 Q718 955 709 978 Q692 1005 677 1013 Q672 992 662 979 Q658 959 680 938 L675 926 Q609 910 585 849 Q557 778 560 695Z',
 rolled:'Q768 860 750 875 Q711 896 656 886 Q610 884 593 856 Q566 822 556 769Z',
 fork:'Q756 880 747 929 L738 984 Q715 972 696 942 Q682 964 654 978 Q635 948 617 906 Q578 845 560 723Z',
 bushyReference:'Q780 857 771 884 L780 898 L761 911 Q759 936 739 931 Q717 955 690 944 Q662 958 645 937 L625 941 Q587 922 575 888 Q546 860 550 829 Q538 776 560 686Z',
 connectedReference:'Q778 875 746 895 Q709 919 662 904 Q618 892 597 851 Q568 806 559 729Z',
 sikhLong:'C775 935 756 1031 734 1089 Q718 1126 697 1144 Q658 1121 629 1072 C583 996 568 897 561 822 Q553 745 560 680Z',
 sikhTapered:'Q768 914 743 1001 Q727 1057 698 1092 Q672 1061 652 1024 C609 955 583 874 569 811 Q554 740 560 681Z'
};
const profileBeardFolds={
 flowing:'M585 824 Q607 942 682 996 M726 889 Q728 948 711 976',
 wavy:'M595 809 Q597 860 621 880 Q633 898 633 915 M686 897 Q712 928 699 952',
 curly:'M586 833 Q584 852 597 862 M629 886 Q632 903 646 905 M712 914 Q729 921 735 905',
 tied:'M675 926 Q689 934 705 925 M679 934 Q689 940 700 936',
 rolled:'M591 833 Q651 884 730 863',
 extraLong:'M582 842 Q609 1000 671 1081 M726 941 Q738 1027 715 1075',
 sikhLong:'M580 842 Q591 993 679 1110 M630 908 Q650 1023 685 1078 M735 925 Q739 1008 722 1057',
 sikhTapered:'M582 824 Q608 951 673 1038 M736 913 Q734 978 711 1031',
 bushyReference:'M568 827 Q575 854 588 864 M625 901 Q637 920 654 920'
};

// Each beard grows from an anchored sideburn. Its cheek line ends beside
// the lip and the lower contour follows the angle of the jaw.
const profileJawStyles={
 short:{
  cheek:'M564 638 Q579 643 579 665 C574 709 594 733 628 745 Q678 765 718 759',
  edge:'C767 835 756 855 729 867 C689 883 636 865 594 840 Q562 818 550 770 Q548 746 554 719 Q562 691 564 638Z'
 },
 boxed:{
  cheek:'M564 635 L583 646 L580 687 Q578 712 603 724 L670 751 Q694 759 718 756',
  edge:'L770 840 Q765 852 754 859 L725 878 Q714 885 697 882 L629 859 L583 828 Q558 805 551 772 L556 719 Q564 685 564 635Z'
 },
 round:{
  cheek:'M563 634 Q579 638 580 658 C577 697 589 724 627 735 C660 746 687 756 718 753',
  edge:'C778 855 751 893 711 901 C658 909 593 874 563 827 Q539 791 550 749 Q562 703 563 634Z'
 },
 chinCurtain:{
  cheek:'M562 641 Q574 644 574 664 C570 715 577 763 615 794 C648 821 703 831 733 808',
  edge:'C771 851 744 877 711 881 C660 885 598 855 566 814 Q543 784 552 744 Q563 698 562 641Z'
 }
};

// Each station gives the upper and lower limits of stubble on the jaw.
const profileStubbleBand=[
 [566,658,557,696],[568,686,551,729],[575,708,550,755],
 [591,729,560,783],[614,746,579,808],[638,757,604,825],
 [663,765,630,838],[686,770,655,847],[707,773,682,852],
 [726,772,707,853],[740,778,730,849],[752,782,748,841],
 [768,783,764,829]
];
function profileStubbleSvg(heavy,colour,lipShift){
 const rows=heavy?6:4,marks=[],upper=heavy?0:.13;
 for(let i=0;i<profileStubbleBand.length-1;i++){
  const a=profileStubbleBand[i],b=profileStubbleBand[i+1];
  for(let j=0;j<rows;j++){
   const grain=(i*7+j*13)%11/10;
   const u=.18+.58*((i*3+j*5)%7)/6;
   const v=upper+(1-upper)*(j+.28+grain*.38)/rows;
   const topX=a[0]+(b[0]-a[0])*u,topY=a[1]+(b[1]-a[1])*u;
   const lowX=a[2]+(b[2]-a[2])*u,lowY=a[3]+(b[3]-a[3])*u;
   const x=topX+(lowX-topX)*v;
   const followLip=Math.max(0,(topX-723)/47);
   const y=topY+(lowY-topY)*v+lipShift*followLip*(1-v);
   marks.push(`M${x.toFixed(1)} ${y.toFixed(1)}l${(1+grain).toFixed(1)} ${(heavy?3+grain*2:1.3+grain).toFixed(1)}`);
  }
 }
 const field=`M564 645 Q576 651 574 673 C571 719 600 744 650 760 Q697 777 726 769 Q742 ${778+lipShift*.7} 769 ${780+lipShift} L775 810 Q774 846 735 855 Q677 866 617 837 Q559 810 545 768 Q550 724 559 697Z`;
 return `<g clip-path="url(#anitoonsProfileFace)"><path d="${field}" fill="${colour}" opacity="${heavy?.18:.035}"/><path d="${marks.join(' ')}" fill="none" stroke="${colour}" stroke-opacity="${heavy?.67:.44}" stroke-width="${heavy?3.7:2.8}" stroke-linecap="round"/></g>`;
}
function fittedProfileJaw(key,colour,opening){
 const lipShift=Math.max(-14,Math.min(42,(state.position||0)*.64+opening*40));
 if(key==='light'||key==='heavy')return profileStubbleSvg(key==='heavy',colour,lipShift);
 const style=profileJawStyles[key];
 const notchY=(key==='chinCurtain'?802:777)+lipShift;
 const notch=key==='chinCurtain'
  ? `Q745 ${notchY-5} 753 ${notchY-4} Q764 ${notchY-1} 773 ${notchY-8}`
  : `Q732 ${notchY-24} 737 ${notchY-9} Q746 ${notchY+5} 758 ${notchY+3} Q767 ${notchY+3} 775 ${notchY-1}`;
 const tip=`Q780 ${Math.max(815,notchY+6)} 773 ${Math.max(825,notchY+10)}`;
 return `<path d="${style.cheek} ${notch} ${tip} ${style.edge}" fill="${colour}" stroke="#241d1c" stroke-width="3.2" stroke-linejoin="round"/>`;
}

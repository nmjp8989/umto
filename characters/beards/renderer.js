'use strict';
function beardSvg(key,c=state.beardColour){return (globalThis.UmtoArtwork.beard[key]||'').replaceAll('#4e362a',c);}
// Right-facing profile beard: top edge follows the cheek/jaw from the sideburn
// to a mouth notch (no straight cheek line, no horns), then hangs below the
// chin per style family. Speech stretch mirrors jawBeardSvg.
function profileBeardSvg(key,c=state.beardColour,viseme=state.mouth,from=viseme,t=1){
 if(key==='none')return '';
 const o=mouthOpeningFor(viseme,from,t),fixed=['light','heavy','sideburns','mutton'].includes(key);
 const top='M560 642 Q612 682 664 706 Q706 726 744 748 Q742 764 752 778 Q768 776 780 782 Q786 796 775 812 L762 840';
 const jawBack='Q738 848 700 830 C622 792 574 724 560 642Z';
 let d='',op=1;
 if(key==='light'||key==='heavy'){d=top+jawBack;op=key==='light'?.35:.55;}
 else if(key==='sideburns')d='M540 620 Q566 630 578 648 L582 700 Q566 710 552 700 L540 660Z';
 else if(key==='mutton')d='M540 620 Q576 634 596 656 L624 784 Q600 796 576 780 L548 680Z';
 else if(key==='chinstrap')d=top+'Q700 838 664 820 C610 788 578 724 566 668Z';
 else if(key==='chinCurtain')d=top+'Q716 852 664 838 C606 806 574 736 562 676Z';
 else if(key==='soul')d='M752 792 Q768 788 778 796 L776 812 Q764 818 754 810Z';
 else if(key==='goatee')d='M744 780 Q770 776 782 788 L780 840 Q770 872 752 872 Q740 840 742 800Z';
 else if(key==='longGoatee')d='M744 780 Q770 776 782 788 L782 880 Q772 952 754 952 Q740 880 742 800Z';
 else if(key==='anchor')d='M744 780 Q770 776 782 788 L780 840 Q772 880 760 884 L756 906 L748 880 Q740 840 742 800Z';
 else if(key==='circle')d='M744 780 Q770 776 782 788 L780 840 Q768 874 750 872 Q738 840 742 800Z M744 748 Q730 764 736 782 L744 780Z';
 else{
  // Each contour starts under the lip and returns to the sideburn. Keep the
  // mouth notch shared so every length follows the same animated jaw.
  d=top+(profileBeardContours[key]||profileBeardContours.short);
 }
 const stretch=fixed?0:o*.07;
 const marks=profileBeardFolds[key];
 const detail=marks?`<path d="${marks}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>`:'';

 return `<g transform="translate(0 ${650+o*4}) scale(1 ${1+stretch}) translate(0 -650)"><path d="${d}" fill="${c}" opacity="${op}" stroke="#161011" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${detail}</g>`;
}

const profileBeardContours={
 short:'Q748 865 720 875 Q654 886 611 841 Q571 793 560 704Z',
 boxed:'L755 870 Q752 880 742 884 L659 895 L599 849 L567 745Z',
 round:'C759 895 731 924 684 922 C607 918 564 835 558 739Z',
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

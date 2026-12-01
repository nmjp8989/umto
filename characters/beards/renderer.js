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
  const long=['flowing','wavy','curly','fork','tied','rolled','extraLong','sikhLong','sikhTapered'].includes(key);
  const bottom=key==='extraLong'||key==='sikhLong'?1120:key==='sikhTapered'?1060:long?960:key==='square'?912:key==='pointed'?962:906;
  const left=long?596:608;
  d=top+`Q756 872 740 ${bottom-24} Q724 ${bottom} ${long?664:676} ${bottom} Q${left+24} ${bottom} ${left} ${bottom-30} L560 780 Q548 700 560 642Z`;
  if(key==='pointed')d=top+`Q756 872 736 930 L716 ${bottom} Q700 930 664 918 Q620 906 608 872 L560 780 Q548 700 560 642Z`;
  if(key==='fork')d=top+`Q756 872 740 940 L724 980 L700 944 L676 980 L652 940 Q620 918 608 872 L560 780 Q548 700 560 642Z`;
  if(key==='wavy'||key==='curly')d=top+`Q756 872 742 920 Q730 960 706 952 Q688 968 668 952 Q644 966 628 944 Q610 920 608 872 L560 780 Q548 700 560 642Z`;
  if(key==='tied'||key==='rolled')d=top+`Q756 872 738 916 Q720 950 676 950 Q632 948 616 906 L560 780 Q548 700 560 642Z M664 918 Q676 926 690 918`;
 }
 const stretch=fixed?0:o*.07;
 return `<g transform="translate(0 ${650+o*4}) scale(1 ${1+stretch}) translate(0 -650)"><path d="${d}" fill="${c}" opacity="${op}" stroke="#161011" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

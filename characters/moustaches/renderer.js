'use strict';
function moustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 const art=(globalThis.UmtoArtwork.moustache[key]||'').replaceAll('#4e362a',c);
 // The moustache rides the upper lip: it follows mouth placement and lifts as the jaw drops.
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3;
 return art.replace(/^<g transform="translate\(0 0\)">/,'<g transform="translate(0 '+y+')">');
}
// Right-facing profile moustache riding the upper-lip bump (y700-736); the
// tail flows back over the cheek instead of curling past the face edge.
function profileMoustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 if(key==='none')return '';
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3;
 const slim=['short','pencil','petite','brush','parted'].includes(key);
 const droop=['walrus','fu','horseshoe'].includes(key);
 const curl=['handlebar','punjabi','imperial','english','dali','sikhCurled'].includes(key);
 const up=['english','dali'].includes(key);
 let d=slim?'M758 712 Q778 704 797 710 L799 720 Q778 727 760 722Z':'M748 706 Q776 696 798 704 L800 722 Q776 735 750 726 Q744 736 746 748 L756 744 Q754 730 756 722Z';
 if(droop)d+='M784 714 Q798 718 800 726 L798 756 Q790 763 784 756 L782 722Z';
 if(curl)d+=up?'M760 716 C735 708 718 700 706 698 Q698 696 700 704 C714 706 738 716 758 724Z':'M760 716 C735 706 718 700 706 706 Q700 712 708 716 C722 712 740 718 758 724Z';
 return `<g transform="translate(0 ${y})"><path d="${d}" fill="${c}" stroke="#161011" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

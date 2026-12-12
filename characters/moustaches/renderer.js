'use strict';
const extraMoustaches={
 sikhWing:{label:'Sikh rising wings',
  half:'M627 716 C596 687 557 729 516 707 Q489 690 506 666 C472 683 483 727 525 738 Q561 748 602 731 Q622 731 627 722Z',
  side:'M791 709 Q769 698 730 716 Q670 737 659 684 C644 730 686 757 734 735 Q769 724 792 727Z'},
 sikhDrape:{label:'Sikh long parted',
  half:'M627 710 Q598 697 559 712 C506 730 532 797 476 820 Q534 822 553 767 Q563 733 605 733 Q620 732 627 717Z',
  side:'M792 708 Q726 694 711 751 Q706 786 671 809 Q719 811 734 763 Q743 727 791 728Z'},
 arc:{label:'Fine curved',
  half:'M627 720 Q606 708 573 719 Q543 729 529 751 Q568 729 603 731 Q620 731 627 725Z',
  side:'M792 717 Q752 705 720 744 Q751 727 790 726Z'},
 sweep:{label:'Split chevron',
  half:'M622 710 Q594 703 564 715 L520 755 L583 737 L618 732Z',
  side:'M786 709 L754 709 L704 748 L750 734 L787 729Z'}
};
for(const [key,{half}] of Object.entries(extraMoustaches)){
 const mirrored=half.replace(/(\d+) (\d+)/g,(_,x,y)=>`${1254-x} ${y}`);
 globalThis.UmtoArtwork.moustache[key]=`<path d="${half} ${mirrored}" fill="#4e362a" stroke="#161011" stroke-width="4" stroke-linejoin="round"/>`;
}
const fittedMoustaches=new Set([...Object.keys(extraMoustaches),'sikhFull','sikhCurled','sikhTightCurl','sikhSwept','thick','handlebar','punjabi']);
let moustacheSerial=0;

function moustacheRise(key){return fittedMoustaches.has(key)?-3:0;}

function activeMoustacheInk(baseInk='#161011'){
 const visual=typeof normalizeVisualStyle==='function'?normalizeVisualStyle(state.visualStyle):'premium';
 if(['storybook','farside','sundayComics','cinematic','clearLine'].includes(visual)){
  return characterStyle().ink||baseInk;
 }
 return baseInk;
}

function moustachePathsFromArt(art){
 return [...art.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(m=>m[1]).filter(Boolean);
}

function moustacheGreyStreaksSvg(key,paths,colour,profile=false){
 if(!state.greyFacialHair||!key||key==='none'||!paths.length)return '';
 const silver=/^#[0-9a-f]{6}$/i.test(state.greyFacialHairColour||'')?state.greyFacialHairColour:'#d4d6dc';
 const silverSoft=mouthMix(silver,colour,.22);
 const clipId='mst-grey-clip-'+(++moustacheSerial);
 let lines='';
 if(profile){
  lines='M784 711 Q758 712 732 727 M774 720 Q748 721 716 736 M702 725 Q686 720 680 704';
 }else{
  lines='M594 714 Q562 708 534 728 M660 714 Q692 708 720 728 M558 730 Q522 738 494 718 M696 730 Q732 738 760 718 M540 726 Q526 762 522 818 M714 726 Q728 762 732 818';
 }
 return `<defs><clipPath id="${clipId}">${paths.map(d=>`<path d="${d}"/>`).join('')}</clipPath></defs>`+
  `<g data-moustache-grey="${key}" clip-path="url(#${clipId})">`+
  `<path d="${lines}" fill="none" stroke="${silverSoft}" stroke-width="${profile?5.4:6.2}" stroke-linecap="round" opacity=".56"/>`+
  `<path d="${lines}" fill="none" stroke="${silver}" stroke-width="${profile?3.1:3.6}" stroke-linecap="round" opacity=".84"/>`+
  `</g>`;
}

function styleMoustacheOverlaySvg(key,paths,colour,profile=false){
 if(!key||key==='none'||!paths.length)return '';
 const style=characterStyle(),cfg=style.beard||{},visual=normalizeVisualStyle(state.visualStyle),ink=activeMoustacheInk(style.ink||'#161011');
 const clipId='mst-style-clip-'+(++moustacheSerial);
 const sheenCol=cfg.sheen||'#fff7ee',sheenOp=cfg.sheenOpacity??.20;
 const deep=mouthMix(colour,visual==='storybook'?'#4f2026':ink,.34);
 let inner='';
 if(cfg.hatch==='gouache'){
  if(profile){
   inner+=`<path d="M660 726 Q734 730 806 716 V765 H660Z" fill="${deep}" opacity=".22"/>`;
   inner+=`<path d="M784 712 Q758 709 732 724" fill="none" stroke="${sheenCol}" stroke-width="4.5" stroke-linecap="round" opacity="${sheenOp}"/>`;
  }else{
   inner+=`<path d="M460 728 Q560 738 627 724 Q694 738 794 728 V820 H460Z" fill="${deep}" opacity=".20"/>`;
   inner+=`<path d="M562 715 Q595 706 622 716 M632 716 Q659 706 692 715" fill="none" stroke="${sheenCol}" stroke-width="5" stroke-linecap="round" opacity="${sheenOp}"/>`;
  }
 }else if(cfg.hatch==='pen'){
  const ticks=profile
   ?'M742 715 l-6 14 M756 712 l-6 14 M770 711 l-5 14 M784 712 l-4 14 M724 723 l-8 12'
   :'M552 716 l-6 16 M568 712 l-5 16 M584 710 l-4 16 M600 711 l-3 15 M654 711 l3 15 M670 710 l4 16 M686 712 l5 16 M702 716 l6 16';
  inner+=`<path d="${ticks}" fill="none" stroke="${ink}" stroke-width="2.1" stroke-linecap="round" opacity=".46"/>`;
  inner+=`<path d="${profile?'M784 713 Q758 711 736 724':'M566 717 Q596 708 620 716 M634 716 Q658 708 688 717'}" fill="none" stroke="${sheenCol}" stroke-width="2.8" stroke-linecap="round" opacity="${sheenOp}"/>`;
 }else if(cfg.hatch==='comic'){
  if(profile){
   inner+=`<path d="M660 725 Q740 732 806 718 V765 H660Z" fill="${deep}" opacity=".24"/>`;
   inner+=`<path d="M783 712 Q758 709 736 721" fill="none" stroke="${sheenCol}" stroke-width="3.6" stroke-linecap="round" opacity="${sheenOp}"/>`;
  }else{
   inner+=`<path d="M460 728 Q544 740 627 726 L627 810 H460Z" fill="${deep}" opacity=".24"/>`;
   inner+=`<path d="M642 716 Q674 705 708 720" fill="none" stroke="${sheenCol}" stroke-width="4.2" stroke-linecap="round" opacity="${sheenOp}"/>`;
  }
 }else if(cfg.shadeOpacity){
  const glow=profile?'M784 712 Q760 710 736 724':'M566 716 Q596 708 620 716 M634 716 Q658 708 688 716';
  inner+=`<path d="${glow}" fill="none" stroke="${sheenCol}" stroke-width="${profile?2.8:3.4}" stroke-linecap="round" opacity="${sheenOp}"/>`;
 }
 if(!inner)return '';
 return `<defs><clipPath id="${clipId}">${paths.map(d=>`<path d="${d}"/>`).join('')}</clipPath></defs>`+
  `<g data-moustache-style="${visual}" clip-path="url(#${clipId})">${inner}</g>`;
}

function moustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 if(!key||key==='none')return '';
 const ink=activeMoustacheInk('#161011'),cfg=characterStyle().beard||{},scale=cfg.strokeScale??1;
 const raw=(globalThis.UmtoArtwork.moustache[key]||'')
  .replaceAll('#4e362a',c)
  .replaceAll('#362821',bodyShade(c,.26))
  .replace(/#(?:161011|231c1b|28201d|211b19)/gi,ink)
  .replace(/stroke-width="([\d.]+)"/g,(_,w)=>`stroke-width="${Number((Number(w)*scale).toFixed(2))}"`);
 if(!raw)return '';
 const paths=moustachePathsFromArt(raw);
 const overlay=styleMoustacheOverlaySvg(key,paths,c,false)+moustacheGreyStreaksSvg(key,paths,c,false);
 // The moustache rides the upper lip: it follows mouth placement and lifts as the jaw drops.
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3+moustacheRise(key);
 if(fittedMoustaches.has(key)){
  return `<g transform="translate(0 ${y})">${raw}${overlay}</g>`;
 }
 const stripped=raw.replace(/^<g transform="translate\(0 0\)">/,'').replace(/<\/g>\s*$/,'');
 return `<g transform="translate(0 ${y})">${stripped}${overlay}</g>`;
}

// Right-facing profile moustache riding the upper-lip bump (y700-736); the
// tail flows back over the cheek instead of curling past the face edge.
function profileMoustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 if(!key||key==='none')return '';
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3+moustacheRise(key);
 const d=profileMoustacheContours[key]||profileMoustacheContours.natural;
 const strands=profileMoustacheGrain[key];
 const cfg=characterStyle().beard||{},ink=activeMoustacheInk('#211b19'),scale=cfg.strokeScale??1;
 const detail=strands?`<path d="${strands}" fill="none" stroke="${cfg.sheen||'#fff8ed'}" stroke-opacity="${cfg.sheenOpacity??.23}" stroke-width="2.3" stroke-linecap="round"/>`:'';
 const overlay=styleMoustacheOverlaySvg(key,[d],c,true)+moustacheGreyStreaksSvg(key,[d],c,true);
 return `<g transform="translate(0 ${y})"><path d="${d}" fill="${c}" stroke="${ink}" stroke-width="${(3.3*scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>${overlay}${detail}</g>`;
}

// Anchor the thick end beneath the nose (x798). In profile the visible
// tip extends back along the cheek, with the mouth opening beneath it.
const profileMoustacheContours={
 ...Object.fromEntries(Object.entries(extraMoustaches).map(([key,art])=>[key,art.side])),
 short:'M787 706 Q793 709 793 721 Q783 725 771 723 Q759 725 750 729 Q755 715 772 710Z',
 natural:'M785 705 Q791 705 793 715 L791 726 Q782 730 771 726 Q754 725 739 733 Q733 737 723 737 Q737 716 754 711 Q772 705 785 705Z',
 thick:'M787 708 Q795 712 792 724 Q785 733 773 731 Q758 731 743 738 Q724 747 705 743 Q718 737 730 725 Q756 708 787 708Z',
 chevron:'M724 729 L754 702 Q774 695 796 707 L799 720 L776 728 L754 718Z',
 pencil:'M725 721 Q761 703 797 712 L798 717 Q767 712 725 725Z',
 parted:'M725 733 Q744 706 770 705 Q787 703 794 711 L791 719 Q777 727 764 722 Q742 723 725 737Z',
 petite:'M767 718 Q784 705 796 712 Q801 721 788 724 Q777 724 767 721Z',
 brush:'M764 706 Q780 701 796 706 L798 723 L767 724Z',
 handlebar:'M786 709 Q795 712 791 725 Q785 734 770 730 Q752 731 738 739 C714 751 687 741 681 724 Q677 709 689 703 Q683 717 692 725 Q705 739 726 729 Q754 712 786 709Z',
 punjabi:'M786 706 Q793 711 792 724 Q782 734 769 730 Q751 729 734 741 C709 754 673 747 665 720 Q661 704 677 693 Q670 707 679 720 Q695 742 721 729 Q751 708 786 706Z',
 imperial:'M799 708 Q778 696 759 704 Q737 718 726 707 Q710 690 723 678 Q697 680 705 709 Q713 738 748 729 L767 723 Q786 733 800 719Z',
 walrus:'M720 724 Q733 695 763 692 Q788 689 798 702 Q805 724 795 740 L788 732 L784 742 L777 733 Q749 744 720 738Z',
 horseshoe:'M745 754 Q741 734 735 725 Q745 703 771 701 Q789 699 798 708 L799 722 Q785 728 767 719 Q748 727 751 754Z',
 fu:'M708 776 Q731 747 744 718 Q751 704 775 704 Q791 703 797 710 L798 717 Q783 724 766 719 Q750 722 743 741 Q731 766 708 778Z',
 english:'M799 710 Q781 700 760 708 Q731 718 686 700 Q710 724 751 723 L768 719 Q787 729 799 718Z',
 dali:'M800 711 Q782 703 761 714 C733 729 706 708 680 672 C699 712 729 736 761 722 Q780 716 794 722Z',
 fullParted:'M709 738 Q732 704 759 698 Q783 691 795 705 L791 719 Q780 731 760 725 Q732 722 712 744Z',
 sikhCurled:'M784 711 Q794 713 793 724 Q785 735 769 732 Q753 729 741 739 C718 752 687 747 680 727 Q675 710 687 705 Q681 716 691 727 C703 739 721 735 739 725 Q761 710 784 711Z',
 sikhTightCurl:'M787 711 Q795 715 791 725 Q785 733 774 732 Q757 729 744 738 C723 751 699 750 689 735 Q682 721 696 714 Q691 724 700 732 Q715 742 734 728 Q760 711 787 711Z',
 sikhSwept:'M787 708 Q795 712 792 724 Q784 733 773 730 Q754 731 738 738 Q710 752 680 727 Q703 733 723 722 Q758 706 787 708Z',
 sikhFull:'M787 710 Q794 714 792 723 Q786 734 775 731 Q762 730 746 736 Q725 748 704 744 Q697 743 693 739 Q710 737 731 723 C752 712 772 705 787 710Z'
};
const profileMoustacheGrain={
 natural:'M784 711 Q764 710 747 722',
 thick:'M784 707 Q760 706 736 725 M771 712 Q752 714 745 720',
 handlebar:'M780 710 Q754 707 730 727 Q706 739 690 726',
 punjabi:'M783 708 Q761 705 733 725 C707 739 688 733 680 724',
 sikhCurled:'M784 717 Q762 714 739 730 Q715 746 696 736',
 sikhTightCurl:'M785 717 Q762 716 739 734 Q717 747 700 737',
 sikhSwept:'M784 714 Q759 712 736 728 Q713 742 693 732',
 sikhFull:'M784 716 C760 713 738 734 712 739'
};

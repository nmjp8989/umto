'use strict';
const fittedMoustaches=new Set(['sikhFull','sikhCurled','sikhTightCurl','sikhSwept','thick','handlebar','punjabi']);
function moustacheRise(key){return fittedMoustaches.has(key)?-3:0;}
function moustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 const art=(globalThis.UmtoArtwork.moustache[key]||'').replaceAll('#4e362a',c);
 // The moustache rides the upper lip: it follows mouth placement and lifts as the jaw drops.
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3+moustacheRise(key);
 return fittedMoustaches.has(key)?`<g transform="translate(0 ${y})">${art}</g>`:art.replace(/^<g transform="translate\(0 0\)">/,'<g transform="translate(0 '+y+')">');
}
// Right-facing profile moustache riding the upper-lip bump (y700-736); the
// tail flows back over the cheek instead of curling past the face edge.
function profileMoustacheSvg(key,c=state.moustacheColour,viseme=state.mouth,from=viseme,t=1){
 if(key==='none')return '';
 const y=(state.position||0)*.85-mouthOpeningFor(viseme,from,t)*3+moustacheRise(key);
 const d=profileMoustacheContours[key]||profileMoustacheContours.natural;
 const strands=profileMoustacheGrain[key];
 const detail=strands?`<path d="${strands}" fill="none" stroke="#fff8ed" stroke-opacity=".23" stroke-width="2.3" stroke-linecap="round"/>`:'';
 return `<g transform="translate(0 ${y})"><path d="${d}" fill="${c}" stroke="${state.visualStyle==='storybook'||state.visualStyle==='farside'?characterStyle().ink:'#211b19'}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>${detail}</g>`;
}

// Anchor the thick end beneath the nose (x798). In profile the visible
// tip extends back along the cheek, with the mouth opening beneath it.
const profileMoustacheContours={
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

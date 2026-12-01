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
 const d=profileMoustacheContours[key]||profileMoustacheContours.natural;
 return `<g transform="translate(0 ${y})"><path d="${d}" fill="${c}" stroke="#161011" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

// Anchor the thick end beneath the nose (x798). In profile the visible
// tip extends back along the cheek, with the mouth opening beneath it.
const profileMoustacheContours={
 short:'M755 715 Q774 704 796 710 L798 720 Q779 729 756 723Z',
 natural:'M722 729 Q741 702 767 702 Q786 698 798 709 L799 719 Q783 730 765 725 Q745 722 722 735Z',
 thick:'M711 731 Q731 698 760 693 Q787 690 799 702 L800 720 Q785 741 758 731 Q736 721 711 742Z',
 chevron:'M724 729 L754 702 Q774 695 796 707 L799 720 L776 728 L754 718Z',
 pencil:'M725 721 Q761 703 797 712 L798 717 Q767 712 725 725Z',
 parted:'M725 733 Q744 706 770 705 Q787 703 794 711 L791 719 Q777 727 764 722 Q742 723 725 737Z',
 petite:'M767 718 Q784 705 796 712 Q801 721 788 724 Q777 724 767 721Z',
 brush:'M764 706 Q780 701 796 706 L798 723 L767 724Z',
 handlebar:'M798 706 Q777 695 757 707 C737 721 717 728 705 715 Q696 705 702 696 Q687 703 696 722 C714 747 743 734 764 725 Q783 733 800 719Z',
 punjabi:'M798 703 Q776 690 751 705 C721 726 699 723 694 704 Q691 690 704 685 Q684 682 680 703 C676 736 708 751 745 734 Q761 723 773 727 Q790 732 800 717Z',
 imperial:'M799 708 Q778 696 759 704 Q737 718 726 707 Q710 690 723 678 Q697 680 705 709 Q713 738 748 729 L767 723 Q786 733 800 719Z',
 walrus:'M720 724 Q733 695 763 692 Q788 689 798 702 Q805 724 795 740 L788 732 L784 742 L777 733 Q749 744 720 738Z',
 horseshoe:'M745 754 Q741 734 735 725 Q745 703 771 701 Q789 699 798 708 L799 722 Q785 728 767 719 Q748 727 751 754Z',
 fu:'M708 776 Q731 747 744 718 Q751 704 775 704 Q791 703 797 710 L798 717 Q783 724 766 719 Q750 722 743 741 Q731 766 708 778Z',
 english:'M799 710 Q781 700 760 708 Q731 718 686 700 Q710 724 751 723 L768 719 Q787 729 799 718Z',
 dali:'M800 711 Q782 703 761 714 C733 729 706 708 680 672 C699 712 729 736 761 722 Q780 716 794 722Z',
 fullParted:'M709 738 Q732 704 759 698 Q783 691 795 705 L791 719 Q780 731 760 725 Q732 722 712 744Z',
 sikhCurled:'M799 702 Q777 690 749 704 C714 725 685 720 680 702 Q676 685 693 677 Q670 674 664 698 C657 731 692 753 730 742 Q752 737 766 725 Q785 737 800 718Z',
 sikhFull:'M689 744 Q718 703 753 696 Q781 686 799 702 L800 717 Q782 739 759 730 Q732 720 706 739 L689 750Z'
};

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
 const strands=profileMoustacheGrain[key];
 const detail=strands?`<path d="${strands}" fill="none" stroke="#fff8ed" stroke-opacity=".23" stroke-width="2.3" stroke-linecap="round"/>`:'';
 return `<g transform="translate(0 ${y})"><path d="${d}" fill="${c}" stroke="#211b19" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>${detail}</g>`;
}

// Anchor the thick end beneath the nose (x798). In profile the visible
// tip extends back along the cheek, with the mouth opening beneath it.
const profileMoustacheContours={
 short:'M787 706 Q793 709 793 721 Q783 725 771 723 Q759 725 750 729 Q755 715 772 710Z',
 natural:'M785 705 Q791 705 793 715 L791 726 Q782 730 771 726 Q754 725 739 733 Q733 737 723 737 Q737 716 754 711 Q772 705 785 705Z',
 thick:'M786 701 Q794 706 794 719 Q794 729 783 730 Q768 726 755 733 Q740 741 722 744 L728 736 Q719 741 710 739 Q721 722 741 711 Q760 701 786 701Z',
 chevron:'M724 729 L754 702 Q774 695 796 707 L799 720 L776 728 L754 718Z',
 pencil:'M725 721 Q761 703 797 712 L798 717 Q767 712 725 725Z',
 parted:'M725 733 Q744 706 770 705 Q787 703 794 711 L791 719 Q777 727 764 722 Q742 723 725 737Z',
 petite:'M767 718 Q784 705 796 712 Q801 721 788 724 Q777 724 767 721Z',
 brush:'M764 706 Q780 701 796 706 L798 723 L767 724Z',
 handlebar:'M788 703 Q797 711 792 724 Q777 729 763 725 Q746 725 728 735 C706 745 681 735 678 717 Q675 702 686 693 Q680 705 687 716 Q701 732 722 723 Q743 710 760 706 Q778 700 788 703Z',
 punjabi:'M788 702 Q795 708 793 722 Q781 731 765 726 C747 725 736 741 709 741 C681 740 664 724 666 705 Q666 690 680 685 Q670 696 674 707 C681 727 708 728 730 716 Q760 698 788 702Z',
 imperial:'M799 708 Q778 696 759 704 Q737 718 726 707 Q710 690 723 678 Q697 680 705 709 Q713 738 748 729 L767 723 Q786 733 800 719Z',
 walrus:'M720 724 Q733 695 763 692 Q788 689 798 702 Q805 724 795 740 L788 732 L784 742 L777 733 Q749 744 720 738Z',
 horseshoe:'M745 754 Q741 734 735 725 Q745 703 771 701 Q789 699 798 708 L799 722 Q785 728 767 719 Q748 727 751 754Z',
 fu:'M708 776 Q731 747 744 718 Q751 704 775 704 Q791 703 797 710 L798 717 Q783 724 766 719 Q750 722 743 741 Q731 766 708 778Z',
 english:'M799 710 Q781 700 760 708 Q731 718 686 700 Q710 724 751 723 L768 719 Q787 729 799 718Z',
 dali:'M800 711 Q782 703 761 714 C733 729 706 708 680 672 C699 712 729 736 761 722 Q780 716 794 722Z',
 fullParted:'M709 738 Q732 704 759 698 Q783 691 795 705 L791 719 Q780 731 760 725 Q732 722 712 744Z',
 sikhCurled:'M787 701 Q795 706 794 720 Q787 731 774 727 C758 722 746 737 720 744 C689 752 653 737 650 708 Q649 686 669 674 Q678 670 685 673 Q664 678 664 698 C664 721 687 730 706 725 Q723 720 739 709 Q760 696 787 701Z',
 sikhFull:'M788 699 Q794 704 794 721 Q791 730 782 732 Q769 727 754 733 Q738 743 723 748 L726 741 Q708 751 691 749 Q699 744 703 737 Q689 742 679 739 Q698 724 714 712 Q744 695 766 695 Q779 695 788 699Z'
};
const profileMoustacheGrain={
 natural:'M784 711 Q764 710 747 722',
 thick:'M784 707 Q760 706 736 725 M771 712 Q752 714 745 720',
 handlebar:'M780 710 Q754 707 730 727 Q706 739 690 726',
 punjabi:'M783 708 Q761 705 733 725 C707 739 688 733 680 724',
 sikhCurled:'M782 707 Q759 704 734 722 Q707 740 686 733 M678 730 Q662 721 658 707',
 sikhFull:'M781 705 Q748 699 716 722 M760 710 Q730 715 711 732'
};

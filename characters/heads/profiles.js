'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
// Each head preset keeps crown (627,322) and temple/ear anchors (441,550 / 838,550)
// aligned with hair, headwear and ears while giving distinct jawlines, cheekbones and chins.
const DEFAULT_FACE_OUTLINE='M441 550 C426 485 432 414 478 369 C515 330 568 320 627 322 C689 319 747 336 789 376 C834 419 849 483 838 550 C849 611 847 660 834 714 C824 758 799 807 760 838 C720 870 674 890 627 890 C586 887 550 873 523 854 C484 828 455 790 443 722 C429 651 437 582 441 550 Z';

const headPresets={
 // Keep character identities distinct without making broad or round heads oversized.
 balanced:{
  label:'Balanced oval',w:1,h:1,
  front:DEFAULT_FACE_OUTLINE,
  jaw:'M484 828 Q552 885 627 890 Q702 885 760 838 Q798 806 818 756',
  profileJaw:'Q775 792 775 810 Q774 846 735 855 Q677 866 617 837',
  cheekCue:'balanced'
 },
 round:{
  label:'Round & soft',w:1.055,h:.925,
  front:'M441 550 C422 480 432 410 480 366 C518 329 568 319 627 321 C689 319 746 334 788 374 C836 420 852 486 840 552 C856 620 856 680 838 738 C822 790 784 834 736 862 C694 886 658 892 627 892 C590 892 548 882 508 854 C462 820 436 774 428 712 C420 644 434 584 441 550 Z',
  jaw:'M508 854 Q568 892 627 892 Q686 892 736 862 Q788 832 822 778',
  profileJaw:'Q779 794 782 812 Q780 850 740 858 Q680 869 617 840',
  cheekCue:'full'
 },
 oval:{
  label:'Slender oval',w:.955,h:1.015,
  front:'M443 550 C430 486 436 414 480 369 C516 331 568 320 627 322 C688 319 744 336 786 376 C831 419 844 482 835 550 C841 609 834 662 818 718 C804 768 776 818 734 851 C696 880 658 892 627 892 C592 891 552 877 518 848 C481 816 458 774 447 716 C436 650 439 583 443 550 Z',
  jaw:'M518 848 Q572 891 627 892 Q684 888 734 851 Q778 818 804 762',
  profileJaw:'Q772 792 770 812 Q768 846 728 854 Q672 864 617 835',
  cheekCue:'balanced'
 },
 broad:{
  label:'Square jaw',w:1.065,h:.965,
  front:'M440 550 C425 480 434 409 480 365 C518 328 568 319 627 321 C689 319 747 334 788 373 C835 418 850 484 838 550 C848 614 848 672 842 732 C838 776 824 812 792 838 C754 869 690 886 627 886 C564 886 502 870 468 838 C439 810 430 770 429 716 C428 652 435 584 440 550 Z',
  jaw:'M468 838 Q544 884 627 886 Q710 884 792 838 Q826 810 838 756',
  profileJaw:'Q784 793 789 816 Q786 854 745 860 Q682 866 617 838',
  cheekCue:'angular'
 },
 slender:{
  label:'Narrow & long',w:.905,h:1.025,
  front:'M444 550 C432 486 439 415 482 370 C518 331 568 320 627 322 C688 320 743 337 784 377 C828 420 841 482 833 550 C838 608 831 664 814 722 C798 776 767 830 722 863 C684 890 651 898 627 898 C600 898 564 886 527 858 C488 827 462 782 451 720 C440 653 441 584 444 550 Z',
  jaw:'M527 858 Q576 898 627 898 Q678 896 722 863 Q768 828 796 770',
  profileJaw:'Q770 795 768 818 Q766 852 726 858 Q672 865 617 836',
  cheekCue:'slender'
 },
 soft:{
  label:'Soft & petite',w:1.01,h:.885,
  front:'M441 550 C424 484 433 414 479 369 C516 330 568 320 627 322 C689 319 747 336 788 376 C834 419 849 483 838 550 C849 614 844 666 826 720 C811 765 780 812 738 844 C698 874 661 886 627 886 C590 886 551 872 515 844 C475 812 449 768 439 714 C429 648 436 583 441 550 Z',
  jaw:'M515 844 Q570 886 627 886 Q684 884 738 844 Q784 810 810 756',
  profileJaw:'Q774 791 774 808 Q770 842 732 851 Q675 862 617 835',
  cheekCue:'soft'
 },
 petite:{
  label:'Delicate / tapered',w:.91,h:.92,
  front:'M442 550 C427 485 434 414 479 369 C516 330 568 320 627 322 C689 320 745 336 787 376 C832 419 846 483 836 550 C843 608 830 662 806 716 C785 764 750 816 704 852 C667 880 644 892 627 892 C609 892 583 878 548 850 C504 814 471 766 454 714 C436 654 438 584 442 550 Z',
  jaw:'M548 850 Q588 890 627 892 Q666 890 704 852 Q752 814 786 756',
  profileJaw:'Q770 790 768 808 Q764 842 724 850 Q670 860 617 834',
  cheekCue:'heart'
 },
 bold:{
  label:'Broad / hearty',w:1.085,h:.985,
  front:'M439 550 C421 481 430 409 477 365 C516 328 568 318 627 320 C690 318 749 334 790 374 C837 420 854 486 841 552 C858 618 859 682 844 742 C832 790 804 832 762 858 C718 886 669 895 627 895 C583 895 533 884 492 856 C449 828 424 786 418 726 C412 658 431 586 439 550 Z',
  jaw:'M492 856 Q558 895 627 895 Q696 894 762 858 Q808 828 834 772',
  profileJaw:'Q784 794 790 818 Q790 858 748 866 Q684 875 617 842',
  cheekCue:'full'
 },
 heart:{
  label:'Heart-shaped',w:.98,h:.965,
  front:'M441 550 C425 482 434 411 480 366 C517 329 568 319 627 321 C689 319 747 335 788 375 C834 419 849 483 838 550 C852 606 847 654 824 704 C798 758 756 814 706 854 C669 883 644 895 627 895 C609 895 582 881 545 852 C496 812 458 758 438 702 C421 648 434 584 441 550 Z',
  jaw:'M545 852 Q588 893 627 895 Q666 893 706 854 Q758 812 796 752',
  profileJaw:'Q770 790 767 809 Q762 842 722 851 Q668 861 617 834',
  cheekCue:'heart'
 },
 diamond:{
  label:'High cheekbones',w:.97,h:1.01,
  front:'M446 548 C436 482 444 412 488 369 C524 332 572 321 627 322 C684 321 738 336 776 374 C822 418 834 484 832 548 C852 606 854 654 834 698 C808 752 770 810 720 852 C680 884 648 894 627 894 C605 894 572 882 534 850 C486 809 448 752 428 698 C412 652 432 598 446 548 Z',
  jaw:'M534 850 Q582 892 627 894 Q672 892 720 852 Q772 808 808 746',
  profileJaw:'Q773 790 772 810 Q767 844 726 852 Q672 861 617 834',
  cheekCue:'diamond'
 },
 chiseled:{
  label:'Angular / chiseled',w:.99,h:1.02,
  front:'M441 550 C427 482 435 412 480 368 C517 330 568 320 627 322 C689 320 745 336 786 375 C832 419 845 482 836 550 C843 608 841 666 832 726 C824 776 809 808 775 836 C736 868 678 886 627 886 C576 886 518 868 480 836 C449 809 437 776 432 724 C427 662 436 584 441 550 Z',
  jaw:'M480 836 Q550 884 627 886 Q704 884 775 836 Q811 806 826 752',
  profileJaw:'Q784 794 792 818 Q786 854 740 859 Q678 865 617 836',
  cheekCue:'angular'
 },
 pear:{
  label:'Full lower jaw',w:1.03,h:.96,
  front:'M447 548 C437 484 444 414 487 370 C522 332 570 321 627 322 C686 321 740 336 778 375 C824 419 834 484 831 548 C846 616 858 686 844 748 C832 799 795 842 746 868 C702 891 661 896 627 896 C590 896 545 889 501 864 C454 836 424 792 417 738 C410 676 432 608 447 548 Z',
  jaw:'M501 864 Q564 896 627 896 Q690 895 746 868 Q798 839 830 784',
  profileJaw:'Q781 796 784 818 Q782 858 742 866 Q682 874 617 840',
  cheekCue:'full'
 }
};

Object.assign(headPresets,{
 lantern:{...headPresets.broad,label:'Long square',w:.98,h:1.024,cheekFullness:-35,jawWidth:28,chinLength:60,eyeSpacing:-34},
 button:{...headPresets.round,label:'Short & full',w:1.035,h:.915,cheekFullness:58,chinLength:-62,eyeSpacing:44},
 kite:{...headPresets.heart,label:'Kite taper',w:.99,h:1,cheekFullness:52,jawWidth:-48,chinLength:31,eyeSpacing:28},
 triangle:{...headPresets.pear,label:'Wide lower jaw',w:1.02,h:.98,cheekFullness:-40,jawWidth:60,chinLength:-16,eyeSpacing:-42}
});

function faceAmount(preset,key){
 const adjustment=typeof state==='undefined'?0:Number(state[key])||0;
 return Math.max(-1,Math.min(1,((headPresetSpec(preset)[key]||0)+adjustment)/100));
}

// Keep crown, temples and lip contact fixed. Move the contour and its ink together.
function faceWarp(preset,profile=false){
 const cheek=faceAmount(preset,'cheekFullness'),jaw=faceAmount(preset,'jawWidth'),chin=faceAmount(preset,'chinLength');
 const forehead=faceAmount(preset,'foreheadWidth'),bridge=faceAmount(preset,'noseBridge');
 const bone=faceAmount(preset,'cheekbones'),bias=faceAmount(preset,'asymmetry');
 if(!cheek&&!jaw&&!chin&&!forehead&&!bone&&!bias&&!(profile&&bridge))return null;
 const ramp=t=>Math.min(1,Math.max(0,t));
 return (x,y)=>{
  const crown=forehead*20*ramp(1-Math.abs(y-430)/115);
  const high=bone*18*ramp(1-Math.abs(y-632)/80);
  const fullness=cheek*24*ramp(1-Math.abs(y-685)/125);
  const width=jaw*30*ramp(1-Math.abs(y-802)/96);
  const base=ramp((y-786)/(profile?70:104));
  const side=Math.max(-1,Math.min(1,(x-627)/128));
  const dx=profile
   ? (crown+bridge*17*ramp(1-Math.abs(y-620)/60))*ramp((x-690)/90)
     -(fullness+high)*ramp((684-x)/190)+jaw*16*base*ramp((x-620)/120)
   : (crown+fullness+high+width)*side+bias*(13*base+7*ramp(1-Math.abs(y-682)/108));
  return {x:x+dx,y:y+chin*24*base+(profile?0:side*bias*7*ramp(1-Math.abs(y-730)/170))};
 };
}
function sculptFace(path,preset,profile=false){
 const warp=faceWarp(preset,profile);
 return warp?mapRigPath(path,warp):path;
}

function headPresetSpec(preset=typeof state!=='undefined'?state.head:'balanced'){
 return headPresets[preset]||headPresets.balanced;
}

function headFaceContour(preset=typeof state!=='undefined'?state.head:'balanced',wovenSuit=false){
 const p=headPresetSpec(preset);
 return sculptFace(p.front||DEFAULT_FACE_OUTLINE,preset);
}

function headJawTaperPath(preset=typeof state!=='undefined'?state.head:'balanced',profile=false){
 const p=headPresetSpec(preset);
 if(profile){
  const chin=p.profileJaw||'Q775 792 775 810 Q774 846 735 855 Q677 866 617 837';
  return sculptFace(`M783 786 ${chin} C560 818 512 782 480 710`,preset,true);
 }
 return sculptFace(p.jaw||'M484 828 Q552 885 627 890 Q702 885 760 838 Q798 806 818 756',preset);
}

function styleHeadScale(visualStyle){
 const styles=globalThis.UmtoCharacterStyles?.styles;
 const key=globalThis.UmtoCharacterStyles?.normalize(visualStyle)||(visualStyle||'premium');
 return styles?.[key]?.head||{w:1,h:1};
}

function fittedHeadSvg(id,art,preset=state.head,size=state.headSize,view=artworkView()){
 if(id==='torso'||!art)return art;
 const p=headPresetSpec(preset);
 const styleScale=styleHeadScale(typeof state!=='undefined'?state.visualStyle:'premium');
 const s=Math.max(75,Math.min(103,size??100))/100;
 // Full-body proportions: bring the oversized heads into balance with the torso
 // while leaving the close-up/headshot artwork and feature registration intact.
 const bodyFit=(state.framing==='full'?.94:1)*bodyShapeProfile().head;
 const w=p.w*styleScale.w*s*bodyFit,h=p.h*styleScale.h*s*bodyFit;
 const x=bodyHeadOffsetX(view,w),y=bodyHeadShift(view);
 if(w===1&&h===1&&y===0&&x===0)return art;
 return `<g data-head-fit="${preset}" transform="translate(${x} ${y}) translate(627 890) scale(${w} ${h}) translate(-627 -890)">${art}</g>`;
}

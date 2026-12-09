'use strict';

const earringStyles=Object.freeze({
 none:'No earrings',
 stud:'Classic stud',
 hoop:'Hoop earring',
 jhumka:'Traditional jhumka',
 drop:'Teardrop pearl'
});

const wristAccessoryStyles=Object.freeze({
 none:'No wristwear',
 kara:'Steel Sikh Kara',
 karaGold:'Gold Kara',
 watch:'Classic wristwatch',
 kangan:'Gold / enamel kangan'
});

const necklaceStyles=Object.freeze({
 none:'No necklace',
 chain:'Fine chain',
 pendant:'Khanda / medallion pendant',
 choker:'Classic choker',
 mala:'Pearl / bead mala'
});

const handPropStyles=Object.freeze({
 none:'No hand prop',
 book:'Gutka / small book',
 teacup:'Warm teacup & saucer',
 microphone:'Microphone',
 phone:'Smartphone',
 pen:'Pen / reed kalam',
 umbrella:'Folded umbrella'
});

const headwearPatternStyles=Object.freeze({
 solid:'Solid cloth',
 camo:'Camouflage',
 houndstooth:'Houndstooth check',
 polka:'Polka dot',
 wovenBorder:'Woven geometric'
});

const eyelashLengths=Object.freeze({
 natural:'Natural',
 subtle:'Subtle / minimal',
 full:'Full / defined',
 long:'Long / expressive'
});

const facialDetailCatalog=Object.freeze([
 ['detailFreckles','Freckles'],
 ['detailMole','Beauty mark'],
 ['detailBlush','Warm cheek blush'],
 ['detailCheekContour','Sculpted cheekbones'],
 ['detailChinCleft','Chin dimple / cleft'],
 ['detailUnderEye','Soft under-eye crease'],
 ['detailDimples','Smile dimples'],
 ['detailSmileLines','Elder / smile lines'],
 ['detailKajal','Kajal / lower liner'],
 ['detailBindi','Bindi'],
 ['detailTilak','Forehead Tilak']
]);

function accessoryInk(){
 return (typeof characterStyle==='function'?characterStyle().ink:'#221b1a')||'#221b1a';
}

function accessoryTone(fallback='#d4a64a'){
 const col=typeof state!=='undefined'?state.accessoryColour:'';
 return /^#[0-9a-f]{6}$/i.test(col||'')?col:fallback;
}

function earAnchor(side,earType='round'){
 if(side==='profile')return [542,695];
 const map={
  round:{L:[412,732],R:[858,718]},
  small:{L:[416,718],R:[862,710]},
  pointed:{L:[416,722],R:[860,718]}
 };
 return (map[earType]||map.round)[side]||[412,732];
}

function earringSvg(side,styleKey=state.earrings,earType=state.ears){
 if(!styleKey||styleKey==='none')return '';
 const [cx,cy]=earAnchor(side,earType);
 const ink=accessoryInk();
 const tone=accessoryTone('#d8ad4c');
 const hi=typeof mouthMix==='function'?mouthMix(tone,'#ffffff',.48):'#fff6db';
 const shade=typeof bodyShade==='function'?bodyShade(tone,.28):'#997024';
 const w=side==='profile'?3.0:3.4;
 const sc=side==='profile'?1.18:1.28;
 if(styleKey==='stud'){
  return `<g data-accessory-ear="${styleKey}" transform="translate(${cx} ${cy}) scale(${sc})">`+
   `<circle cx="0" cy="0" r="8.5" fill="${tone}" stroke="${ink}" stroke-width="${w}"/>`+
   `<circle cx="-2.5" cy="-2.5" r="2.6" fill="${hi}" opacity=".85"/>`+
   `</g>`;
 }
 if(styleKey==='hoop'){
  return `<g data-accessory-ear="${styleKey}" transform="translate(${cx} ${cy}) scale(${sc})">`+
   `<path d="M-3 2 C-17 10 -15 36 1 39 C17 36 19 10 4 2" fill="none" stroke="${ink}" stroke-width="${(w+5.4).toFixed(2)}" stroke-linecap="round"/>`+
   `<path d="M-3 2 C-17 10 -15 36 1 39 C17 36 19 10 4 2" fill="none" stroke="${tone}" stroke-width="5.2" stroke-linecap="round"/>`+
   `<path d="M-9 18 Q-9 32 1 36" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity=".72"/>`+
   `</g>`;
 }
 if(styleKey==='jhumka'){
  return `<g data-accessory-ear="${styleKey}" transform="translate(${cx} ${cy}) scale(${sc})">`+
   `<circle cx="0" cy="2" r="7" fill="${tone}" stroke="${ink}" stroke-width="${w}"/>`+
   `<path d="M0 9 L-16 32 Q0 41 16 32 Z" fill="${tone}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"/>`+
   `<path d="M-12 31 Q0 37 12 31" fill="none" stroke="${shade}" stroke-width="2.6"/>`+
   `<circle cx="-11" cy="37" r="3" fill="${hi}" stroke="${ink}" stroke-width="1.8"/>`+
   `<circle cx="-4" cy="40" r="3" fill="${hi}" stroke="${ink}" stroke-width="1.8"/>`+
   `<circle cx="4" cy="40" r="3" fill="${hi}" stroke="${ink}" stroke-width="1.8"/>`+
   `<circle cx="11" cy="37" r="3" fill="${hi}" stroke="${ink}" stroke-width="1.8"/>`+
   `</g>`;
 }
 if(styleKey==='drop'){
  return `<g data-accessory-ear="${styleKey}" transform="translate(${cx} ${cy}) scale(${sc})">`+
   `<circle cx="0" cy="1" r="5.5" fill="${tone}" stroke="${ink}" stroke-width="${w}"/>`+
   `<path d="M0 10 C-9 20 -11 35 0 40 C11 35 9 20 0 10Z" fill="#fffaf0" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"/>`+
   `<ellipse cx="-3" cy="24" rx="2.5" ry="5" fill="#ffffff" opacity=".82"/>`+
   `</g>`;
 }
 return '';
}

function wristAccessorySvg(side,view='front',key=state.wristAccessory){
 if(!key||key==='none')return '';
 // Sikh Kara sits on the right/near wrist (+1); Watch sits on the left wrist (-1); Kangan on both.
 if((key==='kara'||key==='karaGold')&&side===-1)return '';
 if(key==='watch'&&side===1)return '';
 const ink=accessoryInk();
 const steel='#d2dae4',steelHi='#f7faff',steelShade='#6e7887';
 const gold='#dfb24e',goldHi='#fff1ba',goldShade='#9b701d';
 const custom=accessoryTone('#d8ad4c');
 if(key==='kara'||key==='karaGold'){
  const col=key==='karaGold'?gold:steel;
  const hi=key==='karaGold'?goldHi:steelHi;
  const shade=key==='karaGold'?goldShade:steelShade;
  return `<g data-wrist-accessory="${key}" transform="translate(0 5)">`+
   `<path d="M-40 -13 Q0 -3 40 -13 L40 3 Q0 13 -40 3Z" fill="${col}" stroke="${ink}" stroke-width="4.2" stroke-linejoin="round"/>`+
   `<path d="M-34 -7 Q0 2 34 -7" fill="none" stroke="${hi}" stroke-width="2.8" stroke-linecap="round" opacity=".88"/>`+
   `<path d="M-34 1 Q0 9 34 1" fill="none" stroke="${shade}" stroke-width="2.6" stroke-linecap="round" opacity=".76"/>`+
   `</g>`;
 }
 if(key==='watch'){
  const strap='#3a2b25';
  const bezel=custom;
  return `<g data-wrist-accessory="watch" transform="translate(0 7)">`+
   `<path d="M-38 -13 Q0 -5 38 -13 L38 2 Q0 10 -38 2Z" fill="${strap}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>`+
   `<ellipse cx="0" cy="-6" rx="16.5" ry="12" fill="${bezel}" stroke="${ink}" stroke-width="3.4"/>`+
   `<ellipse cx="0" cy="-6" rx="11.5" ry="8" fill="#fbf8ef" stroke="${ink}" stroke-width="1.8"/>`+
   `<path d="M0 -6 L0 -12 M0 -6 L6 -6" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`+
   `</g>`;
 }
 if(key==='kangan'){
  const hi=typeof mouthMix==='function'?mouthMix(custom,'#ffffff',.48):'#fff6db';
  return `<g data-wrist-accessory="kangan" transform="translate(0 7)">`+
   `<path d="M-38 -16 Q0 -6 38 -16 L38 -8 Q0 2 -38 -8Z" fill="${custom}" stroke="${ink}" stroke-width="3.1" stroke-linejoin="round"/>`+
   `<path d="M-38 -5 Q0 5 38 -5 L38 4 Q0 14 -38 4Z" fill="${custom}" stroke="${ink}" stroke-width="3.1" stroke-linejoin="round"/>`+
   `<path d="M-28 -12 Q0 -4 28 -12 M-28 -1 Q0 7 28 -1" fill="none" stroke="${hi}" stroke-width="1.9" stroke-linecap="round" opacity=".78"/>`+
   `</g>`;
 }
 return '';
}

function necklaceSvg(profile=false,key=state.necklace){
 if(!key||key==='none')return '';
 const ink=accessoryInk();
 const tone=accessoryTone('#dfb24e');
 const hi=typeof mouthMix==='function'?mouthMix(tone,'#ffffff',.46):'#fff4c9';
 const rope=profile?'M553 962 Q618 1022 678 960':'M554 960 Q627 1044 700 960';
 if(key==='chain'){
  return `<g data-neck-accessory="chain"><path d="${rope}" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="${rope}" fill="none" stroke="${tone}" stroke-width="5.2" stroke-linecap="round"/><path d="${rope}" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity=".72"/></g>`;
 }
 if(key==='pendant'){
  const px=profile?618:627,py=profile?1016:1032;
  return `<g data-neck-accessory="pendant">`+
   `<path d="${rope}" fill="none" stroke="${ink}" stroke-width="8.5" stroke-linecap="round"/>`+
   `<path d="${rope}" fill="none" stroke="${tone}" stroke-width="4.8" stroke-linecap="round"/>`+
   `<circle cx="${px}" cy="${py}" r="18" fill="${tone}" stroke="${ink}" stroke-width="3.6"/>`+
   `<path d="M${px} ${py-11} V${py+11} M${px-9} ${py+2} Q${px} ${py+10} ${px+9} ${py+2} M${px-6} ${py-2} A6 6 0 1 0 ${px+6} ${py-2}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`+
   `</g>`;
 }
 if(key==='choker'){
  const band=profile?'M553 935 Q614 968 676 932':'M558 934 Q627 974 696 934';
  const drop=profile?616:627,dy=profile?958:963;
  return `<g data-neck-accessory="choker">`+
   `<path d="${band}" fill="none" stroke="${ink}" stroke-width="18" stroke-linecap="round"/>`+
   `<path d="${band}" fill="none" stroke="${tone}" stroke-width="12" stroke-linecap="round"/>`+
   `<circle cx="${drop}" cy="${dy}" r="9" fill="#b43b49" stroke="${ink}" stroke-width="2.8"/>`+
   `<circle cx="${drop-2.5}" cy="${dy-2.5}" r="2.5" fill="#fff0f2" opacity=".82"/>`+
   `</g>`;
 }
 if(key==='mala'){
  const beads=profile
   ?[[558,966],[572,985],[590,1001],[612,1010],[634,1007],[654,993],[671,972]]
   :[[558,964],[572,988],[590,1010],[609,1024],[627,1029],[645,1024],[664,1010],[682,988],[696,964]];
  return `<g data-neck-accessory="mala">${beads.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8.2" fill="#fbf3e3" stroke="${ink}" stroke-width="2.8"/><circle cx="${x-2.4}" cy="${y-2.4}" r="2.3" fill="#ffffff"/>`).join('')}</g>`;
 }
 return '';
}

function handPropSvg(prop=state.handProp,side=-1,pose='relaxed',handView='palm'){
 if(!prop||prop==='none')return '';
 // In profile view, keep the prop on the near visible arm (+1) so it is never hidden behind the torso.
 const isProfile=typeof artworkView==='function'&&artworkView()==='profileLeft';
 const targetSide=isProfile?1:(state.gestureSide===1?1:-1);
 if(side!==targetSide)return '';
 const ink=accessoryInk();
 const tone=accessoryTone('#c99a42');
 const sc=1.26;
 if(prop==='book'){
  return `<g data-hand-prop="book" transform="translate(2 40) rotate(-14) scale(${sc})">`+
   `<rect x="-34" y="-26" width="68" height="86" rx="7" fill="#8b2b34" stroke="${ink}" stroke-width="4.2"/>`+
   `<path d="M-24 -26 V60" stroke="${ink}" stroke-width="3.6"/>`+
   `<rect x="-15" y="-12" width="38" height="22" rx="3" fill="#f3dcb2" stroke="${ink}" stroke-width="2.2"/>`+
   `<path d="M-24 54 H30" stroke="#f7eed9" stroke-width="5.5" stroke-linecap="round"/>`+
   `</g>`;
 }
 if(prop==='teacup'){
  return `<g data-hand-prop="teacup" transform="translate(4 38) rotate(8) scale(${sc})">`+
   `<ellipse cx="0" cy="24" rx="40" ry="10" fill="#f7f2e8" stroke="${ink}" stroke-width="3.8"/>`+
   `<path d="M-24 -12 H24 C24 12 16 24 0 24 C-16 24 -24 12 -24 -12Z" fill="#fffaf0" stroke="${ink}" stroke-width="4"/>`+
   `<path d="M23 -6 C37 -6 37 12 21 12" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`+
   `<ellipse cx="0" cy="-12" rx="24" ry="5.5" fill="#9a5c32" stroke="${ink}" stroke-width="2.6"/>`+
   `<path d="M-8 -24 Q-12 -34 -6 -44 M6 -22 Q10 -32 5 -42" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".72"/>`+
   `</g>`;
 }
 if(prop==='microphone'){
  return `<g data-hand-prop="microphone" transform="translate(0 38) rotate(-18) scale(${sc})">`+
   `<path d="M-8 0 H8 L6 72 Q0 76 -6 72Z" fill="#2c303a" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`+
   `<circle cx="0" cy="-16" r="22" fill="#8b94a3" stroke="${ink}" stroke-width="4.2"/>`+
   `<path d="M-19 -16 H19 M-14 -28 L14 -4 M-14 -4 L14 -28" stroke="${ink}" stroke-width="2.2" opacity=".45"/>`+
   `<ellipse cx="-7" cy="-23" rx="6" ry="4" fill="#ffffff" opacity=".46"/>`+
   `</g>`;
 }
 if(prop==='phone'){
  return `<g data-hand-prop="phone" transform="translate(0 38) rotate(-10) scale(${sc})">`+
   `<rect x="-24" y="-44" width="48" height="86" rx="9" fill="#1f252e" stroke="${ink}" stroke-width="4.2"/>`+
   `<rect x="-18" y="-34" width="36" height="64" rx="4" fill="#70b4e8" stroke="${ink}" stroke-width="2"/>`+
   `<path d="M-10 -22 L10 -32 L0 18 L-16 18Z" fill="#ffffff" opacity=".28"/>`+
   `<rect x="-6" y="-40" width="12" height="3" rx="1.5" fill="#525d6e"/>`+
   `</g>`;
 }
 if(prop==='pen'){
  return `<g data-hand-prop="pen" transform="translate(2 40) rotate(36) scale(${sc})">`+
   `<rect x="-5.5" y="-58" width="11" height="106" rx="4" fill="${tone}" stroke="${ink}" stroke-width="3.6"/>`+
   `<path d="M-5.5 48 L0 68 L5.5 48Z" fill="#f5e6cc" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/>`+
   `<circle cx="0" cy="65" r="2.2" fill="${ink}"/>`+
   `<rect x="-6.5" y="-38" width="13" height="7" fill="#d9dfe8" stroke="${ink}" stroke-width="2.4"/>`+
   `</g>`;
 }
 if(prop==='umbrella'){
  return `<g data-hand-prop="umbrella" transform="translate(4 44) rotate(8) scale(${sc})">`+
   `<path d="M-5 -22 V240" stroke="#3d2d25" stroke-width="8" stroke-linecap="round"/>`+
   `<path d="M-5 -22 C-5 -42 18 -42 18 -24" fill="none" stroke="#6c4530" stroke-width="8.5" stroke-linecap="round"/>`+
   `<path d="M-19 28 L5 215 L-5 245 L-13 215 L-20 28Z" fill="#2c4e74" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`+
   `<path d="M-14 68 H0" stroke="${tone}" stroke-width="6" stroke-linecap="round"/>`+
   `</g>`;
 }
 return '';
}

function facialDetailsSvg(profile=false){
 if(typeof state==='undefined')return '';
 const ink=accessoryInk();
 const skin=state.skinColour||'#efa66a';
 const warmShade=typeof mouthMix==='function'?mouthMix(skin,'#8c4435',.42):'#9a5c44';
 const softLight=typeof mouthMix==='function'?mouthMix(skin,'#fff3e0',.44):'#f9d7ba';
 const blushCol=typeof mouthMix==='function'?mouthMix(skin,'#dc424d',.48):'#df626a';
 const parts=[];
 if(state.detailBlush){
  if(profile){
   parts.push(`<ellipse data-face-detail="blush" cx="708" cy="686" rx="40" ry="21" fill="${blushCol}" opacity=".34"/><ellipse cx="708" cy="686" rx="23" ry="12" fill="${blushCol}" opacity=".20"/>`);
  }else{
   parts.push(`<ellipse data-face-detail="blush" cx="498" cy="684" rx="44" ry="22" fill="${blushCol}" opacity=".34"/><ellipse cx="498" cy="684" rx="25" ry="12" fill="${blushCol}" opacity=".20"/><ellipse cx="756" cy="684" rx="44" ry="22" fill="${blushCol}" opacity=".34"/><ellipse cx="756" cy="684" rx="25" ry="12" fill="${blushCol}" opacity=".20"/>`);
  }
 }
 if(state.detailCheekContour){
  if(profile){
   parts.push(`<path data-face-detail="cheekContour" d="M640 704 Q686 692 730 676 Q696 714 646 724Z" fill="${warmShade}" opacity=".22"/><path d="M668 672 Q702 664 728 656" fill="none" stroke="${softLight}" stroke-width="5" stroke-linecap="round" opacity=".32"/>`);
  }else{
   parts.push(`<path data-face-detail="cheekContour" d="M460 698 Q494 714 532 718 Q496 730 462 715Z M794 698 Q760 714 722 718 Q758 730 792 715Z" fill="${warmShade}" opacity=".20"/><path d="M466 672 Q496 664 524 672 M788 672 Q758 664 730 672" fill="none" stroke="${softLight}" stroke-width="5" stroke-linecap="round" opacity=".30"/>`);
  }
 }
 if(state.detailUnderEye){
  const d=profile
   ?'M690 634 Q716 644 736 635'
   :'M512 635 Q546 647 576 636 M678 636 Q708 647 742 635';
  parts.push(`<path data-face-detail="underEye" d="${d}" fill="none" stroke="${warmShade}" stroke-width="2.6" stroke-linecap="round" opacity=".44"/>`);
 }
 if(state.detailFreckles){
  const pts=profile
   ?[[682,670],[695,677],[709,668],[720,679],[698,689],[714,689],[730,676],[742,684]]
   :[[486,668],[501,676],[514,666],[528,678],[496,688],[514,689],[560,680],[575,686],
     [768,668],[753,676],[740,666],[726,678],[758,688],[740,689],[694,680],[679,686]];
  parts.push(`<g data-face-detail="freckles" fill="${warmShade}" opacity=".56">${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2===0?2.6:2.1}"/>`).join('')}</g>`);
 }
 if(state.detailMole){
  const [mx,my]=profile?[744,712]:[701,710];
  parts.push(`<circle data-face-detail="mole" cx="${mx}" cy="${my}" r="3.8" fill="${ink}" opacity=".84"/>`);
 }
 if(state.detailDimples){
  const d=profile
   ?'M716 742 Q710 755 717 766'
   :'M534 742 Q526 756 536 770 M720 742 Q728 756 718 770';
  parts.push(`<path data-face-detail="dimples" d="${d}" fill="none" stroke="${warmShade}" stroke-width="3.6" stroke-linecap="round" opacity=".62"/>`);
 }
 if(state.detailChinCleft){
  const d=profile
   ?'M770 832 Q768 841 772 848'
   :'M627 836 Q625 845 627 854';
  parts.push(`<path data-face-detail="chinCleft" d="${d}" fill="none" stroke="${warmShade}" stroke-width="3.4" stroke-linecap="round" opacity=".58"/>`);
 }
 if(state.detailSmileLines){
  const d=profile
   ?'M754 686 Q724 726 720 762 M682 632 Q714 644 736 634 M690 644 Q716 653 734 647'
   :'M558 692 Q528 730 524 768 M696 692 Q726 730 730 768 M512 634 Q546 647 576 635 M678 635 Q708 647 742 634 M596 436 Q627 443 658 436 M588 456 Q627 462 666 456';
  parts.push(`<path data-face-detail="smileLines" d="${d}" fill="none" stroke="${warmShade}" stroke-width="3.2" stroke-linecap="round" opacity=".56"/>`);
 }
 if(state.detailBindi){
  const [bx,by]=profile?[776,512]:[627,510];
  parts.push(`<circle data-face-detail="bindi" cx="${bx}" cy="${by}" r="7.8" fill="#a81c2b" stroke="${ink}" stroke-width="2.1"/>`);
 }
 if(state.detailTilak){
  if(profile){
   parts.push(`<path data-face-detail="tilak" d="M776 472 V516" fill="none" stroke="#d9581e" stroke-width="7.5" stroke-linecap="round"/><circle cx="776" cy="522" r="4.2" fill="#e6b832"/>`);
  }else{
   parts.push(`<path data-face-detail="tilak" d="M627 470 V518" fill="none" stroke="#d9581e" stroke-width="8.5" stroke-linecap="round"/><circle cx="627" cy="524" r="4.8" fill="#e6b832"/>`);
  }
 }
 return parts.join('');
}

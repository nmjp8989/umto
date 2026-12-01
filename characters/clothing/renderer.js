'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
const GARMENT_TEMPLATES={
 sleeveless:{sleeve:0,hem:1435,flare:0},short:{sleeve:.46,hem:1435,flare:0},
 long:{sleeve:1,hem:1435,flare:0},jacket:{sleeve:1,hem:1470,flare:18},
 tunic:{sleeve:1,hem:1640,flare:45},dress:{sleeve:.38,hem:1900,flare:100}
};
const WARDROBE={
 crew:{label:'Classic sweater',template:'long',neck:'round'},
 tee:{label:'Everyday T-shirt',template:'short',neck:'round'},
 vneck:{label:'V-neck knit',template:'long',neck:'v'},
 polo:{label:'Polo shirt',template:'short',neck:'collar',buttons:true},
 button:{label:'Oxford shirt',template:'long',neck:'collar',buttons:true,pocket:true},
 hoodie:{label:'Pullover hoodie',template:'long',neck:'hood',pouch:true},
 kurti:{label:'Long kurti',template:'tunic',neck:'round',buttons:true},
 dress:{label:'Flared day dress',template:'dress',neck:'round',belt:true},
 cardigan:{label:'Cardigan',template:'long',neck:'v',buttons:true},
 tank:{label:'Sleeveless top',template:'sleeveless',neck:'scoop'},
 stripeTank:{label:'Striped sleeveless top',template:'sleeveless',neck:'scoop',pattern:'stripe'},
 blazer:{label:'Tailored blazer',template:'jacket',neck:'lapel',pocket:true},
 tuxedo:{label:'Dinner jacket',template:'jacket',neck:'lapel',bow:true}
};
// Wardrobe records select shared silhouettes and details; animation never branches on clothing IDs.
Object.assign(WARDROBE,{
 stripedTee:{label:'Striped T-shirt',template:'short',neck:'round',pattern:'stripe'},
 raglan:{label:'Raglan tee',template:'short',neck:'round',panel:true},
 sportTee:{label:'Sports jersey',template:'short',neck:'v',pattern:'sport'},
 henley:{label:'Henley top',template:'long',neck:'henley'},
 turtleneck:{label:'Turtleneck',template:'long',neck:'high'},
 sweatshirt:{label:'Ribbed sweatshirt',template:'long',neck:'round',rib:true},
 zipHoodie:{label:'Zip-up hoodie',template:'long',neck:'hood',zip:true,pouch:true},
 bomber:{label:'Bomber jacket',template:'jacket',neck:'round',zip:true,rib:true,pocket:true},
 denimJacket:{label:'Denim jacket',template:'jacket',neck:'collar',buttons:true,doublePocket:true},
 waistcoat:{label:'Waistcoat',template:'sleeveless',neck:'lapel',buttons:true,pocket:true},
 blouse:{label:'Three-quarter blouse',template:'long',sleeve:.74,neck:'scoop',hem:1490,flare:15},
 camisole:{label:'Camisole',template:'sleeveless',neck:'scoop',hem:1400},
 wrapTop:{label:'Wrap blouse',template:'long',sleeve:.74,neck:'wrap',hem:1470,flare:20},
 dottedBlouse:{label:'Polka-dot blouse',template:'short',neck:'round',pattern:'dots',hem:1470},
 shiftDress:{label:'Short shift dress',template:'dress',hem:1750,flare:30,neck:'round'},
 sundress:{label:'Sleeveless sundress',template:'dress',sleeve:0,hem:1880,flare:105,neck:'scoop',belt:true},
 wrapDress:{label:'Wrap dress',template:'dress',sleeve:.74,hem:1930,flare:95,neck:'wrap',belt:true},
 maxiDress:{label:'Flowing maxi dress',template:'dress',sleeve:0,hem:2110,flare:125,neck:'scoop'},
 sweaterDress:{label:'Long-sleeve knit dress',template:'dress',sleeve:1,hem:1880,flare:30,neck:'high',rib:true},
 shirtDress:{label:'Belted shirt dress',template:'dress',sleeve:.74,hem:1920,flare:65,neck:'collar',buttons:true,belt:true},
 kurtaDress:{label:'Long kurta',template:'dress',sleeve:1,hem:2040,flare:35,neck:'henley',buttons:true},
 partyDress:{label:'Flared party dress',template:'dress',sleeve:.30,hem:1870,flare:145,neck:'round',belt:true,pattern:'dots'},
 floralDress:{label:'Daisy dress',template:'dress',sleeve:.46,hem:1950,flare:105,neck:'scoop',pattern:'flowers'}
});
Object.assign(WARDROBE,{
 linenTunic:{label:'Linen tunic',template:'tunic',neck:'henley',sleeve:.74,hem:1590},
 embroideredKurta:{label:'Embroidered kurta · South Asia',template:'tunic',neck:'henley',sleeve:1,hem:1770,trim:'embroidery'},
 bandCollar:{label:'Band-collar jacket',template:'jacket',neck:'high',buttons:true,trim:'piping'},
 happi:{label:'Happi-inspired jacket · Japan',template:'jacket',neck:'wrap',sleeve:.74,hem:1570,trim:'wideBand'},
 barong:{label:'Barong-inspired shirt · Philippines',template:'long',neck:'collar',buttons:true,trim:'embroidery',hem:1510},
 batik:{label:'Batik-inspired shirt · Indonesia',template:'short',neck:'collar',buttons:true,pattern:'diamonds'},
 dashiki:{label:'Dashiki-inspired top · West Africa',template:'short',neck:'v',hem:1530,flare:25,trim:'embroideredYoke'},
 breton:{label:'Breton striped top · France',template:'long',neck:'round',pattern:'stripe'},
 guayabera:{label:'Guayabera-inspired shirt · Latin America',template:'short',neck:'collar',buttons:true,doublePocket:true,trim:'pleats',hem:1510},
 huipil:{label:'Huipil-inspired blouse · Mexico',template:'short',sleeve:.74,neck:'scoop',hem:1500,flare:35,trim:'embroideredYoke'},
 alpacaKnit:{label:'Andean-inspired knit top',template:'long',neck:'round',trim:'geometricBand'},
 overshirt:{label:'Checked overshirt',template:'jacket',neck:'collar',buttons:true,pattern:'check',doublePocket:true},
 kaftan:{label:'Kaftan-inspired dress · North Africa',template:'dress',sleeve:1,neck:'v',hem:2090,flare:100,trim:'embroidery'},
 abaya:{label:'Abaya-inspired dress',template:'dress',sleeve:1,neck:'round',hem:2150,flare:85,trim:'piping'},
 aoDai:{label:'Áo dài-inspired tunic · Vietnam',template:'dress',sleeve:1,neck:'high',hem:2040,flare:30,trim:'piping'},
 hanbok:{label:'Hanbok-inspired dress · Korea',template:'dress',sleeve:1,neck:'wrap',hem:2010,flare:160,belt:true,trim:'wideBand'},
 yukata:{label:'Yukata-inspired robe · Japan',template:'dress',sleeve:.74,neck:'wrap',hem:2100,flare:80,belt:true,trim:'wideBand'},
 qipao:{label:'Qipao-inspired dress · China',template:'dress',sleeve:.3,neck:'high',hem:1900,flare:25,trim:'piping',pattern:'flowers'}
});
// Reference-inspired outfits reuse the same garment and arm rig.
Object.assign(WARDROBE,{
 kurtaChunni:{label:'Kurta with draped chunni',template:'tunic',neck:'round',sleeve:.74,hem:1790,flare:35,dupatta:true,trim:'embroidery',suggestedColour:'#487d80'},
 salwarChunni:{label:'Long kurta with chunni',template:'dress',neck:'round',sleeve:1,hem:1970,flare:50,dupatta:true,suggestedColour:'#a5647e'},
 sherwani:{label:'Sherwani · formal long coat',template:'tunic',neck:'high',sleeve:1,hem:1850,flare:22,buttons:true,trim:'piping',suggestedColour:'#70436e'},
 formalAchkan:{label:'Sikh formal achkan · embroidered',template:'tunic',neck:'high',sleeve:1,hem:1845,flare:28,trim:'formalBrocade',cuffTrim:'brocade',jutti:true,suggestedColour:'#284263',outfitDefaults:{bottom:'churidar',trouserColour:'#f1e5cf',shoeColour:'#77542d'}},
 punjabiVestKurta:{label:'Punjabi waistcoat & kurta',template:'tunic',hem:1800,flare:12,sleeve:1,sleeveColour:'#f3efe4',layeredVest:true,jutti:true,suggestedColour:'#b99a32'},
 nehruVest:{label:'Nehru waistcoat & shirt',template:'long',neck:'high',sleeveColour:'#f5f0e7',buttons:true,pocket:true,suggestedColour:'#bb9140'},
 suitTie:{label:'Business suit & tie',template:'jacket',neck:'lapel',tie:true,pocket:true,suggestedColour:'#364e62'},
 shirtTie:{label:'Shirt & tie',template:'long',neck:'collar',tie:true,buttons:true,suggestedColour:'#82acc0'},
 formalVest:{label:'Formal waistcoat & shirt',template:'long',neck:'lapel',sleeveColour:'#eef2f4',tie:true,buttons:true,suggestedColour:'#485d7d'},
 scrubs:{label:'Medical scrubs',template:'short',neck:'v',pocket:true,pouch:true,suggestedColour:'#58a88f'},
 labCoat:{label:'Lab coat & shirt',template:'tunic',neck:'lapel',hem:1730,flare:18,buttons:true,doublePocket:true,suggestedColour:'#e8edef'},
 utilityVest:{label:'Utility vest & T-shirt',template:'short',neck:'v',sleeveColour:'#3f4943',utility:true,suggestedColour:'#bf793d'},
 safetyVest:{label:'High-visibility vest & shirt',template:'short',neck:'v',sleeveColour:'#4a5d4d',safety:true,suggestedColour:'#b7ce45'},
 rolledShirt:{label:'Rolled-sleeve shirt',template:'long',sleeve:.74,neck:'collar',buttons:true,doublePocket:true,rolled:true,suggestedColour:'#5a8585'},
 suspenders:{label:'Shirt & suspenders',template:'long',neck:'collar',buttons:true,suspenders:true,suggestedColour:'#b45e55'}
});
Object.assign(WARDROBE,{
 anarkali:{label:'Anarkali gown · South Asia',template:'dress',sleeve:1,hem:2080,flare:140,neck:'round',trim:'embroidery',suggestedColour:'#8e3a52'},
 patialaSuit:{label:'Patiala suit with dupatta',template:'tunic',sleeve:.74,hem:1650,flare:30,neck:'round',dupatta:true,suggestedColour:'#3f7d8c'},
 phulkariKameez:{label:'Phulkari kameez · Punjab',template:'tunic',sleeve:1,hem:1750,flare:25,neck:'round',dupatta:true,trim:'embroidery',suggestedColour:'#c05a2e'}
});
const BOTTOMS={
 straight:{label:'Straight trousers',hip:183,knee:66,cuff:51},
 slim:{label:'Slim trousers',hip:171,knee:55,cuff:41},
 churidar:{label:'Churidar · fitted gathered trousers',hip:178,knee:57,cuff:40,ankleGather:true},
 jeans:{label:'Classic jeans',hip:185,knee:68,cuff:53,seams:true},
 chinos:{label:'Chinos',hip:180,knee:63,cuff:49,crease:true},
 wide:{label:'Wide-leg trousers',hip:203,knee:94,cuff:90},
 palazzo:{label:'Palazzo pants',hip:215,knee:108,cuff:106},
 joggers:{label:'Cuffed joggers',hip:189,knee:75,cuff:42,cuffed:true},
 cargo:{label:'Cargo trousers',hip:199,knee:80,cuff:60,cargo:true},
 leggings:{label:'Leggings',hip:165,knee:52,cuff:36},
 shorts:{label:'Casual shorts',hip:187,knee:66,cuff:51,length:245},
 bermuda:{label:'Bermuda shorts',hip:198,knee:74,cuff:56,length:360},
 pleatedSkirt:{label:'Pleated skirt',hip:183,knee:60,cuff:46,skirt:true,hem:1810,flare:95,pleats:true},
 maxiSkirt:{label:'Maxi skirt',hip:183,knee:60,cuff:46,skirt:true,hem:2110,flare:115},
 salwar:{label:'Salwar-inspired trousers · South Asia',hip:215,knee:104,cuff:37,cuffed:true,gathered:true},
 hakama:{label:'Hakama-inspired wide pants · Japan',hip:220,knee:112,cuff:108,crease:true},
};

function bottomProfile(){const p=BOTTOMS[state.bottom]||BOTTOMS.straight;return garmentDesign().template==='dress'&&p.skirt?BOTTOMS.leggings:p;}
// Hide the covered leg area using the actual curved hem, with an underlap.
// Clip in torso coordinates: legs have a separate length transform.
function garmentLegClipPath(seconds=0,view=cameraView){
 if(view==='profileLeft'){
  // The dress or skirt is painted over the legs. Keep the advancing knee
  // outside its hem visible, with an underlap from the waist to the floor.
  return 'M-1000 1360 H2254 V4000 H-1000Z';
 }
 const t=garmentTemplate(),b=bottomProfile(),skirt=b.skirt&&b.hem>t.hem;
 const hem=skirt?b.hem:t.hem,half=skirt?200+b.flare:218+t.flare;
 const turn=cameraDirections[view]||0,phase=seconds*Math.PI*2/1.2;
 const sway=12*Math.sin(phase),flutter=5*Math.sin(phase*2);
 const project=x=>{const p=bodyCameraX(bodyShapeX(x,hem),turn);return p+sway+(p-627)*.035*(1-Math.cos(phase*2));};
 const left=project(627-half),right=project(627+half),middle=project(627);
 const y=hem-18+flutter,curve=skirt?24:20;
 // Bound both sides of the opening. A full-width horizontal clip cuts a
 // rectangular shelf into the swinging thigh outside a narrow kurta.
 const inset=5;
 return `M${left+inset} ${y} Q${middle} ${y+curve} ${right-inset} ${y} C${right-inset} ${y+75} ${right+70} ${y+240} ${right+180} ${y+370} L2254 4000 H-1000 L${left-180} ${y+370} C${left-70} ${y+240} ${left+inset} ${y+75} ${left+inset} ${y}Z`;

}
function bottomSkirtSvg(){
 const p=bottomProfile();if(!p.skirt)return '';
 const h=p.hem,w=200+p.flare,c=state.trouserColour;
 let art=rigFill(`M438 1425 Q627 1408 816 1425 L${627+w} ${h} Q627 ${h+24} ${627-w} ${h}Z`,c);
 art+=rigFill('M438 1425 Q627 1408 816 1425 L820 1453 Q627 1437 434 1453Z',bodyShade(c,.1));
 if(p.pleats)for(const x of [-150,-75,0,75,150])art+=rigDetail(`M${627+x} 1462 L${627+x*1.4} ${h-20}`,2.5);
 return art+rigDetail(`M${627-w+8} ${h-13} Q627 ${h+9} ${627+w-8} ${h-13}`,3);
}
function bottomDetailsSvg(p=bottomProfile()){
 if(p.skirt)return '';
 let art='';
 if(p.cargo)art+=rigFill('M118 133 L167 139 L165 237 L116 232Z',bodyShade(state.trouserColour,.08))+rigDetail('M118 133 L167 139 L165 237 L116 232Z M118 157 L166 164',3);
 if(p.seams)art+=rigDetail('M158 10 Q166 130 149 324',2.5);
 if(p.crease)art+=rigDetail('M104 40 L108 312',2);
 return art;
}

function garmentDesign(id=state.shirt){return WARDROBE[id]||WARDROBE.crew;}
function garmentTemplate(id=state.shirt){const d=garmentDesign(id);return {...GARMENT_TEMPLATES[d.template],...d};}

function rigCloth(){return state.shirtColour||'#829bc5';}
function rigFill(d,c=rigCloth()){return `<path d="${d}" fill="${c}" stroke="none"/>`;}
function bodyShade(colour,amount=.14){
 if(!/^#[0-9a-f]{6}$/i.test(colour))return colour;
 return '#'+[1,3,5].map(i=>Math.round(parseInt(colour.slice(i,i+2),16)*(1-amount)).toString(16).padStart(2,'0')).join('');
}
function rigDetail(d,w=4){return `<path d="${d}" fill="none" stroke="#161011" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;}
function garmentBodiceSvg(){
 const d=garmentDesign(),t=garmentTemplate(),hem=t.hem,half=218+t.flare;
 const opening=d.neck==='wrap'?'L627 1130 L542 1005':d.neck==='v'?'L627 1120 L542 1005':d.neck==='scoop'?'Q627 1140 542 1005':'Q627 1080 542 1005';
 // The shoulder slopes out from the neck. Each side passes through an
 // underarm and waist before flaring into the garment-specific hem.
 const waist=t.template==='tunic'||t.template==='dress'?192:t.template==='jacket'?212:204;
 const side=(sign,reverse=false)=>{
  const x=width=>627+sign*width,waistY=1210+(hem-1210)*.39;
  if(reverse)return `C${x(half)} ${hem-50} ${x(waist)} ${waistY+64} ${x(waist)} ${waistY} C${x(waist)} ${waistY-36} ${x(195)} 1236 ${x(201)} 1194`;
  return `C${x(195)} 1236 ${x(waist)} ${waistY-36} ${x(waist)} ${waistY} C${x(waist)} ${waistY+64} ${x(half)} ${hem-50} ${x(half)} ${hem}`;
 };
 const left=side(-1),right=side(1,true);
 const body=`M542 1005 C499 1012 434 1017 381 1027 Q347 1032 330 1061 Q326 1069 325 1080 Q370 1142 426 1194 ${left} Q627 ${hem+28} ${627+half} ${hem} ${right} Q884 1142 929 1080 Q928 1069 924 1061 Q907 1032 873 1027 C820 1017 755 1012 712 1005 ${opening}Z`;
 if(d.layeredVest)return punjabiVestKurtaSvg(hem,half);
 let a=rigFill('M551 823 H703 C699 888 695 939 699 966 Q701 990 724 1008 L710 1128 H544 L530 1008 Q553 989 555 966 C559 938 555 886 551 823Z','url(#skinFill)')+rigFill(body);
 if(t.template==='dress'||t.template==='tunic'){
  // Soft side shadow and light panel give the long garment volume; clipped to the bodice.
  a+=`<defs><clipPath id="dressDepthClip"><path d="${body}"/></clipPath></defs><g clip-path="url(#dressDepthClip)">`+
   `<path d="M${627-half} 1000 C${627-half+42} 1200 ${627-half+30} ${hem-160} ${627-half+72} ${hem} L${627-half} ${hem}Z" fill="${bodyShade(rigCloth(),.16)}" opacity=".5"/>`+
   `<path d="M${627+half-16} 1040 C${627+half-58} 1240 ${627+half-40} ${hem-200} ${627+half-72} ${hem} L${627+half} ${hem} L${627+half} 1040Z" fill="#ffffff" opacity=".07"/>`+
   `</g>`;
 }
 if(d.pattern==='stripe'){
  a+=`<defs><clipPath id="rigGarmentClip"><path d="${body}"/></clipPath></defs><g clip-path="url(#rigGarmentClip)">`;
  for(let y=1110;y<hem;y+=75)a+=`<path d="M300 ${y} H950" stroke="#fffdfa" stroke-width="21" opacity=".65"/>`;a+='</g>';
 }
 a+=rigDetail(`M542 1005 ${opening==='L627 1120 L542 1005'?'L627 1120 L712 1005':d.neck==='scoop'?'Q627 1140 712 1005':'Q627 1080 712 1005'}`);
 if(d.neck==='collar')a+=rigFill('M539 991 L627 1063 L576 1092 L515 1011Z')+rigFill('M715 991 L627 1063 L678 1092 L739 1011Z')+rigDetail('M539 991 L627 1063 L576 1092 L515 1011 M715 991 L627 1063 L678 1092 L739 1011');
 if(d.neck==='hood')a+=rigFill('M522 1006 C493 978 505 939 536 943 Q585 951 627 1056 Q669 951 718 943 C749 939 761 978 732 1006 L681 1057 L627 1056 L573 1057Z')+rigDetail('M522 1006 C493 978 505 939 536 943 Q585 951 627 1056 Q669 951 718 943 C749 939 761 978 732 1006 M578 1075 V1200 M676 1075 V1200');
 if(d.neck==='lapel')a+=rigFill(`M542 1005 L627 1120 L712 1005 L693 ${Math.min(1454,hem-14)} H561Z`,'#fffdfa')+rigFill('M520 993 L547 998 L627 1157 L551 1115 L566 1075Z')+rigFill('M734 993 L707 998 L627 1157 L703 1115 L688 1075Z')+rigDetail('M520 993 L547 998 L627 1157 L551 1115 L566 1075 M734 993 L707 998 L627 1157 L703 1115 L688 1075');
 if(d.trim||['diamonds','check'].includes(d.pattern)){
  a+=`<defs><clipPath id="regionalTrim"><path d="${body}"/></clipPath></defs><g clip-path="url(#regionalTrim)">`;
  const accent=bodyShade(rigCloth(),.33),gold='#e7c57c';
  if(d.trim==='piping')a+=`<path d="M546 1009 Q627 1085 708 1009 M642 1065 V${hem-25}" fill="none" stroke="${gold}" stroke-width="7"/>`;
  if(d.trim==='formalBrocade')a+=formalBrocadeSvg(hem,half);
  if(d.trim==='wideBand')a+=rigFill(`M530 995 L657 1140 L740 1000 L766 1010 L658 1183 L504 1010Z`,accent)+rigFill('M414 1350 H840 V1413 H414Z',accent);
  if(d.trim==='pleats')for(const x of [499,514,529,725,740,755])a+=rigDetail(`M${x} 1080 V${hem-35}`,2);
  if(d.trim==='embroidery'){
   a+=rigFill(`M591 1040 H665 V${Math.min(1270,hem-60)} H591Z`,bodyShade(rigCloth(),.10));
   for(let y=1090;y<Math.min(1270,hem-60);y+=34)a+=`<path d="M610 ${y} L627 ${y+13} L644 ${y} L627 ${y-13}Z" fill="none" stroke="${gold}" stroke-width="3"/>`;
   a+=`<path d="M${627-half+8} ${hem-28} Q627 ${hem-10} ${627+half-8} ${hem-28}" fill="none" stroke="${gold}" stroke-width="6"/>`;
  }
  if(d.trim==='embroideredYoke'){
   a+=rigFill('M510 1010 Q627 1130 744 1010 L765 1110 Q627 1220 489 1110Z',accent);
   for(let x=495;x<760;x+=36)a+=`<path d="M${x} 1092 L${x+14} 1075 L${x+28} 1092 L${x+14} 1109Z" fill="${gold}"/>`;
  }
  if(d.trim==='geometricBand'){
   a+=rigFill('M365 1110 H890 V1204 H365Z',accent);
   for(let x=390;x<890;x+=65)a+=`<path d="M${x} 1189 L${x+28} 1127 L${x+56} 1189Z" fill="none" stroke="${gold}" stroke-width="6"/>`;
  }
  if(d.pattern==='diamonds')for(let y=1110;y<hem-25;y+=85)for(let x=430;x<850;x+=75)a+=`<path d="M${x} ${y-15} L${x+13} ${y} L${x} ${y+15} L${x-13} ${y}Z" fill="${gold}" opacity=".8"/>`;
  if(d.pattern==='check'){for(let y=1110;y<hem;y+=66)a+=`<path d="M350 ${y} H920" stroke="${accent}" stroke-width="20" opacity=".6"/>`;for(let x=410;x<900;x+=70)a+=`<path d="M${x} 1000 V${hem}" stroke="${accent}" stroke-width="15" opacity=".5"/>`;}
  a+='</g>';
 }
 if(d.panel)a+=rigDetail('M545 1007 L407 1195 M709 1007 L847 1195',4);
 if(d.rib)a+=rigDetail(`M${627-half+12} ${hem-31} Q627 ${hem-12} ${627+half-12} ${hem-31}`,4);
 if(d.neck==='high')a+=rigFill('M542 1005 V948 Q627 925 712 948 V1005 Q627 1080 542 1005Z')+rigDetail('M542 948 Q627 971 712 948 M542 1005 Q627 1030 712 1005',3);
 if(d.trim==='formalBrocade')a+=formalAchkanCollarSvg();
 if(d.neck==='henley')a+=rigDetail('M608 1053 V1165 H646 V1053',3)+rigDetail('M627 1080 V1084 M627 1120 V1124',5);
 if(d.neck==='wrap')a+=rigDetail(`M542 1005 L735 ${Math.min(1390,hem-30)} M712 1005 L627 1130`,3);
 if(d.zip) a+=rigDetail(`M627 1063 V${hem-27}`,4)+rigFill('M619 1130 H635 V1153 H619Z',bodyShade(rigCloth(),.35));
 if(d.doublePocket)a+=rigDetail('M455 1118 H522 V1191 Q487 1207 455 1191Z M455 1134 H522 M733 1118 H800 V1191 Q766 1207 733 1191Z M733 1134 H800',3);
 if(d.pattern==='sport')a+=rigFill('M527 1160 H727 V1200 H527Z','#fffaf0')+rigDetail('M608 1225 V1290 M635 1225 V1290',8);
 if(['dots','flowers'].includes(d.pattern)){a+=`<defs><clipPath id="wardrobePattern"><path d="${body}"/></clipPath></defs><g clip-path="url(#wardrobePattern)" fill="#fff5de" opacity=".8">`;for(let y=1125;y<hem-25;y+=100)for(let x=430;x<850;x+=100){if(d.pattern==='dots')a+=`<circle cx="${x+(y%200?30:0)}" cy="${y}" r="8"/>`;else{for(const [dx,dy] of [[-9,0],[9,0],[0,-9],[0,9]])a+=`<circle cx="${x+dx}" cy="${y+dy}" r="7"/>`;a+=`<circle cx="${x}" cy="${y}" r="4" fill="#e6bb55"/>`;}}a+='</g>';}
 if(d.buttons){a+=rigDetail(`M627 1060 V${hem-25}`,3);for(let y=1100;y<hem-30;y+=65)a+=`<circle cx="641" cy="${y}" r="4" fill="#161011"/>`;}
 if(d.pocket)a+=rigDetail('M735 1120 H804 V1190 Q769 1210 735 1190Z M735 1134 H804');
 if(d.pouch)a+=rigDetail('M531 1294 Q627 1287 723 1294 L746 1389 Q627 1400 508 1389Z');
 if(d.belt)a+=rigDetail('M414 1380 Q627 1401 840 1380',10);
 if(d.tie)a+=rigFill('M608 1062 H646 L650 1090 L627 1112 L604 1090Z','#bd8440')+rigFill('M618 1103 H636 L653 1290 L627 1322 L601 1290Z','#bd8440')+rigDetail('M618 1103 H636 L653 1290 L627 1322 L601 1290Z',2.5);
 if(d.utility){a+=rigFill('M593 1060 H660 V1430 H593Z','#39443b')+rigDetail('M451 1190 H550 V1280 H451Z M704 1190 H803 V1280 H704Z M451 1340 H550 V1412 H451Z M704 1340 H803 V1412 H704Z',4);}
 if(d.safety)a+=rigFill('M464 1023 H501 V1434 H464Z','#ececc7')+rigFill('M753 1023 H790 V1434 H753Z','#ececc7')+rigFill('M415 1270 H839 V1305 H415Z M411 1380 H843 V1414 H411Z','#ececc7');
 if(d.suspenders)a+=rigFill('M475 1020 L513 1029 L548 1433 H517Z M779 1020 L741 1029 L706 1433 H737Z','#423a36')+rigFill('M513 1400 H549 V1433 H513Z M705 1400 H741 V1433 H705Z','#c5a467');
 if(d.dupatta&&state.headwear!=='chunni'){
  const scarf=bodyShade(rigCloth(),.25),gold='#e6ca8c',end=Math.min(hem-36,1850);
  // Two fabric ends hang over the bodice; the loose chest drape joins both shoulders.
  a+=rigFill(`M400 1010 Q433 991 479 1026 L481 ${end-18} Q448 ${end+1} 408 ${end-10} L422 1120Z`,scarf);
  a+=rigFill(`M786 1022 Q821 993 853 1012 L825 ${end-170} Q795 ${end-156} 761 ${end-170} L774 1122Z`,scarf);
  a+=rigFill('M401 1010 Q437 994 472 1018 Q625 1191 791 1018 Q823 997 853 1012 L837 1070 Q631 1259 418 1070Z',scarf);
  a+=`<path d="M420 1065 Q630 1242 834 1065 M427 1134 L424 ${end-32} M794 1137 L782 ${end-189}" fill="none" stroke="${gold}" stroke-width="7" stroke-linecap="round"/>`;
  a+=rigDetail(`M425 ${end-25} L466 ${end-30} M775 ${end-186} L814 ${end-186}`,3);
 }
 if(d.bow)a+=rigFill('M616 1060 L574 1038 V1088 L616 1076 H638 L680 1088 V1038 L638 1060Z','#161011');
 if(t.hem<1500)a+=rigFill(`M${627-half} ${hem-18} Q627 ${hem-3} ${627+half} ${hem-18} L${627+half} ${hem} Q627 ${hem+20} ${627-half} ${hem}Z`,bodyShade(rigCloth(),.09));
 return a+rigDetail(`M426 1194 ${left} Q627 ${hem+28} ${627+half} ${hem} ${right}`,4)+rigDetail(`M${627-half+5} ${hem-15} Q627 ${hem+11} ${627+half-5} ${hem-15}`,3);
}
// Sleeveless tops draw the near arm over the bodice, hiding one shoulder strap.
// These matching caps restore a symmetric strap over both shoulders.
function sleevelessStrapsSvg(){
 const c=rigCloth();
 return rigFill('M542 1005 C499 1012 434 1017 381 1027 Q347 1032 330 1061 Q352 1096 384 1116 Q470 1058 542 1042Z',c)+
  rigFill('M712 1005 C755 1012 820 1017 873 1027 Q907 1032 924 1061 Q902 1096 870 1116 Q784 1058 712 1042Z',c);
}
function shoulderChunniSvg(){
 if(state.headwear!=='chunni')return '';
 const cloth=state.headwearColour,shade=bodyShade(cloth,.18),deep=bodyShade(cloth,.3);
 // A full-length dupatta continues from the head, settles over both shoulders,
 // and falls in broad, unequal panels along the kameez to knee height.
 // Its long folds share the garment's bend and walking deformation.
 const drape='M346 1010 C373 976 422 958 469 977 C518 995 557 1049 616 1069 C679 1090 739 1067 785 1019 C812 990 849 975 879 997 C901 1016 903 1055 891 1106 C866 1190 851 1326 856 1496 C861 1681 884 1840 905 1931 Q819 1970 720 1935 C707 1774 712 1584 738 1430 L765 1282 C659 1293 544 1254 454 1173 C435 1321 433 1518 451 1748 Q394 1772 338 1745 C343 1567 356 1324 377 1135 Q342 1107 335 1076 Q330 1039 346 1010Z';
 return '<g data-chunni-shoulders="">'+coveringShape(drape,cloth,6)+
  rigFill('M347 1014 Q370 989 398 987 C376 1045 403 1119 454 1173 C435 1321 433 1518 451 1748 Q427 1759 412 1759 C403 1578 408 1345 419 1184 C369 1140 339 1084 347 1014Z',shade)+
  rigFill('M875 1003 C898 1026 896 1060 885 1110 C860 1242 837 1378 844 1544 C850 1717 878 1876 893 1936 Q874 1944 854 1949 C818 1809 812 1662 817 1521 C820 1322 862 1158 875 1003Z',shade)+
  rigFill('M462 1090 C552 1162 682 1229 793 1197 L765 1282 C661 1288 545 1248 454 1173Z',bodyShade(cloth,.08))+
  `<path d="M453 1021 C511 1064 555 1111 614 1131 Q696 1164 776 1108 M395 1221 C378 1396 370 1587 374 1715 M797 1335 C769 1517 773 1754 803 1900" fill="none" stroke="#fff7e9" stroke-opacity=".15" stroke-width="13" stroke-linecap="round"/>`+
  coveringLines('M409 1058 C462 1158 625 1283 779 1256 C742 1450 722 1694 735 1918 Q817 1951 888 1920 M352 1728 Q393 1750 437 1732',deep,12)+
  coveringLines('M409 1058 C462 1158 625 1283 779 1256 C742 1450 722 1694 735 1918 Q817 1951 888 1920 M352 1728 Q393 1750 437 1732',chunniTrim,6).replace('<path','<path data-chunni-edge="near"')+
  coveringLines('M869 1058 C860 1148 832 1319 833 1494 C834 1660 859 1836 888 1920',deep,11)+
  coveringLines('M869 1058 C860 1148 832 1319 833 1494 C834 1660 859 1836 888 1920',chunniTrim,6).replace('<path','<path data-chunni-edge="far"')+
  coveringLines('M467 1051 C532 1112 592 1169 687 1176 M478 1116 C580 1197 679 1227 771 1208 M399 1192 C377 1374 370 1558 376 1692 M820 1304 C796 1493 799 1730 834 1906 M841 1565 Q846 1762 873 1882',shade,5)+
  coveringLines('M504 1174 L511 1168 L518 1176 L511 1182Z M566 1212 L573 1206 L580 1214 L573 1220Z M636 1237 L643 1231 L650 1239 L643 1245Z M708 1249 L715 1243 L722 1251 L715 1257Z',chunniTrim,2.6)+
  coveringLines('M351 1750 L349 1763 M371 1757 L370 1770 M393 1760 L393 1773 M415 1759 L416 1772 M438 1753 L440 1766 M733 1941 L732 1955 M761 1949 L761 1963 M790 1954 L791 1968 M820 1954 L822 1968 M850 1950 L853 1964 M880 1940 L884 1954',chunniTrim,3.5)+'</g>';
}
// Separate kurta and waistcoat hems retain the silhouette during cloth motion.
function punjabiVestKurtaSvg(hem,half){
 const cream=garmentTemplate().sleeveColour;
 const kurta=`M542 1005 Q627 1055 712 1005 L866 1070 L${627+half} ${hem} Q627 ${hem+32} ${627-half} ${hem} L388 1070Z`;
 const vest='M542 1005 Q627 1070 712 1005 Q804 982 866 1024 L827 1215 L857 1485 Q768 1514 650 1505 L627 1418 L605 1505 Q486 1514 397 1485 L427 1215 L388 1024 Q450 982 542 1005Z';
 let art=rigFill('M535 830 H715 V1030 H535Z','url(#skinFill)')+rigFill(kurta,cream)+rigDetail(`M${627-half} ${hem} Q627 ${hem+32} ${627+half} ${hem} M414 1640 L405 1770 M840 1640 L849 1770`,4)+rigFill(vest)+rigDetail(vest,5)+rigDetail('M627 1060 V1418 M722 1120 H797 V1185 Q759 1206 722 1185Z M722 1133 H797',3);
 for(let y=1110;y<1430;y+=65)art+=`<circle cx="642" cy="${y}" r="4" fill="#30291c"/>`;
 return art;
}


// Formal achkan embroidery remains in the same moving bodice and cuff
// coordinate spaces as the rest of the wardrobe. No static arm overlays.
function formalGoldLine(d,w=3,opacity=1,colour='#ddbb76'){
 return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function formalLeaf(x,y,side=1,scale=1){
 const sx=v=>Number((x+v*side*scale).toFixed(2)),sy=v=>Number((y+v*scale).toFixed(2));
 const d=`M${sx(0)} ${sy(0)} Q${sx(13)} ${sy(-22)} ${sx(27)} ${sy(-19)} Q${sx(25)} ${sy(-4)} ${sx(0)} ${sy(0)}Z`;
 return `<path d="${d}" fill="#d8b773" opacity=".72"/>`+formalGoldLine(`M${sx(0)} ${sy(0)} Q${sx(12)} ${sy(-11)} ${sx(22)} ${sy(-16)}`,1.7,.88,'#f0d5a0');
}
function formalBrocadeSvg(hem,half){
 const c=rigCloth(),deep=bodyShade(c,.20);
 let a=rigFill(`M589 1024 H665 L666 ${hem+28} H588Z`,deep);
 // Small tone-on-tone woven motifs, rather than large symbols or jewellery.
 for(let y=1160;y<hem-65;y+=100){
  const offset=(Math.round((y-1160)/100)%2)*18;
  for(const x of [477+offset,539+offset,716-offset,778-offset]){
   a+=formalGoldLine(`M${x} ${y-10} Q${x+7} ${y} ${x} ${y+10} Q${x-7} ${y} ${x} ${y-10}Z`,2,.23,'#e1c286');
  }
 }
 a+=formalGoldLine(`M591 1039 L591 ${hem+15} M663 1039 L663 ${hem+15}`,5,.95);
 a+=formalGoldLine(`M597 1055 V${hem+10} M657 1055 V${hem+10}`,2,.9,'#f1d69e');
 a+=formalGoldLine(`M627 1037 V${hem+14}`,2.8,.7,'#17181c');
 for(let y=1093;y<hem-50;y+=61){
  a+=`<circle cx="627" cy="${y}" r="10" fill="#9d7841"/><circle cx="627" cy="${y-1}" r="7.5" fill="#ddbd77"/><circle cx="625" cy="${y-3}" r="2.7" fill="#fff0bd" opacity=".85"/>`;
  a+=formalGoldLine(`M609 ${y-17} Q614 ${y-7} 609 ${y+4} Q604 ${y+14} 609 ${y+24} M645 ${y-17} Q640 ${y-7} 645 ${y+4} Q650 ${y+14} 645 ${y+24}`,2.5,.85);
 }
 // Fine floral embroidery follows the curved hem and is clipped to the coat.
 const l=627-half,r=627+half;
 a+=rigFill(`M${l-10} ${hem-65} Q627 ${hem-35} ${r+10} ${hem-65} L${r+10} ${hem+18} Q627 ${hem+42} ${l-10} ${hem+18}Z`,deep);
 a+=formalGoldLine(`M${l} ${hem-64} Q627 ${hem-36} ${r} ${hem-64} M${l} ${hem-11} Q627 ${hem+16} ${r} ${hem-11}`,5,.98);
 for(let x=l+23;x<r-10;x+=39){
  const arc=1-Math.pow((x-627)/half,2),y=hem-27+12*arc;
  a+=formalLeaf(x,y,1,.7)+formalLeaf(x+20,y+4,-1,.56);
  a+=formalGoldLine(`M${x} ${y+3} Q${x+12} ${y-6} ${x+31} ${y+2}`,2,.86);
 }
 return a;
}
function formalAchkanCollarSvg(){
 let a=formalGoldLine('M544 950 Q627 974 710 950 M544 1003 Q627 1028 710 1003',4.5,.95);
 for(let x=562;x<=692;x+=21){
  const y=984+7*(1-Math.abs(x-627)/80);
  a+=formalGoldLine(`M${x-5} ${y} L${x} ${y-8} L${x+5} ${y} L${x} ${y+8}Z`,2.7,.88);
 }
 return a;
}
function formalAchkanCuffSvg(fore,cloth){
 let a=rigFill(`M-39 ${fore-62} Q0 ${fore-56} 39 ${fore-62} L35 ${fore-5} Q0 ${fore+3} -35 ${fore-5}Z`,bodyShade(cloth,.18));
 a+=formalGoldLine(`M-38 ${fore-59} Q0 ${fore-51} 38 ${fore-59} M-34 ${fore-9} Q0 ${fore-1} 34 ${fore-9}`,4,.96);
 for(let x=-24;x<=24;x+=16){
  a+=formalGoldLine(`M${x-5} ${fore-34} L${x} ${fore-43} L${x+5} ${fore-34} L${x} ${fore-25}Z`,2.5,.95);
 }
 return a;
}

// Left-facing construction. The chest and front closures sit ahead of the
// shoulder socket. Keep hems at the same height as the trouser occlusion.
function leftProfileBodiceSvg(){
 const t=garmentTemplate(),hem=t.hem,front=420-t.flare,back=800+t.flare;
 const neck='M552 825 Q602 858 681 829 L678 963 Q686 993 720 1014 L656 1082 L514 1036 Q553 989 552 948Z';
 const outline=`M544 989 Q584 1027 668 997 Q747 994 776 1050 C809 1144 775 1248 770 1301 Q769 1371 ${back} ${hem} Q626 ${hem+25} ${front} ${hem} Q452 1336 444 1250 Q407 1184 425 1122 Q452 1039 544 989Z`;
 let art=rigFill(neck,'url(#skinFill)')+rigFill(outline)+rigDetail('M544 989 Q584 1027 668 997',4);
 if(t.buttons){
  art+=rigDetail(`M541 1000 Q421 1120 445 1217 L${front+20} ${hem-16}`,3);
  for(let i=0;i<4;i++)art+=`<circle cx="${[479,453,445,439][i]}" cy="${1075+i*77}" r="5" fill="${bodyShade(rigCloth(),.50)}"/>`;
 }
 if(t.neck==='collar')art+=rigFill('M538 982 Q583 1016 661 982 L639 1026 L549 1060 L519 1011Z',bodyShade(rigCloth(),.12))+rigDetail('M519 1011 L549 1060 L639 1026',4);
 if(t.neck==='hood')art+=rigFill('M541 998 Q610 1007 681 958 Q754 928 788 988 Q805 1025 762 1078 Q691 1073 654 1027 Q594 1039 541 1011Z',bodyShade(rigCloth(),.12))+rigDetail('M541 1008 Q649 1044 724 986 M520 1029 L494 1134',5);
 if(t.pouch)art+=rigDetail('M448 1298 L493 1290 Q503 1335 531 1363 L522 1398 L423 1401',4);
 if(t.belt)art+=rigDetail('M442 1340 Q598 1361 775 1343',11);
 return art+rigDetail(`M${front+4} ${hem-18} Q627 ${hem+7} ${back-3} ${hem-18}`,3);
}

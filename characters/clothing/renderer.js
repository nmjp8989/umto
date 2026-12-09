'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
const GARMENT_TEMPLATES={
 sleeveless:{sleeve:0,hem:1435,flare:0},short:{sleeve:.46,hem:1435,flare:0},
 long:{sleeve:1,hem:1435,flare:0},jacket:{sleeve:1,hem:1470,flare:18},
 tunic:{sleeve:1,hem:1640,flare:45},dress:{sleeve:.38,hem:1900,flare:100}
};
const WARDROBE={
 crew:{label:'Classic sweater',template:'long',neck:'round'},
 playsuit:{label:'Soft playsuit',template:'long',neck:'round',hem:1515,flare:-14,outfitDefaults:{bottom:'joggers'},suggestedColour:'#79b9aa'},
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
 wovenKameez:{label:'Woven Punjabi kameez',template:'tunic',neck:'round',sleeve:1,hem:1845,flare:33,kameez:true,wovenSuit:true,jutti:true,suggestedColour:'#487d80',outfitDefaults:{bottom:'salwar'}},
 kurtaChunni:{label:'Kurta with draped chunni',template:'tunic',neck:'round',sleeve:.74,hem:1790,flare:35,dupatta:true,kameez:true,jutti:true,trim:'embroidery',suggestedColour:'#487d80'},
 salwarChunni:{label:'Long kurta with chunni',template:'dress',neck:'round',sleeve:1,hem:1970,flare:41,dupatta:true,kameez:true,jutti:true,trim:'embroidery',suggestedColour:'#a5647e'},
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
 phulkariKameez:{label:'Phulkari kameez · Punjab',template:'tunic',sleeve:1,hem:1750,flare:25,neck:'round',dupatta:true,trim:'embroidery',suggestedColour:'#c05a2e'},
 patialaShahiDress:{label:'Patiala Shahi suit · Punjabi',template:'dress',neck:'round',sleeve:.74,hem:1690,flare:42,dupatta:true,kameez:true,jutti:true,trim:'gotaPatti',suggestedColour:'#b83a5b',outfitDefaults:{bottom:'salwar',trouserColour:'#f3e5c7',shoeColour:'#8a4d2b'}},
 phulkariBridalSuit:{label:'Phulkari Bagh suit · Punjab',template:'dress',neck:'round',sleeve:1,hem:1920,flare:46,dupatta:true,kameez:true,jutti:true,trim:'phulkariBagh',suggestedColour:'#c43c32',outfitDefaults:{bottom:'salwar',trouserColour:'#f5e7c8',shoeColour:'#8d592b'}},
 kalidarAnarkali:{label:'Kalidar Anarkali · Punjabi',template:'dress',neck:'scoop',sleeve:1,hem:2060,flare:155,belt:true,dupatta:true,jutti:true,trim:'kalidarGota',suggestedColour:'#286b64',outfitDefaults:{bottom:'churidar',trouserColour:'#f0dfbe',shoeColour:'#8a5d2e'}},
 punjabiSharara:{label:'Punjabi Sharara suit',template:'dress',neck:'round',sleeve:.74,hem:1665,flare:54,dupatta:true,kameez:true,jutti:true,trim:'gotaPatti',suggestedColour:'#7b3b6e',outfitDefaults:{bottom:'palazzo',trouserColour:'#e9be58',shoeColour:'#8a542a'}},
 punjabiLehenga:{label:'Punjabi Lehenga choli',template:'dress',neck:'scoop',sleeve:.38,hem:2100,flare:165,dupatta:true,jutti:true,trim:'lehengaPanel',suggestedColour:'#a6324d',outfitDefaults:{bottom:'leggings',trouserColour:'#a6324d',shoeColour:'#945f2c'}},
 punjabiCottonSuit:{label:'Everyday Punjabi cotton suit',template:'dress',neck:'henley',sleeve:.74,hem:1840,flare:36,dupatta:true,kameez:true,jutti:true,pattern:'flowers',trim:'piping',suggestedColour:'#4b857e',outfitDefaults:{bottom:'salwar',trouserColour:'#f7f1e3',shoeColour:'#7c5334'}}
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
// Share the shirt's hem landmarks between the trouser waist and its clip.
function garmentWaistFit(view=artworkView(),seconds=0,weight=1,kneeReach=0){
 const t=garmentTemplate();
 if(t.hem>=1535||bottomProfile().skirt)return null;
 const profile=useSideBodice(view),project=bodySurfaceProjection(view),h=t.hem;
 const half=218+t.flare;
 const cut=profile?sideGarmentCut(t,state.shirt):{front:627-half,back:627+half};
 const phase=seconds*Math.PI*2/1.2,sway=12*Math.sin(phase)*weight;
 const progress=UmtoMotion.clamp((h-1400)/Math.max(120,h-1400));
 const swing=x=>x+progress*(sway+(x-627)*.035*weight*(1-Math.cos(phase*2)))
  -UmtoMotion.smooth((h-1450)/270)*UmtoMotion.clamp((690-x)/280)*kneeReach*.78;
 const y=h+5*Math.sin(phase*2)*weight*progress;
 const a=swing(project(cut.front,h))+4,b=swing(project(cut.back,h))-4;
 return {a,b,y,center:swing(project(627,h)),profile};
}
function garmentWaistBridge(fit){
 const {a,b,y,center}=fit;
 if(!fit.profile){
  const top=Math.min(y-24,1430);
  return `M${a+12} ${top} Q${center} ${top+12} ${b-12} ${top}
   C${b} ${top+14} ${b+2} ${y+22} ${b} ${y+56}
   C${b-2} ${y+99} ${b-25} ${y+146} ${b-52} ${y+166}
   C${center+65} ${y+191} ${center+34} ${y+204} ${center} ${y+204}
   C${center-34} ${y+204} ${center-65} ${y+191} ${a+52} ${y+166}
   C${a+25} ${y+146} ${a+2} ${y+99} ${a} ${y+56}
   C${a-2} ${y+22} ${a} ${top+14} ${a+12} ${top}Z`;
 }
 const middle=(a+b)/2;
 // Continue the cloth edge into the hip and bury the tapered end in the thighs.
 return `M${a+12} ${y-24} Q${middle} ${y-10} ${b-12} ${y-24}
  C${b-3} ${y-12} ${b} ${y+24} ${b+2} ${y+61}
  C${b+6} ${y+109} ${b-10} ${y+140} ${b-37} ${y+179}
  Q${middle} ${y+208} ${a+51} ${y+169}
  C${a+18} ${y+137} ${a+7} ${y+86} ${a+5} ${y+59}
  C${a+3} ${y+25} ${a-1} ${y-12} ${a+12} ${y-24}Z`;
}
// Hide the covered leg area using the actual curved hem, with an underlap.
// Clip in torso coordinates: legs have a separate length transform.
function garmentLegClipPath(seconds=0,view=artworkView(),weight=1,fit=garmentWaistFit(view,seconds,weight)){
 if(fit){
  const {a,b,y}=fit,center=(a+b)/2;
  return `M${a+8} ${y-26} Q${center} ${y-14} ${b-8} ${y-26}
   C${b} ${y-12} ${b+1} ${y+36} ${b+5} ${y+78}
   C${b+9} ${y+146} ${b+57} ${y+203} ${b+146} ${y+277}
   L2254 4000 H-1000 L${a-174} ${y+277}
   C${a-55} ${y+203} ${a+4} ${y+146} ${a+3} ${y+78}
   C${a+2} ${y+26} ${a-1} ${y-12} ${a+8} ${y-26}Z`;
 }
 if(view==='profileLeft'){
  const t=garmentTemplate(),cut=sideGarmentCut(t,state.shirt),short=t.hem<1535,longFlared=cut.flared&&t.hem>=1850;
  const phase=seconds*Math.PI*2/1.2,project=bodySurfaceProjection(view);
  const y=(short?t.hem-20:longFlared?t.hem-36:1390)+5*Math.sin(phase*2);
  const sway=short||longFlared?12*Math.sin(phase):0;
  const front=project(short||longFlared?cut.front:cut.waistFront,y)+sway+15;
  const back=project(short||longFlared?cut.back:cut.backWaist,y)+sway-21;
  // The waist opening starts inside the garment and rounds into the hip.
  // Free the knees below it so stepping does not shear the leg silhouette.
  return `M${front+20} ${y} Q${(front+back)/2} ${y+12} ${back-20} ${y}
   C${back-1} ${y-1} ${back} ${y+29} ${back+5} ${y+53}
   C${back+10} ${y+91} ${back+55} ${y+176} ${back+152} ${y+286}
   L2254 4000 H-1000 L${front-184} ${y+286}
   C${front-59} ${y+176} ${front-6} ${y+91} ${front-3} ${y+53}
   C${front} ${y+29} ${front+1} ${y-1} ${front+20} ${y}Z`;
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

const {labels:CHARACTER_VISUAL_STYLES,normalize:normalizeVisualStyle,styles:CHARACTER_STYLE_ART}=globalThis.UmtoCharacterStyles;
function characterStyle(){return CHARACTER_STYLE_ART[normalizeVisualStyle(state.visualStyle)];}

function mixToonColour(colour,amount,target){
 return '#'+[1,3,5].map((i,n)=>Math.round(parseInt(colour.slice(i,i+2),16)*(1-amount)+target[n]*amount).toString(16).padStart(2,'0')).join('');
}
function cinematicLighting(colour,amount,warm){
 return mixToonColour(colour,amount,warm?[255,227,178]:[21,31,65]);
}
function cinematicToonStops(base,material='fabric'){
 const skin=material==='skin';
 return [
  [0,cinematicLighting(base,skin?.32:.47,true)],
  [19,cinematicLighting(base,skin?.18:.25,true)],
  [43,base],
  [54,base],
  [65,cinematicLighting(base,skin?.40:.56,false)],
  [91,cinematicLighting(base,skin?.36:.54,false)],
  [100,mixToonColour(base,skin?.29:.52,[114,208,239])]
 ];
}
function wovenToonStops(base){
 return [[0,mixToonColour(base,.21,[255,236,206])],[46,base],
  [86,bodyShade(base,.19)],[100,mixToonColour(base,.13,[76,66,83])]];
}
function storybookStops(base,material='fabric'){
 if(material==='skin')return [
  [0,mixToonColour(base,.24,[255,228,196])],
  [28,mixToonColour(base,.09,[255,224,194])],
  [62,base],
  [88,mixToonColour(base,.22,[146,68,54])],
  [100,mixToonColour(base,.14,[196,94,76])]
 ];
 if(material==='hair')return [
  [0,mixToonColour(base,.24,[255,233,198])],
  [26,mixToonColour(base,.08,[255,228,194])],
  [58,base],
  [88,mixToonColour(base,.30,[46,24,30])],
  [100,mixToonColour(base,.22,[72,38,44])]
 ];
 return [
  [0,mixToonColour(base,.22,[255,241,218])],
  [26,mixToonColour(base,.07,[255,238,214])],
  [60,base],
  [88,mixToonColour(base,.26,[54,31,46])],
  [100,mixToonColour(base,.18,[92,56,74])]
 ];
}
function farsideStops(base,material='fabric'){
 if(material==='skin'){
  const wash=mixToonColour(base,.10,[247,232,208]);
  const shadow=mixToonColour(base,.20,[134,88,68]);
  return [[0,mixToonColour(wash,.10,[255,246,226])],[44,wash],[79,wash],[79,shadow],[100,shadow]];
 }
 if(material==='hair'){
  const shadow=mixToonColour(base,.28,[28,24,22]);
  return [[0,mixToonColour(base,.14,[242,226,204])],[38,base],[78,base],[78,shadow],[100,shadow]];
 }
 const wash=mixToonColour(base,.14,[224,218,205]);
 const shadow=mixToonColour(wash,.24,[56,48,46]);
 return [[0,mixToonColour(wash,.10,[250,245,232])],[42,wash],[78,wash],[78,shadow],[100,shadow]];
}
function toonStops(stops){return stops.map(([offset,colour])=>`<stop offset="${offset}%" stop-color="${colour}"/>`).join('');}
function applyPremiumPalette(root,appearance){
 const style=normalizeVisualStyle(appearance.visualStyle);
 for(const [id,key,fallback] of [['skinFill','skin','#efa66a'],['hairFill','hair','#2b2727'],['shirtFill','shirt','#e56879']]){
  const gradient=root.querySelector('#'+id);
  if(!gradient)continue;
  const selected=appearance[key+'Colour'];
  const base=/^#[0-9a-f]{6}$/i.test(selected||'')?selected:fallback;
  let stops=[[0,base],[39,base],[100,base]];
  if(style==='cinematic')stops=garmentDesign(appearance.shirt).wovenSuit?wovenToonStops(base):cinematicToonStops(base,key);
  if(style==='storybook')stops=storybookStops(base,key);
  if(style==='farside')stops=farsideStops(base,key);
  if(style==='sundayComics'){
   const shadow=mixToonColour(base,.22,[94,43,52]);
   stops=[[0,base],[78,base],[78,shadow],[100,shadow]];
  }
  gradient.setAttribute('x2',key==='hair'?'85%':'100%');
  gradient.setAttribute('y2',key==='hair'?'65%':'20%');
  gradient.innerHTML=toonStops(stops);
 }
}
// The fill follows each moving surface. Keep the original solid fill as a fallback.
let clothingClipSerial=0;
function premiumFabricDefs(id,colour,reverse=false){
 if(!premiumFabricStyle(id,colour))return '';
 const style=normalizeVisualStyle(state.visualStyle),cinematic=style==='cinematic',storybook=style==='storybook',farside=style==='farside';
 const edge=style==='sundayComics'?68:style==='physicalComedy'?85:77;
 const shadow=style==='sundayComics'?mixToonColour(colour,.33,[88,43,60]):bodyShade(colour,.22);
 const stops=cinematic?(garmentDesign().wovenSuit?wovenToonStops(colour):cinematicToonStops(colour)):storybook?storybookStops(colour,'fabric'):farside?farsideStops(colour,'fabric'):[[0,colour],[edge,colour],[edge,shadow],[100,shadow]];
 // Cinematic and storybook lighting comes from the same side across both sleeves and legs.
 const flip=reverse&&!cinematic&&!storybook&&!farside;
 return `<defs><linearGradient id="${id}" x1="${flip?'100%':'0%'}" y1="0%" x2="${flip?'0%':'100%'}" y2="21%">${toonStops(stops)}</linearGradient></defs>`;
}
function premiumFabricStyle(id,colour){
 return state.visualStyle!=='clearLine'&&/^#[0-9a-f]{6}$/i.test(colour||'')?` style="fill:url(#${id})"`:'';
}
function premiumSurface(d,colour,id,reverse=false){
 return premiumFabricDefs(id,colour,reverse)+`<path d="${d}" fill="${colour}"${premiumFabricStyle(id,colour)} stroke="none"/>`;
}
function rigCloth(){return state.shirtColour||'#829bc5';}
function rigFill(d,c=rigCloth()){return `<path d="${d}" fill="${c}" stroke="none"/>`;}
function bodyShade(colour,amount=.14){
 if(!/^#[0-9a-f]{6}$/i.test(colour))return colour;
 return '#'+[1,3,5].map(i=>Math.round(parseInt(colour.slice(i,i+2),16)*(1-amount)).toString(16).padStart(2,'0')).join('');
}
function rigDetail(d,w=4){
 const style=characterStyle();
 const stroke=style.ink||'#161011';
 const scaled=w*(style.outline.silhouetteStroke??1);
 return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${Number(scaled.toFixed(2))}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function chinNeckShadowSvg(neckD,profile=false){
 const style=normalizeVisualStyle(state.visualStyle);
 const clipId='chin-clip-'+(++clothingClipSerial);
 const skin=/^#[0-9a-f]{6}$/i.test(state.skinColour||'')?state.skinColour:'#efa66a';
 if(style==='clearLine'){
  const shade=mixToonColour(skin,.18,[118,74,58]);
  const band=profile?'M540 820 H690 L686 868 Q604 888 544 862Z':'M540 820 H716 L712 872 Q627 908 542 872Z';
  return `<defs><clipPath id="${clipId}"><path d="${neckD}"/></clipPath></defs><g data-chin-shadow="${style}" clip-path="url(#${clipId})"><path d="${band}" fill="${shade}" opacity=".42"/></g>`;
 }
 const tint=style==='storybook'?[136,62,54]:style==='farside'?[96,66,52]:style==='sundayComics'?[108,48,56]:style==='cinematic'?[78,52,76]:[114,68,56];
 const amount=style==='storybook'?.30:style==='farside'?.26:style==='sundayComics'?.28:style==='cinematic'?.30:.22;
 const shade=mixToonColour(skin,amount,tint);
 const band=profile?'M540 820 H692 L686 882 Q602 908 544 876Z':'M540 820 H718 L712 886 Q627 930 542 886Z';
 const softRim=profile?'M540 820 H692 L688 860 Q606 882 544 854Z':'M540 820 H718 L714 862 Q627 898 540 862Z';
 let hatch='';
 if(style==='farside'){
  const ink=characterStyle().ink;
  const ticks=[];
  for(let x=556;x<=(profile?672:696);x+=18)ticks.push(`M${x} 834 l-6 22`);
  hatch=`<path d="${ticks.join(' ')}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" opacity=".42"/>`;
 }
 const op1=style==='storybook'?'.54':style==='sundayComics'?'.56':style==='cinematic'?'.58':'.46';
 const op2=style==='storybook'?'.28':style==='farside'?'.30':'.26';
 return `<defs><clipPath id="${clipId}"><path d="${neckD}"/></clipPath></defs><g data-chin-shadow="${style}" clip-path="url(#${clipId})">`+
  `<path d="${band}" fill="${shade}" opacity="${op1}"/>`+
  `<path d="${softRim}" fill="${shade}" opacity="${op2}"/>`+hatch+`</g>`;
}
function garmentBodiceSvg(){
 if(garmentDesign().wovenSuit)return wovenKameezSvg(false);
 const d=garmentDesign(),t=garmentTemplate(),hem=t.hem,half=218+t.flare;
 const opening=d.neck==='wrap'?'L627 1130 L542 1005':d.neck==='v'?'L627 1120 L542 1005':d.neck==='scoop'?'Q627 1140 542 1005':'Q627 1080 542 1005';
 // The shoulder slopes out from the neck. Each side passes through an
 // underarm and waist before flaring into the garment-specific hem.
 const waist=t.template==='tunic'||t.template==='dress'?192:t.template==='jacket'?212:204;
 const side=(sign,reverse=false)=>{
  const x=width=>627+sign*width,waistY=1210+(hem-1210)*.39;
  if(state.shirt==='playsuit'){
   // Curved ribs and a soft seat make a continuous shape down to the legs.
   if(reverse)return `C${x(218)} 1460 ${x(231)} 1391 ${x(231)} 1333 C${x(231)} 1275 ${x(212)} 1227 ${x(201)} 1194`;
   return `C${x(212)} 1227 ${x(231)} 1275 ${x(231)} 1333 C${x(231)} 1391 ${x(218)} 1460 ${x(half)} ${hem}`;
  }
  if(reverse)return `C${x(half)} ${hem-50} ${x(waist)} ${waistY+64} ${x(waist)} ${waistY} C${x(waist)} ${waistY-36} ${x(195)} 1236 ${x(201)} 1194`;
  return `C${x(195)} 1236 ${x(waist)} ${waistY-36} ${x(waist)} ${waistY} C${x(waist)} ${waistY+64} ${x(half)} ${hem-50} ${x(half)} ${hem}`;
 };
 const left=side(-1),right=side(1,true);
 const body=`M542 1005 C499 1012 434 1017 381 1027 Q347 1032 330 1061 Q326 1069 325 1080 Q370 1142 426 1194 ${left} Q627 ${hem+28} ${627+half} ${hem} ${right} Q884 1142 929 1080 Q928 1069 924 1061 Q907 1032 873 1027 C820 1017 755 1012 712 1005 ${opening}Z`;
 if(d.layeredVest)return punjabiVestKurtaSvg(hem,half);
 const neck='M551 823 H703 C699 888 695 939 699 966 Q701 990 724 1008 L710 1128 H544 L530 1008 Q553 989 555 966 C559 938 555 886 551 823Z';
 let a=rigFill(neck,'url(#skinFill)')+chinNeckShadowSvg(neck,false)+premiumSurface(body,rigCloth(),'premiumBodice');
 if(state.visualStyle==='cinematic'&&(t.template==='dress'||t.template==='tunic')){
  // Soft side shadow and light panel give the long garment volume; clipped to the bodice.
  a+=`<defs><clipPath id="dressDepthClip"><path d="${body}"/></clipPath></defs><g clip-path="url(#dressDepthClip)">`+
   `<path d="M${627-half} 1000 C${627-half+42} 1200 ${627-half+30} ${hem-160} ${627-half+72} ${hem} L${627-half} ${hem}Z" fill="${bodyShade(rigCloth(),.16)}" opacity=".5"/>`+
   `<path d="M${627+half-16} 1040 C${627+half-58} 1240 ${627+half-40} ${hem-200} ${627+half-72} ${hem} L${627+half} ${hem} L${627+half} 1040Z" fill="#ffffff" opacity=".07"/>`+
   `</g>`;
 }else if(state.visualStyle==='storybook'){
  const sbClip='sb-bodice-'+(++clothingClipSerial);
  const foldShade=mixToonColour(rigCloth(),.28,[66,34,50]),foldLight=mixToonColour(rigCloth(),.24,[255,241,218]);
  a+=`<defs><clipPath id="${sbClip}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${sbClip})">`+
   `<path d="M${627+half-4} 1005 C${627+half-52} 1180 ${627+half-36} ${hem-140} ${627+half-82} ${hem+30} L${627+half+40} ${hem+30} V1005Z" fill="${foldShade}" opacity=".26"/>`+
   `<path d="M${627-half+6} 1015 C${627-half+48} 1185 ${627-half+36} ${hem-140} ${627-half+72} ${hem+24} L${627-half-20} ${hem+24} V1015Z" fill="${foldLight}" opacity=".16"/>`+
   `<path d="M546 1010 Q627 1086 708 1010 Q627 1068 546 1010Z" fill="${foldShade}" opacity=".20"/></g>`;
 }else if(state.visualStyle==='farside'){
  const fsClip='fs-bodice-'+(++clothingClipSerial);
  const ink=characterStyle().ink;
  const hatchLines=[];
  for(let y=1090;y<hem-18;y+=28)hatchLines.push(`M${627+half-14} ${y} l-24 16`);
  a+=`<defs><clipPath id="${fsClip}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${fsClip})">`+
   `<path d="${hatchLines.join(' ')} M548 1052 l-10 14 M574 1066 l-10 14 M680 1066 l-10 14 M418 1192 q32 10 54 -6 M836 1192 q-32 10 -54 -6" fill="none" stroke="${ink}" stroke-width="2.8" opacity=".46" stroke-linecap="round"/></g>`;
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
   a+=sideClothLine(`M${627-half+8} ${hem-28} Q627 ${hem-10} ${627+half-8} ${hem-28}`,gold,6);
   if(d.kameez){
    a+=sideClothLine(`M${627-half+8} ${hem-48} Q627 ${hem-30} ${627+half-8} ${hem-48}`,gold,3);
    for(let x=627-half+28;x<627+half-15;x+=34){
     const y=hem-38+8*(1-((x-627)/half)**2);
     a+=sideClothLine(`M${x-5} ${y} L${x} ${y-5} L${x+5} ${y} L${x} ${y+5}Z`,gold,2.7);
    }
   }
  }
  if(d.trim==='embroideredYoke'){
   a+=rigFill('M510 1010 Q627 1130 744 1010 L765 1110 Q627 1220 489 1110Z',accent);
   for(let x=495;x<760;x+=36)a+=`<path d="M${x} 1092 L${x+14} 1075 L${x+28} 1092 L${x+14} 1109Z" fill="${gold}"/>`;
  }
  if(d.trim==='geometricBand'){
   a+=rigFill('M365 1110 H890 V1204 H365Z',accent);
   for(let x=390;x<890;x+=65)a+=`<path d="M${x} 1189 L${x+28} 1127 L${x+56} 1189Z" fill="none" stroke="${gold}" stroke-width="6"/>`;
  }
  if(d.trim==='gotaPatti'){
   const l=627-half,r=627+half;
   a+=`<path d="M535 1005 Q627 1098 719 1005" fill="none" stroke="${gold}" stroke-width="10" stroke-linecap="round"/>`;
   a+=`<path d="M524 1018 Q627 1122 730 1018" fill="none" stroke="#f6e0a8" stroke-width="3.5" stroke-dasharray="10 10"/>`;
   a+=rigFill(`M${l-8} ${hem-56} Q627 ${hem-34} ${r+8} ${hem-56} L${r+8} ${hem+16} Q627 ${hem+34} ${l-8} ${hem+16}Z`,bodyShade(rigCloth(),.18));
   a+=`<path d="M${l} ${hem-54} Q627 ${hem-32} ${r} ${hem-54} M${l} ${hem-14} Q627 ${hem+8} ${r} ${hem-14}" fill="none" stroke="${gold}" stroke-width="5"/>`;
   let zig='';
   for(let x=l+16;x<r-18;x+=28){
    const arc=1-((x-627)/half)**2,y=hem-34+14*arc;
    zig+=`${zig?' L':'M'}${x} ${y+10} L${x+14} ${y-8}`;
    a+=`<circle cx="${x+14}" cy="${y-14}" r="3.5" fill="#fff0c2"/>`;
   }
   if(zig)a+=`<path d="${zig}" fill="none" stroke="#f7e3ab" stroke-width="3.2" stroke-linejoin="round"/>`;
   for(let y=1185;y<hem-90;y+=92)for(const x of [520,627,734])a+=`<path d="M${x} ${y-9} L${x+8} ${y} L${x} ${y+9} L${x-8} ${y}Z" fill="${gold}" opacity=".85"/>`;
  }
  if(d.trim==='phulkariBagh'){
   const l=627-half,r=627+half,pal=['#f2c14e','#e45a84','#fff2d6','#4aa87d'];
   a+=rigFill('M486 1016 Q627 1122 768 1016 L750 1218 Q627 1260 504 1218Z',bodyShade(rigCloth(),.22));
   for(let row=0,y=1075;y<1215;row++,y+=42){
    const xStart=526+(row%2)*24;
    for(let col=0,x=xStart;x<=728;col++,x+=48){
     const colr=pal[(row+col)%pal.length];
     a+=`<path d="M${x} ${y-16} L${x+17} ${y} L${x} ${y+16} L${x-17} ${y}Z" fill="${colr}" opacity=".9"/>`;
     a+=`<path d="M${x} ${y-6} L${x+6} ${y} L${x} ${y+6} L${x-6} ${y}Z" fill="#fff8e8"/>`;
    }
   }
   a+=rigFill(`M${l-8} ${hem-84} Q627 ${hem-56} ${r+8} ${hem-84} L${r+8} ${hem+18} Q627 ${hem+36} ${l-8} ${hem+18}Z`,bodyShade(rigCloth(),.24));
   for(let i=0,x=l+22;x<r-14;i++,x+=34){
    const arc=1-((x-627)/half)**2,y=hem-40+15*arc;
    a+=`<path d="M${x-14} ${y+16} L${x} ${y-16} L${x+14} ${y+16}Z" fill="${pal[i%pal.length]}" opacity=".92"/>`;
    a+=`<circle cx="${x}" cy="${y-22}" r="4" fill="${pal[(i+2)%pal.length]}"/>`;
   }
   a+=`<path d="M${l} ${hem-82} Q627 ${hem-54} ${r} ${hem-82} M${l} ${hem-10} Q627 ${hem+16} ${r} ${hem-10}" fill="none" stroke="${gold}" stroke-width="5"/>`;
  }
  if(d.trim==='kalidarGota'){
   const l=627-half,r=627+half,shade=bodyShade(rigCloth(),.22);
   a+=rigFill('M426 1278 Q627 1304 828 1278 L832 1314 Q627 1340 422 1314Z',shade);
   a+=`<path d="M424 1280 Q627 1306 830 1280 M422 1312 Q627 1338 832 1312" fill="none" stroke="${gold}" stroke-width="4.5"/>`;
   for(const kx of [-125,-62,0,62,125]){
    a+=`<path d="M${627+kx*.72} 1316 L${627+kx*(half/185)} ${hem-85}" fill="none" stroke="${shade}" stroke-width="3.5" opacity=".7"/>`;
    a+=`<path d="M${627+kx*.72+4} 1316 L${627+kx*(half/185)+4} ${hem-85}" fill="none" stroke="${gold}" stroke-width="1.8" opacity=".65"/>`;
   }
   a+=rigFill(`M${l-8} ${hem-90} Q627 ${hem-60} ${r+8} ${hem-90} L${r+8} ${hem+24} Q627 ${hem+42} ${l-8} ${hem+24}Z`,shade);
   a+=`<path d="M${l} ${hem-88} Q627 ${hem-58} ${r} ${hem-88} M${l} ${hem-14} Q627 ${hem+14} ${r} ${hem-14}" fill="none" stroke="${gold}" stroke-width="5.5"/>`;
   for(let x=l+26;x<r-16;x+=42){
    const arc=1-((x-627)/half)**2,y=hem-48+15*arc;
    a+=`<path d="M${x} ${y-14} Q${x+14} ${y} ${x} ${y+14} Q${x-14} ${y} ${x} ${y-14}Z" fill="${gold}" opacity=".88"/>`;
    a+=`<circle cx="${x}" cy="${y}" r="3.5" fill="#fff4d6"/>`;
   }
  }
  if(d.trim==='lehengaPanel'){
   const l=627-half,r=627+half,shade=bodyShade(rigCloth(),.24),choli=mouthMix(rigCloth(),'#fff3da',.18);
   a+=rigFill('M380 1015 H874 V1286 Q627 1310 380 1286Z',choli);
   a+=`<path d="M538 1012 Q627 1138 716 1012" fill="none" stroke="${gold}" stroke-width="6"/>`;
   a+=rigFill('M428 1272 Q627 1296 826 1272 L832 1314 Q627 1338 422 1314Z',shade);
   a+=`<path d="M426 1274 Q627 1298 828 1274 M422 1312 Q627 1336 832 1312" fill="none" stroke="${gold}" stroke-width="5"/>`;
   for(let x=462;x<=792;x+=44)a+=`<path d="M${x} 1293 L${x+5} 1284 L${x+10} 1293 L${x+5} 1302Z" fill="${gold}"/>`;
   for(const kx of [-140,-84,-28,28,84,140]){
    a+=`<path d="M${627+kx*.68} 1318 Q${627+kx*1.12} ${(1318+hem)/2} ${627+kx*(half/185)} ${hem-115}" fill="none" stroke="${shade}" stroke-width="4" opacity=".68"/>`;
   }
   a+=rigFill(`M${l-8} ${hem-122} Q627 ${hem-92} ${r+8} ${hem-122} L${r+8} ${hem+26} Q627 ${hem+44} ${l-8} ${hem+26}Z`,shade);
   a+=`<path d="M${l} ${hem-120} Q627 ${hem-90} ${r} ${hem-120} M${l} ${hem-82} Q627 ${hem-52} ${r} ${hem-82} M${l} ${hem-16} Q627 ${hem+14} ${r} ${hem-16}" fill="none" stroke="${gold}" stroke-width="5"/>`;
   for(let x=l+22;x<r-18;x+=38){
    const arc=1-((x-627)/half)**2,y=hem-46+16*arc;
    a+=`<path d="M${x-14} ${y+12} Q${x} ${y-18} ${x+14} ${y+12}Z" fill="none" stroke="${gold}" stroke-width="3.6"/>`;
    a+=`<circle cx="${x}" cy="${y+2}" r="4.5" fill="#f7dfb0"/>`;
   }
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
 if(d.belt){
  const by=state.shirt==='kalidarAnarkali'?1296:1380;
  a+=rigDetail(`M420 ${by} Q627 ${by+21} 834 ${by}`,10);
 }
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
 if(state.shirt==='playsuit'){
  return a+rigDetail(`M426 1194 ${left} M${627+half} ${hem} ${right}`)+
   rigDetail('M627 1054 Q616 1205 627 1448',3);
 }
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
function chunniMotifsSvg(points,fill,size=7){
 const s=size,h=Number((s*.34).toFixed(2));
 const d=points.map(([x,y])=>`M${x} ${y-s} Q${x+h} ${y-h} ${x+s} ${y} Q${x+h} ${y+h} ${x} ${y+s} Q${x-h} ${y+h} ${x-s} ${y} Q${x-h} ${y-h} ${x} ${y-s}Z`).join(' ');
 return `<path data-chunni-motifs="" d="${d}" fill="${fill}" opacity=".88"/>`;
}
function shoulderChunniSvg(view=artworkView()){
 if(state.headwear!=='chunni')return '';
 if(useSideBodice(view))return profileShoulderChunniSvg();
 const cloth=state.headwearColour,shade=bodyShade(cloth,.18),deep=bodyShade(cloth,.3);
 const style=typeof state!=='undefined'?(state.chunniStyle||'original'):'original';
 const trim=typeof activeChunniBorderColour==='function'?activeChunniBorderColour():chunniTrim;
 const selvedge=style==='everyday'?bodyShade(trim,.14):deep;
 // A full-length dupatta continues from the head, settles over both shoulders,
 // and falls in broad, unequal panels along the kameez to knee height.
 // Its long folds share the garment's bend and walking deformation.
 const drape='M346 1010 C373 976 422 958 469 977 C518 995 557 1049 616 1069 C679 1090 739 1067 785 1019 C812 990 849 975 879 997 C901 1016 903 1055 891 1106 C866 1190 851 1326 856 1496 C861 1681 884 1840 905 1931 Q819 1970 720 1935 C707 1774 712 1584 738 1430 L765 1282 C659 1293 544 1254 454 1173 C435 1321 433 1518 451 1748 Q394 1772 338 1745 C343 1567 356 1324 377 1135 Q342 1107 335 1076 Q330 1039 346 1010Z';
 const chunniPat=(typeof state!=='undefined'&&state.headwearPattern&&state.headwearPattern!=='solid'&&typeof clothPatternOverlaySvg==='function')?clothPatternOverlaySvg(state.headwearPattern,cloth,[drape],5,'.68'):'';
 const nearEdge='M409 1058 C462 1158 625 1283 779 1256 C742 1450 722 1694 735 1918 Q817 1951 888 1920 M352 1728 Q393 1750 437 1732';
 const farEdge='M869 1058 C860 1148 832 1319 833 1494 C834 1660 859 1836 888 1920';
 let borderArt=coveringLines(nearEdge,selvedge,style==='everyday'?8.5:12)+
  coveringLines(nearEdge,trim,style==='everyday'?5:6).replace('<path','<path data-chunni-edge="near"')+
  coveringLines(farEdge,selvedge,style==='everyday'?8:11)+
  coveringLines(farEdge,trim,style==='everyday'?4.8:6).replace('<path','<path data-chunni-edge="far"');
 if(style==='everyday'){
  const innerLine='M425 1072 C478 1166 631 1272 773 1244 M350 1709 Q394 1730 439 1712 M734 1898 Q815 1930 886 1900';
  borderArt+=coveringLines(innerLine,trim,2.8);
 }else if(style==='elegant'){
  const innerZari='M422 1068 C477 1164 630 1274 776 1246 M351 1712 Q393 1734 438 1715 M735 1900 Q816 1933 886 1902';
  borderArt+=coveringLines(innerZari,trim,2.4);
 }
 let styleDetail='';
 if(style==='phulkari'){
  styleDetail=chunniMotifsSvg([[482,1152],[542,1200],[615,1232],[694,1246],[754,1236],[394,1580],[392,1675],[774,1625],[786,1745],[804,1855]],trim,9);
 }else if(style==='everyday'){
  styleDetail=coveringLines('M353 1692 Q394 1712 438 1695 M733 1882 Q813 1912 883 1884',bodyShade(cloth,.24),2.4);
 }else if(style==='elegant'){
  styleDetail=chunniMotifsSvg([[515,1176],[627,1233],[738,1244],[792,1886],[394,1690]],trim,6.5);
 }else{
  styleDetail=coveringLines('M504 1174 L511 1168 L518 1176 L511 1182Z M566 1212 L573 1206 L580 1214 L573 1220Z M636 1237 L643 1231 L650 1239 L643 1245Z M708 1249 L715 1243 L722 1251 L715 1257Z',trim,2.6);
 }
 const tassels=style==='everyday'?'':coveringLines('M351 1750 L349 1763 M371 1757 L370 1770 M393 1760 L393 1773 M415 1759 L416 1772 M438 1753 L440 1766 M733 1941 L732 1955 M761 1949 L761 1963 M790 1954 L791 1968 M820 1954 L822 1968 M850 1950 L853 1964 M880 1940 L884 1954',trim,3.5);
 return `<g data-chunni-shoulders="" data-chunni-style="${style}">`+coveringShape(drape,cloth,6*(characterStyle().outline.silhouetteStroke??1))+chunniPat+
  rigFill('M347 1014 Q370 989 398 987 C376 1045 403 1119 454 1173 C435 1321 433 1518 451 1748 Q427 1759 412 1759 C403 1578 408 1345 419 1184 C369 1140 339 1084 347 1014Z',shade)+
  rigFill('M875 1003 C898 1026 896 1060 885 1110 C860 1242 837 1378 844 1544 C850 1717 878 1876 893 1936 Q874 1944 854 1949 C818 1809 812 1662 817 1521 C820 1322 862 1158 875 1003Z',shade)+
  rigFill('M462 1090 C552 1162 682 1229 793 1197 L765 1282 C661 1288 545 1248 454 1173Z',bodyShade(cloth,.08))+
  `<path d="M453 1021 C511 1064 555 1111 614 1131 Q696 1164 776 1108 M395 1221 C378 1396 370 1587 374 1715 M797 1335 C769 1517 773 1754 803 1900" fill="none" stroke="#fff7e9" stroke-opacity=".15" stroke-width="13" stroke-linecap="round"/>`+
  borderArt+
  coveringLines('M467 1051 C532 1112 592 1169 687 1176 M478 1116 C580 1197 679 1227 771 1208 M399 1192 C377 1374 370 1558 376 1692 M820 1304 C796 1493 799 1730 834 1906 M841 1565 Q846 1762 873 1882',shade,5)+
  styleDetail+tesselsIfNeeded(tassels)+'</g>';
}
function tesselsIfNeeded(s){return s||'';}
function profileShoulderChunniSvg(){
 const cloth=state.headwearColour,shade=bodyShade(cloth,.17),deep=bodyShade(cloth,.29);
 const style=typeof state!=='undefined'?(state.chunniStyle||'original'):'original';
 const trim=typeof activeChunniBorderColour==='function'?activeChunniBorderColour():chunniTrim;
 const selvedge=style==='everyday'?bodyShade(trim,.14):deep;
 const {front,back,y}=profileChunniJoins;
 // One length of cloth crosses the upper chest and hangs in two unequal folds.
 // Draw it behind the near arm so gestures can move in front of the drape.
 const fabric='M467 1040 C493 1017 525 1035 552 1051 C593 1077 639 1075 678 1040 C706 1013 745 996 777 1019 C803 1037 798 1069 800 1109 C807 1280 839 1454 869 1614 C889 1721 904 1835 916 1924 Q864 1951 787 1938 C782 1817 773 1702 749 1590 C726 1469 702 1351 695 1233 Q686 1199 691 1160 C650 1193 598 1220 543 1196 C531 1292 498 1440 495 1550 Q492 1641 502 1753 Q456 1769 400 1741 C412 1615 416 1505 426 1394 Q432 1291 465 1175 C444 1157 428 1123 437 1092 Q445 1064 467 1040Z';
 const nearBorder=`M${front} ${y} C515 1087 554 1152 565 1175 C542 1304 506 1463 485 1561 Q478 1654 488 1739 Q457 1751 415 1733`;
 const farBorder=`M${back} ${y} C772 1123 758 1194 780 1325 C800 1482 858 1694 899 1918 Q850 1940 804 1924`;
 const chunniPat=(typeof state!=='undefined'&&state.headwearPattern&&state.headwearPattern!=='solid'&&typeof clothPatternOverlaySvg==='function')?clothPatternOverlaySvg(state.headwearPattern,cloth,[fabric],5,'.68'):'';
 let profileAccent='';
 if(style==='everyday'){
  profileAccent=coveringLines('M417 1714 Q455 1732 487 1721 M802 1906 Q849 1922 895 1901',trim,2.5);
 }else if(style==='phulkari'){
  profileAccent=chunniMotifsSvg([[556,1152],[622,1160],[452,1625],[838,1765],[864,1870]],trim,8);
 }else if(style==='elegant'){
  profileAccent=coveringLines('M416 1716 Q456 1734 487 1723 M802 1908 Q849 1924 895 1903',trim,2.2)+chunniMotifsSvg([[452,1692],[848,1886]],trim,6);
 }
 const tassels=style==='everyday'?'':coveringLines('M412 1747 L410 1757 M435 1755 L434 1765 M459 1760 L459 1770 M483 1757 L484 1767 M804 1942 L804 1952 M828 1945 L829 1955 M853 1943 L855 1953 M879 1937 L882 1947 M902 1929 L905 1939',trim,3);
 return `<g data-chunni-shoulders="" data-profile-chunni-drape="" data-chunni-style="${style}">`+coveringShape(fabric,cloth,5*(characterStyle().outline.silhouetteStroke??1))+chunniPat+
  rigFill('M775 1019 C807 1040 795 1089 810 1184 C839 1463 884 1657 916 1924 Q899 1934 880 1938 C853 1711 786 1518 777 1352 C754 1198 777 1131 775 1019Z',shade)+
  rigFill('M467 1174 Q492 1184 543 1196 C517 1344 498 1471 495 1550 Q492 1641 502 1753 L481 1759 Q464 1613 477 1534 C486 1405 503 1322 515 1201 Q483 1200 467 1174Z',shade)+
  coveringLines('M492 1083 C522 1110 544 1179 599 1193 Q647 1197 681 1169 M728 1184 C738 1406 809 1631 816 1884 M460 1357 Q431 1579 431 1704',shade,7)+
  coveringLines('M545 1085 Q612 1135 682 1080 M750 1305 C766 1488 824 1700 847 1884',deep,4)+
  coveringLines(nearBorder,selvedge,style==='everyday'?7.5:10)+coveringLines(farBorder,selvedge,style==='everyday'?7.5:10)+
  coveringLines(nearBorder,trim,style==='everyday'?4.6:5.4).replace('<path','<path data-chunni-edge="near"')+
  coveringLines(farBorder,trim,style==='everyday'?4.6:5.4).replace('<path','<path data-chunni-edge="far"')+
  profileAccent+tesselsIfNeeded(tassels)+'</g>';
}
// Separate kurta and waistcoat hems retain the silhouette during cloth motion.
function punjabiVestKurtaSvg(hem,half){
 const cream=garmentTemplate().sleeveColour;
 const kurta=`M542 1005 Q627 1055 712 1005 L866 1070 L${627+half} ${hem} Q627 ${hem+32} ${627-half} ${hem} L388 1070Z`;
 const vest='M542 1005 Q627 1070 712 1005 Q804 982 866 1024 L827 1215 L857 1485 Q768 1514 650 1505 L627 1418 L605 1505 Q486 1514 397 1485 L427 1215 L388 1024 Q450 982 542 1005Z';
 const neck='M535 830 H715 V1030 H535Z';
 let art=rigFill(neck,'url(#skinFill)')+chinNeckShadowSvg(neck,false)+premiumSurface(kurta,cream,'premiumKurta')+rigDetail(`M${627-half} ${hem} Q627 ${hem+32} ${627+half} ${hem} M414 1640 L405 1770 M840 1640 L849 1770`,4)+premiumSurface(vest,rigCloth(),'premiumVest')+rigDetail(vest,5)+rigDetail('M627 1060 V1418 M722 1120 H797 V1185 Q759 1206 722 1185Z M722 1133 H797',3);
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

// Coordinates follow a left-facing torso: the sternum and placket are at
// the leading edge, and the visible shoulder sits just behind the neck.
function sideGarmentCut(t,key){
 const h=t.hem,dress=t.template==='dress',coat=t.template==='jacket';
 const loose=coat||['happi','dashiki','huipil','kaftan','abaya','yukata','utilityVest'].includes(key);
 const waist=key==='hanbok'?1164:(key==='anarkali'||key==='kalidarAnarkali')?1226:key==='punjabiLehenga'?1280:1342;
 const flared=dress&&!t.kameez&&!['qipao','shiftDress','aoDai','kurtaDress','sweaterDress'].includes(key);
 const playsuit=key==='playsuit';
 const front=playsuit?424:431-t.flare*(flared?.82:.53);
 // Fitted side hems settle around the hip. Long skirts and coats keep their drape.
 const back=t.hem<1535?754+Math.min(12,t.flare*.45):777+t.flare*(flared?1.14:.76);
 const chest=loose?414:434,backWaist=loose?785:754;
 const waistFront=playsuit?409:loose?422:451,underarm=t.sleeve===0?'Q709 1032 701 1098 Q703 1140 756 1170':'Q734 994 758 1023 Q793 1050 785 1117 Q778 1148 775 1170';
 const necks={round:'Q502 1022 493 1047 Q553 1061 660 993',v:'Q503 1024 465 1120 Q537 1075 660 993',scoop:'Q491 1056 486 1084 Q554 1103 660 993',high:'Q571 1009 660 993',hood:'Q512 1032 488 1059 Q582 1068 660 993',collar:'Q524 1020 502 1043 Q560 1050 660 993',henley:'Q501 1034 498 1052 Q560 1059 660 993',lapel:'Q497 1053 453 1167 Q541 1088 660 993',wrap:'Q501 1045 474 1110 Q533 1062 660 993'};
 const straps=key==='camisole'||key==='sundress';
 const neckline=straps?'Q524 1060 490 1122 Q562 1142 616 1092 L654 997 L669 997 L642 1107 Q663 1122 687 1101':necks[t.neck]||necks.round;
 const leading=straps?`M542 990 ${neckline} L701 1032 Q714 1074 706 1118 Q713 1156 756 1170`:`M542 990 ${neckline} ${t.sleeve===0?'Q680 999 701 1005':'Q678 988 706 994'} ${underarm}`;
 const skirtDrop=h-waist,roundHem=Math.min(34,skirtDrop*.3);
 const edge=playsuit?
  `C775 1220 771 1280 773 1342 C775 1422 766 1480 ${back} ${h} Q622 ${h+18} ${front} ${h} C407 1474 408 1407 409 1342 C410 1277 423 1223 435 1188 Q456 1065 542 990Z`:
  `C775 1226 ${backWaist} ${waist-48} ${backWaist} ${waist} C${backWaist} ${waist+skirtDrop*.42} ${back+(h<1535?0:12)} ${h-roundHem} ${back} ${h} Q622 ${h+26} ${front} ${h} C${front-9} ${h-roundHem} ${waistFront} ${waist+skirtDrop*.37} ${waistFront} ${waist} C${waistFront} ${waist-43} ${chest} 1275 ${chest} 1222 C${chest-23} 1193 ${chest-12} 1139 ${chest+5} 1100 Q478 1031 542 990Z`;
 return {outline:leading+' '+edge,neckline,h,front,back,waist,waistFront,backWaist,flared,loose};
}
function sideClothLine(d,colour,width,opacity=1){
 return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function sidePrint(t,cut){
 const {h}=cut,ink=bodyShade(rigCloth(),.38),cream='#fff1d7',gold='#ead29a';
 let art='';
 if(t.pattern==='stripe'||t.pattern==='check'){
  const step=state.shirt==='breton'?52:69;
  for(let y=1087;y<=h+16;y+=step)art+=sideClothLine(`M280 ${y-5} Q560 ${y+16} 960 ${y-11}`,t.pattern==='check'?ink:cream,t.pattern==='check'?18:state.shirt==='breton'?13:23,.7);
  if(t.pattern==='check')for(let x=322;x<950;x+=61)art+=sideClothLine(`M${x} 995 Q${x-9} 1212 ${x+5} ${h+15}`,ink,14,.53);
 }
 if(['dots','flowers','diamonds'].includes(t.pattern)){
  for(let row=0,y=1100;y<h+23;row++,y+=t.pattern==='dots'?75:87)for(let x=310+(row%2)*38;x<950;x+=81){
   if(t.pattern==='dots')art+=`<circle cx="${x}" cy="${y}" r="8" fill="${cream}" opacity=".85"/>`;
   if(t.pattern==='diamonds')art+=sideClothLine(`M${x} ${y-17} L${x+14} ${y} L${x} ${y+17} L${x-14} ${y}Z`,gold,3.5,.95)+rigFill(`M${x} ${y-5} L${x+5} ${y} L${x} ${y+5} L${x-5} ${y}Z`,gold);
   if(t.pattern==='flowers'){
    for(const [dx,dy] of [[0,-9],[-9,0],[9,0],[0,9]])art+=`<circle cx="${x+dx}" cy="${y+dy}" r="7" fill="${cream}"/>`;
    art+=`<circle cx="${x}" cy="${y}" r="4" fill="#d39d4f"/>`;
   }
  }
 }
 return art;
}
function sideNeckwear(t,key){
 const c=rigCloth(),shadow=bodyShade(c,.22),inner=t.sleeveColour||'#f4ede1';
 let a='';
 if(t.neck==='collar'){
  a+=rigFill('M539 972 Q601 993 665 974 L686 997 Q618 1031 541 1024 L495 1050 L508 1008Z',bodyShade(c,.09));
  a+=rigFill('M541 977 Q589 997 651 982 L609 1018 L535 1061 L523 1021Z',c)+rigDetail('M541 977 Q590 997 651 982 M609 1018 L535 1061 L523 1021',4);
 }
 if(t.neck==='high'){
  const high=key==='turtleneck'||key==='sweaterDress',y=high?925:950;
  a+=rigFill(`M541 ${y} Q602 ${y+18} 666 ${y-5} L681 992 Q618 1025 529 1010Z`,bodyShade(c,.1))+rigDetail(`M541 ${y} Q602 ${y+18} 666 ${y-5} M529 1008 Q607 1028 681 992`,4);
  if(high)a+=sideClothLine('M544 953 Q604 971 661 950',shadow,3);
 }
 if(t.neck==='hood'){
  a+=rigFill('M533 997 Q609 1006 675 968 Q738 914 793 968 Q850 1027 797 1120 Q785 1140 763 1154 Q723 1107 664 1039 Q601 1055 518 1027Z',bodyShade(c,.14));
  a+=rigDetail('M523 1022 Q611 1049 677 1001 Q746 941 788 988 M672 1039 Q739 1037 775 1091',4)+sideClothLine('M528 1037 Q509 1078 519 1150',shadow,7);
 }
 if(t.neck==='lapel'){
  a+=rigFill('M546 990 Q589 1015 644 995 Q571 1081 450 1202 Q458 1103 536 996Z',inner);
  a+=rigFill('M625 992 L688 995 L611 1073 L581 1079 L590 1100 L452 1210 Q501 1114 565 1051Z',bodyShade(c,.13))+rigDetail('M688 995 L611 1073 L581 1079 L590 1100 L452 1210',4.5);
 }
 if(t.trim==='wideBand'||t.neck==='wrap'){
  const end=key==='hanbok'?1191:1328;
  a+=sideClothLine(`M647 997 Q572 1057 494 1126 Q511 1172 614 ${end}`,shadow,t.trim==='wideBand'?23:8);
  if(key==='hanbok')a+=rigFill('M521 1172 Q508 1146 489 1150 Q481 1164 504 1179 Q471 1166 469 1185 Q479 1196 512 1185 L485 1259 L500 1265 L524 1189 L543 1256 L559 1249 L535 1182Z',bodyShade(c,.36));
 }
 if(key==='qipao'||key==='aoDai'){
  const edge='M539 991 Q539 1026 561 1044 Q590 1069 654 1075 Q666 1096 669 1123';
  a+=sideClothLine(edge,shadow,7);
  if(key==='qipao')for(const [x,y] of [[554,1033],[599,1060],[644,1077]])a+=sideClothLine(`M${x-7} ${y+5} Q${x-14} ${y-9} ${x-1} ${y-4} Q${x+11} ${y+5} ${x+17} ${y-3}`,'#ecd293',4);
 }
 if(key==='nehruVest'||key==='bandCollar'||key==='formalAchkan'){
  a+=sideClothLine('M542 959 Q595 976 664 952',key==='formalAchkan'?'#ecd293':shadow,4.5);
  a+=rigDetail('M535 973 L538 994 L547 1000',3.5);
 }
 if(t.tie){
  a+=rigFill('M515 1022 L540 1030 L529 1054 L510 1059 L500 1043Z','#8a4c38')+rigFill('M512 1055 L525 1052 Q514 1105 493 1149 L482 1197 L462 1212 L460 1190 Q475 1133 512 1055Z','#ad6347');
 }
 if(t.bow)a+=rigFill('M498 1036 L472 1020 L466 1050 L494 1047 L501 1053 L521 1061 L527 1030 L502 1038Z','#272323');
 return a;
}
function sideGarmentTrim(t,cut){
 const {h,front,back,waist}=cut,c=rigCloth(),ink=bodyShade(c,.35),gold='#ecd293';
 let a='';
 if(cut.flared){
  for(const v of [.19,.66,.88]){
   const x=front+(back-front)*v,start=465+280*v;
   a+=sideClothLine(`M${start} ${waist+14} Q${start} ${waist+(h-waist)*.48} ${x} ${h-21}`,ink,v===.88?7:4,.35);
  }
 }
 if(t.trim==='piping'||t.trim==='embroidery'||t.trim==='formalBrocade'){
  a+=sideClothLine(`M${front-5} ${h-22} Q618 ${h+2} ${back+5} ${h-23}`,gold,6,.95);
  a+=sideClothLine('M526 1007 Q508 1041 482 1067 Q460 1098 452 1160',gold,5,.88);
 }
 if(t.trim==='embroidery'||t.trim==='formalBrocade'){
  const end=Math.min(1300,h-38);
  for(let y=1090;y<end;y+=34){const x=y<1150?480:466;a+=sideClothLine(`M${x} ${y-10} L${x+11} ${y} L${x} ${y+10} L${x-11} ${y}Z`,gold,3.5);}
  if(t.trim==='formalBrocade'){
   a+=rigFill(`M270 ${h-48} Q620 ${h-17} 975 ${h-52} V${h+22} H270Z`,bodyShade(c,.17));
   for(let x=front+6;x<back;x+=37)a+=formalLeaf(x,h-17,1,.8);
   for(let y=1240;y<h-74;y+=84)for(let x=505;x<845;x+=71)a+=sideClothLine(`M${x} ${y-11} Q${x+12} ${y} ${x} ${y+11} Q${x-12} ${y} ${x} ${y-11}Z`,gold,2.5,.58);
  }
 }
 if(t.trim==='embroideredYoke'||t.trim==='geometricBand'){
  let y=t.trim==='geometricBand'?1164:1099;
  a+=sideClothLine(`M348 ${y-9} Q561 ${y+39} 889 ${y-12}`,ink,58,.86);
  for(let x=389;x<865;x+=45)a+=sideClothLine(`M${x} ${y+8} L${x+13} ${y-7} L${x+26} ${y+8} L${x+13} ${y+22}Z`,gold,4);
 }
 if(t.kameez){
  const slit=front+(back-front)*.66;
  a+=rigFill(`M${slit-13} ${h+25} Q${slit-4} ${h-103} ${slit+11} ${h-158} Q${slit+3} ${h-65} ${slit+14} ${h+25}Z`,bodyShade(c,.22));
  a+=sideClothLine(`M${slit+10} ${h-154} Q${slit+1} ${h-77} ${slit+12} ${h-9}`,gold,4.4,.85);
  a+=sideClothLine(`M${front-5} ${h-38} Q618 ${h-12} ${back+5} ${h-39}`,gold,2.5,.82);
  for(let x=front+28;x<back-12;x+=30){
   const y=h-37+13*(1-((x-625)/200)**2);
   a+=sideClothLine(`M${x-5} ${y} L${x} ${y-5} L${x+5} ${y} L${x} ${y+5}Z`,gold,2.6);
  }
 }
 if(t.trim==='pleats')for(let x=476;x<=506;x+=10)a+=sideClothLine(`M${x+14} 1092 Q${x-18} 1175 ${x} ${h-27}`,ink,2.8);
 if(t.trim==='gotaPatti'){
  a+=sideClothLine('M526 1007 Q508 1041 482 1067 Q460 1098 452 1152',gold,6,.95);
  a+=rigFill(`M${front-12} ${h-54} Q620 ${h-26} ${back+12} ${h-56} V${h+22} H${front-12}Z`,bodyShade(c,.18));
  a+=sideClothLine(`M${front-6} ${h-52} Q620 ${h-24} ${back+6} ${h-54} M${front-6} ${h-16} Q620 ${h+8} ${back+6} ${h-16}`,gold,4.5,.95);
  let zig='';
  for(let x=front+12;x<back-16;x+=28){const y=h-34+11*(1-((x-625)/200)**2);zig+=`${zig?' L':'M'}${x} ${y+9} L${x+14} ${y-7}`;}
  if(zig)a+=sideClothLine(zig,'#f7e3ab',3,.9);
 }
 if(t.trim==='phulkariBagh'){
  const pal=['#f2c14e','#e45a84','#fff2d6','#4aa87d'];
  a+=rigFill('M420 1020 Q560 1055 660 1015 L635 1210 Q520 1235 425 1190Z',bodyShade(c,.22));
  for(let row=0,y=1078;y<1195;row++,y+=38)for(let col=0,x=455+(row%2)*20;x<620;col++,x+=42){
   a+=`<path d="M${x} ${y-13} L${x+14} ${y} L${x} ${y+13} L${x-14} ${y}Z" fill="${pal[(row+col)%pal.length]}" opacity=".9"/>`;
  }
  a+=rigFill(`M${front-12} ${h-78} Q620 ${h-48} ${back+12} ${h-80} V${h+24} H${front-12}Z`,bodyShade(c,.24));
  for(let i=0,x=front+18;x<back-12;i++,x+=32){const y=h-38+12*(1-((x-625)/200)**2);a+=`<path d="M${x-12} ${y+14} L${x} ${y-14} L${x+12} ${y+14}Z" fill="${pal[i%pal.length]}" opacity=".92"/>`;}
  a+=sideClothLine(`M${front-6} ${h-76} Q620 ${h-46} ${back+6} ${h-78}`,gold,4.5,.95);
 }
 if(t.trim==='kalidarGota'){
  const shade=bodyShade(c,.22);
  a+=rigFill('M380 1212 Q580 1236 815 1210 V1244 Q580 1270 380 1244Z',shade);
  a+=sideClothLine('M380 1214 Q580 1238 815 1212 M380 1242 Q580 1268 815 1242',gold,4.5,.95);
  a+=rigFill(`M${front-12} ${h-84} Q620 ${h-52} ${back+12} ${h-86} V${h+26} H${front-12}Z`,shade);
  a+=sideClothLine(`M${front-6} ${h-82} Q620 ${h-50} ${back+6} ${h-84} M${front-6} ${h-16} Q620 ${h+12} ${back+6} ${h-16}`,gold,5,.96);
  for(let x=front+20;x<back-14;x+=38){const y=h-46+14*(1-((x-625)/260)**2);a+=`<path d="M${x} ${y-12} L${x+10} ${y} L${x} ${y+12} L${x-10} ${y}Z" fill="${gold}" opacity=".88"/>`;}
 }
 if(t.trim==='lehengaPanel'){
  const shade=bodyShade(c,.24),choli=mouthMix(c,'#fff3da',.18);
  a+=rigFill('M360 990 H860 V1268 Q580 1292 360 1268Z',choli);
  a+=sideClothLine('M526 1007 Q500 1055 486 1084 Q554 1103 660 993',gold,5,.92);
  a+=rigFill('M380 1264 Q580 1288 830 1262 V1300 Q580 1326 380 1300Z',shade);
  a+=sideClothLine('M380 1266 Q580 1290 830 1264 M380 1298 Q580 1324 830 1298',gold,5,.96);
  a+=rigFill(`M${front-14} ${h-114} Q620 ${h-82} ${back+14} ${h-116} V${h+28} H${front-14}Z`,shade);
  a+=sideClothLine(`M${front-6} ${h-112} Q620 ${h-80} ${back+6} ${h-114} M${front-6} ${h-76} Q620 ${h-44} ${back+6} ${h-78} M${front-6} ${h-18} Q620 ${h+12} ${back+6} ${h-18}`,gold,5,.96);
  for(let x=front+20;x<back-16;x+=36){const y=h-45+14*(1-((x-625)/270)**2);a+=sideClothLine(`M${x-12} ${y+10} Q${x} ${y-14} ${x+12} ${y+10}Z`,gold,3.2,.92);}
 }
 return a;
}
function sideGarmentDetails(t,cut,key){
 const {h,front,back}=cut,c=rigCloth(),ink=bodyShade(c,.38);
 const panelX=y=>y<1110?528-(y-1040)*.56:y<1250?489-(y-1110)*.06:481+(front+32-481)*Math.min(1,(y-1250)/(h-1250));
 let a='';
 const fastening=t.buttons||t.zip||t.trim==='formalBrocade'||t.neck==='henley';
 if(fastening){
  const start=t.neck==='lapel'?1180:t.neck==='high'?1017:1050;
  const end=key==='polo'||t.neck==='henley'&&!t.buttons?1191:t.layeredVest?1474:h-12;
  let line='';for(let y=start;y<end;y+=25)line+=(line?' L':'M')+panelX(y)+' '+y;
  a+=sideClothLine(line+' L'+panelX(end)+' '+end,ink,t.zip?8:3.7);
  if(t.zip)a+=rigFill('M474 1089 L484 1092 L475 1124 L465 1120Z','#b4b7b0');
  else for(let y=start+37;y<end-8;y+=t.trim==='formalBrocade'?71:65)a+=`<circle cx="${panelX(y)+8}" cy="${y}" r="${t.trim==='formalBrocade'?8:4.5}" fill="${t.trim==='formalBrocade'?'#e6bd73':ink}"/>`;
 }
 if(t.pocket||t.doublePocket||t.utility){
  const py=key==='labCoat'?1324:1125;
  a+=rigDetail(`M495 ${py+4} Q532 ${py+12} 567 ${py} L560 ${py+73} Q528 ${py+96} 499 ${py+67}Z M497 ${py+16} Q528 ${py+24} 564 ${py+13}`,4);
 }
 if(key==='denimJacket')a+=sideClothLine('M440 1093 Q558 1124 782 1085 M576 1107 Q548 1245 555 1450',ink,5,.85);
 if(key==='cardigan')a+=sideClothLine('M655 998 Q566 1073 476 1134 Q457 1257 463 1417',ink,12,.9);
 if(key==='utilityVest'||key==='safetyVest'||key==='formalVest'||key==='nehruVest'){
  a+=sideClothLine('M702 1006 Q674 1060 685 1108 Q694 1154 755 1172',ink,6);
 }
 if(key==='utilityVest')a+=rigFill('M473 1218 L479 1302 L456 1312 L446 1233Z',bodyShade(c,.22));
 if(t.utility)a+=rigDetail('M477 1304 Q519 1316 561 1308 L558 1389 L479 1390Z M480 1320 L524 1338 L557 1322',5);
 if(t.pouch)a+=rigDetail('M444 1305 Q487 1298 524 1301 Q530 1339 555 1362 L549 1394 Q497 1400 439 1393',4);
 if(t.panel)a+=rigDetail('M646 999 Q642 1094 722 1181',5);
 if(t.pattern==='sport')a+=sideClothLine('M440 1127 Q543 1159 645 1125','#f3eee2',18)+rigDetail('M470 1188 L495 1181 L477 1263 M510 1184 L525 1186 L505 1264',8);
 if(t.suspenders)a+=sideClothLine('M618 1011 Q542 1151 538 1282 L543 1437','#41372f',23)+rigFill('M528 1400 L552 1401 L557 1430 L528 1431Z','#bfa57a');
 if(t.safety)a+=sideClothLine('M618 995 Q527 1158 523 1428','#eee6ad',29)+sideClothLine('M360 1257 Q572 1281 855 1250 M365 1369 Q577 1390 850 1361','#e5e8d8',29);
 if(t.belt){
  const y=key==='hanbok'?1150:key==='kalidarAnarkali'?1226:key==='yukata'?1286:1343;
  a+=sideClothLine(`M380 ${y} Q590 ${y+24} 875 ${y-2}`,key==='kalidarAnarkali'?'#ecd293':ink,key==='yukata'?86:key==='hanbok'?39:14);
 }
 if(t.rib)a+=sideClothLine(`M${front} ${h-33} Q624 ${h-12} ${back} ${h-35}`,ink,14,.70);
 if(!t.kameez&&(t.template==='tunic'||['qipao','aoDai','kurtaDress'].includes(key)))a+=sideClothLine(`M682 ${h-13} Q665 ${h-72} 672 ${h-(key==='aoDai'?305:110)}`,ink,4,.72);
 return a;
}
function sideDupattaSvg(t){
 const end=Math.min(t.hem-14,1900),c=bodyShade(rigCloth(),.24),gold='#e9c987';
 const back=`M662 998 Q733 979 756 1020 Q776 1069 755 1201 L777 ${end-105} Q751 ${end-85} 706 ${end-99} Q687 1420 687 1189Z`;
 const near=`M673 995 Q625 1024 577 1061 Q522 1113 459 1101 Q427 1117 429 1165 Q458 1195 512 1173 C598 1137 608 1088 649 1064 Q626 1208 612 1390 L596 ${end-7} Q555 ${end+13} 516 ${end-1} Q548 1456 552 1230 Q545 1164 557 1123 Q625 1045 673 995Z`;
 return rigFill(back,bodyShade(c,.13))+rigFill(near,c)+sideClothLine(`M446 1159 Q508 1194 584 1110 M575 1191 Q571 1418 536 ${end-21} M519 ${end-13} Q555 ${end+1} 596 ${end-19} M711 ${end-111} Q746 ${end-99} 774 ${end-120}`,gold,5);
}
function leftProfileBodiceSvg(){
 if(garmentDesign().wovenSuit)return wovenKameezSvg(true);
 const key=state.shirt,t=garmentTemplate(),cut=sideGarmentCut(t,key),c=rigCloth(),{h,front,back}=cut;
 const neck=bodyShapeProfile().profileHeadDrop
  ?'M552 825 Q607 850 681 829 C676 865 668 913 674 946 C678 975 684 994 690 1016 L677 1104 L464 1169 Q464 1102 511 1031 C539 1003 554 981 555 951 C556 904 552 858 552 825Z'
  :'M552 825 Q607 850 681 829 L678 960 Q680 985 690 1016 L677 1104 L464 1169 Q464 1102 511 1031 Q554 992 552 953Z';
 const base=t.layeredVest?t.sleeveColour:c;
 const outline=cut.outline;
 let art=rigFill(neck,'url(#skinFill)')+chinNeckShadowSvg(neck,true)+premiumSurface(outline,base,'premiumBodice');
 art+=`<defs><clipPath id="profileGarmentCut"><path d="${outline}"/></clipPath></defs><g clip-path="url(#profileGarmentCut)">`;
 if(t.layeredVest)art+=premiumSurface('M482 1001 L526 986 Q610 1018 676 972 L733 1011 Q684 1074 699 1140 Q718 1177 772 1188 L788 1473 Q653 1505 496 1492 L472 1446 L441 1491 L419 1482 L412 1138Z',c,'premiumVest')+rigDetail('M471 1446 L496 1492 Q653 1505 788 1473',5);
 art+=sidePrint(t,cut)+sideGarmentTrim(t,cut);
 art+=sideGarmentDetails(t.layeredVest?{...t,buttons:true,pocket:true}:t,cut,key);
 art+=key==='playsuit'?rigDetail('M476 1047 Q426 1179 417 1408',3)
  :sideClothLine(`M${front-5} ${h-14} Q621 ${h+10} ${back+5} ${h-14}`,bodyShade(base,.27),3.4);
 art+='</g>';
 art+=rigDetail(`M542 990 ${cut.neckline}`,4)+sideNeckwear(t,key);
 if(t.dupatta&&state.headwear!=='chunni')art+=sideDupattaSvg(t);
 return art;
}

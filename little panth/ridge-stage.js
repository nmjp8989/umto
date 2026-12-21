// The final 39 fables use Grove's deterministic camera, native Studio humans and Umto animal rigs.
(()=>{
'use strict';
const mission=+document.body.dataset.mission;
const roles=["wolf pack lamb little dog", "wolf lamb", "wolf lamb", "wolf lamb lion", "fox donkey lion", "bear lion fox baby-goat", "lion wolf jackal fox", "man friend", "wolf mother boy dog", "man spirit", "hare goat lion", "man fish", "man hero horse", "man donkey", "bull team", "farmer stork crane bird", "farmer lamb pig", "man friend elder", "boy girl frog small", "man donkey elder", "man friend", "man friend", "farmer wolf lamb little", "farmer crane bird", "elder man friend", "farmer snake", "stag rabbit goat", "farmer goat guest", "man friend", "man lion", "man dog donkey", "farmer goat", "elder man friend", "boy mother", "man friend bear", "farmer lamb little lion", "man elder donkey", "elder boy donkey girl", "hero monkey infant rabbit baby-goat"][mission-117].split(' ');
const people={man:'adult-harpreet',friend:'sikh-young-man',farmer:'elder-baldev',mother:'adult-anaya',boy:'kid-rohan',girl:'kid-meher',spirit:'elder-baldev',hero:'elder-baldev',elder:'elder-baldev'};
const aliases={pack:'wolf',little:'lamb',team:'bull',small:'frog',bird:'crane',guest:'goat',infant:'monkey'};
const animals=roles.filter(id=>!people[id]).map(id=>aliases[id]||id);
let bridge;
async function prepare(){
 await Promise.all([LPCast.prepare([...new Set(animals)]),roles.some(id=>people[id])?UmtoNativeCharacterPlayer.open(document.getElementById('queue-studio')).then(x=>bridge=x):null]);
}
const tracks=[
 'bark ribbon step step twig bark','plop step plop gust step twig','twig step sip gust step plop','step twig drum step ribbon step','step gust ribbon drum twig step','step drum drum gust twig step','step twig ribbon step drum gust',
 'step chirp gust ribbon gust chirp','step twig ribbon chirp bark step','gust gust plop gust step twig','twig drum ribbon gust step spring','ribbon plop plop sip twig ribbon','step plop twig gust drum step','step gust ribbon twig drum step','step twig drum twig step step','wings chirp step ribbon wings wings','step twig step step gust step','step ribbon twig step drum ribbon','chirp plop plop plop ribbon spring','ribbon step step drum twig step','step ribbon step twig spring step','gust plop wings gust plop step','step twig chirp step drum gust','chirp wings ribbon wings twig wings','step ribbon drum twig plop gust','gust ribbon gust twig drum step','step chirp spring twig gust step','gust step ribbon step gust step','chirp step plop gust ribbon step','step twig step drum ribbon gust','bark step step drum twig ribbon','chirp step twig twig ribbon step','ribbon step twig step drum plop','spring twig step gust ribbon spring','step twig step gust step step','plop step twig gust drum step','step gust ribbon step step gust','step step step drum twig step','chirp spring ribbon twig chirp spring'
];
// Reaction beats in story order. Prop contacts override the talking hand.
const acting={
 124:'worried relief curious skeptical astonished embarrassed',
 125:'calm worried worried relief determined relief',
 126:'worried curious smile curious skeptical confused',
 128:'calm astonished delight curious think smile',
 129:'proud surprise worried determined determined relief',
 130:'calm curious worried fear astonished relief',
 132:'calm curious skeptical determined think calm',
 133:'curious surprise worried confused think relief',
 134:'smile delight skeptical worried embarrassed relief',
 135:'delight smile surprise astonished worried relief',
 136:'calm calm proud confused determined smile',
 137:'proud proud curious skeptical embarrassed smile',
 138:'curious curious delight astonished confused laugh',
 139:'worried skeptical smile calm fear sad',
 140:'determined curious worried confused determined relief',
 141:'calm curious determined worried delight proud',
 142:'worried curious calm astonished fear relief',
 144:'worried relief smile curious astonished embarrassed',
 145:'curious curious fear worried determined relief',
 146:'proud skeptical delight curious astonished smile',
 147:'smile delight curious fear astonished relief',
 148:'calm worried determined astonished worried embarrassed',
 149:'delight determined curious skeptical sad embarrassed',
 150:'curious fear worried calm determined delight',
 151:'smile fear astonished fear relief embarrassed',
 152:'calm worried curious determined fear relief',
 153:'smile worried skeptical angry astonished embarrassed',
 154:'smile curious worried embarrassed astonished relief',
 155:'smile delight curious calm relief smile'
}[mission]?.split(' ');
const gestures=['explainRight','explainLeft','explainAlternate','explain','explainRight','explainLeft'];
function eventsFor(sc){
 const n=+sc.id.slice(1)-1,key=mission+'-'+n;
 const sound=tracks[mission-117].split(' ')[n];
 const starts=({'121-3':[.64],'128-1':[.52],'129-1':[.63],'131-3':[.24,.5,.78],'135-1':[.42,.64,.86],'135-2':[.65],'137-4':[.71],'140-4':[.31,.56,.8],'145-2':[.61],'147-3':[.67],'148-2':[.74],'149-2':[.23,.39,.55],'154-4':[.43]})[key]||[.29];
 return starts.map(f=>({sound,ms:Math.round(f*sc.lines[1].start)}));
}
function stage({stage,lineNow,word,node,n,m,t,T,b,q,move,pulse,draw,travel,still,sc,sway,speaker,lip,wide,G,E,P,line,at,many,flower,tree,tuft,splash,dust,tx,set,actors}){
 let back='',front='',focus=[638,396,1148],reply;
 const sin=Math.sin,cos=Math.cos,pi=Math.PI,A=(i,a=.1,z=.87)=>n<i?0:n===i?q(a,z):1;
 const place=(x,y,k,art,r=0)=>G(at(x,y,k)+' rotate('+r+')',art);
 const wood='#874727',dark='#54302c',honey='#ffd467',red='#ac4534',pale='#ffeaca',teal='#317464';
 const box=(x,y,w,h,c='#ab693f',s=wood,r=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'" stroke="'+s+'" stroke-width="4"/>';
 const L=(x,y,X,Y,c=wood,w=5)=>line('M'+x+' '+y+'L'+X+' '+Y,c,w);

 const eyes=(x,y)=>E(x,y,7,8,dark)+E(x-2,y-3,2,3,'white');
 const glint=(x,y,k=1)=>place(x,y,k,P('M0 -27L6 -6L24 0L6 6L0 27L-6 6L-24 0L-6 -6Z',honey));
 const tint=(id,f)=>actors.get(id).g.style.filter=f;
 const arc=(x,y,X,Y,u,h=120)=>[x+(X-x)*u,y+(Y-y)*u-h*4*u*(1-u)];
 const nod=(p,id,degrees,x=0,y=0)=>{const e=p[id];if(e)tx(e,(e.getAttribute('transform')||'')+' rotate('+degrees+' '+x+' '+y+')')};
 const hand=(x,y,weight=1,pose='fist')=>({target:{x,y},weight,hand:pose});
 const cue=sc.lines[1].actor;
 const follow=(id,x,y,h)=>{if(id===cue&&x>96&&x<1184)reply=[x+(640-x)*.22,y-h*.49,Math.min(1218,Math.max(680,h*2.59))]};
 const human=(id,x,y,dir=1,o={})=>{
   const h=o.h||({boy:252,girl:249,hero:367}[id]||335);
   if(!actors.has(id)){
    const g=node(stage.layer);stage.layer.insertBefore(g,stage.front);g.dataset.actor=id;
    const shadow=node(stage.shade,'ellipse');
    const rig=new UmtoNativeCharacterPlayer.Character(bridge,stage.svg,node(g),node(g),{preset:people[id],serial:m*1000+n*20+roles.indexOf(id),view:'right',height:h});
    actors.set(id,{g,shadow,rig});
   }
   const {g,shadow,rig}=actors.get(id),talk=speaker===id;
   const walk=o.walk,flip=dir<0?-1:1;
   tx(g,'translate('+x+' '+y+') rotate('+(o.angle||0)+') scale('+flip+' 1) translate('+(-x)+' '+(-y)+')');
   set(g,'opacity',o.opacity??1);
   for(const [key,v] of Object.entries({cx:x,cy:y+2,rx:h*.21,ry:9,fill:'#42232336',opacity:o.air?0:o.opacity??1}))set(shadow,key,v);
   rig.paint({x,y,grips:[o.left||null,o.grip||null],walk:walk==null?null:walk/(h*.39),expression:o.face||acting?.[n]||'calm',gesture:o.gesture||gestures[n],lean:o.lean??(talk?1.4:0),gazeY:o.look||0},T,talk&&Number.isInteger(word)?UmtoNativeCharacterPlayer.voiceFrame(lineNow,word,t):null,still);
   follow(id,x,y,h);
   return g;
 };
 const walk=(id,X,Z,y,a=.03,z=1.24,o={})=>{
  const f=q(a,z),x=X+(Z-X)*f;
  human(id,x,y,Math.sign(Z-X),{...o,walk:f>0&&f<1?Math.abs(x-X):null});return x;
 };
 const beast=(id,x,y,k,mode='idle',clock=T,r=0,alpha=1)=>{
  follow(id,x,y,Math.abs(k)*({lion:303,crane:289,stork:286,hare:212,bull:258,stag:318,donkey:187,fish:105,snake:91}[id]||172));
  const p=draw(id,x,y,k,mode,clock,r,alpha);
  if(['pack','guest','bird','team'].includes(id))tint(id,'saturate(.67) brightness(.79)');
  if(['swim','jump','hop','glide'].includes(mode))set(actors.get(id).shadow,'opacity',0);
  return p;
 };
 const go=(id,x,X,y,k,a=.04,z=1.06,mode='walk',rest='idle')=>{
  const f=q(a,z),pos=x+(X-x)*f,active=f>0&&f<1;
  const period=mode==='run'?7.8:({wolf:51,dog:36,donkey:29,lion:32,bull:52}[id]||29);
  return beast(id,pos,y,Math.sign(X-x)*k,active?mode:rest,active?Math.abs(pos-x)*period/k:T);
 };
 const jump=(id,x,y,X,Y,k,u,h,mode='fly')=>{
  const [xx,yy]=arc(x,y,X,Y,u,h);
  return beast(id,xx,yy,k,u>0&&u<1?mode:'idle',T,6*sin(pi*u*2));
 };
 const run=(id,x,X,y,k,a,z)=>go(id,x,X,y,k,a,z,'run');
 const gate=(x)=>place(x,0,1,box(-15,326,29,254)+box(0,392,697,26)+box(0,506,697,28)+many(8,i=>box(70+86*i,363,21,205)));
 const hut=(x,y,k)=>place(x,y,k,box(-246,-314,492,314,'#e6af72')+P('M-296 -302L0 -453L296 -302Z','#b04d36',dark,8)+box(-80,-240,160,242,'#513537')+box(-206,-216,84,96,'#ffe2a0')+L(-164,-216,-164,-120));
 const cave=(x,y,k)=>place(x,y,k,P('M-303 0Q-266 -217 -134 -261Q51 -421 206 -209L299 0Z','#796d66')+P('M-159 0Q-141 -230 -11 -222Q134 -235 160 0Z','#392833'));
 const fruit=(x,y,k=1)=>place(x,y,k,E(0,0,27,23,'#ce4e32')+E(10,-23,14,6,teal)+E(-11,-7,5,4,pale));
 const hay=(x,y,k)=>place(x,y,k,many(16,i=>G('translate('+(i*11-86)+' 0) rotate('+(i*47%50-25)+')',tuft(0,0,1+i%4*.23,i%2?'#699045':'#96af43'))));
 const grain=(x,y,num=16)=>many(num,i=>place(x+i*43%95-48,y-(i%3)*9,1,E(0,0,10,5,honey),i*41));
 const hill=(x,y,k)=>place(x,y,k,P('M-110 0Q-89 -115 0 -113Q89 -106 110 0Z','#8e8779')+P('M-101 -28Q-53 -147 60 -84Q-12 -95 -101 -28','#b5ac92'));
 const water=[118,119,128,135,138].includes(m);
 if(water){
  back+=many(19,i=>E((T*.061+i*83)%1380-47,554+i*47%150,17+i%6*5,2,'#effeffa6'));
  if(m!==138)back+=E(120,522,329,48,'#78904f');
 }else back+=P('M0 549Q433 470 1280 536V648Q603 596 0 669Z','url(#lpSand)')+many(38,i=>E(i*61%1280,546+i*37%80,4+i%5,2,'#9b5f4140'));
 if([117,125,133,139,147,148,152].includes(m))back+=gate(640);
 if([132,140,141,143,144,148].includes(m))back+=many(6,i=>P('M'+(i*243-201)+' 667l251 -206h40l-197 206Z','#a577413b'));
 const snow=m===142||m===126&&n<2;
 if(snow||m===144&&n<2){
   back+=P('M0 0H1280V720H0Z','#49647541')+(snow?P('M0 508Q387 419 702 503T1280 495V720H0Z','#ecf5fa'):'');
   front+=many(88,i=>{let x=(i*137+T*.042)%1420-85,y=(i*213+T*(snow?.08:.32))%738;return snow?E(x,y,2+i%4,2+i%4,'#ffffffcf'):L(x,y,x-8,y+24,'#d6eaf6ae',3)});
 }
 const wheel=(x,y,r,d)=>place(x,y,r/60,E(0,0,60,60,dark)+E(0,0,51,51,'#e5a75c')+E(0,0,43,43,'#7c472d')+many(8,i=>place(0,0,1,L(0,0,0,-46,'#e0a25c',7),45*i))+E(0,0,14,14,wood)+E(0,0,7,7,pale),d/r*57.296);
 const cart=(x,y,k,d)=>place(x,y,k,box(-150,-163,300,98)+many(3,i=>box(-157,-161+31*i,314,27,'#d89852'))+wheel(-95,-61,60,d/k)+wheel(95,-61,60,d/k));
 const rings=(x,y,u)=>many(3,i=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(24+i*22+u*92)+'" ry="'+(5+i*4+u*24)+'" fill="none" stroke="white" stroke-width="3" opacity="'+(1-u)+'"/>');
 const rays=(x,y,k)=>place(x,y,k,many(5,i=>place(0,0,1,L(0,-33,0,-69,honey,8),i*29-58)));
 const stone=(x,y,k=1)=>place(x,y,k,E(0,0,22,14,'#746f68')+E(-5,-5,13,6,'#aca598'));
 const coin=(x,y,k=1)=>place(x,y,k,E(0,0,17,18,'#b16a24')+E(0,-3,15,15,honey)+E(-5,-9,5,3,'white'));
 const bag=(x,y,k=1)=>place(x,y,k,P('M-22 -93L22 -93L13 -68Q81 0 0 0Q-81 0 -13 -68Z',red,dark,4)+L(-18,-69,18,-69,honey,7)+coin(0,-34));
 const steam=(x,y,k)=>place(x,y,k,many(3,i=>G('translate('+(i*19-21)+' '+(-10*sin(T/307+i))+')',line('M0 0q-16 -17 0 -33t0 -29','#ffffffb9',6))));
 const halo=(x,y)=>E(x,y,85+sway*6,85+sway*6,'#ffdf734d')+E(x,y,68,68,'#ffed96ad');
 const prints=(x,y,count,step)=>many(count,i=>place(x+i*step,y+18*(i%2),1,E(0,0,13,10,'#75442f77')+many(3,j=>E(14+(j%2)*6,j*10-11,4,4,'#75442f77'))));
 const crown=(x,y,k=1)=>place(x,y,k,P('M-55 0L-68 -60L-28 -32L0 -78L30 -32L66 -60L55 0Z',honey,wood,4)+E(0,-26,10,12,red));
 const bob=(u)=>sin(pi*u);
 switch(m){
 case 117:{
  const attack=A(4,.12,1.45),retreat=A(5,.32,.94);
  if(n===5)run('pack',106,-151,506,.72,.3,.69);else if(n===0)go('pack',-180,106,502,.72,.08,.95);else beast('pack',106,502,.72);
  if(n<4)go('wolf',n>1?278:n?155:-165,n?282:155,583,.97,.06,.8);
  else if(n===4)run('wolf',282,585,583,1,.12,1.45);
  else run('wolf',585,-164,583,1,.32,.94);
  beast('lamb',902+80*attack,552,-1,n===0?'graze':'idle');
  beast('little',1080+52*attack,604,-.79,n<2?'graze':'bleat');
  if(n===3)go('dog',570,1460,625,.77,.11,1.55);
  else if(n===5)run('dog',1400,429,624,.77,0,.84);
  else if(n<3)go('dog',n?574:792,570,612,.77,.04,.77,'walk','bark');
  if(n===5)front+=dust(583,604,retreat);
  focus=n===4?[774,462,950]:wide;break;
 }
 case 118:{
  back+=E(1018,559,260,50,'#859849');
  const u=n===2?q(.03,1.42):(b/2),x=323+628*u;
  front+=place(x,582+13*sin(9*u),1,P('M-33 0Q-8 -39 34 0Q0 24 -33 0',honey)+L(-41,1,20,0,wood,2),sway*14)+rings(x,585,(T/1500)%1);
  if(n===5){run('lamb',953,1410,552,.84,.02,.74);run('wolf',214,345,518,1,.14,.8)}
  else {go('wolf',n>1?227:n?188:-140,n?229:188,516,1,.06,.86);beast('lamb',966,550,-.87,n?'idle':'graze')}
  focus=n===2?[x,497,762]:wide;break;
 }
 case 119:{
  back+=tree(130,509,1.5)+E(663,514,347,34,'#95a854');
  beast('wolf',253,518,1.13,'idle',T,6+2*sway);
  front+=place(314,493,1,box(-14,-19,28,34,pale,wood)+L(-13,3,13,-6,'#c49168',3));
  if(n===4)go('lamb',646,902,504,1,.28,1.26);
  else if(n===5)go('lamb',902,989,507,1,0,.78);
  else go('lamb',n>1?649:n?766:1008,n?646:766,509,1,.07,1.12);
  if(n===2)front+=rings(791,594,q(.16,1.54));
  if(n===3)front+=rays(650,309,pulse(.52,1.43));break;
 }
 case 120:{

  go('wolf',n?303:32,306,558,1.07,.1,.87);
  go('lamb',n?549:265,n===5?1411:550,602,.82,.19,.92,'run');
  if(n>0)go('lion',n===1?1530:n===2?983:901,n>1?899:983,538,.92,.1,.98,'walk',n===2?'roar':'idle');
  if(n===2)front+=dust(774,563,q(.2,.8));
  if(n===5)focus=[962,443,1120];break;
 }
 case 121:{
  const pit=A(3,.43,.76),u=A(3,.05,.5);
  back+=E(626,573,185,41,dark)+many(34,i=>place(475+i*9+(i%2?140:-140)*pit,563+13*sin(i)-bob(pit)*(41+i%9*12),1,E(0,0,21,11,i%2?teal:'#8eab44'),i*79+pit*139));
  if(n===5)run('donkey',623,-181,571,.94,.19,.99);
  else beast('donkey',n?353+273*u:move(0,1,12,353),568+80*pit,.94,n===0||n===3&&u<1?'walk':'idle',T,-9*bob(pit));
  if(n>=3&&n<5)front+=P('M436 569Q618 636 814 569L814 720H436Z','#b79868')+hay(637,646,.65);
  if(n===5)run('fox',828,1476,603,.76,.02,.73);
  else go('fox',n===0?252:n<3?596:838,n===2?812:n===0?596:n===1?621:822,611,.72,.02,.94);
  if(n)go('lion',n===1?1533:n>4?1054:1119,n>=4?1050:1110,520,.78,.06,1,'walk',n===4?'roar':'idle');
  if(n===3)front+=dust(626,594,q(.58,.97));break;
 }
 case 122:{
  const clash=n===2?pulse(.09,.77)+.76*pulse(.82,1.37):0;
  if(n===5)run('baby-goat',752,1430,631,.87,0,.85);
  else beast('baby-goat',644+108*A(4),622,.86,'idle',T,4*sway);
  const rest=n>2;
  beast('bear',140+192*A(0)+133*clash,527,1.33,n===0||clash?'walk':'idle',T,rest?16+2*sway:9*clash);
  beast('lion',1430-486*A(1)-131*clash,515,-.83,n===1?'walk':rest?'sleep':clash?'roar':'idle',T,-7*clash);
  if(n===2)front+=dust(604,555,q(.39,.82))+dust(682,551,q(1,1.54))+rays(628,327,clash);
  if(n>=4)run('fox',n===4?-150:944,n===4?944:1483,666,.67,.04,n===4?1.45:.73);break;
 }
 case 123:{
  const take=[A(2),A(3),A(4),A(1)];
  beast('lion',273,537,.86,n===4?'roar':'idle');
  go('wolf',n?661:892,659,484,.79,.03,.83);
  go('jackal',n?867:1110,865,528,.85,.06,.97);
  if(n===5)go('fox',1094,1466,575,.78,.06,.9);else beast('fox',1094,575,-.78);
  for(let i=0;i<4;i++){
   let x=557+158*i-(333+i*52)*take[i];
   front+=place(x,640-i%2*41,A(1,.03+i*.17,.25+i*.17),E(0,0,66,18,teal)+fruit(-13,-21,.84)+grain(17,3,5));
  }
  if(n>1)front+=crown(315,318,A(2));focus=n===1?[755,490,990]:wide;break;
 }
 case 124:{
  const wind=n===4?pulse(.11,1.72):0;
  back+=tree(791,548,1.77)+E(716,569,403-184*wind,58,'#2e4c444d');
  walk('friend',n===0?196:n===1?536:762,n===0?536:762,583,.1,.87,{lean:7+5*A(5)});
  if(n<2)walk('man',n?395:55,n?621:395,594,.1,.87);
  else human('man',522,593,1,{lean:10*A(5),grip:hand(592,337+25*sin(T/326),n===2?1:0)});
  if(n===2)front+=place(592,337+25*sin(T/326),1,L(0,0,23,-44)+E(30,-54,32,42,teal),sway*23);
  front+=many(12,i=>{let u=(T/5200+i*.19)%1;return place(360+i*67-208*wind*u+38*sin(7*u),96+u*515,.8,E(0,0,16,7,i%2?'#97ae4d':honey),u*530)});
  if(n===4)reply=[719,329,1121];break;
 }
 case 125:{
  back+=hut(817,541,1.28);
  let u=A(3),x=469+118*u;
  front+=box(565,548,123,37)+wheel(666,593,25,0)+wheel(x,593-14*bob(u),25,118*u);
  human('boy',730,579,-1,{face:n<3?'sad':'delight',lean:n<3?11:0});
  human('mother',903,581,-1,{lean:9*u,grip:hand(796,404,u,'open')});
  if(n<3)front+=many(2,i=>E(707+i*41,391+(T/21+i*30)%60,4,7,'#8cd9fb'));
  if(n===5)run('wolf',284,-221,586,1,.03,.82);else go('wolf',n?279:-162,284,581,1,.05,.9);
  if(n>=4)run('dog',n===4?1360:531,n===4?531:190,649,.72,.09,.96,'run');
  focus=n===1||n===3?[736,450,850]:wide;break;
 }
 case 126:{
  const x=813+139*A(4)+450*A(5),lift=A(3),blow=n===1||n===3?pulse(.13,1.34):0;
  if(n>1)back+=hut(721,556,1.48)+box(520,434,185,140);
  human('spirit',x,575,n>=4?1:-1,{walk:n>=4&&b<.87?x:null,face:'worried'});
  front+=place(x,254,1,P('M-47 21Q-72 -8 -56 -38Q-45 -8 -22 1M47 21Q72 -8 56 -38Q45 -8 22 1',pale,wood,3));
  const X=609-70*lift,Y=430-39*lift;
  human('man',417,575,1,{lean:blow*8,grip:hand(n===1?501:X-18,n===1?333:Y-12,n===1?1:lift,'open'),left:hand(455,336,n===1?1:0,'open')});
  if(n>1)front+=place(X,Y,1,P('M-61 -48H61Q49 0 0 0T-61 -48',teal,wood,3)+E(0,-48,59,9,'#e69547')+steam(17*blow,-61,1-.77*A(4)));
  front+=place(454,311,blow,many(3,i=>line('M0 '+(i*6)+'q48 0 91 '+i*15,'#ffffffbc',4)));
  focus=n===1||n===3?[532,369,725]:wide;break;
 }
 case 127:{
  if(n<2)go('lion',n?966:1410,940,537,.9,.02,.93,'walk','roar');
  if(n===1)run('goat',566,-158,569,1,.21,1.15);
  else if(!n)beast('goat',546,572,1.07);
  else go('goat',n===2?1432:930,928,536,.93,.12,.98);
  const f=n===3?pulse(.06,1.3):0,x=n===5?move(.03,.87,396,1471):n===0?212:396;
  const p=beast('hare',x,613,n===5?1:.91,n===5?'run':'idle');
  nod(p,'hare-ear-near',-32*f);
  if(n>1)back+=place(x,609,1,E(88,3,142,26,'#534639a8')+E(210,-9,52,27,'#534639a8')+place(224,-10,1,E(66,0,80,10,'#534639ad'),-11-f*22)+E(295,12,78,10,'#534639ad'));
  focus=n>=2&&n<5?[544,484,844]:wide;break;
 }
 case 128:{
  const cast=A(0),dip=A(1,.38,.67),pull=A(2),drop=A(5,.1,.74);
  const X=432+323*cast-152*pull-175*drop,Y=282+302*cast+54*dip-292*pull+160*drop;
  const tip=509+231*cast-147*pull-157*drop;
  human('man',246,526,1,{grip:hand(336,368),left:hand(318,386),lean:9*dip-13*pull});
  front+=line('M303 399Q'+(tip-70)+' 109 '+tip+' '+(163+44*dip),wood,10)+L(tip,163+44*dip,X,Y,'#493438',2)+E(X,Y,11,16,red);
  beast('fish',X+37,Y+53,-.55,'swim',T,19*sway-50*pull,cast*(1-drop));
  front+=rings(755,586,n===1?q(.38,1):1)+splash(736,600,n===2?q(.17,.77):1)+place(431,552,1,box(-69,-83,138,83,'#dd9747')+many(4,i=>L(-60,-70+i*17,60,-70+i*17)));
  focus=n===1?[722,505,740]:[490,365,941];break;
 }
 case 129:{
  const d=312*A(0)+76*A(1,.05,.63)+177*A(4,.36,1.52)+410*A(5),x=133+d;
  const sink=A(1,.33,.65)-A(4,.44,1.04);
  back+=E(627,590,118,24,'#71412f')+L(x,469,x+324,492,wood,14);
  beast('horse',x+349,575,1.18,n===0||n===5||n===4&&b>.36?'walk':'idle',d*34);
  front+=cart(x,582+39*sink,1,d)+E(621,604,101,16*sink,'#75442e');
  if(n===1||n===4)front+=splash(608,589,q(.56,1),'#855131');
  const push=n>=4;
  human('man',x-252,595,1,{walk:n===0||push?d:null,look:n===2?-1:0,lean:push?17:0,grip:hand(x-151,458,push?1:0)});
  if(n===3){back+=halo(671,122);human('hero',671,324,-1,{air:true,h:244,opacity:q(.01,.44)});front+=many(6,i=>E(537+54*i,304+12*sin(i+T/760),78,44,'#ffffffe0'))}
  focus=n===1?[593,503,808]:wide;break;
 }
 case 130:{
  back+=P('M860 474L1280 413V720H889L823 572Z','#866856')+P('M859 470L916 602L1280 481V720H955Z','#474242');
  const u=A(0)+A(1),f=A(4,.2,.56),turn=n===5,x=267+209*u+53*f-900*A(5);
  beast('donkey',x,553+29*f,turn?-1:1,u>0&&u<2||turn?'walk':'idle',x*31,15*f*(1-A(5,.02,.17)));
  human('man',x-309,581,turn?-1:1,{walk:n<2||turn?x:null,lean:n===2?-12:0,grip:hand(x-222,442,turn?0:1)});
  if(!turn)front+=line('M'+(x-222)+' 442q180 '+(n===2?-23:48)+' 307 -23',wood,5);
  if(n===3||n===4)front+=many(6,i=>stone(...arc(822,557,1007,775,q(.16+i*.088,.76+i*.088),45),.45+i*.07));
  front+=hay(843,651,1);break;
 }
 case 131:{
  const d=n*114+114*q(0,1.99),x=174+d*.83,y=610-72*d/684+29*(n===2?pulse(.1,1.18):0);
  back+=L(x,y-118,x+422,y-149,wood,13);
  beast('team',x+325,y-44,.79,'walk',d*45);
  beast('bull',x+408,y+21,.89,'walk',d*45+540);
  front+=many(3,i=>bag(x-79+i*81,y-130,1.4))+cart(x,y,.99,d*.83)+L(x+403,y-206,x+485,y-126,wood,18);
  if(n===3)front+=rays(x+93,y-123,.52+.33*sin(T/117))+many(3,i=>E(x+497+i*11,y-143+(T/18+23*i)%66,4,8,'#aeeafd'));
  if(n===1||n===2)reply=focus=[x+53,y-123,740];else focus=[x+207,y-157,1112];break;
 }
 case 132:case 140:{
  const net=m===132,u=net?A(3,.18,.77)-A(5,.01,.38):0;
  const fly=net?A(5,.36,1.25):A(2,.14,.86)-A(3,.04,.92)+A(4,.53,1.66);
  const land=A(1);
  for(let i=0;i<6;i++)back+=grain(344+i*135,546+i%2*45,17-Math.floor(A(2)*8));
  const fx=net?-112+342*A(3):191;
  human('farmer',fx,568,1,{walk:net&&n===3?fx:null,grip:hand(fx+109,400,net?u:n>=2?1:0)});
  (net?['stork','crane','bird']:['crane','bird']).forEach((id,i)=>{
    const v=id==='stork'?0:1-land,x=493+i*228+v*331+fly*818;
    beast(id,x,559+i%2*38-v*191-fly*327,(v||n===3&&!net||n===2&&net&&i)&&(!fly||n===3)?-.73:.73,v||fly?'fly':n===2||!net&&n===3?'forage':'idle',T+i*300);
  });
  if(net)front+=place(395,604,1,G('scale(1 '+u+')',many(16,i=>L(42*i,0,83+32*i,-311,'#603924a8',3))+many(10,i=>L(i*9,-i*34,636-8*i,-i*34,'#603924a8',3))+L(85,-310,560,-310)));
  else if(n>=2)front+=place(300,396,1,line('M0 0Q67 -146 137 -38T254 -82',wood,4)+(n>=4?many(4,i=>place(65+i*48,-66+i%2*40,1,box(-16,0,32,46,'#94b6bd',dark),sin(T/87+i)*36))+rays(405-300,-112,.7):''),sin(T/168)*23);
  break;
 }
 case 133:{
  const f=A(2),x=501+162*f;
  human('farmer',-126+386*A(1,.04,.92)+155*f,582,1,{walk:n===1||n===2?386*A(1,.04,.92)+155*f:null,face:n>=4?'worried':'calm'});
  go('lamb',n?920:1030,911,570,.97,.12,.97,'walk',n<3?'graze':'idle');
  if(!n)go('pig',-110,501,601,1.05,.02,1.18);
  else beast('pig',x,601-(n===2?40*Math.abs(sin(b*8)):0),1.05,n===2?'run':'idle');
  if(n===2||n===4)front+=rays(x+103,443,.61+.25*sway);break;
 }
 case 134:{
  const lift=A(1,.34,1.06),give=A(5),x=700-26*lift+124*give,y=569-145*lift;
  const d=A(0),e=1390-481*A(4);
  human('friend',41+293*d,552,1,{walk:n?null:293*d,face:n>2?'worried':'delight'});
  human('man',249+320*d,591,1,{walk:n?null:320*d,lean:n===1?26*pulse(.03,.99):0,grip:hand(x,y,lift-give)});
  if(n>=3)human('elder',e,573,-1,{walk:n===4?1390-e:null,grip:hand(x,y,give)});
  front+=bag(x,y+53,.77)+glint(x+22,y-10,n===1?pulse(.01,.6):0);
  focus=n===1?[619,477,748]:wide;break;
 }
 case 135:{
  const toss=n===1||n===2,u=toss?q(.22,.86):0,X=427+605*u,Y=377+190*Math.min(1,u*2)-Math.abs(sin(3*pi*u))*91;
  human('girl',133,507,1,{h:224,face:n>2?'worried':'delight'});
  human('boy',341,525,1,{lean:14*bob(u),grip:hand(427,377+77*A(5),1)});
  for(let i=0;i<2;i++){
   const x=755+287*i,v=(toss||n===5)?q(.34+i*.23,.71+i*.23):0;
   back+=E(x,604-i*57,104,19,teal);
   jump(i?'small':'frog',x-36,595-i*57,x+46,594-i*57,-.94,v,111,'hop');
   front+=rings(x,604-i*57,(T/2140+i*.32)%1);
  }
  front+=stone(X,Y+77*A(5),.63);
  if(toss)for(let i=0;i<3;i++){const v=q(.42+i*.215,.75+i*.215);front+=splash(617+204*i,571,v)+rings(617+204*i,576,v)}
  if(n===3)focus=[891,501,723];break;
 }
 case 136:{
  const d=A(0),unload=A(4),x=270+293*d;
  back+=hut(1057,498,1.04);
  human('elder',951,570,-1,{lean:32*(A(1)-A(2)+A(5))});
  human('man',x-240,579,1,{walk:n?null:d*293});
  beast('donkey',x,583,1.18,n?'idle':'walk',d*9000,n===2?-6*pulse(.08,1.23):0);
  front+=place(x+209*unload,427+141*unload-61*bob(unload),1,box(-80,-177,160,177,honey)+box(-69,-167,138,155,red)+many(12,i=>place(0,-92,1,E(0,-39,9,23,pale),30*i))+E(0,-92,28,28,honey)+many(9,i=>flower(i*17-69,15+17*sin(i*.39),.46,i)));
  focus=n===4?[720,417,898]:wide;break;
 }
 case 137:{
  const start=A(4,.02,.36),jumping=A(4,.36,.71),x=188+223*start+214*jumping;
  human('friend',1066,568,-1,{grip:hand(954,435,n===3?1:0,'open')});
  human('man',x,577-bob(jumping)*113,1,{walk:n===4?x:null,air:jumping>0&&jumping<1,lean:13*bob(start)-8*bob(jumping),grip:hand(x+122,333,n===1?1:0,'open')});
  front+=stone(410,608,A(2,.04,.42))+stone(944,608,A(2,.42,.93));
  if(n>=2)back+=many(16,i=>L(436+i*31,601,450+i*31,601,pale,4));
  if(n>=4)front+=dust(627,579,q(.69,.96))+prints(590,596,Math.floor(2*jumping),42);
  if(n===5)focus=[683,517,865];break;
 }
 case 138:{
  const z=(n+q(.03,1.93))/6,x=1084-509*z,y=498+116*z+12*sway,k=.11+1.02*z*z;
  human('man',330,529,1,{grip:hand(402,274,n===1?1:0,'open')});
  human('friend',145,523,1,{lean:8*A(3)});
  front+=rings(x,y+7,(T/2300)%1)+place(x,y,k,box(-154,-62,308,76,n<3?dark:wood,dark,29)+E(-130,-23,28,37,'#ecb371')+E(-130,-23,16,26,wood)+E(-130,-23,12,18,'#ecb371')+line('M-73 -34q64 -24 132 -5t63 -1','#cc8250',6)+L(35,-40,64,-104,dark,18),sway*6)+E(x,y+12,k*179,14,'#9bdbd9bc');
  if(n===3)front+=splash(x,y,q(.34,.96));
  focus=[x,461,744];break;
 }
 case 139:{
  const f=A(4),x=134+361*A(1)+329*f;
  if(n===5)walk('farmer',-97,426,599,.03,.94,{face:'sad'});
  else human('farmer',688-867*A(3),524,n===3?-1:1,{walk:n===3?867*A(3):null});
  if(n===5)go('wolf',824,1480,570,.92,.03,.84,'run');
  else beast('wolf',x,590,.92,n===1?'walk':n===4?'run':'idle',x*(n===4?9:49));
  if(n<5)go('little',1063,n===4?1415:1075,541,.74,.17,1.62,'run','graze');
  if(n===4)run('lamb',859,1462,629,.92,.06,1.11);
  else if(n<4)beast('lamb',878,605,-.91,'graze');
  if(n===5)back+=prints(742,594,8,56);break;
 }
 case 141:{
  const grow=A(4,.27,1.78);
  if(n<2)human('elder',308,562,1,{grip:hand(409,435,A(1),'open')});
  for(let i=0;i<2;i++){
   const x=(n<2?643:337)+i*(n<2?285:496),u=n===2?(1-cos(b*pi*5+i*2))*.5:0;
   human(i?'friend':'man',x,577,n<2?-1:1,{lean:u*18,grip:hand(x+96,378+58*u,n===2||n===3?1:0)});
   if(n===2)front+=place(x+96,378+58*u,1,L(-37,-99,57,150,wood,13)+box(24,135,66,27,'#978e7b',dark),u*36-36)+splash(x+142,589,(b*2.5+i*.32)%1,wood);
   if(n===3)front+=many(14,j=>{const v=(b*1.41+j*.071)%1;return E(...arc(x+92,379,x+157+j*9,583,v,54),6,4,honey)});
  }
  if(n>=2)back+=many(13,i=>E(81+96*i,591,43,12,wood));
  if(n>=4)front+=many(38,i=>place(35+i*34,641,grow*(.64+i%4*.13),L(0,0,0,-139,teal,5)+many(8,j=>place(j%2?6:-6,-88-j*8,1,E(0,0,7,15,n===5?honey:'#9bb543'),j%2?29:-29)),sway*6+i%7-3));
  if(n===4)front+=many(69,i=>L(i*157%1280,(T*.43+i*191)%720,i*157%1280-9,(T*.43+i*191)%720+32,'#ddf4ffaa',3));
  break;
 }
 case 142:{
  const lift=A(2),strike=A(4,.17,.36),fall=A(4,.36,.81),x=682-154*lift-61*strike+243*fall+731*A(5);
  const y=568-131*lift-66*strike+197*fall;
  human('farmer',129+298*A(0)-129*fall,576,1,{walk:n?null:298*A(0),lean:24*(A(1)-lift)-7*strike,grip:hand(534,434,lift-strike)});
  back+=place(535,437,lift-fall,P('M-103 -46Q20 -19 150 -39L111 83L-67 53Z',red));
  beast('snake',x,y,n===5?.93:-.93,n===5?'walk':'idle',n<3?0:T,17*strike*(1-fall));
  if(n===4)front+=rays(436,348,pulse(.25,.61));focus=n<5?[529,437,844]:wide;break;
 }
 case 143:{
  back+=tree(243,482,1.26);
  beast('stag',291,570,1.03,n===0?'sleep':n===5?'graze':'idle');
  const eat=A(3,.04,1.91),bring=A(5),pile=.99*A(1)-.95*eat;
  if(n>=2){
   const x=1432-754*A(2)-241*bring;
   if(n===4)go('rabbit',680,1432,602,.85,.16,1.12,'run');
   else beast('rabbit',n===5?1432-959*bring:x,601,-.85,n===3?'nibble':n===2||n===5?'run':'idle');
   if(n===4)go('goat',970,1474,561,1.1,.14,1.47);
   else if(n<4)go('goat',n===2?1546:986,968,563,1.14,.01,.96,'walk',n===3?'graze':'idle');
  }
  front+=hay(555,603,pile)+hay(864,581,pile);
  if(n===5)front+=hay(1338-961*bring,528+70*bring,.67);break;
 }
 case 144:{
  back+=cave(816,547,1.42);
  walk('farmer',n?398:14,401,581,.1,.98,{grip:hand(486,437,n===2?1:0)});
  go('goat',n?619:213,621,587,1.13,.06,1.14,'walk',n===5?'graze':'idle');
  if(n>=4)go('guest',n===4?972:1439,1458,556,1.22,.48,1.89,'run');
  else beast('guest',975,557,-1.22,n===2||n===3?'graze':'idle');
  let u=A(2);
  front+=hay(509+360*u-155*A(5),492+85*u-96*bob(u),(.87-.55*A(3))*A(1)+.45*A(5))+hay(686,599,.19*u);
  break;
 }
 case 145:{
  back+=many(52,i=>glint(i*193%1270,i*77%241,.11+.12*(1+sin(T/493+i))))+E(696,564,181,43,dark);
  const fall=A(2,.36,.74)-A(4,.42,1.25),x=104+221*A(0)+212*A(1)+151*A(2,.06,.56)-254*A(4,.9,1.58)-386*A(5),y=564+211*fall;
  const fx=1429-461*A(3)-641*A(5);
  human('man',x,y,n===5?-1:1,{look:n<2?-60:32,walk:n<2||n===5?x:null,lean:n<2?-7:0,grip:hand(x+99,y-250,n===4?1:0)});
  front+=P('M509 565Q681 646 882 565L866 737H520Z','#99744f')+hay(721,649,.65);
  if(n===2)front+=dust(687,569,q(.58,.99));
  if(n>=3){
   human('friend',fx,569,-1,{walk:n===4?null:fx,lean:n===4?-8:6,grip:hand(fx-92,404)});
   front+=halo(fx-92,454)+box(fx-118,416,52,78,honey,dark)+L(fx-93,396,fx-93,424);
   if(n===4)front+=L(fx-94,403,move(.03,.39,871,x+99),move(.03,.39,432,y-250),pale,7);
  }
  if(n===3)focus=[806,432,976];break;
 }
 case 146:{
  const sign=n>=2;
  if(!sign)back+=tree(1061,541,1.44)+many(3,i=>L(1024+16*i,349,997+16*i,436,pale,5));
  else{
   const carving=(x,y,k,flip)=>place(x,y,k,box(-155,-361,310,361,'#9e8d78','#806854',28)+box(-180,-34,360,48,'#c5b59b','#806854')+
    place(-24,flip?-55:-165,1,E(0,-118,26,30,pale)+L(0,-88,0,-34,pale,26)+L(0,-74,59,-126,pale,14)+L(0,-73,-50,-51,pale,15)+L(-38,0,0,-34,pale,17)+L(33,0,0,-34,pale,17),flip?-70:0)+
    place(18,flip?-194:-103,1,E(-23,0,77,36,'#dab384')+E(43,-32,53,54,wood)+E(49,-30,36,34,honey)+eyes(59,-35)+L(-65,10,-76,55,honey,14)+L(4,12,31,55,honey,14)));
   back+=carving(n>=4?451:604,538,.97,false)+carving(769,563,.86*A(4),true);
  }
  walk('man',n?236:12,238,595,.06,.96,{grip:hand(357,361,n===2?1:0,'open')});
  if(!n)go('lion',338,695,545,.8,.02,1.16);
  else beast('lion',n===1?712:1043,552,n===1?.84:-.79,'idle',T,n===4?-11*pulse(.14,.84):0);
  if(n===4)front+=dust(866,576,q(.09,.8));
  focus=n===2||n===3?[619,381,848]:wide;break;
 }
 case 147:{
  back+=hut(268,527,1.17);
  const rear=n===3?pulse(.1,.82):0,scatter=A(3,.57,.9),x=1007-388*A(2)+68*A(4);
  human('man',366-107*scatter,580,1,{lean:-12*rear,grip:hand(469,461,n<2?1:0,'open')});
  if(n===0)run('dog',1120,580,627,.74,.06,.86);
  else if(n===2)run('dog',587,101,630,.74,.01,.72);
  else beast('dog',n===1?579:108,629,n===1?-.76:.76,'idle',T,n===1?32*pulse(.15,1.15):0);
  beast('donkey',x,560,n===5?1.18:-1.18,n===2?'run':'idle',T,26*rear);
  front+=place(533-97*scatter+267*A(5),599-52*bob(scatter)-162*A(5),1,box(-54,-68,108,68,'#d89852')+many(3,i=>L(-49,-16-i*17,49,-16-i*17)),82*(scatter-A(5)));
  for(let i=0;i<3;i++)front+=fruit(...arc(502+i*29,532,309+i*148,636,scatter,94+i*29),.74);
  break;
 }
 case 148:{
  const u=A(2,.23,.74),broken=A(2,.74,.75),x=588+288*A(0);
  human('farmer',353,583,1,{grip:hand(459,399-73*(1-u),n===2?1-u:0),lean:11*bob(u)});
  beast('goat',x,564,1.48,n===0?'walk':n===1?'graze':'idle',x*26+T*.46);
  const horn=actors.get('goat').g.querySelector('[fill*="goat-v5-horn"]');
  for(const el of [horn,horn.nextElementSibling])el.style.clipPath=broken?'polygon(-100px -57px,100px -57px,100px 0,-100px 0)':'none';
  if(n===2)front+=stone(...arc(454,326,879,338,u,129),.61*(1-broken))+rays(877,337,pulse(.7,.94));
  if(n>=2)front+=place(...arc(878,338,745,586,A(2,.75,1.13),38),broken,P('M-16 -27L10 5L-6 11Z',pale,wood,3),380*A(2,.75,1.13));
  if(n===3)focus=[849,409,687];break;
 }
 case 149:{
  back+=tree(878,537,1.61)+E(655,575,132,24,dark);
  const bury=A(1),steal=A(3,.44,.88),x=515+131*bury+126*steal+687*A(3,1,1.94),y=479+102*bury-112*steal;
  if(n!==3)human('elder',401,578,1,{lean:17*bury,face:n>=4?'sad':'calm',grip:hand(510,414,1-bury)});
  if(n===2||n===3)human('man',n===2?1005:1327-449*A(3,.02,.46)+687*A(3,1,1.94),591,n===3&&b<1?-1:1,{walk:n===3?x:null,grip:hand(x,y-64,steal)});
  if(n>=4)human('friend',898,589,-1,{grip:hand(802,416,1-A(5))});
  front+=bag(x,y)+hill(646,597,.61*(bury-A(2)+A(2,1.55,1.89)-A(3,.21,.44)));
  if(n===2||!n)front+=many(5,i=>coin(...arc(636,545,472+36*i,592,q(.07+i*.14,.45+i*.14),125),.86));
  if(n===5)front+=stone(...arc(802,416,655,571,A(5),53),1.69);
  focus=n===2?[616,480,747]:wide;break;
 }
 case 150:{
  const sweep=A(4,.23,.82),x=704-336*sweep-185*A(5),hit=n===1?pulse(.04,.61):0;
  back+=hut(246,505,1.12)+gate(607);
  human('boy',204+304*A(0)-280*A(1,.55,1.26),572,n===1&&b>.55?-1:1,{walk:n===0?304*A(0):n===1&&b>.55?280*A(1,.55,1.26):null,grip:hand(616,460,hit),face:n===1?'sad':'calm'});
  if(n>=2)human('mother',405+61*A(4),586,1,{grip:hand(527,411,n>=3?1:0),left:hand(561,442,n>=3?1:0)});
  if(n>=3&&n<5)front+=place(527,411,1,L(-69,-53,179,138,wood,12)+P('M161 131L189 99L260 125L211 191Z',honey,wood,3),sweep*62)+E(529,409,19,17,teal)+E(559,440,19,17,teal);
  front+=place(x,562-74*bob(sweep)-n%2*11,1,E(0,0,35,35,red)+E(-10,-11,9,7,pale),sweep*480);
  front+=many(9,i=>place(603+i*25,599,.74+i%3*.13,L(0,0,0,-167,teal,5)+many(5,j=>place(0,-32-j*28,1,P('M0 0L12 -19L14 -12L35 -28L29 -11L46 -12Q31 11 0 0',j%2?teal:'#89a844'),j%2?0:-121)),i*5-23+17*hit));
  if(n===1)front+=rays(607,467,hit*.65);break;
 }
 case 151:{
  const climb=A(2)-A(4,.95,1.88),lie=A(3,.04,.45)-A(4,.61,1.35),x=284+209*A(0),fx=74+186*A(0)-51*climb;
  back+=tree(248,544,1.62)+L(240,329,101,321,wood,32);
  human('friend',fx,573-257*climb,1,{h:286,air:climb>0,walk:n===0||n===2||n===4?fx+247*climb:null,grip:hand(258,386-211*climb,climb)});
  human('man',x,593-6*lie,n===2?-1:1,{angle:89*lie,air:lie>0,walk:n===0?x:null,grip:hand(374,351,n===2?1:0)});
  if(n===4)go('bear',908,1500,584,1.32,.1,1.07);
  else if(n>0){
   const bx=1482-344*A(1)-230*A(3,.35,.97),sniff=n===3?A(3,.73,1.13)*(.83+.12*sway):0;
   const bear=beast('bear',bx,584,-1.32,n===1||n===3&&b<.94?'walk':'idle');
   nod(bear,'bear-head',36*sniff,39,-86);
  }
  if(n===3)reply=focus=[779,479,936];break;
 }
 case 152:{
  if(n<2){
   beast('lamb',734,562,-1,'graze');beast('little',972,576,-.84,'bleat');
   front+=many(3,i=>place(725+i*147,355,A(0,.12+i*.24,.35+i*.24),E(0,0,18,18,wood)+E(0,0,13,13,i===2?pale:honey)));
  }else back+=cave(964,544,1.38)+prints(342,586,10,55);
  const x=221+176*A(0)+182*A(2)-743*A(5);
  human('farmer',x,575,n===5?-1:1,{lean:n===2?15:n===4?-9:0,walk:[0,2,5].includes(n)?x:null,grip:hand(x+106,390,n<2?1:0,'open')});
  if(n>=4){
   const u=A(4,.05,.88);
   beast('lion',966-84*u,529,-(.46+.39*u),u<1?'walk':'roar',T,0,Math.min(1,4*u));
   front+=rays(769,348,n===4?pulse(.72,1.54):0);
  }break;
 }
 case 153:{
  const shade=A(1),leave=A(4,.19,1.82),x=664+815*leave;
  back+=E(x-73,582,154+95*shade,43,'#35354465');
  beast('donkey',x,549,1.32,leave?'walk':'idle',leave*25200);
  const a=218+221*shade,c=1109-185*A(2);
  human('man',a,619,1,{walk:n===1?a:null,lean:n===3?9:0,grip:hand(a+106,437,n===0||n===3?1:0,'open')});
  human('elder',c,615,-1,{walk:n===2?c:null,lean:n===3?10:0,grip:hand(c-99,444,n===3?1:0,'open')});
  if(!n)front+=coin(319,434);
  if(n>=4)front+=dust(801,568,q(.33,1.31));break;
 }
 case 154:{
  const bridgeShot=n>=4,bolt=A(4,.43,1.45),d=221*q(.02,1.68),x=bridgeShot?686+815*bolt:477+d;
  if(bridgeShot)back+=box(-20,565,1320,100)+many(28,i=>L(i*48,567,i*48,662));
  if(n<4)human('girl',1056,568,-1,{gesture:'explainLeft'});
  const boy=n===1||n===3,old=n===2||n===3,ex=old?x-54:bridgeShot?205+953*A(5):x-343,bx=boy?x+19:bridgeShot?436+918*A(5):x-185;
  const ride=(id,X,on,h)=>{const g=human(id,X,on?481+4*sin(d*.067):583,1,{h,air:on,walk:on?null:bridgeShot?A(5)*936:d,grip:hand(X+55,id==='boy'?481:451,n===4?1:0)});if(on)g.style.clipPath='polygon(0px 0px,1280px 0px,1280px 411px,0px 411px)'};
  ride('elder',ex,old,277);ride('boy',bx,boy,211);
  beast('donkey',x,563,1.52,bridgeShot?bolt?'run':'idle':'walk',bridgeShot?bolt*5200:d*19);
  if(boy||old)front+=place(x,474,1,box(-82,-62,141,53,red)+L(-80,-23,57,-23,honey,6)+(old?L(-54,-85,-47,-11,pale,22)+L(-49,-10,-30,-9,dark,13):'')+(boy?L(19,-77,25,-19,'#325675',19)+L(24,-18,43,-17,dark,12):''));
  if(bridgeShot)back+=L(165,441+151*A(5,.01,.26),551,487+111*A(5,.01,.29),wood,14)+dust(736,581,n===4?q(.49,.95):1);
  break;
 }
 case 155:{
  back+=halo(213,283)+many(22,i=>place(58*i,81+57*sin(i*.43),1,P('M-26 0H26L0 47Z',[honey,teal,red][i%3]),sway*8));
  human('hero',213,578,1,{grip:hand(324,353,n<3?1:0,'open')});
  front+=crown(211,241,.85);
  beast('rabbit',471,563,-.87,n===1?'sit':'idle');
  jump('baby-goat',n>1?731:n?601:843,582,n===1?731:n?731:601,582,n?1:-1,n===1?q(.17,.75):A(0),107,'jump');
  const x=1448-467*A(2),peek=A(3),hug=A(4),climb=A(5);
  const child=()=>beast('infant',x+42-196*peek+152*hug+72*climb,609-42*hug-142*climb-37*bob(hug),.81,'wave',T,6*sway);
  if(n<3)child();
  beast('monkey',x,607-14*Math.abs(sin(14*A(2))),1.79,n===2?'walk':n===4?'sit':'wave',T,5*sway);
  if(n>=3)child();
  if(n>=4)front+=place(x,521,hug*(1-climb),line('M-67 -8Q-59 54 -14 35M66 -8Q54 58 14 35','#ae7047',17)+E(-13,35,14,11,pale)+E(13,35,14,11,pale));
  if(n>=3)focus=[916,452,746];break;
 }
 }
 if(n===5)reply=wide;
 return {front,back,focus,reply};
}
window.LPRidge={aliases,prepare,stage,eventsFor};
})();

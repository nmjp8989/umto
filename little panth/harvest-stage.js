(() => {
'use strict';
const ns='http://www.w3.org/2000/svg', clamp=x=>Math.max(0,Math.min(1,x)), mix=(a,b,t)=>a+(b-a)*t, ease=x=>x*x*(3-2*x),
 prog=(u,w=[.13,.85])=>clamp((u-w[0])/Math.max(.001,w[1]-w[0])),
 P=(d,f,s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,
 E=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,
 G=(attrs,html)=>'<g '+attrs+'>'+html+'</g>',
 set=(e,k,v)=>e.setAttribute(k,String(v)), tx=(e,v)=>set(e,'transform',v);
const tree=(x,y,k,c='#5f815c',b='#43644d')=>G(`transform="translate(${x} ${y}) scale(${k})"`,P('M-10 0Q-8-68-18-102L-9-110 3-78 5-128 14-130 16-73 36-103 42-97 17-52 19 0Z','#866548')+P('M-96-101Q-119-151-62-164Q-60-218-3-209Q37-234 71-183Q129-171 107-117Q113-80 63-75Q41-54 8-77Q-26-62-51-83Q-91-72-96-101Z',c)+P('M-95-116Q-69-91-45-105Q-3-80 27-109Q61-104 82-131Q89-99 66-91Q38-70 10-83Q-16-69-50-93Q-83-87-95-116Z',b));
const tuft=(x,y,k,c)=>G(`transform="translate(${x} ${y}) scale(${k})"`,P('M-17 0Q-17-20-28-30Q-8-27-4-7Q-7-31 2-42Q9-23 4-6Q16-30 30-31Q20-17 14 0Z',c));
const stone=(x,y,k,c='#ab9d83')=>G(`transform="translate(${x} ${y}) scale(${k})"`,P('M-33 0Q-34-10-20-25L7-31 27-20 36 0Z',c)+P('M-29-3L-10-15 17-12 34 0Z','#8b826a'));
function background(kind,m,n){
 const water=['coast','tidepool','spring','river'].includes(kind), inside=['stable','coop','burrow','pantry'].includes(kind);
 const ridge=P('M0 352Q158 199 305 291Q395 333 613 216Q790 160 974 291Q1100 307 1280 230V494H0Z','#a6b692')+P('M0 382Q129 303 320 340Q440 384 664 289Q833 219 1002 347Q1125 375 1280 292V500H0Z','#788e72');
 let s='<rect width="1280" height="720" fill="url(#lpSky)"/>'+E(1005,130,68,68,'#ffe9ab')+[150,490,865].map((x,i)=>G('opacity=".57"',E(x,110+i*26,70,13,'#fff5df')+E(x+46,106+i*26,48,18,'#fff5df'))).join('')+ridge;
 if(inside){
  s='<rect width="1280" height="720" fill="url(#lpWall)"/>'+P('M0 500H1280V720H0Z','#ae8053')+P('M0 0H1280V34H0Z','#69503a');
  for(let i=0;i<7;i++)s+=P(`M${i*207-55} 0V490l15 8V0Z`,'#936948')+P(`M${i*210} 510L${i*250-120} 720`,'none','#7e5b44',2);
  s+=P('M100 150h211v206H100Z','#76553d')+P('M115 166h181v174H115Z','#c3e3d7')+P('M115 285q70-60 181-28v83H115Z','#94a879')+P('M197 165v178M113 248h185','none','#845d41',10);
  if(kind==='pantry')s+=P('M0 325H1280V353H0Z','#825532')+P('M0 329H1280V557H0Z','#c59863')+P('M0 557H1280V574H0Z','#8f6039')+P('M22 422H1258M22 500H1258','none','#a5774d',2);
  if(kind==='coop'&&m===74)s+=P('M271 501v-53q1-54 54-54q53 0 54 54v53Z','#71533b')+P('M281 500v-50q0-43 44-43q44 0 44 43v50Z','#42392f')+P('M659 563h137l-11 26h-114Z','#d9ad79');
  if(kind==='coop'&&m===71)s+=P('M130 525q65-53 157-9l26 43H113Z','#d1a25b')+['210','240','260'].map((x,i)=>E(x,526-i*4,11,16,'#fbefc8')).join('');
  if(kind==='stable')s+=P('M100 464h260l-18 83H124Z','#845b40')+P('M100 465q30-49 90-14q33-43 119-11l51 24Z','#d9aa5b');
  if(kind==='burrow')s+=P('M0 0H385Q121 85 35 357L0 485Z','#654d42')+P('M1280 0H900Q1155 82 1265 355L1280 470Z','#654d42');
  return s;
 }
 if(water){
  s+=P('M0 386Q370 349 1280 360V720H0Z','url(#lpWater)')+
  Array.from({length:17},(_,i)=>{const x=(i*183)%1250,y=394+(i*29)%300;return P(`M${x} ${y}q45-9 100-1`,'none',i%2?'#c4e1cd':'#8fbfb1',2)}).join('');
  const banks={coast:'M0 475Q340 522 585 468Q885 414 1280 471V720H0Z',tidepool:'M0 483Q275 433 547 487Q705 522 865 452Q1115 450 1280 433V720H0Z',spring:'M0 457Q339 538 669 490Q1009 400 1280 435V720H0Z',river:'M0 514Q253 483 480 550Q681 595 859 536Q1137 447 1280 462V720H0Z'};
  s+=P(banks[kind],'url(#lpSand)','#9cae88',3);
  if(kind==='tidepool'&&m===67&&n===5)s+=P('M0 461Q100 478 199 519Q361 545 452 572Q490 607 390 646Q265 669 0 651Z','url(#lpWater)','#b9ac83',4)+P('M40 562q90 8 143 25m5 43q88 4 138-14','none','#d0e7d5',3);
  if(kind==='tidepool')s+=P('M583 585Q658 535 814 552Q914 582 835 631Q700 677 590 625Q540 606 583 585Z','url(#lpWater)','#b59e77',7)+P('M615 599q49-18 106-8m10 24q49-14 92-13','none','#c6e3ce',3);
  if(kind==='spring'&&m===70&&n===4)s+=P('M661 608Q674 576 735 576Q804 580 816 606Q795 639 733 634Q665 637 661 608Z','url(#lpWater)','#ae9a73',5)+P('M678 610q26-13 64-9m6 13q22-7 43-3','none','#d6eadd',2);
  if(kind==='spring')s+=P('M958 520Q1000 418 1135 444L1197 493 1151 522Z','#8c937e')+P('M1114 455q-25 39-117 67','none','#bce9df',10);
 }else{
  s+=P('M0 469Q347 393 622 468Q953 497 1280 416V720H0Z','url(#lpGrass)');
  if(kind==='road'||kind==='clearing')s+=P('M0 548Q425 521 736 536Q991 541 1280 480V720H0Z','url(#lpSand)');
 }
 if(kind==='palace')s+=P('M380 458V232h530v226Z','#e9c394')+P('M360 232h570v27H360Z','#a76f59')+P('M527 458v-95q-1-68 111-105q111 40 111 108v94Z','#95705c')+P('M429 253v202M847 253v202','none','#c18464',19);
 if(['meadow','forest','road','clearing','river','spring'].includes(kind)){
  s+=tree(65,476,1.6,kind==='forest'?'#466b54':'#6d885c')+tree(1110,442,1.15)+tree(1250,464,1.48,'#5d825f');
  if(kind==='forest')s+=tree(260,452,1.05,'#66855d')+tree(976,463,.9,'#64865e');
 }
 s+=Array.from({length:23},(_,i)=>{const x=(i*191+31)%1280,y=530+(i*67)%183;return x>260&&x<990&&y<656?'':(water&&i%3===0?stone(x,y,.21+(i%3)*.13):tuft(x,y,.21+(i%4)*.13,water?'#8c9a6e':'#77874d'))}).join('');
 return s+P('M0 711Q202 678 340 720H0ZM1010 720Q1162 675 1280 693v27Z',water?'#9e9b66':'#697d4f');
}
const pulse=(u,a,b)=>Math.sin(Math.PI*prog(u,[a,b]))**2;
function articulation(line,wi,t){
 const time=line.reading?.timings?.[wi];
 if(!time)return .55;
 const x=t-line.start-time[0],d=Math.max(1,time[1]-time[0]);
 return x<=0||x>=d?0:Math.sin(Math.PI*x/d)**.5*(.65+.35*Math.cos(2*Math.PI*x/d*Math.max(1,Math.round(d/185))));
}

const m=+document.body.dataset.mission, repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
 at=(x,y,s=1)=>`translate(${x} ${y}) scale(${s})`, node=(g,tag='g')=>g.appendChild(document.createElementNS(ns,tag)),
 alias={chick:'lark',sibling:'lark',second:'weasel',worker:'bee',rival:'wasp'}, human=id=>['youth','farmer'].includes(id), pot=id=>['brass','clay'].includes(id);
let bridge;
// Paths are in world space. Signed scale selects orientation. Timing windows
// are fractions of the first spoken line (1) and the reply (2).
function block(n){
 const a=[],put=(id,x,y,k,mode='idle',X=x,Y=y,start=.08,end=.88)=>a.push({id,x,y,k,mode,X,Y,start,end});
 switch(m){
 case 77:{
 const x=[291,291,291,291,546,599][n],y=[759,759,759,759,818,801][n];
 put('brass',x,574,1,'walk',[291,291,291,546,599,411][n],574,.02,n===3?1.89:.44);
 put('clay',y,574,-1,'walk',n===3?818:n===4?801:y,574,n===3?.04:.4,n===3?1.89:.63);break}
 case 78:
 put('youth',n===2?245:442,600,1,'walk',n===2?494:442);
 if(n===1)put('swallow',1150,266,-.38,'fly',677,372,.05,1.94);
 if(n>3)put('swallow',843,453,-.38,'perch');break;
 case 79:
 if(n>0&&n<4)put('elephant',n===1?1160:823,548,1.12,n===2?'trunk-lift':'walk',n===3?-244:823,548,.02,n===3?1.64:.91);
 if(n>3)put('cat',n===4?1055:668,615,-.83,'walk',n===4?668:407,615,.04,n===4?.91:.55);
 put('rat',n===0?341:483,622,n===5?-.384:.384,['walk','sniff','sit','sit','sniff','run'][n],n===5?218:483,622,.02,n===5?.32:.69);break;
 case 80:
 if(n===1||n===4){put('farmer',270,614,1,'walk',559);break}
 else put('lark',n===2?115:425,n===2?266:530,.86,n===0||n===2||n===5?'fly':'perch',n===0||n===5?1007:425,n===0||n===5?176:530,n===0?1.55:n===5?.66:0,n===0?2:n===5?1.66:.45);
 for(let i=0;i<2;i++)put(i?'sibling':'chick',718+151*i,520,(n===5?1:-1)*.59,n===5?'fly':n===3?'hop':'idle',n===5?855+i*189:718+151*i,n===5?339+i*60:520,1.2+i*.25,1.98);break;
 case 81:
 for(const id of Object.keys(orchardFlights[n]))
   put(id,0,0,({hornet:.79,bee:1.06,worker:.84,wasp:.78,rival:.64})[id],id==='worker'||id==='bee'?'fly':'hover');
 break;
 case 82:
 put('cat',n===5?431:n===0?235:431,591,n===5?-1.33:1.33,'walk',n===5?251:431,591,.12,.64);
 if(n<5)put('monkey',n===0?1059:863,578,n===4?1.75:-1.75,n===4?'run':n===0?'walk':n===1?'wave':'sit',n===4?1440:863,578,.07,.49);break;
 case 83:
 // The lion rig faces left. Only reverse course after stopping at the cave.
 // Each indoor shot starts where the previous shot left him.
 {
 const [from,to,start,end]=[
   [-121,792,.52,2],[-72,182,0,.58],[182,222,.09,.57],
   [222,-190,0,1.95],[-190,183,.06,1.89],[183,220,.08,.61]
 ][n];
 put('lion',from,n?501:574,n===3?.57:-.57,n<2?'run':'walk',to,n?501:574,start,end);
 }
 put('bull',n===0?456:n===1?422:n===2?737:672,593,n<2?.85:-.85,n<2?'run':'walk',n===0?1140:n===1?737:672,593,n===0?.82:n===2?.46:0,n===0?2:n===2?.64:.55);
 if(n)put('goat',n===2?1044:n===5?976:1030,595,-.93,'walk',n===2?927:n===5?1140:1030,595,.23,n===5?.82:.46);break;
 case 84:
 if(n!==3)put('eagle',425,487,1.24);
 put('kite',n===3?213:n===0||n===4?1120:854,n===3?269:n===0||n===4?295:488,n===3||n===2?.83:-.83,n===1||n===5?'perch':n===3?'glide':'fly',n===2?1220:n===3?902:854,n===2?182:n===3?414:488,n===2?1.47:.01,n===2?1.98:n===3?1.9:.54);
 if(n>2)put('mouse',n===3?985:703,n===3?577:487,.22,'idle',n===3?985:703,n===3?577:487,.01,.54);break;
 case 85:
 put(n<3?'weasel':'second',n===0||n===3?1120:860,574,-.95,'walk',n===2||n===5?1004:860);
 put('bat',n%3===0?281:448,n%3===0?229:571,.88,n%3===1&&n===1?'spread':n%3===1?'idle':'fly',n%3===2?194:448,n%3===2?208:571,n%3===2?.35:0,n%3===2?.93:.4);break;
 case 86:
 if(n>3)put('weasel',n===4?119:328,595,1.04,'walk',328);
 put('mouse',[202,486,817,817,652,652][n],592,[1,1,1,-1,-1,-1][n]*.83,n===3?'run':'walk',[486,817,817,652,652,774][n],592,.04,n===3?.59:.82);break;
 }
 return a;
}
// The parade cloth belongs to the moving torso, behind the elephant's ear.
function paradeCloth(parts){
 const torso=parts['elephant-torso'];
 if(torso.querySelector('.parade'))return;
 torso.insertAdjacentHTML('beforeend',G('class="parade"',
  P('M-4 -266Q61 -279 145 -244L137 -150Q82 -110 14 -143Z','#983849','#65283e',3)+
  P('M0 -259Q69 -267 139 -239L132 -157Q80 -121 19 -148Z','#196367','#ffcd65',5)+
  P('M24 -160Q82 -141 125 -167M13 -247Q64 -254 131 -231','none','#ffc453',3)+
  G('transform="translate(78 -201)"',repeat(8,j=>G('transform="rotate('+j*45+')"',P('M0 -4Q-16 -18 0 -34Q16 -18 0 -4Z','#ffcc62','#d68931',1)))+E(0,0,10,10,'#a73445')+E(0,0,5,5,'#ffec92'))+
  repeat(7,j=>G('transform="translate('+(16+j*20)+' '+(-143+14*Math.sin(j*.51)-j)+')"',P('M0 0V12','none','#975635',2)+E(0,13,4,5,'#ffd374')))));
}
function spectators(){
 return repeat(11,i=>{
   const coat=['#447577','#994560','#d38934','#586694'][i%4],skin=['#d69865','#a86e4a','#efbb88'][i%3];
   return G('transform="translate('+(371+i*86)+' '+(466-i%3*6)+') scale('+(i%4?.92:.72)+')"',
    P('M-27 2V-31Q-26 -47 -7 -47H9Q26 -46 27 -30L29 2Z',coat)+
    E(0,-60,18,21,skin)+E(14,-57,6,5,skin)+
    P('M-19 -57Q-29 -86 0 -86Q23 -86 20 -66Q4 -67 -5 -75L-13 -55Z',i%2?'#533937':coat)+
    E(8,-61,2,2,'#3c2926')+P('M6 -51Q11 -48 15 -53','none','#77402c',1.6)+
    P('M-10 -41L6 -20L14 -41','none','#f3c786',3));
 });
}

// Once airborne, each bird keeps travelling all the way through the last frame.
// Separate the climb from the forward sweep so the mother clears both chicks.
function departure(id,b,T,still){
 const i=['lark','chick','sibling'].indexOf(id);
 const start=[.71,1.13,1.31][i],r=prog(b,[start,2]),rise=ease(prog(r,[0,.52]));
 const travel=r*r*(1.6-.6*r);
 const x=mix([425,718,869][i],[1122,776,948][i],travel);
 const wave=still?0:Math.sin(T/(381+53*i)+2*i);
 const y=mix(i?520:530,[190,249,354][i],rise)-[24,46,35][i]*travel+8*wave*rise;
 return {x,y,angle:still?0:-13*Math.sin(Math.PI*rise)+3*wave*rise,airborne:b>=start};
}
function cell(x,y,fill,scale=1){
 return G('transform="'+at(x,y,scale)+'"',P('M0-20L17-10V10L0 20L-17 10V-10Z',fill,'#ffdf83',3)+P('M-11-6L0-13L8-8','none','#fff3b4',2));
}
// Each waypoint uses spoken-line time, position, look direction and approach arc.
// Bees face left in their source rig. Both larger insects face right.
const orchardFlights=[
 {bee:[[0,1050,551,-1],[.53,505,370,-1,77],[.75,655,453,-1,30],[1.25,732,478,-1],[1.92,644,418,-1,32]],
 worker:[[0,1210,412,-1],[.57,666,518,-1,12],[.85,830,551,-1,55],[1.8,862,436,-1]],
 wasp:[[0,145,44,1],[.33,212,42,1],[.65,443,404,1,8],[1.12,500,428,1,42],[1.45,421,378,1],[1.86,492,422,1,47]]},
 {hornet:[[0,1174,255,-1],[.36,654,349,-1,69],[.8,571,367,-1],[1.28,725,365,1,51],[1.84,623,332,-1,22]],
 bee:[[0,310,571,1],[.52,443,482,1,25],[.84,393,507,1],[1.42,446,467,1],[2,392,510,1]],
 worker:[[0,213,521,1],[.77,276,506,1,31],[1.83,281,555,1]],
 wasp:[[0,1099,448,-1],[.73,868,474,-1,36],[1.25,925,505,-1],[2,851,490,-1]]},
 {hornet:[[0,785,374,-1],[.78,661,344,-1,41],[1.51,722,425,-1],[2,656,361,-1]],
 bee:[[0,105,529,1],[.63,158,483,1],[.94,459,462,1,19],[1.39,531,413,1,52],[1.75,395,463,-1],[2,457,451,1]],
 worker:[[0,383,416,-1],[.88,337,564,-1],[1.73,351,413,-1,13]],
 wasp:[[0,922,464,-1],[1,960,511,-1,38],[2,941,437,-1]]},
 {hornet:[[0,641,333,-1],[.83,663,321,1,42],[1.56,623,338,-1]],
 bee:[[0,241,482,1],[.41,378,540,1,65],[.78,792,534,1,91],[1.23,648,487,-1,24],[1.78,436,483,-1,70],[2,386,465,1]],
 worker:[[0,206,551,1],[1.7,257,465,1,56]],
 wasp:[[0,975,433,-1],[.81,1031,487,-1,56],[1.4,903,461,-1],[2,958,499,-1]]},
 {hornet:[[0,652,329,-1],[.55,609,382,-1],[.97,687,311,1,49],[1.58,683,344,1],[2,647,349,-1]],
 bee:[[0,249,425,1],[.16,344,568,1],[.35,326,543,1,17],[.54,355,544,1,11],[.79,302,440,1,25],[1.48,325,488,1],[2,265,456,1]],
 worker:[[0,598,460,-1],[.08,533,472,-1],[.24,483,558,-1],[.43,501,534,-1,13],[.62,472,534,-1,9],[.91,527,435,-1,16],[1.8,548,482,-1]],
 wasp:[[0,914,460,-1],[.4,821,514,-1,21],[.72,844,443,1,19],[1.08,886,503,-1],[1.51,806,439,-1,4],[1.95,929,494,-1,65]],
 rival:[[0,1091,417,-1],[.62,1035,449,-1,24],[.96,1080,514,-1],[1.51,1041,481,-1,54],[2,1093,447,-1]]},
 {hornet:[[0,661,351,1],[.39,742,386,1,48],[.73,602,360,-1,36],[1.36,611,425,-1],[2,602,365,-1,55]],
 bee:[[0,290,473,1],[.52,328,466,1,23],[.85,404,336,-1,63],[1.29,331,424,-1],[1.74,248,456,1,4],[2,353,410,-1]],
 worker:[[0,535,480,-1],[.63,342,515,-1,4],[.91,116,413,1,65],[1.44,135,283,1,22],[1.89,134,373,1]],
 wasp:[[0,906,488,-1],[.33,995,519,1],[.78,1440,201,1,105]],
 rival:[[0,1114,449,-1],[.26,1164,408,1],[.69,1490,474,1,77]]}
];
function orchardMove(n,id,b,T,still){
 const path=orchardFlights[n][id];
 let i=1;
 while(i<path.length-1&&b>path[i][0])i++;
 const [t0,x0,y0,d0]=path[i-1],[t1,x1,y1,d1,h=0]=path[i];
 const q=ease(prog(b,[t0,t1])),arc=Math.sin(Math.PI*q);
 const phase={bee:0,worker:2,wasp:4,rival:1,hornet:5}[id];
 const work=n===4&&b<.66&&(id==='bee'||id==='worker');
 const drift=still?0:work?.12:1;
 const x=mix(x0,x1,q)+drift*9*Math.sin(T/411+phase);
 const y=mix(y0,y1,q)-h*arc+drift*12*Math.cos(T/322+phase);
 const facing=d0===d1?d0:(q<.5?d0:d1)*(1-.28*arc**8);
 const bank=clamp(.5+(y1-y0-Math.PI*h*Math.cos(Math.PI*q))/340)-.5;
 return {x,y,flip:(id==='bee'||id==='worker'?-1:1)*facing,angle:still?0:bank*arc*36*Math.sign(facing)+drift*3*Math.sin(T/246+phase),clock:still?0:500+phase*227+T*(1+.038*phase)};
}
function trialComb(n,b,T,cue){
 let art='';
 if(n===2){
   const fall=(T%1960)/1960;
   // Six warm dusk pulses as the weeks pass, before the elder comes forward.
   const dusk=T&&b<.54?Math.sin(Math.PI*b/.09)**2:0;
   if(dusk)art+=G('opacity="'+(.19*dusk)+'"',P('M0 0H1280V720H0Z','#533356'));
   art+=P('M242 342Q253 365 265 341L256 365Z','#fdb229')+
    G('transform="'+at(254,360+211*fall*fall,.6+.4*fall)+'"',P('M0 -20Q-20 9 0 12Q20 9 0 -20Z','#ffbb26','#cb7519',2)+E(-3,2,2,5,'#ffeb89'))+
    E(254,578,11+31*cue(.1,1.89),6,'#ee9a19')+
    E(248,575,6+12*cue(.1,1.89),2,'#ffe585')+
    repeat(2,i=>G('opacity="'+(1-clamp(fall*6))+'"',E(254+(i?1:-1)*155*fall,574-17*Math.sin(clamp(fall*6)*Math.PI),4,5,'#ffb823')));
 }
 if(n>=3){
   for(const x of [416,840]){
     art+=G('transform="'+at(x,523)+'"',P('M-101 38Q-81 4 0 13Q85 6 101 38Z','#ab743f','#64422d',4)+E(0,13,89,15,'#f6d299')+E(0,13,65,9,'#dca96e'));
   }
   // Lay wax from the outside in. Honey fills each cup after contact.
   if(n>3)art+=repeat(7,i=>{
     const start=[.24,.13,.21,.51,.59,.32,.4][i],x=416+[0,-35,35,-18,18,-53,53][i],y=i<3?516:486;
     const build=n===5?1:cue(start,start+.074),fill=n===5?1:cue(start+.12,start+.25);
     return cell(x,y,'#bc6219',build)+G('transform="'+at(x,y,fill)+'"',E(0,1,14,13,'#ffb516')+P('M-10 0Q-6 -10 4 -8','none','#fff5ae',3));
   });
 }
 return art;
}

// One timeline drives the paw, rolling chestnut, grasp, bite and discarded shell.
function hearthAction(n,b){
 const nuts=[],step=(a,c)=>ease(prog(b,[a,c]));
 let paw=0,hand=0,bite=0,chew=0,target=0;
 for(let i=0;i<3;i++){
   const start=i===0?.28:i===1?.08:.42;
   const pull=n<2||n===2&&i?0:n>3||n===3&&!i?1:step(start+.15,start+.33);
   const roll=n<2||n===2&&i?0:n>3||n===3&&!i?1:step(start+.33,start+.51);
   const take=[.02,.49,.84][i];
   const lift=n<3?0:n>3?1:step(take+.12,take+.31);
   const eaten=n<3?0:n>3?1:step(take+.31,take+.38);
   if(n===(i?3:2)){
     const reach=step(start,start+.15)*(1-step(start+.31,start+.4));
     if(reach>paw){paw=reach;target=mix(592+34*i,559,pull);}
   }
   if(n===3){
     const grasp=step(take,take+.12)*(1-step(take+.38,take+.47));
     if(grasp>hand){hand=grasp;bite=lift;chew=Math.sin(Math.PI*eaten);}
   }
   const x=mix(mix(592+34*i,566,pull),794,roll),y=546+pull*31-12*Math.sin(Math.PI*roll);
   nuts.push({x:mix(x,853,lift)-22*Math.sin(Math.PI*lift),y:mix(y,477,lift),eaten,roll});
 }
 return {nuts,paw,target,hand,bite,chew};
}
function graspNut(root,act){
 const {hand,bite,chew}=act;
 if(hand<=0){
   for(const key of ['ink','skin']){
     const el=root.querySelector('[data-front-'+key+'="right-arm"]');
     for(const prop of ['fill','stroke','stroke-width'])el.removeAttribute(prop);
   }
   return;
 }
 const x=mix(35,(863-mix(794,853,bite)+22*Math.sin(Math.PI*bite))/1.75,hand);
 const y=mix(-10,mix(-5,-54,bite),hand);
 const arm=`M13 -55Q${x+18} -49 ${x} ${y}`;
 for(const key of ['ink','skin']){
   const el=root.querySelector('[data-front-'+key+'="right-arm"]');
   set(el,'d',arm);set(el,'fill','none');set(el,'stroke',key==='ink'?'#75472e':'#ae7449');set(el,'stroke-width',key==='ink'?15:12);
 }
 tx(root.querySelector('[data-front-hand="right"]'),at(x,y));
 set(root.querySelector('[data-front-arm-light]'),'opacity',0);
 set(root.querySelector('[data-front-mouth]'),'d',`M-11 -64Q0 -67 11 -64Q0 ${-58+chew*12} -11 -64Z`);
 set(root.querySelector('[data-front-mouth]'),'fill','#743530');
}
function chestnuts(act){
 return act.nuts.map(({x,y,eaten,roll},i)=>{
   const shell=G('transform="'+at(745+i*42,590,eaten)+'"',P('M-16 -6L-6 -1L2 -6L9 0L18 -6Q12 15 -5 10Z','#8f4526','#622e21',2)+P('M-11 -3Q1 7 15 -4','none','#f6c17b',3));
   return shell+G('transform="'+at(x,y,1-eaten)+' rotate('+roll*540+')"',P('M0 -18Q28 -4 14 13Q1 23 -15 12Q-28 -6 0 -18Z','#873e23','#542617',2)+P('M-14 10Q0 6 14 10Q4 22 -14 10','#edb562')+E(-6,-5,5,3,'#ffcf91'));
 }).join('');
}

function grainBasket(){
 const braid=(x,y,w)=>G('transform="'+at(x,y)+'"',P('M0 0h'+w,'none','#6e4026',18)+P('M0 0h'+w,'none','#dda050',12)+repeat(Math.floor(w/24),i=>P('M'+(i*24)+' 5l12 -10','none','#ab6630',4)));
 return P('M534 290H1188L1124 616H599Z','#995e32','#633c26',8)+
   repeat(10,i=>P('M'+(542+i*6)+' '+(314+i*29)+'h'+(632-i*12),'none','#c48746',16))+
   repeat(12,i=>P('M'+(569+53*i)+' 297l'+(58-i*10)+' 302','none','#a46a37',8))+
   P('M591 341Q855 310 1130 341L1085 596H641Z','#643a26','#88522b',6)+
   P('M634 574Q887 515 1091 563L1087 600H621Z','#b47339')+
   P('M516 286L552 224H1177L1214 286Z','#d09049','#774523',6)+
   P('M782 226C788 150 946 150 950 226','none','#80502e',18)+
   braid(511,287,703)+braid(555,226,619)+braid(590,606,534)+
   P('M578 596L565 528Q596 473 645 514L664 596Z','#38251f')+
   repeat(73,i=>G('transform="'+at(921+(i*71%153),587-(i*47%72)+12*Math.sin(i))+' rotate('+((i*61)%68-34)+')"',
    E(0,0,11,6,i%3?'#fbc553':'#ed9422')+P('M-6 0H5','none','#ffef9c',1.6)));
}
function basketEdge(){
 return P('M535 296H589L634 500L576 513Z M580 596H660L659 612H586Z','#ac7139','#69412a',4)+
   repeat(8,i=>P('M'+(542+i*5)+' '+(308+26*i)+'l51 -3','none','#f0b965',10))+
   P('M577 510Q604 500 634 504M584 597H658','none','#e9aa57',7);
}
// The near paw carries individual kernels from the pile to the mouth.
function feedMouse(model,b,cue){
 const {parts,root}=model;
 const bites=[.01,.32,.98,1.47];
 let food='',full=0,reach=0,lift=0,chew=0;
 for(const [i,start] of bites.entries()){
   const take=cue(start,start+.1),up=cue(start+.1,start+.22),eat=cue(start+.22,start+.31);
   full+=eat/4;
   if(eat===1)continue;
   if(take>0){reach=take*(1-eat);lift=up;chew=Math.sin(Math.PI*eat);}
   const corn=i%2===1;
   food+=G('transform="'+at(mix(93+i*10,70,up),mix(0,-26,up),1-eat)+' rotate('+(-28+48*up)+')"',
     corn?P('M-10 4Q-16 -11 0 -11Q16 -11 10 4L5 10H-5Z','#ffb414','#b47628',2)+E(0,-6,7,3,'#ffe67b'):
     E(0,0,14,7,'#efb456')+P('M-10 0H10','none','#fff4ac',2));
 }
 const x=mix(35,mix(90,63,lift),reach),y=mix(8,-19,lift*reach);
 tx(parts['mouse-front-foot'],at(x,y));
 set(parts['mouse-front-leg'],'d',`M24 -25Q39 -3 ${x-5} ${y}l10 0Q47 -11 35 -26Z`);
 tx(parts['mouse-head'],'rotate('+(13*reach*(1-lift)-5*chew)+' 24 -41)');
 set(parts['mouse-mouth'],'opacity',Math.max(chew,+parts['mouse-mouth'].getAttribute('opacity')));
 let kernels=root.querySelector('.kernels');
 if(!kernels){kernels=node(root);kernels.setAttribute('class','kernels');}
 kernels.innerHTML=food;
 return full;
}

function scenery(n){
 const kind=[n?'road':'coop','road','road','meadow','forest','coop','clearing','meadow','forest','coop'][m-77];
 let s=background(kind,m,n);
 const branch=P('M0 480Q360 496 1150 477L1280 440V535Q530 511 0 555Z','#855539','#573626',6)+P('M44 513Q350 493 992 502','none','#b97b46',9);
 if(m===77&&n)s+=stone(680,584,.89)+stone(1090,579,1.21);
 if(m===78){
 s+=P('M750 199H1280V575H767Z','#d7ac77')+P('M667 228l130-120h500v120Z','#884433')+P('M774 245H1280V259H774ZM998 290h214v285H998Z','#6d4636')+P('M767 462H956','none','#7b5434',20);
 if(n>2)s+=P('M0 540Q200 497 697 548T1280 527V720H0Z','#e4f0ee')+P('M0 0H1280V720H0Z','#789acc33');
 }
 if(m===79)s+=P('M0 390L1280 340V480H0Z','#d7b588')+repeat(9,i=>P('M'+(i*155)+' 450v-155l65-72 65 72v155Z','#c9936c')+P('M'+(i*155+45)+' 414v-67q20-50 40 0v67Z','#764835'))+P('M0 432H1280V467H0Z','#b47258');
 if(m===79){
   if(n>0&&n<4)s+=spectators()+P('M336 462H1280V485H336Z','#945640')+P('M336 461H1280V469H336Z','#ffcd69');
   s+=P('M0 634V459L118 413L254 472L318 558L326 634Z','#8c7e72','#695f5a',3)+
    P('M0 460L118 413L254 472L184 486L101 456L0 514Z','#bba689')+
    P('M184 486L254 472L318 558L246 539Z','#aa9683')+
    P('M0 582L109 522L173 547L150 627H0Z','#736764')+
    P('M160 633L170 589L214 561L253 570L281 602L324 607L326 633Z','#392d31')+
    P('M160 633L170 589L214 561L253 570L281 602L324 607','none','#645149',5)+
    P('M210 563L222 530L202 509L206 475M222 530L258 517','none','#625754',4);
 }
 if(m===80){
 s+=G('class="grain"',repeat(n===5?100:72,i=>G(`transform="translate(${i*19} 614) rotate(${i%9-4})"`,P('M0 0V-226q-17-26 0-71q19 40 0 71M0-84q-8-52-34-64',i%2?'#e4b952':'#cb983e','#b98034',3)).replace('614)',(625-i*41%185)+')')));
 if(n!==1&&n!==4)s+=G('class="nest"',stone(426,556,.93)+E(792,529,199,55,'#995e36')+E(792,518,183,40,'#683c24'));
 }
 if(m===81){
 s+=P('M0 204Q550 119 1280 196','none','#835837',64)+P('M0 611Q650 517 1280 608','none','#845032',72);
 s+=P('M67 187Q230 161 458 166M690 154Q874 151 1041 171M75 589Q230 564 316 566M737 573Q911 569 1123 587','none','#aa7040',9)+
    P('M193 605Q328 582 461 592M787 180Q985 179 1097 197','none','#68412d',6)+
    repeat(6,i=>G('transform="translate('+[55,119,991,1138,1199,58][i]+' '+[198,182,175,184,591,587][i]+') rotate('+[43,-50,30,139,-142,-44][i]+')"',
      P('M0 0Q25 -42 89 -9Q48 28 0 0Z',i%2?'#60934b':'#769e4a','#456b39',2)+P('M0 0L68 -7','none','#b3cd72',3)));
 s+=P('M166 208Q285 175 421 203V228H166Z','#bb7425')+repeat(31,i=>{
   const x=184+35*(i%7)+(Math.floor(i/7)%2)*17,y=215+30*Math.floor(i/7);
   return cell(x,y,['#ed9a17','#ffb41e','#df8017','#f5a01d','#ed8e14'][i*7%5])+
     E(x+8,y+6,2,3,'#ffda64');
 });
 }
 if(m===82)s+=P('M423 506V228H878V506Z','#a55f44')+P('M487 500V401C487 255 814 255 814 401V500Z','#442e30')+E(650,527,132,42,'#776465')+E(651,513,106,26,'#bc5631');
 if(m===83&&!n)s+=P('M946 596L918 375L984 205L1159 135L1280 176V602Z','#817065')+P('M972 593Q968 274 1143 277Q1276 294 1280 591Z','#42393b')+P('M918 375L984 205L1159 135L1026 262Z','#ad9580')+tuft(595,583,1.54,'#648740')+tuft(621,589,.85,'#a8ba59');
 if(m===83&&n)s+=P('M0 0H1280V720H0V526L398 505Q525 102 0 114Z','#625456')+P('M372 540L529 193L770 132L1140 185L1280 416V720H0V571Z','#8f7362')+P('M0 552L480 527L1280 550V720H0Z','#b99476');
 if(m===84&&n>=4)s+=P('M0 0H1280V720H0Z','#ff752b44');
 if(m===84&&n!==3)s+=branch+E(436,501,213,30,'#a06b38')+repeat(16,i=>P(`M${246+i*17} ${502+i%4*6}l98 -18`,'none','#d2a35c',5));
 if(m===85)s+=P('M0 0H1280V720H0Z','#261f5f70')+E(1008,124,56,56,'#fff2c7')+repeat(45,i=>E(i*647%1280,i*373%235,1.5,1.5,'#fff7ce'));
 if(m===85)s+=P(n<3?'M0 0H146V189L483 115V163L150 256V590H0Z':'M0 0H184L157 338L55 591H0Z','#704832')+stone(1168,633,3);
 if(m===86)s+=grainBasket();
 return s;
}


function vessel(g,id){
 const brass=id==='brass',rim=brass?'#946027':'#793725',color=brass?'#e7af43':'#cb6844';
 g.innerHTML=repeat(3,i=>G(`class="foot" transform="${at(52*i-52,-31)}"`,P('M-10-20H10V0Q28 17 9 27H-10Z',color,rim,4)))+
 G('class="body"',P('M-56-186Q-46-156-78-144C-138-96-83-23-40-23H40C83-23 138-96 78-144Q46-156 56-186Z',color,rim,6)+E(0,-186,73,15,rim)+E(0,-186,60,9,'#593527')+P('M-81-119Q-100-75-57-49','none','#fff2b983',11)+P('M-85-60Q0-27 85-60','none',rim,7)+[0,1].map(i=>E(i*55-17,-121,15,22,'white')+E(i*55-12,-120,8,14,'#342131')).join('')+'<ellipse class="lip" cx="13" cy="-82" rx="13" fill="#56281d"/>'+G('class="crack"',P('M63-170L55-152L79-134L66-110L94-89','none','#56281d',5)));
}
const snow=m===78, hearth=m===82;
class Stage{
 constructor(svg){this.svg=svg;this.reduce=matchMedia('(prefers-reduced-motion: reduce)')}
 select(sc){
 const n=this.n=+sc.id.slice(1)-1;this.sc=sc;
 const bg=this.svg.querySelector('#new-bg'),layer=this.svg.querySelector('#new-actor'),sh=this.svg.querySelector('#new-shade');
 bg.innerHTML=scenery(n);layer.replaceChildren();sh.replaceChildren();
 this.cloud=node(bg);
 if([77,78,79,80,81,84,85].includes(m)&&!(m===77&&!n))this.cloud.innerHTML=G('opacity=".2"',E(221,91,137,12,'white')+E(240,75,55,22,'white'));
 this.grain=bg.querySelector('.grain');this.bgNest=bg.querySelector('.nest');
 this.sky=bg.firstElementChild;this.decor=node(bg);
 this.list=block(n).map(a=>{
  const g=node(layer),art=node(g),kind=alias[a.id]||a.id,shadow=node(sh,'ellipse');
  g.dataset.actor=a.id;set(shadow,'fill','#34231b36');
  if(human(kind))a.man=new UmtoNativeCharacterPlayer.Character(bridge,this.svg,art,node(g),{preset:m===78?'sikh-young-man':'elder-baldev',serial:m*100+n,view:'right',height:m===78?393:332});
  else if(pot(kind))vessel(art,kind);
  else a.model=LPCast.mount(art,kind,a.id);
  if(a.id==='second')art.style.filter='brightness(.7) saturate(1.55)';
  return {...a,kind,g,art,shadow};
 });
 this.front=node(layer);this.fx=node(layer);
 this.fx.innerHTML=repeat(60,i=>E(i*137%1520-120,i*397%980-130,i%3+1.5,i%3+1.5,snow&&n>=3?'#fffffff2':hearth?'#ffd27b99':'#ffecaa70'));
 }
 draw(t,line,wi){
 const {sc,n,svg}=this,still=this.reduce.matches,T=still?0:t,u=t/sc.duration,cut=sc.lines[1].start,b=t<cut?t/cut:1+(t-cut)/(sc.duration-cut),cue=(x,y)=>ease(prog(b,[x,y])),who=sc.lines[1].actor,
 voice=line&&t>=line.start&&t<line.end?line.actor:'',map={};
 let top='',back='';
 const act=m===82?hearthAction(n,b):null;
 for(const a of this.list){
 const {id,g,art,model,kind,shadow,k,start,end}=a,q=cue(start,end),moving=q>0&&q<1&&(a.X!==a.x||a.Y!==a.y),talk=voice===id,lip=talk?articulation(line,wi,t):0;
 let x=mix(a.x,a.X,q),y=mix(a.y,a.Y,q),angle=0;
 let mode=a.mode,air=['fly','glide','hover'].includes(mode);
 if(air&&m!==81&&m!==78&&m!==84&&(!moving))mode='idle';
 if(m===84&&id==='kite'&&n!==3&&!moving)mode=n===1&&b<.5?'fly':'perch';
 if(m===85&&n%3===0)y=mix(a.y,a.Y,q*q);
 if(m===84&&id==='mouse'&&n===4){x=mix(1110,844,q)-141*cue(.53,.86);y=mix(324,487,q);set(shadow,'visibility',q<1?'hidden':'visible')}

 if(m===80&&n===5){
   const flight=departure(id,b,T,still);
   x=flight.x;y=flight.y;angle=flight.angle;air=flight.airborne;mode=air?'fly':'perch';
 }else if(m===80&&id==='lark'&&mode==='fly')y-=55*Math.sin(Math.PI*q);
 if(m===80&&n===0&&id==='lark'&&b>=1.55)mode='fly';
 if(m===80&&n===3&&id!=='lark'){
   const lift=pulse(b,id==='chick'?1.12:1.42,id==='chick'?1.56:1.91);
   y-=91*lift;air=lift>.01;mode=air?'fly':'perch';
 }
 if(m===78&&n>2&&id==='youth'&&!still)x+=1.7*Math.sin(t/34);

 if(mode==='spread')mode=b>.47?'fly':'idle';
 if(mode==='walk'||mode==='run')mode=moving?mode:'idle';
 const flight=m===81?orchardMove(n,id,b,T,still):null;
 if(flight){
   x=flight.x;y=flight.y;angle=flight.angle;
   tx(art,'scale('+flight.flip+' 1)');
 }
 if(m===78&&air)y-=43*Math.sin(6*q);
 if(m===84&&n===3&&id==='kite')y-=75*Math.sin(q*Math.PI);
 if(m===83){
   if(n===0&&kind==="bull"&&b<.54)mode='graze';
   if(kind==='lion'||(kind==='bull'&&n<2)){
     // A short acceleration, steady pursuit and soft stop.
     const r=prog(b,[start,end]),ramp=.14;
     const distance=(r<ramp?r*r/(2*ramp):r>1-ramp?1-ramp-(1-r)**2/(2*ramp):r-ramp/2)/(1-ramp);
     x=mix(a.x,a.X,distance);
   }
   if(n===2&&kind==='goat'){x-=17*pulse(b,.33,.65);if(b>.29&&b<.69)mode='graze'}
   if(n===3&&kind==='goat')angle=-3*pulse(b,.86,1.4);
   if(n===5&&kind==='goat'){x-=38*pulse(b,.03,.4);mode=b<.4?'idle':mode}

 }
 if(m===82&&kind==='cat'&&n===2)x-=21*pulse(b,.62,.93);
 if(m===85&&n===1&&mode==='fly')y-=45*cue(.47,.8);
 if(m===86&&id==='mouse'){
   if(n===1)x=486+57*cue(.02,.24)+65*cue(.26,.46)+209*cue(.51,.87);
   if(n===3)x-=10*(pulse(b,.59,.81)+pulse(b,1.04,1.26)+pulse(b,1.51,1.73));
   if(n===5&&b<.1)mode='idle';
 }
 if(pot(id)){
 const step=still||!moving?0:Math.sin(q*Math.PI*6);
 angle=5*step+(talk?lip*2:0);
 if(n===4)angle+=(id==='brass'?8:-8)*pulse(b,.28,.56);
 art.querySelectorAll('.foot').forEach((e,i)=>tx(e,at(52*i-52,-31-Math.max(0,step*(i===1?-1:1))*15)));
 set(art.querySelector('.lip'),'ry',2+lip*10);
 set(art.querySelector('.crack'),'opacity',id==='clay'&&(n===5||n===4&&b>.45)?1:0);
 }else if(a.man){
 a.man.paint({x,y,grips:[null,null],walk:moving?q*1.85:null,expression:m===78&&n>2?'concerned':talk?'happy':'calm',gesture:talk?'explain':'none',lean:talk?2:0},t,talk&&Number.isInteger(wi)?UmtoNativeCharacterPlayer.voiceFrame(line,wi,t):null,still);
 }else{
 if(talk&&m!==81&&mode!=='fly'&&mode!=='glide'&&kind!=='cat'&&!moving)mode='talk';
 const wingTime=flight?flight.clock:kind==='lark'?T*(id==='chick'?1.13:id==='sibling'?1.22:1)+(id==='lark'?502:id==='chick'?596:740):T;
 const clock=mode!=='graze'?wingTime:kind==='bull'?4649*(1-cue(.27,.54)):1490*pulse(b,.29,.69);
 // Derive gait phase from distance so the supporting paw stays planted.
 const pursuit=m===83&&moving&&(kind==='lion'||(kind==='bull'&&n<2));
 const period=kind==='bull'?730:mode==='run'?620:1450;
 const stride=kind==='bull'?38/.47:mode==='run'?60/.49:30/.67;
 const gaitClock=pursuit?Math.abs(x-a.x)*period/(Math.abs(k)*stride):clock;
 model.paint(still&&!(m===80&&air)?'idle':mode,gaitClock);
 if(m===83&&kind==='lion'){
   const pivot=n===2?cue(1.55,1.91):0;
   // Bring the mane to the centre over planted paws, then swing the hindquarters around.
   const square=Math.sin(Math.PI*pivot),width=1-.46*square;
   tx(art,'scale('+((pivot>.5?-1:1)*width)+' 1)');
   const face=model.parts['lion-face'];
   tx(face,face.getAttribute('transform')+' translate('+(89*square)+' '+(6*square)+') scale('+(1/width)+' 1)');
   if(!n)UmtoLion.mouth(model.parts,.78*pulse(b,.66,1.21),true);
 }
 if(m===82&&kind==='monkey'&&!moving&&n===3)graspNut(model.root,act);
 if(m===83&&kind==='goat'&&n===5){
   const alert=cue(.15,.37)*(1-cue(1.22,1.62));
   tx(model.parts['goat-ear-near'],'rotate('+(-49*alert)+' 15 -16)');
   tx(model.parts['goat-ear-far'],'rotate('+(-36*alert)+' 39 -24)');
 }
 if(m===83&&kind==='bull'&&n>1){
   const head=model.parts['bull-head'];
   tx(head,head.getAttribute('transform')+' rotate('+(n===2?-9*pulse(b,.41,.8):6*pulse(b,.35,1.1))+' 0 0)');
 }
 if(kind==='lark'){
   if(air){
     for(const side of ['near','far'])set(model.parts['lark-foot-'+side],'opacity',0);
   }else for(const side of ['near','far'])set(model.parts['lark-foot-'+side],'opacity',1);
   UmtoLark.mouth(model.parts,lip);
 }
 if(m===81){
   if(kind==='bee')set(model.parts['bee-mouth'],'opacity',lip);
   else (kind==='hornet'?UmtoHornet:UmtoWasp).mouth(model.parts,lip);
 }
 if(kind==='mouse'||kind==='bat')set(model.parts[kind+'-mouth'],'opacity',lip);
 if(kind==='eagle')tx(model.parts['eagle-lower-beak'],`rotate(${lip*13} 51 -82)`);
 if(kind==='cat'){
 const mouth=model.parts['cat-mouth'];
 set(mouth,'opacity',talk?1:0);set(mouth,'ry',1+lip*5);
 if(m===82&&n>=2&&n<=3){
 const fx=mix(30,(act.target-x)/k,act.paw),fy=mix(-8,-33+Math.max(0,(592-act.target)*.52),act.paw)-22*(n===2?pulse(b,.63,1.31):0);
 set(model.parts['cat-front-far'],'d','M21 -80Q37 -43 '+(fx-9)+' '+fy+'l18 1Q52 -57 40 -85Z');
 tx(model.parts['cat-front-far-foot'],at(fx,fy));
 }
 }
 if(m===82&&kind==='cat'){
   const head=model.parts['cat-head'];
   tx(head,head.getAttribute('transform')+' rotate('+(n===4?-13*cue(.17,.58):12*act.paw)+' 0 0)');
   tx(model.parts['cat-pupils'],'translate('+(n===5?-2:3)+' 3)');
 }
 if(kind==='goat'&&talk)UmtoGoat.mouth(model.parts,lip);
 if(kind==='mouse'&&m===86){
 const full=n<2?0:n===2?feedMouse(model,b,cue):1;
 const body=model.root.querySelector('path[fill*="mouse-fur"]');
 const round='translate(0 2) scale('+(1+full*.48)+' '+(1+full*.61)+') translate(0 -2)';
 tx(body,round);tx(body.nextElementSibling,round);
 if(n===1||n>=3){
   const squeeze=n===1?cue(.08,.31)*(1-cue(.48,.69)):n===3?cue(.23,.57):n===4?1:1-cue(.05,.36);
   tx(model.parts['mouse-head'],'translate(0 '+(17*squeeze)+') rotate('+(-5*squeeze)+' 24 -41)');
 }
 }
 if(m===79&&kind==='elephant'){
   paradeCloth(model.parts);
   if(moving&&!still)model.paint('walk',Math.abs(x-a.x)/(.053*k));
 }
 if(m===79&&kind==='rat'){
   const seated=n===2?cue(.41,.65):n===3?cue(.16,.56):n===5?cue(.52,.77):0;
   const grooming=n===0&&b>.69&&b<1.04;
   const action=grooming?'groom':moving?a.mode:n===4||n===1?'sniff':'idle';
   UmtoRat.pose(model.parts,action,T,{sit:grooming?pulse(b,.69,1.04):seated,opening:lip,still});
   const head=model.parts['rat-head'];
   const look=n===2?26*pulse(b,.52,.96)-13*pulse(b,.05,.42):n===3?-13*seated:n===4?-15*cue(.21,.5):n===1?-20*cue(.23,.57):0;
   tx(head,head.getAttribute('transform')+' rotate('+look+' -11 3)');
   if(n===5)tx(art,b>.43?'scale(-1 1)':'');
 }
 if(m===79&&kind==='cat'){
   const head=model.parts['cat-head'];
   const reach=n===5?pulse(b,.55,.97):0;
   tx(head,(head.getAttribute('transform')||'')+' rotate('+(9+reach*10)+' 0 0)');
   tx(model.parts['cat-pupils'],'translate(2 3)');
   if(reach>0){
     const fx=32+78*reach,fy=-9-6*reach;
     set(model.parts['cat-front-far'],'d','M21 -80Q15 -14 '+(fx-9)+' '+fy+'l18 1Q46 -33 40 -85Z');
     tx(model.parts['cat-front-far-foot'],at(fx,fy));
   }
 }

 }
 if(!a.man)tx(g,`translate(${x} ${y}) rotate(${angle}) scale(${k} ${Math.abs(k)})`);
 const radius=(a.man?68:pot(kind)?88:kind==='elephant'?180:kind==='bull'?167:kind==='lion'?181:74)*Math.abs(k);
 for(const [key,v] of Object.entries({cx:x,cy:y+(kind==="lion"?16:3),rx:radius,ry:radius*.09,opacity:air&&mode!=='idle'&&mode!=='perch'||m===81?0:1}))set(shadow,key,v);
 map[id]=[x,y-(a.man?230:pot(id)?116:Math.abs(k)*({elephant:138,bull:133,lion:140,cat:79,kite:100,eagle:97,mouse:50}[kind]||70))];
 }
 if(m===78&&n<3){
 back+=P('M650 524V325Q650 305 667 305H927Q944 305 944 325V524','none','#634531',9);
 const hanger=mix(693,886,n===2?cue(.64,1.52):0);
 back+=P('M'+hanger+' 340v-26q-12-18 7-13','none','#493123',5);
 const sold=n===2?cue(.64,1.52):0;
 back+=G(`transform="${at(mix(693,886,sold),433)}"`,P('M-15-98L-64-77L-98 9L-65 19L-49-17L-55 87H55L49-17L65 19L98 9L64-77L15-98L0-72Z','#366385','#1d3951',6)+P('M0-72V84M-20-93L-29-58L0-34L29-58L20-93','none','#aec4ce',6));
 if(sold)top+=G(`opacity="${sold}"`,E(712,521,28,10,'#f6bd41')+E(712,510,28,10,'#ffe68a'));
 }
 if(this.grain){
 const wind=still?0:2.7*Math.sin(T/1240);
 const sweep=n===5&&!still?cue(1.16,2):0;
 tx(this.grain,'translate('+(-467*sweep)+' '+(565+171*sweep)+') skewX('+wind+') translate(0 -565)');
 if(n===5){
   const pan=at(-467*sweep,171*sweep);
   tx(this.bgNest,pan);tx(this.front,pan);
 }
 if(n===4)back+=repeat(14,i=>E(691+i*13,619-((i*53+T*.08)%190),4,7,'#f6c363'));
 if(n===0)this.grain.style.filter='hue-rotate(30deg)';
 }
 if(m===80&&n!==1&&n!==4)top+=P('M590 524Q785 582 993 524Q942 635 704 598Q628 587 590 524Z','#b27a39')+repeat(19,i=>P(`M${610+16*i} ${538+i%4*8}l60 -5`,'none','#e8b95d',5));
 if(m===78&&n<3)back+=P('M667 521V555H920V521Z','#80462d')+P('M697 552V592M891 552V592','none','#643628',16);
 if(m===81)back+=trialComb(n,b,T,cue);
 if(m===82){
 back+=repeat(5,i=>G(`transform="${at(570+i*39,505,.85+.14*Math.sin(T/153+i))}"`,P('M0 0Q-43-40 0-101Q2-63 23-51Q43-12 0 0Z','#fd9237')+E(0,-23,14,27,'#ffdc72')));
 back+=E(647,533,130,20,'#77645a')+repeat(25,i=>E(543+i*51%216,525+i*17%18,4+i%6,3,i%2?'#f59746':'#b39b87'));
 top+=chestnuts(act);
 if(n===2||n===3)top+=G('opacity="'+act.paw+'"',repeat(8,i=>E(546+i*10,544-act.paw*(15+i*7%43),4,3,'#cbb7a7')));
 }
 if(m===86)top+=basketEdge();
 if(m===83&&!n){
   const part=still?0:pulse(b,.53,1.27);
   back+=E(39,530,121,112,'#486b40')+E(124,534,79,72,'#5b7940');
   top+=G('transform="translate('+(-25*part)+' 0)"',E(3,546,91,80,'#567637')+E(88,567,64,57,'#769546'))+
     tuft(89,611,3.1,'#537144')+tuft(149,602,2.6,'#65864d')+tuft(213,610,2,'#729753')+
     P('M1192 291L1280 267V615H1163L1207 505L1184 416Z','#76695f')+
     P('M1192 291L1235 418L1207 505L1184 416Z','#958477');
 }
 if(m===83&&n){
 back+=P('M464 280L530 200L750 135L1138 183L1280 400L1114 284L834 246L730 327L634 266Z','#76605a')+stone(1206,558,1.37)+stone(464,541,.7);
 back+=P('M0 553L418 519L735 637L0 610Z','#ffe1a733');
 if(n===4)back+=G('transform="translate('+(map.lion[0]+67)+' 559) skewX(-42) scale(-1 .42)" opacity=".34"',
   E(5,0,113,40,'#382530')+E(-77,-12,74,65,'#382530')+E(-114,-61,15,17,'#382530')+
   P('M68 -27Q150 -89 165 -15T208 6','none','#382530',10));
 }
 if(m===84&&n>3)back+=P('M980 0L1180 0L686 654L471 671Z','#fff2ad22');
 if(m===85)top+=repeat(14,i=>E(100+i*83+14*Math.cos(T/1300+i),400+(i*89%243)+11*Math.sin(i+T/1500),2,2,'#fff6a0'));
 if(m===79){
   if(n===1||n===3){
     const [ex]=map.elephant;
     if(!still)back+=repeat(9,i=>{
       const phase=(T/890+i*.31)%1;
       return G('opacity="'+(.65*(1-phase))+'"',E(ex+35*i-78+phase*29,546-23*phase,8+phase*13,4+phase*8,'#f8d796'));
     });
   }
   if(n===5)top+=P('M0 635V571L115 539L174 590L154 634Z','#796c61')+P('M259 632L276 608L313 613L326 633Z','#78695c')+stone(139,635,.65);
 }
 this.decor.innerHTML=back;this.front.innerHTML=top;
 tx(this.cloud,at(95*u*(still?0:1),0));tx(this.fx,at(70*Math.sin(T/7600),snow&&n>=3?T/148:39*Math.cos(T/4000)));
 // Establish, track the action, then cut on the reply and settle on the listener.
 const active=map[who],focus=m===79&&n<5?'rat':m===86?'mouse':m===84&&n===3?'kite':this.list[0].id;
 const [ax,ay]=map[focus], [sx,sy]=active;
 let z=1+.16*cue(.04,.81),cx=mix(640,ax,.48),cy=mix(360,ay,.4);
 if(b>=1){
  z=(m===79&&who==='rat'?3.82:m===86?2.36:human(who)||who==='bull'?1.38:1.77)+.1*cue(1.06,1.57);
  cx=sx;cy=sy-44;
  const release=cue(1.69,1.99);z=mix(z,1.1,release);cx=mix(cx,640,release);cy=mix(cy,360,release);
 }
 if(b>=1&&m===77){cx=mix(640,sx,.16);z=1.22+.23*cue(1,1.48);cy=429}
 if(b>=1&&m===78&&who==='swallow'){z=2.65;cy=409}

 if(b>=1&&m===84&&n!==3){z=1.27+.11*cue(1.1,1.67);cx=mix(640,sx,.27);cy=385}
 if(b>=1&&m===85){z=1.48;cx=mix(640,sx,.35);cy=sy-45}

 if(m===86){
   const close=cue(.09,.62);
   cy=508;
   if(!n){z=1+.91*cue(.59,1.21);cx=639;cy=mix(360,479,close)}
   if(n===1){z=2.23+.43*pulse(b,.03,.72);cx=map.mouse[0]+38;cy=527}
   if(n===2){z=2.48+.6*close;cx=861;cy=529}
   if(n===3){z=2.13+.89*close;cx=map.mouse[0]-27;cy=531}
   if(n===4){z=1.41+.59*close;cx=468;cy=517}
   if(n===5){z=1.68+.95*cue(.78,1.29);cx=528+238*cue(.73,1.24);cy=507}
 }
 if(m===79){
   if(n===0&&b<1){z=1.28+1.68*cue(.08,.74);cx=ax+60;cy=555}
   if(n===1&&b<1){z=1+.29*cue(.05,.74);cx=789;cy=389}
   if(n===2&&b<1){const paws=cue(.26,.61);z=1.34+2.1*paws;cx=mix(709,514,paws);cy=mix(423,581,paws)}
   if(n===3&&b<1){z=1.18+.64*cue(.18,.76);cx=555;cy=446}
   if(n===4){const stalk=cue(.13,1.03);z=1.41+1.77*stalk;cx=(map.cat[0]+483)/2;cy=mix(449,562,stalk)}
   if(n===5){const chase=cue(.05,.56),safe=cue(.96,1.31);z=1.98+1.21*chase+2.62*safe;cx=map.rat[0]+93-102*safe;cy=551+43*safe}
 }
 if(m===80&&n===5){
   const climb=cue(.72,1.65);
   z=1.49-.24*cue(.56,1.04)+.35*cue(1.37,2);cy=mix(435,231,climb);cx=636+314*cue(1.12,2);
 }
 if(m===80&&(n===1||n===4)){cx=mix(479,592,cue(0,.9));cy=432;z=1.15+.31*cue(.54,1.18)}
 if(m===81){
   const close=cue(.08,.64),reply=cue(.88,1.19),settle=cue(1.65,2);
   // Follow the challenge, inspect the two work sites, then return to the prize.
   const [X,Y,Z,A,B,C]=[
     [539,315,1.42,582,349,1.59],[622,376,1.39,618,368,1.48],
     [410,355,1.48,470,369,1.64],[634,400,1.24,614,404,1.47],
     [644,379,1.24,851,361,1.52],[438,349,1.44,376,315,1.74]
   ][n];
   const push=close*(1-.35*settle);
   z=mix(1,mix(Z,C,reply),push);cx=mix(640,mix(X,A,reply),push);cy=mix(360,mix(Y,B,reply),push);
 }

 if(m===84&&n===3){z=1.19;cx=ax;cy=350}
 if(m===78&&n===2){z=1.15;cx=638;cy=370}
 if(m===80&&b>=1&&n!==1&&n!==4&&n!==5){cx=623;cy=426;z=1.27+.15*cue(1.1,1.7)}

 if(m===82){
   if(n===2||n===3){const focus=cue(.01,.26)*(1-cue(.84,1.1));cx=n===2?604:691;cy=471;z=1.54+.23*focus}
   if(n===4){cx=mix(695,562,cue(.2,.86));cy=467;z=1.28+.44*cue(.4,.86)}
   if(n===5){cx=map.cat[0]+86;cy=474;z=1.41+.48*cue(.19,.89)}
 }
 if(m===83){
   if(!n){z=1;cx=640;cy=360}
   else{
     const detail=n===2?pulse(b,.16,.88):n===4?0:n===5?.77*cue(.83,1.17)*(1-cue(1.69,2)):cue(.69,1.07)*(1-cue(1.69,2));
     z=1+detail*.65;cx=mix(640,n===5?870:824,detail);cy=mix(373,467,detail);
   }
 }
 if(still)z=1;
 const w=1280/z,h=720/z;
 if(!still){
 // Move the distant sky more slowly than the foreground on a camera truck.
 tx(this.cloud,at((cx-640)*.19+95*u,0));
 }
 set(svg,'viewBox',[Math.min(1280-w,Math.max(0,cx-w/2)),Math.min(720-h,Math.max(0,cy-h/2)),w,h].join(' '));
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[],async prepare(){
 const ids=[...new Set(Array.from({length:6},(_,n)=>block(n).map(a=>a.id)).flat())];
 if(ids.some(human))bridge=await UmtoNativeCharacterPlayer.open(document.getElementById('queue-studio'));
 await LPCast.prepare(ids.filter(id=>!human(id)&&!pot(id)).map(id=>alias[id]||id));
}};
})();

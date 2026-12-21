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
 alias={chick:'lark',sibling:'lark',second:'weasel',worker:'bee'}, human=id=>['youth','farmer'].includes(id), pot=id=>['brass','clay'].includes(id);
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
 put('hornet',644,371,.88,'hover');
 put('worker',170,414,.53,'fly',n===5?395:269,n===5?368:387);
 put('bee',305,540,.81,'fly',n===5?514:411,497);
 put('wasp',1060,500,-.68,'hover',n===4?1112:915,476);break;
 case 82:
 put('cat',n===5?517:431,591,1.33,'walk',n===5?517:431);
 if(n<5)put('monkey',913,578,n===4?1.75:-1.75,n===4?'run':n===1?'wave':'sit',n===4?1440:913,578,.07,.49);break;
 case 83:
 put('lion',n===0?38:160,n===0?579:495,n===4?-.69:.69,n===0?'run':'walk',n===0?305:n===4?63:252, n===0?579:495,.07,1.65);
 put('bull',n===0?505:n===2?696:n===1?510:646,593,.91,n===0?'run':n===2?'idle':'walk',n===0?979:n===1?696:646,593,n===2?.48:.02,n===2?.73:.73);
 if(n)put('goat',n===2?1083:n===5?971:1014,595,-.87,'walk',n===2?934:n===5?1122:1014,595,.25,.52);break;
 case 84:
 if(n!==3)put('eagle',425,487,1.24);
 put('kite',n===3?213:n===0||n===4?1120:854,n===3?269:n===0||n===4?295:488,n===3||n===2?.83:-.83,n===1||n===5?'perch':n===3?'glide':'fly',n===2?1220:n===3?902:854,n===2?182:n===3?414:488,n===2?1.47:.01,n===2?1.98:n===3?1.9:.54);
 if(n>2)put('mouse',n===3?985:703,n===3?577:487,.22,'idle',n===3?985:703,n===3?577:487,.01,.54);break;
 case 85:
 put(n<3?'weasel':'second',n===0||n===3?1120:860,574,-.95,'walk',n===2||n===5?1004:860);
 put('bat',n%3===0?281:448,n%3===0?229:571,.88,n%3===1&&n===1?'spread':n%3===1?'idle':'fly',n%3===2?194:448,n%3===2?208:571,n%3===2?.35:0,n%3===2?.93:.4);break;
 case 86:
 if(n>3)put('weasel',125,595,1.11,'walk',297);
 put('mouse',[202,460,808,833,641,641][n],592,[1,1,1,-1,-1,1][n]*.77,'walk',[460,808,833,641,641,806][n],592,.04,.74);break;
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
 s+=G('class="grain"',repeat(72,i=>G(`transform="translate(${i*19} 614) rotate(${i%9-4})"`,P('M0 0V-226q-17-26 0-71q19 40 0 71M0-84q-8-52-34-64',i%2?'#e4b952':'#cb983e','#b98034',3)).replace('614)',(625-i*41%185)+')')));
 if(n!==1&&n!==4)s+=E(792,529,199,55,'#995e36')+E(792,518,183,40,'#683c24');
 }
 if(m===81){
 s+=P('M0 204Q550 119 1280 196','none','#835837',64)+P('M0 611Q650 517 1280 608','none','#845032',72);
 s+=repeat(31,i=>G(`transform="${at(184+35*(i%7)+(Math.floor(i/7)%2)*17,215+30*Math.floor(i/7))}"`,P('M0-20L17-10V10L0 20L-17 10V-10Z',i%3?'#eda82e':'#ce751e','#ffdd79',4)));
 }
 if(m===82)s+=P('M423 506V228H878V506Z','#a55f44')+P('M487 500V401C487 255 814 255 814 401V500Z','#442e30')+E(650,527,132,42,'#776465')+E(651,513,106,26,'#bc5631');
 if(m===83&&n)s+=P('M0 0H1280V720H0V526L398 505Q525 102 0 114Z','#625456')+P('M372 540L529 193L770 132L1140 185L1280 416V720H0V571Z','#8f7362')+P('M0 552L480 527L1280 550V720H0Z','#b99476');
 if(m===84&&n>=4)s+=P('M0 0H1280V720H0Z','#ff752b44');
 if(m===84&&n!==3)s+=branch+E(436,501,213,30,'#a06b38')+repeat(16,i=>P(`M${246+i*17} ${502+i%4*6}l98 -18`,'none','#d2a35c',5));
 if(m===85)s+=P('M0 0H1280V720H0Z','#261f5f70')+E(1008,124,56,56,'#fff2c7')+repeat(45,i=>E(i*647%1280,i*373%235,1.5,1.5,'#fff7ce'));
 if(m===85)s+=P(n<3?'M0 0H146V189L483 115V163L150 256V590H0Z':'M0 0H184L157 338L55 591H0Z','#704832')+stone(1168,633,3);
 if(m===86)s+=P('M550 270H1195L1111 615H608Z','#ab723c','#69422d',9)+repeat(12,i=>P(`M${552+i*5} ${280+i*29}h${633-i*11}`,'none','#cb9356',13))+P('M496 290l32-59h686l27 59Z','#dca25b','#80542d',8)+E(624,553,62,67,'#4e3023')+repeat(80,i=>E(914+i*71%167,589-i*43%93,11,6,i%3?'#fed36e':'#df9c32'));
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
 this.grain=bg.querySelector('.grain');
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
 for(const a of this.list){
 const {id,g,art,model,kind,shadow,k,start,end}=a,q=cue(start,end),moving=q>0&&q<1&&(a.X!==a.x||a.Y!==a.y),talk=voice===id,lip=talk?articulation(line,wi,t):0;
 let x=mix(a.x,a.X,q),y=mix(a.y,a.Y,q),angle=0;
 let mode=a.mode,air=['fly','glide','hover'].includes(mode);
 if(air&&m!==81&&m!==78&&m!==84&&(!moving))mode='idle';
 if(m===84&&id==='kite'&&n!==3&&!moving)mode=n===1&&b<.5?'fly':'perch';
 if(m===85&&n%3===0)y=mix(a.y,a.Y,q*q);
 if(m===84&&id==='mouse'&&n===4){x=mix(1110,844,q)-141*cue(.53,.86);y=mix(324,487,q);set(shadow,'visibility',q<1?'hidden':'visible')}
 
 if(m===80&&id==='lark'&&mode==='fly')y-=75*Math.sin(Math.PI*q);
 if(m===80&&n===3&&id!=='lark')y-=24*pulse(b,id==='chick'?1.24:1.49,id==='chick'?1.52:1.77);
 if(m===78&&n>2&&id==='youth'&&!still)x+=1.7*Math.sin(t/34);

 if(mode==='spread')mode=b>.47?'fly':'idle';
 if(mode==='walk'||mode==='run')mode=moving?mode:'idle';
 if(m===81){x+=11*Math.sin(T/820+x);y+=12*Math.sin(T/622+x*.03)}
 if(m===78&&air)y-=43*Math.sin(6*q);
 if(m===84&&n===3&&id==='kite')y-=75*Math.sin(q*Math.PI);
 if(m===83&&kind==='goat'&&n===2){x-=46*pulse(b,.28,.67);mode=b>.26&&b<.66?'graze':mode}
 if(m===82&&kind==='cat'&&(n===2||n===3)){
 const reach=n===2?pulse(b,.18,.77):pulse(b,.06,.4)+pulse(b,.46,.82);
 x+=12*reach;angle=3*reach;mode='idle';
 }
 if(m===85&&n===1&&mode==='fly')y-=45*cue(.47,.8);
 if(m===86&&id==='mouse'&&n===3)x-=11*(pulse(b,.77,1.06)+pulse(b,1.18,1.5));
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
 if(talk&&mode!=='fly'&&mode!=='glide'&&kind!=='cat'&&!moving)mode='talk';
 model.paint(still?'idle':mode,mode==='graze'?960*pulse(b,.26,.66):T);
 if(kind==='mouse'||kind==='bat')set(model.parts[kind+'-mouth'],'opacity',lip);
 if(kind==='eagle')tx(model.parts['eagle-lower-beak'],`rotate(${lip*13} 51 -82)`);
 if(kind==='cat'){
 const mouth=model.parts['cat-mouth'];
 set(mouth,'opacity',talk?1:0);set(mouth,'ry',1+lip*5);
 if(m===82&&n>=2&&n<=3){
 const reach=n===2?pulse(b,.18,.77):pulse(b,.06,.4)+pulse(b,.46,.82);
 const fx=30+70*reach,fy=-8-37*reach;
 set(model.parts['cat-front-far'],'d','M21 -80Q37 -43 '+(fx-9)+' '+fy+'l18 1Q52 -57 40 -85Z');
 tx(model.parts['cat-front-far-foot'],at(fx,fy));
 }
 }
 if(kind==='goat'&&talk)UmtoGoat.mouth(model.parts,lip);
 if(kind==='mouse'&&m===86){
 const full=n<2?0:n===2?cue(.1,1.68):1;
 tx(model.root.querySelector('path[fill*="mouse-fur"]'),`translate(0 ${full*2}) scale(${1+full*.38} ${1+full*.24})`);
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
 for(const [key,v] of Object.entries({cx:x,cy:y+3,rx:radius,ry:radius*.09,opacity:air&&mode!=='idle'&&mode!=='perch'||m===81?0:1}))set(shadow,key,v);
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
 tx(this.grain,'translate(0 565) skewX('+2.7*Math.sin(T/1240)+') translate(0 -565)');
 if(n===4)back+=repeat(14,i=>E(691+i*13,619-((i*53+T*.08)%190),4,7,'#f6c363'));
 if(n===0)this.grain.style.filter='hue-rotate(30deg)';
 }
 if(m===80&&n!==1&&n!==4)top+=P('M590 524Q785 582 993 524Q942 635 704 598Q628 587 590 524Z','#b27a39')+repeat(19,i=>P(`M${610+16*i} ${538+i%4*8}l60 -5`,'none','#e8b95d',5));
 if(m===78&&n<3)back+=P('M667 521V555H920V521Z','#80462d')+P('M697 552V592M891 552V592','none','#643628',16);
 if(m===81&&n>=3){
 back+=P('M370 564l37 -33h106l39 31M741 562l30 -31h116l43 30','none','#f5d693',8);
 if(n===5)back+=repeat(9,i=>G('transform="'+at(421+i%3*33,506-30*Math.floor(i/3))+'"',P('M0-19L16-9V9L0 19L-16 9V-9Z','#e5a22e','#ffdb88',3)));
 }
 if(m===81&&n>=2)back+=E(254,344+130*(T%2400)/2400,7,14,'#eeaf27');
 if(m===82){
 back+=repeat(5,i=>G(`transform="${at(570+i*39,505,.85+.14*Math.sin(T/153+i))}"`,P('M0 0Q-43-40 0-101Q2-63 23-51Q43-12 0 0Z','#fd9237')+E(0,-23,14,27,'#ffdc72')));
 for(let i=0;i<3;i++){
 const roll=n<2?0:n===2?i===0?cue(.46,.74):0:n===3?i===0?1:cue(.2+(i-1)*.39,.38+(i-1)*.39):1;
 const eat=n<3?0:n===3?cue(i*.32,i*.32+.33):1;
 const x=mix(582+i*32,563,roll)+eat*328,y=546+roll*29-eat*106;
 if(eat<1)top+=E(x,y,17,18,'#74351d')+E(x-5,y-8,6,4,'#f8c698');
 else top+=P(`M${756+i*47} 580q16 29 36-6l-21 8Z`,'#88472c');
 }}
 if(m===86){
 if(n===1||n===3||n===4||n===5)top+=P('M525 416H617L633 508L562 512Z M557 603H655V622H569Z','#b5763e')+repeat(4,i=>P('M'+(532+i*6)+' '+(422+i*25)+'h77','none','#e7af62',7));
 if(n===2)top+=repeat(4,i=>b>i*.43+.32?'':E(918+i*15-49*cue(.43*i,.43*i+.3),589-32*cue(.43*i,.43*i+.3),11,7,'#ffc445'));
 }
 if(m===83&&n){
 back+=P('M0 553L418 519L735 637L0 610Z','#ffe1a733');
 back+=E(map.lion[0]+85,554,145,21,'#35223846');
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
 if(b>=1&&m===81){z=1.09+.09*cue(1,1.55);cx=mix(640,sx,.14);cy=372}
 if(b>=1&&m===84&&n!==3){z=1.27+.11*cue(1.1,1.67);cx=mix(640,sx,.27);cy=385}
 if(b>=1&&m===85){z=1.48;cx=mix(640,sx,.35);cy=sy-45}
 if(b>=1&&m===83&&who==='goat'){cx=sx-127;cy=456}
 if(b>=1&&m===86){cx=who==='mouse'?Math.max(646,sx):454;cy=499;z=n===4?1.73:2.2}
 if(m===86&&n>0&&b<1){z=1.55;cx=ax;cy=ay-78}
 if(m===79){
   if(n===0&&b<1){z=1.28+1.68*cue(.08,.74);cx=ax+60;cy=555}
   if(n===1&&b<1){z=1+.29*cue(.05,.74);cx=789;cy=389}
   if(n===2&&b<1){const paws=cue(.26,.61);z=1.34+2.1*paws;cx=mix(709,514,paws);cy=mix(423,581,paws)}
   if(n===3&&b<1){z=1.18+.64*cue(.18,.76);cx=555;cy=446}
   if(n===4){const stalk=cue(.13,1.03);z=1.41+1.77*stalk;cx=(map.cat[0]+483)/2;cy=mix(449,562,stalk)}
   if(n===5){const chase=cue(.05,.56),safe=cue(.96,1.31);z=1.98+1.21*chase+2.62*safe;cx=map.rat[0]+93-102*safe;cy=551+43*safe}
 }
 if(m===80&&n===5&&b>=1){z=1.12;cy=360;cx=725}
 if(m===82&&(n===2||n===3)&&b<1){z=1.3+.32*cue(.09,.36);cx=657;cy=475}
 if(m===84&&n===3){z=1.19;cx=ax;cy=350}
 if(m===78&&n===2){z=1.15;cx=638;cy=370}
 if(m===80&&b>=1&&n!==1&&n!==4&&n!==5){cx=623;cy=426;z=1.27+.15*cue(1.1,1.7)}
 if(m===83&&n>0&&b>=1){cx=809;cy=436;z=1.45+.1*cue(1,1.48)}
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

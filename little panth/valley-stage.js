// Six shots per story. Each beat follows the actual recording cut on playback and seek.
(()=>{
'use strict';
const mission=Number(document.body.dataset.mission);
const cast=["butterfly bee", "rooster eagle", "fox pheasant", "monkey rabbit fox", "cat mouse rat", "wolf lamb dog", "donkey lion rabbit", "frog crane", "wolf lion", "mouse rat weasel", "dog wolf", "dog", "donkey wolf", "dog fox", "dog", "cat lark", "toad rabbit fox", "lion donkey bull boar", "stag lamb wolf", "lion wolf fox donkey"][mission-97];
const aliases={rival:'rooster',friend:mission===99?'pheasant':'lark',small:'frog',second:'mouse',hunter:'weasel',guard:'dog',puppy:'dog',flock:'lamb',fleece:'lamb'};
const sounds=[
 'wings chirp wings wings gust chirp','step drum wings chirp wings step','gust step twig spring wings wings','chirp spring ribbon step twig ribbon','step twig spring gust ribbon step',
 'bark gust ribbon step twig bark','chirp step step gust step chirp','plop drum plop plop wings plop','step gust step twig drum step','step step ribbon twig drum ribbon',
 'step twig step chirp bark step','step chirp bark step plop ribbon','chirp twig step ribbon drum step','gust ribbon twig step gust ribbon','plop plop plop step sip step',
 'chirp step ribbon twig chirp twig','chirp plop step ribbon plop twig','gust step drum step ribbon gust','ribbon step step twig ribbon twig','gust step ribbon step drum gust'
];
function eventsFor(sc){
 const n=+sc.id.slice(1)-1,sound=sounds[mission-97].split(' ')[n];
 const times=({'98-4':[.36,.67],'101-2':[.38],'104-1':[.68],'109-4':[.34],'111-4':[.23,.59,1.13],'112-3':[.22,.3,.38],'113-4':[.28,.5,.72]})[mission+'-'+n]||[.32];
 return times.map(f=>({sound,ms:Math.round(sc.lines[1].start*f)}));
}
function stage({n,m,T,b,q,move,pulse,draw,travel,still,sc,sway,speaker,lip,wide,G,E,P,line,at,many,flower,tree,tuft,splash,dust,tx,set,actors}){
 let back='',front='',focus=[640,400,1080],reply;
 const sin=Math.sin,pi=Math.PI,A=(i,a=0,z=1)=>n<i?0:n===i?q(a,z):1;
 const put=(x,y,k,art,angle=0)=>G(at(x,y,k)+' rotate('+angle+')',art);
 const plank=(x,y,w,h,c='#ab6638',stroke='#66391f')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+c+'" stroke="'+stroke+'" stroke-width="5"/>';
 const eye=(x,y,r=5)=>E(x,y,r,r,'#382331')+E(x-1,y-2,r*.33,r*.33,'white');
 const gold='#ffce58',wood='#874527',wine='#a63533',white='#fff4d4',ink='#493136';
 const tint=(id,f)=>actors.get(id).g.style.filter=f;
 const tilt=(p,key,degrees,x=0,y=0)=>{if(p[key])tx(p[key],(p[key].getAttribute('transform')||'')+' rotate('+degrees+' '+x+' '+y+')')};
 const stride=(id,x,X,y,k,i,a=.04,z=1.12,mode='walk',rest='idle')=>{
   if(n===i)return travel(id,x,X,y,k,a,z,mode,rest);
   return draw(id,n<i?x:X,y,Math.sign(X-x)*k,rest);
 };
 const run=(id,x,X,y,k,a,z)=>travel(id,x,X,y,k,a,z,'run');
 const flight=(id,x,y,X,Y,k,u,h=86)=>draw(id,x+(X-x)*u,y+(Y-y)*u-h*sin(u*pi),Math.sign(X-x)*k,u>0&&u<1?'fly':'idle',T,7*sin(u*pi*2));
 const grain=(x,y,num=18)=>many(num,i=>put(x+i*37%115-57,y-(i%4)*6,1,E(0,0,9,4,gold),i*43));
 const pot=(x,y,k,fill=true)=>put(x,y,k,P('M-77 -86Q-65 -25 -49 0H49Q69 -28 77 -86Z','#b46b36',wood,6)+E(0,-86,77,20,wood)+(fill?grain(0,-76,32):'')+line('M-60 -52H60M-55 -36H55',gold,7));
 const fence=plank(-36,300,72,293)+E(0,306,35,35,'#c87e45');
 const star=(x,y,k)=>put(x,y,k,P('M0 -27L7 -7L25 0L7 7L0 26L-7 7L-25 0L-7 -7Z',gold));
 const puff=(x,y,u)=>many(10,i=>E(x+Math.cos(i*2.4)*95*u,y-u*(40+i*14),16*(1-u),14*(1-u),'#fff3d997'));
 const arch=(x,y,k)=>put(x,y,k,P('M-142 0V-183Q0 -387 142 -183V0Z',wood,ink,8)+P('M-114 0V-165Q0 -334 114 -165V0Z','#39242a'));
 const path='M0 542Q442 479 1280 550V663Q557 574 0 682Z';
 if([98,100,102,103,105,107,108,109,110,112,114,115,116].includes(m))back+=P(path,'url(#lpSand)')+many(27,i=>E(i*51,548+i*43%75,5+i%4,2,'#a369453d'));
 if([101,106].includes(m))back+=P('M0 0H1280V720H0Z','#dfb174')+many(12,i=>plank(111*i-30,-5,110,565,i%2?'#b67348':'#c57f4a','#975938'))+plank(-10,481,1300,44)+arch(213,580,m===106?.57:.78)+many(6,i=>line('M'+(i*282-307)+' 725l147 -171','#d19355',5));
 if(m===98||m===107||m===108||m===115)back+=G(at(993,0),plank(-188,271,383,242,'#dfaa68')+P('M-253 278L0 98L256 278Z','#a23d2b',wood,8)+arch(0,514,.8)+E(0,223,33,33,'#704430'));
 switch(m){
 case 97:{
  const bloom=(x,y,k,col,face=false)=>put(x,y,k,line('M0 0Q-32 86 0 248','#397042',13)+P('M-12 169Q-102 149 -116 78Q-32 89 -12 169M-12 191Q81 171 97 116Q18 106 -12 191','#579452')+many(8,i=>G('rotate('+45*i+')',E(0,48,51,55,col)))+E(0,0,65,60,face?'#ff8a7a':gold)+(face?eye(-23,-4,7)+eye(24,-4,7)+P('M-14 20Q0 '+(n===4?11:33)+' 14 20Q0 '+(24+lip*20)+' -14 20',ink,ink,3):''),4*sway);
  const x=417+12*sway;
  back+=bloom(980,433,.69,'#efac32')+bloom(784,462,.57,'#f6d6c0')+bloom(x,378,1,'#da4752',true);
  const u=A(0,.06,1.35),r=A(2,.06,1.64)-A(4,.06,.81),v=A(3,.02,.79)-A(4,.09,.78)+A(5,.08,.87);
  const bx=1000-425*u+371*r,by=305+34*u-123*sin(pi*u)-74*sin(pi*r)+16*sway;
  draw('butterfly',bx,by,n===2?.58:-.58,'fly',T,8*sway);
  draw('bee',-140+447*v,329+18*sway-120*sin(pi*v),n===4?-.53:.53,'fly');
  front+=G('',many(4,i=>E(x-37+i*24,323+i%2*7,7,10,'#bff2fa')),1-A(3,.56,.9));
  focus=n===2?[bx,347,790]:n===3?[375,355,644]:[548,354,960];reply=n===2?[913,371,572]:[469,360,677];break;
 }
 case 98:{
  back+=plank(660,348,394,200,'#dfab74')+P('M604 351L850 218L1101 351Z',wine,wood,7)+plank(600,341,515,21);
  const s=A(0),f=A(1,.36,1.65),h=A(2,.16,1.5),lift=A(4,.42,1.55),duel=n===1?pulse(.08,.58):0;
  const X=289+181*s+32*duel+355*h+581*lift,Y=584-42*duel-247*h-167*sin(pi*h)-264*lift;
  draw('rooster',X,Y,.83,h>0&&h<1||lift||duel?'flap':n===3?'crow':s<1?'walk':'idle',T,-13*duel);
  const v=A(5,.05,.91);
  draw('rival',908-190*s+803*f-730*v,592-45*duel,n===1&&b>.37?.78:-.78,duel?'flap':s<1||f>0&&f<1||v>0&&v<1?'walk':'idle');
  tint('rival','hue-rotate(32deg) brightness(.72)');
  if(n>=3){
   const u=A(3,.01,2),d=A(4,.02,.42);
   draw('eagle',-212+695*u+343*d+581*lift,77+128*d-264*lift,.69,'fly',T,18*(d-lift));
  }
  if(n===1)front+=dust(592,572,q(.22,.74));
  focus=n===1?[613,484,758]:n===2?[X,Y-105,853]:n===4?wide:[685,384,1145];reply=n===1?wide:n===3?[828,262,653]:n===4?wide:focus;break;
 }
 case 99:{
  back+=tree(180,593,1.59)+line('M197 326Q583 311 976 340',wood,37)+line('M200 311Q565 299 977 325','#bb8044',9);
  const dance=n===2||n===3||n===4,phase=still?0:T/457,skip=dance?Math.abs(sin(phase))*70:0;
  const x=n===0?move(.16,1.91,1440,716):dance?716+202*sin(phase):716;
  draw('fox',x,619-skip,(dance?Math.cos(phase)>0:false)?.82:-.82,dance||n===0?'walk':'idle',T,n===3?69*pulse(.1,.77):skip*.24);
  for(const [id,X,Y] of [['pheasant',451,302],['friend',833,315]]){
    const u=A(4,id==='friend'?.62:.18,1.78);
    const p=draw(id,X+456*u,Y+156*sin(pi*u)-181*u,(u||id==='pheasant'?1:-1)*.58,u?'fly':'idle',T,dance?7*sin(phase):0);
    tilt(p,'pheasant-head',dance?10*sin(phase):0);
  }
  if(n===2)front+=star(x-144,510-skip,.46+.26*sway);
  front+=P('M0 0H1280V720H0Z','#14244541');
  focus=n===2?[683,442,979]:n===4?wide:[642,366,1145];reply=n===1?[713,503,760]:n===4?wide:[634,260,885];break;
 }
 case 100:{
  const dance=n===1&&!still?sin(T/277):0,walk=A(3,.81,1.98),net=A(4,.34,.62)-A(5,.04,.5);
  const x=583+260*walk+73*dance,y=560-130*Math.abs(dance);
  if(n<3||n===5)draw('rabbit',n===5?167:255,582,.81);
  draw('fox',n===3?move(.05,.76,1001,400):n<3?1001:400,581-206*(n===3?pulse(.07,.81):0),n<3||n===3&&b<.76?-.82:.82,n===3&&b<.76?'walk':'idle');
  draw('monkey',x,y,1.65,dance?'jump':walk>0&&walk<1?'walk':'idle',T,21*dance);
  const crown=A(2,.12,.63),drop=A(5,.39,.81);
  if(crown)front+=put(x+129*drop,y-171+188*drop-222*(1-crown),.94,P('M-58 0L-71 -68L-33 -38L0 -90L33 -38L71 -68L58 0Z',gold,'#ad6328',5)+E(0,-29,12,16,wine),-13*drop);
  if(n>=3){
   back+=E(896,566,157,20,'#7d7143')+grain(948,566);
   front+=G('translate(837 574) scale(1 '+(.06+.94*net)+')',many(8,i=>line('M'+(i*40-125)+' 0L'+(64-i*18)+' -259','#815632',4))+many(6,i=>line('M'+(-143+17*i)+' '+(-42*i)+'h'+(286-34*i),'#8b5834',4)));
  }
  focus=n===1?[574,402,826]:n===4?[839,398,728]:[656,395,1117];reply=n===1?[435,425,839]:n===2?wide:n===3?[421,451,739]:focus;break;
 }
 case 101:{
  back+=plank(573,269,612,37)+pot(1045,268,.86)+grain(553,582)+pot(902,589,1.69,false);
  const fall=A(2,.14,.52),catX=n===0?move(.18,1.84,1297,814):n<3?814-157*fall:904;
  const cat=draw('cat',catX,n===0?581:n<3?269+302*fall:565,-1.07,n===0?'walk':'idle',T,n===1?3:0);
  if(n===1)tilt(cat,'cat-head',-40);
  const out=A(1,.24,1.74)-A(2,.34,.85)+A(3,.52,1.96)-A(5,.31,.78);
  draw('mouse',209+302*out,583,(n===2||n===5?-1:1)*.72,out>0&&out<1?'run':'idle');
  if(n>=2)draw('rat',310,488,.76,'sit');
  if(n>=3){
   const cover=A(3,.07,.7)-A(5,.06,.43);
   tint('cat','brightness('+(1+cover*.74)+')');
   front+=G('',E(911,515,184,75,white)+E(837,468,111,64,white)+eye(792,449,9)+many(3,i=>line('M784 '+(469+i*7)+'l-85 '+(-19+16*i+sway*6),ink,3)),cover);
   if(n===5)front+=puff(847,506,q(.09,.69));
  }
  focus=n===1?[797,258,777]:n===4?[769,477,537]:[636,406,1150];reply=n===2||n===4?[363,481,590]:n===3?[863,465,677]:wide;break;
 }
 case 102:{
  const hood=A(2,.07,.8)-A(5,.13,.48),shut=A(4,.2,.83),walk=A(3,.09,1.85);
  const x=n===0?move(.14,1.18,22,375):n===1?move(.02,.68,375,540):540+280*walk;
  const moving=n===0&&b<1.18||n===1&&b<.68||n===3&&walk<1;
  draw('wolf',x,567,1.01,moving?'walk':'idle',T,0,hood>=.82?0:1);
  draw('fleece',x,567-57*(1-hood),1.37,moving?'walk':'idle',T,0,hood>=.82?1:0);
  const coat=G('',many(13,i=>E(i*20-120,-28-sin(i*pi/12)*30,32,34,'#fff4d9'))+many(8,i=>E(i*34-116,-6,29,21,'#ebd3ae')));
  if(n===1||n===2||n===5)front+=G(at(x+135*(1-hood),577-119*hood-142*sin(pi*hood)),coat,1-qCover(hood));
  function qCover(k){return Math.min(1,Math.max(0,(k-.8)*5))}
  if(n===0)draw('flock',1045,571,-1.04,'graze');
  if(n===0||n===5)travel('dog',n?66:998,n?509:750,607,n?1.18:-1.04,.08,.89,'run','bark');
  if(n>=3)draw('lamb',252+269*walk,594,.82,n===3&&b<1.85?'walk':'idle');
  if(n>=4)front+=G(at(620,0),fence+G('scale('+(.05+.95*shut)+' 1)',plank(0,419,537,32)+plank(0,538,537,30)+many(6,i=>plank(40+i*89,405,25,174))));
  focus=n===2?[568,446,740]:n===3?[x-135,454,880]:wide;reply=n===3?[469,484,622]:n===4?[849,446,747]:focus;break;
 }
 case 103:{
  const x=96+394*A(0,.04,1.72)+1013*A(4,.1,1.9);
  if(n===0)travel('rabbit',582,981,428,.79,.12,.85,'hop');
  const p=draw('lion',x,566,.82,n===0&&b<1.72||n===4&&b>.1&&b<1.9?'walk':'idle',T);
  if(n===2||n===3)tilt(p,'lion-face',n===2?9*q(.22,.74):9*(1-q(.23,.9)));
  const d=draw('donkey',875,436,-1.1,n===1||n===3?'bray':'idle');
  if(n===1||n===3)tilt(d,'donkey-head',-15*pulse(.27,1.64),35,-100);
  if(n===1||n===3)front+=G('',many(3,i=>line('M729 '+(321+i*13)+'l-41 '+(i*24-23),gold,5)),pulse(.26,1.92));
  focus=n===4?[x+54,425,872]:n===5?[863,363,761]:[633,373,1073];
  reply=n===0?[878,365,698]:n===1||n===3?[859,326,629]:n===2?[514,403,661]:focus;break;
 }
 case 104:{
  const drop=A(1,.08,.68),logY=562-735*(1-drop)+18*(n===1?sin(18*b)*(1-q(.68,1.6)):sway*.24);
  back+=put(671,logY,1,plank(-201,-36,405,72,wood)+E(185,0,32,37,'#ecbb78')+E(184,0,17,23,'#b57d44')+line('M-173 -13H118M-151 13H47','#bc8154',7),n===1?18*(1-drop):0);
  const hunt=A(4,.06,.68);
  if(n>=4)draw('crane',1420-546*hunt,569,-1.04,hunt<1?'fly':'forage',hunt<1?T:Math.max(0,b-.68)*1880);
  for(const [id,X,k,dir] of [['frog',387,.9,-1],['small',632,.68,1]]){
   const jump=A(1,.48,.91)-A(2,.15,.81),ride=A(3,.02,.58)-A(3,1.05,1.51),escape=A(4,id==='frog'?.68:.46,id==='frog'?1.36:1.19);
   const x=X+dir*245*jump+136*ride-(id==='frog'?251:337)*escape;
   const y=610-86*ride+26*jump-153*(sin(jump*pi)+sin(ride*pi)+sin(escape*pi));
   const air=y<505||jump>0&&jump<1||escape>0&&escape<1;
   draw(id,x,y,k,air?'hop':'idle',air?T%730:T);
   if(n===3)front+=splash(X,604,q(1.46,1.88));
  }
  front+=many(7,i=>tuft(48+i*44,664,2.3,'#587c46'));
  if(n===1)front+=splash(664,571,q(.63,1.1));
  focus=n===4?wide:n===5?[346,533,780]:[592,491,1086];reply=n===1||n===4?wide:focus;break;
 }
 case 105:{
  back+=arch(110,524,1.08)+E(113,263,81,81,'#ffbc67');
  const x=n===0?move(.03,1.91,96,458):n===5?move(.03,.92,458,-247):458;
  const size=1.2+3.05*A(1,.06,1.4)+.33*(n===2?sway:0);
  const p=draw('wolf',x,580,n===5?-1.16:1.16,n===0||n===5&&b<.92?'run':n===2?'talk':'idle',T);
  // Project the animated silhouette away from the setting sun; feet stay on the ground.
  const shade=actors.get('wolf').shadow;set(shade,'opacity',0);
  back+='<use href="#'+p.wolf.id+'" transform="translate('+x+' 551) matrix('+(n===5?-1:1)+' .48 '+(-size)+' 0.94 0 0)" style="filter:brightness(0)" opacity=".37"/>';
  if(n>=4){
    const a=A(4,.1,.87);
    back+=E(1344-657*a,537,653*a,71,'#241b2969');
    draw('lion',1510-591*a,550,-1.06,a<1?'walk':'roar');
  }
  front+=P('M0 0H1280V720H0Z','#b3411b18');
  focus=n===1||n===2?[749,478,1049]:n===4?wide:[507,432,954];reply=n===4?[903,402,723]:n===3?[487,436,713]:wide;break;
 }
 case 106:{
  const chase=A(3,.2,1.26),slip=A(4,.27,.84),lost=A(5,.06,.32);
  if(n>=3){
    draw('weasel',1493-640*chase,566,-1.1,chase<1?'run':'idle');
    draw('hunter',1748-649*chase,475,-.84,chase<1?'run':'idle');tint('hunter','brightness(.7)');
  }
  const cap=G('',plank(-44,-17,88,22,gold)+many(5,i=>G('rotate('+(i*28-56)+')',P('M0 0Q-39 -78 0 -140Q39 -87 0 0',i%2?'#007871':wine,ink,3)+line('M0 -4V-122',gold,3))));
  for(const [id,home,k,Y] of [['second',438,.66,571],['mouse',691,.86,590],['rat',958,.91,480]]){
   const lead=id!=='second',x=home-(n===1?103*(1-q(.12,.91)):0)-(home-(id==='second'?217:id==='rat'?575:383))*chase-(!lead?194*slip:id==='mouse'?208*lost:255*lost);
   const y=id==='rat'?Y+68*chase:Y;
   draw(id,x,y,(n>=3?-1:1)*k,(n===1&&b<.91||n===3&&b<1.26||n===4&&!lead&&b<.84||n===5&&b<.32)?'run':'idle',T,0,!lead?1-slip:id==='mouse'?1-lost:1);
   if(lead&&n>=2)front+=put(x+(id==='mouse'?209:255)*lost+(n>=3?-29:29),y-89*k+63*lost-268*(1-A(2,.09,.75)),.78,cap,78*lost);
  }
  focus=n===4?[384,447,695]:n===5?[382,469,726]:wide;reply=n===0?[886,409,672]:n===3?wide:n===4?focus:[635,441,834];break;
 }
 case 107:{
  const inside=n>2,h=A(2,.06,1.26),retreat=A(5,.12,.98);
  const x=n===0?move(.03,.82,68,451):n===2?451-726*h:n===3?move(.03,.87,17,455):455-698*retreat;
  draw('wolf',x,587,n===2||n===5?-1.24:1.24,n===0&&b<.82||n===3&&b<.87?'walk':n===2&&h<1||n===5?'run':'idle');
  draw('dog',n===2?756+240*h:inside?996:756,inside?488:580,n===2?.78:-.78,n===2?'run':'idle');
  if(inside){
   back+=many(12,i=>G(at(666+i*51,226+41*sin(i*.55)),P('M0 0H46L24 58Z',[wine,gold,'#237d72'][i%3])));
   front+=G(at(698,0),fence+plank(0,498,585,42)+many(9,i=>plank(i*76,465,24,134)));
   if(n>=4){const u=A(4,.35,1.53);draw('guard',1547-725*u,618,-1.23,u<1?'run':'bark');tint('guard','brightness(.64)')}
  }
  focus=n===2||inside?wide:[601,447,909];reply=n===4?[884,465,791]:n===1?[742,483,653]:focus;break;
 }
 case 108:{
  const go=A(0,.13,1.6),advance=A(1,.04,1.85),drop=A(4,.12,.46),take=A(4,.58,.9);
  const x=n===0?94+394*go:n===1?488+573*advance:n===2?move(.06,.8,67,398):n===5?move(.1,.98,398,876):398;
  const walk=n===0&&go>0&&go<1||n===1&&advance>0&&advance<1||n===2&&b<.8||n===5&&b<.98;
  const d=draw('dog',x,575,1.02,walk?'walk':'idle',walk?x*34:T);
  const down=drop-take;
  if(n===4)tilt(d,'dog-head',25*down);
  if(n>=2&&n<5){
   stride('guard',1436,849,571,1.02,2,.19,.95,'run');tint('guard','brightness(.63)');
   stride('puppy',1655,1086,493,.76,2,.16,1.24,'run');tint('puppy','brightness(1.24)');
  }
  const bx=x+147,by=472+(walk?4*sin(T/135):0)+47*down;
  front+=put(bx,by,.82,line('M-72 29Q-53 -45 0 -4Q53 -45 72 29',wood,9)+P('M-85 28H85L62 88H-62Z','#c78239',wood,6)+many(5,i=>line('M'+(-59+i*30)+' 33l4 52',gold,5))+
   many(3,i=>G(at(-26+26*i,19+6*(i%2)),E(0,0,33,13,'#e3a24f')+E(2,-4,30,10,'#ffe096'),1-take))+
   G('translate(-87 19) rotate('+(-152*drop)+')',plank(0,-5,174,14,'#edb758')),walk?5*sway:0);
  if(n===4)front+=G(at(bx-12,by+11-32*take),E(0,0,29,12,'#ffc363'),pulse(.48,1.42));
  focus=n<2||n===5?[x+71,461,819]:n===4?[568,494,619]:wide;reply=n===2||n===3?[869,442,792]:focus;break;
 }
 case 109:{
  const limp=A(2,.07,1.29),approach=A(3,.09,.84),kick=A(4,.26,.42),runaway=A(4,.48,1.74);
  const x=729+118*limp+671*runaway,wx=78+313*A(1,.06,1.02)+170*approach-336*kick;
  back+=tuft(168,596,3.1,'#57803b')+tuft(895,596,1.4,'#71903f');
  const p=draw('donkey',x,577-24*(n===4?pulse(.22,.57):0),1.23,n===0?'idle':n===2&&limp<1?'walk':n===4&&runaway>0?'run':'idle',T,n===2?6*sway:n===4?9*pulse(.23,.59):0);
  if(n===0)tilt(p,'donkey-head',53*(1-q(.54,1.13)),35,-100);
  const up=A(3,.08,.59)-A(4,.41,.72);
  tx(p['donkey-hind-near'],'rotate('+(up*50+31*(n===4?pulse(.23,.47):0))+' -49 -80)');
  const wolf=draw('wolf',n===5?move(.09,.88,261,-201):wx,580-112*sin(pi*kick),n===5?-1.11:1.11,n===1||n===3&&b<.84||n===5?'walk':'idle',T,-32*sin(pi*kick));
  tilt(wolf,'wolf-head',18*up);
  if(n===4)front+=dust(631,519,q(.31,.81))+G(at(702,508),star(0,0,1.6),pulse(.29,.56));
  focus=n===0?[740,421,864]:n===3?[714,479,636]:n===4?wide:[565,414,1081];reply=n===2||n===4?[390,452,772]:n===5?wide:[790,417,791];break;
 }
 case 110:{
  const pull=n===2||n===3?15*sway:0,release=A(4,.26,.74),approach=A(0,.02,.93);
  const hide=P('M-135 0L-91 -17Q-99 -54 -43 -24L44 -23Q107 -54 97 -21L142 1L97 15Q96 55 44 23L-55 25Q-96 53 -95 19Z','#c98942',wood,4)+many(14,i=>G('translate(-64 0) rotate('+i*360/14+')',E(0,37,18,22,'#944821')))+E(-64,0,37,39,'#df9b44')+E(-64,12,23,12,'#fbd691')+eye(-64,6);
  const lift=A(2,.05,.47)-A(4,.17,.4);
  draw('dog',72+306*approach+pull-249*release,583,release>0?-.97:.97,n===0&&approach<1?'walk':release>0&&release<1?'run':'idle');
  draw('guard',1154-274*approach+pull+270*release,583,release>0?.97:-.97,n===0&&approach<1?'walk':release>0&&release<1?'run':'idle');tint('guard','brightness(.74)');
  front+=put(628+pull,579-104*lift,.99,hide,n===1?sway*9:0);
  if(n>=3)stride('fox',1444,946,402,.73,3,.04,.78);
  if(n===4)back+=G('',E(move(.05,.56,196,728),565,242,36,'#39283a77'),pulse(.06,.95));
  focus=n===1?[636,521,563]:n===2?[626,473,936]:wide;reply=n===3?[938,336,621]:n===4?wide:focus;break;
 }
 case 111:{
  const deep=P('M0 542Q304 512 579 547T1280 534V720H0Z','#449babad');
  back+=P('M0 552H1280V720H0Z','#55a7b3')+many(3,i=>put(491+i*158,643+i%2*28,.84,P('M-69 -19Q-47 5 -69 32Q0 12 73 34Q44 0 76 -19Q8 -11 -69 -19','#a86f47',wood,4)+line('M0 0l31 18','#704233',5)+E(38,14,21,13,'#79777b'),5*sway))+deep+
   many(24,i=>E((T*.078+137*i)%1370-50,567+i*51%136,21+i%6*6,2,'#d6ffffa6'))+E(649,533,48,57,'#546365')+line('M609 547H689',gold,7);
  back+=E(222,526,273,51,'#829547')+E(1069,526,278,51,'#829547');
  for(const [id,x,k] of [['dog',342,1],['guard',936,-1]]){
   const lean=n===2?pulse(.19,1.62):n===4?.96+.04*sin(T/126):0;
   const dx=x+k*(-286*(1-A(0,.04,.9))+27*lean-457*A(5,.03,.94));
   const p=draw(id,dx,535+18*lean,k*(n===5?-1:1),n===0&&b<.9||n===5?'walk':'idle',T,k*lean*16);
   tilt(p,'dog-head',46*lean);
   if(id==='guard')tint(id,'brightness(.65)');
   if(n===4)front+=many(3,i=>E(dx+k*128,556+i*9,33+11*i+8*sin(T/134),3,white));
  }
  focus=n===1?[642,605,709]:n===3?[640,517,768]:[643,473,1151];reply=n===4?[504,497,734]:focus;break;
 }
 case 112:{
  back+=tree(1072,544,1.34)+plank(689,176,451,254,'#dc8c43')+P('M635 192L910 40L1188 192Z',wine,wood,8)+plank(720,211,385,172,'#52302a')+plank(659,374,521,37);
  draw('lark',813,376,.77*-1,'idle');draw('friend',992,376,-.73,'idle');tint('friend','hue-rotate(35deg)');
  const x=58+394*A(1,.03,.88)+140*A(3,.02,.24)-881*A(5,.19,.95),turn=n===5&&b>.18;
  const p=draw('cat',x,587,turn?-1.32:1.32,n===1&&b<.88||n===3&&b<.24||turn?'walk':'idle');
  const putOn=A(2,.13,.68);
  if(n>=2){
   const glasses=E(-31,0,31,27,'#d8edf44d')+E(31,0,31,27,'#d8edf44d')+many(2,i=>'<ellipse cx="'+(i*62-31)+'" cy="0" rx="31" ry="27" fill="none" stroke="#422e23" stroke-width="6"/>');
   front+=G('translate('+x+' 587) scale('+(turn?-1.32:1.32)+' 1.32) '+p['cat-head'].getAttribute('transform')+' translate(7 '+(-15-110*(1-putOn))+') scale(.64)',glasses,putOn)+put(x+(turn?-1:1)*135,592,1,plank(-49,-68,98,67,wood)+line('M-19 -66V-82H19V-66',ink,7)+line('M-18 -33H18M0 -50V-16',white,9));
  }
  if(n===3)front+=G(at(720,402),many(3,i=>line('M-13 -11l-31 '+(23*i-33),gold,6)),Math.abs(sin(28*b))*pulse(.17,.76));
  if(n===5)front+=G('translate(717 205) scale('+(.02+.98*q(0,.28))+' 1)',plank(0,0,395,165)+plank(0,60,395,29));
  focus=!n?[919,266,690]:n===2?[498,424,677]:wide;reply=n===4?[921,310,738]:n===1?[445,462,755]:focus;break;
 }
 case 113:{
  const spill=A(4,.11,.75);
  draw('toad',446,476,1.29,n===0?'talk':'idle');
  back+=plank(189,471,498,38)+plank(226,506,39,89)+plank(614,506,39,89)+put(313,349+191*A(5,.09,.74),.92,plank(-108,-52,216,88,white)+'<text x="0" y="6" text-anchor="middle" font-size="39" fill="#633e2d">ਵੈਦ ਜੀ</text>',-8+62*A(5,.09,.74));
  if(n>0)stride('rabbit',1352,1136,595,.95,1);
  if(n>=2)stride('fox',1481,904,578,.77,2,.02,.83);
  const pour=135*spill;
  for(let i=0;i<3;i++){
    const color=['#db7e3b','#4cb991','#8575b5'][i],hero=i===1;
    front+=put(hero?514+80*A(1,.05,.66):249+i*57,469-(hero?82*A(1,.05,.66):0),hero?1:.72,plank(-12,-96,24,36,white)+plank(-32,-66,64,66,white)+G('scale(1 '+(hero?1-spill:1)+')',E(0,-31,28,28,color))+E(-16,-33,7,15,'#fff8d7a8'),hero?pour+3*sway:0);
  }
  front+=put(667,594,.87,line('M0 0Q35 -115 64 -61','#587436',8)+G('translate(64 -57) rotate(43)',many(6,i=>G('rotate('+60*i+')',E(0,14,9,19,'#e18067')))+E(0,0,11,11,gold)));
  if(n===4)front+=many(4,i=>G(at(675+7*i,426+108*((b*5+i*.25)%1)),E(0,0,5,9,'#5db7d6'),pulse(.33,1.1)));
  focus=n===4?[619,438,654]:n===0?[418,403,700]:[657,440,954];reply=n===1?[990,470,678]:n===4?[484,405,783]:focus;break;
 }
 case 114:{
  back+=tree(1158,541,1.46)+E(966,574,337,69,'#514d3a39');
  const p=draw('lion',922,565,-.88,'sleep',T);tint('lion','saturate(.48)');
  tilt(p,'lion-face',7+2*sway);
  if(n===1)travel('boar',-139,505,596,1.07,.11,.94,'run');
  if(n===2){stride('bull',-204,473,586,.83,2,.08,.85,'run','paw');front+=dust(577,591,q(.82,1.38))}
  if(n>=3){
    const turn=n===3&&b<.81;
    const x=n===3?move(.04,.81,53,548):n===5?move(.01,.83,548,-180):548;
    const d=draw('donkey',x,589,turn?1.12:-1.12,turn||n===5?'walk':'idle',T,n===4?-8*pulse(.08,.71):0);
    tx(d['donkey-hind-near'],'rotate('+(n===4?48*pulse(.04,.94):0)+' -49 -80)');
  }
  if(n===5)front+=G('',P('M0 0H1280V720H0Z','#293d4542'),q(.11,.91));
  focus=n===0||n===5?[894,413,842]:[676,413,1126];reply=n<1?focus:n===4?[510,427,747]:wide;break;
 }
 case 115:{
  const retreat=A(5,.04,.86);
  const x=1441-606*A(0,.04,.97)+685*retreat;
  draw('lamb',353,570,1.22,n===1?'graze':'idle');
  draw('stag',x,592,retreat?.99:-.99,n===0&&b<.97||n===5?'walk':'idle');
  if(n>=3)stride('wolf',1442,1106,482,.86,3,.03,.89);
  potLine();
  function potLine(){
   front+=pot(511,601,1.22)+pot(x-151+302*retreat,609,.66,false);
   front+=put(515,493-26*(1-A(3,.37,.8)),1.14,plank(-86,-12,172,22,wood)+E(0,-21,16,13,gold),-42*(1-A(3,.37,.8)));
  }
  focus=n===0?wide:n===1||n===4?[521,461,836]:n===3?[880,390,954]:wide;
  reply=n===3?[895,406,978]:n===1||n===4?[395,445,702]:wide;break;
 }
 case 116:{
  const diseased=n===0;
  back+=G('',P('M0 0H1280V720H0Z','#58496238')+many(28,i=>E((T*.036+i*67)%1480-90,275+i*29%196,97,14,'#d5d7bc32')));
  draw('lion',268,480,.73,diseased?'sleep':n===1?'roar':'idle');
  draw('wolf',1067,476,-.87,diseased?'sleep':'idle');
  const x=n===2?move(.08,.81,121,399):399;
  draw('fox',x,635,.75,n===2&&b<.81?'walk':'idle');
  const donkeyX=n===3?move(.02,.72,1248,846):846;
  draw('donkey',donkeyX,634,-1.01,diseased?'graze':n===3&&b<.72?'walk':'idle');
  if(n===3||n===4)front+=tuft(676,631,1.5,'#67903a');
  if(n===5){
   const a=21*(1-q(.16,.94));
   front+=G(at(649,486),plank(-12,-228,24,234,'#c8994f')+plank(-84,-17,168,33,wood)+G('translate(0 -205) rotate('+a+')',line('M-133 0H133',wood,13)+many(2,i=>G('translate('+(i?129:-129)+' 0) rotate('+(-a)+')',line('M-58 99L0 0L58 99',wood,4)+P('M-65 99H65Q0 177 -65 99',gold,wood,5))))+E(0,-205,15,15,gold));
  }
  focus=diseased?wide:n===1?[387,382,736]:n===2?[465,463,833]:n===5?wide:[805,458,888];
  reply=n===1?[317,378,645]:n===2?[404,519,645]:n===5?wide:[852,483,702];break;
 }
 }
 // Tint siblings independently so a listener can follow both speakers across cuts.
 if(actors.has('small'))tint('small','brightness(.8)');
 if(actors.has('second'))tint('second','saturate(.54) brightness(1.14)');
 return {back,front,focus,reply};
}
window.LPValley={stage,cast,aliases,eventsFor};
})();

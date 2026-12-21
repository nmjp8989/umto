// Little Panth 087–096. World positions are foot contacts in a 1280 × 720 stage.
// Beat 0..1 is narration and 1..2 is dialogue. The same sampling runs on seek and export.
(()=>{
'use strict';
const m=+document.body.dataset.mission;
const casts=[
 'bull gnat','owl grasshopper','donkey grasshopper','rabbit weasel cat','rooster dog fox',
 'goat baby-goat wolf dog','goat baby-goat wolf','bull frog','bull lion','dog rabbit'
];
const aliases={hopper:'grasshopper',friend:'grasshopper',kid:'baby-goat',mother:'goat',guard:'dog',elderdog:'dog',middle:'bull',third:'bull',small:'frog'};
const valley=window.LPRidge||window.LPValley;
if(valley)Object.assign(aliases,valley.aliases);
const clamp=a=>Math.min(1,Math.max(0,a)),smooth=a=>clamp(a)**2*(3-2*clamp(a)),mix=(x,y,u)=>x+(y-x)*u;
const set=(g,k,v)=>g.setAttribute(k,v),tx=(g,v)=>set(g,'transform',v);
function node(g,tag='g'){const v=document.createElementNS(g.namespaceURI,tag);g.append(v);return v}
const at=(x,y,k=1)=>'translate('+x+' '+y+') scale('+k+')';
const G=(tr,s,alpha=1)=>'<g transform="'+tr+'" opacity="'+alpha+'">'+s+'</g>';
const P=(d,c,s='none',w=2)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const E=(x,y,r,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>';
const line=(d,s,w)=>P(d,'none',s,w),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tuft=(x,y,k,c)=>G(at(x,y,k),P('M-16 0Q-18 -22 -32 -29Q-12 -27 -6 -10Q-8 -34 8 -45Q2 -24 5 -11Q14 -31 29 -29Q15 -15 15 0Z',c));
const cloud=E(0,0,108,13,'#fffbe4')+E(-21,-10,46,21,'#fffbe4')+E(31,-7,41,14,'#fffbe4');
function tree(x,y,k){
 return G(at(x,y,k),P('M-54 0Q-17 -29 -26 -164L-91 -237L-29 -194L-35 -272H4L14 -161L89 -225L21 -122Q16 -21 55 0Z','#845438')+
 line('M-21 -17Q-3 -64 -15 -146','#ad7750',8)+E(0,-260,137,103,'#436852')+E(-90,-221,94,74,'#456d50')+E(90,-240,84,78,'#507957')+
 E(-68,-295,95,75,'#648a53')+E(32,-331,94,73,'#79974d')+E(103,-287,70,55,'#6a9155')+
 many(14,i=>E(i*43%226-111,-283+i*67%121-60,10,5,'#fbeb8e33')));
}
const flower=(x,y,k,i)=>G(at(x,y,k),line('M0 0Q-10 -36 0 -58','#52703b',4)+P('M-4 -10Q-35 -10 -30 -31Q-4 -29 -4 -10M-5 -24Q25 -27 21 -46Q-2 -41 -5 -24','#63934b')+
 many(6,j=>G('translate(0 -58) rotate('+60*j+')',E(0,10,6,11,['#fff7dc','#e78f75','#f9c250'][i%3])))+E(0,-58,7,7,'#b66526'));
function setArt(n){
 const pond=[94,104,111,118,119,128,135,138].includes(m),night=m===145||m===149&&n===3||m===91&&n===1||m===99,evening=night||[117,120,125,134,144,151,152].includes(m)&&n>=3||m===105||m===107||m===114||m===92||m===91&&n===2||m===88&&n===5;
 let s=P('M0 0H1280V720H0Z','url(#lpSky)')+P('M0 0H1280V720H0Z',night?'#293a61':evening?'#ef946b88':'#ffe5b61c');
 const sy=evening?293:142;
 s+=E(966,sy,110,110,'#fff5bc25')+E(966,sy,68,68,'#fff4bf')+(night?E(989,sy-23,62,63,'#293a61')+many(66,i=>E(i*133%1280,i*37%298,2,2,'#fff5da')):'');
 s+='<g id="drift" opacity=".52">'+G(at(191,132),cloud)+G(at(678,205,.73),cloud)+G(at(1054,103,.52),cloud)+'</g>'+
 P('M0 377Q205 176 467 335T872 319Q1048 201 1280 322V720H0Z',evening?'#a98984':'#9cb5a0')+
 P('M0 426Q306 276 635 406T1280 366V720H0Z',evening?'#837972':'#779878')+
 many(9,i=>tree(37+159*i,456-i%3*16,.26+.13*(i%3)))+
 P('M0 456Q337 383 765 454Q1039 489 1280 427V720H0Z','url(#lpGrass)')+tree(1225,504,1.15)+tree(37,502,1.22);
 if([90,91,93,96].includes(m))s+=P('M0 573Q595 479 1280 546V646Q857 598 0 673Z','url(#lpSand)')+many(35,i=>E(37*i,592+Math.sin(17*i)*27,7+i%9,2,'#95674538'));
 s+=many(44,i=>tuft(i*117%1278,462+i*23%75,.3+(i%4)*.08,'#748945'));
 if(m===88||m===91&&n>0){
   s+=P('M163 604Q298 458 210 0H526Q436 384 580 590L423 544L368 594L306 551Z','#835334','#60432e',6)+
    line('M286 463Q325 257 255 26M489 554Q402 353 468 166M372 516Q387 487 381 415','#ac7749',12)+
    line('M429 355Q705 282 894 307','#69452d',48)+line('M429 345Q705 272 894 297','#a36c3b',24)+
    E(364,m===88?289:504,119,m===88?118:101,'#4c352b')+E(354,m===88?299:515,96,90,'#302629')+
    many(8,i=>E(105+98*i,37+(i%3)*12,124,97,i%2?'#476d42':'#698b45'));
   if(m===88)s+=line('M201 406Q383 406 582 399','#774827',31)+line('M234 392H589','#b07945',10);
 }
 if(m===90)s+=P('M0 559Q78 234 346 226Q544 223 638 559Z','#879847')+P('M203 575V393Q320 224 448 393V575Z','#47312e','#996138',20)+
   many(7,i=>flower(69+i*74,353-Math.sin(i*.52)*96,.51,i));
 if(m===93)s+=P('M587 580V217H1243V580Z','#efd293')+P('M535 235L861 75L1270 235Z','#b85e38','#733b2c',9)+
   P('M624 571V317Q714 235 814 317V571Z','#5d392b')+P('M834 571V259H1223V571Z','#b6794c')+line('M834 571H1217','#8e5735',18)+
   P('M962 312h159v99H962Z','#ffdfa2','#855638',9)+line('M1040 312v98M962 358h159','#925a35',6);
 if(pond)s+=P('M0 532Q380 485 602 547T1280 501V720H0Z','url(#lpWater)')+many(30,i=>E(i*89%1280,566+i*37%152,11+i%5*7,2,'#faf5d670'))+
   many(m===111||m>=117?0:2,i=>E(392+i*244,624,104,15,'#658745')+E(392+i*244,618,101,12,'#9fbb57'));
 if(m===94)s+=many(9,i=>G(at(1125+21*i,575+(i%3)*24),line('M0 0Q-10 -57 1 -111','#617a48',5)+line('M1 -115L5 -147','#835031',14)));
 if(m===89)s+= P('M510 588Q517 459 691 445Q633 552 510 588Z','#6c9a42','#52753c',4)+line('M505 590L677 457','#aec95d',5);
 if([96,98,102,107,108,115].includes(m))s+=many(9,i=>P('M'+(i*155)+' 508v-103l18 -17 18 17v103Z','#b67e47'))+line('M0 434H1280M0 487H1280','#9a603e',15);
 return s+many(13,i=>flower(i*109,680+(i%4)*17,.63+i%3*.22,i));
}
function notes(x,y,k,t){
 return many(3,i=>{const q=(t/1720+i/3)%1;return G(at(x+k*(20+94*q),y-99*q,1-q*.39),E(0,0,10,7,'#583324')+line('M7 0V-32L23 -25','#583324',5),Math.sin(q*Math.PI))});
}
function splash(x,y,u,color='#d3fff7'){
 return many(13,i=>E(x+(i-6)*29*u,y-(50+i*53%103)*4*u*(1-u),5*(1-u),10*(1-u),color));
}
const pace={bull:[1670,31.58,730,80.85],lion:[1450,44.78,620,122.45],wolf:[1240,24.24,620,61.22],dog:[1300,36.36,650,95.83],rooster:[1220,24.64,540,66.67],weasel:[1250,19.12,540,83.33],donkey:[1350,47,740,102],'baby-goat':[1200,23.94,510,74.42]};
class Stage{
 constructor(svg){this.svg=svg;this.reduce=matchMedia('(prefers-reduced-motion:reduce)')}
 select(sc){
  this.sc=sc;this.n=+sc.id.slice(1)-1;
  const bg=this.svg.querySelector('#new-bg');
  bg.innerHTML=setArt(this.n);
  if(valley){
    this.lesson?.remove();
    if(sc.moral){
      const panel=this.lesson=document.createElement('div');
      panel.lang='pa';
      panel.style.cssText='position:absolute;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none;background:#143733bc;padding:6%;color:#fff9dd;font-family:"Little Panth Gurmukhi",sans-serif;line-height:1.55;font-weight:700;opacity:0';
      const label=document.createElement('div');
      const head=document.createElement('div');head.textContent='❧  ਸਿੱਖਿਆ  ☙';
      head.style.cssText='color:#ffda79;font-size:1.16em;margin-bottom:.38em';
      label.append(head,sc.moral);panel.append(label);
      this.svg.parentElement.append(panel);
    }else this.lesson=null;
  }
  this.cloud=bg.querySelector('#drift');this.back=node(bg);
  this.layer=this.svg.querySelector('#new-actor');this.layer.replaceChildren();
  this.shade=this.svg.querySelector('#new-shade');this.shade.replaceChildren();
  this.front=node(this.layer);this.actors=new Map();
 }
 draw(t,lineNow,word){
 const {sc,n}=this,still=this.reduce.matches,T=still?0:t;
 const cut=sc.lines[1].start,b=t<cut?t/cut:1+(t-cut)/(sc.duration-cut);
 const q=(a,z)=>smooth((b-a)/(z-a)),pulse=(a,z)=>Math.sin(Math.PI*q(a,z));
 const move=(a,z,x,X)=>mix(x,X,q(a,z));
 const speaker=lineNow&&t>=lineNow.start&&t<lineNow.end?lineNow.actor:'';
 const syllable=lineNow?.reading.timings[word],lip=syllable?.length?Math.sin(Math.PI*clamp((t-lineNow.start-syllable[0])/Math.max(1,syllable[1]-syllable[0]))):0;
 let back='',front='',focus=[640,388,1100],reply=null;
 const draw=(id,x,y,s,mode='idle',clock=T,roll=0,alpha=1)=>{
   const kind=aliases[id]||id;
   if(!this.actors.has(id)){
     const g=node(this.layer);this.layer.insertBefore(g,this.front);g.dataset.actor=id;
     const model=LPCast.mount(g,kind,id),shadow=node(this.shade,'ellipse');
     if(['middle','small','guard','elderdog','friend'].includes(id))g.style.filter='brightness(.78) saturate(.83)';
     if(id==='third')g.style.filter='brightness(1.19) saturate(.56)';
     this.actors.set(id,{g,model,shadow});
   }
   const {g,model,shadow}=this.actors.get(id),p=model.parts,K=Math.abs(s),talk=speaker===id;
   const air=['fly','hover','flap'].includes(mode);
   if(mode==='idle'&&talk)mode='talk';
   model.paint(still?'idle':mode,still?0:clock);
   const api={gnat:window.UmtoGnat,wolf:window.UmtoWolf,rooster:window.UmtoRooster,'baby-goat':window.UmtoBabyGoat,rabbit:window.UmtoRabbit,weasel:window.UmtoWeasel,goat:window.UmtoGoat,lion:window.UmtoLion,bull:window.UmtoBull}[kind];
   if(talk&&!still){
     if(api?.mouth)api.mouth(p,lip);
     if(kind==='dog')UmtoDogMouth.apply(p,lip,mode);
     if(kind==='cat')set(p['cat-mouth'],'opacity',lip);
     if(kind==='grasshopper')set(p['hopper-mouth'],'ry',1+lip*4);
   }
   const scale=kind==='lion'?-s:s;
   tx(g,'translate('+x+' '+y+') rotate('+roll+') scale('+scale+' '+K+')');
   set(g,'opacity',alpha);
   const radius=K*({bull:146,lion:159,gnat:53,grasshopper:81,rooster:65,owl:51,frog:59}[kind]||88);
   for(const [k,v] of Object.entries({cx:x,cy:y+(kind==='lion'?28*K:2),rx:radius,ry:radius*.091,fill:'#39241e40',opacity:air?0:alpha}))set(shadow,k,v);
   return p;
 };
 const travel=(id,x,X,y,k,a,z,mode='walk',rest='idle')=>{
   const f=q(a,z),r=mix(x,X,f),speed=pace[aliases[id]||id],j=mode==='run'?2:0;
   const clock=speed?Math.abs(r-x)/k*speed[j]/speed[j+1]:T;
   return draw(id,r,y,Math.sign(X-x)*k,f>0&&f<1?mode:rest,f>0&&f<1?clock:T);
 };
 const dust=(x,y,u)=>splash(x,y,u,'#ecc793');
 const sway=still?0:Math.sin(T/530);
 const wide=[640,360,1280];
 if(valley){
   const view=valley.stage({stage:this,lineNow,word,node,n,m,t,T,b,q,move,pulse,draw,travel,still,sc,sway,speaker,lip,wide,G,E,P,line,at,many,flower,tree,tuft,splash,dust,tx,set,actors:this.actors});
   back=view.back;front=view.front;focus=view.focus;reply=view.reply;
   if(this.lesson){
     this.lesson.style.opacity=String(still?+(b>=1):q(.95,1.09));
     this.lesson.style.fontSize=Math.max(13,this.svg.clientWidth*.044)+'px';
   }
 }else switch(m){
 case 87:{
   const p=draw('bull',486,589,1.15,n===0?'graze':n<4?'ruminate':'idle',n===0?4650*(1-q(.22,.81)):T);
   // Transform the actual horn tip into world space, including chewing and nods.
   const tip=new DOMPoint(-60,-110).matrixTransform(p['bull-head'].transform.baseVal.getItem(1).matrix);
   const hx=486+1.15*(tip.x+133),hy=589+1.15*(tip.y-155);
   const leave=n===3?q(.08,.76):+(n>3),land=n===0?q(.07,1.93):1;
   const x=mix(1050,hx,land)+leave*254+(n===5?480*q(.48,2):0);
   const y=mix(490,hy,land)-pulse(.12,1.87)*(n===0?157:0)+leave*(168+12*sway)-(n===5?202*q(.48,2):0);
   const air=land<1||leave>0;
   draw('gnat',x,y,(n===5&&b>.5?1:-1)*.34*(n===5?1-.65*q(.5,2):1),air?'fly':'groom',T,air?4*sway:0);
   if(n===2)front+=many(6,i=>G(at((T*.18+i*247)%1560-145,226+i*56),P('M0 0Q17 -18 37 -6Q21 9 0 0','#a58331')));
   focus=n===0?[x-99,y-52,873]:n<3?[hx,hy-12,397]:[712,357,771];
   reply=n===0?focus:n===1?[690,312,650]:n<3?[hx+54,hy+16,n?498:730]:n===5?wide:[755,365,585];
   break;
 }
 case 88:{
   const jump=n===4?q(.13,.84):n===5?1:0,away=n===5?q(.04,.51):0;
   const leap=n===5?pulse(.04,.84):0;
   const p=draw('owl',363+151*leap,385-67*leap,1.13,leap>.04?'fly':'idle');
   if(n===0&&b<.72||n===2&&b<.4){set(p['owl-eyes'],'opacity',0);set(p['owl-lids'],'opacity',1)}
   const hop=!still&&(n===1||n===3)?Math.abs(Math.sin(T/361))*29:0;
   const x=865-328*jump+457*away,y=573-191*jump+190*away-135*(n===4?pulse(.13,.84):n===5?pulse(.04,.51):0)-hop;
   draw('hopper',x,y,(away>.02?1:-1)*.65,hop?'walk':'idle',T,hop*.17);
   if(n<4)front+=notes(x-39,y-86,-1,T);
   focus=n===4?[x-84,y-87,841]:n===5?[656,383,1140]:[623,374,1055];
   reply=n===1||n===5?[x-64,457,638]:n===4?[457,324,540]:[391,308,681];
   break;
 }
 case 89:{
   const x=move(.02,.8,121,457),head=n===3?q(.07,.63):n===4?1-q(.02,.44):n===5?pulse(.04,1.18):0;
   const p=n===0?travel('donkey',121,457,585,1.46,.02,.8):draw('donkey',457,585,1.46);
   tx(p['donkey-head'],p['donkey-head'].getAttribute('transform')+' rotate('+(head*58)+' 35 -100)');
   tx(p['donkey-ear-near'],p['donkey-ear-near'].getAttribute('transform')+' rotate('+(n===0?-28*(1-q(.46,.78)):9*sway)+' 48 -130)');
   const drink=n<3?1:n===3?1-q(.52,.71):0;
   if(drink)front+=G(at(n===3?590-30*q(.39,.61):590,n===3?482+40*q(.38,.61):482,drink),P('M0 -21Q-27 14 0 16Q25 14 0 -21','#98e3e7','#f2fffd',3)+E(-5,1,3,6,'white'));
   for(const [id,X,k] of [['hopper',762,.52],['friend',964,.43]]){
     const up=id==='hopper'&&n===2?pulse(.05,1.99):0;
     const beat=still?0:Math.max(0,Math.sin(T/361+(id==='friend'?Math.PI:0)));
     draw(id,X-88*up,578-135*up-18*beat,-k,beat?'walk':'idle',T,beat*4);
     if(n<=1||n===5)front+=notes(X,502,1,T+(id==='friend'?840:0));
   }
   if(n===5)front+=tuft(535,591,2.1-1.4*q(.48,.69),'#588238');
   focus=n===0?[x+216,430,1087]:n===2||n===3?[606,453,502]:[628,433,858];
   reply=n===2?[732,446,574]:n===5?wide:[505,413,745];
   break;
 }
 case 90:{
   const door=n===5?q(.51,.79):0;
   if(n===1)travel('weasel',846,337,563,1,.04,.74);
   else if(n===5)travel('weasel',539,-177,569,1,.01,.66,'run');
   else if(n===4)travel('weasel',344,539,569,1,.04,.73);
   else if(n>=2)draw('weasel',344,569,1);
   if(n===0)travel('rabbit',355,977,586,1.16,.12,1.68,'hop');
   if(n>=2){
     const x=n===2?move(.03,.64,1114,722):n===3?722:n===4?move(.04,.68,722,797):move(.02,.62,797,1104);
     draw('rabbit',x,n===5?603:583,n===5&&b<.76||n===4?1.12:-1.12,n===2&&b<.64||n===5&&b<.62?'hop':'idle');
   }
   if(n===3||n===4){
     const lunge=n===4?pulse(.64,1.51):0;
     const p=n===3?travel('cat',1381,1105,565,1.1,0,.78):draw('cat',1105-64*lunge,565,-1.1);
     tx(p['cat-head'],p['cat-head'].getAttribute('transform')+' rotate('+(-21*lunge)+' 0 0)');
     const fx=30+125*lunge,fy=-6-39*lunge;
     set(p['cat-front-far'],'d','M21 -80Q37 -43 '+(fx-9)+' '+fy+'l18 1Q52 -57 40 -85Z');
     tx(p['cat-front-far-foot'],at(fx,fy));
   }
   front+=G('translate(206 0) scale('+(door*.9+.1)+' 1)',P('M0 573V385Q115 245 237 395V573Z','#b07744','#754024',9)+line('M45 377V558M115 336V558M188 375V558','#80502c',8)+E(199,486,13,13,'#efc45b'));
   focus=n===0?[move(0,1.5,490,831),431,984]:n===1?[437,453,753]:n===4?[824,457,882]:[640,394,1240];
   reply=n===4?[773,447,958]:n===5?[1046,466,790]:n===3?[901,423,735]:n===0?[956,439,614]:[540,463,810];
   break;
 }
 case 91:{
   const night=n===1;
   if(n===0){
     travel('dog',18,731,571,.91,0,1.98);travel('rooster',403,1123,573,.79,0,1.98);
   }else{
     const hop=night?q(.36,1.32):1;
     draw('rooster',765-97*hop,573-282*hop-(night?127*pulse(.36,1.32):0),-.75,hop>0&&hop<1?'flap':n===2?'crow':'idle');
     if(night)travel('dog',605,354,581,.79,.06,.74);
     else if(n<5)draw('dog',354,581,.72,'sit');
     if(n===5)travel('dog',329,1135,586,.83,.16,1.21,'run','bark');
     if(n>=3)travel('fox',n===3?1440:n===4?908:599,n===3?908:n===4?599:1559,583,.85,0,n===5?.94:.89,n===5?'run':'walk');
     if(n>=1&&n<5)front+=E(356,510,101,93,'#2f2427'+(night?'64':'8a'));
     if(n===2)front+=notes(601,177,-1,T);
   }
   if(night)front+=P('M0 0H1280V720H0Z','#19254661');
   focus=n===0?[move(0,1.98,376,897),419,913]:n===5?[move(0,1,543,922),448,886]:[599,349,1153];
   reply=n===2?[659,213,551]:n===5?wide:n===0?[754,432,950]:[660,349,1055];
   break;
 }
 case 92:{
   if(!n)travel('mother',401,69,574,1.16,.05,1.25);
   if(n===1)travel('mother',69,-195,571,1.16,0,.44);
   if(n===5)travel('mother',57,457,575,1.17,.04,.89);
   const dance=n===3,hop=dance&&!still?Math.max(0,Math.sin(T/251)):0;
   const kidX=n===2?move(.19,.56,708,512):n===3?512+sway*48:n===4?495:n===5?move(0,.95,503,700):708;
   draw('kid',kidX,(n===4?move(.03,.31,580,426):580)-hop*92,(n<2||n===5?-1:1)*1.12,n<2?'graze':dance?'jump':n===2&&b<.56?'idle':'idle',dance?T%1450:T,hop*9);
   if(n>=2&&n<=4){
     const x=n===2?move(.37,.87,1380,923):n===4?move(.62,1.99,923,1432):923;
     const p=draw('wolf',x,575,n===4&&b>.58?1.26:-1.26,n===2&&b<.87?'walk':n===4&&b>.6?'run':'idle');
     if(n===3||n===4&&b<.58){
       const lift=n===3?1-q(.09,.37):0;
       front+=G('translate(772 '+(499+75*lift)+') rotate(-26)',P('M-159 -9H6V9H-159Z','#eaba62','#925d32',3)+many(5,i=>E(-130+22*i,-1,5,4,'#5b342a'))+line('M-146 -8V8M-14 -8V8','#a44524',5));
       if(!lift)front+=notes(709,421,-1,T);
     }
   }
   if(n===4){
     travel('dog',-169,1144,548,.84,.03,1.72,'run','bark');
     travel('guard',-350,923,684,.85,.12,1.82,'run');
   }
   if(n===5)travel('dog',1227,982,565,.86,.1,.84,'walk','sit');
   back+=tuft(720,590,1.29,'#699149')+tuft(994,591,1.7,'#567539');
   front+=P('M0 0H1280V720H0Z',n===0?'#6741590d':'#43355e29');
   focus=n===3?[672,431,782]:n===4?wide:[615,428,1099];
   reply=n===1?[689,481,534]:n===4?[982,453,926]:n===0?[307,436,742]:[670,433,840];
   break;
 }
 case 93:{
   const open=n===0?1-q(.35,.86):n===5?q(1.02,1.52):0;
   const knock=n===2&&!still?Math.max(0,Math.sin(T/118))*pulse(.26,.77):0;
   const foot=n===4?q(.1,.47)*(1-q(1.19,1.6)):n===5?q(.54,.85)*(1-q(1,1.4)):0;
   if(n<2)travel('mother',n===0?474:319,n===0?319:-168,578,1.14,.09,.91);
   if(n===5)travel('mother',-137,479,578,1.14,.04,.62);
   if(n>0&&n<5){
     if(n===1)draw('wolf',127,524,1.05);
     if(n===2)travel('wolf',127,477,577,1.04,.02,.36);
     if(n===3)draw('wolf',477,577,1.04);
     if(n===4)draw('wolf',move(1.61,2,477,-173),577,b<1.61?1.04:-1.04,b<1.61?'idle':'run');
   }
   if(n===3)back+=P('M462 573L516 551L803 563L706 571Z','#522e2544');
   if(n===1)front+=E(102,506,105,82,'#557745')+tuft(188,554,2,'#739749');
   draw('kid',n===3?move(.15,.83,918,1012):n===5?move(.85,1.54,1012,897):n===4?1012:918,579,-1.04);
   front+=G('translate('+(624+knock*5)+' 0) scale('+(1-.92*open)+' 1)',P('M0 553V315Q95 237 190 315V553Z','#a96437','#603727',7)+many(4,i=>line('M'+(22+46*i)+' 311V550','#834326',4))+E(157,439,13,13,'#eac566')+
   G('translate(177 388) rotate('+(open*-67)+')',P('M-51 -7H39V8H-51Z','#514439','#362a25',3)+E(-32,0,5,5,'#d7a356')));
   if(foot)front+=G('translate(518 566) scale('+(1.38*foot)+' 1) translate(120 0)',P('M-120 -9Q-61 -23 -26 -17Q9 -24 23 0Q20 11 -15 9L-120 6Z',n===4?'#43434b':'#fff6df','#4c3930',3)+line('M0 6L-5 -3M12 4L6 -4','#987960',3));
   if(knock)front+=G(at(621,424),line('M-17 -9L-40 -33M-22 0H-55M-14 9L-36 28','#fff6ac',7),knock);
   focus=n===1?[292,419,747]:n>=4?[675,509,767]:[692,422,915];
   reply=n===1?[187,428,526]:n===2?[535,439,671]:n===3?[913,455,608]:[675,416,925];
   if(n===5)focus=[578,434,1020];
   break;
 }
 case 94:{
   if(n<4){
     const hit=n===0?q(.22,1.56):1;
     const jolt=n===1?19*pulse(.23,.62):0;
     draw('bull',361+151*hit+jolt,471,.61,hit<1?'walk':'threat');
     draw('middle',921-151*hit-jolt,471,-.61,hit<1?'walk':'threat');
     if(n===1)back+=dust(619,470,q(.29,.78));
   }else{
     const step=n===4?q(.3,1.68):1;
     const end=n===5?q(.28,.95):0;
     draw('middle',1019-533*step-714*end,477+119*step,-.87,(step>0&&step<1||end>0&&end<1)?'run':'idle');
   }
   for(const [id,x,k] of [['frog',392,1.06],['small',636,-.73]]){
     const jump=n===4?q(id==='small'?.86:.76,id==='small'?1.21:1.1):n===5?1:0;
     const xx=x+356*jump,yy=613+54*jump-118*Math.sin(Math.PI*jump)+(n===5?88-117*q(.26,.85):88*q(1.68,1.97));
     draw(id,xx,yy,jump>0&&jump<1?Math.abs(k):k,jump>0&&jump<1?'hop':'idle',330+480*jump);
     if(jump===1)front+=E(xx,664,88,22,'#79b2aa')+E(xx,650,91,3,'#daeee1');
   }
   if(n===4)front+=splash(420,608,q(1.48,1.93))+splash(787,660,q(1.09,1.48));
   if(n===5)front+=many(4,i=>E(448,601+i*14,71+i*26+8*sway,3,'#e7f2da'));
   focus=n===1?[641,382,685]:n===4?wide:n===5?[619,506,1082]:[559,441,1036];
   reply=n===4?wide:n===5?[877,585,804]:[518,511,683];
   break;
 }
 case 95:{
   const split=n===3?q(.1,1.68):+(n>=4);
   const returnHome=n===5?q(.53,1.26):0;
   const chase=n===5?131*q(.01,.59):0;
   const spread=split-returnHome;
   if(n<2||n>=3){
     const x=n===0?move(.1,1.51,46,249):n===1?move(0,.56,249,264):n===3?move(1.12,2,-177,152):n===4?move(0,1.8,152,368):move(0,.62,368,487)-688*q(.82,1.72);
     const retreat=n===1&&b>.76||n===5&&b>.81;
     draw('lion',x-(n===1?536*q(.76,1.63):0),550,retreat?-.69:.69,retreat&&b<1.72||n===5&&b<.62?'run':n===1&&b>.56?'roar':n===3&&b<1.12||n===0&&b>1.51||n===4&&b>1.8||n===5?'idle':'walk');
   }
   const x=659+chase;
   draw('bull',x-87-779*spread,449-(n===5?102*pulse(.22,1.32):0),.64*(spread>.01&&n===5?1:-1),n===0?'graze':n===3&&b>.1&&b<1.68||n===5&&b>.53&&b<1.26?'run':n===1?'threat':'idle');
   draw('middle',1014+410*spread,510,n===3?.69:-.69,n===0?'graze':n===3&&b>.1&&b<1.68||n===5&&b>.53&&b<1.26?'walk':n===2?'paw':'idle');
   draw('third',x+40,626,n===5&&b<.64?.72:-.72,n===5&&b<.64?'run':n===1||n===5?'threat':n===0?'ruminate':'idle');
   if(n===1)front+=dust(589,619,q(.24,.77));
   focus=n===4?[481,457,966]:wide;
   reply=n===0?[341,425,756]:n===2?[832,441,870]:n===4?[501,450,844]:n===5?[915,441,940]:wide;
   break;
 }
 case 96:{
   const x=n===0?move(.17,.96,162,772):n===2?move(.03,1.93,253,985):n===3?move(.02,.74,370,658):485;
   const walk=n===2&&b>.03&&b<1.93||n===3&&b<.74||n===0&&b>.17&&b<.96;
   const mode=walk?n===0?'run':'walk':n===5?'sit':'idle';
   const p=draw('dog',x,573,1.08,mode,walk?x*(n?33:6.26):T);
   if(n===3&&b>.77)tx(p['dog-head'],p['dog-head'].getAttribute('transform')+' rotate('+(-24*pulse(.77,1.92))+')');
   if(n===0||n===3||n===5)travel('rabbit',n===5?72:603,n===5?236:1493,583,.85,n===5?.02:.25,n===5?.86:1.22,'hop');
   if(n===5)travel('elderdog',1168,770,575,.92,.19,1.25,'walk','sit');
   else if(n===1||n===4)draw('elderdog',936,575,-.92,'sit');
   if(n){
     const attach=n===1?q(.17,.58):1,drag=walk?Math.abs(Math.sin(T/151)):0;
     const xx=x-171-9*drag,yy=577-16*drag;
     front+=G('',line('M'+(x+40)+' 474L'+xx+' '+yy,'#503726',6)+line('M'+(x+16)+' 441l45 38','#a1402b',13)+
      G('translate('+xx+' '+yy+') rotate('+(-17*drag)+')',P('M-61 -17H21L32 3H-59Z','#b5753f','#653e28',4)+line('M-45 -10H10','#ecbe71',4)+E(10,-8,5,5,'#573a2c')),attach);
     if(drag>.66)front+=G(at(xx-62,577),line('M-7 -3L-28 -22M-12 2H-41','#fff4b1',4),drag);
   }
   focus=n===1||n===2?[x-72,495,591]:[x+112,434,963];
   reply=n===4||n===1?[756,428,878]:n===5?[572,436,1046]:[x,431,769];
   break;
 }
 }
 const close=q(.03,.52),speak=q(.9,1.18),out=q(1.73,2);
 const camera=wide.map((v,i)=>mix(mix(v,focus[i],close), (reply||focus)[i],speak));
 const frame=still?wide:camera.map((v,i)=>mix(v,wide[i],out*(n===5?1:.45)));
 this.svg.setAttribute('viewBox',UmtoCamera.box(...frame).join(' '));
 tx(this.cloud,at(still?0:(frame[0]-640)*.19+T/182,0));
 if(m===91&&n===1||m===92){
   back+=many(19,i=>{
     const k=.5+.5*Math.sin(T/671+i*46);
     return G(at(47+i*137%1180+13*sway,201+(i*93)%288+21*Math.sin(i+T/920)),E(0,0,12,12,'#fff27935')+E(0,0,3,3,'#fff9a9'),k);
   });
 }
 if([94,104,111].includes(m))back+=many(12,i=>E(53+i*107+16*Math.sin(T/900+i),565+(i*39)%98,22+10*Math.sin(T/680+i),2,'#effae57c'));
 this.back.innerHTML=back;
 if(!still)front+=many(17,i=>E((i*173+T*.026)%1320,186+i*51%427+18*Math.sin(T/1200+i),1+i%3,1+i%3,'#fff7b277'));
 this.front.innerHTML=front+many(7,i=>G('translate('+(i*217)+' 722) rotate('+(still?0:5*Math.sin(T/912+i))+')',tuft(0,0,[94,104,111].includes(m)?.54:1.85+i%3*.48,'#4e7743')));
 }
}
// Cue times follow each recorded narrator/character cut, including after seeks.
const cues={
  87:['wings .15','step .34','gust .06','wings .11','step .19','wings .62'],
  88:['chirp .14','chirp .33','chirp .24','chirp .22','spring .16','wings .06 spring .16'],
  89:['step .16 step .35','chirp .2','spring .13','sip .52','step .32','chirp 1.05'],
  90:['spring .18','twig .47','spring .09','step .44','ribbon .82','spring .1 twig .77'],
  91:['step .21 step .36','wings .38','chirp .32','step .26','twig .56','bark .19 bark .39'],
  92:['step .33','gust .1','twig .44','flute .42 flute 1.12','bark .08 bark .35','step .21'],
  93:['twig .83','ribbon .22','twig .31 twig .38 twig .45','step .38','ribbon .19','twig 1.12'],
  94:['step .46','drum .43','plop .3','step .6','plop 1.09 plop 1.54','plop .52'],
  95:['step .43','step .23 step .93','step .33','gust .27','twig .28','step .26 step .38 step .59'],
  96:['bark .19','twig .54','twig .18 twig .35 twig .52 twig .69','twig .2 twig .43','step .26','spring .11']
};
function eventsFor(sc){
 if(valley)return valley.eventsFor(sc);
 const cut=sc.lines[1].start;
 return Array.from(cues[m][+sc.id.slice(1)-1].matchAll(/(\w+) ([.0-9]+)/g),([,sound,b])=>({
   sound,ms:Math.round(b<=1?b*cut:cut+(b-1)*(sc.duration-cut))
 }));
}
window.LittlePanthStage={requireAllVoices:true,Stage,eventsFor,prepare:valley?.prepare||(()=>LPCast.prepare((valley?valley.cast:casts[m-87]).split(' ')))};
})();

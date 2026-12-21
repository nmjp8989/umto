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
  if(kind==='pantry')s+=P('M0 325H1280V353H0Z','#825532')+P('M0 329H1280V589H0Z','#c59863')+P('M0 589H1280V606H0Z','#8f6039')+P('M22 422H1258M22 500H1258','none','#a5774d',2);
  if(kind==='coop'&&m===74)s+=P('M271 501v-53q1-54 54-54q53 0 54 54v53Z','#71533b')+P('M281 500v-50q0-43 44-43q44 0 44 43v50Z','#42392f')+P('M659 563h137l-11 26h-114Z','#d9ad79');
  if(kind==='coop'&&m===71)s+=P('M130 525q65-53 157-9l26 43H113Z','#d1a25b')+['210','240','260'].map((x,i)=>E(x,526-i*4,11,16,'#fbefc8')).join('');
  if(kind==='stable')s+=P('M100 464h260l-18 83H124Z','#845b40')+P('M100 465q30-49 90-14q33-43 119-11l51 24Z','#d9aa5b');
  if(kind==='burrow')s+=P('M0 0H385Q121 85 35 357L0 485Z','#654d42')+P('M1280 0H900Q1155 82 1265 355L1280 470Z','#654d42');
  return s;
 }
 if(water){
  s+=P('M0 386Q370 349 1280 360V720H0Z','url(#lpWater)')+
  Array.from({length:17},(_,i)=>{const x=(i*183)%1250,y=394+(i*29)%300;return P(`M${x} ${y}q45-9 100-1`,'none',i%2?'#c4e1cd':'#8fbfb1',2)}).join('');
  const banks={coast:'M0 475Q340 522 585 468Q885 414 1280 471V720H0Z',tidepool:'M0 483Q275 433 547 487Q705 522 865 452Q1115 450 1280 433V720H0Z',spring:'M0 457Q339 538 669 490Q1009 400 1280 435V720H0Z',river:'M0 524Q205 509 352 589Q640 714 1000 607Q1160 566 1280 541V720H0Z'};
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
 if(m===72&&[0,1,5].includes(n))s+=tree(210,629,1.48)+P('M200 545Q265 502 370 510L345 522Q264 526 205 572Z','#896649','#624734',3);
 if(m===73&&[0,1,5].includes(n))s+=tree(938,588,1.54)+P('M950 431Q915 442 843 416L791 426Q902 470 945 461Z','#896649','#624734',3);
 return s+P('M0 711Q202 678 340 720H0ZM1010 720Q1162 675 1280 693v27Z',water?'#9e9b66':'#697d4f');
}
const props={
 egg:E(0,-13,11,16,'#f8ecd4'),
 shell:P('M-27-4q-3-24 22-32q25 2 31 28Q5 6-27-4Z','#beb793','#746b54',3)+P('M-21-6Q-6-25-7-31M-5-3L2-29M7-4l8-19','none','#e1d5af',2),
 cup:P('M-17-31h35l-4 30h-26Zm35 4q24-5 21 11q-3 11-23 10','#a0694a','#714936',3)+E(0,-30,16,4,'#70b3b1'),
 rock:stone(0,0,1),
 cart:P('M-66-63H72L56-24H-57Z','#a77943','#604b35',4)+P('M66-54l14 4h32','none','#755139',7)+G('class="wheel"',E(-40,-20,25,25,'#634e39')+E(-40,-20,17,17,'#b58a59')+P('M-40-39v38m-19-19h38','none','#76553b',3))+G('class="wheel"',E(49,-20,25,25,'#634e39')+E(49,-20,17,17,'#b58a59')+P('M49-39v38m-19-19h38','none','#76553b',3)),
 rope:P('M-45-14Q-9-3 43-11','none','#965e39',5),
 harness:P('M-51-85q57 27 78-1l15 12Q2-44-53-71Z','#916341','#60452f',3),
 feather:P('M-34-3Q-18-56 27-47Q20-12-34-3Z','#73a692','#487d73',2)+P('M-40 3L22-44','none','#d6c683',2),
 grass:tuft(0,0,2.5,'#6e8657')+tuft(31,3,1.65,'#8c9d63'),
 honey:P('M-65-4Q-45-17-17-14Q6-34 32-19Q67-19 71-5Q66 9 33 7Q-24 19-65-4Z','#c98a2d','#af7628',3)+P('M-44-6q25 9 54-8q13-6 29-1','none','#f8ca6f',3),
 jar:P('M-24-53l5-17h38l5 17q20 9 17 38q-3 14-15 16h-46q-20-1-21-20q-1-24 17-34Z','#c98f51','#795032',3)+P('M-25-69h50v9h-50Z','#8c5b39','#684734',2)+P('M-38-38Q0-43 37-37v21Q0-10-38-15Z','#ebcb8d')+E(0,-27,13,6,'#b57935'),
 ripple:G('opacity=".8"',P('M-60 0q49 18 119 1M-49-6q46-14 95-1','none','#dff6e8',3)),
 droplets:P('M-20-5q-16-23-10-22q14 7 15 22ZM2-3q-2-33 5-34q9 10 0 35ZM23-4q19-24 18-16q-1 14-14 17Z','#a5dcd7'),
 sparkle:P('M0-30L4-10 20-6 5-3 0 15-4-3-20-6-4-10Z','#fff0a3'),
 mask:'',
 reed:tuft(0,0,1.55,'#84945c')+tuft(22,-2,1.1,'#a0aa6d'),
 leaf:P('M-57-2q54-46 115-16Q35 16-57-2Z','#8eaa65','#5e824e',3)+P('M-62 3Q-8-8 54-18','none','#d5dc91',2),
 berry:E(0,-11,10,11,'#a35972')+E(-12,-7,8,8,'#b4717a'),
 branch:P('M-116 0q73-26 177-20l59-17-20 14-14 6 29 2-24 5-52 0q-71 0-155 19Z','#8a6848','#5e4d3c',3),
 stump:P('M-52-39q52-18 104 0L58 1H-58Z','#956d48','#5e4d3c',3)+E(0,-39,50,13,'#c39a65')+P('M-34-40q34-10 67 0q-24 12-53 4','none','#a77a52',2),
 seeds:Array.from({length:12},(_,i)=>E(i*7-39,-((i*11)%17),4,2.7,'#c49b5f')).join(''),
 pot:P('M-31-52h62l-9 48q-21 13-44 0Z','#bb7b59','#885840',3)+E(0,-51,31,6,'#986049'),
 arch:P('M-74 0V-89q0-64 74-70q74 6 74 70V0H49V-82q0-53-49-59q-49 6-49 59V0Z','#a49275','#80735a',3)
};
const size={snake:.79,eagle:.82,peacock:.92,peahen:.92,mule:.61,horse:1.04,donkey:1,
 dog:.85,hen:.62,raven:.64,swan:.84,hare:.55,mouse:.45,cat:1.08,rooster:.77,bat:.64,goose:.85,fly:.37};
const source=k=>k==='peahen'?'peacock':k;
let data,bridge;
const foxURL=new URL('fox-character.js?v=1',document.currentScript.src);
let foxReady;
async function loadFox(){
 if(!window.LittlePanthFox){
   await (foxReady ||= new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     tag.src=foxURL.href;tag.onload=resolve;tag.onerror=reject;document.head.append(tag);
   }));
 }
 await window.LittlePanthFox.prepare();
}
function mountFox(svg,art){
 // Reuse the shared coat clip and paints on repeated seeks.
 const defs=svg.querySelector('defs');
 const count=defs.children.length;
 const root=window.LittlePanthFox.mount(svg,art);
 for(const node of [...defs.children].slice(count))if(node.id&&defs.querySelector('#'+node.id)!==node)node.remove();
 return Object.fromEntries([root,...root.querySelectorAll('[id]'),...defs.querySelectorAll('[id]')].map(node=>[node.id,node]));
}
const pulse=(u,a,b)=>Math.sin(Math.PI*prog(u,[a,b]))**2;
function articulation(line,wi,t){
 const time=line.reading?.timings?.[wi];
 if(!time)return .55;
 const x=t-line.start-time[0],d=Math.max(1,time[1]-time[0]);
 return x<=0||x>=d?0:Math.sin(Math.PI*x/d)**.5*(.65+.35*Math.cos(2*Math.PI*x/d*Math.max(1,Math.round(d/185))));
}
// Local coordinates keep the waterline, wake and food in the same space as the rig.
function riverBird({k,n,art,parts,beat,opening,t,still,u}){
 const swan=k==='swan', grain=n===5;
 const afloat=swan||n===2||n===3||n===4&&u<.26;
 const head=parts[k+'-head'], water=swan?-23:-51;
 if(afloat){
   if(!art.querySelector('.wake')){
     const w=swan?96:119;
     art.insertAdjacentHTML('beforeend',
       '<clipPath id="surface-'+k+'"><rect x="-320" y="-400" width="640" height="'+(400+water)+'"/></clipPath>'+
       G('class="wake"',E(-14,0,w,5,'#538d8970')+
        P(`M${-w-75} -12 Q${-w} -2 -55 -2 M${-w-52} 12 Q-72 3 -44 4 M-69 0 Q-5 6 68 -1`,'none','#e4faf0',3)+
        G('class="ring"',P('M-115 2C-107 18 87 17 89 0M-102 -6L-72 -8M59 -7Q83 -5 89 0','none','#d9f5e8',2))));
   }
   set(parts[k],'clip-path','url(#surface-'+k+')');
   const cycle=still?.35:(t/1700+(swan?.45:0))%1;
   tx(art.querySelector('.wake'),'translate(0 '+water+')');
   const ring=art.querySelector('.ring');
   tx(ring,'scale('+(1+cycle*.55)+' '+(1+cycle)+')');set(ring,'opacity',1-cycle);
 }else set(parts[k],'clip-path','none');
 const wake=art.querySelector('.wake');if(wake)set(wake,'display',afloat?'inline':'none');
 if(swan)tx(parts['swan-lower-bill'],'rotate('+opening*15+' 53 -143)');
 if(n!==3&&!grain)return;
 // Approach, close on the food, lift, then swallow or let go on the spoken cue.
 const [down,grip,lift,release,end]=grain?[5,6,7,8,9]:swan?[0,3,4,5,7]:[7,9,10,11,12];
 const reach=beat(down,grip), rise=beat(lift,release), finish=beat(release,end);
 const dip=reach*(1-rise), taste=!swan&&!grain;
 const jaw=Math.max(opening,.83*reach*(1-beat(grip,lift)),(taste?1:.53)*Math.sin(Math.PI*finish));
 const angle=(swan?77:grain?53:31)*dip-(taste?0:12)*Math.sin(Math.PI*finish);
 if(swan){
   tx(parts['swan-body-motion'],'translate(0 12)');
   tx(head,'rotate('+angle+' 27 -70)');
   tx(parts['swan-lower-bill'],'rotate('+jaw*17+' 53 -143)');
 }else if(!grain||reach>0){
   tx(head,`translate(${31+9*dip} ${-115+(grain?34:19)*dip}) rotate(${angle} -12 12)`);
   UmtoRaven.mouth(parts,jaw);
 }
 if(!art.querySelector('.food')){
   const leaf=P('M0 0Q11 -23 36 -12Q31 8 0 0Z','#81be40','#356632',2)+P('M0 0L29 -11','none','#e1e87b',2);
   const strand=P('M0 0Q13 -15 22 -5T48 -9','none','#467626',8)+P('M0 0Q13 -15 22 -5T48 -9','none','#b1d63f',4);
   art.insertAdjacentHTML('beforeend',G('class="food"',grain?P('M-6 0Q0 -13 15 -4Q12 9 -6 0Z','#f9c84b','#985425',2):swan?leaf+G('transform="rotate(38) scale(.8)"',leaf):strand));
 }
 const food=art.querySelector('.food');
 set(food,'display',grain&&u<.14?'none':'inline');
 const tip=new DOMPoint(swan?79:76,swan?-140:4).matrixTransform(head.transform.baseVal.consolidate().matrix);
 const floor=grain?-8:water;
 const held=reach===1;
 let x=held?tip.x:swan?107:grain?86:104,y=held?tip.y+(swan?12:0):floor;
 if(taste){x+=finish*30;y=mix(y,floor,finish*finish);}
 else x-=finish*25;
 tx(food,`translate(${x} ${y}) rotate(${held?angle+32*(1-finish):0}) scale(${taste?1:1-finish})`);
}

// The full hood follows the skull while the hide rides on the moving shoulders.
const hide=P('M-88 -69 Q-87 -110 -49 -104 Q-10 -95 8 -105 L34 -137 L64 -119 Q73 -76 49 -39 L42 -47 L32 -34 L24 -44 Q5 -36 -12 -44 L-22 -38 L-30 -46 L-44 -41 L-51 -48 L-67 -43 L-70 -53 L-85 -47Z','#d69242','#844321',2.7)+
 P('M-84 -78 Q-74 -107 -45 -100 Q-2 -91 15 -106 Q-1 -75 -50 -82 Q-71 -84 -84 -78','#f5ba5d')+
 P('M-77 -61 Q-44 -49 -21 -55 M-56 -75 Q-35 -65 -13 -70','none','#b97032',3);
const hood=P('M83 -134 Q77 -153 61 -154 L64 -164 Q45 -164 34 -154 L25 -161 Q12 -151 11 -138 L-1 -141 Q-4 -129 1 -121 L-14 -119 Q-15 -106 -7 -100 L-19 -94 Q-12 -77 1 -76 L-8 -66 Q4 -54 15 -56 L12 -46 Q32 -46 39 -59 L46 -49 Q63 -62 59 -72 L69 -67 L72 -83 Q52 -94 49 -117 Q53 -142 83 -134Z','#9e4928','#69341e',2.6)+
 P('M42 -146 Q6 -136 15 -108 L4 -111 Q1 -92 19 -82 L8 -81 Q15 -69 27 -69 L24 -61 Q42 -64 46 -81 L56 -77 Q30 -117 58 -139Z','#cb682d')+
 P('M35 -130 Q19 -114 31 -96 L23 -98 Q27 -86 39 -80 M-2 -114 Q-7 -108 3 -99','none','#ef9741',3)+
 E(75,-147,11,12,'#774021')+E(75,-147,8,9,'#f0ae51')+
 P('M39 -123 Q37 -154 63 -154 Q84 -153 89 -135 L94 -118 Q110 -112 101 -96 Q102 -81 87 -80 L76 -81 L78 -74 L59 -83 L60 -77 Q35 -90 39 -123Z','#efa846','#804022',2.5)+
 E(42,-144,14,14,'#7c3d25')+E(42,-144,11.5,11.5,'#ffbe5e')+E(43,-143,7,7,'#bb6334')+
 P('M46 -116 Q50 -90 74 -90 L65 -95 Q49 -99 46 -116','#f8c165')+
 P('M56 -120 Q63 -133 77 -123 Q79 -110 65 -112 Q59 -113 56 -120Z','#683925')+
 G('class="lion-gaze"',P('M59 -120 Q65 -129 76 -122 Q75 -112 65 -114Z','#fff2ce')+
 E(70,-119,5,5.7,'#a35b20')+E(71,-119,3.5,5,'#38231b')+E(72,-121,1.6,1.6,'white'))+
 P('M51 -132 Q64 -140 77 -129 M79 -134L84 -132','none','#653723',3)+
 P('M71 -101 Q83 -116 99 -108 L102 -100 Q102 -82 87 -82 Q75 -82 71 -101Z','#ffe1a1')+
 E(83,-101,14,10,'#ffedbc')+E(97,-101,6,8,'#fff0c7')+
 P('M87 -114 Q95 -118 104 -114 Q106 -109 96 -104 Q89 -105 87 -114Z','#482a23')+
 P('M91 -113L97 -114','none','#976048',1.7)+
 P('M96 -105L95 -98 Q88 -89 77 -94 M95 -98Q98 -94 102 -96','none','#733d24',2)+
 E(80,-103,1.3,1.3,'#9a653d')+E(85,-100,1.3,1.3,'#9a653d')+E(79,-98,1,1,'#9a653d')+
 P('M48 -105 L58 -102 L53 -100 M50 -98 L62 -96 L57 -93','none','#a75427',2);
function dressDonkey(g,a,n,beat){
 const {parts}=a;
 const wear=n===1?beat(1,8):n===2||n===3?1:n===4?1-beat(12,17):0;
 const hang=n<2?1-wear:n===5?beat(0,5):0;
 const fold=1-wear-hang;
 const nod=n===1?15*Math.sin(Math.PI*wear):n===4?21*beat(9,13)*(1-beat(17,20)):0;
 const head=parts['donkey-head'];
 // Keep the ear reveal independent of the muzzle, including during a bray.
 for(const child of head.children){
   if(child!==parts['donkey-ear-near']&&child!==parts['donkey-ear-far'])
     set(child,'display',wear>.93?'none':'inline');
 }
 tx(head,head.getAttribute('transform')+' rotate('+nod+' 51 -105)');
 for(const side of ['near','far']){
   const peek=n===4&&side==='near'?beat(6,10):0;
   set(parts['donkey-ear-'+side],'opacity',Math.max(peek,1-ease(clamp((wear-.62)/.28))));
 }
 if(!g.firstChild)g.innerHTML=G('class="hide"',hide)+G('class="hood"',hood);
 const x=wear*a.x+hang*777+fold*703;
 const y=wear*a.y+hang*538+fold*618-52*Math.sin(Math.PI*hang);
 const size=wear*a.K+hang*.98+fold*.76;
 tx(g,`translate(${x} ${y}) scale(${size} ${size*(1-.52*fold)}) rotate(${hang*9+fold*15} 0 -97)`);
 const follow=(node,part)=>tx(node,wear===1?part.getAttribute('transform'):'');
 follow(g.firstChild,parts['donkey-trunk']);
 follow(g.lastChild,head);
 const blink=wear===1&&parts['donkey-lid'].getAttribute('opacity')==='1';
 set(g.querySelector('.lion-gaze'),'opacity',wear>.93&&!blink?1:0);
}

// The stream meets the wood first. The far edge grows away from that contact.
function spillHoney(g,n,beat){
 if(!g.firstChild){
   g.innerHTML=P('M383 514Q387 549 403 557Q433 573 564 553','none','#b9610d',12)+
    P('M383 514Q387 549 403 557Q433 573 564 553','none','#ffbb27',8)+
    G('class="pool"',P('M0 0Q26 -16 78 -16C124 -33 219 -26 242 -12Q290 3 248 14Q210 31 147 20Q100 28 41 14Q6 16 0 0Z','#dc8511','#a7540b',3)+
    P('M9 0Q48 -11 94 -9C138 -25 245 -21 257 -2Q204 17 131 9Q62 17 9 0Z','#f8a915')+
    P('M49 -3Q97 0 126 -10M149 -11Q171 -14 192 -10M194 9Q211 11 229 6','none','#ffe291',4)+
    E(99,7,7,3,'#ffdc74')+E(212,-6,4,3,'#fff6bb'));
 }
 const stream=n?1:beat(2,7),spread=n?1:beat(6,13);
 for(const p of [g.children[0],g.children[1]]){
   set(p,'pathLength',1);set(p,'stroke-dasharray',1);set(p,'stroke-dashoffset',1-stream);
 }
 tx(g.lastChild,`translate(548 553) scale(${spread} ${Math.sqrt(spread)})`);
}
function stickyFeet(art,parts,lift,stuck,clock){
 if(!art.querySelector('.threads')){
   art.insertAdjacentHTML('beforeend',G('class="threads"',[-67,-6,67].map(x=>
     G('transform="translate('+x+' 0)"',P('M-12 2Q-2 -3 -3 -23Q0 -30 3 -22Q2 -4 12 2Z','#efa31e','#c26a0b',2)+P('M0 -4V-20','none','#ffed96',2))).join('')));
 }
 tx(art.querySelector('.threads'),'translate(0 '+lift+') scale(1 '+(lift/23)+')');
 for(const side of ['near','far']){
   const angle=stuck? -14 : (side==='far'?28:16)*Math.sin(clock/55)*Math.min(1,lift/22);
   tx(parts['housefly-wing-'+side],'rotate('+angle+' -9 -61)');
 }
}
const bridgeLeaf=P('M-165 5Q-110 -13 -16 -4Q95 -13 174 0Q91 31 -20 20Q-119 24 -165 5Z','#cf8031','#85491e',3)+
 P('M-175 6Q-27 2 165 1M-74 3L-42 15M-10 3L32 14M61 3L88 11','none','#ffe196',3);

class Stage{
 constructor(svg){
  this.svg=svg; this.bg=svg.querySelector('#new-bg');this.shade=svg.querySelector('#new-shade');this.layer=svg.querySelector('#new-actor');
  this.rm=matchMedia('(prefers-reduced-motion: reduce)');
 }
 select(scene){
  this.scene=scene;this.b=data[Number(scene.id.slice(1))-1];if(!this.b)throw Error('Missing authored beat '+scene.id);
  this.bg.innerHTML=background(this.b.bg,Number(document.body.dataset.mission),Number(scene.id.slice(1))-1);this.layer.replaceChildren();this.shade.replaceChildren();
  const actor=this.b.actors.map((a,i)=>({a,i})), ps=(this.b.props||[]).map((p,i)=>({p,i}));
  // Bring the speaker into the rescue wide and the warning shot.
  if(Number(document.body.dataset.mission)===68){
    if(scene.id==='b2')actor.push({i:2,a:['farmer','farmer',1145,610,954,610,1,-1,'walk',[.34,.74]]});
    if(scene.id==='b4')actor.push({i:2,a:['eagle','eagle',279,535,279,535,.96,1,'idle',[0,1]]});
    if(scene.id==='b4'||scene.id==='b5'){
      // The cup hangs by the spring until the farmer reaches it.
      this.bg.insertAdjacentHTML('beforeend',
        P('M480 602V429Q480 418 491 418H550','none','#69482f',15)+
        P('M477 582V430Q477 415 493 415H550','none','#ae8150',4)+
        E(570,604,95,17,'#6faeaa')+E(568,601,73,9,'#9bc9b7'));
      if(scene.id==='b4')this.bg.insertAdjacentHTML('beforeend',stone(279,583,1.55));
    }
  }
  if(Number(document.body.dataset.mission)===69&&scene.id==='b5')
    actor.push({i:2,a:['eagle','eagle',185,251,1102,236,.48,1,'fly',[.02,.55]]});
  if(+document.body.dataset.mission===75){
    const n=+scene.id.slice(1)-1;
    if(n<2)this.bg.insertAdjacentHTML('beforeend',P('M0 0H127Q190 168 320 222Q376 246 454 265L538 328Q401 299 254 250Q118 198 0 74Z','#856342','#63482f',4)+E(186,131,119,70,'#567951')+E(277,143,81,57,'#729257')+E(400,225,53,31,'#517751'));
    if(n===1)this.bg.insertAdjacentHTML('beforeend',G('class="gust"',Array.from({length:16},(_,j)=>E(j*23,-(j*41%94),14+j%7,6+j%6,'#ffe4a7')).join('')+P('M10 -55q107 -29 209 -8M103 -25q75 -8 147 -2','none','#fff0cd',4)));
    if(n===5)this.bg.insertAdjacentHTML('beforeend',G('class="dusk"',P('M0 0H1280V720H0Z','#24325b')+E(1004,131,49,49,'#fff4d2')+Array.from({length:36},(_,j)=>E(j*197%1270,j*89%234,2,2,'#fffce5')).join('')+P('M274 596V483Q347 326 415 483V596Z','#101831')));
  }
  this.actors=actor.map(({a,i})=>{
   const [kind,id]=a,k=kind;
   const g=document.createElementNS(ns,'g'), art=document.createElementNS(ns,'g'), sh=document.createElementNS(ns,'ellipse');
   g.dataset.actor=id;g.append(art);this.layer.append(g);this.shade.append(sh);
   set(sh,'fill','#383a29');set(sh,'ry',9);let native=null,fox=null,model=null;
   if(k==='farmer'){
    const held=document.createElementNS(ns,'g');g.append(held);native=new window.UmtoNativeCharacterPlayer.Character(bridge,this.svg,art,held,{preset:'elder-baldev',serial:100*Number(document.body.dataset.mission)+i,view:'right',height:202});
    } else if(k==='fox')fox=mountFox(this.svg,art);
   else {
     model=LPCast.mount(art,source(kind),id);
     if(kind==='peahen') art.style.filter='grayscale(.85) sepia(.6)';
   }
   return {a,k,g,art,sh,native,fox,model,i};
  });
  this.props=ps.map(({p,i})=>{
    if(!(p[0] in props))throw Error('Missing prop art '+p[0]);const g=document.createElementNS(ns,'g');g.dataset.prop=p[0];if(p[0]==='shell'){
      const shell=LPCast.mount(g,'oyster','shell-'+i);
      shell.paint('close',1400);tx(shell.root,'scale(.26)');
    }else g.innerHTML=props[p[0]];this.layer.append(g);return {p,g,i};
  });
 }
 draw(t,line,wi){
  const n=Number(this.scene.id.slice(1))-1,m=Number(document.body.dataset.mission),u=clamp(t/this.scene.duration), still=this.rm.matches, map={},ordered=[];
  const timing=this.scene.lines[0].reading.timings;
  const word=j=>this.scene.lines[0].start+(timing[j]?.[0]??this.scene.lines[0].duration);
  const beat=(a,b)=>ease(clamp((t-word(a))/Math.max(1,word(b)-word(a))));
  if(m===75&&n===1){
    const gust=this.bg.querySelector('.gust');
    tx(gust,'translate('+(360+436*beat(1,8))+' 576)');
    set(gust,'opacity',still?0:.72*beat(1,4)*(1-beat(6,9)));
  }
  if(m===75&&n===5)set(this.bg.querySelector('.dusk'),'opacity',.8*beat(1,10));
  const biteStart=n===1?12:9;
  const swallow=beat(biteStart+2,biteStart+5);
  for(const {a,k,g,art,sh,native,fox,model,i} of this.actors){
   const [,id,x0,y0,x1,y1,K,face,act,win,visible]=a;
   const turn=m===73&&n===3&&id==='fox'&&!still?pulse(u,.49,.61):0;
   let F=m===73&&n===3&&id==="fox"&&u>.55?-face:face;const r=prog(u,win), q=ease(r), moving=r>0&&r<1, shift=Math.hypot(x1-x0,y1-y0);let walk=['walk','strain','reach','drink','bend','flap','hide'].includes(act)&&moving&&shift>1&&y0>455&&y1>455&&!still;
   let flight=(act==='fly'||act==='flap')&&!still, leap=act==='leap'&&moving&&!still;
   let x=mix(x0,x1,q);
   if(m===74&&k==='rooster'&&n===2)x+=24*q;
   if(m===74&&k==='cat'&&n===3)x-=46;
   if(m===74&&k==='mouse'&&n===0&&id==='young-mouse')F=-1;

   let base=mix(y0,y1,q);
   // The same bird carries the snake until the farmer reaches it.
   let coil=0;
   if(m===68){
     if(k==='farmer'){
       if(n===2)x=mix(945,675,beat(0,5));
       if(n===3){x=mix(653,973,beat(0,6));F=1;}
       if(n===4)x=mix(915,625,beat(0,7));
     }
     if(k==='eagle'){
       if(n===0){x=554;base=575;}
       if(n===1){x=mix(554,583,beat(0,19));base=567-245*beat(0,5)+220*beat(12,20);}
       if(n===2){x=mix(583,348,beat(10,17));base=542-92*Math.sin(Math.PI*beat(10,17))+25*beat(10,17);F=1;}
       if(n===4){x=251+242*beat(14,18)-106*beat(18,22);base=282+195*beat(14,18)-145*beat(18,22);}
       if(n===5){x=387+103*beat(6,14);base=332+238*beat(6,14);F=1;}
     }
     if(k==='snake'&&n<=2){
       const bird=map.eagle;
       coil=n===0?beat(8,16):n===1?1:1-beat(6,11);
       F=1;
       x=mix(n===0?252:427,bird.x+18,coil);
       base=mix(594,bird.y-57,coil);
     }
     if(k==='snake'&&n===3){x=334+173*beat(7,13)-160*beat(17,20);base=590;}
   }
   if(m===69&&k==='peacock'&&n===0)base=593-226*beat(3,12);
   if(m===69&&k==='peacock'&&n===3)x=mix(579,653,beat(0,6));
   if(m===71&&k==='dog'){
     if(n===1)x=mix(558,642,beat(0,10));
     if(n===3)x=512;
     if(n===5){x=610+49*beat(0,10)-244*beat(15,20);F=u>.49?-1:1;}
   }
   if(m===73&&n===3&&k==='donkey')leap=false;
   if(m===72&&k==='swan')base+=21;
   if(m===72&&n===4&&k==='raven'&&u<.26)base+=22*pulse(u,.09,.26);
   if(m===74&&k==='mouse'&&n===3)x=mix(488,277,beat(0,9));
   if(m===73&&k==='fox'&&n===4)x+=32*q;
   let y=base-(leap?70*Math.sin(r*Math.PI):0)+(act==='swim'&&!still?2*Math.sin(t/300):0);
   const phase=t/430+i*1.7, flying=flight&&(moving||base<475), air=still?0:Math.sin(Math.PI*r);
   const effort=still?0:pulse(u,.35,.65);
   if(!still){
     if(act==='fly'&&k!=='snake')y-=air*(k==='fly'?19:k==='bat'?32:m===68?0:27);
     if(flying&&k!=='snake')y+=Math.sin(phase*1.7)*(k==='fly'?4:2);
     if(m===69&&n===4&&k==='peacock')y-=19*pulse(u,.36,.53);

     if(m===75&&k==='bat'&&n===2)y-=115*air;
     if(m===75&&k==='bat'&&n===5)y-=64*air;
     if(m===76&&n===5)y-=air*(42+28*i);
     if(m===76&&n===0){x+=air*39*Math.sin(3*Math.PI*r);y-=air*32*Math.cos(3*Math.PI*r);}
     if(m===76&&n===2&&i===1)y+=4*pulse(u,.17,.24);
     if(k==='fly'&&act==='walk')y-=11*pulse(u,win[0],win[1]);

   }
   const tug=m===76&&act==='strain'?(i===1?pulse(u,.04,.34)+.74*pulse(u,.52,.8):pulse(u,.16,.42)):0;
   if(m===76&&act==='strain')y=base-(still?0:18*tug);
   if(m===76&&n===4&&i>0)y=mix(548,543,ease(prog(u,[.18,.24])));
   const visibleNow=!visible||(u>=visible[0]&&u<=visible[1]);set(g,'display',visibleNow?'inline':'none');
   if(m===76&&n===0)set(g,'opacity',ease(prog(r,[0,.12])));
   if(m===76&&n===5)set(g,'opacity',1-ease(prog(r,[.86,1])));
   if(m===75&&k==='bat'&&n===5)set(g,'opacity',1-ease(prog(r,[.94,1])));
   const bend=['bend','drink','reach','strain'].includes(act)?Math.sin(Math.PI*r):0;
   const pose=line&&t>=line.start&&t<line.end&&(line.actor||line.speaker)===id;
   const opening=pose?(still?.4:articulation(line,wi,t)):0;
   const pitch=native?-9*bend:still?0:leap?-10*Math.sin(2*Math.PI*r):0;
   let dist=x-x0;
   if(m===68&&native&&[2,3,4].includes(n)){
     const from=[945,653,915][n-2],to=[675,973,625][n-2];
     dist=x-from;walk=!still&&x!==from&&x!==to;
   }
   if(m===74&&k==='mouse'&&n===3)walk=!still&&x>277&&x<488;
   if(k==='dog'&&n===5)walk=!still&&(beat(0,10)>0&&beat(0,10)<1||beat(15,20)>0&&beat(15,20)<1);
   if(k==='dog'&&n===3)walk=false;
   tx(g,native?'':`translate(${x} ${y}) scale(${F*K} ${K}) rotate(${pitch})`);
   if(!visibleNow) set(sh,'opacity',0);else{
    set(sh,'cx',x);set(sh,'cy',base+3);set(sh,'rx',(k==='fly'?25:k==='mouse'?36:k==='bat'?27:72)*K);set(sh,'ry',(k==='fly'?3:9)*K);
    set(sh,'opacity',coil>.1||k==='bat'||k==='fly'&&base<540||base<457||act==='swim'?0:flight&&moving?.12:.20);
   }
   if(fox){
     const size=.68*K, jump=leap?air:0;
     const stalk=act==='hide'?q:0, prepare=act==='leap'?pulse(u,.30,.41):0;
     const worry=m===73?ease(prog(u,[.37,.54])):act==='leap'?ease(prog(u,[.65,.76])):0;
     const tilt=still?0:Math.sin(phase)*1.6;
     tx(art,'scale('+(.68*(1-.38*turn))+' .68)');
     const gait=walk?Math.sin(Math.abs(dist)*Math.PI/(44*size))*19*Math.min(1,air*4):0;
     window.LittlePanthFox.draw(fox,{
       walk:gait,reach:jump,bend:stalk*11+prepare*14+turn*5+tilt*.42,
       head:(m===75?-16:-4)+tilt+prepare*9-12*jump,worry
     },still?0:t,still,opening>0,opening);
   }else if(native){
    tx(g,F<0?`translate(${2*x} 0) scale(-1 1)`:'');
    const reach=m===68&&n===2?beat(1,5)*(1-beat(9,12)):m===68&&n===4?beat(5,9)*(1-beat(17,21)):act==='reach'?bend:0;
    const word=pose&&Number.isInteger(wi)?window.UmtoNativeCharacterPlayer.voiceFrame(line,wi,t):null;
    native.paint({x,y,walk:walk?Math.abs(dist)*.018:null,lean:pitch*.4,expression:m===68?(n===5?'relieved':'concerned'):'calm',quietHands:reach>.15,grips:reach?[null,{target:{x:x+54,y:y-110},weight:reach,hand:'fist'}]:[]},t,word,still);
   }else{
    const {parts,root}=model;
    let mode=walk?'walk':pose&&opening>.08?'talk':'idle',clock=still?0:t;
    let flap=flight&&(moving||base<468);
    if(m===68&&k==='eagle')flap=[false,base<564,base<539,false,true,base<566][n];
    const bite=m===71&&k==='dog'&&(n===1||n===3);
    const dip=bite?beat(biteStart-2,biteStart+1)*(1-swallow):0;
    if(m===75&&n===1&&['eagle','goose'].includes(k))flap=!still&&u>.025&&u<.21;
    switch(k){
      case 'eagle':mode=flap?'fly':pose?'talk':'idle';if(m===69)mode='glide';break;
      case 'snake':mode=moving?'slither':'idle';break;
      case 'peacock':
      case 'peahen':
        if(k==='peacock'&&[2,3,4,5].includes(n)){
          mode='display';
          clock=n===2?1300*beat(0,11):n===3?1300+u*3000:n===4?3800+800*u:4700+1300*beat(0,5);
          if(n===5&&walk)mode='walk';
          if(n===3&&beat(0,6)<1){mode='walk';clock=still?0:t;}
          else if(n===3)clock=1300*beat(6,10)+u*1600*beat(10,14);
        }
        break;
      case 'mule':if(act==='drink'&&u>.46)mode='graze';break;
      case 'dog':
        if(n===4&&u>.58)mode='sit';
        if(n===1&&x===642)mode='idle';
        break;
      case 'raven':mode=flap||act==='leap'&&moving?'fly':n===2&&u>.06&&u<.21&&!still?'fly':mode;break;
      case 'swan':mode='swim';break;
      case 'goose':mode=flap?'fly':pose?'talk':'idle';break;
      case 'hare':if(walk)mode='run';break;
      case 'rooster':if(flap||n===2&&u>.38&&u<.64)mode='flap';else if(n===2&&u<.23)mode='peck';break;
      case 'bat':mode=!still&&act==='fly'&&(moving||n===4&&r===1)?'fly':pose?'talk':'idle';break;
      case 'fly':
        if(n===2&&i===1&&r===1)mode='feed';
        else if(n===4&&moving)mode='walk';
        else if(base<540||act==='fly'&&moving)mode=still?'idle':'fly';
        break;
    }
    model.paint(mode,clock);
    let scale=size[k],dy=0;
    if(k==='hen')dy=-47;
    if(k==='peacock'||k==='peahen'){
      const short=k==='peahen'||n<2;
      parts['peacock-train'].style.display=short?'none':'';
      if(flap||act==='strain'&&moving)tx(parts['peacock-wing'],'rotate('+(still?0:35*Math.sin(t/105))+' 0 -85)');
      if(pose)tx(parts['peacock-lower-beak'],'rotate('+(opening*11)+' 79 -155)');
    }
    if(k==='mule')UmtoMule.mouth(parts,opening);
    if(k==='raven')UmtoRaven.mouth(parts,opening);
    if(m===72){riverBird({k,n,art,parts,beat,opening,t,still,u});if(k==='swan'||n===2||n===3||n===4&&u<.26)set(sh,'opacity',0);}
    if(k==='hare')UmtoHare.mouth(parts,opening);
    if(k==='fly'&&mode!=='feed')UmtoHousefly.mouth(parts,opening);
    if(m===76&&mode==='feed'){
      tx(parts['housefly-head'],'translate(40 -39) rotate(22 -11 3)');
      UmtoHousefly.mouth(parts,.82+.18*Math.sin(clock/165));
    }
    if(m===75&&k==='bat'){
      set(parts['bat-mouth'],'opacity',opening);
      if(mode!=='fly'&&base>=550){
        set(sh,'cy',base+1);set(sh,'opacity',.24);set(sh,'ry',4);
      }
    }
    if(k==='goose')tx(root.querySelector('[data-jaw="jaw"]'),'rotate('+(opening*16)+' 12 0)');
    if(k==='dog'&&!bite)UmtoDogMouth.apply(parts,opening,mode);
    if(k==='eagle'&&m===68){
      tx(parts['eagle-lower-beak'],'rotate('+(opening*14)+' 51 -82)');
    }
    if(k==='snake'&&m===68){
      if(n===3)tx(g,'translate('+x+' '+y+') scale('+K+') rotate('+(-34*beat(8,14)*(1-beat(17,20)))+' -72 -11)');
      if(n<3){
        scale=mix(.75,.52/K,coil);
        let loop=art.querySelector('.coil');
        if(!loop){
          art.insertAdjacentHTML('beforeend',G('class="coil"',P('M-18-17Q-36-66 3-58Q62-48 36-2Q22 18-9 0','none','#467248',15)+P('M-18-17Q-36-66 3-58Q62-48 36-2Q22 18-9 0','none','#91ac5e',8)));
          loop=art.querySelector('.coil');
        }
        set(loop,'opacity',coil);
      }
    }
    if(k==='dog'&&bite){
      UmtoDogMouth.apply(parts,Math.max(opening,dip*.6),'talk');
      tx(parts['dog-head'],'translate(42 -108) rotate('+(dip*62)+')');
    }
    if(k==='donkey'&&pose){
      set(parts['donkey-mouth-open'],'opacity',opening);
      set(parts['donkey-mouth-closed'],'opacity',1-opening);
    }
    if(k==='mouse')set(parts['mouse-mouth'],'opacity',opening);
    if(k==='fly'&&act==='strain')stickyFeet(art,parts,(base-y)/(scale*K),i===2&&u>.32,clock);
    if(m===75&&k==='bat'&&n===5)scale*=1-.63*q;
    tx(art,'translate(0 '+dy+') scale('+scale+')');
   }
   map[id]={x,y,K,F,base,visibleNow,parts:model?.parts};ordered.push([g,m===75&&k==='bat'&&[3,4].includes(n)?600:m===68&&k==='snake'&&n<3?620:base,i]);
  }
  for(const {p,g,i} of this.props){
   const [kind,x0,y0,x1,y1,k,win,op=[1,1],owner,angle]=p, r=prog(u,win),q=ease(r), a=owner?map[owner]:null;
   let x=mix(x0,x1,q),y=mix(y0,y1,q),K=k,F=1;
   if(a){x=a.x+x*a.K*a.F;y=a.y+y*a.K;K*=a.K;F=a.F;}
   let opacity=mix(op[0],op[1],q);
   if(m===76&&kind==='leaf'){
     if(n===4){K=.22+.78*q;x+=still?0:Math.sin(r*4*Math.PI)*32*(1-q);}
     if(!g.querySelector('.bridge'))g.innerHTML=G('class="bridge"',bridgeLeaf);
     if(n===4&&!still)tx(g.firstChild,'rotate('+(44*Math.sin(3*Math.PI*r)*(1-r))+')');
   }
   if(m===76&&kind==='jar'){x=309;y=505;K=1.12;}
   if(m===76&&kind==='honey'){
     if(!g.querySelector('.pool'))g.replaceChildren();
     spillHoney(g,n,beat);ordered.push([g,490,100+i]);continue;
   }
   if(m===71&&((kind==='egg'&&n===1)||(kind==='shell'&&n===3))){
     const dog=map.dog, take=beat(biteStart,biteStart+2);
     x=mix(x0,dog.x+dog.F*dog.K*56,take);
     y=mix(y0,dog.y-20*dog.K,take);
     K*=1-.52*take;opacity=1-beat(biteStart+2,biteStart+3);
   }
   // Keep the harness attached to the chest even while the cart climbs.
   if(m===70&&kind==='rope'){
     const mule=map.mule,cart=this.props.find(item=>item.p[0]==='cart').p;
     x=mix(cart[1],cart[3],q)+cart[5]*106;y=mix(cart[2],cart[4],q)-cart[5]*50;
     const dx=mule.x+20*mule.K-x,dy=mule.y-79*mule.K-y;
     g.firstElementChild.setAttribute('d','M0 0 Q'+dx*.5+' '+(dy*.5+5)+' '+dx+' '+dy);
     K=1;
   }
   if(m===68){
     if(kind==='rock'&&n===0){x=554;y=610;K=1.29;}
     if(kind==='rock'&&n===2){x=348;y=606;K=1.34;}
     if(kind==='cup'&&n===4){
       const lift=beat(8,15),grab=beat(16,18);
       x=mix(543,565,lift);y=505-67*lift+65*pulse(u,.22,.42);
       x=mix(x,map.eagle.x+58,grab);y=mix(y,map.eagle.y-38,grab);
     }
     if(kind==='rope'&&n===4)opacity=1-beat(8,10);
     if(kind==='droplets'&&n===3)opacity=beat(14,16)*(1-beat(17,20));
   }
   if(m===68&&kind==='cup'&&n===5){
     x=mix(445,353,beat(2,8));y=mix(294,590,beat(2,8));
   }
   if(m===68&&kind==='rope'){
     x=543;y=418;K=1;g.firstElementChild.setAttribute('d','M0 0L0 55');
   }
   if(m===70&&kind==='cart'&&!g.querySelector('.cargo')){
     g.insertAdjacentHTML('afterbegin',G('class="cargo"',[-38,0,38].map(cx=>E(cx,-71,20,30,'#d7b680')+P('M'+(cx-9)+' -91h18','none','#855637',4)).join('')));
   }
   if(m===73&&kind==='mask'){
     dressDonkey(g,map.donkey,n,beat);
     ordered.push([g,650,100+i]);
     continue;
   }
   const deg=angle?mix(angle[0],angle[1],q):kind==='cup'&&m===68&&n===5?110*beat(2,8):kind==='jar'&&m===76?97:0;
   tx(g,`translate(${x} ${y}) scale(${F*K} ${K}) rotate(${deg})`);set(g,'opacity',a&&!a.visibleNow?0:opacity);
   for(const w of g.querySelectorAll('.wheel')){const cx=w===g.querySelector('.wheel')?-40:49;tx(w,`rotate(${(x-x0)*2.5} ${cx} -20)`);}
   ordered.push([g,kind==='branch'&&m===72?475:kind==='branch'&&m===75&&n<2?299:kind==='cup'?730:kind==='honey'?490:kind==='leaf'&&m===76?520:kind==='rope'&&m===70?700:y+(kind==='grass'||kind==='pot'&&m===74&&n===3?29:0),100+i]);
  }
  const sorted=ordered.sort((a,b)=>a[1]-b[1]||a[2]-b[2]);
  sorted.forEach(([node],i)=>{if(this.layer.children[i]!==node)this.layer.insertBefore(node,this.layer.children[i]||null);});
  const shots=this.b.shots;let i=0;while(i+1<shots.length&&u>=shots[i+1][0])i++;const sh=shots[i], prev=shots[Math.max(0,i-1)], v=i?ease(prog(u,[sh[0],sh[0]+.145])):1;
  // Preserve the establishing frame and move in on the small performers.
  const insert=m===71?[1,3].includes(n):m===74||m===68&&[0,2,3].includes(n)||m===72&&n===2;
  const push=still||!insert?0:ease(prog(u,[.23,.68]));
  const wd=still?1280:mix(mix(prev[3],sh[3],v),m===74?[660,1000,850,1030,640,640][n]:m===68?(n===3?925:710):m===72?895:675,push),ht=wd*9/16;
  const focus=m===71?map.dog.x+map.dog.F*48:m===74?[601,731,693,630,657,526][n]:m===68?572:m===72?706:670;
  const cx=still?640:mix(mix(prev[1],sh[1],v),focus,push*.8),cy=still?360:mix(mix(prev[2],sh[2],v),m===74?504:m===68?464:m===72?453:497,push);
  set(this.svg,'viewBox',`${Math.max(0,Math.min(1280-wd,cx-wd/2))} ${Math.max(0,Math.min(720-ht,cy-ht/2))} ${wd} ${ht}`);
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[],async prepare(){
 const m=Number(document.body.dataset.mission);data=window.LPNextBlocks[m];if(!data||data.length!==6)throw Error('Missing story block');
 const names=data.flatMap(s=>s.actors.map(a=>source(a[0]))).filter(k=>!['fox','farmer'].includes(k));
 if(m===69)names.push('eagle');
 if(m===71)names.push('oyster');
 await LPCast.prepare(names);
 if(data.some(s=>s.actors.some(a=>a[0]==='fox')))await loadFox();
 if(data.some(s=>s.actors.some(a=>a[0]==='farmer'))){const frame=document.getElementById('queue-studio'),api=window.UmtoNativeCharacterPlayer;bridge=await api.open(frame).catch(()=>api.open(frame));}
}};
})();


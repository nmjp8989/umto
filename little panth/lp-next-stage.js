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
const quadr={
 fox:['#ce7442','#f5d4a8','#693e32','#f4e4c4'],dog:['#b98057','#eed3a3','#5f473b','#ebc597'],cat:['#cf9b66','#f5d4ac','#77584b','#d5a474'],
 donkey:['#969797','#e0d3b9','#575554','#b0aaa0'],mule:['#8d694f','#e4c3a0','#593e36','#c1a284'],mouse:['#a69381','#e3c8aa','#655449','#c4a48b'],
 wolf:['#848b88','#d4d1be','#50585a','#b1b7ad'],bear:['#936b4d','#e3bf93','#59402e','#a97e58'],rabbit:['#a6a29a','#ede1c7','#62574d','#baa897']
};
function face(c,mark,edge,equ){
 return G('class="head"',P(equ?'M24-126Q29-169 42-163l9 28 9-27q14-14 15 15l-3 29 17 17q12 27-24 26l-35-9Z':'M19-111l3-34 23 17 21-15 2 30 22 16q13 18-18 24l-39-11Z',c,edge,3)+
 P(equ?'M65-110q18-2 22 12q7 20-16 20l-16-4Z':'M55-108q10 12 33 13q13 12-12 21l-27-8Z',mark)+E(59,-110,5,6,'#302927')+E(60,-112,1.7,1.7,'#fff9ed')+E(87,-96,6,4,edge)+P('M64-83q14 5 23-2','none',edge,2)+G('class="mouth" opacity="0"',E(76,-80,11,4,edge)));
}
function land(s){
 const [c,m,d,tip]=quadr[s], eq=['mule','donkey'].includes(s), small=['mouse','rabbit'].includes(s);
 const tail=G('class="tail"',P(s==='fox'?'M-55-93Q-110-133-142-79q19 31 65 17l25-18Z':s==='mouse'?'M-62-63Q-153-57-131-29q8 10 22 5':'M-58-94Q-106-94-111-128q-17 10-6 30q12 28 57 26Z',s==='mouse'?'none':c,d,3)+(s==='fox'?P('M-141-80q13-23 33-25l-8 11 12 4-10 13 13 11q-26 4-40-14Z',tip):''));
 return tail+[[-48,1],[44,1]].map(([x,i])=>G(`class="leg far" data-x="${x}"`,P('M0-69L-5-19 5-3h18V3H-6l-8-20 1-50Z',d,d,3))).join('')+
 P(small?'M-74-78Q-34-126 28-99Q58-60 31-40Q-36-15-69-43Z':'M-77-87Q-57-126 3-106Q28-110 48-98Q70-70 38-58Q-10-43-69-56Z',c,d,3)+P('M-48-66Q-5-53 34-69Q7-47-42-54Z',m)+
 [[-56,0],[33,0]].map(([x])=>G(`class="leg" data-x="${x}"`,P('M0-73L-6-39 1-8l14 4v5H-9l-9-12-5-34 4-22Z',c,d,3)+P('M-6-7h17l4 7H-9Z',eq?d:tip))).join('')+face(c,m,d,eq);
}
const birds={
 eagle:['#885838','#eee4ce','#513c34','#eda74f'],raven:['#373e4e','#566073','#242632','#485365'],swan:['#f4eedc','#fff9ea','#a3ac9f','#dc854e'],
 peacock:['#12767d','#5ca989','#194c59','#deb77c'],peahen:['#867a66','#92af79','#595d50','#c4a46b'],bird:['#658c94','#bcc88d','#45646b','#c89b5e'],
 hen:['#b78658','#eec99c','#764e36','#dc974e'],rooster:['#ae573e','#f0b669','#4f6852','#d99749'],bat:['#7c6679','#a38791','#4b4358','#9d7c83']
};
function flying(s){
 const [c,m,d,b]=birds[s], sw=s==='swan', pea=s==='peacock', bat=s==='bat', co=['hen','rooster'].includes(s);
 const tail=pea?G('class="fan"',Array.from({length:11},(_,i)=>{const a=i*14-73;return G(`transform="translate(-50 -68) rotate(${a})"`,P('M0 8Q-48-84-14-160Q0-188 14-160Q46-85 0 8Z',i%2?'#32856c':'#4a9e70','#4e8256',2)+E(0,-139,12,19,'#b3b76c')+E(0,-139,8,11,'#44989b')+E(0,-141,4,6,'#253e5f'));}).join('')):
 P('M-69-91L-122-97Q-115-70-72-60l28-18Z',co?d:c,d,2);
 const wing=bat?'M-20-87Q-68-144-145-131Q-120-104-125-75Q-91-84-72-50Q-52-66-27-54L12-76Z':'M15-102Q-40-137-120-120L-106-97-87-84-91-74-68-70-67-61Q-16-48 15-82Z';
 return tail+[-28,21].map((x,i)=>G(`class="leg ${i?'far':''}" data-x="${x}"`,P('M0-55l-2 29-1 21 18 4m-18-3-13 4m13-4 3 5','none',b,5))).join('')+
 P('M-80-95Q-62-123-13-117Q33-127 58-102Q72-72 45-54Q7-34-42-52Q-76-62-80-95Z',c,d,3)+
 G('class="wing"',P(wing,bat?m:c,d,3)+P('M-3-91Q-40-85-86-105M-17-77Q-51-75-71-87','none',m,2))+
 G('class="head"',(sw||pea?P('M35-72Q26-106 49-136Q60-145 54-170l20 2q9 19-8 43q-15 28-7 46Z',m,d,3):'')+
 E(sw?64:51,sw?-169:pea?-145:-110,sw?20:26,22,co?m:sw||s==='eagle'?'#f7e9cb':c)+
 (bat?P('M34-113l-5-32 21 19 18-20 0 37Z',c,d,2):co?P('M33-122q-15-16-3-25q12-6 12 5q12-14 16-1q12-5 13 9l-5 14Z','#c34d46'):pea?P('M48-157l-8-18m14 14 1-21m6 23 12-16','none','#195d69',4):'')+
 E(sw?72:59,sw?-172:pea?-147:-112,4.6,5,'#222c2e')+E(sw?73:60,sw?-174:pea?-149:-114,1.4,1.4,'#fff9ea')+
 G(`transform="translate(0 ${sw?-59:pea?-35:0})"`,P(bat?'M63-100q11 5 13-4':'M69-110l27 10-23 9-5-6Z',b,d,1)+G('class="mouth" opacity="0"',P('M69-97l24-2-19 9Z',d))));
}
function arthropod(s){
 const crab=s==='crab', fly=s==='fly', cy=crab?-42:-23, c=crab?'#c96349':fly?'#505149':'#bd8e43', d=crab?'#8d493a':'#313c39';
 let legs=Array.from({length:6},(_,i)=>{const x=(i<3?-1:1)*(crab?17+i%3*13:7+i%3*8), a=x<0?-1:1;return G(`class="leg ${i%2?'far':''}" data-x="${x}"`,P(`M0 ${cy+3}l${a*13} 13 ${a*9} ${-cy-14}`,'none',d,crab?5:2.5));}).join('');
 return legs+(crab?P('M-40-49q-20 0-24-20q-10 1-13 11q-14 2-17-11q-12 15 1 26q15 12 32 6m99-12q20 0 24-20q10 1 13 11q14 2 17-11q12 15-1 26q-15 12-32 6',c,d,3):G('class="wing"',E(-14,-35,21,9,'#d6e4d8')+E(14,-35,21,9,'#d6e4d8')))+
 E(0,cy,crab?48:24,crab?26:13,c)+P(crab?'M-36-48q36-25 72 0':'M-21-26q12-11 34-5','none',crab?'#e99470':'#a6a892',3)+
 (crab?P('M-20-58l-4-16m43 16 4-16','none',d,5):'')+
 E(crab?-24:10,crab?-72:-28,crab?7:7,crab?9:7,'#faf0cc')+E(crab?23:17,crab?-72:-28,crab?7:7,crab?9:7,'#faf0cc')+
 E(crab?-22:12,crab?-71:-27,crab?3:3,crab?4:4,d)+E(crab?25:19,crab?-71:-27,crab?3:3,crab?4:4,d)+
 G('class="mouth" opacity="0"',E(crab?0:21,crab?-38:-20,7,3,d));
}
function snake(){
 return G('class="snake"',P('M-99-7Q-87-35-55-15Q-24 4 7-19Q28-41 41-24Q51-14 53-48l8-19q11-10 27-1q15 11-6 24Q76 6 41-4Q22-9 12 1Q-9 22-44 8Q-67-4-99-7Z','#849359','#525f44',3)+P('M-83-8q41 2 56 10q16 4 46-17q16-9 35 0','none','#b4b778',3)+E(79,-64,3,4,'#252f2e')+G('class="mouth" opacity="0"',P('M85-54l10 1 5-2','none','#a95349',2)));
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
 mask:P('M-35-107l-14-12-1 19-21 4 13 17-16 15 16 10-11 17 18 2 2 14 17-5 12 20 12-11 19 16 12-14 18 4 3-18 20-4-7-17 12-7-13-15 9-15-20-8-5-19-17 12-17-13Z','#ae7347','#774c37',3),
 reed:tuft(0,0,1.55,'#84945c')+tuft(22,-2,1.1,'#a0aa6d'),
 leaf:P('M-57-2q54-46 115-16Q35 16-57-2Z','#8eaa65','#5e824e',3)+P('M-62 3Q-8-8 54-18','none','#d5dc91',2),
 berry:E(0,-11,10,11,'#a35972')+E(-12,-7,8,8,'#b4717a'),
 branch:P('M-116 0q73-26 177-20l59-17-20 14-14 6 29 2-24 5-52 0q-71 0-155 19Z','#8a6848','#5e4d3c',3),
 stump:P('M-52-39q52-18 104 0L58 1H-58Z','#956d48','#5e4d3c',3)+E(0,-39,50,13,'#c39a65')+P('M-34-40q34-10 67 0q-24 12-53 4','none','#a77a52',2),
 seeds:Array.from({length:12},(_,i)=>E(i*7-39,-((i*11)%17),4,2.7,'#c49b5f')).join(''),
 pot:P('M-31-52h62l-9 48q-21 13-44 0Z','#bb7b59','#885840',3)+E(0,-51,31,6,'#986049'),
 arch:P('M-74 0V-89q0-64 74-70q74 6 74 70V0H49V-82q0-53-49-59q-49 6-49 59V0Z','#a49275','#80735a',3)
};
function hare(){
 const c='#98795c', d='#6f5747', cream='#e5caae';
 return E(-58,-59,16,14,'#eadac1')+[-28,40].map((x,i)=>G(`class="leg ${i?'far':''}" data-x="${x}"`,P(i?'M0-49q9 2 6 19L5-7 23-4v4H-4l-6-9-1-30Z':'M-14-47q30-15 42 7q4 15-17 31l13 6v5H-12L-16-5l11-12Z',c,d,2))).join('')+
 P('M-57-71Q-46-111 4-93Q14-91 29-99Q55-99 59-75Q61-40 25-36Q-23-25-52-37Q-69-46-57-71Z',c,d,3)+
 G('class="head"',P('M27-106Q3-138 14-161q13-5 26 43Q38-168 52-167q13 10 2 52q26 1 31 23q1 20-27 23q-27-2-36-20Z',c,d,3)+
 P('M31-121q-15-22-15-33q10 3 19 29Zm14 0q-1-31 6-40q7 5-3 38Z','#c89383')+E(66,-98,4.5,5,'#252829')+E(67,-100,1.3,1.4,'#fff9ed')+E(74,-82,13,8,cream)+E(86,-87,4,3,d)+G('class="mouth" opacity="0"',E(78,-78,6,3,d)));
}
const getShape=(s)=>s==='rabbit'?hare():quadr[s]?land(s):birds[s]?flying(s):s==='snake'?snake():arthropod(s);
const alias={horse:'mule',hare:'rabbit',goose:'swan',cock:'rooster',crane:'eagle',pheasant:'peahen',sparrow:'bird', bee:'fly'};
const actorKinds=new Set([...Object.keys(quadr),...Object.keys(birds),...Object.keys(alias),'snake','crab','fly','farmer']);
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
    if(scene.id==='b4')actor.push({i:2,a:['eagle','eagle',1110,291,751,344,.85,-1,'fly',[.17,.73]]});
  }
  this.actors=actor.map(({a,i})=>{
   const [kind,id]=a;if(!actorKinds.has(kind))throw Error('Missing art '+kind);
   const k=alias[kind]||kind, g=document.createElementNS(ns,'g'), art=document.createElementNS(ns,'g'), sh=document.createElementNS(ns,'ellipse');
   g.dataset.actor=id;g.append(art);this.layer.append(g);this.shade.append(sh);
   set(sh,'fill','#383a29');set(sh,'ry',9);let native=null,fox=null;
   if(k==='farmer'){
    const held=document.createElementNS(ns,'g');g.append(held);native=new window.UmtoNativeCharacterPlayer.Character(bridge,this.svg,art,held,{preset:'elder-baldev',serial:100*Number(document.body.dataset.mission)+i,view:'right',height:202});
    } else if(k==='fox')fox=mountFox(this.svg,art);
   else art.innerHTML=getShape(k);
   if(k==='crab'){
     const claws=art.querySelector(':scope > path');
     if(claws)claws.setAttribute('class','claws');
   }
   if(k==='mouse'){
     art.querySelector('.head').innerHTML=E(42,-103,34,30,'#a69381')+
       P('M46-128Q61-128 91-94Q97-81 58-79L35-83Z','#a69381','#655449',2)+
       E(56,-106,5,6,'#292227')+E(57,-108,2,2,'white')+E(90,-92,6,5,'#583f41')+
       P('M77-92l26-10M76-89l29 1M75-87l25 9','none','#684f4b',1.5)+
       G('class="mouth"',E(74,-82,8,3,'#533437'));
     const head=art.querySelector('.head');
     head.insertAdjacentHTML('afterbegin',E(26,-132,23,22,'#655449')+E(26,-132,19,18,'#dca897'));
   }
   if(k==='dog')art.querySelector('.head').insertAdjacentHTML('beforeend',P('M29-131Q-6-119 9-80Q26-70 38-117Z','#794829','#593528',3));
   if(k==='mule'&&this.b.props?.some(p=>p[0]==='rope')){
     art.insertAdjacentHTML('beforeend',P('M16-105Q35-76 12-51','none','#754428',8)+E(20,-79,6,6,'#e4b34c'));
   }
   if(k==='fly'&&a[8]==='strain'){
     art.insertAdjacentHTML('afterbegin',P('M-12-12Q-9 1-20 9H-5L-9-10M12-12Q9 1 20 9H5L9-10','#e7a431'));
   }
   if(k==='bat')art.querySelectorAll('.leg').forEach(l=>l.remove());
   if(kind==='goose')art.style.filter='sepia(.14)';if(kind==='horse')art.style.filter='saturate(.62) brightness(1.18)';
   for(const e of art.querySelectorAll('.leg'))tx(e,`translate(${e.dataset.x} 0)`);
   return {a,k,g,art,sh,native,fox,legs:[...art.querySelectorAll('.leg')],i};
  });
  this.props=ps.map(({p,i})=>{
    if(!(p[0] in props))throw Error('Missing prop art '+p[0]);const g=document.createElementNS(ns,'g');g.dataset.prop=p[0];g.innerHTML=props[p[0]];this.layer.append(g);return {p,g,i};
  });
 }
 draw(t,line,wi){
  const n=Number(this.scene.id.slice(1))-1,m=Number(document.body.dataset.mission),u=clamp(t/this.scene.duration), still=this.rm.matches, map={},ordered=[];
  for(const {a,k,g,art,sh,native,fox,legs,i} of this.actors){
   const [,id,x0,y0,x1,y1,K,face,act,win,visible]=a;
   const turn=m===73&&n===3&&id==='fox'&&!still?pulse(u,.49,.61):0;
   const F=m===73&&n===3&&id==="fox"&&u>.55?-face:face;const r=prog(u,win), q=ease(r), moving=r>0&&r<1, shift=Math.hypot(x1-x0,y1-y0), walk=['walk','strain','reach','drink','bend','flap','hide'].includes(act)&&moving&&shift>1&&y0>455&&y1>455&&!still;
   const flight=(act==='fly'||act==='flap')&&!still, leap=act==='leap'&&moving&&!still;
   let x=mix(x0,x1,q);
   if(m===75&&k==='fox'&&n===2)x+=65*q;
   if(m===75&&k==='bat'&&n===2)x-=47*q;
   if(m===74&&k==='rooster'&&n===2)x+=76*q;
   let base=mix(y0,y1,q);
   if(m===68&&k==='snake'&&n===2){
     const eagle=map.eagle,release=ease(prog(u,[.37,.69]));
     x=mix(eagle.x+29,310,release);base=mix(eagle.y-67,596,release);
   }
   if(m===67&&k==='fox'&&n===3)x+=49*q;
   if(m===67&&k==='fox'&&n===4)x-=65*(1-q);
   if(m===73&&k==='fox'&&n===4)x+=32*q;
   let y=base-(leap?70*Math.sin(r*Math.PI):0)+(act==='swim'&&!still?2*Math.sin(t/300):0);
   const phase=t/430+i*1.7, flying=flight&&(moving||base<475), air=still?0:Math.sin(Math.PI*r);
   const effort=still?0:pulse(u,.35,.65);
   if(!still){
     if(act==='fly'&&k!=='snake')y-=air*(k==='fly'?19:k==='bat'?32:m===68?0:27);
     if(flying&&k!=='snake')y+=Math.sin(phase*1.7)*(k==='fly'?4:2);
     if(m===69&&n===4&&k==='peacock')y-=19*pulse(u,.36,.53);
     if(k==='fly'&&act==='strain')y-=effort*(7+3*Math.sin(t/72));
     if(k==='bat'&&act==='fly'&&base>475)y-=32*ease(clamp((base-475)/48));
     if(k==='fly'&&act==='walk')y-=11*pulse(u,win[0],win[1]);
     if(k==='crab'&&act==='hide')y+=5*q;
   }
   const visibleNow=!visible||(u>=visible[0]&&u<=visible[1]);set(g,'display',visibleNow?'inline':'none');
   const bend=['bend','drink','reach','strain'].includes(act)?Math.sin(Math.PI*r):0;
   const pose=line&&t>=line.start&&t<line.end&&(line.actor||line.speaker)===id;
   const opening=pose?(still?.4:articulation(line,wi,t)):0;
   const pitch=native?-9*bend:still?0:leap?-10*Math.sin(2*Math.PI*r):0;
   const stride=(k==='fly'?18:k==='crab'?32:48)*K, dist=mix(x0,x1,q)-x0, cycles=Math.abs(dist)/stride;
   tx(g,native?'':`translate(${x} ${y}) scale(${F*K} ${K}) rotate(${pitch})`);
   if(!visibleNow) set(sh,'opacity',0);else{
    set(sh,'cx',x);set(sh,'cy',base+3);set(sh,'rx',(k==='crab'?54:k==='fly'?25:72)*K);set(sh,'ry',(k==='fly'?3:9)*K);
    set(sh,'opacity',base<457||act==='swim'?0:flight&&moving?.12:.20);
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
       head:(m===67?14:m===75?-16:-4)+tilt+prepare*9-12*jump,worry
     },still?0:t,still,opening>0,opening);
   }else if(native){
    tx(g,F<0?`translate(${2*x} 0) scale(-1 1)`:'');
    const reach=act==='reach'?bend:0;
    const word=pose&&Number.isInteger(wi)?window.UmtoNativeCharacterPlayer.voiceFrame(line,wi,t):null;
    native.paint({x,y,walk:walk?Math.abs(dist)*.018:null,lean:pitch*.4,expression:m===68?(n===5?'relieved':'concerned'):'calm',quietHands:reach>.15,grips:reach?[null,{target:{x:x+F*52,y:y-120},weight:reach,hand:'fist'}]:[]},t,word,still);
   }else{
    const beat=still?0:Math.sin(phase);
    const claws=art.querySelector('.claws');
    if(claws)tx(claws,'rotate('+(beat*3+opening*6)+' 0 -47)');
    const nod=still?0:beat*1.6+opening*3;
    const head=art.querySelector('.head');
    const eat=m===71&&k==='dog'&&(n===1||n===3);
    const dip=eat?ease(prog(u,[.26,.40]))*(1-ease(prog(u,[.43,.61]))):act==='drink'?pulse(u,.39,.83):act==='bend'?bend:0;
    if(head){
      const angle=dip*(birds[k]?62:k==='dog'||k==='mule'?67:16)+nod+
        (act==='reach'?-11*bend:act==='strain'?8*bend:0);
      tx(head,'rotate('+angle+' 25 -80)');
    }
    const tuck=birds[k]&&(act==='swim'||(flying&&act!=='flap')||k==='bat'||(m===72&&k==='swan'));
    legs.forEach((e,j)=>{
      const anchor=Number(e.dataset.x), f=(cycles+(j%2)*.5+Math.floor(j/2)*.28)%1, st=.57;
      const amp=walk?Math.min(1,air*5):0;
      const fx=(f<st?.5-f/st:ease((f-st)/(1-st))-.5)*stride/K*st*amp;
      const lift=f<st?0:Math.sin(Math.PI*(f-st)/(1-st))*stride/K*.25*amp;
      const paddle=k==='crab'&&act==='swim'?Math.sin(t/135+j)*air*6:0;
      const pivot=k==='fly'?21:k==='crab'?40:birds[k]?52:67;
      const tuckAmount=tuck?(act==='swim'||k==='bat'||base<475||k==='swan'?1:ease(clamp(air*3))):0;
      tx(e,'translate('+anchor+' '+(-lift+paddle)+') rotate('+(-fx/pivot*57)+' 0 '+(-pivot)+') translate(0 '+(-pivot)+') scale(1 '+(1-.88*tuckAmount)+') translate(0 '+pivot+')');
    });
    for(const w of art.querySelectorAll('.wing')){
      const hover=k==='fly'&&(base<540||act==='strain');
      const flap=flying||hover||k==='peacock'&&act==='strain'||k==='rooster'&&m===74&&n===2&&u>.4&&u<.68;
      const speed=k==='fly'?34:k==='bat'?85:129;
      const strength=flap?(hover||act==='flap'&&base<475?1:
        act==='fly'?Math.min(1,air*4+(y1<475?q:0)+(y0<475?1-q:0)):Math.min(1,air*4)):0;
      const angle=still?0:Math.sin(t/speed+i)*strength*(k==='fly'?27:34)+beat*1.7;
      tx(w,'rotate('+angle+(k==='fly'?' 0 -35)':' -8 -93)'));
    }
    const tail=art.querySelector('.tail');
    if(tail)tx(tail,'rotate('+(beat*(k==='dog'?12:4)+(walk?Math.sin(cycles*Math.PI*2)*6:0))+' -55 -80)');
    const fan=art.querySelector('.fan');if(fan){const open=m===69&&[2,3].includes(n)?(n===2?ease(prog(u,[.12,.52])):1):m===69&&n===4?1-.83*ease(prog(u,[.31,.8])):.13;tx(fan,`translate(-50 -68) rotate(${-56*(1-open)}) scale(${mix(.24,1,open)} 1) translate(50 68)`);}
    const sn=art.querySelector('.snake');
    if(sn){
      if(m===68&&n===3){
        // Raise the serpent to the cup, then draw back toward the stones.
        tx(g,'translate('+(x-104*ease(prog(u,[.76,.97])))+' '+y+') scale('+K+' '+K+')');
      }
      const wave=still?0:Math.sin(t/170)*(moving?9:2);
      tx(sn,'rotate('+(-bend*28)+' -65 -8) skewX('+wave+')');
    }
    for(const jaw of art.querySelectorAll('.mouth'))set(jaw,'opacity',eat?Math.max(opening,dip):opening);
   }
   map[id]={x,y,K,F,base,visibleNow};ordered.push([g,m===68&&k==='snake'&&[1,2].includes(n)?620:base,i]);
  }
  for(const {p,g,i} of this.props){
   const [kind,x0,y0,x1,y1,k,win,op=[1,1],owner,angle]=p, r=prog(u,win),q=ease(r), a=owner?map[owner]:null;
   let x=mix(x0,x1,q),y=mix(y0,y1,q),K=k,F=1;
   if(a){x=a.x+x*a.K*a.F;y=a.y+(y+(kind==='mask'?42:0))*a.K;K*=a.K;F=a.F;}
   let opacity=mix(op[0],op[1],q);
   if(m===71&&((kind==='egg'&&n===1)||(kind==='shell'&&n===3))){
     const dog=map.dog, take=ease(prog(u,[.38,.43]));
     x=mix(x0,dog.x+dog.F*dog.K*53,take);
     y=mix(y0,dog.y-20*dog.K,take);
     K*=1-.75*take;opacity=1-ease(prog(u,[.41,.44]));
   }
   if(m===76&&kind==='jar'){
     const spill=n===0?ease(prog(u,[.43,.69])):1;
     if(!g.querySelector('.drip'))g.insertAdjacentHTML('afterbegin',P('M0 0','none','#c98a2d',7).replace('<path','<path class="drip"'));
     const stream=g.querySelector('.drip');
     set(stream,'d','M0 -68 Q18 -74 '+(22+48*spill)+' '+(-68-130*spill));
     set(stream,'opacity',spill*(n===0?1-ease(prog(u,[.71,.85])):0));
   }
   if(kind==='honey'){
     K*=1.23;
     if(n===0){
       const spill=ease(prog(u,[.39,.79]));
       x=mix(538,690,spill);K=1.23*spill;opacity=1;
     }
   }
   // Keep the harness attached to the chest even while the cart climbs.
   if(m===70&&kind==='rope'){
     const mule=map.mule,cart=this.props.find(item=>item.p[0]==='cart').p;
     x=mix(cart[1],cart[3],q)+cart[5]*106;y=mix(cart[2],cart[4],q)-cart[5]*50;
     const dx=mule.x+20*mule.K-x,dy=mule.y-79*mule.K-y;
     g.firstElementChild.setAttribute('d','M0 0 Q'+dx*.5+' '+(dy*.5+5)+' '+dx+' '+dy);
     K=1;
   }
   if(m===68&&kind==='cup'&&n===4){
     x+=24*q;y-=7*q;
   }
   if(m===68&&kind==='cup'&&n===5){
     x+=24*(1-q);y-=7*(1-q);
   }
   if(m===68&&kind==='rope'){
     x=543;y=429;K=1;g.firstElementChild.setAttribute('d','M0 0L0 45');
   }
   if(m===73&&kind==='mask'){
     if(!g.querySelector('ellipse'))g.insertAdjacentHTML('beforeend',E(-30,-102,17,17,'#bd8151')+E(27,-102,17,17,'#bd8151')+
       P('M-51-78Q-32-112 12-88Q49-69 31-22Q2-2-39-28Z','#e4ab65','#975e35',3)+
       E(-18,-64,6,6,'#493023')+E(14,-64,6,6,'#493023')+E(0,-43,21,14,'#f4d69e')+P('M-10-53H10L1-44Z','#633d30'));
     if(n===1){x=mix(x0,589,q);y=mix(y0,526,q);}
     if(n===4){x=mix(615,x1,q);y=mix(526,y1,q);}
   }
   const deg=angle?mix(angle[0],angle[1],q):kind==='cup'&&m===68&&n===5?110*q:kind==='jar'&&m===76?(n===0?72*q:72):0;
   tx(g,`translate(${x} ${y}) scale(${F*K} ${K}) rotate(${deg})`);set(g,'opacity',a&&!a.visibleNow?0:opacity);
   for(const w of g.querySelectorAll('.wheel')){const cx=w===g.querySelector('.wheel')?-40:49;tx(w,`rotate(${(x-x0)*2.5} ${cx} -20)`);}
   ordered.push([g,kind==='honey'?490:kind==='rope'&&m===70?700:kind==='mask'&&map.donkey?
     map.donkey.base-1:y+(kind==='grass'||kind==='pot'&&m===74&&n===3?29:0),100+i]);
  }
  const sorted=ordered.sort((a,b)=>a[1]-b[1]||a[2]-b[2]);
  sorted.forEach(([node],i)=>{if(this.layer.children[i]!==node)this.layer.insertBefore(node,this.layer.children[i]||null);});
  const shots=this.b.shots;let i=0;while(i+1<shots.length&&u>=shots[i+1][0])i++;const sh=shots[i], prev=shots[Math.max(0,i-1)], v=i?ease(prog(u,[sh[0],sh[0]+.145])):1;
  // Preserve the establishing frame and move in on the small performers.
  const insert=m===67?[0,2,3,4].includes(n):m===76?n>0&&n<5:m===71?[1,3].includes(n):false;
  const push=still||!insert?0:ease(prog(u,[.23,.68]));
  const wd=still?1280:mix(prev[3],sh[3],v)*mix(1,m===76?.73:.86,push),ht=wd*9/16;
  const focus=m===67?(map.fox?(map.fox.x+map.crab.x)/2:map.crab.x):m===71?map.dog.x+map.dog.F*48:670;
  const cx=still?640:mix(mix(prev[1],sh[1],v),focus,push*.8),cy=still?360:mix(mix(prev[2],sh[2],v),m===76?458:497,push);
  set(this.svg,'viewBox',`${Math.max(0,Math.min(1280-wd,cx-wd/2))} ${Math.max(0,Math.min(720-ht,cy-ht/2))} ${wd} ${ht}`);
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[],async prepare(){
 const m=Number(document.body.dataset.mission);data=window.LPNextBlocks[m];if(!data||data.length!==6)throw Error('Missing story block');
 if(data.some(s=>s.actors.some(a=>a[0]==='fox')))await loadFox();
 if(data.some(s=>s.actors.some(a=>a[0]==='farmer'))){const frame=document.getElementById('queue-studio'),api=window.UmtoNativeCharacterPlayer;bridge=await api.open(frame).catch(()=>api.open(frame));}
}};
})();


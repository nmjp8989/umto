(()=>{
'use strict';
const C=x=>Math.min(1,Math.max(0,x)), S=x=>{x=C(x);return x*x*(3-2*x)}, L=(a,b,u)=>a+(b-a)*u, attr=(e,k,v)=>e?.setAttribute(k,String(v));
const At=(t,a,b)=>C((t-a)/Math.max(1e-6,b-a)), tx=(e,v)=>attr(e,'transform',v);
const abs=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const donkey=[['hind-near',-60,0,.09],['front-near',44,0,0],['hind-far',-46,-4,.57],['front-far',30,-4,.44]];
const fox=[['hind-near',-77,0,.09],['front-near',58,0,.50],['hind-far',-53,0,.58],['front-far',34,0,.23]];
function feet(A,B,u,k,mirror,legs,step=49){
 const d=abs(A,B),s=u*d,foot={};
 if(d<1)return foot;
 for(const [id,px,py,offset] of legs){
  let anchor=0,swing=0,to=0,lift=0;
  for(let start=offset*step;start<d;start+=step){
   const land=Math.min(start+step*.40,d);
   if(s<start)break;
   to=start+step>=d?d:Math.min(d,land+.2*step);
   if(s<land){swing=S((s-start)/(land-start));lift=15*Math.sin(Math.PI*swing);anchor=L(anchor,to,swing);break;}
   anchor=to;
  }
  // Stance anchor stays fixed on the ground as the body advances.
  const q=anchor/d-u;
  foot[id]={x:px+(B[0]-A[0])*q/(k*mirror),y:py+((B[1]-A[1])*q-lift)/k,lift:lift/k};
 }
 return foot;
}
const globals={camel:'UmtoCamel',dolphin:'UmtoDolphin',heron:'UmtoHeron',hedgehog:'UmtoHedgehog',porcupine:'UmtoPorcupine',mole:'UmtoMole',jackdaw:'UmtoJackdaw',peacock:'UmtoPeacock',fish:'UmtoFish',snail:'UmtoSnail',lion:'UmtoLion'};

// Mission-specific blocking and motion pass. Keep shared queue-stage.js and earlier
// episodes unchanged. Values are world coordinates in the 1280x720 stage.
const mission=Number(location.pathname.match(/mission-(\d+)\/?(?:index\.html)?$/)?.[1]);
const fixed=(x,y,face=1)=>[[x,y],[x,y],0,1,'idle',face,0];
const move=(x,y,x2,y2,a,b,action='walk',face=0,arc=0)=>[[x,y],[x2,y2],a,b,action,face,arc];
const prop=(x,y,k=1)=>[[x,y,0,1],[x,y,0,1],0,1,k,'',null];
const shot=(...keys)=>[[0,640,390,1280],...keys];
function polish(d){
 const D=d.scenes,A=(s,id,...v)=>D[s].a[id]=move(...v),I=(s,id,...v)=>D[s].a[id]=fixed(...v);
 const P=(s,id,x,y,k)=>D[s].p[id]=prop(x,y,k);
 const K=(s,...v)=>D[s].shots=shot(...v);
 const scales=(m)=>d.actors.forEach(a=>{if(m[a.id]!=null)a.k=m[a.id];});
 if(mission===59){
  scales({farmer:1,goose:.61});d.actors.find(a=>a.id==='farmer').studio.height=242;
  A('nest','goose',393,636,282,638,.23,.47,'walk',-1);A('nest','farmer',701,648,544,648,.29,.57,'walk',-1);
  P('nest','nest',376,637,.80);D.nest.p.egg=[[376,627,0,0],[376,627,0,1],.24,.37,.38,'',null];
  K('nest',[.12,481,480,920],[.42,440,500,735],[.76,455,492,790]);
  A('market','farmer',365,646,485,646,.08,.38,'walk',1);
  P('market','bench',650,628,1.18);P('market','jar',714,540,.70);P('market','coins',640,550,.75);
  D.market.p.egg=[[417,532,0,1],[552,543,0,1],.38,.62,.38,'',null];
  K('market',[.12,516,473,960],[.40,565,492,830],[.77,581,508,790]);
  I('greed','farmer',391,646,1);P('greed','bench',547,628,1.18);P('greed','jar',578,540,.70);P('greed','coins',519,550,.75);
  D.greed.p.thought=[[707,372,0,0],[707,372,0,1],.25,.42,.90,'',null];
  K('greed',[.12,526,479,900],[.46,570,451,900],[.80,570,451,900]);
  A('escape','goose',490,638,1090,475,.26,.79,'fly',1,125);
  A('escape','farmer',274,650,438,650,.09,.48,'walk',1);
  P('escape','fence',260,622,.78);P('escape','nest',370,641,.8);
  K('escape',[.12,455,490,1000],[.38,661,400,1220],[.66,936,417,810],[.84,1010,419,720]);
  A('empty','farmer',700,648,527,648,.07,.37,'walk',-1);delete D.empty.a.goose;P('empty','nest',376,637,.80);P('empty','fence',236,622,.7);
  K('empty',[.13,501,485,890],[.46,470,505,760],[.85,470,505,760]);
  A('lesson','farmer',620,650,416,650,.49,.88,'walk',-1);I('lesson','goose',1090,475,-1);
  P('lesson','nest',376,637,.8);D.lesson.p.feed=[[625,650,0,0],[625,650,0,1],.26,.43,.85,'',null];
  K('lesson',[.12,693,480,1230],[.38,710,482,1170],[.68,988,421,710],[.87,690,420,1280]);
 }else if(mission===60){
  scales({fox:.88,elder:.98});
  A('hedge','fox',250,610,856,610,.03,.90,'walk',1);
  // This one scene has its own layered hedge and narration-locked blocking.
  for(const id of ['hedge','snare','cover'])delete D.hedge.p[id];
  K('hedge',[.16,470,484,1080],[.43,565,504,810],[.74,735,510,870]);
  A('hiding','fox',330,613,389,613,.11,.40,'walk',1);A('hiding','elder',935,613,711,613,.28,.72,'walk',-1);
  K('hiding',[.12,524,515,930],[.44,540,525,800],[.80,540,525,800]);
  A('meeting','fox',400,613,480,613,.12,.44,'walk',1);I('meeting','elder',793,613,-1);
  P('meeting','cover',350,615,.63);K('meeting',[.14,629,515,960],[.46,630,521,800]);
  I('question','fox',470,613,1);A('question','elder',838,613,775,613,.16,.39,'walk',-1);
  K('question',[.14,627,518,900],[.47,632,523,790]);
  I('honesty','fox',466,613,1);I('honesty','elder',780,613,-1);
  K('honesty',[.13,618,516,900],[.43,535,526,720],[.76,620,520,820]);
  A('lesson','fox',380,613,550,613,.28,.83,'walk',1);A('lesson','elder',690,613,884,613,.30,.87,'walk',1);
  K('lesson',[.13,589,510,1070],[.43,671,516,990],[.79,738,510,1090]);
 }else if(mission===61){
  scales({jackdaw:.61,friend:.57,peacock:1.02});
  A('garden','jackdaw',164,260,350,374,.10,.40,'fly',1,35);I('garden','friend',205,381,1);I('garden','peacock',803,610,-1);
  D.garden.hold.jackdaw='perch';D.garden.hold.friend='perch';D.garden.p.feather0=[[805,480,-38,0],[710,605,-110,1],.46,.79,.66,'drift',null];
  K('garden',[.12,409,407,1020],[.43,794,480,840],[.79,620,459,1150]);
  A('feathers','jackdaw',350,374,670,608,.09,.40,'fly',1,36);I('feathers','friend',205,381,1);D.feathers.hold.friend='perch';
  delete D.feathers.p.feather0;delete D.feathers.p.feather1;
  A('feathers','jackdaw',350,374,670,608,.06,.24,'fly',1,36);
  K('feathers',[.10,492,437,1050],[.31,654,511,720],[.76,625,499,740]);
  A('strut','jackdaw',475,610,665,610,.11,.79,'walk',1);I('strut','friend',263,610,1);
  delete D.strut.p.feather1;delete D.strut.p.feather2;
  K('strut',[.12,470,504,900],[.45,565,498,740],[.79,635,500,800]);
  I('disguise','jackdaw',553,611,1);I('disguise','peacock',838,611,-1);D.disguise.hold.peacock='display';
  delete D.disguise.p.feather1;delete D.disguise.p.feather2;
  K('disguise',[.12,677,480,930],[.38,675,485,880],[.76,680,510,900]);
  A('return','jackdaw',760,611,508,611,.12,.64,'walk',-1);I('return','friend',320,611,1);delete D.return.p.branch;
  K('return',[.13,585,536,960],[.44,478,549,700],[.81,438,550,690]);
  A('lesson','jackdaw',587,610,456,610,.11,.42,'fly',-1,38);I('lesson','friend',279,610,1);
  P('lesson','nest',391,610,.64);delete D.lesson.p.branch;D.lesson.p.twig=[[31,-93,0,1],[31,-93,0,0],.46,.61,.57,'','jackdaw'];
  K('lesson',[.12,478,530,860],[.45,407,552,650],[.80,420,543,780]);
 }else if(mission===62){
  scales({heron:.94,little:.24,large:.40,snail:.25});
  A('dawn','heron',265,623,410,586,.04,.44,'walk',1);I('dawn','little',660,568,1);I('dawn','snail',628,618,-1);
  P('dawn','shore',628,636,.50);K('dawn',[.12,459,461,1050],[.48,535,472,900],[.77,574,482,940]);
  I('small','heron',410,586,1);I('small','little',520,568,1);delete D.small.p.shore;
  K('small',[.12,515,465,960],[.46,552,487,900],[.82,699,510,940]);
  I('perch','heron',410,586,1);I('perch','large',885,556,-1);delete D.perch.hold.heron;delete D.perch.strike;delete D.perch.p.ring;
  K('perch',[.12,584,464,1040],[.34,594,485,830],[.75,681,481,1000]);
  I('depth','heron',410,586,1);I('depth','little',680,555,1);I('depth','large',755,572,1);delete D.depth.windows;
  K('depth',[.12,640,360,1280],[.35,640,382,1280],[.52,740,493,1020],[.80,630,477,1060]);
  A('snail','heron',410,586,440,635,.04,.17,'walk',1);I('snail','snail',628,618,-1);P('snail','shore',628,636,.50);delete D.snail.windows;delete D.snail.strike;delete D.snail.hold.heron;
  K('snail',[.12,506,477,950],[.32,565,515,750],[.62,560,490,850]);
  I('lesson','heron',440,635,1);delete D.lesson.a.little;delete D.lesson.a.large;P('lesson','shore',628,636,.50);
  K('lesson',[.14,650,476,1190],[.52,775,490,1140],[.85,640,410,1280]);
 }else if(mission===63){
  scales({monkey:.94,camel:1.04,host:.91});
  I('feast','camel',235,615,1);I('feast','host',1000,618,-1);I('feast','monkey',615,585,1);P('feast','stage',615,616,1.65);P('feast','table',1075,635,.91);P('feast','plate',1075,576,.86);
  K('feast',[.14,650,435,1230],[.45,627,467,1100]);
  I('monkey','camel',235,615,1);I('monkey','host',1000,618,-1);A('monkey','monkey',555,585,678,585,.13,.83,'wave',1,0);D.monkey.dance.monkey=2;
  P('monkey','stage',615,616,1.65);P('monkey','table',1075,635,.91);P('monkey','plate',1075,576,.86);
  K('monkey',[.12,590,476,1060],[.39,615,509,730],[.78,615,509,760]);
  A('camel','camel',260,615,552,615,.12,.48,'walk',1);I('camel','monkey',821,617,-1);I('camel','host',1050,618,-1);
  P('camel','table',1150,635,.82);P('camel','plate',1150,581,.78);D.camel.rear.camel=[.51,.69,.92,-13];
  K('camel',[.12,482,442,1080],[.40,588,435,1080],[.78,670,432,1200]);
  A('stumble','camel',552,615,676,615,.20,.57,'walk',1);A('stumble','host',1016,620,1105,620,.37,.65,'walk',1);I('stumble','monkey',865,618,-1);D.stumble.rear.camel=[0,.10,.43,-13];
  P('stumble','table',1160,635,.78);P('stumble','plate',1160,582,.75);
  K('stumble',[.12,710,445,1200],[.42,775,448,1130],[.78,786,450,1180]);
  A('leave','camel',675,615,345,615,.17,.82,'walk',-1);I('leave','monkey',860,617,-1);I('leave','host',1050,618,-1);P('leave','table',1150,635,.82);P('leave','plate',1150,581,.78);
  K('leave',[.14,709,440,1220],[.43,591,440,1150],[.79,479,438,1050]);
  A('lesson','camel',460,615,260,615,.15,.85,'walk',-1);I('lesson','monkey',850,617,-1);I('lesson','host',1040,618,-1);P('lesson','table',1140,635,.85);P('lesson','plate',1140,581,.80);
  K('lesson',[.14,600,439,1200],[.50,650,426,1260],[.88,640,390,1280]);
 }else if(mission===64){
  scales({fox:.89,hedgehog:.62});
  A('current','fox',800,545,435,638,.13,.82,'swim',-1);I('current','hedgehog',207,642,1);P('current','rock',597,626,.55);
  K('current',[.13,670,511,1080],[.42,620,541,880],[.77,432,530,800]);
  for(const s of ['flies','offer','think','wait','lesson']){
   I(s,'fox',490,638,-1);I(s,'hedgehog',254,640,1);if(s!=='lesson')D[s].hold.fox='rest';
   if(D[s].p.fleas)D[s].p.fleas=[[-43,-80,0,1],[-43,-80,0,s==='wait'?0:1],s==='wait'?.32:0,s==='wait'?.69:1,.55,s==='wait'?'':'drift','fox'];
   K(s,[.12,395,532,790],[.43,398,551,650],[.80,400,544,730]);
  }
  A('offer','hedgehog',185,640,295,640,.09,.40,'walk',1);I('think','hedgehog',295,640,1);
  A('wait','hedgehog',295,640,258,640,.72,.93,'walk',-1);I('lesson','fox',525,638,-1);I('lesson','hedgehog',270,640,1);
  K('lesson',[.12,403,535,800],[.48,422,516,930],[.85,640,410,1240]);
 }else if(mission===65){
  scales({snake:.86,second:.73,guest:.91});
  for(const s of ['rain','welcome','cramped','request','leave','lesson']){
   D[s].set='inside';D[s].mood=0;D[s].p={};D[s].hold={};
   I(s,'snake',348,639,1);I(s,'second',205,611,1);I(s,'guest',548,634,-1);
  }
  K('rain',[.12,668,455,1260],[.40,731,486,1080],[.78,629,503,1050]);
  K('welcome',[.12,570,492,1050],[.43,487,526,900],[.83,435,522,870]);
  K('cramped',[.12,414,509,860],[.42,407,529,810],[.81,440,515,870]);
  K('request',[.12,442,510,870],[.43,418,532,800],[.82,469,504,950]);
  K('leave',[.12,544,505,1130],[.40,741,507,1150],[.78,928,489,1090]);
  K('lesson',[.12,640,390,1280],[.46,844,485,1130],[.83,640,390,1280]);
 }else if(mission===66){
  scales({mole:.76,mother:1.05});
  for(const s of ['burrow','test','guess','smell','admit','lesson']){
   I(s,'mother',772,630,-1);I(s,'mole',420,632,1);
   P(s,'tray',579,630,.82);P(s,'resin',579,623,.54);P(s,'pebble',826,495,.32);
   K(s,[.12,599,532,900],[.43,596,554,740],[.80,596,548,800]);
  }
  A('burrow','mole',281,632,420,632,.12,.55,'walk',1);
  A('smell','mole',422,632,496,632,.12,.43,'walk',1);I('admit','mole',496,632,1);
  K('guess',[.12,585,536,850],[.44,630,564,620],[.80,600,550,780]);
  K('smell',[.12,592,541,860],[.44,555,561,610],[.80,600,550,780]);
  K('admit',[.12,584,537,820],[.43,549,556,650],[.79,630,548,790]);
  A('lesson','mole',496,632,560,632,.12,.42,'walk',1);I('lesson','mother',777,630,-1);P('lesson','pebble',674,630,.34);
  K('lesson',[.12,614,536,900],[.43,621,555,760],[.83,640,474,1200]);
 }
}
function windowed(u,a,b,c,d){return S(At(u,a,b))*(1-S(At(u,c,d)));}
function gait(spec,distance,scale,action){const strides={jackdaw:26,heron:59,camel:68,hedgehog:18,porcupine:29,mole:21,lion:66};return distance/Math.max(10,(strides[spec]||48)*scale*(action==='run'?1.6:1));}


/* Mission 060 only: seek-safe movement with an explicit contact point.
   Cues follow the two narration lines, not a generic percentage tail toggle. */
function foxSnagFrame(scene,t,k,still){
 const a=scene.lines?.[0],b=scene.lines?.[1],dur=scene.duration||14960;
 const line1=a?.start??dur*.021, len1=a?.duration??dur*.507;
 const line2=b?.start??dur*.541, len2=b?.duration??dur*.416;
 const ease=(x,a,b)=>S(At(x,a,b));
 const walkIn=line1+len1*.025,catchAt=line1+len1*.88;
 const pullAt=line2+len2*.34,releaseAt=line2+len2*.415,walkOut=line2+len2*.81;
 const p=ease(t,walkIn,catchAt),q=ease(t,pullAt,walkOut),y=610;
 const caught=t>=catchAt&&t<releaseAt,shortTail=t>=releaseAt;
 const strainEnvelope=ease(t,catchAt,catchAt+260)*(1-ease(t,pullAt-230,pullAt));
 const pulse=still?0:Math.sin(Math.PI*C((t-catchAt)/Math.max(1,pullAt-catchAt))*3)**2;
 const tug=(still?0:22)*strainEnvelope*pulse;
 let x,walk=false,grounded={},distance=0;
 const lockX=650,exitX=856;
 if(t<catchAt){
  x=L(250,lockX,p);walk=p>0&&p<1;distance=x-250;
  if(walk)grounded=feet([250,y],[lockX,y],p,k,1,fox,46);
 }else if(t<pullAt){
  x=lockX+tug;
  // Both sets of paws keep their world contact while the torso strains.
  for(const [id,px,py] of fox)grounded[id]={x:px-tug/k,y:py,lift:0};
  distance=400;
 }else{
  x=L(lockX,exitX,q);walk=q>0&&q<1;distance=400+x-lockX;
  if(walk)grounded=feet([lockX,y],[exitX,y],q,k,1,fox,43);
 }
 const anchorX=lockX-198*k,anchorY=y-177*k;
 const tailStretch=caught?(anchorX-(x-83*k))/(-115*k):1;
 const settle=ease(t,releaseAt,releaseAt+600);
 const reaction=ease(t,catchAt,catchAt+250);
 const shock=reaction*(1-ease(t,catchAt+430,catchAt+800));
 const tailAngle=(still?0:Math.sin(t/430)*4)*(1-ease(t,catchAt-550,catchAt));
 const phase=t<catchAt?'approach':t<pullAt?'caught-struggle':t<releaseAt?'release':t<walkOut?'escape':'short-tail-reveal';
 const close=ease(t,line1+len1*.25,catchAt),follow=ease(t,releaseAt,walkOut);
 const camera={focus:{x:L(L(640,565,close),744,follow),y:L(390,501,close)},width:L(L(1280,795,close),860,follow),preset:'follow',cut:true};
 return {x,y,walk,distance,feet:grounded,caught,shortTail,tailStretch,tailAngle,anchorX,anchorY,phase,
  head:shortTail?L(-6,8,settle):caught?-5-5*strainEnvelope*pulse:-5*shock,
  ears:shortTail?-9:-(9*reaction+5*strainEnvelope*pulse),
  gasp:shortTail?0:shock*.5+strainEnvelope*pulse*.20,
  loop:ease(t,catchAt-420,catchAt+160),
  leftTail:shortTail?ease(t,releaseAt,releaseAt+140):0,
  rustle:still?0:Math.sin(t/69)*(strainEnvelope*pulse*2.3+shock*2.4),
  dust:still?0:Math.sin(Math.PI*At(t,releaseAt,releaseAt+440))*.48,
  camera,times:{walkIn,catchAt,pullAt,releaseAt,walkOut}};
}


/* Mission-local narration cues; deterministic when seeking, replaying or rendering. */
const lineCue=(s,i,q)=>{const l=s.lines?.[i];return l?l.start+l.duration*q:s.duration*(i===0?.025+.48*q:.53+.44*q);};
const cue=(s,t,i,a,b)=>S(At(t,lineCue(s,i,a),lineCue(s,i,b)));
const bell=(p)=>Math.sin(Math.PI*C(p))**2;
const borrowedAngles=[-81,-63,-46,-29,-12],borrowedSizes=[.81,.91,1.04,.98,.86];
const groundFeathers=[[707,606,-98],[728,605,78],[701,599,-80],[743,611,105],[716,613,-111]];
function jackdawPerformance(s,t,still){
 let peck=0,proud=0,display=0;
 if(s.id==='feathers'){
  const a=lineCue(s,0,.53),b=lineCue(s,0,.99),step=(b-a)/5;
  for(let i=0;i<5;i++){const p=At(t,a+step*i,a+step*(i+1));if(p>0&&p<1)peck=Math.max(peck,bell(At(p,0,.70)));}
  proud=cue(s,t,1,.00,.16)*.9;
 }else if(s.id==='strut'){proud=.95;display=.14*bell(cue(s,t,1,.15,.66));}
 else if(s.id==='disguise'){display=cue(s,t,0,.39,.64)*(1-cue(s,t,0,.91,1))*.88;proud=1-cue(s,t,0,.71,.98);}
 return {peck,proud,display};
}
function borrowedFrame(s,t,m,still){
 if(!m||!['feathers','strut','disguise','return','lesson'].includes(s.id))return [];
 // Every quill is rooted at the anatomical tail pivot, behind the dark body.
 const baseX=m.x-43*m.face*m.scale,baseY=m.y-43*m.scale;
 const perf=jackdawPerformance(s,t,still);
 return borrowedAngles.map((angle,i)=>{
  const fanAngle=angle+(still?0:Math.sin(t/270+i*.67)*2.4)+perf.display*(i-2)*3;
  const fan={x:baseX+(i-2)*2.2*m.scale,y:baseY+(i-2)*1.15*m.scale,angle:m.face===1?fanAngle:-fanAngle,k:borrowedSizes[i]*m.scale,opacity:1,state:'attached'};
  const [gx,gy,ga]=groundFeathers[i],ground={x:gx,y:gy,angle:ga,k:.37+i%2*.025,opacity:1,state:'ground'};
  const mixPose=(a,b,p)=>({x:L(a.x,b.x,p),y:L(a.y,b.y,p),angle:L(a.angle,b.angle,p),k:L(a.k,b.k,p),opacity:1,state:'transfer'});
  if(s.id==='feathers'){
   const begin=lineCue(s,0,.53),end=lineCue(s,0,.99),step=(end-begin)/5;
   const p=At(t,begin+i*step,begin+(i+1)*step);
   if(p===0)return ground;if(p===1)return fan;
   const bill={x:m.x+67*m.scale,y:m.y-9*m.scale,angle:ga,k:ground.k,opacity:1,state:'bill'};
   const q=p<.40?mixPose(ground,bill,S(p/.40)):mixPose(bill,fan,S((p-.40)/.60));
   if(p>.40)q.y-=23*bell((p-.40)/.60);return q;
  }
  if(s.id==='strut')return fan;
  // The same five feathers drift away independently, no pop or fade.
  const landed={x:418+i*30,y:607+(i%3)*4,angle:[-98,-75,80,-104,98][i],k:borrowedSizes[i]*.61,opacity:1,state:'ground'};
  if(s.id==='disguise'){
   const start=lineCue(s,0,.69+i*.042),end=lineCue(s,0,.89+i*.044);
   const p=At(t,start,end);if(p===0)return fan;if(p===1)return landed;
   const q=mixPose(fan,landed,p*p);q.x+=still?0:Math.sin(p*Math.PI*2+i)*15*Math.sin(p*Math.PI);q.y-=still?0:15*bell(p);q.angle=L(fan.angle,landed.angle,p)+(still?0:Math.sin(p*Math.PI*2)*24);q.state='falling';return q;
  }
  // They remain on the garden floor, not on the apologetic jackdaw.
  return s.id==='return'?{...landed,opacity:0}:{...landed,x:862+i*35,y:613+(i%2)*6,k:landed.k*.72,opacity:1};
 });
}
const heronFeet=[['far',-15,-4,.50],['near',14,0,0]];
function pondPerformance(s,t,still){
 const u=C(t/s.duration),id=s.id;
 const q=(i,a,b)=>cue(s,t,i,a,b),w=(i,a,b,c,d)=>q(i,a,b)*(1-q(i,c,d));
 let hx=410,hy=586,wet=1,walk=false,step=0,footMap={},neck=0,pitch=undefined,open=0,capture=0;
 let fish={};
 const swim=(name,x,y,heading,k,strength,depth=0,dive=0)=>fish[name]={x,y,heading,k,strength,depth,tilt:dive+(still?0:Math.sin(t/330+(name==='large'?1.5:0))*1.2)};
 const drift=(freq,amp)=>still?0:Math.sin(t/freq)*amp;
 if(id==='dawn'){
  step=q(0,.04,.64);hx=L(265,410,step);hy=L(623,586,step);walk=step>0&&step<1;wet=S(At(step,.44,.92));
  if(walk)footMap=feet([265,623],[410,586],step,.94,1,heronFeet,44);
  neck=w(1,.00,.35,.79,1)*.84;pitch=neck*58;
  const a=q(1,.02,.40),b=q(1,.52,1);swim('little',L(735,625,a)+135*b,569+drift(440,2),Math.PI*(1-q(1,.37,.56)),.24,.7+.45*(a>0&&a<1||b>0&&b<1?1:0));
 }else if(id==='small'){
  neck=.55*(1-q(0,.03,.22))+.72*w(1,.04,.27,.78,.99);pitch=neck*56;
  const p=q(1,.03,.89);swim('little',L(510,907,p)+drift(970,4),571+drift(420,2),0,.24,.65+.62*bell(p));
 }else if(id==='perch'){
  const a=q(0,.02,.48),b=q(1,.18,.78);
  neck=.88*q(0,.23,.60)*(1-q(1,0,.28));pitch=neck*57;
  open=.40*w(0,.64,.79,.92,1);
  swim('large',L(895,653,a)+267*b,558+drift(470,2),Math.PI*(1-q(1,.08,.25)),.40,.62+.70*bell(a)+.55*bell(b));
 }else if(id==='depth'){
  const a=q(0,.38,.91),b=q(0,.45,.99),da=S(At(a,.20,1)),db=S(At(b,.20,1));
  neck=.30*w(0,.46,.65,.89,1);pitch=neck*55;
  swim('little',L(650,892,a)+drift(1020,2)*(1-da),L(553,541,a)+15*da+drift(490,2)*(1-da),0,L(.24,.115,da),.82+.48*bell(a),da,24*bell(da));
  swim('large',L(768,957,b)+drift(1150,3)*(1-db),L(565,542,b)+17*db,0,L(.40,.18,db),.82+.50*bell(b),db,25*bell(db));
 }else if(id==='snail'){
  step=q(0,.02,.28);hx=L(410,440,step);hy=L(586,635,step);walk=step>0&&step<1;wet=1-S(At(step,.15,.64));
  if(walk)footMap=feet([410,586],[440,635],step,.94,1,heronFeet,40);
  const reach=q(0,.38,.73),lift=q(0,.81,.99);
  neck=.91*reach*(1-lift);pitch=L(neck*54,50,reach*(1-lift));
  open=.88*w(0,.64,.73,.76,.84);capture=q(0,.755,.795);
 }else if(id==='lesson'){
  hx=440;hy=635;wet=0;

 }
 return {heron:{x:hx,y:hy,walk,feet:footMap,neck,pitch,open,wet,capture,step},fish,u};
}


/* These two stories have their own stage revision. No shared player changes. */
const fishVisibility=depth=>1-S(At(depth,.34,.98));
function schoolFrame(s,t,still){
 const id=s.id,q=(i,a,b)=>cue(s,t,i,a,b),positions=[[-117,-12],[-82,13],[-70,-25],[-34,-6],[3,17],[20,-20],[54,-2],[89,16],[97,-23],[135,2]];
 let cx=670,cy=562,turn=0,dive=0,visible=true;
 if(id==='dawn'){const a=q(0,.10,.80),b=q(1,.05,.45),c=q(1,.58,.98);cx=L(694,628,a)-47*b+116*c;cy=558+5*b;turn=Math.PI*(1-q(1,.40,.64));}
 else if(id==='small'){const a=q(0,.06,.86),b=q(1,.03,.94);cx=576+42*a+247*b;cy=561-5*b;turn=0;}
 else if(id==='perch'){const a=q(0,.05,.94);cx=784+47*a;cy=543;turn=0;}
 else if(id==='depth'){const a=q(0,.29,.85);cx=L(680,864,a);cy=L(551,530,a)+17*a;dive=a;}
 else visible=false;
 const sunRise={dawn:[880,340,900,310],small:[900,310,930,267],perch:[930,267,960,233],depth:[960,233,1015,87],snail:[1015,87,1024,78],lesson:[1024,78,1030,72]}[id]||[900,310,900,310];
 const sunP=id==='depth'?q(0,.02,.42):S(At(t,0,s.duration));
 const sun={x:L(sunRise[0],sunRise[2],sunP),y:L(sunRise[1],sunRise[3],sunP),glare:S(At(300-L(sunRise[1],sunRise[3],sunP),0,220))};
 const fish=positions.map(([dx,dy],i)=>{
  const local=id==='depth'?q(0,.30+i*.023,.79+i*.019):0;
  const depth=S(At(local,.16,1));
  const k=(.58+(i%4)*.065)*L(1,.48,depth);
  const wave=still?0:Math.sin(t/(480+i*22)+i*.9);
  return {x:cx+dx*L(1,.58,depth)+(still?0:wave*4*(1-depth)),y:cy+dy*L(1,.53,depth)+(still?0:Math.cos(t/610+i)*2*(1-depth)),k,heading:Math.cos(turn)>=0?1:-1,pitch:21*bell(depth),tail:still?0:Math.sin(t/(103+i*3)+i*.87)*22,opacity:visible?fishVisibility(depth)*.90:0,depth};
 });
 return {fish,sun};
}
const porcupineFeet=[['hind-far',-39,-4,.52],['front-far',30,-4,.27],['hind-near',-60,0,.02],['front-near',46,0,.62]];
function caveFeet(A,B,p,k,face){
 const d=abs(A,B),count=Math.max(1,Math.ceil(d/30)),u=C(p),out={};
 for(const [id,px,py,offset] of porcupineFeet){
  const phase=u*count,seg=Math.min(count-1,Math.floor(phase)),local=u===1?1:phase-seg,a=offset,b=a+.33;
  const progress=S(At(local,a,b)),anchor=(seg+progress)/count,raised=local>a&&local<b?7*Math.sin(Math.PI*At(local,a,b)):0;
  out[id]={x:px+(B[0]-A[0])*(anchor-u)/(k*face),y:py+((B[1]-A[1])*(anchor-u)-raised)/k,lift:raised/k,stance:raised<1e-8,anchor};
 }
 return out;
}
function cavePerformance(s,t,still){
 const q=(i,a,b)=>cue(s,t,i,a,b),id=s.id;
 const guest={x:548,y:634,face:-1,walk:false,feet:{},distance:0,defense:0,rest:0,headTilt:0,width:1};
 const snake={x:348,y:639,face:1,walk:false,distance:0,raise:0,recoil:0,width:1};
 const second={x:205,y:611,face:1,walk:false,distance:0,raise:0,recoil:0,width:1};
 const gp=(A,B,p,face=-1)=>Object.assign(guest,{x:L(A[0],B[0],p),y:L(A[1],B[1],p),face,walk:p>0&&p<1,feet:caveFeet(A,B,p,.91,face),distance:abs(A,B)*p});
 const sp=(o,A,B,p,face=1)=>Object.assign(o,{x:L(A[0],B[0],p),y:L(A[1],B[1],p),face,walk:p>0&&p<1,distance:abs(A,B)*p,waveTravel:Math.abs(B[0]-A[0])>1?(B[0]-A[0])*face*p:abs(A,B)*p,motionWeight:Math.sin(Math.PI*p)**.55});
 const turn=(o,p,a,b)=>{o.face=p<.5?a:b;o.width=1-.62*Math.sin(Math.PI*p);};
 let rain=0;
 if(id==='rain'){
  gp([1115,640],[805,636],q(0,.06,.94));rain=1;
  guest.headTilt=-6*q(1,.03,.29);guest.defense=.12;
  snake.raise=.39*q(1,.10,.52);second.raise=.2*q(1,.30,.75);
 }else if(id==='welcome'){
  gp([805,636],[548,634],q(1,.10,.82));rain=.90;
  snake.raise=.48*(1-q(1,.18,.62));second.raise=.20;guest.headTilt=-4*q(1,.20,.53);
 }else if(id==='cramped'){
  const a=q(0,.06,.27),b=q(0,.32,.58);
  gp([548,634],[505,631],a);
  turn(guest,b,-1,1);guest.defense=.72*q(0,.25,.46)*(1-q(1,.63,.98));guest.headTilt=7*guest.defense;
  sp(snake,[348,639],[272,640],q(0,.39,.68),1);
  sp(second,[205,611],[158,610],q(0,.47,.83),1);
  snake.recoil=q(0,.40,.54)*(1-q(1,.17,.49));snake.raise=.62*snake.recoil;
  second.recoil=.70*q(0,.45,.63);second.raise=.36*second.recoil;
  rain=.88*(1-q(1,.08,.94));
 }else if(id==='request'){
  gp([505,631],[535,609],q(0,.01,.30),1);
  turn(guest,q(0,.30,.47),1,-1);
  guest.headTilt=7*q(1,.20,.49);guest.defense=.15*q(1,.28,.58);
  snake.x=272;snake.y=640;second.x=158;second.y=610;
  snake.raise=.52*q(0,.02,.16)*(1-q(0,.88,.99));second.raise=.18;
 }else if(id==='leave'){
  guest.x=535;guest.y=609;guest.face=-1;guest.rest=.24*q(0,.62,.95);
  const a=q(0,.06,.23),b=q(0,.23,.94),c=q(0,.09,.31),d=q(0,.31,.99);
  if(b===0)sp(snake,[272,640],[272,666],a);else{sp(snake,[272,666],[1045,650],b);snake.waveTravel+=26;}
  if(d===0)sp(second,[158,610],[158,676],c);else{sp(second,[158,676],[916,663],d);second.waveTravel+=66;}
  snake.raise=.25*q(1,.08,.39);second.raise=.20*q(1,.23,.56);
 }else if(id==='lesson'){
  guest.x=535;guest.y=609;guest.face=-1;guest.rest=.42;
  sp(snake,[1045,650],[1082,630],q(0,.05,.52),1);sp(second,[916,663],[971,638],q(0,.10,.71),1);
  snake.raise=.24*q(0,.54,.82);second.raise=.19*q(1,.08,.56);
 }
 for(const a of [snake,second]){
  a.phase=(a.waveTravel??0)/(a===snake?19:16)+(still?0:t/950);
  a.amplitude=2.6+8.4*(a.motionWeight??0);
 }
 return {guest,snake,second,rain,refuge:id==='leave'||id==='lesson'};
}
function rainFrame(t,still,rain,layer,i){
 const phase=((i*17.371+layer*29.19+(still?0:t*(.0012+layer*.0007)))%1+1)%1;
 const x=739+((i*131.51+layer*83.17)%590)-phase*(22+layer*12),y=-45+phase*805;
 return {x,y,opacity:rain*(.28+((i*7)%9)*.055)};
}

function eventsFor(){return [];}
async function prepare(){
 // Select one storyboard per mission, not one generic scene repeated six times.
 const r=await fetch('blocking.json?v=reader-1',{cache:'no-cache'});
 if(!r.ok)throw Error('Missing authored blocking');
 window.lpBatchData=await r.json();
 polish(window.lpBatchData);
 if(window.lpBatchData.actors.some(a=>a.species==='human')){
  const frame=document.getElementById('queue-studio');
  if(!frame||!window.UmtoNativeCharacterPlayer)throw Error('Missing shared Umto character bridge');
  window.lpBatchStudio=await window.UmtoNativeCharacterPlayer.open(frame);
 }
}
class Stage{
 constructor(svg){
  this.svg=svg;this.data=window.lpBatchData;this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.rm=matchMedia('(prefers-reduced-motion: reduce)');
  this.actors={};
  if(mission===63){const p=svg.querySelector('#prop-stage');if(p)p.innerHTML='<ellipse cx="0" cy="9" rx="85" ry="14" fill="#6b5238" opacity=".20"/><path d="M-85-19Q0-35 85-19L85-5Q0 10-85-5Z" fill="#9f754d" stroke="#73543d" stroke-width="2.5"/><ellipse cy="-19" rx="85" ry="11" fill="#d4b286" stroke="#836346" stroke-width="2"/><path d="M-71-22Q0-16 71-22M-61-27Q0-21 61-27" fill="none" stroke="#af8b62" stroke-width="1.5"/>';}
  if(mission===64){const clip=document.createElementNS(svg.namespaceURI,'clipPath');clip.id='lp064-swim-cut';const rect=document.createElementNS(svg.namespaceURI,'rect');for(const [k,v] of Object.entries({x:-400,y:-400,width:800,height:400}))rect.setAttribute(k,v);clip.append(rect);svg.prepend(clip);this.swimClip=rect;}
  for(const spec of this.data.actors){
   const root=svg.querySelector('#art-'+spec.id),world=svg.querySelector('#world-'+spec.id);
   if(!root||!world)throw Error('Missing actor '+spec.id);
   if(spec.species==='fox'){
    const local=document.createElementNS(svg.namespaceURI,'defs');
    for(const id of ['fox-body-clip','fox-far-clip'])local.append(svg.querySelector('defs > #'+id).cloneNode(true));
    root.prepend(local);
   }
   const nodes=[...root.querySelectorAll('[id]')];
   const parts=Object.fromEntries(nodes.map(el=>[el.id,el]));
   if(root.id)parts[root.id]=root;parts[spec.species]=root;
   if(spec.species!=='human'){
     const rename=new Map(nodes.map(el=>[el.id,spec.id+'--'+el.id]));
     for(const el of [root,...root.querySelectorAll('*')])for(const a of [...el.attributes]){
       const next=a.name==='id'?(rename.get(a.value)||a.value):a.name==='href'&&a.value.startsWith('#')&&rename.has(a.value.slice(1))?'#'+rename.get(a.value.slice(1)):a.value.replace(/url\(#([^)]*)\)/g,(m,id)=>rename.has(id)?'url(#'+rename.get(id)+')':m);
       if(next!==a.value)el.setAttribute(a.name,next);
     }
   }
   const native=spec.species==='human'?new window.UmtoNativeCharacterPlayer.Character(window.lpBatchStudio,svg,root,svg.querySelector('#held-'+spec.id),{...spec.studio,view:'right'}):null;
   this.actors[spec.id]={...spec,root,world,shadow:svg.querySelector('#shade-'+spec.id),p:parts,native};
  }
 }
 select(s){this.scene=s;this.block=this.data.scenes[s.id];this.key='';}
 draw(t,sp,wordIndex){
  const block=this.block, u=C(t/this.scene.duration),still=this.rm.matches, data=this.data, now=t/1000;
  if(!block)throw Error('Missing scene blocking '+this.scene.id);
  for(const bg of this.svg.querySelectorAll('[data-scene-set]'))attr(bg,'display',bg.dataset.sceneSet===(block.set||'default')?'inline':'none');
  const active=sp?.speaker&&t>=sp.start&&t<sp.end?sp.speaker:'';
  const z=(n,a,b)=>S(At(n,a,b));
  let sample={},fordFrame=null,donkeyPose=null,eggHand=null,snagFrame=null,heronPose=null;
  const pond=mission===62?pondPerformance(this.scene,t,still):null,jack=mission===61?jackdawPerformance(this.scene,t,still):null;
  const school=pond?schoolFrame(this.scene,t,still):null,cave=mission===65?cavePerformance(this.scene,t,still):null;
  for(const [id,a] of Object.entries(this.actors)){
   const k=block.a[id],win=block.windows?.[id];const visible=k&&(!win||(u>=win[0]&&u<=win[1]));attr(a.world,'display',visible?'inline':'none');attr(a.shadow,'display',visible?'inline':'none');if(!visible)continue;
   const [start,end,f0,f1,action='idle',sign=0,arc=0]=k;
   const r=z(u,f0,f1);let moving=r>0&&r<1;let face=sign||Math.sign(end[0]-start[0])||1;
   let x=L(start[0],end[0],r),y=L(start[1],end[1],r)-arc*Math.sin(r*Math.PI),scale=a.k;
   const snag=mission===60&&this.scene.id==='hedge'&&a.id==='fox'?foxSnagFrame(this.scene,t,scale,still):null;
   if(snag){x=snag.x;y=snag.y;face=1;moving=snag.walk;snagFrame=snag;}
   const waterFish=pond?.fish[id],wader=pond&&id==='heron'?pond.heron:null;
   if(wader){x=wader.x;y=wader.y;face=1;moving=wader.walk;}
   if(waterFish){x=waterFish.x;y=waterFish.y;scale=waterFish.k;face=1;moving=true;}
   const shelter=cave?.[id];if(shelter){x=shelter.x;y=shelter.y;face=shelter.face;moving=shelter.walk;}
   if(!waterFish&&(action==='swim'||action==='carry')){y+=still?0:Math.sin(now*2.2)*2;}
   if(mission===59&&a.id==='goose'&&['lesson'].includes(this.scene.id))scale*=.78;
   if(mission===59&&a.id==='goose'&&this.scene.id==='escape')scale*=L(1,.78,r);
   const inWater=mission===64&&a.id==='fox'&&this.scene.id==='current'?1-z(r,.64,.91):0;

   if(inWater)y+=52*scale*inWater;
   let dip=action==='slip'&&moving?Math.sin(Math.PI*At(u,.29,.59))**2:0;if(dip)y+=38*dip;
   const ford=a.species==='donkey'?window.LittlePanthFord?.motion(this.scene,t):null;
   if(ford){x=ford.x;y=ford.y;dip=ford.drop;moving=ford.moving;fordFrame=ford;}
   const dance=block.dance?.[id];if(dance&&moving&&!still)y-=20*Math.sin(r*dance*Math.PI)**2;
   const linked=block.attach?.[id];
   if(linked){const target=sample[linked[0]];if(!target)throw Error('Rider must follow carrier in actor order');
     const q=z(u,linked[3]??0,linked[4]??.001);x=L(x,target.x+linked[1]*target.face,q);y=L(y,target.y+linked[2],q); }
   const talk=active===(a.voice??a.id),air=['fly','jump','swim','carry','slip'].includes(action)&&moving;
   let mode=moving?({jump:'run',carry:'swim',slip:'walk'}[action]||action):(talk?'talk':(block.hold?.[id]||'idle'));
   if(shelter)mode=moving?'walk':talk?'talk':'idle';
   if(mode==='walk'&&a.species==='snake')mode='slither';
   if(jack&&a.id==='jackdaw'&&!moving&&jack.peck>.02)mode='peck';
   if(waterFish)mode='swim';if(wader&&wader.walk)mode='walk';
   if(mission===64&&a.id==='fox'&&block.hold?.fox==='rest'&&!moving)mode='rest';
   if(mission===63&&a.id==='monkey'&&this.scene.id==='monkey'&&u>.80)mode='idle';
   if(mission===62&&a.species==='fish'&&['lesson','depth'].includes(this.scene.id)&&!moving)mode='swim';
   const cycle=gait(a.species,shelter?.distance??(snag?snag.distance:r*abs(start,end)),scale,action), opening=talk?(still?.24:Math.max(0,.67*Math.sin(t/89)+.33*Math.sin(t/41))**1.2):0;
   if(a.species==='human'){
    const upset=a.id==='merchant'?['slip','trick','soak'].includes(this.scene.id):['escape','empty'].includes(this.scene.id);
    const expression=upset||this.scene.id==='empty'?'concern':talk?'explain':'neutral';
    const grips=[];
    if(a.id==='merchant'&&this.scene.id==='lesson'&&u>.06&&u<.55){
      const weight=z(u,.06,.17)*(1-z(u,.43,.55));
      grips[1]={target:{x:x+54*face,y:y-103},weight,hand:'fist'};
    }
    let lean=0,gazeY=0,quietHands=false;
    if(mission===59&&a.id==='farmer'){
     const sid=this.scene.id;
     if(sid==='market'){
      const place=z(u,.38,.61),release=z(u,.61,.72),goal={x:L(x+49,552,place),y:L(y-110,552,place)};
      grips[1]={target:goal,weight:1-release,hand:'fist'};quietHands=u<.72;gazeY=12;
     }else if(sid==='nest'||sid==='empty'){
      const w=windowed(u,.43,.60,.84,.98);grips[1]={target:{x:x-57,y:y-82},weight:w*.83,hand:'relaxed'};gazeY=18;lean=-face*w*2;
     }else if(sid==='greed'){
      const w=windowed(u,.09,.18,.67,.87);grips[1]={target:{x:x+54,y:y-86+4*Math.sin(t/240)},weight:w*.85,hand:'relaxed'};gazeY=10;
     }else if(sid==='escape'){
      const w=windowed(u,.09,.20,.47,.62);grips[1]={target:{x:x+72,y:y-125},weight:w*.88,hand:'relaxed'};lean=face*w*3;
     }else if(sid==='lesson'){
      if(u<.49)face=1;const w=windowed(u,.15,.27,.43,.49);grips[1]={target:{x:x+20,y:y-65},weight:w*.9,hand:'relaxed'};gazeY=12;
     }
    }
    const walk=moving?r*abs(start,end)*.018:null;
    tx(a.world,face<0?'translate('+(2*x)+' 0) scale(-1 1)':'');
    const word=talk&&Number.isInteger(wordIndex)?window.UmtoNativeCharacterPlayer.voiceFrame(sp,wordIndex,t):null;
    a.native.paint({x,y,lean,walk,expression,grips,quietHands,gazeY},t,word,still);
    if(mission===59&&a.id==='farmer'&&this.scene.id==='market'&&u<.62){const hand=a.root.querySelector('[data-hand="art-farmer-right"]');if(hand&&hand.getScreenCTM()&&this.svg.getScreenCTM()){const pt=new DOMPoint(0,Number(hand.dataset.gripY)||0).matrixTransform(hand.getScreenCTM()).matrixTransform(this.svg.getScreenCTM().inverse());eggHand={x:pt.x,y:pt.y-9};}}
   }else if(a.species==='monkey'){
    const m=window.UmtoMacaque;
    m.view(a.root,true);m.frontPose(a.root,linked?'sit':(action==='wave'||action==='swim'||dance)&&moving?'wave':talk?'talk':'idle',still?0:t);
    if(mission===63&&this.scene.id==='monkey'&&moving&&!still){const q=Math.sin(r*4*Math.PI);tx(a.root,'rotate('+(q*3)+' 0 0)');}else tx(a.root,'');
    if(linked&&a.root.querySelector('[data-front-mouth]'))attr(a.root.querySelector('[data-front-mouth]'),'opacity',opening>.06?1:0);
   }else if(a.species==='goose'){
    const qs=v=>a.root.querySelector(v),fly=action==='fly',air=fly?windowed(r,0,.16,.80,1):0;
    const flap=still?0:Math.sin(t/108)*air,walk=mode==='walk',sit=this.scene.id==='nest'?1-z(u,.10,.26):0;
    const nod=still?0:Math.sin(walk?cycle*Math.PI*2:t/610)*(walk?4:1.4);
    const hx=L(66,88,air)+nod,hy=L(-137,-111,air)+sit*17;
    const neck='M35 -64 C'+(58+air*8)+' -78 '+(39+air*21)+' '+(hy+26)+' '+hx+' '+hy;
    attr(qs('[data-neck="edge"]'),'d',neck);attr(qs('[data-neck="fill"]'),'d',neck);
    tx(a.root,'translate(0 '+(sit*15)+')');
    tx(qs('[data-head]'),'translate('+hx+' '+hy+') rotate('+(air*-7+nod)+')');
    tx(qs('[data-jaw]'),'rotate('+(opening*17)+' 18 1)');
    tx(qs('[data-wing="near"]'),'translate(14 -74) rotate('+(L(-8,0,air)+flap*59)+') scale('+L(.70,1.17,air)+' '+L(.63,1.23,air)+') translate(-14 74)');
    tx(qs('[data-wing="far"]'),'translate(10 -80) rotate('+(L(-5,0,air)-flap*49)+') scale('+L(.69,1.04,air)+' '+L(.58,1.12,air)+') translate(-10 80)');
    attr(qs('[data-feet]'),'opacity',1-sit*.85);
    tx(qs('[data-feet]'),'translate('+(-air*19)+' '+(-air*30)+') rotate('+(-air*20)+' 0 -35)');
    const blink=!still&&(t+1200)%4200>4050;attr(qs('[data-eye]'),'opacity',blink?0:1);attr(qs('[data-glint]'),'opacity',blink?0:1);attr(qs('[data-lid]'),'opacity',blink?1:0);
    const legs=[...qs('[data-feet]').children],bodyFeet=walk&&!still?feet(start,end,r,scale,face,[['a',-17,0,.05],['b',14,0,.52]],Math.max(16,scale*42)):{};
    for(const [i,key,rest] of [[0,'a',-17],[1,'b',14]]){
      const f=bodyFeet[key]||{x:rest,y:0};
      attr(legs[i],'d','M'+(rest-5)+' -43 Q'+(f.x-4)+' -17 '+(f.x-4)+' '+(f.y-7)+' L'+(f.x+16)+' '+(f.y-3)+' Q'+(f.x+18)+' '+f.y+' '+(f.x+8)+' '+f.y+' H'+(f.x-8)+' Q'+(f.x-13)+' '+(f.y-2)+' '+(f.x-9)+' '+(f.y-8)+' L'+(rest-11)+' -43Z');
    }
   }else if(a.species==='donkey'){
    let f=mode==='walk'?feet(start,end,r,scale,face,donkey):null;
    if(ford){
      if(ford.step<1)f=feet([462,609],[ford.approach,609],ford.step,scale,face,donkey);
      else if(ford.leave>0)f=feet([ford.approach+ford.slide,609],[ford.bank,609],ford.leave,scale,face,donkey);
      else if(ford.drop>.02)f=Object.fromEntries(donkey.map(([id,px,py])=>[id,{x:px+(id.startsWith('front')?-14:13)*ford.drop,y:py-32*ford.drop,lift:32*ford.drop}]));
      if(ford.accident&&t>=ford.reach&&t<ford.start+240){
        f??={};
        f['front-near']={x:44+18*C((t-ford.reach)/380),y:0,lift:0};
      }
    }
    const o={feet:f,opening,cycle};window.UmtoDonkeyRig.apply(a.p,a.root,mode,t,o);
    donkeyPose=window.UmtoDonkeyRig.pose(mode,t,o);
   }else if(a.species==='fox'){
    window.UmtoAnimalRigs.fox(a.p,a.root,mode,t,{feet:snag?snag.feet:mode==='walk'?feet(start,end,r,scale,face,fox,48):null,cycle,still});
    const hidden=snag?snag.shortTail:block.tail===false&&a.id==='fox'&&(this.scene.id!=='hedge'||u>.52);attr(a.p['fox-tail'],'opacity',hidden?0:1);
    if(mission===60&&a.id==='fox'){
     if(!a.stump){a.stump=document.createElementNS(this.svg.namespaceURI,'path');a.stump.setAttribute('d','M-85-104Q-106-112-120-101Q-129-91-116-82Q-106-77-94-83L-81-91Z');a.stump.setAttribute('fill',a.p['fox-tail'].querySelector('path')?.getAttribute('fill')||'#c8844c');a.stump.setAttribute('stroke','#a45f39');a.stump.setAttribute('stroke-width','2.5');a.root.prepend(a.stump);}
     attr(a.stump,'opacity',hidden?1:0);
     if(snag){
      // The tail tip is fixed in world coordinates throughout the tugging.
      tx(a.p['fox-tail'],snag.caught?'translate(-83 -90) scale('+snag.tailStretch+' 1) translate(83 90)':'rotate('+snag.tailAngle+' -83 -89)');
      tx(a.p['fox-head'],'translate(42 -124) rotate('+snag.head+')');
      tx(a.p['fox-ears'],'rotate('+snag.ears+' -6 -44)');
      tx(a.p['fox-brow'],'rotate('+(snag.caught?11:snag.shortTail?7:0)+' 39 -31)');
      tx(a.p['fox-jaw'],'rotate('+(snag.gasp*9)+' 33 12)');
      tx(a.p['fox-mouth'],'translate(0 12) scale(1 '+(.22+snag.gasp*.8)+') translate(0 -12)');
      attr(a.p['fox-mouth'],'opacity',snag.gasp>.03?1:0);
     }else if(hidden&&['hiding','honesty'].includes(this.scene.id)){
      tx(a.p['fox-head'],'translate(42 -124) rotate(7)');tx(a.p['fox-ears'],'rotate(-8 -6 -44)');
     }
    }
    if(mission===64&&a.id==='fox'){if(inWater>0.01){attr(a.root,'clip-path','url(#lp064-swim-cut)');attr(this.swimClip,'height',400-52*inWater);}else a.root.removeAttribute('clip-path');}
    if(talk&&mode!=='talk'){tx(a.p['fox-jaw'],'rotate('+(opening*6)+' 33 12)');tx(a.p['fox-mouth'],'translate(0 12) scale(1 '+(.22+opening*.8)+') translate(0 -12)');attr(a.p['fox-mouth'],'opacity',1);}
   }else if(globals[a.species]&&window[globals[a.species]]){
    const g=window[globals[a.species]];
    if(g.pose){
     const clock=mode==='walk'&&a.species==='jackdaw'?cycle*960:t;
     const options={still,cycle,opening:talk?opening:undefined,...(block.strike&&a.species==='heron'?{fish:z(u,block.strike[0],block.strike[1])*(1-z(u,block.strike[1],block.strike[2]))}:{}),air:action==='fly'?windowed(r,0,.15,.82,1):undefined};
     if(jack&&a.id==='jackdaw')Object.assign(options,jack);
     if(wader)Object.assign(options,{fish:wader.neck,pitch:wader.pitch,feet:wader.feet,opening:Math.max(talk?opening:0,wader.open)});
     if(waterFish)Object.assign(options,{heading:waterFish.heading,strength:waterFish.strength,phase:t/760*Math.PI*2,opening:undefined});
     if(shelter)Object.assign(options,{feet:shelter.feet,defense:shelter.defense,rest:shelter.rest,headTilt:shelter.headTilt,opening:talk?opening:0});
     const rigPose=g.pose(a.p,wader&&!wader.walk&&!talk&&wader.neck>.02?'fish':block.strike&&a.species==='heron'?'fish':mode,clock,options);
     if(wader)heronPose=rigPose;
     if(mission===66&&a.id==='mole'&&['guess','smell','admit'].includes(this.scene.id)){const w=windowed(u,.34,.46,.74,.88);if(w>.01){const h=a.p['mole-head'];const nod=this.scene.id==='smell'?11:5;tx(h,'translate(53 -46) rotate('+(w*nod)+' -10 4)');if(this.scene.id==='smell')tx(a.p['mole-nose'],'translate('+(1.2*w*Math.sin(t/135))+' 0)');}}}
    else if(g.apply)g.apply(a.p,a.root,mode,t);
    else throw Error('No rig method '+a.species);
   }else if(window.UmtoAnimalRigs[a.species]){
    window.UmtoAnimalRigs[a.species](a.p,a.root,mode,shelter?t:(['walk','slither'].includes(mode)?cycle*(a.species==='snake'?680:930):t),shelter?{phase:shelter.phase,amplitude:shelter.amplitude,raise:shelter.raise,recoil:shelter.recoil,opening:talk?opening:0}:{});
   }else throw Error('Unknown stage rig '+a.species);
   if(a.species==='fox'&&mode==='rest'){tx(a.root,'scale(1 .73)');}else if(a.species==='fox')tx(a.root,'translate(0 0)');
   let angle=0;const rear=block.rear?.[id];if(rear){angle=rear[3]*z(u,rear[0],rear[1])*(1-z(u,rear[1],rear[2]));if(a.species==='camel'){const h=-76*face*scale,rad=angle*Math.PI/180;x+=h*(1-Math.cos(rad));y-=h*Math.sin(rad);}else y+=Math.abs(angle)*.75;}if(action==='slip')angle=ford?.angle??face*19*dip;if(action==='dive')angle=face*10*Math.sin(Math.PI*r);if(waterFish)angle=waterFish.tilt;
   if(!a.native)tx(a.world,'translate('+x+' '+y+') rotate('+angle+') scale('+(face*scale*(shelter?.width??1))+' '+scale+')');
   if(a.shadow){const w={goose:72,jackdaw:54,peacock:76,heron:43,camel:105,monkey:55,fox:100,hedgehog:67,porcupine:84,snake:105,mole:68,snail:42,human:49,lion:103,fish:0}[a.species]||45;const flight=action==='fly'?windowed(r,0,.12,.80,1):0;attr(a.shadow,'cx',x);attr(a.shadow,'cy',(shelter?y:L(start[1],end[1],r))+2);attr(a.shadow,'rx',w*scale*(1+flight*.34));attr(a.shadow,'ry',Math.max(3,9*scale));attr(a.shadow,'opacity',a.species==='fish'||inWater>.4?0:wader?.wet>.01?.26*(1-wader.wet):L(.38,.04,flight));}
   if(waterFish)attr(a.world,'opacity',.96*fishVisibility(waterFish.depth));else if(pond&&a.id==='snail'&&this.scene.id==='snail')attr(a.world,'opacity',1-pond.heron.capture);else attr(a.world,'opacity',1);
   sample[id]={x,y,mode,face,scale,angle,...(a.native?{studioPreset:a.root.dataset.studioPreset}:{})};
  }
  if(window.LittlePanthFord)window.LittlePanthFord.paint(this.svg,this.scene,t,sample.donkey,donkeyPose);
  for(const prop of data.props){
   const g=this.svg.querySelector('#prop-'+prop.id),kv=block.p?.[prop.id];if(window.LittlePanthFord&&['salt','sponges','burst'].includes(prop.id)){attr(g,'display','none');continue;}attr(g,'display',kv?'inline':'none');if(!kv)continue;
   const [a,b,f0=.0,f1=1,baseScale=1,action='',glue]=kv, q=z(u,f0,f1);
   let x=L(a[0],b[0],q),y=L(a[1],b[1],q),scale=baseScale,angle=L(a[2]||0,b[2]||0,q),opacity=L(a[3]??1,b[3]??1,q);
   if(glue&&sample[glue]){const m=sample[glue];x=m.x+x*m.face*m.scale;y=m.y+y*m.scale;scale*=m.scale;angle+=m.angle;}
   if(action==='splash'){const e=At(u,f0,f1);opacity=Math.sin(Math.PI*e);scale*=.4+e*1.2;}
   if(action==='shrink')scale*=L(1,.58,q);
   if(action==='swell')scale*=L(.79,1.31,q);
   if(action==='float'&&!still)y+=Math.sin(now*2)*4;
   if(mission===59&&this.scene.id==='market'&&prop.id==='egg'&&eggHand){const w=z(u,.56,.62);x=L(eggHand.x,b[0],w);y=L(eggHand.y,b[1],w);}
   if(mission===64&&this.scene.id==='current'&&prop.id==='foam'&&sample.fox){x=sample.fox.x;y=sample.fox.y-44*sample.fox.scale;opacity=(1-z(u,.66,.80))*z(u,.13,.24)*.66;scale=.9;}
   if(mission===65&&prop.id==='storm'&&!still){y=(t/16)%45-23;opacity=.65;}
   if(action==='drift'&&!still){x+=Math.sin(now)*5;y+=Math.sin(now*2)*5;}
   tx(g,'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')');attr(g,'opacity',opacity);
  }
  if(jack){
   const fan=borrowedFrame(this.scene,t,sample.jackdaw,still),layer=this.svg.querySelector('#lp061-borrowed-fan');
   attr(layer,'display',fan.length?'inline':'none');
   for(let i=0;i<5;i++){const el=this.svg.querySelector('#lp061-borrowed-'+i),v=fan[i];attr(el,'opacity',v?.opacity??0);if(v){tx(el,'translate('+v.x+' '+v.y+') rotate('+v.angle+') scale('+v.k+')');attr(el,'data-feather-state',v.state);}}
  }
  if(pond){
   const h=pond.heron,el=this.svg.querySelector('#lp062-wade');tx(el,'translate('+h.x+' '+(h.y-10)+') scale('+(1+(still?0:.10*Math.sin(t/220))*Number(h.walk))+')');attr(el,'opacity',h.wet*.93);
   for(const id of ['little','large']){const f=pond.fish[id],wake=this.svg.querySelector('#lp062-wake-'+id);attr(wake,'opacity',f?.depth<.20?L(.65,0,f.depth/.20):0);if(f)tx(wake,'translate('+f.x+' '+(f.y-10)+') rotate('+(f.heading*180/Math.PI)+') scale('+Math.max(.58,f.k*2.4)+')');}
   const ring=this.svg.querySelector('#lp062-bill-ring');const tip=heronPose?.tip;
   attr(ring,'opacity',tip&&h.wet>.5&&h.neck>.70?Math.max(0,1-Math.abs(h.y+.94*tip.y-(h.y-10))/25)*.42:0);
   if(tip)tx(ring,'translate('+(h.x+.94*tip.x)+' '+(h.y+.94*tip.y)+')');
  }
  if(school){
   const e=this.svg.querySelector('#lp062-sun');tx(e,'translate('+school.sun.x+' '+school.sun.y+')');
   attr(this.svg.querySelector('#lp062-reflection'),'opacity',school.sun.glare*.86);
   for(let i=0;i<school.fish.length;i++){
    const f=school.fish[i],el=this.svg.querySelector('#lp062-fish-'+i);
    tx(el,'translate('+f.x+' '+f.y+') rotate('+f.pitch+') scale('+(f.heading*f.k)+' '+f.k+')');
    attr(el,'opacity',f.opacity);attr(el,'data-depth',f.depth.toFixed(3));
    tx(this.svg.querySelector('#lp062-fish-tail-'+i),'translate(-21 0) rotate('+f.tail+') translate(21 0)');
   }
  }
  if(cave){
   const fx=this.svg.querySelector('#lp065-weather');attr(fx,'display',cave.rain>.001?'inline':'none');attr(fx,'opacity',cave.rain);
   attr(this.svg.querySelector('#lp065-refuge-house'),'display',cave.refuge?'inline':'none');
   attr(this.svg.querySelector('#lp065-roof-edge'),'display','inline');
   for(let layer=0;layer<3;layer++)for(let i=0;i<[72,54,36][layer];i++){
    const r=rainFrame(t,still,cave.rain,layer,i);tx(this.svg.querySelector('#lp065-rain-'+layer+'-'+i),'translate('+r.x+' '+r.y+')');
   }
   for(let i=0;i<14;i++){
    const p=((i*.173+(still?0:t/(720+i*27)))%1+1)%1,e=this.svg.querySelector('#lp065-ripple-'+i);
    const x=790+(i*83)%455,y=610+(i*29)%75,k=.18+p*1.15;
    tx(e,'translate('+x+' '+y+') scale('+k+' '+k+')');attr(e,'opacity',Math.sin(Math.PI*p)*.70);
   }
  }
  if(mission===60){
   const bg=this.svg.querySelector('#lp060-snag-back'),fg=this.svg.querySelector('#lp060-snag-front');
   attr(bg,'display',snagFrame?'inline':'none');attr(fg,'display',snagFrame?'inline':'none');
   if(snagFrame){
    attr(this.svg.querySelector('#lp060-snag-loop'),'opacity',snagFrame.loop);
    attr(this.svg.querySelector('#lp060-tail-left'),'opacity',snagFrame.leftTail);
    tx(this.svg.querySelector('#lp060-snag-leaves'),'translate('+snagFrame.rustle+' 0)');
    attr(this.svg.querySelector('#lp060-snag-dust'),'opacity',snagFrame.dust);
   }
  }
  const sky=this.svg.querySelector('#mood');if(sky)attr(sky,'opacity',block.mood||0);
  const set=block.shots;let i=0;while(i+1<set.length&&u>=set[i+1][0])i++;
  const [at,cx,cy,w]=set[i],prev=set[Math.max(0,i-1)],q=i?z(u,at,Math.min(at+.16,set[i+1]?.[0]??1)):1;
  let shot=still?{focus:{x:640,y:360},width:1280,preset:'wide',cut:true}:{focus:{x:L(prev[1],cx,q),y:L(prev[2],cy,q)},width:L(prev[3],w,q),preset:i===0?'establishing':i%2?'follow':'two-shot',cut:true};
  if(fordFrame&&!still){const reveal=z(t,fordFrame.reach-1100,fordFrame.start),wide=z(t,fordFrame.rise,fordFrame.rise+1100);const closeness=reveal*(1-wide);shot={focus:{x:L(590,611,closeness),y:L(438,522,closeness)},width:L(1240,673,closeness),preset:'follow',cut:true};}
  if(snagFrame&&!still)shot=snagFrame.camera;
  const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
  this.last={scene:this.scene.id,shotIndex:i,actors:sample,ford:fordFrame,...(snagFrame?{snag:snagFrame}:{}),...(pond?{pond,heronPose,school}:{}),...(cave?{cave}:{}),...(jack?{borrowed:borrowedFrame(this.scene,t,sample.jackdaw,still)}:{}),camera:{...shot,viewBox:[...this.camera.current]},animalLibrary:true};
  Object.assign(this.svg.dataset,{scene:this.scene.id,animalRig:'umto-library',shot:String(i),qualityPass:mission===60?'060-tail-contact-v2':mission===61?'061-feather-fan-v3':mission===62?'062-school-depth-v5':mission===65?'065-narrow-shelter-v5':'059-066-v1',...(mission===60?{snagPhase:snagFrame?.phase||'none'}:{})});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor,prepare};
})();

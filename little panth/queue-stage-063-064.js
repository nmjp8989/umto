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
  K('depth',[.12,620,466,1150],[.44,755,492,1000],[.82,690,467,1180]);
  A('snail','heron',410,586,440,635,.04,.17,'walk',1);I('snail','snail',628,618,-1);P('snail','shore',628,636,.50);delete D.snail.windows;delete D.snail.strike;delete D.snail.hold.heron;
  K('snail',[.12,506,477,950],[.32,565,515,750],[.62,560,490,850]);
  I('lesson','heron',440,635,1);I('lesson','little',913,519,1);I('lesson','large',1004,542,-1);P('lesson','shore',628,636,.50);
  K('lesson',[.14,650,476,1190],[.52,775,490,1140],[.85,640,410,1280]);
 }else if(mission===63){
  scales({monkey:1.25,camel:1.02,host:.76});
  const setup=(s)=>{I(s,'camel',235,618,1);I(s,'host',1025,597,1);I(s,'monkey',600,585,1);P(s,'table',1190,632,.72);P(s,'plate',1190,586,.70);delete D[s].rear;delete D[s].dance;};
  for(const s of ['feast','monkey','camel','stumble','leave','lesson'])setup(s);
  P('feast','stage',610,616,1.65);P('monkey','stage',610,616,1.65);
  for(const s of ['camel','stumble','leave','lesson'])delete D[s].p.stage;
  K('feast',[.12,640,425,1220],[.49,731,458,1100],[.82,640,426,1230]);
  K('monkey',[.10,608,500,860],[.34,610,500,690],[.65,610,500,760],[.84,560,462,1150]);
  K('camel',[.12,455,430,1050],[.38,603,445,1010],[.75,650,435,1120]);
  K('stumble',[.12,750,443,1110],[.40,789,454,1070],[.77,839,470,1040]);
  K('leave',[.12,675,453,1220],[.43,507,452,1050],[.77,400,440,960]);
  K('lesson',[.12,540,430,1200],[.48,610,422,1260],[.83,640,390,1280]);
 }else if(mission===64){
  scales({fox:.89,hedgehog:.62});
  I('current','fox',885,638,-1);delete D.current.a.hedgehog;delete D.current.p.rock;delete D.current.p.foam;
  K('current',[.12,804,490,1090],[.39,690,526,940],[.73,493,537,810],[.90,405,531,790]);
  for(const s of ['flies','offer','think','wait','lesson']){
   I(s,'fox',405,638,-1);I(s,'hedgehog',160,640,1);delete D[s].hold.fox;
   if(D[s].p.fleas)D[s].p.fleas=[[-43,-80,0,1],[-43,-80,0,1],0,1,.70,'','fox'];
   delete D[s].p.rock;
   K(s,[.12,310,532,750],[.43,306,550,650],[.80,316,543,760]);
  }
  delete D.flies.a.hedgehog;
  K('flies',[.12,392,535,710],[.43,403,548,640],[.80,390,540,720]);
  K('lesson',[.12,306,534,780],[.48,390,493,990],[.85,640,410,1280]);
 }else if(mission===65){
  scales({snake:.89,second:.72,guest:.89});
  I('rain','snake',269,631,1);I('rain','second',455,631,1);A('rain','guest',934,631,699,631,.14,.80,'walk',-1);
  K('rain',[.12,625,512,1100],[.44,628,533,930]);
  I('welcome','snake',378,632,1);I('welcome','second',202,632,1);A('welcome','guest',808,632,627,632,.18,.68,'walk',-1);delete D.welcome.p.mouth;
  K('welcome',[.12,515,532,1000],[.43,512,550,830]);
  A('cramped','snake',361,633,225,633,.22,.54,'slither',-1);I('cramped','guest',581,633,-1);A('cramped','second',802,633,953,633,.25,.61,'slither',1);delete D.cramped.p.mouth;
  K('cramped',[.12,593,531,1100],[.44,592,547,1000]);
  I('request','snake',362,632,1);I('request','guest',650,632,-1);I('request','second',170,632,1);delete D.request.p.mouth;
  K('request',[.12,492,534,1000],[.45,500,551,850]);
  A('leave','snake',430,630,845,630,.12,.88,'slither',1);A('leave','second',236,635,650,635,.24,.94,'slither',1);I('leave','guest',160,626,-1);P('leave','refuge',951,600,1.19);
  K('leave',[.12,535,530,1100],[.44,729,530,1100],[.80,853,525,1000]);
  I('lesson','snake',952,630,1);I('lesson','second',752,635,1);I('lesson','guest',178,626,1);P('lesson','refuge',951,600,1.19);
  K('lesson',[.12,690,515,1240],[.43,843,530,1000],[.83,640,410,1280]);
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
 const swim=(name,x,y,heading,k,strength,depth=0)=>fish[name]={x,y,heading,k,strength,depth,tilt:still?0:Math.sin(t/330+(name==='large'?1.5:0))*1.2};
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
  const a=q(0,.48,.98),b=q(0,.43,.96);
  neck=.26*w(0,.48,.67,.91,1);pitch=neck*50;
  swim('little',L(662,936,a)+drift(1020,4),L(565,512,a)+drift(490,2),0,L(.24,.21,a),.82+.48*bell(a),a);
  swim('large',L(759,1002,b)+drift(1150,3),L(579,541,b)+drift(510,2),0,L(.40,.34,b),.82+.50*bell(b),b);
 }else if(id==='snail'){
  step=q(0,.02,.28);hx=L(410,440,step);hy=L(586,635,step);walk=step>0&&step<1;wet=1-S(At(step,.15,.64));
  if(walk)footMap=feet([410,586],[440,635],step,.94,1,heronFeet,40);
  const reach=q(0,.38,.73),lift=q(0,.81,.99);
  neck=.91*reach*(1-lift);pitch=L(neck*54,50,reach*(1-lift));
  open=.88*w(0,.64,.73,.76,.84);capture=q(0,.755,.795);
 }else if(id==='lesson'){
  hx=440;hy=635;wet=0;
  swim('little',913+drift(1250,10),519+drift(560,2),0,.21,.65,1);
  swim('large',1004+drift(1350,7),542+drift(650,2),Math.PI,.34,.68,1);
 }
 return {heron:{x:hx,y:hy,walk,feet:footMap,neck,pitch,open,wet,capture,step},fish,u};
}


/* 063/064: authored locomotion. Each stance paw keeps a world-space
   anchor; each swing ends before the next stride starts, including the
   final step. This avoids the old time-based slide and endpoint snap. */
const camelLegs=[['hind-far',-54,-5,.46],['front-far',46,-5,.60],['hind-near',-76,0,0],['front-near',70,0,.17]];
const lionLegs=[['hind-far',112,20,.45],['front-far',-38,21,.20],['hind-near',108,28,0],['front-near',-108,28,.61]];
const hedgeLegs=[['hind-far',-43,-3,.48],['front-far',24,-3,.24],['hind-near',-54,0,.02],['front-near',39,0,.62]];
function planted(A,B,p,k,face,legs,stride,lift=13){
 const d=abs(A,B),count=Math.max(1,Math.ceil(d/stride)),u=C(p),out={};
 for(const [id,px,py,offset] of legs){
  const phase=u*count,seg=Math.min(count-1,Math.floor(phase)),local=u===1?1:phase-seg;
  const a=Math.min(.64,Math.max(0,offset)),b=a+.34;
  const progress=S(At(local,a,b)),anchor=(seg+progress)/count;
  const raised=(local>a&&local<b)?lift*Math.sin(Math.PI*At(local,a,b)):0;
  out[id]={x:px+(B[0]-A[0])*(anchor-u)/(k*face),y:py+((B[1]-A[1])*(anchor-u)-raised)/k,lift:raised/k,anchor,stance:raised<1e-8};
 }
 return out;
}
const track=(A,B,p,k,face,legs,stride,lift)=>({x:L(A[0],B[0],p),y:L(A[1],B[1],p),face,walk:p>0&&p<1,feet:planted(A,B,p,k,face,legs,stride,lift),distance:abs(A,B)*p});
function monkeyDance(s,t,still){
 const q=(a,b)=>cue(s,t,0,a,b),f={x:600,y:585,groundY:585,face:1,walk:false,left:0,right:0,crouch:0,bow:0,lean:0,leftLift:0,rightLift:0,turn:0,leftFoot:-18,rightFoot:18,distance:0};
 if(s.id==='monkey'){
  const p1=At(t,lineCue(s,0,.16),lineCue(s,0,.33)),p2=At(t,lineCue(s,0,.42),lineCue(s,0,.58));
  const h1=Math.sin(Math.PI*p1),h2=Math.sin(Math.PI*p2);
  f.x=578+44*S(p1)-26*S(p2);f.y-=still?0:31*h1+23*h2;
  f.crouch=.87*q(.08,.16)*(1-q(.16,.23))+.72*q(.29,.33)*(1-q(.33,.39))+.72*q(.36,.42)*(1-q(.42,.48))+.58*q(.55,.58)*(1-q(.58,.64));
  f.left=.90*h1+.40*h2+.54*q(.62,.68)*(1-q(.76,.83));
  f.right=.45*h1+.93*h2+.54*q(.62,.68)*(1-q(.76,.83));
  f.lean=.55*h1-.55*h2;f.leftLift=still?0:8*h2;f.rightLift=still?0:8*h1;
  f.turn=still?0:.27*Math.sin(Math.PI*q(.59,.76));f.bow=q(.79,.87)*(1-q(.94,.99));
  f.leftFoot=-18-4*(h1+h2);f.rightFoot=18+4*(h1+h2);
  f.distance=44*S(p1)+26*S(p2);return f;
 }
 if(s.id==='feast'){f.x=590;f.right=.40*cue(s,t,1,.18,.40)*(1-cue(s,t,1,.60,.90));f.bow=.2*cue(s,t,1,.60,.84);}
 else{
  // The monkey clears the dance circle upstage instead of sharing the camel's path.
  const A=s.id==='camel'?[600,585]:s.id==='leave'?[385,530]:s.id==='lesson'?[610,618]:[385,530];
  const B=s.id==='camel'?[385,530]:s.id==='leave'?[610,618]:A;
  const p=s.id==='camel'?q(.00,.40):s.id==='leave'?q(.72,.99):0;
  f.x=L(A[0],B[0],p);f.y=f.groundY=L(A[1],B[1],p);
  f.walk=p>0&&p<1&&abs(A,B)>0;f.distance=abs(A,B)*p;
  if(f.walk){const ft=planted(A,B,p,1.25,1,[['left',-18,0,.04],['right',18,0,.53]],37,9);
   f.leftFoot=ft.left.x;f.rightFoot=ft.right.x;f.leftLift=-ft.left.y;f.rightLift=-ft.right.y;f.lean=.21*Math.sin(p*8*Math.PI);f.left=.18+.18*Math.sin(p*8*Math.PI);f.right=.18-.18*Math.sin(p*8*Math.PI);}
  if(s.id==='stumble'){const alarm=q(.25,.44)*(1-q(.62,.85));f.left=Math.max(f.left,alarm*.7);f.right=Math.max(f.right,alarm*.86);f.crouch=alarm*.55;}
 }
 return f;
}
function celebration(s,t,still){
 const q=(i,a,b)=>cue(s,t,i,a,b),id=s.id;
 const monkey=monkeyDance(s,t,still);
 let camel={x:235,y:618,face:1,walk:false,feet:{},distance:0,angle:0,headTilt:0,rear:0,groundY:618};
 let host={x:1025,y:618-28*.76,face:1,walk:false,feet:{},distance:0,angle:0,headTilt:0,groundY:618};
 const moveCamel=(A,B,p,face=1)=>Object.assign(camel,track(A,B,p,1.02,face,camelLegs,60,15));
 if(id==='camel'){
  moveCamel([235,618],[610,618],q(0,.04,.53));
  const danceWeight=q(1,.06,.22)*(1-q(1,.82,.99)),beat=still?0:Math.sin((t-lineCue(s,1,0))/390);camel.danceSwing=danceWeight*beat;
  camel.rear=q(0,.58,.91)*(.90-.12*danceWeight*(.5+.5*beat));camel.headTilt=camel.rear*8+camel.danceSwing*4;
 }else if(id==='stumble'){
  moveCamel([610,618],[768,618],q(0,.13,.44));
  camel.rear=.90*(1-q(0,.03,.14))+.78*q(0,.43,.59)*(1-q(0,.66,.86));
  camel.reach=q(0,.43,.59)*(1-q(0,.66,.82));
  camel.headTilt=camel.rear*8;
  const p=q(0,.57,.84);Object.assign(host,track([1025,618-28*.76],[1110,618-28*.76],p,.76,1,lionLegs,48,8));
  host.headTilt=-9*q(0,.44,.57)*(1-q(1,.05,.29))+4*q(1,.12,.30)*(1-q(1,.58,.83));
 }else if(id==='leave'){
  moveCamel([768,618],[350,618],q(0,.15,.92),-1);camel.headTilt=5*q(1,.18,.39)*(1-q(1,.73,.99));
  host.x=1110;
 }else if(id==='lesson'){
  moveCamel([350,618],[225,618],q(0,.16,.88),-1);host.x=1110;
 }else{host.headTilt=2*q(1,.15,.30)*(1-q(1,.60,.87));camel.headTilt=id==='monkey'?(-5*q(1,.08,.32)):0;}
 if(camel.rear>.001){
  // Rotate about the planted hind hoof; solve both hind leg endpoints
  // in the rotated local frame so their contact points stay on the floor.
  const angle=-22*camel.rear*camel.face,rad=angle*Math.PI/180,co=Math.cos(rad),si=Math.sin(rad),k=1.02,pivot=-76*camel.face*k,base=camel.x;
  camel.angle=angle;camel.x=base+pivot-co*pivot;camel.y=618-si*pivot;camel.walk=false;
  const out={};
  for(const [key,px,py] of camelLegs){
   if(key.startsWith('hind')){
    const wx=base+px*k*camel.face-camel.x,wy=618+py*k-camel.y;
    out[key]={x:(co*wx+si*wy)/(k*camel.face),y:(-si*wx+co*wy)/k};
   }else{
    const reach=camel.reach||0,near=key==='front-near',dance=(camel.danceSwing||0)*(near?1:-1);
    out[key]={x:px+(near?94:16)*reach-8*camel.rear+16*dance,y:py-56*camel.rear-(near?32:5)*reach-12*dance};
   }
  }
  camel.feet=out;
 }
 return {monkey,camel,host};
}
/* A real water-to-land performance: swimming strokes stay beneath
   a moving waterline, then feet land on the bank before the fox walks. */
function riverPerformance(s,t,still){
 const q=(i,a,b)=>cue(s,t,i,a,b),id=s.id,k=.89;
 let f={x:405,y:638,face:-1,walk:false,feet:{},distance:0,wet:0,cut:0,waterY:586,rest:1,drop:43,head:13,tail:-35,angle:0,phase:0,groundY:638,drips:0};
 let h={x:160,y:640,face:1,walk:false,feet:{},distance:0,groundY:640,headTilt:0};
 if(id==='current'){
  const a=q(0,.02,.93),b=q(1,.00,.36),c=q(1,.36,.65),d=q(1,.65,.89);
  const swimX=L(885,640,a)-105*b,waterY=L(550,564,a)+22*b;
  const climb=c>0,phase=still?0:t/630*Math.PI*2;
  f.phase=phase;f.wet=1-S(c);f.waterY=waterY;f.cut=-96*(1-S(c));
  f.x=climb?L(535,405,c):swimX;f.y=climb?L(586+96*k,638,c):waterY+96*k+(still?0:2.0*Math.sin(phase*2));
  f.walk=climb&&c<1;f.rest=d;f.drop=43*d;f.head=climb?L(-8,13,d):-8+2*Math.sin(phase);
  f.tail=L(-8,-35,d);f.groundY=climb?L(671.44,638,c):f.y;
  f.distance=350+130*c;
  const swimFeet={};for(const [i,[name,px,py]] of fox.entries()){
   const beat=phase+(i%2)*Math.PI+(i>1?.7:0);swimFeet[name]={x:px+20*Math.sin(beat),y:py-32-14*Math.cos(beat),lift:0};}
  const bankFeet=planted([535,586+96*k],[405,638],c,k,-1,fox,40,11);
  const blend=S(At(c,.05,.30));
  for(const [name,px,py] of fox){
   const a=swimFeet[name],b=bankFeet[name];
   f.feet[name]={x:L(a.x,b.x,blend),y:L(a.y,b.y,blend)-f.drop,lift:L(a.lift,b.lift,blend)};
  }
  if(c>=1)for(const [name,px,py] of fox)f.feet[name]={x:px+(name.startsWith('front')?8*d:4*d),y:py-f.drop,lift:0};
  f.drips=windowed(c,.18,.45,.85,1);return {fox:f,hedgehog:h};
 }
 // Resting body lowers toward its anchored paws rather than flattening
 // the whole drawing; the final scene shows a proper rise and walk.
 if(id==='lesson'){
  f.rest=1-q(0,.05,.30);f.drop=43*f.rest;f.head=13*f.rest;f.tail=-35*f.rest;
  const p=q(0,.35,.86);Object.assign(f,track([405,638],[365,638],p,k,-1,fox,34,10));
  for(const [name,px,py] of fox){const a=f.feet[name];a.y-=f.drop;if(!f.walk)a.x+=name.startsWith('front')?8*f.rest:4*f.rest;}
  Object.assign(h,track([160,640],[118,640],q(0,.38,.90),.62,-1,hedgeLegs,19,4));
 }else{
  for(const [name,px,py] of fox)f.feet[name]={x:px+(name.startsWith('front')?8:4),y:py-f.drop,lift:0};
  if(id==='offer')Object.assign(h,track([80,640],[160,640],q(0,.08,.76),.62,1,hedgeLegs,18,4));
  if(id==='think')h.headTilt=9*q(1,.07,.29)*(1-q(1,.58,.89));
  if(id==='wait')h.headTilt=4*q(0,.22,.52);
 }
 return {fox:f,hedgehog:h};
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
  const party=mission===63?celebration(this.scene,t,still):null,river=mission===64?riverPerformance(this.scene,t,still):null;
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
   const motion=party?.[id]||river?.[id];
   if(motion){x=motion.x;y=motion.y;face=motion.face;moving=motion.walk;}
   if(!waterFish&&(action==='swim'||action==='carry')){y+=still?0:Math.sin(now*2.2)*2;}
   if(mission===59&&a.id==='goose'&&['lesson'].includes(this.scene.id))scale*=.78;
   if(mission===59&&a.id==='goose'&&this.scene.id==='escape')scale*=L(1,.78,r);
   const inWater=river&&id==='fox'?river.fox.wet:0;
   let dip=action==='slip'&&moving?Math.sin(Math.PI*At(u,.29,.59))**2:0;if(dip)y+=38*dip;
   const ford=a.species==='donkey'?window.LittlePanthFord?.motion(this.scene,t):null;
   if(ford){x=ford.x;y=ford.y;dip=ford.drop;moving=ford.moving;fordFrame=ford;}
   const dance=block.dance?.[id];if(dance&&moving&&!still)y-=20*Math.sin(r*dance*Math.PI)**2;
   const linked=block.attach?.[id];
   if(linked){const target=sample[linked[0]];if(!target)throw Error('Rider must follow carrier in actor order');
     const q=z(u,linked[3]??0,linked[4]??.001);x=L(x,target.x+linked[1]*target.face,q);y=L(y,target.y+linked[2],q); }
   const talk=active===(a.voice??a.id),air=['fly','jump','swim','carry','slip'].includes(action)&&moving;
   let mode=moving?({jump:'run',carry:'swim',slip:'walk'}[action]||action):(talk?'talk':(block.hold?.[id]||'idle'));
   if(mode==='walk'&&a.species==='snake')mode='slither';
   if(jack&&a.id==='jackdaw'&&!moving&&jack.peck>.02)mode='peck';
   if(waterFish)mode='swim';if(wader&&wader.walk)mode='walk';
   if(motion){mode=motion.walk?'walk':talk?'talk':'idle';if(river&&id==='fox'){if(inWater>.25)mode='swim';else if(motion.rest>.5&&!moving)mode='rest';}}
   if(mission===62&&a.species==='fish'&&['lesson','depth'].includes(this.scene.id)&&!moving)mode='swim';
   const cycle=gait(a.species,motion?.distance??(snag?snag.distance:r*abs(start,end)),scale,action), opening=talk?(still?.24:Math.max(0,.67*Math.sin(t/89)+.33*Math.sin(t/41))**1.2):0;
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
    if(party){m.dancePose(a.root,party.monkey,t,still);}else{m.view(a.root,true);m.frontPose(a.root,linked?'sit':(action==='wave'||action==='swim'||dance)&&moving?'wave':talk?'talk':'idle',still?0:t);tx(a.root,'');}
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
    window.UmtoAnimalRigs.fox(a.p,a.root,mode,t,{feet:river?river.fox.feet:snag?snag.feet:mode==='walk'?feet(start,end,r,scale,face,fox,48):null,cycle,still});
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
    if(river&&a.id==='fox'){
     const f=river.fox;tx(a.root,'translate(0 '+f.drop+')');
     if(f.wet>.001){attr(a.root,'clip-path','url(#lp064-swim-cut)');attr(this.swimClip,'height',400+f.cut-f.drop);}else a.root.removeAttribute('clip-path');
     tx(a.p['fox-head'],'translate(42 -124) rotate('+f.head+')');tx(a.p['fox-tail'],'rotate('+(f.tail+(still?0:Math.sin(t/310)*2))+' -83 -89)');
     tx(a.p['fox-ears'],'rotate('+(-5-f.rest*6)+' -6 -44)');tx(a.p['fox-brow'],'rotate('+(8*f.rest+3*f.wet)+' 39 -31)');
    }
    if(talk&&mode!=='talk'){tx(a.p['fox-jaw'],'rotate('+(opening*6)+' 33 12)');tx(a.p['fox-mouth'],'translate(0 12) scale(1 '+(.22+opening*.8)+') translate(0 -12)');attr(a.p['fox-mouth'],'opacity',1);}
   }else if(globals[a.species]&&window[globals[a.species]]){
    const g=window[globals[a.species]];
    if(g.pose){
     const clock=mode==='walk'&&a.species==='jackdaw'?cycle*960:t;
     const options={still,cycle,opening:talk?opening:undefined,...(block.strike&&a.species==='heron'?{fish:z(u,block.strike[0],block.strike[1])*(1-z(u,block.strike[1],block.strike[2]))}:{}),air:action==='fly'?windowed(r,0,.15,.82,1):undefined};
     if(jack&&a.id==='jackdaw')Object.assign(options,jack);
     if(wader)Object.assign(options,{fish:wader.neck,pitch:wader.pitch,feet:wader.feet,opening:Math.max(talk?opening:0,wader.open)});
     if(waterFish)Object.assign(options,{heading:waterFish.heading,strength:waterFish.strength,phase:t/760*Math.PI*2,opening:undefined});
     if(motion)Object.assign(options,{feet:motion.feet,headTilt:motion.headTilt});
     const rigPose=g.pose(a.p,wader&&!wader.walk&&!talk&&wader.neck>.02?'fish':block.strike&&a.species==='heron'?'fish':mode,clock,options);
     if(wader)heronPose=rigPose;
     if(mission===66&&a.id==='mole'&&['guess','smell','admit'].includes(this.scene.id)){const w=windowed(u,.34,.46,.74,.88);if(w>.01){const h=a.p['mole-head'];const nod=this.scene.id==='smell'?11:5;tx(h,'translate(53 -46) rotate('+(w*nod)+' -10 4)');if(this.scene.id==='smell')tx(a.p['mole-nose'],'translate('+(1.2*w*Math.sin(t/135))+' 0)');}}}
    else if(g.apply)g.apply(a.p,a.root,mode,t,motion?{feet:motion.feet,headTilt:motion.headTilt,opening:talk?opening:0}:{});
    else throw Error('No rig method '+a.species);
   }else if(window.UmtoAnimalRigs[a.species]){
    window.UmtoAnimalRigs[a.species](a.p,a.root,mode,(['walk','slither'].includes(mode)?cycle*(a.species==='snake'?680:930):t));
   }else throw Error('Unknown stage rig '+a.species);
   if(!river){if(a.species==='fox'&&mode==='rest'){tx(a.root,'scale(1 .73)');}else if(a.species==='fox')tx(a.root,'translate(0 0)');}
   let angle=0;const rear=block.rear?.[id];if(rear){angle=rear[3]*z(u,rear[0],rear[1])*(1-z(u,rear[1],rear[2]));if(a.species==='camel'){const h=-76*face*scale,rad=angle*Math.PI/180;x+=h*(1-Math.cos(rad));y-=h*Math.sin(rad);}else y+=Math.abs(angle)*.75;}if(action==='slip')angle=ford?.angle??face*19*dip;if(action==='dive')angle=face*10*Math.sin(Math.PI*r);if(waterFish)angle=waterFish.tilt;if(motion)angle=motion.angle||0;
   if(!a.native)tx(a.world,'translate('+x+' '+y+') rotate('+angle+') scale('+(face*scale)+' '+scale+')');
   if(a.shadow){const w={goose:72,jackdaw:54,peacock:76,heron:43,camel:105,monkey:55,fox:100,hedgehog:67,porcupine:84,snake:105,mole:68,snail:42,human:49,lion:103,fish:0}[a.species]||45;const flight=action==='fly'?windowed(r,0,.12,.80,1):0;attr(a.shadow,'cx',x);attr(a.shadow,'cy',(motion?.groundY??L(start[1],end[1],r))+2);attr(a.shadow,'rx',w*scale*(1+flight*.34));attr(a.shadow,'ry',Math.max(3,9*scale));attr(a.shadow,'opacity',a.species==='fish'||inWater>.4?0:wader?.wet>.01?.26*(1-wader.wet):L(.38,.04,flight));}
   if(waterFish)attr(a.world,'opacity',L(.94,.76,waterFish.depth));else if(pond&&a.id==='snail'&&this.scene.id==='snail')attr(a.world,'opacity',1-pond.heron.capture);else attr(a.world,'opacity',1);
   sample[id]={x,y,mode,face,scale,angle,...(a.native?{studioPreset:a.root.dataset.studioPreset}:{})};
  }
  if(window.LittlePanthFord)window.LittlePanthFord.paint(this.svg,this.scene,t,sample.donkey,donkeyPose);
  for(const prop of data.props){
   const g=this.svg.querySelector('#prop-'+prop.id),kv=block.p?.[prop.id];if(window.LittlePanthFord&&['salt','sponges','burst'].includes(prop.id)){attr(g,'display','none');continue;}attr(g,'display',kv?'inline':'none');if(!kv)continue;
   const [a,b,f0=.0,f1=1,baseScale=1,action='',glue]=kv, q=z(u,f0,f1);
   let x=L(a[0],b[0],q),y=L(a[1],b[1],q),scale=baseScale,angle=L(a[2]||0,b[2]||0,q),opacity=L(a[3]??1,b[3]??1,q);
   if(glue&&sample[glue]){const m=sample[glue];x=m.x+x*m.face*m.scale;y=m.y+y*m.scale;scale*=m.scale;angle+=m.angle;}
   if(river&&prop.id==='fleas'){const f=river.fox;y+=f.drop*.89;const arrive=this.scene.id==='flies'?cue(this.scene,t,0,.22,.57):1,depart=this.scene.id==='wait'?cue(this.scene,t,0,.70,.98):0;opacity=arrive*(1-depart);}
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
  if(river){
   const f=river.fox,active=this.scene.id==='current',fx=this.svg.querySelector('#lp064-river-fx'),drips=this.svg.querySelector('#lp064-bank-drips');
   attr(fx,'display',active?'inline':'none');attr(drips,'display',active&&f.drips>.001?'inline':'none');
   if(active){
    const phase=f.phase,swim=f.wet;
    tx(this.svg.querySelector('#lp064-flow'),'translate('+(still?0:(t/120)%23)+' '+(still?0:(t/95)%27)+')');
    const wake=this.svg.querySelector('#lp064-swim-wake');tx(wake,'translate('+f.x+' '+f.waterY+') scale('+(1+.04*Math.sin(phase))+')');attr(wake,'opacity',swim*.96);
    attr(this.svg.querySelector('#lp064-splash-particles'),'opacity',swim*.84);
    for(let i=0;i<10;i++){const p=((t/(470+i*21)+i*.163)%1+1)%1,e=this.svg.querySelector('#lp064-drop-'+i);attr(e,'cx',f.x-70+i*15+(still?0:p*16));attr(e,'cy',f.waterY-(still?0:24*Math.sin(Math.PI*p)));attr(e,'opacity',(1-p)*.9);}
    attr(this.svg.querySelector('#lp064-wet-paws'),'opacity',swim*.66);
    for(const [i,key] of ['a','b'].entries()){const a=phase+i*Math.PI,px=f.x-50+18*Math.sin(a),py=f.waterY+4+8*Math.cos(a);attr(this.svg.querySelector('#lp064-paddle-'+key),'d','M'+px+' '+py+'q-18 6 -29 1');}
    for(let i=0;i<5;i++){const p=((t/410+i*.23)%1+1)%1,e=this.svg.querySelector('#lp064-bank-drop-'+i);attr(e,'cx',f.x-46+i*24);attr(e,'cy',f.y-35+37*p);attr(e,'opacity',f.drips*(1-p));}
   }
  }
  if(jack){
   const fan=borrowedFrame(this.scene,t,sample.jackdaw,still),layer=this.svg.querySelector('#lp061-borrowed-fan');
   attr(layer,'display',fan.length?'inline':'none');
   for(let i=0;i<5;i++){const el=this.svg.querySelector('#lp061-borrowed-'+i),v=fan[i];attr(el,'opacity',v?.opacity??0);if(v){tx(el,'translate('+v.x+' '+v.y+') rotate('+v.angle+') scale('+v.k+')');attr(el,'data-feather-state',v.state);}}
  }
  if(pond){
   const h=pond.heron,el=this.svg.querySelector('#lp062-wade');tx(el,'translate('+h.x+' '+(h.y-10)+') scale('+(1+(still?0:.10*Math.sin(t/220))*Number(h.walk))+')');attr(el,'opacity',h.wet*.93);
   for(const id of ['little','large']){const f=pond.fish[id],wake=this.svg.querySelector('#lp062-wake-'+id);attr(wake,'opacity',f?L(.65,.12,f.depth):0);if(f)tx(wake,'translate('+f.x+' '+(f.y-10)+') rotate('+(f.heading*180/Math.PI)+') scale('+Math.max(.58,f.k*2.4)+')');}
   const ring=this.svg.querySelector('#lp062-bill-ring');const tip=heronPose?.tip;
   attr(ring,'opacity',tip&&h.wet>.5&&h.neck>.70?Math.max(0,1-Math.abs(h.y+.94*tip.y-(h.y-10))/25)*.42:0);
   if(tip)tx(ring,'translate('+(h.x+.94*tip.x)+' '+(h.y+.94*tip.y)+')');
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
  this.last={scene:this.scene.id,shotIndex:i,actors:sample,ford:fordFrame,...(snagFrame?{snag:snagFrame}:{}),...(pond?{pond,heronPose}:{}),...(party?{party}:{}),...(river?{river}:{}),...(jack?{borrowed:borrowedFrame(this.scene,t,sample.jackdaw,still)}:{}),camera:{...shot,viewBox:[...this.camera.current]},animalLibrary:true};
  Object.assign(this.svg.dataset,{scene:this.scene.id,animalRig:'umto-library',shot:String(i),qualityPass:mission===60?'060-tail-contact-v2':mission===61?'061-feather-fan-v3':mission===62?'062-wading-bill-v3':mission===63?'063-dance-contact-v4':mission===64?'064-swim-contact-v4':'059-066-v1',...(mission===60?{snagPhase:snagFrame?.phase||'none'}:{})});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor,prepare};
})();

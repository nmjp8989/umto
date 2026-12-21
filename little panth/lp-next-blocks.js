window.LPNextBlocks={};
/* Visual blocking for Little Panth 067–071. Ground positions are in 1280×720 world units. */
(() => {
  const a=(kind,id,x,y,toX=x,toY=y,k=1,face=1,action='idle',active=[0,1])=>[kind,id,x,y,toX,toY,k,face,action,active];
  const p=(kind,x,y,toX=x,toY=y,k=1,active=[0,1],opacity=[1,1])=>[kind,x,y,toX,toY,k,active,opacity];
  // Each shot holds an initial clear establishing frame and proceeds to narrower action framing.
  const wide=(cx=640,cy=360)=>[0,cx,cy,1280];
  const cut=(t,cx,cy,w=990)=>[t,cx,cy,w];
  const coast='coast', pool='tidepool', meadow='meadow', spring='spring',
    road='road', stable='stable', coop='coop', palace='palace';
  Object.assign(window.LPNextBlocks,{
    // Keep the fox on dry ground; overlap is reserved for the failed lunge, not the travel.
    67:[
      {bg:pool,actors:[a('crab','crab',273,604,500,604,1.04,1,'walk',[.13,.64])],
       props:[p('rock',698,585,698,585,1.3),p('ripple',234,620,234,620,1.12,[.10,.40],[.62,.20])],
       shots:[wide(),cut(.43,458,487,830)]},
      {bg:coast,actors:[a('crab','crab',423,608,843,589,1,1,'walk',[.23,.86])],
       props:[p('rock',289,606,289,606,1.05)],
       shots:[wide(),cut(.50,673,453,1040)]},
      {bg:meadow,actors:[a('crab','crab',277,605,598,602,1,1,'walk',[.12,.70]),a('fox','fox',1006,593,891,596,1.06,-1,'hide',[.32,.70])],
       props:[p('grass',678,605,678,605,1.22),p('grass',758,613,758,613,.85)],
       shots:[wide(),cut(.52,546,464,937)]},
      {bg:meadow,actors:[a('fox','fox',891,596,765,597,1.08,-1,'walk',[.10,.57]),a('crab','crab',596,602,596,602,1,1,'hide',[.17,.74])],
       props:[p('grass',620,601,620,601,1.02)],shots:[wide(),cut(.54,682,473,900)]},
      {bg:coast,actors:[a('fox','fox',879,600,674,600,.99,-1,'leap',[.40,.65]),a('crab','crab',575,600,312,624,1.03,-1,'swim',[.31,.76])],
       props:[p('rock',564,630,564,630,.8),p('ripple',349,611,349,611,.8,[.72,.98],[0,.55])],
       shots:[wide(),cut(.47,606,456,1120)]},
      {bg:pool,actors:[a('crab','crab',312,624,233,606,1.04,-1,'walk',[.10,.56]),a('fox','fox',1090,595,971,595,.86,-1,'walk',[.05,.28])],
       props:[p('ripple',288,619,234,632,1.15,[.19,.62],[.85,.32]),p('rock',594,596,594,596,1.16)],
       shots:[wide(),cut(.46,629,455,1250)]}
    ],
    68:[
      {bg:spring,actors:[a('eagle','eagle',290,599,532,593,1.10,1,'walk',[.13,.58]),a('snake','snake',838,600,619,597,.94,-1,'walk',[.23,.73])],
       props:[p('rock',911,613,911,613,1.08)],shots:[wide(),cut(.59,588,469,878)]},
      {bg:meadow,actors:[a('eagle','eagle',485,592,741,330,1.08,1,'fly',[.11,.78]),a('snake','snake',514,525,770,263,.70,1,'fly',[.11,.78])],
       shots:[wide(),cut(.43,619,405,1050),cut(.73,716,329,925)]},
      {bg:spring,actors:[a('eagle','eagle',695,324,493,594,1.04,-1,'fly',[.03,.43]),a('snake','snake',724,257,452,594,.75,-1,'fly',[.03,.72]),a('farmer','farmer',1115,608,655,607,1.13,-1,'walk',[.25,.78])],
       props:[p('rock',871,625,871,625,.70)],shots:[wide(),cut(.59,601,460,1000)]},
      {bg:spring,actors:[a('snake','snake',293,604,468,598,1,1,'reach',[.26,.79]),a('farmer','farmer',1034,606,918,606,.94,-1,'walk',[.58,.99])],
       props:[p('cup',543,505,543,505,1.20),p('rope',543,429,543,429,.43),p('droplets',529,488,543,507,.37,[.61,.79],[0,.92])],
       shots:[wide(),cut(.53,543,476,792)]},
      {bg:spring,actors:[a('farmer','farmer',952,609,663,604,1.13,-1,'reach',[.05,.62]),a('eagle','eagle',268,280,548,434,1.10,1,'fly',[.37,.69])],
       props:[p('cup',543,505,569,451,1.17,[.43,.67]),p('rope',543,429,543,429,.43,[.34,.46],[1,0])],
       shots:[wide(),cut(.51,600,420,1035)]},
      {bg:spring,actors:[a('farmer','farmer',663,604,663,604,1.10,-1,'reach',[.15,.56]),a('eagle','eagle',548,434,438,553,1.10,-1,'fly',[.07,.68])],
       props:[p('cup',569,451,353,597,1.15,[.09,.45]),p('rock',353,630,353,630,1.23),p('droplets',353,599,357,621,.62,[.47,.73],[1,0]),p('ripple',353,616,353,616,.73,[.62,.91],[1,0])],
       shots:[wide(),cut(.27,529,442,940),cut(.78,503,466,1020)]}
    ],
    69:[
      {bg:meadow,actors:[a('peacock','peacock',322,593,584,446,.93,1,'fly',[.13,.67]),a('peahen','bird-one',869,586,869,586,.67,-1,'idle')],
       props:[p('feather',436,548,461,595,.57,[.32,.85],[1,.8])],shots:[wide(),cut(.55,631,429,1060)]},
      {bg:pool,actors:[a('peacock','peacock',330,585,541,593,.95,1,'walk',[.10,.47])],
       props:[p('ripple',692,617,692,617,1.16),p('feather',584,630,584,630,.83)],shots:[wide(),cut(.50,558,481,862)]},
      {bg:palace,actors:[a('peacock','peacock',586,607,646,607,1.12,1,'flap',[.22,.79])],
       props:[p('sparkle',499,435,499,423,1.00,[.32,.66],[0,1]),p('sparkle',764,399,764,399,.61,[.42,.82],[.15,.9])],
       shots:[wide(),cut(.42,640,445,991)]},
      {bg:meadow,actors:[a('peacock','peacock',601,606,653,606,1.10,1,'flap',[.18,.73]),a('peahen','bird-one',274,600,331,600,.69,1,'walk',[.20,.54]),a('peahen','bird-two',1024,597,938,597,.60,-1,'walk',[.29,.72])],
       shots:[wide(),cut(.47,650,445,1170)]},
      {bg:meadow,actors:[a('peacock','peacock',424,599,759,600,1.03,1,'strain',[.17,.80]),a('peahen','bird-one',909,583,1061,392,.70,1,'fly',[.16,.58])],
       props:[p('feather',478,537,575,584,.69,[.36,.84],[1,.65])],
       shots:[wide(),cut(.42,608,460,1060)]},
      {bg:meadow,actors:[a('peacock','peacock',586,600,718,596,1.08,1,'walk',[.23,.50]),a('peahen','bird-one',907,595,907,595,.70,-1,'idle')],
       props:[p('feather',574,626,574,626,.81)],shots:[wide(),cut(.48,719,463,1030)]}
    ],
    70:[
      {bg:stable,actors:[a('mule','mule',374,604,581,605,1.18,1,'walk',[.15,.53])],props:[p('rock',911,627,911,627,.86)],
       shots:[wide(),cut(.52,596,461,935)]},
      {bg:stable,actors:[a('mule','mule',634,602,734,602,1.22,1,'reach',[.20,.67]),a('horse','horse',1001,579,1001,579,1.20,-1,'idle')],
       shots:[wide(),cut(.60,831,457,985)]},
      {bg:road,actors:[a('mule','mule',554,607,604,607,1.16,1,'walk',[.19,.54]),a('farmer','farmer',884,614,765,611,.92,-1,'walk',[.06,.61])],
       props:[p('cart',356,613,405,613,1.19,[.19,.54]),p('rope',469,547,519,547,.95,[.19,.54])],shots:[wide(),cut(.54,636,472,1080)]},
      {bg:road,actors:[a('mule','mule',431,626,843,552,1.10,1,'strain',[.06,.88])],
       props:[p('cart',236,661,648,587,1.16,[.06,.88]),p('rope',349,565,761,491,.95,[.06,.88])],
       shots:[wide(640,380),cut(.34,504,490,1050),cut(.70,718,443,1050)]},
      {bg:spring,actors:[a('mule','mule',421,600,642,600,1.13,1,'drink',[.08,.66])],
       props:[p('cart',225,619,225,619,1.12),p('ripple',721,617,724,617,.82,[.47,.71],[.2,.8])],
       shots:[wide(),cut(.52,643,476,944)]},
      {bg:stable,actors:[a('mule','mule',424,604,607,604,1.14,1,'walk',[.18,.65]),a('farmer','farmer',916,608,826,608,.98,-1,'walk',[.16,.45])],
       props:[p('cart',245,618,428,618,1.04,[.18,.65]),p('rope',338,544,521,544,.84,[.18,.65])],shots:[wide(),cut(.50,677,470,1000)]}
    ],
    71:[
      {bg:coop,actors:[a('dog','dog',286,606,617,605,1.11,1,'walk',[.17,.67]),a('hen','hen',944,600,858,600,.87,-1,'walk',[.10,.54])],
       props:[p('egg',718,609,718,609,1.03)],shots:[wide(),cut(.56,674,475,1030)]},
      {bg:coop,actors:[a('dog','dog',558,604,624,604,1.16,1,'bend',[.13,.56]),a('hen','hen',966,603,996,603,.81,1,'walk',[.38,.75])],
       props:[p('egg',715,608,700,541,1.05,[.37,.57],[1,0])],shots:[wide(),cut(.36,691,500,791)]},
      {bg:coast,actors:[a('dog','dog',956,594,543,613,1.10,-1,'walk',[.08,.84])],
       props:[p('shell',417,615,417,615,1.19),p('rock',328,612,328,612,.88)],
       shots:[wide(),cut(.55,648,472,1080)]},
      {bg:pool,actors:[a('dog','dog',539,606,530,606,1.19,-1,'bend',[.16,.69])],
       props:[p('shell',432,612,453,538,1.28,[.36,.58],[1,0]),p('ripple',270,630,270,630,.87)],
       shots:[wide(),cut(.40,509,493,841)]},
      {bg:coast,actors:[a('dog','dog',559,598,450,599,1.10,-1,'strain',[.24,.63])],
       props:[p('rock',676,615,676,615,1.13)],shots:[wide(),cut(.46,523,473,900)]},
      {bg:coast,actors:[a('dog','dog',610,596,676,598,1.09,1,'reach',[.15,.57])],
       props:[p('shell',791,598,791,598,1.21),p('shell',923,615,923,615,.69)],
       shots:[wide(),cut(.50,743,475,956)]}
    ]
  });
})();

/* Missions 072–076: staged action and world-space camera beats. */
(()=>{
  'use strict';
  const A=(species,id,x,y,endX,endY,scale,facing,action,between)=>between?
    [species,id,x,y,endX,endY,scale,facing,action,between]:[species,id,x,y,endX,endY,scale,facing,action];
  const I=(species,id,x,y,scale,facing,action='idle')=>A(species,id,x,y,x,y,scale,facing,action);
  const P=(kind,x,y,endX=x,endY=y,scale=1,times=[0,1],opacity=[1,1],parent)=>parent?
    [kind,x,y,endX,endY,scale,times,opacity,parent]:[kind,x,y,endX,endY,scale,times,opacity];
  const S=(bg,actors,props=[],shots=[[0,640,360,1280],[.56,640,394,1070]])=>({bg,actors,props,shots});
  const wide=(cx=640,cy=400)=>[[0,640,360,1280],[.58,cx,cy,1120]];
  const close=(cx=640,cy=410)=>[[0,640,360,1230],[.6,cx,cy,875]];
  const mask=()=>P('mask',0,0);
  const leaves=()=>[P('reed',421,578,421,578,.72),P('reed',931,590,931,590,.74)];
  const pondDecor=()=>[P('rock',395,605,395,605,1.05),P('reed',301,607,301,607,.63),P('reed',1060,615,1060,615,.77)];
  const jar=()=>P('jar',468,555,468,555,.95);
  const pool=()=>P('honey',690,555,690,555,1.0);
  const perch=()=>P('branch',433,526,433,526,1.22);
  const limb=()=>P('branch',778,451,778,451,1.15);
  const stump=()=>P('stump',632,596,632,596,1.14);
  Object.assign(window.LPNextBlocks,{
    72:[
      S('river',[I('raven','raven',433,510,.93,1),A('swan','swan',1020,515,785,546,1.31,-1,'swim',[.09,.78])],
        [perch(),...pondDecor()],wide(668,405)),
      S('river',[A('raven','raven',433,510,395,577,.93,1,'fly',[.13,.65]),A('swan','swan',865,530,745,518,1.31,-1,'swim',[0,1])],
        [perch(),...pondDecor()],[[0,625,390,1180],[.68,607,417,960]]),
      S('river',[A('raven','raven',457,566,623,555,1.12,1,'swim',[0,.91]),A('swan','swan',745,518,938,510,1.26,1,'swim',[0,1])],
        [...pondDecor(),P('droplets',471,532,510,469,.84,[.08,.24],[1,0])],
        [[0,655,433,994],[.35,693,455,816]]),
      S('river',[A('raven','raven',407,565,522,555,1.18,1,'swim',[0,.78]),A('swan','swan',848,525,732,512,1.32,-1,'swim',[0,.95])],
        pondDecor(),[[0,637,454,766],[.17,625,464,701],[.46,620,450,703]]),
      S('river',[A('raven','raven',522,555,395,577,1.12,-1,'leap',[.26,.46]),A('swan','swan',732,512,669,518,1.26,-1,'swim',[0,.93])],
        [...pondDecor(),P('droplets',515,531,481,498,.62,[.17,.39],[.8,0])],wide(574,426)),
      S('forest',[A('raven','raven',745,365,433,510,1.09,-1,'fly',[.01,.14])],
        [perch(),P('seeds',369,508,369,508,.5)],[[0,555,415,941],[.13,438,455,490],[.56,463,424,706]])
    ],
    73:[
      S('forest',[A('donkey','donkey',297,598,552,598,1.12,1,'walk',[.08,.61])],
        [limb(),mask(),P('leaf',383,610,383,610,.7)],wide(600,427)),
      S('forest',[I('donkey','donkey',541,597,1.12,1,'bend')],
        [limb(),mask(),P('rock',749,601,749,601,.76)],
        [[0,645,462,715],[.22,563,462,572],[.68,597,431,820]]),
      S('clearing',[A('donkey','donkey',323,599,552,599,1.12,1,'walk',[.33,.64]),
        A('hare','hare',776,602,1080,602,.88,1,'walk',[.46,.92])],
        [mask(),P('stump',201,600,201,600,.91)],[[0,586,446,1000],[.31,641,454,908],[.60,783,452,1010]]),
      S('clearing',[I('donkey','donkey',560,599,1.12,1,'leap'),
        A('fox','fox',804,592,970,592,.94,1,'walk',[.16,.45])],
        [mask(),P('leaf',697,616,697,616,.72)],[[0,707,409,1150],[.68,728,422,1010]]),
      S('clearing',[I('donkey','donkey',567,598,1.12,1,'bend'),
        A('fox','fox',941,590,876,590,.96,-1,'walk',[.12,.42])],
        [mask()],close(706,426)),
      S('forest',[A('donkey','donkey',556,598,334,598,1.11,-1,'walk',[.51,.9])],
        [limb(),mask()],wide(566,410))
    ],
    74:[
      S('burrow',[I('mouse','mother-mouse',820,590,1.15,-1),A('mouse','young-mouse',640,600,431,600,.76,-1,'walk',[.12,.54])],
        [P('rock',393,609,393,609,.8),P('rock',623,614,623,614,.76)],[[0,640,403,1110],[.63,542,442,900]]),
      S('coop',[A('mouse','young-mouse',349,610,535,610,.78,1,'walk',[.17,.62]),
        I('cat','cat',792,582,1.12,-1),I('rooster','rooster',1026,589,1.21,-1)],
        [P('pot',704,608,704,608,.74)],wide(695,428)),
      S('coop',[A('rooster','rooster',929,585,872,585,1.23,-1,'walk',[.14,.39]),
        I('cat','cat',686,589,1.05,-1),I('mouse','young-mouse',446,612,.77,1,'bend')],
        [P('feather',864,513,823,578,.66,[.28,.72],[.87,1]),P('pot',559,613,559,613,.70)],
        [[0,675,398,1190],[.54,690,421,1010]]),
      S('coop',[A('mouse','young-mouse',478,615,273,615,.77,-1,'walk',[.44,.92]),
        I('cat','cat',767,590,1.11,-1),I('rooster','rooster',934,574,1.24,-1,'flap')],
        [P('pot',413,595,413,595,.86),P('feather',852,512,826,569,.69,[.32,.76],[.95,1])],wide(620,436)),
      S('burrow',[A('mouse','young-mouse',342,599,555,599,.8,1,'walk',[.1,.37]),I('mouse','mother-mouse',779,591,1.17,-1)],
        [P('rock',938,605,938,605,.82)],close(663,452)),
      S('burrow',[A('mouse','young-mouse',543,598,434,599,.81,-1,'walk',[.16,.54]),
        A('mouse','mother-mouse',749,591,639,592,1.17,-1,'walk',[.16,.56])],
        [P('rock',395,606,395,606,.82),P('leaf',708,606,708,606,.71)],[[0,650,401,1120],[.68,572,429,875]])
    ],
    75:[
      S('clearing',[I('goose','goose',370,566,1.1,1),I('eagle','eagle',154,556,.88,1),
        I('hare','hare',865,599,1.12,-1),I('fox','fox',1078,600,.94,-1),
        I('bat','bat',632,320,1.13,-1)],[stump(),P('branch',632,337,632,337,1.12)],
        [[0,640,360,1280],[.49,632,261,520],[.84,640,360,1280]]),
      S('clearing',[I('goose','goose',332,566,1.07,1,'flap'),I('eagle','eagle',125,556,.81,1,'flap'),
        A('hare','hare',865,599,966,599,1.09,1,'walk',[.14,.26]),A('fox','fox',1078,600,1174,600,.87,1,'walk',[.14,.26]),
        A('bat','bat',632,320,525,590,1.1,-1,'fly',[.26,.48])],
        [stump(),P('branch',632,337,632,337,1.12)],[[0,640,360,1280],[.29,488,436,798],[.49,432,499,642],[.85,460,468,763]]),
      S('clearing',[A('hare','hare',966,599,856,599,1.09,-1,'walk',[.02,.2]),A('fox','fox',1174,600,1070,600,.87,-1,'walk',[.06,.24]),
        A('bat','bat',525,590,729,590,1.06,1,'fly',[.21,.46])],
        [stump(),P('branch',874,608,764,608,.66,[.02,.2],[1,1])],
        [[0,829,492,885],[.19,721,481,724],[.47,805,509,398],[.83,792,467,822]]),
      S('clearing',[A('goose','goose',343,566,443,566,1.08,1,'walk',[.02,.19]),
        A('hare','hare',865,599,763,599,1.09,-1,'walk',[.43,.56]),
        I('eagle','eagle',162,556,.83,1),I('fox','fox',1064,601,.92,-1),I('bat','bat',632,552,1.06,1)],
        [stump()],[[0,640,360,1280],[.15,566,484,612],[.44,604,489,598],[.81,640,414,1010]]),
      S('clearing',[I('goose','goose',443,566,1.08,1),I('hare','hare',763,599,1.09,-1),
        A('bat','bat',632,552,632,338,1.06,1,'fly',[.73,.92])],
        [stump()],[[0,620,465,770],[.14,644,504,439],[.35,550,482,549],[.65,620,449,765]]),
      S('forest',[A('bat','bat',632,338,340,493,1.06,-1,'fly',[.12,.43]),
        I('goose','goose',768,566,1.02,1),I('hare','hare',1006,599,1.08,-1)],
        [P('arch',344,595,344,595,1.34)],[[0,640,360,1280],[.16,351,402,558],[.5,605,371,1160]])
    ],
    76:[
      S('pantry',[A('fly','first-fly',211,243,482,545,.88,1,'fly',[.51,.93]),
        A('fly','second-fly',226,200,705,428,.89,1,'fly',[.62,.99])],
        [jar(),pool()],[[0,538,465,827],[.36,503,373,1108],[.73,558,432,811]]),
      S('pantry',[I('fly','first-fly',482,545,.88,1),
        A('fly','second-fly',705,428,640,465,.89,-1,'fly',[.11,.87]),
        I('fly','third-fly',814,398,.85,-1,'flap')],[jar(),pool()],[[0,626,451,670],[.17,564,475,480],[.52,674,452,556]]),
      S('pantry',[I('fly','first-fly',482,545,.88,1),
        A('fly','second-fly',640,465,643,548,.89,-1,'fly',[.02,.16]),
        A('fly','third-fly',814,398,752,548,.85,-1,'fly',[.28,.48])],
        [jar(),pool()],[[0,647,463,553],[.15,687,500,366],[.4,624,494,530]]),
      S('pantry',[I('fly','first-fly',482,545,.88,1),
        I('fly','second-fly',643,548,.89,-1,'strain'),I('fly','third-fly',752,548,.85,-1,'strain')],
        [jar(),pool()],[[0,637,480,540],[.1,697,511,315],[.45,620,504,501],[.74,669,515,390]]),
      S('pantry',[I('fly','first-fly',482,545,.88,1),
        A('fly','second-fly',643,548,849,543,.89,1,'walk',[.57,.97]),
        A('fly','third-fly',752,548,951,543,.85,1,'walk',[.49,.89])],
        [jar(),pool(),P('leaf',218,239,785,545,1,[.01,.22],[1,1])],
        [[0,556,368,1156],[.13,690,475,673],[.46,702,486,630],[.71,821,496,497]]),
      S('pantry',[A('fly','first-fly',482,545,182,219,.88,-1,'fly',[.18,.35]),
        A('fly','second-fly',849,543,203,251,.89,-1,'fly',[.24,.42]),
        A('fly','third-fly',951,543,221,211,.85,-1,'fly',[.31,.52])],
        [jar(),pool(),P('leaf',785,545)],[[0,703,475,782],[.1,577,367,1154],[.33,401,331,801],[.56,640,360,1280]])
    ]
  });
})();

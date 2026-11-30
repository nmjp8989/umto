// Original source SVGs, including mission-specific variants; sheep assembles all three rig parts.
window.UmtoAnimalCatalog = [
  { "id":"mouse/character", "file":"mouse/character.svg", "root":"mouse", "name":"Mouse", "category":"mammals", "rig":"mouse6", "mission":6, "sourceVersion":"shared-pets-20261129-17", "modes":["idle","walk","run","talk"], "motionBounds":{"idle":[-119,-127,235,141],"walk":[-124,-129,247,146],"run":[-126,-131,250,150],"talk":[-119,-127,235,141]} },
  { "id":"dog/character", "file":"dog/character.svg", "root":"dog", "name":"Dog", "category":"mammals", "rig":"dog", "mission":17, "sourceVersion":"dog-mouth-20261129-21", "modes":["idle","walk","run","sit","talk","bark","pant"], "motionBounds":{"idle":[-180,-177,338,190],"walk":[-185,-180,351,195],"run":[-190,-184,365,203],"sit":[-185,-181,348,194],"talk":[-180,-177,338,190],"bark":[-180,-177,338,190],"pant":[-180,-177,338,190]} },
  {
    "id": "fox/character",
    "file": "fox/character.svg",
    "root": "fox",
    "name": "Fox · Shared rig",
    "category": "mammals",
    "rig": "sharedFox",
    "mission": 31,
    "modes": [
      "idle",
      "walk",
      "run",
      "talk"
    ]
  },
  {
    "id": "cat/mission-035",
    "file": "cat/mission-035.svg",
    "root": "cat",
    "name": "Cat · Belling the Cat",
    "category": "mammals",
    "rig": "cat35",
    "mission": 35,
    "modes": [
      "idle",
      "walk",
      "run"
    ]
  },
  {
    "id": "wolf/mission-013",
    "file": "wolf/mission-013.svg",
    "root": "wolf",
    "name": "Wolf",
    "category": "mammals",
    "rig": "wolf",
    "mission": 13,
    "sourceVersion": "wolf-grey-20261129-31",
    "motionBounds": {"idle":[-157,-142,310,159],"walk":[-160,-145,318,165],"run":[-166,-149,331,170],"howl":[-160,-183,325,204],"talk":[-157,-142,310,159]},
    "modes": [
      "idle",
      "walk",
      "run",
      "howl",
      "talk"
    ]
  },
  {
    "id": "lion/mission-006",
    "file": "lion/mission-006.svg",
    "root": "lion",
    "name": "Lion",
    "category": "mammals",
    "rig": "lion",
    "mission": 6,
    "sourceVersion": "lion-ground-sleep-20261129-30",
    "motionBounds": {"idle":[-253,-291,520,338],"walk":[-265,-297,545,345],"run":[-280,-303,570,354],"sleep":[-254,-259,520,302],"roar":[-255,-305,530,357],"talk":[-253,-291,520,338]},
    "modes": [
      "idle",
      "walk",
      "run",
      "sleep",
      "roar",
      "talk"
    ]
  },
  {
    "id": "elephant/mission-025",
    "file": "elephant/mission-025.svg",
    "root": "elephant",
    "name": "Elephant",
    "category": "mammals",
    "rig": "elephant",
    "mission": 25,
    "sourceVersion": "elephant-rebuild-20261129-22",
    "motionBounds": {"idle":[-207,-284,430,305],"walk":[-220,-289,455,312],"trunk-lift":[-240,-290,470,314],"talk":[-207,-284,430,305]},
    "modes": [
      "idle",
      "walk",
      "trunk-lift",
      "talk"
    ]
  },
  {
    "id": "goat/mission-015",
    "file": "goat/mission-015.svg",
    "root": "goat-art",
    "name": "Goat",
    "category": "mammals",
    "rig": "goat",
    "mission": 15,
    "sourceVersion": "goat-redesign-20261129-33",
    "motionBounds": {"idle":[-107,-162,222,178],"walk":[-108,-162,224,178],"run":[-111,-165,230,183],"graze":[-108,-162,229,181],"talk":[-107,-162,222,178]},
    "modes": [
      "idle",
      "walk",
      "run",
      "graze",
      "talk"
    ],
    "palette": "goat"
  },
  {
    "id": "hare/mission-007",
    "file": "hare/mission-007.svg",
    "root": "hare",
    "name": "Hare",
    "category": "mammals",
    "rig": "hare",
    "mission": 7,
    "sourceVersion": "hare-bound-20261129-34",
    "motionBounds": {"idle":[-120,-245,272,259],"walk":[-125,-248,282,263],"run":[-144,-249,309,269],"sleep":[-147,-190,308,208],"talk":[-120,-245,272,259]},
    "modes": [
      "idle",
      "walk",
      "run",
      "sleep",
      "talk"
    ]
  },
  {
    "id": "jackal/mission-024",
    "file": "jackal/mission-024.svg",
    "root": "jackal",
    "name": "Jackal",
    "category": "mammals",
    "rig": "jackal",
    "mission": 24,
    "sourceVersion": "jackal-golden-20261129-35",
    "motionBounds": {"idle":[-178,-174,327,187],"walk":[-182,-177,334,192],"run":[-186,-180,343,198],"howl":[-181,-208,337,224],"talk":[-178,-174,327,187]},
    "modes": [
      "idle",
      "walk",
      "run",
      "howl",
      "talk"
    ]
  },
  {
    "id": "monkey/mission-022",
    "file": "monkey/mission-022.svg",
    "root": "cap-monkey-template",
    "name": "Monkey",
    "category": "mammals",
    "rig": "monkey",
    "mission": 22,
    "sourceVersion": "monkey-front-20261129-32",
    "motionBounds": {"idle":[-94,-120,151,130],"walk":[-128,-105,218,120],"run":[-130,-108,225,125],"sit":[-94,-120,155,130],"wave":[-94,-120,166,130],"talk":[-94,-120,151,130]},
    "modes": [
      "idle",
      "walk",
      "run",
      "sit",
      "wave",
      "talk"
    ],
    "palette": "monkey"
  },
  {
    "id": "ox/character",
    "file": "ox/character.svg",
    "root": "asset-oxen",
    "name": "Ox",
    "category": "mammals",
    "rig": "ox",
    "mission": 1,
    "modes": [
      "idle",
      "walk"
    ]
  },
  {
    "id": "sheep/wool",
    "file": "sheep/wool.svg",
    "root": "sheep",
    "name": "Sheep",
    "category": "mammals",
    "rig": "sheep",
    "mission": 13,
    "sourceVersion": "sheep-20261129-15",
    "motionBounds": {"idle":[-92,-108,198,116],"walk":[-95,-110,201,120],"run":[-97,-111,208,124],"graze":[-92,-108,207,126],"talk":[-92,-108,198,116]},
    "modes": [
      "idle",
      "walk",
      "run",
      "graze",
      "talk"
    ]
  },
  {
    "id": "crow/mission-005",
    "file": "crow/mission-005.svg",
    "root": "crow",
    "name": "Crow",
    "category": "birds",
    "rig": "crow",
    "mission": 5,
    "modes": [
      "idle",
      "fly",
      "talk"
    ]
  },
  {
    "id": "chicken/character",
    "file": "chicken/character.svg",
    "root": "asset-chicken",
    "name": "Hen",
    "category": "birds",
    "rig": "chicken",
    "mission": 20,
    "sourceVersion": "hen-20261129-25",
    "motionBounds": {"idle":[-105,-100,219,200],"walk":[-108,-100,225,201],"run":[-115,-103,235,207],"peck":[-167,-108,288,212],"cluck":[-105,-100,219,200]},
    "modes": [
      "idle",
      "walk",
      "run",
      "peck",
      "cluck"
    ]
  },
  {
    "id": "chicken/chick-014",
    "file": "chicken/chick-014.svg",
    "root": "chick-art",
    "name": "Chick",
    "category": "birds",
    "rig": "static",
    "mission": 14,
    "modes": [
      "idle"
    ]
  },
  {
    "id": "dove/mission-010",
    "file": "dove/mission-010.svg",
    "root": "dove",
    "name": "Dove",
    "category": "birds",
    "rig": "dove",
    "mission": 10,
    "sourceVersion": "dove-monkey-20261129-14",
    "motionBounds": {"idle":[-101,-130,232,141],"fly":[-118,-186,250,220],"glide":[-103,-176,235,196],"talk":[-101,-130,232,141]},
    "modes": [
      "idle",
      "fly",
      "glide",
      "talk"
    ]
  },
  {
    "id": "goose/mission-026",
    "file": "goose/mission-026.svg",
    "root": "goose-pattern",
    "name": "Goose",
    "category": "birds",
    "rig": "goose",
    "mission": 26,
    "modes": [
      "idle",
      "fly",
      "talk"
    ]
  },
  {
    "id": "sparrow/mission-009",
    "file": "sparrow/mission-009.svg",
    "root": "sparrow",
    "name": "Sparrow",
    "category": "birds",
    "rig": "sparrow",
    "mission": 9,
    "modes": [
      "idle",
      "talk"
    ]
  },
  {
    "id": "stork/mission-016",
    "file": "stork/mission-016.svg",
    "root": "stork",
    "name": "Stork",
    "category": "birds",
    "rig": "stork",
    "mission": 16,
    "modes": [
      "idle",
      "walk",
      "talk"
    ]
  },
  {
    "id": "tortoise/mission-007",
    "file": "tortoise/mission-007.svg",
    "root": "tortoise",
    "name": "Tortoise",
    "category": "reptiles",
    "rig": "tortoise",
    "mission": 7,
    "modes": [
      "idle",
      "walk",
      "talk"
    ]
  },
  {
    "id": "ant/mission-033",
    "file": "ant/mission-033.svg",
    "root": "ant",
    "name": "Ant · Grasshopper story",
    "category": "insects",
    "rig": "ant",
    "mission": 33,
    "modes": [
      "idle",
      "walk",
      "run",
      "talk"
    ]
  },
  {
    "id": "grasshopper/mission-033",
    "file": "grasshopper/mission-033.svg",
    "root": "grasshopper",
    "name": "Grasshopper",
    "category": "insects",
    "rig": "hopper",
    "mission": 33,
    "modes": [
      "idle",
      "walk",
      "run",
      "talk"
    ]
  },
  {
    "id": "other/sun-008",
    "file": "other/sun-008.svg",
    "root": "sun",
    "name": "Sun",
    "category": "nature",
    "rig": "sun",
    "mission": 8,
    "modes": [
      "idle",
      "talk"
    ]
  },
  {
    "id": "other/wind-008",
    "file": "other/wind-008.svg",
    "root": "wind",
    "name": "North Wind",
    "category": "nature",
    "rig": "wind",
    "mission": 8,
    "modes": [
      "idle",
      "talk"
    ]
  },
  {
    "id": "other/oak-034",
    "file": "other/oak-034.svg",
    "root": "oak",
    "name": "Oak tree",
    "category": "nature",
    "rig": "oak",
    "mission": 34,
    "modes": [
      "idle",
      "sway",
      "talk"
    ]
  },
  {
    "id": "other/reeds-034",
    "file": "other/reeds-034.svg",
    "root": "reed-bank",
    "name": "Reeds",
    "category": "nature",
    "rig": "reeds",
    "mission": 34,
    "modes": [
      "idle",
      "sway"
    ]
  },
  { "id": "owl/character", "file": "owl/character.svg", "root": "owl", "name": "Owl", "category": "birds", "rig": "owl", "defaultMode": "fly", "sourceVersion": "owl-flight-20261129-12", "modes": ["idle", "fly", "glide", "talk"], "motionBounds": {"idle":[-79,-158,158,180],"talk":[-79,-158,158,180],"fly":[-225,-250,450,307],"glide":[-225,-250,450,307]} },
  { "id": "eagle/character", "file": "eagle/character.svg", "root": "eagle", "name": "Eagle", "category": "birds", "rig": "eagle", "modes": ["idle", "fly", "glide", "talk"], "motionBounds": {"fly": [-205,-290,405,415], "glide": [-205,-290,405,415]} },
  { "id": "peacock/character", "file": "peacock/character.svg", "root": "peacock", "name": "Peacock", "category": "birds", "rig": "peacock", "modes": ["idle", "display", "walk", "talk"], "motionBounds": {"idle":[-184,-215,308,232],"display":[-184,-215,308,232],"walk":[-176,-160,249,177],"talk":[-184,-215,308,232]} },
  { "id": "duck/character", "file": "duck/character.svg", "root": "duck", "name": "Duck", "category": "birds", "rig": "duck", "modes": ["idle", "walk", "swim", "fly", "talk"], "motionBounds": {"idle":[-102,-151,210,182],"walk":[-102,-151,210,182],"swim":[-102,-151,210,182],"fly":[-127,-191,235,222],"talk":[-102,-151,210,182]} },
  { "id": "swan/character", "file": "swan/character.svg", "root": "swan", "name": "Swan", "category": "birds", "rig": "swan", "modes": ["idle", "walk", "swim", "fly", "talk"], "motionBounds": {"idle":[-117,-205,215,236],"walk":[-117,-205,215,236],"swim":[-117,-205,215,236],"fly":[-186,-243,318,275],"talk":[-117,-205,215,236]} },
  { "id": "frog/character", "file": "frog/character.svg", "root": "frog", "name": "Frog", "category": "amphibians", "rig": "frog", "modes": ["idle","hop","talk"], "motionBounds": {"idle":[-86,-99,172,112],"hop":[-101,-143,202,157],"talk":[-86,-99,172,112]} },
  { "id": "snake/character", "file": "snake/character.svg", "root": "snake", "name": "Snake", "category": "reptiles", "rig": "snake", "modes": ["idle","slither","talk"], "motionBounds": {"idle":[-129,-83,251,113],"slither":[-129,-86,251,119],"talk":[-129,-83,251,113]} },
  { "id": "horse/character", "file": "horse/character.svg", "root": "horse", "name": "Horse", "category": "mammals", "rig": "horse", "modes": ["idle", "walk", "run", "talk"] },
  { "id": "donkey/character", "file": "donkey/character.svg", "root": "donkey", "name": "Donkey", "category": "mammals", "rig": "donkey", "modes": ["idle","walk","run","talk"], "motionBounds": {"idle":[-133,-200,260,214],"walk":[-133,-200,260,214],"run":[-133,-200,260,214],"talk":[-133,-200,260,214]} },
  { "id": "bear/character", "file": "bear/character.svg", "root": "bear", "name": "Bear", "category": "mammals", "rig": "bear", "modes": ["idle", "walk", "run", "talk"], "motionBounds": {"idle":[-131,-161,270,177],"walk":[-131,-161,270,177],"run":[-131,-161,270,177],"talk":[-131,-161,270,177]} },
  { "id": "deer/character", "file": "deer/character.svg", "root": "deer", "name": "Deer", "category": "mammals", "rig": "deer", "modes": ["idle", "walk", "run", "talk"], "motionBounds": {"idle":[-111,-253,244,270],"walk":[-111,-253,244,270],"run":[-111,-253,244,270],"talk":[-111,-253,244,270]} },
  { "id": "pig/character", "file": "pig/character.svg", "root": "pig", "name": "Pig", "category": "mammals", "rig": "pig", "modes": ["idle", "walk", "run", "talk"] },
  { "id": "bat/character", "file": "bat/character.svg", "root": "bat", "name": "Bat", "category": "mammals", "rig": "bat", "sourceVersion": "small-flyers-20261129-13", "modes": ["idle","fly","glide","hang","talk"], "motionBounds": {"idle":[-90,-135,180,160],"fly":[-170,-210,340,286],"glide":[-170,-147,340,190],"hang":[-90,-112,180,162],"talk":[-90,-135,180,160]} },
  { "id": "bee/character", "file": "bee/character.svg", "root": "bee", "name": "Bee", "category": "insects", "rig": "bee", "sourceVersion": "small-flyers-20261129-13", "modes": ["idle","fly","talk"], "motionBounds": {"idle":[-70,-123,161,137],"fly":[-85,-151,185,166],"talk":[-70,-123,161,137]} },
  { "id": "butterfly/character", "file": "butterfly/character.svg", "root": "butterfly", "name": "Butterfly", "category": "insects", "rig": "butterfly", "sourceVersion": "small-flyers-20261129-13", "modes": ["idle","fly","rest","talk"], "motionBounds": {"idle":[-130,-140,260,168],"fly":[-137,-163,274,194],"rest":[-47,-140,94,168],"talk":[-130,-140,260,168]} },
  {"id":"camel/character","file":"camel/character.svg","root":"camel","name":"Camel","category":"mammals","rig":"camel","sourceVersion":"camel-dromedary-20261129-36","modes":["idle","walk","run","kneel","talk"],"motionBounds":{"idle":[-143,-316,348,336],"walk":[-145,-320,355,340],"run":[-151,-324,367,345],"kneel":[-145,-316,353,336],"talk":[-143,-316,348,336]}},
  {"id":"leopard/character","file":"leopard/character.svg","root":"leopard","name":"Leopard","category":"mammals","rig":"leopard","sourceVersion":"leopard-rosettes-20261129-37","modes":["idle","walk","run","stalk","sleep","roar","talk"],"motionBounds":{"idle":[-254,-190,452,209],"walk":[-256,-192,459,212],"run":[-264,-205,474,225],"stalk":[-256,-190,465,210],"sleep":[-257,-190,465,210],"roar":[-256,-200,462,221],"talk":[-254,-190,452,209]}},
  {"id":"weasel/character","file":"weasel/character.svg","root":"weasel","name":"Weasel","category":"mammals","rig":"weasel","sourceVersion":"weasel-flex-20261129-38","modes":["idle","walk","run","sleep","talk"],"motionBounds":{"idle":[-149,-104,286,119],"walk":[-151,-106,290,121],"run":[-158,-113,303,128],"sleep":[-149,-104,289,119],"talk":[-149,-104,286,119]}},
  {"id":"hedgehog/character","file":"hedgehog/character.svg","root":"hedgehog","name":"Hedgehog","category":"mammals","rig":"hedgehog","sourceVersion":"hedgehog-face-tail-20261129-41","modes":["idle","walk","run","curl","sleep","talk"],"motionBounds":{"idle":[-108,-112,252,126],"walk":[-110,-113,257,128],"run":[-111,-114,259,129],"curl":[-108,-116,252,130],"sleep":[-108,-112,255,126],"talk":[-108,-112,252,126]}},
  {"id":"porcupine/character","file":"porcupine/character.svg","root":"porcupine","name":"Porcupine","category":"mammals","rig":"porcupine","sourceVersion":"porcupine-crested-20261129-40","modes":["idle","walk","run","defend","sleep","talk"],"motionBounds":{"idle":[-191,-164,339,181],"walk":[-194,-167,344,185],"run":[-197,-170,349,188],"defend":[-191,-202,344,219],"sleep":[-191,-164,344,181],"talk":[-191,-164,339,181]}},
  {"id":"mole/character","file":"mole/character.svg","root":"mole","name":"Mole","category":"mammals","rig":"mole","sourceVersion":"mole-digger-20261129-42","modes":["idle","walk","run","dig","sleep","talk"],"motionBounds":{"idle":[-113,-98,254,115],"walk":[-115,-100,260,117],"run":[-117,-101,263,118],"dig":[-116,-101,278,118],"sleep":[-113,-98,258,115],"talk":[-113,-98,254,115]}},
  {"id":"rooster/character","file":"rooster/character.svg","root":"rooster","name":"Rooster","category":"birds","rig":"rooster","sourceVersion":"rooster-plumage-20261129-43","modes":["idle","walk","run","peck","crow","flap","talk"],"motionBounds":{"idle":[-197,-204,318,219],"walk":[-201,-206,327,224],"run":[-204,-210,334,229],"peck":[-204,-204,343,232],"crow":[-199,-219,331,237],"flap":[-202,-221,330,240],"talk":[-197,-204,318,219]}},
  {"id":"crane/character","file":"crane/character.svg","root":"crane","name":"Crane","category":"birds","rig":"crane","sourceVersion":"crane-sarus-20261129-44","modes":["idle","walk","forage","fly","glide","call","talk"],"motionBounds":{"idle":[-140,-323,312,338],"walk":[-142,-326,318,342],"forage":[-142,-323,340,344],"fly":[-239,-433,485,467],"glide":[-239,-360,485,378],"call":[-141,-344,316,360],"talk":[-140,-323,315,338]}},
  {"id":"heron/character","file":"heron/character.svg","root":"heron","name":"Heron","category":"birds","rig":"heron","sourceVersion":"heron-grey-20261129-45","modes":["idle","walk","fish","fly","glide","talk"],"motionBounds":{"idle":[-137,-283,314,299],"walk":[-139,-285,318,301],"fish":[-140,-285,354,306],"fly":[-234,-420,468,440],"glide":[-234,-302,468,320],"talk":[-137,-283,314,299]}},
  {"id":"swallow/character","file":"swallow/character.svg","root":"swallow","name":"Swallow","category":"birds","rig":"swallow","sourceVersion":"swallow-forktail-20261129-46","modes":["idle","perch","hop","fly","glide","call","talk"],"motionBounds":{"idle":[-152,-97,236,114],"perch":[-152,-97,236,114],"hop":[-152,-110,236,127],"fly":[-186,-235,286,318],"glide":[-184,-144,279,161],"call":[-152,-97,236,114],"talk":[-152,-97,236,114]}},
  {"id":"nightingale/character","file":"nightingale/character.svg","root":"nightingale","name":"Nightingale","category":"birds","rig":"nightingale","sourceVersion":"nightingale-songbird-20261129-47","modes":["idle","perch","hop","fly","glide","sing","call","talk"],"motionBounds":{"idle":[-142,-119,233,135],"perch":[-142,-119,233,135],"hop":[-142,-132,233,148],"fly":[-161,-231,255,294],"glide":[-158,-128,252,144],"sing":[-142,-123,237,139],"call":[-142,-119,233,135],"talk":[-142,-119,233,135]}},
  {"id":"hawk/character","file":"hawk/character.svg","root":"hawk","name":"Hawk","category":"birds","rig":"hawk","sourceVersion":"hawk-shikra-20261129-48","modes":["idle","perch","walk","fly","glide","swoop","call","talk"],"motionBounds":{"idle":[-151,-169,258,187],"perch":[-151,-169,258,187],"walk":[-153,-172,262,191],"fly":[-180,-291,290,344],"glide":[-180,-212,290,232],"swoop":[-184,-247,300,278],"call":[-151,-169,258,187],"talk":[-151,-169,258,187]}},
  {"id":"crab/character","file":"crab/character.svg","root":"crab","name":"Crab","category":"crustaceans","rig":"crab","sourceVersion":"crab-sidestep-20261129-49","modes":["idle","walk","run","pinch","wave","talk"],"motionBounds":{"idle":[-153,-157,306,175],"walk":[-158,-159,316,177],"run":[-164,-162,328,181],"pinch":[-165,-186,330,204],"wave":[-165,-193,330,211],"talk":[-153,-157,306,175]}},
  {"id":"fish/character","file":"fish/character.svg","root":"fish","name":"Fish","category":"fish","rig":"fish","sourceVersion":"fish-carp-20261130-50","modes":["idle","swim","dart","turn","talk"],"motionBounds":{"idle":[-161,-105,258,170],"swim":[-166,-110,270,178],"dart":[-183,-122,301,200],"turn":[-170,-111,340,180],"talk":[-161,-105,258,170]}},
  {"id":"dolphin/character","file":"dolphin/character.svg","root":"dolphin","name":"Dolphin","category":"mammals","rig":"dolphin","sourceVersion":"dolphin-bottlenose-20261130-51","modes":["idle","swim","dart","glide","leap","dive","talk"],"motionBounds":{"idle":[-232,-137,359,198],"swim":[-240,-142,373,209],"dart":[-258,-149,401,224],"glide":[-232,-137,359,198],"leap":[-253,-241,411,361],"dive":[-241,-161,397,258],"talk":[-232,-137,359,198]}},
  {"id":"beetle/character","file":"beetle/character.svg","root":"beetle","name":"Beetle","category":"insects","rig":"beetle","sourceVersion":"beetle-scarab-20261130-52","modes":["idle","walk","run","unfold","fly","talk"],"motionBounds":{"idle":[-112,-124,237,141],"walk":[-114,-126,241,144],"run":[-119,-130,249,149],"unfold":[-147,-189,277,268],"fly":[-159,-235,293,308],"talk":[-112,-124,237,141]}},
  {"id":"fly/character","file":"fly/character.svg","root":"housefly","name":"Fly","category":"insects","rig":"housefly","sourceVersion":"housefly-compound-20261130-53","modes":["idle","walk","run","groom","feed","fly","hover","talk"],"motionBounds":{"idle":[-145,-115,253,132],"walk":[-149,-116,258,136],"run":[-154,-119,268,139],"groom":[-146,-115,256,132],"feed":[-145,-115,253,132],"fly":[-153,-218,278,289],"hover":[-153,-215,270,278],"talk":[-145,-115,253,132]}},
  {"id":"rabbit/character","file":"rabbit/character.svg","root":"rabbit","name":"Rabbit","category":"mammals","rig":"rabbit","sourceVersion":"rabbit-cottontail-20261130-54","modes":["idle","walk","hop","run","sit","sleep","nibble","dig","talk"],"motionBounds":{"idle":[-114,-181,225,199],"walk":[-115,-184,227,202],"hop":[-116,-204,232,222],"run":[-118,-208,238,226],"sit":[-114,-192,225,210],"sleep":[-114,-181,237,199],"nibble":[-114,-181,236,199],"dig":[-114,-181,231,199],"talk":[-114,-181,225,199]}},
  {"id":"mule/character","file":"mule/character.svg","root":"mule","name":"Mule","category":"mammals","rig":"mule","sourceVersion":"mule-bay-20261130-55","modes":["idle","walk","trot","run","graze","bray","talk"],"motionBounds":{"idle":[-166,-287,358,306],"walk":[-169,-289,365,308],"trot":[-174,-294,375,313],"run":[-181,-300,389,319],"graze":[-166,-287,365,306],"bray":[-166,-307,360,326],"talk":[-166,-287,358,306]}},
  {"id":"rat/character","file":"rat/character.svg","root":"rat","name":"Rat","category":"mammals","rig":"rat","sourceVersion":"rat-brown-20261130-56","modes":["idle","walk","run","sniff","sit","nibble","groom","sleep","talk"],"motionBounds":{"idle":[-205,-125,333,143],"walk":[-210,-127,341,145],"run":[-218,-136,356,155],"sniff":[-205,-132,339,150],"sit":[-205,-159,333,178],"nibble":[-205,-159,333,178],"groom":[-205,-159,333,178],"sleep":[-205,-125,333,143],"talk":[-205,-125,333,143]}},
  {"id":"boar/character","file":"boar/character.svg","root":"boar","name":"Wild Boar","category":"mammals","rig":"boar","sourceVersion":"wild-boar-bristles-20261130-57","modes":["idle","walk","run","charge","root","grunt","sleep","talk"],"motionBounds":{"idle":[-156,-187,340,204],"walk":[-160,-189,346,206],"run":[-167,-193,356,211],"charge":[-167,-194,365,212],"root":[-156,-187,350,208],"grunt":[-156,-187,340,204],"sleep":[-156,-187,340,204],"talk":[-156,-187,340,204]}},
  {"id":"lynx/character","file":"lynx/character.svg","root":"lynx","name":"Lynx","category":"mammals","rig":"lynx","sourceVersion":"lynx-tufted-20261130-58","modes":["idle","walk","run","stalk","pounce","sit","sleep","call","talk"],"motionBounds":{"idle":[-150,-231,316,249],"walk":[-153,-234,323,253],"run":[-161,-243,335,262],"stalk":[-150,-231,325,249],"pounce":[-165,-264,358,284],"sit":[-150,-231,316,249],"sleep":[-150,-231,332,249],"call":[-150,-231,316,249],"talk":[-150,-231,316,249]}},
  {"id":"raven/character","file":"raven/character.svg","root":"raven","name":"Raven","category":"birds","rig":"raven","sourceVersion":"raven-wedge-tail-20261130-59","modes":["idle","perch","walk","hop","fly","glide","peck","call","talk"],"motionBounds":{"idle":[-159,-162,279,180],"perch":[-159,-162,279,180],"walk":[-162,-165,285,184],"hop":[-162,-178,285,197],"fly":[-199,-313,324,369],"glide":[-193,-207,317,226],"peck":[-159,-162,287,180],"call":[-159,-162,279,180],"talk":[-159,-162,279,180]}},
  {"id":"jackdaw/character","file":"jackdaw/character.svg","root":"jackdaw","name":"Jackdaw","category":"birds","rig":"jackdaw","sourceVersion":"jackdaw-silver-nape-20261130-60","modes":["idle","perch","walk","hop","fly","glide","peck","call","talk"],"motionBounds":{"idle":[-129,-146,241,163],"perch":[-129,-146,241,163],"walk":[-132,-149,247,167],"hop":[-132,-160,247,178],"fly":[-169,-257,282,306],"glide":[-164,-175,276,192],"peck":[-129,-146,251,166],"call":[-129,-146,241,163],"talk":[-129,-146,241,163]}},
  {"id":"jay/character","file":"jay/character.svg","root":"jay","name":"Jay","category":"birds","rig":"jay","sourceVersion":"jay-blue-barred-20261130-61","modes":["idle","perch","walk","hop","fly","glide","forage","call","talk"],"motionBounds":{"idle":[-142,-168,256,186],"perch":[-142,-168,256,186],"walk":[-145,-171,262,189],"hop":[-145,-183,263,201],"fly":[-184,-284,299,337],"glide":[-178,-201,293,219],"forage":[-142,-168,270,189],"call":[-142,-181,256,199],"talk":[-142,-178,256,196]}},
  {"id":"kite/character","file":"kite/character.svg","root":"kite","name":"Kite","category":"birds","rig":"kite","sourceVersion":"kite-black-forktail-20261130-62","modes":["idle","perch","walk","fly","glide","soar","bank","swoop","call","talk"],"motionBounds":{"idle":[-170,-188,298,207],"perch":[-170,-188,298,207],"walk":[-175,-190,305,209],"fly":[-243,-373,378,440],"glide":[-238,-246,369,269],"soar":[-243,-263,376,286],"bank":[-246,-301,388,351],"swoop":[-236,-292,378,341],"call":[-170,-188,298,207],"talk":[-170,-188,298,207]}},
  {"id":"lark/character","file":"lark/character.svg","root":"lark","name":"Lark","category":"birds","rig":"lark","sourceVersion":"lark-skylark-songflight-20261130-63","modes":["idle","perch","walk","hop","fly","glide","forage","sing","songflight","call","talk"],"motionBounds":{"idle":[-120,-124,215,142],"perch":[-120,-124,215,142],"walk":[-123,-126,222,144],"hop":[-123,-139,222,157],"fly":[-152,-228,252,269],"glide":[-148,-163,248,181],"forage":[-120,-124,230,142],"sing":[-120,-133,215,151],"songflight":[-159,-313,263,354],"call":[-120,-132,215,150],"talk":[-120,-132,215,150]}},
  {"id":"pheasant/character","file":"pheasant/character.svg","root":"pheasant","name":"Pheasant","category":"birds","rig":"pheasant","sourceVersion":"pheasant-ringneck-20261130-64","modes":["idle","walk","run","strut","peck","fly","glide","flush","call","talk"],"motionBounds":{"idle":[-253,-193,370,212],"walk":[-258,-196,380,215],"run":[-265,-198,392,217],"strut":[-260,-202,380,221],"peck":[-253,-193,384,214],"fly":[-260,-280,385,322],"glide":[-260,-225,385,247],"flush":[-273,-324,407,365],"call":[-253,-200,370,219],"talk":[-253,-198,370,217]}},
  {"id":"partridge/character","file":"partridge/character.svg","root":"partridge","name":"Partridge","category":"birds","rig":"partridge","sourceVersion":"partridge-grey-francolin-20261130-65","modes":["idle","walk","run","peck","forage","sleep","fly","glide","flush","call","talk"],"motionBounds":{"idle":[-123,-162,236,181],"walk":[-127,-164,242,183],"run":[-131,-166,252,185],"peck":[-123,-162,263,181],"forage":[-127,-164,265,183],"sleep":[-123,-162,245,181],"fly":[-153,-248,270,293],"glide":[-147,-182,264,201],"flush":[-163,-284,290,329],"call":[-123,-170,236,189],"talk":[-123,-165,236,184]}},
  {"id":"wasp/character","file":"wasp/character.svg","root":"wasp","name":"Wasp","category":"insects","rig":"wasp","sourceVersion":"wasp-paper-waist-20261130-66","modes":["idle","walk","run","fly","hover","groom","feed","sting","talk"],"motionBounds":{"idle":[-145,-133,261,151],"walk":[-147,-135,266,153],"run":[-152,-139,276,157],"fly":[-159,-244,290,303],"hover":[-157,-241,278,296],"groom":[-145,-145,266,163],"feed":[-145,-133,261,151],"sting":[-145,-133,266,165],"talk":[-145,-133,261,151]}},
  {"id":"hornet/character","file":"hornet/character.svg","root":"hornet","name":"Hornet","category":"insects","rig":"hornet","sourceVersion":"hornet-amber-20261130-67","modes":["idle","walk","run","fly","hover","groom","feed","sting","talk"],"motionBounds":{"idle":[-158,-145,290,164],"walk":[-160,-147,296,166],"run":[-166,-151,306,170],"fly":[-181,-269,329,326],"hover":[-176,-263,313,317],"groom":[-158,-157,296,176],"feed":[-158,-145,290,164],"sting":[-158,-145,295,180],"talk":[-158,-145,290,164]}},
  {"id":"mosquito/character","file":"mosquito/character.svg","root":"mosquito","name":"Mosquito","category":"insects","rig":"mosquito","sourceVersion":"mosquito-aedes-banded-20261130-68","modes":["idle","walk","fly","hover","land","groom","feed","talk"],"motionBounds":{"idle":[-165,-156,314,174],"walk":[-173,-158,329,176],"fly":[-188,-286,350,355],"hover":[-181,-278,338,345],"land":[-181,-296,336,368],"groom":[-165,-165,314,183],"feed":[-165,-156,320,174],"talk":[-165,-156,314,174]}},
  {"id":"gnat/character","file":"gnat/character.svg","root":"gnat","name":"Gnat","category":"insects","rig":"gnat","sourceVersion":"gnat-plumose-midge-20261130-69","modes":["idle","walk","fly","hover","dart","land","groom","talk"],"motionBounds":{"idle":[-132,-153,239,171],"walk":[-136,-155,248,173],"fly":[-151,-238,271,285],"hover":[-145,-232,257,279],"dart":[-155,-244,283,294],"land":[-147,-250,262,296],"groom":[-132,-160,242,178],"talk":[-132,-153,239,171]}},
  {"id":"flea/character","file":"flea/character.svg","root":"flea","name":"Flea","category":"insects","rig":"flea","sourceVersion":"flea-jumping-20261130-70","modes":["idle","walk","run","jump","groom","feed","talk"],"motionBounds":{"idle":[-126,-129,239,149],"walk":[-130,-132,250,152],"run":[-135,-134,261,154],"jump":[-143,-224,280,244],"groom":[-126,-132,248,152],"feed":[-126,-129,245,149],"talk":[-126,-129,239,149]}},
  {"id":"moth/character","file":"moth/character.svg","root":"moth","name":"Moth","category":"insects","rig":"moth","sourceVersion":"moth-tasar-eyespot-20261130-71","modes":["idle","walk","fly","hover","land","rest","groom","talk"],"motionBounds":{"idle":[-181,-164,362,272],"walk":[-181,-166,362,276],"fly":[-187,-216,374,327],"hover":[-181,-210,362,318],"land":[-184,-219,368,333],"rest":[-132,-164,264,275],"groom":[-181,-167,362,275],"talk":[-181,-164,362,272]}},
  {"id":"toad/character","file":"toad/character.svg","root":"toad","name":"Toad","category":"amphibians","rig":"toad","sourceVersion":"toad-warted-croak-20261130-72","modes":["idle","walk","hop","croak","sleep","talk"],"motionBounds":{"idle":[-111,-127,242,147],"walk":[-114,-130,252,150],"hop":[-127,-164,273,186],"croak":[-111,-129,249,154],"sleep":[-111,-127,242,147],"talk":[-111,-127,249,151]}},
  {"id":"whale/character","file":"whale/character.svg","root":"whale","name":"Whale","category":"mammals","rig":"whale","sourceVersion":"whale-humpback-flukes-20261130-73","modes":["idle","swim","glide","dive","breach","spout","talk"],"motionBounds":{"idle":[-350,-149,545,289],"swim":[-363,-166,571,319],"glide":[-350,-149,545,289],"dive":[-366,-203,571,412],"breach":[-373,-351,595,569],"spout":[-350,-205,545,346],"talk":[-350,-149,545,289]}},
  {"id":"oyster/character","file":"oyster/character.svg","root":"oyster","name":"Oyster","category":"molluscs","rig":"oyster","sourceVersion":"oyster-nacre-hinge-20261130-74","modes":["idle","open","close","snap","feed","sleep","talk"],"motionBounds":{"idle":[-113,-194,226,229],"open":[-113,-194,226,229],"close":[-113,-194,226,229],"snap":[-113,-194,226,229],"feed":[-113,-194,226,229],"sleep":[-113,-194,226,229],"talk":[-113,-194,226,229]}},
  {"id":"snail/character","file":"snail/character.svg","root":"snail","name":"Snail","category":"molluscs","rig":"snail","sourceVersion":"snail-spiral-crawl-20261130-75","modes":["idle","crawl","feed","retract","emerge","hide","sleep","talk"],"motionBounds":{"idle":[-132,-158,244,178],"crawl":[-138,-160,260,180],"feed":[-132,-158,250,178],"retract":[-132,-158,244,178],"emerge":[-132,-158,244,178],"hide":[-132,-158,244,178],"sleep":[-132,-158,244,178],"talk":[-132,-158,248,180]}},
  {"id":"lioness/character","file":"lioness/character.svg","root":"lioness","name":"Lioness","category":"mammals","rig":"lioness","sourceVersion":"lioness-tawny-20261130-76","modes":["idle","walk","run","stalk","pounce","sit","sleep","roar","talk"],"motionBounds":{"idle":[-251,-197,456,217],"walk":[-254,-201,462,221],"run":[-265,-218,480,239],"stalk":[-254,-197,464,218],"pounce":[-270,-246,503,269],"sit":[-251,-197,456,217],"sleep":[-251,-197,476,217],"roar":[-251,-205,460,225],"talk":[-251,-201,458,221]}},
  {"id":"lion-cub/character","file":"lion-cub/character.svg","root":"lioncub","name":"Lion Cub","category":"mammals","rig":"lioncub","sourceVersion":"lioncub-playful-20261130-77","modes":["idle","walk","run","play","pounce","sit","sleep","roar","talk"],"motionBounds":{"idle":[-183,-169,321,188],"walk":[-186,-171,327,190],"run":[-192,-188,339,207],"play":[-191,-169,344,190],"pounce":[-198,-204,352,225],"sit":[-183,-169,321,188],"sleep":[-183,-169,343,188],"roar":[-183,-174,323,193],"talk":[-183,-172,323,191]}},
  {"id":"baby-goat/character","file":"baby-goat/character.svg","root":"goatkid","name":"Baby Goat","category":"mammals","rig":"goatkid","sourceVersion":"baby-goat-playful-20261130-78","modes":["idle","walk","trot","run","jump","graze","sleep","bleat","talk"],"motionBounds":{"idle":[-110,-145,235,163],"walk":[-116,-148,245,166],"trot":[-119,-151,251,169],"run":[-119,-151,251,169],"jump":[-126,-185,267,207],"graze":[-110,-145,253,163],"sleep":[-110,-145,249,163],"bleat":[-110,-150,240,168],"talk":[-110,-148,239,166]}},
  {"id":"wild-goat/character","file":"wild-goat/character.svg","root":"markhor","name":"Wild Goat","category":"mammals","rig":"markhor","sourceVersion":"wild-goat-markhor-20261130-79","modes":["idle","walk","trot","run","climb","leap","graze","sleep","bleat","talk"],"motionBounds":{"idle":[-141,-317,299,337],"walk":[-146,-320,310,340],"trot":[-151,-323,320,343],"run":[-151,-323,320,343],"climb":[-179,-339,363,381],"leap":[-176,-373,374,413],"graze":[-141,-317,440,340],"sleep":[-141,-317,324,337],"bleat":[-141,-320,304,340],"talk":[-141,-320,304,340]}},
  {"id":"lamb/character","file":"lamb/character.svg","root":"lamb","name":"Lamb","category":"mammals","rig":"lamb","sourceVersion":"lamb-curly-fleece-20261130-80","modes":["idle","walk","trot","run","jump","graze","sleep","bleat","talk"],"motionBounds":{"idle":[-113,-153,235,172],"walk":[-119,-156,247,175],"trot":[-122,-159,253,178],"run":[-122,-159,253,178],"jump":[-128,-191,265,212],"graze":[-113,-153,252,172],"sleep":[-113,-153,252,172],"bleat":[-113,-157,239,176],"talk":[-113,-155,239,174]}},
  {"id":"ram/character","file":"ram/character.svg","root":"ram","name":"Ram","category":"mammals","rig":"ram","sourceVersion":"ram-spiral-horns-20261130-81","modes":["idle","walk","trot","run","charge","headbutt","graze","sleep","bleat","talk"],"motionBounds":{"idle":[-154,-207,328,226],"walk":[-159,-210,339,229],"trot":[-164,-214,349,233],"run":[-164,-214,349,233],"charge":[-164,-213,363,234],"headbutt":[-172,-209,402,235],"graze":[-154,-209,370,236],"sleep":[-154,-207,354,226],"bleat":[-154,-212,334,231],"talk":[-154,-209,334,228]}},
  {"id":"cow/character","file":"cow/character.svg","root":"cow","name":"Cow","category":"mammals","rig":"cow","sourceVersion":"cow-zebu-20261130-82","modes":["idle","walk","trot","run","graze","ruminate","sleep","moo","talk"],"motionBounds":{"idle":[-186,-225,410,247],"walk":[-190,-229,421,251],"trot":[-199,-232,432,254],"run":[-199,-232,432,254],"graze":[-186,-225,432,259],"ruminate":[-186,-225,410,247],"sleep":[-186,-225,439,247],"moo":[-186,-233,421,255],"talk":[-186,-229,416,251]}},
  {"id":"bull/character","file":"bull/character.svg","root":"bull","name":"Bull","category":"mammals","rig":"bull","sourceVersion":"bull-zebu-muscular-20261130-83","modes":["idle","walk","trot","run","threat","paw","charge","graze","ruminate","sleep","moo","talk"],"motionBounds":{"idle":[-198,-276,444,298],"walk":[-205,-280,455,302],"trot":[-211,-283,467,305],"run":[-211,-283,467,305],"threat":[-205,-276,488,300],"paw":[-210,-276,490,300],"charge":[-216,-284,510,311],"graze":[-198,-276,489,310],"ruminate":[-198,-276,444,298],"sleep":[-198,-276,468,298],"moo":[-198,-284,454,306],"talk":[-198,-280,451,302]}},
  {"id":"calf/character","file":"calf/character.svg","root":"calf","name":"Calf","category":"mammals","rig":"calf","sourceVersion":"calf-zebu-playful-20261130-84","modes":["idle","walk","trot","run","jump","graze","sleep","moo","talk"],"motionBounds":{"idle":[-136,-181,289,199],"walk":[-141,-185,301,203],"trot":[-146,-189,313,207],"run":[-146,-189,313,207],"jump":[-158,-228,335,251],"graze":[-136,-181,311,208],"sleep":[-136,-181,318,201],"moo":[-136,-187,300,205],"talk":[-136,-185,297,203]}},
  {"id":"stag/character","file":"stag/character.svg","root":"stag","name":"Stag","category":"mammals","rig":"stag","sourceVersion":"stag-branching-antlers-20261130-85","modes":["idle","walk","trot","run","leap","alert","graze","sleep","bellow","talk"],"motionBounds":{"idle":[-151,-339,331,360],"walk":[-157,-344,344,365],"trot":[-165,-348,360,369],"run":[-174,-359,378,381],"leap":[-184,-400,394,428],"alert":[-151,-358,341,379],"graze":[-151,-339,400,361],"sleep":[-151,-339,355,360],"bellow":[-151,-359,350,380],"talk":[-151,-349,342,370]}},
  {"id":"doe/character","file":"doe/character.svg","root":"doe","name":"Doe","category":"mammals","rig":"doe","sourceVersion":"doe-gentle-hind-20261130-86","modes":["idle","walk","trot","run","leap","alert","graze","sleep","call","talk"],"motionBounds":{"idle":[-136,-230,290,248],"walk":[-143,-235,304,253],"trot":[-150,-241,319,259],"run":[-160,-251,338,272],"leap":[-169,-300,363,329],"alert":[-138,-250,298,269],"graze":[-136,-230,361,250],"sleep":[-136,-230,319,250],"call":[-136,-248,305,266],"talk":[-136,-239,302,257]}},
  {"id":"fawn/character","file":"fawn/character.svg","root":"fawn","name":"Fawn","category":"mammals","rig":"fawn","sourceVersion":"fawn-spotted-playful-20261130-87","modes":["idle","walk","trot","run","leap","alert","sniff","graze","sleep","call","talk"],"motionBounds":{"idle":[-102,-178,220,192],"walk":[-111,-183,236,198],"trot":[-117,-188,249,204],"run":[-127,-195,267,214],"leap":[-139,-224,292,250],"alert":[-104,-190,230,206],"sniff":[-102,-178,240,194],"graze":[-102,-178,272,204],"sleep":[-102,-178,235,195],"call":[-102,-190,232,205],"talk":[-102,-184,227,199]}},
  {"id":"wild-ass/character","file":"wild-ass/character.svg","root":"wild-ass","name":"Wild Ass","category":"mammals","rig":"wild-ass","sourceVersion":"wild-ass-onager-20261130-88","modes":["idle","walk","trot","run","alert","kick","graze","bray","talk"],"motionBounds":{"idle":[-152,-263,338,280],"walk":[-160,-270,355,289],"trot":[-169,-275,369,295],"run":[-183,-283,396,304],"alert":[-152,-284,343,301],"kick":[-190,-263,376,282],"graze":[-152,-263,375,280],"bray":[-152,-286,347,306],"talk":[-152,-266,343,284]}},
  {"id":"wild-horse/character","file":"wild-horse/character.svg","root":"wild-horse","name":"Wild Horse","category":"mammals","rig":"wild-horse","sourceVersion":"wild-horse-steppe-20261130-89","modes":["idle","walk","trot","run","alert","kick","graze","neigh","talk"],"motionBounds":{"idle":[-173,-260,355,279],"walk":[-181,-268,371,289],"trot":[-193,-272,389,294],"run":[-208,-290,420,314],"alert":[-175,-282,365,301],"kick":[-208,-264,396,286],"graze":[-173,-260,402,283],"neigh":[-173,-288,365,309],"talk":[-173,-269,360,290]}},
  {"id":"foal/character","file":"foal/character.svg","root":"foal","name":"Foal","category":"mammals","rig":"foal","sourceVersion":"foal-chestnut-playful-20261130-90","modes":["idle","walk","trot","run","jump","alert","kick","graze","neigh","talk"],"motionBounds":{"idle":[-112,-196,245,209],"walk":[-121,-201,264,216],"trot":[-129,-208,281,224],"run":[-143,-219,307,238],"jump":[-126,-234,284,259],"alert":[-112,-210,252,224],"kick":[-141,-201,278,216],"graze":[-112,-196,280,212],"neigh":[-112,-218,255,232],"talk":[-112,-200,250,215]}},
  {"id":"hippo/character","file":"hippo/character.svg","root":"hippo","name":"Hippopotamus","category":"mammals","rig":"hippo","sourceVersion":"hippo-rounded-yawn-20261130-91","modes":["idle","walk","run","wade","graze","sleep","yawn","grunt","talk"],"motionBounds":{"idle":[-182,-195,405,218],"walk":[-188,-197,416,220],"run":[-196,-201,434,225],"wade":[-184,-195,410,218],"graze":[-182,-195,436,224],"sleep":[-182,-195,409,218],"yawn":[-182,-211,421,247],"grunt":[-182,-195,414,226],"talk":[-182,-195,414,225]}},
  {"id":"rhino/character","file":"rhino/character.svg","root":"rhino","name":"Rhinoceros","category":"mammals","rig":"rhino","sourceVersion":"rhino-two-horn-charge-20261130-92","modes":["idle","walk","run","threat","paw","charge","graze","sleep","snort","talk"],"motionBounds":{"idle":[-190,-236,445,258],"walk":[-198,-239,459,261],"run":[-211,-248,482,273],"threat":[-190,-236,463,258],"paw":[-190,-236,463,258],"charge":[-212,-248,501,274],"graze":[-190,-236,478,261],"sleep":[-190,-236,459,258],"snort":[-190,-236,445,258],"talk":[-190,-236,447,260]}},
  {"id":"giraffe/character","file":"giraffe/character.svg","root":"giraffe","name":"Giraffe","category":"mammals","rig":"giraffe","sourceVersion":"giraffe-patched-drink-20261130-93","modes":["idle","walk","run","browse","drink","alert","talk"],"motionBounds":{"idle":[-148,-490,330,512],"walk":[-158,-494,352,518],"run":[-171,-503,379,530],"browse":[-148,-511,355,533],"drink":[-150,-490,415,514],"alert":[-148,-504,344,526],"talk":[-148,-490,338,512]}},
  {"id":"zebra/character","file":"zebra/character.svg","root":"zebra","name":"Zebra","category":"mammals","rig":"zebra","sourceVersion":"zebra-plains-stripes-20261130-94","modes":["idle","walk","trot","run","graze","alert","kick","call","talk"],"motionBounds":{"idle":[-175,-278,370,300],"walk":[-183,-282,386,305],"trot":[-195,-288,404,312],"run":[-207,-298,430,323],"graze":[-175,-278,420,301],"alert":[-175,-292,380,313],"kick":[-205,-278,400,301],"call":[-175,-300,380,323],"talk":[-175,-281,374,304]}},
  {"id":"crocodile/character","file":"crocodile/character.svg","root":"crocodile","name":"Crocodile","category":"reptiles","rig":"crocodile","sourceVersion":"crocodile-scaled-swim-20261130-95","modes":["idle","crawl","walk","run","swim","bask","sleep","gape","snap","hiss","talk"],"motionBounds":{"idle":[-250,-112,495,145],"crawl":[-252,-115,500,149],"walk":[-252,-115,500,149],"run":[-255,-117,508,153],"swim":[-260,-119,510,154],"bask":[-250,-115,498,154],"sleep":[-250,-112,495,145],"gape":[-250,-125,510,205],"snap":[-250,-125,520,205],"hiss":[-250,-115,500,167],"talk":[-250,-115,500,167]}},
  {"id":"chameleon/character","file":"chameleon/character.svg","root":"chameleon","name":"Chameleon","category":"reptiles","rig":"chameleon","sourceVersion":"chameleon-tail-connected-20261130-97","modes":["idle","walk","crawl","climb","scan","alert","catch","color-shift","sleep","talk"],"motionBounds":{"idle":[-209,-151,349,172],"walk":[-213,-154,357,177],"crawl":[-213,-154,357,177],"climb":[-222,-154,367,179],"scan":[-209,-151,349,172],"alert":[-211,-156,356,177],"catch":[-209,-154,486,176],"color-shift":[-209,-151,349,172],"sleep":[-209,-151,349,172],"talk":[-209,-151,354,172]}},
  {"id":"gecko/character","file":"gecko/character.svg","root":"gecko","name":"Gecko","category":"reptiles","rig":"gecko","sourceVersion":"gecko-house-toepads-20261130-98","modes":["idle","walk","crawl","run","climb","alert","tail-wag","lick","sleep","talk"],"motionBounds":{"idle":[-197,-105,344,128],"walk":[-200,-108,352,133],"crawl":[-200,-108,352,133],"run":[-204,-111,364,137],"climb":[-80,-173,150,335],"alert":[-197,-113,354,137],"tail-wag":[-204,-105,351,143],"lick":[-197,-105,355,128],"sleep":[-197,-105,344,128],"talk":[-197,-105,348,131]}},
  {"id":"spider/character","file":"spider/character.svg","root":"spider","name":"Spider","category":"arachnids","rig":"spider","sourceVersion":"spider-eight-legs-silk-20261130-99","modes":["idle","walk","crawl","run","climb","spin","hang","alert","sleep","talk"],"motionBounds":{"idle":[-139,-124,290,146],"walk":[-153,-128,316,151],"crawl":[-153,-128,316,151],"run":[-163,-135,336,158],"climb":[-170,-295,179,327],"spin":[-166,-124,317,153],"hang":[-170,-216,175,416],"alert":[-139,-127,305,149],"sleep":[-139,-124,290,146],"talk":[-139,-124,290,146]}},
  {"id":"scorpion/character","file":"scorpion/character.svg","root":"scorpion","name":"Scorpion","category":"arachnids","rig":"scorpion","sourceVersion":"scorpion-amber-pincers-20261130-100","modes":["idle","walk","crawl","run","alert","pinch","sting","sleep","talk"],"motionBounds":{"idle":[-169,-226,354,248],"walk":[-173,-229,360,252],"crawl":[-173,-229,360,252],"run":[-178,-232,370,255],"alert":[-169,-235,365,258],"pinch":[-169,-226,370,248],"sting":[-169,-240,375,263],"sleep":[-169,-226,354,248],"talk":[-169,-226,354,248]}},
  {"id":"cicada/character","file":"cicada/character.svg","root":"cicada","name":"Cicada","category":"insects","rig":"cicada","sourceVersion":"cicada-emerald-veined-wings-20261130-101","modes":["idle","walk","fly","hover","land","sing","rest","sleep","talk"],"motionBounds":{"idle":[-152,-126,247,148],"walk":[-153,-128,250,152],"fly":[-156,-243,257,337],"hover":[-156,-243,257,337],"land":[-156,-243,257,337],"sing":[-152,-126,247,148],"rest":[-152,-126,247,148],"sleep":[-152,-126,247,148],"talk":[-152,-126,247,148]}},
  {"id":"vulture/character","file":"vulture/character.svg","root":"vulture","name":"Vulture","category":"birds","rig":"vulture","sourceVersion":"vulture-griffon-soaring-20261130-102","modes":["idle","walk","fly","glide","soar","bank","land","feed","sleep","call","talk"],"motionBounds":{"idle":[-115,-190,206,211],"walk":[-118,-193,214,215],"fly":[-225,-330,425,380],"glide":[-225,-220,425,240],"soar":[-225,-220,425,240],"bank":[-235,-240,445,280],"land":[-225,-330,425,380],"feed":[-115,-190,235,215],"sleep":[-115,-190,206,211],"call":[-115,-190,206,211],"talk":[-115,-190,206,211]}},
  {"id":"parrot/character","file":"parrot/character.svg","root":"parrot","name":"Parrot","category":"birds","rig":"parrot","sourceVersion":"parrot-ringneck-green-20261130-103","modes":["idle","walk","hop","fly","glide","land","feed","preen","sleep","call","talk"],"motionBounds":{"idle":[-145,-155,222,177],"walk":[-150,-160,233,182],"hop":[-150,-180,233,202],"fly":[-165,-270,327,326],"glide":[-165,-192,327,219],"land":[-165,-270,327,326],"feed":[-145,-155,246,177],"preen":[-145,-158,222,180],"sleep":[-145,-155,222,177],"call":[-145,-155,222,177],"talk":[-145,-158,225,180]}},
  {"id":"magpie/character","file":"magpie/character.svg","root":"magpie","name":"Magpie","category":"birds","rig":"magpie","sourceVersion":"magpie-iridescent-longtail-20261130-104","modes":["idle","walk","hop","fly","glide","land","peck","preen","tail-flick","sleep","call","talk"],"motionBounds":{"idle":[-181,-148,268,184],"walk":[-184,-151,274,187],"hop":[-184,-173,274,209],"fly":[-182,-274,355,334],"glide":[-182,-195,355,245],"land":[-182,-274,355,334],"peck":[-181,-148,291,184],"preen":[-181,-151,268,187],"tail-flick":[-181,-148,268,211],"sleep":[-181,-148,268,195],"call":[-181,-148,268,184],"talk":[-181,-148,268,184]}},
  {"id":"quail/character","file":"quail/character.svg","root":"quail","name":"Quail","category":"birds","rig":"quail","sourceVersion":"quail-common-speckled-20261130-105","modes":["idle","walk","run","peck","forage","sleep","fly","glide","flush","call","talk"],"motionBounds":{"idle":[-119,-148,224,168],"walk":[-123,-150,231,171],"run":[-129,-153,241,175],"peck":[-119,-148,250,170],"forage":[-123,-150,252,173],"sleep":[-119,-148,237,169],"fly":[-153,-245,270,290],"glide":[-147,-180,264,199],"flush":[-163,-284,290,329],"call":[-119,-151,224,171],"talk":[-119,-151,224,171]}}
];

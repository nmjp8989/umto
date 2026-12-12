'use strict';

(() => {
 const styles=Object.freeze({
  premium:{
   label:'Premium Toon',
   ink:'#161011',
   outline:{face:10.5,profile:9.5,body:4.8,arm:2.6,handDetail:2.8,silhouetteStroke:.84},
   mouth:{line:7.5,width:1.08,expression:1.15},
   head:{w:1,h:1},
   hair:{inkWidth:7.2,hairlineWidth:5.4,sheen:'#fff7ee',sheenOpacity:.20,shadeOpacity:.16,hatch:false},
   beard:{strokeScale:.96,sheen:'#fff7ee',sheenOpacity:.22,shadeOpacity:.16,hatch:false},
   headwear:{strokeScale:.94,sheen:'#fff9ef',highlightOpacity:.22,shadeOpacity:.14,hatch:false},
   shoe:{sole:'#e7e0d3',soleShade:'#c8bfb0',detailWidth:3.8,sheen:'#fffaf0',sheenOpacity:.22,hatch:false},
   glasses:{strokeScale:1,sheen:'#ffffff',sheenOpacity:.30,hatch:false}
  },
  premiumPop:{
   label:'Premium Toon Pop',
   ink:'#281921',
   outline:{face:9,profile:8.5,body:4.8,arm:2.6,handDetail:2.8,silhouetteStroke:.84},
   mouth:{line:7.5,width:1.11,expression:1.15},
   head:{w:1.085,h:1.035},
   hair:{inkWidth:7.2,hairlineWidth:5.4,sheen:'#fff7ee',sheenOpacity:.085,shadeOpacity:.16,hatch:false},
   beard:{strokeScale:.96,sheen:'#fff7ee',sheenOpacity:.09,shadeOpacity:.16,hatch:false},
   headwear:{strokeScale:.94,sheen:'#fff9ef',highlightOpacity:.09,shadeOpacity:.14,hatch:false},
   shoe:{sole:'#e7e0d3',soleShade:'#c8bfb0',detailWidth:3.8,sheen:'#fffaf0',sheenOpacity:.09,hatch:false},
   glasses:{strokeScale:1,sheen:'#ffffff',sheenOpacity:.14,hatch:false}
  },
  cinematic:{
   label:'Cinematic Toon',
   ink:'#1b1928',
   outline:{face:8.4,profile:7.4,body:5,arm:3,handDetail:2.6,silhouetteStroke:.80},
   head:{w:.96,h:1.03},
   hair:{inkWidth:6.8,hairlineWidth:4.8,sheen:'#ffe8c4',sheenOpacity:.24,shadeOpacity:.24,hatch:false},
   beard:{strokeScale:.90,sheen:'#ffe8c4',sheenOpacity:.25,shadeOpacity:.24,hatch:false},
   headwear:{strokeScale:.88,sheen:'#ffecd0',highlightOpacity:.26,shadeOpacity:.20,hatch:false},
   shoe:{sole:'#d9d8e2',soleShade:'#9fa3b8',detailWidth:3.4,sheen:'#ffe8c4',sheenOpacity:.24,hatch:false},
   glasses:{strokeScale:.96,sheen:'#ffeccf',sheenOpacity:.34,hatch:false}
  },
  clearLine:{
   label:'Clear Line',
   ink:'#252633',
   outline:{face:8,profile:8,body:4.5,arm:3.5,handDetail:2.6,silhouetteStroke:.78},
   mouth:{line:5.5,width:1,expression:1},
   head:{w:.99,h:1.01},
   hair:{inkWidth:6.0,hairlineWidth:4.5,sheen:'#ffffff',sheenOpacity:.16,shadeOpacity:0,hatch:false},
   beard:{strokeScale:.84,sheen:'#ffffff',sheenOpacity:.14,shadeOpacity:.04,hatch:false},
   headwear:{strokeScale:.82,sheen:'#ffffff',highlightOpacity:.16,shadeOpacity:.05,hatch:false},
   shoe:{sole:'#f4f2ec',soleShade:'#e0ddd4',detailWidth:3.2,sheen:'#ffffff',sheenOpacity:.16,hatch:false},
   glasses:{strokeScale:.86,sheen:'#ffffff',sheenOpacity:.24,hatch:false}
  },
  sundayComics:{
   label:'Sunday Comics',
   ink:'#25171b',
   outline:{face:19,profile:17,body:11,arm:6,handDetail:4.2,silhouetteStroke:1.24},
   mouth:{line:10,width:1.14,expression:1.2},
   head:{w:1.04,h:.96},
   hair:{inkWidth:10.4,hairlineWidth:7.2,sheen:'#fff7e2',sheenOpacity:.28,shadeOpacity:.22,hatch:'comic'},
   beard:{strokeScale:1.22,sheen:'#fff7e2',sheenOpacity:.28,shadeOpacity:.22,hatch:'comic'},
   headwear:{strokeScale:1.24,sheen:'#fff6df',highlightOpacity:.26,shadeOpacity:.20,hatch:'comic'},
   shoe:{sole:'#eee5d3',soleShade:'#beb09a',detailWidth:5.4,sheen:'#fff7e2',sheenOpacity:.26,hatch:false},
   glasses:{strokeScale:1.28,sheen:'#fff7e2',sheenOpacity:.38,hatch:false}
  },
  physicalComedy:{
   label:'Physical Comedy',
   ink:'#1f1724',
   outline:{face:13,profile:12,body:7,arm:4.5,handDetail:3.6,silhouetteStroke:1.08},
   mouth:{line:8.5,width:1.19,expression:1.55},
   head:{w:1.075,h:.93},
   hair:{inkWidth:9.0,hairlineWidth:6.4,sheen:'#ffffff',sheenOpacity:.30,shadeOpacity:.14,hatch:false},
   beard:{strokeScale:1.10,sheen:'#ffffff',sheenOpacity:.28,shadeOpacity:.15,hatch:false},
   headwear:{strokeScale:1.12,sheen:'#ffffff',highlightOpacity:.28,shadeOpacity:.12,hatch:false},
   shoe:{sole:'#f4eee1',soleShade:'#cfc5b3',detailWidth:4.8,sheen:'#ffffff',sheenOpacity:.32,hatch:false},
   glasses:{strokeScale:1.32,sheen:'#ffffff',sheenOpacity:.40,hatch:false}
  },
  storybook:{
   label:'Storybook Gouache',
   ink:'#3a2224',
   outline:{face:6.0,profile:5.4,body:4.2,arm:2.3,handDetail:2.5,silhouetteStroke:.72},
   head:{w:1.035,h:.955},
   hair:{inkWidth:5.8,hairlineWidth:4.6,sheen:'#fff4de',sheenOpacity:.26,shadeOpacity:.22,hatch:'gouache'},
   beard:{strokeScale:.78,sheen:'#fff4de',sheenOpacity:.24,shadeOpacity:.22,hatch:'gouache'},
   headwear:{strokeScale:.78,sheen:'#fff4df',highlightOpacity:.24,shadeOpacity:.20,hatch:'gouache'},
   shoe:{sole:'#f1e3cb',soleShade:'#cfb494',detailWidth:3.3,sheen:'#fff4de',sheenOpacity:.24,hatch:false},
   glasses:{strokeScale:.92,sheen:'#fff5e0',sheenOpacity:.30,hatch:false}
  },
  farside:{
   label:'Far Side Ink',
   ink:'#1c1816',
   outline:{face:8.5,profile:7.5,body:6.2,arm:3.4,handDetail:3.2,silhouetteStroke:.92},
   head:{w:.965,h:1.055},
   hair:{inkWidth:7.4,hairlineWidth:5.6,sheen:'#f6eee0',sheenOpacity:.10,shadeOpacity:.16,hatch:'pen'},
   beard:{strokeScale:.96,sheen:'#f6eee0',sheenOpacity:.10,shadeOpacity:.18,hatch:'pen'},
   headwear:{strokeScale:.95,sheen:'#f5efe2',highlightOpacity:.10,shadeOpacity:.18,hatch:'pen'},
   shoe:{sole:'#ddd5c5',soleShade:'#b5aa98',detailWidth:4.2,sheen:'#f7f1e4',sheenOpacity:.10,hatch:true},
   glasses:{strokeScale:1.14,sheen:'#f8f3e8',sheenOpacity:.26,hatch:true}
  }
 });
 const labels=Object.freeze(Object.fromEntries(Object.entries(styles).map(([key,style])=>[key,style.label])));
 const normalize=value=>Object.hasOwn(styles,value)?value:'premium';
 globalThis.UmtoCharacterStyles=Object.freeze({styles,labels,normalize});
})();

'use strict';

(() => {
 const styles=Object.freeze({
  premium:{label:'Premium Toon',ink:'#161011',outline:{face:10.5,profile:9.5,body:4.8,arm:2.6,handDetail:2.8,silhouetteStroke:.76},mouth:{line:7.5,width:1.08,expression:1.15}},
  cinematic:{label:'Cinematic Toon',ink:'#1b1928',outline:{profile:7,body:5,arm:3}},
  clearLine:{label:'Clear Line',ink:'#252633',outline:{face:8,profile:8,body:4.5,arm:3.5},mouth:{line:5.5,width:1,expression:1}},
  sundayComics:{label:'Sunday Comics',ink:'#25171b',outline:{face:19,profile:17,body:11,arm:6},mouth:{line:10,width:1.14,expression:1.2}},
  physicalComedy:{label:'Physical Comedy',ink:'#1f1724',outline:{face:13,profile:12,body:7,arm:4.5},mouth:{line:8.5,width:1.19,expression:1.55}}
 });
 const labels=Object.freeze(Object.fromEntries(Object.entries(styles).map(([key,style])=>[key,style.label])));
 const normalize=value=>Object.hasOwn(styles,value)?value:'premium';
 globalThis.UmtoCharacterStyles=Object.freeze({styles,labels,normalize});
})();

// World-space bounds keep contact slightly inside each painted silhouette.
const hurdleArt={
 crate:{width:86,height:78,halfWidth:36,clearance:73,label:'Box'},
 cart:{width:286,height:197,halfWidth:100,clearance:188,highJump:true,label:'Tomato cart'},
 goat:{width:78,height:58,halfWidth:31,clearance:52,label:'Little goat'},
 block:{width:82,height:52,halfWidth:34,clearance:47,label:'Stone block'},
 hay:{width:108,height:70,halfWidth:42,clearance:62,label:'Haystack'},
 bricks:{width:96,height:48,halfWidth:40,clearance:44,label:'Red bricks'},
 dog:{width:77,height:35,halfWidth:32,clearance:31,label:'Sleeping dog'},
 widePuddle:{width:142,height:26,halfWidth:64,clearance:10,label:'Wide puddle'},
 puddle:{width:104,height:22,halfWidth:45,clearance:9,label:'Puddle'}
};
async function loadHurdleImages(){
 return Promise.all([...Object.keys(hurdleArt),'dog-alert'].map(async kind=>{
  const image=new Image();
  image.src='./art/hurdles/'+(kind==='dog'?'sleeping-dog':kind==='widePuddle'?'puddle':kind)+'.webp';
  await image.decode();return [kind,image];
 }));
}

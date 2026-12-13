// Camera-space depth for the conversation sets. The ground begins just
// in front of the furthest prop that should stay rigid as the lens moves.
const places = [
  ['classroom','Classroom',576,633],
  ['lounge','Family lounge',562,642],
  ['grandparents','Grandparents’ room',550,637],
  ['parents','Parents’ room',558,640],
  ['kids','Kids’ room',571,637],
  ['house','Outside the family house',497,614],
  ['friend-lounge','Friend’s lounge',547,636],
  ['friend-room','Friend’s kids’ room',546,636],
  ['play','Playground',517,615],
  ['street','Neighbourhood street',565,628],
  ['park','Park',519,620],
  ['bazaar','Bazaar',507,616],
  ['village','Village courtyard and fields',528,620],
  ['school','Khalsa School exterior',514,619],
  ['canteen','School canteen',511,620],
  ['kitchen','Family kitchen',574,640]
];
export const conversationSets = places.map(([slug,label,seam,feetY],i)=>({
  id:'panth-'+slug,label,category:'Little Panth · 2.5D',path:'panth/'+(i+1)+'.webp',
  feetY,seam,width:1920,height:1080,repeat:false,safeActorX:[360,920]
}));

// Each interval is affine, with the same location along its shared edge.
// The far wall tracks a fraction of the camera movement. The carpet or
// paving catches up at the actor line, then passes it in the foreground.
export function planes(entry,[x,y,w,h]){
  const W=1280,H=720;
  const zoom=Math.max(0,1-w/W);
  const cx=x+w/2-W/2,cy=y+h/2-H/2;
  const depth=.23,scale=1-depth*zoom;
  const tx=(1-scale)*W/2+cx*depth,ty=(1-scale)*H/2+cy*depth;
  const seam=entry.seam,ground=entry.feetY;
  const left=tx,right=tx+scale*W;
  const offset=Math.max(x-left,Math.min(x+w-right,-cx*depth));
  const rise=Math.min(ground-seam-8,ty+(scale-1)*seam);
  const floorY=1-rise/(ground-seam);
  const slope=offset/(ground-seam);
  const near=Math.max(x-left,Math.min(x+w-right,offset*1.25));
  const edge=(near-offset)/(H-ground);
  return [
    [0,seam,[scale,0,0,scale,tx,ty]],
    [seam,ground,[scale,0,slope,floorY,tx-slope*seam,(1-floorY)*ground]],
    [ground,H,[scale,0,edge,1,tx+offset-edge*ground,0]]
  ];
}

export function tour(withActors){
  return {version:2,scenes:conversationSets.map(({id,label,feetY},i)=>{
    const frames=96;
    const actors=withActors?['gurleen','manveer'].map((key,j)=>({
      id:key,preset:'model-panth-'+key,x:j?805:475,y:feetY,view:j?'left':'right',
      clips:[{id:key+'-gesture',kind:j===i%2?'explain':'idle',start:0,length:frames,view:j?'left':'right'}]
    })):[];
    return {id,name:label,set:id,frames,actors,camera:[{id:'lens',start:0,length:frames,kind:'wide',
      placement:'manual',x:i%2?565:715,y:404,move:i%2?'zoom-out':'zoom-in',zoom:24,
      follow:false,target:'',partner:''}]};
  })};
}

// X and Z are metres. Rectangles include clearance for the largest child.
export const stops=[['Home',-9,-3.7],['Village lane',0,5.4],['School gate',9,2.5],['Classroom',9,-3.3]];
export const walls=[];
export function block(x,z,w,d){
 const a=w/2+.37,b=d/2+.37;
 walls.push([x-a,z-b,x+a,z+b]);
}
export const distance=([x,z],[a,b])=>Math.hypot(x-a,z-b);
export function clear([x,z],[a,b]){
 if(a<-16||a>16||b>8||b< -6.3)return false;
 return !walls.some(([l,t,r,u])=>{
  let lo=0,hi=1;
  for(const [v,d,min,max] of [[x,a-x,l,r],[z,b-z,t,u]]){
   if(!d){if(v<=min||v>=max)return false;continue}
   const p=(min-v)/d,q=(max-v)/d;
   lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));
  }
  return lo<hi;
 });
}
let graph;
export function path(from,to){
 if(clear(from,to))return [from,to];
 // Reuse the static obstacle corners across requests.
 if(!graph)graph=walls.flatMap(([l,t,r,u])=>[[l,t],[l,u],[r,t],[r,u]]).filter(p=>clear(p,p));
 const points=[from,to,...graph],cost=points.map(()=>Infinity),prev=[],seen=new Set();
 cost[0]=0;
 for(;;){
  let i=-1;
  cost.forEach((v,k)=>{if(!seen.has(k)&&v<(cost[i]??Infinity))i=k});
  if(i<0)return [];
  if(i===1){const route=[];for(;i!=null;i=prev[i])route.unshift(points[i]);return route}
  seen.add(i);
  points.forEach((p,j)=>{
   const d=cost[i]+distance(points[i],p);
   if(!seen.has(j)&&d<cost[j]&&clear(points[i],p)){cost[j]=d;prev[j]=i}
  });
 }
}

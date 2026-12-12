// Deterministic terrain. Triangles share positions but retain distinct normals
// on the crags. Camera motion changes the actual mountain and shoreline silhouettes.
let seed;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const clamp=x=>Math.min(1,Math.max(0,x));
const mix=(a,b,t)=>a+(b-a)*t;
function hash(x,z){
  let h=Math.imul(x,374761393)+Math.imul(z,668265263);
  h=Math.imul(h^(h>>>13),1274126177);
  return ((h^(h>>>16))>>>0)/4294967296;
}
function noise(x,z){
  const i=Math.floor(x),j=Math.floor(z);
  let u=x-i,v=z-j;u*=u*(3-2*u);v*=v*(3-2*v);
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);
}
function ridges(x,z){
  let n=0,a=1;
  for(let k=0;k<6;k++){
    n+=a*(.5-Math.abs(2*noise(x,z)-1));a*=.53;
    [x,z]=[1.68*x-1.27*z,1.27*x+1.68*z];
  }
  return n;
}
const peaks=[[0,920,352],[-173,958,228],[180,954,254],[324,890,192],[-402,850,207],[-540,934,258],[618,985,270],[870,900,217],[-850,850,225]];
function height(x,z){
  const dx=x+41*(noise(x*.009,z*.007)-.5);
  let h=-100;
  for(const [px,pz,top] of peaks)h=Math.max(h,top-Math.hypot((dx-px)*1.06,(z-pz)*.86));
  const detail=ridges(x*.015,z*.014);
  const flank=Math.abs(x)-Math.max(55,Math.abs(380-z)*.46);
  const coast=Math.min(flank*.69,48+Math.abs(x)*.14+57*(noise(x*.006,z*.009)-.5))-Math.abs(z-400)*.08;
  return Math.max(h+detail*52,coast+detail*23, (z-560)*.11+detail*18+noise(x*.01,z*.012)*24)-8;
}
export function terrain(){
  const vertices=[];
  function tri(a,b,c,type=0){
    for(const v of [a,b,c])vertices.push(...v,type);
  }
  function grid(nx,nz,at,type=0){
    let last=[];
    for(let j=0;j<=nz;j++){
      const row=[];
      for(let i=0;i<=nx;i++){
        row.push(at(i/nx,j/nz));
        if(i&&j){
          tri(last[i-1],row[i-1],row[i],type);tri(last[i-1],row[i],last[i],type);
        }
      }
      last=row;
    }
  }
  grid(365,222,(u,v)=>{
    const x=(u-.5)*2120,z=v*1300-50;
    return [x,height(x,z),z];
  });
  const mountains=vertices.length/4;
  seed=113;
  function pine(x,y,z,h){
    for(let j=0;j<3;j++){
      const s=h*(1-j*.23),tip=[x,y+h*(.58+.21*j),z];
      for(let k=0;k<5;k++){
        const base=i=>[x+Math.sin(i*1.257)*s*.21,y+h*(.05+j*.225),z+Math.cos(i*1.257)*s*.21];
        tri(base(k),tip,base(k+1),1+j*.09);
      }
    }
  }
  for(let i=0;i<2000;i++){
    const x=(random()-.5)*920,z=260+random()*500,y=height(x,z);
    if(y>4&&y<99)pine(x,y-3,z,9+random()*15);
  }
  const coast=vertices.length/4;
  const ground=(x,z)=>2*noise(x*.04,z*.028)+1.3*noise(.12*x,.11*z)+Math.min(20,.07*Math.abs(x));
  grid(108,154,(u,v)=>{
    const x=(u-.5)*740,z=v*790-120;
    return [x,ground(x,z),z];
  },2);
  const meadow=vertices.length/4;
  for(let i=0;i<760;i++){
    const x=(random()<.5?-1:1)*(12+random()**2*95),z=-65+random()*525;
    pine(x,ground(x,z)-.6,z,9+random()*24);
  }
  const forest=vertices.length/4;
  grid(185,164,(u,v)=>{
    const x=(u-.5)*880,z=v*860-130;
    return [x,7*Math.sin(x*.023+z*.044)+4*Math.sin(x*.062-z*.027)+2.5*noise(x*.04,z*.04),z];
  },3);
  const desert=vertices.length/4;
  for(let i=0;i<15000;i++){
    const x=(random()-.5)*132,z=-15+random()*355,y=ground(x,z)-.15;
    const h=.6+random()*1.5;
    tri([x-.19,y,z],[x+.25,y+h,z],[x+.19,y,z],4+random());
  }
  return {data:new Float32Array(vertices),mountains,coast,meadow,forest,desert,end:vertices.length/4};
}

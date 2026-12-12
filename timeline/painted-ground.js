// World-space geometry shared by the inland camera moves. The centre
// corridor is kept clear for the low forest and meadow flights.
export function paintedGround(land) {
  let seed=363;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const {sin,cos,abs}=Math;
  const sand=land==='desert', meadow=land==='meadow';
  function ground(x,z){
    if(sand)return 8*sin(z*.037+x*.024+1.5*sin(x*.027))+4*sin(x*.043-z*.053)+1.8*sin(z*.084+x*.05);
    const side=Math.min(1,Math.max(0,(abs(x)-12)/130));
    return 1.1*sin(.07*x+.04*z)+.6*cos(.085*z-.096*x)+side*(18+11*sin(z*.032+x*.015)+6*cos(x*.05+z*.041));
  }
  const data=[];
  function quad(a,b,c,d){data.push(...a,...b,...c,...c,...b,...d)}
  const point=(x,z)=>[x,ground(x,z),z,sand?-4:-6];
  // Sample more closely along the camera path.
  const axis=i=>Math.sign(i)*(abs(i)*1.5+.00028*abs(i)**3);
  for(let j=0;j<360;j++){
    const z=-160+j*2.5+Math.max(0,j-220)**2*.043;
    const next=-160+(j+1)*2.5+Math.max(0,j-219)**2*.043;
    for(let i=-145;i<145;i++){
      const x=axis(i),right=axis(i+1);
      quad(point(x,z),point(right,z),point(x,next),point(right,next));
    }
  }
  if(!sand){
    for(let i=0;i<4700;i++){
      const z=rand()*1080-100;
      const edge=meadow?68+28*cos(.024*z):13+2*cos(.042*z);
      const x=(rand()<.5?-1:1)*(edge+rand()**1.65*300);
      const y=ground(x,z)-.85,h=8+rand()*21,w=h*(.15+rand()*.097);
      quad([x-w,y,z,0],[x+w,y,z,1],[x-w,y+h,z,2],[x+w,y+h,z,3]);
    }
    for(let i=0;i<26000;i++){
      const x=(rand()-.5)*(meadow?88:32),z=rand()*490-72;
      const h=.19+rand()*.52,y=ground(x,z)-.12;
      const k=rand()<.22?8:4;
      quad([x-.28,y,z,k],[x+.28,y,z,k+1],[x-.28,y+h,z,k+2],[x+.28,y+h,z,k+3]);
    }
  }
  return new Float32Array(data);
}

export const groundMaterial = `
vec3 groundColour(vec3 w,float brush,float shade){
 vec2 p=w.xz;
 float grassy=fb(p*vec2(.63,1.27));
 float bands=fb(p*vec2(.031,.067)+vec2(.04*time,0.));
 float v=smoothstep(.21,.81,shade*.44+bands*.42+grassy*.25);
 vec3 grass=mix(vec3(.13,.28,.17),vec3(.86,.83,.345),v);
 if(zone==1.){
   float edge=smoothstep(2.,15.,abs(p.x)+4.*brush);
   grass*=1.-.56*edge;
   grass=mix(grass,vec3(.66,.53,.34)*(.64+.5*brush),1.-smoothstep(1.,3.,abs(p.x+sin(p.y*.092))+.98*grassy));
 }
 if(wet<0.)grass=mix(grass,vec3(.76,.87,.98),smoothstep(.32,.6,brush));
 return grass;
}
vec3 sandColour(vec3 w,float brush){
 vec2 p=w.xz;
 float a=p.y*.037+p.x*.024+1.5*sin(p.x*.027);
 float b=p.x*.043-p.y*.053,c=p.y*.084+p.x*.05;
 float dx=8.*cos(a)*(.024+.0405*cos(p.x*.027))+.172*cos(b)+.09*cos(c);
 float dz=.296*cos(a)-.212*cos(b)+.1512*cos(c);
 float lit=smoothstep(-.21,.32,dx-.3*dz+.1*(brush-.5));
 float dune=sin(p.x*5.1+p.y*7.2+2.*sin(p.x*.34+p.y*.61));
 float ripple=dune*.029*(1.-smoothstep(5.,43.,distance(w,eye)));
 vec3 col=mix(vec3(.68,.314,.29),vec3(1.,.755,.385),lit);
 return col*(.9+.17*brush+ripple);
}
`;

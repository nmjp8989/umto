// Camera coordinates are metres, looking along +Z. All parameters are sampled
// from the clip frame so preview, reverse scrubbing and offline renders agree.
export const flights = {
  'painted-reveal': ['Painted alpine sunrise', 'ocean', 3, 72, 42, 10],
  'ocean-reveal': ['Ocean skim reveal', 'ocean', 3, 72, 42, 10],
  'cloud-break': ['Cloud break', 'ocean', 270, 75, 34, 9],
  'ridge-rise': ['Mountain crest', 'alpine', 16, 158, 48, 9],
  'forest-run': ['Forest flythrough', 'alpine', 5, 39, 62, 8],
  'dune-run': ['Dune rush', 'desert', 6, 50, 48, 8],
  'field-glide': ['Meadow glide', 'meadow', 3, 20, 53, 8],
  'summit-arc': ['Summit orbit', 'ocean', 178, 120, 37, 10],
  'grand-retreat': ['Epic pullback', 'alpine', 66, 203, 32, 9]
};
export const moves = {
  'crane-up': 'Crane up reveal', 'crane-down':'Crane down',
  'pan-left':'Pan left', 'pan-right':'Pan right', 'rise-back':'Rising pullback',
  'hero-push':'Hero push-in', 'sweep-in':'Sweeping push-in', 'detail-wide':'Detail to wide'
};
export const climates={ocean:'Ocean',alpine:'Pine valley',desert:'Sand dunes',meadow:'Meadow'};
export const lighting={dawn:'Sunrise',day:'Daylight',dusk:'Twilight',night:'Moonlight'};
export const weather={clear:'Clear',mist:'Mountain mist',rain:'Rain',snow:'Snow'};
export const isFlight = key => Object.hasOwn(flights,key);
export const ranges={low:[2,350],high:[2,350],speed:[25,160],reveal:[15,80],intensity:[0,100]};
export function defaults(key) {
  const [,land,low,high,reveal]=flights[key];
  const light = {'ridge-rise':'day','field-glide':'day','forest-run':'day','summit-arc':'dusk','grand-retreat':'night'}[key] ?? 'dawn';
  const weather = key==='cloud-break'?'mist':key==='ridge-rise'?'snow':'clear';
  return {...(key==='painted-reveal'?{}:{painted:true}),land,low,high,reveal,speed:100,intensity:70,light,weather,sound:false};
}
export function readFlight(key,input) {
  if (!input || Array.isArray(input) || typeof input!=='object') return null;
  const value=defaults(key);
  // Missing style identifies a saved clip authored with the original renderer.
  if(input.painted===undefined)delete value.painted;
  for(const field of Object.keys(value)){
    const x=input[field];
    if (ranges[field]) {
      const [a,b]=ranges[field];
      if(!Number.isFinite(x)||x<a||x>b)return null;
    } else if ((field==='sound'||field==='painted')?typeof x!=='boolean':
        typeof x!=='string'||!Object.hasOwn(({light:lighting,weather,land:climates})[field],x))return null;
    value[field]=x;
  }
  if(key==='painted-reveal' && (value.land!=='ocean'||value.light!=='dawn'))return null;
  return value;
}
const mix=(a,b,t)=>a+(b-a)*t;
const limit=x=>Math.min(1,Math.max(0,x));
function curve(a,b,t){
  const u=limit((t-a)/(b-a));
  return u*u*u*(10+u*(-15+6*u));
}
export function flightPose(key,c,t) {
  const s=c.speed/100, f=c.intensity/100, mid=c.reveal/100;
  const lift=curve(mid*.48,mid+(1-mid)*.78,t);
  const progress=(1-Math.pow(1-t,1+s*1.35));
  const travel=progress*(.44+.56*s);
  let x=0,z=240*travel,y=mix(c.low,c.high,lift),yaw=0,roll=0;
  let pitch=mix(-.53,.108,lift),fov=mix(1.04,.83,lift);
  const bend=Math.sin(Math.PI*t);
  switch(key){
    case "painted-reveal":
      pitch=mix(-.53,.176,lift);x=8*f*Math.sin(progress*6.28);roll=.033*f*Math.sin(t*10)*(1-lift);break;
    case 'cloud-break':
      z=310*travel;pitch=mix(-.53,.12,lift);x=-65*(1-lift)*Math.min(1,y/90);yaw=.07*(1-lift);break;
    case 'ridge-rise':
      z=40+290*travel;pitch=mix(-.33,.045,lift);x=-5*(1-lift);break;
    case 'forest-run':
      z=-40+344*travel;pitch=mix(-.06,.16,lift);x=6*Math.sin(t*6.28)*f;roll=.055*f*Math.sin(t*9);break;
    case 'field-glide':case 'dune-run':
      z=285*travel;pitch=mix(-.32,.1,lift);yaw=.09*(1-lift);x=7*f*bend;break;
    case 'summit-arc': {
      const angle=mix(-.58,.55,progress)*(.56+.44*s);
      x=620*Math.sin(angle);z=920-620*Math.cos(angle);yaw=-angle;
      pitch=.10;roll=.045*f*bend;fov=.88;break;
    }
    case 'grand-retreat':
      z=445-395*travel;pitch=mix(.18,-.09,lift);fov=mix(.68,1.09,lift);break;
    default: x=8*f*Math.sin(progress*6.28);roll=.033*f*Math.sin(t*10)*(1-lift);
  }
  if(c.painted){
    if(key==='ocean-reveal'||key==='cloud-break')pitch=mix(-.53,.176,lift);
    if(key==='ridge-rise')pitch=mix(-.33,.12,lift);
    if(key==='grand-retreat')pitch=mix(.23,.055,lift);
    if(key==='summit-arc'){
      // Hold the summit in frame and stay inside the inlet.
      const angle=-yaw*.44;
      x=600*Math.sin(angle);z=780-600*Math.cos(angle);yaw=-angle;
      pitch=.167;
    }
  }
  // The orbit crosses the wooded shoulders of the valley.
  if(key==='summit-arc') y=Math.max(y,Math.min(210,Math.max(0,Math.abs(x)-100)*.46+23));
  if(c.land!=='ocean')y+=c.land==='desert'?15:5;
  return {x,y,z,pitch,yaw,roll,fov,lift,progress};
}
// Constrain the start and end boxes separately. A pan must have travel
// even when the underlying shot is a full-width establishing plate.
export function plateMove(key,t,focus,normal,spread,zoom,camera){
  const z=zoom/100,e=curve(0,1,t),a=Math.max(180,spread,normal*(1-z));
  const w=Math.min(1280,normal),travel=Math.min(1280-a,1280*z);
  const box=(x,y,width)=>camera.framing('wide',{x,y},{width});
  const {x,y}=focus;
  let from=box(x,y,a),to=box(x,y,w);
  const cx=Math.max(a/2+travel/2,Math.min(1280-a/2-travel/2,x));
  const cy=Math.max((a+travel)*9/32,Math.min(720-(a+travel)*9/32,y));
  if(key.startsWith('pan-')){
    const dx=(key==='pan-left'?1:-1)*travel/2;
    from=box(cx+dx,y,a);to=box(cx-dx,y,a);
  }else if(key.startsWith('crane-')){
    const dy=(key==='crane-up'?1:-1)*travel*9/32;
    from=box(x,cy+dy,a);to=box(x,cy-dy,a);
  }else if(key==='hero-push'||key==='sweep-in'){
    from=box(x+(key==='sweep-in'?-travel*.6:0),y+travel*.24,w);
    to=box(x,y-42,a);
  }else if(key==='rise-back'){
    from=box(x,y+travel*.34,a);to=box(x,y-travel*.25,w);
  }else if(key==='detail-wide'){
    from=box(x,y,Math.max(180,spread,a*.6));to=box(640,360,1280);
  }
  return from.map((v,i)=>mix(v,to[i],e));
}

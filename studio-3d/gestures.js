// Local seconds, no previous-frame state: playback, thumbnails and scrubbing agree.
const ease=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)};
export function gesture(action,t,duration=Infinity){
  if(!['dance','wave','explain'].includes(action))return null;
  const ramp=Math.min(.34,duration*.3);
  const blend=ease(Math.min(t,duration-t)/Math.max(.001,ramp));
  const beat=Math.sin(t*5.4),dance=action==='dance';
  return {blend,beat,dance,arm(s){
    if(action==='wave'){
      if(s<0)return null;
      const swing=Math.sin(8*t);
      return {lift:1.12+.024*swing,twist:1.23,bend:1.60+.215*swing,
        pitch:.03,roll:.16*Math.sin(8*t-.62),turn:0};
    }
    if(action==='explain'){
      const emphasis=.5+.5*s*Math.sin(3.3*t);
      return {forward:.26+.29*emphasis,lift:.19+.18*emphasis,twist:-.34+.19*emphasis,
        bend:.77+.37*emphasis,pitch:.04,roll:.08,turn:1.33};
    }
    const pulse=s*beat;
    return {lift:1.05+.33*pulse,twist:.92+.16*pulse,
      bend:1.31+.22*Math.cos(t*5.4+s*.82),pitch:.06,roll:.14*pulse,turn:.16};
  }};
}

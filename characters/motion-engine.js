// Shared continuous motion curves and inexpensive SVG update helpers.
(function(g){'use strict';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
function stride(phase,duty,amplitude,height){
 const t=((phase%1)+1)%1,stance=t<duty;
 if(stance)return {x:amplitude*(1-2*t/duty),lift:0,stance};
 const u=(t-duty)/(1-duty),m=-2*amplitude*(1-duty)/duty;
 return {x:-amplitude+m*u+(6*amplitude-3*m)*u*u+(-4*amplitude+2*m)*u*u*u,lift:height*Math.sin(Math.PI*u)**2,stance};
}
// Idle keys are periodic and can be sampled in any order when scrubbing.
const idleDuration=6.4;
function idleMotion(seconds){
 const t=((seconds%idleDuration)+idleDuration)%idleDuration;
 const phase=t*Math.PI*2/idleDuration;
 const breath=(1-Math.cos(phase*2))*.5;
 const sway=Math.sin(phase)*.77+Math.sin(phase*2)*.23;
 const blinkAt=center=>smooth(1-Math.abs(t-center)/.12);
 return {
  breath, sway, shoulderLag:Math.sin(phase-.26), hairLag:Math.sin(phase-.48),
  blink:Math.max(blinkAt(1.24),blinkAt(4.48)),
  gaze:Math.sin(phase-.28)*7
 };
}
// Small, offset preparation, accent and settle poses. Each cue eases
// back through neutral before the next beat, so a hold can remain readable.
function actingFlex(action,t){
 const pulse=(start,peak,end)=>smooth((t-start)/(peak-start))*(1-smooth((t-peak)/(end-peak)));
 if(['surprise','delight','astonished'].includes(action)){
  return -.016*pulse(0,.14,.28)+.021*pulse(.16,.37,.76)-.008*pulse(.54,.77,1.16);
 }
 if(action==='laugh')return -.014*pulse(.46,.72,.99)-.011*pulse(1.01,1.20,1.52)-.008*pulse(1.52,1.80,2.17);
 return -.006*pulse(.10,.32,.55)+.008*pulse(.37,.72,1.25)-.005*pulse(1.85,2.25,2.87);
}
// Continuous body channels, independent of palette and SVG structure.
// Sample from time and the authored pose, including during a backwards seek.
// New gestures inherit the shoulder response from their arm rotations.
function bodyDynamics(action,time,duration,pose,delay){
 if(pose.matha||pose.waistPitch||action==='neutral'||action==='stand')return null;
 const t=((time%duration)+duration)%duration;
 const idle=action==='idle',step=action==='walk',dance=action==='dance';
 const full=idle||step,weight=full?1:smooth(t/.34)*smooth((duration-t)/.56);
 const frequency=2*Math.PI/(step?1.2:idle?idleDuration:dance?1.8:duration);
 const phase=t*frequency,lag=phase-frequency*delay;
 const lift=side=>{
  const arm=pose.arms?.[side];
  return arm?smooth((Math.abs(arm[0])+Math.abs(arm[1])*.36-21)/92):0;
 };
 const left=lift('left'),right=lift('right');
 const swing=step?Math.sin(phase-.4):idle?Math.sin(phase)*.45:
  dance?Math.sin(phase)*1.4:clamp((pose.angle||0)/12,-1,1);
 const inhale=idle?-Math.cos(2*phase):step?-Math.cos(2*phase-.35)*.55:
  action==='breathe'?Math.sin(1.75*t):clamp((pose.waistBreath||0)*35,-1,1)+.25*Math.sin(phase);
 const sweep=step?Math.sin(lag):idle?.27*Math.sin(lag):dance?Math.sin(lag)*1.2:
  .32*Math.sin(lag)+.22*Math.sin(lag*2)+(right-left)*.5;
 return {
  ribs:weight*inhale*.032,
  curve:weight*(swing*13+(right-left)*9),
  roll:weight*(swing*9+7*(left-right)),
  rise:weight*(inhale*4+8*(left+right)-(pose.body||0)),
  follow:weight*sweep,
  flutter:weight*(.65*Math.sin(2*lag-.36)+.35*Math.sin(lag)),
  gait:step?t:dance?t*2/3:null,
  stride:step?1:dance?.68*smooth(t/.38)*smooth((3.6-t)/.74):0
 };
}
const attr=(el,k,v)=>{if(el){const s=String(v);if(el.getAttribute(k)!==s)el.setAttribute(k,s);}};
const cache=new Map();
function tokens(s){if(cache.has(s))return cache.get(s);const a=s.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?/g)||[];if(cache.size>=512)cache.delete(cache.keys().next().value);cache.set(s,a);return a;}
const pattern=/[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?/g;
function interpolateAttribute(a,b,t){
 if(a===b||t>=1)return b;if(t<=0)return a;
 const x=a.match(pattern)||[],y=b.match(pattern)||[];
 if(!x.length||x.length!==y.length||a.replace(pattern,'#').replace(/[\s,]+/g,'')!==b.replace(pattern,'#').replace(/[\s,]+/g,''))return b;
 let i=0;return b.replace(pattern,()=>String(Number(mix(+x[i],+y[i++],t).toFixed(4))));
}
function speechPose(sequence,time,hz){const i=Math.floor(Math.max(0,time)*hz),key=sequence[i%sequence.length],from=i?sequence[(i-1)%sequence.length]:key;return {mouth:key,mouthFrom:from,mouthMix:from===key?1:clamp((time-i/hz)/Math.min(.065,.34/hz))};}
g.UmtoMotion=Object.freeze({clamp,mix,smooth,stride,idleDuration,idleMotion,actingFlex,bodyDynamics,attr,tokens,interpolateAttribute,speechPose});
})(globalThis);

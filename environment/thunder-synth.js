/* Thunder-Synth: browser JavaScript adaptation for Umto.
 * Original: https://github.com/thoralf-m/thunder-synth
 * Upstream revision: 55f605981cdc27d81b5740acc9ada133715eaab5
 * Licensed under Apache License 2.0 (see thunder-synth-LICENSE.txt).
 * Modified: port of the DSP, roll, clap, band filters, and faint crackle
 * from Rust to JS; seeded 32-bit PRNG and double precision arithmetic.
 * The statistical tables are copied from upstream src/clap_data.rs.
 * No recordings, network requests or third-party runtime are required.
 */
(function(g){
'use strict';
const RATE=22050,ROLL_LEN=66000,CLAP_LEN=66150,PI=Math.PI,FPS=1000,PRE=.06,NB=32;
const S={"CLAP_T":[-0.05,-0.01,0,0.002,0.005,0.01,0.02,0.035,0.06,0.1,0.15,0.25,0.4,0.6,0.9,1.3,1.8,2.2,2.6,2.9],"CLAP_DB":[[-35.34,-25.16,-21.74,-21.3,-20.86,-20.39,-18.45,-17.43,-16,-16.24,-22.34,-23.59,-25.05,-26.66,-27.79,-32.39,-35.58,-34.4,-33.66,-34.57],[-32.36,-25.47,-18.6,-17.82,-16.97,-16.63,-15.62,-11.88,-11.8,-13.09,-18.19,-21.23,-22.94,-24.51,-27.19,-30.29,-34.17,-33.09,-33.09,-33.77],[-32.25,-28.17,-19.26,-17.6,-16,-14.34,-12.14,-10.5,-12.35,-13.56,-13.97,-20.22,-21.91,-23.34,-27.06,-29.72,-31.33,-31.84,-33.04,-33.69],[-31.73,-29.87,-18.51,-17.35,-16.44,-15.97,-15.12,-15.97,-13.05,-11.91,-12.58,-20.22,-19.78,-22.31,-25.57,-27.41,-28.32,-30.38,-32.33,-32.8],[-35.01,-31.15,-18.82,-17.54,-16.6,-14.56,-12.19,-11.54,-15.49,-14.3,-14.44,-19.92,-17.29,-21.08,-26.23,-28.13,-31.72,-34.46,-36.47,-36.64],[-37.06,-34.16,-18.54,-16.75,-14.62,-12.77,-11.72,-12.26,-11.5,-12.98,-15.87,-18.38,-18.09,-21.34,-27.47,-29.58,-30.6,-34.04,-35.98,-36.15],[-34.79,-35.36,-20.17,-18.48,-17.51,-16.78,-16.36,-17.5,-15.23,-15.09,-20.05,-23.41,-25.07,-24.85,-29.59,-31.67,-31.26,-36.38,-38.86,-39.27],[-34.44,-36.2,-22.75,-20.36,-17.82,-15.09,-14.81,-15.04,-13.85,-19.57,-18.73,-25.38,-26.13,-26.89,-30.01,-32.98,-34.44,-38.21,-40.72,-41.38],[-36.63,-35.67,-23.12,-20.05,-17.82,-16.16,-14.59,-15.12,-14.18,-17.08,-21,-23.42,-24.91,-25.16,-29.08,-31.75,-34.19,-37.88,-40.83,-41.83],[-36.24,-35.04,-25.04,-21.21,-18.54,-15.4,-16.08,-17.07,-15.47,-16.19,-19.81,-24.76,-27.36,-26.52,-31.27,-32.8,-36.29,-40.44,-42.54,-43.1],[-34.38,-37.99,-29.11,-24.88,-20.33,-15.97,-17.62,-17.45,-15.24,-19.04,-19.45,-26.04,-25.2,-26.24,-30.99,-33.4,-37.09,-40.53,-42.69,-43.2],[-37.5,-38.62,-29.24,-23.56,-18.85,-17.91,-16.85,-19.18,-17.23,-19.68,-20.52,-25.41,-26.34,-27.09,-31.82,-35.18,-37.27,-40.41,-42.78,-43.48],[-37.84,-38.21,-31.4,-25.25,-22.37,-19.45,-16.53,-20.1,-20.03,-20.81,-21.67,-26.5,-28.57,-28.64,-34.12,-35.44,-37.67,-41.6,-44.34,-45.04],[-37.94,-40.16,-33.19,-26.64,-22.62,-22.81,-23.07,-21.26,-17.61,-22.79,-24.56,-29.4,-30.24,-30.79,-34.7,-36.04,-39.28,-42.84,-45.37,-46],[-39.44,-41.07,-34.23,-27.55,-22.96,-22.27,-22.46,-21.13,-21.53,-22.45,-26.11,-30.49,-29.1,-31.41,-35.63,-37.75,-40.37,-43.73,-46.07,-46.64],[-38.97,-41.47,-36.77,-28.17,-22.53,-23.34,-21.62,-22.81,-23.68,-22.77,-26.88,-30.07,-30.75,-33.13,-36.17,-38.54,-41.9,-45.91,-48.12,-48.78],[-40.21,-37.8,-37.11,-29.96,-23.87,-22.9,-24.96,-24.78,-21.32,-22.76,-27.8,-30.56,-32.38,-33.64,-37.72,-39.31,-43.32,-47.57,-49.77,-50.49],[-42.3,-42.35,-37.08,-31.84,-26.48,-24.41,-26.35,-25.64,-23.96,-24.67,-28.09,-31.59,-32.73,-35.24,-38.59,-40.61,-44.45,-48.43,-50.48,-51.12],[-44.33,-44.8,-39.34,-33.38,-26.04,-23,-27.65,-26.1,-26.52,-25.94,-28.42,-33.19,-33.94,-36.2,-39.75,-41.45,-46.78,-50.37,-52.27,-52.89],[-45.12,-43.51,-40.94,-35.98,-28.86,-25.32,-26.57,-27.32,-25.78,-28.08,-30.96,-34.43,-34.85,-37.23,-41.07,-43.53,-48.96,-52.66,-54.63,-55.4],[-46.05,-44.64,-38.46,-37.21,-30.34,-29.55,-26.13,-29.1,-27.81,-29.29,-31.81,-35.49,-35.33,-37.9,-42.67,-45.26,-50.71,-54.47,-56.69,-57.63],[-46.36,-45.55,-38.34,-37.27,-32.91,-27.89,-29.73,-28.21,-28.48,-29.35,-32.75,-36.13,-36.01,-39.67,-44.2,-46.93,-52.18,-56.34,-58.58,-59.5],[-47.72,-44.11,-41.07,-36.02,-34.67,-29.8,-30.23,-31.05,-27.7,-30,-35.58,-38.08,-37.32,-41.74,-46.15,-48.59,-54.5,-58.54,-61.14,-62.31],[-51.14,-46.56,-43.36,-38.87,-32.09,-33.38,-31.92,-33.73,-30.37,-31.77,-35.25,-39.67,-39.98,-44.06,-47.93,-51.34,-57.33,-61.4,-63.99,-65.09],[-53.58,-49.85,-47.62,-44.49,-37.96,-35.67,-34.07,-34.69,-33.91,-33.73,-37.01,-41.51,-42.52,-46.63,-51,-54.8,-60.12,-64.05,-66.42,-67.32],[-56.5,-49.29,-51.67,-44.99,-39.75,-36.36,-37.15,-35.13,-34.98,-34.75,-39.57,-44.05,-44.28,-48.56,-54.47,-57.91,-62.78,-66.36,-68.35,-68.84],[-56.65,-51.83,-50.26,-46.96,-41.32,-37.24,-39.03,-37.79,-36.64,-36.73,-41.65,-46.21,-46.87,-51.23,-56.71,-60.19,-64.8,-67.87,-69.59,-69.91],[-59.61,-57.16,-55.91,-50.89,-43.89,-37.21,-39.98,-38.53,-37.79,-38.97,-44.04,-48.03,-48.73,-53.5,-59.39,-62.34,-66.8,-69.08,-70.3,-70.53],[-62.45,-59.36,-58.04,-52.64,-44.86,-37.02,-42.51,-39.64,-38.62,-39.9,-46.12,-50.3,-51.02,-55.86,-61.45,-64.27,-68.04,-69.93,-70.75,-70.91],[-64.12,-61.74,-57.63,-52.42,-47.5,-39.91,-44.77,-41.97,-39.15,-39.86,-46.31,-52.49,-53.63,-57.73,-63.41,-65.81,-68.85,-70.33,-70.81,-70.82],[-65.2,-62.93,-59.92,-55.4,-47.65,-42.38,-45.85,-43.09,-39.61,-40.97,-47.52,-54.21,-55.23,-58.8,-64.78,-67.18,-69.38,-70.46,-70.8,-70.84],[-65.6,-64.47,-62.53,-55.44,-49.79,-44.3,-47.94,-45.66,-41.71,-41.84,-48.31,-55.48,-56.84,-60.43,-66.12,-67.96,-69.78,-70.62,-70.88,-70.92]],"CLAP_SPREAD":[6.9723,6.9749,5.7378,5.4843,5.6522,5.5936,5.5871,6.1871,6.4558,6.6713,7.5041,6.6847,6.3957,6.7031,6.5791,5.5159,6.9029,7.0138,6.8148,7.938,8.1473,8.4432,8.7482,8.7563,8.5989,9.0822,8.8042,8.3042,8.3468,8.6302,8.1571,7.578],"CLAP_FLUCT":[0.5562,0.6125,0.783,0.8028,0.9465,0.9864,1.1397,1.2633,1.5181,1.635,1.8291,2.122,2.0741,2.2978,2.2439,2.2939,2.3498,2.3978,2.5224,2.4475,2.5683,2.6347,2.6472,2.6167,2.6108,2.4364,2.3505,2.3088,2.3014,2.0899,2.0439,1.8501],"CLAP_BETA":[0.6667,0.5,0.25,0.3333,0.25,0.25,0.4167,0.75,0.5,0.6667,0.3333,0.5833,0.5833,0.6667,0.4167,0.6667,0.5833,0.8333,0.4167,0.5,0.6667,0.5,0.8333,0.75,0.5,0.4167,0.5,0.4167,0,0.25,0.1667,0.3333],"CLAP_SIGMA":[1,0,0,0,0,0,0,0,0,0,0.5,0.5,0,0,0.5,0.5,0.5,1,1,1,0,2,0.5,1,1,1.5,1,2,1,1.6667,1.6667,1.6667]};
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v)),lerp=(a,b,u)=>a+(b-a)*u,db=x=>Math.pow(10,x/20),buf=n=>new Float32Array(n);
const erb=f=>21.4*Math.log10(1+.00437*f),ierb=e=>(Math.pow(10,e/21.4)-1)/.00437;
const ea=erb(30),eb=erb(10000);
function rng(seed){
 let x=(Number(seed)>>>0)^0x9e3779b9;
 const uni=()=>{let t=x=(x+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 return {uni,range:(a,b)=>lerp(a,b,uni()),gauss:()=>Math.sqrt(-2*Math.log(Math.max(uni(),1e-12)))*Math.cos(2*PI*uni()),exp:mean=>-mean*Math.log(Math.max(1-uni(),1e-12))};
}
function white(n,r){const a=buf(n);for(let i=0;i<n;i+=2){const v=Math.sqrt(-2*Math.log(Math.max(r.uni(),1e-12))),p=2*PI*r.uni();a[i]=v*Math.cos(p);if(i+1<n)a[i+1]=v*Math.sin(p);}return a;}
function rms(a){let e=0;for(let i=0;i<a.length;i++)e+=a[i]*a[i];return Math.sqrt(e/Math.max(1,a.length));}
function scale(a,k){for(let i=0;i<a.length;i++)a[i]*=k;return a;}
function unit(a){return scale(a,1/Math.max(1e-12,rms(a)));}
function biquad(a,b0,b1,b2,a1,a2){let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<a.length;i++){const x=a[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;a[i]=y;}}
function bandpass(a,fc,q){const w=2*PI*clamp(fc,1,RATE*.49)/RATE,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al;biquad(a,al/a0,0,-al/a0,-2*c/a0,(1-al)/a0);}
function highpass(a,fc){const w=2*PI*fc/RATE,c=Math.cos(w),al=Math.sin(w)/(2*.707),a0=1+al,b0=(1+c)/(2*a0);biquad(a,b0,-2*b0,b0,-2*c/a0,(1-al)/a0);}
function onepole(a,fc,rate=RATE){const k=1-Math.exp(-2*PI*fc/rate);let z=0;for(let i=0;i<a.length;i++){z+=k*(a[i]-z);a[i]=z;}return a;}
function wobble(n,fc,depth,r,by=null){const step=Math.max(1,Math.floor(RATE/(fc*16))),a=white(Math.floor(n/step)+2,r);onepole(a,fc,RATE/step);onepole(a,fc,RATE/step);const k=depth/Math.max(1e-9,rms(a))*Math.LN10/20,out=buf(n);
 for(let i=0;i<n;i++){const j=Math.floor(i/step),u=(i%step)/step;out[i]=Math.exp(k*(by?by(i):1)*lerp(a[j],a[j+1],u));}return out;}
function gp(n,tau,fps,r){const k=1-Math.exp(-2.15/Math.max(.3,tau*fps)),warm=Math.floor(tau*fps*4),a=buf(n);let p=0,q=0,sum=0;for(let i=-warm;i<n;i++){p+=k*(r.gauss()-p);q+=k*(p-q);if(i>=0){a[i]=q;sum+=q;}}const m=sum/Math.max(1,n);for(let i=0;i<n;i++)a[i]-=m;return unit(a);}
function finish(a,rmsDb,fadeIn,fadeOut){let peak=1e-9;for(const x of a)peak=Math.max(peak,Math.abs(x));const gain=Math.min(db(rmsDb)/Math.max(1e-9,rms(a)),.98/peak),fi=Math.max(100,fadeIn*RATE),fo=Math.min(a.length,Math.floor(fadeOut*RATE));for(let i=0;i<a.length;i++)a[i]*=(.5-.5*Math.cos(PI*Math.min(i/fi,1)))*Math.min((a.length-1-i)/fo,1)*gain;return a;}
function click(a,at,fc,tau,gain,r){const n=Math.min(Math.floor(5*tau),Math.max(0,a.length-at)),b=buf(n);for(let i=0;i<n;i++)b[i]=r.gauss()*Math.exp(-i/tau);bandpass(b,fc,1.5);for(let i=0;i<n;i++)a[at+i]+=gain*b[i];}
// src/bands.rs: the exact 2nd-order analog Butterworth prototype,
// band transform, bilinear transform and conjugate-pair SOS arrangement.
const cx=(re,im=0)=>({re,im}),add=(a,b)=>cx(a.re+b.re,a.im+b.im),sub=(a,b)=>cx(a.re-b.re,a.im-b.im),mul=(a,b)=>cx(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),abs=a=>Math.hypot(a.re,a.im),div=(a,b)=>{const d=b.re*b.re+b.im*b.im;return cx((a.re*b.re+a.im*b.im)/d,(a.im*b.re-a.re*b.im)/d);};
function sqrt(a){const t=Math.sqrt((Math.abs(a.re)+abs(a))/2);return t===0?cx(0):a.re>=0?cx(t,a.im/(2*t)):cx(Math.abs(a.im)/(2*t),(a.im<0?-1:1)*t);}
function butterBand(lo,hi){
 const w=[lo,hi].map(f=>4*Math.tan(PI*f/RATE)),bw=w[1]-w[0],wo=Math.sqrt(w[0]*w[1]),proto=[-1,1].map(m=>cx(-Math.cos(PI*m/4),-Math.sin(PI*m/4))),lp=proto.map(p=>cx(p.re*bw/2,p.im*bw/2)),root=lp.map(p=>sqrt(sub(mul(p,p),cx(wo*wo)))),poles=[add(lp[0],root[0]),add(lp[1],root[1]),sub(lp[0],root[0]),sub(lp[1],root[1])],four=cx(4);
 const z=poles.map(p=>div(add(four,p),sub(four,p))),den=poles.reduce((a,p)=>mul(a,sub(four,p)),cx(1)),k=bw*bw*div(cx(16),den).re;
 const up=z.filter(p=>p.im>0).sort((a,b)=>a.re-b.re);if(up.length!==2)throw Error('Thunder-Synth filter pole error');
 const last=Math.abs(1-abs(up[1]))<Math.abs(1-abs(up[0]))?1:0,p1=up[last],p0=up[1-last],b1=abs(sub(cx(1),p1))<=abs(sub(cx(-1),p1))?-2:2;
 return [[k,-b1*k,k,-2*p0.re,p0.re*p0.re+p0.im*p0.im],[1,b1,1,-2*p1.re,p1.re*p1.re+p1.im*p1.im]];
}
const bands=Array.from({length:NB},(_,i)=>{const lo=ierb(lerp(ea,eb,i/NB)),hi=ierb(lerp(ea,eb,(i+1)/NB));return {sos:butterBand(lo,hi),envFc:(hi-lo)/2,fc:ierb(lerp(ea,eb,(i+.5)/NB))};});
function filter(a,sos){for(const [b0,b1,b2,a1,a2] of sos){let z1=0,z2=0;for(let i=0;i<a.length;i++){const x=a[i],y=b0*x+z1;z1=b1*x-a1*y+z2;z2=b2*x-a2*y;a[i]=y;}}}
// src/roll.rs: 28 ERB-spaced noise bands, shared and independent envelopes.
function roll(seed){
 const r=rng(seed),n=ROLL_LEN,loud=buf(n);loud.fill(.6547);let t=-.5;
 while(t<n/RATE){t+=r.exp(1/5.5867);const c=t*RATE,w=r.range(.3088,1.3545)*RATE,a=db(r.gauss()*1.3109),rise=r.range(.005,.106)*RATE;
  for(let i=Math.max(0,Math.floor(c-rise)+1),end=Math.min(n,Math.ceil(c+5*w));i<end;i++){const x=i-c;if(x>-rise&&x<5*w)loud[i]+=a*(x<0?1+x/rise:Math.exp(-x/w));}}
 const drift=wobble(n,2.8294,.0535,r),out=buf(n);for(let i=0;i<n;i++)loud[i]=Math.log(loud[i]*drift[i]);
 for(let b=0;b<28;b++){
  const hi=b/27,fc=ierb(lerp(ea,eb,hi)),a=white(n,r),q=fc/(24.7*(1+.00437*fc))/2.0835;bandpass(a,fc,q);bandpass(a,fc,q);
  const grit=wobble(n,150,lerp(2.1511,2.5814,hi),r);for(let i=0;i<n;i++)a[i]*=grit[i];unit(a);
  const own=wobble(n,6,3.8705,r),oct=Math.log2(fc/86.0593),base=oct>0?-10.4501*oct:13.6616*oct,growl=Math.log2(fc/333.7029)/.9664,lv=db(base+8.7027*Math.exp(-growl*growl)),follow=1-.4664*hi;
  for(let i=0;i<n;i++)out[i]+=a[i]*lv*Math.exp(follow*loud[i])*own[i];
 }
 highpass(out,25);return finish(out,-21,.25,.8);
}
// src/faint.rs: clustered N-wave crackles over a shaped six-band bed.
function faintCrackle(seed){
 const r=rng(seed),n=Math.floor(2.4*RATE),level=buf(n),tear=buf(n),out=buf(n),rise=r.range(.6,1.1),hold=r.range(.15,.4),wander=wobble(n,1.5,2,r);
 for(let i=0;i<n;i++){const t=i/RATE,v=t<rise?-12*(1-t/rise):t<rise+hold?0:-15*(t-rise-hold)/(2.4-rise-hold);level[i]=db(v)*wander[i];}
 for(let t=r.exp(1/14)-.1;t*RATE<n;t+=r.exp(1/14)){const a=Math.min(3,Math.pow(Math.max(1e-4,1-r.uni()),-1/1.5)),fall=r.range(.015,.06),c=t*RATE;for(let i=Math.max(0,Math.floor(c-.01*RATE)),end=Math.min(n,Math.floor(c+5*fall*RATE));i<end;i++){const u=(i-c)/RATE;tear[i]+=a*(u<0?Math.max(0,1+u/.01):Math.exp(-u/fall));}}
 const sorted=tear.slice().sort(),top=Math.max(1e-6,sorted[Math.floor(n*.95)]);for(let i=0;i<n;i++)tear[i]=.1+.9*tear[i]/top;
 for(const [fc,d] of [[150,1],[400,0],[800,-1],[1600,-13],[3200,-21],[6400,-40]]){const a=white(n,r);bandpass(a,fc,1);unit(a);const k=db(d);for(let i=0;i<n;i++)out[i]+=a[i]*k;}
 unit(out);for(let i=0;i<n;i++)out[i]*=level[i]*db(-3);
 for(let t=r.exp(1/320);Math.floor(t*RATE)<n;t+=r.exp(1/320)){
  const at=Math.floor(t*RATE);if(r.uni()>=Math.min(1,Math.pow(Math.min(1,level[at]),.7)*tear[at]))continue;
  const len=.0008*Math.pow(5,r.uni()),size=Math.min(2,Math.pow(Math.max(1e-4,1-r.uni()),-1/3)),gain=(r.uni()<.5?-1:1)*size*level[at]*tear[at]*db(8);
  const pulses=2+Math.floor(r.uni()*3),tau=r.range(.003,.008)*RATE,local=buf(Math.min(n-at,Math.floor(pulses*3*.0025*RATE+6*tau)));let k=0,gainK=gain;
  for(let p=0;p<pulses;p++){const lenN=Math.max(2,Math.floor(len*r.range(.6,1.4)*RATE));for(let i=0;i<lenN&&k+i<local.length;i++)local[k+i]+=gainK*(1-2*i/lenN);k+=Math.floor(r.exp(.0025)*RATE);gainK*=.6;}
  click(local,0,r.range(400,1500),tau,.7*Math.abs(gain),r);for(let i=0;i<local.length;i++)out[at+i]+=local[i];
 }
 highpass(out,80);onepole(out,2200);onepole(out,2200);return scale(out,db(-20)/Math.max(1e-9,rms(out)));
}
function withFaint(out,seed){
 const r=rng((seed^0x6661696e)>>>0),has=r.uni()<.35,at=r.range(.05,.4),atten=r.range(12,16);if(!has)return out;
 const a=faintCrackle((Math.imul(seed,0x9e3779b9)^1)>>>0),from=Math.floor(at*RATE),gain=db(-.71-atten+.56);
 for(let i=0;i<a.length&&from+i<out.length;i++)out[from+i]+=gain*a[i]*Math.min(1,(out.length-1-from-i)/(.8*RATE));return out;
}
// src/clap.rs: measured per-band curve, roughness, texture fit, grains and peals.
const deep=fc=>clamp(Math.log2(400/fc)/Math.log2(400/65)),quiet=t=>-4*clamp((t-.1)/.3),lowTrim=(fc,t)=>-2*deep(fc)*clamp((t-.041)/.4),tilt=fc=>Math.min(5,-.2462*Math.max(0,Math.log2(fc/800))),punch=t=>t<.047?2*t:t+.047;
function curve(b,t){let i=S.CLAP_T.findIndex(x=>x>t);if(i<0)i=S.CLAP_T.length-1;i=Math.max(1,i);return lerp(S.CLAP_DB[b][i-1],S.CLAP_DB[b][i],clamp((t-S.CLAP_T[i-1])/(S.CLAP_T[i]-S.CLAP_T[i-1])));}
function clapCarrier(n,b,r){
 const band=bands[b],a=white(n,r);filter(a,band.sos);unit(a);const beta=S.CLAP_BETA[b],sigma=S.CLAP_SIGMA[b];
 if(beta>0){const env=Float32Array.from(a,Math.abs);onepole(env,band.envFc);let sum=0;for(const e of env)sum+=e;const m=Math.max(1e-12,sum/n);for(let i=0;i<n;i++)a[i]*=Math.exp(-beta*Math.log(env[i]/m+1e-3));unit(a);}
 if(sigma>0){const grit=wobble(n,150,sigma,r,i=>1-.7*clamp((i/RATE-PRE-.15)/.65));for(let i=0;i<n;i++)a[i]*=grit[i];unit(a);}return a;
}
function events(r,kind){
 const a=[];if(kind==='grain'){for(let t=.08+r.exp(1/20);t<3;t+=r.exp(1/20))a.push([t,db(r.range(2,7))-1,r.range(.005,.015),r.range(.02,.08),r.range(-3,3)]);}
 else{for(let t=.6+r.exp(1/.3548);t<2.2;t+=r.exp(1/.3548))a.push([t,r.range(2,6),r.range(.0205,.0999),r.range(.2438,.2682)]);}return a;
}
function envelope(b,frames,s,r){
 const own=gp(frames,.004,FPS,r),ownTail=gp(frames,.15,FPS,r),a=buf(frames),fc=bands[b].fc,high=fc>2000,offset=s.off[b]*S.CLAP_SPREAD[b]*.1119,ownShare=Math.sqrt(1-.4*.4),dark=-20*clamp(Math.log2(fc/500)/4);
 const peals=s.peals.map(([at,g,rise,fall])=>[at,curve(b,punch(at/s.stretch))+lowTrim(fc,at)-2.5*Math.max(0,at-.2)+quiet(at)+g+dark+offset,rise,fall]);
 const grains=s.grains.map(([at,g,rise,fall,tiltDb])=>[at,g*db(tiltDb*Math.log2(fc/1000)),rise,fall]);
 for(let k=0;k<frames;k++){const t=k/FPS-PRE;if(t<-.01)continue;const d=curve(b,punch(t>0?t/s.stretch:t)),rough=S.CLAP_FLUCT[b]*(.9325*s.rough[k]+1.1344*own[k]),crisp=high&&t<.0711?4.9794*(1-Math.max(0,t)/.0711):0;
  const swell=clamp(.4*s.tail[k]+ownShare*ownTail[k],-1.5,1.5),tail=2*swell*clamp((t-.25)/.25)-2.5*Math.max(0,t-.2)+quiet(t),ramp=clamp((t+.01)/.0008),main=ramp*db(d+offset+rough+tail+tilt(fc)+crisp+lowTrim(fc,t));
  let peal=0,lift=0;for(const [at,v,rise,fall] of peals){const u=t-at;if(u>-rise)peal+=(u<0?1+u/rise:Math.exp(-u/fall))*db(v+rough);}
  for(const [at,g,rise,fall] of grains){const u=t-at;if(u>-rise&&u<5*fall)lift+=g*(u<0?1+u/rise:Math.exp(-u/fall));}
  a[k]=(main+peal)*(1+lift);
 }return a;
}
function clap(seed){
 const r=rng(seed),n=CLAP_LEN,frames=Math.floor(n/RATE*FPS)+2,s={stretch:r.range(.7307,.8676),off:gp(NB,4,1,r),rough:gp(frames,.004,FPS,r),tail:gp(frames,.15,FPS,r),peals:events(r,'peal'),grains:events(r,'grain')},out=buf(n);
 for(let b=0;b<NB;b++){const e=envelope(b,frames,s,r),a=clapCarrier(n,b,r);for(let i=0;i<n;i++){const x=i/RATE*FPS,k=Math.min(frames-1,Math.floor(x));out[i]+=a[i]*lerp(e[k],e[Math.min(k+1,frames-1)],x-Math.floor(x));}}
 return finish(out,-20,.005,.8);
}
// Umto addition: a close, violent lightning discharge accent.
// A broadband pressure front, densely overlapping irregular shocklets,
// and torn, noisy air follow the violent first return stroke. No oscillator,
// periodic electrical hum, or loop of little clicks. Thunder-Synth's
// separate statistical clap/roll models are deliberately left intact.
function lightningCrackle(seed){
 const r=rng(seed^0x4c495447),n=Math.floor(1.04*RATE),out=buf(n),shock=buf(n),arc=buf(n),bodyEnv=buf(n),edgeEnv=buf(n);
 const bursts=[
  {at:.003,level:1,span:r.range(.115,.158),rise:.0012,fall:.055},
  {at:r.range(.155,.209),level:r.range(.58,.76),span:.098,rise:.002,fall:.046},
  {at:r.range(.286,.354),level:r.range(.37,.54),span:.105,rise:.0028,fall:.055},
  {at:r.range(.443,.51),level:r.range(.20,.36),span:.112,rise:.003,fall:.066},
  {at:r.range(.60,.68),level:r.range(.085,.18),span:.10,rise:.004,fall:.075}
 ];
 // N-waves have a fast compression front and a longer rarefaction.
 // Vary the two lobes, duration and sign; never make a square wave.
 function pulse(at,length,gain){
  const k=Math.floor(at*RATE),l=Math.max(7,Math.floor(length*RATE)),turn=r.range(.28,.43);
  for(let i=0;i<l&&k+i<n;i++){
   const u=i/(l-1),shape=u<turn?Math.pow(1-u/turn,.72):-Math.sin(PI*(u-turn)/(1-turn))*.61,edge=Math.min(1,u*20,(1-u)*6);
   shock[k+i]+=gain*shape*edge;
  }
 }
 function noisySnap(at,gain,wide){
  const k=Math.floor(at*RATE);
  click(arc,k,r.range(850,1750),r.range(.0028,.0075)*RATE,gain*(wide?1.25:.58),r);
  click(arc,k,r.range(2050,4650),r.range(.0011,.0038)*RATE,gain*(wide?1.15:.92),r);
 }
 for(const [j,b] of bursts.entries()){
  pulse(b.at,r.range(.0026,.0055),b.level*2.2);
  noisySnap(b.at,b.level*1.7,true);
  // The larger channel breaks into irregular clusters of micro-shocks.
  // The initial attack is exceptionally dense, then the stream breaks up.
  for(let t=b.at+r.exp(.0016+j*.00022);t<b.at+b.span;t+=r.exp(.0017+j*.00032)){
   const u=(t-b.at)/b.span,gate=.57+.43*Math.sin(PI*clamp(u)*3+r.range(-.7,.7))**2;
   const gain=b.level*Math.exp(-u*1.85)*gate*r.range(.25,1.02);
   pulse(t,r.range(.00045,.0027),gain*(r.uni()<.5?-1:1));
   noisySnap(t,gain,false);
  }
  // Short pressure surges, not a sine tone: first violent front, jagged
  // mid-range ripping texture and quickly diminishing high frequencies.
  const start=Math.floor(b.at*RATE),end=Math.min(n,start+Math.ceil((b.span+.25)*RATE));
  for(let i=start;i<end;i++){const t=(i-start)/RATE,attack=clamp(t/b.rise),decay=Math.exp(-t/b.fall),ragged=.82+.18*Math.sin(t*72+j)**2;
   bodyEnv[i]+=b.level*attack*decay*ragged;
   edgeEnv[i]+=b.level*attack*Math.exp(-t/(b.fall*.72))*ragged;
  }
 }
 // Spectral design emphasizes audible pressure in 250–1200 Hz as well as
 // the brittle 2–7 kHz edge. Tiny speakers retain the midrange tearing sound.
 const pressure=white(n,r),growl=white(n,r),tear=white(n,r),grit=white(n,r),air=white(n,r);
 bandpass(pressure,320,.72);bandpass(growl,880,.82);bandpass(tear,1950,.82);bandpass(grit,4300,.93);bandpass(air,6500,1.15);
 for(const c of [pressure,growl,tear,grit,air])unit(c);
 highpass(shock,145);onepole(shock,6500);highpass(arc,170);onepole(arc,7800);
 // A fast-changing stochastic envelope avoids the old thin isolated snaps.
 const rough=wobble(n,90,3.2,r);
 for(let i=0;i<n;i++){
  const e=bodyEnv[i],h=edgeEnv[i],g=clamp(rough[i],.36,2.0);
  out[i]=shock[i]*.92+arc[i]*.65+
   (pressure[i]*.39+growl[i]*.66)*e*g+
   (tear[i]*.55+grit[i]*.35+air[i]*.13)*h*g;
 }
 highpass(out,100);onepole(out,8300);
 // Add short diffuse reflections, rather than repeating the same clap.
 const dry=out.slice(),delayA=Math.round(r.range(.017,.024)*RATE),delayB=Math.round(r.range(.049,.064)*RATE),echo=dry.slice();
 onepole(echo,1550);
 for(let i=0;i<n;i++){if(i>=delayA)out[i]+=.15*echo[i-delayA];if(i>=delayB)out[i]+=.09*echo[i-delayB];}
 // Shape crest factor so the initial crack has sustained energy, instead
 // of a single large sample forcing the rest of the sound to be quiet.
 // A soft knee retains all attacks while bounding the peak below full scale.
 let peak=1e-9;for(const x of out)peak=Math.max(peak,Math.abs(x));
 const drive=Math.min(8,Math.max(.35, .29/Math.max(1e-9,rms(out))));
 for(let i=0;i<n;i++){
  const t=i/RATE,tail=1-clamp((t-.79)/.25),v=out[i]*drive;
  out[i]=.94*Math.tanh(v*1.65)*Math.min(1,i/12)*tail*tail;
 }
 return out;
}
function limit(v){const a=Math.abs(v);return a<.9?v:Math.sign(v)*(.9+.099*Math.tanh((a-.9)/.099));}
function render(kind,seed=42){seed=Number(seed)>>>0;const a=kind==='clap'?scale(clap(seed),db(-.71)):kind==='roll'?scale(withFaint(roll(seed),seed),db(-.56)):kind==='crackle'?lightningCrackle(seed):null;if(!a)throw Error('Thunder-Synth: unknown kind');for(let i=0;i<a.length;i++)a[i]=limit(a[i]);return a;}
g.UmtoThunderSynth=Object.freeze({version:'0.1.0-js',upstream:'55f605981cdc27d81b5740acc9ada133715eaab5',sampleRate:RATE,render});
})(globalThis);

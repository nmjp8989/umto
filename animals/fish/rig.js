// Golden freshwater fish: continuous body bend, scale attachment, flexible fins and front-facing turn.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const scales=[{"id":"fish-scale-0","x":-58.6,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-1","x":-49,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-2","x":-39.4,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-3","x":-29.8,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-4","x":-20.2,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-5","x":-10.6,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-6","x":-1,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-7","x":8.6,"y":-52,"size":0.92,"shade":0},{"id":"fish-scale-8","x":-57.33,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-9","x":-47.73,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-10","x":-38.13,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-11","x":-28.53,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-12","x":-18.93,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-13","x":-9.33,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-14","x":0.27,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-15","x":9.87,"y":-42.4,"size":0.95,"shade":1},{"id":"fish-scale-16","x":-64.33,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-17","x":-54.73,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-18","x":-45.13,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-19","x":-35.53,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-20","x":-25.93,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-21","x":-16.33,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-22","x":-6.73,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-23","x":2.87,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-24","x":12.47,"y":-32.8,"size":0.97,"shade":2},{"id":"fish-scale-25","x":-60.77,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-26","x":-51.17,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-27","x":-41.57,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-28","x":-31.97,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-29","x":-22.37,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-30","x":-12.77,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-31","x":-3.17,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-32","x":6.43,"y":-23.2,"size":0.98,"shade":3},{"id":"fish-scale-33","x":-66,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-34","x":-56.4,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-35","x":-46.8,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-36","x":-37.2,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-37","x":-27.6,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-38","x":-18,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-39","x":-8.4,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-40","x":1.2,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-41","x":10.8,"y":-13.6,"size":0.98,"shade":4},{"id":"fish-scale-42","x":-60.86,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-43","x":-51.26,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-44","x":-41.66,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-45","x":-32.06,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-46","x":-22.46,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-47","x":-12.86,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-48","x":-3.26,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-49","x":6.34,"y":-4,"size":0.98,"shade":5},{"id":"fish-scale-50","x":-64.53,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-51","x":-54.93,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-52","x":-45.33,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-53","x":-35.73,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-54","x":-26.13,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-55","x":-16.53,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-56","x":-6.93,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-57","x":2.67,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-58","x":12.27,"y":5.6,"size":0.97,"shade":6},{"id":"fish-scale-59","x":-57.67,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-60","x":-48.07,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-61","x":-38.47,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-62","x":-28.87,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-63","x":-19.27,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-64","x":-9.67,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-65","x":-0.07,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-66","x":9.53,"y":15.2,"size":0.95,"shade":7},{"id":"fish-scale-67","x":-59.14,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-68","x":-49.54,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-69","x":-39.94,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-70","x":-30.34,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-71","x":-20.74,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-72","x":-11.14,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-73","x":-1.54,"y":24.8,"size":0.93,"shade":8},{"id":"fish-scale-74","x":8.06,"y":24.8,"size":0.93,"shade":8}];
function deform(x,y,phase=0,strength=0){
 const u=Math.max(0,Math.min(1.25,(25-x)/155)),a=strength*u*u;
 return [x+Math.cos(phase-u*2.8)*a*1.7,y+Math.sin(phase-u*3.1)*a*8.2];
}
function bodyGeometry(phase=0,strength=0){
 const p=(x,y)=>{const q=deform(x,y,phase,strength);return xy(q[0],q[1]);};
 return {body:"M"+p(-87,-17)+" C"+p(-74,-25)+" "+p(-63,-48)+" "+p(-36,-61)+" C"+p(-9,-74)+" "+p(21,-67)+" "+p(45,-54)+" C"+p(65,-45)+" "+p(76,-25)+" "+p(74,-12)+" C"+p(73,7)+" "+p(53,25)+" "+p(24,31)+" C"+p(-3,39)+" "+p(-37,35)+" "+p(-60,15)+" Q"+p(-75,4)+" "+p(-87,0)+" Q"+p(-91,-7)+" "+p(-87,-17)+"Z",
 belly:"M"+p(-77,-3)+" Q"+p(-47,20)+" "+p(-15,22)+" Q"+p(11,29)+" "+p(38,21)+" Q"+p(60,12)+" "+p(70,-3)+" C"+p(57,24)+" "+p(35,33)+" "+p(12,34)+" Q"+p(-30,40)+" "+p(-60,15)+"Z",
 back:"M"+p(-80,-18)+" C"+p(-58,-45)+" "+p(-36,-57)+" "+p(-8,-60)+" Q"+p(15,-64)+" "+p(36,-53)+" Q"+p(5,-50)+" "+p(-18,-38)+" Q"+p(-43,-32)+" "+p(-80,-18)+"Z",
 shine:"M"+p(-71,-24)+" Q"+p(-48,-52)+" "+p(-17,-57)+" Q"+p(4,-63)+" "+p(27,-55),
 lateral:"M"+p(-79,-9)+" Q"+p(-43,-8)+" "+p(-16,-3)+" Q"+p(2,1)+" "+p(19,-3)};
}
function tailGeometry(phase=0,strength=0){
 const p=(x,y)=>{const q=deform(x,y,phase,strength);return xy(q[0],q[1]);};
 const body="M"+p(-80,-20)+" C"+p(-101,-23)+" "+p(-112,-43)+" "+p(-145,-46)+" Q"+p(-151,-46)+" "+p(-148,-39)+" C"+p(-143,-22)+" "+p(-124,-12)+" "+p(-120,-7)+" C"+p(-128,-1)+" "+p(-145,12)+" "+p(-148,29)+" Q"+p(-150,35)+" "+p(-144,33)+" C"+p(-113,28)+" "+p(-101,4)+" "+p(-80,2)+"Z";
 const rays=[];
 for(let i=0;i<5;i++){
  const u=i/4;
  rays.push("M"+p(-87,-11+u*6)+" Q"+p(-112,-18-u*9)+" "+p(-144+u*15,-40+u*26));
  rays.push("M"+p(-87,-8+u*8)+" Q"+p(-113,2+u*10)+" "+p(-142+u*12,28-u*21));
 }
 return {body,rays:rays.join(" "),light:"M"+p(-92,-18)+" Q"+p(-117,-40)+" "+p(-142,-43)};
}
function fins(phase=0,strength=0){
 const p=(x,y)=>{const q=deform(x,y,phase,strength);return xy(q[0],q[1]);};
 const w=Math.sin(phase-.45)*strength,b=Math.sin(phase+.6)*strength;
 return {dorsal:"M"+p(-53,-48)+" Q"+p(-38,-82+w*3)+" "+p(-13,-91+w*5)+" Q"+p(-5,-92+w*5)+" "+p(-5,-83+w*3)+" Q"+p(2,-72)+" "+p(20,-62)+" Q"+p(-15,-58)+" "+p(-53,-48)+"Z",
 dorsalRays:Array.from({length:6},(_,i)=>{const u=i/5;return "M"+p(-48+u*64,-49-u*12)+" Q"+p(-44+u*44,-64-u*5)+" "+p(-40+u*36,-72-14*Math.sin(u*Math.PI)+w*3);}).join(" "),
 anal:"M"+p(-58,12)+" Q"+p(-70,36+b*5)+" "+p(-49,47+b*4)+" Q"+p(-39,46)+" "+p(-24,32)+"Z",
 analRays:"M"+p(-52,17)+" Q"+p(-58,32)+" "+p(-50,42+b*4)+" M"+p(-43,23)+" Q"+p(-47,34)+" "+p(-42,42+b*3)+" M"+p(-34,27)+" L"+p(-39,39+b*3)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'fish-mouth-cavity','d','M66-11Q72-13 78-9Q'+xy(79+1.5*a,-2+6*a)+' '+xy(71,-1+4*a)+' Q66-4 66-11Z');set(p,'fish-mouth-cavity','opacity',Math.min(1,a*8));set(p,'fish-lower-lip','transform','rotate('+n(a*18)+' 65 -7)');set(p,'fish-front-mouth','ry',n(3.5+3.9*a));}
function turn(t){const u=((t/5200)%1+1)%1;if(u<.28)return ease(u/.28)*Math.PI;if(u<.53)return Math.PI;if(u<.81)return Math.PI+ease((u-.53)/.28)*Math.PI;return 2*Math.PI;}
function pose(p,mode,t,o={}){
 const still=!!o.still,swim=mode==='swim',dart=mode==='dart',turning=mode==='turn',moving=swim||dart||turning;
 const phase=o.phase??t/(dart?325:swim?760:turning?790:1600)*Math.PI*2;
 const strength=still?0:(o.strength??(dart?1.52:swim?1:turning?.92:.27));
 const b=bodyGeometry(phase,strength),tail=tailGeometry(phase,strength),fin=fins(phase,strength);
 for(const id of ['fish-body','fish-body-edge','fish-clip-shape'])set(p,id,'d',b.body);
 for(const [id,k] of [['fish-back','back'],['fish-belly','belly'],['fish-body-light','shine'],['fish-lateral','lateral']])set(p,id,'d',b[k]);
 for(const q of scales){
  const [x,y]=deform(q.x,q.y,phase,strength),[x2,y2]=deform(q.x+1,q.y,phase,strength),a=Math.atan2(y2-y,x2-x)*180/Math.PI;
  set(p,q.id,'transform','translate('+xy(x,y)+') rotate('+n(a)+') scale('+q.size+')');
 }
 for(const [id,k] of [['fish-tail-skin','body'],['fish-tail-rays','rays'],['fish-tail-light','light']])set(p,id,'d',tail[k]);
 for(const [id,k] of [['fish-dorsal','dorsal'],['fish-dorsal-rays','dorsalRays'],['fish-anal','anal'],['fish-anal-rays','analRays']])set(p,id,'d',fin[k]);
 const f=still?0:Math.sin(phase-.65),s=still?0:Math.sin(phase+.4);
 set(p,'fish-pectoral','transform','rotate('+n(f*(dart?23:swim?15:8))+' 22 -10) scale(1 '+n(1-.13*Math.abs(f))+')');
 set(p,'fish-near-pelvic','transform','rotate('+n(s*9)+' -7 23)');
 set(p,'fish-far-pelvic','transform','rotate('+n(-s*6)+' 10 20)');
 set(p,'fish-gill','transform','translate('+n(still?0:.7*Math.sin(t/380))+' 0)');
 set(p,'fish-gill-light','transform','translate('+n(still?0:.7*Math.sin(t/380))+' 0)');
 const heading=turning?(o.heading??turn(t)):(o.heading??0),c=Math.cos(heading),v=Math.abs(c);
 const front=ease(1-v/.40),sign=c>=0?1:-1;
 set(p,'fish-profile','transform','scale('+n(sign*Math.max(.09,v))+' 1)');
 set(p,'fish-profile','opacity',n(1-front));
 set(p,'fish-front','opacity',n(front));
 set(p,'fish-front','transform','scale('+n(.75+.25*front)+' 1)');
 const speak=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/46)),1.1):0,breath=still?0:.11+.10*Math.sin(t/350);
 mouth(p,o.opening??Math.max(speak,breath));
}
function apply(p,r,m,t){
 const dart=m==='dart',moving=m==='swim'||dart||m==='turn',phase=t/(dart?325:moving?760:1600)*Math.PI*2;
 const drift=m==='dart'?13*Math.sin(t/1400):m==='swim'?4.2*Math.sin(t/1200):0;
 r.setAttribute('transform','translate('+xy(drift,-1.4*Math.sin(t/550)) +') rotate('+n((moving?1.9:.6)*Math.sin(phase))+' 0 -15)');
 pose(p,m,t);
}
g.UmtoFish=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.fish=apply;
})(globalThis);

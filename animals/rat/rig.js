// Brown rat: continuous tapered tail, ground-contact paws, upright feeding and sniffing.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-46,"y":-39,"foot":-39,"ground":-4,"walk":0.5,"run":0.52},{"id":"fore-far","rear":false,"far":true,"x":24,"y":-35,"foot":32,"ground":-4,"walk":0.25,"run":0.04},{"id":"hind-near","rear":true,"far":false,"x":-57,"y":-40,"foot":-50,"ground":0,"walk":0,"run":0.48},{"id":"fore-near","rear":false,"far":false,"x":35,"y":-35,"foot":44,"ground":0,"walk":0.75,"run":0}];
function curve(points){
 return points.slice(1).map((q,i)=>{const p=points[i],a=points[i-1]||p,b=points[i+2]||q;return " C"+xy(p.x+(q.x-a.x)*.15,p.y+(q.y-a.y)*.15)+" "+xy(q.x-(b.x-p.x)*.15,q.y-(b.y-p.y)*.15)+" "+xy(q.x,q.y);}).join("");
}
function limb(l,fx=l.foot,fy=l.ground,sit=0,stretch=0){
 const k=l.far?.8:1,x=l.x,y=l.y,dx=fx-l.foot;
 let j;
 if(l.rear){
  j=[{x,y,w:18*k},{x:x+10*k+dx*.15,y:y+14*k,w:15*k},{x:x+14*k+dx*.33,y:fy-16*k,w:8.5*k},{x:fx-5*k,y:fy-7*k,w:4.8*k}];
 }else{
  j=[{x,y,w:9.4*k},{x:x-4*k+dx*.19,y:mix(y+13*k,fy-19*k,.34),w:7*k},{x:fx-5*k,y:fy-10*k,w:4.5*k},{x:fx,y:fy-5*k,w:4*k}];
 }
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(3,i+1)],dx=b.x-a.x,dy=b.y-a.y,z=Math.hypot(dx,dy)||1;return pt(q.x+s*q.w*(i===3?1:dy/z),q.y-s*q.w*(i===3?0:dx/z));});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),toe=(l.rear?17:11)*k,heel=(l.rear?9:6)*k;
 const skin="M"+P(a[0])+curve(a)+" Q"+xy(fx+toe,fy-7*k)+" "+xy(fx+toe,fy-2.8*k)+" Q"+xy(fx+toe,fy)+" "+xy(fx+toe-4*k,fy)+" L"+xy(fx-heel,fy)+" Q"+xy(fx-heel-4*k,fy)+" "+xy(fx-heel-3*k,fy-4*k)+" Q"+xy(fx-heel-2*k,fy-7*k)+" "+P(b[0])+curve(b)+" Q"+xy(x,y-9*k)+" "+P(a[0])+"Z";
 const paw="M"+xy(fx-heel,fy-7*k)+" Q"+xy(fx-2*k,fy-10*k)+" "+xy(fx+4*k,fy-6*k)+" Q"+xy(fx+toe,fy-6*k)+" "+xy(fx+toe,fy-2.8*k)+" Q"+xy(fx+toe,fy)+" "+xy(fx+toe-4*k,fy)+" L"+xy(fx-heel,fy)+" Q"+xy(fx-heel-4*k,fy)+" "+xy(fx-heel-3*k,fy-4*k)+" Q"+xy(fx-heel-2*k,fy-7*k)+" "+xy(fx-heel,fy-7*k)+"Z";
 const toes=[toe-4*k,toe-8*k].map(v=>"M"+xy(fx+v,fy-.3*k)+" Q"+xy(fx+v+.7*k,fy-2.4*k)+" "+xy(fx+v-.6*k,fy-3.8*k)).join(" ");
 const crease="M"+xy(j[1].x-5*k,j[1].y-5*k)+" Q"+xy(j[2].x+6*k,j[2].y-7*k)+" "+xy(j[2].x+3*k,j[2].y-3*k);
 const highlight="M"+xy(fx-heel+2*k,fy-5*k)+" Q"+xy(fx+3*k,fy-7*k)+" "+xy(fx+toe-3*k,fy-4*k);
 return {skin,paw,toes,crease,highlight};
}
function tailGeometry(phase=0,energy=0,sit=0){
 // A tapered, continuous tube. The moving tail root stays beneath the rump.
 const a=pt(-78,-29),b=pt(-112,-4+sit*3),c=pt(-148,6+sit*7),d=pt(-175,-17+sit*2),e=pt(-190,-36+10*Math.sin(phase)*energy),f=pt(-187,-54+12*Math.cos(phase-.4)*energy),h=pt(-172,-51+13*Math.sin(phase-.6)*energy);
 const at=t=>{const u=t<.58?t/.58:(t-.58)/.42,v=1-u,q=t<.58?[a,b,c,d]:[d,e,f,h];return pt(v*v*v*q[0].x+3*v*v*u*q[1].x+3*v*u*u*q[2].x+u*u*u*q[3].x,v*v*v*q[0].y+3*v*v*u*q[1].y+3*v*u*u*q[2].y+u*u*u*q[3].y);};
 const ring=(t,scale=1)=>{const q=at(t),p=at(Math.max(0,t-.003)),r=at(Math.min(1,t+.003)),dx=r.x-p.x,dy=r.y-p.y,z=Math.hypot(dx,dy)||1,w=(.9+6.3*(1-t)**1.25)*scale;return [pt(q.x-dy/z*w,q.y+dx/z*w),pt(q.x+dy/z*w,q.y-dx/z*w)];};
 const left=[],right=[],light=[];
 for(let i=0;i<=40;i++){const t=i/40,[u,v]=ring(t),q=at(t);left.push(u);right.push(v);light.push(pt(mix(q.x,v.x,.57),mix(q.y,v.y,.57)));}
 const rev=right.reverse(),skin="M"+xy(left[0].x,left[0].y)+curve(left)+" Q"+xy(h.x+1,h.y-1)+" "+xy(rev[0].x,rev[0].y)+curve(rev)+"Z";
 const lines=[];
 for(let i=1;i<=24;i++){const t=.045+i*.038,[u,v]=ring(t,.88),q=at(t);lines.push("M"+xy(u.x,u.y)+" Q"+xy(q.x-.85,q.y+.65)+" "+xy(v.x,v.y));}
 return {skin,rings:lines.join(" "),light:"M"+xy(light[0].x,light[0].y)+curve(light)};
}
function bodyGeometry(sit=0,stretch=0){
 // A common shape for the back and chest; upright posture is produced by
 // lengthening the shoulders upward rather than scaling the head or paws.
 const p=(x,y)=>{const w=Math.max(0,Math.min(1,(x+55)/106)),v=w*w;return xy(x-18*sit*v+stretch*w,y-37*sit*v);};
 return {skin:"M"+p(-85,-34)+" C"+p(-91,-51)+" "+p(-77,-72)+" "+p(-51,-77)+" C"+p(-27,-83)+" "+p(3,-72)+" "+p(24,-64)+" Q"+p(48,-57)+" "+p(58,-39)+" C"+p(64,-23)+" "+p(49,-11)+" "+p(27,-9)+" Q"+p(6,-12)+" "+p(-13,-13)+" Q"+p(-39,-5)+" "+p(-61,-14)+" Q"+p(-78,-19)+" "+p(-85,-34)+"Z",
 belly:"M"+p(-69,-22)+" Q"+p(-49,-12)+" "+p(-29,-19)+" Q"+p(-6,-20)+" "+p(11,-24)+" Q"+p(33,-29)+" "+p(49,-41)+" Q"+p(59,-26)+" "+p(47,-17)+" Q"+p(32,-6)+" "+p(15,-11)+" Q"+p(-13,-15)+" "+p(-36,-12)+" Q"+p(-55,-11)+" "+p(-69,-22)+"Z",
 back:"M"+p(-84,-41)+" C"+p(-83,-66)+" "+p(-65,-76)+" "+p(-45,-76)+" Q"+p(-15,-79)+" "+p(15,-65)+" Q"+p(29,-59)+" "+p(42,-52)+" Q"+p(6,-54)+" "+p(-13,-44)+" Q"+p(-47,-35)+" "+p(-84,-41)+"Z",
 light:"M"+p(-80,-44)+" Q"+p(-69,-68)+" "+p(-44,-71)+" Q"+p(-22,-76)+" "+p(-4,-67)+" Q"+p(13,-66)+" "+p(26,-60)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);const d=a*4;
 set(p,'rat-mouth-cavity','d','M37 16Q48 20 57 11Q58 '+n(19+d)+' 50 '+n(24+d)+' Q40 '+n(24+d)+' 37 16Z');
 set(p,'rat-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'rat-jaw','transform','rotate('+n(a*12)+' 35 18)');
 set(p,'rat-tooth','opacity',Math.max(0,(a-.18)*1.22));
}
function suspension(cycle){
 const t=((cycle%1)+1)%1;
 for(const [a,b] of [[.36,.47],[.88,.99]])if(t>a&&t<b)return 5.5*Math.sin(Math.PI*(t-a)/(b-a))**2;
 return 0;
}
function pose(p,mode,t,o={}){
 const still=!!o.still,walk=mode==='walk'&&!still,run=mode==='run'&&!still,travel=walk||run,cycle=o.cycle??t/(run?435:1150),phase=cycle*Math.PI*2;
 const sit=clamp(o.sit??((mode==='sit'||mode==='nibble'||mode==='groom')?(still?1:ease(t/650)):0));
 const rest=mode==='sleep'?(still?1:ease(t/780)):0;
 const sniff=mode==='sniff'?(still?.8:.55+.45*Math.sin(t/360)):0;
 const bob=still?0:travel?-1.4*Math.sin(phase*2)**2:.24*Math.sin(t/790);
 const drop=bob+rest*8,stretch=run?3.6*Math.sin(phase):sniff*2;
 set(p,'rat-assembly','transform','translate(0 '+n(drop)+')');
 const b=bodyGeometry(sit,stretch);
 for(const [id,k] of [['rat-body-outline','skin'],['rat-body','skin'],['rat-belly','belly'],['rat-back-shade','back'],['rat-back-light','light']])set(p,id,'d',b[k]);
 set(p,'rat-fur-marks','opacity',n(1-.74*sit));
 const q=tailGeometry(travel?phase*.83:t/650,still?0:run?.95:walk?.5:.23,sit);
 for(const [id,k] of [['rat-tail-skin','skin'],['rat-tail-rings','rings'],['rat-tail-light','light']])set(p,id,'d',q[k]);
 for(const l of legs){
  let fx=l.foot,fy=l.ground;
  if(travel){const a=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.34:.69,run?19:7.5,run?11:3.9);fx+=(o.direction??1)*a.x;fy-=a.lift;}
  if(!l.rear){
   fx=mix(fx,l.far?34:45,sit);
   fy=mix(fy,l.far?-53:-49,sit);
   if(mode==='groom')fy-=5*Math.sin(t/135+(l.far?1.4:0))*sit;
   if(mode==='nibble')fy-=1.8*Math.sin(t/83)*sit;
  }else fx+=sit*7+rest*5;
  // Shift the limb's shoulder along the same curve used by the body.
  const w=Math.max(0,Math.min(1,(l.x+55)/106)),j={...l,x:l.x-18*sit*w*w+stretch*w,y:l.y-37*sit*w*w};
  const a=limb(j,fx,fy-drop,sit,stretch),id='rat-'+l.id;
  for(const k of ['skin','paw','toes','crease','highlight'])set(p,id+'-'+k,'d',a[k]);
  if(!l.far)set(p,id+'-outline','d',a.skin);
 }
 const hx=38-15*sit+stretch+sniff*4+rest*6,hy=-49-32*sit+rest*15-sniff*5;
 set(p,'rat-head','transform','translate('+xy(hx,hy)+') rotate('+n(-9*sit+rest*15-sniff*5+(still?0:travel?Math.sin(phase)*1.5:Math.sin(t/690)*.8))+' -11 3)');
 const ear=still?0:Math.sin(t/460)*(travel?2.7:1.4);
 set(p,'rat-ear-near','transform','rotate('+n(-7+ear-rest*21+sniff*4)+' -7 -15)');
 set(p,'rat-ear-far','transform','rotate('+n(4-ear*.8-rest*16)+' 6 -18)');
 const blink=rest>.65||(!still&&(t+1240)%3920>3750);
 set(p,'rat-eye','opacity',blink?0:1);set(p,'rat-lid','opacity',blink?1:0);
 const twitch=still?0:(Math.sin(t/65)*.55+Math.sin(t/29)*.19)*(1+sniff)*(1-rest);
 set(p,'rat-nose','transform','translate('+xy(twitch*.4,twitch*.7)+')');
 set(p,'rat-whiskers','transform','rotate('+n(twitch*2.5)+' 49 10)');
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.1):mode==='nibble'?.58*Math.sin(t/77)**2:0;
 mouth(p,o.opening??speech);
 return run?suspension(cycle):0;
}
function apply(p,r,m,t){const lift=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-lift)+')');}
g.UmtoRat=Object.freeze({pose,mouth,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.rat=apply;
})(globalThis);

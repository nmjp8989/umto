// Bottlenose dolphin: a continuous body and vertically driven flukes.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function deform(x,y,phase=0,strength=0,arch=0){
 const u=Math.max(0,Math.min(1.3,(23-x)/168)),v=Math.sin(phase-u*2.4)*strength*12.5*u*u+arch*u*u*17;
 return [x+strength*Math.sin(phase-u*1.7)*2.1*u*u,y+v];
}
function geometry(phase=0,strength=0,arch=0){
 const P=(x,y)=>{const q=deform(x,y,phase,strength,arch);return xy(q[0],q[1]);};
 const body="M"+P(-156,-8)+" C"+P(-130,-12)+" "+P(-116,-33)+" "+P(-82,-49)+" C"+P(-49,-69)+" "+P(-9,-78)+" "+P(26,-73)+" C"+P(46,-73)+" "+P(60,-60)+" "+P(65,-43)+" Q"+P(69,-35)+" "+P(87,-34)+" Q"+P(107,-34)+" "+P(112,-28)+" Q"+P(115,-22)+" "+P(106,-19)+" L"+P(85,-16)+" Q"+P(74,-7)+" "+P(57,1)+" C"+P(28,17)+" "+P(-11,24)+" "+P(-43,15)+" C"+P(-81,6)+" "+P(-118,-2)+" "+P(-155,4)+" Q"+P(-160,0)+" "+P(-156,-8)+"Z";
 const belly="M"+P(-151,1)+" C"+P(-116,-3)+" "+P(-78,-5)+" "+P(-46,0)+" C"+P(-14,8)+" "+P(17,9)+" "+P(38,-3)+" Q"+P(61,-14)+" "+P(83,-16)+" L"+P(106,-19)+" Q"+P(89,-11)+" "+P(85,-16)+" Q"+P(74,-7)+" "+P(57,1)+" C"+P(28,17)+" "+P(-11,24)+" "+P(-43,15)+" C"+P(-81,6)+" "+P(-118,-2)+" "+P(-155,4)+"Z";
 const saddle="M"+P(-151,-8)+" C"+P(-114,-31)+" "+P(-74,-55)+" "+P(-35,-65)+" Q"+P(-3,-76)+" "+P(26,-72)+" Q"+P(53,-69)+" "+P(62,-49)+" Q"+P(45,-59)+" "+P(26,-53)+" Q"+P(-5,-39)+" "+P(-39,-40)+" Q"+P(-87,-39)+" "+P(-151,-8)+"Z";
 const highlight="M"+P(-119,-20)+" C"+P(-85,-45)+" "+P(-45,-62)+" "+P(-6,-66)+" Q"+P(27,-69)+" "+P(42,-57);
 const sideLight="M"+P(-109,-5)+" Q"+P(-63,-15)+" "+P(-29,-7)+" Q"+P(4,1)+" "+P(25,-9);
 const dorsal="M"+P(-66,-56)+" C"+P(-58,-74)+" "+P(-50,-103)+" "+P(-28,-119)+" Q"+P(-19,-125)+" "+P(-14,-121)+" Q"+P(-30,-100)+" "+P(-25,-86)+" Q"+P(-18,-76)+" "+P(0,-73)+" Q"+P(-35,-64)+" "+P(-66,-56)+"Z";
 const dorsalLight="M"+P(-60,-58)+" Q"+P(-50,-95)+" "+P(-29,-116);
 return {body,belly,saddle,highlight,sideLight,dorsal,dorsalLight};
}
function flukes(phase=0,strength=0,arch=0){
 // The two horizontal flukes are drawn in a three-quarter projection.
 // Their tips change projected height during the vertical tail beat.
 const p=(x,y)=>{const q=deform(x,y,phase,strength,arch);return xy(q[0],q[1]);};
 const tilt=Math.cos(phase-2.7)*strength*7;
 const far="M"+p(-150,-7)+" C"+p(-168,-10)+" "+p(-181,-24-tilt*.5)+" "+p(-211,-29-tilt)+" Q"+p(-218,-31-tilt)+" "+p(-215,-25-tilt)+" Q"+p(-205,-7)+" "+p(-184,1)+" Q"+p(-168,5)+" "+p(-153,2)+"Z";
 const near="M"+p(-150,-7)+" C"+p(-168,-3)+" "+p(-190,8+tilt*.5)+" "+p(-209,31+tilt)+" Q"+p(-214,38+tilt)+" "+p(-205,36+tilt)+" Q"+p(-177,32+tilt*.6)+" "+p(-165,14)+" Q"+p(-158,8)+" "+p(-150,4)+"Z";
 const light="M"+p(-157,-4)+" Q"+p(-184,8)+" "+p(-205,31+tilt);
 const farLight="M"+p(-159,-7)+" Q"+p(-189,-22-tilt*.65)+" "+p(-208,-26-tilt);
 return {far,near,light,farLight};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'dolphin-mouth-cavity','d','M57-15Q70-10 82-21L108-23Q110 '+n(-17+9*a)+' 102 '+n(-13+9*a)+' L79 '+n(-9+7*a)+' Q64 '+n(-4+4*a)+' 57-15Z');
 set(p,'dolphin-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'dolphin-lower-jaw','transform','rotate('+n(a*12)+' 58 -14)');
}
function leap(t){
 const u=((t/3600)%1+1)%1;
 if(u<.15){const q=ease(u/.15);return {height:8*q,pitch:-20*q,arch:.2*q,boost:1.2};}
 if(u<.72){const q=(u-.15)/.57;return {height:8*(1-q)+71*Math.sin(Math.PI*q),pitch:mix(-20,26,ease(q)),arch:Math.sin(Math.PI*q)*.65,boost:.4+Math.abs(2*q-1)*.8};}
 const q=ease((u-.72)/.28);return {height:-14*Math.sin(Math.PI*q),pitch:26*(1-q),arch:-.25*Math.sin(Math.PI*q),boost:1.1};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,swim=mode==='swim',dart=mode==='dart',glide=mode==='glide',jump=mode==='leap',diving=mode==='dive',moving=swim||dart||jump||diving;
 const j=jump?(still?{height:50,pitch:-8,arch:.45,boost:.4}:leap(t)):{height:0,pitch:0,arch:0,boost:0};
 const dive=diving?(still?.7:Math.sin(Math.PI*((t%3600)/3600))**2):0;
 const phase=o.phase??t/(dart?390:swim?810:jump?680:diving?900:1700)*Math.PI*2;
 const strength=still?0:(o.strength??(dart?1.45:swim?1:jump?j.boost:diving?.88:glide?.12:.25));
 const arch=o.arch??(j.arch-dive*.45),b=geometry(phase,strength,arch),q=flukes(phase,strength,arch);
 for(const id of ['dolphin-body','dolphin-outline','dolphin-clip-shape'])set(p,id,'d',b.body);
 for(const [id,k] of [['dolphin-belly-path','belly'],['dolphin-saddle','saddle'],['dolphin-highlight','highlight'],['dolphin-side-light','sideLight'],['dolphin-dorsal','dorsal'],['dolphin-dorsal-light','dorsalLight']])set(p,id,'d',b[k]);
 for(const [id,k] of [['dolphin-fluke-near','near'],['dolphin-fluke-far','far'],['dolphin-fluke-light','light'],['dolphin-fluke-far-light','farLight']])set(p,id,'d',q[k]);
 const a=still?0:Math.sin(phase-.45)*(moving?8.5:3.5),b2=still?0:Math.sin(phase-.9)*(moving?5.5:2.1);
 set(p,'dolphin-near-flipper','transform','rotate('+n(a-j.arch*8+dive*5)+' 8 -13)');
 set(p,'dolphin-far-flipper','transform','rotate('+n(b2-j.arch*5)+' 17 -10)');
 const blink=!still&&(t+1350)%5500>5340;set(p,'dolphin-eye','opacity',blink?0:1);set(p,'dolphin-eye-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.67*Math.sin(t/98)+.33*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??speech);
 return {j,dive};
}
function apply(p,r,m,t){
 const {j,dive}=pose(p,m,t),moving=m==='swim'||m==='dart'||m==='leap'||m==='dive',phase=t/(m==='dart'?390:m==='swim'?810:1700)*Math.PI*2;
 const drift=m==='dart'?13*Math.sin(t/1300):m==='swim'?5*Math.sin(t/1900):m==='leap'?j.height*.12:0;
 const dy=m==='leap'?-j.height:m==='dive'?dive*28:-1.5*Math.sin(t/700);
 const pitch=j.pitch+dive*20+(moving?1.8:.5)*Math.sin(phase);
 r.setAttribute('transform','translate('+xy(drift,dy)+') rotate('+n(pitch)+' -8 -28)');
}
g.UmtoDolphin=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.dolphin=apply;
})(globalThis);

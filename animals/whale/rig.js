// Humpback whale: continuous tail deformation, broad horizontal flukes, flippers, breach and mist spout.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function deform(x,y,phase=0,strength=0,arch=0){
 const u=Math.max(0,Math.min(1.45,(-12-x)/220)),z=u*u;
 return [x+Math.sin(phase-u*1.9)*strength*2.9*z,y+Math.sin(phase-u*2.15)*strength*18*z+arch*21*z];
}
function geometry(phase=0,strength=0,arch=0){
 const p=(x,y)=>{const q=deform(x,y,phase,strength,arch);return xy(q[0],q[1]);};
 const body="M"+p(-223,-5)+" C"+p(-194,-10)+" "+p(-172,-34)+" "+p(-135,-61)+" C"+p(-88,-96)+" "+p(-26,-115)+" "+p(32,-112)+" C"+p(65,-114)+" "+p(88,-104)+" "+p(110,-93)+" Q"+p(134,-81)+" "+p(157,-76)+" Q"+p(172,-69)+" "+p(170,-56)+" Q"+p(171,-41)+" "+p(151,-26)+" C"+p(126,-4)+" "+p(94,19)+" "+p(55,28)+" C"+p(0,42)+" "+p(-55,25)+" "+p(-103,7)+" C"+p(-149,-8)+" "+p(-185,2)+" "+p(-221,8)+" Q"+p(-229,3)+" "+p(-223,-5)+"Z";
 const belly="M"+p(-221,2)+" C"+p(-173,-9)+" "+p(-126,-12)+" "+p(-83,5)+" C"+p(-37,20)+" "+p(0,22)+" "+p(35,10)+" C"+p(70,-3)+" "+p(111,-12)+" "+p(151,-26)+" Q"+p(170,-42)+" "+p(170,-56)+" Q"+p(174,-38)+" "+p(151,-26)+" C"+p(126,-4)+" "+p(94,19)+" "+p(55,28)+" C"+p(0,42)+" "+p(-55,25)+" "+p(-103,7)+" C"+p(-149,-8)+" "+p(-185,2)+" "+p(-221,8)+"Z";
 const saddle="M"+p(-222,-4)+" C"+p(-180,-22)+" "+p(-132,-70)+" "+p(-84,-91)+" C"+p(-32,-114)+" "+p(10,-115)+" "+p(32,-112)+" Q"+p(75,-116)+" "+p(110,-93)+" Q"+p(135,-80)+" "+p(160,-75)+" Q"+p(141,-65)+" "+p(107,-71)+" Q"+p(68,-85)+" "+p(35,-83)+" C"+p(-20,-81)+" "+p(-47,-59)+" "+p(-94,-49)+" Q"+p(-166,-31)+" "+p(-222,-4)+"Z";
 const dorsal="M"+p(-126,-65)+" Q"+p(-105,-89)+" "+p(-92,-119)+" Q"+p(-85,-131)+" "+p(-82,-124)+" Q"+p(-85,-112)+" "+p(-73,-100)+" Q"+p(-61,-96)+" "+p(-46,-96)+" Q"+p(-89,-87)+" "+p(-126,-65)+"Z";
 return {body,belly,saddle,dorsal,backLight:"M"+p(-171,-38)+" C"+p(-115,-83)+" "+p(-61,-102)+" "+p(-7,-104)+" Q"+p(34,-108)+" "+p(65,-103),sideLight:"M"+p(-175,-5)+" Q"+p(-126,-18)+" "+p(-90,-1)+" Q"+p(-38,20)+" "+p(7,12),dorsalLight:"M"+p(-116,-73)+" Q"+p(-97,-97)+" "+p(-87,-121)};
}
function flukes(phase=0,strength=0,arch=0){
 const p=(x,y)=>{const q=deform(x,y,phase,strength,arch);return xy(q[0],q[1]);};
 const z=Math.cos(phase-2.2)*strength*9;
 const far="M"+p(-217,-5)+" C"+p(-244,-13)+" "+p(-269,-42-z*.5)+" "+p(-314,-48-z)+" Q"+p(-329,-52-z)+" "+p(-323,-40-z)+" Q"+p(-313,-20-z)+" "+p(-290,-9-z*.4)+" Q"+p(-280,-1)+" "+p(-265,-3)+" Q"+p(-250,7)+" "+p(-218,7)+"Z";
 const near="M"+p(-218,-4)+" C"+p(-243,-3)+" "+p(-279,14+z*.5)+" "+p(-311,43+z)+" Q"+p(-324,53+z)+" "+p(-313,53+z)+" Q"+p(-289,53+z)+" "+p(-269,36+z*.5)+" Q"+p(-248,36+z*.3)+" "+p(-239,18)+" Q"+p(-225,13)+" "+p(-218,7)+"Z";
 return {far,near,nearLight:"M"+p(-226,1)+" Q"+p(-272,12+z*.35)+" "+p(-309,45+z),farLight:"M"+p(-229,-6)+" Q"+p(-280,-36-z*.55)+" "+p(-313,-43-z),mark:"M"+p(-269,22+z*.5)+" Q"+p(-282,37+z*.7)+" "+p(-306,47+z)+" Q"+p(-293,32+z*.7)+" "+p(-269,22+z*.5)+"Z"};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'whale-mouth-cavity','d','M91-29Q125-36 163-53Q168 '+n(-41+9*a)+' 149 '+n(-28+13*a)+' Q124 '+n(-14+13*a)+' 91-29Z');
 set(p,'whale-mouth-cavity','opacity',Math.min(1,a*8));set(p,'whale-lower-jaw','transform','rotate('+n(13*a)+' 91 -29)');
}
function breach(t){
 const u=((t/5600)%1+1)%1;
 if(u<.22){const q=ease(u/.22);return {height:-9*Math.sin(Math.PI*q),pitch:-37*q,arch:.22*q,strength:1+.2*q};}
 if(u<.73){const q=(u-.22)/.51;return {height:111*Math.sin(Math.PI*q),pitch:mix(-37,37,ease(q)),arch:.22*(1-q)+.68*Math.sin(Math.PI*q),strength:mix(1.2,.65,Math.sin(Math.PI*q))};}
 const q=ease((u-.73)/.27);return {height:-19*Math.sin(Math.PI*q),pitch:37*(1-q),arch:-.32*Math.sin(Math.PI*q),strength:mix(1.2,1,q)};
}
function spout(t){const u=((t/4100)%1+1)%1;if(u<.18)return 0;if(u<.35)return ease((u-.18)/.17);if(u<.49)return 1;return (1-ease((u-.49)/.35));}
function pose(p,mode,t,o={}){
 const still=!!o.still,swim=mode==='swim',glide=mode==='glide',isBreach=mode==='breach'||mode==='leap',diving=mode==='dive',spouting=mode==='spout';
 const b=isBreach?(still?{height:72,pitch:-14,arch:.45,strength:.7}:breach(t)):{height:0,pitch:0,arch:0,strength:0};
 const dive=diving?(still?.7:Math.sin(Math.PI*((t%5100)/5100))**2):0;
 const exhale=spouting?(still?.9:spout(t)):0;
 const phase=o.phase??t/(swim?1320:isBreach?1040:diving?1510:2300)*Math.PI*2;
 const strength=still?0:(o.strength??(swim?1:isBreach?b.strength:diving?.82:glide?.10:spouting?.12:.18));
 const arch=o.arch??(b.arch-dive*.56);
 const geo=geometry(phase,strength,arch),f=flukes(phase,strength,arch);
 for(const id of ['whale-body','whale-clip-shape'])set(p,id,'d',geo.body);
 for(const [id,k] of [['whale-belly','belly'],['whale-saddle','saddle'],['whale-back-light','backLight'],['whale-side-light','sideLight'],['whale-dorsal','dorsal'],['whale-dorsal-light','dorsalLight']])set(p,id,'d',geo[k]);
 for(const [id,k] of [['whale-fluke-near','near'],['whale-fluke-far','far'],['whale-fluke-light','nearLight'],['whale-fluke-far-light','farLight'],['whale-fluke-mark','mark']])set(p,id,'d',f[k]);
 const near=still?0:Math.sin(phase-.5)*(swim||isBreach?10:glide?1.1:3.2);
 const far=still?0:Math.sin(phase-.95)*(swim||isBreach?7:glide?.8:2.2);
 set(p,'whale-near-flipper','transform','rotate('+n(near-15*b.arch+7*dive)+' 13 -8)');
 set(p,'whale-far-flipper','transform','rotate('+n(far-9*b.arch+4*dive)+' 35 -3)');
 const blink=!still&&(t+1460)%6700>6530;
 set(p,'whale-eye','opacity',blink?0:1);set(p,'whale-eye-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/102)+.3*Math.sin(t/51)),1.1):0;
 mouth(p,o.opening??voice);
 set(p,'whale-spout','opacity',n(exhale));
 set(p,'whale-spout','transform','translate(48 -110) scale('+n(.56+.44*exhale)+' '+n(.3+.7*exhale)+')');
 for(let i=0;i<13;i++){const rise=still?0:(1-exhale)*14+(i%4)*1.6;set(p,'whale-droplet-'+i,'opacity',n(exhale*(.65+(i%3)*.12)));set(p,'whale-droplet-'+i,'transform','translate('+xy((i%2?1:-1)*rise*.27,-rise)+')');}
 return {b,dive,exhale};
}
function apply(p,r,m,t){
 const {b,dive,exhale}=pose(p,m,t),isBreach=m==='breach'||m==='leap',phase=t/(m==='swim'?1320:2300)*Math.PI*2;
 const x=isBreach?b.height*.105:m==='swim'?5*Math.sin(t/2080):0;
 const y=isBreach?-b.height:m==='dive'?dive*42:m==='spout'?-12*exhale:-(m==='swim'?2.4:.8)*Math.sin(t/960);
 const pitch=b.pitch+dive*23+(m==='swim'?1.45:.45)*Math.sin(phase)-3*exhale;
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(pitch)+' -26 -41)');
}
g.UmtoWhale=Object.freeze({pose,mouth,breach,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.whale=apply;
})(globalThis);

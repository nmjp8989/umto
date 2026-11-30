// Markhor-inspired mountain goat: continuous caprine rig, corkscrew horns, shaggy chest and climbing gait.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-69,"y":-98,"foot":-65,"ground":-5,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":36,"y":-104,"foot":42,"ground":-5,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-83,"y":-100,"foot":-79,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":52,"y":-104,"foot":57,"ground":0,"walk":0.75,"trot":0.5}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:23*k},{x:x+12*k+dx*.17,y:mix(y+27*k,fy-49*k,.28),w:17*k},{x:x+16*k+dx*.44,y:mix(y+47*k,fy-36*k,.46),w:9.1*k},{x:fx-9*k,y:fy-25*k,w:6*k},{x:fx-1.4*k,y:fy-11*k,w:6.4*k}]:[{x,y,w:18*k},{x:x-6*k+dx*.24,y:mix(y+28*k,fy-52*k,.3),w:13*k},{x:x+dx*.48,y:mix(y+47*k,fy-38*k,.48),w:7.8*k},{x:fx-2*k,y:fy-23*k,w:5.8*k},{x:fx-1.2*k,y:fy-11*k,w:6.5*k}];
 j[1].x+=fold*(l.rear?17:-9)*k;j[1].y=mix(j[1].y,fy-29*k,fold);j[2].x+=fold*(l.rear?6:-12)*k;j[2].y=mix(j[2].y,fy-18*k,fold);j[3].y=mix(j[3].y,fy-13*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=10.4*k;
 const sole=' Q'+xy(fx+w,fy-8*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.4*k,fy)+' L'+xy(fx-w+2.4*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-8*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+sole+curve(b)+' Q'+xy(x,y-14*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+.9*k,fy-9*k)+' Q'+xy(fx,fy-12*k)+' '+xy(fx+w-.9*k,fy-9*k)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.4*k,fy)+' L'+xy(fx-w+2.4*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-6*k)+' '+xy(fx-w+.9*k,fy-9*k)+'Z';
 // Dark stocking follows each deforming shin, rather than a separate rigid leg.
 const t=a.slice(2),u=b.slice(0,3);
 const sock='M'+P(t[0])+curve(t)+sole+curve(u)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+P(t[0])+'Z';
 const light='M'+xy(fx-5*k,fy-7.7*k)+' Q'+xy(fx,fy-9*k)+' '+xy(fx+5*k,fy-7.7*k);
 const crease='M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y-.5*k);
 const hairs='M'+xy(j[1].x-5*k,j[1].y-9*k)+' q'+xy(2*k,5*k)+' '+xy(4*k,7*k)+' M'+xy(j[1].x+1*k,j[1].y-11*k)+' q'+xy(3*k,4*k)+' '+xy(4*k,8*k);
 return {skin,sock,hoof,light,crease,hairs,split:'M'+xy(fx+1.2*k,fy-8*k)+' Q'+xy(fx-.3*k,fy-4*k)+' '+xy(fx+.9*k,fy)};
}
function trunk(hx=67,hy=-139,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)),q=(x,y)=>xy(x+stretch*x/100,y);
 const skin='M'+q(-107,-103)+' C'+q(-112,-127)+' '+q(-88,-144)+' '+q(-65,-141)+' Q'+q(-38,-140)+' '+q(-17,-134)+' Q'+q(6,-137)+' '+q(25,-145)+' C'+P(-36,-4)+' '+P(-28,-16)+' '+P(-20,-13)+' Q'+P(3,-12)+' '+P(20,15)+' Q'+P(24,28)+' '+P(17,34)+' C'+P(7,39)+' '+q(76,-88)+' '+q(68,-72)+' Q'+q(62,-54)+' '+q(41,-54)+' Q'+q(25,-53)+' '+q(9,-58)+' Q'+q(-13,-52)+' '+q(-37,-60)+' Q'+q(-55,-53)+' '+q(-76,-64)+' Q'+q(-100,-70)+' '+q(-107,-103)+'Z';
 const back='M'+q(-106,-113)+' Q'+q(-96,-141)+' '+q(-65,-141)+' Q'+q(-38,-142)+' '+q(-17,-134)+' Q'+q(6,-137)+' '+q(26,-145)+' Q'+q(8,-126)+' '+q(-16,-122)+' Q'+q(-45,-126)+' '+q(-68,-123)+' Q'+q(-93,-124)+' '+q(-106,-113)+'Z';
 const belly='M'+q(-99,-87)+' Q'+q(-75,-69)+' '+q(-52,-75)+' Q'+q(-32,-82)+' '+q(-12,-73)+' Q'+q(20,-69)+' '+q(36,-76)+' Q'+q(57,-81)+' '+q(67,-95)+' Q'+q(74,-78)+' '+q(68,-72)+' Q'+q(61,-54)+' '+q(41,-54)+' Q'+q(25,-53)+' '+q(9,-58)+' Q'+q(-13,-52)+' '+q(-37,-60)+' Q'+q(-55,-53)+' '+q(-76,-64)+' Q'+q(-93,-68)+' '+q(-99,-87)+'Z';
 const ruff='M'+q(15,-139)+' C'+P(-35,-5)+' '+P(-28,-16)+' '+P(-20,-13)+' Q'+P(3,-12)+' '+P(20,15)+' Q'+P(24,28)+' '+P(17,34)+' C'+P(7,39)+' '+q(76,-88)+' '+q(68,-72)+' L'+q(70,-60)+' L'+q(63,-64)+' L'+q(61,-48)+' L'+q(52,-55)+' L'+q(47,-42)+' L'+q(39,-54)+' L'+q(33,-46)+' L'+q(27,-59)+' L'+q(20,-54)+' Q'+q(10,-86)+' '+q(15,-105)+' Q'+q(22,-124)+' '+q(15,-139)+'Z';
 return {skin,back,belly,ruff,light:'M'+q(-102,-116)+' Q'+q(-91,-136)+' '+q(-65,-136)+' Q'+q(-40,-136)+' '+q(-18,-130)+' Q'+q(5,-132)+' '+q(20,-139)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'markhor-mouth-cavity','d','M27 23Q44 28 61 20Q61 '+n(34+9*a)+' 45 '+n(38+8*a)+' Q30 '+n(35+5*a)+' 27 23Z');set(p,'markhor-mouth-cavity','opacity',Math.min(1,a*8));set(p,'markhor-jaw','transform','rotate('+n(12*a)+' 24 22)');set(p,'markhor-tongue','transform','translate(0 '+n(5*a)+')');set(p,'markhor-tongue','opacity',Math.max(0,(a-.4)*.9));}
const keys=[[0,0,0,0,0,0,0,0],[.19,14,0,6,-7,0,0,0],[.31,-5,0,-12,16,0,6,-8],[.44,-4,27,-20,28,7,13,-12],[.57,0,39,-8,18,16,19,-4],[.71,3,14,8,24,11,4,8],[.79,12,0,12,15,4,0,3],[.92,5,0,6,3,0,0,0],[1,0,0,0,0,0,0,0]];
function leap(c){const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],q=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl,pitch]=a.slice(1).map((v,k)=>mix(v,b[k+1],q));return {drop,air,hind,fore,hl,fl,pitch};}
function pose(p,mode,t,o={}){
 const still=!!o.still,climb=mode==='climb',run=mode==='run'||mode==='trot',moving=!still&&(mode==='walk'||climb||run),jumping=mode==='leap'||mode==='jump';
 const cycle=o.cycle??t/(jumping?2070:climb?1780:run?650:1510),phase=cycle*Math.PI*2;
 const j=jumping?(still?{drop:0,air:24,hind:-12,fore:20,hl:14,fl:14,pitch:-8}:leap(cycle)):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0,pitch:0};
 const rest=mode==='sleep'?(still?1:ease(t/1150)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1250))*.5)):0;
 const drop=j.drop+rest*52+(still?0:moving?-(run?2.1:climb?1.1:.75)*Math.sin(phase*2)**2:.24*Math.sin(t/860));
 const stretch=run&&moving?3.1*Math.sin(phase):j.air*.07;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='bleat'?Math.max(0,Math.sin(t/235))**1.1:0;
 const hx=67+graze*24+rest*17+stretch*.55,hy=-139+graze*74+rest*35;
 const angle=graze*64+rest*7+j.pitch*.36+(climb?7:0)-voice*4+(still?0:moving?Math.sin(phase)*2:Math.sin(t/830)*.8);
 set(p,'markhor-assembly','transform','translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['markhor-body','markhor-body-outline','markhor-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['markhor-back','back'],['markhor-belly','belly'],['markhor-back-light','light'],['markhor-ruff','ruff'],['markhor-ruff-clip-shape','ruff']])set(p,id,'d',b[k]);
 set(p,'markhor-coat-texture','transform','scale('+n(1+stretch/100)+' 1)');
 set(p,'markhor-ruff-texture','transform','translate('+xy(graze*9+rest*4,graze*16+rest*6)+')');
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.43:climb?.79:.73,run?19:climb?12:10,run?12:climb?(l.rear?11:18):6);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?16:26);
 const v=limb({...l,x:l.x+stretch*l.x/100},fx,fy-drop,clamp(rest+j.drop/43)),id='markhor-'+l.id;
 for(const k of ['skin','sock','hoof','split','light','crease','hairs'])set(p,id+'-'+k,'d',v[k]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'markhor-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const flick=still?0:Math.sin(t/(moving?280:650))*(moving?4.6:2);
 set(p,'markhor-ear-near','transform','rotate('+n(-5+flick-rest*7)+' -23 -19)');
 set(p,'markhor-ear-far','transform','rotate('+n(-flick*.6+rest*5)+' 16 -16)');
 set(p,'markhor-beard','transform','rotate('+n((still?0:Math.sin(t/430-.9)*(moving?3.4:1.4))-graze*29-rest*6)+' 5 14)');
 const tail=still?0:Math.sin(t/(moving?300:580))*(moving?7:2.6);
 set(p,'markhor-tail','transform','translate('+n(-stretch*1.02)+' 0) rotate('+n(tail-rest*22)+' -101 -115)');
 const blink=rest>.62||(!still&&(t+1230)%4490>4320);
 set(p,'markhor-eye','opacity',blink?0:1);set(p,'markhor-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.2*Math.sin(t/125)**2));return j;
}
function apply(p,r,m,t){const j=pose(p,m,t),slope=m==='climb'?-12*ease(t/600):0;r.setAttribute('transform','translate(0 '+n(-j.air)+') rotate('+n(j.pitch+slope)+' 0 -68)');}
g.UmtoWildGoat=Object.freeze({pose,mouth,leap,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.markhor=apply;
})(globalThis);

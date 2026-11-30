// Young cattle: independent juvenile contours, continuous tail, springy gait and ground rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-59,"y":-76,"foot":-59,"ground":-4,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":38,"y":-80,"foot":44,"ground":-4,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-71,"y":-77,"foot":-67,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":54,"y":-80,"foot":59,"ground":0,"walk":0.75,"trot":0.5}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:21*k},{x:x+11*k+dx*.18,y:mix(y+21*k,fy-39*k,.27),w:14.5*k},{x:x+13*k+dx*.43,y:mix(y+35*k,fy-30*k,.44),w:7.1*k},{x:fx-7*k,y:fy-20*k,w:4.8*k},{x:fx-1*k,y:fy-8*k,w:5.7*k}]:[{x,y,w:16.3*k},{x:x-5*k+dx*.2,y:mix(y+21*k,fy-42*k,.28),w:11.8*k},{x:x+dx*.47,y:mix(y+36*k,fy-29*k,.46),w:6.7*k},{x:fx-2*k,y:fy-19*k,w:4.8*k},{x:fx-1*k,y:fy-8*k,w:5.8*k}];
 j[1].x+=fold*(l.rear?13:-9)*k;j[1].y=mix(j[1].y,fy-24*k,fold);j[2].x+=fold*(l.rear?6:-12)*k;j[2].y=mix(j[2].y,fy-15*k,fold);j[3].x=mix(j[3].x,fx-(l.rear?12:19)*k,fold);j[3].y=mix(j[3].y,fy-10*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=10*k;
 const sole=' Q'+xy(fx+w,fy-6.5*k)+' '+xy(fx+w,fy-2.5*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2.5*k)+' Q'+xy(fx-w,fy-6.5*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+sole+curve(b)+' Q'+xy(x,y-12*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-7.8*k)+' Q'+xy(fx,fy-10.5*k)+' '+xy(fx+w-1*k,fy-7.8*k)+' Q'+xy(fx+w,fy-5*k)+' '+xy(fx+w,fy-2.5*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2.5*k)+' Q'+xy(fx-w,fy-5*k)+' '+xy(fx-w+1*k,fy-7.8*k)+'Z';
 const lower='M'+P(a[2])+curve(a.slice(2))+sole+curve(b.slice(0,3))+' Q'+xy(j[2].x,j[2].y+2*k)+' '+P(a[2])+'Z';
 return {skin,hoof,lower,split:'M'+xy(fx+1.1*k,fy-7*k)+' Q'+xy(fx-.3*k,fy-3.5*k)+' '+xy(fx+.8*k,fy),light:'M'+xy(fx-5*k,fy-6.8*k)+' Q'+xy(fx,fy-8.5*k)+' '+xy(fx+5*k,fy-6.8*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+2.4*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y)};
}
function trunk(hx=77,hy=-123,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)),q=(x,y)=>xy(x+stretch*x/98,y);
 const skin='M'+q(-95,-91)+' C'+q(-100,-113)+' '+q(-81,-130)+' '+q(-59,-128)+' Q'+q(-34,-128)+' '+q(-10,-122)+' Q'+q(16,-118)+' '+q(25,-128)+' Q'+q(34,-142)+' '+q(47,-141)+' Q'+q(59,-142)+' '+q(63,-130)+' Q'+q(65,-124)+' '+q(70,-122)+' C'+P(-32,-3)+' '+P(-24,-15)+' '+P(-15,-13)+' Q'+P(6,-12)+' '+P(19,13)+' Q'+P(23,29)+' '+P(12,35)+' C'+P(0,43)+' '+q(77,-80)+' '+q(71,-65)+' Q'+q(61,-51)+' '+q(42,-50)+' Q'+q(22,-47)+' '+q(8,-51)+' Q'+q(-22,-43)+' '+q(-43,-52)+' Q'+q(-65,-47)+' '+q(-80,-62)+' Q'+q(-95,-71)+' '+q(-95,-91)+'Z';
 const belly='M'+q(-87,-79)+' Q'+q(-71,-63)+' '+q(-50,-63)+' Q'+q(-30,-67)+' '+q(-12,-60)+' Q'+q(7,-58)+' '+q(25,-65)+' Q'+q(49,-61)+' '+q(65,-76)+' Q'+q(76,-71)+' '+q(71,-65)+' Q'+q(61,-51)+' '+q(42,-50)+' Q'+q(22,-47)+' '+q(8,-51)+' Q'+q(-22,-43)+' '+q(-43,-52)+' Q'+q(-65,-47)+' '+q(-80,-62)+' Q'+q(-88,-68)+' '+q(-87,-79)+'Z';
 const dewlap='M'+P(-10,13)+' Q'+P(13,25)+' '+P(12,35)+' C'+P(1,42)+' '+q(77,-82)+' '+q(71,-65)+' Q'+q(76,-51)+' '+q(67,-45)+' Q'+q(62,-42)+' '+q(57,-54)+' Q'+q(48,-46)+' '+q(44,-60)+' Q'+q(60,-76)+' '+q(62,-91)+' Q'+q(66,-103)+' '+P(-10,13)+'Z';
 return {skin,belly,dewlap,light:'M'+q(-90,-99)+' Q'+q(-80,-125)+' '+q(-59,-124)+' Q'+q(-34,-124)+' '+q(-10,-118)+' Q'+q(15,-114)+' '+q(26,-123)+' Q'+q(39,-143)+' '+q(52,-136)};
}
function tail(phase=0,active=0,rest=0,stretch=0){
 const a=Math.sin(phase)*active,b=Math.sin(phase-.8)*active,x=-105+24*b-rest*10,y=-31-rest*29;
 return {skin:'M'+xy(-91-stretch*.94,-112)+' C'+xy(-113,-100)+' '+xy(-110+8*a,-78)+' '+xy(-107+15*a,-58)+' Q'+xy(x-5,y-18)+' '+xy(x,y)+' L'+xy(x+5,y-1)+' Q'+xy(x+1,y-19)+' '+xy(-101+15*a,-60)+' C'+xy(-104+8*a,-81)+' '+xy(-105,-101)+' '+xy(-86-stretch*.94,-108)+'Z',light:'M'+xy(-95-stretch*.94,-108)+' Q'+xy(-110+8*a,-87)+' '+xy(-104+15*a,-60)+' Q'+xy(x-3,y-19)+' '+xy(x+1,y-3),tuft:'translate('+xy(x+2,y-1)+') rotate('+n(83-35*b)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'calf-mouth-cavity','d','M29 33Q47 41 67 32Q67 '+n(46+8*a)+' 49 '+n(50+8*a)+' Q32 '+n(47+4*a)+' 29 33Z');
 set(p,'calf-mouth-cavity','opacity',Math.min(1,a*8));set(p,'calf-jaw','transform','rotate('+n(12*a)+' 26 33)');
 set(p,'calf-tongue','transform','translate(0 '+n(5*a)+')');set(p,'calf-tongue','opacity',Math.max(0,(a-.45)*.9));
}
const keys=[[0,0,0,0,0,0,0,0],[.18,10,0,7,-6,0,0,0],[.29,-4,0,-8,10,0,3,-6],[.43,-2,22,-13,17,6,10,-8],[.55,0,31,-7,9,13,15,0],[.72,2,9,10,15,8,2,7],[.79,9,0,7,9,2,0,3],[.92,3,0,3,3,0,0,0],[1,0,0,0,0,0,0,0]];
function jump(c){const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl,pitch]=a.slice(1).map((v,k)=>mix(v,b[k+1],t));return {drop,air,hind,fore,hl,fl,pitch};}
function pose(p,mode,t,o={}){
 const still=!!o.still,bound=mode==='jump'||mode==='hop',run=(mode==='run'||mode==='trot')&&!still,walk=mode==='walk'&&!still,moving=run||walk;
 const cycle=o.cycle??t/(bound?1550:run?580:1330),phase=cycle*Math.PI*2;
 const j=bound?(still?{drop:0,air:20,hind:-9,fore:12,hl:11,fl:12,pitch:-3}:jump(cycle)):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0,pitch:0};
 const rest=mode==='sleep'?(still?1:ease(t/1100)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1200))*.5)):0;
 const drop=j.drop+rest*46+(still?0:moving?-(run?1.8:.8)*Math.sin(phase*2)**2:.23*Math.sin(t/820));
 const stretch=run?2.5*Math.sin(phase):bound?j.air*.075:0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/47)),1.1):mode==='moo'?(still?.7:Math.max(0,Math.sin(t/360))**.85):0;
 const hx=77+graze*13+rest*17+stretch*.5,hy=-123+graze*62+rest*32-voice*2;
 const angle=graze*62+rest*5-j.air*.18-voice*5+(still?0:moving?Math.sin(phase)*2:Math.sin(t/790)*.8);
 set(p,'calf-assembly','transform','translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['calf-body','calf-outline','calf-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['calf-belly','belly'],['calf-dewlap','dewlap'],['calf-back-light','light']])set(p,id,'d',b[k]);
 for(const id of ['calf-pattern','calf-texture'])set(p,id,'transform','scale('+n(1+stretch/98)+' 1)');
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.43:.73,run?17:9,run?11:5);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?14:24);
 const v=limb({...l,x:l.x*(1+stretch/98)},fx,fy-drop,clamp(rest+j.drop/36)),id='calf-'+l.id;
 for(const k of ['skin','lower','hoof','split','light','crease'])set(p,id+'-'+k,'d',v[k]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'calf-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(moving?190:bound?140:620))*(run?9:walk?5:bound?12:2.4);
 set(p,'calf-ear-near','transform','rotate('+n(-5+ear-rest*8-graze*12)+' -25 -21)');
 set(p,'calf-ear-far','transform','rotate('+n(-ear*.67+rest*6-graze*8)+' 21 -23)');
 const v=tail(still?0:t/(moving?260:bound?160:520),still?0:rest?.08:bound?1:moving?.7:.38,rest,stretch);
 set(p,'calf-tail','d',v.skin);set(p,'calf-tail-light','d',v.light);set(p,'calf-tail-tuft','transform',v.tuft);
 const blink=rest>.65||(!still&&(t+1250)%4190>4030);
 set(p,'calf-eye','opacity',blink?0:1);set(p,'calf-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.22*Math.sin(t/142)**2));return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.air)+') rotate('+n(j.pitch)+' 0 -56)');}
g.UmtoCalf=Object.freeze({pose,mouth,jump,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.calf=apply;
})(globalThis);

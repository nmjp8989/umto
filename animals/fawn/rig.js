// Spotted fawn: smaller body, oversized juvenile head, alert ears, playful bounds and grounded rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-75,"y":-112,"foot":-76,"ground":-5,"walk":0.5,"run":0.54},{"id":"fore-far","rear":false,"far":true,"x":38,"y":-112,"foot":44,"ground":-5,"walk":0.25,"run":0.05},{"id":"hind-near","rear":true,"far":false,"x":-88,"y":-114,"foot":-87,"ground":0,"walk":0,"run":0.5},{"id":"fore-near","rear":false,"far":false,"x":55,"y":-112,"foot":61,"ground":0,"walk":0.75,"run":0}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:24*k},{x:x+12*k+dx*.18,y:mix(y+29*k,fy-60*k,.31),w:16*k},{x:x+17*k+dx*.46,y:mix(y+48*k,fy-43*k,.46),w:7.5*k},{x:fx-7*k,y:fy-24*k,w:4.6*k},{x:fx-1.5*k,y:fy-9*k,w:5.2*k}]:[{x,y,w:16.8*k},{x:x-5*k+dx*.21,y:mix(y+31*k,fy-65*k,.29),w:11.1*k},{x:x+dx*.47,y:mix(y+54*k,fy-42*k,.48),w:6.7*k},{x:fx-2.6*k,y:fy-24*k,w:4.2*k},{x:fx-1.2*k,y:fy-9*k,w:5.2*k}];
 j[1].x+=fold*(l.rear?15:-11)*k;j[1].y=mix(j[1].y,fy-27*k,fold);
 j[2].x+=fold*(l.rear?6:-15)*k;j[2].y=mix(j[2].y,fy-16*k,fold);
 j[3].x=mix(j[3].x,fx-(l.rear?13:23)*k,fold);j[3].y=mix(j[3].y,fy-10*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=8.5*k;
 const sole=' Q'+xy(fx+w,fy-6.8*k)+' '+xy(fx+w,fy-2.3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2.3*k)+' Q'+xy(fx-w,fy-6.8*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+sole+curve(b)+' Q'+xy(x,y-14*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+.8*k,fy-7.8*k)+' Q'+xy(fx,fy-10.7*k)+' '+xy(fx+w-.8*k,fy-7.8*k)+' Q'+xy(fx+w,fy-4.5*k)+' '+xy(fx+w,fy-2.3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2.3*k)+' Q'+xy(fx-w,fy-4.5*k)+' '+xy(fx-w+.8*k,fy-7.8*k)+'Z';
 const lower='M'+P(a[2])+curve(a.slice(2))+sole+curve(b.slice(0,3))+' Q'+xy(j[2].x,j[2].y+3*k)+' '+P(a[2])+'Z';
 return {skin,hoof,lower,split:'M'+xy(fx+.9*k,fy-7*k)+' Q'+xy(fx-.3*k,fy-3.5*k)+' '+xy(fx+.7*k,fy),light:'M'+xy(fx-4*k,fy-7*k)+' Q'+xy(fx,fy-8.8*k)+' '+xy(fx+4*k,fy-7*k),crease:'M'+xy(j[2].x-j[2].w*.68,j[2].y)+' Q'+xy(j[2].x,j[2].y+2.6*k)+' '+xy(j[2].x+j[2].w*.68,j[2].y)};
}
function trunk(hx=86,hy=-165,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)),q=(x,y)=>xy(x+stretch*x/112,y);
 const skin='M'+q(-112,-113)+' C'+q(-116,-134)+' '+q(-98,-148)+' '+q(-75,-145)+' Q'+q(-49,-145)+' '+q(-24,-137)+' Q'+q(6,-137)+' '+q(21,-145)+' C'+q(35,-155)+' '+P(-36,9)+' '+P(-25,-11)+' Q'+P(-11,-18)+' '+P(4,-5)+' Q'+P(15,12)+' '+P(10,24)+' C'+P(7,36)+' '+q(77,-129)+' '+q(76,-111)+' Q'+q(77,-93)+' '+q(62,-81)+' Q'+q(45,-69)+' '+q(23,-76)+' Q'+q(-2,-79)+' '+q(-23,-85)+' Q'+q(-44,-84)+' '+q(-64,-77)+' C'+q(-90,-79)+' '+q(-110,-90)+' '+q(-112,-113)+'Z';
 const belly='M'+q(-103,-101)+' Q'+q(-88,-86)+' '+q(-65,-93)+' Q'+q(-45,-98)+' '+q(-23,-96)+' Q'+q(7,-92)+' '+q(29,-90)+' Q'+q(54,-92)+' '+q(76,-109)+' Q'+q(77,-94)+' '+q(62,-81)+' Q'+q(45,-69)+' '+q(23,-76)+' Q'+q(-2,-79)+' '+q(-23,-85)+' Q'+q(-44,-84)+' '+q(-64,-77)+' C'+q(-90,-79)+' '+q(-102,-91)+' '+q(-103,-101)+'Z';
 const neck='M'+q(19,-144)+' C'+q(35,-155)+' '+P(-36,9)+' '+P(-25,-11)+' Q'+P(-11,-18)+' '+P(4,-5)+' Q'+P(15,12)+' '+P(10,24)+' C'+P(7,36)+' '+q(77,-129)+' '+q(76,-111)+' Q'+q(77,-93)+' '+q(62,-81)+' Q'+q(54,-75)+' '+q(45,-79)+' Q'+q(36,-83)+' '+q(29,-79)+' Q'+q(17,-103)+' '+q(22,-122)+' Q'+q(27,-133)+' '+q(19,-144)+'Z';
 return {skin,belly,neck,light:'M'+q(-108,-121)+' Q'+q(-99,-142)+' '+q(-75,-140)+' Q'+q(-49,-140)+' '+q(-24,-132)+' Q'+q(6,-132)+' '+q(21,-140),chest:'M'+P(-6,13)+' C'+P(1,30)+' '+q(81,-135)+' '+q(73,-115)+' Q'+q(69,-100)+' '+q(60,-93)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'fawn-mouth-cavity','d','M28 21Q42 28 58 19Q60 '+n(32+9*a)+' 46 '+n(36+8*a)+' Q33 '+n(35+4*a)+' 28 21Z');
 set(p,'fawn-mouth-cavity','opacity',Math.min(1,a*8));set(p,'fawn-jaw','transform','rotate('+n(14*a)+' 25 21)');
 set(p,'fawn-tongue','transform','translate(0 '+n(5*a)+')');set(p,'fawn-tongue','opacity',Math.max(0,(a-.4)*.95));
}
const keys=[[0,0,0,0,0,0,0,0],[.18,15,0,6,-8,0,0,0],[.30,-7,0,-16,17,0,9,-8],[.43,-3,35,-23,31,10,17,-10],[.56,0,46,-12,22,20,23,-2],[.70,3,17,9,27,16,5,7],[.79,14,0,14,17,5,0,4],[.92,4,0,7,4,0,0,0],[1,0,0,0,0,0,0,0]];
function leap(c){
 const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],f=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl,pitch]=a.slice(1).map((v,k)=>mix(v,b[k+1],f));return {drop,air,hind,fore,hl,fl,pitch};
}
function flight(c){const u=((c%1)+1)%1;for(const [a,b] of [[.36,.47],[.86,.97]])if(u>a&&u<b)return 8*Math.sin(Math.PI*(u-a)/(b-a))**2;return 0;}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=(mode==='walk'||mode==='trot')&&!still,moving=run||walk,bound=mode==='leap'||mode==='jump';
 const cycle=o.cycle??t/(bound?1300:run?510:mode==='trot'?670:1160),phase=cycle*Math.PI*2;
 const j=bound?(still?{drop:0,air:29,hind:-13,fore:23,hl:15,fl:18,pitch:-5}:leap(cycle)):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0,pitch:0};
 const rest=mode==='sleep'?(still?1:ease(t/1150)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1420))*.5)):0,alert=mode==='alert'?ease(t/660):0;
 const drop=j.drop+rest*77+(still?0:moving?-(run?2.3:.7)*Math.sin(phase*2)**2:.24*Math.sin(t/890));
 const stretch=run?4*Math.sin(phase):bound?j.air*.08:0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='call'?(still?.8:Math.max(0,Math.sin(t/570))**.7):0;
 const sniff=mode==='sniff'?(still?.7:ease((1-Math.cos(t/490))*.5)):0;
 const hx=86+graze*18+rest*11+stretch*.6+alert*2+sniff*8,hy=-165+graze*97+rest*42-alert*11-voice*4+sniff*15;
 const angle=graze*58+rest*12-alert*7-voice*8-j.air*.20+sniff*12+(still?0:moving?Math.sin(phase)*1.9:Math.sin(t/940)*.65);
 set(p,'fawn-assembly','transform','scale(.64 .70) translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['fawn-body','fawn-outline','fawn-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['fawn-belly','belly'],['fawn-neck','neck'],['fawn-neck-clip-shape','neck'],['fawn-back-light','light'],['fawn-chest-light','chest']])set(p,id,'d',b[k]);
 for(const id of ['fawn-texture','fawn-rump'])set(p,id,'transform','scale('+n(1+stretch/112)+' 1)');
 set(p,'fawn-neck-texture','transform','translate('+xy(graze*8+rest*3,graze*27+rest*7)+')');
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.37:mode==='trot'?.49:.73,run?28:mode==='trot'?19:11,run?21:mode==='trot'?13:8);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?18:31);
 const v=limb({...l,x:l.x*(1+stretch/112)},fx,fy-drop,clamp(rest+j.drop/45)),id='fawn-'+l.id;
 for(const k of ['skin','lower','hoof','split','light','crease'])set(p,id+'-'+k,'d',v[k]);if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'fawn-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+') scale(1.02 1.18)');
 const flick=still?0:Math.sin(t/(moving?200:500))*(moving?8.4:4.5);
 set(p,'fawn-ear-near','transform','translate(-21 -21) rotate('+n(-7+flick-alert*17-rest*12-graze*9)+') scale(1.30 1.19) translate(21 21)');
 set(p,'fawn-ear-far','transform','translate(16 -23) rotate('+n(-flick*.64+alert*12+rest*7)+') scale(1.23 1.20) translate(-16 23)');
 const wag=still?0:Math.sin(t/(moving?165:450))*(moving?11.2:5.7);
 set(p,'fawn-tail','transform','translate('+n(-stretch*.94)+' 0) rotate('+n(wag-alert*18-rest*16)+' -108 -124)');
 const blink=rest>.67||(!still&&(t+1380)%4830>4650);
 set(p,'fawn-eye','opacity',blink?0:1);set(p,'fawn-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.23*Math.sin(t/142)**2));return {...j,air:bound?j.air:run?flight(cycle):0};
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.air*.70)+') rotate('+n(j.pitch)+' 0 -58)');}
g.UmtoFawn=Object.freeze({pose,mouth,leap,flight,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.fawn=apply;
})(globalThis);

// Zebu-inspired bull: heavy shoulders, smooth bovine limb/neck contours, pawing and charge.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-91,"y":-112,"foot":-91,"ground":-5,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":61,"y":-119,"foot":66,"ground":-5,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-109,"y":-114,"foot":-105,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":86,"y":-119,"foot":89,"ground":0,"walk":0.75,"trot":0.5}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:31*k},{x:x+12*k+dx*.18,y:mix(y+32*k,fy-57*k,.3),w:23*k},{x:x+17*k+dx*.45,y:mix(y+52*k,fy-42*k,.48),w:12*k},{x:fx-10*k,y:fy-27*k,w:8*k},{x:fx-2*k,y:fy-12*k,w:9.2*k}]:[{x,y,w:29*k},{x:x-8*k+dx*.2,y:mix(y+33*k,fy-62*k,.3),w:20*k},{x:x+dx*.47,y:mix(y+52*k,fy-42*k,.46),w:10.4*k},{x:fx-3*k,y:fy-26*k,w:7.9*k},{x:fx-1.3*k,y:fy-12*k,w:9.2*k}];
 j[1].x+=fold*(l.rear?16:-12)*k;j[1].y=mix(j[1].y,fy-32*k,fold);j[2].x+=fold*(l.rear?8:-16)*k;j[2].y=mix(j[2].y,fy-21*k,fold);j[3].x=mix(j[3].x,fx-(l.rear?17:25)*k,fold);j[3].y=mix(j[3].y,fy-14*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=14*k;
 const sole=' Q'+xy(fx+w,fy-9*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-3*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-9*k)+' '+P(b[0]);
 const skin='M'+P(a[0])+curve(a)+sole+curve(b)+' Q'+xy(x,y-16*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-10*k)+' Q'+xy(fx,fy-14*k)+' '+xy(fx+w-1*k,fy-10*k)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-3*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-6*k)+' '+xy(fx-w+1*k,fy-10*k)+'Z';
 const lower='M'+P(a[2])+curve(a.slice(2))+sole+curve(b.slice(0,3))+' Q'+xy(j[2].x,j[2].y+3*k)+' '+P(a[2])+'Z';
 return {skin,hoof,lower,split:'M'+xy(fx+1.5*k,fy-9*k)+' Q'+xy(fx-.5*k,fy-4*k)+' '+xy(fx+1*k,fy),light:'M'+xy(fx-7*k,fy-8.3*k)+' Q'+xy(fx,fy-11*k)+' '+xy(fx+7*k,fy-8.3*k),crease:'M'+xy(j[2].x-j[2].w*.7,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.7,j[2].y)};
}
function trunk(hx=133,hy=-155,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)),q=(x,y)=>xy(x+stretch*x/150,y);
 const skin='M'+q(-144,-118)+' C'+q(-153,-146)+' '+q(-128,-164)+' '+q(-104,-163)+' Q'+q(-58,-165)+' '+q(-31,-153)+' Q'+q(1,-149)+' '+q(24,-162)+' C'+q(40,-173)+' '+q(40,-205)+' '+q(66,-208)+' C'+q(95,-211)+' '+q(102,-185)+' '+q(110,-172)+' Q'+q(117,-165)+' '+q(126,-165)+' C'+P(-45,-6)+' '+P(-37,-24)+' '+P(-24,-20)+' Q'+P(7,-20)+' '+P(29,13)+' Q'+P(34,34)+' '+P(13,47)+' C'+P(1,54)+' '+q(124,-110)+' '+q(121,-90)+' Q'+q(110,-68)+' '+q(85,-64)+' Q'+q(62,-57)+' '+q(39,-65)+' C'+q(9,-51)+' '+q(-34,-48)+' '+q(-72,-59)+' Q'+q(-99,-55)+' '+q(-118,-72)+' Q'+q(-140,-89)+' '+q(-144,-118)+'Z';
 const belly='M'+q(-136,-98)+' Q'+q(-117,-80)+' '+q(-96,-79)+' Q'+q(-63,-85)+' '+q(-37,-76)+' Q'+q(-2,-64)+' '+q(34,-78)+' Q'+q(72,-74)+' '+q(94,-92)+' Q'+q(114,-102)+' '+q(121,-110)+' Q'+q(126,-89)+' '+q(121,-90)+' Q'+q(110,-68)+' '+q(85,-64)+' Q'+q(62,-57)+' '+q(39,-65)+' C'+q(9,-51)+' '+q(-34,-48)+' '+q(-72,-59)+' Q'+q(-99,-55)+' '+q(-118,-72)+' Q'+q(-130,-78)+' '+q(-136,-98)+'Z';
 const shoulder='M'+q(25,-161)+' C'+q(45,-176)+' '+q(42,-205)+' '+q(66,-208)+' C'+q(95,-211)+' '+q(102,-185)+' '+q(110,-172)+' Q'+q(117,-165)+' '+q(126,-165)+' C'+P(-45,-6)+' '+P(-37,-24)+' '+P(-24,-20)+' Q'+P(7,-20)+' '+P(29,13)+' Q'+P(34,34)+' '+P(13,47)+' C'+P(1,54)+' '+q(124,-110)+' '+q(121,-90)+' Q'+q(110,-68)+' '+q(85,-64)+' Q'+q(60,-65)+' '+q(52,-89)+' Q'+q(39,-119)+' '+q(25,-161)+'Z';
 const dewlap='M'+P(-15,20)+' Q'+P(11,31)+' '+P(13,47)+' C'+P(1,54)+' '+q(125,-107)+' '+q(121,-90)+' Q'+q(127,-70)+' '+q(116,-57)+' Q'+q(107,-42)+' '+q(100,-64)+' Q'+q(91,-47)+' '+q(83,-66)+' Q'+q(75,-57)+' '+q(69,-78)+' Q'+q(94,-97)+' '+q(102,-118)+' Q'+q(108,-135)+' '+P(-15,20)+'Z';
 return {skin,belly,shoulder,dewlap,light:'M'+q(-139,-130)+' Q'+q(-126,-158)+' '+q(-104,-158)+' Q'+q(-64,-158)+' '+q(-34,-148)+' Q'+q(2,-145)+' '+q(24,-156)+' Q'+q(43,-172)+' '+q(50,-193)+' Q'+q(65,-211)+' '+q(83,-198),crease:'M'+q(88,-178)+' Q'+q(74,-154)+' '+q(80,-131)+' Q'+q(94,-111)+' '+q(89,-91)};
}
function tailGeometry(phase=0,activity=0,rest=0,stretch=0){
 const sw=Math.sin(phase)*activity,lag=Math.sin(phase-.8)*activity;
 const x=-148+lag*37-rest*14,y=-24-rest*36;
 const A=[-141-stretch*.94,-144],B=[-164,-122],C=[-160+sw*16,-85],D=[-158+sw*22,-65],E=[-155+sw*28,-43-rest*12],F=[x-10,y-15],G=[x,y],pts=[];
 function bez(a,b,c,d,t){const u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];}
 for(let i=0;i<=16;i++)pts.push(bez(A,B,C,D,i/16));for(let i=1;i<=14;i++)pts.push(bez(D,E,F,G,i/14));
 const side=s=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],z=Math.hypot(dx,dy)||1,w=mix(7.6,3.7,i/(pts.length-1));return {x:p[0]-s*dy/z*w,y:p[1]+s*dx/z*w};});
 const a=side(1),b=side(-1).reverse(),P=p=>xy(p.x,p.y),last=pts[pts.length-1],prev=pts[pts.length-2];
 return {skin:'M'+P(a[0])+curve(a)+' L'+P(b[0])+curve(b)+'Z',light:'M'+P(a[1])+curve(a.slice(1).map(q=>({x:q.x+1,y:q.y-1}))),tuft:'translate('+xy(x,y)+') rotate('+n(Math.atan2(last[1]-prev[1],last[0]-prev[0])*180/Math.PI)+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a,chew=0){
 a=clamp(a||0);set(p,'bull-mouth-cavity','d','M33 39Q54 47 78 37Q78 '+n(52+10*a)+' 57 '+n(57+9*a)+' Q38 '+n(53+5*a)+' 33 39Z');
 set(p,'bull-mouth-cavity','opacity',Math.min(1,a*8));set(p,'bull-jaw','transform','translate('+n(chew)+' 0) rotate('+n(13*a+chew*1.3)+' 30 38)');
 set(p,'bull-tongue','transform','translate(0 '+n(6*a)+')');set(p,'bull-tongue','opacity',Math.max(0,(a-.4)*.86));
}
function pawing(t){
 const u=((t/1880)%1+1)%1;
 if(u<.12)return {x:0,lift:0};
 if(u<.43){const q=(u-.12)/.31;return {x:29*ease(q),lift:19*Math.sin(Math.PI*q)};}
 if(u<.72){const q=ease((u-.43)/.29);return {x:29-51*q,lift:2.3*Math.sin(Math.PI*q)};}
 return {x:-22*(1-ease((u-.72)/.28)),lift:7*Math.sin(Math.PI*(u-.72)/.28)};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,charge=mode==='charge',run=(mode==='run'||mode==='trot'||charge)&&!still,walk=mode==='walk'&&!still,moving=run||walk,paw=mode==='paw',threat=mode==='threat';
 const cycle=o.cycle??t/(charge?570:run?730:1670),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1400)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1480))*.5)):0;
 const alert=charge?1:threat?ease(t/760):paw?.65:0;
 const scrape=paw?(still?{x:18,lift:15}:pawing(t)):{x:0,lift:0};
 const rum=mode==='ruminate'||graze>.55,chew=rum?(still?.5:Math.sin(t/186)):0;
 const drop=rest*58+(still?0:moving?-(run?2.8:.8)*Math.sin(phase*2)**2:.25*Math.sin(t/950))+alert*2.4;
 const stretch=run?3.7*Math.sin(phase):0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='moo'?(still?.8:Math.max(0,Math.sin(t/440))**.75):0;
 const hx=133+graze*13+rest*21+alert*14+stretch*.6,hy=-155+graze*78+rest*42+alert*32-voice*4;
 const angle=graze*61+rest*5+alert*37-voice*8+(still?0:moving?Math.sin(phase)*2:Math.sin(t/880)*.7);
 set(p,'bull-assembly','transform','translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['bull-body','bull-outline','bull-body-clip-shape'])set(p,id,'d',b.skin);
 for(const [id,k] of [['bull-belly','belly'],['bull-shoulder','shoulder'],['bull-dewlap','dewlap'],['bull-back-light','light'],['bull-shoulder-crease','crease']])set(p,id,'d',b[k]);
 set(p,'bull-texture','transform','scale('+n(1+stretch/150)+' 1)');
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],charge?.39:run?.47:.76,charge?26:run?19:12,charge?15:run?12:5.7);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(l.id==='fore-near'){fx+=scrape.x;fy-=scrape.lift;}
 fx+=rest*(l.rear?20:37)+alert*(l.rear?-6:8);
 const v=limb({...l,x:l.x*(1+stretch/150)},fx,fy-drop,rest),id='bull-'+l.id;
 for(const k of ['skin','lower','hoof','split','light','crease'])set(p,id+'-'+k,'d',v[k]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'bull-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(moving?270:650))*(moving?5.4:2.3);
 set(p,'bull-ear-near','transform','rotate('+n(-6+ear-rest*9+alert*19-graze*9)+' -27 -22)');
 set(p,'bull-ear-far','transform','rotate('+n(-ear*.65+rest*8-alert*14)+' 23 -22)');
 const tail=tailGeometry(still?0:t/(charge?205:moving?390:650),still?0:rest?.08:charge?.95:paw?.8:moving?.55:.39,rest,stretch);
 set(p,'bull-tail','d',tail.skin);set(p,'bull-tail-light','d',tail.light);set(p,'bull-tail-tuft','transform',tail.tuft);
 set(p,'bull-brow','d','M4 '+n(-23+alert*4)+' Q20 '+n(-36+alert*7)+' 36 '+n(-28+alert*4));
 const blink=rest>.68||(!still&&(t+1490)%4800>4620);
 set(p,'bull-eye','opacity',blink?0:1);set(p,'bull-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,rum?.13+.14*Math.abs(chew):0),chew);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoBull=Object.freeze({pose,mouth,pawing,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.bull=apply;
})(globalThis);

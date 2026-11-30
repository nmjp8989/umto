// Eurasian lynx: compact feline body, tufted ears, broad paws, stalk and pounce.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-59,"y":-100,"rest":-54,"ground":-5,"walk":0.5,"run":0.52},{"id":"fore-far","rear":false,"far":true,"x":36,"y":-92,"rest":43,"ground":-5,"walk":0.25,"run":0.05},{"id":"hind-near","rear":true,"far":false,"x":-73,"y":-103,"rest":-68,"ground":0,"walk":0,"run":0.48},{"id":"fore-near","rear":false,"far":false,"x":54,"y":-94,"rest":58,"ground":0,"walk":0.75,"run":0}],spots=[{"x":-87,"y":-132,"s":0.62,"a":0},{"x":-70.4,"y":-129.19,"s":0.93,"a":17.23},{"x":-53.8,"y":-128,"s":0.64,"a":21.42},{"x":-37.2,"y":-129.13,"s":0.89,"a":9.4},{"x":-20.6,"y":-131.91,"s":0.7,"a":-9.74},{"x":-4,"y":-134.75,"s":0.82,"a":-21.51},{"x":12.6,"y":-136,"s":0.78,"a":-17},{"x":29.2,"y":-134.93,"s":0.74,"a":0.37},{"x":45.8,"y":-132.17,"s":0.86,"a":17.46},{"x":62.4,"y":-129.31,"s":0.67,"a":21.34},{"x":-80,"y":-112.87,"s":0.79,"a":18.51},{"x":-63.4,"y":-112.02,"s":0.73,"a":20.82},{"x":-46.8,"y":-113.48,"s":0.87,"a":7.37},{"x":-30.2,"y":-116.39,"s":0.66,"a":-11.66},{"x":-13.6,"y":-119.08,"s":0.92,"a":-21.86},{"x":3,"y":-119.98,"s":0.62,"a":-15.52},{"x":19.6,"y":-118.59,"s":0.94,"a":2.56},{"x":36.2,"y":-115.69,"s":0.63,"a":18.71},{"x":52.8,"y":-112.98,"s":0.92,"a":20.7},{"x":-87,"y":-96.1,"s":0.94,"a":20},{"x":-70.4,"y":-97.87,"s":0.63,"a":5.26},{"x":-53.8,"y":-100.87,"s":0.91,"a":-13.46},{"x":-37.2,"y":-103.36,"s":0.68,"a":-22},{"x":-20.6,"y":-103.91,"s":0.84,"a":-13.89},{"x":-4,"y":-102.2,"s":0.76,"a":4.73},{"x":12.6,"y":-99.22,"s":0.76,"a":19.77},{"x":29.2,"y":-96.69,"s":0.84,"a":19.85},{"x":45.8,"y":-96.07,"s":0.69,"a":4.9},{"x":62.4,"y":-97.73,"s":0.9,"a":-13.75},{"x":-80,"y":-82.29,"s":0.75,"a":3.1},{"x":-63.4,"y":-85.33,"s":0.85,"a":-15.13},{"x":-46.8,"y":-87.6,"s":0.67,"a":-21.92},{"x":-30.2,"y":-87.79,"s":0.91,"a":-12.12},{"x":-13.6,"y":-85.79,"s":0.63,"a":6.85},{"x":3,"y":-82.75,"s":0.94,"a":20.64},{"x":19.6,"y":-80.44,"s":0.62,"a":18.8},{"x":36.2,"y":-80.19,"s":0.92,"a":2.74},{"x":52.8,"y":-82.14,"s":0.66,"a":-15.4}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.14,p.y+(q.y-u.y)*.14)+' '+xy(q.x-(v.x-p.x)*.14,q.y-(v.y-p.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.rest,fy=l.ground,fold=0){
 const k=l.far?.81:1,x=l.x,y=l.y,dx=fx-l.rest;
 const j=l.rear?[
 {x,y,w:24*k},{x:x+14*k+dx*.14,y:mix(y+26*k,fy-49*k,.22),w:19*k},
 {x:x+20*k+dx*.37,y:mix(y+44*k,fy-32*k,.38),w:10.5*k},
 {x:fx-11*k,y:fy-21*k,w:7*k},{x:fx-3*k,y:fy-12*k,w:8.1*k}
 ]:[
 {x,y,w:17*k},{x:x-6*k+dx*.20,y:mix(y+25*k,fy-52*k,.22),w:13*k},
 {x:x+dx*.48,y:mix(y+46*k,fy-36*k,.53),w:8.3*k},
 {x:fx-4*k,y:fy-22*k,w:6.8*k},{x:fx-1*k,y:fy-12*k,w:8.3*k}
 ];
 j[1].x+=fold*(l.rear?12:-9)*k;j[1].y=mix(j[1].y,fy-(l.rear?38:29)*k,fold);j[2].x+=fold*(l.rear?10:-12)*k;j[2].y=mix(j[2].y,fy-21*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/h),y:q.y-s*q.w*(i===4?0:vx/h)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=15.5*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-10*k)+' '+xy(fx+w,fy-4*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-2*k,fy)+' '+xy(fx-w-1*k,fy-5*k)+' Q'+xy(fx-w,fy-10*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-13*k)+' '+P(a[0])+'Z';
 const paw='M'+xy(fx-w+2*k,fy-7*k)+' Q'+xy(fx-4*k,fy-11*k)+' '+xy(fx+4*k,fy-8*k)+' Q'+xy(fx+w-1*k,fy-8*k)+' '+xy(fx+w,fy-4*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4*k,fy)+' L'+xy(fx-w+3*k,fy)+' Q'+xy(fx-w-2*k,fy)+' '+xy(fx-w-1*k,fy-5*k)+'Z';
 const toes=[1,5.5,10].map(v=>'M'+xy(fx+v*k,fy-.4*k)+' Q'+xy(fx+(v+1)*k,fy-3.1*k)+' '+xy(fx+(v-.3)*k,fy-5.5*k)).join(' ');
 const spots=[];
 for(const [i,t,s] of [[0,.64,.24],[0,.92,-.38],[1,.5,.31],[1,.86,-.19],[2,.44,.12],[3,.35,-.1]]){
 const a=j[i],b=j[i+1],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1,w=mix(a.w,b.w,t);
 const px=mix(a.x,b.x,t)+vy/z*w*s,py=mix(a.y,b.y,t)-vx/z*w*s;
 spots.push('translate('+xy(px,py)+') rotate('+n(Math.atan2(vy,vx)*180/Math.PI-90)+') scale('+n(Math.min(1,w/10))+')');
 }
 return {skin,paw,toes,spots,light:'M'+xy(fx-8*k,fy-7*k)+' Q'+xy(fx,fy-10*k)+' '+xy(fx+10*k,fy-7*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y-.4*k)};
}
function bodyGeometry(stretch=0,arch=0){
 const p=(x,y)=>xy(x+stretch*x/100,y-arch*Math.max(0,1-(x/108)**2));
 const skin='M'+p(-99,-107)+' C'+p(-104,-129)+' '+p(-85,-144)+' '+p(-63,-143)+' C'+p(-39,-144)+' '+p(-22,-134)+' '+p(2,-134)+' Q'+p(29,-140)+' '+p(53,-131)+' Q'+p(78,-123)+' '+p(79,-99)+' C'+p(79,-76)+' '+p(59,-65)+' '+p(37,-66)+' Q'+p(15,-69)+' '+p(1,-75)+' Q'+p(-18,-79)+' '+p(-35,-72)+' C'+p(-61,-63)+' '+p(-89,-79)+' '+p(-99,-107)+'Z';
 const belly='M'+p(-82,-86)+' Q'+p(-60,-72)+' '+p(-36,-79)+' Q'+p(-16,-86)+' '+p(2,-82)+' Q'+p(31,-72)+' '+p(54,-82)+' Q'+p(67,-88)+' '+p(76,-104)+' Q'+p(80,-80)+' '+p(55,-69)+' Q'+p(35,-60)+' '+p(1,-75)+' Q'+p(-18,-79)+' '+p(-35,-72)+' Q'+p(-61,-64)+' '+p(-82,-86)+'Z';
 const back='M'+p(-98,-114)+' Q'+p(-93,-140)+' '+p(-63,-143)+' Q'+p(-42,-145)+' '+p(-20,-136)+' Q'+p(3,-131)+' '+p(28,-135)+' Q'+p(52,-137)+' '+p(69,-120)+' Q'+p(34,-126)+' '+p(9,-118)+' Q'+p(-27,-111)+' '+p(-56,-116)+' Q'+p(-80,-115)+' '+p(-98,-114)+'Z';
 return {skin,belly,back,light:'M'+p(-94,-117)+' Q'+p(-84,-138)+' '+p(-64,-138)+' Q'+p(-38,-139)+' '+p(-19,-132)+' Q'+p(6,-127)+' '+p(27,-132)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const pounceKeys=[[0,0,0,0,0,0,0],[.18,29,0,9,-12,0,0],[.32,24,0,12,-7,0,0],[.42,5,0,-16,26,0,15],[.54,-4,27,-22,38,14,8],[.66,2,16,-8,31,16,4],[.75,14,0,4,22,14,0],[.87,20,0,12,-1,0,0],[1,0,0,0,0,0,0]];
function pounceState(t){const u=((t%1)+1)%1;let i=0;while(i<pounceKeys.length-2&&u>pounceKeys[i+1][0])i++;const a=pounceKeys[i],b=pounceKeys[i+1],k=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl]=a.slice(1).map((v,j)=>mix(v,b[j+1],k));return {drop,air,hind,fore,hl,fl};}
function suspension(c){const u=((c%1)+1)%1;for(const [a,b] of [[.36,.47],[.87,.98]])if(u>a&&u<b)return 9*Math.sin(Math.PI*(u-a)/(b-a))**2;return 0;}
function mouth(p,a){a=clamp(a||0);const d=a*5.5;set(p,'lynx-mouth-cavity','d','M31 20Q43 24 52 15Q55 '+n(25+d)+' 44 '+n(31+d)+' Q34 '+n(31+d)+' 31 20Z');set(p,'lynx-mouth-cavity','opacity',Math.min(1,a*8));set(p,'lynx-jaw','transform','rotate('+n(a*11)+' 29 22)');set(p,'lynx-fang','opacity',Math.max(0,(a-.2)*1.24));}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=(mode==='walk'||mode==='stalk')&&!still,stalk=mode==='stalk',pounce=mode==='pounce'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(pounce?2100:run?565:stalk?1700:1320),phase=cycle*Math.PI*2;
 const sleep=mode==='sleep'?(still?1:ease(t/900)):0,sit=mode==='sit'?(still?1:ease(t/800)):0;
 const j=pounce?pounceState(cycle):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0};
 const stalkDrop=stalk?(still?17:17*ease(t/550)):0;
 const drop=j.drop+stalkDrop+sleep*61+sit*18+(still?0:travel?-1.6*Math.sin(phase*2)**2:.3*Math.sin(t/730));
 const stretch=run?3.5*Math.sin(phase):pounce?j.air*.2:0,arch=sleep?2:sit?5:pounce?j.drop*.2:0;
 set(p,'lynx-assembly','transform','translate(0 '+n(drop)+')');
 const b=bodyGeometry(stretch,arch);
 for(const id of ['lynx-body','lynx-body-outline','lynx-body-clip-shape'])set(p,id,'d',b.skin);
 set(p,'lynx-back-shade','d',b.back);set(p,'lynx-belly','d',b.belly);set(p,'lynx-back-light','d',b.light);
 for(let i=0;i<spots.length;i++){const q=spots[i];set(p,'lynx-body-spot-'+i,'transform','translate('+xy(q.x+stretch*q.x/100,q.y-arch*Math.max(0,1-(q.x/108)**2))+') rotate('+q.a+') scale('+q.s+')');}
 for(const l of legs){
 let fx=l.rest+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(travel){const a=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.34:stalk?.77:.7,run?22:stalk?8:10,run?15:stalk?4:5);fx+=(o.direction??1)*a.x;fy-=a.lift;}
 fx+=sleep*(l.rear?12:35)+sit*(l.rear?11:-8);
 const q=limb({...l,x:l.x+stretch*l.x/100,y:l.y-arch*.4},fx,fy-drop,Math.max(sleep,sit*.6,stalkDrop/50,j.drop/60)),id='lynx-'+l.id;
 for(const k of ['skin','paw','toes','light','crease'])set(p,id+'-'+k,'d',q[k]);
 for(let i=0;i<q.spots.length;i++)set(p,id+'-spot-'+i,'transform',q.spots[i]);
 if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:travel?Math.sin(phase)*1.7:Math.sin(t/780)*.85;
 set(p,'lynx-head','transform','translate('+xy(65+stretch*.65+sleep*9+j.air*.12,-130+sleep*12+stalkDrop*.17-sit*6)+') rotate('+n(nod+sleep*11+stalkDrop*.42-j.air*.19)+' -13 6)');
 const flick=still?0:Math.sin(t/470)*(travel?3.5:1.7);
 set(p,'lynx-ear-near','transform','rotate('+n(-10+flick-sleep*30-j.air*.65)+' -18 -26)');
 set(p,'lynx-ear-far','transform','rotate('+n(9-flick*.75-sleep*25-j.air*.48)+' 18 -27)');
 set(p,'lynx-tail','transform','translate('+xy(-stretch*.92,0)+') rotate('+n(sleep*-29+(still?0:Math.sin(t/(travel?245:650))*(travel?5:2)))+' -96 -119)');
 const blink=sleep>.7||(!still&&(t+1210)%4080>3910);
 set(p,'lynx-eye','opacity',blink?0:1);set(p,'lynx-lid','opacity',blink?1:0);
 set(p,'lynx-whiskers','transform','rotate('+n(still?0:Math.sin(t/230)*.7)+' 40 11)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.1):mode==='call'?Math.max(0,Math.sin(t/160))**2*.85:0;
 mouth(p,o.opening??voice);
 return pounce?j.air:run?suspension(cycle):0;
}
function apply(p,r,m,t){const lift=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-lift)+')');}
g.UmtoLynx=Object.freeze({pose,mouth,pounceState,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lynx=apply;
})(globalThis);

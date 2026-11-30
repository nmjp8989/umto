// Wild boar: continuous shoulders, short cloven-hoof legs, bristled crest and ground-rooting pose.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","far":true,"rear":true,"x":-67,"y":-77,"foot":-68,"ground":-5,"walk":0.5,"run":0.52},{"id":"fore-far","far":true,"rear":false,"x":34,"y":-87,"foot":38,"ground":-5,"walk":0.25,"run":0.06},{"id":"hind-near","far":false,"rear":true,"x":-80,"y":-80,"foot":-81,"ground":0,"walk":0,"run":0.48},{"id":"fore-near","far":false,"rear":false,"x":53,"y":-88,"foot":56,"ground":0,"walk":0.75,"run":0}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.13,p.y+(q.y-u.y)*.13)+' '+xy(q.x-(v.x-p.x)*.13,q.y-(v.y-p.y)*.13)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,rest=0){
 const k=l.far?.81:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:23*k},{x:x+11*k+dx*.18,y:mix(y+22*k,fy-31*k,.22),w:17*k},{x:x-6*k+dx*.48,y:fy-28*k,w:7.5*k},{x:fx,y:fy-9*k,w:6.5*k}]:
 [{x,y,w:18*k},{x:x-5*k+dx*.22,y:mix(y+22*k,fy-40*k,.26),w:12*k},{x:x+dx*.55,y:fy-29*k,w:6.8*k},{x:fx,y:fy-9*k,w:6.4*k}];
 j[1].x+=rest*(l.rear?11:-7)*k;j[1].y+=rest*5*k;j[2].x-=rest*9*k;
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===3?1:vy/h),y:q.y-s*q.w*(i===3?0:vx/h)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y);
 const hoof='M'+xy(fx-6.5*k,fy-10*k)+' Q'+xy(fx,fy-12*k)+' '+xy(fx+6.4*k,fy-9*k)+' Q'+xy(fx+10*k,fy-7*k)+' '+xy(fx+9*k,fy-2*k)+' Q'+xy(fx+9*k,fy)+' '+xy(fx+5*k,fy)+' L'+xy(fx-8*k,fy)+' Q'+xy(fx-11*k,fy)+' '+xy(fx-10*k,fy-4*k)+' Q'+xy(fx-9*k,fy-8*k)+' '+xy(fx-6.5*k,fy-10*k)+'Z';
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+10*k,fy-7*k)+' '+xy(fx+9*k,fy-2*k)+' Q'+xy(fx+9*k,fy)+' '+xy(fx+5*k,fy)+' L'+xy(fx-8*k,fy)+' Q'+xy(fx-11*k,fy)+' '+xy(fx-10*k,fy-4*k)+' Q'+xy(fx-9*k,fy-8*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-14*k)+' '+P(a[0])+'Z';
 return {skin,hoof,split:'M'+xy(fx+3*k,fy-.3*k)+' Q'+xy(fx+4*k,fy-3.5*k)+' '+xy(fx+2*k,fy-7*k),light:'M'+xy(j[1].x-5*k,j[1].y-3*k)+' Q'+xy(j[2].x-3*k,j[2].y-6*k)+' '+xy(j[2].x-3*k,j[2].y+1*k)+' L'+xy(fx-2*k,fy-13*k),crease:'M'+xy(j[2].x-5*k,j[2].y-2*k)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+5*k,j[2].y-1*k)};
}
function neckGeometry(rooting=0,charge=0){
 const hx=65+rooting*11+charge*9,hy=-109+rooting*9+charge*8;
 const skin='M22-136 Q46-151 '+xy(hx-9,hy-24)+' Q'+xy(hx+19,hy-21)+' '+xy(hx+23,hy-7)+' Q'+xy(hx+28,hy+12)+' '+xy(hx+10,hy+31)+' Q'+xy(hx-12,hy+41)+' 45-56 Q24-51 14-73 Q8-104 22-136Z';
 return {skin,hx,hy};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);const d=5*a;
 set(p,'boar-mouth-cavity','d','M34 22Q56 29 78 22Q79 '+n(34+d)+' 62 '+n(37+d)+' Q45 '+n(37+d)+' 34 22Z');
 set(p,'boar-mouth-cavity','opacity',Math.min(1,a*8));set(p,'boar-jaw','transform','rotate('+n(10*a)+' 34 23)');
}
function suspension(cycle){const u=((cycle%1)+1)%1;for(const [a,b] of [[.39,.48],[.91,1]])if(u>a&&u<b)return 7*Math.sin(Math.PI*(u-a)/(b-a))**2;return 0;}
function pose(p,mode,t,o={}){
 const still=!!o.still,charge=mode==='charge',run=(mode==='run'||charge)&&!still,walk=mode==='walk'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(charge?470:run?610:1370),phase=cycle*Math.PI*2;
 const rooting=clamp(o.rooting??(mode==='root'?(still?1:ease(t/800)*(.91+.09*Math.sin(t/240))):0));
 const rest=mode==='sleep'?(still?1:ease(t/900)):0,chargePose=charge?(still?1:ease(t/320)):0;
 const bob=rest*25+(still?0:travel?-(run?2.3:.85)*Math.sin(phase*2)**2:.28*Math.sin(t/790));
 set(p,'boar-assembly','transform','translate(0 '+n(bob)+')');
 const ng=neckGeometry(rooting,chargePose);
 for(const id of ['boar-neck','boar-neck-outline'])set(p,id,'d',ng.skin);
 for(const l of legs){
 let fx=l.foot+rest*(l.rear?7:17),fy=l.ground;
 if(travel){const s=g.UmtoMotion.stride(cycle+l[run?'run':'walk'],run?.35:.70,charge?23:run?18:8.5,charge?15:run?12:4.4);fx+=(o.direction??1)*s.x;fy-=s.lift;}
 const q=limb(l,fx,fy-bob,rest),id='boar-'+l.id;
 for(const k of ['skin','hoof','split','crease','light'])set(p,id+'-'+k,'d',q[k]);
 if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:travel?Math.sin(phase)*1.8:Math.sin(t/750)*.7;
 set(p,'boar-head','transform','translate('+xy(ng.hx+rest*2,ng.hy+rest*9)+') rotate('+n(rooting*40+chargePose*11+rest*8+nod)+' -10 0)');
 const flick=still?0:Math.sin(t/410)*(run?4:1.7);
 set(p,'boar-ear-near','transform','rotate('+n(-9+flick-15*chargePose-22*rest)+' -12 -17)');
 set(p,'boar-ear-far','transform','rotate('+n(8-flick*.7-9*chargePose-16*rest)+' 5 -19)');
 set(p,'boar-tail','transform','rotate('+n(still?0:Math.sin(t/(travel?230:660))*(run?7:2))+' -109 -100)');
 set(p,'boar-bristles','transform','translate(0 '+n(-.6*chargePose)+')');
 const blink=rest>.65||(!still&&(t+1300)%3970>3810);
 set(p,'boar-eye','opacity',blink?0:1);set(p,'boar-lid','opacity',blink?1:0);
 const sniff=still?0:Math.sin(t/94)*.4*(.25+.75*rooting);
 set(p,'boar-snout','transform','translate(85 15) scale('+n(1+sniff*.018)+' '+n(1+sniff*.025)+') translate(-85 -15)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/46)),1.1):mode==='grunt'?Math.max(0,Math.sin(t/170))**2*.75:rooting*.24*Math.sin(t/107)**2;
 mouth(p,o.opening??voice);return run?suspension(cycle):0;
}
function apply(p,r,m,t){const lift=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-lift)+')');}
g.UmtoBoar=Object.freeze({pose,mouth,suspension,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.boar=apply;
})(globalThis);

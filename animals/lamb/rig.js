// Juvenile sheep: layered scalloped fleece, deforming limbs and neck, playful bound and grounded rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-43,"y":-57,"foot":-41,"ground":-4,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":26,"y":-59,"foot":30,"ground":-4,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-53,"y":-57,"foot":-49,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":39,"y":-59,"foot":43,"ground":0,"walk":0.75,"trot":0.5}],outline=[[-82,-64],[-77,-79],[-65,-90],[-48,-98],[-28,-100],[-9,-96],[8,-96],[25,-101],[42,-96],[53,-85],[59,-70],[56,-53],[46,-41],[30,-35],[13,-34],[-5,-32],[-23,-35],[-42,-34],[-59,-39],[-74,-49]];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.14,p.y+(q.y-u.y)*.14)+' '+xy(q.x-(v.x-p.x)*.14,q.y-(v.y-p.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:17*k},{x:x+8*k+dx*.2,y:mix(y+17*k,fy-29*k,.3),w:11.5*k},{x:x+10*k+dx*.46,y:mix(y+29*k,fy-25*k,.46),w:6.5*k},{x:fx-6*k,y:fy-16*k,w:4.6*k},{x:fx-1*k,y:fy-7*k,w:5*k}]:[{x,y,w:14*k},{x:x-4*k+dx*.22,y:mix(y+16*k,fy-31*k,.33),w:9.4*k},{x:x+dx*.48,y:mix(y+27*k,fy-22*k,.46),w:5.6*k},{x:fx-2*k,y:fy-14*k,w:4.5*k},{x:fx-1*k,y:fy-7*k,w:5*k}];
 j[1].x+=fold*(l.rear?10:-7)*k;j[1].y=mix(j[1].y,fy-19*k,fold);j[2].x+=fold*(l.rear?5:-10)*k;j[2].y=mix(j[2].y,fy-13*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=8.3*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-2*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2*k)+' Q'+xy(fx-w,fy-6*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-10*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-6.7*k)+' Q'+xy(fx,fy-9.2*k)+' '+xy(fx+w-1*k,fy-6.7*k)+' Q'+xy(fx+w,fy-4*k)+' '+xy(fx+w,fy-2*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2*k,fy)+' L'+xy(fx-w+2*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2*k)+' Q'+xy(fx-w,fy-4*k)+' '+xy(fx-w+1*k,fy-6.7*k)+'Z';
 const wool='M'+P(a[0])+curve(a.slice(0,2))+' Q'+xy(j[1].x+9*k,j[1].y+7*k)+' '+xy(j[1].x+3*k,j[1].y+8*k)+' Q'+xy(j[1].x-1*k,j[1].y+13*k)+' '+xy(j[1].x-7*k,j[1].y+6*k)+' Q'+xy(j[1].x-13*k,j[1].y+5*k)+' '+P(b[3])+curve(b.slice(3))+' Q'+xy(x,y-10*k)+' '+P(a[0])+'Z';
 return {skin,hoof,wool,split:'M'+xy(fx+.9*k,fy-6*k)+' Q'+xy(fx-.3*k,fy-3*k)+' '+xy(fx+.7*k,fy),light:'M'+xy(fx-4.5*k,fy-6*k)+' Q'+xy(fx,fy-7.5*k)+' '+xy(fx+4.5*k,fy-6*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+2.4*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y)};
}
function fleece(stretch=0){
 const pts=outline.map(([x,y])=>({x:x*(1+stretch/82),y}));
 let d='M'+xy((pts[pts.length-1].x+pts[0].x)/2,(pts[pts.length-1].y+pts[0].y)/2);
 for(let i=0;i<pts.length;i++){
 const p=pts[i],q=pts[(i+1)%pts.length],r=pts[(i+pts.length-1)%pts.length],a={x:(r.x+p.x)/2,y:(r.y+p.y)/2},b={x:(p.x+q.x)/2,y:(p.y+q.y)/2},vx=b.x-a.x,vy=b.y-a.y,m=Math.hypot(vx,vy)||1,w=3.8+(i%3)*1.1;
 d+=' Q'+xy(p.x+vy/m*w,p.y-vx/m*w)+' '+xy(b.x,b.y);
 }
 return d+'Z';
}
function neck(hx=41,hy=-91,angle=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a));
 return 'M22 -88 C'+P(-25,2)+' '+P(-23,-12)+' '+P(-12,-14)+' Q'+P(12,-14)+' '+P(19,8)+' Q'+P(17,23)+' '+P(9,27)+' C'+P(4,35)+' 59 -52 47 -42 Q25 -37 16 -55 Q10 -73 22 -88Z';
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'lamb-mouth-cavity','d','M19 19Q33 25 48 17Q49 '+n(31+7*a)+' 34 '+n(34+7*a)+' Q22 '+n(32+4*a)+' 19 19Z');
 set(p,'lamb-mouth-cavity','opacity',Math.min(1,a*8));set(p,'lamb-jaw','transform','rotate('+n(12*a)+' 17 19)');set(p,'lamb-tongue','transform','translate(0 '+n(4*a)+')');set(p,'lamb-tongue','opacity',Math.max(0,(a-.45)*.9));
}
const keys=[[0,0,0,0,0,0,0,0],[.2,8,0,4,-4,0,0,0],[.3,-4,0,-6,7,0,0,-5],[.43,-2,18,-9,12,5,8,-7],[.55,0,24,-6,7,10,12,0],[.72,2,8,8,12,7,2,6],[.79,7,0,5,8,2,0,3],[.91,3,0,3,2,0,0,0],[1,0,0,0,0,0,0,0]];
function jump(c){const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl,pitch]=a.slice(1).map((v,k)=>mix(v,b[k+1],t));return {drop,air,hind,fore,hl,fl,pitch};}
function pose(p,mode,t,o={}){
 const still=!!o.still,bound=mode==='jump'||mode==='hop',run=(mode==='run'||mode==='trot')&&!still,walk=mode==='walk'&&!still,travel=run||walk;
 const cycle=o.cycle??t/(bound?1380:run?530:1240),phase=cycle*Math.PI*2;
 const j=bound?(still?{drop:0,air:17,hind:-6,fore:8,hl:9,fl:9,pitch:-3}:jump(cycle)):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0,pitch:0};
 const rest=mode==='sleep'?(still?1:ease(t/950)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/990))*.5)):0;
 const drop=j.drop+rest*30+(still?0:travel?-(run?1.6:.8)*Math.sin(phase*2)**2:.22*Math.sin(t/780));
 const stretch=run?2.1*Math.sin(phase):bound?j.air*.07:0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/47)),1.1):mode==='bleat'?Math.max(0,Math.sin(t/208))**1.15:0;
 const hx=41+graze*16+rest*13+stretch*.5,hy=-91+graze*36+rest*24;
 const angle=graze*67+rest*7-j.air*.2-voice*3.8+(still?0:travel?Math.sin(phase)*2:Math.sin(t/750)*.85);
 set(p,'lamb-assembly','transform','translate(0 '+n(drop)+')');
 const skin=fleece(stretch);
 set(p,'lamb-body','d',skin);set(p,'lamb-fleece-clip-shape','d',skin);set(p,'lamb-curls','transform','scale('+n(1+stretch/82)+' 1)');
 set(p,'lamb-neck','d',neck(hx,hy,angle));
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(travel){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.44:.72,run?15:8,run?10:4.5);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?11:17);
 const v=limb({...l,x:l.x*(1+stretch/82)},fx,fy-drop,clamp(rest+j.drop/29)),id='lamb-'+l.id;
 for(const k of ['skin','wool','hoof','split','light','crease'])set(p,id+'-'+k,'d',v[k]);
 }
 set(p,'lamb-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(travel?165:bound?128:610))*(run?11:walk?5.7:bound?13:2.2);
 set(p,'lamb-ear-near','transform','rotate('+n(-5+ear-graze*15+rest*10)+' -19 -17)');
 set(p,'lamb-ear-far','transform','rotate('+n(-ear*.68-graze*12-rest*6)+' 15 -20)');
 set(p,'lamb-chest-wool','transform','translate(-10 10) rotate('+n(-graze*31-rest*5+(still?0:Math.sin(t/490)*1.5))+' 0 0)');
 const wag=still?0:Math.sin(t/(travel||bound?105:340))*(travel||bound?10:3.3);
 set(p,'lamb-tail','transform','translate('+n(-stretch*.9)+' 0) rotate('+n(wag-rest*23)+' -75 -75)');
 const blink=rest>.6||(!still&&(t+1220)%3890>3730);set(p,'lamb-eye','opacity',blink?0:1);set(p,'lamb-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.25*Math.sin(t/129)**2));return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.air)+') rotate('+n(j.pitch)+' 0 -46)');}
g.UmtoLamb=Object.freeze({pose,mouth,jump,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.lamb=apply;
})(globalThis);

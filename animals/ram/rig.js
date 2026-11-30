// Ram: adult sheep silhouette, dense fleece, fixed curled horns, hoof gait and braced headbutt.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-72,"y":-88,"foot":-71,"ground":-5,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":45,"y":-88,"foot":49,"ground":-5,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-86,"y":-88,"foot":-82,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":65,"y":-88,"foot":69,"ground":0,"walk":0.75,"trot":0.5}],outline=[[-117,-95],[-112,-114],[-96,-132],[-75,-142],[-51,-145],[-28,-142],[-7,-138],[14,-139],[35,-147],[55,-146],[76,-137],[86,-121],[91,-103],[90,-83],[79,-66],[59,-57],[39,-54],[17,-54],[-5,-52],[-28,-54],[-51,-55],[-75,-60],[-94,-65],[-110,-78]];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.15,p.y+(q.y-u.y)*.15)+' '+xy(q.x-(v.x-p.x)*.15,q.y-(v.y-p.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:25*k},{x:x+12*k+dx*.2,y:mix(y+23*k,fy-44*k,.27),w:18*k},{x:x+15*k+dx*.43,y:mix(y+39*k,fy-31*k,.44),w:9.5*k},{x:fx-8*k,y:fy-21*k,w:6.5*k},{x:fx-1.3*k,y:fy-10*k,w:7*k}]:[{x,y,w:20*k},{x:x-5*k+dx*.22,y:mix(y+22*k,fy-44*k,.28),w:14*k},{x:x+dx*.47,y:mix(y+38*k,fy-32*k,.47),w:8.1*k},{x:fx-2*k,y:fy-20*k,w:6*k},{x:fx-1.1*k,y:fy-10*k,w:7*k}];
 j[1].x+=fold*(l.rear?12:-8)*k;j[1].y=mix(j[1].y,fy-29*k,fold);j[2].x+=fold*(l.rear?6:-12)*k;j[2].y=mix(j[2].y,fy-17*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=11.2*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-8*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.4*k,fy)+' L'+xy(fx-w+2.4*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-8*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-15*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-8.8*k)+' Q'+xy(fx,fy-12*k)+' '+xy(fx+w-1*k,fy-8.8*k)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-3*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-2.4*k,fy)+' L'+xy(fx-w+2.4*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-3*k)+' Q'+xy(fx-w,fy-6*k)+' '+xy(fx-w+1*k,fy-8.8*k)+'Z';
 const wool='M'+P(a[0])+curve(a.slice(0,2))+' Q'+xy(j[1].x+13*k,j[1].y+9*k)+' '+xy(j[1].x+5*k,j[1].y+10*k)+' Q'+xy(j[1].x, j[1].y+16*k)+' '+xy(j[1].x-8*k,j[1].y+8*k)+' Q'+xy(j[1].x-15*k,j[1].y+7*k)+' '+P(b[3])+curve(b.slice(3))+' Q'+xy(x,y-15*k)+' '+P(a[0])+'Z';
 return {skin,hoof,wool,split:'M'+xy(fx+1.2*k,fy-8*k)+' Q'+xy(fx-.2*k,fy-4*k)+' '+xy(fx+.9*k,fy),light:'M'+xy(fx-5.5*k,fy-7.6*k)+' Q'+xy(fx,fy-9.5*k)+' '+xy(fx+5.5*k,fy-7.6*k),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+3*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y)};
}
function fleece(stretch=0,arch=0){
 const pts=outline.map(([x,y])=>({x:x*(1+stretch/117),y:y-arch*Math.max(0,1-(x/120)**2)}));
 let d='M'+xy((pts[pts.length-1].x+pts[0].x)/2,(pts[pts.length-1].y+pts[0].y)/2);
 for(let i=0;i<pts.length;i++){
 const p=pts[i],q=pts[(i+1)%pts.length],r=pts[(i+pts.length-1)%pts.length],a={x:(r.x+p.x)/2,y:(r.y+p.y)/2},b={x:(p.x+q.x)/2,y:(p.y+q.y)/2},vx=b.x-a.x,vy=b.y-a.y,m=Math.hypot(vx,vy)||1,w=5+(i%3)*1.3;
 d+=' Q'+xy(p.x+vy/m*w,p.y-vx/m*w)+' '+xy(b.x,b.y);
 }
 return d+'Z';
}
function neck(hx=76,hy=-127,angle=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a));
 return 'M43 -136 C'+P(-39,-1)+' '+P(-27,-24)+' '+P(-19,-18)+' Q'+P(11,-21)+' '+P(28,11)+' Q'+P(26,27)+' '+P(15,31)+' C'+P(8,41)+' 98 -79 77 -62 Q55 -51 38 -78 Q28 -102 43 -136Z';
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'ram-mouth-cavity','d','M27 24Q43 30 61 21Q61 '+n(36+8*a)+' 45 '+n(39+7*a)+' Q30 '+n(36+4*a)+' 27 24Z');
 set(p,'ram-mouth-cavity','opacity',Math.min(1,a*8));set(p,'ram-jaw','transform','rotate('+n(12*a)+' 24 24)');set(p,'ram-tongue','transform','translate(0 '+n(5*a)+')');set(p,'ram-tongue','opacity',Math.max(0,(a-.4)*.9));
}
const strikeKeys=[[0,0,0,0,0,0],[.18,-9,8,32,-6,-8],[.34,-12,11,56,-12,-16],[.47,13,9,65,14,25],[.55,20,6,60,17,30],[.7,10,3,38,12,16],[.87,2,0,9,2,5],[1,0,0,0,0,0]];
function headbutt(c){
 const u=((c%1)+1)%1;let i=0;while(i<strikeKeys.length-2&&u>strikeKeys[i+1][0])i++;const a=strikeKeys[i],b=strikeKeys[i+1],q=ease((u-a[0])/(b[0]-a[0]));const [x,drop,angle,hind,fore]=a.slice(1).map((v,k)=>mix(v,b[k+1],q));return {x,drop,angle,hind,fore};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=(mode==='run'||mode==='trot'||mode==='charge')&&!still,walk=mode==='walk'&&!still,moving=run||walk,strike=mode==='headbutt';
 const cycle=o.cycle??t/(strike?2350:run?635:1500),phase=cycle*Math.PI*2;
 const j=strike?(still?{x:14,drop:8,angle:60,hind:13,fore:24}:headbutt(cycle)):{x:0,drop:0,angle:0,hind:0,fore:0};
 const rest=mode==='sleep'?(still?1:ease(t/1150)):0,graze=mode==='graze'?(still?1:ease((1-Math.cos(t/1190))*.5)):0,charge=mode==='charge'?1:0;
 const drop=j.drop+rest*49+(still?0:moving?-(run?2:.85)*Math.sin(phase*2)**2:.22*Math.sin(t/850));
 const stretch=run?3*Math.sin(phase):strike?j.x*.085:0,arch=strike?j.angle*.055:0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='bleat'?Math.max(0,Math.sin(t/228))**1.1:0;
 const hx=76+graze*21+rest*18+stretch*.6+j.angle*.25,hy=-127+graze*52+rest*21+j.angle*.41+charge*15;
 const angle=graze*64+rest*8+j.angle+charge*29-voice*4+(still?0:moving?Math.sin(phase)*2:Math.sin(t/830)*.75);
 set(p,'ram-assembly','transform','translate(0 '+n(drop)+')');
 const skin=fleece(stretch,arch);
 set(p,'ram-body','d',skin);set(p,'ram-fleece-clip-shape','d',skin);
 set(p,'ram-curls','transform','translate(0 '+n(-arch*.47)+') scale('+n(1+stretch/117)+' 1)');
 set(p,'ram-neck','d',neck(hx,hy,angle));
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore)-j.x,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.47:.74,run?18.5:10.3,run?10.5:5.4);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?15:23);
 const v=limb({...l,x:l.x*(1+stretch/117),y:l.y-arch*.42},fx,fy-drop,clamp(rest+j.drop/36)),id='ram-'+l.id;
 for(const k of ['skin','wool','hoof','split','light','crease'])set(p,id+'-'+k,'d',v[k]);
 }
 set(p,'ram-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(moving?270:610))*(moving?4.2:2.0);
 set(p,'ram-ear-near','transform','rotate('+n(-6+ear-rest*10+j.angle*.1)+' -28 -18)');
 set(p,'ram-ear-far','transform','rotate('+n(-ear*.68+rest*7)+' 18 -19)');
 set(p,'ram-chest-wool','transform','translate(-12 12) rotate('+n(-graze*27-j.angle*.42-rest*6)+' 0 0)');
 const wag=still?0:Math.sin(t/(moving?240:540))*(moving?5.4:2.7);
 set(p,'ram-tail','transform','translate('+n(-stretch*.92)+' 0) rotate('+n(wag-rest*25)+' -108 -111)');
 const blink=rest>.62||(strike&&j.angle>57)||(!still&&(t+1340)%4430>4250);
 set(p,'ram-eye','opacity',blink?0:1);set(p,'ram-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.24*Math.sin(t/125)**2));return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate('+xy(j.x,0)+')');}
g.UmtoRam=Object.freeze({pose,mouth,headbutt,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.ram=apply;
})(globalThis);

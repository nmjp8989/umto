// Baby goat: juvenile caprine proportions, deforming neck and legs, playful bounds and ground rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-42,"y":-63,"foot":-39,"ground":-4,"walk":0.5,"trot":0.5},{"id":"fore-far","rear":false,"far":true,"x":22,"y":-65,"foot":29,"ground":-4,"walk":0.25,"trot":0},{"id":"hind-near","rear":true,"far":false,"x":-52,"y":-63,"foot":-49,"ground":0,"walk":0,"trot":0},{"id":"fore-near","rear":false,"far":false,"x":37,"y":-65,"foot":41,"ground":0,"walk":0.75,"trot":0.5}];
function curve(a){return a.slice(1).map((q,i)=>{const p=a[i],u=a[i-1]||p,v=a[i+2]||q;return ' C'+xy(p.x+(q.x-u.x)*.14,p.y+(q.y-u.y)*.14)+' '+xy(q.x-(v.x-p.x)*.14,q.y-(v.y-p.y)*.14)+' '+xy(q.x,q.y);}).join('');}
function limb(l,fx=l.foot,fy=l.ground,fold=0){
 const k=l.far?.82:1,x=l.x,y=l.y,dx=fx-l.foot;
 const j=l.rear?[{x,y,w:16*k},{x:x+9*k+dx*.2,y:mix(y+19*k,fy-30*k,.3),w:11*k},{x:x+11*k+dx*.46,y:mix(y+33*k,fy-27*k,.46),w:5.8*k},{x:fx-6*k,y:fy-17*k,w:4.1*k},{x:fx-1*k,y:fy-7*k,w:4.5*k}]:[{x,y,w:12.4*k},{x:x-4*k+dx*.22,y:mix(y+18*k,fy-34*k,.33),w:8.9*k},{x:x+dx*.48,y:mix(y+30*k,fy-24*k,.46),w:4.9*k},{x:fx-2*k,y:fy-14*k,w:3.8*k},{x:fx-1*k,y:fy-7*k,w:4.5*k}];
 j[1].x+=fold*(l.rear?10:-6)*k;j[1].y=mix(j[1].y,fy-18*k,fold);j[2].x+=fold*(l.rear?3:-9)*k;j[2].y=mix(j[2].y,fy-12*k,fold);
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===4?1:vy/z),y:q.y-s*q.w*(i===4?0:vx/z)};});
 const a=side(1),b=side(-1).reverse(),P=q=>xy(q.x,q.y),w=7.7*k;
 const skin='M'+P(a[0])+curve(a)+' Q'+xy(fx+w,fy-6*k)+' '+xy(fx+w,fy-2*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-1.7*k,fy)+' L'+xy(fx-w+1.7*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2*k)+' Q'+xy(fx-w,fy-6*k)+' '+P(b[0])+curve(b)+' Q'+xy(x,y-10*k)+' '+P(a[0])+'Z';
 const hoof='M'+xy(fx-w+1*k,fy-6.5*k)+' Q'+xy(fx,fy-8.8*k)+' '+xy(fx+w-1*k,fy-6.5*k)+' Q'+xy(fx+w,fy-4*k)+' '+xy(fx+w,fy-2*k)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-1.7*k,fy)+' L'+xy(fx-w+1.7*k,fy)+' Q'+xy(fx-w,fy)+' '+xy(fx-w,fy-2*k)+' Q'+xy(fx-w,fy-4*k)+' '+xy(fx-w+1*k,fy-6.5*k)+'Z';
 return {skin,hoof,split:'M'+xy(fx+1*k,fy-6*k)+' Q'+xy(fx-.1*k,fy-3*k)+' '+xy(fx+.8*k,fy),crease:'M'+xy(j[2].x-j[2].w*.65,j[2].y)+' Q'+xy(j[2].x,j[2].y+2.3*k)+' '+xy(j[2].x+j[2].w*.65,j[2].y),light:'M'+xy(fx-4*k,fy-5.8*k)+' Q'+xy(fx,fy-7.2*k)+' '+xy(fx+4*k,fy-5.8*k)};
}
function trunk(hx=37,hy=-92,angle=0,stretch=0){
 const a=angle*Math.PI/180,P=(x,y)=>xy(hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a));
 const q=(x,y)=>xy(x+stretch*x/75,y);
 const skin='M'+q(-73,-65)+' C'+q(-77,-84)+' '+q(-60,-96)+' '+q(-38,-95)+' Q'+q(-17,-98)+' '+q(3,-89)+' Q'+q(14,-87)+' '+q(22,-93)+' C'+P(-22,-10)+' '+P(-19,-13)+' '+P(-11,-12)+' Q'+P(5,-7)+' '+P(14,9)+' Q'+P(22,21)+' '+P(14,28)+' C'+P(7,33)+' '+q(49,-55)+' '+q(47,-42)+' Q'+q(35,-33)+' '+q(18,-40)+' Q'+q(-5,-34)+' '+q(-24,-41)+' Q'+q(-43,-37)+' '+q(-57,-42)+' Q'+q(-73,-48)+' '+q(-73,-65)+'Z';
 const cream='M'+q(-63,-54)+' Q'+q(-47,-41)+' '+q(-26,-48)+' Q'+q(-5,-45)+' '+q(17,-48)+' Q'+q(32,-47)+' '+q(43,-55)+' Q'+q(47,-42)+' '+q(39,-39)+' Q'+q(27,-34)+' '+q(18,-40)+' Q'+q(-5,-34)+' '+q(-24,-41)+' Q'+q(-43,-37)+' '+q(-57,-42)+' Q'+q(-63,-47)+' '+q(-63,-54)+'Z';
 const light='M'+q(-69,-70)+' Q'+q(-60,-90)+' '+q(-38,-91)+' Q'+q(-20,-94)+' '+q(3,-85)+' Q'+q(15,-83)+' '+q(22,-89);
 return {skin,cream,light};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'goatkid-mouth-cavity','d','M20 20Q35 25 49 17Q49 '+n(31+7*a)+' 35 '+n(34+7*a)+' Q23 '+n(32+4*a)+' 20 20Z');set(p,'goatkid-mouth-cavity','opacity',Math.min(1,a*8));set(p,'goatkid-jaw','transform','rotate('+n(12*a)+' 18 20)');set(p,'goatkid-tongue-tip','transform','translate(0 '+n(4*a)+')');set(p,'goatkid-tongue-tip','opacity',Math.max(0,(a-.45)*.9));}
const keys=[[0,0,0,0,0,0,0,0],[.2,8,0,4,-4,0,0,0],[.29,-4,0,-5,7,0,0,-5],[.42,-2,20,-10,13,4,8,-8],[.55,1,26,-7,7,11,13,0],[.71,0,8,8,13,7,2,7],[.79,7,0,5,8,2,0,3],[.91,3,0,3,2,0,0,0],[1,0,0,0,0,0,0,0]];
function jump(c){const u=((c%1)+1)%1;let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=ease((u-a[0])/(b[0]-a[0]));const [drop,air,hind,fore,hl,fl,pitch]=a.slice(1).map((v,k)=>mix(v,b[k+1],t));return {drop,air,hind,fore,hl,fl,pitch};}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=(mode==='run'||mode==='trot')&&!still,walk=mode==='walk'&&!still,travel=run||walk,bound=mode==='jump'||mode==='hop',grazing=mode==='graze';
 const cycle=o.cycle??t/(bound?1450:run?510:1200),phase=cycle*Math.PI*2;
 const j=bound?(still?{drop:0,air:16,hind:-7,fore:8,hl:9,fl:9,pitch:-3}:jump(cycle)):{drop:0,air:0,hind:0,fore:0,hl:0,fl:0,pitch:0};
 const rest=mode==='sleep'?(still?1:ease(t/1050)):0,graze=grazing?(still?1:ease((1-Math.cos(t/920))*.5)):0;
 const drop=j.drop+rest*34+(still?0:travel?-(run?1.8:.8)*Math.sin(phase*2)**2:.26*Math.sin(t/740));
 const stretch=run?2*Math.sin(phase):bound?j.air*.075:0;
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/47)),1.1):mode==='bleat'?Math.max(0,Math.sin(t/205))**1.1:0;
 const hx=37+graze*14+rest*15+stretch*.5,hy=-92+graze*38+rest*25;
 const angle=graze*68+rest*11-j.air*.22-voice*4+(still?0:travel?Math.sin(phase)*2.1:Math.sin(t/720)*.9);
 set(p,'goatkid-assembly','transform','translate(0 '+n(drop)+')');
 const b=trunk(hx,hy,angle,stretch);
 for(const id of ['goatkid-body','goatkid-outline','goatkid-clip-shape'])set(p,id,'d',b.skin);
 set(p,'goatkid-belly','d',b.cream);set(p,'goatkid-body-light','d',b.light);set(p,'goatkid-flank-patch','transform','translate('+n(-stretch*.7)+' 0)');
 for(const l of legs){
 let fx=l.foot+(l.rear?j.hind:j.fore),fy=l.ground-(l.rear?j.hl:j.fl);
 if(travel){const q=g.UmtoMotion.stride(cycle+l[run?'trot':'walk'],run?.43:.71,run?16:8.5,run?10:4.7);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 fx+=rest*(l.rear?11:13);
 const v=limb({...l,x:l.x+stretch*l.x/75},fx,fy-drop,clamp(rest+j.drop/30)),id='goatkid-'+l.id;
 for(const k of ['skin','hoof','split','crease','light'])set(p,id+'-'+k,'d',v[k]);
 if(!l.far)set(p,id+'-outline','d',v.skin);
 }
 set(p,'goatkid-head','transform','translate('+xy(hx,hy)+') rotate('+n(angle)+')');
 const ear=still?0:Math.sin(t/(travel?160:bound?125:580))*(run?10:walk?5.5:bound?12:2.3);
 set(p,'goatkid-ear-near','transform','rotate('+n(-3+ear-graze*17+rest*12)+' -16 -16)');
 set(p,'goatkid-ear-far','transform','rotate('+n(-ear*.66-graze*13-rest*8)+' 13 -22)');
 const tail=still?0:Math.sin(t/(travel||bound?115:380))*(travel||bound?11:4);
 set(p,'goatkid-tail','transform','translate('+n(-stretch*.87)+' 0) rotate('+n(tail-rest*28)+' -66 -76)');
 const blink=rest>.6||(!still&&(t+1270)%3910>3750);
 set(p,'goatkid-eye','opacity',blink?0:1);set(p,'goatkid-lid','opacity',blink?1:0);
 mouth(p,o.opening??Math.max(voice,graze*.26*Math.sin(t/125)**2));
 return j;
}
function apply(p,r,m,t){const j=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-j.air)+') rotate('+n(j.pitch)+' 0 -47)');}
g.UmtoBabyGoat=Object.freeze({pose,mouth,jump,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.goatkid=apply;
})(globalThis);

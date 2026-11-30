// Shared golden jackal rig, including the story's exact near-paw drum contact.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-56,"y":-88,"rest":-67,"ground":-5,"rear":true,"far":true,"walk":0.5,"run":0.5},{"id":"front-far","x":36,"y":-96,"rest":43,"ground":-5,"rear":false,"far":true,"walk":0.25,"run":0},{"id":"hind-near","x":-48,"y":-88,"rest":-49,"ground":-5,"rear":true,"far":false,"walk":0,"run":0},{"id":"front-near","x":55,"y":-96,"rest":65,"ground":-5,"rear":false,"far":false,"walk":0.75,"run":0.5}];
function geometry(l,fx=l.rest,fy=l.ground,bob=0){
 const k=l.far?.79:1,x=l.x,y=l.y+bob,dx=fx-l.rest,lift=l.ground-fy,reach=Math.max(0,lift-18)/60;
 const j=l.rear?[
 {x,y,w:19*k},{x:x+9+dx*.22,y:mix(y,fy,.29),w:14.7*k},
 {x:x+15+dx*.45,y:mix(y,fy,.53),w:9.1*k},
 {x:fx-8,y:mix(y,fy,.78),w:5.4*k},{x:fx-1,y:fy-5,w:5.9*k}
 ]:[
 {x,y,w:14.8*k},{x:x-5+dx*.22,y:mix(y,fy,.32),w:10.5*k},
 {x:mix(x,fx,.55)-6-8*reach,y:mix(y,fy,.57)+9*reach,w:6.7*k},
 {x:fx-4,y:fy-16*(1-Math.min(.65,reach)),w:5.1*k},{x:fx-1,y:fy-5,w:5.6*k}
 ];
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===j.length-1?1:vy/z),y:q.y-s*q.w*(i===j.length-1?0:vx/z)}});
 const r=side(1),a=side(-1).reverse(),pt=q=>xy(q.x,q.y);
 const curve=pts=>pts.slice(1).map((v,i)=>{const q=pts[i],pre=pts[i-1]||q,post=pts[i+2]||v;return ' C'+xy(q.x+(v.x-pre.x)*.15,q.y+(v.y-pre.y)*.15)+' '+xy(v.x-(post.x-q.x)*.15,v.y-(post.y-q.y)*.15)+' '+pt(v);}).join('');
 const sole=' Q'+xy(fx+11*k,fy-4)+' '+xy(fx+11.5*k,fy+1)+' Q'+xy(fx+12*k,fy+5)+' '+xy(fx+8*k,fy+5)+' L'+xy(fx-7*k,fy+5)+' Q'+xy(fx-10*k,fy+5)+' '+xy(fx-10*k,fy+1)+' Q'+xy(fx-10*k,fy-4)+' '+pt(a[0]);
 const surface='M'+pt(r[0])+curve(r)+sole+curve(a)+' Q'+xy(x,y-12)+' '+pt(r[0])+'Z';
 const toes=[2,5.5,8.5].map(v=>'M'+xy(fx+v*k,fy+4.4)+' Q'+xy(fx+(v+.5)*k,fy+1.8)+' '+xy(fx+(v-.4)*k,fy-.8)).join(' ');
 const knee=j[2],fold='M'+xy(knee.x-knee.w*.58,knee.y-1)+' Q'+xy(knee.x,knee.y+2.1)+' '+xy(knee.x+knee.w*.58,knee.y-1);
 const light='M'+xy(fx-5*k,fy-2)+' Q'+xy(fx+1*k,fy-4)+' '+xy(fx+7*k,fy-1.8);
 return {surface,toes,fold,light};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=a=>Math.max(0,Math.min(1,a));
function mouth(p,opening){
 const a=clamp(opening||0),drop=9*a;
 set(p,'jackal-mouth-cavity','d','M34 16Q54 20 70 11Q67 '+n(24+drop)+' 50 '+n(24+drop)+' Q39 '+n(23+drop)+' 34 16Z');
 set(p,'jackal-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'jackal-jaw','d','M30 16Q48 '+n(21+drop)+' 70 11Q68 '+n(23+drop)+' 53 '+n(25+drop)+' Q38 '+n(29+drop)+' 30 20Z');
 set(p,'jackal-tooth','opacity',Math.max(0,(a-.32)*1.25));
 set(p,'jackal-tongue','d','M42 '+n(21+drop)+' Q53 '+n(19+drop)+' 59 '+n(22+drop)+' Q54 '+n(27+drop)+' 45 '+n(26+drop)+'Z');
 set(p,'jackal-tongue','opacity',Math.max(0,(a-.4)*1.25));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run',moving=run||mode==='walk',strength=still?0:o.strength??(moving?1:0);
 const cycle=o.cycle??t/(run?630:1320),phase=cycle*Math.PI*2,direction=o.direction??1;
 const bob=still?0:moving?-(run?2.4:1.1)*(1-Math.cos(phase*2))*.5*strength:.28*Math.sin(t/740);
 set(p,'jackal-body','transform','translate(0 '+n(bob)+')');
 set(p,'jackal-torso-outline','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(moving&&strength){
   const step=g.UmtoMotion.stride(cycle+(run?l.run:l.walk),run?.48:.67,run?20:10,run?13:6);
   x+=direction*step.x*strength;y-=step.lift*strength;
  }
  if(l.id==='front-near'&&o.paw){x=o.paw.x;y=o.paw.y;}
  const q=geometry(l,x,y,bob),id='jackal-'+l.id;
  for(const k of ['surface','fold','light','toes'])set(p,id+'-'+k,'d',q[k]);
  if(!l.far)set(p,id+'-outline','d',q.surface);
  const marker=p[l.id]?.querySelector('[data-contact]');
  if(marker)marker.setAttribute('transform','translate('+xy(x,y)+')');
 }
 const surprise=o.surprise||0,ears=o.ears||0,grin=o.grin||0,howl=mode==='howl'?Math.sin(Math.PI*Math.min(1,(t%5500)/4400))**2:0;
 const head=(o.angle||0)-howl*38+(still?0:moving?Math.sin(phase)*1.65*strength:.65*Math.sin(t/740));
 set(p,'jackal-head','transform','translate(58 '+n(-105+bob)+') rotate('+n(head)+')');
 set(p,'jackal-ear-near','transform','rotate('+n(-11*ears+10*surprise+(still?0:Math.sin(t/510)*1.2))+' -4 -16)');
 set(p,'jackal-ear-far','transform','rotate('+n(-8*ears+7*surprise)+' 14 -16)');
 set(p,'jackal-tail','transform','translate(0 '+n(bob)+') rotate('+n((still?0:Math.sin(t/352)*(moving?4.7:2.6))-9*grin)+' -75 -84)');
 set(p,'jackal-brow','transform','rotate('+n(surprise*15-grin*8)+' 22 -14)');
 const blink=(!still&&(t+920)%3950>3800&&!surprise)||howl>.9;
 set(p,'jackal-eye','opacity',blink?0:1);set(p,'eye-shine','opacity',blink?0:1);set(p,'jackal-lid','opacity',blink?1:0);
 const open=o.opening??(mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.1):howl*.84);
 mouth(p,open);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoJackal=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.jackal=apply;
})(globalThis);

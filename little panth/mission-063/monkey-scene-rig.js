// Continuous macaque silhouette and tapered limb curves shared by the studio and Mission 022.
(function(g){'use strict';
const n=v=>+v.toFixed(2),p=(x,y)=>({x,y}),xy=q=>n(q.x)+' '+n(q.y),add=(a,b,k=1)=>p(a.x+k*b.x,a.y+k*b.y),sub=(a,b)=>p(a.x-b.x,a.y-b.y),mix=(a,b,t)=>p(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t),unit=v=>{const l=Math.hypot(v.x,v.y)||1;return p(v.x/l,v.y/l)},norm=v=>p(-v.y,v.x),len=v=>Math.hypot(v.x,v.y);
function shape(from,bend,to,arm,near){
 const d0=len(sub(bend,from)),d1=len(sub(to,bend)),u=unit(sub(bend,from)),v=unit(sub(to,bend)),sum=add(u,v),tangent=len(sum)>.12?unit(sum):unit(sub(to,from));
 const controls=[[from,add(from,u,d0*.34),add(bend,tangent,-d0*.3),bend],[bend,add(bend,tangent,d1*.3),add(to,v,-d1*.34),to]],widths=arm?[near?9.6:8.2,6.4,4.3]:[near?12:10.4,8,4.8],left=[],right=[];
 for(let j=0;j<2;j++)for(let i=j?1:0;i<=8;i++){
  const t=i/8,[a,b,c,d]=controls[j],q0=mix(a,b,t),q1=mix(b,c,t),q2=mix(c,d,t),r0=mix(q0,q1,t),r1=mix(q1,q2,t),center=mix(r0,r1,t),dv=sub(r1,r0),normal=norm(len(dv)>.0001?unit(dv):j?v:u),w=widths[j]+(widths[j+1]-widths[j])*(t*t*(3-2*t));
  left.push(add(center,normal,w));right.push(add(center,normal,-w));
 }
 function curve(a){return a.slice(1).map((v,i)=>{const q=a[i],before=a[i-1]||q,after=a[i+2]||v;return 'C'+xy(add(q,sub(v,before),1/6))+' '+xy(add(v,sub(q,after),1/6))+' '+xy(v)}).join('')}
 const r=right.slice().reverse(),skin='M'+xy(left[0])+curve(left)+'L'+xy(r[0])+curve(r)+'Q'+xy(from)+' '+xy(left[0])+'Z';
 // A small lower-limb crease, not a line across the shoulder or hip.
 const inside=left.slice(9,15),edge=near?'M'+xy(inside[0])+curve(inside):'M'+xy(left[0])+curve(left)+'L'+xy(r[0])+curve(r);
 return {skin,edge};
}
function tailPath(beat=0,travel=false,sit=false){
 const x=travel?-38:-17,y=travel?-43:sit?-22:-26;
 return 'M'+xy(p(x,y))+' C'+xy(p(x-21,y+10))+' '+xy(p(x-39,y+15))+' '+xy(p(x-56,y+6+beat*2))+' C'+xy(p(x-78,y-5+beat*2))+' '+xy(p(x-80,y-27+beat*3))+' '+xy(p(x-70,y-38+beat*3))+' Q'+xy(p(x-67,y-42+beat*3))+' '+xy(p(x-65,y-38+beat*3))+' C'+xy(p(x-74,y-24+beat*3))+' '+xy(p(x-68,y-7+beat*2))+' '+xy(p(x-53,y-1+beat*2))+' C'+xy(p(x-35,y+6))+' '+xy(p(x-17,y-3))+' '+xy(p(x-2,y-9))+'Z';
}
const upright="M -17 -67 C -31 -64 -36 -51 -32 -38 C -36 -24 -27 -12 -15 -9 Q 5 -3 22 -13 C 34 -21 35 -35 29 -49 Q 25 -63 13 -67 Q -2 -73 -17 -67 Z",walking="M -45 -49 C -49 -61 -33 -74 -15 -73 Q 5 -72 17 -76 Q 36 -79 45 -62 C 49 -50 39 -34 25 -31 Q 0 -22 -26 -30 C -43 -33 -48 -40 -45 -49 Z";
function limb(node,from,bend,to,groundedHand=false){
 const arm=node.hasAttribute('data-arm'),near=(node.dataset.arm??node.dataset.leg)==='near',q=shape(from,bend,to,arm,near);
 node.querySelector('[data-limb-skin]').setAttribute('d',q.skin);
 node.querySelector('[data-limb-edge]').setAttribute('d',q.edge);
 const hand=node.querySelector('[data-paw],[data-foot]');
 hand.setAttribute('transform','translate('+xy(to)+')'+(arm&&!groundedHand?' rotate('+n(Math.max(-55,Math.min(55,Math.atan2(-(to.x-bend.x),to.y-bend.y)*180/Math.PI)))+')':''));
}
function finish(root,travel=false,sit=false){
 let body=travel?walking:upright;
 if(sit){const rad=-3*Math.PI/180;body=body.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>xy(p(+x*Math.cos(rad)-(+y+30)*Math.sin(rad),-25+(+x)*Math.sin(rad)+(+y+30)*Math.cos(rad))));}
 const limbs=[...root.querySelectorAll('[data-arm="near"] [data-limb-skin],[data-leg="near"] [data-limb-skin]')].map(el=>el.getAttribute('d'));
 const combined=body+limbs.join('');
 // Stroke behind opaque fill merges all internal seams, with no fading mask.
 root.querySelector('[data-monkey-unified-outline]').setAttribute('d',combined);
 root.querySelector('[data-monkey-unified-surface]').setAttribute('d',combined);
 root.querySelector('[data-monkey-body]').setAttribute('transform',sit?'translate(0 5) rotate(-3 0 -30)':'');
 root.querySelector('[data-monkey-upright-detail]').setAttribute('opacity',travel?'0':'1');
 root.querySelector('[data-monkey-walk-detail]').setAttribute('opacity',travel?'1':'0');
}
function tail(root,beat,travel=false,sit=false){root.querySelector('[data-tail]').setAttribute('d',tailPath(beat,travel,sit));}
function mouth(root,opening){
 const a=Math.max(0,Math.min(1,opening||0)),el=root.querySelector('[data-monkey-mouth]');
 el.setAttribute('d',a>.04?'M5-65 Q17-63 31-66 Q27 '+n(-61+5*a)+' 18 '+n(-59+5*a)+' Q10 '+n(-59+4*a)+' 5-65Z':'M5-65Q17-60 31-66');
 el.setAttribute('fill',a>.04?'#764743':'none');
 root.querySelector('[data-monkey-lower-lip]').setAttribute('d','M11 '+n(-60+4*a)+' Q21 '+n(-57+5*a)+' 27 '+n(-61+4*a));
}

// The upright front is independently illustrated; the profile remains the
// original story/locomotion rig. No scaling or mirroring of a side-view face.
const frontRest={"torso":"M-17-65C-28-62-31-51-26-39Q-27-29-22-23Q-13-17 0-19Q13-17 22-23Q27-29 26-39C31-51 28-62 17-65Q0-71-17-65Z","left-leg":"M-16-36C-28-35-31-25-26-16Q-24-11-24-5Q-18-1-11-5Q-10-12-10-19Q-5-29-16-36Z","right-leg":"M 16 -36 C 28 -35 31 -25 26 -16 Q 24 -11 24 -5 Q 18 -1 11 -5 Q 10 -12 10 -19 Q 5 -29 16 -36 Z","left-arm":"M-13-62C-24-62-30-51-30-40C-31-28-33-18-32-10Q-36-7-42-10C-45-24-42-39-38-49Q-31-65-21-66Z","right-arm":"M 13 -62 C 24 -62 30 -51 30 -40 C 31 -28 33 -18 32 -10 Q 36 -7 42 -10 C 45 -24 42 -39 38 -49 Q 31 -65 21 -66 Z"};
const frontWave="M 13 -62 C 24 -60 29 -41 39 -32 C 48 -25 55 -38 58 -58 Q 60 -63 56 -66 C 49 -67 50 -47 43 -44 Q 33 -65 21 -66 Z";
const frontSit={
 torso:'M-17-60C-28-57-31-47-26-35Q-27-23-22-19Q-13-12 0-13Q13-12 22-19Q27-23 26-35C31-47 28-57 17-60Q0-66-17-60Z',
 'left-leg':'M-16-32C-32-33-40-23-35-12Q-31-7-27-5Q-18-1-12-5Q-10-11-12-18Q-6-28-16-32Z',
 'right-leg':'M16-32C32-33 40-23 35-12Q31-7 27-5Q18-1 12-5Q10-11 12-18Q6-28 16-32Z',
 'left-arm':'M-13-57C-24-57-29-47-30-37C-31-26-33-18-30-10Q-34-7-40-10C-43-24-41-38-37-46Q-30-60-21-61Z',
 'right-arm':'M13-57C24-57 29-47 30-37C31-26 33-18 30-10Q34-7 40-10C43-24 41-38 37-46Q30-60 21-61Z'
};
function blendPath(a,b,w){
 const number=/-?\d+(?:\.\d+)?/g,values=(b.match(number)||[]).map(Number);let i=0;
 if((a.match(number)||[]).length!==values.length)return w<.5?a:b;
 return a.replace(number,v=>n(+v+(values[i++]-+v)*w));
}
function view(root,front){
 const a=root.querySelector('[data-monkey-front]'),b=root.querySelector('[data-monkey-profile]');
 if(!a||!b)return;
 a.setAttribute('display',front?'inline':'none');b.setAttribute('display',front?'none':'inline');
}
function frontPose(root,mode,t){
 view(root,true);
 const front=root.querySelector('[data-monkey-front]'),find=s=>front.querySelector(s);
 const set=(s,k,v)=>find(s).setAttribute(k,String(v)),sit=mode==='sit',wave=mode==='wave';
 const ease=x=>{const v=Math.max(0,Math.min(1,x));return v*v*(3-2*v);};
 const w=wave?ease(t/650):0,bob=.30*Math.sin(t/700),blinkTime=(t+720)%4100,blink=blinkTime>3910?Math.sin(Math.PI*(blinkTime-3910)/190)**2:0;
 for(const [key,rest] of Object.entries(frontRest)){
  const d=sit?frontSit[key]:key==='right-arm'&&wave?blendPath(rest,frontWave,w):rest;
  set('[data-front-ink="'+key+'"]','d',d);set('[data-front-skin="'+key+'"]','d',d);
 }
 const wristX=37+20*w,wristY=-10-52*w;
 set('[data-front-hand="right"]','transform',sit?'translate(35 -10)':'translate('+n(wristX)+' '+n(wristY)+') rotate('+n(w*(-165+Math.sin(t/160)*13))+')');
 set('[data-front-hand="left"]','transform',sit?'translate(-35 -10)':'translate(-37 -10)');
 set('[data-front-arm-light]','opacity',n(1-w));
 for(const side of ['left','right'])set('[data-front-foot="'+side+'"]','transform','translate('+((side==='left'?-1:1)*(sit?23:18))+' -4) scale(.86 1)');
 set('[data-front-head]','transform','translate(0 '+n((sit?5:0)+bob)+') rotate('+n(Math.sin(t/1050)*.48)+' 0 -63)');
 set('[data-front-chest]','transform',sit?'translate(0 5)':'translate(0 '+n(bob)+')');
 set('[data-front-thigh]','transform',sit?'translate(0 4) scale(1.16 1)':'');
 set('[data-front-eyes]','transform','translate(0 -81.7) scale(1 '+n(1-.94*blink)+') translate(0 81.7)');
 set('[data-front-lids]','opacity',n(blink**3));
 set('[data-front-tail]','transform','translate(0 '+(sit?4:0)+') rotate('+n(Math.sin(t/860)*1.8)+' -16 -25)');
 const o=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/45)),1.15):0;
 set('[data-front-mouth]','d',o>.035?'M-12-64Q0-62 12-64Q0 '+n(-58+6*o)+' -12-64Z':'M-12-64Q0-59 12-64');
 set('[data-front-mouth]','fill',o>.035?'#784a42':'none');
 set('[data-front-lip]','d','M-6 '+n(-59+4*o)+' Q0 '+n(-57+5*o)+' 6 '+n(-59+4*o));
}

/* Front dance anatomy: the same continuous tapered shapes as the profile.
 * Hips, shoulders, hands and feet share endpoints; the floor is not animated. */
function dancePose(root,f,t,still=false){
 const front=root.querySelector('[data-monkey-front]'),profile=root.querySelector('[data-monkey-profile]');
 const q=s=>front.querySelector(s),set=(s,k,v)=>q(s)?.setAttribute(k,String(v));
 const turn=f.turn||0,side=Math.sin(turn*Math.PI*2),cos=Math.cos(turn*Math.PI*2),profileView=Math.abs(side)>.78||cos<-.45;
 const c=f.crouch||0,lean=f.lean||0,bow=f.bow||0,dx=lean*4,dy=8*c+9*bow;
 if(profileView){
  view(root,false);
  const limbAt=(tag,name,points)=>{const el=profile.querySelector('[data-'+tag+'="'+name+'"]');if(el)limb(el,...points.map(v=>p(...v)));};
  const arm=(f.left||0),arm2=(f.right||0),knee=8*c+6*bow;
  limbAt('leg','far',[[-13,-28+dy],[-21,-15+knee],[-16,-5-(f.leftLift||0)]]);
  limbAt('leg','near',[[15,-29+dy],[24,-14+knee],[17,-5-(f.rightLift||0)]]);
  limbAt('arm','far',[[-14,-60+dy],[-29,-38-14*arm+dy],[-36,-11-51*arm+dy]]);
  limbAt('arm','near',[[18,-60+dy],[31,-37-15*arm2+dy],[39,-11-51*arm2+dy]]);
  finish(profile,false,false);tail(profile,still?0:Math.sin(t/140)*3);
  const head=profile.querySelector('[data-monkey-crown]')?.parentElement;if(head)head.setAttribute('transform','translate('+n(dx)+' '+n(dy)+') rotate('+n(bow*15)+' 0 -65)');
  mouth(profile,0);root.setAttribute('transform','scale('+(side<0?-1:1)+' 1)');return;
 }
 view(root,true);root.setAttribute('transform','translate(0 0)');
 const torso=frontRest.torso,shift='translate('+n(dx)+' '+n(dy)+')';
 for(const tag of ['ink','skin']){set('[data-front-'+tag+'="torso"]','d',torso);set('[data-front-'+tag+'="torso"]','transform',shift);}
 for(const [name,sign,raise,lift] of [['left',-1,f.left||0,f.leftLift||0],['right',1,f.right||0,f.rightLift||0]]){
  const hip=p(sign*14+dx,-36+dy),foot=p((f[name+'Foot']??sign*18),-5-lift);
  const knee=p(sign*(24+6*c)+dx*.5,-19+dy*.42-lift*.38);
  const shoulder=p(sign*16+dx,-61+dy),hand=p(sign*(37+12*Math.sin(raise*Math.PI*.8))+dx*.3,-10-66*raise+dy*.35);
  const elbow=p(sign*(31+9*raise)+dx*.6,-40-12*raise+dy*.7);
  for(const [kind,a,b,z] of [['leg',hip,knee,foot],['arm',shoulder,elbow,hand]]){
   const d=shape(a,b,z,kind==='arm',true).skin;
   for(const tag of ['ink','skin']){set('[data-front-'+tag+'="'+name+'-'+kind+'"]','d',d);set('[data-front-'+tag+'="'+name+'-'+kind+'"]','transform','');}
  }
  set('[data-front-foot="'+name+'"]','transform','translate('+xy(foot)+') scale(.86 1)');
  set('[data-front-hand="'+name+'"]','transform','translate('+xy(hand)+') rotate('+n(sign*-115*raise)+')');
 }
 set('[data-front-chest]','transform',shift);
 set('[data-front-thigh]','transform',shift);
 set('[data-front-arm-light]','opacity','0');
 set('[data-front-head]','transform',shift+' rotate('+n(lean*7+bow*18)+' 0 -63)');
 set('[data-front-tail]','transform','translate('+n(dx)+' '+n(dy*.5)+') rotate('+n(still?0:Math.sin(t/210)*7+lean*3)+' -16 -25)');
 const blink=!still&&(t+820)%4200>4030;
 set('[data-front-eyes]','transform','translate(0 -81.7) scale(1 '+(blink?.07:1)+') translate(0 81.7)');
 set('[data-front-lids]','opacity',blink?1:0);
 set('[data-front-mouth]','d','M-12-64Q0 '+n(-55-bow*4)+' 12-64');
 set('[data-front-mouth]','fill','none');
 set('[data-front-lip]','d','M-6-59Q0-57 6-59');
}

g.UmtoMacaque=Object.freeze({limb,finish,tail,mouth,view,frontPose,dancePose});
})(globalThis);

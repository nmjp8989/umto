// Friendly orb-weaver: eight deforming legs, alternating tetrapod gait, silk and expressive face.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"rear-far","x":3,"y":-53,"kx":-65,"ky":-81,"ax":-96,"ay":-45,"fx":-119,"fy":-18,"far":true,"phase":0.5},{"id":"rear-mid-far","x":16,"y":-56,"kx":-31,"ky":-101,"ax":-61,"ay":-62,"fx":-79,"fy":-25,"far":true,"phase":0},{"id":"front-mid-far","x":30,"y":-54,"kx":59,"ky":-97,"ax":77,"ay":-60,"fx":85,"fy":-27,"far":true,"phase":0.5},{"id":"front-far","x":40,"y":-48,"kx":88,"ky":-71,"ax":104,"ay":-42,"fx":116,"fy":-19,"far":true,"phase":0},{"id":"rear-near","x":3,"y":-38,"kx":-58,"ky":-64,"ax":-85,"ay":-25,"fx":-110,"fy":0,"far":false,"phase":0},{"id":"rear-mid-near","x":17,"y":-36,"kx":-23,"ky":-77,"ax":-45,"ay":-27,"fx":-57,"fy":0,"far":false,"phase":0.5},{"id":"front-mid-near","x":29,"y":-36,"kx":59,"ky":-76,"ax":70,"ay":-28,"fx":77,"fy":0,"far":false,"phase":0},{"id":"front-near","x":41,"y":-34,"kx":91,"ky":-55,"ax":109,"ay":-22,"fx":125,"fy":0,"far":false,"phase":0.5}];
function curve(p){return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return ' C'+xy(b.x+(q.x-a.x)*.105,b.y+(q.y-a.y)*.105)+' '+xy(q.x-(c.x-b.x)*.105,q.y-(c.y-b.y)*.105)+' '+xy(q.x,q.y);}).join('');}
function legShape(l,fx=l.fx,fy=l.fy,rest=0,raised=0){
 const k=l.far?.80:1,dx=fx-l.fx,dy=fy-l.fy,x=l.x,y=l.y;
 const j=[{x,y,w:7.2*k},{x:x+(l.kx-x)*.32+dx*.14,y:y+(l.ky-y)*.37+dy*.10,w:6.2*k},{x:mix(l.kx,l.x+(l.kx-l.x)*.7,rest)+dx*.35,y:l.ky+dy*.33+rest*14-raised*6,w:4.8*k},{x:mix(l.ax,fx,rest*.35)+dx*.67,y:l.ay+dy*.67-rest*2,w:3.7*k},{x:fx,y:fy-1.5*k,w:2*k}];
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(4,i+1)],vx=b.x-a.x,vy=b.y-a.y,h=Math.hypot(vx,vy)||1;return pt(q.x+s*q.w*vy/h,q.y-s*q.w*vx/h);});
 const A=side(1),B=side(-1).reverse(),p=q=>xy(q.x,q.y),a=A.at(-1),b=B[0];
 const skin='M'+p(A[0])+curve(A)+' Q'+xy(fx+(fx>0?2:-2)*k,fy)+' '+p(b)+curve(B)+' Q'+xy(x,y-6*k)+' '+p(A[0])+'Z';
 const j2=j[2],j3=j[3];
 const joint='M'+xy(j2.x-3.2*k,j2.y+1*k)+' Q'+xy(j2.x,j2.y+3.5*k)+' '+xy(j2.x+3.2*k,j2.y+1*k)+' M'+xy(j3.x-2.4*k,j3.y)+' Q'+xy(j3.x,j3.y+2.7*k)+' '+xy(j3.x+2.4*k,j3.y);
 const light='M'+xy(j[1].x-1.6*k,j[1].y-1.8*k)+' Q'+xy(j2.x-2*k,j2.y-2*k)+' '+xy(j2.x-1.6*k,j2.y+1*k)+' Q'+xy(j3.x-1.2*k,j3.y-1.2*k)+' '+xy(fx-.8*k,fy-4*k);
 const claws='M'+xy(fx-1.8*k,fy-1.5*k)+' Q'+xy(fx-2.2*k,fy+1*k)+' '+xy(fx+.3*k,fy+1*k)+' M'+xy(fx+1.2*k,fy-1.5*k)+' Q'+xy(fx+2.8*k,fy+.5*k)+' '+xy(fx+3.7*k,fy);
 const hairs=Array.from({length:3},(_,i)=>{const t=.22+i*.21,xx=mix(j2.x,j3.x,t),yy=mix(j2.y,j3.y,t);return 'M'+xy(xx,yy-1*k)+' L'+xy(xx+(l.fx<0?-5:5)*k,yy-4.8*k);}).join(' ');
 return{skin,joint,light,claws,hairs};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){
 a=clamp(a||0);const d=a*3.5;
 set(p,'spider-mouth-open','d','M6 15Q14 21 23 14Q24 '+n(23+d)+' 15 '+n(25+d)+' Q8 '+n(24+d)+' 6 15Z');
 set(p,'spider-mouth-open','opacity',clamp(a*8));set(p,'spider-mouth','opacity',1-clamp(a*8));set(p,'spider-fangs','opacity',clamp((a-.4)*1.7));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,hang=mode==='hang',spin=mode==='spin',climb=mode==='climb',run=mode==='run'&&!still,walk=(mode==='walk'||mode==='crawl'||climb)&&!still,moving=run||walk;
 const cycle=o.cycle??t/(run?450:climb?1080:1260),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1200)):0,alert=mode==='alert'?(still?1:ease(t/650)):0;
 const bob=rest*13+(still?0:moving?-(run?2:.85)*Math.sin(phase*2)**2:.40*Math.sin(t/830));
 const turn=hang?90:climb?-90:0;
 set(p,'spider-assembly','transform','translate(0 '+n(bob)+') rotate('+turn+' -87 -52)');
 let silkX=-109,silkY=0;
 for(const l of legs){let fx=l.fx,fy=l.fy;let raised=0;
  if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.49:.68,run?19:11,run?12:7);fx+=(o.direction??1)*q.x;fy-=q.lift;}
  if(alert&&l.id.startsWith('front-')&&!l.far){raised=alert;fx+=alert*7;fy-=alert*17;}
  if(spin&&l.id==='rear-near'){raised=still?.7:Math.sin(phase)**2;fx-=12*raised;fy-=24*raised;silkX=fx;silkY=fy;}
  if(hang){const f=still?.5:.5+.5*Math.sin(phase+l.phase*6.283);fx=mix(fx,l.x+(fx-l.x)*.65,.45);fy-=10+f*9;}
  if(rest){fx=mix(fx,l.x+(fx-l.x)*.78,rest*.45);}
  const v=legShape(l,fx,fy-bob,rest,raised),id='spider-'+l.id;
  for(const k of ['skin','joint','light','claws','hairs'])set(p,id+'-'+k,'d',v[k]);
 }
 set(p,'spider-abdomen-group','transform','rotate('+n(still?0:Math.sin(t/(moving?230:900))*(moving?1.5:.6))+' 1 -58)');
 const nod=still?0:moving?Math.sin(phase)*1.7:Math.sin(t/850)*.6;
 set(p,'spider-face','transform','translate(24 -48) rotate('+n(nod-alert*3)+' -15 0)');
 const palp=still?0:Math.sin(t/(spin?130:450))*3;
 set(p,'spider-palp-left','transform','rotate('+n(palp+alert*10)+' -3 14)');
 set(p,'spider-palp-right','transform','rotate('+n(-palp-alert*8)+' 28 15)');
 const blink=rest>.6||(!still&&(t+1100)%4500>4330);
 for(const side of ['left','right']){set(p,'spider-eye-'+side,'opacity',blink?0:1);set(p,'spider-lid-'+side,'opacity',blink?1:0);}
 set(p,'spider-silk','opacity',spin||hang?1:0);
 const thread=hang?'M-87 '+n(-52+bob)+' Q-86 -116 -87 -202':spin?'M-87 '+n(-52+bob)+' Q'+xy(silkX+10,silkY-11)+' '+xy(silkX,silkY)+' Q-139 -19 -151 13':'M-87 -52L-87 -202';
 set(p,'spider-silk-thread','d',thread);set(p,'spider-silk-glint','d',thread);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.12):0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoSpider=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.spider=apply;
})(globalThis);

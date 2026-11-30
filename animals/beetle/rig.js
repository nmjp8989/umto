// Scarab beetle: alternating tripod gait, hinged elytra and separately articulated flight membranes.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far-back","x":0,"y":-70,"foot":-76,"ground":-14,"kx":-49,"ky":-84,"mx":-83,"my":-46,"far":true,"phase":0.5},{"id":"far-mid","x":10,"y":-72,"foot":-35,"ground":-12,"kx":-28,"ky":-98,"mx":-47,"my":-54,"far":true,"phase":0},{"id":"far-front","x":25,"y":-69,"foot":65,"ground":-11,"kx":58,"ky":-82,"mx":78,"my":-45,"far":true,"phase":0.5},{"id":"near-back","x":0,"y":-46,"foot":-76,"ground":0,"kx":-43,"ky":-25,"mx":-68,"my":-16,"far":false,"phase":0},{"id":"near-mid","x":13,"y":-44,"foot":-22,"ground":0,"kx":-14,"ky":-19,"mx":-31,"my":-9,"far":false,"phase":0.5},{"id":"near-front","x":28,"y":-46,"foot":66,"ground":0,"kx":54,"ky":-23,"mx":67,"my":-11,"far":false,"phase":0}];
function legGeometry(l,fx=l.foot,fy=l.ground,bob=0,tuck=0){
 const k=l.far?.79:1,dx=fx-l.foot,x=l.x,y=l.y+bob,kx=mix(l.kx+dx*.42,l.x-16,tuck),ky=mix(l.ky+bob-(l.ground-fy)*.36,l.y+12+bob,tuck),mx=mix(l.mx+dx*.7,l.x-24,tuck),my=mix(l.my-(l.ground-fy)*.52,l.y+19+bob,tuck),px=mix(fx,l.x-26,tuck),py=mix(fy,l.y+22+bob,tuck);
 const j=[{x,y,w:5.9*k},{x:kx,y:ky,w:4.7*k},{x:mx,y:my,w:2.9*k},{x:px,y:py-1.4,w:1.25*k}];
 const edge=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(3,i+1)],dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1;return [q.x-s*dy/h*q.w,q.y+s*dx/h*q.w]});
 const a=edge(1),b=edge(-1).reverse(),p=q=>xy(q[0],q[1]);
 const skin="M"+p(a[0])+" Q"+xy((a[0][0]+a[1][0])*.5,(a[0][1]+a[1][1])*.5)+" "+p(a[1])+" L"+p(a[2])+" Q"+xy((a[2][0]+a[3][0])*.5,(a[2][1]+a[3][1])*.5)+" "+p(a[3])+" Q"+xy(px,py+.5)+" "+p(b[0])+" L"+p(b[1])+" L"+p(b[2])+" Q"+xy((b[2][0]+b[3][0])*.5,(b[2][1]+b[3][1])*.5)+" "+p(b[3])+" Q"+xy(x-3,y)+" "+p(a[0])+"Z";
 const seams="M"+p(a[1])+" L"+p(b[2])+" M"+p(a[2])+" L"+p(b[1]);
 const highlight="M"+xy(x,y-2*k)+" L"+xy(kx,ky-2.2*k)+" L"+xy(mx,my-1.4*k);
 const toe="M"+xy(px,py-2)+" q"+xy(2.5*k,-1.4*k)+" "+xy(4.2*k,0)+" M"+xy(px,py-1.5)+" q"+xy(-2*k,-1.5*k)+" "+xy(-3.8*k,.7*k);
 const hairs=[.32,.59,.82].map(t=>{const ax=mix(kx,mx,t),ay=mix(ky,my,t);return "M"+xy(ax,ay)+" l"+xy(-4*k,1.4*k);}).join(" ");
 return {skin,seams,highlight,toe,hairs};
}
function membrane(side,beat=0,lag=0,open=1){
 const s=side==='far'?-1:1,k=side==='far'?.82:1;
 const angle=s*(.76+beat*.63),c=Math.cos(angle),si=Math.sin(angle);
 const p=(x,y)=>{const a=x*k*(.54+.46*open),b=s*y*k+lag*(Math.max(0,-x-35)/92)**2*9;return xy(20+c*a-si*b,-64+si*a+c*b);};
 return {skin:"M"+p(-4,-4)+" C"+p(-27,-16)+" "+p(-62,-25)+" "+p(-106,-13)+" Q"+p(-134,-6)+" "+p(-133,10)+" Q"+p(-120,37)+" "+p(-85,37)+" C"+p(-49,36)+" "+p(-19,15)+" "+p(-4,-4)+"Z",
 veins:"M"+p(-8,0)+" Q"+p(-61,7)+" "+p(-125,7)+" M"+p(-30,5)+" Q"+p(-60,21)+" "+p(-92,34)+" M"+p(-46,6)+" Q"+p(-77,-8)+" "+p(-108,-10)+" M"+p(-71,9)+" Q"+p(-93,23)+" "+p(-112,26)+" M"+p(-72,8)+" Q"+p(-96,-2)+" "+p(-119,-2),
 light:"M"+p(-17,-5)+" Q"+p(-60,-17)+" "+p(-106,-10)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);set(p,'beetle-mouth-cavity','d','M23 10Q31 14 37 7Q38 '+n(16+5*a)+' 30 '+n(18+5*a)+' Q25 '+n(18+5*a)+' 23 10Z');set(p,'beetle-mouth-cavity','opacity',Math.min(1,a*8));set(p,'beetle-jaw','transform','rotate('+n(a*12)+' 23 10)');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly',spread=mode==='unfold',walk=mode==='walk'&&!still,run=mode==='run'&&!still,moving=walk||run;
 const cycle=o.cycle??t/(run?440:950),phase=cycle*Math.PI*2,air=clamp(o.air??(fly||spread?still?1:ease(t/650):0)),tuck=fly?air:0,beat=fly&&!still?Math.sin(t/78):0,lag=fly&&!still?Math.sin(t/78-.45):0;
 const bob=still?0:moving?-.7*Math.sin(phase*2)**2:.22*Math.sin(t/780);
 set(p,'beetle-body','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let x=l.foot,y=l.ground;
  if(moving){const s=g.UmtoMotion.stride(cycle+l.phase,run?.53:.68,run?10:5.4,run?6:3.2);x+=(o.direction??1)*s.x;y-=s.lift;}
  const q=legGeometry(l,x,y,bob,tuck),id='beetle-leg-'+l.id;
  for(const k of ['skin','seams','highlight','toe','hairs'])set(p,id+'-'+k,'d',q[k]);
 }
 for(const side of ['far','near']){
  const sign=side==='far'?1:-1;
  set(p,'beetle-'+side+'-elytron','transform','rotate('+n(sign*(air*43+(fly?air*beat*1.5:0)))+' 28 -63)');
  const w=membrane(side,beat*air,lag*air,air),id='beetle-'+side+'-wing';
  set(p,id,'opacity',n(ease((air-.19)/.81)*(side==='far'?.87:1)));
  for(const k of ['skin','veins','light'])set(p,id+'-'+k,'d',w[k]);
  const a=still?0:Math.sin(t/390+(side==='far'?.9:0))*(moving?5:2.6);
  set(p,'beetle-antenna-'+side,'transform','translate('+(side==='far'?'54 -77':'59 -57')+') rotate('+n(a-air*7)+')');
  set(p,'beetle-antenna-fan-'+side,'transform','rotate('+n(still?0:Math.sin(t/250+(side==='far'?1:0))*3)+' 27 -14)');
 }
 set(p,'beetle-head','transform','translate(40 -63) rotate('+n(still?0:Math.sin(t/790)*1.15)+' -8 0)');
 const blink=!still&&(t+930)%4300>4130;set(p,'beetle-eye','opacity',blink?0:1);set(p,'beetle-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/48)),1.1):0;mouth(p,o.opening??speech);
}
function apply(p,r,m,t){const a=m==='fly'?ease(t/650):0;r.setAttribute('transform','translate(0 '+n(-26*a+Math.sin(t/160)*1.5*a)+')');pose(p,m,t);}
g.UmtoBeetle=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.beetle=apply;
})(globalThis);

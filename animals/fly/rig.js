// Housefly: six-leg tripod gait, one pair of flexible flight wings, halteres, grooming.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far-hind","x":-18,"y":-53,"kx":-53,"ky":-43,"mx":-68,"my":-19,"foot":-69,"ground":-6,"far":true,"phase":0.5},{"id":"far-mid","x":2,"y":-56,"kx":-8,"ky":-33,"mx":-32,"my":-17,"foot":-30,"ground":-5,"far":true,"phase":0},{"id":"far-front","x":23,"y":-57,"kx":47,"ky":-40,"mx":52,"my":-18,"foot":54,"ground":-5,"far":true,"phase":0.5},{"id":"near-hind","x":-13,"y":-45,"kx":-42,"ky":-29,"mx":-60,"my":-11,"foot":-65,"ground":0,"far":false,"phase":0},{"id":"near-mid","x":8,"y":-44,"kx":-3,"ky":-20,"mx":-21,"my":-9,"foot":-17,"ground":0,"far":false,"phase":0.5},{"id":"near-front","x":27,"y":-45,"kx":46,"ky":-25,"mx":61,"my":-10,"foot":65,"ground":0,"far":false,"phase":0}];
function legGeometry(l,fx=l.foot,fy=l.ground,bob=0,tuck=0,groom=0){
 const k=l.far?.78:1,dx=fx-l.foot,x=l.x,y=l.y+bob;
 const kx=mix(l.kx+dx*.38,l.x-7,tuck),ky=mix(l.ky+bob-(l.ground-fy)*.25,l.y+12+bob,tuck);
 const px=mix(fx,l.x-17,tuck),py=mix(fy,l.y+17+bob,tuck);
 const mx=mix(l.mx+dx*.68,l.x-12,tuck),my=mix(l.my-(l.ground-fy)*.44,l.y+16+bob,tuck);
 const skin='M'+xy(x,y)+' Q'+xy(x+(kx-x)*.4,y+(ky-y)*.25)+' '+xy(kx,ky)+' Q'+xy(kx+(mx-kx)*.65,ky+(my-ky)*.35)+' '+xy(mx,my)+' L'+xy(px,py-1.5*k);
 const joint='M'+xy(kx,ky)+' l'+xy(.05*k,.05*k)+' M'+xy(mx,my)+' l'+xy(.05*k,.05*k);
 const fine='M'+xy(px,py-1.5*k)+' Q'+xy(px+3*k,py-.6*k)+' '+xy(px+5*k,py-.6*k)+' M'+xy(px,py-1.5*k)+' Q'+xy(px+1*k,py+1*k)+' '+xy(px+3.1*k,py+.4*k);
 const hairs=[.28,.59,.78].map(t=>{const hx=mix(kx,mx,t),hy=mix(ky,my,t);return 'M'+xy(hx,hy)+' l'+xy(-3.6*k,-1.5*k);}).join(' ');
 const light='M'+xy(x,y-1)+' Q'+xy(x+(kx-x)*.4,y+(ky-y)*.25-1)+' '+xy(kx,ky-1)+' L'+xy(mx,my-1);
 return {skin,joint,fine,hairs,light};
}
function wingGeometry(side,beat=0,lag=0,spread=0){
 const far=side==='far',s=far?-1:1,k=far?.84:1,angle=mix(far?.12:-.18,s*(.7+beat*.65),spread),c=Math.cos(angle),si=Math.sin(angle);
 const p=(x,y)=>{const xx=x*k*(.82+.18*spread),yy=s*y*k+lag*spread*Math.max(0,-x-23)**2/650;return xy(-9+c*xx-si*yy,(far?-67:-61)+si*xx+c*yy);};
 const skin="M"+p(0,0)+" C"+p(-23,-11)+" "+p(-52,-21)+" "+p(-86,-15)+" Q"+p(-113,-10)+" "+p(-116,6)+" Q"+p(-116,22)+" "+p(-93,27)+" C"+p(-57,31)+" "+p(-25,13)+" "+p(0,0)+"Z";
 const veins=[
 "M"+p(-4,0)+" Q"+p(-45,1)+" "+p(-108,5),
 "M"+p(-22,-2)+" Q"+p(-53,-9)+" "+p(-97,-12),
 "M"+p(-31,3)+" Q"+p(-54,16)+" "+p(-91,24),
 "M"+p(-58,3)+" Q"+p(-69,-4)+" "+p(-75,-13),
 "M"+p(-63,4)+" Q"+p(-73,13)+" "+p(-77,25),
 "M"+p(-90,4)+" Q"+p(-98,13)+" "+p(-98,25),
 "M"+p(-59,-7)+" Q"+p(-75,-8)+" "+p(-86,-6)
 ].join(" ");
 const shine="M"+p(-18,-4)+" Q"+p(-58,-18)+" "+p(-91,-12);
 return {skin,veins,shine};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'housefly-proboscis','transform','translate(34 17) rotate('+n(-9*a)+') scale(1 '+n(1+.30*a)+')');
 set(p,'housefly-mouth-line','d','M26 20Q33 '+n(24+3*a)+' 40 17');
}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='hover',walk=mode==='walk'&&!still,run=mode==='run'&&!still,moving=walk||run;
 const air=clamp(o.air??(fly?still?1:ease(t/350):0)),cycle=o.cycle??t/(run?390:walk?810:1500),phase=cycle*Math.PI*2;
 const beat=fly&&!still?Math.sin(t/36):0,lag=fly&&!still?Math.sin(t/36-.63):0;
 const groom=mode==='groom'?(still?.9:ease((1-Math.cos(t/670))*.5)):0;
 const bob=still?0:moving?-.72*Math.sin(phase*2)**2:.19*Math.sin(t/680);
 set(p,'housefly-body','transform','translate(0 '+n(bob)+')');
 for(const side of ['far','near']){
  const q=wingGeometry(side,beat,lag,air),id='housefly-wing-'+side;
  for(const k of ['skin','veins','shine'])set(p,id+'-'+k,'d',q[k]);
  set(p,id,'opacity',n(1-air*.20*Math.abs(beat)));
 }
 for(const l of legs){
  let x=l.foot,y=l.ground;
  if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.52:.68,run?8.6:4.7,run?6:3.2);x+=(o.direction??1)*q.x;y-=q.lift;}
  if(l.id.endsWith('front')&&groom>.01){
   const rub=still?0:Math.sin(t/105+(l.far?Math.PI:0))*3.3*groom;
   x=mix(x,66+(l.far?-5:2)+rub,groom);y=mix(y,-41+(l.far?-6:1)+rub*.75,groom);
  }
  const q=legGeometry(l,x,y,bob,air,groom),id='housefly-leg-'+l.id;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin);
  for(const k of ['joint','fine','hairs','light'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:Math.sin(t/650)*(moving?1.35:.7);
 set(p,'housefly-head','transform','translate(42 -61) rotate('+n(nod+groom*4)+' -11 3)');
 set(p,'housefly-antenna-near','transform','translate(40 -12) rotate('+n(still?0:Math.sin(t/190)*3+groom*8)+')');
 set(p,'housefly-antenna-far','transform','translate(31 -22) rotate('+n(still?0:Math.sin(t/210+.9)*3-groom*5)+')');
 set(p,'housefly-halteres','transform','rotate('+n(air*beat*2.3)+' -23 -64)');
 const speech=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/94)+.28*Math.sin(t/47)),1.1):0;
 const feeding=mode==='feed'?(.65+.35*Math.sin(t/190)):0;
 mouth(p,o.opening??Math.max(speech,feeding));
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='hover'?ease(t/350):0;
 const x=m==='fly'?air*12*Math.sin(t/510):m==='hover'?air*2*Math.sin(t/320):0;
 const y=air*(-27+(m==='fly'?5*Math.cos(t/440):2*Math.cos(t/380)));
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(m==='fly'?air*5*Math.cos(t/510):0)+' 0 -48)');
 pose(p,m,t);
}
g.UmtoHousefly=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.housefly=apply;
})(globalThis);

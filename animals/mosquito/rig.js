// Aedes-inspired mosquito: long white-banded legs, one wing pair, halteres and landing.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-12,"y":-83,"kx":-58,"ky":-67,"mx":-93,"my":-21,"foot":-106,"ground":-5,"far":true,"phase":0.5},{"id":"middle-far","x":2,"y":-84,"kx":-23,"ky":-54,"mx":-43,"my":-19,"foot":-49,"ground":-5,"far":true,"phase":0},{"id":"front-far","x":15,"y":-82,"kx":49,"ky":-57,"mx":69,"my":-21,"foot":87,"ground":-5,"far":true,"phase":0.5},{"id":"hind-near","x":-12,"y":-74,"kx":-59,"ky":-48,"mx":-100,"my":-18,"foot":-113,"ground":0,"far":false,"phase":0},{"id":"middle-near","x":3,"y":-71,"kx":-5,"ky":-40,"mx":-32,"my":-15,"foot":-36,"ground":0,"far":false,"phase":0.5},{"id":"front-near","x":18,"y":-74,"kx":53,"ky":-46,"mx":79,"my":-17,"foot":99,"ground":0,"far":false,"phase":0}];
function leg(l,fx=l.foot,fy=l.ground,bob=0,air=0){
 const k=l.far?.79:1,x=l.x,y=l.y+bob,dx=fx-l.foot,lift=l.ground-fy;
 // Keep flight legs long and trailing instead of shortening the entire limb.
 const trail=l.id.includes('hind')?1:l.id.includes('middle')?.62:.24;
 const a={x:mix(l.kx+dx*.34,x-30*trail+12*(1-trail),air),y:mix(l.ky+bob-lift*.2,y+17,air)};
 const b={x:mix(l.mx+dx*.67,x-60*trail+8*(1-trail),air),y:mix(l.my-lift*.55,y+39,air)};
 const c={x:mix(fx,x-76*trail-3,air),y:mix(fy,y+58,air)};
 const femur='M'+xy(x,y)+' Q'+xy(mix(x,a.x,.48),mix(y,a.y,.35))+' '+xy(a.x,a.y);
 const tibia='M'+xy(a.x,a.y)+' Q'+xy(mix(a.x,b.x,.53),mix(a.y,b.y,.36))+' '+xy(b.x,b.y);
 const tarsus='M'+xy(b.x,b.y)+' Q'+xy(mix(b.x,c.x,.57),mix(b.y,c.y,.35))+' '+xy(c.x,c.y-1.1*k);
 const bands=[];
 // Pale bands follow the actual tarsal curve as the limb bends.
 for(const [u,v] of [[0,.14],[.38,.51],[.72,.84]]) {
  const ctrl={x:mix(b.x,c.x,.57),y:mix(b.y,c.y,.35)},end={x:c.x,y:c.y-1.1*k};
  const p=t=>({x:(1-t)**2*b.x+2*t*(1-t)*ctrl.x+t*t*end.x,y:(1-t)**2*b.y+2*t*(1-t)*ctrl.y+t*t*end.y});
  const p0=p(u),p1=p((u+v)/2),p2=p(v);bands.push('M'+xy(p0.x,p0.y)+' Q'+xy(2*p1.x-(p0.x+p2.x)/2,2*p1.y-(p0.y+p2.y)/2)+' '+xy(p2.x,p2.y));
 }
 const joint='M'+xy(a.x,a.y)+' l.1 .1 M'+xy(b.x,b.y)+' l.1 .1';
 const claws='M'+xy(c.x,c.y-1.1*k)+' q'+xy(2.7*k,-.6*k)+' '+xy(4.3*k,.4*k)+' M'+xy(c.x,c.y-1.1*k)+' q'+xy(1.5*k,1*k)+' '+xy(3*k,1*k);
 return {femur,tibia,tarsus,bands:bands.join(' '),joint,claws};
}
function wing(side,beat=0,lag=0,air=0,bob=0){
 const far=side==='far',k=far?.83:1,rx=far?-4:-1,ry=(far?-91:-87)+bob;
 const a=mix(far?.16:.09,(far?-1:1)*(.60+.75*beat),air),c=Math.cos(a),s=Math.sin(a);
 const p=(x,y)=>{const u=x*k,v=(y+lag*air*Math.max(0,-x-38)**2/900)*k;return xy(rx+c*u-s*v,ry+s*u+c*v);};
 const skin='M'+p(0,0)+' C'+p(-31,-7)+' '+p(-71,-17)+' '+p(-114,-12)+' Q'+p(-141,-8)+' '+p(-143,0)+' Q'+p(-139,10)+' '+p(-114,13)+' C'+p(-73,17)+' '+p(-23,7)+' '+p(0,0)+'Z';
 const veins=[
 'M'+p(-4,0)+' Q'+p(-65,-1)+' '+p(-137,0),
 'M'+p(-17,-1)+' Q'+p(-67,-8)+' '+p(-118,-11),
 'M'+p(-25,2)+' Q'+p(-71,9)+' '+p(-120,12),
 'M'+p(-63,-1)+' Q'+p(-77,-5)+' '+p(-89,-13),
 'M'+p(-75,2)+' Q'+p(-90,6)+' '+p(-96,14),
 'M'+p(-106,-1)+' Q'+p(-121,-4)+' '+p(-129,-8),
 'M'+p(-105,2)+' Q'+p(-121,6)+' '+p(-129,8)
 ].join(' ');
 const scales=[];
 for(let i=0;i<14;i++){const x=-18-i*8.2,y=-5-8*Math.sin(i*Math.PI/16);scales.push('M'+p(x,y)+' L'+p(x-3,y-1.5));}
 return {skin,veins,scales:scales.join(' '),shine:'M'+p(-18,-3)+' Q'+p(-69,-13)+' '+p(-112,-9)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'mosquito-mouth','opacity',Math.min(1,a*8));set(p,'mosquito-proboscis','transform','rotate('+n(5*a)+' 33 8)');}
function landing(t){
 const u=((t/4900)%1+1)%1;
 if(u<.18){const q=ease(u/.18);return {air:q,height:47*q,legAir:q};}
 if(u<.43)return {air:1,height:47+2.5*Math.sin((u-.18)/.25*Math.PI),legAir:1};
 if(u<.78){const q=ease((u-.43)/.35);return {air:1-.58*q,height:47*(1-q),legAir:1-ease((u-.43)/.24)};}
 const q=ease((u-.78)/.22);return {air:.42*(1-q),height:0,legAir:0};
}
function pose(p,mode,t,o={}){
 const still=!!o.still,land=mode==='land',fly=land||mode==='fly'||mode==='hover',walk=mode==='walk'&&!still;
 const f=land?(still?{air:.4,height:7,legAir:0}:landing(t)):{air:fly?(still?1:ease(t/310)):0,height:0,legAir:fly?(still?1:ease(t/310)):0};
 const air=clamp(o.air??f.air),legAir=clamp(o.air??f.legAir),cycle=o.cycle??t/970,phase=cycle*Math.PI*2;
 // Display-friendly wing beats rather than physically exact high-frequency wingbeats.
 const beat=fly&&!still?Math.sin(t/33):0,lag=fly&&!still?Math.sin(t/33-.62):0;
 const groom=mode==='groom'?(still?.85:ease((1-Math.cos(t/660))*.5)):0;
 const feed=mode==='feed'?(still?.8:.65+.3*Math.sin(t/230)):0;
 const bob=still?0:walk?-.6*Math.sin(phase*2)**2:.23*Math.sin(t/720);
 set(p,'mosquito-body','transform','translate(0 '+n(bob)+')');
 set(p,'mosquito-abdomen','transform','rotate('+n(air*5-feed*9+(still?0:Math.sin(t/610)*(walk?2.4:1.1)))+' -25 -80)');
 set(p,'mosquito-halteres','transform','rotate('+n(air*beat*4)+' -19 -83)');
 for(const side of ['far','near']){
  const q=wing(side,beat,lag,air,side==='near'?bob:0),id='mosquito-wing-'+side;
  for(const k of ['skin','veins','scales','shine'])set(p,id+'-'+k,'d',q[k]);
  set(p,id,'opacity',n((side==='far'?.7:.88)*(1-.24*air*Math.abs(beat))));
 }
 for(const l of legs){
  let fx=l.foot,fy=l.ground;
  if(walk){const q=g.UmtoMotion.stride(cycle+l.phase,.72,7.7,5.1);fx+=(o.direction??1)*q.x;fy-=q.lift;}
  if(l.id.includes('front')&&groom>.01){const rub=still?0:Math.sin(t/105+(l.far?Math.PI:0))*4*groom;fx=mix(fx,74+(l.far?-6:0)+rub,groom);fy=mix(fy,-99+(l.far?-7:2)+rub*.75,groom);}
  const q=leg(l,fx,fy,bob,legAir),id='mosquito-leg-'+l.id;
  for(const k of ['femur','tibia','tarsus']){set(p,id+'-'+k+'-edge','d',q[k]);set(p,id+'-'+k,'d',q[k]);}
  for(const k of ['bands','joint','claws'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:Math.sin(t/720)*(walk?1.45:.7);
 set(p,'mosquito-head','transform','translate(31 -87) rotate('+n(nod+feed*19+groom*3)+' -9 2)');
 set(p,'mosquito-antenna-near','transform','rotate('+n((still?0:Math.sin(t/210)*4)+groom*12)+' 24 -15)');
 set(p,'mosquito-antenna-far','transform','rotate('+n((still?0:Math.sin(t/235+.7)*3.5)-groom*9)+' 14 -19)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/98)+.28*Math.sin(t/47)),1.1):0;
 mouth(p,o.opening??Math.max(voice,feed*.6*Math.sin(t/107)**2));
 return f;
}
function apply(p,r,m,t){
 const f=pose(p,m,t),a=f.air;
 const x=m==='fly'?a*14*Math.sin(t/490):m==='hover'?a*3*Math.sin(t/320):m==='land'?a*3*Math.sin(t/530):0;
 const y=m==='land'?-f.height:a*(-34+(m==='fly'?5*Math.cos(t/430):2.2*Math.cos(t/390)));
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(m==='fly'?a*4.7*Math.cos(t/490):0)+' 0 -81)');
}
g.UmtoMosquito=Object.freeze({pose,mouth,landing,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.mosquito=apply;
})(globalThis);

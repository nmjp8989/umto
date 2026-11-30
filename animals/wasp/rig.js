// Paper wasp: narrow petiole, articulated abdomen, two pairs of veined wings and tripod gait.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far-hind","x":-9,"y":-56,"kx":-39,"ky":-33,"mx":-64,"my":-15,"foot":-79,"ground":-5,"far":true,"phase":0.5},{"id":"far-mid","x":4,"y":-57,"kx":-8,"ky":-30,"mx":-24,"my":-14,"foot":-35,"ground":-5,"far":true,"phase":0},{"id":"far-front","x":17,"y":-55,"kx":30,"ky":-33,"mx":44,"my":-14,"foot":58,"ground":-5,"far":true,"phase":0.5},{"id":"near-hind","x":-10,"y":-47,"kx":-38,"ky":-27,"mx":-62,"my":-12,"foot":-76,"ground":0,"far":false,"phase":0},{"id":"near-mid","x":5,"y":-45,"kx":0,"ky":-24,"mx":-17,"my":-10,"foot":-26,"ground":0,"far":false,"phase":0.5},{"id":"near-front","x":21,"y":-46,"kx":42,"ky":-26,"mx":57,"my":-11,"foot":69,"ground":0,"far":false,"phase":0}];
function leg(l,fx=l.foot,fy=l.ground,bob=0,air=0){
 const k=l.far?.81:1,x=l.x,y=l.y+bob,dx=fx-l.foot,lift=l.ground-fy;
 const a={x:mix(l.kx+dx*.34,l.x-8,air),y:mix(l.ky+bob-lift*.29,l.y+15+bob,air)};
 const b={x:mix(l.mx+dx*.7,l.x-22,air),y:mix(l.my-lift*.57,l.y+26+bob,air)};
 const c={x:mix(fx,l.x-28,air),y:mix(fy,l.y+35+bob,air)};
 const femur='M'+xy(x,y)+' Q'+xy(mix(x,a.x,.45),mix(y,a.y,.3))+' '+xy(a.x,a.y);
 const tibia='M'+xy(a.x,a.y)+' Q'+xy(mix(a.x,b.x,.55),mix(a.y,b.y,.32))+' '+xy(b.x,b.y);
 const tarsus='M'+xy(b.x,b.y)+' Q'+xy(mix(b.x,c.x,.58),mix(b.y,c.y,.32))+' '+xy(c.x,c.y-1.2*k);
 const claws='M'+xy(c.x,c.y-1.2*k)+' q'+xy(3.2*k,-.7*k)+' '+xy(4.4*k,.5*k)+' M'+xy(c.x,c.y-1.2*k)+' q'+xy(1.4*k,1.3*k)+' '+xy(3.2*k,1.1*k);
 const joints='M'+xy(a.x,a.y)+' l.1 .1 M'+xy(b.x,b.y)+' l.1 .1';
 const hairs=[.35,.59,.82].map(t=>'M'+xy(mix(a.x,b.x,t),mix(a.y,b.y,t))+' l'+xy(-2.7*k,-1.7*k)).join(' ');
 const shine='M'+xy(x,y-.9*k)+' Q'+xy(mix(x,a.x,.45),mix(y,a.y,.3)-.9*k)+' '+xy(a.x,a.y-.9*k)+' M'+xy(a.x,a.y-.75*k)+' Q'+xy(mix(a.x,b.x,.55),mix(a.y,b.y,.32)-.7*k)+' '+xy(b.x,b.y-.5*k);
 return {femur,tibia,tarsus,claws,joints,hairs,shine};
}
function wing(side,hind=false,beat=0,lag=0,air=0,bob=0){
 const far=side==='far',k=(far?.82:1)*(hind?.75:1),sign=far?-1:1,rx=hind?-10:-2,ry=(far?-69:-64)+bob;
 // Folded wings rest along the abdomen; the two sides separate smoothly in flight.
 const a=mix(far?.10:-.06,sign*(.57+.82*beat)+(hind?.14:0),air),c=Math.cos(a),s=Math.sin(a);
 const p=(x,y)=>{const u=x*k*(.94+.06*air),v=y*k+lag*air*Math.max(0,-x-34)**2/730;return xy(rx+c*u-s*v,ry+s*u+c*v);};
 const skin='M'+p(0,0)+' C'+p(-23,-11)+' '+p(-50,-20)+' '+p(-92,-14)+' Q'+p(-121,-7)+' '+p(-123,5)+' Q'+p(-120,20)+' '+p(-94,22)+' C'+p(-61,23)+' '+p(-22,9)+' '+p(0,0)+'Z';
 const veins=[
 'M'+p(-4,0)+' Q'+p(-43,1)+' '+p(-115,4),
 'M'+p(-15,-1)+' Q'+p(-49,-9)+' '+p(-91,-13),
 'M'+p(-32,2)+' Q'+p(-58,13)+' '+p(-92,21),
 'M'+p(-52,2)+' Q'+p(-64,-4)+' '+p(-70,-16),
 'M'+p(-63,4)+' Q'+p(-73,13)+' '+p(-78,21),
 'M'+p(-88,4)+' Q'+p(-97,-1)+' '+p(-104,-10),
 'M'+p(-90,4)+' Q'+p(-100,13)+' '+p(-104,20)
 ].join(' ');
 return {skin,veins,shine:'M'+p(-18,-4)+' Q'+p(-51,-17)+' '+p(-90,-13)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'wasp-mouth','opacity',Math.min(1,a*7));set(p,'wasp-mandible-near','transform','rotate('+n(16*a)+' 28 20)');set(p,'wasp-mandible-far','transform','rotate('+n(-11*a)+' 39 12)');}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='hover',walk=mode==='walk'&&!still,run=mode==='run'&&!still,moving=walk||run;
 const air=clamp(o.air??(fly?(still?1:ease(t/350)):0)),cycle=o.cycle??t/(run?360:walk?820:1500),phase=cycle*Math.PI*2;
 const beat=fly&&!still?Math.sin(t/43):0,lag=fly&&!still?Math.sin(t/43-.58):0;
 const groom=mode==='groom'?(still?.85:ease((1-Math.cos(t/650))*.5)):0,guard=mode==='sting'?(still?.9:ease((1-Math.cos(t/620))*.5)):0;
 const feed=mode==='feed'?(still?.7:.6+.3*Math.sin(t/220)):0;
 const bob=still?0:moving?-.65*Math.sin(phase*2)**2:.19*Math.sin(t/650);
 set(p,'wasp-body','transform','translate(0 '+n(bob)+')');
 // A long narrow waist remains underneath the pivot as the abdomen flexes.
 set(p,'wasp-abdomen','transform','rotate('+n(guard*-35+air*5+(still?0:Math.sin(t/(moving?280:680))*(moving?3.1:1.5)))+' -39 -48)');
 set(p,'wasp-petiole','transform','rotate('+n(guard*-7)+' -28 -47)');
 for(const side of ['far','near'])for(const hind of [true,false]){
 const q=wing(side,hind,beat,lag,air,side==='near'?bob:0),id='wasp-wing-'+side+'-'+(hind?'hind':'fore');
 for(const k of ['skin','veins','shine'])set(p,id+'-'+k,'d',q[k]);
 set(p,id,'opacity',n((hind?.62:.83)*(1-.20*air*Math.abs(beat))));
 }
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.5:.68,run?11:6,run?6.5:3.5);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(l.id.endsWith('front')&&groom>.01){const rub=still?0:Math.sin(t/105+(l.far?Math.PI:0))*4.5*groom;fx=mix(fx,72+(l.far?-5:0)+rub,groom);fy=mix(fy,-73+(l.far?-6:2)+rub*.6,groom);}
 const q=leg(l,fx,fy,bob,air),id='wasp-leg-'+l.id;
 for(const k of ['femur','tibia','tarsus']){set(p,id+'-'+k+'-edge','d',q[k]);set(p,id+'-'+k,'d',q[k]);}
 for(const k of ['joints','claws','hairs','shine'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:Math.sin(t/640)*(moving?1.5:.8);
 set(p,'wasp-head','transform','translate(31 -65) rotate('+n(nod+feed*8+groom*3-guard*6)+' -9 3)');
 set(p,'wasp-antenna-near','transform','rotate('+n((still?0:Math.sin(t/210)*4.2)+groom*13-guard*8)+' 29 -17)');
 set(p,'wasp-antenna-far','transform','rotate('+n(-5+(still?0:Math.sin(t/230+.7)*4.2)-groom*9-guard*5)+' 18 -19)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/97)+.28*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??Math.max(voice,feed*.75*Math.sin(t/98)**2));
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='hover'?ease(t/350):0;
 const x=m==='fly'?air*13*Math.sin(t/540):m==='hover'?air*2.8*Math.sin(t/340):0,y=air*(-31+(m==='fly'?5*Math.cos(t/470):2*Math.cos(t/410)));
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(m==='fly'?air*5*Math.cos(t/540):0)+' 0 -48)');pose(p,m,t);
}
g.UmtoWasp=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.wasp=apply;
})(globalThis);

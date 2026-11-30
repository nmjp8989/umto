// Hornet: stout segmented body, connected waist, paired amber wings and tripod gait.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far-hind","x":-13,"y":-56,"kx":-40,"ky":-32,"mx":-57,"my":-15,"foot":-71,"ground":-5,"far":true,"phase":0.5},{"id":"far-mid","x":3,"y":-58,"kx":-9,"ky":-27,"mx":-22,"my":-13,"foot":-31,"ground":-5,"far":true,"phase":0},{"id":"far-front","x":23,"y":-56,"kx":38,"ky":-34,"mx":52,"my":-15,"foot":63,"ground":-5,"far":true,"phase":0.5},{"id":"near-hind","x":-12,"y":-43,"kx":-38,"ky":-24,"mx":-54,"my":-10,"foot":-67,"ground":0,"far":false,"phase":0},{"id":"near-mid","x":7,"y":-42,"kx":2,"ky":-23,"mx":-10,"my":-9,"foot":-20,"ground":0,"far":false,"phase":0.5},{"id":"near-front","x":26,"y":-46,"kx":45,"ky":-27,"mx":61,"my":-10,"foot":73,"ground":0,"far":false,"phase":0}];
function leg(l,fx=l.foot,fy=l.ground,bob=0,air=0){
 const k=l.far?.81:1,x=l.x,y=l.y+bob,dx=fx-l.foot,lift=l.ground-fy;
 const a={x:mix(l.kx+dx*.35,x-7,air),y:mix(l.ky+bob-lift*.26,y+14,air)};
 const b={x:mix(l.mx+dx*.68,x-18,air),y:mix(l.my-lift*.53,y+26,air)};
 const c={x:mix(fx,x-23,air),y:mix(fy,y+32,air)};
 const femur='M'+xy(x,y)+' Q'+xy(mix(x,a.x,.48),mix(y,a.y,.3))+' '+xy(a.x,a.y);
 const tibia='M'+xy(a.x,a.y)+' Q'+xy(mix(a.x,b.x,.54),mix(a.y,b.y,.31))+' '+xy(b.x,b.y);
 const tarsus='M'+xy(b.x,b.y)+' Q'+xy(mix(b.x,c.x,.57),mix(b.y,c.y,.32))+' '+xy(c.x,c.y-1.2*k);
 const joints='M'+xy(a.x,a.y)+' l.1 .1 M'+xy(b.x,b.y)+' l.1 .1';
 const claws='M'+xy(c.x,c.y-1.2*k)+' q'+xy(3.1*k,-1.2*k)+' '+xy(4.7*k,.4*k)+' M'+xy(c.x,c.y-1.2*k)+' q'+xy(1.8*k,1.4*k)+' '+xy(3.1*k,1.2*k);
 const hairs=[.25,.43,.62,.83].map(t=>'M'+xy(mix(a.x,b.x,t),mix(a.y,b.y,t))+' l'+xy(-3.4*k,-1.8*k)).join(' ');
 const light='M'+xy(x,y-1.2*k)+' Q'+xy(mix(x,a.x,.48),mix(y,a.y,.3)-1.2*k)+' '+xy(a.x,a.y-1.2*k)+' M'+xy(a.x,a.y-.9*k)+' Q'+xy(mix(a.x,b.x,.54),mix(a.y,b.y,.31)-.8*k)+' '+xy(b.x,b.y-.6*k);
 return {femur,tibia,tarsus,joints,claws,hairs,light};
}
function wing(side,hind=false,beat=0,lag=0,air=0,bob=0){
 const far=side==='far',k=(far?.81:1)*(hind?.77:1),sign=far?-1:1,rx=hind?-13:-4,ry=(far?-79:-72)+bob;
 const a=mix(far?.12:-.045,sign*(.68+.72*beat)+(hind?.12:0),air),c=Math.cos(a),s=Math.sin(a);
 const p=(x,y)=>{const u=x*k*(.96+.04*air),v=(y+lag*air*Math.max(0,-x-32)**2/840)*k;return xy(rx+c*u-s*v,ry+s*u+c*v);};
 const skin='M'+p(0,0)+' C'+p(-22,-14)+' '+p(-59,-25)+' '+p(-100,-20)+' Q'+p(-133,-14)+' '+p(-137,1)+' Q'+p(-141,19)+' '+p(-115,28)+' C'+p(-78,39)+' '+p(-28,14)+' '+p(0,0)+'Z';
 const veins=[
 'M'+p(-4,0)+' Q'+p(-55,1)+' '+p(-130,0),
 'M'+p(-20,-2)+' Q'+p(-64,-13)+' '+p(-112,-17),
 'M'+p(-28,3)+' Q'+p(-64,20)+' '+p(-111,27),
 'M'+p(-52,1)+' Q'+p(-70,-7)+' '+p(-79,-22),
 'M'+p(-68,4)+' Q'+p(-81,15)+' '+p(-92,30),
 'M'+p(-99,2)+' Q'+p(-110,-5)+' '+p(-119,-15),
 'M'+p(-98,5)+' Q'+p(-112,18)+' '+p(-119,25),
 'M'+p(-70,-11)+' Q'+p(-86,-10)+' '+p(-96,-7)
 ].join(' ');
 return {skin,veins,shine:'M'+p(-16,-6)+' Q'+p(-58,-22)+' '+p(-104,-18)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'hornet-mouth','opacity',Math.min(1,a*8));set(p,'hornet-jaw-near','transform','rotate('+n(17*a)+' 31 25)');set(p,'hornet-jaw-far','transform','rotate('+n(-13*a)+' 46 12)');}
function pose(p,mode,t,o={}){
 const still=!!o.still,fly=mode==='fly'||mode==='hover',walk=mode==='walk'&&!still,run=mode==='run'&&!still,moving=walk||run;
 const air=clamp(o.air??(fly?(still?1:ease(t/400)):0)),cycle=o.cycle??t/(run?410:walk?920:1550),phase=cycle*Math.PI*2;
 const beat=fly&&!still?Math.sin(t/46):0,lag=fly&&!still?Math.sin(t/46-.55):0;
 const groom=mode==='groom'?(still?.85:ease((1-Math.cos(t/710))*.5)):0,guard=mode==='sting'?(still?.9:ease((1-Math.cos(t/650))*.5)):0;
 const feed=mode==='feed'?(still?.65:.62+.28*Math.sin(t/240)):0;
 const bob=still?0:moving?-.73*Math.sin(phase*2)**2:.22*Math.sin(t/730);
 set(p,'hornet-body','transform','translate(0 '+n(bob)+')');
 set(p,'hornet-abdomen','transform','rotate('+n(-31*guard+air*6+(still?0:Math.sin(t/(moving?300:720))*(moving?2.8:1.35)))+' -42 -54)');
 // Waist and abdomen share the same overlapping attachment; the waist does not
 // rotate out of alignment with the abdominal base.
 set(p,'hornet-waist','transform','rotate('+n(-4*guard)+' -29 -54)');
 for(const side of ['far','near'])for(const hind of [true,false]){
 const q=wing(side,hind,beat,lag,air,side==='near'?bob:0),id='hornet-wing-'+side+'-'+(hind?'hind':'fore');
 for(const k of ['skin','veins','shine'])set(p,id+'-'+k,'d',q[k]);
 set(p,id,'opacity',n((hind?.64:.85)*(1-.18*air*Math.abs(beat))));
 }
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(moving){const q=g.UmtoMotion.stride(cycle+l.phase,run?.53:.7,run?10:5.7,run?6:3.4);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(l.id.endsWith('front')&&groom>.01){const rub=still?0:Math.sin(t/118+(l.far?Math.PI:0))*4.2*groom;fx=mix(fx,83+(l.far?-7:0)+rub,groom);fy=mix(fy,-79+(l.far?-7:2)+rub*.65,groom);}
 const q=leg(l,fx,fy,bob,air),id='hornet-leg-'+l.id;
 for(const k of ['femur','tibia','tarsus']){set(p,id+'-'+k+'-edge','d',q[k]);set(p,id+'-'+k,'d',q[k]);}
 for(const k of ['joints','claws','hairs','light'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:Math.sin(t/720)*(moving?1.45:.7);
 set(p,'hornet-head','transform','translate(37 -71) rotate('+n(nod+feed*7+groom*3-guard*5)+' -12 3)');
 set(p,'hornet-antenna-near','transform','rotate('+n((still?0:Math.sin(t/240)*3.9)+groom*12-guard*7)+' 34 -21)');
 set(p,'hornet-antenna-far','transform','rotate('+n(-7+(still?0:Math.sin(t/260+.7)*3.9)-groom*8-guard*5)+' 21 -23)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/99)+.28*Math.sin(t/49)),1.1):0;
 mouth(p,o.opening??Math.max(voice,feed*.75*Math.sin(t/109)**2));
}
function apply(p,r,m,t){
 const air=m==='fly'||m==='hover'?ease(t/400):0,x=m==='fly'?air*12*Math.sin(t/600):m==='hover'?air*2.6*Math.sin(t/380):0,y=air*(-33+(m==='fly'?4.8*Math.cos(t/510):1.9*Math.cos(t/450)));
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(m==='fly'?air*4.5*Math.cos(t/600):0)+' 0 -55)');pose(p,m,t);
}
g.UmtoHornet=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.hornet=apply;
})(globalThis);

// Gnat: non-biting midge-inspired form, plumose antennae, thin legs and darting flight.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","x":-12,"y":-59,"kx":-42,"ky":-44,"mx":-66,"my":-16,"foot":-77,"ground":-4,"far":true,"phase":0.5},{"id":"middle-far","x":0,"y":-61,"kx":-12,"ky":-33,"mx":-26,"my":-12,"foot":-33,"ground":-4,"far":true,"phase":0},{"id":"front-far","x":13,"y":-60,"kx":39,"ky":-38,"mx":52,"my":-16,"foot":65,"ground":-4,"far":true,"phase":0.5},{"id":"hind-near","x":-11,"y":-50,"kx":-40,"ky":-33,"mx":-67,"my":-13,"foot":-78,"ground":0,"far":false,"phase":0},{"id":"middle-near","x":2,"y":-48,"kx":-5,"ky":-26,"mx":-23,"my":-11,"foot":-30,"ground":0,"far":false,"phase":0.5},{"id":"front-near","x":17,"y":-50,"kx":43,"ky":-31,"mx":61,"my":-13,"foot":74,"ground":0,"far":false,"phase":0}];
function leg(l,fx=l.foot,fy=l.ground,bob=0,air=0){
 const k=l.far?.8:1,x=l.x,y=l.y+bob,dx=fx-l.foot,lift=l.ground-fy;
 const rear=l.id.includes('hind'),front=l.id.includes('front'),tail=rear?1:front?.2:.65;
 const a={x:mix(l.kx+dx*.34,x-22*tail+9*(1-tail),air),y:mix(l.ky+bob-lift*.24,y+13,air)};
 const b={x:mix(l.mx+dx*.68,x-43*tail+6*(1-tail),air),y:mix(l.my-lift*.56,y+29,air)};
 const c={x:mix(fx,x-54*tail+3*(1-tail),air),y:mix(fy,y+42,air)};
 const femur='M'+xy(x,y)+' Q'+xy(mix(x,a.x,.48),mix(y,a.y,.34))+' '+xy(a.x,a.y);
 const tibia='M'+xy(a.x,a.y)+' Q'+xy(mix(a.x,b.x,.54),mix(a.y,b.y,.34))+' '+xy(b.x,b.y);
 const tarsus='M'+xy(b.x,b.y)+' Q'+xy(mix(b.x,c.x,.58),mix(b.y,c.y,.32))+' '+xy(c.x,c.y-1*k);
 const joints='M'+xy(a.x,a.y)+' l.1 .1 M'+xy(b.x,b.y)+' l.1 .1';
 const claws='M'+xy(c.x,c.y-1*k)+' q'+xy(2.1*k,-.6*k)+' '+xy(3.4*k,.35*k)+' M'+xy(c.x,c.y-1*k)+' q'+xy(1.3*k,1*k)+' '+xy(2.7*k,.9*k);
 const hairs=[.26,.49,.76].map(t=>'M'+xy(mix(a.x,b.x,t),mix(a.y,b.y,t))+' l'+xy(-2.3*k,-1.6*k)).join(' ');
 const light='M'+xy(x,y-.7*k)+' Q'+xy(mix(x,a.x,.48),mix(y,a.y,.34)-.7*k)+' '+xy(a.x,a.y-.7*k);
 return {femur,tibia,tarsus,joints,claws,hairs,light};
}
function wing(side,beat=0,lag=0,air=0,bob=0){
 const far=side==='far',k=far?.82:1,rx=far?-3:0,ry=(far?-68:-63)+bob;
 const a=mix(far?.11:.035,(far?-1:1)*(.65+.77*beat),air),c=Math.cos(a),s=Math.sin(a);
 const p=(x,y)=>{const u=x*k,v=(y+lag*air*Math.max(0,-x-27)**2/720)*k;return xy(rx+c*u-s*v,ry+s*u+c*v);};
 const skin='M'+p(0,0)+' C'+p(-18,-11)+' '+p(-46,-19)+' '+p(-81,-13)+' Q'+p(-104,-9)+' '+p(-107,3)+' Q'+p(-106,14)+' '+p(-83,18)+' C'+p(-49,23)+' '+p(-19,8)+' '+p(0,0)+'Z';
 const veins=[
 'M'+p(-4,0)+' Q'+p(-45,-.5)+' '+p(-102,3),
 'M'+p(-15,-1)+' Q'+p(-43,-11)+' '+p(-86,-13),
 'M'+p(-25,3)+' Q'+p(-54,13)+' '+p(-89,17),
 'M'+p(-43,-1)+' Q'+p(-57,-4)+' '+p(-66,-14),
 'M'+p(-62,4)+' Q'+p(-74,11)+' '+p(-79,18),
 'M'+p(-80,2)+' Q'+p(-92,-2)+' '+p(-97,-8)
 ].join(' ');
 const fringe=[];
 for(let i=0;i<16;i++){
 const t=i/15,x=-29-73*t,y=-10-6*Math.sin(t*Math.PI);
 fringe.push('M'+p(x,y)+' L'+p(x-1.5,y-2.4));
 }
 return {skin,veins,fringe:fringe.join(' '),shine:'M'+p(-15,-4)+' Q'+p(-44,-14)+' '+p(-80,-10)};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'gnat-mouth','opacity',Math.min(1,a*8));set(p,'gnat-palps','transform','rotate('+n(a*9)+' 28 10)');}
function landing(t){
 const u=((t/4500)%1+1)%1;
 if(u<.17){const q=ease(u/.17);return {air:q,height:39*q,legAir:q};}
 if(u<.43)return {air:1,height:39+2*Math.sin((u-.17)/.26*Math.PI),legAir:1};
 if(u<.8){const q=ease((u-.43)/.37);return {air:1-.63*q,height:39*(1-q),legAir:1-ease((u-.43)/.27)};}
 return {air:.37*(1-ease((u-.8)/.2)),height:0,legAir:0};
}
// Individual gnat weaving in a small, irregular flight path.
function dart(t){const u=t/1000;return {x:11*Math.sin(u*2.7)+5*Math.sin(u*5.3+.8),y:4.5*Math.sin(u*3.2)+2*Math.cos(u*6.1),pitch:4.2*Math.cos(u*2.7)+2.5*Math.cos(u*5.3+.8)};}
function pose(p,mode,t,o={}){
 const still=!!o.still,land=mode==='land',fly=['fly','hover','dart','land'].includes(mode),walk=mode==='walk'&&!still;
 const f=land?(still?{air:.4,height:6,legAir:0}:landing(t)):{air:fly?(still?1:ease(t/310)):0,height:0,legAir:fly?(still?1:ease(t/310)):0};
 const air=clamp(o.air??f.air),legAir=clamp(o.air??f.legAir),cycle=o.cycle??t/850,phase=cycle*Math.PI*2;
 const beat=fly&&!still?Math.sin(t/34):0,lag=fly&&!still?Math.sin(t/34-.59):0;
 const groom=mode==='groom'?(still?.86:ease((1-Math.cos(t/630))*.5)):0;
 const bob=still?0:walk?-.48*Math.sin(phase*2)**2:.17*Math.sin(t/650);
 set(p,'gnat-body','transform','translate(0 '+n(bob)+')');
 set(p,'gnat-abdomen','transform','rotate('+n(air*6+(still?0:Math.sin(t/520)*(walk?2.6:1.4)))+' -23 -60)');
 set(p,'gnat-halteres','transform','rotate('+n(air*beat*3.5)+' -17 -60)');
 for(const side of ['far','near']){
 const q=wing(side,beat,lag,air,side==='near'?bob:0),id='gnat-wing-'+side;
 for(const k of ['skin','veins','fringe','shine'])set(p,id+'-'+k,'d',q[k]);
 set(p,id,'opacity',n((side==='far'?.66:.87)*(1-.22*air*Math.abs(beat))));
 }
 for(const l of legs){
 let fx=l.foot,fy=l.ground;
 if(walk){const q=g.UmtoMotion.stride(cycle+l.phase,.7,6.5,4.2);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(l.id.includes('front')&&groom>.01){const rub=still?0:Math.sin(t/101+(l.far?Math.PI:0))*3.8*groom;fx=mix(fx,57+(l.far?-6:0)+rub,groom);fy=mix(fy,-79+(l.far?-6:1)+rub*.7,groom);}
 const q=leg(l,fx,fy,bob,legAir),id='gnat-leg-'+l.id;
 for(const k of ['femur','tibia','tarsus']){set(p,id+'-'+k+'-edge','d',q[k]);set(p,id+'-'+k,'d',q[k]);}
 for(const k of ['joints','claws','hairs','light'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:Math.sin(t/670)*(walk?1.45:.8);
 set(p,'gnat-head','transform','translate(29 -67) rotate('+n(nod+groom*3)+' -9 3)');
 set(p,'gnat-antenna-near','transform','rotate('+n((still?0:Math.sin(t/200)*3.7)+groom*9)+' 19 -15)');
 set(p,'gnat-antenna-far','transform','rotate('+n((still?0:Math.sin(t/225+.65)*3.2)-groom*7)+' 8 -18)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.72*Math.sin(t/96)+.28*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??voice);return f;
}
function apply(p,r,m,t){
 const f=pose(p,m,t),a=f.air,d=dart(t);
 const x=m==='dart'?a*d.x:m==='fly'?a*10*Math.sin(t/540):m==='hover'?a*2.4*Math.sin(t/340):0;
 const y=m==='land'?-f.height:a*(-28+(m==='dart'?d.y:m==='fly'?4*Math.cos(t/460):1.7*Math.cos(t/390)));
 const pitch=m==='dart'?a*d.pitch:m==='fly'?a*3.8*Math.cos(t/540):0;
 r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(pitch)+' 0 -60)');
}
g.UmtoGnat=Object.freeze({pose,mouth,landing,dart,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.gnat=apply;
})(globalThis);

// Cicada: six articulated legs, two pairs of veined wings and abdominal tymbal movement.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v));
const legs=[{"id":"rear-far","x":-9,"y":-49,"kx":-42,"ky":-31,"fx":-54,"fy":-5,"far":true,"phase":0.5},{"id":"middle-far","x":9,"y":-48,"kx":-3,"ky":-29,"fx":-8,"fy":-5,"far":true,"phase":0},{"id":"front-far","x":25,"y":-47,"kx":43,"ky":-28,"fx":48,"fy":-5,"far":true,"phase":0.5},{"id":"rear-near","x":-10,"y":-38,"kx":-35,"ky":-22,"fx":-46,"fy":0,"far":false,"phase":0},{"id":"middle-near","x":9,"y":-36,"kx":1,"ky":-18,"fx":-6,"fy":0,"far":false,"phase":0.5},{"id":"front-near","x":26,"y":-36,"kx":44,"ky":-21,"fx":53,"fy":0,"far":false,"phase":0}];
function legShape(l,fx=l.fx,fy=l.fy,tuck=0){
 const k=l.far?.78:1,x=l.x,y=l.y,dx=fx-l.fx;
 const kx=mix(l.kx+dx*.38,x-8,tuck),ky=mix(l.ky+(fy-l.fy)*.5,y+6,tuck);
 const skin='M'+xy(x-5.5*k,y-5*k)+' Q'+xy(x-9*k,y+4*k)+' '+xy(kx-4.4*k,ky)+' Q'+xy(kx-3*k,ky+5*k)+' '+xy(fx-2.5*k,fy-5*k)+' L'+xy(fx-3*k,fy-1*k)+' Q'+xy(fx-2*k,fy+1*k)+' '+xy(fx+6*k,fy)+' Q'+xy(fx+8*k,fy-2*k)+' '+xy(fx+3*k,fy-3*k)+' Q'+xy(fx+1*k,fy-9*k)+' '+xy(kx+4*k,ky-3*k)+' Q'+xy(x+6*k,y+5*k)+' '+xy(x+5*k,y-5*k)+' Q'+xy(x,y-11*k)+' '+xy(x-5.5*k,y-5*k)+'Z';
 return{skin,joint:'M'+xy(kx-2.8*k,ky)+' Q'+xy(kx,ky+3*k)+' '+xy(kx+2.8*k,ky),light:'M'+xy(x-2*k,y-3*k)+' Q'+xy(kx-1*k,ky-3*k)+' '+xy(kx-1*k,ky)+' L'+xy(fx-.8*k,fy-6*k),claws:'M'+xy(fx+3*k,fy-1*k)+' Q'+xy(fx+8*k,fy+1*k)+' '+xy(fx+9*k,fy-1*k)};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){a=clamp(a||0);set(p,'cicada-mouth-open','d','M5 15Q13 20 21 14Q23 '+n(23+a*3)+' 13 '+n(25+a*3)+' Q6 '+n(24+a*3)+' 5 15Z');set(p,'cicada-mouth-open','opacity',clamp(a*8));set(p,'cicada-smile','opacity',1-clamp(a*8));}
function pose(p,mode,t,o={}){
 const still=!!o.still,flight=mode==='fly'||mode==='hover'||mode==='land',walking=mode==='walk'&&!still,cycle=o.cycle??t/1150,phase=cycle*Math.PI*2;
 const land=mode==='land'?(still?1:ease(t/1250)):0,air=flight?1-land:0,rest=mode==='rest'||mode==='sleep'?(still?1:ease(t/850)):0;
 const chirp=mode==='sing'?(still?.65:Math.pow(.5+.5*Math.sin(t/340),2)):0;
 const bob=rest*4+(still?0:walking?-.6*Math.sin(phase*2)**2:air*(-23+3.5*Math.sin(t/150))+.23*Math.sin(t/720));
 set(p,'cicada-assembly','transform','translate(0 '+n(bob)+')');
 for(const l of legs){let fx=l.fx,fy=l.fy;if(walking){const q=g.UmtoMotion.stride(cycle+l.phase,.69,7,4.4);fx+=(o.direction??1)*q.x;fy-=q.lift;}fx=mix(fx,l.x-9,air*.8);fy=mix(fy,l.y+15,air*.88);
 const v=legShape(l,fx,fy-(air?0:bob),air*.85),id='cicada-'+l.id;for(const k of ['skin','joint','light','claws'])set(p,id+'-'+k,'d',v[k]);}
 for(const far of [true,false])for(const hind of [true,false]){
 const side=far?'far':'near',type=hind?'hind':'fore',base=far?-8:4,flap=still?.6:Math.sin(t/(mode==='hover'?18:23)+(far?.35:0)+(hind?.28:0));
 const angle=base+air*((far?1:-1)*(47+32*flap)+(hind?(far?13:-13):0))+chirp*(still?0:1.1*Math.sin(t/23));
 const sy=(far?.80:1)*(1-air*.28*(1-Math.abs(flap))),sx=far?.8:1;
 set(p,'cicada-'+type+'-'+side,'transform','translate(6 -76) rotate('+n(angle)+') scale('+n(sx)+' '+n(sy)+')');
 }
 const buzz=still?0:chirp*Math.sin(t/21)*.022;
 set(p,'cicada-abdomen','transform','translate(-3 -63) scale(1 '+n(1+buzz)+') translate(3 63)');
 set(p,'cicada-tymbal','transform','translate(-15 -42) scale('+n(1+chirp*.10*(still?1:Math.sin(t/18)))+' 1) translate(15 42)');
 const nod=still?0:Math.sin(t/760)*.7;
 set(p,'cicada-face','transform','translate(34 -70) rotate('+n(nod-air*6)+' -14 0)');
 const antenna=still?0:Math.sin(t/350)*(air?5:2.7);
 set(p,'cicada-antenna-left','transform','rotate('+n(antenna)+' -8 -29)');set(p,'cicada-antenna-right','transform','rotate('+n(-antenna)+' 26 -29)');
 const blink=mode==='sleep'&&rest>.65||(!still&&(t+1100)%4900>4720);
 set(p,'cicada-eyes','opacity',blink?0:1);set(p,'cicada-lids','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??voice);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoCicada=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.cicada=apply;
})(globalThis);

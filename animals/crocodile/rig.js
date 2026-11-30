// Crocodile: articulated scale bands, flexible swimming tail, grounded crawl and opening jaws.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v)),pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","x":-62,"y":-42,"foot":-82,"ground":-7,"far":true,"rear":true,"phase":0.5},{"id":"fore-far","x":61,"y":-43,"foot":75,"ground":-7,"far":true,"rear":false,"phase":0.25},{"id":"hind-near","x":-48,"y":-40,"foot":-65,"ground":0,"far":false,"rear":true,"phase":0},{"id":"fore-near","x":69,"y":-42,"foot":89,"ground":0,"far":false,"rear":false,"phase":0.75}];
function limb(l,fx=l.foot,fy=l.ground,tuck=0){
 const k=l.far?.83:1,x=l.x,y=l.y;
 const ex=mix(x+(l.rear?-18:13),fx-(l.rear?-4:10),.32)+tuck*(l.rear?-15:-18),ey=mix(y+16*k,fy-15*k,.45);
 const w=l.rear?15:12;
 const skin='M'+xy(x-w*k,y-9*k)+' C'+xy(x-(w+4)*k,y+3*k)+' '+xy(ex-11*k,ey-6*k)+' '+xy(ex-9*k,ey)+' Q'+xy(ex-7*k,ey+8*k)+' '+xy(fx-12*k,fy-5*k)+' Q'+xy(fx-17*k,fy-1*k)+' '+xy(fx-9*k,fy)+' L'+xy(fx+16*k,fy)+' Q'+xy(fx+22*k,fy-2*k)+' '+xy(fx+15*k,fy-6*k)+' Q'+xy(fx+7*k,fy-13*k)+' '+xy(ex+8*k,ey-5*k)+' C'+xy(ex+12*k,ey-13*k)+' '+xy(x+w*k,y-4*k)+' '+xy(x+w*k,y-12*k)+' Q'+xy(x,y-21*k)+' '+xy(x-w*k,y-9*k)+'Z';
 const claws=Array.from({length:3},(_,i)=>{const a=fx+(6+i*4.6)*k;return'M'+xy(a,fy-3*k)+' Q'+xy(a+5*k,fy-3*k)+' '+xy(a+6*k,fy-0.1*k)+' L'+xy(a,fy+.1*k)+'Z';}).join(' ');
 return {skin,claws,fold:'M'+xy(ex-6*k,ey-2*k)+' Q'+xy(ex,ey+4*k)+' '+xy(ex+6*k,ey-1*k),light:'M'+xy(x-6*k,y-4*k)+' Q'+xy(ex-3*k,ey-6*k)+' '+xy(ex-1*k,ey-2*k)+' Q'+xy(fx-4*k,fy-8*k)+' '+xy(fx+4*k,fy-6*k)};
}
function curve(p){return p.slice(1).map((q,i)=>{const a=p[i-1]||p[i],b=p[i],c=p[i+2]||q;return' C'+xy(b.x+(q.x-a.x)*.15,b.y+(q.y-a.y)*.15)+' '+xy(q.x-(c.x-b.x)*.15,q.y-(c.y-b.y)*.15)+' '+xy(q.x,q.y);}).join('');}
function tailShape(phase=0,amp=0){
 const at=t=>pt(-87-143*t+amp*.12*Math.sin(phase+t*5)*t,-48+34*t+amp*Math.sin(phase-t*5.2)*t*t);
 const edge=(t,u)=>{const q=at(t),p=at(Math.max(0,t-.007)),r=at(Math.min(1,t+.007)),dx=r.x-p.x,dy=r.y-p.y,h=Math.hypot(dx,dy)||1,w=24*(1-t)**1.2+1.2;return pt(q.x-dy/h*w*u,q.y+dx/h*w*u);};
 const s=q=>xy(q.x,q.y),a=[],b=[],line=[];
 for(let i=0;i<=22;i++){let t=i/22;a.push(edge(t,1));b.push(edge(t,-1));if(i<21)line.push(edge(t,.52));}
 const br=b.slice().reverse();
 const skin='M'+s(a[0])+curve(a)+' L'+s(br[0])+curve(br)+'Z';
 const bands=[],ridges=[];
 for(let i=0;i<10;i++){const t=.055+i*.084,t1=t+.046;bands.push('M'+s(edge(t,1.08))+' Q'+s(edge(t+.026,0))+' '+s(edge(t,-1.08))+' L'+s(edge(t1,-1.08))+' Q'+s(edge(t1+.024,0))+' '+s(edge(t1,1.08))+'Z');const a=edge(t,1),b=edge(t+.044,1);ridges.push('M'+s(a)+' L'+s(edge(t+.022,1.38))+' '+s(b)+'Z');}
 return{skin,bands:bands.join(' '),ridges:ridges.join(' '),light:'M'+s(line[0])+curve(line)};
}
const ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
function mouth(p,a){
 a=clamp(a||0);const angle=a*27,rad=angle*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
 const q=(x,y)=>xy(12+(x-12)*c-(y-10)*s,10+(x-12)*s+(y-10)*c);
 set(p,'crocodile-mouth-cavity','d','M13 10Q66 22 137 9 L'+q(138,22)+' Q'+q(86,33)+' '+q(45,31)+' Q'+q(23,27)+' 13 10Z');
 set(p,'crocodile-mouth-cavity','opacity',clamp(a*9));set(p,'crocodile-lower-jaw','transform','rotate('+n(angle)+' 12 10)');
 set(p,'crocodile-tongue','opacity',clamp((a-.3)*2));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,swim=mode==='swim',walk=(mode==='walk'||mode==='crawl')&&!still,run=mode==='run'&&!still,travel=walk||run;
 const cycle=o.cycle??t/(swim?1160:run?570:1450),phase=cycle*Math.PI*2;
 const rest=mode==='sleep'?(still?1:ease(t/1100)):0,bask=mode==='bask'?(still?1:ease(t/850)):0;
 const gape=mode==='gape'?(still?1:ease(t/620)):0,snap=mode==='snap'?(still?.8:Math.sin(Math.PI*clamp(((t%2400)-380)/950))**6):0;
 const tuck=swim?(still?1:.85+.15*Math.sin(phase)):0;
 const bob=rest*7+(still?0:swim?2*Math.sin(phase*.5):travel?-(run?2.6:.75)*Math.sin(phase*2)**2:.25*Math.sin(t/850));
 set(p,'crocodile-assembly','transform','translate(0 '+n(bob)+')');
 const tail=tailShape(phase,still?0:swim?15:travel?run?9:5:2.1);
 for(const k of ['skin','bands','ridges','light'])set(p,'crocodile-tail-'+k,'d',tail[k]);set(p,'crocodile-tail-clip-shape','d',tail.skin);
 for(const l of legs){let fx=l.foot,fy=l.ground;
 if(travel){const q=g.UmtoMotion.stride(cycle+l.phase,run?.48:.75,run?15:8,run?9:4);fx+=(o.direction??1)*q.x;fy-=q.lift;}
 if(swim){fx-=tuck*(l.rear?6:17);fy-=tuck*17+(still?0:2*Math.sin(phase+l.phase*6.283));}
 if(rest){fx+=rest*(l.rear?-6:8);}
 const v=limb(l,fx,fy-bob,tuck+rest*.25),id='crocodile-'+l.id;
 for(const k of ['skin','claws','fold','light'])set(p,id+'-'+k,'d',v[k]);
 }
 const tilt=-gape*6-snap*7-bask*3+rest*6+(still?0:swim?Math.sin(phase)*1.8:travel?Math.sin(phase)*1.4:Math.sin(t/1000)*.6);
 set(p,'crocodile-head','transform','translate('+xy(65+snap*6,-49+rest*5-gape*2)+') rotate('+n(tilt)+' -15 0)');
 const blink=rest>.65||(!still&&(t+1200)%4700>4515);
 for(const suffix of ['','-far']){set(p,'crocodile-eye'+suffix,'opacity',blink?0:1);set(p,'crocodile-lid'+suffix,'opacity',blink?1:0);}
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1)*.46:mode==='hiss'?Math.max(0,Math.sin(t/220))*.45:0;
 mouth(p,o.opening??Math.max(voice,gape,snap,bask*.18));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoCrocodile=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.crocodile=apply;
})(globalThis);

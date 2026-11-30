// Domestic rooster: grounded alternating steps, articulated neck, beak, wing and sickle-tail follow-through.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far","x":-5,"y":-62,"rest":-10,"ground":-3,"phase":0.5,"far":true},{"id":"near","x":16,"y":-58,"rest":18,"ground":0,"phase":0,"far":false}];
function legGeometry(l,fx=l.rest,fy=l.ground,bob=0){
 const k=l.far?.80:1,dx=fx-l.rest,ky=mix(l.y+bob,fy,.51),kx=l.x-8+dx*.48,ankle=fy-4.5*k;
 const skin="M"+xy(l.x,l.y+bob)+" Q"+xy(kx+4,ky-8)+" "+xy(kx,ky)+" Q"+xy(fx-4,ky+9)+" "+xy(fx,ankle);
 const toes=[
 "M"+xy(fx,ankle)+" Q"+xy(fx+9*k,fy-3*k)+" "+xy(fx+23*k,fy-1.8*k),
 "M"+xy(fx,ankle)+" Q"+xy(fx+6*k,fy-.9*k)+" "+xy(fx+14*k,fy),
 "M"+xy(fx,ankle)+" Q"+xy(fx+9*k,fy-6*k)+" "+xy(fx+17*k,fy-7*k),
 "M"+xy(fx,ankle)+" Q"+xy(fx-8*k,fy-2*k)+" "+xy(fx-12*k,fy-1*k)
 ].join(" ");
 const claws="M"+xy(fx+22*k,fy-1.8*k)+" Q"+xy(fx+27*k,fy-3.8*k)+" "+xy(fx+27*k,fy+.1*k)+" L"+xy(fx+24*k,fy-.1*k)+"Z M"+xy(fx+13*k,fy-.5*k)+" Q"+xy(fx+17.5*k,fy-1.1*k)+" "+xy(fx+18*k,fy+1*k)+"Z M"+xy(fx+16*k,fy-7*k)+" Q"+xy(fx+20*k,fy-8.6*k)+" "+xy(fx+21*k,fy-5.8*k)+"Z M"+xy(fx-12*k,fy-1*k)+" Q"+xy(fx-16*k,fy-2*k)+" "+xy(fx-16*k,fy+.8*k)+"Z";
 const sy=mix(ky,ankle,.63),sx=mix(kx,fx,.63);
 const spur="M"+xy(sx-2.1*k,sy-2.8*k)+" Q"+xy(sx-9*k,sy-5.2*k)+" "+xy(sx-11*k,sy-10*k)+" Q"+xy(sx-11*k,sy-1*k)+" "+xy(sx,sy+2*k)+"Z";
 let scales="";
 for(let j=0;j<4;j++){
  const t=.22+j*.18,x=mix(kx,fx,t),y=mix(ky,ankle,t);
  scales+="M"+xy(x-2.4*k,y)+" Q"+xy(x,y+1.1*k)+" "+xy(x+2.4*k,y+.25*k)+" ";
 }
 return {skin,toes,claws,spur,scales};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,opening){
 const a=clamp(opening||0),d=13*a;
 set(p,'rooster-beak-cavity','d','M78-138L97-134Q92 '+n(-128+d)+' 79 '+n(-129+d*.5)+'Z');
 set(p,'rooster-beak-cavity','opacity',Math.min(1,a*8));
 set(p,'rooster-lower-beak','transform','rotate('+n(a*30)+' 78 -136)');
 set(p,'rooster-wattles','transform','rotate('+n(a*5)+' 72 -128)');
}
function peckCycle(t){
 const u=((t%1)+1)%1;
 if(u<.36)return ease(u/.36);
 if(u<.54)return 1;
 return 1-ease((u-.54)/.46);
}
function pose(p,mode,t,o={}){
 const still=!!o.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,moving=run||walk;
 const cycle=o.cycle??t/(run?540:1220),phase=cycle*Math.PI*2,weight=still?0:o.weight??1;
 const peck=clamp(o.peck??(mode==='peck'?(still?1:peckCycle(t/1550)):0));
 const crow=clamp(o.crow??(mode==='crow'?(still?1:Math.sin(Math.PI*Math.min(1,(t%5100)/3900))**2):0));
 const flap=mode==='flap'&&!still?Math.sin(t/125)**2:0;
 const bob=still?0:moving?-(run?2.25:.95)*Math.sin(phase)**2*weight:.23*Math.sin(t/780),drop=bob+peck*2-crow*1.5;
 set(p,'rooster-body-assembly','transform','translate(0 '+n(drop)+')');
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(moving&&weight){
   const s=g.UmtoMotion.stride(cycle+l.phase,run?.48:.69,run?16:8.5,run?10:4.5);
   x+=(o.direction??1)*s.x*weight;y-=s.lift*weight;
  }
  const q=legGeometry(l,x,y,drop),id='rooster-leg-'+l.id;
  for(const k of ['edge','skin'])set(p,id+'-'+k,'d',q.skin+' '+q.toes);
  for(const k of ['claws','spur','scales'])set(p,id+'-'+k,'d',q[k]);
 }
 const nod=still?0:moving?Math.sin(phase)*2.3*weight:.65*Math.sin(t/850);
 // With the neck pivot deep in the breast, the tip reaches ground at ~86 degrees.
 const bend=85*peck-14*crow+nod*(1-peck);
 set(p,'rooster-neck','transform','rotate('+n(bend)+' 26 -79)');
 set(p,'rooster-wing','transform','rotate('+n(-36*flap+(moving?Math.sin(phase)*1.5:0))+' 22 -84) scale(1 '+n(1+.32*flap)+') translate(0 '+n(24*flap)+')');
 set(p,'rooster-tail','transform','rotate('+n(-peck*6+crow*7+(still?0:Math.sin(t/(run?230:610))*(moving?2.2:1)))+' -53 -87)');
 for(let i=0;i<7;i++)set(p,'rooster-tail-feather-'+i,'transform','rotate('+n(still?0:Math.sin(t/420-i*.52)*(moving?1.1:.3))+' -53 -87)');
 set(p,'rooster-comb','transform','rotate('+n(still?0:Math.sin(t/(run?170:540))*(moving?2: .55))+' 52 -150)');
 const blink=peck>.94||(!still&&(t+1100)%4250>4090);
 set(p,'rooster-eye','opacity',blink?0:1);set(p,'rooster-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.1):0;
 const open=o.opening??Math.max(speech,crow*(.8+.17*Math.sin(t/85)),peck>.86?.2*Math.max(0,Math.sin(t/58)):0);
 mouth(p,open);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoRooster=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.rooster=apply;
})(globalThis);

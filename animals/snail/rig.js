// Garden snail: continuous muscular foot, traveling waves, telescoping tentacles and shell retraction.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
function anatomy(phase=0,move=0,feed=0){
 const stretch=Math.sin(phase)*move,dx=6*stretch,tail=-116-5*stretch,hx=60+dx,hy=-28+feed*7;
 const p=(x,y)=>xy(x+dx*Math.max(0,(x-4)/65),y);
 const body='M'+xy(tail,-3)+' Q'+xy(tail-6,-7)+' '+xy(tail+3,-12)+' C-91-13-86-23-65-29 C-44-40-22-30-5-31 C'+p(12,-32)+' '+p(19,-51)+' '+p(41,-50)+' Q'+p(59,-52)+' '+xy(hx+14,hy-9)+' Q'+xy(hx+29,hy-2)+' '+xy(hx+26,hy+11)+' Q'+xy(hx+24,hy+22)+' '+xy(hx+9,hy+24)+' C'+xy(hx-6,-2)+' 25-1 6-1 Q-58 4 '+xy(tail,-3)+'Z';
 const foot='M'+xy(tail,-3)+' Q'+xy(tail-4,-7)+' '+xy(tail+8,-8)+' C-83-8-62-13-32-10 Q-7-12 17-10 Q'+xy(hx-4,-10)+' '+xy(hx+12,hy+12)+' Q'+xy(hx+25,hy+13)+' '+xy(hx+23,hy+19)+' Q'+xy(hx+12,hy+26)+' '+xy(hx-5,-1)+' Q-47 4 '+xy(tail,-3)+'Z';
 const highlight='M'+xy(tail+13,-10)+' Q-83-16-62-24 Q-41-34-19-29 Q0-27 12-38 Q'+p(26,-51)+' '+p(43,-46)+' Q'+p(59,-49)+' '+xy(hx+14,hy-10);
 const waves=[];
 for(let i=0;i<14;i++){
 const x=tail+11+i*12.3,offset=move*2.8*Math.sin(phase-i*.65);
 const y=-4-offset;
 waves.push('M'+xy(x,y-3)+' q5 '+n(2+offset)+' 9 1');
 }
 return {body,foot,highlight,waves:waves.join(' '),hx,hy,dx};
}
function stalk(side,hx,hy,phase=0,extension=1,look=0){
 const far=side==='far',k=far?.8:1;
 const sx=hx+(far?8:-16),sy=hy-(far?12:16);
 const ex=sx+(far?17:5)*extension+look*8*extension,ey=sy-(far?42:58)*extension;
 const cx=sx+(far?10:-7)*extension+Math.sin(phase+(far?1.2:0))*3.2*extension,cy=sy-(far?27:31)*extension;
 const q=t=>({x:(1-t)**2*sx+2*t*(1-t)*cx+t*t*ex,y:(1-t)**2*sy+2*t*(1-t)*cy+t*t*ey});
 const offset=(t,w)=>{const a=q(t),dx=2*((1-t)*(cx-sx)+t*(ex-cx)),dy=2*((1-t)*(cy-sy)+t*(ey-cy)),d=Math.hypot(dx,dy)||1;return xy(a.x-dy/d*w,a.y+dx/d*w);};
 const w=4.6*k;
 const skin='M'+offset(0,w)+' C'+offset(.24,w*.96)+' '+offset(.66,w*.65)+' '+offset(1,w*.63)+' Q'+xy(ex,ey-3*k)+' '+offset(1,-w*.63)+' C'+offset(.66,-w*.65)+' '+offset(.24,-w*.96)+' '+offset(0,-w)+'Z';
 const shine='M'+offset(.07,-w*.5)+' Q'+offset(.55,-w*.42)+' '+offset(.96,-w*.36);
 return {skin,shine,eye:'translate('+xy(ex,ey)+') scale('+n(k*(.55+.45*extension))+')'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){
 a=clamp(a||0);
 set(p,'snail-mouth-cavity','d','M4 10Q10 13 17 8Q16 '+n(17+4*a)+' 10 '+n(17+3*a)+' Q5 '+n(16+3*a)+' 4 10Z');
 set(p,'snail-mouth-cavity','opacity',Math.min(1,a*8));set(p,'snail-tongue','opacity',Math.max(0,a-.35)*.9);
 set(p,'snail-mouth','d','M4 10Q10 '+n(17+4*a)+' 17 8');
}
function withdrawal(mode,t,still){
 if(mode==='retract'||mode==='sleep')return still?1:ease(t/1200);
 if(mode==='emerge')return still?0:1-ease(t/1450);
 if(mode==='hide'){const u=((t/5200)%1+1)%1;if(u<.18)return 0;if(u<.4)return ease((u-.18)/.22);if(u<.69)return 1;return 1-ease((u-.69)/.31);}
 return 0;
}
function pose(p,mode,t,o={}){
 const still=!!o.still,hide=clamp(o.withdrawal??withdrawal(mode,t,still)),crawl=mode==='crawl'||mode==='walk',phase=o.phase??t/1900*Math.PI*2,move=crawl&&!still?1:0;
 const feeding=mode==='feed',feed=feeding?(still?.65:.56+.35*Math.sin(t/410)):0;
 const v=anatomy(phase,move,feed);
 for(const id of ['snail-body','snail-body-clip-shape'])set(p,id,'d',v.body);
 set(p,'snail-foot','d',v.foot);set(p,'snail-back-light','d',v.highlight);set(p,'snail-foot-waves','d',v.waves);
 set(p,'snail-skin-texture','transform','translate('+n(v.dx*.6)+' 0)');
 const stretch=ease((hide-.18)/.82),visible=1-ease((hide-.81)/.19);
 // Soft body contracts continuously toward the shell aperture, then disappears inside.
 set(p,'snail-animal','transform','translate(19 -29) scale('+n(1-.9*stretch)+' '+n(1-.84*stretch)+') translate(-19 29)');
 set(p,'snail-animal','opacity',n(visible));
 const shellX=move*2.5*Math.sin(phase-.46),shellY=move*.7*Math.cos(phase);
 set(p,'snail-shell-group','transform','translate('+xy(shellX,shellY)+') rotate('+n(move*1.35*Math.sin(phase-.7))+' -12 -20)');
 const extension=Math.max(.05,(1-ease(hide/.76))*(1-.1*feed));
 const look=still?0:.45*Math.sin(t/1120)+feed*.3;
 for(const side of ['far','near']){
 const d=stalk(side,v.hx,v.hy,still?0:t/780,extension,look),id='snail-'+side;
 set(p,id+'-stalk-skin','d',d.skin);set(p,id+'-stalk-light','d',d.shine);set(p,id+'-eye','transform',d.eye);
 const blink=hide>.52||(!still&&(t+1200)%4700>4530);
 set(p,id+'-pupil','opacity',blink?0:1);set(p,id+'-lid','opacity',blink?1:0);
 }
 set(p,'snail-face','transform','translate('+xy(v.hx,v.hy)+')');
 set(p,'snail-small-tentacle-near','transform','rotate('+n((still?0:4*Math.sin(t/340))+feed*10+hide*18)+' -2 -6) scale('+n(1-.68*hide)+' 1)');
 set(p,'snail-small-tentacle-far','transform','rotate('+n((still?0:3*Math.sin(t/390+.8))-feed*6-hide*11)+' 11 -10)');
 const voice=mode==='talk'?(still?.5:Math.pow(Math.max(0,.7*Math.sin(t/100)+.3*Math.sin(t/48)),1.1)):0;
 mouth(p,o.opening??Math.max(voice,feed*.55*Math.sin(t/110)**2));return hide;
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoSnail=Object.freeze({pose,mouth,withdrawal,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.snail=apply;
})(globalThis);

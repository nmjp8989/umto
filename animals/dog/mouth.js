// Shared canine mouth rig. Identical geometry in the studio and story playback.
(function(g){'use strict';
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0)),n=v=>+v.toFixed(3),xy=(x,y)=>n(x)+' '+n(y),smooth=v=>{const a=clamp(v);return a*a*(3-2*a)};
function apply(p,value,style='talk'){
 const a=clamp(value),wide=style==='bark'?1.08:style==='pant'?.90:1,open=a*wide;
 const tipX=96-9*open,tipY=9+24*open,midX=80-4*open,midY=19+20*open,nearX=61-1.5*open,nearY=21+11*open;
 const lower='C'+xy(nearX,nearY)+' '+xy(midX,midY)+' '+xy(tipX,tipY);
 const back='C'+xy(midX,midY)+' '+xy(nearX,nearY)+' 48 17';
 const outer='Q'+xy(98-8*open,20+25*open)+' '+xy(83-7*open,28+24*open)+' Q'+xy(65-3*open,35+17*open)+' '+xy(47,30+7*open)+' Q'+xy(39,26+3*open)+' 48 17';
 const set=(id,key,v)=>{if(p[id])p[id].setAttribute(key,String(v));};
 const shape=(id,d)=>set(id,'d',d),op=(id,v)=>set(id,'opacity',n(v));
 set('dog-jaw','transform','');
 shape('dog-open-mouth','M48 17C61 21 80 19 96 9 L'+xy(tipX,tipY)+' '+back+'Z');
 shape('dog-jaw','M48 17'+lower+' '+outer+'Z');
 shape('dog-jaw-outline','M'+xy(tipX,tipY)+' '+outer);
 op('dog-open-mouth',smooth(a/.12));
 const tongue=smooth((a-.23)/.38),tongueY=21+open*12,tx=80-4*open;
 shape('dog-tongue','M'+xy(57,tongueY-3)+' Q'+xy(67,tongueY-7)+' '+xy(tx,tongueY-4)+' Q'+xy(tx+6,tongueY)+' '+xy(tx,tongueY+3)+' Q'+xy(65,tongueY+5)+' '+xy(57,tongueY-3)+'Z');
 shape('dog-tongue-line','M'+xy(66,tongueY-1)+' Q'+xy(74,tongueY+1)+' '+xy(tx-1,tongueY));
 op('dog-tongue',tongue);op('dog-tongue-line',tongue*.65);
 op('dog-tooth',smooth((a-.36)/.32)*.84);
}
g.UmtoDogMouth=Object.freeze({apply});
})(globalThis);

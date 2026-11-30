// Shared hen leg geometry; preserve paired outline and fill, and grounded toes.
(function(g){'use strict';
const n=x=>+x.toFixed(3),xy=(x,y)=>n(x)+' '+n(y);
function drawLeg(paths,index,hip,x,y){
 const ky=hip.y+(y-hip.y)*.58,kx=hip.x+(x-hip.x)*.58+5;
 const d='M'+xy(hip.x,hip.y)+' Q'+xy(kx+3,ky-5)+' '+xy(kx,ky)+' L'+xy(x,y)+
   ' Q'+xy(x-5,y+3)+' '+xy(x-16,y+4)+' M'+xy(x,y)+' Q'+xy(x+1,y+7)+' '+xy(x-1,y+8)+
   ' M'+xy(x,y)+' Q'+xy(x+8,y+4)+' '+xy(x+12,y+5);
 for(const path of [paths[index*2],paths[index*2+1]]){path.removeAttribute('transform');path.setAttribute('d',d);}
}
function blink(parts,time,still=false){
 const t=(time+890)%4200,blink=!still&&t>4030;
 parts['chicken-eye'].setAttribute('opacity',blink?'0':'1');
 parts['chicken-lid'].setAttribute('opacity',blink?'1':'0');
}
g.UmtoHen=Object.freeze({drawLeg,blink});
})(globalThis);

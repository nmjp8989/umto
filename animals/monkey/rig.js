// Rhesus macaque anatomy: a single tapered silhouette per limb, not rigid segments.
(function(g){'use strict';
const n=v=>+v.toFixed(3),xy=p=>n(p.x)+' '+n(p.y),p=(x,y)=>({x,y}),add=(a,b,k)=>p(a.x+b.x*k,a.y+b.y*k),mix=(a,b,t)=>p(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
function normal(a,b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return p(-dy/l,dx/l);}
function limb(node,from,bend,to,groundedHand=false){
 const arm=node.hasAttribute('data-arm'),near=(node.dataset.arm??node.dataset.leg)==='near';
 const w0=arm?(near?8.8:8):(near?10.8:9.5),w1=arm?6.1:7.4,w2=arm?4.2:4.9;
 const a=normal(from,bend),b=normal(from,to),c=normal(bend,to);
 const L0=add(from,a,w0),R0=add(from,a,-w0),L1=add(bend,b,w1),R1=add(bend,b,-w1),L2=add(to,c,w2),R2=add(to,c,-w2);
 const l='M'+xy(L0)+' Q'+xy(add(mix(from,bend,.54),a,w0*.88))+' '+xy(L1)+' Q'+xy(add(mix(bend,to,.54),c,w1*.92))+' '+xy(L2);
 const r=' Q'+xy(add(mix(bend,to,.54),c,-w1*.92))+' '+xy(R1)+' Q'+xy(add(mix(from,bend,.54),a,-w0*.88))+' '+xy(R0);
 const skin=l+' L'+xy(R2)+r+' Q'+xy(from)+' '+xy(L0)+'Z';
 node.querySelector('[data-limb-skin]').setAttribute('d',skin);
 node.querySelector('[data-limb-shade]').setAttribute('d',skin);
 node.querySelector('[data-limb-edge]').setAttribute('d',l+' M'+xy(R2)+r);
 const end=node.querySelector('[data-paw],[data-foot]');
 end.setAttribute('transform','translate('+xy(to)+')'+(arm&&!groundedHand?' rotate('+n(Math.max(-55,Math.min(55,Math.atan2(-(to.x-bend.x),to.y-bend.y)*180/Math.PI)))+')':''));
}
function tail(root,beat,low=false){
 const x=low?-28:-17,y=low?-39:-26;
 const d='M'+x+' '+y+' C'+(x-19)+' '+(y+7)+' '+(x-36)+' '+(y+15)+' '+(x-53)+' '+n(y+8+beat*2)+' C'+(x-70)+' '+n(y+2+beat*2)+' '+(x-77)+' '+n(y-20+beat*3)+' '+n(x-70+beat*2)+' '+n(y-33+beat*3);
 for(const el of root.querySelectorAll('[data-tail],[data-tail-light]'))el.setAttribute('d',d);
}
function mouth(root,opening){
 const a=Math.max(0,Math.min(1,opening||0)),el=root.querySelector('[data-monkey-mouth]');
 if(!el)return;
 el.setAttribute('d',a>.04?'M-7-64 Q4-62 17-65 Q14 '+n(-61+6*a)+' 7 '+n(-59+6*a)+' Q-1 '+n(-58+5*a)+' -7-64Z':'M-7-64Q4-58 17-65');
 el.setAttribute('fill',a>.04?'#764743':'none');
 const lip=root.querySelector('[data-monkey-lower-lip]');
 if(lip)lip.setAttribute('d','M-1 '+n(-59+5*a)+' Q6 '+n(-57+6*a)+' 12 '+n(-60+5*a));
}
g.UmtoMacaque=Object.freeze({limb,tail,mouth});
})(globalThis);

// Rhesus macaque anatomy: a single tapered silhouette per limb, not rigid segments.
(function(g){'use strict';
const n=v=>+v.toFixed(3),xy=p=>n(p.x)+' '+n(p.y),p=(x,y)=>({x,y}),add=(a,b,k)=>p(a.x+b.x*k,a.y+b.y*k),mix=(a,b,t)=>p(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
function normal(a,b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return p(-dy/l,dx/l);}
function limb(node,from,bend,to){
 const arm=node.hasAttribute('data-arm'),near=(node.dataset.arm??node.dataset.leg)==='near';
 const w0=arm?(near?7.5:7):(near?9.1:8.4),w1=arm?5.3:6.6,w2=arm?3.7:4.4;
 const a=normal(from,bend),b=normal(from,to),c=normal(bend,to);
 const L0=add(from,a,w0),R0=add(from,a,-w0),L1=add(bend,b,w1),R1=add(bend,b,-w1),L2=add(to,c,w2),R2=add(to,c,-w2);
 const l='M'+xy(L0)+' Q'+xy(add(mix(from,bend,.54),a,w0*.88))+' '+xy(L1)+' Q'+xy(add(mix(bend,to,.54),c,w1*.92))+' '+xy(L2);
 const r=' Q'+xy(add(mix(bend,to,.54),c,-w1*.92))+' '+xy(R1)+' Q'+xy(add(mix(from,bend,.54),a,-w0*.88))+' '+xy(R0);
 node.querySelector('[data-limb-skin]').setAttribute('d',l+' L'+xy(R2)+r+' Q'+xy(from)+' '+xy(L0)+'Z');
 node.querySelector('[data-limb-edge]').setAttribute('d',l+' M'+xy(R2)+r);
 const end=node.querySelector('[data-paw],[data-foot]');
 end.setAttribute('transform','translate('+xy(to)+')'+(arm?' rotate('+n(Math.max(-55,Math.min(55,Math.atan2(-(to.x-bend.x),to.y-bend.y)*180/Math.PI)))+')':''));
}
function tail(root,beat){
 const d='M17 -27 C37 -20 52 -8 73 -12 Q92 -16 '+n(98+beat*3)+' '+n(-32+beat*4)+' Q'+n(105+beat*3)+' '+n(-48+beat*4)+' '+n(97+beat*4)+' '+n(-61+beat*3);
 for(const el of root.querySelectorAll('[data-tail],[data-tail-light]'))el.setAttribute('d',d);
}
function mouth(root,opening){
 const a=Math.max(0,Math.min(1,opening||0)),el=root.querySelector('[data-monkey-mouth]');
 if(!el)return;
 el.setAttribute('d','M-10 -63 Q0 -60 11 -63 Q0 '+n(-58+6*a)+' -10 -63Z');
 el.setAttribute('fill',a>.08?'#734745':'none');
 const lip=root.querySelector('[data-monkey-lower-lip]');
 if(lip)lip.setAttribute('d','M-7 '+n(-60+3*a)+' Q1 '+n(-57+6*a)+' 8 '+n(-60+3*a));
}
g.UmtoMacaque=Object.freeze({limb,tail,mouth});
})(globalThis);

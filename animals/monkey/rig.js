// Continuous macaque silhouette and tapered limb curves shared by the studio and Mission 022.
(function(g){'use strict';
const n=v=>+v.toFixed(2),p=(x,y)=>({x,y}),xy=q=>n(q.x)+' '+n(q.y),add=(a,b,k=1)=>p(a.x+k*b.x,a.y+k*b.y),sub=(a,b)=>p(a.x-b.x,a.y-b.y),mix=(a,b,t)=>p(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t),unit=v=>{const l=Math.hypot(v.x,v.y)||1;return p(v.x/l,v.y/l)},norm=v=>p(-v.y,v.x),len=v=>Math.hypot(v.x,v.y);
function shape(from,bend,to,arm,near){
 const d0=len(sub(bend,from)),d1=len(sub(to,bend)),u=unit(sub(bend,from)),v=unit(sub(to,bend)),sum=add(u,v),tangent=len(sum)>.12?unit(sum):unit(sub(to,from));
 const controls=[[from,add(from,u,d0*.34),add(bend,tangent,-d0*.3),bend],[bend,add(bend,tangent,d1*.3),add(to,v,-d1*.34),to]],widths=arm?[near?9.6:8.2,6.4,4.3]:[near?12:10.4,8,4.8],left=[],right=[];
 for(let j=0;j<2;j++)for(let i=j?1:0;i<=8;i++){
  const t=i/8,[a,b,c,d]=controls[j],q0=mix(a,b,t),q1=mix(b,c,t),q2=mix(c,d,t),r0=mix(q0,q1,t),r1=mix(q1,q2,t),center=mix(r0,r1,t),dv=sub(r1,r0),normal=norm(len(dv)>.0001?unit(dv):j?v:u),w=widths[j]+(widths[j+1]-widths[j])*(t*t*(3-2*t));
  left.push(add(center,normal,w));right.push(add(center,normal,-w));
 }
 function curve(a){return a.slice(1).map((v,i)=>{const q=a[i],before=a[i-1]||q,after=a[i+2]||v;return 'C'+xy(add(q,sub(v,before),1/6))+' '+xy(add(v,sub(q,after),1/6))+' '+xy(v)}).join('')}
 const r=right.slice().reverse(),skin='M'+xy(left[0])+curve(left)+'L'+xy(r[0])+curve(r)+'Q'+xy(from)+' '+xy(left[0])+'Z';
 // A small lower-limb crease, not a line across the shoulder or hip.
 const inside=left.slice(9,15),edge=near?'M'+xy(inside[0])+curve(inside):'M'+xy(left[0])+curve(left)+'L'+xy(r[0])+curve(r);
 return {skin,edge};
}
function tailPath(beat=0,travel=false,sit=false){
 const x=travel?-38:-17,y=travel?-43:sit?-22:-26;
 return 'M'+xy(p(x,y))+' C'+xy(p(x-21,y+10))+' '+xy(p(x-39,y+15))+' '+xy(p(x-56,y+6+beat*2))+' C'+xy(p(x-78,y-5+beat*2))+' '+xy(p(x-80,y-27+beat*3))+' '+xy(p(x-70,y-38+beat*3))+' Q'+xy(p(x-67,y-42+beat*3))+' '+xy(p(x-65,y-38+beat*3))+' C'+xy(p(x-74,y-24+beat*3))+' '+xy(p(x-68,y-7+beat*2))+' '+xy(p(x-53,y-1+beat*2))+' C'+xy(p(x-35,y+6))+' '+xy(p(x-17,y-3))+' '+xy(p(x-2,y-9))+'Z';
}
const upright="M -17 -67 C -31 -64 -36 -51 -32 -38 C -36 -24 -27 -12 -15 -9 Q 5 -3 22 -13 C 34 -21 35 -35 29 -49 Q 25 -63 13 -67 Q -2 -73 -17 -67 Z",walking="M -45 -49 C -49 -61 -33 -74 -15 -73 Q 5 -72 17 -76 Q 36 -79 45 -62 C 49 -50 39 -34 25 -31 Q 0 -22 -26 -30 C -43 -33 -48 -40 -45 -49 Z";
function limb(node,from,bend,to,groundedHand=false){
 const arm=node.hasAttribute('data-arm'),near=(node.dataset.arm??node.dataset.leg)==='near',q=shape(from,bend,to,arm,near);
 node.querySelector('[data-limb-skin]').setAttribute('d',q.skin);
 node.querySelector('[data-limb-edge]').setAttribute('d',q.edge);
 const hand=node.querySelector('[data-paw],[data-foot]');
 hand.setAttribute('transform','translate('+xy(to)+')'+(arm&&!groundedHand?' rotate('+n(Math.max(-55,Math.min(55,Math.atan2(-(to.x-bend.x),to.y-bend.y)*180/Math.PI)))+')':''));
}
function finish(root,travel=false,sit=false){
 let body=travel?walking:upright;
 if(sit){const rad=-3*Math.PI/180;body=body.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>xy(p(+x*Math.cos(rad)-(+y+30)*Math.sin(rad),-25+(+x)*Math.sin(rad)+(+y+30)*Math.cos(rad))));}
 const limbs=[...root.querySelectorAll('[data-arm="near"] [data-limb-skin],[data-leg="near"] [data-limb-skin]')].map(el=>el.getAttribute('d'));
 const combined=body+limbs.join('');
 // Stroke behind opaque fill merges all internal seams, with no fading mask.
 root.querySelector('[data-monkey-unified-outline]').setAttribute('d',combined);
 root.querySelector('[data-monkey-unified-surface]').setAttribute('d',combined);
 root.querySelector('[data-monkey-body]').setAttribute('transform',sit?'translate(0 5) rotate(-3 0 -30)':'');
 root.querySelector('[data-monkey-upright-detail]').setAttribute('opacity',travel?'0':'1');
 root.querySelector('[data-monkey-walk-detail]').setAttribute('opacity',travel?'1':'0');
}
function tail(root,beat,travel=false,sit=false){root.querySelector('[data-tail]').setAttribute('d',tailPath(beat,travel,sit));}
function mouth(root,opening){
 const a=Math.max(0,Math.min(1,opening||0)),el=root.querySelector('[data-monkey-mouth]');
 el.setAttribute('d',a>.04?'M5-65 Q17-63 31-66 Q27 '+n(-61+5*a)+' 18 '+n(-59+5*a)+' Q10 '+n(-59+4*a)+' 5-65Z':'M5-65Q17-60 31-66');
 el.setAttribute('fill',a>.04?'#764743':'none');
 root.querySelector('[data-monkey-lower-lip]').setAttribute('d','M11 '+n(-60+4*a)+' Q21 '+n(-57+5*a)+' 27 '+n(-61+4*a));
}
g.UmtoMacaque=Object.freeze({limb,finish,tail,mouth});
})(globalThis);

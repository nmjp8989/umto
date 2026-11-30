// Rhesus macaque anatomy: a single tapered silhouette per limb, not rigid segments.
(function(g){'use strict';
const n=v=>+v.toFixed(3),xy=p=>n(p.x)+' '+n(p.y),p=(x,y)=>({x,y}),add=(a,b,k)=>p(a.x+b.x*k,a.y+b.y*k),mix=(a,b,t)=>p(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
function normal(a,b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return p(-dy/l,dx/l);}
function armShape(from,bend,to,near){
 const point=(x,y)=>({x,y}),add=(a,b,k=1)=>point(a.x+b.x*k,a.y+b.y*k),sub=(a,b)=>point(a.x-b.x,a.y-b.y),unit=v=>{const l=Math.hypot(v.x,v.y)||1;return point(v.x/l,v.y/l)},norm=v=>point(-v.y,v.x),mix=(a,b,t)=>point(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t),n=v=>+v.toFixed(3),xy=v=>n(v.x)+' '+n(v.y),smooth=t=>t*t*(3-2*t);
 const d0=Math.hypot(bend.x-from.x,bend.y-from.y),d1=Math.hypot(to.x-bend.x,to.y-bend.y);
 const u=unit(sub(bend,from)),v=unit(sub(to,bend)),sum=add(u,v),tangent=Math.hypot(sum.x,sum.y)>.12?unit(sum):u;
 const controls=[[from,add(from,u,d0*.36),add(bend,tangent,-d0*.32),bend],[bend,add(bend,tangent,d1*.32),add(to,v,-d1*.36),to]];
 const widths=[near?9.4:8.7,6.8,4.35],left=[],right=[];
 for(let j=0;j<2;j++)for(let i=j?1:0;i<=10;i++){
  const t=i/10,[a,b,c,d]=controls[j],q0=mix(a,b,t),q1=mix(b,c,t),q2=mix(c,d,t),r0=mix(q0,q1,t),r1=mix(q1,q2,t),center=mix(r0,r1,t);
  const diff=sub(r1,r0),normal=norm(Math.hypot(diff.x,diff.y)>.0001?unit(diff):j?v:u);
  const w=widths[j]+(widths[j+1]-widths[j])*smooth(t);
  left.push(add(center,normal,w));right.push(add(center,normal,-w));
 }
 function curve(points){
  return points.slice(1).map((p,i)=>{const a=points[i],pre=points[i-1]||a,post=points[i+2]||p;
   return 'C'+xy(add(a,sub(p,pre),1/6))+' '+xy(add(p,sub(a,post),1/6))+' '+xy(p);
  }).join('');
 }
 const reverse=right.slice().reverse();
 const skin='M'+xy(left[0])+curve(left)+'L'+xy(reverse[0])+curve(reverse)+'Q'+xy(from)+' '+xy(left[0])+'Z';
 // Keep outline away from the actual shoulder socket.
 const trim=near?4:0,l=left.slice(trim),r=right.slice(trim);
 const edge='M'+xy(l[0])+curve(l)+'M'+xy(r[0])+curve(r);
 return {skin,edge};
}
// Blend the near shoulder only; the far shoulder is naturally hidden behind the torso.
const armMasks=new WeakMap();let armMaskSerial=0;
function blendShoulder(node,from,bend,to){
 let record=armMasks.get(node);
 if(!record){
  const svg=node.ownerSVGElement;
  if(!svg)return;
  const ns='http://www.w3.org/2000/svg',make=(tag,attrs)=>{const e=svg.ownerDocument.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;};
  let defs=Array.from(svg.children).find(el=>el.localName==='defs');
  if(!defs){defs=make('defs',{});svg.prepend(defs);}
  const id='macaque-shoulder-live-'+(++armMaskSerial);
  const gradient=make('radialGradient',{id:id+'-fade',gradientUnits:'userSpaceOnUse',r:12.5});
  gradient.append(make('stop',{offset:'.76','stop-color':'white','stop-opacity':0}),make('stop',{offset:1,'stop-color':'white','stop-opacity':1}));
  const mask=make('mask',{id,maskUnits:'userSpaceOnUse',maskContentUnits:'userSpaceOnUse',style:'mask-type:alpha'});
  const rect=make('rect',{fill:'url(#'+id+'-fade)'});mask.append(rect);defs.append(gradient,mask);
  for(const el of node.querySelectorAll(':scope > [data-limb-skin], :scope > [data-limb-shade], :scope > [data-limb-edge]'))el.setAttribute('mask','url(#'+id+')');
  record={gradient,mask,rect};armMasks.set(node,record);
 }
 const {gradient,mask,rect}=record;
 gradient.setAttribute('cx',from.x);gradient.setAttribute('cy',from.y);
 const x=Math.min(from.x,bend.x,to.x)-20,y=Math.min(from.y,bend.y,to.y)-20,width=Math.max(from.x,bend.x,to.x)+20-x,height=Math.max(from.y,bend.y,to.y)+20-y;
 for(const el of [mask,rect])for(const [k,v] of Object.entries({x,y,width,height}))el.setAttribute(k,v);
}

function limb(node,from,bend,to,groundedHand=false){
 const arm=node.hasAttribute('data-arm'),near=(node.dataset.arm??node.dataset.leg)==='near';
 if(arm){
  const shape=armShape(from,bend,to,near);
  node.querySelector('[data-limb-skin]').setAttribute('d',shape.skin);
  node.querySelector('[data-limb-shade]').setAttribute('d',shape.skin);
  node.querySelector('[data-limb-edge]').setAttribute('d',shape.edge);
  if(near)blendShoulder(node,from,bend,to);
  const hand=node.querySelector('[data-paw]');
  hand.setAttribute('transform','translate('+xy(to)+')'+(!groundedHand?' rotate('+n(Math.max(-55,Math.min(55,Math.atan2(-(to.x-bend.x),to.y-bend.y)*180/Math.PI)))+')':''));
  return;
 }
 const w0=near?10.8:9.5,w1=7.4,w2=4.9;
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

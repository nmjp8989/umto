// Long-bodied mustelid: articulated limb contours, flexing spine, paired bounds and curled rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>({x,y});
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-53,"y":-38,"rest":-47,"ground":-3,"walk":0.5,"bound":0.52,"restX":-25},{"id":"front-far","rear":false,"far":true,"x":39,"y":-42,"rest":43,"ground":-3,"walk":0.25,"bound":0.02,"restX":62},{"id":"hind-near","rear":true,"far":false,"x":-67,"y":-40,"rest":-61,"ground":0,"walk":0,"bound":0.5,"restX":-39},{"id":"front-near","rear":false,"far":false,"x":52,"y":-42,"rest":56,"ground":0,"walk":0.75,"bound":0,"restX":76}];
function spline(a){
 return a.slice(1).map((p,i)=>{const q=a[i],pre=a[i-1]||q,post=a[i+2]||p;
 return ' C'+xy(q.x+(p.x-pre.x)*.135,q.y+(p.y-pre.y)*.135)+' '+xy(p.x-(post.x-q.x)*.135,p.y-(post.y-q.y)*.135)+' '+xy(p.x,p.y)}).join('');
}
function anatomy(drop=0,arch=0,stretch=0){
 const x=v=>v*(1+stretch*.006),y=(v,a=0)=>v+drop-arch*a,P=(u,v,a=0)=>xy(x(u),y(v,a));
 const torso='M'+P(-83,-46)+' C'+P(-88,-61)+' '+P(-72,-70,.12)+' '+P(-51,-69,.35)+' C'+P(-33,-68,.8)+' '+P(-17,-65,1)+' '+P(2,-65,1)+' C'+P(24,-65,.8)+' '+P(39,-70,.24)+' '+P(57,-67)+' Q'+P(75,-63)+' '+P(76,-50)+' C'+P(79,-38)+' '+P(66,-30)+' '+P(52,-30)+' C'+P(32,-27,.45)+' '+P(12,-32,.87)+' '+P(-9,-32,.8)+' Q'+P(-35,-27,.4)+' '+P(-55,-28)+' C'+P(-73,-29)+' '+P(-82,-34)+' '+P(-83,-46)+'Z';
 const belly='M'+P(-77,-39)+' C'+P(-62,-31)+' '+P(-41,-38,.4)+' '+P(-26,-39,.65)+' Q'+P(-3,-43,.9)+' '+P(18,-40,.7)+' C'+P(40,-37,.28)+' '+P(56,-39)+' '+P(69,-48)+' Q'+P(76,-42)+' '+P(69,-32)+' Q'+P(53,-21)+' '+P(26,-27,.45)+' C'+P(9,-32,.87)+' '+P(-15,-33,.8)+' '+P(-37,-27,.4)+' Q'+P(-68,-20)+' '+P(-77,-39)+'Z';
 const back='M'+P(-76,-57)+' C'+P(-59,-72,.25)+' '+P(-35,-61,.7)+' '+P(-20,-62,1)+' Q'+P(6,-68,1)+' '+P(32,-65,.5)+' Q'+P(48,-70,.12)+' '+P(62,-62);
 const grain='M'+P(-75,-52)+' l7 -4 M'+P(-64,-58,.2)+' l7 -2 M'+P(-51,-56,.35)+' l8 1 M'+P(-34,-55,.7)+' l8 1 M'+P(-17,-55,1)+' l8 -.5 M'+P(2,-54,1)+' l8 -.7 M'+P(22,-55,.7)+' l7 -2 M'+P(39,-58,.24)+' l7 -2 M'+P(54,-57)+' l7 1';
 const hip='M'+P(-74,-46)+' Q'+P(-66,-57)+' '+P(-54,-53)+' Q'+P(-47,-49)+' '+P(-48,-42);
 return {torso,belly,back,grain,hip};
}
function limb(l,fx=l.rest,fy=l.ground,drop=0,stretch=0,rest=0){
 const k=l.far?.79:1,x=l.x*(1+stretch*.006),y=l.y+drop,dx=fx-l.rest,lift=l.ground-fy,px=mix(fx,l.restX,rest),py=fy;
 const a=l.rear?[
 {x,y,w:13.4*k},{x:x+9+dx*.14,y:mix(y,fy,.40),w:10.1*k},
 {x:x+13+dx*.42,y:mix(y,fy,.64),w:6.1*k},{x:fx-5,y:fy-8,w:4.4*k}
 ]:[
 {x,y,w:10.8*k},{x:x-4+dx*.2,y:mix(y,fy,.36),w:8.0*k},
 {x:x+3+dx*.42,y:mix(y,fy,.68),w:4.8*k},{x:fx-2,y:fy-8,w:4.3*k}
 ];
 const fold=l.rear?[{x,y},{x:x+9,y:py-20},{x:x+16,y:py-13},{x:px-5,y:py-8}]:[{x,y},{x:x-8,y:py-18},{x:px-18,y:py-10},{x:px-2,y:py-8}];
 const j=a.map((q,i)=>({x:mix(q.x,fold[i].x,rest),y:mix(q.y,fold[i].y,rest),w:q.w}));
 j.at(-1).x=px-(l.rear?5:2);j.at(-1).y=py-8;
 const side=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1;
 return pt(q.x+s*q.w*(i===j.length-1?1:vy/z),q.y-s*q.w*(i===j.length-1?0:vx/z));});
 const r=side(1),left=side(-1).reverse(),at=q=>xy(q.x,q.y),w=(l.rear?10:9)*k;
 const sole=' Q'+xy(px+w,py-6)+' '+xy(px+w,py-2)+' Q'+xy(px+w,py)+' '+xy(px+w-3*k,py)+' L'+xy(px-7*k,py)+' Q'+xy(px-9*k,py)+' '+xy(px-9*k,py-3)+' Q'+xy(px-9*k,py-6)+' '+at(left[0]);
 const skin='M'+at(r[0])+spline(r)+sole+spline(left)+' Q'+xy(x,y-8)+' '+at(r[0])+'Z';
 const toes=[2,5,7.6].map(v=>'M'+xy(px+v*k,py-.5)+' Q'+xy(px+(v+.5)*k,py-2)+' '+xy(px+(v-.4)*k,py-3.5)).join(' ');
 const crease='M'+xy(j[2].x-j[2].w*.64,j[2].y)+' Q'+xy(j[2].x,j[2].y+1.9)+' '+xy(j[2].x+j[2].w*.64,j[2].y);
 const shine='M'+xy(px-4*k,py-4)+' Q'+xy(px+1*k,py-5.5)+' '+xy(px+5.5*k,py-4);
 return {skin,toes,crease,shine};
}
function tailGeometry(drop=0,stretch=0,sway=0,rest=0){
 const root=pt(-76*(1+stretch*.006),-48+drop);
 const live=[root,pt(root.x-13,root.y+1),pt(root.x-25,root.y+6),pt(root.x-38,root.y+2+sway*3),pt(root.x-51,root.y-4+sway*4),pt(root.x-59,root.y-12+sway*5)];
 const curled=[root,pt(root.x-12,-22),pt(root.x-19,-9),pt(root.x-13,-6),pt(root.x+3,-5),pt(root.x+20,-7)];
 const c=live.map((p,i)=>pt(mix(p.x,curled[i].x,rest),mix(p.y,curled[i].y,rest)));
 const l=[],r=[];
 for(let i=0;i<c.length;i++){const q=c[i],a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,z=Math.hypot(vx,vy)||1,w=mix(7.5,1.8,i/(c.length-1));l.push(pt(q.x-vy/z*w,q.y+vx/z*w));r.push(pt(q.x+vy/z*w,q.y-vx/z*w));}
 const rev=r.slice().reverse(),tip=c.at(-1),prev=c.at(-2),dx=tip.x-prev.x,dy=tip.y-prev.y,len=Math.hypot(dx,dy)||1;
 return {skin:'M'+xy(l[0].x,l[0].y)+spline(l)+' Q'+xy(tip.x+dx/len*3,tip.y+dy/len*3)+' '+xy(rev[0].x,rev[0].y)+spline(rev)+'Z',highlight:'M'+xy(r[1].x,r[1].y)+spline(r.slice(1,5))};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const u=clamp(v);return u*u*(3-2*u);};
function mouth(p,opening){
 const a=clamp(opening||0),d=5.5*a;
 set(p,'weasel-cavity','d','M30 13Q43 18 52 11Q51 '+n(20+d)+' 42 '+n(21+d)+' Q35 '+n(20+d)+' 30 13Z');
 set(p,'weasel-cavity','opacity',Math.min(1,8*a));
 set(p,'weasel-jaw','d','M26 15Q39 '+n(21+d)+' 52 11Q53 '+n(21+d)+' 43 '+n(25+d)+' Q31 '+n(28+d)+' 26 21Z');
 set(p,'weasel-tooth','opacity',Math.max(0,(a-.45)*1.35));
}
function flight(cycle){
 const v=((cycle%1)+1)%1;
 for(const [a,b,h] of [[.36,.49,5],[.86,.99,5]])if(v>a&&v<b)return h*Math.sin(Math.PI*(v-a)/(b-a))**2;
 return 0;
}
function pose(p,mode,t,options={}){
 const still=!!options.still,run=mode==='run'&&!still,walk=mode==='walk'&&!still,moving=run||walk,cycle=options.cycle??t/(run?540:1250),phase=cycle*Math.PI*2;
 const rest=clamp(options.rest??(mode==='sleep'?(still?1:ease(t/1100)):0)),weight=still?0:(options.weight??1)*(1-rest);
 const breath=still?0:.22*Math.sin(t/800),bob=moving?-1.2*Math.sin(phase)**2*weight:breath,drop=17*rest+bob,arch=run?(4+4*Math.cos(phase))*weight:0,stretch=run?-Math.cos(phase)*5.2*weight:0;
 const b=anatomy(drop,arch,stretch),tt=tailGeometry(drop,stretch,still?0:Math.sin(t/(run?185:530)),rest);
 for(const id of ['weasel-torso','weasel-body-outline','weasel-clip-shape'])set(p,id,'d',b.torso);
 for(const [id,key] of [['weasel-belly','belly'],['weasel-back-light','back'],['weasel-fur-lines','grain'],['weasel-hip','hip']])set(p,id,'d',b[key]);
 set(p,'weasel-tail-skin','d',tt.skin);set(p,'weasel-tail-light','d',tt.highlight);
 for(const l of legs){
  let x=l.rest,y=l.ground;
  if(moving&&weight){
   const step=g.UmtoMotion.stride(cycle+(run?l.bound:l.walk),run?.36:.68,run?15:6.5,run?9:3.5);
   x+=(options.direction??1)*step.x*weight;y-=step.lift*weight;
  }
  const q=limb(l,x,y,drop,stretch,rest),id='weasel-'+l.id;
  for(const key of ['skin','toes','crease','shine'])set(p,id+'-'+key,'d',q[key]);
  if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:run?Math.sin(phase)*2.5*weight:walk?Math.sin(phase)*1.2*weight:.6*Math.sin(t/800);
 set(p,'weasel-head','transform','translate('+xy(64*(1+stretch*.006)+rest*5,-57+drop+rest*13)+') rotate('+n(nod+rest*10)+' -10 8)');
 set(p,'weasel-ear-near','transform','rotate('+n(-rest*9+(still?0:Math.sin(t/410)*1.65))+' -14 -15)');
 set(p,'weasel-ear-far','transform','rotate('+n(rest*7+(still?0:Math.sin(t/530)*1.1))+' 16 -14)');
 const blink=rest>.66||(!still&&(t+940)%4200>4020);
 set(p,'weasel-eye','opacity',blink?0:1);set(p,'weasel-lid','opacity',blink?1:0);
 const speech=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/96)+.3*Math.sin(t/47)),1.1):0;
 mouth(p,options.opening??speech);
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 '+n(m==='run'?-flight(t/540):0)+')');pose(p,m,t);}
g.UmtoWeasel=Object.freeze({pose,mouth,apply});
if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.weasel=apply;
})(globalThis);

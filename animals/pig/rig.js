// Dedicated pig rig: short articulated legs, distinct far/near silhouettes,
// planted stance heights, attached head/ears and a gently animated curled tail.
(()=>{'use strict';
const legs=[
 {id:'pig-hind-far',x:-47,y:-48,ground:-3,phase:.5,trot:.5,rear:true,far:true},
 {id:'pig-front-far',x:32,y:-49,ground:-3,phase:.25,trot:0,rear:false,far:true},
 {id:'pig-hind-near',x:-62,y:-49,ground:2,phase:0,trot:0,rear:true,far:false},
 {id:'pig-front-near',x:46,y:-50,ground:2,phase:.75,trot:.5,rear:false,far:false}
];
const n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function footAt(leg,mode,ms){
 if(mode!=='walk'&&mode!=='run')return {x:leg.x+(leg.rear?-2:2),y:leg.ground,stance:true};
 const run=mode==='run',cycle=run?540:1040,duty=run?.54:.65,stride=run?19:11.5,lift=run?11:6.8;
 const phase=((ms/cycle+(run?leg.trot:leg.phase))%1+1)%1;
 let dx,dy=0;
 if(phase<duty){dx=stride*(1-2*phase/duty);}
 else{const u=(phase-duty)/(1-duty),ease=u*u*(3-2*u);dx=stride*(2*ease-1);dy=-lift*Math.pow(Math.sin(Math.PI*u),1.65);}
 return {x:leg.x+(leg.rear?-2:2)+dx,y:leg.ground+dy,stance:phase<duty};
}
function legGeometry(leg,foot,bob){
 const x=leg.x,y=leg.y+bob,fx=foot.x,fy=foot.y-7;
 const kx=x+(fx-x)*.42+(leg.rear?5:-2),ky=y+(fy-y)*.49;
 const a=leg.rear?13:10,b=leg.far?5.5:6.7,hoof=leg.far?7:8;
 // Upper leg overlaps the trunk. Its visible side tapers into a flexible
 // curved hock/shin, never a pair of disconnected rotated blocks.
 const start=xy(x-a,y+3),top='M'+start+' Q'+xy(x-1,y-10)+' '+xy(x+a,y+3);
 const right='C'+xy(x+a+2,y+13)+' '+xy(kx+b+3,ky-4)+' '+xy(kx+b,ky)+' Q'+xy(fx+b,fy-9)+' '+xy(fx+hoof-1,fy+1);
 const base='Q'+xy(fx,fy+5)+' '+xy(fx-hoof+1,fy+1);
 const left='Q'+xy(fx-b,fy-10)+' '+xy(kx-b,ky)+' C'+xy(kx-b-2,ky-8)+' '+xy(x-a-2,y+15)+' '+start;
 return {surface:top+' '+right+' '+base+' '+left+' Z',
  edge:'M'+xy(x+a,y+3)+' '+right+' '+base+' '+left,
  hoof:'M'+xy(fx-hoof,fy-2)+' Q'+xy(fx,fy+1)+' '+xy(fx+hoof,fy-2)+' L'+xy(fx+hoof+1,foot.y-2)+' Q'+xy(fx+hoof+1,foot.y)+' '+xy(fx+hoof-2,foot.y)+' H'+n(fx-hoof+2)+' Q'+xy(fx-hoof-1,foot.y)+' '+xy(fx-hoof-1,foot.y-2)+' Z',
  split:'M'+xy(fx+1,fy+1)+' Q'+xy(fx+.3,foot.y-3)+' '+xy(fx+.6,foot.y-.8),
  fold:'M'+xy(kx-b*.7,ky+1)+' Q'+xy(kx,ky+4)+' '+xy(kx+b*.65,ky+2)};
}
function pose(mode,ms){
 const moving=mode==='walk'||mode==='run',run=mode==='run';
 const phase=ms/(run?540:1040)*Math.PI*2;
 const bob=moving?(run?1.7:0.9)*Math.cos(phase*2):.38*Math.sin(ms/450);
 const nod=moving?Math.sin(phase)*1.45:mode==='talk'?1.3*Math.sin(ms/230):Math.sin(ms/530)*.65;
 const speaking=mode==='talk',open=speaking?.16+.84*Math.pow(Math.max(0,Math.sin(ms/90)),.8):0;
 return {bob,nod,open,blink:(ms+1100)%3950>3800,ear:Math.sin(ms/260)*(moving?2.2:.8),tail:Math.sin(ms/180)*(moving?7:4.5),
  legs:legs.map(leg=>{const foot=footAt(leg,mode,ms);return {...leg,foot,...legGeometry(leg,foot,bob)};})};
}
function apply(p,root,mode,ms){
 const q=pose(mode,ms);
 const set=(id,k,v)=>{const e=p[id];if(!e)throw Error('Pig rig missing '+id);e.setAttribute(k,String(v));};
 for(const leg of q.legs){
  for(const k of ['surface','edge','hoof','split','fold'])set(leg.id+'-'+k,'d',leg[k]);
 }
 set('pig-trunk','transform','translate(0 '+n(q.bob)+')');
 set('pig-head','transform','translate(0 '+n(q.bob)+') rotate('+n(q.nod)+' 42 -69)');
 set('pig-tail','transform','translate(0 '+n(q.bob)+') rotate('+n(q.tail)+' -77 -72)');
 set('pig-ear-near','transform','rotate('+n(q.ear)+' 40 -96)');
 set('pig-ear-far','transform','rotate('+n(-q.ear*.65)+' 72 -99)');
 set('pig-eye','opacity',q.blink?0:1);
 set('pig-lid','opacity',q.blink?1:0);
 set('pig-mouth-closed','opacity',q.open>0?0:1);
 set('pig-mouth-open','opacity',q.open>0?1:0);
 // Lower jaw pivots at the back of the cheek, with a matching aperture.
 const a=q.open,lip=5*a;
 set('pig-mouth-aperture','d','M60 -56 Q74 -49 90 -59 Q87 '+n(-53+lip)+' 80 '+n(-49+lip)+' Q68 '+n(-46+lip)+' 60 -56Z');
 set('pig-jaw','transform','rotate('+n(10*a)+' 60 -56)');
 set('pig-mouth-tongue','opacity',a>.46?1:0);
}
window.UmtoAnimalRigs.pig=apply;
// Export the deterministic pose function for lightweight checks and other scenes.
window.UmtoPigRig=Object.freeze({pose,apply});
})();

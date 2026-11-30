// Shared waterfowl locomotion, with distinct duck and swan proportions.
// Each species owns its source SVG and attachment points.
(()=>{'use strict';
const configs={
 duck:{root:[-8,-55],width:88,far:.76,head:[37,-63],tail:[-59,-46],footX:[-12,8],footY:-30,step:9,lift:6,cycle:720,flap:430},
 swan:{root:[-10,-60],width:135,far:.74,head:[27,-70],tail:[-70,-50],footX:[-12,10],footY:-34,step:8,lift:5.4,cycle:980,flap:820}
};
const n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y),smooth=u=>u*u*(3-2*u);
function foot(c,side,mode,t,bob){
 const near=side==='near',x=c.footX[near?1:0],ground=near?1:-3;
 let dx=0,lift=0,stance=true;
 if(mode==='walk'){
  const phase=((t/c.cycle+(near?0:.5))%1+1)%1,duty=.64;
  stance=phase<duty;
  if(stance)dx=c.step*(1-2*phase/duty);
  else{const u=(phase-duty)/(1-duty);dx=c.step*(2*smooth(u)-1);lift=c.lift*Math.pow(Math.sin(Math.PI*u),1.6);}
 }
 const fx=x+dx,fy=ground-lift,ank=fy-6,kx=x-3+dx*.45,ky=(c.footY+bob+ank)*.5;
 const skin='M'+xy(x-4,c.footY+bob)+' Q'+xy(kx-4,ky-5)+' '+xy(fx-3,ank)+' L'+xy(fx+4,ank)+' Q'+xy(kx+3,ky-4)+' '+xy(x+4,c.footY+bob)+' Z';
 // The front toes are joined by a curved web, not separate sticks.
 const web='M'+xy(fx-3,ank-1)+' Q'+xy(fx-7,ank+2)+' '+xy(fx-10,fy-1)+' Q'+xy(fx-9,fy+1)+' '+xy(fx-5,fy)+' Q'+xy(fx-1,fy-1)+' '+xy(fx+2,fy)+' Q'+xy(fx+6,fy-1)+' '+xy(fx+11,fy)+' Q'+xy(fx+14,fy-1)+' '+xy(fx+10,fy-4)+' L'+xy(fx+4,ank-1)+' Z';
 const ridges='M'+xy(fx,ank+1)+' Q'+xy(fx-2,fy-3)+' '+xy(fx-5,fy-.5)+' M'+xy(fx+2,ank+1)+' Q'+xy(fx+5,fy-3)+' '+xy(fx+7,fy-.5)+' M'+xy(fx-3,ank-6)+' L'+xy(fx+3,ank-5);
 return {side,x,ground,fy,stance,skin,web,ridges};
}
function wing(c,side,mode,t){
 const far=side==='far',phase=t/c.flap*2*Math.PI,flap=mode==='fly'?Math.sin(phase):0,lag=mode==='fly'?Math.sin(phase-.5):0;
 const [rx,ry]=c.root,sign=far?1:-1,scale=c.width/100*(far?c.far:1),a=-.45-flap*(c.width>100?.87:1.04),cos=Math.cos(a),sin=Math.sin(a);
 function p(u,v){const x=u*scale,y=(v+Math.pow(Math.max(0,u-45)/90,2)*lag*11)*scale*(far?.78:1);return xy(rx+(far?9:0)+sign*(cos*x-sin*y),ry+sin*x+cos*y);}
 const feathers=[];
 for(let i=0;i<8;i++){
  const u=39+i*6.7,base=12-i*1.7,tip=76+i*5.7,y=38-i*5;
  feathers.push({d:'M'+p(u-5,base)+' C'+p(u+10,base-7)+' '+p(tip-10,y-5)+' '+p(tip,y)+' Q'+p(tip+5,y+6)+' '+p(tip-3,y+9)+' C'+p(tip-16,y+10)+' '+p(u-8,base+19)+' '+p(u-5,base)+' Z',
  shaft:'M'+p(u,base+6)+' Q'+p((u+tip)/2,y+2)+' '+p(tip-4,y+5)});
 }
 return {feathers,cover:'M'+p(0,-5)+' C'+p(24,-19)+' '+p(51,-23)+' '+p(73,-17)+' Q'+p(88,-16)+' '+p(96,-6)+' Q'+p(78,5)+' '+p(63,11)+' C'+p(39,23)+' '+p(17,27)+' '+p(0,-5)+' Z',
 detail:'M'+p(8,-7)+' Q'+p(37,-19)+' '+p(66,-14)+' M'+p(20,4)+' Q'+p(45,-5)+' '+p(69,2)+' M'+p(34,13)+' Q'+p(54,6)+' '+p(79,-1)};
}
function pose(species,mode,t){
 const c=configs[species],fly=mode==='fly',swim=mode==='swim',walk=mode==='walk',phase=t/c.cycle*Math.PI*2;
 const bob=fly?-18+3*Math.cos(t/c.flap*2*Math.PI):swim?12+1.3*Math.sin(t/460):walk?1.45*Math.cos(2*phase):.40*Math.sin(t/530);
 const nod=walk?2.5*Math.sin(phase):swim?1.25*Math.sin(t/470):fly?-2+Math.sin(t/490):Math.sin(t/690)*.8;
 return {bob,nod,fly,swim,walk,tail:Math.sin(t/380)*(swim?2.7:walk?2:.8),fold:Math.sin(t/540)*(swim?.8:1),blink:(t+850)%3900>3750,
  mouth:mode==='talk'?Math.pow(Math.max(0,Math.sin(t/88)),.85):0,
  legs:['far','near'].map(s=>foot(c,s,mode,t,walk?bob:0)),near:wing(c,'near',mode,t),far:wing(c,'far',mode,t)};
}
function apply(species,parts,root,mode,t){
 const c=configs[species],p=pose(species,mode,t);
 const set=(id,k,v)=>{const el=parts[species+'-'+id];if(!el)throw Error('Missing '+species+' '+id);el.setAttribute(k,String(v));};
 for(const l of p.legs)for(const k of ['skin','web','ridges'])set('leg-'+l.side+'-'+k,'d',l[k]);
 set('feet','display',p.swim?'none':'inline');
 set('feet','transform',p.fly?'translate(-15 -36) rotate(-22 0 -20)':'');
 set('body-motion','transform','translate(0 '+n(p.bob)+')');
 set('tail','transform','rotate('+n(p.tail)+' '+c.tail.join(' ')+')');
 set('head','transform','rotate('+n(p.nod)+' '+c.head.join(' ')+')');
 set('folded-wing','display',p.fly?'none':'inline');
 set('folded-wing','transform','rotate('+n(p.fold)+' '+c.root.join(' ')+')');
 for(const side of ['near','far']){
  const w=p[side];set(side+'-flight','display',p.fly?'inline':'none');
  for(let i=0;i<w.feathers.length;i++){set(side+'-feather-'+i,'d',w.feathers[i].d);set(side+'-shaft-'+i,'d',w.feathers[i].shaft);}
  for(const k of ['cover','detail'])set(side+'-'+k,'d',w[k]);
 }
 set('eye','opacity',p.blink?0:1);set('lid','opacity',p.blink?1:0);
 const pivot=species==='duck'?'57 -80':'52 -145';
 set('lower-bill','transform','rotate('+n(p.mouth*(species==='duck'?19:13))+' '+pivot+')');
}
for(const species of Object.keys(configs))window.UmtoAnimalRigs[species]=(p,r,m,t)=>apply(species,p,r,m,t);
window.UmtoWaterfowlRig=Object.freeze({pose,apply});
})();

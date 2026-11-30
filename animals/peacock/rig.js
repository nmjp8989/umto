// Peacock: layered train with individual feathers, coordinated display and walk.
(()=>{'use strict';
const n=v=>Number(v.toFixed(3)),xy=(x,y)=>n(x)+' '+n(y),ease=x=>x*x*(3-2*x);
const feathers=[];
for(const [row,count,length,span] of [[0,17,153,166],[1,13,119,154],[2,9,83,142]]){
 for(let i=0;i<count;i++){
  const u=i/(count-1)*2-1;
  feathers.push({id:'peacock-feather-'+row+'-'+i,row,i,u,length:length*(1-.09*Math.abs(u)),angle:-13+u*span/2,closed:-99+u*(row===0?4:2.5)+row*2});
 }
}
function opening(mode,t){
 if(mode==='walk')return 0;
 if(mode==='display'){const q=((t%6500)+6500)%6500;return q<1300?ease(q/1300):q<4700?1:q<6000?1-ease((q-4700)/1300):0;}
 return 1;
}
function leg(side,mode,t,bob){
 const near=side==='near',x=near?19:3,ground=near?1:-3;
 let dx=0,lift=0,stance=true;
 if(mode==='walk'){const p=((t/930+(near?0:.5))%1+1)%1,duty=.64;stance=p<duty;
  if(stance)dx=9.5*(1-2*p/duty);else{const u=(p-duty)/(1-duty);dx=9.5*(2*ease(u)-1);lift=7*Math.pow(Math.sin(u*Math.PI),1.7);}
 }
 const fx=x+dx,fy=ground-lift,kx=x-5+dx*.4,ky=-18+bob*.5-lift*.3,top=-37+bob,ank=fy-5;
 return {side,x,ground,stance,fx,fy,
 skin:'M'+xy(x-3.4,top)+' Q'+xy(x-6,top+8)+' '+xy(kx-2.6,ky)+' Q'+xy(fx-2.5,ank-7)+' '+xy(fx-2.5,ank)+' L'+xy(fx+2.5,ank)+' Q'+xy(fx+3.3,ank-8)+' '+xy(kx+2.8,ky)+' Q'+xy(x+4,top+7)+' '+xy(x+3.5,top)+' Z',
 toes:'M'+xy(fx-2.5,ank)+' Q'+xy(fx-3,ank+1)+' '+xy(fx-10,fy-1)+' Q'+xy(fx-11,fy+1)+' '+xy(fx-7,fy)+' L'+xy(fx,fy-2)+' L'+xy(fx+7.2,fy)+' Q'+xy(fx+11,fy)+' '+xy(fx+9,fy-2)+' L'+xy(fx+3,fy-4)+' L'+xy(fx+2.5,ank)+' Z',
 scales:'M'+xy(fx-2.1,ank-10)+' L'+xy(fx+2.3,ank-9)+' M'+xy(fx-2.1,ank-6)+' L'+xy(fx+2.3,ank-5),
 claw:'M'+xy(fx+7,fy-.5)+' Q'+xy(fx+11,fy-.7)+' '+xy(fx+11.6,fy+1)+' M'+xy(fx-8,fy-.5)+' Q'+xy(fx-11,fy-.4)+' '+xy(fx-12,fy+1)};
}
function pose(mode,t){
 const open=opening(mode,t),walk=mode==='walk',wave=t/930*Math.PI*2,display=mode==='display';
 const bob=walk?1.1*Math.cos(wave*2):.35*Math.sin(t/590),neck=walk?1.8*Math.sin(wave):display?1.2*Math.sin(t/460):.55*Math.sin(t/630),sway=walk?1.4*Math.sin(wave):.45*Math.sin(t/700);
 return {open,bob,neck,blink:(t+870)%4090>3935,beak:mode==='talk'?13*Math.pow(Math.max(0,Math.sin(t/94)),.85):0,crest:Math.sin(t/320)*(walk?2:.8),wing:display?1.3*Math.sin(t/220)*open:Math.sin(t/710)*.45,
 feathers:feathers.map(f=>{const ripple=display?open*Math.sin(t/53+f.i*.67+f.row)*.68:open*Math.sin(t/380+f.i*.48)*.30;
  const angle=f.closed+(f.angle-f.closed)*open+sway+ripple,length=f.length*(.88+.12*open),width=(f.row===0?1.02:f.row===1?.93:.80)*(.76+.24*open);
  return {...f,angle,length,width,transform:'translate(-25 '+n(-45+bob)+') rotate('+n(angle)+') scale('+n(width)+' '+n(length/100)+')'};
 }),legs:['far','near'].map(side=>leg(side,mode,t,bob))};
}
function apply(parts,root,mode,t){
 const p=pose(mode,t),set=(id,k,v)=>{const el=parts[id];if(!el)throw Error('Peacock rig missing '+id);el.setAttribute(k,String(v));};
 for(const f of p.feathers)set(f.id,'transform',f.transform);
 for(const l of p.legs)for(const k of ['skin','toes','scales','claw'])set('peacock-leg-'+l.side+'-'+k,'d',l[k]);
 set('peacock-body','transform','translate(0 '+n(p.bob)+')');
 set('peacock-head','transform','rotate('+n(p.neck)+' 18 -95)');
 set('peacock-crest','transform','rotate('+n(p.crest)+' 23 -119)');
 set('peacock-wing','transform','rotate('+n(p.wing)+' -3 -48)');
 set('peacock-eye','opacity',p.blink?0:1);set('peacock-lid','opacity',p.blink?1:0);
 set('peacock-lower-beak','transform','rotate('+n(p.beak)+' 43 -107)');
}
window.UmtoAnimalRigs.peacock=apply;window.UmtoPeacockRig=Object.freeze({pose,apply});
})();

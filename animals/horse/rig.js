// Dedicated horse rig: continuous deforming limbs, four-beat walk, diagonal trot.
(()=>{'use strict';
const limbs=[
 {id:'horse-hind-far',x:-52,y:-98,rest:-54,ground:-4,phase:.5,trot:.5,rear:true,far:true},
 {id:'horse-front-far',x:38,y:-99,rest:40,ground:-4,phase:.25,trot:0,rear:false,far:true},
 {id:'horse-hind-near',x:-69,y:-101,rest:-70,ground:0,phase:0,trot:0,rear:true,far:false},
 {id:'horse-front-near',x:56,y:-101,rest:57,ground:0,phase:.75,trot:.5,rear:false,far:false}
];
const n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y),pt=p=>xy(p.x,p.y);
function footAt(l,mode,time){
 if(mode!=='walk'&&mode!=='run')return {x:l.rest,y:l.ground,stance:true,lift:0};
 const run=mode==='run',cycle=run?660:1300,duty=run?.46:.66,stride=run?26:17,height=run?23:12;
 const phase=((time/cycle+(run?l.trot:l.phase))%1+1)%1;
 if(phase<duty)return {x:l.rest+stride*(1-2*phase/duty),y:l.ground,stance:true,lift:0};
 const u=(phase-duty)/(1-duty),smooth=u*u*(3-2*u),lift=height*Math.pow(Math.sin(Math.PI*u),1.5);
 return {x:l.rest+stride*(2*smooth-1),y:l.ground-lift,stance:false,lift};
}
function curve(points){
 let d='';
 for(let i=0;i<points.length-1;i++){
  const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],e=points[Math.min(points.length-1,i+2)];
  d+=' C'+xy(b.x+(c.x-a.x)*.125,b.y+(c.y-a.y)*.125)+' '+xy(c.x-(e.x-b.x)*.125,c.y-(e.y-b.y)*.125)+' '+pt(c);
 }return d;
}
function legGeometry(l,foot,bob){
 const x=l.x,y=l.y+bob,dx=foot.x-l.rest,z=foot.lift,g=foot.y,k=l.far?.82:1;
 // Forward stifle, rearward hock and tapered cannon distinguish hind legs.
 const joints=l.rear?[
  {x,y,w:19*k},{x:x+13+dx*.22,y:y+21-z*.10,w:16*k},
  {x:x+16+dx*.42,y:-62+bob*.65-z*.22,w:10.5*k},
  {x:x-7+dx*.72-z*.19,y:-34+bob*.27-z*.53,w:5.9*k},
  {x:foot.x-2,y:g-12,w:4.7*k},{x:foot.x+1,y:g-7,w:5.3*k}
 ]:[
  {x,y,w:14*k},{x:x-5+dx*.25,y:y+28-z*.12,w:10.2*k},
  {x:x+dx*.68+z*.28,y:-40+bob*.35-z*.53,w:6.1*k},
  {x:foot.x-1.9,y:g-12,w:4.6*k},{x:foot.x+1,y:g-7,w:5.2*k}
 ];
 const edges=sign=>joints.map((p,i)=>{
  const a=joints[Math.max(0,i-1)],b=joints[Math.min(joints.length-1,i+1)];
  const vx=b.x-a.x,vy=b.y-a.y,len=Math.hypot(vx,vy)||1;
  const nx=i===joints.length-1?1:vy/len,ny=i===joints.length-1?0:-vx/len;
  return {x:p.x+sign*p.w*nx,y:p.y+sign*p.w*ny};
 });
 const right=edges(1),left=edges(-1).reverse(),last=right.at(-1),base=left[0];
 const edge='M'+pt(right[0])+curve(right)+' Q'+xy((last.x+base.x)/2,g-5)+' '+pt(base)+curve(left);
 const surface=edge+' Q'+xy(x,y-11)+' '+pt(right[0])+' Z';
 const hw=l.far?7.3:8.3,fx=foot.x;
 const hoof='M'+xy(fx-hw*.65,g-9)+' Q'+xy(fx+1,g-6.8)+' '+xy(fx+hw*.65,g-9)+' L'+xy(fx+hw+2,g-2)+' Q'+xy(fx+hw+2,g)+' '+xy(fx+hw-1,g)+' H'+n(fx-hw+1)+' Q'+xy(fx-hw-1,g)+' '+xy(fx-hw-1,g-2)+' Z';
 const j=joints[l.rear?3:2],fold='M'+xy(j.x-j.w*.75,j.y+1)+' Q'+xy(j.x,j.y+4)+' '+xy(j.x+j.w*.7,j.y+1);
 const sheen='M'+xy(fx-hw*.42,g-5.6)+' L'+xy(fx-hw*.52,g-2.8)+' M'+xy(fx-hw*.55,g-1.5)+' H'+n(fx+hw*.66);
 return {joints,surface,edge,hoof,fold,sheen};
}
function tailGeometry(sway,run){
 const end=-118+sway-(run?13:0),lift=run?10:0;
 return {surface:'M-90 -103 C-103 -104 -109 -94 -113 -80 C-120 -62 '+xy(end-15,-43-lift)+' '+xy(end-9,-27-lift)+' Q'+xy(end-4,-36-lift)+' '+xy(end-4,-40-lift)+' Q'+xy(end+3,-25-lift)+' '+xy(end+7,-20-lift)+' Q'+xy(end+10,-32-lift)+' '+xy(end+8,-42-lift)+' Q'+xy(end+16,-31-lift)+' '+xy(end+19,-30-lift)+' C'+xy(end+11,-45-lift)+' -96 -71 -97 -85 Q-96 -94 -86 -96Z',
 lines:'M-94 -100 C-109 -91 -105 -68 '+xy(end-3,-48-lift)+' Q'+xy(end-1,-41-lift)+' '+xy(end+1,-34-lift)+' M-91 -98 C-103 -88 -98 -67 '+xy(end+8,-44-lift),
 glint:'M-99 -95 C-108 -83 -108 -66 '+xy(end-8,-50-lift)};
}
function pose(mode,time){
 const run=mode==='run',moving=run||mode==='walk',phase=time/(run?660:1300)*Math.PI*2;
 const bob=moving?(run?2.7:1.1)*Math.cos(phase*2):.32*Math.sin(time/530);
 const nod=moving?Math.sin(phase)*(run?3.2:2):mode==='talk'?Math.sin(time/275)*1.3:Math.sin(time/680)*.7;
 const open=mode==='talk'?Math.pow(Math.max(0,Math.sin(time/92)),.85):0;
 return {bob,nod,open,blink:(time+1280)%4250>4100,ear:Math.sin(time/315)*(moving?2.1:.8),mane:Math.sin(time/(run?125:270))*(run?2.4:.9),tail:tailGeometry(Math.sin(time/(run?112:280))*(run?8:4),run),legs:limbs.map(l=>{const foot=footAt(l,mode,time);return {...l,foot,...legGeometry(l,foot,bob)};})};
}
function apply(parts,root,mode,time){
 const p=pose(mode,time),set=(id,k,v)=>{const e=parts[id];if(!e)throw Error('Horse rig missing '+id);e.setAttribute(k,String(v));};
 for(const l of p.legs)for(const k of ['surface','edge','hoof','fold','sheen'])set(l.id+'-'+k,'d',l[k]);
 for(const k of ['surface','lines','glint'])set('horse-tail-'+k,'d',p.tail[k]);
 set('horse-tail','transform','translate(0 '+n(p.bob)+')');
 set('horse-trunk','transform','translate(0 '+n(p.bob)+')');
 set('horse-mane-tips','transform','rotate('+n(p.mane)+' 43 -137)');
 set('horse-head','transform','translate(0 '+n(p.bob)+') rotate('+n(p.nod)+' 67 -139)');
 set('horse-ear-near','transform','rotate('+n(p.ear)+' 65 -158)');
 set('horse-ear-far','transform','rotate('+n(-p.ear*.67)+' 80 -159)');
 set('horse-eye','opacity',p.blink?0:1);set('horse-lid','opacity',p.blink?1:0);
 set('horse-mouth-closed','opacity',p.open>.04?0:1);set('horse-mouth-open','opacity',p.open>.04?1:0);
 const a=p.open*5.4;
 set('horse-mouth-aperture','d','M100 -115 Q110 -112 122 -116 Q118 '+n(-111+a)+' 111 '+n(-109+a)+' Q104 '+n(-110+a)+' 100 -115Z');
 set('horse-jaw','d','M100 -115 Q104 '+n(-110+a)+' 111 '+n(-109+a)+' Q118 '+n(-111+a)+' 122 -116 Q121 '+n(-107+a)+' 113 '+n(-106+a)+' Q106 '+n(-106+a)+' 100 -115Z');
}
window.UmtoAnimalRigs.horse=apply;window.UmtoHorseRig=Object.freeze({pose,apply});
})();

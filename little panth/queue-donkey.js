// Donkey: compact equine frame, distinct hock and knee geometry, single hooves.
(()=>{'use strict';
const limbs=[
 {id:'hind-far',x:-44,y:-78,rest:-46,ground:-4,phase:.5,trot:.5,rear:true,far:true},
 {id:'front-far',x:29,y:-79,rest:30,ground:-4,phase:.25,trot:0,rear:false,far:true},
 {id:'hind-near',x:-59,y:-81,rest:-60,ground:0,phase:0,trot:0,rear:true,far:false},
 {id:'front-near',x:43,y:-81,rest:44,ground:0,phase:.75,trot:.5,rear:false,far:false}];
const n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y),pt=p=>xy(p.x,p.y);
function foot(l,m,t){
 if(m!=='walk'&&m!=='run')return {x:l.rest,y:l.ground,stance:true,lift:0};
 const run=m==='run',duty=run?.49:.68,stride=run?18:12,phase=((t/(run?740:1350)+(run?l.trot:l.phase))%1+1)%1;
 if(phase<duty)return {x:l.rest+stride*(1-2*phase/duty),y:l.ground,stance:true,lift:0};
 const step=UmtoMotion.stride(phase,duty,stride,run?16:9),lift=step.lift;
 return {x:l.rest+step.x,y:l.ground-lift,stance:false,lift};
}
function curve(points){
 let d='';
 for(let i=0;i<points.length-1;i++){
 const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],e=points[Math.min(points.length-1,i+2)];
 d+=' C'+xy(b.x+(c.x-a.x)*.125,b.y+(c.y-a.y)*.125)+' '+xy(c.x-(e.x-b.x)*.125,c.y-(e.y-b.y)*.125)+' '+pt(c);
 }return d;
}
function geometry(l,f,bob){
 const x=l.x,y=l.y+bob,dx=f.x-l.rest,z=f.lift,g=f.y,k=l.far?.82:1;
 const joints=l.rear?[
 {x,y,w:15*k},{x:x+10+dx*.2,y:y+18-z*.1,w:12*k},{x:x+13+dx*.42,y:-49+bob*.6-z*.22,w:8.6*k},{x:x-5+dx*.7-z*.18,y:-28+bob*.25-z*.52,w:5.7*k},{x:f.x-1.5,y:g-11,w:4.7*k},{x:f.x+.5,y:g-7,w:5.2*k}
 ]:[{x,y,w:12*k},{x:x-4+dx*.25,y:y+24-z*.1,w:8.5*k},{x:x+dx*.65+z*.25,y:-34+bob*.35-z*.5,w:5.9*k},{x:f.x-1.5,y:g-11,w:4.7*k},{x:f.x+.5,y:g-7,w:5.1*k}];
 const side=s=>joints.map((p,i)=>{const a=joints[Math.max(0,i-1)],b=joints[Math.min(joints.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,len=Math.hypot(vx,vy)||1;return {x:p.x+s*p.w*(i===joints.length-1?1:vy/len),y:p.y+s*p.w*(i===joints.length-1?0:-vx/len)};});
 const r=side(1),a=side(-1).reverse(),edge='M'+pt(r[0])+curve(r)+' Q'+xy(f.x,g-5)+' '+pt(a[0])+curve(a),surface=edge+' Q'+xy(x,y-9)+' '+pt(r[0])+'Z';
 const hw=l.far?6.7:7.8,fx=f.x,hoof='M'+xy(fx-hw*.67,g-9)+' Q'+xy(fx,g-7)+' '+xy(fx+hw*.67,g-9)+' L'+xy(fx+hw+1,g-2)+' Q'+xy(fx+hw+1,g)+' '+xy(fx+hw-1,g)+' H'+n(fx-hw+1)+' Q'+xy(fx-hw-1,g)+' '+xy(fx-hw-1,g-2)+'Z';
 const j=joints[l.rear?3:2],fold='M'+xy(j.x-j.w*.7,j.y+1)+' Q'+xy(j.x,j.y+3)+' '+xy(j.x+j.w*.7,j.y+1);
 return {surface,edge,hoof,fold,joints};
}
function pose(mode,t,o={}){
 const run=mode==='run',moving=run||mode==='walk',phase=t/(run?740:1350)*Math.PI*2,bob=moving?(run?2:1)*Math.cos(phase*2):.35*Math.sin(t/510);
 return {bob,nod:moving?Math.sin(phase)*2:Math.sin(t/570)*.75,ears:Math.sin(t/410)*(moving?4:2),tail:Math.sin(t/300)*(moving?8:4),blink:(t+1130)%4100>3940,open:o.opening??(mode==='talk'?Math.pow(Math.max(0,Math.sin(t/95)),.85):0),legs:limbs.map(l=>{const f=o.feet?.[l.id]??foot(l,mode,t);return {...l,foot:f,...geometry(l,f,bob)};})};
}
function apply(parts,root,mode,t,o={}){
 const q=pose(mode,t,o),set=(id,k,v)=>{const e=parts['donkey-'+id];if(!e)throw Error('Donkey missing '+id);UmtoMotion.attr(e,k,v);};
 for(const l of q.legs)for(const k of ['surface','edge','hoof','fold'])set(l.id+'-'+k,'d',l[k]);
 set('trunk','transform','translate(0 '+n(q.bob)+')');set('head','transform','translate(0 '+n(q.bob)+') rotate('+n(q.nod)+' 51 -105)');
 set('ear-near','transform','rotate('+n(q.ears)+' 48 -130)');set('ear-far','transform','rotate('+n(-q.ears*.7)+' 66 -131)');
 set('tail','transform','translate(0 '+n(q.bob)+') rotate('+n(q.tail)+' -77 -84)');
 set('eye','opacity',q.blink?0:1);set('lid','opacity',q.blink?1:0);
 set('mouth-open','opacity',q.open>.05?1:0);set('mouth-closed','opacity',q.open>.05?0:1);
 set('jaw','transform','rotate('+n(q.open*12)+' 77 -86)');
}
window.UmtoAnimalRigs.donkey=apply;window.UmtoDonkeyRig={pose,apply};
})();

// Species-specific woodland animal locomotion. All moving limbs are continuous paths.
(()=>{'use strict';
const configs={
 bear:{cycle:1450,fast:710,stride:12,fastStride:21,lift:8,fastLift:14,bob:1.4,fastBob:2.4,head:[45,-90],tail:[-88,-69],ears:[[49,-119],[78,-123]],legs:[[-43,-68,-45,-4,.5,.5,1,1],[28,-72,28,-4,.25,0,0,1],[-64,-72,-66,0,0,0,1,0],[49,-75,49,0,.75,.5,0,0]]},
 deer:{cycle:1230,fast:610,stride:16,fastStride:25,lift:12,fastLift:23,bob:1.05,fastBob:2.5,head:[54,-143],tail:[-75,-105],ears:[[54,-166],[76,-166]],legs:[[-40,-98,-42,-4,.5,.5,1,1],[23,-100,24,-4,.25,0,0,1],[-58,-101,-59,0,0,0,1,0],[39,-102,40,0,.75,.5,0,0]]}
};
const names=['hind-far','front-far','hind-near','front-near'],n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y),pt=p=>xy(p.x,p.y),ease=u=>u*u*(3-2*u);
function foot(c,l,mode,t){
 if(mode!=='walk'&&mode!=='run')return {x:l.rest,y:l.ground,lift:0,stance:true};
 const run=mode==='run',duty=run?.48:.66,phase=((t/(run?c.fast:c.cycle)+(run?l.trot:l.phase))%1+1)%1,stride=run?c.fastStride:c.stride;
 if(phase<duty)return {x:l.rest+stride*(1-2*phase/duty),y:l.ground,lift:0,stance:true};
 const step=UmtoMotion.stride(phase,duty,stride,run?c.fastLift:c.lift),lift=step.lift;
 return {x:l.rest+step.x,y:l.ground-lift,lift,stance:false};
}
function curve(points){
 let d='';
 for(let i=0;i<points.length-1;i++){const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],e=points[Math.min(points.length-1,i+2)];d+=' C'+xy(b.x+(c.x-a.x)*.11,b.y+(c.y-a.y)*.11)+' '+xy(c.x-(e.x-b.x)*.11,c.y-(e.y-b.y)*.11)+' '+pt(c);}
 return d;
}
function geometry(species,l,f,bob){
 const bear=species==='bear',x=l.x,y=l.y+bob,z=f.lift,dx=f.x-l.rest,g=f.y,k=l.far?.80:1;
 const j=bear?(l.rear?[
 {x,y,w:23*k},{x:x+8+dx*.25,y:y+20-z*.14,w:17*k},{x:x-5+dx*.60,y:-27+bob*.3-z*.48,w:10.6*k},{x:f.x-2,y:g-9,w:8.2*k}
 ]:[{x,y,w:19*k},{x:x-5+dx*.28,y:y+24-z*.14,w:14*k},{x:x+dx*.68,y:-30+bob*.25-z*.48,w:9.5*k},{x:f.x-2,y:g-9,w:8.2*k}]):
 (l.rear?[{x,y,w:16*k},{x:x+13+dx*.22,y:y+23-z*.10,w:10.8*k},{x:x+15+dx*.40,y:-61+bob*.58-z*.22,w:7.4*k},{x:x-6+dx*.70-z*.17,y:-32+bob*.25-z*.48,w:4*k},{x:f.x-1.2,y:g-11,w:3.05*k},{x:f.x+.3,y:g-6.4,w:3.6*k}]:
 [{x,y,w:11.6*k},{x:x-4+dx*.25,y:y+29-z*.10,w:7*k},{x:x+dx*.67+z*.24,y:-40+bob*.32-z*.48,w:4.2*k},{x:f.x-1.2,y:g-11,w:3*k},{x:f.x+.3,y:g-6.4,w:3.5*k}]);
 const sides=s=>j.map((q,i)=>{const a=j[Math.max(0,i-1)],b=j[Math.min(j.length-1,i+1)],vx=b.x-a.x,vy=b.y-a.y,len=Math.hypot(vx,vy)||1;return {x:q.x+s*q.w*(i===j.length-1?1:vy/len),y:q.y+s*q.w*(i===j.length-1?0:-vx/len)};});
 const r=sides(1),a=sides(-1).reverse(),fx=f.x;
 const sole=bear?' Q'+xy(fx+13*k,g-8)+' '+xy(fx+14*k,g-3)+' Q'+xy(fx+14*k,g)+' '+xy(fx+10*k,g)+' L'+xy(fx-9*k,g)+' Q'+xy(fx-12*k,g)+' '+xy(fx-12*k,g-3)+' Q'+xy(fx-12*k,g-6)+' '+pt(a[0]):' Q'+xy(fx,g-4)+' '+pt(a[0]);
 const edge='M'+pt(r[0])+curve(r)+sole+curve(a),surface=edge+' Q'+xy(x,y-10)+' '+pt(r[0])+' Z';
 const w=4.9*k,hoof=bear?'M'+xy(fx-8*k,g-1)+' Q'+xy(fx+k,g-2)+' '+xy(fx+11*k,g-1):'M'+xy(fx-w*.7,g-8)+' Q'+xy(fx,g-6.8)+' '+xy(fx+w*.7,g-8)+' L'+xy(fx+w+1.2,g-2)+' Q'+xy(fx+w+1,g)+' '+xy(fx+w-1,g)+' H'+n(fx-w+1)+' Q'+xy(fx-w-1,g)+' '+xy(fx-w-1,g-2)+' Z';
 const toes=bear?[2,6,10].map(o=>'M'+xy(fx+o*k,g-.7)+' Q'+xy(fx+(o+.8)*k,g-2.7)+' '+xy(fx+(o-.1)*k,g-4.7)).join(' '):'M'+xy(fx+.5,g-5)+' L'+xy(fx+.4,g-.8);
 const knee=j[bear?2:l.rear?3:2],fold='M'+xy(knee.x-knee.w*.65,knee.y+1)+' Q'+xy(knee.x,knee.y+3.2)+' '+xy(knee.x+knee.w*.65,knee.y+1);
 return {surface,edge,hoof,toes,fold,joints:j};
}
function pose(species,mode,t){
 const c=configs[species],run=mode==='run',moving=run||mode==='walk',phase=t/(run?c.fast:c.cycle)*Math.PI*2,bob=moving?(run?c.fastBob:c.bob)*Math.cos(phase*2):.42*Math.sin(t/560);
 return {bob,nod:moving?Math.sin(phase)*(species==='bear'?2.6:1.8):mode==='talk'?1.3*Math.sin(t/280):.7*Math.sin(t/640),blink:Math.sin(Math.PI*Math.max(0,Math.min(1,((t+(species==='bear'?900:1320))%4100-3930)/170)))**2,ear:Math.sin(t/410)*(species==='bear'?1.5:3.0),tail:Math.sin(t/235)*(species==='bear'?2:6),open:mode==='talk'?Math.pow(Math.max(0,Math.sin(t/96)),.8):0,
 legs:c.legs.map((v,i)=>{const [x,y,rest,ground,phase,trot,rear,far]=v,l={id:names[i],x,y,rest,ground,phase,trot,rear:!!rear,far:!!far},f=foot(c,l,mode,t);return {...l,foot:f,...geometry(species,l,f,bob)};})};
}
function apply(species,parts,root,mode,t){
 const c=configs[species],p=pose(species,mode,t),set=(id,k,v)=>{const e=parts[species+'-'+id];if(!e)throw Error(species+' rig missing '+id);UmtoMotion.attr(e,k,v);};
 for(const l of p.legs)for(const k of ['surface','edge','hoof','toes','fold'])set(l.id+'-'+k,'d',l[k]);
 set('trunk','transform','translate(0 '+n(p.bob)+')');set('head','transform','translate(0 '+n(p.bob)+') rotate('+n(p.nod)+' '+c.head.join(' ')+')');
 set('tail','transform','translate(0 '+n(p.bob)+') rotate('+n(p.tail)+' '+c.tail.join(' ')+')');set('ear-near','transform','rotate('+n(p.ear)+' '+c.ears[0].join(' ')+')');set('ear-far','transform','rotate('+n(-p.ear*.7)+' '+c.ears[1].join(' ')+')');
 set('eye','opacity',n(1-p.blink));set('lid','opacity',n(p.blink));set('mouth-closed','opacity',p.open>.035?0:1);set('mouth-open','opacity',p.open>.035?1:0);
 if(species==='bear'){const o=7.5*p.open;set('aperture','d','M69 -78 Q88 -72 105 -81 Q102 '+n(-77+o)+' 89 '+n(-74+o)+' Q76 '+n(-74+o)+' 69 -78Z');set('jaw','d','M69 -78 Q76 '+n(-74+o)+' 89 '+n(-74+o)+' Q102 '+n(-77+o)+' 105 -81 Q101 '+n(-69+o)+' 89 '+n(-68+o)+' Q75 '+n(-70+o)+' 69 -78Z');set('tongue','opacity',n(UmtoMotion.smooth((p.open-.28)/.45)));set('tongue','transform','translate(0 '+n(5*p.open)+')');}
 else{const o=5.2*p.open;set('aperture','d','M86 -132 Q97 -128 108 -134 Q105 '+n(-130+o)+' 97 '+n(-129+o)+' Q90 '+n(-128+o)+' 86 -132Z');set('jaw','d','M86 -132 Q90 '+n(-128+o)+' 97 '+n(-129+o)+' Q105 '+n(-130+o)+' 108 -134 Q106 '+n(-125+o)+' 98 '+n(-124+o)+' Q90 '+n(-125+o)+' 86 -132Z');}
}
for(const s of Object.keys(configs))window.UmtoAnimalRigs[s]=(p,r,m,t)=>apply(s,p,r,m,t);
window.UmtoWoodlandRig=Object.freeze({pose,apply});
})();

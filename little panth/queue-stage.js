(()=>{
'use strict';
const C=x=>Math.min(1,Math.max(0,x)), S=x=>{x=C(x);return x*x*(3-2*x)}, L=(a,b,u)=>a+(b-a)*u, attr=(e,k,v)=>e?.setAttribute(k,String(v));
const At=(t,a,b)=>C((t-a)/Math.max(1,b-a)), tx=(e,v)=>attr(e,'transform',v);
const abs=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const donkey=[['hind-near',-60,0,.09],['front-near',44,0,0],['hind-far',-46,-4,.57],['front-far',30,-4,.44]];
const fox=[['hind-near',-77,0,.09],['front-near',58,0,.50],['hind-far',-53,0,.58],['front-far',34,0,.23]];
function feet(A,B,u,k,mirror,legs,step=49){
 const d=abs(A,B),s=u*d,foot={};
 if(d<1)return foot;
 for(const [id,px,py,offset] of legs){
  let anchor=0,swing=0,to=0,lift=0;
  for(let start=offset*step;start<d;start+=step){
   const land=Math.min(start+step*.40,d);
   if(s<start)break;
   to=start+step>=d?d:Math.min(d,land+.2*step);
   if(s<land){swing=S((s-start)/(land-start));lift=15*Math.sin(Math.PI*swing);anchor=L(anchor,to,swing);break;}
   anchor=to;
  }
  // Stance anchor stays fixed on the ground as the body advances.
  const q=anchor/d-u;
  foot[id]={x:px+(B[0]-A[0])*q/(k*mirror),y:py+((B[1]-A[1])*q-lift)/k,lift:lift/k};
 }
 return foot;
}
const globals={camel:'UmtoCamel',dolphin:'UmtoDolphin',heron:'UmtoHeron',hedgehog:'UmtoHedgehog',porcupine:'UmtoPorcupine',mole:'UmtoMole',jackdaw:'UmtoJackdaw',peacock:'UmtoPeacock',fish:'UmtoFish',snail:'UmtoSnail',lion:'UmtoLion'};
function eventsFor(){return [];}
async function prepare(){
 // Select one storyboard per mission, not one generic scene repeated six times.
 const r=await fetch('blocking.json?v=reader-1',{cache:'no-cache'});
 if(!r.ok)throw Error('Missing authored blocking');
 window.lpBatchData=await r.json();
}
class Stage{
 constructor(svg){
  this.svg=svg;this.data=window.lpBatchData;this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.rm=matchMedia('(prefers-reduced-motion: reduce)');
  this.actors={};
  for(const spec of this.data.actors){
   const root=svg.querySelector('#art-'+spec.id),world=svg.querySelector('#world-'+spec.id);
   if(!root||!world)throw Error('Missing actor '+spec.id);
   if(spec.species==='fox'){
    const local=document.createElementNS(svg.namespaceURI,'defs');
    for(const id of ['fox-body-clip','fox-far-clip'])local.append(svg.querySelector('defs > #'+id).cloneNode(true));
    root.prepend(local);
   }
   const nodes=[...root.querySelectorAll('[id]')];
   const parts=Object.fromEntries(nodes.map(el=>[el.id,el]));
   if(root.id)parts[root.id]=root;parts[spec.species]=root;
   if(spec.species!=='human'){
     const rename=new Map(nodes.map(el=>[el.id,spec.id+'--'+el.id]));
     for(const el of [root,...root.querySelectorAll('*')])for(const a of [...el.attributes]){
       const next=a.name==='id'?(rename.get(a.value)||a.value):a.name==='href'&&a.value.startsWith('#')&&rename.has(a.value.slice(1))?'#'+rename.get(a.value.slice(1)):a.value.replace(/url\(#([^)]*)\)/g,(m,id)=>rename.has(id)?'url(#'+rename.get(id)+')':m);
       if(next!==a.value)el.setAttribute(a.name,next);
     }
   }
   this.actors[spec.id]={...spec,root,world,shadow:svg.querySelector('#shade-'+spec.id),p:parts};
  }
 }
 select(s){this.scene=s;this.block=this.data.scenes[s.id];this.key='';}
 draw(t,sp){
  const block=this.block, u=C(t/this.scene.duration),still=this.rm.matches, data=this.data, now=t/1000;
  if(!block)throw Error('Missing scene blocking '+this.scene.id);
  for(const bg of this.svg.querySelectorAll('[data-scene-set]'))attr(bg,'display',bg.dataset.sceneSet===(block.set||'default')?'inline':'none');
  const active=sp?.speaker&&t>=sp.start&&t<sp.end?sp.speaker:'';
  const z=(n,a,b)=>S(At(n,a,b));
  let sample={};
  for(const [id,a] of Object.entries(this.actors)){
   const k=block.a[id];attr(a.world,'display',k?'inline':'none');attr(a.shadow,'display',k?'inline':'none');if(!k)continue;
   const [start,end,f0,f1,action='idle',sign=0,arc=0]=k;
   const r=z(u,f0,f1),moving=r>0&&r<1, face=sign||Math.sign(end[0]-start[0])||1;
   let x=L(start[0],end[0],r),y=L(start[1],end[1],r)-arc*Math.sin(r*Math.PI),scale=a.k;
   if(action==='swim'||action==='carry'){y+=still?0:Math.sin(now*2.2)*3;}
   const dip=action==='slip'&&moving?Math.sin(Math.PI*At(u,.29,.59))**2:0;if(dip)y+=38*dip;
   const linked=block.attach?.[id];
   if(linked){const target=sample[linked[0]];if(!target)throw Error('Rider must follow carrier in actor order');
     const q=z(u,linked[3]??0,linked[4]??.001);x=L(x,target.x+linked[1]*target.face,q);y=L(y,target.y+linked[2],q); }
   const talk=active===(a.voice??a.id),air=['fly','jump','swim','carry','slip'].includes(action)&&moving;
   let mode=moving?({jump:'run',carry:'swim',slip:'walk'}[action]||action):(talk?'talk':(block.hold?.[id]||'idle'));
   if(mode==='walk'&&a.species==='snake')mode='slither';
   const cycle=r*abs(start,end)/48, opening=talk?(still?.24:Math.max(0,.67*Math.sin(t/89)+.33*Math.sin(t/41))**1.2):0;
   if(a.species==='human'){
    const q=feet(start,end,r,scale,face,[['f',16,0,0],['r',-12,0,.50]],49);
    for(const [id,leg] of [['f',a.p[a.id+'-front']],['r',a.p[a.id+'-rear']]]){
     const f=q[id]||{x:id==='f'?16:-12,y:0};attr(leg,'d','M'+(id==='f'?12:-13)+' -77 Q '+(f.x-7)+' -38 '+f.x+' '+(f.y-3)+' l 12 0');
    }
    tx(a.p[a.id+'-arm'],'rotate('+(moving?18*Math.sin(cycle*Math.PI*2):talk?12:0)+' 9 -117)');
    attr(a.p[a.id+'-mouth'],'ry',1.2+opening*4);
   }else if(a.species==='monkey'){
    const m=window.UmtoMacaque;
    m.view(a.root,true);m.frontPose(a.root,linked?'sit':action==='wave'?'wave':talk?'talk':'idle',still?0:t);
    if(linked&&a.root.querySelector('[data-front-mouth]'))attr(a.root.querySelector('[data-front-mouth]'),'opacity',opening>.06?1:0);
   }else if(a.species==='goose'){
    const qs=(v)=>a.root.querySelector(v), flap=mode==='fly'&&!still?Math.sin(t/96):0;
    const neck='M35 -64 Q56 -74 55 -111 Q56 -133 67 -132';
    attr(qs('[data-neck="edge"]'),'d',neck);attr(qs('[data-neck="fill"]'),'d',neck);
    tx(qs('[data-head]'),'translate(68 -134) rotate('+(still?0:Math.sin(t/520)*3)+')');
    tx(qs('[data-jaw]'),'rotate('+(opening*17)+' 18 1)');
    tx(qs('[data-wing="near"]'),'rotate('+(flap*42)+' 14 -74)');
    tx(qs('[data-wing="far"]'),'rotate('+(-flap*36)+' 10 -80)');
    attr(qs('[data-feet]'),'opacity',mode==='fly'?.1:1);
    const legs=[...qs('[data-feet]').children]; const bodyFeet=mode==='walk'?feet(start,end,r,scale,face,[['a',-17,4,.05],['b',14,4,.52]],42):{};
    for(const [i,key,rest] of [[0,'a',-17],[1,'b',14]]){
      const f=bodyFeet[key]||{x:rest,y:4};
      attr(legs[i],'d','M'+(rest-6)+' -45 Q'+(f.x-4)+' -17 '+(f.x-4)+' '+(f.y-7)+' L'+(f.x+18)+' '+(f.y-3)+' Q'+(f.x+20)+' '+f.y+' '+(f.x+9)+' '+f.y+' H'+(f.x-8)+' L'+(rest-12)+' -44Z');
    }
   }else if(a.species==='donkey'){
    const f=mode==='walk'?feet(start,end,r,scale,face,donkey):null;
    window.UmtoDonkeyRig.apply(a.p,a.root,mode,t,{feet:f,opening,cycle});
   }else if(a.species==='fox'){
    window.UmtoAnimalRigs.fox(a.p,a.root,mode,t,{feet:mode==='walk'?feet(start,end,r,scale,face,fox,48):null,cycle,still});
    const hidden=block.tail===false&&a.id==='fox'&&(this.scene.id!=='hedge'||u>.58);attr(a.p['fox-tail'],'opacity',hidden?0:1);
   }else if(globals[a.species]&&window[globals[a.species]]){
    const g=window[globals[a.species]];
    if(g.pose)g.pose(a.p,mode,t,{still,cycle,opening,air:action==='fly'?Math.sin(Math.PI*C(r*.9+.05))**.25:undefined});
    else if(g.apply)g.apply(a.p,a.root,mode,t);
    else throw Error('No rig method '+a.species);
   }else if(window.UmtoAnimalRigs[a.species]){
    window.UmtoAnimalRigs[a.species](a.p,a.root,mode,(['walk','fly','slither'].includes(mode)?cycle*1450:t));
   }else throw Error('Unknown stage rig '+a.species);
   let angle=0;if(action==='slip')angle=face*19*dip;if(action==='dive')angle=face*10*Math.sin(Math.PI*r);
   tx(a.world,'translate('+x+' '+y+') rotate('+angle+') scale('+(face*scale)+' '+scale+')');
   if(a.shadow){attr(a.shadow,'cx',x);attr(a.shadow,'cy',L(start[1],end[1],r)+3);attr(a.shadow,'opacity',air?.21:.48);}
   sample[id]={x,y,mode,face,scale,angle};
  }
  for(const prop of data.props){
   const g=this.svg.querySelector('#prop-'+prop.id),kv=block.p?.[prop.id];attr(g,'display',kv?'inline':'none');if(!kv)continue;
   const [a,b,f0=.0,f1=1,baseScale=1,action='',glue]=kv, q=z(u,f0,f1);
   let x=L(a[0],b[0],q),y=L(a[1],b[1],q),scale=baseScale,angle=L(a[2]||0,b[2]||0,q),opacity=L(a[3]??1,b[3]??1,q);
   if(glue&&sample[glue]){const m=sample[glue];x=m.x+x*m.face*m.scale;y=m.y+y*m.scale;scale*=m.scale;angle+=m.angle;}
   if(action==='splash'){const e=At(u,f0,f1);opacity=Math.sin(Math.PI*e);scale*=.4+e*1.2;}
   if(action==='shrink')scale*=L(1,.58,q);
   if(action==='swell')scale*=L(.79,1.31,q);
   if(action==='float'&&!still)y+=Math.sin(now*2)*4;
   if(action==='drift'&&!still){x+=Math.sin(now)*5;y+=Math.sin(now*2)*5;}
   tx(g,'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')');attr(g,'opacity',opacity);
  }
  const sky=this.svg.querySelector('#mood');if(sky)attr(sky,'opacity',block.mood||0);
  const set=block.shots;let i=0;while(i+1<set.length&&u>=set[i+1][0])i++;
  const [at,cx,cy,w]=set[i],prev=set[Math.max(0,i-1)],q=i?z(u,at,at+.13):1;
  const shot=still?{focus:{x:640,y:360},width:1280,preset:'wide',cut:true}:{focus:{x:L(prev[1],cx,q),y:L(prev[2],cy,q)},width:L(prev[3],w,q),preset:i===0?'establishing':i%2?'follow':'two-shot',cut:true};
  const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
  this.last={scene:this.scene.id,shotIndex:i,actors:sample,camera:{...shot,viewBox:[...this.camera.current]},animalLibrary:true};
  Object.assign(this.svg.dataset,{scene:this.scene.id,animalRig:'umto-library',shot:String(i)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor,prepare};
})();

/* Mission 066: physically held luban from bowl to the middle of the tray. */
(function(g){'use strict';
 const C=v=>Math.max(0,Math.min(1,v)),S=v=>{v=C(v);return v*v*(3-2*v);},L=(a,b,p)=>a+(b-a)*p;
 const phase=(t,a,b)=>S((t-a)/Math.max(1,b-a)),K=1.05,TRAY={x:620,y:605},BOWL={x:704,y:606};
 const rest=[['hind-far',-43,-4,.42],['front-far',28,-4,.55],['hind-near',-53,0,0],['front-near',49,0,.17]];
 function footTrack(a,b,p,k=K,face=-1){
  const steps=Math.max(1,Math.ceil(Math.abs(b-a)/30)),f=p*steps,i=Math.min(steps-1,Math.floor(f)),u=p>=1?1:f-i;
  const out={};
  for(const [id,x,y,offset] of rest){
   const v=C((u-offset)/.33),anchor=(i+S(v))/steps,lift=6*Math.sin(Math.PI*v);
   out[id]={x:x+(b-a)*(anchor-p)/(k*face),y:y-lift/k,angle:-lift*1.2};
  }
  return out;
 }
 const pawFor=(x,y,object)=>({x:(x-object.x)/K-12,y:(object.y-y)/K+23,angle:-8});
 const heldAt=(x,y,paw)=>({x:x-K*(paw.x+12),y:y+K*(paw.y-23)});
 const point=(a,b,p)=>({x:L(a.x,b.x,p),y:L(a.y,b.y,p)});
 function frame(scene,t,still=false){
  let x=800,y=630,feet={},resin=scene.id==='burrow'||scene.id==='test'?{...BOWL}:{...TRAY};
  let state=scene.id==='burrow'||scene.id==='test'?'in-bowl':'placed',bowlVisible=true,headTilt=0,walk=false,cycle=0;
  if(scene.id==='test'){
   const line=scene.lines[1],at=q=>line.start+line.duration*q;
   const q=(a,b)=>phase(t,at(a),at(b));
   const reach=q(.025,.18),lift=q(.18,.30),carry=q(.30,.47),lower=q(.47,.59),withdraw=q(.59,.69),back=q(.71,.94);
   const neutral={x:49,y:0,angle:0};
   x=800-59*carry+59*back;
   const grip0=pawFor(800,y,BOWL);
   const raised={x:BOWL.x+5,y:568},travel={x:BOWL.x+5-59,y:568};
   const desired=point(point(point(BOWL,raised,lift),travel,carry),TRAY,lower);
   let grip=pawFor(x,y,desired);
   grip=point(neutral,grip,reach);grip.angle=-9*reach;
   if(withdraw>0){grip={...point(grip,neutral,withdraw),angle:-9*(1-withdraw)};}
   const p=carry>0&&carry<1?carry:back>0&&back<1?back:0;
   if(carry>0&&carry<1){feet=footTrack(800,741,carry);walk=true;cycle=carry*2;}
   if(back>0&&back<1){feet=footTrack(741,800,back,K,1);walk=true;cycle=back*2;}
   // One forepaw carries the resin; the other three support the body.
   if(!(back>0&&back<1))feet['front-near']=grip;
   headTilt=9*reach*(1-withdraw)-4*lift*(1-lower);
   if(t>=at(.18)&&t<at(.59)){resin=heldAt(x,y,grip);state=t<at(.30)?'lifted':t<at(.47)?'carried':'lowering';}
   else if(t>=at(.59)){resin={...TRAY};state='placed';}
   else if(reach>.001)state='reaching';
  }
  // The empty bowl stays in the same room after the resin is placed.
  return {mother:{x,y,feet,headTilt,walk,cycle},resin,state,bowlVisible};
 }
 const set=(el,k,v)=>el?.setAttribute(k,String(v));
 const put=(el,v)=>set(el,'transform',v);
 function attach(Stage){
  const select=Stage.prototype.select;
  Stage.prototype.select=function(scene){const v=select.call(this,scene);if(this.block)this.block.set='inside';return v;};
  const draw=Stage.prototype.draw;
  Stage.prototype.draw=function(t,sp,...args){
   const out=draw.call(this,t,sp,...args),s=this.scene,svg=this.svg;
   if(!s||!svg)return out;
   const still=!!this.rm?.matches,f=frame(s,t,still),m=f.mother,actor=this.actors.mother,child=this.actors.mole;
   const q=id=>svg.querySelector('#'+id);
   // Keep the same central tray and piece coordinates in every subsequent shot.
   put(q('prop-tray'),'translate(620 630) scale(.94)');set(q('prop-tray'),'display','inline');
   put(q('lp066-luban-bowl'),'translate(704 630) scale(.82)');set(q('lp066-luban-bowl'),'display',f.bowlVisible?'inline':'none');
   put(q('prop-resin'),'translate('+f.resin.x+' '+f.resin.y+') scale(.88)');set(q('prop-resin'),'display','inline');set(q('prop-resin'),'opacity','1');set(q('prop-resin'),'data-placement',f.state);
   if(actor&&['burrow','test','guess','smell','admit'].includes(s.id)){
    const speak=sp?.speaker==='mother'&&t>=sp.start&&t<=sp.end,opening=speak?(still?.24:Math.max(0,.67*Math.sin(t/89)+.33*Math.sin(t/41))**1.2):0;
    const returning=s.id==='test'&&t>s.lines[1].start+s.lines[1].duration*.71&&t<s.lines[1].start+s.lines[1].duration*.94;
    // Keep her facing the tray during the handoff. Walk backward to settle
    // back into the original position without an abrupt whole-body flip.
    if(returning)m.feet=footTrack(741,800,phase(t,s.lines[1].start+s.lines[1].duration*.71,s.lines[1].start+s.lines[1].duration*.94),K,-1);
    put(actor.world,'translate('+m.x+' '+m.y+') scale(-'+K+' '+K+')');
    put(actor.root,'translate(0 0)');
    g.UmtoMole.pose(actor.p,m.walk?'walk':speak?'talk':'idle',t,{still,cycle:m.cycle,feet:m.feet,headTilt:m.headTilt,opening});
    set(actor.shadow,'cx',m.x);set(actor.shadow,'cy',m.y+2);
    if(this.last?.actors?.mother)Object.assign(this.last.actors.mother,{x:m.x,y:m.y,face:-1,scale:K,mode:m.walk?'walk':'idle'});
   }
   if(child&&s.id==='smell'){
    const line=s.lines[1],p=phase(t,line.start+line.duration*.02,line.start+line.duration*.52),x=L(420,510,p),y=632,k=.76;
    const feet=footTrack(420,510,p,k,1);
    put(child.world,'translate('+x+' '+y+') scale('+k+')');
    g.UmtoMole.pose(child.p,p>0&&p<1?'walk':'idle',t,{still,cycle:p*3,feet,headTilt:12*phase(t,line.start+line.duration*.42,line.start+line.duration*.67),opening:0});
    set(child.shadow,'cx',x);set(child.shadow,'cy',y+2);
    if(this.last?.actors?.mole)Object.assign(this.last.actors.mole,{x,y,face:1,scale:k});
   }
   const sniff=s.id==='smell'?phase(t,s.lines[1].start+s.lines[1].duration*.50,s.lines[1].start+s.lines[1].duration*.68):0;
   put(q('lp066-luban-scent'),'translate(620 '+(605-(still?0:3*Math.sin(t/550)))+')');
   set(q('lp066-luban-scent'),'opacity',sniff*.62);
   if(s.id==='test'&&!still){
    const p=phase(t,s.lines[1].start-500,s.lines[1].start+700),shot={focus:{x:L(620,630,p),y:L(490,550,p)},width:L(940,680,p),preset:'two-shot',cut:true};
    this.camera.cue(shot);this.key='';if(this.last)this.last.camera={...shot,viewBox:[...this.camera.current]};
   }
   if(this.last)this.last.luban={...f.resin,state:f.state};
   if(svg.dataset)svg.dataset.qualityPass='066-luban-placement-v7';
   return out;
  };
 }
 if(g.LittlePanthStage?.Stage)attach(g.LittlePanthStage.Stage);
 g.LP066Luban=Object.freeze({frame,heldAt,pawFor,footTrack});
})(globalThis);

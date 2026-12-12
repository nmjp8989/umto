// Scene-local prop state is derived from the edit list at the requested frame.
// No timers, persisted DOM state or dependency on the previous playback frame.
export const interactions = {
  'pick-apple': 'Pick up apple', 'eat-apple': 'Take a bite',
  'pick-glass': 'Pick up glass', 'sip-water': 'Drink water',
  'pick-tray': 'Lift tea tray', 'set-down': 'Put down',
  'open-door': 'Open door', 'close-door': 'Close door',
  'pick-coins': 'Pick up coins', 'pick-seeds': 'Pick up seeds', 'sow-seeds':'Sow seeds', 'pass-item': 'Pass to character'
};
export const isInteraction = kind => Object.hasOwn(interactions, kind);
export const facingOptions = kind => kind.endsWith('-door') ? ['profileLeft','profileRight'] :
  kind === 'pick-tray' ? ['front'] : null;
const extras = {
  coins: {svg:'<svg viewBox="-28 -52 56 56"><g stroke="#82451b" stroke-width="2.6" fill="#f6ac22"><path d="M-20 -24H20V-4Q0 5 -20 -4Z"/><path d="M-20 -17Q0 -9 20 -17M-20 -10Q0 -2 20 -10" fill="none"/><ellipse cy="-24" rx="20" ry="6" fill="#ffe478"/><circle cy="-35" r="13" fill="#ffda58"/><path d="M0 -43L5 -35L0 -27L-5 -35Z" fill="#d98719" stroke="none"/></g></svg>'},
  seeds: {svg:'<svg viewBox="-27 -62 54 66"><g stroke="#633923" stroke-width="2.5"><path d="M-15 -55L14 -55L9 -40Q38 1 0 0Q-38 1 -9 -40Z" fill="#dcab63"/><path d="M-12 -40H12" stroke="#983d25" stroke-width="6"/><path d="M0 -6V-23M0 -15Q-17 -15 -13 -26Q0 -27 0 -15M0 -19Q1 -33 13 -30Q14 -18 0 -19" fill="#78a443"/></g></svg>'}
};
const icon = { 'sow-seeds':'seeds', 'pass-item':'seeds','set-down':'counter','eat-apple':'apple','sip-water':'glass','open-door':'door','close-door':'door' };
const art = (api,key) => extras[key] ?? api.items[key];
export function thumbnailFor(api,kind) {
  const template = document.createElement('template');
  template.innerHTML = art(api,icon[kind] ?? kind.slice(5)).svg;
  return template.content.firstElementChild;
}
// Cache neutral measurements by preset and view. A stationary surface must
// never bob with the breathing cycle or jump when an actor turns away.
const measurements = new Map();
function geometry(api,stage,s,view){
  const key = [s.preset,view,s.visualStyle].join(':');
  if (!measurements.has(key)) {
    const {node} = api.create(s.preset,view,900000+measurements.size,'neutral',s.visualStyle);
    const svg=node.svg, scale=.139;
    svg.setAttribute('viewBox','-200 -320 1654 2650');
    svg.setAttribute('width',1654*scale); svg.setAttribute('height',2650*scale);
    svg.setAttribute('x',-827*scale); svg.setAttribute('y',-2559.36*scale);
    svg.setAttribute('visibility','hidden');stage.append(svg);
    const joint=api.interaction.shoulder(stage,node,view==='right'?-1:1);
    svg.remove();
    measurements.set(key,joint);
  }
  return measurements.get(key);
}
function nearSleeve(a) {
  if(!a.dir)return;
  const arm=a.node.layers.torso.querySelector('[data-rig-arm="1"]');
  if(!arm||a.node.svg.querySelector('[data-prop-arm]'))return;
  const use=document.createElementNS(a.node.svg.namespaceURI,'use');
  arm.id=a.node.prefix+'propArm';
  const m=a.node.svg.getScreenCTM().inverse().multiply(arm.parentNode.getScreenCTM());
  use.setAttribute('transform',`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
  use.dataset.propArm=''; use.setAttribute('href','#'+arm.id);
  a.node.svg.append(use);
}
export function paintInteractions(api,stage,cast,scene,frame,position) {
  const back = stage.querySelector('#interaction-back'), front = stage.querySelector('#interaction-front');
  back.replaceChildren(); front.replaceChildren();
  const events = scene.actors.flatMap(a => a.clips.filter(c=>isInteraction(c.kind))
    .map(c=>({id:a.id,c}))).sort((a,b)=>a.c.start-b.c.start);
  for (const [person] of cast) person.node.svg.querySelector('[data-prop-arm]')?.remove();
  if(!events.length) return '';
  const rig=api.interaction, {phase,move}=rig;
  const people=new Map();
  for(const [person,s] of cast){
    if(!person.actor || !person.node.layers || api.floor(s.motion))continue;
    const node=person.node, dir=s.view==='profileRight'?1:s.view==='profileLeft'?-1:0;
    const side=s.view==='right'?-1:1;
    const joint=rig.shoulder(stage,node,side),r=joint.radius;
    const carry={x:joint.x+(dir?dir*.64:-side*.4)*r,y:joint.y+.36*r};
    const rest=rig.hand(stage,node,side);
    const reach=(p,closed=true)=>api.withActor(person.actor,()=>rig.guidedReach(stage,node,side,p,closed));
    people.set(s.id,{person,node,s,side,dir,joint,r,rest,carry,reach});
  }
  function draw(key,p,scale,layer=front,flip=1,angle=0){
    const g=document.createElementNS(stage.namespaceURI,'g');
    g.dataset.item=key;
    g.innerHTML=art(api,key).svg.replace(/^<svg[^>]*>|<\/svg>/g,'');
    g.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${angle}) scale(${scale*flip} ${scale})`);
    layer.append(g);return g;
  }
  const held=new Map(),tables=new Map(),doors=new Map(),busy=new Set();
  let warning='';
  const issue=(active,text)=>{if(active)warning=text};
  for(const {id,c} of events){
    const a=people.get(id); if(!a)continue;
    const t=Math.min(1,Math.max(0,(frame-c.start)/Math.max(1,c.length-1)));
    const active=frame>=c.start&&frame<c.start+c.length;
    const at=position(id,c.start);
    const dir=c.view==='profileLeft'?-1:1;
    const fixed=geometry(api,stage,a.s,c.view);
    const k=fixed.radius/100;
    const h=held.get(id);
    if(c.kind.endsWith('-door')){
      const key=id+dir;
      const d=doors.get(key)??{open:c.kind==='close-door'?1:0,at,dir,a,fixed};
      if(active){
        d.actor=a;d.amount=phase(t,0,.27)-phase(t,.73,1);
        d.open=d.open+((c.kind==='open-door'?1:0)-d.open)*phase(t,.27,.73);
      }else if(t===1)d.open=c.kind==='open-door'?1:0;
      doors.set(key,d);continue;
    }
    if(c.kind.startsWith('pick-')||c.kind==='set-down'){
      const pickup=c.kind.startsWith('pick-');
      if(!pickup&&!h){issue(active,'Pick up an object before putting it down.');continue}
      const item=pickup?{key:c.kind.slice(5),scale:k,level:1}:h;
      if(item.key==='tray'&&c.view!=='front'){issue(active,'Face front to set down the tray.');continue}
      if(pickup&&h){issue(active,'Put down or pass the current object first.');continue}
      const profile=c.view.startsWith('profile');
      const x=at.x+(item.key==='tray'?0:dir*(profile ? .59 : 1.03)*fixed.radius);
      const y=at.y+fixed.y+.65*fixed.radius;
      const tableKey=id+'|'+Math.round(at.x)+'|'+Math.round(at.y);
      const table=tables.get(tableKey)??{x:x+(item.key==='tray'?0:dir*75*k),y:y+220*k,k};
      tables.set(tableKey,table);
      if(pickup&&t<.5&&(!table.item||active))table.item={...item,x,y};
      if(frame<c.start)continue;
      if(t>=.5){
        if(pickup){held.set(id,item);delete table.item}
        else{held.delete(id);table.item={...item,x,y}}
      }
      if(active){
        const grip=art(api,item.key).grip?.[1]??-7;
        const amount=phase(t,0,.46)-phase(t,.54,1);
        const target={x,y:y+grip*k};
        if(held.has(id))item.contact={target,amount};
        else if(item.key==='tray')a.trayReach={target,amount};
        else {a.reach(move(a.rest,target,amount,3),amount>.87);nearSleeve(a)}
      }
    }else if(c.kind==='sow-seeds'){
      if(h&&h.key!=='seeds'){issue(active,'Free the hand before sowing.');continue}
      const item=h??{key:'seeds',scale:k};
      if(!h&&frame<c.start&&events.some(e=>e.id===id&&e.c.start<c.start&&e.c.kind==='pick-seeds'))continue;
      if(!h)held.set(id,item);
      const soil=document.createElementNS(stage.namespaceURI,'g');
      const row=at.x+dir*fixed.radius*.98;
      soil.setAttribute('transform',`translate(${row} ${at.y-5})`);
      soil.innerHTML='<ellipse rx="47" ry="8" fill="#815136"/><path d="M-37 -1 Q-20 -9 -2 -2 T36 -3" stroke="#552f20" fill="none" stroke-width="3"/>';
      back.append(soil);
      if(active){
        const amount=phase(t,0,.25)-phase(t,.77,1);
        const hand=move(a.carry,{x:at.x+dir*a.r*.75,y:a.joint.y+.61*a.r},amount);
        item.point=hand;item.angle=dir*120*amount;
        for(let i=0;i<9;i++){
          const u=(t-.24-i*.045)/.23;
          if(u<0||u>1)continue;
          const grain=document.createElementNS(stage.namespaceURI,'ellipse');
          grain.setAttribute('cx',hand.x+dir*16+u*(row-hand.x-dir*16+(i-4)*7));
          grain.setAttribute('cy',hand.y+10+(at.y-15-hand.y)*u*u);
          grain.setAttribute('rx',2.8);grain.setAttribute('ry',1.9);
          grain.setAttribute('fill','#f4ca67');grain.setAttribute('stroke','#7b451d');
          front.append(grain);
        }
      }
    }else if(frame>=c.start&&c.kind==='pass-item'){
      const b=people.get(c.recipient);
      if(!h||h.key==='tray'||!b||held.has(c.recipient)){
        issue(active,'Choose a free recipient and pick up a one-handed object first.');continue;
      }
      const p=position(id,c.start),q=position(c.recipient,c.start);
      const receiver=scene.actors.find(actor=>actor.id===c.recipient);
      const other=geometry(api,stage,b.s,receiver.view);
      const aj={x:fixed.x+p.x,y:fixed.y+p.y};
      const bj={x:other.x+q.x,y:other.y+q.y};
      if(Math.hypot(aj.x-bj.x,aj.y-bj.y)>(fixed.radius+other.radius)*.98){
        issue(active,'Bring the two characters closer for the handoff.');continue;
      }
      if(active){
        const meet=move(a.joint,b.joint,a.r/(a.r+b.r));meet.y+=.25*Math.min(a.r,b.r);
        const pass=rig.transfer(a.carry,b.carry,meet,t);
        a.reach(t<.5?pass.point:move(a.rest,meet,pass.giver),t<.54);
        b.reach(t>=.5?pass.point:move(b.rest,meet,pass.receiver),t>.46);
        nearSleeve(a);nearSleeve(b);
        h.point=pass.point;busy.add(id);busy.add(c.recipient);
      }
      if(t>=.5){held.delete(id);held.set(c.recipient,h)}
    }else if(frame>=c.start){
      const apple=c.kind==='eat-apple',key=apple?'apple':'glass';
      const item=h??{key,scale:k,level:1};
      if(item.key!==key||item.bitten){issue(active,'This action needs a fresh '+key+'.');continue}
      held.set(id,item);
      if(apple)item.bitten=t>=.43;
      else item.level=Math.max(0,item.level-.45*phase(t,.4,.65));
      if(active)item.lift=phase(t,0,.36)-phase(t,.56,.94);
    }
  }
  function show(item,p){
    const g=draw(item.key,p,item.scale,front,1,item.angle??0);
    if(item.bitten){
      g.querySelector('[data-whole]').setAttribute('display','none');
      g.querySelector('[data-bitten]').setAttribute('display','inline');
    }
    if(item.key==='glass')rig.fill(g,item.level);
  }
  for(const table of tables.values()){
    draw('counter',table,table.k,back);
    if(table.item)show(table.item,table.item);
  }
  for(const d of doors.values()){
    const {a,dir,at,open,fixed}=d,k=fixed.radius/100;
    const p={x:at.x+dir*112*k,y:at.y};
    const height=-fixed.y-20*k;
    const g=draw('door',p,k,back);
    g.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${dir*k*.5} ${height/235})`);
    g.querySelector('[data-leaf]').setAttribute('transform',`translate(95 0) scale(${1-26/180*open} 1) translate(-95 0)`);
    if(d.actor){
      const knob={x:p.x+dir*k*.5*(-85+26*open),y:p.y-height};
      if(a.dir!==dir||held.has(a.s.id)||Math.hypot(knob.x-a.joint.x,knob.y-a.joint.y)>a.r*1.06)
        warning='Face the door in profile with a free hand and stay within reach.';
      else {a.reach(move(a.rest,knob,d.amount,3),d.amount>.83);nearSleeve(a)}
    }
  }
  for(const [id,a] of people){
    const item=held.get(id);
    if(!item&&!a.trayReach)continue;
    const {node,r,dir,side}=a;
    if(a.trayReach||item?.key==='tray'){
      const left=rig.shoulder(stage,node,-1),right=rig.shoulder(stage,node,1);
      const mid={x:(left.x+right.x)/2+dir*r*.41,y:(left.y+right.y)/2+r*.48};
      const scale=(item?.scale??r/100)*(dir ? .58 : 1),contact=a.trayReach??item?.contact;
      const grip=contact?move(mid,contact.target,contact.amount):mid;
      for(const sign of [-1,1]){
        const goal={x:grip.x+sign*66*scale,y:grip.y};
        api.withActor(a.person.actor,()=>rig.reach(stage,node,sign,a.trayReach?move(rig.hand(stage,node,sign),goal,a.trayReach.amount):goal,dir?1:-1,true));
      }
      if(item)draw('tray',{x:grip.x,y:grip.y+7*item.scale},item.scale,front,scale/item.scale);
      continue;
    }
    let hand=item.point??a.carry;
    if(item.contact)hand=move(hand,item.contact.target,item.contact.amount,5);
    if(item.lift){
      const m=node.layers.mouthGroup.getBoundingClientRect();
      const lip=new DOMPoint(m.left+m.width/2,m.top+m.height/2).matrixTransform(stage.getScreenCTM().inverse());
      const drink=item.key==='glass';
      item.angle=drink?-dir*30*item.lift:0;
      hand=move(hand,{x:lip.x+dir*(drink?16:12)*item.scale,y:lip.y+(drink?17:40)*item.scale},item.lift,4);
    }
    if(!busy.has(id)){
      a.reach(hand);nearSleeve(a);
      hand=rig.hand(stage,node,side);
    }
    const grip=art(api,item.key).grip?.[1]??-7;
    const radians=(item.angle??0)*Math.PI/180;
    const base={x:hand.x+grip*item.scale*Math.sin(radians),y:hand.y-grip*item.scale*Math.cos(radians)};
    show(item,base);
  }
  return warning;
}

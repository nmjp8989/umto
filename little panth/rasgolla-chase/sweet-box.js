// Origin is the center of the carton. The cord crosses the curled fingers at y=-29.
function boxSvg(open){
 const sweets=open?`<g stroke="#bb874a" stroke-width="1.1" fill="#fff0ce">${[[-20,-9],[-7,-12],[7,-12],[21,-10],[-14,-4],[0,-5],[14,-4]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5.7"/><path d="M${x-3} ${y-1}q1 -2 3 -2" fill="none" stroke="#fffbed"/>`).join('')}</g>`:'';
 return `<g stroke="#582c27" stroke-linejoin="round" stroke-linecap="round">
 <path d="M-24 -5C-23 -16 -13 -29 0 -29S23 -16 24 -5" fill="none" stroke-width="3.6"/>
 <path d="M-24 -5C-23 -16 -13 -29 0 -29S23 -16 24 -5" fill="none" stroke="#f6d394" stroke-width="1.4"/>
 <path d="M-33 -8L-23 -16L32 -14L36 -6L30 18L-29 18Z" fill="#a74142" stroke-width="2"/>
 <path d="M-33 -8L-23 -16L32 -14L36 -6L26 -1L-32 -2Z" fill="${open?'#edc78a':'#e8a343'}" stroke-width="1.5"/>
 ${sweets}<path d="M-32 -4L27 -3L35 -7L33 -1L27 1L-31 0Z" fill="#f5cc81" stroke-width="1"/>
 <path d="M-26 13h51M-26 15h51" stroke="#e9ab65" stroke-width="1"/>
 <path d="M28 0l-2 16" fill="none" stroke="#762d37"/>
 <ellipse cx="-1" cy="6" rx="9" ry="5.2" fill="#ffe5aa" stroke="#ae6e36" stroke-width="1"/>
 <path d="M-7 7q5 5 12 0" fill="#ad5150" stroke="none"/><g fill="#fff8de" stroke="#bc8848" stroke-width=".65"><circle cx="-4" cy="5.6" r="1.8"/><circle cx="0" cy="4.5" r="2"/><circle cx="4" cy="5.6" r="1.8"/></g></g>`;
}

// Both live SVG and the sprite baker use the same shoulder, elbow and hand pose.
function carryingGrip(group,torso,actorId){
 const arm=torso.querySelector('[data-far-arm-layer] [data-rig-arm]')||torso.querySelector('[data-rig-arm]');
 const hand=arm.querySelector('[data-action-hand]');
 const shoulder=actorId==='pinku'?-50:-10,elbow=actorId==='pinku'?-90:-15;
 arm.querySelector('[data-rig-shoulder]').setAttribute('transform',`rotate(${shoulder} 0 48)`);
 for(const joint of arm.querySelectorAll('[data-rig-elbow],[data-sleeve-elbow],[data-wrist-elbow]'))joint.setAttribute('transform',`rotate(${elbow})`);
 const sleeve=arm.querySelector('[data-sleeve-surface]');
 if(sleeve){
  const jointLength=selector=>arm.querySelector(selector).parentNode.transform.baseVal.getItem(0).matrix.f;
  sleeve.setAttribute('d',longSleevePath(elbow,{upperArm:jointLength('[data-rig-elbow]'),forearm:jointLength('[data-rig-wrist]')}));
 }
 for(const joint of arm.querySelectorAll('[data-rig-wrist],[data-wrist-rotate]'))joint.setAttribute('transform','rotate(20)');
 const skin=hand.querySelector('[data-arm-skin]')||hand.querySelector('path');
 const palm=skin.cloneNode(false);
 palm.setAttribute('d','M-26 -44Q0 -52 26 -44L25 -2Q40 10 39 35Q38 62 20 69Q-3 78 -23 68Q-38 62 -36 46L-32 22Q-39 22 -42 13Q-45 1 -28 -10Z');
 hand.replaceChildren(palm);
 const crease=document.createElementNS('http://www.w3.org/2000/svg','path');
 crease.setAttribute('d','M-30 24Q-13 15 1 24M-23 56Q-10 63 -4 58M1 61Q10 64 17 57');
 crease.setAttribute('fill','none');crease.setAttribute('stroke','#845641');crease.setAttribute('stroke-width','4');hand.append(crease);
 const matrix=group.getScreenCTM().inverse().multiply(hand.getScreenCTM());
 return new DOMPoint(2,39).matrixTransform(matrix);
}
function boxScale(a){return a.h/(a.id==='halwai'?490:380)}
function boxCenter(a){
 const scale=boxScale(a);
 return {x:a.x+a.grip.x,y:a.y+a.grip.y+29*scale};
}

// Pinku steps up to the cord. Ownership changes while the two hands meet.
async function passShopBox(){
 const child=actors.pinku,seller=actors.halwai;
 child.receiving=true;refreshGrip(child);
 const x=seller.x+seller.grip.x-child.grip.x;
 await walk('pinku',x,.55,'right');
 hold('halwai',false);child.receiving=false;hold('pinku',true);
}

'use strict';
// Shared Umto character component. Preserve registration and rig IDs.
// Match each hip to its own side of the turned garment. A single average
// depth left a step on the near side and a protrusion on the far side.
// A trouser or bare leg has one outside edge from hip to ankle. Standing and
// walking move the same knee and cuff landmarks on that contour.
function legOutline(p,knee,foot,sideView=false){
 // Work in the mirrored local coordinates of one leg. A common tangent
 // at the knee joins the thigh to the calf even during a high returning step.
 const thigh=(knee.x-p.hip*.52)/(knee.y+50);
 const shin=(foot.x-knee.x)/(foot.y-knee.y);
 const angle=(Math.atan(thigh)+Math.atan(shin))*.5,tangent=Math.tan(angle);
 const fitted=p.length||p.skirt||p.ankleGather||p.cuff<.82*p.knee;
 const definition=p.gathered?.18:fitted?1:.42;
 const width=p.knee*(1-.085*definition);
 const height=foot.y-knee.y;
 const edge=sign=>{
  const x=knee.x+sign*width,y=knee.y-sign*Math.sin(angle)*width;
  const calfY=height*(sign>0?.34:.39);
  const calfX=knee.x+shin*calfY+sign*(p.gathered?p.knee*1.07:
   width+(sign>0?10:7)*definition);
  const ankle=foot.x+sign*p.cuff;
  const pt=(u,v)=>u.toFixed(3)+' '+v.toFixed(3);
  // The widest part of the calf is high on the shin. Taper below it
  // and keep the cuff horizontal so the foot can pitch independently.
  const h=Math.min(55,height*.16);
  return {k:pt(x,y),before:pt(x-tangent*h,y-h),after:pt(x+tangent*h,y+h),
   calf:pt(calfX,knee.y+calfY),
   upper:pt(calfX-shin*38,knee.y+calfY-38),lower:pt(calfX+shin*69,knee.y+calfY+69),
   heel:pt(ankle-shin*54-sign*definition*3,foot.y-54),end:pt(ankle,foot.y)};
 };
 const outer=edge(1),inner=edge(-1);
 const hip=p.hip+thigh*56+(sideView?0:7);
 const innerHip=sideView?thigh*66:Math.max(3,thigh*55+4);
 return `M0 -50 H${p.hip}
 C${hip} 80 ${outer.before} ${outer.k}
 C${outer.after} ${outer.upper} ${outer.calf}
 C${outer.lower} ${outer.heel} ${outer.end}
 Q${foot.x} ${foot.y+(p.gathered?15:5)} ${inner.end}
 C${inner.heel} ${inner.lower} ${inner.calf}
 C${inner.upper} ${inner.after} ${inner.k}
 C${inner.before} ${innerHip} 189 0 140Z`;
}
function shortsOutline(p,knee){
 const u=p.length/400,x=p.hip*.52+(knee.x-p.hip*.52)*u,y=knee.y*u,w=p.knee+12;
 return `M0 -50 H${p.hip} Q${p.hip+4} ${y*.5} ${x+w} ${y} Q${x} ${y+8} ${x-w} ${y} Q4 ${y*.5} 0 140Z`;
}
function standingKneeX(profile,ankle){return profile.hip*.52+(ankle-profile.hip*.52)*.57;}
function rigLegSvg(side,pose,view){
 const p=bodyBottomProfile(view),ankle=bodyAnkleX(pose),turn=cameraDirections[view]||0;
 const knee={x:standingKneeX(p,ankle),y:380},foot={x:ankle,y:740};
 const bare=!!p.length||p.skirt,profile=view==='profileLeft',far=profile&&side===turn;
 const fabric=far?bodyShade(state.trouserColour,.13):state.trouserColour;
 const colour=bare?(far?bodyShade(state.skinColour,.12):'url(#skinFill)'):fabric;
 const legId='premiumLeg-'+(side<0?'left':'right'),legStyle=premiumFabricStyle(legId,fabric);
 const edge=profile?` stroke="#302923" stroke-opacity=".55" stroke-width="${3.5*(characterStyle().outline.silhouetteStroke??1)}" stroke-linejoin="round"`:'';
 let folds=p.gathered?rigDetail('M-64 70 Q-62 174 -24 205 M60 90 Q56 213 22 251 M-25 286 Q-8 310 14 311',3):'';
 if(state.bottom==='salwar'){
  const crease=bodyShade(fabric,.30);
  const foldsPath=garmentDesign().wovenSuit
   ?'M-59 53 C-70 133 -42 223 -26 249 Q-13 270 -11 295 M48 104 C55 161 37 204 31 238 M38 260 Q30 309 10 329'
   :'M-55 46 C-64 123 -45 224 -21 261 M51 86 C63 171 35 260 21 287 M-32 280 Q-25 315 -9 326';
  folds=sideClothLine(foldsPath,crease,garmentDesign().wovenSuit?4:5);
 }
 // Churidar gathers are attached at the ankle, so they travel with the
 // shin when walking instead of remaining fixed on the standing silhouette.
 const ankleLevels=state.bottom==='salwar'?[-35,-18]:p.ankleGather?[-74,-55,-36,-17]:[];
 const ankleFolds=ankleLevels.map((y,i)=>{
  const w=p.cuff*(.66+i*.06);
  return `<path d="M${-w} ${y} Q0 ${y+8} ${w} ${y-2}" fill="none" stroke="${bodyShade(state.trouserColour,.23)}" stroke-width="3" stroke-linecap="round"/>`;
 }).join('');
 const origin=bodyCameraX(627,turn);
 const scale=(bodyCameraX(627+side*p.hip,turn)-origin)/p.hip;
 const hipX=view==='profileLeft'?origin-scale*ankle*.44:origin;
 return `<g data-rig-leg="${side}" data-leg-scale="${Math.abs(scale)}" transform="translate(${hipX} 1450) scale(${scale} 1)"><g data-rig-hip>`+
  ((!bare||p.length)?premiumFabricDefs(legId,fabric,side<0):'')+
 `<path data-leg-surface fill="${colour}"${bare?'':legStyle}${edge} d="${legOutline(p,knee,foot,profile)}"/>`+
 (p.length?`<path data-shorts fill="${fabric}"${legStyle}${edge} d="${shortsOutline(p,knee)}"/>`:'')+
 `<g data-moving-leg-details>${bottomDetailsSvg(p)}</g><g data-rig-knee transform="translate(${knee.x} 380)">${folds}`+
 `<g data-rig-ankle transform="translate(${ankle-knee.x} 360) scale(${turn&&side!==turn?-1:1} 1)">`+
 ankleFolds+`<g data-rig-foot transform="translate(0 111) scale(${bodyShapeProfile().foot} ${Math.max(1,bodyShapeProfile().foot/bodyHeight())}) translate(0 -111)">`+
 (p.cuffed?rigFill(`M${-p.cuff} -18 H${p.cuff} V5 H${-p.cuff}Z`,bodyShade(state.trouserColour,.2)):'')+
 (view==='profileLeft'?sideShoeSvg(garmentDesign().jutti):garmentDesign().jutti?juttiSvg(turn):sneakerSvg(turn))+'</g></g></g></g></g>';
}


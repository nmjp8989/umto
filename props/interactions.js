/* A prop has one world-space origin. Hands follow that origin, independently
   of which actor owns the prop. Targets are expressed in the stage's units. */
const UmtoInteraction=(()=>{
 const mix=(a,b,t)=>a+(b-a)*t;
 function phase(t,start,end){
  const u=Math.min(1,Math.max(0,(t-start)/(end-start)));
  return u*u*(3-2*u);
 }
 function move(a,b,t,arc=0){
  return {x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)-4*arc*t*(1-t)};
 }
 function transfer(start,end,meeting,t){
  const out=phase(t,0,.48),take=phase(t,.52,1);
  return {point:t<.5?move(start,meeting,out,9):move(meeting,end,take,7),
   owner:t<.5?'giver':'receiver',giver:1-phase(t,.52,.94),receiver:phase(t,.06,.48)};
 }
 function point(stage,node,x,y){
  return new DOMPoint(x,y).matrixTransform(stage.getScreenCTM().inverse().multiply(node.getScreenCTM()));
 }
 function armOf(node,side){return node.layers.torso.querySelector('[data-rig-arm="'+side+'"]')}
 function hand(stage,node,side){
  return point(stage,armOf(node,side).querySelector('[data-rig-wrist]'),0,40);
 }
 function shoulder(stage,node,side){
  const arm=armOf(node,side),origin=point(stage,arm,0,48);
  const end=point(stage,arm,BODY_RIG.upperArm-48+BODY_RIG.forearm,48);
  return {x:origin.x,y:origin.y,radius:Math.abs(end.x-origin.x)};
 }
 // IK in the live shoulder's coordinates accounts for body scale, camera,
 // left/right mirroring and the actual distance from wrist to palm.
 function reach(stage,node,side,target,bend,closed=true){
  const arm=armOf(node,side);
  const local=new DOMPoint(target.x,target.y).matrixTransform(arm.getScreenCTM().inverse().multiply(stage.getScreenCTM()));
  const x=local.x,y=local.y-48-40,a=BODY_RIG.upperArm-48,b=BODY_RIG.forearm;
  const elbow=bend*Math.acos(Math.max(-1,Math.min(1,(x*x+y*y-a*a-b*b)/(2*a*b))));
  const lift=Math.atan2(-x,y)-Math.atan2(b*Math.sin(elbow),a+b*Math.cos(elbow));
  const deg=180/Math.PI;
  poseRigArm(arm,[lift*deg,elbow*deg,-(lift+elbow)*deg],{pose:closed?'fist':'relaxed',view:'edge'},cameraDirections[artworkView()]||0);
  remapSceneRefs(arm,node.prefix);
  return hand(stage,node,side);
 }
 // A palm target alone does not determine an elbow in depth. Guide it
 // down from the socket, lifting only as needed to reach the target.
 function guidedReach(stage,node,side,target,closed){
  const arm=armOf(node,side);
  const p=new DOMPoint(target.x,target.y).matrixTransform(arm.getScreenCTM().inverse().multiply(stage.getScreenCTM()));
  const x=p.x,y=p.y-48,upper=BODY_RIG.upperArm-48,span=BODY_RIG.forearm+40;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const reach=Math.hypot(x,y);
  const extend=phase(reach,upper+span*.27,upper+span);
  // A tucked upper arm unfolds toward distant targets. Keep a soft elbow.
  let ex=mix(upper*.04,x*upper/(upper+span),extend);
  let ey=mix(upper,Math.max(0,y)*upper/(upper+span),extend);
  const d=Math.hypot(x-ex,y-ey);
  if(d>span){
   ex=x+(ex-x)*span/d;
   ey=y+(ey-y)*span/d;
  }
  const a=Math.atan2(-ex,ey),b=Math.atan2(ex-x,y-ey);
  const flex=Math.atan2(Math.sin(b-a),Math.cos(b-a));
  const deg=180/Math.PI;
  const spec={pose:closed?'fist':'relaxed',view:'edge',
   upperScale:clamp(Math.hypot(ex,ey)/upper,.42,1.08),
   foreLength:clamp(Math.hypot(x-ex,y-ey)-40,48,BODY_RIG.forearm*1.08)};
  poseRigArm(arm,[a*deg,flex*deg,0],spec,cameraDirections[artworkView()]||0);
  remapSceneRefs(arm,node.prefix);
 }
 function fill(el,amount){
  const level=Math.min(1,Math.max(0,amount));
  const water=el.querySelector('[data-water]');
  if(water)water.setAttribute('transform','translate(0 -3) scale(1 '+level+') translate(0 3)');
 }
 return {phase,move,transfer,point,hand,shoulder,reach,guidedReach,fill};
})();

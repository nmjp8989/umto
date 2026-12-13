import {postureRig} from './postures.js';
import {garmentFit} from './garment.js?v=28';
import {humanoid} from './humanoid.js?v=24';
import {jewellery,kara} from './accessories.js?v=26';
import {longTop,shortSleeve,fittedTop,topSleeve,neckline} from './tops.js?v=27';
import {bindElbow} from './elbow.js?v=28';
import {gesture} from './gestures.js?v=22';
import {shoulderDrape} from './folds.js?v=8';
import {kameez,salwar,jutti,sleeves} from './suits.js?v=26';
import {proportions,fitVest} from './builds.js?v=19';
import {shadeCharacter} from './toon.js?v=10';
import * as T from './vendor/three.module.min.js';
import {radiusAt, wristFrame, addWatch, relaxedHand} from './hands.js?v=8';
import {group,oval,loft,stroke,patch,shade} from './geometry.js?v=3';
import {createHead} from './head.js?v=27';

const casual=c=>c.suit==="daisy"||c.suit==="sports";
function lowerBody(parent,c,b,rig){
  const {hips,lower:root}=rig;
  parent.add(hips);
  const waistband=group(root,'waist',0,-3.57,0);
  const legs=[];
  const pants=c.trouserColour,boot=c.shoeColour;
  if(!c.female||casual(c))loft(waistband,pants,[[3.26,.73,.393],[3.5,1.046,.634],[3.88,1.115,.657],[4.29,1.035,.609]]);
  for(const s of [-1,1]){
    const {leg:pivot,knee,foot:ankle}=rig.sides[legs.length];
    const leg=group(pivot,'cargo',0,-3.57,0);
    const thigh=(c.female&&!casual(c))||((c.clay||c.story)&&c.bottom==='plain'&&longTop(c))?salwar(leg,c.female?c:{...c,suit:'salwar'},s):loft(leg,pants,[[.495,.342,.35,s*.098],[.626,.395,.414,s*.097],[.745,.376,.389,s*.102],[.83,.396,.406,s*.097],[1.41,.381,.41,s*.09],[1.97,.40,.414,s*.05,.07],[2.104,.438,.444,s*.04,.058],[2.23,.422,.431,s*.039,.04],[2.89,.487,.52,s*.017],[3.51,.548,.61,0,0],[3.8,.49,.53]]);
    rig.sides[legs.length].trousers=thigh;
    let hem;
    if(c.suit==="daisy"||!c.female&&c.bottom==='jeans'){
      const pos=thigh.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        const y=pos.getY(i),k=1-.11*(1-T.MathUtils.smoothstep(y,1,3.2));
        pos.setX(i,pos.getX(i)*k);pos.setZ(i,pos.getZ(i)*k);
      }
      hem=group(leg,"jeans hem",0,1.96,0);
      loft(hem,shade(pants,1.45),[[-1.37,.362,.382,s*.093],[-1.21,.362,.368,s*.093]]);
    }
    if(!c.female&&(c.bottom==='cargo'||((!c.bottom||c.bottom==='auto')&&['vest','tee'].includes(c.top)))){
      const pocket=group(leg,'cargo pocket',s*.31,2.7,.38);
      pocket.rotation.y=s*.62;
      patch(pocket,shade(pants,.92),0,0,0,.43,.48,.061);
      patch(pocket,shade(pants,1.16),0,.184,.061,.449,.138,.033);
      oval(pocket,'#b49565',0,.17,.102,.035,.035,.015);
    }
    const foot=group(ankle,'boot',0,-b.ankle*(c.clay||c.story?b.legs/b.shoeSize:1),0);
    // Cancel nonuniform body scaling in the shoe's local frame. The sole
    // remains rigid as the ankle rotates, with the opening fixed to the shin.
    const socket=group(ankle,'shoe socket');
    socket.matrixAutoUpdate=false;
    socket.add(foot);
    const orientation=new T.Quaternion(),rotation=new T.Matrix4();
    const basis=new T.Matrix4();
    const cuff=c.female&&!casual(c)?.29:.495;
    // A short ankle bridges low-cut shoes and the trouser hem.
    loft(knee,c.skinColour,[[b.ankle-2.11,.159,.174,s*.097],
      [b.ankle-1.96,.18,.193,s*.097],[cuff-1.84,.186,.204,s*.097]]);
    const pos=thigh.geometry.attributes.position;
    const original=pos.array.slice();
    let moving=false;
    legs.push((phase,sway,side)=>{
      const update=phase!==null||moving||!!sway||!!side;
      moving=phase!==null||!!sway||!!side;
      const swing=phase!==null?s*Math.sin(phase):0;
      const lift=phase!==null?Math.max(0,s*Math.cos(phase)):.68*Math.max(0,s*sway);
      const bend=side?side.flex:.43*lift;
      if(hem)hem.rotation.x=bend;
      pivot.position.y=side?0:-.094*swing*swing+.095*lift;
      if(!side){
        pivot.rotation.set(-.245*swing-.21*lift,0,0);
        knee.rotation.set(bend,0,0);
        ankle.rotation.set(-pivot.rotation.x-bend+.11*lift,s*.145,0);
      }
      orientation.copy(pivot.quaternion).multiply(knee.quaternion).multiply(ankle.quaternion);
      rotation.makeRotationFromQuaternion(orientation);
      socket.matrix.copy(rotation).transpose()
        .multiply(basis.makeScale(b.shoeSize/b.hips,b.shoeSize/b.legs,b.shoeSize/b.hips))
        .multiply(rotation);
      socket.matrixWorldNeedsUpdate=true;
      if(!update)return;
      for(let i=0;i<pos.count;i++){
        const y=original[i*3+1],z=original[i*3+2];
        const a=bend*(1-T.MathUtils.smoothstep(y,1.65,2.25));
        pos.setY(i,1.96+(y-1.96)*Math.cos(a)-z*Math.sin(a));
        pos.setZ(i,z*Math.cos(a)+(y-1.96)*Math.sin(a));
      }
      pos.needsUpdate=true;
      thigh.geometry.computeVertexNormals();
    });
    if(c.footwear==='jutti'||(c.female&&(!c.footwear||c.footwear==='auto'))){jutti(foot,{...c,trimColour:c.trimColour||'#c49251'});continue}
    if(c.footwear==='trainer'||c.footwear==='loafer'){
      const sport=c.footwear==='trainer';
      loft(foot,sport?'#f7f6ef':'#302828',[[.02,.39,.64,0,.21],[.06,.45,.756,0,.21],[sport?.166:.102,.45,.756,0,.21]]);
      loft(foot,boot,[[.096,.439,.735,0,.21],[.28,.45,.73,0,.214],[.41,.389,.56,0,.111],[.67,.35,.363]]);
      for(let j=0;j<(sport?3:1);j++)stroke(foot,sport?'#fffaf1':'#bc995b',[[-.248,.334+j*.052,.65-j*.084],[0,.378+j*.052,.745-j*.084],[.248,.334+j*.052,.65-j*.084]],sport?.021:.043,.9);
      continue;
    }
    loft(foot,'#32282a',[[.03,.399,.638,0,.19],[.089,.46,.72,0,.206],[.174,.46,.721,0,.204],[.203,.437,.686,0,.204]]);
    loft(foot,boot,[[.168,.444,.693,0,.199],[.31,.451,.683,0,.201],[.415,.422,.605,0,.131],[.52,.368,.424],[.683,.344,.371]]);
    for(let j=0;j<3;j++){
      const y=.428+j*.069,z=.655-j*.092;
      stroke(foot,shade(boot,1.9),[[-.204,y-.036,z-.07],[0,y,z],[.204,y-.036,z-.07]],.022,.65);
    }
  }
  const point=new T.Vector3(),soleMatrix=new T.Matrix4();
  const soles=rig.sides.map(({foot})=>foot.getObjectByName('boot').children[0]);
  return (phase,sway,motion)=>{
    // Tuck the waistband into the kurta as the waist folds.
    waistband.position.y=-3.57-(motion?.down||0)*.39;
    hips.position.y=3.57*b.legs;
    legs.forEach((move,i)=>move(phase,sway,motion?.sides[i]));
    if(motion){
      let floor=Infinity;
      const contacts=motion.soles||soles;
      if(motion.floor)contacts.push(...rig.sides.map(side=>side.trousers));
      for(const sole of contacts){
        soleMatrix.identity();
        for(let node=sole;node!==parent;node=node.parent){
          if(node.matrixAutoUpdate)node.updateMatrix();
          soleMatrix.premultiply(node.matrix);
        }
        const p=sole.geometry.attributes.position;
        for(let i=0;i<p.count;i++)floor=Math.min(floor,point.fromBufferAttribute(p,i).applyMatrix4(soleMatrix).y);
      }
      hips.position.y-=floor;
      motion.drop=floor;
    }
    hips.updateMatrixWorld(true);
    rig.skeleton.update();
  };
}

function vest(parent,c,b){
  const cloth=c.shirtColour;
  const torso=group(parent,'utilityVest');
  loft(torso,cloth,[[3.93,1.102,.656],[4,1.167,.712],[4.49,1.125,.703],[4.91,1.106,.717],[5.42,1.207,.757],[5.72,1.304,.721],[5.979,1.297,.649],[6.146,1.023,.548],[6.266,.576,.429],[6.281,.381,.31]]);
  loft(torso,shade(cloth,.66),[[3.946,1.134,.684],[3.99,1.174,.724],[4.046,1.173,.726]]);
  // Enough horizontal sections to follow both a rounded belly and a V-shaped chest.
  loft(torso,'#354339',[[3.99,.149,.044,0,.708],[4.46,.156,.044,0,.71],
    [4.91,.163,.043,0,.726],[5.42,.172,.044,0,.756],[5.72,.179,.04,0,.728],
    [5.99,.24,.04,0,.639],[6.16,.36,.035,0,.548]],null,32);
  for(let j=0;j<4;j++)oval(torso,'#c59a5e',0,4.27+.439*j,[.765,.778,.803,.795][j],.038,.038,.016);
  for(const s of [-1,1]){
    stroke(torso,shade(cloth,1.28),[[s*.156,4,.754],[s*.169,5.02,.77],[s*.18,5.43,.79],[s*.183,5.799,.742],[s*.501,6.186,.471]],.044,.83);
    const pouch=group(torso,'vest pockets',s*.65,0,.582);
    pouch.rotation.y=s*.378;
    for(const [y,h] of [[4.453,.474],[5.246,.511]]){
      patch(pouch,shade(cloth,.773),0,y,0,.585,h,.072);
      patch(pouch,shade(cloth,1.086),0,y+.143,.068,.603,.17,.045);
      oval(pouch,'#cbab70',0,y+.137,.121,.049,.049,.02);
    }
  }
  neckline(torso,c,true);
  loft(torso,'#364438',[[5.955,.709,.597],[6.202,.582,.528],[6.325,.472,.45]]);
  fitVest(torso,b);
}
function arm(parent,s,c,b){
  const skin=c.skinColour;
  const shoulder=group(parent,'shoulder',s*1.304*b.span,b.shoulder,0);
  shoulder.scale.set(b.arm,b.reach,b.arm);
  const forearm=wristFrame(shoulder,s);
  // Retain the wrist/watch relationship while tapering from the biceps.
  const handSize=1+(b.arm-1)*.34;
  forearm.scale.set(handSize/b.arm,1,handSize/b.arm);
  forearm.updateMatrix();
  const v=new T.Vector3();
  const sleeve=loft(shoulder,skin,[[-2.144,.19,.19,s*.24,.261],[-2.08,.201,.201,s*.247,.237],
    [-1.68,.256,.278,s*.271,.101],[-1.42,.283,.293,s*.253,-.025],
    [-1.18,.269,.277,s*.229,-.06],[-.83,.314,.322,s*.184,-.041],
    [-.54,.335,.343,s*.144,-.02],[0,.327,.351],[.14,.227,.233]],
    (p,u)=>{
      const h=p[1]+2.31,r=radiusAt(h);
      const blend=1-T.MathUtils.smoothstep(h,.45,.88);
      v.set(r*Math.sin(u),h,r*Math.cos(u)).applyMatrix4(forearm.matrix);
      p[0]+=(v.x-p[0])*blend;p[1]+=(v.y-p[1])*blend;p[2]+=(v.z-p[2])*blend;
    });
  sleeve.name='arm skin';
  const fitted=!c.female&&(longTop(c)||['polo','tee','jacket','suit','hoodie','belted'].includes(c.top));
  if(c.female||fitted){
    // Tuck the covered part into the sleeve, leaving the exposed wrist unchanged.
    const p=sleeve.geometry.attributes.position,cuff=c.suit==='patiala'||shortSleeve(c)?-.88:-1.78;
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),w=.48*T.MathUtils.smoothstep(y,cuff-.015,cuff+.14);
      const center=s*Math.min(.23,.22*Math.abs(y));
      p.setX(i,p.getX(i)*(1-w)+center*w);
      p.setZ(i,p.getZ(i)*(1-w));
    }
    sleeve.geometry.computeVertexNormals();
  }
  if(casual(c))topSleeve(shoulder,c,s);
  else if(c.female)sleeves(shoulder,c,s);
  else if(fitted)topSleeve(shoulder,c,s);
  else{
    loft(shoulder,'#36463f',[[-.475,.352,.383,s*.152],[-.391,.38,.4,s*.145],[-.028,.398,.45,s*.038],[.247,.31,.367,-s*.049],[.32,.185,.227,-s*.068],[.339,.029,.04,-s*.07]]);
    loft(shoulder,'#263b34',[[-.506,.362,.389,s*.157],[-.47,.37,.401,s*.157],[-.413,.383,.409,s*.148]]);
  }
  if(s===-1&&c.watch)addWatch(forearm,s);
  if(s===1||(c.clay&&!c.watch))kara(forearm,c.kara);
  const wrist=relaxedHand(forearm,s,skin);
  return {shoulder,elbow:bindElbow(shoulder,forearm,s,b),wrist};
}

export function character(scene,c){
  const root=group(scene,c.id);
  const b=proportions(c);
  b.ankle=(c.footwear==='jutti'||(c.female&&!casual(c))) ? .29 : .495;
  b.shoeSize=T.MathUtils.clamp(b.legs,c.clay||c.story?.94:.68,1.12);
  const headY=8.12+b.rise-(c.female?.529:c.youth==='teen'?.46:c.story?(c.youth?.47:.34):c.clay?(c.youth==='baby'?.43:.22):0);
  const rig=humanoid({...b,headY});
  const legs=lowerBody(root,c,b,rig);
  const upper=group(root,'chest');
  const dress=casual(c)?fittedTop(upper,c,b):c.female?kameez(upper,c,b):(longTop(c)||['polo','tee','jacket','suit','hoodie','belted'].includes(c.top))?fittedTop(upper,c,b):vest(upper,c,b);
  const scarf=c.female&&['chunni','layered','shoulders'].includes(c.headwear)?shoulderDrape(upper,c,b):null;
  const garment=(c.female&&!casual(c))||longTop(c)?garmentFit(b,rig,upper,c):null;
  const arms=[arm(upper,-1,c,b),arm(upper,1,c,b)];
  jewellery(upper,c,b);
  const face=createHead(root,c,b);
  const head=root.getObjectByName('head');
  head.position.y=headY;
  const posture=postureRig(root,rig,{...b,headY},head,c.skinColour);
  const cane=c.cane?walkingStick(root,arms[0].shoulder.getObjectByName('hand')):null;
  const veil=head.getObjectByName('embroidered veil'),tail=upper.getObjectByName('chunni end');
  if(c.finish==="toon")shadeCharacter(root,c.female);
  else root.traverse(item=>{
    if(!item.isMesh)return;
    const part=item.parent.name;
    if(!item.name.endsWith(' skin')&&['fitted top','turban','kameez','chunni','parna','keski','utilityVest','cargo','shoulder','vest pockets','cargo pocket'].includes(part)){
      item.material.roughness=1;
      // Fine cotton weave in object space so the texture turns with the mesh.
      item.material.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 cloth;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncloth=position;');
        shader.fragmentShader='varying vec3 cloth;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
          vec2 uv=vec2(cloth.x+cloth.z,cloth.y)*125.;
          float fade=1.-smoothstep(.45,2.6,length(fwidth(uv)));
          diffuseColor.rgb*=1.+fade*.055*(sin(uv.x)*cos(uv.y)+.45*sin(uv.y*.58));
        `);
      };
    }
  });
  return {root,skeleton:rig.skeleton,dimensions:{...b,headY},pose(time,mood,active,options){
    const breath=active?Math.sin(time*2.1):0;
    const phase=active&&options?.walk?time*5.55:null;
    const stride=phase===null?0:Math.sin(phase);
    const move=gesture(options?.action,options?.actionTime??time,options?.duration);
    const sway=move?.dance?move.beat*move.blend:0;
    const motion=posture(options?.action,options?.actionTime??time,options?.duration)||rig.sample(options?.action,options?.actionTime??time,options?.duration);
    legs(phase,sway,motion);
    motion?.place?.();

    const bob=.045*stride*stride+.054*sway*sway;
    upper.position.y=.021*breath-bob;
    upper.rotation.y=.045*stride+.085*sway;
    upper.rotation.x=motion?.pitch||0;
    upper.position.z=0;
    head.position.set(0,headY-bob,0);
    if(motion){
      upper.rotation.set(motion.pitch,motion.yaw,0,'YXZ');
      // Rotate around the waist and keep the head attached to the neck.
      upper.position.set(0,-b.hip,0).applyQuaternion(upper.quaternion);
      upper.position.y+=b.hip-motion.drop;
      head.position.applyQuaternion(upper.quaternion).add(upper.position);
    }
    const fit=motion&&garment;
    if(fit)fit.prepare(motion);
    dress?.(stride+.31*sway,fit);
    scarf?.(time,stride,active);
    for(const [i,{shoulder,wrist,elbow}] of arms.entries()){
      const s=i*2-1,close=c.female&&options?.folded&&!options.walk;
      const side=motion?.sides[i];
      const pose=side?{rotation:side.arm.quaternion,lift:0,bend:side.bend,turn:0,pitch:.04,roll:0}:move?.arm(s);
      const mix=side?1:move?.blend||0;
      if(motion?.posture){
        elbow(false,null,0,motion.reach(s));
        wrist.pose(null);
        continue;
      }
      elbow(close,pose,mix);
      if(close){wrist.pose(null);continue}
      if(fit)fit.clearArm(shoulder,s);
      if(pose){
        wrist.pose(.2+(pose.pitch-.2)*mix,s*pose.roll*mix+s*.037*(1-mix));
      }else{
        shoulder.rotation.set(s*stride*.24,0,s*(b.angle+.006*breath));
        wrist.pose(.20+.016*breath,s*(.037+.008*breath));
      }
    }
    cane?.(!motion&&!move&&phase===null);
    face(time,mood,active,{...options,stride});
    if(motion?.down)head.quaternion.slerp(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.19),motion.down);
    if(motion)head.quaternion.premultiply(upper.quaternion);
    if(fit){fit.outerLayer(tail);fit.outerLayer(veil)}
  }};
}

// A planted cane needs a dedicated action for locomotion. Limit it to standing.
function walkingStick(root,hand){
  const stick=group(root,'walking stick'),anchor=new T.Vector3();
  loft(stick,'#623718',[[0,.052,.052],[.91,.061,.061],[.97,.083,.083]]);
  oval(stick,'#512b15',0,.984,0,.109,.042,.235);
  for(const h of [.032,.904])loft(stick,'#c99c54',[[h,.065,.065],[h+.014,.065,.065]]);
  return visible=>{
    stick.visible=visible;
    if(!visible)return;
    anchor.set(0,-.39,-.092);
    root.worldToLocal(hand.localToWorld(anchor));
    stick.position.set(anchor.x,0,anchor.z+.065);
    stick.scale.y=anchor.y;
  };
}

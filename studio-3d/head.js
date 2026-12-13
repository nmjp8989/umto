import {khanda} from './badges.js';
import {hasProfile,wrappedStyle} from './wraps.js?v=20';
import {haircut,dastar,styledMoustache} from './grooming.js?v=19';
import {spectacles,earrings} from './accessories.js?v=19';
import {portrait} from './portrait.js?v=8';
import {coiffure,chunni} from './drape.js?v=27';
import {beardLayers,moustacheLayers} from './hair.js?v=11';
import * as T from './vendor/three.module.min.js';
import {mouth,eyePair} from './features.js?v=19';
import {solveFace,clamp} from './acting.js';
import {group,oval,loft,stroke,shade} from './geometry.js?v=3';

// Fitted turns run above the brow, clear each ear and tuck under the
// occiput. Work in head coordinates so both wraps follow the same skull.
function fitWrap(wrap,color){
  const round=wrap.name==='keski';
  const count=round?4:3;
  for(let j=0;j<count;j++){
    const fold=loft(wrap,shade(color,.75+j*.056),
      [[-.14,.92,.92],[0,1.004,1.004],[.13,1.028,1.028],[.55,1.034,1.034],[1,1.019,1.019],[1.25,.929,.929]],
      (p,u)=>{
        const sin=Math.sin(u),cos=Math.cos(u),back=Math.max(0,-cos);
        const low=.192+.64*cos-.29*back-.09*Math.sin(Math.PI*back)+.019*Math.sin(3*u);
        const high=.73+.28*cos;
        const y=low+(high-low)*(j+p[1]*1.29)/count+
          sin*(round?.024:.095)*(j%2?-1:1)*back;
        const tuck=Math.max(0,-y-.29);
        const radius=1.052-.58*tuck*tuck-.15*tuck+.022*j-.13*T.MathUtils.smoothstep(cos,.31,.86);
        const offset=Math.hypot(p[0],p[2])-1;
        p[0]=sin*(radius+offset);
        p[1]=y-wrap.position.y;
        p[2]=cos*(radius-.047+offset+.025*back)-wrap.position.z+.075*tuck;
      },120);
    fold.name='Nape fold '+j;
  }
}

function parna(head,color){
  const wrap=group(head,'parna',0,.84,-.05);
  loft(wrap,shade(color,.74),[[-.33,.95,.83],[.04,1.125,1.026],[.44,1.07,.97],[.75,.86,.78],[.91,.48,.47],[.966,.01,.01]],
    (p,u,t)=>{p[1]+=.32*Math.cos(u)*(1-t)});
  // Each turn is a complete convex band. Successive turns cross at the brow.
  for(let j=0;j<5;j++){
    const w=[1.09,1.157,1.145,1.035,.83][j];
    const band=loft(wrap,shade(color,[.92,1,.96,1.04,1.02][j]),
      [[-.22,.87,.87],[-.144,.979,.979],[-.102,1,1],[.014,1.006,1.006],[.132,.974,.974],[.216,.88,.88]],
      (p,u,t)=>{
        const s=Math.sin(u),c=Math.cos(u);
        p[0]*=w;p[2]*=w*.927;
        p[1]+=-.115+j*.187+c*(.29-.049*j)+(.216-j*.04)*(j%2?1:-1)*s;
        p[1]+=.011*Math.sin(5*u+j+t);
      },88);
    band.name='Wrap '+(j+1);
  }
}

function keski(head,color){
  const wrap=group(head,'keski',0,.84,-.073);
  loft(wrap,color,[[-.47,.82,.83],[-.25,1.086,1.03],[.12,1.15,1.08],[.56,1.067,.98],[.92,.73,.71],[1.081,.245,.273],[1.09,.01,.01]],
    (p,u,t)=>{p[1]+=.32*Math.cos(u)*(1-t)});
  for(let j=0;j<7;j++){
    const w=[1.067,1.142,1.172,1.176,1.114,.983,.805][j];
    loft(wrap,shade(color,.85+.026*j),[[-.169,.91,.91],[-.086,.98,.98],[-.034,1,1],[.075,.994,.994],[.151,.937,.937]],
      (p,u)=>{
        p[0]*=w;p[2]*=w*.956;
        p[1]+=-.234+j*.178+Math.cos(u)*(.24-.031*j)+.064*Math.sin(u+.21*j);
      },88);
  }
}

// Store the undeformed surface once so poses can be sampled in any order.
function deformation(mesh,weights){
  const geo=mesh.geometry,pos=geo.attributes.position;
  const base=pos.array.slice(),targets=[];
  for(let i=0;i<pos.count;i++){
    const [x,y,z]=base.subarray(i*3,i*3+3);
    const change=weights(x,y,z,i);
    if(change)targets.push([i,change]);
  }
  return pose=>{
    for(const [i,change] of targets){
      const j=i*3;
      change(pose,pos,i,base[j],base[j+1],base[j+2]);
    }
    pos.needsUpdate=true;
    geo.computeVertexNormals();
  };
}

function skinMotion(face,c){
  const colors=new Float32Array(face.geometry.attributes.position.count*3);
  const base=new T.Color(c.skinColour),warm=new T.Color(c.female?'#d05949':'#b24739');
  const closeCut=!c.female&&['stubble','trimmed'].includes(c.beard);
  const pigment=new T.Color(c.beardColour||'#211918');
  const move=deformation(face,(x,y,z,i)=>{
    const front=clamp(z*3);
    const cheek=front*Math.exp(-(((Math.abs(x)-.61)/.3)**2+((y+.175)/.205)**2));
    const bridge=front*Math.exp(-((x/.22)**2+(y/.29)**2));
    const chin=clamp((-y-.48)*2.3)*front;
    const muzzle=front*Math.exp(-((x/.35)**2+((y+.64)/.22)**2));
    // Recess the face behind the lip opening. Weight peaks behind the
    // lower teeth and falls to zero before the corners and chin.
    const cavity=c.female?front*Math.exp(-(((x/.314)**4)+((y+.652)/.149)**4)):0;
    const side=x>0?1:0;
    const temple=front*Math.exp(-(((Math.abs(x)-.88)/.27)**2+((y-.23)/.49)**2));
    const browShadow=T.MathUtils.smoothstep(y,.39,.88);
    const socket=c.female?front*Math.exp(-(((Math.abs(x)-.452)/.34)**2+((y-.19)/.188)**2)):0;
    const underNose=c.female?front*Math.exp(-((x/.189)**2+((y+.335)/.052)**2)):0;
    const age=(c.ageDetail||0)*front;
    const hollow=Math.exp(-(((Math.abs(x)-.46)/.29)**2+((y+.067)/.083)**2));
    const tone=base.clone().lerp(warm,cheek*.34+bridge*.11+temple*.08)
      .multiplyScalar(1-age*(.24*hollow+.14*temple)-.14*browShadow-.06*temple-.44*socket-.2*underNose);
    if(closeCut){
      const a=Math.abs(x),short=c.beard==='trimmed';
      const line=-.754+.62*a*a+(short?.085:0);
      const density=clamp((line-y)*14)*clamp((z+.19)*6)*clamp((Math.hypot(x,(y+.59)*2)-.31)*9);
      const grain=.5+.5*Math.sin(i*271.17+Math.sin(i*3.01)*17);
      tone.lerp(pigment,density*(short?.95+.05*grain:.415+.27*grain));
    }
    tone.toArray(colors,3*i);
    if(z<0)return;
    return (f,p,i,x,y,z)=>{
      const lift=f.sides[side].cheek;
      p.setXYZ(i,x*(1+cheek*(.036*lift+.078*(c.cheekbones||0))),
        y+(c.female?.042:.089)*cheek*lift-.155*chin*f.open,
        z+(c.female?.021:.047)*cheek*lift-.046*chin*f.open+(c.female?.019:.049)*muzzle-cavity*(.017+.063*f.open));
    };
  });
  face.geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  // Bind the pigment to the resting surface so cheek motion carries it along.
  if(c.finish==='toon')face.geometry.setAttribute('skinRest',face.geometry.attributes.position.clone());
  face.material.vertexColors=true;
  face.material.color.set(0xffffff);
  return move;
}

function facialHair(head,c){
  const jaw=group(head,'jaw',0,-.48,0),color=c.beardColour;
  const movements=[];
  if(c.beard==='goatee'||c.beard==='patch'){
    const small=c.beard==='patch';
    const tuft=loft(jaw,color,small?
      [[-.49,.025,.024,0,.91],[-.4,.112,.077,0,.927],[-.325,.146,.052,0,.946]]:
      [[-.96,.031,.04,0,.71],[-.75,.23,.185,0,.73],[-.55,.32,.231,0,.78],[-.35,.27,.1,0,.896],[-.31,.12,.061,0,.929]]);
    movements.push(deformation(tuft,()=> (f,p,i,x,y,z)=>{
      p.setXYZ(i,x+f.sway*.22,y-.18*f.open+(small?0:Math.min(0,y+.35)*((c.beardLength||1)-1)),z-.04*f.open);
    }));
  }
  const lengths={boxed:.65,spade:1.23,ducktail:1.11,pointed:1.36,wide:1.04,wavy:1.44,sikhLong:1.62,sikhRinglets:1.29,fork:1.32,square:.89,rolled:.57};
  const full=Object.hasOwn(lengths,c.beard)||['tapered','bushyReference','rounded'].includes(c.beard);
  if(full){
    const beard=group(jaw,c.beard);
    const tapered=c.beard==='tapered';
    // Change length below the mouth. Scaling the whole beard pulls the
    // upper edge off the cheeks or up over the lower lip on short beards.
    const length=(c.beardLength||1)*(lengths[c.beard]??(tapered?1.17:c.beard==='rounded'?.62:1));
    const profile=[[-1.29,.035,.03,0,.46],[-1.224,.36,.32,0,.438],[-1.05,.685,.597,0,.385],[-.76,.962,.799,0,.264],[-.46,1.068,.887,0,.216],[-.16,1.075,.857,0,.178],[.045,1.027,.811,0,.136],[.155,.981,.788,0,.111]];
    // The hairline dips below the lip in front and climbs to the ears.
    const surface=loft(beard,color,profile,(p,u,t)=>{
      const s=Math.sin(u),co=Math.cos(u);
      const ripple=.025*Math.sin(19*u+1.8*t)+.018*Math.sin(31*u-2*t)+.01*Math.cos(47*u);
      const back=Math.max(0,-co);
      if(c.beard==='rounded')p[0]*=1-.23*(1-t)**2;
      // Shape the free ends only. The mouth and temple anchors stay shared.
      const tip=1-T.MathUtils.smoothstep(t,.07,.59);
      if(c.beard==='boxed'){p[0]*=1+.32*tip;p[1]+=.2*tip;}
      if(c.beard==='spade'){p[0]*=1-.36*tip;p[1]-=.23*tip*Math.max(0,co)**6;}
      if(c.beard==='ducktail'){
        p[0]*=1-.64*tip;
        p[2]+=.25*tip;
      }
      if(c.beard==='pointed')p[0]*=1-.81*(1-t)**1.25;
      if(c.beard==='wide')p[0]*=1+.39*tip;
      if(c.beard==='wavy'){
        p[0]+=.082*Math.sin(17*t+u)*tip;
        p[2]+=.072*Math.cos(17*t+u)*tip;
      }
      if(c.beard==='square'){
        p[0]*=1+.48*tip;
        p[1]+=.26*Math.max(0,(-p[1]-.89)/.4);
      }
      if(c.beard==='fork'){
        p[0]*=1-.21*tip;
        p[1]+=tip*(.34*Math.exp(-((p[0]/.168)**2))-.119);
      }
      if(c.beard==='rolled'){
        p[0]*=1+.21*tip;
        p[2]+=.164*tip;
      }
      if(c.beard==='sikhLong')p[0]*=1-.26*tip;
      if(c.beard==='sikhRinglets')p[0]*=1+.19*tip;
      if(tapered)p[0]*=1-.51*(1-t)**1.3;
      p[0]+=ripple*s*(1-.78*t**4);
      p[2]+=ripple*co+.48*back**1.6+.082*Math.max(0,co)*t**3;
      p[1]+=.19*back;
      p[1]+=t*t*t*(.39*s*s-.437*Math.max(0,co)**4-.09);
      // Roll the top edge back into the jaw so the cap stays inside the face.
      if(t>.935)p[2]-=.13*Math.max(0,co)*((t-.935)/.065)**2;
    },128);
    beardLayers(beard,surface,color,128,c.beard);
    beard.traverse(part=>{
      if(!part.isMesh)return;
      movements.push(deformation(part,(x,y,z)=>{
        const free=clamp((-y-.27)*1.05)**2;
        const extension=(length-1)*Math.min(0,y+.36);
        const hinge=clamp((z+.04)*.96)*clamp((.22-y)*1.72);
        const root=clamp(1-Math.abs(y+.19)*2.2)*clamp(z);
        const side=x>0?1:0;
        return (f,p,i,x,y,z)=>{
          const drop=f.open*hinge;
          p.setXYZ(i,x*(1+.123*(c.jawWidth||0)*clamp(-y*2))+free*f.sway,y+extension-.09*(c.chinLength||0)*free-.213*drop+free*f.lag+.037*root*f.sides[side].smile,
            z+Math.max(0,-extension)*.73+free*f.lag*.63+drop*(.091*y+.022)-.04*root*drop);
        };
      }));
    });
    for(const side of [-1,1]){
      // Sideburns are anchored to the temples, independent of jaw motion.
      const temple=group(head,'sideburn');
      temple.scale.x=side;
      loft(temple,color,[[-.49,.055,.104,.974,.258],[-.31,.103,.228,1.002,.258],
        [-.09,.08,.177,1.009,.227],[.095,.071,.13,1.01,.203],
        [.28,.069,.139,1.005,.2],[.46,.048,.115,.98,.188]],
        (p,u,t)=>{
          p[0]-=.23*(p[2]-.205)+.006*Math.cos(12*u+4*t);
        },48);
    }
  }
  const ink=c.moustacheColour||color;
  if(c.moustache!=='none')for(const side of [-1,1]){
    const m=group(head,'fullParted');
    const locks=['pencil','handlebar','walrus','chevron','dali'].includes(c.moustache)?[styledMoustache(m,{...c,beardColour:ink},side)]:[
      stroke(m,ink,[[side*.005,-.427,1.084],[side*.122,-.416,1.112],[side*.299,-.456,1.043],[side*.476,-.467,.952],[side*.632,-.402,.83]],.093,.065),
      moustacheLayers(m,ink,side)
    ];
    for(const lock of locks)movements.push(deformation(lock,x=>{
      const t=clamp(Math.abs(x)/.41);
      return (f,p,i,x,y,z)=>{
        const smile=f.sides[side>0?1:0].smile;
        p.setXYZ(i,x*(1+.052*smile),y+.104*smile*t*t-.014*f.open*t,
          z+.059*f.round*(1-t)+.021*Math.max(0,smile)*t);
      };
    }));
  }
  return f=>movements.forEach(move=>move(f));
}

export function createHead(parent,c,b){
  const head=group(parent,'head',0,8.12,0);
  head.scale.set(c.faceWidth*c.headSize/98,c.headSize/98,c.headSize/98);
  const skin=c.skinColour;
  if(c.female)head.scale.multiplyScalar(.78);
  const face=c.female?portrait(head,c):loft(head,skin,[[-1.1,.12,.22,0,.52],[-.98,.55,.59,0,.286],[-.75,.862,.849,0,.063],[-.43,1.004,.98,0,.014],[-.19,1.065,1.002],[.122,1.039,.978],[.61,1.044,.995],[1.03,.93,.826],[1.36,.54,.55],[1.46,.05,.05]],null,100);
  // Reshape the resting rings before capturing animation weights.
  const points=face.geometry.attributes.position;
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),y=points.getY(i),z=points.getZ(i);
    const jaw=T.MathUtils.smoothstep(-y,.32,.92);
    const chin=T.MathUtils.smoothstep(-y,.77,1.06);
    const slope=T.MathUtils.smoothstep(y,.29,.81)*clamp(z);
    points.setXYZ(i,x*(1+.17*jaw*(c.jawWidth||0)*clamp(Math.abs(x)*1.7)),
      y-.105*chin*(c.chinLength||0),z-.083*slope*(c.forehead||0));
  }
  face.geometry.computeVertexNormals();
  // Sample the shaped forehead in local space so lines follow the skull.
  if(c.foreheadLines<0){
    const ray=new T.Raycaster();
    for(const s of [-1,1]){
      const path=[];
      for(let i=0;i<=12;i++){
        const t=i/12,x=s*(.058+.09*t*t),y=.315+.28*t;
        ray.set(new T.Vector3(x,y,2),new T.Vector3(0,0,-1));
        const hit=ray.intersectObject(face,false)[0];
        if(hit)path.push([x,y,hit.point.z+.004]);
      }
      if(path.length>2)stroke(head,shade(skin,.58),path,.013);
    }
  }
  if(c.foreheadLines>0){
    const ray=new T.Raycaster();
    const count=Math.max(1,Math.round(3*c.foreheadLines));
    for(let row=0;row<count;row++){
      const path=[];
      for(let i=-12;i<=12;i++){
        const x=i*(.033-row*.004),y=.608+row*.082+.21*x*x;
        ray.set(new T.Vector3(x,y,2),new T.Vector3(0,0,-1));
        const hit=ray.intersectObject(face,false)[0];
        if(hit)path.push([x,y,hit.point.z+.003]);
      }
      if(path.length>2)stroke(head,shade(skin,.69),path,.009);
    }
  }
  if(c.crease){
    const ray=new T.Raycaster();
    for(const s of [-1,1])for(let j=0;j<2;j++){
      const path=[];
      for(let i=0;i<=9;i++){
        const t=i/9,eye=c.crease>0;
        const x=s*(eye?.753+.157*t:.23+.21*t+.039*j);
        const y=eye?.112-.092*t*j+.046*t:-.291-.332*t-.036*j;
        ray.set(new T.Vector3(x,y,2),new T.Vector3(0,0,-1));
        const hit=ray.intersectObject(face,false)[0];
        if(hit)path.push([x,y,hit.point.z+.003]);
      }
      if(path.length>2)stroke(head,shade(skin,.64),path,.009);
    }
  }
  const skinPose=skinMotion(face,c);
  const eyes=c.bead>.5?beadEyes(head,c):eyePair(head,c);
  if(c.hooked){
    loft(head,skin,[[-.432,.025,.03,0,1.28],[-.34,.123,.143,0,1.225],
      [-.19,.152,.197,0,1.155],[.12,.104,.115,0,1.017],[.38,.061,.04,0,.965]],
      p=>{p[0]*=c.noseWidth;p[2]+=(c.noseBridge-1)*.07});
    oval(head,'#68412c',.61,-.291,.841,.03,.038,.027);
  }
  for(const side of [-1,1]){
    const ear=group(head,'ear',side*1.077,-.137,-.047);
    ear.scale.setScalar(1+.14*(c.earSize||0));
    ear.scale.x*=1+.28*(c.earWidth||0);
    ear.rotation.y=side*(.48+.34*(c.earAngle||0));
    oval(ear,skin,0,0,0,.223,.345,.156);
    oval(ear,shade(skin,.59),side*.02,.015,.105,.133,.21,.066);
    oval(ear,skin,-side*.04,-.06,.143,.083,.111,.038);
    stroke(ear,shade(skin,1.05),[[side*.02,-.153,.173],[side*.1,-.024,.171],[side*.105,.113,.159],[side*.023,.189,.151],[-side*.054,.12,.153]],.022);
  }
  if(!c.female){
    const nose=group(head,'broad nose',0,0,.904);
    nose.scale.x=c.noseWidth;
    nose.scale.z=1+.22*(c.noseBridge||0);
    loft(nose,skin,[[-.343,.089,.1,0,.205],[-.28,.19,.169,0,.196],[-.181,.179,.176,0,.16],[.025,.118,.117,0,.062],[.28,.137,.071,-.002,.006],[.378,.07,.031,0,-.013]]);
    for(const s of [-1,1]){
      oval(nose,skin,s*.148,-.254,.132,.112,.084,.114);
      oval(nose,shade(skin,.33),s*.138,-.31,.192,.056,.022,.044);
    }
  }
  let hair,cloth;
  if(c.female){

    if(hasProfile(c.headwear))fitWrap(wrappedStyle(head,c.keskiColour,c.headwear,c),c.keskiColour);
    else if(['keski','layered'].includes(c.headwear)){
      keski(head,c.keskiColour);
      const cap=head.getObjectByName('keski');
      fitWrap(cap,c.keskiColour);
      if(c.headwear==='layered')cap.scale.set(.973,.934,.954);
    }else cloth=coiffure(head,c.headwear==='shoulders'?{...c,headwear:'none'}:c);
    if(['layered','chunni'].includes(c.headwear))cloth=chunni(head,c,b);
  }else{
    if(c.headwear==='patka')patka(head,c.headwearColour);
    else if(c.headwear==='none')haircut(head,c);
    else if(hasProfile(c.headwear))fitWrap(wrappedStyle(head,c.headwearColour,c.headwear,c),c.headwearColour);
    else{
    const wrap=c.headwear==='turban'?dastar:c.headwear==='keski'?keski:parna;
    wrap(head,c.headwearColour);
    fitWrap(head.getObjectByName(c.headwear),c.headwearColour);
    }
    hair=facialHair(head,c);
  }
  if(c.story&&c.headwear==='layered')khanda(head,'#f8ecda',0,1.18,1.1,.73);
  if(c.story&&c.headwear==='chunni'&&['braid','twin'].includes(c.hair)){
    for(const s of c.hair==='twin'?[-1,1]:[1])frontBraid(head,c,s);
  }
  spectacles(head,c);earrings(head,c);
  const lips=mouth(head,skin,c.female,c);
  return (time,mood,active,options)=>{
    const f=solveFace(time,mood,active,options);
    for(const [index,side] of f.sides.entries()){
      const offset=(c.asymmetry||0)*(index?1:-1);
      side.brow+=offset*.26;
      side.smile+=offset*.14;
      side.aperture*=1+.075*offset;
    }
    skinPose(f);
    for(const eye of eyes)eye(f);
    lips(f);
    // Sample the previous syllable rather than integrating frame deltas.
    // Seeking or exporting at another frame rate gives the same pose.
    const delayed=options?.previousOpen??f.open;
    const step=options?.stride??0;
    f.sway=active?.018*Math.sin(time*1.86)+.046*step:0;
    f.lag=active?.085*(f.open-delayed)+.011*Math.sin(time*2.1)+.034*step*step:0;
    hair?.(f);
    head.rotation.set(f.nod+(active?.012*Math.sin(time*2.3):0),
      .048*f.look+(active?.031*Math.sin(time*.89):0),f.lean);
    cloth?.(time,step,active);
  };
}

function patka(head,color){
  const cap=group(head,'patka',0,.105,0);
  loft(cap,color,[[.14,1.035,1],[.26,1.119,1.09],[.69,1.128,1.107],
    [1.16,.984,.987],[1.46,.592,.62],[1.56,.02,.02]],(p,u,t)=>{
    p[1]+=.48*Math.cos(u)*(1-t)**2;
  });
  for(let i=0;i<3;i++){
    const h=.18+i*.105;
    loft(cap,shade(color,.85+i*.06),[[h,1.055,1.045],[h+.092,1.137,1.1],[h+.17,1.11,1.095]],
      (p,u)=>{p[1]+=(.45-.035*i)*Math.cos(u)+.055*Math.sin(u)});
  }
  oval(cap,color,0,1.72,.12,.495,.397,.5);
  for(const h of [1.49,1.56])oval(cap,shade(color,.8),0,h,.12,.51,.08,.51);
}

function beadEyes(head,c){
  return [-1,1].map((s,i)=>{
    const x=s*(.37+.075*(c.eyeSpacing||0)),size=c.eyeSize||0;
    const eye=group(head,'bead eye',x,.095,.91);
    const baby=c.youth==='baby';
    const ball=oval(eye,c.eyeColour,0,0,0,.095+.031*size,.101+.064*size,.074);
    ball.material.roughness=.38;
    if(baby||c.story||c.bead>.99&&c.eyeSize>.95){
      oval(eye,'#fff9ed',0,0,-.014,.251,.216,.104);
      ball.position.z=.083;
      ball.scale.set(.166,.182,.051);
      oval(eye,'#1f1411',0,.012,.128,.1,.115,.023);
      oval(eye,'#fffefa',-.049,.082,.15,.033,.033,.01);
    }else oval(eye,'#f9ecdb',-.028,.04,.067,.013,.013,.009);
    const slope=c.browSlope||0,arch=c.browArch||0;
    const brow=stroke(head,c.browColour||c.hairColour||c.beardColour,
      [[s*.14,.375-.1*slope,.987],[s*.31,.433+.05*arch,.954],
       [s*.52,.427+.09*slope+.06*arch,.879],[s*.68,.302+.12*slope,.756]],
      .062+.021*(c.browWeight||0),.25);
    return f=>{
      const side=f.sides[i];
      eye.position.x=x+f.look*.061;
      eye.position.y=.095+f.up*.05;
      eye.position.z=(c.female?.945:.99)-.46*eye.position.x**2;
      const scale=c.story?.55+.24*size:!baby&&size>.95?.83:1;
      eye.scale.set(scale,scale*Math.max(.085,side.aperture*(1+.12*(c.lidHeight||0))),1);
      brow.position.y=side.brow*.115+(baby?.014:0);
    };
  });
}

function frontBraid(head,c,s){
  const plait=group(head,'front braid'),color=c.hairColour;
  const path=new T.CatmullRomCurve3([[.975,-.22,.242],[.892,-.911,.599],[.787,-1.51,.94],[.655,-2.18,1.149],[.581,-2.74,1.03]].map(([x,y,z])=>new T.Vector3(s*x,y,z)));
  for(let j=0;j<19;j++){
    const t=j/18,p=path.getPointAt(t),r=.146-.052*t;
    oval(plait,shade(color,j%2?.81:1),p.x+.039*(j%2?1:-1),p.y,p.z,r,r*1.45,r).rotation.z=(j%2?1:-1)*.61;
  }
  const end=path.getPointAt(1);
  oval(plait,c.trimColour,end.x,end.y,end.z,.122,.061,.13);
  oval(plait,color,end.x,end.y-.173,end.z,.108,.15,.104);
}

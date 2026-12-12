import * as T from './vendor/three.module.min.js';
import {group,loft,mesh,stroke,oval,shade} from './geometry.js?v=3';

// Rows from the crown to the open ends. The opening widens at eye level,
// then narrows towards the collar. The keski needs its own crown clearance.
export function chunni(head,c,b){
  const hood=group(head,'chunni'),layered=c.headwear==='layered';
  const sx=head.scale.x,sy=head.scale.y;
  const span=b.span/sx;
  const crown=layered?2.052:1.69;
  const radius=layered?1.256:1.172;
  const collar=-1.35/sy;
  const rows=[
    [crown,.001,.001,Math.PI,-.12],[crown-.047,.462,.455,Math.PI,-.115],
    [crown-.24,.894,.867,Math.PI,-.098],
    [crown-.477,1.142,1.096,layered?Math.PI:2.462,-.085],
    [layered?1.235:1.047,radius,1.188,layered?Math.PI:2.265,-.066],
    [layered?1.11:.922,radius+.01,1.217,layered?2.63:2.146,-.054],
    [.618,radius+.023,1.194,layered?2.14:1.847,-.041],[.125,1.314,1.165,1.656,-.043],
    [-.451,1.329,1.21,1.593,-.113],[-1.042,1.306,1.18,1.766,-.072],
    [collar+.29,Math.max(1.23,span*1.16),1.224,1.784,.018],
    [collar-.21,span*1.41,1.314*b.depth,1.61,-.059],
    [collar-.73,span*1.39,1.232*b.depth,1.084,-.19],
    [collar-1.39*b.trunk,span*1.31,1.217*b.depth,1.014,-.267],
    [collar-2.26*b.trunk,span*1.28,1.195*b.belly,1.06,-.299],
    [collar-3.47*b.trunk,span*1.37,1.18*b.belly,1.09,-.306]
  ];
  const curves=rows[0].map((_,j)=>new T.CatmullRomCurve3(rows.map(r=>new T.Vector3(0,r[j],0)),false,'catmullrom',.42));
  const points=[],indices=[],colors=[],weights=[];
  const cloth=new T.Color(c.headwearColour),gold=new T.Color(c.trimColour);
  const n=144,m=90;
  for(let j=0;j<=m;j++){
    const [y,w,d,arc,z]=curves.map(curve=>curve.getPoint(j/m).y);
    for(let i=0;i<=n;i++){
      const u=i*2/n-1,a=u*Math.min(Math.PI,arc),edge=Math.abs(u);
      const loose=T.MathUtils.smoothstep(j,38,81);
      const fall=Math.max(0,(j-62)/(m-62));
      const fold=loose*(.054*Math.cos(15*a+j*.025)+.026*Math.sin(27*a))+.012*Math.sin(a*9)*Math.min(1,j/6);
      const side=Math.abs(a)===Math.PI?0:Math.sin(a);
      const x=(w+fold)*side;
      const shoulder=Math.sin(a)**4;
      const height=y+(layered?0:.086*Math.sin(a)**2*Math.exp(-(((j-18)/10)**2)))+fall*(1.26*shoulder+.11*(1-edge)-.284*u+.046*Math.cos(a*8));
      const back=z-(d+fold)*Math.cos(a)-fall*.15*Math.cos(a);
      points.push(j===0?0:x,height,j===0?-.12:back);
      weights.push(loose);
      const margin=Math.min(i,n-i);
      const trim=(j>=(layered?24:12)&&(margin<=1||margin===3))||j>=m-1||j===m-4;
      const motif=j>37&&margin===5&&j%4===0;
      const color=(trim||motif?gold:cloth).clone().multiplyScalar(.93+.10*Math.cos(15*a+j*.025));
      color.toArray(colors,colors.length);
      const k=points.length/3-1;
      if(i&&j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(indices);
  const clothMesh=mesh(hood,0xffffff,g);
  clothMesh.name='embroidered veil';
  clothMesh.material.side=T.DoubleSide;
  clothMesh.material.vertexColors=true;
  const p=g.attributes.position,inv=new T.Quaternion(),v=new T.Vector3();
  // Keep the neckline in torso space as the actor turns her head.
  return (t,stride,active)=>{
    inv.copy(head.quaternion).invert();
    for(let i=0;i<p.count;i++){
      const k=i*3,w=weights[i];
      v.fromArray(points,k).multiply(head.scale).applyQuaternion(inv).divide(head.scale);
      const flutter=active?w*w*(.033*Math.sin(t*1.8+points[k])+.076*stride):0;
      p.setXYZ(i,points[k]+w*(v.x-points[k])+flutter,
        points[k+1]+w*(v.y-points[k+1]),points[k+2]+w*(v.z-points[k+2])-.048*w*stride*points[k]);
    }
    p.needsUpdate=true;g.computeVertexNormals();
  };
}

export function coiffure(head,c){
  const color=c.hairColour,style=c.hair;
  const cap=group(head,'parted hair');
  loft(cap,color,[[-.71,.78,.73],[-.315,1.069,1.04],[.19,1.108,1.05],[.675,1.097,1.044],[1.09,.986,.899],[1.411,.69,.661],[1.568,.342,.36],[1.604,.01,.01]],
    (p,u,t)=>{
      const front=Math.max(0,Math.cos(u));
      p[1]+=front*(1.411+.09*Math.sin(Math.abs(u)*5))*(1-T.MathUtils.smoothstep(t,0,.62));
      p[2]-=.036;
    },96);
  for(const s of [-1,1]){
    for(let i=0;i<6;i++){
      const k=i/5;
      stroke(cap,shade(color,1.12+.47*Math.sin(i*3)),[[s*.009,.798+k*.68,.945-k*.495],
        [s*.362,.873+k*.551,.939-k*.48],[s*.761,.731+k*.449,.736-k*.438],
        [s*.977,.435+k*.46,.421-k*.421],[s*1.046,.125+k*.425,.09-k*.29],
        [s*.92,-.17+k*.368,-.524],[s*.502,-.365+k*.31,-.916]],.093,.14);
    }
    stroke(cap,color,[[s*.971,.521,.401],[s*1.023,.217,.266],[s*1.044,-.11,.258],[s*1.022,-.365,.34]],.057,.03);
  }
  for(const s of [-1,1]){
    stroke(cap,shade(color,1.4),[[s*.76,.736,.72],[s*.867,.402,.614],[s*.913,.114,.534],[s*.99,-.132,.375],[s*.914,-.439,.497],[s*.942,-.688,.421]],.041,.014);
    for(let i=0;i<4;i++){
      const rise=i*.073;
      stroke(cap,shade(color,1.26+.29*Math.sin(i*4)),[[s*.009,.749+rise,.965-rise*.418],
        [s*.205,.861+rise,.934-rise*.47],[s*.509,.856+rise*.947,.839-rise*.531],
        [s*.767,.662+rise,.727-rise*.49],[s*.937,.412+rise,.476-rise*.385],
        [s*1.038,.124+rise,.234-rise*.36]],.052,.045);
    }
  }
  if(c.headwear!=='none')return;
  const fall=group(head,'hair lengths',0,-.316,-.812);
  if(style==='bun'){
    oval(fall,color,0,-.195,-.369,.676,.564,.502);
    for(let i=-2;i<=2;i++)stroke(fall,shade(color,1.36),[[-.584,-.34+i*.084,-.482],[-.34,-.169+i*.148,-.774],[.145,-.19+i*.16,-.835],[.585,-.125+i*.089,-.501]],.076);
  }else if(style==='waves'||style==='pony'){
    if(style==='pony'){
      fall.position.y=.412;
      oval(fall,c.trimColour,0,0,-.343,.36,.215,.245);
    }
    for(let i=-6;i<=6;i++){
      const a=i/6,w=style==='pony'?.4:.999;
      const path=Array.from({length:8},(_,j)=>{
        const x=a*w*(.76+.23*Math.sin(j*.52))+.086*Math.sin(j*1.9+i*.46);
        const root=style==='waves'?Math.max(0,1-j/2):0;
        return [x,.21-j*.46+.19*Math.cos(i*.6)*j/7+root*(.78-.24*a*a),
          -.332+.43*x*x-.159*Math.sin(j*.6)-.064*Math.cos(i*2)+root*.245];
      });
      stroke(fall,shade(color,1.11+.29*Math.sin(i*3)),path,style==='pony'?.169:.244,.15);
    }
  }else{
    const twin=style==='twin';
    for(const s of twin?[-1,1]:[0]){
      const plait=group(fall,'plait',s*.69,.066,twin?.245:0);
      if(twin)plait.rotation.z=s*.075;
      const r=twin?.16:.221;
      for(let i=0;i<13;i++){
        const side=i%2?1:-1,t=i/13;
        const lobe=oval(plait,shade(color,1.13+.29*Math.sin(i*4)),side*r*.423,-i*.213,-.237-.139*Math.sin(t*2.9),r*(1.27-.42*t),.348,r*1.18);
        lobe.rotation.z=-side*.62;
      }
      oval(plait,c.trimColour,0,-2.79,-.263,r,.11,r);
      oval(plait,color,0,-3.02,-.239,r*.92,.215,r*.84);
    }
  }
  return (t,stride,active)=>{
    const factor=style==='bun'?0:1;
    fall.rotation.z=active?factor*(.046*Math.sin(t*1.93)+.109*stride):0;
  };
}

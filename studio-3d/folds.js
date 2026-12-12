import * as T from './vendor/three.module.min.js';
import {mesh,group} from './geometry.js?v=3';

// A panel has a lengthwise warp and a pleated cross-section. Colour and
// stitch placement are bound to the original cloth, independent of its pose.
function panel(parent,c,name,n,m,point){
  const positions=[],colors=[],indices=[];
  const base=new T.Color(c.headwearColour),gold=new T.Color(c.trimColour);
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const t=i/n,v=j/m;
    const [x,y,z,shade]=point(t,v);
    const hem=j===m||j===m-4||j===0;
    const stitch=(j===m-6&&i%4===0)||(j===m-2&&i%2===0);
    positions.push(x,y,z);
    (hem||stitch?gold:base).clone().multiplyScalar(shade).toArray(colors,colors.length);
    const k=positions.length/3-1;
    if(i&&j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const obj=mesh(parent,0xffffff,g);
  obj.material.vertexColors=true;
  obj.material.side=T.DoubleSide;
  obj.name=name;
  return obj;
}

export function shoulderDrape(parent,c,b){
  const scarf=group(parent,'chunni');
  const shoulder=b.hip+2.21*b.trunk;
  // Over both shoulders and down across the bodice, from neckline to border.
  const frontPanel=panel(scarf,c,'folded neckline',128,48,(t,v)=>{
    const u=t*2-1,a=u*2.39,h=Math.cos(a),front=Math.max(0,h);
    const phase=5.36*Math.PI*v+1.45*Math.sin(a*1.52)+.33*Math.sin(5*a)+v*v;
    const crest=Math.sin(phase)+.17*Math.sin(phase*2+.48);
    const radius=.69+.9*v;
    const x=b.span*radius*Math.sin(a)+.055*Math.cos(a)*Math.sin(v*4);
    const sag=(.492+.842*v)*Math.pow(front,1.54);
    const lift=.028*crest+.019*Math.sin(a*3+1);
    const y=shoulder+.148-.63*Math.max(0,-h)-.141*v*v-(sag+.041*v-.102*u)*b.trunk+lift*(1-.7*front);
    const depth=(.918+.058*Math.sin(v*3.6)-.168*v**3)*b.depth;
    const wrap=.143*Math.sin(a)**2*T.MathUtils.smoothstep(h,0,.32);
    const z=(depth+.056*crest)*h+.027*front+.024*Math.sin(phase*.52)*front+wrap;
    return [x,y,z,.876+.15*crest+.052*Math.cos(a*2)];
  });
  // One longer end passes behind the upper arm and swings at the hem.
  const fall=panel(scarf,c,'chunni end',72,40,(t,v)=>{
    const flute=Math.sin(5*Math.PI*v+1.9*t);
    const ease=T.MathUtils.smoothstep(t,0,.28);
    const x=b.span*(.715+.796*v)+(.205+.097*v)*ease+.057*flute;
    const y=shoulder+.024-(3.44+.83*v)*b.legs*t-.133*v+.039*flute;
    const z=-.263-.517*ease-.134*flute+.147*v-.14*t;
    return [x,y,z,.88+.18*flute];
  });
  const p=fall.geometry.attributes.position,rest=p.array.slice();
  const bib=frontPanel.geometry.attributes.position,flat=bib.array.slice();
  return (time,stride,active)=>{
    // Shoulder anchors stay still. Delay increases towards the lower border.
    for(let i=0;i<bib.count;i++){
      const k=3*i,v=Math.floor(i/129)/48;
      const weight=v*Math.sin(Math.PI*(i%129)/128)**3;
      const sway=active?weight*(.015*Math.sin(time*2.12-1.23*v)+.045*stride):0;
      bib.setXYZ(i,flat[k]+sway,flat[k+1]-.39*sway,flat[k+2]+.29*sway);
    }
    bib.needsUpdate=true;
    frontPanel.geometry.computeVertexNormals();
    for(let i=0;i<p.count;i++){
      const k=i*3,t=(i%73)/72;
      const sway=active?t*t*(.071*Math.sin(time*1.8-2*t)+.147*stride):0;
      p.setXYZ(i,rest[k]+sway,rest[k+1],rest[k+2]+sway*.72);
    }
    p.needsUpdate=true;
    fall.geometry.computeVertexNormals();
  };
}

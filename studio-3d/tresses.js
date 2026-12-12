import * as T from './vendor/three.module.min.js';
import {mesh,stroke,shade} from './geometry.js?v=3';

// Sweep an uninterrupted surface from the centre part to the nape. Pigment
// varies along the comb lines, keeping the fine strands attached at any scale.
export function sweptHair(cap,color){
  for(const side of [-1,1]){
    const positions=[],colors=[],indices=[];
    const n=50,m=128,base=new T.Color(color);
    for(let j=0;j<=m;j++){
      const k=j/m,arch=Math.sin(Math.PI*k);
      const part=-.019+.014*Math.sin(k*3.8)+side*.001;
      const curve=new T.CatmullRomCurve3([
        [part,.812+.683*k,.984-.47*k+.087*arch],
        [side*.19,.869+.555*k,1.012-.48*k+.08*arch],
        [side*.481,.869+.471*k,.93-.459*k+.042*arch],
        [side*.744,.687+.491*k,.794-.464*k],
        [side*.928,.418+.486*k,.56-.406*k],
        [side*1.046,.146+.488*k,.266-.383*k],
        [side*1.057,-.045+.455*k,-.163-.26*k],
        [side*.885,-.28+.376*k,-.664],[side*.294,-.419+.27*k,-.961]
      ].map(v=>new T.Vector3(...v)));
      for(let i=0;i<=n;i++){
        const t=i/n,p=curve.getPoint(t);
        const phase=k*6*Math.PI+.61*Math.sin(10*t+side)+.43*Math.sin(21*k+side);
        const crest=Math.sin(phase);
        const sheen=.5+.5*Math.cos(14*t+1.4*k+side*.37);
        const strand=.18*Math.cos(j*2.4+.82*Math.sin(j*9.2)+t*5);
        const depth=.015*crest*arch+.057*Math.sin(Math.PI*t);
        p.addScaledVector(p.clone().normalize(),depth);
        // Roll the hairline back into the forehead, avoiding a floating shelf in profile.
        if(j<6){
          const turn=(1-j/6)**2*Math.max(0,1-t*1.9);
          p.z-=.088*turn;
          p.y+=.018*turn;
        }
        positions.push(...p.toArray());
        const value=(1.38+.28*crest+strand+.96*sheen)*(1-.51*Math.exp(-43*k));
        base.clone().multiplyScalar(value).toArray(colors,colors.length);
        if(i&&j){
          const a=positions.length/3-1;
          indices.push(a-n-2,a-1,a,a-n-2,a,a-n-1);
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const panel=mesh(cap,0xffffff,geo);
    panel.material.side=T.DoubleSide;panel.material.vertexColors=true;
    panel.name='swept fringe';
    for(let i=0;i<3;i++){
      const a=.014*i;
      stroke(cap,shade(color,1.28+i*.38),[[side*.71,.754,.755],[side*.876,.442,.596],
        [side*(.969+a),.159,.414],[side*(.929+a),-.089,.46],[side*(.907+a),-.229,.528],
        [side*(.961+a),-.425,.452],[side*(.942+a),-.637+.031*i,.387]],i?.009:.037,.015);
    }
  }
}

// Three interlaced strands with a compressed depth at each crossing.
export function braid(parent,color,width){
  for(let i=0;i<3;i++){
    const curve=[];
    for(let j=0;j<=80;j++){
      const t=j/80,a=t*8.4*Math.PI+2*i*Math.PI/3;
      const radius=width*(1-.34*t);
      curve.push(new T.Vector3(radius*Math.sin(a),.139-t*2.96,
        -.245-.16*Math.sin(t*2.92)+radius*.58*Math.sin(2*a)));
    }
    const tube=new T.TubeGeometry(new T.CatmullRomCurve3(curve),148,width*.81,14,false);
    const attr=tube.attributes.position,colors=[];
    for(let j=0;j<attr.count;j++){
      const t=Math.floor(j/15)/148;
      const center=tube.parameters.path.getPointAt(t);
      const p=new T.Vector3().fromBufferAttribute(attr,j).lerp(center,.35*t);
      attr.setXYZ(j,p.x,p.y,p.z);
      shade(color,1.35+.19*Math.sin(j%15*2.7)+.23*Math.sin(28*t+i)).toArray(colors,colors.length);
    }
    tube.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    tube.computeVertexNormals();
    const lock=mesh(parent,0xffffff,tube);
    lock.material.vertexColors=true;lock.name='braided lock';
  }
}

import * as T from './vendor/three.module.min.js';
import {mesh} from './geometry.js?v=3';

// Batch the painted locks and fine tips into one draw per moving region.
// The stable variation is indexed by strand, never by frame.
export function strands(parent,colour,name,paths){
  const points=[],indices=[],colors=[];
  const base=new T.Color(colour);
  for(const {path,width,tone} of paths){
    const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));
    const segments=12;
    const {normals,binormals}=curve.computeFrenetFrames(segments,false);
    for(let i=0;i<=segments;i++){
      const t=i/segments,centre=curve.getPointAt(t);
      const r=width*(.025+Math.sin(Math.PI*t)**.62)*(1.15-.52*t);
      for(let j=0;j<5;j++){
        const a=j*2*Math.PI/5,k=points.length/3,h=j===4?k-4:k+1;
        const p=centre.clone().addScaledVector(normals[i],r*Math.cos(a)).addScaledVector(binormals[i],r*Math.sin(a));
        points.push(p.x,p.y,p.z);
        base.clone().multiplyScalar(tone*(.88+.21*t)).toArray(colors,colors.length);
        if(i)indices.push(k-5,h-5,k,k,h-5,h);
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const layer=mesh(parent,0xffffff,geometry);
  layer.name=name;
  layer.material.vertexColors=true;
  return layer;
}

// Sample the beard's actual cross sections, including its taper and cheek line.
export function beardLayers(beard,surface,colour,segments,style){
  const pos=surface.geometry.attributes.position,rows=pos.count/segments-1;
  function sample(u,v,depth){
    const a=(u/(2*Math.PI)+1)*segments;
    const i=Math.floor(a),j=Math.min(rows-1,Math.floor(v*rows));
    const at=(k,h)=>new T.Vector3().fromBufferAttribute(pos,k*segments+h%segments);
    const row=k=>at(k,i).lerp(at(k,i+1),a-i);
    const p=row(j).lerp(row(j+1),v*rows-j);
    return [p.x+depth*Math.sin(u),p.y,p.z+depth*Math.cos(u)];
  }
  const paths=[];
  for(let i=-15;i<=15;i++){
    const u=i*.103,phase=i*2.39;
    for(let n=0;n<3;n++){
      const fine=n===2,top=n===1?.62+.09*Math.cos(phase):.955;
      const end=n===0?.25+.09*Math.sin(phase):.052+.04*Math.cos(phase);
      const path=[];
      for(let k=0;k<=8;k++){
        const t=k/8;
        const a=u*(1-.13*t)+.033*n+.034*Math.sin(t*6+phase+n);
        const depth=fine?.036+.026*Math.sin(t*3):-.021+.012*Math.cos(phase+n);
        const p=sample(a,top+(end-top)*t,depth);
        if(style==='sikhRinglets'){
          const curl=t*16+phase+n*.5,r=.078*Math.sin(t*2.55);
          p[0]+=r*Math.sin(curl);
          p[2]+=r*(1+Math.cos(curl));
        }
        if(style==='rolled')p[2]+=.094*Math.sin(t*Math.PI);
        if(n===1)p[1]-=.065*t**4;
        if(fine&&i%4===0)p[0]+=.047*Math.sign(i)*t**3;
        path.push(p);
      }
      paths.push({path,width:fine?.009:.071+.012*Math.sin(phase),tone:fine?1.85+.52*Math.cos(phase):1.18+.32*Math.sin(phase+n)});
    }
  }
  strands(beard,colour,'beard layers',paths);
}

export function moustacheLayers(parent,colour,side){
  const paths=[];
  for(let i=-3;i<=3;i++){
    const h=i*.017,z=.021*Math.cos(i*.47);
    paths.push({width:.013+.005*Math.cos(i),tone:1.5+.58*Math.sin(i*2+side),
      path:[[.029,-.426+h*.42,1.12],[.156,-.419+h,1.178+z],[.31,-.45+h,1.116+z],
        [.48,-.464+h,.997+z],[.635+.012*i,-.405+h*.65,.835],[.69,-.36+h,.763]].map(([x,y,z])=>[side*x,y,z])});
  }
  return strands(parent,colour,'moustache layers',paths);
}

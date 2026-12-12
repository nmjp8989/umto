import * as T from './vendor/three.module.min.js';

export function group(parent,name,x=0,y=0,z=0){
  const node=new T.Group();
  node.name=name;
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}
export const shade=(color,amount)=>new T.Color(color).multiplyScalar(amount);
export function mesh(parent,color,geo,x=0,y=0,z=0){
  const surface=new T.MeshStandardMaterial({color,roughness:.86,metalness:0});
  const shape=new T.Mesh(geo,surface);
  shape.position.set(x,y,z);
  parent.add(shape);
  return shape;
}
export function oval(parent,color,x,y,z,rx,ry,rz){
  const obj=mesh(parent,color,new T.SphereGeometry(1,36,24),x,y,z);
  obj.scale.set(rx,ry,rz);
  return obj;
}

// Sections ascend from sole to crown. Closed rings share normals across
// the seam. The optional warp sculpts asymmetric folds and hair volume.
export function loft(parent,color,rows,warp,segments=64){
  const points=[],faces=[];
  const last=rows.length-1,steps=last*5;
  function sample(i,t,j){
    const a=rows[Math.max(i-1,0)][j]||0,b=rows[i][j]||0;
    const c=rows[i+1][j]||0,d=rows[Math.min(last,i+2)][j]||0;
    return b+.5*t*((c-a)+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
  }
  for(let k=0;k<=steps;k++){
    const i=Math.min(last-1,Math.floor(k/5)),t=k/5-i;
    const [y,w,r,cx,cz]=[0,1,2,3,4].map(j=>sample(i,t,j));
    for(let a=0;a<segments;a++){
      const u=a*2*Math.PI/segments;
      const p=[cx+Math.max(.001,w)*Math.sin(u),y,cz+Math.max(.001,r)*Math.cos(u)];
      warp?.(p,u,k/steps);
      points.push(...p);
      if(k){
        const l=k*segments+a,h=k*segments+(a+1)%segments;
        faces.push(l-segments,h-segments,l,l,h-segments,h);
      }
    }
  }
  for(let i=2;i<segments;i++){
    const n=steps*segments;
    faces.push(0,i,i-1,n,n+i-1,n+i);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return mesh(parent,color,geo);
}

// Tapered curved locks, brows, stitching and piping.
export function stroke(parent,color,path,radius,taper=.04){
  const curve=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)));
  const steps=22,sides=10,geo=new T.TubeGeometry(curve,steps,radius,sides,false);
  const pos=geo.attributes.position,v=new T.Vector3();
  for(let i=0;i<=steps;i++){
    const center=curve.getPointAt(i/steps);
    const scale=taper+(1-taper)*Math.pow(Math.sin(Math.PI*i/steps),.56);
    for(let j=0;j<=sides;j++){
      const k=i*(sides+1)+j;
      v.fromBufferAttribute(pos,k).sub(center).multiplyScalar(scale).add(center);
      pos.setXYZ(k,v.x,v.y,v.z);
    }
  }
  geo.computeVertexNormals();
  return mesh(parent,color,geo);
}
export function patch(parent,color,x,y,z,w,h,d,r=.04){
  const path=new T.Shape();
  const a=w/2,b=h/2;
  r=Math.min(a,b,r);
  path.moveTo(-a+r,-b);
  path.lineTo(a-r,-b);path.quadraticCurveTo(a,-b,a,-b+r);
  path.lineTo(a,b-r);path.quadraticCurveTo(a,b,a-r,b);
  path.lineTo(-a+r,b);path.quadraticCurveTo(-a,b,-a,b-r);
  path.lineTo(-a,-b+r);path.quadraticCurveTo(-a,-b,-a+r,-b);
  return mesh(parent,color,new T.ExtrudeGeometry(path,{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:5}),x,y,z);
}
export function dispose(root){
  const maps=new Set();
  root.traverse(item=>{
    if(item.material?.map)maps.add(item.material.map);
    item.geometry?.dispose();item.material?.dispose();
  });
  for(const map of maps)map.dispose();
  root.removeFromParent();
}

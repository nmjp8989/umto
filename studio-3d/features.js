import * as T from './vendor/three.module.min.js';
import {mesh,shade} from './geometry.js?v=3';
import {clamp} from './acting.js';

// A continuous curved patch. Rows run from the lower rim to the upper
// rim. All patches of a feature use the same column samples at the seams.
function sheet(parent,name,color,rows=5,n=48){
  const geo=new T.BufferGeometry(),faces=[];
  const pos=new T.BufferAttribute(new Float32Array((n+1)*(rows+1)*3),3).setUsage(T.DynamicDrawUsage);
  const uv=new T.BufferAttribute(new Float32Array((n+1)*(rows+1)*2),2);
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    const a=j*(n+1)+i,b=a+n+1;
    faces.push(a,a+1,b,b,a+1,b+1);
  }
  geo.setAttribute('position',pos);geo.setAttribute('uv',uv);geo.setIndex(faces);
  const surface=mesh(parent,color,geo);
  surface.name=name;surface.frustumCulled=false;
  surface.material.side=T.DoubleSide;
  return {
    surface,
    column(i,x,y0,y1,z0,z1,bulge,texture){
      for(let j=0;j<=rows;j++){
        const t=j/rows,k=j*(n+1)+i,y=y0+(y1-y0)*t;
        pos.setXYZ(k,x,y,z0+(z1-z0)*t+bulge*4*t*(1-t));
        if(texture)uv.setXY(k,.5+(x-texture.x)/1.02,.5+(y-texture.y)/1.02);
      }
    },
    finish(){pos.needsUpdate=true;uv.needsUpdate=true;geo.computeVertexNormals()}
  };
}

export function mouth(head,skin,female=false,c={}){
  const lip=new T.Color(skin).lerp(new T.Color(female?'#9e3e37':'#b9574f'),female?.8:.53);
  const upper=sheet(head,'upper lip',shade(lip,.76)),lower=sheet(head,'lower lip',lip);
  const cavity=sheet(head,'oral cavity','#411521');
  const teeth=sheet(head,'teeth','#fff3da'),tongue=sheet(head,'tongue','#d4666a');
  const gum=sheet(head,'chin transition',skin);
  const philtrum=sheet(head,'philtrum',skin);
  return f=>{
    const half=(female?.345:.321)*f.width*(1+.15*(c.mouthWidth||0));
    for(let i=0;i<=48;i++){
      const u=i/24-1,x=u*half,a=Math.abs(u);
      const arch=Math.pow(Math.max(0,1-u*u),.76-.27*f.round);
      const corner=f.sides[u<0?0:1].smile;
      const center=(female?-.567:-.538)+(female?.119:.079)*corner*u*u-.042*f.open*u*u;
      const gap=((female?.011:.012)+.268*f.open)*arch;
      const top=center+.015*arch*f.open-.004*arch*Math.cos(2*Math.PI*u);
      const bottom=top-gap;
      const depth=(female?1.004:.996)-.535*x*x+(female?.032:.056)*arch+(female?.052:.075)*f.round*arch;
      const lowDepth=depth-.045*f.open*arch;
      const thickness=(female?.075:.049)*arch*(1+.31*(c.lipVolume||0));
      const upperEdge=top+thickness*(.78+(.16+.22*(c.cupid||0))*Math.sin(a*9));
      const lowerEdge=bottom-thickness;
      const z=depth-.019*arch;
      const topTooth=top-.006*arch;
      const height=Math.min(.078*f.show,Math.max(0,gap*.66))*clamp((1-a)*3);
      const base=bottom+.001*arch;
      const tip=base+Math.min(gap*.86,gap*f.tongue*.91)*clamp(1-u*u*1.86);
      cavity.column(i,x,bottom,top,lowDepth-.012*arch,z,-.012*arch);
      teeth.column(i,x,topTooth-height,topTooth,depth-.015*arch,depth-.007*arch,.003*arch);
      const tongueDepth=female?.01*(1-a):0;
      tongue.column(i,x,base,tip,lowDepth-.003*arch,lowDepth+.008*arch+tongueDepth,.009*arch);
      upper.column(i,x,top,upperEdge,depth,depth-.016*arch,.016*arch);
      lower.column(i,x,lowerEdge,bottom,lowDepth-.021*arch,lowDepth,.021*arch);
      gum.column(i,x,lowerEdge-.17*arch,lowerEdge,.80-.46*x*x,lowDepth-.021*arch,.021*arch);
      philtrum.column(i,x,upperEdge,upperEdge+.13*arch,depth-.016*arch,.95-.5*x*x,.005*arch);
    }
    teeth.surface.visible=f.show>.018&&f.open>.045;
    tongue.surface.visible=f.tongue>.045&&f.open>.08;
    for(const patch of [upper,lower,cavity,teeth,tongue,gum,philtrum])patch.finish();
    // Blend normals into the surrounding face instead of a hard crease
    // across each corner where the flexible lip meets the chin.
    for(const patch of [gum,philtrum]){
      const {position,normal}=patch.surface.geometry.attributes;
      for(let i=0;i<normal.count;i++){
        const x=position.getX(i),y=position.getY(i);
        const slope=Math.min(.24,Math.max(0,-y-.55));
        normal.setXYZ(i,x,-slope,Math.sqrt(1-x*x-slope*slope));
      }
      normal.needsUpdate=true;
    }
  };
}

// One painted iris atlas shared by both eyes. Sliding its UVs beneath
// moving lid boundaries clips the pupils naturally through a blink.
function irisMap(eyeColour,female){
  const n=384,bytes=new Uint8Array(n*n*4);
  const iris=new T.Color(eyeColour).convertLinearToSRGB();
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n-.5,y=(j+.5)/n-.5;
    const r=Math.hypot(x,y),t=Math.atan2(y,x);
    const fibre=1+.094*Math.sin(t*46)+.056*Math.cos(t*78+r*170);
    const glow=(1.37-.81*Math.sin(t))*fibre;
    let rgb=[255,245,230];
    if(r<.134)rgb=[41,24,24];
    if(r<.12)rgb=[iris.r,iris.g,iris.b].map(v=>Math.min(255,255*v*glow));
    if(r<.081)rgb=[27,16,21];
    if(Math.hypot(x+.043,y-.052)<.033)rgb=[255,254,245];
    if(Math.hypot(x-.064,y+.05)<.013)rgb=[255,220,174];
    if(female){
      const shade=1-.32*clamp((y+.032)*7)-.19*clamp((r-.144)*7);
      const edge=clamp((r-.119)/.019);
      if(r>.134)rgb=[255,231,205];
      else if(r>.076)rgb=[102,60,33].map((ch,k)=>(ch*.48+255*[iris.r,iris.g,iris.b][k]*.68)*(.91-.43*Math.sin(t))*fibre*(1-.65*edge));
      else rgb=[31,14,17];
      rgb=rgb.map(ch=>ch*shade);
      if(Math.hypot(x+.049,y-.042)<.026)rgb=[255,247,224];
      if(Math.hypot(x-.066,y+.046)<.012)rgb=[226,174,103];
    }
    bytes.set([...rgb,255],(j*n+i)*4);
  }
  const map=new T.DataTexture(bytes,n,n);
  map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
  return map;
}
export function eyePair(head,c){
  const map=irisMap(c.eyeColour,c.female);
  return [-1,1].map((s,index)=>{
    const white=sheet(head,'eye',0xffffff,12);
    white.surface.material.map=map;
    const upper=sheet(head,'upper eyelid',shade(c.skinColour,.94),6);
    const lower=sheet(head,'lower eyelid',c.skinColour);
    const lash=sheet(head,'lash','#2c1617',3);
    const fan=c.female?Array.from({length:7},()=>sheet(head,'lash tip','#321a18',1,4)):[];
    const line=sheet(head,'lower lash',shade(c.skinColour,.44),2);
    const fold=sheet(head,'lid crease',shade(c.skinColour,.64),2);
    const brow=sheet(head,'eyebrow',c.browColour||(c.female?c.hairColour:c.beardColour),7);
    return f=>{
      const side=f.sides[index];
      const size=1+.17*(c.eyeSize||0)-.06*(c.ageDetail||0);
      const mid=s*((c.female?.439:.418)+(c.eyeSpacing||0)*.067);
      const iris={x:mid-s*.018+f.look*.116,y:.114+f.up*.074};
      for(let i=0;i<=48;i++){
        const u=i/24-1,x=mid+u*(c.female?.285:.307)*size;
        const shape=Math.pow(Math.max(0,1-u*u),.79+.32*(c.lidCurve||0));
        const opening=side.aperture*shape*size*(1+.39*(c.lidHeight||0));
        const balance=(c.lidBalance||0)*.36;
        const socket=.985-.542*x*x-.093*x**4;
        const seam=.083+s*u*((c.female?.029:.011)+.044*(c.eyeTilt||0))+shape*(.042*side.cheek-.015-.033*side.closed);
        const bottom=seam-(c.female?.092:.121)*opening*(1-balance);
        const top=seam+(c.female?.146:.161)*opening*(1+balance);
        const z=socket+(c.female?.013:.018)+(c.female?.007:.04)*shape;
        const lo=z+.018*shape,hi=z+.026*shape;
        white.column(i,x,bottom,top,lo,hi,.044*shape,iris);
        lash.column(i,x,top-.006*shape,top+(c.female?.047:.026)*shape,hi+.003,hi+.004,.005*shape);
        if(c.female){
          // The tips use the same lid curve as the lash line, including on blinks.
          const j=(s>0?i:48-i)-40;
          if(j>=0&&j<fan.length){
            for(let k=0;k<=4;k++){
              const t=k/4;
              const y=top+.011*shape+(.024+.034*t)*t*(.72+.31*Math.sin(j*4));
              const depth=hi+.011+.045*t-.017*t*t;
              fan[j].column(k,x+s*(.027+.006*j)*t,y,y+.014*(1-t),depth,depth,.001);
            }
          }
        }
        line.column(i,x,bottom-.013*shape,bottom+.003*shape,lo+.004,lo+.002,.003*shape);
        upper.column(i,x,top+.022*shape,top+.127*shape,hi,z-.057*shape,.009*shape);
        lower.column(i,x,bottom-.107*shape,bottom-.009*shape,z-.058*shape,lo,.01*shape);
        fold.column(i,x,top+.063*shape,top+.072*shape,z+.009*shape,z+.003*shape,.002);
        const bx=mid+u*(c.female?.325:.358);
        const by=(c.female?.305:.362)+.142*side.brow+.074*shape*(c.browArch||0)+.083*(c.browSlope||0)*s*u+.097*f.tilt*(-s*u)+(c.female?.093:.086)*shape+(c.female?.024:-.027)*s*u;
        const bz=1.008-.505*bx*bx-.116*bx**4;
        const thick=(c.female?.052:.074)*shape*(1-.4*s*u)*(1+.43*(c.browWeight||0));
        brow.column(i,bx,by-thick,by+thick,bz-.006,bz-.012,.048*shape);
      }
      for(const tip of fan)tip.finish();
      white.surface.visible=side.aperture>.022;
      for(const part of [white,upper,lower,lash,line,fold,brow])part.finish();
    };
  });
}

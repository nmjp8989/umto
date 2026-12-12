import * as T from './vendor/three.module.min.js';

// Keep lighting attached to the same studio key light through an orbit.
// The soft bands give the model painted shadows without flattening its shape.
export function shadeCharacter(root,soft=false){
  root.traverse(item=>{
    if(!item.isMesh)return;
    const name=item.parent.name;
    const fabric=!item.name.endsWith(' skin')&&['fitted top','turban','kameez','chunni','parna','keski','utilityVest','cargo','shoulder','vest pockets','cargo pocket'].includes(name);
    const material=item.material;
    const skin=item.geometry.hasAttribute('skinRest');
    const neck=item.name==='neck skin';
    const stitched=item.geometry.hasAttribute('woven');
    material.customProgramCacheKey=()=>(soft?'portrait-':'')+(neck?'neck':skin?'skin':stitched?'embroidery':fabric?'fabric':'paint');
    material.onBeforeCompile=shader=>{
      if(stitched)shader.uniforms.thread={value:material.userData.thread};
      const source=skin?'skinRest':stitched?'woven':'position';
      shader.vertexShader=(skin?'attribute vec3 skinRest;\n':stitched?'attribute vec3 woven;\n':'')+'varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos='+source+';');
      shader.fragmentShader=(stitched?'uniform vec3 thread;\n':'')+'varying vec3 localPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.58,.86,.68));
        float lightness=dot(normal,key);
        float shadowBand=smoothstep(-.08,.035,lightness);
        float highlight=smoothstep(.54,.72,lightness);
        vec3 tint=mix(vec3(.54,.46,.48),vec3(.99,.93,.865),shadowBand);
        tint+=highlight*vec3(.26,.25,.235);
        vec3 painted=diffuseColor.rgb*tint;
        float rim=1.-smoothstep(.035,.255,abs(dot(normal,normalize(vViewPosition))));
        painted*=1.-rim*.31;
        outgoingLight=mix(painted,outgoingLight,.21);
        ${soft?`
          float keyLight=smoothstep(-.84,.98,lightness);
          vec3 fill=mix(vec3(.46,.32,.35),vec3(1.37,1.24,1.17),keyLight);
          float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
          vec3 silk=diffuseColor.rgb*fill*(1.-.14*rim);
          silk+=vec3(.075,.043,.024)*edge*smoothstep(-.6,.2,lightness);
          outgoingLight=mix(silk,outgoingLight,.135);`:''}
        ${neck?`
          float underJaw=smoothstep(6.26,6.91,localPos.y);
          outgoingLight*=mix(vec3(.92,.86,.81),vec3(.53,.38,.33),underJaw);`:''}
        ${skin?`
          // Soft flecks of pigment, filtered away at full-body distances.
          vec3 q=localPos*vec3(167.,184.,153.);
          float fade=1.-smoothstep(.75,2.65,length(fwidth(q)));
          float grain=sin(q.x+q.z)*sin(q.y-q.z*.73)+.53*cos(q.x*.61-q.y*.93+q.z);
          float wash=sin(localPos.y*29.+sin(localPos.x*16.))*cos(localPos.z*23.);
          outgoingLight*=1.+fade*.042*grain+.014*wash;`:''}
        ${skin&&soft?`
          vec2 f=vec2(abs(localPos.x),localPos.y);
          vec2 delta=(f-vec2(.45,.153))/vec2(.315,.18);
          float occlusion=exp(-dot(delta,delta));
          float hairline=smoothstep(.46,.88,f.y+.15*f.x*f.x);
          float cheek=1.-smoothstep(.09,.34,length(f-vec2(.57,-.19)));
          float tip=1.-smoothstep(.019,.157,length(f-vec2(.021,-.184)));
          float lip=1.-smoothstep(.002,.068,length((f-vec2(.345,-.508))*vec2(1.,.72)));
          float front=smoothstep(.38,.91,localPos.z);
          outgoingLight*=1.-front*(occlusion*.24+hairline*.25+lip*.18);
          outgoingLight+=front*(vec3(.21,.119,.08)*tip+vec3(.048,.004,.004)*cheek);
        `:''}
        ${fabric?`
          vec2 uv=vec2(localPos.x+localPos.z,localPos.y);
          vec2 freq=vec2(98.,130.);
          vec2 wave=sin(uv*freq)*exp(-.24*pow(fwidth(uv)*freq,vec2(2.)));
          float brush=sin(uv.y*43.+sin(uv.x*9.)*.64);
          outgoingLight*=1.+${soft?'.022':'.052'}*(wave.x+wave.y)+.018*brush;
          ${soft?`
          float nap=sin(152.*localPos.x+117.*localPos.y)*cos(123.*localPos.z-139.*localPos.y);
          outgoingLight*=1.+.082*nap*exp(-12.*length(fwidth(localPos)));`:''}`:''}
        ${stitched?`
          // Repeating diamond chain, stepped flower border and scattered sprigs.
          float turn=atan(localPos.x,localPos.z)/6.2831853;
          float h=localPos.y;
          float band=abs(fract(turn*48.+.5)-.5);
          float diamond=abs(band+abs(h-.098)*6.-.31);
          float x=abs(fract(turn*20.+.5)-.5);
          float y=abs(h-.345)*2.34;
          float flower=min(abs(x+y-.31),abs(x-y)+max(x+y-.21,0.));
          float row=floor(h*1.76);
          float a=abs(fract(turn*10.+row*.5+.5)-.5);
          float d=abs(fract(h*1.76)-.5);
          float sprig=abs(a+d*.61-.058);
          float aa=clamp(fwidth(h),.003,.06);
          float mask=1.-smoothstep(.034,.052+aa*2.,diamond);
          mask=max(mask,1.-smoothstep(.019,.038+aa,flower));
          if(h>.55&&h<2.1)mask=max(mask,1.-smoothstep(.009,.021+aa*.32,sprig));
          outgoingLight=mix(outgoingLight,thread*tint,mask*.96);`:''}
        #include <opaque_fragment>
      `);
    };
  });
}

// Ink follows depth discontinuities, so folded arms, facial hair and
// overlapping garments get contours without drawing every mesh seam.
export function inkPass(renderer,portrait=false){
  const target=new T.WebGLRenderTarget(1,1,{samples:Math.min(renderer.capabilities.maxSamples,4)});
  target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
  const screen=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2);
  const size=new T.Vector2();
  const material=new T.ShaderMaterial({
    uniforms:{paint:{value:target.texture},depthMap:{value:target.depthTexture},stepUV:{value:new T.Vector2()},planes:{value:new T.Vector2()}},
    vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      uniform sampler2D paint,depthMap;
      uniform vec2 stepUV,planes;
      varying vec2 v;
      float depth(vec2 p){
        float d=texture2D(depthMap,p).x;
        return planes.x*planes.y/(planes.y-d*(planes.y-planes.x));
      }
      void main(){
        vec4 col=texture2D(paint,v);
        float z=depth(v);
        if(z<planes.y-.5){
          vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
          float a=depth(v+dx),b=depth(v-dx),c=depth(v+dy),d=depth(v-dy);
          float gap=max(max(a,b),max(c,d))-z;
          float border=smoothstep(.005,.022,gap/z);
          col.rgb=mix(col.rgb,vec3(.018,.009,.014)*col.a,border*${portrait?'.29':'.82'});
        }
        // Offscreen blending premultiplies the linear colour. Encode the
        // straight colour first, then premultiply again for the canvas.
        gl_FragColor=vec4(col.rgb/max(.0001,col.a),col.a);
        #include <colorspace_fragment>
        gl_FragColor.rgb*=gl_FragColor.a;
      }`,
    depthWrite:false,depthTest:false
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
  return (scene,camera)=>{
    renderer.getDrawingBufferSize(size);
    if(!size.x||!size.y)return;
    target.setSize(size.x,size.y);
    const px=Math.max(1,Math.min(2.2,size.y/695));
    material.uniforms.stepUV.value.set(px/size.x,px/size.y);
    material.uniforms.planes.value.set(camera.near,camera.far);
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(screen,cam);
  };
}

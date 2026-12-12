import {oceanSpectrum} from './spectrum.js';

const backdrop=`
uniform sampler2D summit;
vec3 panorama(vec3 dir){
 vec2 uv=vec2(.5,.855)+vec2(.51,-1.31)*dir.xy/max(.1,dir.z);
 vec3 col=texture(summit,clamp(uv,.002,.998)).rgb;
 float mist=smoothstep(.55,1.,uv.y)*fb(uv*vec2(13.,53.)+vec2(time*.023,0.));
 col=mix(col,vec3(.98,.72,.60),mist*.33);
 col=mix(col,vec3(.16,.46,.64),1.-smoothstep(-.28,.02,uv.y));
 return mix(col,horizon,.55*smoothstep(.001,.0024,haze));
}`;
const skyFragment=backdrop+`
in vec2 pos;out vec4 frag;
void main(){
 vec3 dir=normalize(basis*vec3(pos.x*1.777778,pos.y,lens));
 frag=finish(panorama(dir));
}`;
const oceanVertex=`
layout(location=0) in vec2 coord;
uniform sampler2D displacement;
out vec3 world;out vec2 st;
void main(){
 float d=.32*exp(coord.y*8.6);
 st=eye.xz+vec2(coord.x*(d*1.93+5.),d);
 vec3 offset=textureLod(displacement,st/48.,0.).rgb*255.-128.;
 world=vec3(st.x,0.,st.y)+offset*vec3(.020625,.0142857,.020625)*(.38+.88*power);
 gl_Position=project(world);
}`;
const oceanFragment=backdrop+`
uniform sampler2D slopes;
in vec3 world;in vec2 st;out vec4 frag;
void main(){
 vec3 ray=world-eye;
 float dist=length(ray);
 ray/=dist;
 vec2 uv=st/48.;
 vec4 wave=texture(slopes,uv);
 vec4 detail=texture(slopes,mat2(2.6,3.4,-3.4,2.6)*uv+vec2(.011,-.02)*time);
 vec2 chop=(wave.rg*255.-128.)/160.;
 float fade=1./(1.+dist*.018);
 chop*=1.+1.9*wave.b;
 chop+=mat2(.6,-.8,.8,.6)*(detail.rg-.5)*fade*.82;
 vec2 p=st*vec2(2.2,5.3)+vec2(time*.49,-time*1.15);
 vec2 ripples=vec2(fb(p),fb(p.yx*1.54-time*.42))-.5;
 chop+=ripples*fade*.37;
 vec3 N=normalize(vec3(-chop.x,.98,-chop.y)*vec3(.38+.88*power,1.,.38+.88*power));
 vec3 refl=reflect(ray,N);
 float fresnel=pow(1.-sat(dot(-ray,N)),3.);
 float height=wave.a-.5;
 vec3 base=mix(vec3(.014,.11,.215),vec3(.028,.62,.63),sat(.29+height*1.4+N.z*.46+ripples.x*fade*.32));
 vec3 reflected=mix(vec3(.22,.55,.71),panorama(refl),smoothstep(.16,.62,refl.z));
 vec3 col=mix(base,reflected,.12+fresnel*.76);
 float spec=sat(dot(refl,sun));
 col+=light*(.16*pow(spec,15.)+.66*pow(spec,145.)+1.55*pow(spec,950.));
 float foam=smoothstep(.48,.73,wave.b+.42*detail.b+.48*ripples.x);
 col=mix(col,vec3(.89,.99,.94),foam*(.52+fade*.44));
 col=mix(col,vec3(.8,.65,.62),1.-exp(-dist*haze*.87));
 frag=finish(col);
}`;
const coastVertex=`
layout(location=0) in vec4 vertex;
out vec3 world;out vec2 leaf;
void main(){
 world=vertex.xyz;
 leaf=vec2(mod(vertex.w,2.),floor(vertex.w/2.));
 gl_Position=project(world);
}`;
const coastFragment=`
uniform sampler2D pine;
in vec3 world;in vec2 leaf;out vec4 frag;
void main(){
 bool tree=leaf.y>=0.;
 float dist=distance(world,eye);
 vec2 uv=world.xz+world.y*vec2(.64,.35);
 float brush=fb(uv*vec2(.17,.068));
 float shade=fb(uv*.024);
 vec3 dark=vec3(.014,.092,.147);
 vec3 green=vec3(.064,.31,.30);
 vec3 col=mix(dark,green,shade*.6+brush*.48);
 if(tree){
   float coverage=texture(pine,leaf).a;
   if(coverage<.36)discard;
   col*=.53+.4*leaf.y+.16*brush;
 }else{
   col=mix(vec3(.087,.125,.19)*(.6+brush),col,smoothstep(1.,6.,world.y+brush*4.));
 }
 float rim=smoothstep(.51,.78,brush*.49+shade*.51);
 col+=vec3(.16,.09,.012)*rim*sat(.4+world.x*.004);
 vec3 air=mix(vec3(.28,.5,.66),vec3(1.,.69,.53),.55*exp(-abs(world.y-45.)*.013));
 float fog=1.-exp(-dist*haze*(.84+.69*exp(-abs(world.y-26.)*.024)));
 col=mix(col,air,fog);
 frag=finish(col);
}`;

// A branching silhouette painted into an alpha texture. Instances are rooted
// in the same heightfield as the two banks, with perspective and depth testing.
function shoreline(){
 let seed=43;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const pine=document.createElement('canvas');
 pine.width=128;pine.height=256;
 const pen=pine.getContext('2d');
 pen.fillRect(62,0,4,246);
 for(let i=0;i<145;i++){
   const y=16+rand()*235;
   const w=(1-y/264)**.8*(31+rand()*33)*(i%2?1:-1);
   pen.beginPath();pen.moveTo(64,y+9);
   for(let j=1;j<=18;j++){
     const u=j/18;
     pen.lineTo(64+w*u,y-Math.abs(w)*u*.41+rand()*10);
   }
   pen.lineTo(64,y-6);pen.fill();
 }
 const data=[];
 for(const side of [-1,1]){
   function point(u,z){
     const shore=94+.12*(z-330)+43*Math.sin(z*.016+side)+22*Math.sin(z*.031);
     const rise= .31+.105*Math.sin(z*.022+side)+.12*Math.cos(z*.009);
     const x=side*(shore+u);
     const h=rise*u*Math.min(1,(960-u)/410)+Math.sin(z*.058+u*.042)*4+Math.sin(z*.21+u*.145)*1.4;
     return [x, h, z,-2];
   }
   for(let z=205;z<1710;z+=5){
     for(let u=-42;u<960;u+=8){
       const a=point(u,z),b=point(u+8,z),c=point(u,z+5),d=point(u+8,z+5);
       data.push(...a,...b,...c,...b,...c,...d);
     }
   }
   for(let i=0;i<8200;i++){
     const [x,y,z]=point(rand()**1.6*620,210+rand()*1100);
     if(y<1)continue;
     const h=5+rand()**1.7*18,w=h*(.15+rand()*.11);
     const a=[x-w,y-2,z,0],b=[x+w,y-2,z,1],c=[x-w,y+h,z,2],d=[x+w,y+h,z,3];
     data.push(...a,...b,...c,...b,...c,...d);
   }
 }
 return {pine,vertices:new Float32Array(data)};
}

export function paintedPass(gl,program,geometry,skyVS,water,count,image){
 const sky=program(gl,skyVS,skyFragment);
 const coast=program(gl,coastVertex,coastFragment);
 const ocean=program(gl,oceanVertex,oceanFragment);
 const {pine,vertices}=shoreline();
 const banks=geometry(vertices,4);
 const spectrum=oceanSpectrum();
 const target=gl.TEXTURE_2D;
 function texture(unit,source){
   gl.activeTexture(gl.TEXTURE0+unit);
   gl.bindTexture(target,gl.createTexture());
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   if(source){
     gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texImage2D(target,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
     gl.generateMipmap(target);
   }else gl.texImage2D(target,0,gl.RGBA,spectrum.size,spectrum.size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 }
 texture(1,image);texture(2,pine);texture(3);texture(4);
 for(const [p,name,unit] of [[sky,'summit',1],[coast,'pine',2],[ocean,'summit',1],[ocean,'displacement',3],[ocean,'slopes',4]]){
   gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,name),unit);
 }
 return (use,seconds)=>{
   const {disp,slopes}=spectrum.sample(seconds);
   for(const [unit,bytes] of [[3,disp],[4,slopes]]){
     gl.activeTexture(gl.TEXTURE0+unit);
     gl.texSubImage2D(target,0,0,0,spectrum.size,spectrum.size,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
     gl.generateMipmap(target);
   }
   gl.activeTexture(gl.TEXTURE0);
   gl.disable(gl.DEPTH_TEST);use(sky,null);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.DEPTH_TEST);use(coast,banks);gl.drawArrays(gl.TRIANGLES,0,vertices.length/4);
   use(ocean,water);gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
 };
}

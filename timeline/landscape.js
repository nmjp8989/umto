import {paintedPass} from './painted.js?v=2';
import {terrain} from './terrain.js';
import {flightPose} from './cinematography.js?v=3';
const common=`#version 300 es
precision highp float;
uniform vec3 eye,sun;
uniform mat3 basis;
uniform float lens,time,power,haze,cloud,wet,night;
uniform vec2 res;
uniform sampler2D grain;
uniform vec3 highSky,horizon,light;
float sat(float v){return clamp(v,0.,1.);}
float n(vec2 p){return textureLod(grain,p/256.,0.).r;}
float fb(vec2 p){return .54*n(p)+.26*n(p*2.23)+.13*n(p*4.61)+.07*n(p*9.23);}
vec3 sky(vec3 d){
 float glow=max(dot(sun,d),0.);
 vec3 c=mix(horizon,highSky,pow(sat(d.y*1.4),.62));
 vec2 p=d.xz/max(.035,d.y+.05)*vec2(1.1,3.4)+vec2(time*.018,0);
 float vapor=smoothstep(.47,.77,fb(p)+.08*n(p*.44))*smoothstep(.015,.21,d.y);
 c=mix(c,mix(highSky,light,.46+.35*glow),vapor*.76);
 c+=light*(.23*pow(glow,12.)+.36*pow(glow,110.)+.44*pow(glow,720.)+.9*smoothstep(.99950,.99957,glow));
 if(night>.0)c+=night*step(.926,n(floor(d.xy*350.)+.5))*smoothstep(.08,.5,d.y)*.72;
 return c;
}
vec4 project(vec3 point){
 vec3 q=(point-eye)*basis;
 float near=.24,far=2700.;
 return vec4(q.x*lens*.5625,q.y*lens,(q.z*(far+near)-2.*near*far)/(far-near),q.z);
}
vec4 finish(vec3 color){
 vec2 uv=gl_FragCoord.xy/res;
 float mist=cloud*smoothstep(.15,.75,fb(uv*vec2(6.,4.)+vec2(time*.4,-time*.32)));
 color=mix(color,horizon*.8+light*.2,mist);
 vec2 r=uv*vec2(95.,9.)+vec2(time*12.,time*24.);r.x+=r.y*1.2;
 if(wet>0.)color+=.26*wet*smoothstep(.82,.98,n(r));
 if(wet<0.){
   for(int k=1;k<=2;k++){
     vec2 s=uv*vec2(76.,43.)/float(k)+vec2(sin(time*.77+uv.y*5.)*.7,time*3.);
     color+=.8*step(.86,n(floor(s)+.5))*(1.-smoothstep(.0,.14,length(fract(s)-.5)));
   }
 }
 color*=1.-.27*dot(uv-.5,uv-.5);
 color+=.012*(n(gl_FragCoord.xy)-.5);
 return vec4(color,1.);
}
`;
const skyVS=`out vec2 pos;void main(){pos=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(pos,1,1);}`;
const skyFS=`in vec2 pos;out vec4 frag;void main(){frag=finish(sky(normalize(basis*vec3(pos.x*1.777778,pos.y,lens))));}`;
const landVS=`layout(location=0) in vec4 vertex;out vec3 world;flat out float type;
void main(){type=vertex.w;world=vertex.xyz;if(type>=4.)world.x+=sin(time*2.+world.z)*.21;gl_Position=project(world);}`;
const landFS=`in vec3 world;flat in float type;out vec4 frag;
void main(){
 vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
 if(normal.y<0.)normal=-normal;
 vec3 ray=world-eye;float dist=length(ray);
 float sunlit=smoothstep(-.13,.52,dot(normal,normalize(vec3(sun.x*2.5,.47,-.42))));
 vec2 uv=world.xz+world.y*vec2(.32,.18);
 float tex=fb(uv*.19);
 float rough=fb(uv*.033);
 float h=world.y;
 float snow=smoothstep(127.,167.,h+77.*(normal.y-.59)+67.*(rough-.52)+32.*(tex-.5));
 vec3 rock=mix(vec3(.10,.15,.24),vec3(.53,.33,.23),sunlit)*(.58+tex*.75);
 vec3 ice=mix(vec3(.41,.52,.72),light*1.07,sunlit)*(.81+.33*tex);
 vec3 color=mix(rock,ice,snow);
 if(type<.5){
   vec3 trees=mix(vec3(.026,.116,.132),vec3(.26,.34,.19),sunlit)*(.64+tex*.7);
   color=mix(color,trees,(1.-smoothstep(43.,108.,h))*smoothstep(.22,.82,normal.y));
   color+=light*.1*sunlit*smoothstep(195.,320.,h);
 }else if(type<1.5){
   color=mix(vec3(.017,.066,.088),vec3(.14,.29,.18),sunlit)*(type-.37+tex*.4);
 }else if(type<2.5)color=mix(vec3(.23,.36,.09),vec3(.86,.70,.25),.7*rough+.3*tex)*(.63+sunlit*.38);
 else if(type<3.5)color=mix(vec3(.48,.19,.14),vec3(1.,.75,.41),sunlit)*(.88+.23*tex+.022*sin(uv.x*6.+uv.y*11.));
 else color=mix(vec3(.38,.44,.06),vec3(1.,.86,.34),type-4.);
 color*=mix(vec3(1.),vec3(.28,.39,.65),night);
 float fog=1.-exp(-dist*haze*(.46+1.55*exp(-max(0.,h)*.018)));
 vec3 air=mix(horizon,highSky,.15);
 color=mix(color,air,fog*.83);
 color+=.22*light*pow(max(0.,dot(normalize(ray),sun)),12.);
 frag=finish(color);
}`;
const seaVS=`layout(location=0) in vec2 coord;out vec3 world;out vec3 slope;
void swell(vec2 dir,float k,float amp,inout vec3 w){
 float a=dot(dir,world.xz)*k-time*sqrt(9.81*k);
 w+=amp*vec3(sin(a),k*cos(a)*dir);
}
void main(){
 float d=.32*exp(coord.y*8.51);
 vec2 forward=normalize(basis[2].xz);
 vec2 pos=eye.xz+forward*d+vec2(forward.y,-forward.x)*coord.x*(d*1.95+9.);
 world=vec3(pos.x,0.,pos.y);
 vec3 w=vec3(0.);
 swell(vec2(.25,.97),.48,.52,w);
 swell(vec2(-.64,.77),.82,.25,w);
 swell(vec2(.76,.65),1.35,.115,w);
 swell(vec2(-.15,.99),2.45,.06,w);
 w*=.6+power*.64;
 world.y=w.x;slope=w;
 gl_Position=project(world);
}`;
const seaFS=`in vec3 world;in vec3 slope;out vec4 frag;
void main(){
 vec3 ray=world-eye;float dist=length(ray);ray/=dist;
 vec2 st=world.xz;
 vec2 p=st*vec2(2.8,4.7)+vec2(time*.41,-time*1.35);
 float r1=fb(p),r2=fb(p.yx*1.46-time*.38);
 float fade=1./(1.+dist*.027);
 vec3 normal=normalize(vec3(-slope.y,1.,-slope.z)+vec3(r1-.5,0.,r2-.5)*fade*.85);
 vec3 reflection=reflect(ray,normal);
 float f=pow(1.-sat(dot(-ray,normal)),3.4);
 vec3 deep=mix(vec3(.014,.128,.214),vec3(.017,.54,.56),sat(.40+slope.x*.47+normal.z*.33+(r1-.5)*fade));
 deep*=mix(vec3(1.),vec3(.12,.32,.55),night);
 vec3 skyColor=mix(horizon,highSky,sqrt(sat(reflection.y*1.36)));
 float spec=sat(dot(reflection,sun));
 vec3 color=mix(deep,skyColor,.11+.69*f)+light*(pow(spec,125.)*.61+pow(spec,580.)*1.3);
 float crest=smoothstep(.55,.91,slope.x+.52*(r1+r2-1.));
 color=mix(color,mix(vec3(.75,.97,.96),light,.33),crest*.91);
 color=mix(color,horizon,(1.-exp(-dist*haze*1.25))*.66);
 frag=finish(color);
}`;
function program(gl,vs,fs){
 const p=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,(type===gl.VERTEX_SHADER?common.split("vec4 finish")[0]:common)+src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(p,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 return p;
}
const palettes={
 dawn:[[.105,.31,.53],[1.,.699,.46],[1.,.78,.49],[-.39,.24,1]],
 day:[[.052,.36,.69],[.74,.89,.98],[1.,.98,.85],[.49,.51,1]],
 dusk:[[.16,.12,.39],[.99,.49,.34],[1.,.53,.32],[.45,.18,1]],
 night:[[.018,.035,.109],[.17,.30,.48],[.57,.81,1.],[-.42,.42,1]]
};
const panoramas=new Map();
export function scenery(key,flight){
 if(key==='painted-reveal')return 'dawn';
 if(!flight?.painted)return null;
 return flight.land==='desert'?'desert':flight.light;
}
export function loadPanorama(name='dawn'){
 if(!panoramas.has(name)){
   const image=new Image();
   image.src=new URL('./alpine-'+name+'.webp',import.meta.url).href;
   panoramas.set(name,image.decode().then(()=>image));
 }
 return panoramas.get(name);
}
export function createLandscape(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true});
 if(!gl)throw Error('3D landscape shots require WebGL 2. Enable hardware acceleration or try a different browser.');
 const sky=program(gl,skyVS,skyFS),land=program(gl,landVS,landFS),sea=program(gl,seaVS,seaFS);
 const mesh=terrain();
 function geometry(data,size){
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,size,gl.FLOAT,false,0,0);return vao;
 }
 const peaks=geometry(mesh.data,4);delete mesh.data;
 const nx=200,ny=220,grid=[],indices=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   grid.push(2*i/nx-1,j/ny);
   const a=j*(nx+1)+i;
   if(i<nx&&j<ny)indices.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1);
 }
 const water=geometry(new Float32Array(grid),2);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 const noise=new Uint8Array(256*256);
 let seed=47;
 for(let i=0;i<noise.length;i++){seed=(1664525*seed+1013904223)>>>0;noise[i]=seed>>>24}
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,noise);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const uniforms=new Map();
 let painted;
 function cache(p){uniforms.set(p,Object.fromEntries(['eye','basis','sun','time','power','haze','wet','night','lens','cloud','highSky','horizon','light','res'].map(k=>[k,gl.getUniformLocation(p,k)])));}
 function render(key,c,t,seconds,image){
   const {x,y,z,pitch,yaw,roll,fov,lift}=flightPose(key,c,t);
   const [high,edge,sunlight,direction]=palettes[c.light];
   const sun=scenery(key,c)==='dawn'?[-.47,.37,1]:direction;
   const {cos,sin}=Math,A=cos(yaw),B=sin(yaw),C=cos(pitch),D=sin(pitch),E=cos(roll),F=sin(roll);
   const basis=[A*E-B*D*F,C*F,-B*E-A*D*F,-A*F-B*D*E,C*E,B*F-A*D*E,B*C,D,A*C];
   function use(p,vao){
     gl.useProgram(p);gl.bindVertexArray(vao);
     if(!uniforms.has(p))cache(p);
     const u=uniforms.get(p);
     gl.uniform3f(u.eye,x,y,z);gl.uniformMatrix3fv(u.basis,false,basis);
     gl.uniform1f(u.lens,1/Math.tan(fov/2));gl.uniform1f(u.time,seconds);
     gl.uniform1f(u.power,c.intensity/100);gl.uniform1f(u.haze,c.weather==='mist'?.0024:c.weather==='rain'?.002:.00096);
     gl.uniform1f(u.cloud,key==='cloud-break'?1.4*(1-lift):0);
     gl.uniform1f(u.wet,c.weather==='rain'?1:c.weather==='snow'?-1:0);
     gl.uniform1f(u.night,Number(c.light==='night'));gl.uniform2f(u.res,canvas.width,canvas.height);
     gl.uniform3fv(u.highSky,high);gl.uniform3fv(u.horizon,edge);gl.uniform3fv(u.light,sunlight);
     gl.uniform3fv(u.sun,sun.map(v=>v/Math.hypot(...sun)));
   }
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.DEPTH_BUFFER_BIT);
   if(scenery(key,c)){
     painted??=paintedPass(gl,program,geometry,skyVS,water,indices.length,image);
     return painted(use,seconds,image,c,key);
   }
   gl.disable(gl.DEPTH_TEST);use(sky,null);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.DEPTH_TEST);
   use(land,peaks);
   const span=(a,b)=>gl.drawArrays(gl.TRIANGLES,a,b-a);
   span(0,c.land==='desert'?mesh.mountains:mesh.coast);
   if(c.land==='ocean'){
     use(sea,water);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   }else if(c.land==='desert')span(mesh.forest,mesh.desert);
   else{
     span(mesh.coast,c.land==='alpine'?mesh.forest:mesh.meadow);
     if(c.land==='meadow')span(mesh.desert,mesh.end);
   }
 }
 return render;
}

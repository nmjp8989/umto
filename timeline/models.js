import * as T from '../studio-3d/vendor/three.module.min.js';
import {character} from '../studio-3d/body.js?v=28';
import {dispose} from '../studio-3d/geometry.js?v=3';
import {shapes} from '../studio-3d/acting.js';
import {lipPose} from './dialogue.js?v=jaw-1';

const moods={wink:'Wink left',fear:'Afraid',delight:'Delighted',relief:'Relieved',disgust:'Disgusted',astonished:'Amazed',
  surprise:'Surprised',think:'Thinking',pout:'Disappointed',calm:'Peaceful'};
const phonemes={closed:'Closed',A:'AA',O:'OH',U:'OO'};
function speech(line,frame){
  const {mouth,mouthFrom,mouthMix}=lipPose(line,frame);
  const first=shapes[phonemes[mouthFrom]||mouthFrom],last=shapes[phonemes[mouth]||mouth];
  return last.map((value,i)=>first[i]+mouthMix*(value-first[i]));
}
const svgNode=name=>document.createElementNS('http://www.w3.org/2000/svg',name);
const angle={front:0,left:-.72,right:.72,profileLeft:-Math.PI/2,profileRight:Math.PI/2};
// Share one WebGL context. Cache meshes per saved look, never per frame or clip.
let renderer;
const cache=new Map();
function setup(entry){
  if(!renderer){
    renderer=new T.WebGLRenderer({alpha:true,antialias:true});
    renderer.setSize(352,544,false);
  }
  if(cache.has(entry.id))return cache.get(entry.id);
  if(cache.size>=16){
    const [key,item]=cache.entries().next().value;
    dispose(item.model.root);cache.delete(key);
  }
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xfff7ec,0xd8dff2,1.72));
  const light=new T.DirectionalLight(0xfff5e5,2.14);
  light.position.set(-4,8,6);scene.add(light);
  const model=character(scene,entry.look);
  const item={scene,model};cache.set(entry.id,item);
  return item;
}
export function modelView(entry,preview=false){
  const svg=svgNode('svg'),image=svgNode('image');
  const scale=preview?1:29;
  const width=8.8*scale,height=13.6*scale;
  svg.setAttribute('viewBox','0 0 352 544');
  if(!preview)svg.setAttribute('overflow','visible');
  if(!preview){svg.setAttribute('width',width);svg.setAttribute('height',height)}
  image.setAttribute('width',352);image.setAttribute('height',544);svg.append(image);
  const camera=new T.OrthographicCamera(-4.4,4.4,13.3,-.3,.1,60);
  camera.position.z=24;
  return {node:{svg},origin:width/2,groundOffset:13.3*scale,preset:entry.id,paint(s){
    const {model,scene}=setup(entry);
    const t=s.seconds||0,kind=s.expression?.kind||s.motion||'idle';
    const mood=moods[kind]||kind[0].toUpperCase()+kind.slice(1);
    const voice=s.line?speech(s.line,s.speechFrame):undefined;
    model.root.rotation.y=angle[s.view]||0;
    model.pose(s.motion==='neutral'?s.sceneSeconds||0:t,mood,true,{
      action:s.motion,duration:s.actionDuration,walk:s.motion==='walk',speech:voice,
      previousOpen:s.line&&s.speechFrame>0?speech(s.line,s.speechFrame-1)[0]:voice?.[0]
    });
    // Leave room in profile for the full bow without changing the actor scale.
    const bow=s.motion==='pose-matha';
    camera.position.x=bow?1.72*Math.sin(model.root.rotation.y):0;
    image.setAttribute('x',camera.position.x*40);
    renderer.render(scene,camera);
    image.setAttribute('href',renderer.domElement.toDataURL('image/webp',.92));
  }};
}

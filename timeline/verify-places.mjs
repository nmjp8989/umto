import assert from 'node:assert/strict';
import '../missions/delivery-camera.js';
import {tour,planes,conversationSets} from './panth-places.js?v=1';
import {buildBackgrounds,mountBackground,updateBackground} from './backgrounds.js?v=2';
import {parseProject,evaluateCamera,motionLabels} from './project.js?v=22';
const sets=buildBackgrounds({});
const p=parseProject(JSON.stringify(tour(true)),{sets:new Set(Object.keys(sets)),presets:new Set(['model-panth-manveer','model-panth-gurleen']),animations:motionLabels});
assert.equal(p.scenes.length,16);
assert.equal(tour(false).scenes[0].actors.length,0);
class Node{
 children=[];attrs={};replaceChildren(){this.children=[]}append(n){this.children.push(n)}setAttribute(k,v){this.attrs[k]=v}addEventListener(){}
}
globalThis.document={createElementNS:()=>new Node()};
let frames=0;
for(const scene of p.scenes){
 const entry=sets[scene.set],strip=mountBackground(new Node(),entry);
 assert.equal(strip.children.length,3);
 for(let frame=0;frame<scene.frames;frame++){
  const {box}=evaluateCamera(scene,frame,globalThis.UmtoCamera);
  updateBackground(strip,entry,0,box);
  const layers=planes(entry,box);
  const [x,y,w,h]=box;
  for(const [i,[top,bottom,[a,b,c,d,e,f]]] of layers.entries()){
    assert(a>0&&d>0);
    assert(strip.children[i].attrs.transform.includes('matrix'));
    for(const v of [top,bottom]){
      assert(c*v+e<=x+.001&&1280*a+c*v+e>=x+w-.001);
    }
    if(i===0)assert(f<=y+.001);
    if(i===2)assert(bottom*d+f>=y+h-.001);
    if(i){
      const [A,B,C,D,E,F]=layers[i-1][2];
      assert(Math.abs(c*top+e-(C*top+E))<.00001&&Math.abs(d*top+f-(D*top+F))<.00001);
    }
  }
  frames++;
 }
}
console.log('checked',p.scenes.length,'scenes',frames,'camera frames');

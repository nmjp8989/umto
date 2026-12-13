import {group,stroke} from './geometry.js?v=3';

export function khanda(parent,color,x,y,z,size){
  const badge=group(parent,'Khanda embroidery',x,y,z);
  badge.scale.setScalar(size);
  const circle=Array.from({length:25},(_,i)=>[.139*Math.sin(i*Math.PI/12),.139*Math.cos(i*Math.PI/12),0]);
  stroke(badge,color,circle,.017,1);
  stroke(badge,color,[[0,-.224,.01],[0,.04,.01],[0,.215,.01]],.033,.57);
  for(const s of [-1,1])stroke(badge,color,[[s*.093,-.209,0],[-s*.155,-.094,0],[-s*.193,.06,0],[-s*.143,.151,0]],.024,.34);
}

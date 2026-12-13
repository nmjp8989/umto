import assert from 'node:assert/strict';
import {path,clear,stops} from './routes.js';
import * as T from '../studio-3d/vendor/three.module.min.js';
import {build} from './set.js';
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
const update=build(new T.Scene());
for(const a of stops)for(const b of stops){
 const route=path(a.slice(1),b.slice(1));assert(route.length);
 route.slice(1).forEach((p,i)=>assert(clear(route[i],p)));
}
assert(!clear([-9,-3],[-6,1]));
assert(!clear([9,-2],[9,-5]));
assert(!clear([-3,5],[-3,1]));
console.log('16 routes passed')

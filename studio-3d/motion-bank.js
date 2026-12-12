import bundled from './actions.js?v=23';
export const motions=new Map();
export function register(clip){
  const data=clip.data instanceof Int16Array?clip.data:new Int16Array(Uint8Array.from(atob(clip.data),c=>c.charCodeAt(0)).buffer);
  if(data.length<90||data.length%45||!Number.isFinite(clip.duration)||clip.duration<=0)throw Error('Invalid motion');
  motions.set(clip.id,{...clip,data});
}
bundled.forEach(register);
function storage(clip){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('umto-mocap',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('motions',{keyPath:'id'});
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
      const db=request.result,tx=db.transaction('motions',clip?'readwrite':'readonly');
      const store=tx.objectStore('motions'),op=clip?store.put(clip):store.getAll();
      tx.oncomplete=()=>{db.close();resolve(op.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}
export async function restore(){
  try{for(const clip of await storage())register(clip)}catch(e){console.warn('Local motions unavailable',e)}
}
export async function importFile(file){
  if(file.size>40000000)throw Error('Use an animation-only FBX under 40 MB');
  const {extract}=await import('./mixamo.js?v=23');
  const clip=extract(await file.arrayBuffer(),file.name.replace(/\.fbx$/i,''));
  await storage(clip);
  register(clip);
  return clip;
}

const key='umto.3d.cast.v1';
export function savedCast(){
  try{
    return JSON.parse(localStorage.getItem(key)||'[]').filter(x=>/^model-[a-z0-9-]+$/.test(x.id)&&x.look?.id&&typeof x.name==='string');
  }catch{return []}
}
export function saveCharacter(id,name,look){
  const all=savedCast();
  const entry={id:id||'model-'+crypto.randomUUID(),name,look};
  localStorage.setItem(key,JSON.stringify([entry,...all.filter(x=>x.id!==id)]));
  return entry;
}

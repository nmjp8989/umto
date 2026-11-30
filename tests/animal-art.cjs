// Reassemble centralized animal groups for static (non-browser) stage assertions.
const fs = require('node:fs');
const path = require('node:path');
function group(svg, id) {
  const tags=/<\/?g\b[^>]*>/g;
  let start=-1, depth=0;
  for(const match of svg.matchAll(tags)){
    const tag=match[0];
    if(start<0){
      if(tag.startsWith('</')||!tag.includes('id="'+id+'"'))continue;
      start=match.index;
    }
    if(tag.startsWith('</'))depth--;
    else if(!tag.endsWith('/>'))depth++;
    if(depth===0)return svg.slice(start,match.index+tag.length);
  }
  throw Error('Missing animal group '+id);
}
module.exports=function readStage(dir){
  return fs.readFileSync(path.join(dir,'art/stage.svg'),'utf8').replace(
    /<g data-animal-src="([^"]+)" data-animal-id="([^"]+)"(?: data-animal-instance="([^"]+)")?\s*\/>/g,
    (_,src,id,instance)=>{
      let art=group(fs.readFileSync(path.resolve(dir,src),'utf8'),id);
      if(!instance)return art;
      if(id==='mouse'&&instance.startsWith('mouse-')&&instance!=='mouse-art'){
        const role=instance.slice(6);
        art=art.replace(/id="mouse-([^"]+)"/g, (_,suffix)=>'id="'+role+'-'+suffix+'"');
        art=art.replace('data-role="mouse"','data-role="'+role+'"').replace('data-face="mouse"','data-face="'+role+'"');
      }
      return art.replace('id="'+id+'"','id="'+instance+'"');
    }
  );
};

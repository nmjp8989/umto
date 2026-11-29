#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=__dirname,manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
const output={};
function put(target,value){let node=output;for(let i=0;i<target.length-1;i++)node=node[target[i]]??={};node[target.at(-1)]=value;}
function attr(tag,name){return tag.match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*(["\\\'])([\\s\\S]*?)\\1'))?.[2];}
function group(svg,id){
 const tags=/<\/?g\b[^>]*>/g;let start=-1,depth=0;
 for(const m of svg.matchAll(tags)){
  const t=m[0];
  if(start<0){if(t.startsWith('</')||attr(t,'id')!==id)continue;if(t.endsWith('/>'))return '';start=m.index+t.length;depth=1;continue;}
  if(t.startsWith('</'))depth--;else if(!t.endsWith('/>'))depth++;
  if(depth===0)return svg.slice(start,m.index);
 }
 throw Error('Missing SVG group '+id);
}
function pathData(svg,id,required=false){
 for(const m of svg.matchAll(/<path\b[^>]*>/g)){if(attr(m[0],'id')===id){const d=attr(m[0],'d');if(!d&&required)throw Error('Missing path geometry '+id);return d;}}
 if(required)throw Error('Missing path '+id);
}
for(const asset of manifest.assets){const svg=fs.readFileSync(path.join(dir,asset.file),'utf8');for(const part of asset.parts)put(part.target,group(svg,part.id));}
for(const [key,item] of Object.entries(manifest.hands)){
 const svg=fs.readFileSync(path.join(dir,item.file),'utf8'),outline=pathData(svg,'outline',true);
 const start=outline.match(/^M\s*-26[ ,]+0(?:\s+|(?=[A-Za-z]))/);
 if(!start)throw Error(item.file+': wrist must start at M-26 0');
 let edge=outline.slice(start[0].length).trim();
 if(/[zZ]$/.test(edge))throw Error(item.file+': wrist outline must stay open at 26 0');
 if(!/26[ ,]+0$/.test(edge))throw Error(item.file+': wrist must end at 26 0');
 const obj={};if(item.label!==null)obj.label=item.label;obj.edge=edge;
 for(const id of ['lines','palm','hole']){const value=pathData(svg,id);if(value)obj[id]=value;}
 put(['hands',key],obj);
}
output.hairLabels=manifest.hairLabels;
const target=path.join(dir,'artwork.js');
const source='// Generated from characters/manifest.json and SVG source files. Edit the SVGs, then run node characters/build-assets.cjs.\n'+'globalThis.UmtoArtwork = '+JSON.stringify(output,null,2)+';\n';
if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==source){console.error('Artwork is stale: run node characters/build-assets.cjs');process.exit(1);}console.log('Artwork bundle matches SVG sources.');}else{fs.writeFileSync(target,source);console.log('Updated '+target);}

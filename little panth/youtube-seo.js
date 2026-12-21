(() => {
'use strict';
const $=id=>document.getElementById(id);
const base=['Little Panth','Read Along Punjabi Stories','Punjabi stories for kids','Punjabi animated stories','Punjabi moral stories','Gurmukhi reading','Punjabi kahaniyan','Learn Punjabi','ਪੰਜਾਬੀ ਕਹਾਣੀਆਂ','ਬੱਚਿਆਂ ਦੀਆਂ ਕਹਾਣੀਆਂ'];
const bytes=s=>new TextEncoder().encode(s).length;
const length=s=>[...s].length;
const cost=tags=>tags.reduce((sum,t)=>sum+length(t)+(t.includes(' ')?2:0),Math.max(0,tags.length-1));
let catalogue;
async function generate(ids){
 if(!catalogue)catalogue=fetch('all-missions.html',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Catalogue unavailable');return r.text();}).then(s=>{
  const doc=new DOMParser().parseFromString(s,'text/html');
  return new Map([...doc.querySelectorAll('tr[data-source]')].map(row=>[row.querySelector('.episode-pick')?.value,{en:row.querySelector('a[href^="mission-"]')?.textContent.trim(),pa:row.querySelector('[lang="pa"]')?.textContent.trim()||'',source:row.dataset.source}]));
 }).catch(e=>{catalogue=null;throw e;});
 const map=await catalogue,stories=ids.map(id=>map.get(id)||{en:'Mission '+id,pa:'',source:''}),n=stories.length,aesop=stories.every(s=>s.source==='Aesop');
 const label=s=>s.en+(s.pa?' ('+s.pa+')':'');
 let title,description;
 if(n===1){
  const s=stories[0],suffix=' | Read Along Punjabi Stories | Little Panth';
  title=s.en+(s.pa?' | '+s.pa:'')+suffix;
  if(length(title)>100)title=s.en+suffix;
  if(length(title)>100)title=[...s.en].slice(0,100-length(suffix)).join('').trim()+suffix;
  description='Enjoy '+label(s)+', '+(aesop?'a classic fable by Aesop':'an animated story')+' in Punjabi from Little Panth. Listen to the narration and read along with the Gurmukhi text.';
 }else{
  title=n+' Read Along Punjabi Stories | '+(aesop?"Aesop's Fables":'Animated Stories for Kids')+' | Little Panth';
  description='Enjoy '+n+' animated Punjabi stories from Little Panth. Listen to the narration and follow the Gurmukhi text.\n\nStories in this collection:\n'+stories.map(label).join('\n');
 }
 description+='\n\nਲਿਟਲ ਪੰਥ ਨਾਲ ਪੰਜਾਬੀ ਕਹਾਣੀਆਂ ਸੁਣੋ ਅਤੇ ਗੁਰਮੁਖੀ ਪੜ੍ਹੋ। ਬੱਚਿਆਂ ਲਈ ਮਨੋਰੰਜਕ ਅਤੇ ਸਿੱਖਿਆਦਾਇਕ ਕਹਾਣੀਆਂ।\n\nPerfect for families practising Punjabi listening and Gurmukhi reading.';
 const suffix='\n\n#PunjabiStories #ReadAlongPunjabi #LittlePanth #PunjabiStory #BedtimeStories #Punjabi #Sikh #PunjabiKidsStory #PunjabiKahani #PunjabiKahaniyan #PunjabiKids #PunjabiCartoons #PunjabiAnimation #PunjabiFairyTales #PunjabiMoralStories #PunjabiLearning #LearnPunjabi #PunjabiForKids #PunjabiReading #Gurmukhi #LearnGurmukhi #PunjabiEducation #PunjabiCulture #PunjabiHeritage #SikhKids #SikhChildren #SikhStories #Sikhi #PunjabiParents #PunjabiFamilies #KidsStories #MoralStories #AnimatedStories #ReadAlong #StoryTime #KidsLearning #EducationalVideos #AesopsFables #AnimalStories #StoriesForKids #KidsAnimation #BedtimeStoriesForKids #PunjabiLanguage #PunjabiDiaspora #ਪੰਜਾਬੀ #ਪੰਜਾਬੀਕਹਾਣੀਆਂ #ਪੰਜਾਬੀਕਹਾਣੀ #ਬਾਲਕਹਾਣੀਆਂ #ਗੁਰਮੁਖੀ #ਪੰਜਾਬੀਸਿੱਖੋ';
 const budget=4000-bytes(suffix);
 while(bytes(description)>budget)description=description.slice(0,description.lastIndexOf('\n')<0?0:description.lastIndexOf('\n'));
 description+=suffix;
 const tags=[],seen=new Set();
 for(const t of [...base,...(aesop?["Aesop's fables in Punjabi",'Aesop fables']:[]),...stories.flatMap(s=>[s.en,s.pa])]){
  if(!t||seen.has(t.toLowerCase())||cost([...tags,t])>500)continue;
  seen.add(t.toLowerCase());tags.push(t);
 }
 return {youtubeTitle:title,youtubeDescription:description,youtubeTags:tags.join(', ')};
}
function set(fields){$('youtube-title').value=fields.youtubeTitle||'';$('youtube-description').value=fields.youtubeDescription||'';$('youtube-tags').value=fields.youtubeTags||'';}
async function init(ids,entry=null){
 const fill=async(force=false)=>{
  $('seo-defaults').disabled=true;
  try{
   const d=await generate(ids);
   if(!force&&entry){for(const k of Object.keys(d))if(entry[k])d[k]=entry[k];}
   if(force||!$('youtube-title').value&&!$('youtube-description').value&&!$('youtube-tags').value)set(d);
  }catch{$('youtube-edit-status').textContent='Could not generate defaults. You can enter your own metadata.';}
  finally{$('seo-defaults').disabled=false;}
 };
 $('seo-defaults').onclick=()=>fill(true);
 await fill(false);
}
function read(required=false){
 const title=$('youtube-title').value.trim(),desc=$('youtube-description').value.trim(),tags=$('youtube-tags').value.split(',').map(t=>t.trim()).filter(Boolean),current=$('youtube-current-title').value.trim();
 if(length(title)>100||bytes(desc)>4000||cost(tags)>500||length(current)>100||/[<>]/.test(title+desc+tags.join(',')+current)||/[\u0000-\u001f]/.test(title+tags.join(',')+current))throw Error('Use a title up to 100 characters, description up to 4,000 UTF-8 bytes, and tags up to 500 characters. Angle brackets are not allowed.');
 if(required&&(!title||!desc||!tags.length))throw Error('Enter a title, description and tags, or regenerate defaults.');
 return {youtubeTitle:title,youtubeDescription:desc,youtubeTags:tags.join(', '),currentYoutubeTitle:current};
}
window.LPSeo={init,read};
})();

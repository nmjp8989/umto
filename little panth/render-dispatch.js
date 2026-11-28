(() => {
'use strict';
const $=id=>document.getElementById(id);
const privateStudio=Boolean(document.querySelector('meta[name="lp-private-studio"]'));
const root='/api/lp-render';
const workflow='https://github.com/nmjp8989/umto/actions/workflows/little-panth-compilation.yml';
let name='',ids=[],key='',locked=false,runId='',timer=null,youtubeTimer=null,youtubeRequested=false;
function say(message){$('workflow-status').textContent=message;}
function link(id){const a=$('render-run-link');a.href=id?'https://github.com/nmjp8989/umto/actions/runs/'+id:workflow;a.hidden=false;}
function downloads(mp4,zip){
 const m=$('render-mp4-download'),z=$('render-zip-download');
 m.href=mp4;m.download=name+'.mp4';m.textContent='Download '+name+'.mp4';m.hidden=false;
 z.href=zip;z.textContent='Download ZIP (video + chapters)';z.hidden=false;
 $('render-run-link').textContent='View GitHub render details';
}
function youtubeState(e){
 const state=e?.youtubeUpload?.status||(e?.youtubeRequested?'pending':'');
 $('youtube-result').hidden=false;
 const messages={private:'YouTube: uploaded as Private. Review in YouTube Studio.',pending:'YouTube: waiting for the private upload workflow.',uploading:'YouTube: uploading the existing MP4…',needs_review:'YouTube: upload not confirmed. Check YouTube Studio before retrying the existing MP4.'};
 $('youtube-status').textContent=(messages[state]||'YouTube: automatic upload was not requested. You can upload this existing MP4 from GitHub Actions.')+(state==='needs_review'||!state?' Render run ID: '+runId:'');
 return state;
}
function followYouTube(e){
 clearTimeout(youtubeTimer);
 const state=youtubeState(e);
 if(state!=='pending'&&state!=='uploading')return;
 youtubeTimer=setTimeout(async()=>{
  try{
   await window.LPProduction.load();
   const current=window.LPProduction.exports().find(x=>String(x.runId)===runId);
   followYouTube(current||e);
  }catch{followYouTube(e);}
 },15000);
}
function completedRecord(e){
 if(!e||!/^\d+$/.test(String(e.runId))||!/^\d+$/.test(String(e.artifactId)))return false;
 runId=String(e.runId);lock();link(runId);
 const base=root+'/download/'+runId+'/'+e.artifactId+'/'+encodeURIComponent(e.name);
 downloads(base+'.mp4',base+'.zip');say('Your video '+e.filename+' is ready to download.');
 $('youtube-options').hidden=true;followYouTube(e);
 return true;
}
function save(id){try{sessionStorage.setItem(key,JSON.stringify({id,youtubeRequested}));}catch{}}
function read(){try{return JSON.parse(sessionStorage.getItem(key)||'null');}catch{return null;}}
function lock(){locked=true;$('render-mp4').disabled=true;$('youtube-upload').disabled=true;$('youtube-title').disabled=true;}
function stop(){clearTimeout(timer);timer=null;}
async function watch(){
 stop();
 try{
  const r=await fetch(root+'/runs/'+runId+'?name='+encodeURIComponent(name),{cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('status unavailable');
  const j=await r.json();
  if(j.status==='completed'){
   if(j.conclusion==='success'){
    if(j.downloadUrl&&j.zipUrl){downloads(j.downloadUrl,j.zipUrl);say('Your video '+name+'.mp4 is ready to download.');$('youtube-options').hidden=true;try{await window.LPProduction.load();}catch{}const e=window.LPProduction.exports().find(x=>String(x.runId)===runId);followYouTube(e||{youtubeRequested});}
    else if(j.expired)say('This render has expired. Generate a new video with a new filename.');
    else{say('Render complete. Waiting for the finished artifact…');timer=setTimeout(watch,5000);}
   }
   else{say('Render finished: '+String(j.conclusion||'unknown')+'. Open the run for details or retry failed jobs.');}
   return;
  }
  say(j.status==='queued'?'Video render queued on GitHub.':'Rendering '+name+'.mp4 on GitHub. You may close this tab; the render continues.');
 }catch{say('Render submitted. Live status is temporarily unavailable; open the GitHub run.');}
 timer=setTimeout(watch,15000);
}
function init(volume,episodes,existing=null){
 if(!privateStudio)return;
 name=volume;ids=episodes;key='lp-render:'+name.toLowerCase()+':'+ids.join(',');
 $('render-description').textContent='Generate a full-quality video directly from this private studio. GitHub authentication is handled on the server.';
 $('render-mp4').textContent='Generate MP4';
 $('youtube-options').hidden=false;
 $('youtube-upload').onchange=()=>{$('youtube-title').disabled=!$('youtube-upload').checked;};
 $('manual-request').hidden=true;
 if(completedRecord(existing))return;
 const saved=read();
 if(/^\d+$/.test(String(saved?.id||''))){runId=String(saved.id);youtubeRequested=Boolean(saved.youtubeRequested);$('youtube-upload').checked=youtubeRequested;lock();link(runId);watch();}
}
async function start(request){
 if(!privateStudio||locked||!key)return;
 youtubeRequested=$('youtube-upload').checked;
 const title=youtubeRequested?$('youtube-title').value.trim():'';
 if(title.length>100||/[<>\u0000-\u001f]/.test(title)){say('Use a YouTube title of up to 100 characters without angle brackets or control characters.');return;}
 request={...request,youtubeRequested,youtubeTitle:title};
 lock();say(youtubeRequested?'Starting MP4 render and private YouTube upload…':'Starting the GitHub video render…');
 try{
  const r=await fetch(root+'/dispatch',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request),signal:AbortSignal.timeout(25000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){
   if(r.status>=500){link('');say(j.error||'Could not verify whether the render started. Check GitHub before retrying.');return;}
   locked=false;$('render-mp4').disabled=false;$('youtube-upload').disabled=false;$('youtube-title').disabled=!$('youtube-upload').checked;say(j.error||'GitHub rejected this request.');return;
  }
  if(!/^\d+$/.test(String(j.runId||''))){link('');say('Render accepted. Checking completed export history…');const check=async()=>{try{await window.LPProduction.load();const entry=window.LPProduction.exports().find(e=>e.kind==='github'&&e.name.toLowerCase()===name.toLowerCase()&&e.episodes.join(',')===ids.join(','));if(completedRecord(entry))return;}catch{}timer=setTimeout(check,15000);};timer=setTimeout(check,5000);return;}
  runId=String(j.runId);save(runId);link(runId);watch();
 }catch{link('');say('The request may have reached GitHub. Check the workflow before retrying to avoid duplicate renders.');}
}
window.addEventListener('pagehide',()=>{stop();clearTimeout(youtubeTimer);});
window.LPRenderDispatch={init,start,enabled:()=>privateStudio,busy:()=>locked};
})();

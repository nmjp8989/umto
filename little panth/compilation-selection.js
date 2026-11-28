(() => {
'use strict';
const $=id=>document.getElementById(id),store=window.LPProduction,picks=[...document.querySelectorAll('.episode-pick')],toggle=$('select-all-toggle'),button=$('export-video'),name=$('compilation-name');
if(!picks.length)return;
const key='little-panth-compilation-selection',nameKey=key+'-name';
let loaded=false,storageOK=true,activeTab='review';
try{const saved=new Set(JSON.parse(sessionStorage.getItem(key)||'[]'));for(const p of picks)p.checked=saved.has(p.value);name.value=sessionStorage.getItem(nameKey)||'';}catch{}
const row=p=>p.closest('tr'),selected=()=>picks.filter(p=>p.checked&&!p.disabled),approved=()=>picks.filter(p=>store.review(p.value).approved);
function duration(seconds){return Math.floor(seconds/60)+'m '+String(seconds%60).padStart(2,'0')+'s';}
const privateStudio=Boolean(document.querySelector('meta[name="lp-private-studio"]'));
function historyLink(e){
 const github=e.kind==='github'&&/^\d+$/.test(String(e.runId));
 const node=document.createElement(github?'a':'span');node.textContent=e.filename;
 if(github){
  const artifact=/^\d+$/.test(String(e.artifactId));
  if(privateStudio&&artifact&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(e.name)){
   node.href='/api/lp-render/download/'+e.runId+'/'+e.artifactId+'/'+encodeURIComponent(e.name)+'.mp4';
   node.download=e.filename;node.className='render-download-link';node.title='Download completed MP4';
  }else{
   node.href='https://github.com/nmjp8989/umto/actions/runs/'+e.runId;node.target='_blank';node.rel='noopener';
  }
 }
 return node;
}
function zipLink(e){
 if(e.kind!=='github'||!/^\d+$/.test(String(e.runId))||!/^\d+$/.test(String(e.artifactId)))return null;
 const a=document.createElement('a');a.textContent='Download ZIP';a.title='Video and chapter timestamps';
 a.href=privateStudio&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(e.name)?'/api/lp-render/download/'+e.runId+'/'+e.artifactId+'/'+encodeURIComponent(e.name)+'.zip':'https://github.com/nmjp8989/umto/actions/runs/'+e.runId+'/artifacts/'+e.artifactId;
 a.target='_blank';a.rel='noopener';return a;
}
function youtubeLink(e){
 if(!privateStudio||e.kind!=='github'||!/^\d+$/.test(String(e.runId)))return null;
 const state=e.youtubeUpload?.status||(e.youtubeRequested?'pending':'');
 const a=document.createElement('a');
 a.textContent=state==='private'?'YouTube: Private':state==='uploading'?'YouTube: uploading':state==='pending'?'YouTube: pending':state==='needs_review'?'YouTube: review / retry':'YouTube upload';
 a.href='compilation.html?episodes='+encodeURIComponent(e.episodes.join(','))+'&name='+encodeURIComponent(e.name);
 a.title='Review YouTube upload status for this existing MP4';return a;
}
function paintHistory(){for(const p of picks){const cell=row(p).querySelector('.exported-in'),records=store.exportedIn(p.value);cell.replaceChildren();if(!records.length){cell.textContent='—';continue;}for(const e of records){cell.append(historyLink(e));const zip=zipLink(e);if(zip)cell.append(zip);const note=document.createElement('small');note.textContent=e.kind==='github'?'MP4 render':'Browser recording';cell.append(note);}}
const records=store.exports();$('history-count').textContent='('+records.length+')';$('history-list').replaceChildren(...records.map(e=>{const li=document.createElement('li');li.append(historyLink(e),document.createTextNode(' · '+e.episodes.length+' stories · '+duration(e.seconds||0)+' · '+String(e.createdAt).slice(0,10)));const zip=zipLink(e);if(zip)li.append(document.createTextNode(' · '),zip);const yt=youtubeLink(e);if(yt)li.append(document.createTextNode(' · '),yt);return li;}));if(!records.length){const li=document.createElement('li');li.textContent='No official compilations yet.';$('history-list').append(li);}}
const tabs=['review','approved','export'];
function inTab(p,tab){const isApproved=store.review(p.value).approved;return tab==='export'?store.exportedIn(p.value).length>0:tab==='approved'?isApproved:!isApproved;}
function paintTabs(){const counts={review:0,approved:0,export:0};for(const p of picks){for(const t of tabs)if(inTab(p,t))counts[t]++;row(p).hidden=!inTab(p,activeTab);}for(const t of tabs){const b=$('tab-'+t);b.setAttribute('aria-selected',String(t===activeTab));b.tabIndex=t===activeTab?0:-1;b.querySelector('span').textContent='('+counts[t]+')';}$('story-list').setAttribute('aria-labelledby','tab-'+activeTab);$('tab-empty').hidden=counts[activeTab]>0;document.querySelector('.export-history').hidden=activeTab!=='export';document.querySelector('.selection-tools').hidden=activeTab==='review';document.querySelector('.export-bar').hidden=activeTab==='review';}
for(const t of tabs){const b=$('tab-'+t);b.onclick=()=>{activeTab=t;refresh();};b.onkeydown=e=>{const i=tabs.indexOf(t),next=e.key==='ArrowRight'?tabs[(i+1)%3]:e.key==='ArrowLeft'?tabs[(i+2)%3]:e.key==='Home'?tabs[0]:e.key==='End'?tabs[2]:null;if(next){e.preventDefault();$('tab-'+next).click();$('tab-'+next).focus();}};}
function refresh(){
 for(const p of picks){const v=store.review(p.value),r=row(p),check=r.querySelector('.review-check'),approval=r.querySelector('.approve-check');check.checked=v.checked;check.disabled=!loaded;approval.checked=v.approved;approval.disabled=!loaded||!v.checked;p.disabled=!loaded||!v.approved;if(p.disabled)p.checked=false;const status=r.querySelector('.status-note'),needsReview=Boolean(v.approved&&r.dataset.revisedAt&&String(v.changedAt||'')<r.dataset.revisedAt);status.dataset.needsReview=String(needsReview);status.textContent=needsReview?'Updated artwork — review again':v.approved?'Approved':v.checked?'Awaiting approval':'To review';status.title=needsReview?'Artwork or animation changed after approval. Review the story, then untick and tick Approved again to confirm the updated version.':'';}
 const chosen=selected(),eligible=approved(),seconds=Math.round(chosen.reduce((s,p)=>s+Number(row(p).dataset.seconds||0),0)+(chosen.length?4.5+3*(chosen.length-1):0)),label=chosen.length+' episode'+(chosen.length===1?'':'s')+' selected · '+duration(seconds),clean=store.normalize(name.value),duplicate=clean&&store.usedName(clean);
 name.setCustomValidity(name.value&&!store.validName(clean)?'Use letters, numbers, hyphens or underscores.':duplicate?'This filename is already in the history.':'');
 $('selection-top').textContent=label;$('selection-bottom').textContent=label;button.disabled=!loaded||!chosen.length||!store.validName(clean)||duplicate;const visibleEligible=eligible.filter(p=>inTab(p,activeTab)),visibleChosen=visibleEligible.filter(p=>p.checked);toggle.disabled=!visibleEligible.length;toggle.checked=visibleEligible.length>0&&visibleChosen.length===visibleEligible.length;toggle.indeterminate=visibleChosen.length>0&&visibleChosen.length<visibleEligible.length;
 const checked=picks.filter(p=>store.review(p.value).checked).length,unused=eligible.filter(p=>!store.exportedIn(p.value).length);
 $('review-totals').textContent=checked+' checked · '+eligible.length+' approved · '+unused.length+' approved and unused · '+(picks.length-checked)+' to review';
 $('tracker-state').textContent=(store.online()?'Repository history loaded. ':'Using saved local history. ')+(store.pending()?store.pending()+' unsynced change(s) saved in this browser. Save to GitHub for shared persistence.':'No unsynced changes.')+(!storageOK?' Local storage unavailable: save before leaving.':'');
 $('sync-tracker').disabled=!loaded||!store.pending();
 try{sessionStorage.setItem(key,JSON.stringify(chosen.map(p=>p.value)));sessionStorage.setItem(nameKey,name.value);}catch{}
 paintHistory();paintTabs();
}
function set(predicate){for(const p of picks)if(inTab(p,activeTab))p.checked=!p.disabled&&predicate(p);refresh();}
for(const p of picks){const r=row(p);r.querySelector('.review-check').onchange=e=>{const old=store.review(p.value);storageOK=store.setReview(p.value,e.target.checked,e.target.checked&&old.approved);refresh();};r.querySelector('.approve-check').onchange=e=>{if(!store.review(p.value).checked)return;storageOK=store.setReview(p.value,true,e.target.checked);refresh();};p.addEventListener('change',refresh);}
$('select-all').onclick=()=>set(()=>true);$('select-aesop').onclick=()=>set(p=>row(p).dataset.source.startsWith('Aesop'));$('select-unused').onclick=()=>set(p=>row(p).dataset.source.startsWith('Aesop')&&!store.exportedIn(p.value).length);$('select-none').onclick=()=>{for(const p of picks)p.checked=false;refresh();};toggle.onchange=()=>set(()=>toggle.checked);name.oninput=refresh;
button.onclick=()=>{const ids=selected().map(p=>p.value),clean=store.normalize(name.value);if(ids.length&&!button.disabled)location.href='compilation.html?episodes='+encodeURIComponent(ids.join(','))+'&name='+encodeURIComponent(clean);};
$('sync-tracker').onclick=()=>{$('sync-request').value=JSON.stringify(store.request('save'));$('sync-panel').hidden=false;$('sync-request').focus();$('sync-request').select();};
$('copy-tracker').onclick=async()=>{$('sync-request').value=JSON.stringify(store.request('save'));$('sync-request').focus();$('sync-request').select();try{await navigator.clipboard.writeText($('sync-request').value);$('tracker-state').textContent='Save request copied. Paste it into the GitHub workflow request field.';}catch{$('tracker-state').textContent='Copy the selected request manually.';}};
$('refresh-tracker').onclick=async()=>{await store.load();refresh();};window.addEventListener('pageshow',async e=>{if(e.persisted){await store.load();refresh();}});
(async()=>{await store.load();loaded=true;refresh();})();
})();

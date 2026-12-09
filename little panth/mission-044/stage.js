(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrive:word(a,'ਪਹੁੰਚੀ',.92),notice:word(a,'ਨਿਸ਼ਾਨ',.25),inside:word(a,'ਅੰਦਰ',.48),out:word(a,'ਬਾਹਰ',.75),strange:word(b,'ਅਜੀਬ',.8),leave:word(a,'ਬਚ',.35)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='visitors'||s.id==='moral')return [650,1400,2200,2850].map(ms=>({ms:a.start+ms,sound:'step'}));if(s.id==='tracks')return [{ms:c.notice,sound:'ribbon'}];return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.lion||!this.p.fox||!window.UmtoLion||!window.UmtoAnimalRigs.fox)throw Error('Missing canonical lion and fox');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=420,y=608,k=.83,face=1,fm='idle',fv=1,head=0,eyes=1,raise=0,lx=985,ly=548,ls=.72,focus={x:640,y:360},width=1280,preset='wide',motion='static',trackEmphasis=0;
 switch(s.id){
 case 'cave':{fv=0;const f=ease(phase(t,a.start,b.start+600));eyes=ease(phase(t,a.start+700,a.start+1500));focus={x:mix(640,970,f),y:mix(360,441,f)};width=mix(1280,620,f);preset='medium';motion='zoom';break;}
 case 'visitors':{const f=ease(phase(t,a.start,c.arrive+350));x=mix(115,420,f);fm=f>0&&f<1?'walk':'idle';const g=ease(phase(t,b.start,b.start+900));head=11*g;focus={x:mix(650,610,f),y:mix(360,465,g)};width=mix(1280,1130,g);preset='two-shot';motion='pan';break;}
 case 'invitation':{fm=speaking('fox')?'talk':'idle';raise=speaking('lion')?1:0;const f=ease(phase(t,b.start-250,b.start+900));head=4*f;focus={x:mix(925,620,f),y:mix(438,464,f)};width=mix(735,1120,f);preset='two-shot';motion='pan';break;}
 case 'tracks':{head=18;fm=speaking('fox')?'talk':'idle';const detail=ease(phase(t,c.notice-500,c.notice+750))*(1-ease(phase(t,b.start-300,b.start+900)));trackEmphasis=detail;focus={x:mix(620,671,detail),y:mix(464,591,detail)};width=mix(1120,500,detail);preset=detail>.5?'detail':'two-shot';motion='pan';break;}
 case 'wisdom':{const f=ease(phase(t,a.start+650,a.end));x=mix(420,374,f);fm=speaking('fox')?'talk':f>0&&f<1?'walk':'idle';head=-3;eyes=.94;focus={x:610,y:464};width=1150;preset='two-shot';motion='static';break;}
 case 'moral':{face=-1;const f=ease(phase(t,a.start,a.end+700));x=mix(374,-175,f);fm=f>0&&f<1?'walk':'idle';const g=ease(phase(t,a.start,a.end));focus={x:mix(610,640,g),y:mix(464,360,g)};width=mix(1150,1280,g);preset='establishing';motion='zoom';break;}
 }
 // Keep the lion resting throughout, with its forepaws on the cave floor.
 window.UmtoLion.apply(p,p.lion,'sleep',still?0:t);
 attr(p['lion-eyes'],'opacity',eyes);attr(p['lion-sleep'],'opacity',1-eyes);
 const talk=speaking('lion'),lift=talk?(.7+.3*raise):0;
 tx(p['lion-face'],'translate(-102 '+(-113-11*lift)+') rotate('+(-11+7*lift)+' 0 22)');
 window.UmtoLion.mouth(p,talk?(still?.28:.18+.68*Math.pow(Math.max(0,Math.sin(z*13)),.85)):0,false);
 tx(p['lion-world'],'translate('+lx+' '+ly+') scale('+ls+' '+ls+')');
 window.UmtoAnimalRigs.fox(p,p.fox,still?'idle':fm,still?0:fm==='walk'?Math.abs(x)*10:t);
 if(head)tx(p['fox-head'],'translate(42 -124) rotate('+head+')');
 tx(p['fox-world'],'translate('+x+' '+y+') scale('+(face*k)+' '+k+')');attr(p['fox-world'],'opacity',fv);attr(p['fox-shadow'],'cx',x);attr(p['fox-shadow'],'opacity',fv);
 for(let j=0;j<12;j++){const n=p['track-'+j];attr(n,'opacity',.84+.16*trackEmphasis);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 // The lion's conservative left extent is lx-250*ls; the fox's right extent
 // is x+151*k. A measurable clear space separates them in every dialogue.
 const gap=lx-250*ls-(x+151*k);
 this.last={scene:s.id,time:t,x,y,foxMode:fm,lionX:lx,trackEmphasis,dialogueGap:gap,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',foxMode:fm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
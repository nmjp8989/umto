(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {find:word(a,'ਚਮਕਦੀ',.45),search:word(b,'ਪਰਾਲੀ',.45),grain:word(a,'ਦਾਣੇ',.42),eat:word(b,'ਚੁਗਣੇ',.36),crow:word(b,'ਬਾਂਗ',.7)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='discovery')return [{ms:c.find,sound:'twig'},{ms:c.find+850,sound:'ribbon'}];if(s.id==='grain')return Array.from({length:6},(_,j)=>({ms:c.eat+j*650,sound:'step'}));if(s.id==='morning'||s.id==='moral')return [500,1100,1700].map(ms=>({ms:a.start+ms,sound:'step'}));return [];}
function peck(t){const u=((t%1)+1)%1;return u<.36?ease(u/.36):u<.54?1:1-ease((u-.54)/.46);}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.rooster||!window.UmtoRooster)throw Error('Missing Umto rooster');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches,talk=speech?.speaker==='rooster'&&t>=speech.start&&t<speech.end;
 let x=495,y=594,k=1.12,face=1,mode='idle',dip=0,crow=0,reveal=1,eaten=0,scratch=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'morning':{reveal=0;const f=ease(phase(t,a.start,c.search-700));x=mix(156,495,f);mode=f>0&&f<1?'walk':'idle';const search=ease(phase(t,c.search-450,c.search+350));dip=search*(still?.9:peck((t-c.search)/1150));scratch=dip;focus={x:mix(640,470,f),y:mix(360,461,f)};width=mix(1280,920,f);preset='medium';motion='tracking';break;}
 case 'discovery':{const f=ease(phase(t,c.find-1100,c.find+400));reveal=f;x=495;dip=(1-f)*peck((t-a.start)/1100)+.86*ease(phase(t,c.find+450,c.find+1100))*(1-ease(phase(t,b.start,b.start+750)));scratch=1-f;mode=dip>.01?'peck':'idle';focus={x:mix(493,604,f),y:mix(454,536,f)};width=mix(900,485,f);preset='detail';motion='zoom';break;}
 case 'examine':{x=495;mode=talk?'talk':'idle';const f=ease(phase(t,a.start,a.start+700));focus={x:mix(604,548,f),y:mix(536,458,f)};width=mix(485,650,f);preset='medium-close';motion='zoom';break;}
 case 'grain':{const f=ease(phase(t,c.grain-300,b.start+200));x=mix(495,695,f);mode=f>0&&f<1?'walk':'idle';const count=clamp((t-c.eat)/Math.max(1000,b.end-c.eat))*12;eaten=Math.min(12,Math.floor(count));const u=count-Math.floor(count);dip=count>0&&count<12?peck(u):0;mode=dip>.01?'peck':mode;const target=777+(Math.min(11,eaten)%4)*15,txoff=(26+(97-26)*Math.cos(85*Math.PI/180)-(-134+79)*Math.sin(85*Math.PI/180))*k;x=mix(x,target-txoff,ease(phase(t,b.start+200,c.eat+350)));y=mix(594,581+Math.floor(Math.min(eaten,11)/4)*10+13,ease(phase(t,b.start+200,c.eat+350)));focus={x:mix(548,758,f),y:mix(458,509,f)};width=mix(740,600,f);preset='detail';motion='pan';break;}
 case 'choice':{eaten=12;x=742;face=-1;mode=talk?'talk':'idle';const f=ease(phase(t,c.crow-500,c.crow+450))*(1-ease(phase(t,b.end-450,b.end+200)));crow=f;mode=crow>.01?'crow':mode;focus={x:725,y:463};width=710;preset='medium';motion='static';break;}
 case 'moral':{eaten=12;face=1;const f=ease(phase(t,a.start,a.end+500));x=mix(742,1430,f);mode=f>0&&f<1?'walk':'idle';const out=ease(phase(t,a.start,a.end));focus={x:mix(755,640,out),y:mix(463,360,out)};width=mix(900,1280,out);preset='establishing';motion='zoom';break;}
 }
 window.UmtoRooster.pose(p,still?'idle':mode,still?0:mode==='walk'?Math.abs(x)*12:t,{still,peck:dip,crow,opening:talk?(still?.2:.16+.58*Math.max(0,Math.sin(z*14))):undefined});
 tx(p.rooster,'translate(0 0)');tx(p['rooster-world'],'translate('+x+' '+y+') scale('+(face*k)+' '+k+')');attr(p['rooster-shadow'],'cx',x);attr(p['rooster-shadow'],'cy',y+4);
 attr(p['straw-cover'],'opacity',1-reveal);tx(p['straw-cover'],'translate('+(625-22*reveal)+' '+(582+9*reveal)+') rotate('+(-12*reveal)+')');
 const sparkle=reveal*(still?.4:Math.pow(Math.max(0,Math.sin(z*2.6)),6));attr(p['gem-glint'],'opacity',sparkle);
 for(let j=0;j<12;j++)attr(p['grain-'+j],'opacity',j<eaten?0:1);
 attr(p['scratch-dust'],'opacity',scratch*.6);for(let j=0;j<6;j++){const q=(z*2+j*.17)%1;attr(p['scratch-'+j],'cx',x+86*k+q*(j-3)*13);attr(p['scratch-'+j],'cy',y-12-4*q*(1-q)*(8+j*4));attr(p['scratch-'+j],'opacity',1-q);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,roosterMode:mode,peck:dip,reveal,eaten,crow,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',roosterMode:mode,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {meet:word(b,'ਪਹੁੰਚਿਆ',.42),open:word(a,'ਖੋਲ੍ਹ',.48),takeoff:word(a,'ਉੱਡ',.68),far:word(b,'ਪਹਾੜੀਆਂ',.6)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);if(s.id==='morning')return [650,1400,2200].map(ms=>({ms:a.start+ms,sound:'step'}));if(s.id==='display')return [{ms:c.open,sound:'ribbon'}];if(s.id==='flight')return [{ms:c.takeoff-500,sound:'step'},{ms:c.takeoff,sound:'wings'},{ms:c.takeoff+1200,sound:'wings'}];if(s.id==='moral')return [{ms:a.start+700,sound:'step'},{ms:a.start+1450,sound:'step'}];return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.peacock||!this.p.crane||!window.UmtoPeacockRig||!window.UmtoCrane)throw Error('Missing original Umto bird rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=425,y=611,k=1.25,face=1,pm='idle',fan=0,cx=884,cy=609,cs=.76,cf=-1,cm='idle',air=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'morning':{const f=ease(phase(t,a.start,a.end+300)),g=ease(phase(t,b.start,c.meet+650));x=mix(265,425,f);cx=mix(1115,884,g);pm=f>0&&f<1?'walk':'idle';cm=g>0&&g<1?'walk':'idle';focus={x:mix(640,655,g),y:mix(360,447,g)};width=mix(1280,1120,g);preset='two-shot';motion='pan';break;}
 case 'display':{fan=ease(phase(t,c.open-650,c.open+1000));pm=speaking('peacock')?'talk':'idle';const f=ease(phase(t,a.start,c.open+850));focus={x:mix(640,462,f),y:mix(447,424,f)};width=mix(1120,740,f);const back=ease(phase(t,b.start,b.start+900));focus.x=mix(focus.x,628,back);width=mix(width,1040,back);preset=back>.5?'two-shot':'medium';motion='zoom';break;}
 case 'reply':{fan=1;cm=speaking('stork')?'talk':'idle';const f=ease(phase(t,a.start,b.start+1000));focus={x:mix(628,740,f),y:434};width=mix(1040,910,f);preset='medium';motion='pan';break;}
 case 'flight':{const fold=ease(phase(t,c.takeoff-700,c.takeoff+1100));fan=1-fold;const prep=ease(phase(t,a.start,c.takeoff-350));cf=prep>.4?1:-1;cx=mix(884,934,prep);cm=prep>0&&prep<1?'walk':'idle';
 const f=ease(phase(t,c.takeoff-280,c.takeoff+1350)),travel=ease(phase(t,c.takeoff,c.far+1000));air=f;cx=mix(cx,934+230*travel,f);cy=mix(609,326-65*travel,f);cs=mix(.76,.30,travel);cf=f>.03?1:cf;cm=air>.001?(travel>.62?'glide':'fly'):cm;
 const follow=ease(phase(t,c.takeoff-700,c.takeoff+1450));focus={x:mix(740,cx,follow),y:mix(434,cy-83*cs,follow)};width=mix(1040,720,follow);preset='follow';motion='tracking';break;}
 case 'understand':{const f=ease(phase(t,0,s.duration));cx=mix(1164,1290,f);cy=mix(261,214,f);cs=mix(.30,.19,f);cf=1;air=1;cm='glide';pm=speaking('peacock')?'talk':'idle';const zoom=ease(phase(t,a.start,a.start+850));focus={x:mix(640,455,zoom),y:mix(360,460,zoom)};width=mix(1280,650,zoom);preset='medium-close';motion='zoom';break;}
 case 'moral':{const f=ease(phase(t,a.start,a.end+400));x=mix(425,220,f);face=-1;pm=f>0&&f<1?'walk':'idle';cx=1290+120*f;cy=214-40*f;cs=.19;cf=1;air=1;cm='glide';const out=ease(phase(t,a.start,a.end-200));focus={x:mix(455,640,out),y:mix(460,360,out)};width=mix(760,1280,out);preset='establishing';motion='zoom';break;}
 }
 // Use the shared 39-feather rig. Drive fan opening by story time rather
 // than looping a demonstration cycle during dialogue.
 const pt=still?0:pm==='walk'?Math.abs(x)*12:t;
 window.UmtoPeacockRig.apply(p,p.peacock,still?'idle':pm,pt);
 const pose=window.UmtoPeacockRig.pose(still?'idle':pm,pt);
 for(const f of pose.feathers){
   const ripple=still?0:fan*.32*Math.sin(z*13+f.i*.47+f.row);
   const angle=mix(f.closed,-13+f.u*[166,154,142][f.row]/2,fan)+ripple;
   const length=f.length/(.88+.12*pose.open)*(.88+.12*fan);
   const fw=[1.02,.93,.80][f.row]*(.76+.24*fan);
   tx(p[f.id],'translate(-25 '+(-45+pose.bob)+') rotate('+angle+') scale('+fw+' '+(length/100)+')');
 }
 tx(p['peacock-world'],'translate('+x+' '+y+') scale('+(face*k)+' '+k+')');attr(p['peacock-shadow'],'cx',x);attr(p['peacock-shadow'],'rx',65+fan*60);
 window.UmtoCrane.pose(p,still?(air>.001?'glide':'idle'):cm,still?0:cm==='walk'?Math.abs(cx)*15:t,{still,air});
 tx(p.crane,'translate(0 0)');tx(p['crane-world'],'translate('+cx+' '+cy+') scale('+(cf*cs)+' '+cs+')');attr(p['crane-shadow'],'cx',cx);attr(p['crane-shadow'],'opacity',1-air);
 tx(p['lake-glints'],'translate('+(still?0:4*Math.sin(z*.6))+' '+(still?0:1.2*Math.cos(z*.8))+')');
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,peacockMode:pm,fan,craneX:cx,craneY:cy,craneScale:cs,craneAir:air,craneMode:cm,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',peacockMode:pm,craneMode:cm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
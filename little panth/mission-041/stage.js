(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {arrive:word(b,'ਪਹੁੰਚ',.5),quarrel:word(a,'ਝਗੜਨ',.55),birds:word(b,'ਗਿਰਝਾਂ',.57),look:word(a,'ਵੇਖ',.08),drinkLion:word(a,'ਪੀਤਾ',.35),drinkBoar:word(a,'ਸੂਰ',.55),leaveBirds:word(b,'ਉੱਡ',.2)};}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);switch(s.id){case 'thirst':return [500,1050,1600,2200,2800].map(ms=>({ms:a.start+ms,sound:'step'}));case 'quarrel':return [{ms:c.quarrel,sound:'step'},{ms:c.quarrel+650,sound:'step'},{ms:c.birds,sound:'wings'}];case 'share':return [{ms:c.drinkLion,sound:'sip'},{ms:c.drinkBoar,sound:'sip'},{ms:c.leaveBirds,sound:'wings'}];case 'moral':return [350,1000,1700,2400].map(ms=>({ms:a.start+ms,sound:'step'}));default:return [];}}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.lion||!this.p.boar||!this.p.vulture||!window.UmtoLion||!window.UmtoBoar||!window.UmtoVulture)throw Error('Missing canonical watering-hole animal rig');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=342,y=583,bx=946,by=588,ls=1.08,bs=.98,lf=-1,bf=-1,lm='idle',bm='idle',root=0,ld=0,bd=0,dust=0,birds=0,skyScale=.24,skyPhase=0,up=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'thirst':{const f=ease(phase(t,a.start,c.arrive+600));x=mix(128,342,f);bx=mix(1150,946,f);lm=bm=f>0&&f<1?'walk':'idle';const q=ease(phase(t,b.start,b.end));width=mix(1280,1130,q);focus={x:640,y:mix(360,440,q)};preset='two-shot';motion='zoom';break;}
 case 'argument':{lm=speaking('lion')?'talk':'idle';bm=speaking('boar')?'talk':'idle';const f=ease(phase(t,b.start,b.start+950));focus={x:mix(493,810,f),y:450};width=mix(920,940,f);preset='medium';motion='pan';break;}
 case 'quarrel':{const f=ease(phase(t,c.quarrel-350,c.quarrel+550))*(1-ease(phase(t,c.birds-800,c.birds+300)));const lunge=still?0:Math.max(0,Math.sin(z*4));x=342+33*f*lunge;bx=946-30*f*(1-lunge);lm=f>.15?'roar':'idle';bm=f>.15?'grunt':'idle';dust=f*(still?0:.35+.65*Math.abs(Math.sin(z*5)));birds=ease(phase(t,c.birds-550,c.birds+600));up=birds;skyPhase=z*.23;const tilt=ease(phase(t,c.birds-600,c.birds+1100));focus={x:640,y:mix(455,265,tilt)};width=mix(1020,1150,tilt);preset=tilt>.5?'wide':'two-shot';motion='pan';break;}
 case 'realise':{birds=1;skyPhase=3+z*.23;up=1-ease(phase(t,a.start+1200,a.start+2900));lm=speaking('lion')?'talk':'idle';bm=speaking('boar')?'talk':'idle';const tilt=ease(phase(t,c.look+850,a.start+3000));focus={x:640,y:mix(260,435,tilt)};width=mix(1150,1090,tilt);preset='two-shot';motion='pan';break;}
 case 'share':{const lionIn=ease(phase(t,c.drinkLion-600,c.drinkLion+250)),lionOut=ease(phase(t,a.end-100,a.end+700));ld=lionIn*(1-lionOut);const boarIn=ease(phase(t,c.drinkBoar-600,c.drinkBoar+350));bd=boarIn*(1-ease(phase(t,a.end+100,a.end+800)));x=342+13*ld;bx=946-16*bd;lm=ld>.35?'sleep':'idle';bm=bd>.01?'root':'idle';root=.92*bd;birds=1-ease(phase(t,c.leaveBirds-450,c.leaveBirds+1400));skyPhase=5+z*.23;skyScale=mix(.24,.13,1-birds);focus={x:640,y:mix(435,475,Math.max(ld,bd))};width=mix(1120,1000,Math.max(ld,bd));preset='two-shot';motion='zoom';break;}
 case 'moral':{const f=ease(phase(t,a.start,a.end+1100));lf=1;bf=1;x=mix(342,-145,f);bx=mix(946,1410,f);lm=bm=f>0&&f<1?'walk':'idle';const out=ease(phase(t,a.start,a.end));focus={x:640,y:mix(440,360,out)};width=mix(1130,1280,out);preset='establishing';motion='zoom';break;}
 }
 const lt=still?0:lm==='walk'?Math.abs(x)*9:t;
 window.UmtoLion.apply(p,p.lion,still?(ld>.35?'sleep':'idle'):lm,lt);
 if(ld>.35){attr(p['lion-eyes'],'opacity',1);attr(p['lion-sleep'],'opacity',0);tx(p['lion-face'],'translate(-102 -113) rotate(-18 0 22)');window.UmtoLion.mouth(p,still?.16:.18+.14*Math.sin(z*11)**2,false);}
 else if(up>.01)tx(p['lion-face'],'translate(-89 -143) rotate('+14*up+' 0 22)');
 tx(p['lion-world'],'translate('+x+' '+y+') scale('+(lf*ls)+' '+ls+')');attr(p['lion-shadow'],'cx',x);
 const bt=still?0:bm==='walk'?Math.abs(bx)*11:t;
 const lift=window.UmtoBoar.pose(p,still?'idle':bm,bt,{still,rooting:root});
 if(up>.01)tx(p['boar-head'],'translate(65 -109) rotate('+(-17*up)+' -10 0)');
 tx(p.boar,'translate(0 '+(-lift)+')');tx(p['boar-world'],'translate('+bx+' '+by+') scale('+(bf*bs)+' '+bs+')');attr(p['boar-shadow'],'cx',bx);
 // All three silhouettes are rendered from the same canonical flying rig,
 // with different flight paths, banking angles and distance scales.
 window.UmtoVulture.pose(p,still?'glide':'bank',still?0:t,{still});
 for(let j=0;j<3;j++){const v=p[['vulture-world','vulture-second','vulture-third'][j]],theta=skyPhase+j*2.094;const vx=640+215*Math.cos(theta),vy=229+54*Math.sin(theta)+j*8;const k=skyScale*(1+.18*Math.sin(theta))*(1-j*.08);tx(v,'translate('+vx+' '+vy+') rotate('+(9*Math.sin(theta))+') scale('+(Math.sin(theta)<0?k:-k)+' '+k+')');attr(v,'opacity',birds);}
 tx(p['water-glints'],'translate('+(still?0:3*Math.sin(z*.67))+' 0)');
 for(const [id,f,px] of [['lion',ld,486],['boar',bd,784]]){attr(p[id+'-ripples'],'opacity',f);for(let j=1;j<=2;j++){const v=p[id+'-wave-'+j],a=(z*.85+j*.45)%1;attr(v,'cx',px);attr(v,'cy',556+j*4);attr(v,'rx',12+j*7+a*23);attr(v,'ry',3+j*2+a*5);attr(v,'opacity',f*(1-a*.8));}}
 attr(p['dust-world'],'opacity',dust*.6);for(let j=0;j<10;j++){const f=(z*1.8+j*.16)%1,dx=j<5?x:bx;attr(p['dust-'+j],'cx',dx+(j%5-2)*18+f*(j<5?-18:18));attr(p['dust-'+j],'cy',588-f*34);attr(p['dust-'+j],'opacity',1-f);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,boarX:bx,lionMode:lm,boarMode:bm,lionDrinking:ld,boarDrinking:bd,birds,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',lionMode:lm,boarMode:bm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
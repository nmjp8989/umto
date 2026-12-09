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
 let x=342,y=570,bx=946,by=588,ls=.70,bs=.98,lf=-1,bf=-1,lm='idle',bm='idle',root=0,ld=0,bd=0,dust=0,birds=0,skyScale=.24,skyPhase=0,up=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'thirst':{const f=ease(phase(t,a.start,c.arrive+600));x=mix(128,342,f);bx=mix(1150,946,f);lm=bm=f>0&&f<1?'walk':'idle';const q=ease(phase(t,b.start,b.end));width=mix(1280,1130,q);focus={x:640,y:mix(360,440,q)};preset='two-shot';motion='zoom';break;}
 case 'argument':{lm=speaking('lion')?'talk':'idle';bm=speaking('boar')?'talk':'idle';const f=ease(phase(t,b.start,b.start+950));focus={x:mix(493,810,f),y:450};width=mix(920,940,f);preset='medium';motion='pan';break;}
 case 'quarrel':{const f=ease(phase(t,c.quarrel-350,c.quarrel+550))*(1-ease(phase(t,c.birds-800,c.birds+300)));const lunge=still?0:Math.max(0,Math.sin(z*4));x=342+33*f*lunge;bx=946-30*f*(1-lunge);lm=f>.15?'roar':'idle';bm=f>.15?'grunt':'idle';dust=f*(still?0:.35+.65*Math.abs(Math.sin(z*5)));birds=ease(phase(t,c.birds-550,c.birds+600));up=birds;skyPhase=z*.23;const tilt=ease(phase(t,c.birds-600,c.birds+1100));focus={x:640,y:mix(455,265,tilt)};width=mix(1020,1150,tilt);preset=tilt>.5?'wide':'two-shot';motion='pan';break;}
 case 'realise':{birds=1;skyPhase=3+z*.23;up=1-ease(phase(t,a.start+1200,a.start+2900));lm=speaking('lion')?'talk':'idle';bm=speaking('boar')?'talk':'idle';const tilt=ease(phase(t,c.look+850,a.start+3000));focus={x:640,y:mix(260,435,tilt)};width=mix(1150,1090,tilt);preset='two-shot';motion='pan';break;}
 case 'share':{
 const lionIn=ease(phase(t,c.drinkLion-1100,c.drinkLion+250)),lionOut=ease(phase(t,a.end-200,a.end+850));
 ld=lionIn*(1-lionOut);
 const boarIn=ease(phase(t,c.drinkBoar-650,c.drinkBoar+400));
 bd=boarIn*(1-ease(phase(t,a.end+100,a.end+800)));
 x=342+20*ld;bx=946-16*bd;
 lm=ld>.015?'drink':'idle';bm=bd>.01?'root':'idle';root=.92*bd;
 birds=1-ease(phase(t,c.leaveBirds-450,c.leaveBirds+1400));skyPhase=5+z*.23;skyScale=mix(.24,.13,1-birds);
 const zoom=ease(phase(t,a.start,c.drinkLion+250))*(1-ease(phase(t,c.drinkBoar-900,c.drinkBoar+900)));
 const retreat=ease(phase(t,a.end,b.start+800));
 focus={x:mix(640,409,zoom),y:mix(mix(445,480,Math.max(ld,bd)),516,zoom)};
 width=mix(mix(1040,1120,retreat),520,zoom);
 preset=zoom>.4?'detail':'two-shot';motion='zoom';break;
 }
 case 'moral':{const f=ease(phase(t,a.start,a.end+1100));lf=1;bf=1;x=mix(342,-145,f);bx=mix(946,1410,f);lm=bm=f>0&&f<1?'walk':'idle';const out=ease(phase(t,a.start,a.end));focus={x:640,y:mix(440,360,out)};width=mix(1130,1280,out);preset='establishing';motion='zoom';break;}
 }
 const lt=still?0:lm==='walk'?Math.abs(x)*9:t;
 // Story-only drinking posture, preserving the existing lion rig.
 window.UmtoLion.apply(p,p.lion,still||lm==='drink'?'idle':lm,lt);
 const grounded=ld>.001;
 // Compress articulated legs around their foot anchors; the front shoulders lower.
 const frontCompress=.27*ld,rearCompress=.10*ld;
 for(const [id,g,amt] of [['lion-front-far',21,frontCompress],['lion-paw',28,frontCompress],['lion-front-near-outline',28,frontCompress],['lion-hind-far',20,rearCompress],['lion-hind-near',28,rearCompress],['lion-hind-near-outline',28,rearCompress]]){
  tx(p[id],'translate(0 '+(g*amt)+') scale(1 '+(1-amt)+')');
 }
 const torso='translate(0 '+(15*ld)+') rotate('+(-8*ld)+' 100 -129)';
 if(grounded){tx(p.lion,'translate(0 0)');tx(p['lion-body'],torso);tx(p['lion-torso-outline'],torso);tx(p.tail,'translate(0 '+(15*ld)+') rotate('+(-8*ld)+' 113 -118)');}
 let mouthX=0,mouthY=0,lapContact=0;
 const contactX=490,contactY=558;
 const sipping=ease((ld-.86)/.135);
 if(grounded){
  // Solve the face transform from the water contact point and original mouth geometry.
  const angle=mix(0,-30,ld),r=angle*Math.PI/180,ax=-17*Math.cos(r)-29*Math.sin(r),ay=22-17*Math.sin(r)+29*Math.cos(r);
  const hx=mix(-89,(x-contactX)/ls-ax,ld),hy=mix(-143,(550-y)/ls-ay,ld);
  tx(p['lion-face'],'translate('+hx+' '+hy+') rotate('+angle+' 0 22)');
  mouthX=x-ls*(hx+ax);mouthY=y+ls*(hy+ay);
  attr(p['lion-eyes'],'opacity',1);attr(p['lion-sleep'],'opacity',0);
  const lap=still?1:Math.pow(Math.max(0,Math.sin(z*12)),.72);
  const reach=sipping*lap;
  window.UmtoLion.mouth(p,.04+sipping*(.14+.14*lap),false);
  const ex=mix(mouthX,contactX,reach),ey=mix(mouthY,contactY,reach);
  attr(p['lion-lap-tongue'],'d','M'+mouthX+' '+mouthY+' Q'+(mouthX+3)+' '+(mouthY+3)+' '+ex+' '+ey);attr(p['lion-lap-tongue'],'opacity',reach);
  attr(p['lion-lap-highlight'],'d','M'+(mouthX+1)+' '+mouthY+' Q'+(mouthX+2)+' '+(mouthY+3)+' '+(ex+1)+' '+ey);attr(p['lion-lap-highlight'],'opacity',reach*.8);
  lapContact=reach>.9?1:0;
  attr(p['lion-drinking-detail'],'opacity',sipping);
  for(let j=0;j<5;j++){const f=(z*1.9+j*.21)%1,arc=4*f*(1-f);const n=p['lion-sip-drop-'+j];attr(n,'cx',contactX+(j-2)*6*f);attr(n,'cy',contactY-arc*(7+j*2));attr(n,'opacity',sipping*(1-f)*Math.max(lap,.25));}
  for(let j=1;j<=2;j++){const f=(z*1.7+j*.45)%1,n=p['lion-contact-'+j];attr(n,'rx',7+j*4+f*16);attr(n,'ry',2+j*1.3+f*3);attr(n,'opacity',sipping*(1-f*.8));}
 }else{
  attr(p['lion-drinking-detail'],'opacity',0);
  if(up>.01)tx(p['lion-face'],'translate(-89 -143) rotate('+14*up+' 0 22)');
 }
 tx(p['lion-world'],'translate('+x+' '+y+') scale('+(lf*ls)+' '+ls+')');attr(p['lion-shadow'],'cx',x);attr(p['lion-shadow'],'cy',y+28*ls+4);
 const bt=still?0:bm==='walk'?Math.abs(bx)*11:t;
 const lift=window.UmtoBoar.pose(p,still?'idle':bm,bt,{still,rooting:root});
 if(up>.01)tx(p['boar-head'],'translate(65 -109) rotate('+(-17*up)+' -10 0)');
 tx(p.boar,'translate(0 '+(-lift)+')');tx(p['boar-world'],'translate('+bx+' '+by+') scale('+(bf*bs)+' '+bs+')');attr(p['boar-shadow'],'cx',bx);
 // All three silhouettes are rendered from the same canonical flying rig,
 // with different flight paths, banking angles and distance scales.
 window.UmtoVulture.pose(p,still?'glide':'bank',still?0:t,{still});
 for(let j=0;j<3;j++){const v=p[['vulture-world','vulture-second','vulture-third'][j]],theta=skyPhase+j*2.094;const vx=640+215*Math.cos(theta),vy=229+54*Math.sin(theta)+j*8;const k=skyScale*(1+.18*Math.sin(theta))*(1-j*.08);tx(v,'translate('+vx+' '+vy+') rotate('+(9*Math.sin(theta))+') scale('+(Math.sin(theta)<0?k:-k)+' '+k+')');attr(v,'opacity',birds);}
 tx(p['water-glints'],'translate('+(still?0:3*Math.sin(z*.67))+' 0)');
 for(const [id,f,px] of [['lion',sipping,490],['boar',bd,784]]){attr(p[id+'-ripples'],'opacity',f);for(let j=1;j<=2;j++){const v=p[id+'-wave-'+j],a=(z*.85+j*.45)%1;attr(v,'cx',px);attr(v,'cy',556+j*4);attr(v,'rx',12+j*7+a*23);attr(v,'ry',3+j*2+a*5);attr(v,'opacity',f*(1-a*.8));}}
 attr(p['dust-world'],'opacity',dust*.6);for(let j=0;j<10;j++){const f=(z*1.8+j*.16)%1,dx=j<5?x:bx;attr(p['dust-'+j],'cx',dx+(j%5-2)*18+f*(j<5?-18:18));attr(p['dust-'+j],'cy',588-f*34);attr(p['dust-'+j],'opacity',1-f);}
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,boarX:bx,lionMode:lm,boarMode:bm,lionDrinking:ld,boarDrinking:bd,lionScale:ls,boarScale:bs,mouthX,mouthY,lapContact,waterContact:{x:contactX,y:contactY},birds,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',lionMode:lm,boarMode:bm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
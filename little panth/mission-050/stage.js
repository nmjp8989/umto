(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);

// Mission-local carrying and speech poses: do not change the shared animal rig.
const gripPaths=[
 'M-8 -34 Q-10 -22 -7 -12 Q-16 -6 -19 5 Q-21 12 -16 11 Q-10 1 -4 -4 Q-7 2 -3 3 Q3 2 5 -3 Q9 0 13 -2 Q16 -5 12 -8 L2 -13 L4 -34Z',
 'M-16 8 L-20 13 Q-20 6 -16 4 M-2 2 L-5 5 Q-6 0 -2 -3 M12 -3 L15 1 Q17 -4 12 -6',
 'M4 -35 Q3 -22 6 -12 Q-3 -8 -6 -3 Q-8 3 -4 2 Q2 -4 9 -4 Q6 3 11 4 Q17 3 18 -3 Q23 1 28 5 Q30 12 25 11 L16 -13 L17 -35Z',
 'M-4 0 L-8 4 Q-8 -2 -4 -5 M11 3 L8 7 Q7 1 11 -2 M26 8 L29 13 Q31 8 26 5'
];
const pathNumbers=/[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?/gi;
function makeGrip(path,target){
 const original=path.getAttribute('d'),a=original.match(pathNumbers).map(Number),b=target.match(pathNumbers).map(Number);
 if(a.length!==b.length||original.replace(pathNumbers,'').replace(/\s/g,'')!==target.replace(pathNumbers,'').replace(/\s/g,''))return null;
 return {path,original,a,b};
}
function setGrip(grips,h){
 for(const g of grips){
  let i=0;attr(g.path,'d',h<=0?g.original:g.original.replace(pathNumbers,()=>mix(g.a[i],g.b[i++],h).toFixed(2)));
 }
}
function eagleSpeech(line,t,still){
 if(line?.speaker!=='eagle'||t<line.start||t>=line.end)return 0;
 const offset=t-line.start,windows=line.reading.timings;
 const i=windows.findIndex(([a,b])=>offset>=a&&offset<b);
 if(i<0)return 0;
 const [a,b]=windows[i],duration=Math.max(1,b-a),u=clamp((offset-a)/duration);
 const attack=i===0||a-windows[i-1][1]>35?ease((offset-a)/Math.min(36,duration*.35)):1;
 const release=i===windows.length-1||windows[i+1][0]-b>35?ease((b-offset)/Math.min(55,duration*.4)):1;
 const word=line.reading.words[i]||'',wide=/[ਆਾਐੈਔੌਏੇ]/u.test(word);
 let energy=0;
 const env=line.eagleEnvelope;
 if(env?.values?.length){
  const f=clamp(offset/(env.step*Math.max(1,env.values.length-1)))*(env.values.length-1),j=Math.floor(f);
  energy=mix(env.values[j],env.values[Math.min(j+1,env.values.length-1)],f-j);
 }else{
  // Deterministic syllabic fallback for silent previews.
  const beats=Math.max(1,Math.min(4,Math.round(duration/175)));
  energy=Math.pow(Math.sin(Math.PI*u*beats),2)*.84;
 }
 return clamp(energy*(wide?1:.84)*attack*release*(still?.45:1));
}
function beakPoint(x,y,angle){
 const a=angle*Math.PI/180,dx=x-51,dy=y+94;
 return (51+dx*Math.cos(a)-dy*Math.sin(a)).toFixed(2)+' '+(-94+dx*Math.sin(a)+dy*Math.cos(a)).toFixed(2);
}
function articulateBeak(parts,mouth,open){
 const angle=26*open;
 tx(parts['eagle-lower-beak'],'rotate('+angle.toFixed(2)+' 51 -94)');
 attr(mouth,'d','M50 -95 Q63 -92 75 -94 L'+beakPoint(76,-96,angle)+' Q'+beakPoint(64,-90,angle)+' '+beakPoint(50,-95,angle)+' Z');
 attr(mouth,'opacity',ease(open/.10));
}

function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {look:word(b,'ਵੇਖਿਆ',.3),land:word(b,'ਉਤਾਰ',.28),grip:word(a,'ਫੜਿਆ',.82),rise:word(a,'ਉੱਡਣ',.88),down:word(b,'ਹੇਠਾਂ',.15)};}
function eventsFor(s){const c=cues(s);if(s.id==='flight')return [{ms:c.rise,sound:'wings'}];return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoEagleRig||!this.p.eagle||!this.p.tortoise)throw Error('Missing canonical eagle or tortoise rig');
  this.grips=[...this.p['eagle-feet'].querySelectorAll('path')].slice(0,4).map((path,i)=>makeGrip(path,gripPaths[i])).filter(Boolean);this.previousHold=0;
  this.mouth=svg.ownerDocument.createElementNS('http://www.w3.org/2000/svg','path');attr(this.mouth,'fill','#3e281f');attr(this.mouth,'stroke','none');attr(this.mouth,'opacity',0);const jaw=this.p['eagle-lower-beak'];jaw.parentNode.insertBefore(this.mouth,jaw);
 }
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=430,y=608,k=.72,tf=1,tm='idle',look=-7,ground=608,ex=947,ey=516,ek=1.4,ef=-1,em='idle',hold=0,alt=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 const shellTop=128*k;
 switch(s.id){
 case 'hills':{const f=ease(phase(t,a.start,a.end+600));x=mix(155,430,f);tm=f>0&&f<1?'walk':'idle';look=-12;const g=ease(phase(t,a.start,b.end));ex=mix(150,1110,g);ey=mix(235,280,g)-52*Math.sin(Math.PI*g);ek=.72;ef=1;em='glide';focus={x:mix(610,650,g),y:mix(360,395,g)};width=1280;preset='establishing';motion='pan';break;}
 case 'request':{const u=phase(t,0,1500),f=ease(u);ex=mix(1110,947,f);ey=mix(280,516,f);ek=mix(.72,1.4,f);ef=-1;em=u<1?'fly':speaking('eagle')?'talk':'idle';const g=ease(phase(t,a.start-100,a.start+1400));x=mix(430,460,g);tm=g<1?'walk':speaking('tortoise')?'talk':'idle';look=-12;const q=ease(phase(t,b.start-300,b.start+850));focus={x:mix(670,745,q),y:mix(472,421,q)};width=mix(1090,1010,q);preset='two-shot';motion='pan';break;}
 case 'advice':{x=460;look=-10;tm=speaking('tortoise')?'talk':'idle';em=speaking('eagle')?'talk':'idle';const q=ease(phase(t,b.start-300,b.start+800));focus={x:mix(805,653,q),y:mix(420,476,q)};width=mix(970,1040,q);preset='two-shot';motion='pan';break;}
 case 'flight':{x=460;const u=phase(t,c.grip-2100,c.grip),f=ease(u);ex=mix(947,x,f);ey=mix(516,y-shellTop-3*ek,f)-95*Math.sin(Math.PI*u);ef=-1;em=u>0?'fly':'idle';hold=ease(phase(t,c.grip-100,c.grip+150));const lift=ease(phase(t,c.rise-100,c.rise+1700));alt=102*lift;x=mix(460,660,lift);y=ground-alt;look=mix(-7,18,lift);if(hold>0){ex=mix(ex,x,hold);ey=mix(ey,y-shellTop-3*ek,hold);}focus={x:mix(700,650,lift),y:mix(455,365,lift)};width=mix(1170,850,lift);preset='follow';motion='tracking';break;}
 case 'landing':{x=660;alt=102;hold=1;look=12;tm=speaking('tortoise')?'talk':'idle';const land=ease(phase(t,c.land-250,c.land+1650));alt=102*(1-land);x=mix(660,715,land);y=ground-alt;hold=1-ease(phase(t,c.land+1650,c.land+1900));const retreat=phase(t,c.land+1900,c.land+3350),f=ease(retreat);ex=mix(x,947,f);ey=mix(y-shellTop-3*ek,516,f)-65*Math.sin(Math.PI*retreat);ef=retreat>.03?1:-1;em=retreat>=1?'idle':'fly';if(retreat>=1)ef=-1;look=mix(12,-7,land);const q=ease(phase(t,c.land,c.land+3350));focus={x:mix(660,770,q),y:mix(370,475,q)};width=mix(850,1080,q);preset='follow';motion='tracking';break;}
 case 'moral':{const f=ease(phase(t,a.start,a.end+850));x=mix(715,450,f);tf=-1;tm=f>0&&f<1?'walk':'idle';look=-2;const g=ease(phase(t,a.start+200,b.end));ex=mix(947,1450,g);ey=mix(516,230,g)-74*Math.sin(Math.PI*g);ek=mix(1.4,.48,g);ef=1;em=g>0?'glide':'idle';const q=ease(phase(t,a.start,b.end));focus={x:mix(750,640,q),y:mix(470,360,q)};width=mix(1110,1280,q);preset='establishing';motion='zoom';break;}
 }
 // Animate the four existing tortoise limbs, head, eyes and mouth.
 // In flight the legs tuck without changing the canonical shell.
 const gait=tm==='walk'&&!still?14*Math.sin((x+2*y)*.075):0,tuck=hold*alt/102;
 for(const [id,px,py,angle] of [['tortoise-front-near',43,-28,gait+16*tuck],['tortoise-front-far',54,-28,-.71*gait+12*tuck],['tortoise-rear-near',-49,-28,-.85*gait-13*tuck],['tortoise-rear-far',-55,-28,.59*gait-12*tuck]])tx(p[id],'rotate('+angle+' '+px+' '+py+')');
 const talking=speaking('tortoise'),open=talking?(still?.3:.18+.7*Math.max(0,Math.sin(z*13))):0;
 tx(p['tortoise-head'],'translate(72 -47) rotate('+look+' -12 8)');tx(p['tortoise-mouth'],'translate(64 -3) scale(1 '+(.08+1.3*open)+') translate(-64 3)');attr(p['tortoise-mouth'],'opacity',.14+.82*open);
 const blink=!still&&(t+900)%4050>3890;attr(p['tortoise-eye'],'opacity',blink?0:1);attr(p['tortoise-lid'],'opacity',blink?1:0);
 tx(p['tortoise-world'],'translate('+x+' '+y+') scale('+(tf*k)+' '+k+')');tx(p.tortoise,'translate(0 0)');p.tortoise.dataset.speaking=String(talking);
 const q=window.UmtoEagleRig.pose(em,still?0:t);window.UmtoEagleRig.apply(p,p.eagle,em,still?0:t);
 // Cancel body bob at the world root, never by pulling the feet away
 // from their parent body. Blend the flight tuck into a shell-grasp pose.
 if(hold>0){
  const tuck=1-hold;
  tx(p['eagle-feet'],'translate('+(-5*tuck)+' '+(-14*tuck)+') rotate('+(-24*tuck)+' -8 -33)');
 }
 if(hold>0||this.previousHold>0)setGrip(this.grips,hold);
 this.previousHold=hold;
 const bob=Number(q.bob.toFixed(2)),worldY=ey-ek*bob*hold;
 tx(p['eagle-world'],'translate('+ex+' '+worldY+') scale('+(ef*ek)+' '+ek+')');
 // The jaw follows actual recorded speech amplitude and aligned word pauses.
 const beakOpen=eagleSpeech(speech,t,still);
 articulateBeak(p,this.mouth,beakOpen);
 if(speaking('eagle'))tx(p['eagle-head'],'rotate('+(q.nod+beakOpen*1.2).toFixed(2)+' 27 -83)');
 p.eagle.dataset.speaking=String(speaking('eagle'));
 attr(p['tortoise-shadow'],'cx',x);attr(p['tortoise-shadow'],'cy',ground+4);attr(p['tortoise-shadow'],'rx',mix(97,70,alt/102));attr(p['tortoise-shadow'],'opacity',mix(.9,.55,alt/102));
 attr(p['eagle-shadow'],'cx',ex);attr(p['eagle-shadow'],'cy',hold>.02?ground+4:610);attr(p['eagle-shadow'],'opacity',em==='idle'||em==='talk'?.35:hold>.02?.28:.13);
 tx(p['clouds'],'translate('+(still?0:3*Math.sin(z*.18))+' 0)');tx(p['river-glints'],'translate('+(still?0:4*Math.sin(z*.6))+' 0)');
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,eagleX:ex,eagleY:ey,tortoiseMode:tm,eagleMode:em,hold,altitude:alt,contactError:hold>.99?Math.hypot(ex-x,worldY+ek*bob-(y-shellTop-3*ek)):0,eagleWorldY:worldY,eagleBeakOpen:beakOpen,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',eagleMode:em,tortoiseMode:tm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
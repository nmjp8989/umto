(() => {
'use strict';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const between=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),ease=(t,a,b)=>smooth(between(t,a,b)),p=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
const use=(name,x,y,s=1,opacity=1)=>'<use href="#'+name+'" transform="translate('+x+' '+y+') scale('+s+')" opacity="'+opacity+'"/>';
function landscape(theme){
 const woods=theme==='forest',last=theme==='ending',farm=!woods, sky=woods?'url(#forestsky)':'url(#sky)';
 let h='<rect width="1280" height="720" fill="'+sky+'"/><circle cx="1020" cy="174" r="165" fill="url(#glow)"/><circle cx="1020" cy="174" r="44" fill="#ffe7b2" opacity="'+(woods?.43:.88)+'"/><path d="M0 227Q130 214 210 224T480 224Q543 208 662 228M760 122Q850 99 920 119T1140 117" fill="none" stroke="#fff0d4" stroke-width="10" opacity=".25" stroke-linecap="round"/>';
 h+='<path d="M0 340Q115 263 248 325Q381 250 510 326Q643 229 794 308Q951 225 1118 300L1280 268V720H0Z" fill="#91a69a"/><path d="M0 393Q145 301 316 379Q502 303 665 372Q843 294 1014 371Q1150 306 1280 350V720H0Z" fill="#a3ae88"/>';
 h+='<g opacity=".68">'+Array.from({length:19},(_,i)=>use('fir',i*76-25,395+(i%3)*13,.36+(i%4)*.08,.75)).join('')+'</g>';
 h+='<path d="M0 441Q170 414 346 447Q610 396 826 437Q1100 398 1280 424V720H0Z" fill="url(#meadow)"/>';
 if(woods||last){
 h+=use('fir',54,463,1.23)+use('oak',218,458,.97)+use('fir',359,441,.67)+use('fir',1130,455,1.15)+use('oak',1260,468,1.12)+use('fir',966,430,.66);
 }else{h+=use('oak',60,450,1.03)+use('fir',220,439,.68)+use('oak',1215,448,.83);}
 if(farm){
 h+='<g transform="translate(890 260)"><path d="M-10 160L-10 65 98 7 217 65V160Z" fill="#d7ae7b" stroke="#a88561" stroke-width="3"/><path d="M-29 68L98-8 235 68 221 79 98 14-14 80Z" fill="#936749" stroke="#715b46" stroke-width="4"/><path d="M137 10V-36H166V27Z" fill="#99795e"/><path d="M73 160V89Q73 76 88 76H118Q133 76 133 89V160Z" fill="#806750"/><rect x="13" y="90" width="39" height="37" rx="3" fill="#edc477" stroke="#8e795b" stroke-width="5"/><path d="M32 90V127M13 109H52" stroke="#8e795b" stroke-width="3"/><rect x="159" y="90" width="39" height="37" rx="3" fill="#edc477" stroke="#8e795b" stroke-width="5"/><path d="M179 90V127M159 109H198" stroke="#8e795b" stroke-width="3"/></g>';
 h+='<g fill="#ae9874" stroke="#867559" stroke-width="2"><path d="M754 424L1192 445V459L754 438Z"/><path d="M754 455L1192 476V488L754 468Z"/>'+Array.from({length:8},(_,i)=>'<path d="M'+(754+i*62)+' '+(405+i*3)+'l13 0 0 91-13 0Z"/>').join('')+'</g>';
 }
 h+='<path d="M0 540Q240 479 442 523Q656 558 813 505Q1040 465 1280 518V720H0Z" fill="url(#path)"/>';
 h+='<path d="M0 541Q250 484 442 523Q656 558 813 505Q1030 465 1280 518" fill="none" stroke="#d9c99c" stroke-width="9" opacity=".72"/>';
 if(farm)h+='<path d="M744 543Q855 484 984 419L1022 422Q918 490 866 555Z" fill="#d6b88e"/>';
 h+='<g fill="#8d8064" opacity=".45">'+Array.from({length:32},(_,i)=>'<ellipse cx="'+((i*173+33)%1280)+'" cy="'+(565+(i*37)%137)+'" rx="'+(2+i%6)+'" ry="'+(1+i%2)+'"/>').join('')+'</g>';
 h+=use('shrub',130,501,.86)+use('shrub',1175,499,.78)+use('shrub',430,480,.51);
 h+=Array.from({length:18},(_,i)=>use('tuft',(i*79+25)%1280,500+(i%3)*8,.37+(i%4)*.09,.85)).join('');
 return h;
}
const rigs={
 wolf:{scale:0.98,head:[52,-137],rear:-67,front:67,hipY:-103,thick:15,far:11,step:105,lift:15},
 dog:{scale:0.94,head:[66,-144],rear:-73,front:67,hipY:-107,thick:19,far:13,step:100,lift:14}
};
function walk(x,dir,time,start,end,distance){const progress=between(time,start,end);return {x:x+dir*distance*progress,dir,travel:distance*progress,moving:progress>0&&progress<1};}
function foot(a,r,offset,phase,far){
 const local=a.travel/r.scale,cycle=local/r.step+phase,u=cycle-Math.floor(cycle),stance=.66;
 const swing=clamp((u-stance)/(1-stance));
 let dx=u<stance?r.step*(stance/2-u):mix(-r.step*stance/2,r.step*stance/2,smooth(swing));
 let dy=u<stance?0:-r.lift*Math.sin(Math.PI*swing);
 const gain=a.moving?1: a.travel>0?1-clamp(a.settle??1):0;
 return {x:offset+dx*gain,y:(far?-4:0)+dy*gain};
}
// Trace a leg from its outer shoulder to rounded paw and inner shoulder.
// This segment is part of the body perimeter, not a separate outlined piece.
function legContour(f,hx,hy,ex,ey,rear,wide){
 const x=f.x,y=f.y,k=mix(hx,x,.47)+(rear?-12:5),ky=mix(hy,y,.49),w=wide;
 return ' C'+p(hx-5,hy+18)+' '+p(k-w,ky-10)+' '+p(k-w*.62,ky)
 +' C'+p(k-w*.4,ky+15)+' '+p(x-w*.58,y-20)+' '+p(x-w*.56,y-8)
 +' Q'+p(x-w*.56,y)+' '+p(x+2,y)
 +' L'+p(x+15,y)+' Q'+p(x+23,y-2)+' '+p(x+18,y-7)
 +' Q'+p(x+13,y-12)+' '+p(x+7,y-12)
 +' C'+p(x+3,y-27)+' '+p(k+w*.6,ky+10)+' '+p(k+w*.68,ky)
 +' Q'+p(ex+7,ey+18)+' '+p(ex,ey);
}
function farLeg(a,r,offset,phase,rear){
 const f=foot(a,r,offset,phase,true),hy=-105,w=r.far;
 return 'M'+p(offset-w,hy)+legContour(f,offset-w,hy,offset+w,hy,rear,w)+'Z';
}
function silhouette(kind,a,r,tilt){
 const rear=foot(a,r,r.rear,0,false),front=foot(a,r,r.front,.5,false);
 // Clockwise from the back, along the rump, hind paw, belly, front paw,
 // chest and neck. No closed hip/shoulder seams can be produced.
 const dog=kind==='dog', belly=dog?-58:-83, chest=dog?-72:-78;
 const rearStart=dog?-101:-95, rearEnd=dog?-43:-45;
 const foreStart=dog?37:39,foreEnd=dog?91:88;
 return (dog?'M-109-91 C-120-125 -91-151 -49-151 C-7-151 10-142 41-151 C70-159 91-166 110-150 C124-139 124-110 111-91':
 'M-103-104 C-110-132 -86-151 -48-148 C-12-140 16-134 42-148 C70-161 94-158 109-138 C120-121 117-96 103-81')
 + ' Q'+p(106,chest-8)+' '+p(foreEnd,chest)
 // front leg traced in reverse by explicitly traversing outer front side
 +' C'+p(foreEnd+4,-46)+' '+p(front.x+10,-28)+' '+p(front.x+8,front.y-12)
 +' Q'+p(front.x+26,front.y-11)+' '+p(front.x+21,front.y-3)
 +' Q'+p(front.x+18,front.y)+' '+p(front.x+8,front.y)
 +' L'+p(front.x-5,front.y)+' Q'+p(front.x-13,front.y)+' '+p(front.x-13,front.y-8)
 +' C'+p(front.x-14,-25)+' '+p(foreStart+4,-40)+' '+p(foreStart,belly)
 +' C'+p(7,belly-5)+' '+p(-17,belly+3)+' '+p(rearEnd,belly)
 +' C'+p(rearEnd+4,-44)+' '+p(rear.x+6,-31)+' '+p(rear.x+6,rear.y-12)
 +' Q'+p(rear.x+24,rear.y-10)+' '+p(rear.x+20,rear.y-3)
 +' Q'+p(rear.x+17,rear.y)+' '+p(rear.x+5,rear.y)
 +' L'+p(rear.x-8,rear.y)+' Q'+p(rear.x-15,rear.y)+' '+p(rear.x-15,rear.y-9)
 +' C'+p(rear.x-19,-27)+' '+p(rearStart-9,-39)+' '+p(rearStart,-72)
 +' Q-111-83 '+(dog?'-109-91':'-103-104')+'Z';
}

// Sheru: the original Mission 017 vector character, not a new approximation.
// The original curved leg groups are retained. A shoulder-anchored affine
// deformation drives each paw to its own planted world-space contact.
const sheruScale=1.18;
const sheruStride=66, sheruSwing=25;
function sheruFoot(a,delay,far){
 const t=a.travel/sheruScale;
 let dx=-t,dy=0;
 if(t>=delay){
  const step=Math.floor((t-delay)/sheruStride);
  const local=t-delay-step*sheruStride;
  const previous=step===0?0:delay+sheruSwing+20+(step-1)*sheruStride;
  const next=delay+sheruSwing+20+step*sheruStride;
  const u=clamp(local/sheruSwing);
  dx=mix(previous,next,smooth(u))-t;
  dy=-12*Math.sin(Math.PI*u);
 }
 if(!a.moving){
  if(a.travel===0){dx=0;dy=0;}
  else {
   const settle=clamp(a.settle??1);
   dy=mix(dy,0,settle)-Math.min(8,Math.abs(dx)*.24)*Math.sin(Math.PI*settle);
   dx=mix(dx,0,settle);
  }
 }
 return {dx,dy:dy+(far?-3:0)};
}
function sheruLegTransform(foot,shoulderY){
 const sole=2,k=foot.dx/(sole-shoulderY),scale=(foot.dy-shoulderY)/(sole-shoulderY);
 return 'matrix(1 0 '+k.toFixed(5)+' '+scale.toFixed(5)+' '+(-k*shoulderY).toFixed(5)+' '+(shoulderY*(1-scale)).toFixed(5)+')';
}
function paintSheru(n,a,tilt,speech,word,ms,mood,mark,reduced,footY){
 const speaking=speech?.speaker==='dog'&&ms>=speech.start&&ms<speech.end;
 const timing=speech?.reading?.timings?.[word];
 const syllable=speaking&&timing?Math.max(0,Math.sin(Math.PI*between(ms-speech.start,timing[0],timing[1]))):0;
 const open=speaking?(reduced?.25:.14+.75*syllable):0;
 const set=(id,name,value)=>n[id].setAttribute(name,String(value));
 const tx=(id,value)=>set(id,'transform',value);
 const op=(id,value)=>set(id,'opacity',value);
 tx('dog','translate('+p(a.x,footY)+') scale('+(a.dir*sheruScale)+' '+sheruScale+')');
 tx('dog-shadow','translate('+p(a.x-14*a.dir,footY+4)+') scale('+sheruScale*.8+' 1)');
 // Original Mission 017 head, tail, eye and jaw pivots.
 tx('dog-head','translate(42 -108) rotate('+((reduced?0:tilt)+(reduced?0:syllable*1.6)).toFixed(2)+')');
 tx('dog-tail','rotate('+((reduced?0:Math.sin(ms/240)*(mood==='concern'||mood==='free'?2.2:5.5))).toFixed(2)+' -82 -80)');
 // A deliberate four-beat walk, with each original foot planted between swings.
 for(const [id,delay,far,shoulder] of [
   ['dog-rear-near',0,false,-78],['dog-front-far',16,true,-80],
   ['dog-rear-far',32,true,-72],['dog-front-near',48,false,-82]
 ]) tx(id,sheruLegTransform(sheruFoot(a,delay,far),shoulder));
 op('dog-sit',0);
 op('dog-neck-mark',mark?1:0);
 const blink=!reduced&&(ms+970)%4280>4140;
 op('dog-eye',blink?0:1);op('dog-eye-glint',blink?0:1);op('dog-lid',blink?1:0);
 op('dog-open-mouth',open);tx('dog-jaw','rotate('+(18*open).toFixed(2)+' 53 23)');
 n.dog.dataset.speaking=String(!!speaking);n.dog.dataset.moving=String(a.moving);
 n.dog.dataset.rig='sheru-017';
}

function wordTime(line,word,fallback){const idx=line.reading.words.findIndex(w=>w.replace(/\p{P}/gu,'')===word);return idx<0?line.start+line.duration*fallback:line.start+(line.reading.timings[idx]?.[0]??line.duration*fallback);}
class Stage{
 constructor(svg){this.svg=svg;this.n=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=window.matchMedia('(prefers-reduced-motion: reduce)');}
 select(scene){this.scene=scene;this.i=Number(scene.id.split('-')[1]);this.n.landscape.innerHTML=landscape(this.i<=2?'forest':this.i===6?'ending':'farm');this.n.foreground.innerHTML=use('tuft',42,717,1.5)+use('tuft',92,720,.8)+use('shrub',-33,723,1.1)+use('tuft',1193,716,1.35)+use('tuft',1256,706,1.1);this.n.props.innerHTML='';this.key='';}
 draw(ms,speech,word){
 const [a,b]=this.scene.lines,i=this.i,reduced=this.reduced.matches, at=ms, t=clamp(at/this.scene.duration);
 let w={x:420,dir:1,travel:0,moving:false},d={x:865,dir:-1,travel:0,moving:false},showDog=true,wh=-3,dh=0,mark=i>=3,shot=['two-shot',640,442,1000],mood='neutral';
 const travel=(x,dir,start,end,dist)=>{const s=walk(x,dir,at,start,end,dist);if(reduced){s.x=x+dir*dist*(at>=end?1:0);s.moving=false;s.travel=0;}else s.settle=ease(at,end,end+420);return s;};
 if(i===1){
   const entry=b.start+250;
   w=travel(220,1,a.start+400,a.end-600,190); wh=9-8*ease(at,b.start,b.start+900);
   d=travel(1080,-1,entry,b.end-1100,160);showDog=at>=entry;dh=-3;
   shot=at<b.start?['follow',mix(460,555,ease(at,a.start,a.end)),430,1080]:['wide',640,360,1280];mood='tired';
 }else if(i===2){
   w.x=410;d.x=920;wh=3-7*ease(at,b.start,b.start+800);dh=-3;shot=['two-shot',665,470,1180];mood='hope';
 }else if(i===3){
   const notice=wordTime(b,'ਧੌਣ',.44);
   w=travel(225,1,a.start+150,notice-600,230);d=travel(710,1,a.start+150,notice-600,230);
   wh=3-7*ease(at,notice-800,notice+200);dh=0;shot=at<notice?['follow',mix(640,720,ease(at,a.start,notice)),440,1280]:['medium-close',d.x+40,462,530];mood='curious';
 }else if(i===4){
   w.x=410;d.x=920;wh=-4;dh=5*ease(at,b.start,b.start+800);shot=at<b.start?['two-shot',665,470,1180]:['close-up',d.x-55,458,450];mood='concern';
 }else if(i===5){
   w.x=410;d.x=920;wh=4+5*Math.sin(Math.PI*ease(at,a.start,a.end))-9*ease(at,b.start,b.start+700);
   dh=2+6*ease(at,b.end-700,b.end+350);shot=at<b.start?['wide',640,360,1280]:['medium',410,480,670];mood='resolve';
 }else{
   w=travel(410,-1,a.start+150,a.end-250,200);d.x=920;dh=9;wh=-5;shot=['wide',640,360,1280];mood='free';
 }
 // Conservative separation for all frames, not only scene endpoints.
 if(showDog&&d.x-w.x<450)w.x=d.x-450;
 this.drawAnimal('wolf',w,wh,speech,word,at,mood,false);
 this.drawAnimal('dog',d,dh,speech,word,at,mood,mark);
 this.n.dog.setAttribute('visibility',showDog?'visible':'hidden');this.n['dog-shadow'].setAttribute('visibility',showDog?'visible':'hidden');
 if(reduced)shot=['wide',640,360,1280];
 const key=shot.join(':');if(key!==this.key){this.camera.cue({preset:shot[0],focus:{x:shot[1],y:shot[2]},width:shot[3],cut:true});this.key=key;}
 this.svg.dataset.scene=this.scene.id;this.svg.dataset.animation='mission-036-sheru-original-v4';
 }
 drawAnimal(kind,a,tilt,speech,word,ms,mood,mark){
 const n=this.n,r=rigs[kind],reduced=this.reduced.matches,footY=598;
 if(kind==='dog'){paintSheru(n,a,tilt,speech,word,ms,mood,mark,reduced,footY);return;}
 const speaking=speech?.speaker===kind&&ms>=speech.start&&ms<speech.end;
 const timing=speech?.reading?.timings?.[word],v=speaking&&timing?Math.sin(Math.PI*between(ms-speech.start,timing[0],timing[1])):0;
 const talk=reduced?0:Math.max(0,v);
 n[kind].setAttribute('transform','translate('+p(a.x,footY)+') scale('+(r.scale*a.dir)+' '+r.scale+')');
 n[kind+'-shadow'].setAttribute('transform','translate('+p(a.x,footY+4)+') scale('+r.scale+' 1)');
 n[kind+'-rf'].setAttribute('d',farLeg(a,r,r.rear+18,.5,true));
 n[kind+'-ff'].setAttribute('d',farLeg(a,r,r.front-20,0,false));
 n[kind+'-body'].setAttribute('d',silhouette(kind,a,r,tilt));
 if(kind==='wolf')n['wolf-throat'].setAttribute('d','M39-151 Q80-168 105-138 L111-104 Q91-75 61-83 L37-102Z');
 const headX=r.head[0],headY=r.head[1];const nod=reduced?0:talk*2.5;
 n[kind+'-head'].setAttribute('transform','translate('+p(headX,headY)+') rotate('+(tilt+nod).toFixed(2)+')');
 const tail=reduced?0:kind==='dog'?Math.sin(ms/290)*(mood==='concern'||mood==='free'?2:7):Math.sin(ms/580)*2;
 n[kind+'-tail'].setAttribute('transform','rotate('+tail.toFixed(2)+' -90 -96)');
 const blink=!reduced&&(ms+(kind==='dog'?750:120))%4300>4140;
 n[kind+'-eye'].setAttribute('opacity',blink?'0':'1');n[kind+'-lid'].setAttribute('opacity',blink?'1':'0');
 n[kind+'-open'].setAttribute('opacity',speaking?String(.25+.75*talk):'0');
 n[kind+'-mouth'].setAttribute('opacity',speaking?'.35':'1');
 if(kind==='wolf'){n['wolf-brow'].setAttribute('d',mood==='tired'?'M22-11Q36-24 52-19':mood==='concern'?'M22-10Q36-29 52-18':'M22-13Q36-24 52-16');}
 n[kind].dataset.speaking=String(!!speaking);n[kind].dataset.moving=String(a.moving);
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[]};
})();
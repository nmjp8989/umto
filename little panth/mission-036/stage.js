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
 wolf:{scale:1.28,head:[57,-133],rear:-66,front:64,hipY:-103,thick:15,far:11,step:108,lift:19},
 dog:{scale:1.17,head:[76,-150],rear:-72,front:72,hipY:-107,thick:19,far:13,step:104,lift:17}
};
function walk(x,dir,time,start,end,distance){const progress=between(time,start,end);return {x:x+dir*distance*progress,dir,travel:distance*progress,moving:progress>0&&progress<1};}
function stance(a,rig,offset,phase,rear,far){
 // World-space planted contact: during stance the local foot moves backward exactly
 // as the body advances; swing alone lifts and returns the paw.
 const stride=rig.step, local=a.travel/rig.scale, cycle=local/stride+phase;
 const u=cycle-Math.floor(cycle),stancePart=.64;
 let dx=0,dy=0;
 if(a.moving){if(u<stancePart)dx=stride*(stancePart/2-u);else{const s=(u-stancePart)/(1-stancePart);dx=mix(-stride*stancePart/2,stride*stancePart/2,smooth(s));dy=-rig.lift*Math.sin(Math.PI*s);}}
 else if(a.travel>0){const q=clamp(a.settle??1);const endDx=u<stancePart?stride*(stancePart/2-u):mix(-stride*stancePart/2,stride*stancePart/2,smooth((u-stancePart)/(1-stancePart)));const endDy=u<stancePart?0:-rig.lift*Math.sin(Math.PI*(u-stancePart)/(1-stancePart));dx=endDx*(1-q);dy=endDy*(1-q);}
 const hx=offset,hy=rig.hipY+(far?6:0),fx=offset+dx,fy=(far?-4:0)+dy;
 const kneeX=mix(hx,fx,.49)+(rear?-14:8),kneeY=mix(hy,fy,.52),w=far?rig.far:rig.thick,ankle=fx-4;
 return 'M'+p(hx-w,hy)+' Q'+p(hx-w*1.4,kneeY-17)+' '+p(kneeX-w*.6,kneeY)+' Q'+p(ankle-w*.42,fy-18)+' '+p(fx-w*.62,fy-6)+' Q'+p(fx-w*.5,fy+1)+' '+p(fx+8,fy)+' L'+p(fx+18,fy)+' Q'+p(fx+22,fy-5)+' '+p(fx+10,fy-10)+' Q'+p(ankle+7,fy-23)+' '+p(kneeX+w*.58,kneeY)+' Q'+p(hx+w*1.2,kneeY-18)+' '+p(hx+w,hy)+' Q'+p(hx,hy-15)+' '+p(hx-w,hy)+'Z';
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
   w=travel(135,1,a.start+400,a.end-600,340); wh=9-8*ease(at,b.start,b.start+900);
   d=travel(1180,-1,entry,b.end-1100,300);showDog=at>=entry;dh=-3;
   shot=at<b.start?['follow',mix(460,555,ease(at,a.start,a.end)),430,1080]:['wide',640,360,1280];mood='tired';
 }else if(i===2){
   w.x=475;d.x=880;wh=3-7*ease(at,b.start,b.start+800);dh=-3;shot=['two-shot',680,460,1000];mood='hope';
 }else if(i===3){
   const notice=wordTime(b,'ਧੌਣ',.44);
   w=travel(225,1,a.start+150,notice-600,325);d=travel(620,1,a.start+150,notice-600,325);
   wh=3-7*ease(at,notice-800,notice+200);dh=0;shot=at<notice?['follow',mix(615,780,ease(at,a.start,notice)),435,1160]:['medium-close',d.x+52,440,625];mood='curious';
 }else if(i===4){
   w.x=460;d.x=870;wh=-4;dh=5*ease(at,b.start,b.start+800);shot=at<b.start?['two-shot',665,452,1000]:['close-up',d.x-58,435,490];mood='concern';
 }else if(i===5){
   w.x=455;d.x=870;wh=4+5*Math.sin(Math.PI*ease(at,a.start,a.end))-9*ease(at,b.start,b.start+700);
   dh=2+6*ease(at,b.end-700,b.end+350);shot=at<b.start?['wide',640,360,1280]:['medium',455,458,800];mood='resolve';
 }else{
   w=travel(455,-1,a.start+150,a.end-250,325);d.x=870;dh=9;wh=-5;shot=['wide',640,360,1280];mood='free';
 }
 this.drawAnimal('wolf',w,wh,speech,word,at,mood,false);
 this.drawAnimal('dog',d,dh,speech,word,at,mood,mark);
 this.n.dog.setAttribute('visibility',showDog?'visible':'hidden');this.n['dog-shadow'].setAttribute('visibility',showDog?'visible':'hidden');
 if(reduced)shot=['wide',640,360,1280];
 const key=shot.join(':');if(key!==this.key){this.camera.cue({preset:shot[0],focus:{x:shot[1],y:shot[2]},width:shot[3],cut:true});this.key=key;}
 this.svg.dataset.scene=this.scene.id;this.svg.dataset.animation='mission-036-grounded-quadrupeds';
 }
 drawAnimal(kind,a,tilt,speech,word,ms,mood,mark){
 const n=this.n,r=rigs[kind],reduced=this.reduced.matches,footY=598;
 const speaking=speech?.speaker===kind&&ms>=speech.start&&ms<speech.end;
 const timing=speech?.reading?.timings?.[word],v=speaking&&timing?Math.sin(Math.PI*between(ms-speech.start,timing[0],timing[1])):0;
 const talk=reduced?0:Math.max(0,v);
 n[kind].setAttribute('transform','translate('+p(a.x,footY)+') scale('+(r.scale*a.dir)+' '+r.scale+')');
 n[kind+'-shadow'].setAttribute('transform','translate('+p(a.x,footY+4)+') scale('+r.scale+' 1)');
 const legs=[['rf',r.rear+18,.5,true,true],['ff',r.front-20,.0,false,true],['rn',r.rear,.0,true,false],['fn',r.front,.5,false,false]];
 for(const [id,x,phase,rear,far] of legs)n[kind+'-'+id].setAttribute('d',stance(a,r,x,phase,rear,far));
 const headX=r.head[0],headY=r.head[1];const nod=reduced?0:talk*2.5;
 n[kind+'-head'].setAttribute('transform','translate('+p(headX,headY)+') rotate('+(tilt+nod).toFixed(2)+')');
 const tail=reduced?0:kind==='dog'?Math.sin(ms/290)*(mood==='concern'||mood==='free'?2:7):Math.sin(ms/580)*2;
 n[kind+'-tail'].setAttribute('transform','rotate('+tail.toFixed(2)+' -90 -96)');
 const blink=!reduced&&(ms+(kind==='dog'?750:120))%4300>4140;
 n[kind+'-eye'].setAttribute('opacity',blink?'0':'1');n[kind+'-lid'].setAttribute('opacity',blink?'1':'0');
 n[kind+'-open'].setAttribute('opacity',speaking?String(.25+.75*talk):'0');
 n[kind+'-mouth'].setAttribute('opacity',speaking?'.35':'1');
 if(kind==='dog'){n['dog-neck-mark'].setAttribute('opacity',mark?'1':'0');n['dog-neck-highlight'].setAttribute('opacity',mark?'.75':'0');}
 if(kind==='wolf'){n['wolf-brow'].setAttribute('d',mood==='tired'?'M22-11Q36-24 52-19':mood==='concern'?'M22-10Q36-29 52-18':'M22-13Q36-24 52-16');}
 n[kind].dataset.speaking=String(!!speaking);n[kind].dataset.moving=String(a.moving);
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[]};
})();
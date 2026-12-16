// 069: distinguish the short train, the full fan and the dragging train.
// The parrot speaks; the jay watches. Both are separate library species.
(() => {
'use strict';
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const mix=(a,b,q)=>a+(b-a)*q, arc=q=>Math.sin(Math.PI*q);
const tx=(el,value)=>el.setAttribute('transform',value);
const at=(x,y,k=1,f=1)=>'translate('+x+' '+y+') scale('+k*f+' '+k+')';
const show=(el,yes)=>el.style.display=yes?'':'none';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function grove(n){
 const dusk=n===6;
 return `<defs><linearGradient id="groveSky" x2="0%" y2="100%"><stop stop-color="${dusk?'#9c86ae':'#78bdda'}"/><stop offset=".72" stop-color="${dusk?'#ffc080':'#ffe5ae'}"/></linearGradient></defs>
 <rect width="1280" height="720" fill="url(#groveSky)"/>
 <circle cx="${dusk?774:922}" cy="${dusk?335:164}" r="83" fill="#fff2b3"/>
 <path d="M0 299Q154 156 331 259Q480 339 656 273T1280 231V496H0Z" fill="${dusk?'#9c8787':'#9fbba2'}"/>
 <path d="M0 316Q192 212 361 330T802 336Q1020 226 1280 318V530H0Z" fill="${dusk?'#696e74':'#678f7c'}"/>
 <path d="M0 416Q240 354 554 424T1280 378V720H0Z" fill="url(#lpGrass)"/>
 <path d="M0 553Q200 504 505 534T1280 516V659Q952 626 575 663T0 624Z" fill="#e1c486"/>
 <path d="M0 590Q222 533 556 565T1280 544" stroke="#ebd09a" fill="none" stroke-width="12"/>
 ${[0,1].map(j=>`<g transform="${at(j?1280:0,0,1,j?-1:1)}">
  <path d="M-20 581Q134 440 34 65L142 0Q86 235 158 369L326 319Q302 343 159 394L155 495L210 563Z" fill="#775440"/>
  <path d="M66 524Q137 427 79 215" stroke="#93694c" stroke-width="19" fill="none"/>
  ${repeat(15,i=>'<circle cx="'+(i*97%265)+'" cy="'+(i*71%207)+'" r="'+(58+i%4*12)+'" fill="'+['#345f51','#47765a','#629451'][i%3]+'"/>')}
 </g>`).join('')}
 ${n===1?'<path d="M113 390Q235 377 397 394L387 410Q228 398 100 421" fill="#744d33"/>':''}
 ${[2,3,6].includes(n)?'<ellipse cx="866" cy="630" rx="264" ry="54" fill="#ddae6f"/><ellipse cx="866" cy="631" rx="251" ry="47" fill="url(#lpWater)"/><path d="M678 628h123m18 20h139m-35-29h82" stroke="#d7edcf" stroke-width="4"/>':''}
 ${repeat(47,i=>'<path transform="'+at(i*91%1280,i%2?494+i%29:680+i%39,.35+i%7*.09)+'" fill="'+(i%3?'#65864a':'#749f4e')+'" d="M-4 0Q-8-26-29-31Q-9-31 0-13Q0-36 9-50L9-13Q19-28 33-29L12 0Z"/>')}
 ${dusk?'<rect width="1280" height="720" fill="#e68a56" opacity=".15"/>':''}`;
}
const species=['peacock','parrot','jay','eagle'];
class Stage{
 constructor(svg){
   this.svg=svg;this.rm=matchMedia('(prefers-reduced-motion: reduce)');
   const layer=svg.querySelector('#new-actor');
   layer.innerHTML=species.map((k,i)=>'<ellipse id="foot'+i+'" cy="0" rx="69" ry="9" fill="#564723" opacity=".21"/><g data-actor="'+['peacock','bird-one','bird-two','eagle'][i]+'"></g>').join('')+
     '<g id="glints">'+repeat(9,i=>'<path d="M0-13L3-3L11 0L3 3L0 13L-3 3L-11 0L-3-3Z" fill="#fff6ba"/>')+'</g>';
   this.cast=species.map((name,i)=>{
     const g=layer.querySelectorAll('[data-actor]')[i];
     return {g,shadow:layer.querySelector('#foot'+i),...LPCast.mount(g,name,name)};
   });
   this.glints=layer.querySelector('#glints');
 }
 select(scene){
   this.scene=scene;this.n=+scene.id.slice(1);
   this.svg.querySelector('#new-bg').innerHTML=grove(this.n);
 }
 draw(t,line,wi){
   const n=this.n,still=this.rm.matches,clock=still?0:t;
   const l=this.scene.lines[0],word=i=>l.start+(l.reading.timings[i]?.[0]??l.duration);
   const beat=(a,b)=>smooth((t-word(a))/Math.max(1,word(b)-word(a)));
   const timer=line?.reading.timings[wi],f=timer?(t-line.start-timer[0])/Math.max(1,timer[1]-timer[0]):0;
   const mouth=f>0&&f<1?arc(f)*(.68+.32*Math.cos(f*10)):0;
   const [bird,parrot,jay,eagle]=this.cast;
   const place=(a,x,y,k,face=1,ground=true)=>{
     show(a.g,true);tx(a.g,at(x,y,k,face));show(a.shadow,ground);tx(a.shadow,at(x,y+1,k));
   };
   this.cast.forEach(a=>{show(a.g,false);show(a.shadow,false);});
   let x=629,y=594,k=1.25,walk=0,flight=0,fan=0,growth=n<3?0:1;
   let cx=640,cy=360,width=1280;
   function frame(X,Y,W,q=1){cx=mix(cx,X,q);cy=mix(cy,Y,q);width=mix(width,W,q);}
   if(n===1){
     const launch=beat(10,20);
     x=mix(338,830,launch);y=392-85*launch-49*arc(launch);
     flight=beat(10,14);
     frame(471,305,899);frame(743,276,825,launch);
   }else if(n===2){
     walk=beat(0,6);x=mix(337,561,walk);
     frame(615,440,1080);frame(609,487,664,beat(5,18));
   }else if(n===3){
     growth=beat(0,10);fan=beat(10,15);k=1.44;
     frame(566,449,928);frame(603,459,752,beat(10,19));
   }else if(n===4){
     walk=beat(0,6);x=mix(565,682,walk);fan=beat(6,11);
     const stop=beat(2,8);
     place(jay,1003-70*stop,595,.77,-1);jay.paint(stop>0&&stop<1?'walk':'idle',clock);
     frame(625,435,1090);frame(584,464,926,beat(10,18));
   }else if(n===5){
     walk=beat(6,16);x=mix(417,754,walk);fan=1-beat(5,9);
     flight=beat(7,11)*(1-beat(14,20));
     y-=still?0:18*arc(beat(8,14));
     const soar=beat(0,11);
     place(eagle,1210-1450*soar,208-36*arc(soar),.68,-1,false);eagle.paint('glide',clock);
     frame(677,371,1190);frame(737,414,972,beat(9,19));
   }else{
     fan=1-beat(0,5);walk=beat(5,10);x=mix(483,613,walk);
     frame(639,399,1130);frame(643,456,788,beat(8,20));
   }
   if([4,5,6].includes(n)){
     const move=n===4?beat(2,8):n===5?beat(6,16):0;
     const px=n===4?232+96*move:n===5?920+110*move:856;
     place(parrot,px,n===5?594-168*move:n===6?553:594,.76,n===4||n===5?1:-1,n!==5||move===0);
     parrot.paint(n===5&&move>0?'fly':move>0&&move<1?'walk':'idle',clock);
     UmtoParrot.mouth(parrot.parts,line?.actor==='bird-one'?mouth:0);
   }
   place(bird,x,y,k,1,n!==1);
   const moving=walk>0&&walk<1&&!still;
   bird.paint(moving?'walk':'idle',clock);
   const parts=bird.parts;
   // Apply the display only to the feather joints so the feet keep their stride.
   const feathers=UmtoPeacockRig.pose('display',1300*fan).feathers;
   for(const feather of feathers)tx(parts[feather.id],feather.transform);
   const length=.38+.62*growth;
   tx(parts['peacock-train'],'translate(-25 -45) scale('+length+') translate(25 45)');
   const sweep=still?0:flight*(30+50*Math.sin(clock/122));
   tx(parts['peacock-wing'],'rotate('+sweep+' -3 -48)');
   for(const side of ['near','far'])tx(parts['peacock-leg-'+side],'rotate('+(n===1?flight*63:0)+' 0 -32)');
   tx(parts['peacock-lower-beak'],'rotate('+(line?.actor==='peacock'?mouth*14:0)+' 43 -107)');
   if(n===6)tx(parts['peacock-head'],'rotate('+(beat(9,16)*15)+' 18 -95)');
   show(this.glints,n===3&&fan>.4&&!still);
   if(n===3)[...this.glints.children].forEach((star,i)=>{
     const a=(i-4)*.30;
     tx(star,at(x-37+Math.sin(a)*191,y-66-Math.cos(a)*190,.18+.74*Math.sin(t/337+i)**4));
   });
   if(still){cx=640;cy=360;width=1280;}
   const h=width*9/16;
   this.svg.setAttribute('viewBox',[Math.max(0,Math.min(cx-width/2,1280-width)),Math.max(0,Math.min(cy-h/2,720-h)),width,h].join(' '));
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[],prepare:()=>LPCast.prepare(species)};
})();

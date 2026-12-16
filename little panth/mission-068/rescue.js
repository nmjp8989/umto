// Mission 068 — one continuous rescue, a warning, and a returned kindness.
(() => {
'use strict';
const mix=(a,b,q)=>a+(b-a)*q, clamp=x=>Math.min(1,Math.max(0,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x);}
const tx=(el,str)=>el.setAttribute('transform',str);
const at=(x,y,s=1)=>'translate('+x+' '+y+') scale('+s+')';
const show=(el,b)=>el.style.display=b?'':'none';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rock=(x,y,w)=>`<g transform="${at(x,y,w)}">
 <path d="M-111 0L-97-42 -62-84 47-85 96-51 111 0Z" fill="#77675a"/>
 <path d="M-109-4L-92-46 -62-84 48-85 92-54 41-49 8-12Z" fill="#ac9780"/>
 <path d="M-64-85L48-85 75-68 -23-64 -90-51Z" fill="#e5c496"/>
 <path d="M-33-47L-10-35 -35-11M35-41L54-35" stroke="#8d7660" stroke-width="4" fill="none"/></g>`;
function landscape(n){
 const spring=n>=4;
 return `<defs>
 <linearGradient id="morning" x2="0%" y2="100%"><stop stop-color="#77b6cd"/><stop offset=".62" stop-color="#ffeab8"/></linearGradient>
 <linearGradient id="bank" x2="0%" y2="100%"><stop stop-color="#bdd183"/><stop offset="1" stop-color="#668e52"/></linearGradient>
 <linearGradient id="bronze"><stop stop-color="#82442a"/><stop offset=".4" stop-color="#efa662"/><stop offset="1" stop-color="#a25132"/></linearGradient>
 </defs>
 <rect width="1280" height="720" fill="url(#morning)"/>
 <circle cx="1000" cy="153" r="77" fill="#ffedb3"/>
 <path d="M0 322L175 133 305 239 478 80 689 263 802 176 1053 324 1280 109V500H0Z" fill="#91afb1"/>
 <path d="M369 181L478 80 571 161 487 128 474 160 453 135Z M124 192L175 133 245 190 181 165Z" fill="#e5e9d7"/>
 <path d="M0 231Q254 288 505 377Q731 191 936 269T1280 193V510H0Z" fill="#66988a"/>
 <path d="M0 292Q415 469 710 353T1280 325V547H0Z" fill="#4c796b"/>
 ${repeat(39,i=>{const x=i*34,y=402+Math.sin(i*.3)*30;return '<path transform="'+at(x,y,.54+i%4*.12)+'" d="M0-130L-33-58H-19L-48-12H-24L-57 33H57L24-12H48L19-58H33Z" fill="'+(i%2?'#396a59':'#427963')+'"/>'})}
 <path d="M0 447Q237 389 608 453T1280 392V720H0Z" fill="url(#bank)"/>
 <path d="M0 562Q311 506 742 559T1280 485L1280 627Q916 674 574 639T0 702Z" fill="#e3bf86"/>
 <path d="M0 618Q300 537 677 592T1280 553" fill="none" stroke="#efcf9b" stroke-width="16"/>
 ${repeat(90,i=>'<ellipse cx="'+i*101%1280+'" cy="'+(577+i*37%61)+'" rx="'+(i%6+1)+'" ry="1.6" fill="#c6a373"/>')}
 ${repeat(45,i=>'<path transform="'+at(i*91%1280,i%2?490+i%47:681+i%39,.4+i%7*.11)+'" fill="'+(i%3?'#4b824a':'#81a947')+'" d="M-4 0Q-8-26-29-31Q-9-31 0-13Q0-36 9-50L9-13Q19-28 33-29L12 0Z"/>')}
 ${spring?rock(984,596,1.18)+rock(1090,610,.68)+`
 <path d="M930 431Q989 433 1031 453L1003 479H901Q915 516 884 547L856 524Q872 474 848 459Q880 439 930 431" fill="#648246"/>
 <path d="M851 467Q922 441 948 473L927 535L875 547Z" fill="#51493c"/>
 <ellipse cx="849" cy="573" rx="176" ry="39" fill="#71baba" stroke="#ede0af" stroke-width="8"/>
 <path d="M900 486Q867 486 862 561" fill="none" stroke="#95d6d6" stroke-width="26"/>
 <path id="stream" d="M900 484Q867 484 862 561" fill="none" stroke="#e5fbdf" stroke-width="6" stroke-dasharray="13 9"/>
 <ellipse cx="862" cy="560" rx="38" ry="7" fill="none" stroke="#d1f6e3" stroke-width="4"/>
 <path d="M806 595Q838 589 895 595M948 571h32" stroke="#beeadb" stroke-width="4"/>
 `:''}
 ${n===1?rock(654,606,1.35):n===3||n===4?rock(995,618,1.15):''}
 ${n===4?`<path d="M626 614V422Q626 412 636 412H726" fill="none" stroke="#6d4228" stroke-width="19" stroke-linecap="round"/>
 <path d="M622 592V426Q622 409 633 409H724" fill="none" stroke="#b77f47" stroke-width="6"/>
 <path d="M705 412V471" fill="none" stroke="#533c26" stroke-width="4"/>`:''}
 ${n===6?rock(221,631,1.64)+rock(450,628,.92):''}`;
}
let bridge;
// Sample a spine by distance, so the tail follows the head without a spinning
// or collapsing silhouette. Depth selects the far side of the eagle's neck.
function route(knots){
 const table=[];
 let length=0;
 for(let i=0;i<knots.length-1;i++){
   const a=knots[Math.max(i-1,0)],b=knots[i],c=knots[i+1],d=knots[Math.min(i+2,knots.length-1)];
   for(let j=i?1:0;j<=20;j++){
     const q=j/20;
     const v=b.map((z,k)=>z+.5*q*(c[k]-a[k]+q*(2*a[k]-5*z+4*c[k]-d[k]+q*(3*(z-c[k])+d[k]-a[k]))));
     const last=table.at(-1);
     if(last)length+=Math.hypot(...v.map((val,k)=>val-last.v[k]));
     table.push({length,v});
   }
 }
 return {length,sample(distance){
   let lo=0,hi=table.length-1;
   while(hi-lo>1){const mid=(lo+hi)>>1;if(table[mid].length<distance)lo=mid;else hi=mid;}
   const a=table[lo],b=table[hi],q=clamp((distance-a.length)/(b.length-a.length));
   return a.v.map((v,i)=>mix(v,b.v[i],q));
 }};
}
const wrap=[[-74,-29,12],[-40,-43,17],[-4,-48,21],[30,-45,25],[55,-52,16],
 [61,-63,0],[49,-74,-17],[26,-79,-24],[6,-80,-14],[1,-77,0],[8,-70,17],[30,-65,24],[54,-67,17]];
const collar=route(wrap);
const approachPath=route([[-660,99,12],[-510,100,12],[-440,88,12],[-364,100,12],
 [-292,93,12],[-228,96,12],[-181,74,12],[-147,21,12],[-112,-7,12],...wrap]);
const escapePath=route([...wrap,[76,-58,13],[87,-30,12],[113,-6,12],[171,-3,12],
 [227,-9,12],[279,-3,12],[359,-7,12],[425,-5,12],[531,-7,12],[608,-6,12]]);
const segments=64;
class Stage{
 constructor(svg){
  this.svg=svg;this.reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const layer=svg.querySelector('#new-actor');
  layer.innerHTML=`<g fill="#59491f" opacity=".24"><ellipse id="humanShadow" rx="60" ry="10"/><ellipse id="birdShadow" rx="67" ry="9"/></g>
   <g id="orient"><g id="farmer" data-actor="farmer"></g></g><g id="held"/>
   <defs><clipPath id="retreat"><path d="M0 0H1280V520H924L883 570L867 618V720H0Z"/></clipPath></defs><g id="rearCoil"/><g id="eagleArt" data-actor="eagle"></g>
   <g id="snakeArt" data-actor="snake"><g id="skin"></g></g>
   <g id="cup" data-prop="cup">
    <path d="M-21-23Q-51-27-41-10Q-36-1-20-6" fill="none" stroke="#733b26" stroke-width="7"/>
    <path d="M-26-34H26L20 0Q0 6-20 0Z" fill="url(#bronze)" stroke="#743e2d" stroke-width="3"/>
    <path d="M-22-12H22" stroke="#f5cd7b" stroke-width="5"/>
    <ellipse cx="0" cy="-34" rx="26" ry="6" fill="#583627" stroke="#ffcf8b" stroke-width="3"/>
    <ellipse id="water" cy="-34" rx="22" ry="4" fill="#6dc0ca"/>
   </g>
   <path id="drop" d="M0-13Q-13 5 0 7Q13 5 0-13" stroke="#466330" fill="#aaca36" stroke-width="2"/>
   <g id="splash" fill="#bee6db">${repeat(6,i=>'<ellipse cx="'+(i*11-27)+'" cy="'+(-15-19*Math.sin(i*.67))+'" rx="3" ry="7"/>')}</g>
   <g id="cleft">${rock(142,648,.85)+rock(297,642,.66)}</g>`;
  const p=this.p=Object.fromEntries([...layer.querySelectorAll('[id]')].map(el=>[el.id,el]));
  this.e=LPCast.mount(p.eagleArt,'eagle','rescue');
  this.s=LPCast.mount(p.skin,'snake','valley');
  this.f=new UmtoNativeCharacterPlayer.Character(bridge,svg,p.farmer,p.held,{preset:'elder-baldev',serial:6801,view:'right',height:319});
  // Use the library head and skin colours on a continuous articulated spine.
  const head=this.s.parts['snake-head'];
  p.skin.append(head);this.s.root.style.display='none';
  this.paths=[];
  for(let j=0;j<segments;j++){
    const seg=document.createElementNS(svg.namespaceURI,'path');
    seg.setAttribute('fill','none');seg.setAttribute('stroke-linecap','round');
    seg.setAttribute('stroke',j%6===0?'#4d814c':'#578b50');
    seg.setAttribute('stroke-width',2+12*Math.min(1,j/24));
    p.skin.insertBefore(seg,head);this.paths.push(seg);
  }
 }
 select(scene){
   this.scene=scene;this.n=Number(scene.id.slice(1));
   this.svg.querySelector('#new-bg').innerHTML=landscape(this.n);
   this.stream=this.svg.querySelector('#stream');
 }
 draw(t,line,wi){
  const n=this.n,p=this.p,still=this.reduce.matches,ms=still?0:t;
  const first=this.scene.lines[0];
  const word=i=>first.start+(first.reading.timings[i]?.[0]??first.duration);
  const beat=(a,b)=>smooth((t-word(a))/Math.max(1,word(b)-word(a)));
  
  const active=line&&t>=line.start&&t<line.end?line.actor:'';
  const voice=active&&Number.isInteger(wi)?UmtoNativeCharacterPlayer.voiceFrame(line,wi,t):null;
  const arc=q=>Math.sin(Math.PI*q);
  let x=654,y=493,face=1,air=false,fx=265,fy=611,walk=null,reach=0,hx=0,hy=0;
  let cupX=705,cupY=506,angle=0,fill=0,sx=285,sy=597;
  let cx=640,cy=360,width=1280;
  function frame(X,Y,W,q=1){cx=mix(cx,X,q);cy=mix(cy,Y,q);width=mix(width,W,q);}
  if(n===1){
    
    frame(501,421,979);frame(641,424,508,beat(9,17));
  }else if(n===2){
    const up=beat(0,5),down=beat(11,20);
    x=654+245*up-283*down;y=493-217*up+321*down;air=up>.01&&down<.995;
    fx=267+98*down;walk=down>0&&down<1?down*.93:null;
    frame(653,355,1079);frame(604,347,1170,beat(4,12));frame(495,429,803,down);
  }else if(n===3){
    const closer=beat(0,5),away=beat(12,19);
    fx=365+126*closer;walk=closer>0&&closer<1?closer*1.15:null;
    x=616+379*away;y=597-75*away-161*arc(away);air=away>.008&&away<.99;
    reach=beat(2,6)*(1-beat(9,12));hx=591;hy=528;
    
    frame(518,450,762);frame(562,438,683,closer);frame(736,392,985,beat(9,15));
  }else if(n===4){
    const passing=beat(0,8),creep=beat(7,14),retreat=beat(18,20);
    x=995;y=522;face=-1;fx=491+899*passing;walk=passing>0&&passing<1?passing*6.7:null;
    sx=415+176*creep-220*retreat;sy=607;
    frame(763,407,1080);frame(680,458,392,beat(5,13));frame(868,440,595,beat(18,20));
  }else if(n===5){
    const approach=beat(0,7),dip=beat(5,9),lift=beat(10,15),grab=beat(15,18),leave=beat(18,22);
    fx=356+300*approach;walk=approach>0&&approach<1?approach*2.46:null;
    reach=1;hx=fx+61+37*dip-38*lift;hy=494+75*dip-186*lift;
    x=1116-279*grab-468*leave;y=315+144*grab-142*leave;face=-1;air=true;
    cupX=hx+33;cupY=hy+17;fill=beat(8,10);
    frame(731,389,1098);frame(731,415,769,beat(4,9));frame(828,360,1070,beat(10,15));frame(529,339,1194,leave);
  }else{
    const pass=beat(0,5),fall=beat(5,9),land=beat(10,19);
    fx=656;x=369-85*pass+166*land;y=317+19*pass+214*land-63*arc(land);
    face=land>.4?1:-1;air=land<.999;
    cupX=209;cupY=mix(250,592,fall*fall);angle=-107*fall;fill=1-fall;
    frame(477,353,1015);frame(407,343,1040,pass);frame(533,399,891,beat(9,17));
  }
  // Body and prop anchors are world coordinates. Camera movement never changes a grip.
  if(still){cx=640;cy=360;width=1280;}
  const h=width*9/16;
  this.svg.setAttribute('viewBox',[Math.max(0,Math.min(1280-width,cx-width/2)),Math.max(0,Math.min(720-h,cy-h/2)),width,h].join(' '));
  if(this.stream)this.stream.setAttribute('stroke-dashoffset',-ms/36);
  show(p.farmer,n>1);show(p.humanShadow,n>1);show(p.cleft,n===6);
  if(n>1){
   const hand=n===6?-1:1;
   tx(p.orient,'');
   this.f.paint({x:fx,y:fy,walk,lean:reach*(n===3?11:3),expression:n===6?'relieved':n===3?'concerned':n===5?'astonished':'calm',
    quietHands:reach>0,grips:[null,{weight:reach,target:{x:hx,y:hy},hand:'fist'}]},t,active==='farmer'?voice:null,still);
   if(hand<0)tx(p.orient,'translate('+(2*fx)+' 0) scale(-1 1)');
   tx(p.humanShadow,at(fx,fy));
   if(n===5){
    const palm=this.f.arms[1].querySelector('[data-action-hand]');
    const pos=new DOMPoint(0,56).matrixTransform(palm.getScreenCTM()).matrixTransform(this.svg.getScreenCTM().inverse());
    cupX=pos.x+33;cupY=pos.y+17;
   }
  }
  const clock=ms*(n===2?1.07:1.22);
  this.e.paint(air?'fly':'idle',clock);
  const bob=air?-15+Math.cos(clock/820*Math.PI*2)*3.2:Math.sin(clock/650)*.48;
  const beak=active==='eagle'&&voice?.text?arc(voice.phase):0;
  this.e.parts['eagle-lower-beak'].setAttribute('transform','rotate('+(beak*15)+' 51 -82)');
  const size=1.04;
  if(n===5){
    const snatch=beat(13,18),escape=beat(18,22);
    x=mix(1450,cupX+74,snatch)-escape*(cupX+74-369);
    y=mix(315,cupY+61-bob,snatch)*(1-escape)+317*escape;
  }
  tx(p.eagleArt,'translate('+x+' '+y+') scale('+face*size+' '+size+')');
  tx(p.birdShadow,at(x,y+2));show(p.birdShadow,!air);
  if((n===5&&t>=word(18))||(n===6&&t<word(5))){
    cupX=x+face*74;cupY=y-61+bob;
  }
  if(n===6&&t>=word(5)){
    const fall=beat(5,9);
    cupY=mix(275+UmtoEagleRig.pose('fly',still?0:word(5)*1.22).bob,592,fall*fall);
  }
  show(p.cup,n>=4);tx(p.cup,at(cupX,cupY)+' rotate('+angle+')');p.water.style.opacity=fill;
  show(p.splash,(n===6||n===5)&&t>word(8)&&t<word(11));
  tx(p.splash,at(n===5?cupX:213,577-25*arc(beat(8,11))));
  show(p.snakeArt,n<5);show(p.rearCoil,n<5);show(p.drop,n===4&&t>=word(16)&&t<word(19));
  if(n===4)tx(p.drop,at(705,mix(442,471,beat(16,19)**2)));
  if(n<5){
    // Slip behind the landing rock once the eagle has been released.
    if(n===3)p.skin.setAttribute('clip-path','url(#retreat)');
    else p.skin.removeAttribute('clip-path');
    this.s.paint(n===2?'idle':'slither',ms);
    const path=n===1?approachPath:n===3?escapePath:collar;
    const advance=n===1?mix(approachPath.length-collar.length-267,approachPath.length,beat(7,18)):
      n===3?collar.length+321*beat(6,12)+238*beat(12,20):collar.length;
    // Once the farmer releases the last bend, the ground route stays in
    // place while the eagle rises. Only the wrapped portion inherits wing bob.
    const points=[];
    const rise=n===4?beat(9,15)*(1-beat(18,20)):0;
    const ground=n===4?route([[sx-300,sy-13,12],[sx-184,sy-7,12],[sx-100,sy-15,12],
      [sx-47,sy-8,12],[sx+2,sy-18,12],[sx+43,sy-16-82*rise,12],
      [sx+65,sy-23-128*rise,12],[sx+91,sy-42-131*rise,12]]):null;
    for(let j=0;j<=segments;j++){
      const f=j/segments,d=advance-collar.length*(1-f);
      const [px,py,z]=ground?ground.sample(ground.length-collar.length*(1-f)):path.sample(d);
      const free=n===3?smooth((d-collar.length)/56):0;
      const anchored=n===1?smooth((d-approachPath.length+collar.length+50)/50):1-free;
      const ox=ground?0:n===3?616:x;
      const oy=ground?0:n===3?597:y;
      const sway=still?0:(1-anchored+Number(!!ground))*Math.sin(11*f-ms/265)*3.3*Math.sin(Math.PI*f);
      points.push([ox+px,oy+py+(ground?0:bob*anchored)+sway,z]);
    }
    const head=this.s.parts['snake-head'];
    const front=[],back=[];
    this.paths.forEach((seg,i)=>{
      const [a,b,z]=points[i],[c,d,w]=points[i+1];
      seg.setAttribute('d','M'+a+' '+b+'L'+c+' '+d);
      (z+w<0?back:front).push(seg);
    });
    const [a,b,z]=points[segments],prev=points[segments-2];
    const angle=n===4?mix(-9,17,rise):Math.atan2(b-prev[1],Math.abs(a-prev[0]))*180/Math.PI;
    tx(head,at(a,b,.79)+' rotate('+Math.max(-45,Math.min(32,angle))+')');
    (z<0?back:front).push(head);
    for(const [parent,list] of [[p.rearCoil,back],[p.skin,front]]){
      for(const node of list)if(node.parentNode!==parent)parent.append(node);
      // Restore tail-to-head paint order on seeks and reverse scrubbing.
      let next=null;
      for(let i=list.length-1;i>=0;i--){
        if(list[i].nextSibling!==next)parent.insertBefore(list[i],next);
        next=list[i];
      }
    }
  }
 }
}

window.LittlePanthStage={Stage,eventsFor:()=>[],async prepare(){
 [bridge]=await Promise.all([UmtoNativeCharacterPlayer.open(document.getElementById('queue-studio')),LPCast.prepare(['snake','eagle'])]);
}};
})();

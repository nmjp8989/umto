// Mission 067. The route out and the return channel share one shoreline.
(() => {
'use strict';
const mix=(a,b,q)=>a+(b-a)*q;
function ease(v){const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q);}
const tx=(e,v)=>e.setAttribute('transform',v);
const at=(x,y,k=1)=>'translate('+x+' '+y+') scale('+k+')';
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
function grass(x,y,k){
 return '<g transform="'+at(x,y,k)+'">'+repeat(9,i=>'<path d="M0 0 Q'+(i-4)*6+' -44 '+(i-4)*13+' '+(-58-(i*17)%41)+' Q'+(i-4)*10+' -32 6 0" fill="'+['#517653','#8aab55','#709246'][i%3]+'"/>')+'</g>';
}
function shore(){
 return `<rect width="1280" height="720" fill="url(#lpSky)"/>
 <circle cx="211" cy="162" r="65" fill="#ffedbf"/>
 <path fill="#94ae95" d="M0 322Q220 260 450 310Q680 143 970 247Q1180 295 1280 204V412H0Z"/>
 <path fill="#668d72" d="M0 336Q368 329 756 277T1280 328V445H0Z"/>
 <path fill="url(#lpWater)" d="M0 337H1280V720H0Z"/>
 ${repeat(28,i=>'<path d="M'+(i*71%525)+' '+(352+i*79%344)+'q33 -5 66 0" fill="none" stroke="#deeed5" stroke-width="2"/>')}
 <path fill="url(#lpSand)" stroke="#f6edd2" stroke-width="6" d="M1280 338Q746 346 440 393T110 509Q209 567 114 630L65 720H1280Z"/>
 <path fill="url(#lpGrass)" d="M311 448Q495 382 619 342T1280 301V720H714Q539 604 314 590Z"/>
 ${repeat(32,i=>grass(472+i*67%827,404+i*51%178,.42+i%4*.14))}
 <path fill="#e8cd99" d="M170 544Q274 536 365 487T611 502Q749 559 939 529L969 603Q761 635 547 549Q432 515 327 590L190 613Z"/>
 <path d="M171 576Q310 563 373 523T606 531Q784 600 915 570" fill="none" stroke="#f8dfaf" stroke-width="5"/>
 <path d="M111 688Q254 640 534 658T903 630Q975 606 1012 515" fill="none" stroke="#b7915c" stroke-width="91" stroke-linecap="round"/>
 <path d="M111 688Q254 640 534 658T903 630Q975 606 1012 515" fill="none" stroke="#64aaa9" stroke-width="82" stroke-linecap="round"/>
 <path d="M113 694Q245 646 534 664T907 638Q983 615 1019 513" fill="none" stroke="#9cd1be" stroke-width="29" stroke-linecap="round"/>
 ${repeat(15,i=>'<path d="M'+(148+i*51)+' '+(664+Math.sin(i)*9)+'q13 -5 30 0" fill="none" stroke="#e1f4db" stroke-width="2"/>')}
 <path d="M914 642Q992 609 1021 511" fill="none" stroke="#d5efdc" stroke-width="3" stroke-dasharray="19 14"/>
 <ellipse cx="236" cy="543" rx="63" ry="18" fill="#80b9ae" stroke="#fae1ac" stroke-width="4"/>
 <ellipse cx="252" cy="608" rx="45" ry="12" fill="#846342"/>
 <path d="M188 611Q212 552 289 588L316 611Q275 596 256 599L201 613Z" fill="#d3a96e"/>
 ${repeat(79,i=>'<ellipse cx="'+(153+i*73%764)+'" cy="'+(545+i*47%74)+'" rx="'+(1+i%4)+'" ry="1.4" fill="#b89256" opacity=".58"/>')}
 ${grass(339,487,.83)+grass(1120,604,1.5)+grass(902,527,.82)}
 <g id="rushes">${grass(664,566,1.1)+grass(709,557,1.25)+grass(756,555,.84)}</g>`;
}
class Stage {
 constructor(svg){
   this.svg=svg;
   this.still=matchMedia('(prefers-reduced-motion: reduce)');
   svg.querySelector('#new-bg').innerHTML=shore();
   const layer=svg.querySelector('#new-actor');
   layer.innerHTML=`<ellipse id="pad" rx="104" ry="9" fill="#644627" opacity=".23"/>
   <g data-actor="fox" id="hunter"/>
   <g id="bush">${repeat(21,i=>'<circle cx="'+(324+i*73%205)+'" cy="'+(411+i*37%82)+'" r="'+(29+i%4*7)+'" fill="'+['#416844','#527d49','#648f53'][i%3]+'"/>')}${grass(429,532,1.36)+grass(508,544,.8)}</g>
   <ellipse id="feet" rx="30" ry="4" fill="#5f412a" opacity=".24"/>
   <g data-actor="crab" id="friend"></g>
   <g id="leaf"><path d="M0 0Q8-25 42-18Q30 8 0 0" fill="#729832" stroke="#48692d" stroke-width="2"/><path d="M0 0L31-15" stroke="#c8d47e" stroke-width="2"/></g>
   <g id="stems">${grass(645,580,.72)+grass(696,579,.6)+grass(729,578,.55)}</g>
   <g id="wake" fill="none" stroke="#e4f6e0" stroke-width="2"><ellipse rx="48" ry="8"/><ellipse rx="32" ry="5"/></g>
   <path id="sand" d="M196 613Q244 599 304 612L310 622H201Z" fill="#e3bf82"/>`;
   window.LittlePanthFox.mount(svg,layer.querySelector('#hunter'));
   this.parts=Object.fromEntries([...svg.querySelectorAll('[id]')].map(e=>[e.id,e]));
   this.crab=LPCast.mount(this.parts.friend,'crab','shore');
   
 }
 select(scene){
   this.scene=scene;
   const p=this.parts;
   p.hunter.parentNode.insertBefore(p.bush,scene.id==='b3'||scene.id==='b4'?p.friend:p.hunter);
   p.hunter.parentNode.insertBefore(p.friend,p.leaf);
   tx(p.bush,'translate(0 -46)');p.stems.style.display=scene.id==='b3'?'':'none';
 }
 draw(t,line,wi){
   const n=Number(this.scene.id.slice(1)),p=this.parts,still=this.still.matches;
   // Cue actions from the actual Punjabi word boundaries, including silent lead-ins.
   const cue=(l,i)=>{
     const a=this.scene.lines[l],times=a.reading.timings;
     return a.start+(times[i]?.[0]??a.duration);
   };
   const move=(l,a,b)=>ease((t-cue(l,a))/Math.max(1,cue(l,b)-cue(l,a)));
   const talk=line&&t>=line.start&&t<line.end?line.actor:'';
   const timing=line?.reading.timings[wi];
   const phase=timing?(t-line.start-timing[0])/Math.max(1,timing[1]-timing[0]):0;
   const open=still?0:phase>0&&phase<1?Math.sin(phase*Math.PI)*(.7+.3*Math.cos(phase*12)):0;
   const breath=still?0:Math.sin(t/490);
   let x=270,y=585,fx=409,fy=511,look=1,lift=0,wet=0,worry=0;
   let cx=640,cy=360,width=1280;
   function shot(X,Y,W,q=1){cx=mix(cx,X,q);cy=mix(cy,Y,q);width=mix(width,W,q);}
   if(n===1){
     const step=move(0,10,18);
     x=218+84*step;y=583-13*step;
     look=-1+2*move(1,6,10);
     shot(370,440,740);shot(290,540,323,move(0,6,17));
   }else if(n===2){
     const up=move(0,0,8),on=move(1,0,10);
     x=302+113*up+208*on;y=570-53*up+49*on;
     look=1-2*move(0,10,12)+2*move(0,15,17);
     shot(408,454,795);shot(493,483,543,move(1,0,9));
   }else if(n===3){
     const step=move(0,0,11);
     x=623+151*step;y=566+9*step;
     fx=409+57*move(0,12,17);fy=511-34*move(0,13,18)+16*move(1,7,12);
     shot(743,510,350);shot(579,426,850,move(0,11,17));
   }else if(n===4){
     const block=move(0,6,16),spot=move(1,4,9);
     x=774+21*block;y=575;
     fx=466+137*block;fy=493+58*block;
     lift=move(0,2,4)*(1-move(0,7,10));look=1-2*block+2*spot;
     shot(745,527,340);shot(625,441,820,move(0,4,9));shot(725,469,903,spot);
   }else if(n===5){
     const run=move(0,0,7),enter=move(0,7,11),stop=move(0,10,16),out=move(1,4,13);
     x=795+135*run+37*enter-220*out;
     y=575+4*run+28*enter+56*Math.sin(out*Math.PI/2);
     fx=603+181*stop;fy=551+28*stop;wet=enter;look=1-2*out;worry=stop;
     shot(708,466,844);shot(794,454,808,enter);shot(753,462,893,out);
   }else{
     const follow=move(0,0,10),hide=move(0,10,20);
     x=747-549*follow+54*hide;y=663-8*Math.sin(follow*Math.PI)+7*follow-66*hide;
     wet=1-hide;look=-1+2*move(1,3,9);
     shot(498,495,981);shot(268,599,450,follow);shot(347,530,690,move(1,4,12));
   }
   if(still){cx=640;cy=360;width=1280;}
   const height=width*9/16;
   this.svg.setAttribute('viewBox',[Math.max(0,Math.min(1280-width,cx-width/2)),Math.max(0,Math.min(720-height,cy-height/2)),width,height].join(' '));
   // One scale throughout: shell 42 units wide, fox roughly 360 nose to tail.
   tx(p.friend,at(x,y,.31));tx(p.feet,at(x,y));p.feet.style.opacity=.24*(1-wet);
   const running=n===5||n===6,dir=n===6||n===5&&t>cue(1,4)?-1:1;
   const travel=[0,move(0,10,18),move(0,0,8)+move(1,0,10),move(0,0,11),move(0,6,16),move(0,0,7)+move(0,7,11)+move(1,4,13),move(0,0,10)+move(0,10,20)][n];
   const moving=Math.abs(travel-Math.round(travel))>.0001;
   const mode=lift>.2?'pinch':moving?(running?'run':'walk'):'idle';
   UmtoCrab.pose(this.crab.parts,mode,t,{still,direction:dir,cycle:dir*x/(running?14:9),opening:talk==='crab'?open:0});
   for(const side of ['left','right'])tx(this.crab.parts['crab-pupil-'+side],at(look*2,0));
   tx(p.stems,'rotate('+(still?0:6*Math.sin(x*.15)*Math.exp(-((x-693)**2)/4100))+' 696 579)');
   p.leaf.style.display=n<3?'none':'';
   const drop=n>4?1:n===4?move(0,7,10):0;
   tx(p.leaf,at(807+12*drop,576-29*lift)+' rotate('+(-24*lift+18*drop)+')');
   tx(p.wake,at(x,y-3,.84+.13*breath));p.wake.style.opacity=wet*.86;
   p.hunter.style.display=p.pad.style.display=n<3||n===6?'none':'';
   p.hunter.style.opacity=n===3?move(0,12,16):1;
   tx(p.hunter,at(fx,fy,1.05));tx(p.pad,at(fx,fy));
   const walk=n===4?move(0,6,16):n===5?move(0,10,16):0;
   const gait=still?0:21*Math.sin(fx/15)*Math.sin(Math.PI*walk);
   window.LittlePanthFox.draw(p,{
     walk:gait,bend:(n===3?12:n===5?9:4)+breath*.6,
     head:(n===5?22:14)+breath*1.2,worry
   },still?0:t,still,talk==='fox'&&open>0,open);
 }
}
window.LittlePanthStage={Stage,eventsFor:()=>[],prepare:()=>Promise.all([window.LittlePanthFox.prepare(),LPCast.prepare(['crab'])])};
})();

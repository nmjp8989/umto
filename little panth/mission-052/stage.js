(()=>{
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)),attr=(n,k,v)=>n?.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {board:word(a,'ਚੜ੍ਹ',.26),push:word(a,'ਧੱਕਾ',.55),out:word(b,'ਖਿੱਚਣ',.48),back:word(a,'ਵਾਪਸ',.25),off:word(a,'ਉਤਰ',.84)};}
function eventsFor(s){return [];}
class Stage{
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!window.UmtoAnimalRigs.mouse6||!window.UmtoFrogRig||!this.p.mouse||!this.p.frog)throw Error('Missing shared pond animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),z=t/1000,still=this.reduced.matches;
 const speaking=id=>speech?.speaker===id&&t>=speech.start&&t<speech.end;
 let x=296,y=625,k=.88,mf=1,mm='idle',fx=620,fy=625,fk=1.04,fm='idle',swim=0,leafX=406,leafY=568,on=0,move=0,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'bank':{const f=ease(phase(t,a.start,a.end+500));x=mix(117,296,f);mm=f>0&&f<1?'walk':'idle';const g=ease(phase(t,a.start+500,a.end+1300));fx=mix(745,620,g);fm=g>0&&g<1?'hop':'idle';focus={x:mix(640,500,f),y:mix(360,488,f)};width=mix(1280,1110,f);preset='establishing';motion='zoom';break;}
 case 'offer':{mm=speaking('mouse')?'talk':'idle';fm=speaking('frog')?'talk':'idle';const q=ease(phase(t,b.start-300,b.start+800));focus={x:mix(593,470,q),y:490};width=mix(880,850,q);preset='two-shot';motion='pan';break;}
 case 'ride':{const board=phase(t,c.board-600,c.board+1000),f=ease(board),u=ease(phase(t,c.push-250,c.push+1250)),go=phase(t,c.out-450,c.out+2300),g=ease(go);
 leafX=mix(406,659,g);leafY=mix(568,501,g);on=f;move=go>0&&go<1?1:0;swim=u;fx=mix(620,leafX+178,u);fy=mix(625,leafY+14,u);fm=u<1&&u>0?'hop':swim>.01?'swim':'idle';
 x=mix(296,leafX-8,f);y=mix(625,leafY,f)-(still?0:26*Math.sin(Math.PI*board));mm=board>0&&board<1?'walk':'idle';const q=ease(phase(t,c.push,b.end));focus={x:mix(500,735,q),y:mix(497,431,q)};width=mix(1050,810,q);preset='follow';motion='tracking';break;}
 case 'worry':{leafX=659;leafY=501;on=1;swim=1;x=leafX-8;y=leafY;fx=leafX+178;fy=leafY+14;mm=speaking('mouse')?'talk':'idle';fm=speaking('frog')?'talk':'idle';const q=ease(phase(t,b.start-250,b.start+850));focus={x:mix(705,749,q),y:432};width=mix(570,620,q);preset='close-up';motion='pan';break;}
 case 'return':{const travel=phase(t,c.back-200,Math.max(c.back+700,c.off-850)),g=ease(travel),off=phase(t,c.off-100,c.off+1000),f=ease(off);
 leafX=mix(659,406,g);leafY=mix(501,568,g);move=travel>0&&travel<1?1:0;on=1-f;x=mix(leafX-8,296,f);y=mix(leafY,625,f)-(still?0:22*Math.sin(Math.PI*off));mf=off>.02?-1:1;mm=off>0&&off<1?'walk':'idle';
 const exit=phase(t,c.off+350,c.off+1500),h=ease(exit);swim=1-h;fx=mix(leafX+178,620,h);fy=mix(leafY+14,625,h);fm=exit>0&&exit<1?'hop':swim>.01?'swim':speaking('frog')?'talk':'idle';const q=ease(phase(t,a.start,a.end+1200));focus={x:mix(745,482,q),y:mix(431,496,q)};width=mix(820,1000,q);preset='follow';motion='tracking';break;}
 case 'moral':{const q=ease(phase(t,a.start,b.end));focus={x:mix(476,640,q),y:mix(490,360,q)};width=mix(1010,1280,q);preset='establishing';motion='zoom';break;}
 }
 // A leaf is one coherent support plane: keep the mouse exactly on
 // its deck when aboard and move all water effects from the same anchor.
 const bob=still?0:.9*Math.sin(z*2.5),tilt=still?0:(1.2+.9*move)*Math.sin(z*1.8);
 const leafDeck=leafY+bob; if(on>.999){x=leafX-8;y=leafDeck;}
 tx(p['floating-leaf'],'translate('+leafX+' '+leafDeck+') rotate('+tilt+')');
 attr(p['leaf-ripples'],'opacity',.3+.42*move);tx(p['leaf-ripples'],'translate('+leafX+' '+(leafDeck+5)+')');
 const mouseTime=still?0:mm==='walk'?Math.abs(x)*16:t;
 window.UmtoAnimalRigs.mouse6(p,p.mouse,mm,mouseTime);tx(p['mouse-world'],'translate('+x+' '+y+') rotate('+(tilt*on)+') scale('+(mf*k)+' '+k+')');
 attr(p['mouse-shadow'],'opacity',1-on);attr(p['mouse-shadow'],'cx',x);attr(p['mouse-shadow'],'cy',y+4);
 // Reuse the frog's continuous limb geometry for paddling. Cancel the
 // rig's jump displacement while afloat, and clip submerged limbs at the
 // water surface so the character never appears to stand on the pond.
 const swimT=still?470:330+480*((t%780)/780),mode=swim>.98&&fm==='swim'?'hop':fm==='swim'?'idle':fm,rigT=mode==='hop'&&swim>.98?swimT:still?0:t;
 const q=window.UmtoFrogRig.pose(mode,rigT);window.UmtoFrogRig.apply(p,p.frog,mode,rigT);
 const rootY=fy+swim*(q.height*fk+7+bob),waterline=rootY-18*fk*swim;
 tx(p['frog-world'],'translate('+fx+' '+rootY+') scale('+fk+')');tx(p.frog,'translate(0 0)');
 attr(p['frog-clip-rect'],'height',mix(720,waterline,swim));attr(p['frog-shadow'],'opacity',1-swim);attr(p['frog-shadow'],'cx',fx);attr(p['frog-shadow'],'cy',fy+4);
 const wakeScale=1+(still?0:.07*Math.sin(z*4));tx(p['frog-wake'],'translate('+fx+' '+waterline+') scale('+wakeScale+' 1)');attr(p['frog-wake'],'opacity',swim*(.48+.25*move));
 tx(p['water-glints'],'translate('+(still?0:3*Math.sin(z*.8))+' 0)');tx(p['reeds'],'translate('+(still?0:.6*Math.sin(z*1.1))+' 0)');
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,frogX:fx,frogY:fy,mouseMode:mm,frogMode:fm,leafX,leafY,aboard:on,swimming:swim,supportError:on>.999?Math.abs(y-leafDeck):0,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',frogMode:fm,mouseMode:mm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
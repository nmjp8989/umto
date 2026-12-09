(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t;
const phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a)), tx=(n,s)=>n.setAttribute('transform',s), attr=(n,a,v)=>n.setAttribute(a,String(v));
const span=(scene,index)=>scene.lines[index];
function eventsFor(scene){const a=span(scene,0),b=span(scene,1);
switch(scene.id){
case 'forest':return [0.15,.4,.65,.9].map(f=>({ms:mix(a.start,b.end,f),sound:'step'}));
case 'honey':return [{ms:a.start+500,sound:'step'}];
case 'warning':return [{ms:a.start+400,sound:'buzz'},{ms:mix(a.start,a.end,.85),sound:'spring'}];
case 'anger':return [{ms:b.start+450,sound:'twig'},{ms:b.start+950,sound:'buzz'}];
case 'escape':return [0.12,.32,.52,.72].map(f=>({ms:mix(a.start,a.end,f),sound:'step'})).concat([{ms:b.start,sound:'plop'},{ms:a.start+300,sound:'buzz'}]);
default:return [{ms:a.start+700,sound:'sip'}];}}
class Stage{
constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');}
select(scene){this.scene=scene;this.key='';}
draw(t,speech,word){
const s=this.scene,p=this.p,a=span(s,0),b=span(s,1),f=phase(t,a.start,a.end),g=phase(t,b.start,b.end),z=t/1000;
let x=200,y=590,sc=1.02,facing=1,walk=0,reach=0,head=0,angry=0,bee=0,swarm=0,returning=0,swim=0,hive=0,look=0;
let focus={x:640,y:360},width=1280,preset='establishing';
switch(s.id){
case 'forest':x=mix(135,500,ease(phase(t,a.start,b.end)));walk=phase(t,a.start,b.end);head=-3+Math.sin(z*2)*3;bee=.18;break;
case 'honey':x=mix(500,565,ease(phase(t,a.start,a.start+1800)));walk=phase(t,a.start,a.start+1800);reach=ease(phase(t,a.start+1200,a.end));head=-12;bee=.18;focus={x:600,y:430};width=930;preset='medium';break;
case 'warning':x=mix(565,501,ease(phase(t,mix(a.start,a.end,.74),b.start+600)));reach=1-ease(phase(t,mix(a.start,a.end,.63),b.start));bee=ease(phase(t,a.start,a.start+1100));head=-12+28*ease(phase(t,mix(a.start,a.end,.67),a.end));angry=ease(phase(t,b.start,b.end));focus={x:610,y:445};width=830;preset='medium';break;
case 'anger':x=mix(501,555,ease(phase(t,b.start,b.start+500)));angry=1;head=-9;reach=ease(phase(t,a.start,a.end))*(1-ease(phase(t,b.start+500,b.start+1500)));hive=t>b.start+400?Math.sin((t-b.start-400)/110)*13*Math.exp(-(t-b.start-400)/900):0;swarm=ease(phase(t,b.start+600,b.end));bee=1;focus={x:610,y:420};width=990;preset='medium';break;
case 'escape':x=mix(555,1027,ease(phase(t,a.start,b.start+900)));walk=phase(t,a.start,b.start+900);swarm=1;head=9;swim=ease(phase(t,b.start,b.start+1400));y=590+swim*98;returning=ease(phase(t,b.start+1700,b.end));head=mix(9,-4,swim);break;
case 'lesson':x=mix(1027,1190,ease(phase(t,a.start,a.start+1800)));swim=1-ease(phase(t,a.start,a.start+1800));y=590+swim*98;walk=phase(t,a.start,a.start+1800);facing=1;head=4;look=1;bee=.2;focus={x:800,y:370};width=1280;break;
}
const moving=walk>0&&walk<1, step=moving?Math.sin(x*.062):0, stride=moving?23:0, bob=moving?Math.abs(step)*3:0;
if(this.reduced.matches){bob=0;hive=0;}
tx(p.bear,'translate('+x+' '+(y-bob)+') scale('+(facing*sc)+' '+sc+')');attr(p['bear-shadow'],'cx',x);attr(p['bear-shadow'],'opacity',.2*(1-swim));
const foot=(id,px,py,angle)=>tx(p[id],'rotate('+angle+' '+px+' '+py+')');
foot('rear',-59,-100,step*stride*.65);foot('rear-far',-64,-95,-step*stride*.65);foot('front-far',56,-100,step*stride*.65);
tx(p.arm,'rotate('+(-reach*112-step*stride*.65)+' 57 -110)');
tx(p.head,'translate(64 -139) rotate('+head+')');
const blink=!this.reduced.matches&&(t+720)%4100>3970;attr(p.eye,'ry',blink?1:9);attr(p.pupil,'opacity',blink?0:1);
attr(p.brow,'d',angry>.6?'M15-24L33-17':'M15-26q8-5 18 0');
const talking=speech?.speaker==='bear'&&t>=speech.start&&t<speech.end;attr(p.mouth,'ry',talking?2+Math.abs(Math.sin(z*20))*5:1.5);
tx(p.hive,'rotate('+hive+' 0 -52)');
attr(p['swim-water'],'opacity',swim>.12?1:0);attr(p.ripple1,'rx',72+8*Math.sin(z*3));attr(p.ripple2,'rx',100+10*Math.sin(z*3+1));
for(let i=0;i<12;i++){const n=p['bee-'+i];let visible=i===0?bee>0||swarm>0:swarm>i/13;let bx=722,by=417;
if(s.id==='warning'){bx=mix(718,x+132,ease(phase(t,a.start,mix(a.start,a.end,.82))));by=mix(418,y-124,ease(f));}
else if(s.id==='anger'){bx=mix(722,x+125,swarm*.75);by=mix(418,y-140,swarm);}
else if(s.id==='escape'){bx=mix(x-80,722,returning);by=mix(470-swim*25,418,returning);}
else{bx=722;by=417;}
const rad=swarm>0?Math.min(75,12+i*6):18,theta=z*(2.7+i*.08)+i*2.399;const ox=Math.cos(theta)*rad,oy=Math.sin(theta*1.13)*rad*.62;
attr(n,'opacity',visible?(i===0?Math.max(bee,swarm):Math.min(1,swarm*1.7)):0);tx(n,'translate('+(bx+ox)+' '+(by+oy)+') scale('+(1+Math.sin(z*16+i)*.06)+')');}
const shot={preset,focus,width,motion:'static',cut:true},key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
this.last={scene:s.id,time:t,x,y,swim,swarm,reach};Object.assign(this.svg.dataset,{scene:s.id,bearX:String(x),bearY:String(y),swarm:String(swarm)});
}
state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
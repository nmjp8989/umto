(() => {
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,phase=(t,a,b)=>clamp((t-a)/Math.max(1,b-a));
const attr=(n,k,v)=>n.setAttribute(k,String(v)),tx=(n,v)=>attr(n,'transform',v);
function word(l,w,f){const i=l.reading.words.findIndex(v=>v.replace(/\p{P}/gu,'')===w);return i<0?mix(l.start,l.end,f):l.start+l.reading.timings[i][0];}
function cues(s){const [a,b]=s.lines;return {eating:word(a,'ਖਾਣਾ',.45),boneWord:word(a,'ਹੱਡੀ',.72),trouble:word(a,'ਫਸ',.88),bird:word(a,'ਸਾਰਸ',.24),help:word(a,'ਕੱਢ',.85),thanks:word(b,'ਧੰਨਵਾਦ',.7),leave:word(a,'ਤੁਰ',.87),promise:word(b,'ਵਾਅਦਾ',.45)};}
function stuckSquint(t,at,still){return t>=at&&(still||Math.sin((t-at)/230)>.16);}
function eventsFor(s){const [a,b]=s.lines,c=cues(s);switch(s.id){case 'trouble':return [{ms:c.eating+150,sound:'twig'},{ms:c.trouble,sound:'spring'}];case 'promise':return [{ms:a.start+800,sound:'wings'},{ms:a.start+2600,sound:'step'}];case 'help':return [{ms:c.help,sound:'spring'}];case 'leave':return [{ms:c.leave,sound:'step'},{ms:c.leave+500,sound:'step'},{ms:b.start+750,sound:'wings'}];case 'moral':return [{ms:a.start+400,sound:'wings'}];default:return [];}}
class Stage {
 constructor(svg){this.svg=svg;this.p=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));this.camera=new window.UmtoCamera.DeliveryCamera(svg);this.reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!this.p.wolf||!this.p.crane||!window.UmtoWolf||!window.UmtoCrane)throw Error('Missing original animal rigs');}
 select(s){this.scene=s;this.key='';}
 draw(t,speech){
 const s=this.scene,p=this.p,[a,b]=s.lines,c=cues(s),still=this.reduced.matches,z=t/1000;
 const wolfTalk=speech?.speaker==='wolf'&&t>=speech.start&&t<speech.end,craneTalk=speech?.speaker==='stork'&&t>=speech.start&&t<speech.end;
 let x=425,y=600,scale=1.15,wface=1,wm='idle',crx=805,cry=611,cs=.86,cface=-1,cm='idle',vis=1,cv=1,air=0,head=0,open=0,bone=0,bx=650,by=490,rot=0,crouch=0,boneScale=.48,boneAtMouth=false,focus={x:640,y:360},width=1280,preset='wide',motion='static';
 switch(s.id){
 case 'trouble':{
 cv=0;
 const eat=1-ease(phase(t,c.boneWord-250,c.boneWord+450));
 const lift=ease(phase(t,c.boneWord-450,c.trouble-350));
 const stuck=ease(phase(t,c.trouble-220,c.trouble+180));
 const down=ease(phase(t,c.trouble+100,c.trouble+1000));
 crouch=.48*eat+.87*down;
 head=25*eat-14*lift*(1-down)+15*down+(still?0:Math.sin((t-c.trouble)/98)*8*stuck*Math.exp(-Math.max(0,t-c.trouble)/850));
 open=(.16+.53*Math.pow(Math.max(0,Math.sin(t/155)),1.25))*eat+.5*lift*(1-stuck)+.28*down;
 // Show the bone held visibly in the mouth before the swallow; then it briefly
 // lodges at the muzzle and disappears as the wolf visibly goes down.
 bone=1-ease(phase(t,c.trouble+80,c.trouble+440));
 boneAtMouth=true;boneScale=mix(.75,.52,lift);rot=-24+18*lift;
 const f=ease(phase(t,c.eating-1000,c.trouble-1000));
 focus={x:mix(640,507,f),y:mix(360,526,f)};width=mix(1280,550,f);preset='close-up';motion='zoom';
 break;}
 case 'promise':{const f=ease(phase(t,a.start,a.start+3000));crx=mix(1060,805,f);cry=mix(280,611,f);air=1-f;cm=f<1?'fly':craneTalk?'talk':'idle';wm=wolfTalk?'talk':'idle';head=12;crouch=.87;focus={x:mix(530,610,f),y:425};width=mix(1000,880,f);preset='two-shot';motion='pan';break;}
 case 'help':{
 const approach=ease(phase(t,a.start,c.help-800)),pull=ease(phase(t,c.help,c.help+850)),back=ease(phase(t,c.help+1600,b.start+800)),rise=ease(phase(t,b.start+450,b.start+2000));
 crx=805-96*approach+68*back;head=12-20*approach*(1-back);open=.8*approach*(1-back);crouch=.87*(1-rise);cm='idle';
 bone=pull*(1-ease(phase(t,b.start+950,b.start+1650)));boneScale=.48;rot=-18+15*pull;
 // Follow the crane's beak as it withdraws the cartoon prop.
 bx=mix(564,crx-153,pull);by=mix(545,cry-64,pull);
 width=mix(860,470,approach*(1-back));focus={x:mix(610,590,approach),y:mix(425,510,approach*(1-back))};preset='close-up';motion='zoom';break;}
 case 'reward':{crx=777;wm=wolfTalk?'talk':'idle';cm=craneTalk?'talk':'idle';const f=ease(phase(t,b.start,b.start+950));focus={x:mix(737,520,f),y:mix(412,470,f)};width=600; preset='medium-close';motion='pan';break;}
 case 'leave':{crx=777;const depart=ease(phase(t,c.leave,c.leave+2400));wface=-1;x=mix(425,110,depart);wm=depart>0&&depart<1?'walk':'idle';vis=1-ease(phase(t,c.leave+2000,b.start+800));const fly=ease(phase(t,b.start+700,b.end-350));cm=fly>0?'fly':'idle';air=fly;crx=mix(777,300,fly);cry=mix(611,300,fly);focus={x:mix(610,crx,fly),y:mix(430,340,fly)};width=mix(1040,1150,fly);preset='follow';motion='tracking';break;}
 case 'moral':{
 vis=0;
 // Continue the previous takeoff direction, keeping the bird airborne.
 // It recedes into the distant sky instead of standing at river level.
 const f=ease(phase(t,0,s.duration));
 crx=mix(300,125,f);cry=mix(300,266,f)+(still?0:5*Math.sin(z*.55));cs=mix(.86,.27,f);cface=-1;air=1;
 cm=still?'glide':(Math.sin(z*.62)>.68?'glide':'fly');
 focus={x:mix(470,640,ease(phase(t,0,a.end))),y:360};width=mix(1050,1280,ease(phase(t,0,a.end)));preset='establishing';motion='pan';break;}
 }
 const wt=still?0:wm==='walk'?(425-x)*9:t;
 window.UmtoWolf.pose(p,still?'idle':wm,wt,{still});if(head)tx(p['wolf-head'],'rotate('+head+' 49 -77)');if(open)window.UmtoWolf.mouth(p,open);
 // Story-specific lowered stance, using the canonical four articulated legs.
 // Upper-body translation and leg transforms share a ground anchor; paws stay
 // planted instead of the entire wolf sinking below the riverbank.
 const drop=39*crouch,legScale=1-.54*crouch;
 tx(p['wolf-body'],'translate(0 '+drop+')');
 for(const id of ['hind-far','hind-near','front-far','front-near','hind-near-outline','front-near-outline']){
  const lean=(id.startsWith('front')?1:-1)*.26*crouch;
  tx(p['wolf-'+id],'matrix(1 0 '+lean+' '+legScale+' '+(lean*75)+' '+(-drop)+')');
 }
 if(s.id==='trouble'&&crouch>.65){const squint=stuckSquint(t,c.trouble,still);if(squint){attr(p['wolf-eye'],'opacity',0);attr(p['wolf-lid'],'opacity',1);}}
 if(boneAtMouth){
  const angle=head*Math.PI/180,ux=49+80*Math.cos(angle)-13*Math.sin(angle),uy=-77+80*Math.sin(angle)+13*Math.cos(angle);
  bx=x+scale*ux;by=y+scale*(uy+drop);rot+=head;
 }
 tx(p['wolf-world'],'translate('+x+' '+y+') scale('+(wface*scale)+' '+scale+')');attr(p['wolf-world'],'opacity',vis);
 attr(p['wolf-floor-shadow'],'cx',x);attr(p['wolf-floor-shadow'],'opacity',vis*.26);
 window.UmtoCrane.pose(p,still?(s.id==='moral'?'glide':'idle'):cm,still?0:t,{still,air:s.id==='moral'?1:still?0:air});
 // Place the crane's head/neck in a lowered, extended pose during the story contact.
 if(s.id==='help'){const a=ease(phase(t,s.lines[0].start,c.help-800)),r=ease(phase(t,c.help+1800,s.lines[1].start+700));const bend=a*(1-r);if(bend>.001){const hx=77+17*bend,hy=-285+220*bend;const skin='M41 -160 C85 -188 68 '+(hy+28)+' '+(hx-6)+' '+(hy+6)+' L'+(hx+12)+' '+(hy+15)+' C76 '+(hy+49)+' 99 -150 47 -137Z';attr(p['crane-neck-edge'],'d',skin);attr(p['crane-neck-skin'],'d',skin);attr(p['crane-neck-red'],'d','M'+(hx-14)+' '+(hy+20)+'Q'+(hx-18)+' '+(hy+3)+' '+(hx-6)+' '+(hy+6)+'L'+(hx+12)+' '+(hy+15)+'L'+(hx+1)+' '+(hy+31)+'Z');attr(p['crane-neck-light'],'opacity',1-bend);tx(p['crane-head'],'translate('+hx+' '+hy+') rotate('+(bend*10)+')');}else attr(p['crane-neck-light'],'opacity',1);}else attr(p['crane-neck-light'],'opacity',1);
 tx(p['crane-world'],'translate('+crx+' '+cry+') scale('+(cs*cface)+' '+cs+')');attr(p['crane-world'],'opacity',cv);
 attr(p['crane-floor-shadow'],'cx',crx);attr(p['crane-floor-shadow'],'opacity',s.id==='moral'?0:cv*.21*(1-air));attr(p['crane-floor-shadow'],'cy',s.id==='moral'?449:611);
 attr(p.bone,'opacity',bone);tx(p.bone,'translate('+bx+' '+by+') rotate('+rot+') scale('+boneScale+')');
 tx(p['water-glints'],'translate('+(still?0:6*Math.sin(z*.6))+' '+(still?0:1.4*Math.cos(z*.8))+')');
 const shot=still?{preset:'wide',focus:{x:640,y:360},width:1280,motion:'static',cut:true}:{preset,focus,width,motion,cut:true};
 const key=JSON.stringify(shot);if(key!==this.key){this.camera.cue(shot);this.key=key;}
 this.last={scene:s.id,time:t,x,y,craneX:crx,craneY:cry,wolfMode:wm,craneMode:cm,bone,crouch,craneScale:cs,craneAir:air,animalLibrary:true,camera:{...shot,viewBox:[...this.camera.current]}};
 Object.assign(this.svg.dataset,{scene:s.id,animalRig:'umto-library',wolfMode:wm,craneMode:cm,cameraZoom:(1280/this.camera.current[2]).toFixed(2)});
 }
 state(){return this.last;}
}
window.LittlePanthStage={Stage,eventsFor};
})();
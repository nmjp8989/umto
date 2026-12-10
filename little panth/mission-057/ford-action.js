(() => {
'use strict';
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const at=(t,a,b)=>ease((t-a)/Math.max(1,b-a));
const clip=(t,a,b)=>clamp((t-a)/Math.max(1,b-a));
const word=(line,needle)=> {
 const j=line.reading.words.findIndex(w=>w.replace(/\p{P}/gu,'')===needle);
 return j<0?line.start+.54*line.duration:line.start+line.reading.timings[j][0];
};
const ids=['slip','trick','soak'];
function schedule(scene,t){
 const [a,b]=scene.lines;
 const accident=scene.id==='slip',cue=word(a,accident?'ਤਿਲਕਿਆ':scene.id==='soak'?'ਬੈਠਿਆ':'ਬੈਠ');
 const start=Math.max(a.start+550,cue),reach=start-140,down=start+(accident?610:920);
 const hold=down+(accident?430:845), rise=hold+(scene.id==='soak'?1350:940), exit=Math.min(scene.duration-240,b.start+Math.max(450,b.duration*.61));
 const settle=at(t,reach,down),up=at(t,hold,rise),d=settle*(1-up);
 const step=at(t,a.start,reach), leave=at(t,rise,Math.max(rise+1400,exit));
 // Fore hoof hits the slick stone first. The fall and recovery are separate
 // movements; after standing up, the donkey walks out on real steps.
 const approach=accident?556:590,slide=accident?76:12,bank=scene.id==='soak'?858:881;
 const x=mix(462,approach,step)+slide*settle+(bank-approach-slide)*leave;
 const y=609+89*d;
 const splash=clip(t,start+(accident?175:460),start+(accident?845:1270));
 return {x,y,angle:(accident?29:7)*d,drop:d,step,leave,approach,bank,slide,start,reach,down,hold,rise,exit,
  splash:Math.sin(Math.PI*splash)**2,splashFrame:splash,wet:at(t,down-140,hold+110),lift:up,accident,moving:t>a.start&&t<reach||t>rise&&leave<1};
}
const motion=(s,t)=>ids.includes(s.id)?schedule(s,t):null;
const attr=(n,k,v)=>n?.setAttribute(k,String(v));
function paint(stage,s,t,m,q){
 const get=id=>stage.querySelector('#'+id), f=motion(s,t);
 const wet=f?.wet??(s.id==='lesson'?1:0);
 const contact=f?.drop??0;
 let salt=['ford','slip','trick','switch'].includes(s.id)?1:0;
 let basket=['soak','lesson'].includes(s.id)?1:0;
 if(s.id==='switch'){const when=word(s.lines[0],'ਟੋਕਰੀਆਂ');salt=1-at(t,when-270,when);basket=at(t,when,when+320);}
 const shrink=['slip','trick'].includes(s.id)?1-.39*wet:1;
 const volume=s.id==='soak'||s.id==='lesson'?1+.23*wet:1;
 const bob=q?.bob||0;
 for(const [where,flip] of [['far',-1],['near',1]]){
  const load=get('ford-load-'+where);
  attr(load,'display',salt||basket?'inline':'none');
  attr(load,'transform','translate('+(flip===1?-14:-48)+' '+(-97+bob)+')');
  attr(get('ford-salt-'+where),'opacity',salt);
  attr(get('ford-salt-'+where),'transform','scale(1 '+shrink+')');
  attr(get('ford-basket-'+where),'opacity',basket);
  attr(get('ford-sponge-'+where),'transform','scale(1 '+volume+')');
  attr(get('ford-sponge-'+where),'fill',wet>.55?'#ac7c48':'#efca78');
 }
 attr(get('ford-harness'),'opacity',Math.min(1,salt+basket));
 attr(get('ford-harness'),'transform','translate(0 '+bob+')');
 const wash=get('ford-wash'), ring=get('ford-splash'), cloud=get('ford-salt-cloud'), drips=get('ford-drips');
 attr(wash,'opacity',contact*.71);
 attr(wash,'transform','translate('+((m?.x??609)-4)+' 614) scale('+(1+contact*.18)+' 1)');
 attr(ring,'opacity',f?.splash??0);
 attr(ring,'transform','translate('+(f?.accident?608:606)+' 611) scale('+(.58+(f?.splashFrame??0)*1.15)+')');
 attr(cloud,'opacity',f&&s.id!=='soak'?.33*f.drop*f.wet:0);
 attr(cloud,'transform','translate('+((m?.x??609)-7)+' 621) scale('+(.7+wet)+')');
 const squeeze=get('ford-squeeze');
 const hand=stage.querySelector('[data-hand="art-merchant-right"]');
 const cue=s.id==='lesson'?word(s.lines[0],'ਨਿਚੋੜਿਆ'):0;
 const squeezing=s.id==='lesson'&&hand?at(t,cue-1000,cue-330)*(1-at(t,cue+720,cue+1350)):0;
 if(squeezing){
  const v=new DOMPoint(0,54).matrixTransform(hand.getScreenCTM()).matrixTransform(stage.getScreenCTM().inverse());
  attr(squeeze,'transform','translate('+v.x+' '+(v.y+3)+') scale(1 '+(1-.42*at(t,cue-190,cue+330))+')');
 }
 attr(squeeze,'opacity',squeezing);
 const leaking=s.id==='soak'&&f?f.lift*(1-f.leave):0;
 attr(drips,'opacity',leaking);
 attr(drips,'transform','translate('+((m?.x??630)-22)+' '+((m?.y??611)-76)+' )');
 for(let i=0;i<4;i++)attr(get('ford-drop-'+i),'cy',((t/19+i*11)%41));
}
window.LittlePanthFord={motion,paint};
})();

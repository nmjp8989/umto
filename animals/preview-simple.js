// Registered-pivot previews for rigs with existing SVG limbs.
(()=>{'use strict';
const rigs=window.UmtoAnimalRigs;
const tx=(n,v)=>n?.setAttribute('transform',v),op=(n,v)=>n?.setAttribute('opacity',String(Number(v))),path=(n,v)=>n?.setAttribute('d',v);
const moving=m=>m==='walk'||m==='run',s=(m,t)=>moving(m)?Math.sin(t*(m==='run'?.013:.006))*(m==='run'?31:19):0;
const talk=(m,t)=>m==='talk'?.22+.76*Math.abs(Math.sin(t*.011)):0;
const spin=(p,id,a,pivot,pre='')=>tx(p[id],pre+' rotate('+a+' '+pivot+')');
const blink=(p,a,b,t,shift=0)=>{const c=(t+shift)%4200>4050;op(p[a],!c);op(p[b],c);};
rigs.static=()=>{};
rigs.dog=(p,r,m,t)=>{
 const run=m==='run',travel=moving(m),sit=m==='sit',phase=t/(run?650:1300),o=m==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/93)+.3*Math.sin(t/47)),1.2):m==='bark'?Math.pow(Math.max(0,Math.sin(t/170)),1.45):m==='pant'?.58+.09*Math.sin(t/145):0,bob=travel?(run?2.4:1.1)*Math.cos(phase*4*Math.PI):.4*Math.sin(t/620);
 const n=v=>+v.toFixed(3),xy=(x,y)=>n(x)+' '+n(y);
 tx(r,'translate(0 '+n(bob)+')');
 tx(p['dog-head'],'translate(42 -108) rotate('+n((o?Math.sin(t/300)*2:Math.sin(t/640)*1.3)+(sit?-4:0))+')');
 spin(p,'dog-tail',Math.sin(t/180)*(sit?12:7)-(sit?10:0),'-82 -80');
 spin(p,'dog-ear',Math.sin(t/380)*(travel?5:1.8),'-10 -39');
 spin(p,'dog-body',sit?-18:0,'43 -91');
 const legs=[['rear-far',-55,-72,-53,12,.5,0],['front-far',29,-80,30,11,.25,.5],['rear-near',-70,-78,-65,16,0,.5],['front-near',56,-82,60,13,.75,0]];
 for(const [id,x,y,home,w,walkOffset,runOffset] of legs){
  const step=travel?window.UmtoMotion.stride(phase+(run?runOffset:walkOffset),run?.48:.66,run?23:12,run?13:7):{x:0,lift:0};
  const rear=id.startsWith('rear'),fx=home+step.x,fy=-bob-step.lift,kx=x+(rear?16:-3)+step.x*.45,ky=y*.49+fy*.51,ax=fx+(rear?-4:-1),ay=fy-15;
  const outer='C'+xy(x+w+4,y+19)+' '+xy(kx+w*.68,ky-9)+' '+xy(kx+w*.6,ky)+' Q'+xy(ax+w*.5,ay-7)+' '+xy(ax+w*.45,ay)+' Q'+xy(fx+w+3,fy-7)+' '+xy(fx+w+1,fy-2)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4,fy)+' L'+xy(fx-w+2,fy)+' Q'+xy(fx-w-3,fy)+' '+xy(fx-w,fy-6)+' Q'+xy(ax-w*.5,ay-3)+' '+xy(kx-w*.61,ky)+' C'+xy(kx-w*.76,ky-9)+' '+xy(x-w-4,y+20)+' '+xy(x-w,y);
  const leg=p['dog-'+id],set=(attr,d)=>path(leg.querySelector('[data-dog-'+attr+']'),d);
  tx(leg,'');set('skin','M'+xy(x-w,y)+' Q'+xy(x,y-20)+' '+xy(x+w,y)+' '+outer+'Z');
  set('edge','M'+xy(x+w,y)+' '+outer);
  set('paw','M'+xy(ax-w*.46,ay+1)+' Q'+xy(ax,ay+5)+' '+xy(ax+w*.45,ay)+' Q'+xy(fx+w+3,fy-7)+' '+xy(fx+w+1,fy-2)+' Q'+xy(fx+w,fy)+' '+xy(fx+w-4,fy)+' L'+xy(fx-w+2,fy)+' Q'+xy(fx-w-3,fy)+' '+xy(fx-w,fy-6)+'Z');
  set('toes','M'+xy(fx+2,fy-1)+'q0-4 2-5M'+xy(fx+8,fy-1)+'q0-3 1-4');
  op(leg,sit&&rear?0:1);
 }
 op(p['dog-sit'],sit?1:0);op(p['dog-bread'],0);window.UmtoDogMouth.apply(p,o,m);
 const bt=(t+970)%4200,blink=bt>4020?Math.sin(Math.PI*(bt-4020)/180)**2:0;
 op(p['dog-eye'],1-blink);op(p['dog-eye-glint'],1-blink);op(p['dog-lid'],blink);
};
rigs.hare=(p,r,m,t)=>{let w=s(m,t),o=talk(m,t)||.08;spin(p,'hare-fore-near',w,'27 -61');spin(p,'hare-fore-far',-w*.72,'33 -68');spin(p,'hare-rear-near',-w*.82,'-46 -45');spin(p,'hare-rear-far',w*.47,'-52 -43');tx(p['hare-head'],'translate(39 -98)');spin(p,'hare-ear-near',w*.4,'6 -38');spin(p,'hare-ear-far',w*.34-9,'26 -38');blink(p,'hare-eye','hare-lid',t,1560);tx(p['hare-mouth'],'translate(0 '+20*(1-o)+') scale(1 '+o+')');};
rigs.tortoise=(p,r,m,t)=>{let w=s(m,t)*.55,o=talk(m,t)||.08;spin(p,'tortoise-front-near',w,'43 -28');spin(p,'tortoise-front-far',-w*.72,'54 -28');spin(p,'tortoise-rear-near',-w*.86,'-49 -28');spin(p,'tortoise-rear-far',w*.61,'-55 -28');tx(p['tortoise-head'],'translate('+(72+w*.23)+' -47) rotate('+w*.22+')');blink(p,'tortoise-eye','tortoise-lid',t,780);tx(p['tortoise-mouth'],'translate(0 '+(-2*(1-o))+') scale(1 '+o+')');};
rigs.wolf=(p,r,m,t)=>{let w=s(m,t)*.7;spin(p,'wolf-tail',Math.sin(t/550)*2-w*.12,'-55 -70');spin(p,'wolf-head',w*.15,'51 -69');[...r.querySelectorAll('[data-stride]')].forEach((leg,i)=>tx(leg,'rotate('+(w*(i===0||i===3?1:-1))+' '+leg.dataset.stride+')'));};
rigs.crow=(p,r,m,t)=>{let fly=m==='fly',f=Math.sin(t*.023);spin(p,'wing-near',fly?-64+f*90:Math.sin(t/300)*2,'-7 -91');op(p['wing-far'],fly?.9:0);spin(p,'wing-far',-14-f*47,'-13 -80');spin(p,'tail',fly?f*12:0,'-53 -64');spin(p,'crow-legs',fly?26:0,'0 -35');op(p['carried-stone'],0);spin(p,'lower-beak',talk(m,t)*27,'49 13');blink(p,'crow-eye','eyelid',t,1200);};
rigs.dove=(p,r,m,t)=>{const fly=m==='fly',air=fly||m==='glide',phase=t/115,flap=fly?Math.sin(phase):0,wing=air?-70+flap*52:Math.sin(t/550)*1.5;tx(r,'translate(0 '+(fly?Math.sin(phase-.7)*3:0)+')');spin(p,'dove-wing',wing,'-12 -51');op(p['dove-wing-far'],air?.92:0);spin(p,'dove-wing-far',air?-76-flap*42:0,'-13 -54');spin(p,'dove-tail',air?flap*5:0,'40 -36');spin(p,'dove-head',air?5-flap*2:Math.sin(t/800)*1.4,'-12 -69');spin(p,'dove-lower-beak',-talk(m,t)*23,'-69 -75');spin(p,'dove-feet',air?-48:0,'0 -22');op(p['dove-feet'],air?.38:1);blink(p,'dove-eye','dove-lid',t,750);};
rigs.ant10=(p,r,m,t)=>{let w=s(m,t),o=talk(m,t)||.1;spin(p,'ant-far-legs',w*.7,'-14 -28');spin(p,'ant-near-legs',-w*.7,'-14 -28');spin(p,'ant-head',-w*.1,'11 -42');tx(p['ant-mouth'],'translate(0 '+(-34*(1-o))+') scale(1 '+o+')');blink(p,'ant-eye','ant-lid',t,1000);};
rigs.stork=(p,r,m,t)=>{let w=s(m,t)*.8,hy=-293+Math.sin(t/539)*2.4;spin(p,'stork-far-leg',w,'-5 -176');spin(p,'stork-near-leg',-w,'25 -172');for(const id of ['neck-guide','neck-feathers','neck-light'])path(p[id],'M-57-175 C-106-193 -60 '+(hy+47)+' -73 '+(hy+13));tx(p['stork-head'],'translate(-79 '+hy+') rotate(-3)');spin(p,'stork-lower-beak',-12*talk(m,t),'-26 1');blink(p,'stork-eye','stork-lid',t,1200);op(p['stork-eye-glint'],(t+1200)%4200<4050);};
rigs.goose=(p,r,m,t)=>{let fly=m==='fly',choose=(k,v)=>r.querySelector('[data-'+k+'="'+v+'"]'),y=-119+Math.sin(t/520)*1.5;tx(choose('head','head'),'translate(86 '+y+')');for(const k of ['edge','fill'])path(choose('neck',k),'M37 -72C68 -69 55 '+(y+46)+' 78 '+(y+10));let flap=fly?23+Math.sin(t/154)*47:0;tx(choose('wing','far'),'rotate('+flap+' 22 -80)');tx(choose('wing','near'),'rotate('+flap+' 24 -76)');tx(choose('feet','legs'),'rotate('+(fly?-56:0)+' -7 -28)');tx(choose('jaw','jaw'),'rotate('+talk(m,t)*18+' 17 2)');let b=(t+1110)%4020>3860;op(choose('eye','eye'),!b);op(choose('glint','glint'),!b);op(choose('lid','lid'),b);};
rigs.sparrow=(p,r,m,t)=>{spin(p,'sparrow-head',Math.sin(t/640)*4-talk(m,t)*3,'-24 -43');spin(p,'sparrow-beak',-talk(m,t)*29,'-47 -44');blink(p,'sparrow-eye','sparrow-lid',t,900);};
rigs.lion=(p,r,m,t)=>{blink(p,'lion-eyes','lion-sleep',t,650);spin(p,'tail',Math.sin(t/480)*3,'113 -118');tx(p['lion-mouth'],'translate(0 54) scale(1 '+(talk(m,t)||.1)+')');};
rigs.chicken=(p,r,m,t)=>{
 const travel=moving(m),run=m==='run',peck=m==='peck',cluck=m==='cluck',phase=t/(run?510:1040);
 const dip=peck?Math.pow(Math.max(0,Math.sin(t/255)),2):0,angle=-55*dip,bob=travel?-(run?3:1.2)*(1-Math.cos(phase*4*Math.PI))/2:0;
 const lean='rotate('+angle+' 0 72)',rad=angle*Math.PI/180,rot=(x,y)=>({x:x*Math.cos(rad)-(y-72)*Math.sin(rad),y:72+x*Math.sin(rad)+(y-72)*Math.cos(rad)});
 tx(r,'translate(0 '+bob+')');tx(p['chicken-shadow'],'translate(0 '+(-bob)+')');
 tx(p['chicken-body'],lean);
 tx(p['chicken-tail'],lean+' rotate('+Math.sin(t/450)*(travel?3:1)+' 38 0)');
 tx(p['chicken-wing'],lean+' rotate('+(travel?Math.sin(phase*2*Math.PI)*(run?9:3):Math.sin(t/570)*1.5)+' -10 -4)');
 tx(p['chicken-head'],lean+' translate(-38 -24) rotate('+(peck?0:travel?Math.sin(phase*2*Math.PI)*4:Math.sin(t/700)*1.2)+')');
 const paths=p['chicken-legs'].querySelectorAll('path');
 [[-8,-14,68],[16,12,72]].forEach(([hx,home,y],i)=>{
  const step=travel?window.UmtoMotion.stride(phase+i*.5,run?.52:.66,run?17:10,run?13:7):{x:0,lift:0};
  // Left-facing bird: the planted foot goes right and the lifted foot swings left.
  window.UmtoHen.drawLeg(paths,i,rot(hx,28),home-step.x,y-step.lift-bob);
 });
 window.UmtoHen.blink(p,t);
 spin(p,'chicken-lower-beak',cluck?Math.pow(Math.max(0,Math.sin(t/95)),2)*24:0,'-28 -15');
};
rigs.ox=(p,r,m,t)=>{tx(p['ox-tail'],'translate(262 128) rotate('+Math.sin(t/250)*8+')');spin(p,'ox-legs-back',s(m,t)*.5,'219 190');spin(p,'ox-legs-front',-s(m,t)*.5,'100 185');};
// The sheep's three canonical SVG parts remain shared with Mission 013.
rigs.sheep=(p,r,m,t)=>{
 const run=m==='run',travel=run||m==='walk',graze=m==='graze',phase=t/(run?580:1250),bob=travel?(run?2.5:.9)*Math.cos(phase*4*Math.PI):.22*Math.sin(t/650);
 const wool=r.querySelector('[data-sheep-body]'),head=r.querySelector('[data-head]'),legs=[...r.querySelectorAll('[data-leg]')];
 const round=x=>Math.round(x*100)/100,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x);
 const put=(el,key,v)=>{if(el)el.setAttribute(key,v);};
 const breath=graze?.78+.22*Math.sin(t/720):0;
 tx(wool,'translate(0 '+round(bob)+')');
 tx(head,'translate(51 '+round(-65+bob+breath*15)+') rotate('+round(graze?breath*72:travel?Math.sin(phase*2*Math.PI)*2:Math.sin(t/750)*1.3)+')');
 const xbase=[-42,35,-31,46],walkOffsets=[.5,.25,0,.75],runOffsets=[.5,0,0,.5];
 legs.forEach((leg,i)=>{
  const far=i<2,duty=run?.48:.66,f=((phase+(run?runOffsets[i]:walkOffsets[i]))%1+1)%1;
  const step=travel?window.UmtoMotion.stride(f,duty,run?13:7,run?11:5):{x:0,lift:0};
  const dx=step.x,gy=(far?-2:0)-step.lift,hip=-31+bob,dy=gy-hip,angle=-Math.atan2(dx,dy)*180/Math.PI,scale=Math.hypot(dx,dy)/32;
  tx(leg,'translate('+xbase[i]+' '+round(hip)+') rotate('+round(angle)+') scale(1 '+round(scale)+')');
  op(leg,far?.86:1);
  // Counter-rotate the articulated hoof so its sole remains level.
  const hoof=leg.querySelector('[data-sheep-hoof]');
  if(hoof)tx(hoof,'translate(0 32) scale(1 '+round(1/scale)+') rotate('+round(-angle)+') translate(0 -32)');
 });
 const eye=head.querySelector('[data-sheep-eye]'),lid=head.querySelector('[data-sheep-lid]'),mouth=head.querySelector('[data-sheep-mouth]');
 const b=smooth(clamp(Math.sin(Math.PI*clamp(((t+850)%4300-4100)/200))));
 op(eye,1-b);op(lid,b);
 const o=m==='talk'?.12+.88*Math.sin(t/135)**2:graze?.15*Math.sin(t/180)**2:0;
 put(mouth,'d',o>.04?'M24 22 Q29 20 34 22 Q29 '+round(23+o*4)+' 24 22Z':'M24 22Q29 25 34 22');put(mouth,'fill',o>.04?'#735b62':'none');
 const ear=2.3*Math.sin(t/550)+(graze?3:0);tx(head.querySelector('[data-sheep-ear-near]'),'rotate('+round(ear)+' 2 -6)');tx(head.querySelector('[data-sheep-ear-far]'),'rotate('+round(-ear*.65)+' 15 -8)');
};
rigs.sun=(p,r,m,t)=>{spin(p,'sun-rays',Math.sin(t/1400)*4,'0 0');blink(p,'sun-eyes','sun-lids',t);spin(p,'sun-mouth',talk(m,t)*4,'0 17');};
rigs.wind=(p,r,m,t)=>{blink(p,'wind-eyes','wind-lids',t);spin(p,'wind-mouth',talk(m,t)*10,'88 15');};
})();

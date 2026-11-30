// Species-specific bat, honey bee and butterfly motion. All wings stay
// registered to the body socket; only the pose and local wing contour change.
(()=>{'use strict';
const n=x=>Number(x.toFixed(3)),xy=(x,y)=>n(x)+' '+n(y),sin=Math.sin,cos=Math.cos,PI=Math.PI;
function batWing(side,mode,t){
 const s=side==='left'?-1:1,fly=mode==='fly',air=fly||mode==='glide',phase=t/730*2*PI;
 const a=fly?-.17-.86*sin(phase):air?-.14:.92+.025*sin(t/700),span=air?(fly?.85+.15*cos(phase-.3):1):.40;
 const c=cos(a),sn=sin(a),bend=fly?sin(phase-.55)*13:0;
 const p=(u,v)=>{const x=u*span,y=v*(air?1:.65)+bend*Math.pow(Math.max(0,u-50)/100,2);return xy(s*(18+c*x-sn*y),-67+sn*x+c*y);};
 return {membrane:'M'+p(0,0)+' C'+p(22,-18)+' '+p(46,-30)+' '+p(72,-29)+' Q'+p(99,-29)+' '+p(126,-14)+' Q'+p(101,-1)+' '+p(95,18)+' Q'+p(77,2)+' '+p(66,34)+' Q'+p(48,17)+' '+p(38,42)+' Q'+p(22,28)+' '+p(8,30)+' L'+p(0,13)+'Z',
 panels:'M'+p(8,3)+' Q'+p(37,-15)+' '+p(72,-23)+' Q'+p(98,-23)+' '+p(118,-14)+' Q'+p(92,-5)+' '+p(94,10)+' Q'+p(75,-1)+' '+p(66,26)+' Q'+p(53,8)+' '+p(39,32)+' Q'+p(24,19)+' '+p(8,23)+'Z',
 bones:'M'+p(0,4)+' Q'+p(31,-16)+' '+p(72,-26)+' M'+p(72,-26)+' Q'+p(100,-24)+' '+p(126,-14)+' M'+p(72,-26)+' Q'+p(93,-7)+' '+p(95,18)+' M'+p(72,-26)+' Q'+p(70,1)+' '+p(66,34)+' M'+p(72,-26)+' Q'+p(49,5)+' '+p(38,42)+' M'+p(0,9)+' Q'+p(9,16)+' '+p(8,30),
 shine:'M'+p(6,1)+' Q'+p(33,-18)+' '+p(64,-22)+' M'+p(76,-21)+' Q'+p(98,-21)+' '+p(117,-15),
 thumb:'M'+p(72,-29)+' Q'+p(76,-39)+' '+p(81,-36)+' Q'+p(83,-32)+' '+p(77,-27)+'Z'};
}
function blink(t,offset){const q=((t+offset)%4100-3920)/180;return q<0||q>1?0:sin(PI*q)**2;}
function pose(species,mode,t){
 const fly=mode==='fly',air=fly||mode==='glide',talk=mode==='talk';
 if(species==='bat')return {air,hang:mode==='hang',bob:air?-13+2.4*cos(t/730*2*PI):.48*sin(t/570),tilt:1.4*sin(t/640),ear:2*sin(t/340),blink:blink(t,700),open:talk?sin(t/105)**2:0,left:batWing('left',mode,t),right:batWing('right',mode,t)};
 if(species==='bee'){
  const phase=t/133*2*PI;
  return {bob:fly?-18+2.1*sin(t/300):.38*sin(t/560),drift:fly?2.7*sin(t/460):0,tilt:fly?2*sin(t/380):.6*sin(t/700),antenna:sin(t/260)*(fly?5:2),leg:fly?2.2*sin(t/220):.8*sin(t/560),blink:blink(t,1000),open:talk?sin(t/93)**2:0,
   wings:Array.from({length:4},(_,i)=>{const near=i>=2,p=phase+(i%2)*.75+(near?.18:0),x=near?-1:7,y=near?-56:-59,sy=fly?.38+.62*(.5+.5*cos(p)):1,a=(near?-11:9)+(i%2?17:-14)+(fly?13*sin(p):0);return {id:'wing-'+i,transform:'translate('+xy(x,y)+') rotate('+n(a)+') scale('+n(near?1:.82)+' '+n(sy)+')',opacity:near?.78:.50};})};
 }
 const rest=mode==='rest',phase=t/360*2*PI;
 return {bob:fly?-13+3.3*sin(t/290):.38*sin(t/630),drift:fly?5*sin(t/470):0,tilt:fly?3.7*sin(t/440):0,antenna:sin(t/350)*(fly?3.5:1.5),blink:blink(t,1300),open:talk?sin(t/107)**2:0,fore:fly?.16+.84*(.5+.5*cos(phase)):rest?.12:.84+.16*(.5+.5*cos(t/780)),hind:fly?.19+.81*(.5+.5*cos(phase-.19)):rest?.17:.87+.13*(.5+.5*cos(t/850)),twist:fly?3*sin(phase-.3):0};
}
function apply(species,parts,root,mode,t){
 const p=pose(species,mode,t),set=(id,k,v)=>{const el=parts[species+'-'+id];if(!el)throw Error('Missing '+species+' part '+id);UmtoMotion.attr(el,k,v);};
 if(species==='bat'){
  set('body-motion','transform','translate(0 '+n(p.bob)+') rotate('+(p.hang?180:0)+' 0 -42)');
  for(const side of ['left','right'])for(const k of ['membrane','panels','bones','shine','thumb'])set(side+'-'+k,'d',p[side][k]);
  set('head','transform','rotate('+n(p.tilt)+' 0 -77)');set('ear-left','transform','rotate('+n(p.ear)+' -13 -88)');set('ear-right','transform','rotate('+n(-p.ear)+' 13 -88)');
  set('feet','transform',p.air?'translate(0 -6) scale(1 .9)':'translate(0 0) scale(1 1)');
 }else if(species==='bee'){
  set('body-motion','transform','translate('+xy(p.drift,p.bob)+') rotate('+n(p.tilt)+' 0 -44)');
  for(const w of p.wings){set(w.id,'transform',w.transform);set(w.id,'opacity',w.opacity);}
  set('antenna-left','transform','rotate('+n(p.antenna)+' -34 -62)');set('antenna-right','transform','rotate('+n(-p.antenna*.7)+' -21 -63)');
  set('legs-near','transform','rotate('+n(p.leg)+' -3 -37)');set('legs-far','transform','rotate('+n(-p.leg)+' 3 -39)');
 }else{
  set('body-motion','transform','translate('+xy(p.drift,p.bob)+') rotate('+n(p.tilt)+' 0 -47)');
  for(const side of ['left','right']){const s=side==='left'?-1:1;set(side+'-fore','transform','translate('+xy(s*4,-54)+') rotate('+n(s*p.twist)+') scale('+n(s*p.fore)+' 1)');set(side+'-hind','transform','translate('+xy(s*4,-45)+') rotate('+n(s*p.twist*.7)+') scale('+n(s*p.hind)+' 1)');set('antenna-'+side,'transform','rotate('+n(s*p.antenna)+' '+xy(s*3,-73)+')');}
 }
 set('eyes','opacity',n(1-p.blink));set('lids','opacity',n(p.blink));set('mouth','opacity',n(UmtoMotion.smooth(p.open/.25)));set('mouth','transform','translate(0 '+n(p.open*.55)+')');
}
for(const species of ['bat','bee','butterfly'])window.UmtoAnimalRigs[species]=(p,r,m,t)=>apply(species,p,r,m,t);
window.UmtoSmallFlyersRig=Object.freeze({pose,apply});
})();

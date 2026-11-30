// Isolated studio preview adapters using existing Little Panth rig geometry.
(()=>{'use strict';
const rigs={};const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),phase=(v,a,b)=>clamp((v-a)/Math.max(1,b-a));
const tx=(n,v)=>n.setAttribute('transform',v),op=(n,v)=>n.setAttribute('opacity',String(Number(v))),path=(n,v)=>n.setAttribute('d',v),transform=tx,opacity=op;
const point=(x,y)=>({x,y}),offset=(p,x,y)=>point(p.x+x,p.y+y),between=(a,b,t)=>point(mix(a.x,b.x,t),mix(a.y,b.y,t)),translate=p=>'translate('+p.x+' '+p.y+')',place=translate,coords=p=>p.x+' '+p.y;
const round=n=>Math.round(n*100)/100,xy=(x,y)=>round(x)+' '+round(y);
const moving=m=>m==='walk'||m==='run',talk=m=>m==='talk',opening=(m,t)=>talk(m)?.22+.76*Math.abs(Math.sin(t*.011)):0,walk=(m,t)=>moving(m)?Math.sin(t*(m==='run'?.013:.006))*(m==='run'?32:19):0;
const pose=(m,t)=>({walk:walk(m,t),head:0,worry:0,angle:0,reach:0,gesture:0}),stub=()=>({setAttribute(){},dataset:{}});
const spin=(p,id,a,pivot,pre='')=>{if(p[id])tx(p[id],pre+' rotate('+a+' '+pivot+')');};
const blink=(p,a,b,t,shift=0)=>{const c=(t+shift)%4200>4050;if(p[a])op(p[a],!c);if(p[b])op(p[b],c);};
function foot(x,walk,reach,front,far,goat,brace=0){
 const sign=front===far?1:-1;
 return {x:x+walk*sign*(goat?.59:1.02)+reach*(front?(goat?18:47):(goat?-11:-27))+brace*(front?17:0),
 y:-(Math.max(0,walk*sign)*.29+reach*(goat?13:25)+brace*(front?28:0))};
}
function limb(p,startX,startY,front,goat,far){
 const w=goat?7:11,x=p.x,y=p.y,k=front?startX-2:startX-8;
 return 'M'+xy(startX-w*1.6,startY)+' C'+xy(startX-w*2,startY+18)+' '+xy(k-w, y-35)+' '+xy(x-w*.7,y-13)+' Q'+xy(x-w,y-3)+' '+xy(x-w*.65,y)+' L'+xy(x+w,y)+' Q'+xy(x+w*1.5,y-4)+' '+xy(x+w*.65,y-11)+' C'+xy(x+w*.15,y-30)+' '+xy(startX+w*1.5,startY+18)+' '+xy(startX+w*1.45,startY)+' Z';
}
function boot(p,w,h){return 'M'+xy(p.x-w*1.7,p.y-h)+' Q'+xy(p.x,p.y-h*.52)+' '+xy(p.x+w*1.7,p.y-h)+' L'+xy(p.x+w*2,p.y+3)+' H'+round(p.x-w*2)+' Z';}
function bendHead(angle,px,py,x,y){const t=angle*Math.PI/180;return {x:px+x*Math.cos(t)-y*Math.sin(t),y:py+x*Math.sin(t)+y*Math.cos(t)};}
function drawFox(p,f,ms,still,ft,opening){
 const set=(id,d)=>p[id].setAttribute('d',d);
 const fw=f.walk,fr=f.reach||0;
 const fH=f.head-fr*7+(ft&&!still?Math.sin(ms/300)*2:0);
 const fn=foot(58,fw,fr,true,false,false),rn=foot(-77,fw,fr,false,false,false);
 const ff=foot(34,fw,fr,true,true,false),rf=foot(-53,fw,fr,false,true,false);
 const fh=bendHead(fH,42,-124,-17,8),fc=bendHead(fH,42,-124,33,22);
 const fd='M-103 -90 C-108 -121 -85 -139 -52 -136 C-19 -132 0 -132 '+xy(fh.x-8,fh.y-12)+' Q'+xy(fh.x,fh.y-18)+' '+xy(fh.x+9,fh.y-11)+' C'+xy(fc.x+4,fc.y-20)+' '+xy(fc.x+12,fc.y-7)+' '+xy(fc.x+1,fc.y+4)+' C'+xy(80,-83)+' '+xy(fn.x+12,fn.y-40)+' '+xy(fn.x+8,fn.y-13)+' Q'+xy(fn.x+23,fn.y-5)+' '+xy(fn.x+16,fn.y)+' L'+xy(fn.x-8,fn.y)+' Q'+xy(fn.x-13,fn.y-2)+' '+xy(fn.x-12,fn.y-14)+' C'+xy(fn.x-9,fn.y-34)+' 36 -50 30 -68 C6 -58 -24 -59 -49 -70 C-52 -52 '+xy(rn.x-4,rn.y-37)+' '+xy(rn.x-8,rn.y-15)+' Q'+xy(rn.x+9,rn.y-7)+' '+xy(rn.x+12,rn.y)+' L'+xy(rn.x-12,rn.y)+' Q'+xy(rn.x-20,rn.y-4)+' '+xy(rn.x-20,rn.y-15)+' C'+xy(rn.x-19,rn.y-35)+' -79 -60 -83 -71 Q-104 -76 -103 -90Z';
 set('fox-body',fd);set('fox-clip-shape',fd);
 set('fox-front-far',limb(ff,30,-100,true,false,true));set('fox-rear-far',limb(rf,-65,-87,false,false,true));
 set('fox-far-paws',boot(ff,9,29)+boot(rf,9,29));
 set('fox-near-paws',boot(fn,12,40)+boot(rn,13,36));
 set('fox-leg-shade','M-89 -98Q-66 -82 -68 -61Q-81 -73 -89 -98Z M41 -98Q58 -86 48 -68Q52 -88 41 -98Z');
 tx(p['fox-head'],'translate(42 -124) rotate('+fH+')');
 tx(p['fox-tail'],'rotate('+((still?0:Math.sin(ms/430)*4)+fw*.14+fr*17)+' -83 -89)');
 tx(p['fox-ears'],'rotate('+(-7*f.worry)+' -6 -44)');
 tx(p['fox-brow'],'rotate('+(13*f.worry)+' 39 -31)');
 tx(p['fox-pupil'],'translate(0 '+(f.head>10?1.3:f.head<0?-1.3:0)+')');
 tx(p['fox-jaw'],'rotate('+(ft?opening*6:0)+' 33 12)');
 tx(p['fox-mouth'],'translate(0 12) scale(1 '+(.22+opening*.8)+') translate(0 -12)');op(p['fox-mouth'],ft?1:0);
 const fb=!still&&(ms+420)%3770>3630;op(p['fox-eye'],fb?0:1);op(p['fox-lid'],fb?1:0);

}

function drawCat(p,c,ms,still,talking,opening){
 const set=(id,d)=>p[id].setAttribute('d',d);
 const w=c.walk,r=c.reach,head=c.head+(talking&&!still?Math.sin(ms/310)*1.8:0);
 const fn=foot(43,w,r,true,false,false),rn=foot(-55,w,r,false,false,false),ff=foot(28,w,r,true,true,false),rf=foot(-36,w,r,false,true,false);
 const h=bendHead(head,34,-106,-19,13),m=bendHead(head,34,-106,20,18);
 const d='M-78 -75C-82 -99 -61 -115 -34 -111Q-12 -106 7 -109C'+xy(h.x-12,h.y-5)+' '+xy(h.x-9,h.y-21)+' '+xy(h.x+3,h.y-22)+' Q'+xy(m.x+2,m.y-18)+' '+xy(m.x,m.y+1)+' C'+xy(m.x+10,m.y+20)+' '+xy(fn.x+6,fn.y-33)+' '+xy(fn.x+7,fn.y-10)+' Q'+xy(fn.x+17,fn.y-5)+' '+xy(fn.x+11,fn.y)+' L'+xy(fn.x-8,fn.y)+' Q'+xy(fn.x-12,fn.y-3)+' '+xy(fn.x-10,fn.y-12)+' C'+xy(fn.x-10,fn.y-29)+' 24 -40 20 -49 Q-6 -39 -32 -52 C-31 -34 '+xy(rn.x-2,rn.y-29)+' '+xy(rn.x-6,rn.y-12)+' Q'+xy(rn.x+9,rn.y-5)+' '+xy(rn.x+9,rn.y)+' L'+xy(rn.x-10,rn.y)+' Q'+xy(rn.x-16,rn.y-4)+' '+xy(rn.x-14,rn.y-13)+' C'+xy(rn.x-14,rn.y-32)+' -65 -44 -64 -56 Q-77 -61 -78 -75Z';
 set('cat-body',d);set('cat-clip-shape',d);set('cat-rear-far',limb(rf,-45,-66,false,false,true));set('cat-front-far',limb(ff,25,-81,true,false,true));set('cat-paws',boot(fn,9,12)+boot(rn,10,12));
 const sway=still?0:Math.sin(ms/420)*11+w*.2;
 // Use an independent, overlapping tail-tip curve; the silhouette stays rounded.
 set('cat-tail','M-71 -83 C-111 -67 -141 -88 -138 -124 C-136 -145 '+xy(-118+sway,-158)+' '+xy(-107+sway,-147));
 set('cat-tail-tip','M'+xy(-118+sway*.6,-150)+' Q'+xy(-111+sway,-155)+' '+xy(-107+sway,-147));
 tx(p['cat-head'],'translate(34 -106) rotate('+head+')');
 tx(p['cat-brows'],'rotate('+(c.worry*9)+' 3 -30)');
 tx(p['cat-pupils'],'translate('+(c.head<0?1:0)+' '+(c.head<0?-1:1)+')');
 const blink=!still&&(ms+1100)%4150>4000;
 op(p['cat-eye'],blink?0:1);op(p['cat-lids'],blink?1:0);
 p['cat-mouth'].setAttribute('ry',talking?String(1+opening*3.5):'1');op(p['cat-mouth'],talking?1:0);
}
function drawGoat(p,g,ms,still,gt,opening,r){const set=(id,d)=>p[id].setAttribute('d',d);
 const gw=g.walk,gr=g.reach||0,br=clamp(g.angle/38);
 const gh=g.head+(gt&&!still?Math.sin(ms/340)*1.5:0);
 const gn=foot(47,gw,gr,true,false,true,br),grn=foot(-47,gw,gr,false,false,true);
 const gf=foot(29,gw,gr,true,true,true,br),grf=foot(-30,gw,gr,false,true,true);
 // A flexible neck joins the moving head and body; its endpoints rotate with the head.
 const n=bendHead(gh,26,-74,1,9),m=bendHead(gh,26,-74,34,23);
 const gd='M-81 -65 C-83 -84 -66 -95 -44 -93 Q-14 -87 7 -92 C'+xy(n.x-16,n.y-4)+' '+xy(n.x-10,n.y-21)+' '+xy(n.x+1,n.y-18)+' Q'+xy(n.x+23,n.y-13)+' '+xy(m.x,m.y-9)+' C'+xy(m.x+5,m.y+3)+' 64 -48 '+xy(gn.x+8,gn.y-24)+' C'+xy(gn.x+5,gn.y-13)+' '+xy(gn.x+10,gn.y-9)+' '+xy(gn.x+11,gn.y-2)+' Q'+xy(gn.x+10,gn.y)+' '+xy(gn.x+6,gn.y)+' L'+xy(gn.x-7,gn.y)+' Q'+xy(gn.x-10,gn.y-4)+' '+xy(gn.x-9,gn.y-11)+' C'+xy(gn.x-10,gn.y-29)+' 28 -40 24 -47 Q-5 -35 -29 -47 C-30 -33 '+xy(grn.x-1,grn.y-25)+' '+xy(grn.x-4,grn.y-12)+' Q'+xy(grn.x+9,grn.y-6)+' '+xy(grn.x+8,grn.y)+' L'+xy(grn.x-9,grn.y)+' Q'+xy(grn.x-14,grn.y-3)+' '+xy(grn.x-14,grn.y-12)+' C'+xy(grn.x-17,grn.y-30)+' -58 -47 -62 -50 Q-78 -52 -81 -65Z';
 set('goat-body',gd);set('goat-clip-shape',gd);
 set('goat-far-front',limb(gf,32,-48,true,true,true));set('goat-far-back',limb(grf,-38,-51,false,true,true));
 set('goat-far-hooves',boot(gf,6,10)+boot(grf,6,10));set('goat-near-hooves',boot(gn,7,11)+boot(grn,7,11));
 set('goat-hoof-splits','M'+xy(gn.x+1,gn.y-7)+' L'+xy(gn.x+1,gn.y)+' M'+xy(grn.x+1,grn.y-7)+' L'+xy(grn.x+1,grn.y));
 set('goat-leg-shade','M-69 -67Q-50 -59 -52 -47Q-61 -55 -69 -67Z M33 -71Q42 -54 33 -40Q36 -59 33 -71Z');
 const c1=bendHead(gh,26,-74,0,24),c2=bendHead(gh,26,-74,35,27);
 set('goat-collar-band','M'+xy(c1.x,c1.y)+' Q'+xy((c1.x+c2.x)/2,(c1.y+c2.y)/2+12)+' '+xy(c2.x,c2.y)+' L'+xy(c2.x,c2.y+6)+' Q'+xy((c1.x+c2.x)/2,(c1.y+c2.y)/2+18)+' '+xy(c1.x,c1.y+6)+' Z');
 tx(p['goat-bell-pendant'],'translate('+round((c1.x+c2.x)/2-44)+' '+round((c1.y+c2.y)/2+13+48)+') rotate('+round(still?0:gw*.15)+' 44 -48)');
 tx(p['goat-ear-near'],'rotate('+(-9*g.worry+(still?0:Math.sin(ms/870)*1.5))+' 15 -16)');
 tx(p['goat-ear-far'],'rotate('+(5*g.worry)+' 39 -24)');
 tx(p['goat-brow'],'rotate('+(-15*g.worry)+' 40 -23)');
 const gaze=g.head>10?1:g.head<0?-1:0;
 tx(p['goat-pupil'],'translate(0 '+gaze+')');tx(p['goat-glint'],'translate(0 '+gaze+')');
 tx(p['goat-jaw'],'rotate('+(gt?opening*5:0)+' 48 25)');
 p['goat-mouth'].setAttribute('ry',gt?String(1+opening*3.2):'1');op(p['goat-mouth'],gt?1:0);
 const gb=!still&&(ms+1520)%3970>3830;
 for(const id of ['goat-eye','goat-pupil','goat-glint'])op(p[id],gb?0:1);
 op(p['goat-lid'],gb?1:0);
 tx(r.querySelector('[data-head]'),'translate(26 -74) rotate('+gh+')');tx(r.querySelector('[data-tail]'),'rotate('+Math.sin(ms/410)*3.3+' -67 -68)');}
rigs.fox=(p,r,m,t)=>drawFox(p,pose(m,t),t,false,talk(m),opening(m,t));
rigs.sharedFox=(p,r,m,t)=>window.LittlePanthFox.draw(p,pose(m,t),t,false,talk(m),opening(m,t));
rigs.cat=(p,r,m,t)=>drawCat(p,pose(m,t),t,false,talk(m),opening(m,t));
rigs.goat=(p,r,m,t)=>drawGoat(p,pose(m,t),t,false,talk(m),opening(m,t),r);
function drawAnt(p,a,ms,still,talk,opening,carry){
 for(const far of [true,false])for(let i=0;i<3;i++){const sx=-56+i*33,sy=-42-i*3,step=a.walk*(i%2?1:-1)*(far?-1:1),x=sx+(i-1)*17+step,y=-Math.max(0,step)*.28;path(p['ant-'+(far?'far':'near')+'-'+i],'M'+xy(sx,sy)+' C'+xy(sx-8,sy+12)+' '+xy(x-9,y-23)+' '+xy(x,y-6)+' Q'+xy(x+7,y-1)+' '+xy(x+14,y-1));}
 const tilt=a.head+(talk&&!still?Math.sin(ms/310)*2:0);tx(p['ant-head'],'translate(47 -69) rotate('+tilt+')');
 tx(p['ant-antennae'],'rotate('+(still?0:Math.sin(ms/370)*4)+' 7 -43)');tx(p['ant-brow'],'rotate('+(a.worry*9)+' 25 -30)');
 const blink=!still&&(ms+320)%3970>3820;op(p['ant-eye'],blink?0:1);op(p['ant-lid'],blink?1:0);
 p['ant-mouth'].setAttribute('ry',talk?String(1+opening*3.3):'1');op(p['ant-mouth'],talk?1:0);
 const handY=carry?-40:-13-a.gesture*32;path(p['ant-carry-arm'],'M25 -54 Q49 -40 61 '+(handY+8)+' Q76 '+handY+' 83 '+handY);
 op(p['carried-grain'],carry?1:0);op(p['ant-carry-arm'],carry||a.gesture>0?1:0);p.ant.dataset.carrying=String(carry);
}
function drawHopper(p,a,ms,still,talk,opening){
 const w=a.walk,r=a.reach,hx=-73-w*.6-r*28,hy=-Math.max(0,-w)*.22-r*12,fx=38+w*.75+r*28,fy=-Math.max(0,w)*.25-r*16;
 path(p['hopper-far-leg'],'M-57 -78Q-76 -71 -61 -48C-48 -32 '+xy(hx+25,hy-22)+' '+xy(hx+24,hy-5)+' Q'+xy(hx+37,hy)+' '+xy(hx+43,hy)+' L'+xy(hx+16,hy)+' C'+xy(hx+7,hy-5)+' -86 -33 -84 -55Q-85 -72 -57 -78Z');
 path(p['hopper-hind-leg'],'M-37 -80C-59 -101 -91 -113 -112 -105C-122 -99 -111 -89 -96 -76L-72 -55Q-59 -30 '+xy(hx-3,hy-9)+' Q'+xy(hx-11,hy-3)+' '+xy(hx-2,hy)+' L'+xy(hx+22,hy)+' Q'+xy(hx+30,hy-6)+' '+xy(hx+18,hy-9)+' L-39 -42Q-15 -61 -37 -80Z');
 path(p['hopper-far-feet'],'M24 -63 Q31 -29 '+xy(fx-17,fy-3)+' L'+xy(fx-4,fy-3));path(p['hopper-front-feet'],'M42 -61 Q36 -31 '+xy(fx,fy-4)+' Q'+xy(fx+7,fy)+' '+xy(fx+19,fy)+' M15 -53 Q18 -24 '+xy(fx-18,fy-2)+' L'+xy(fx-5,fy-2));
 const tilt=a.head+(talk&&!still?Math.sin(ms/300)*2:0);tx(p['hopper-head'],'translate(52 -91) rotate('+tilt+')');
 tx(p['hopper-antennae'],'rotate('+((still?0:Math.sin(ms/380)*3)+a.worry*7)+' 4 -43)');tx(p['hopper-brow'],'rotate('+(-a.worry*13)+' 25 -30)');tx(p['hopper-wing'],'rotate('+((still?0:Math.sin(ms/230)*1.1)+r*8)+' -35 -86)');
 const blink=!still&&(ms+1260)%4120>3980;op(p['hopper-eye'],blink?0:1);op(p['hopper-lid'],blink?1:0);
 p['hopper-mouth'].setAttribute('ry',talk?String(1+opening*3.5):'1');op(p['hopper-mouth'],talk?1:0);
}
rigs.ant=(p,r,m,t)=>drawAnt(p,pose(m,t),t,false,talk(m),opening(m,t),false);
rigs.hopper=(p,r,m,t)=>drawHopper(p,pose(m,t),t,false,talk(m),opening(m,t));
{
  const mouseFeet = [
    { id: 'back', hip: { x: -31, y: -24 }, home: -32, phase: 0, width: 7.5 },
    { id: 'front', hip: { x: 32, y: -25 }, home: 35, phase: .5, width: 6 },
    { id: 'back-far', hip: { x: -17, y: -21 }, home: -20, phase: .5, width: 5 },
    { id: 'front-far', hip: { x: 36, y: -24 }, home: 27, phase: 0, width: 4.5 }
  ];
  const catFeet = [
    { id: 'back', home: -55, phase: 0 },
    { id: 'front', home: 43, phase: .5 },
    { id: 'back-far', home: -36, phase: .5 },
    { id: 'front-far', home: 28, phase: 0 }
  ];
  function pawTargets(actor, feet, strideLength, sole, lift) {
    const movement = actor.motion;
    const steps = Math.max(1, Math.ceil(movement.total / (strideLength * (actor.gaitScale ?? actor.scale))));
    const stride = movement.total / steps;
    const progress = movement.total ? Math.min(steps, movement.distance / stride) : 0;
    const root = { x: actor.x, y: actor.y - sole * actor.scale };
    return feet.map(foot => {
      const cycle = Math.floor(progress + foot.phase + 1e-9);
      const u = clamp(progress + foot.phase - cycle);
      const swing = u > .68 ? (u - .68) / .32 : 0;
      const placement = (cycle + ease(swing)) * stride;
      const world = { x: movement.origin + movement.direction * placement + actor.facing * foot.home * actor.scale,
        y: actor.y - Math.sin(swing * Math.PI) * lift };
      return { ...foot, world, stance: swing === 0,
        local: { x: (world.x - root.x) / (actor.facing * actor.scale), y: (world.y - root.y) / actor.scale } };
    });
  }

  function mouseLeg(foot) {
    const ankle = { x: foot.local.x, y: foot.local.y - 4 }, hip = foot.hip;
    const knee = { x: mix(hip.x, ankle.x, .5) + (foot.id.startsWith('back') ? -3 : 2),
      y: mix(hip.y, ankle.y, .55) }, w = foot.width;
    return 'M' + xy(hip.x - w, hip.y) + 'Q' + xy(hip.x, hip.y - 5) + ' ' + xy(hip.x + w, hip.y) +
      'C' + xy(knee.x + w, knee.y - 3) + ' ' + xy(ankle.x + 4, ankle.y - 5) + ' ' + xy(ankle.x + 4, ankle.y) +
      'Q' + xy(ankle.x, ankle.y + 3) + ' ' + xy(ankle.x - 4, ankle.y) +
      'C' + xy(ankle.x - 4, ankle.y - 5) + ' ' + xy(knee.x - w, knee.y) + ' ' + xy(hip.x - w, hip.y) + 'Z';
  }

  function drawMouse(p, mouse, state, talking, opening, reduced) {
    const root = p['mouse-' + mouse.id], scale = mouse.scale;
    tx(root, 'translate(' + xy(mouse.x, mouse.y - 8 * scale) + ') scale(' + xy(mouse.facing * scale, scale) + ')');
    opacity(root, mouse.visibility ?? 1);
    opacity(p[mouse.id + '-shadow'], mouse.visibility ?? 1);
    // Explicitly hide every body part and shadow after entry; reset on seek.
    root.setAttribute('visibility', mouse.insideHole ? 'hidden' : 'visible');
    p[mouse.id + '-shadow'].setAttribute('visibility', mouse.insideHole ? 'hidden' : 'visible');
    const feet = pawTargets(mouse, mouseFeet, mouse.running ? 48 : 40, 8, mouse.running ? 9 : 4.6);
    for (const foot of feet) {
      if (foot.id === 'front' && mouse.gesture > 0) {
        foot.local.x = mix(foot.local.x, 40, mouse.gesture);
        foot.local.y = mix(foot.local.y, -12, mouse.gesture);
        foot.stance = false;
      }
      if (foot.id === 'front' && mouse.id === 'young' && state.bell.reach > 0) {
        const target = { x: (state.bell.point.x - mouse.x) / (mouse.facing * scale) - 17,
          y: (state.bell.point.y - (mouse.y - 8 * scale)) / scale + 1 };
        foot.local.x = mix(foot.local.x, target.x, state.bell.reach);
        foot.local.y = mix(foot.local.y, target.y, state.bell.reach);
        foot.stance = false;
      }
      foot.world = { x: mouse.x + mouse.facing * scale * foot.local.x,
        y: mouse.y - 8 * scale + scale * foot.local.y };
      const node = p[mouse.id + '-' + foot.id + '-foot'];
      tx(node, 'translate(' + xy(foot.local.x, foot.local.y) + ')');
      node.dataset.stance = String(foot.stance);
      node.dataset.bellContact = String(mouse.id === 'young' && foot.id === 'front' && state.bell.contact);
      path(p[mouse.id + '-' + foot.id + '-leg'], mouseLeg(foot));
    }
    const tailMotion = reduced || state.held ? 0 : mouse.motion.moving ? Math.sin(mouse.motion.distance / 17) * 2.3 : 0;
    tx(p[mouse.id + '-tail'], 'rotate(' + tailMotion + ' -40 -19)');
    const nod = talking && !reduced ? Math.sin(state.time / 320) * 1.1 : 0;
    tx(p[mouse.id + '-head'], 'rotate(' + (mouse.head + nod) + ' 24 -41)');
    const blink = !reduced && !state.held && (state.time + mouse.x * 9) % 4700 > 4550;
    opacity(p[mouse.id + '-eye'], blink ? 0 : 1);
    opacity(p[mouse.id + '-lid'], blink ? 1 : 0);
    path(p[mouse.id + '-mouth'], talking ? 'M61-28q8 ' + (6 + opening * 10).toFixed(2) + ' 16-3' : 'M61-28q8 6 16-3');
    Object.assign(root.dataset, { speaking: String(talking), facing: String(mouse.facing),
      moving: String(mouse.motion.moving), x: String(mouse.x), y: String(mouse.y),
      mouseSurface: mouse.visibility === 0 ? 'inside-hole' : 'ground', mouseDistance: mouse.motion.distance.toFixed(3) });
    p[mouse.id + '-shadow'].setAttribute('cx', String(mouse.x));
    p[mouse.id + '-shadow'].setAttribute('cy', String(mouse.y + 2));
    p[mouse.id + '-shadow'].setAttribute('rx', String(52 * scale));
    return feet.map(foot => ({ id: foot.id, ...foot.world, supportY: mouse.y, stance: foot.stance }));
  }

  function limb(paw, startX, startY, front) {
    const w = 11, x = paw.x, y = paw.y, knee = front ? startX - 2 : startX - 8;
    return 'M' + xy(startX - w * 1.6, startY) + 'C' + xy(startX - w * 2, startY + 18) + ' ' + xy(knee - w, y - 35) + ' ' + xy(x - w * .7, y - 13) +
      'Q' + xy(x - w, y - 3) + ' ' + xy(x - w * .65, y) + 'L' + xy(x + w, y) +
      'Q' + xy(x + w * 1.5, y - 4) + ' ' + xy(x + w * .65, y - 11) +
      'C' + xy(x + w * .15, y - 30) + ' ' + xy(startX + w * 1.5, startY + 18) + ' ' + xy(startX + w * 1.45, startY) + 'Z';
  }
  function boot(paw, width, height) {
    return 'M' + xy(paw.x - width * 1.7, paw.y - height) + 'Q' + xy(paw.x, paw.y - height * .52) + ' ' + xy(paw.x + width * 1.7, paw.y - height) +
      'L' + xy(paw.x + width * 2, paw.y + 3) + 'H' + (paw.x - width * 2).toFixed(3) + 'Z';
  }
  function bendHead(angle, px, py, x, y) {
    const radians = angle * Math.PI / 180;
    return { x: px + x * Math.cos(radians) - y * Math.sin(radians), y: py + x * Math.sin(radians) + y * Math.cos(radians) };
  }

  function drawCat(p, cat, state, reduced) {
    tx(p.cat, 'translate(' + xy(cat.x, cat.y) + ') scale(' + xy(cat.facing * cat.scale, cat.scale) + ')');
    const feet = pawTargets(cat, catFeet, 48, 0, 7);
    const paws = Object.fromEntries(feet.map(foot => [foot.id, foot.local]));
    const fn = paws.front, rn = paws.back, ff = paws['front-far'], rf = paws['back-far'];
    const h = bendHead(cat.head, 34, -106, -19, 13), m = bendHead(cat.head, 34, -106, 20, 18);
    const d = 'M-78-75C-82-99-61-115-34-111Q-12-106 7-109C' + xy(h.x - 12, h.y - 5) + ' ' + xy(h.x - 9, h.y - 21) + ' ' + xy(h.x + 3, h.y - 22) +
      'Q' + xy(m.x + 2, m.y - 18) + ' ' + xy(m.x, m.y + 1) + 'C' + xy(m.x + 10, m.y + 20) + ' ' + xy(fn.x + 6, fn.y - 33) + ' ' + xy(fn.x + 7, fn.y - 10) +
      'Q' + xy(fn.x + 17, fn.y - 5) + ' ' + xy(fn.x + 11, fn.y) + 'L' + xy(fn.x - 8, fn.y) +
      'Q' + xy(fn.x - 12, fn.y - 3) + ' ' + xy(fn.x - 10, fn.y - 12) + 'C' + xy(fn.x - 10, fn.y - 29) + ' 24-40 20-49Q-6-39-32-52C-31-34 ' + xy(rn.x - 2, rn.y - 29) + ' ' + xy(rn.x - 6, rn.y - 12) +
      'Q' + xy(rn.x + 9, rn.y - 5) + ' ' + xy(rn.x + 9, rn.y) + 'L' + xy(rn.x - 10, rn.y) +
      'Q' + xy(rn.x - 16, rn.y - 4) + ' ' + xy(rn.x - 14, rn.y - 13) + 'C' + xy(rn.x - 14, rn.y - 32) + ' -65-44-64-56Q-77-61-78-75Z';
    path(p['cat-body'], d); path(p['cat-clip-shape'], d);
    path(p['cat-rear-far'], limb(rf, -45, -66, false));
    path(p['cat-front-far'], limb(ff, 25, -81, true));
    path(p['cat-paws'], boot(fn, 9, 12) + boot(rn, 10, 12));
    for (const foot of feet) {
      const node = p['cat-' + foot.id + '-foot'];
      tx(node, 'translate(' + xy(foot.local.x, foot.local.y) + ')');
      node.dataset.stance = String(foot.stance);
    }
    const sway = reduced || !cat.motion.moving ? 0 : Math.sin(cat.motion.distance / 31) * 7;
    path(p['cat-tail'], 'M-71-83C-111-67-141-88-138-124C-136-145 ' + xy(-118 + sway, -158) + ' ' + xy(-107 + sway, -147));
    path(p['cat-tail-tip'], 'M' + xy(-118 + sway * .6, -150) + 'Q' + xy(-111 + sway, -155) + ' ' + xy(-107 + sway, -147));
    tx(p['cat-head'], 'translate(34 -106) rotate(' + cat.head + ')');
    tx(p['cat-pupils'], 'translate(0 1)');
    const blink = !reduced && !state.held && (state.time + 1100) % 4150 > 4000;
    opacity(p['cat-eye'], blink ? 0 : 1); opacity(p['cat-lids'], blink ? 1 : 0);
    opacity(p['cat-mouth'], 0);
    Object.assign(p.cat.dataset, { speaking: 'false', facing: String(cat.facing), moving: String(cat.motion.moving),
      x: String(cat.x), y: String(cat.y), location: 'courtyard' });
    p['cat-shadow'].setAttribute('cx', String(cat.x));
    return feet.map(foot => ({ id: foot.id, ...foot.world, supportY: cat.y, stance: foot.stance }));
  }
function gait(m,t){const distance=moving(m)?t*(m==='run'?.16:.075)%480:0;return {x:distance,y:0,scale:1,facing:1,head:0,gesture:0,visibility:1,running:m==='run',motion:{origin:0,direction:1,distance,total:480,moving:moving(m)}};}
rigs.mouse35=(p,r,m,t)=>{const name=r.id.replace('mouse-','');drawMouse({...p,[name+'-shadow']:stub()},{...gait(m,t),id:name},{time:t,held:false,bell:{reach:0,contact:false}},talk(m),opening(m,t),false);tx(r,'translate(0 -8)');};
rigs.mouse6=(p,r,m,t)=>{
 const run=m==='run',travel=moving(m),phase=t/(run?480:920),bob=travel?(run?1.7:.6)*Math.cos(phase*4*Math.PI):.3*Math.sin(t/650);
 tx(r,'translate(0 '+round(bob-8)+')');
 for(const foot of mouseFeet){
  const offsets=run?foot.phase:({'back':0,'front-far':.75,'back-far':.5,'front':.25}[foot.id]);
  const step=travel?window.UmtoMotion.stride(phase+offsets,run?.46:.65,run?11:6,run?9:4.6):{x:0,lift:0,stance:true};
  const pose={...foot,local:{x:foot.home+step.x,y:8-bob-step.lift}};
  tx(p['mouse-'+foot.id+'-foot'],'translate('+xy(pose.local.x,pose.local.y)+')');
  path(p['mouse-'+foot.id+'-leg'],mouseLeg(pose));
 }
 tx(p['mouse-tail'],'rotate('+round(Math.sin(t/290)*(travel?4:1.6))+' -40 -19)');
 tx(p['mouse-head'],'rotate('+round(Math.sin(t/650)*1.5+(travel?Math.sin(phase*2*Math.PI)*1.2:0))+' 24 -41)');
 const b=(t+720)%4300,blink=b>4100?Math.sin(Math.PI*(b-4100)/200)**2:0;
 op(p['mouse-eye'],1-blink);op(p['mouse-lid'],blink);
 path(p['mouse-mouth'],'M61-28q8 '+round(6+opening(m,t)*10)+' 16-3');
};
rigs.cat35=(p,r,m,t)=>{drawCat({...p,'cat-shadow':stub()},gait(m,t),{time:t,held:false},false);r.removeAttribute('transform');};
}
{
  const scale = 1.16;
  const stride = 96;
  const headPivot = point(-48, -160);
  const trunkBase = point(-104, -145);
  const trunkTangent = point(-.20, .98);
  const legs = [
    { id: 'hind-far', x: 124, hip: -145, width: 23, phase: .5, bend: -8 },
    { id: 'front-far', x: -19, hip: -159, width: 22, phase: .74, bend: 7 },
    { id: 'hind-near', x: 151, hip: -166, width: 29, phase: 0, bend: -10 },
    { id: 'front-near', x: 9, hip: -171, width: 28, phase: .24, bend: 8 }
  ];
  function trunkRest(elephant, ms, still) {
    const gait = elephant.gait;
    const step = !still && gait ? Math.sin(gait.distance * Math.PI * 2 / stride - .52) * gait.weight : 0;
    return offset(elephant, -164 + (still ? 0 : Math.sin(ms / 660) * 6 + step * 13),
      -86 + (still ? 0 : Math.sin(ms / 440) * 4.5 + step * 6.5));
  }
  function rotateAround(p, angle, pivot) {
    const radians = angle * Math.PI / 180;
    const x = p.x - pivot.x;
    const y = p.y - pivot.y;
    return offset(pivot, x * Math.cos(radians) - y * Math.sin(radians), x * Math.sin(radians) + y * Math.cos(radians));
  }

  function smoothEdge(points) {
    return points.slice(1).map((to, index) => {
      const from = points[index];
      const before = points[index - 1] ?? from;
      const after = points[index + 2] ?? to;
      const controlA = offset(from, (to.x - before.x) / 6, (to.y - before.y) / 6);
      const controlB = offset(to, (from.x - after.x) / 6, (from.y - after.y) / 6);
      return 'C' + coords(controlA) + ' ' + coords(controlB) + ' ' + coords(to);
    }).join('');
  }
const methods={
    paintLeg(leg, gait, hip, still) {
      const node = this.parts['elephant-' + leg.id];
      const travelled = gait && !still ? gait.distance / stride : 0;
      const step = (travelled + leg.phase) % 1;
      // The stance foot moves back in local space by exactly the root's travel.
      const swing = phase(step, .68, 1);
      const direction = gait?.direction ?? 1;
      const weight = still ? 0 : gait?.weight ?? 0;
      const lift = Math.sin(Math.PI * swing) ** 2 * weight;
      const foot = point(leg.x + direction * stride * (.34 - step + ease(swing)) * weight, -19 * lift);
      const kneeX = mix(hip.x, foot.x, .56) + leg.bend * (1 + lift);
      const kneeY = mix(hip.y, foot.y, .56);
      const top = leg.width * 1.03;
      const width = leg.width;
      const x = foot.x;
      const y = foot.y;
      const contour = 'M' + coords(offset(hip, -top, 0)) +
        'Q' + coords(point(kneeX - width * .8, kneeY - 13)) + ' ' + coords(point(kneeX - width * .82, kneeY)) +
        'Q' + coords(point(x - width * .69, y - 31)) + ' ' + coords(point(x - width, y - 9)) +
        'Q' + coords(point(x - width - 2, y + 2)) + ' ' + coords(point(x - width * .76, y + 2)) +
        'Q' + coords(point(x, y + 5)) + ' ' + coords(point(x + width * .81, y + 2)) +
        'Q' + coords(point(x + width + 3, y + 1)) + ' ' + coords(point(x + width * .93, y - 12)) +
        'Q' + coords(point(x + width * .63, y - 30)) + ' ' + coords(point(kneeX + width * .83, kneeY)) +
        'Q' + coords(point(kneeX + width * .96, kneeY - 21)) + ' ' + coords(offset(hip, top, 0)) +
        'Q' + coords(offset(hip, 0, -21)) + ' ' + coords(offset(hip, -top, 0)) + 'Z';
      node.querySelector('[data-leg-fill]').setAttribute('d', contour);
      const outline=node.querySelector('[data-leg-edge]');
      if(outline)outline.setAttribute('d',contour.slice(0,contour.lastIndexOf('Q')));
      const toes = [-.55, -.04, .45].map((fraction, index) =>
        'M' + coords(offset(foot, width * fraction, -1)) + 'q-1 ' + (-8-index%2*2) + ' 4 ' + (-8-index%2*2));
      node.querySelector('[data-leg-toes]').setAttribute('d', toes.join(''));
      const creases=node.querySelector('[data-leg-creases]');
      if(creases)creases.setAttribute('d','M'+coords(point(kneeX-width*.48,kneeY+3))+'Q'+coords(point(kneeX,kneeY+7))+' '+coords(point(kneeX+width*.46,kneeY+2))+' M'+coords(point(x-width*.44,y-23))+'Q'+coords(point(x,y-19))+' '+coords(point(x+width*.45,y-23)));
    },
    paintElephant(state, ms, mouth, still) {
      const p = this.parts;
      const pose = state.elephant;
      const gait = pose.gait;
      const cycle = (gait?.distance ?? 0) * Math.PI * 2 / stride;
      const weight = still ? 0 : gait?.weight ?? 0;
      const sway = Math.sin(cycle) * weight;
      const breath = still ? 0 : Math.sin(ms / 720) * 1.7;
      const bob = breath*.6 + Math.sin(cycle * 2 - .6) * weight * 2.0;
      const pitch = -.85 * sway;
      const bodyPivot = point(63, -157);
      transform(p.elephant, translate(pose) + ' scale(' + scale + ')');
      transform(p['elephant-shadow'], translate(offset(pose, 34, 2)));
      transform(p['elephant-torso'], translate(point(0, bob)) + ' rotate(' + pitch + ' ' + coords(bodyPivot) + ')');
      for (const leg of legs) {
        const hip = rotateAround(point(leg.x, leg.hip), pitch, bodyPivot);
        this.paintLeg(leg, gait, offset(hip, 0, bob), still);
      }
      const swing = still ? 0 : Math.sin(ms / 405) * 5.8 + 6.8 * sway;
      transform(p['elephant-tail'], translate(point(0, bob)) + ' rotate(' + (swing + pitch) + ' 178 -190)');
      const nod = -10 * state.reach + 2.15 * sway + (still ? 0 : Math.sin(ms / 560) * 1.25);
      const headShift = point(-6 * state.reach + sway * 2.2, bob + 9 * state.reach + .7 * mouth);
      transform(p['elephant-face'], translate(headShift) + ' rotate(' + nod + ' ' + coords(headPivot) + ')');
      transform(p['elephant-ear-pivot'], 'rotate(' + (swing * .62 + mouth * 1.9 - nod * .18) + ' -43 -202)');
      if(p['elephant-ear-far']) transform(p['elephant-ear-far'], 'rotate(' + (-swing * .36 - nod * .1) + ' -90 -192)');
      transform(p['elephant-jaw'], 'rotate(' + (mouth * 15) + ' -63 -112)');
      opacity(p['elephant-mouth'], .22 + mouth * .65);
      const blink = !still && (ms + 1920) % 4525 > 4325;
      opacity(p['elephant-lid'], blink);
      opacity(p['elephant-eye'], !blink);
      opacity(p['elephant-highlight'], !blink);
      p.elephant.dataset.speaking = String(mouth > 0);
      this.paintTrunk(state, headShift, nod);
    },
    paintTrunk(state, headShift, nod) {
      const p = this.parts;
      const localTip = point((state.tip.x - state.elephant.x) / scale - headShift.x,
        (state.tip.y - state.elephant.y) / scale - headShift.y);
      const tip = rotateAround(localTip, -nod, headPivot);
      const reach = Math.hypot(tip.x - trunkBase.x, tip.y - trunkBase.y);
      const raised=tip.y<trunkBase.y-18;
      const handle=Math.max(36,Math.min(85,reach*.46+18));
      const a=offset(trunkBase,trunkTangent.x*handle,trunkTangent.y*handle);
      // Keep the trunk descending at its root and curl from the end, not the forehead.
      const b=offset(tip,tip.x<trunkBase.x?Math.min(25,8+reach*.12):-12,raised?Math.max(56,reach*.65):mix(-12,30,state.curl));
      const samples = Array.from({ length: 33 }, (_, i) => {
        const t = i / 32;
        const q0 = between(trunkBase, a, t);
        const q1 = between(a, b, t);
        const q2 = between(b, tip, t);
        const left = between(q0, q1, t);
        const right = between(q1, q2, t);
        const center = between(left, right, t);
        const length = Math.hypot(right.x - left.x, right.y - left.y) || 1;
        const tangent = point((right.x - left.x) / length, (right.y - left.y) / length);
        return { center, tangent, radius: mix(22, 6.2, t) };
      });
      const edge = ({ center, tangent, radius }, factor) =>
        offset(center, -tangent.y * radius * factor, tangent.x * radius * factor);
      const upper = samples.map(sample => edge(sample, 1));
      const lower = samples.map(sample => edge(sample, -1)).reverse();
      const rootA = upper[0];
      const rootB = lower.at(-1);
      const end = samples.at(-1);
      const endGuide = pt => offset(pt, end.tangent.x * 4, end.tangent.y * 4);
      // Trace the forehead, outer trunk, tip and cheek as one uninterrupted silhouette.
      const skin = 'M-82-242C-106-241 -128-220 -132-194 C-135-175 -130-161 '+
        coords(rootA)+smoothEdge(upper)+'C'+coords(endGuide(upper.at(-1)))+' '+
        coords(endGuide(lower[0]))+' '+coords(lower[0])+smoothEdge(lower)+
        'C'+coords(offset(rootB,3,-15))+
        ' -83-119 -66-108Q-43-96-20-113Q8-135 7-172C5-208-27-237-53-242Q-68-248-82-242Z';
      p['elephant-head-skin'].setAttribute('d', skin);
      const highlight = samples.slice(5, -2).map(sample => edge(sample, .67));
      p['trunk-light'].setAttribute('d', 'M' + coords(highlight[0]) + smoothEdge(highlight));
      p['trunk-folds'].setAttribute('d', [7, 12, 17, 22, 26, 29].map(i => {
        const sample = samples[i];
        const center = offset(sample.center, sample.tangent.x * 2.8, sample.tangent.y * 2.8);
        return 'M' + coords(edge(sample, .26)) + 'Q' + coords(center) + ' ' + coords(edge(sample, -.68));
      }).join(''));
      const turn = Math.atan2(end.tangent.y, end.tangent.x) * 180 / Math.PI + 90;
      transform(p['trunk-tip'], translate(tip) + ' rotate(' + turn + ')');
      p['elephant-trunk'].dataset.grip = state.handleGrip ? 'tub' : state.trunkGrip ? 'cloth' : state.suck ? 'pail' : 'none';
    }
};rigs.elephant=(p,r,m,t)=>{
 // The elephant faces left; stance travels right and the lifted foot swings left.
 const walking=m==='walk',lift=m==='trunk-lift',elephant={x:0,y:0,gait:walking?{distance:t*.053,direction:-1,weight:1}:null};
 const breathe=Math.sin(t/680),cycle=t/3300*Math.PI*2,raising=lift?(1-Math.cos(cycle))/2:0;
 const tip=lift?point(scale*mix(-160,-198,raising),scale*mix(-32,-205,raising)):point(scale*(-160+breathe*5+(walking?Math.sin(t*.0035)*5:0)),scale*(-32+Math.sin(t/810)*3));
 methods.paintElephant.call({...methods,parts:{...p,'elephant-shadow':stub()}},{elephant,tip,reach:raising*.25,curl:.58+raising*.42},t,opening(m,t),false);r.removeAttribute('transform');
};
}
{
  const legs = [
    { id: 'hind-far', hip: point(-62, -72), foot: point(-67, -5), shift: .5, knee: -13 },
    { id: 'front-far', hip: point(45, -77), foot: point(43, -5), shift: 0, knee: 5 },
    { id: 'hind-near', hip: point(-48, -73), foot: point(-49, -5), shift: 0, knee: -12 },
    { id: 'front-near', hip: point(61, -77), foot: point(65, -5), shift: .5, knee: -7 }
  ];
const methods={
    paintJackal(state, ms, opening, still) {
      const p = this.parts;
      const { x, y } = state.position;
      transform(p.jackal, place(state.position));
      p['jackal-shadow'].setAttribute('cx', String(x - 9));
      p['jackal-shadow'].setAttribute('cy', String(y + 3));
      transform(p['jackal-head'], 'translate(58 -105) rotate(' + state.angle + ')');
      transform(p['jackal-ear-near'], 'rotate(' + (-11 * state.ears + 10 * state.surprise) + ' -4 -16)');
      transform(p['jackal-ear-far'], 'rotate(' + (-8 * state.ears + 7 * state.surprise) + ' 14 -16)');
      transform(p['jackal-tail'], 'rotate(' + ((still ? 0 : Math.sin(ms / 352) * 4.7) - 9 * state.grin) + ' -75 -84)');
      transform(p['jackal-jaw'], 'rotate(' + (opening * 18 + state.grin * 2) + ' 19 7)');
      const blink = !still && (ms + 920) % 3950 > 3800 && !state.surprise;
      opacity(p['jackal-eye'], !blink);
      opacity(p['eye-shine'], !blink);
      opacity(p['jackal-lid'], blink);
      transform(p['jackal-brow'], 'rotate(' + (state.surprise * 15 - state.grin * 8) + ' 22 -14)');
      p.jackal.dataset.speaking = String(opening > 0);
      for (const limb of this.legs) {
        const step = state.distance / 63 + limb.shift;
        const swing = Math.sin(step * 2 * Math.PI) * state.strength;
        const rise = Math.max(0, Math.cos(step * 2 * Math.PI)) * state.strength;
        const resting = point(limb.foot.x - 19 * swing, limb.foot.y - 12 * rise);
        const foot = limb.id === 'front-near' && state.paw ? state.paw : resting;
        const joint = point(mix(limb.hip.x, foot.x, .43) + limb.knee, mix(limb.hip.y, foot.y, .53));
        const curve = 'M' + limb.hip.x + ' ' + limb.hip.y + ' Q' + joint.x + ' ' + joint.y + ' ' + foot.x + ' ' + foot.y;
        limb.paths.forEach(node => node.setAttribute('d', curve));
        transform(limb.paw, place(foot));
      }
    }
};rigs.jackal=(p,r,m,t)=>{const limbs=legs.map(spec=>({...spec,paths:[...p[spec.id].querySelectorAll('path')],paw:p[spec.id].querySelector('ellipse')}));methods.paintJackal.call({parts:{...p,'jackal-shadow':stub()},legs:limbs},{position:point(0,0),distance:t*(m==='run'?.17:.07),strength:moving(m)?1:0,angle:0,ears:0,surprise:0,grin:0,paw:null},t,opening(m,t),false);};
}
{const headPivot=point(0,-62);const methods={
    paintMonkey(view, pose, ms, still) {
      const { root, head, limbs, tail, eyes } = view;
      opacity(root, pose.visible);
      transform(root, translate(pose) + ' scale(' + pose.face * pose.size + ' ' + pose.size + ')');
      transform(head, 'rotate(' + pose.bow + ' ' + headPivot.x + ' ' + headPivot.y + ')');
      const beat = still ? 0 : Math.sin(ms / 265 + pose.x * .039);
      const step = pose.walk == null || still ? 0 : Math.sin(pose.walk);
      transform(eyes, 'translate(0 ' + (Math.max(0, pose.bow) / 30) + ') scale(1 1)');
      const tailPath = 'M20-24C40-19 55-30 58-51Q61-73 ' + (42 + 5 * beat) + ' -65Q33-59 39-52';
      for (const path of tail) path.setAttribute('d', tailPath);
      const local = target => point((target.x - pose.x) / (pose.face * pose.size), (target.y - pose.y) / pose.size);
      for (const limb of limbs) {
        const front = (limb.dataset.arm ?? limb.dataset.leg) === 'near';
        const direction = front ? 1 : -1;
        const isArm = limb.hasAttribute('data-arm');
        let from = point(direction * 15, -20);
        let to = point(direction * 19 + 8 * step * direction, -5 - 7 * Math.max(0, step * direction));
        if (isArm) {
          from = point(direction * 20, -50);
          to = point(direction * (31 + 3 * beat), -21 - 7 * step * direction);
          if (front && pose.vine) to = local(pose.vine);
          if (front && pose.paw) to = local(pose.paw);
          if (front && pose.wave) to = between(to, point(42 + 5 * beat, -85 + 6 * beat), pose.wave);
        }
        const bend = offset(between(from, to, .54), direction * (isArm ? 8 : 4), isArm ? 7 : -3);
        const path = 'M' + from.x + ' ' + from.y + ' Q' + bend.x + ' ' + bend.y + ' ' + to.x + ' ' + to.y;
        for (const stroke of limb.querySelectorAll(':scope > path')) stroke.setAttribute('d', path);
        transform(limb.querySelector('[data-paw], [data-foot]'), translate(to));
      }
    }
};rigs.monkey=(p,r,m,t)=>{
 const travel=moving(m),run=m==='run',sit=m==='sit',cycle=t/(run?570:1100),phase=cycle*Math.PI*2,beat=Math.sin(t/440);
 const bob=travel?-(run?1.9:.8)*(1-Math.cos(phase*2))/2:.25*Math.sin(t/730);
 tx(r,'translate(0 '+round(bob)+')');op(r,1);
 const body=r.querySelector('[data-monkey-body]'),head=r.querySelector('[data-head]'),eyes=r.querySelector('[data-eyes]');
 tx(body,travel?'translate(0 1) rotate(68 0 -39)':sit?'translate(0 6) rotate(-4 0 -30)':'');
 tx(head,(travel?'translate(33 23) ':sit?'translate(0 5) ':'')+'rotate('+round(travel?Math.sin(phase)*1.4:beat*.85)+' 0 -62)');
 const bt=(t+720)%4100,bl=bt>3910?Math.sin(Math.PI*(bt-3910)/190)**2:0;
 tx(eyes,'translate(0 -80.5) scale(1 '+round(1-.94*bl)+') translate(0 80.5)');
 window.UmtoMacaque.mouth(r,opening(m,t));window.UmtoMacaque.tail(r,beat,travel);
 for(const limb of r.querySelectorAll('[data-arm],[data-leg]')){
  const near=(limb.dataset.arm??limb.dataset.leg)==='near',side=near?1:-1,arm=limb.hasAttribute('data-arm');
  let from,to,bend;
  if(travel){
   const shift=run?(arm?(near?0:.5):(near?.5:0)):(arm?(near?.25:.75):(near?0:.5));
   const step=window.UmtoMotion.stride(cycle+shift,run?.48:.66,run?11:7,run?9:5);
   const x=arm?(near?27:36):(near?-24:-13),hy=arm?(near?-43:-46):-36;
   // Place the arm root inside the transformed shoulder, using the exact body rotation.
   const shoulder=near?point(9,-59):point(-4,-59),rad=68*Math.PI/180;
   from=arm?point(shoulder.x*Math.cos(rad)-(shoulder.y+39)*Math.sin(rad),-38+shoulder.x*Math.sin(rad)+(shoulder.y+39)*Math.cos(rad)):point(x,hy);
   to=point(x+(arm?4:-2)+step.x,(arm?-10:-5)-(near?0:1.5)-step.lift-bob);
   bend=offset(between(from,to,.55),arm?-4:6,arm?1:-2);
  }else{
   from=point(side*(arm?13:14),arm?-54+(sit?6:0):-29+(sit?6:0));
   to=arm?point(side*(sit?24:32+beat*.8),sit?-10:-12):point(side*(sit?24:18),-5-bob);
   if(arm&&near&&m==='wave')to=point(42+4*Math.sin(t/230),-82+3*Math.cos(t/230));
   bend=offset(between(from,to,.54),side*(arm?6:5),arm?3:-2);
  }
  window.UmtoMacaque.limb(limb,from,bend,to,travel&&arm);
 }
};
}
{const methods={
    paintMouse(art, pose, ms, opening, still) {
      const stride = still ? 0 : pose.gait;
      const bounce = Math.abs(stride) * 4.3;
      transform(art.root, 'translate(' + pose.x + ' ' + (pose.y - bounce) + ') scale(' + pose.facing + ' 1)');
      opacity(art.root, Number(pose.visible));
      transform(art.tail, 'rotate(' + (still ? 0 : 6.4 * Math.sin(ms / 230) + stride * 3) + ' -28 -17)');
      transform(art['back-foot'], 'translate(' + (stride * 15) + ' ' + (Math.min(stride, 0) * 5) + ')');
      transform(art['front-foot'], 'translate(' + (-stride * 15) + ' ' + (-Math.max(stride, 0) * 6) + ')');
      const arm = 'M19-23 Q' + ((pose.paw.x + 19) / 2) + ' ' + (pose.paw.y + 12) + ' ' + pose.paw.x + ' ' + pose.paw.y;
      art.arm.setAttribute('d', arm);
      art['arm-outline'].setAttribute('d', arm);
      art.paw.setAttribute('cx', pose.paw.x);
      art.paw.setAttribute('cy', pose.paw.y);
      const bite = pose.food?.visible ?? 0;
      opacity(art.bite, bite > .05 ? 1 : 0);
      if (pose.food) art.bite.setAttribute('href', '#' + pose.food.kind);
      transform(art.bite, 'translate(' + pose.paw.x + ' ' + pose.paw.y + ') scale(' + Math.max(.08, bite) + ')');
      const blink = !still && ((ms + (art.root.id === 'mouse' ? 810 : 1540)) % 4410) > 4260;
      opacity(art.eye, blink ? 0 : 1);
      opacity(art.lid, blink ? 1 : 0);
      opacity(art.mouth, opening > 0 ? 1 : 0);
      transform(art.mouth, 'translate(0 -17) scale(1 ' + Math.max(.02, opening) + ') translate(0 17)');
      art.root.dataset.speaking = String(opening > 0);
      art.root.dataset.holding = bite > .05 ? pose.food.kind : '';
    }
};rigs.mouse18=(p,r,m,t)=>{const names=['tail','head','mouth','eye','lid','back-foot','front-foot','arm-outline','arm','paw','bite'];methods.paintMouse({root:r,...Object.fromEntries(names.map(n=>[n,r.querySelector('[data-'+n+']')]))},{x:0,y:0,facing:1,gait:walk(m,t)/25,paw:point(35,-9),visible:true,food:null},t,opening(m,t),false);};
}
rigs.oak=(p,r,m,t)=>{const sway=Math.sin(t/420),storm=m==='sway'?.75:0,fallen=0,oakBend=storm*(8+4*sway),ms=t,still=false;
const x=410+oakBend;path(p['oak-body'],'M290 590Q349 558 365 492Q381 429 '+xy(370+oakBend*.45,365)+' Q340 328 '+xy(311+oakBend,292)+' L330 276 Q387 302 '+xy(397+oakBend,340)+' Q411 288 '+xy(437+oakBend,247)+' L460 259Q435 317 '+xy(434+oakBend,367)+' Q470 332 '+xy(507+oakBend,308)+' L522 327Q469 387 '+xy(455+oakBend*.45,429)+' Q447 500 464 554Q482 579 529 590Q473 607 425 587Q380 607 290 590Z');
path(p['oak-grain'],'M377 567Q405 486 '+xy(x-7,408)+' M440 565Q423 505 '+xy(x+22,441)+' M388 370Q386 339 '+xy(354+oakBend,309));
tx(p['oak-canopy'],'translate('+oakBend+' 0) rotate('+(storm*(still?0:sway*2))+' 410 365)');
const drop=fallen;tx(p['oak-bough'],'translate('+mix(oakBend,-58,drop)+' '+mix(0,224,drop)+') rotate('+mix(storm*(still?0:sway*3),58,drop)+' 439 401)');
tx(p['oak-face'],'translate('+(414+oakBend*.3)+' 469)');
p['oak-mouth'].setAttribute('ry',String(1+opening(m,t)*6));op(p['oak-mouth'],talk(m));op(p['oak-eyes'],(t+800)%4100<3970);};
rigs.reeds=(p,r,m,t)=>{const storm=m==='sway'?.7:0,bend=(14+storm*75)*(1+Math.sin(t/420)*.15);
for(let i=0;i<7;i++){const root=828+i*33,h=[133,182,156,210,170,147,121][i],f=(i-3)*3,dx=bend*(.77+(i%3)*.13),topX=root+dx,topY=604-h+storm*(35+(i%2)*15);path(p['reed-body-'+i],'M'+xy(root,604)+' Q'+xy(root+f,604-h*.45)+' '+xy(topX,topY));path(p['reed-leaf-'+i],'M'+xy(root+dx*.35,604-h*.37)+' Q'+xy(root-34+dx*.35,604-h*.78)+' '+xy(root-36+dx*.68,604-h*.92)+' Q'+xy(root+9+dx*.45,604-h*.66)+' '+xy(root+dx*.35,604-h*.37)+' Z');tx(p['reed-tip-'+i],'translate('+topX+' '+topY+') rotate('+(Math.atan2(dx,h-storm*40)*180/Math.PI)+')');}
};
// Reusable data-attribute rig for the extended Aesop library. Any source SVG that
// labels its parts (data-leg/head/tail/wing/eye/lid/mouth) animates without bespoke code.
rigs.generic=(p,r,m,t)=>{
 const w=walk(m,t),fly=m==='fly',o=opening(m,t);
 [...r.querySelectorAll('[data-leg]')].forEach((n,i)=>{tx(n,'rotate('+(fly?18:(w*(i%2?1:-1)))+' '+n.dataset.leg+')');});
 const head=r.querySelector('[data-head]');if(head)tx(head,'translate(0 '+(Math.sin(t/500)*2+(fly?-6:0))+') rotate('+(w*.12)+' '+head.dataset.head+')');
 const tail=r.querySelector('[data-tail]');if(tail)tx(tail,'rotate('+(Math.sin(t/300)*8+w*.2)+' '+tail.dataset.tail+')');
 [...r.querySelectorAll('[data-wing]')].forEach(n=>{tx(n,'rotate('+(fly?(-30+Math.sin(t/90)*55):(Math.sin(t/400)*3))+' '+n.dataset.wing+')');});
 const c=(t+900)%4200>4050,eye=r.querySelector('[data-eye]'),lid=r.querySelector('[data-lid]');
 if(eye)op(eye,!c);if(lid)op(lid,c);
 const mouth=r.querySelector('[data-mouth]');if(mouth)op(mouth,o>0?1:0);
};
window.UmtoAnimalRigs=rigs;
})();

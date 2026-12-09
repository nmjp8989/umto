// Bake Kalu's studio torso onto a side-view bicycle with continuous pedal motion.
// Start the repository's HTTP server and pass its root URL to this script.
const {chromium}=require('playwright-core');
const fs=require('node:fs');
const path=require('node:path');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.goto(new URL('little%20panth/rasgolla-chase/index.html',process.argv[2]).href,{waitUntil:'domcontentloaded'});
  for(const file of ['art-source.js','studio-bank.js'])await page.addScriptTag({path:path.join(__dirname,file)});
  const data=await page.evaluate(async()=>{
   await loadFarSideBank();
   function makeUpper(view,bodyOnly=false){
    const slot=BANK.chacha[view],upper=el(slot.base).firstElementChild;
    const torso=upper.querySelector('[data-scene-layer="torso"]');
    torso.innerHTML=slot.frames.idle.parts.torso;
    torso.querySelectorAll('[data-ground-shadow],[data-rig-arm],[data-rig-leg],[data-far-arm-layer],[data-lower-body]').forEach(node=>node.remove());
    if(bodyOnly){
     torso.innerHTML=torso.innerHTML
      .replace('655.4219738068855 1010','635 1016')
      .replace('Q 623.6957748859719 999 644.4006820377242 1005 Q 674.5241495856541 997','Q 623.6957748859719 999 646 994 Q 674.5241495856541 994');
    }
    for(const part of ['eyeGroup','eyebrowGroup','mouthGroup','beardGroup','moustacheGroup']){
     const node=upper.querySelector(`[data-scene-layer="${part}"]`);
     if(node&&slot.frames.idle.parts[part])node.innerHTML=slot.frames.idle.parts[part];
    }
    upper.querySelectorAll('g[data-scene-layer]').forEach(layer=>{
     if(bodyOnly?(layer!==torso&&!torso.contains(layer)):layer===torso)layer.setAttribute('display','none');
    });
    const viewport={viewBox:'235 380 790 1320',x:'-71',y:'-277',width:'101.12',height:'168.96'};
    for(const [key,value] of Object.entries(viewport))upper.setAttribute(key,value);
    upper.setAttribute('overflow','visible');
    if(!bodyOnly&&view==='left')upper.innerHTML='<g transform="translate(28 0)">'+upper.innerHTML+'</g>';
    return bodyOnly?upper.outerHTML.replace(/sceneActor\d+-/g,'cycleTorso-'):upper.outerHTML;
   }
   const ridingTorso=makeUpper('profileRight',true);
   const headForward=makeUpper('profileRight');
   const headBack=makeUpper('left');
   const canvas=document.createElement('canvas');canvas.width=5*288;canvas.height=6*312;
   const ctx=canvas.getContext('2d');
   const cycleWidth=288,cycleHeight=312;
   const solveTwoBone=(sx,sy,gx,gy,l1,l2,bend)=>{
    const dx=gx-sx,dy=gy-sy,d=Math.min(l1+l2-.5,Math.max(4,Math.hypot(dx,dy)));
    const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));
    const th=Math.atan2(dy,dx)+bend*a;
    return [sx+l1*Math.cos(th),sy+l1*Math.sin(th)];
   };
   const leg=(hipX,hipY,cx,cy,phase,far)=>{
    const px=+(cx+Math.cos(phase)*17).toFixed(1),py=+(cy+Math.sin(phase)*17).toFixed(1);
    const [kx,ky]=solveTwoBone(hipX,hipY,px,py-7,46,46,-1);
    const ax=+(px-1).toFixed(1),ay=+(py-6).toFixed(1),kfx=+kx.toFixed(1),kfy=+ky.toFixed(1);
    const path=`M${hipX} ${hipY} Q${+((hipX+kfx)*.5+2.5).toFixed(1)} ${+((hipY+kfy)*.5-2).toFixed(1)} ${kfx} ${kfy} Q${+((kfx+ax)*.5+1.5).toFixed(1)} ${+((kfy+ay)*.5).toFixed(1)} ${ax} ${ay}`;
    const tilt=+(-7*Math.sin(phase)).toFixed(1);
    return `<path d="M${cx} ${cy} L${px} ${py}" stroke="${far?'#4b3a31':'#8b7a6b'}" stroke-width="4.2"/><path d="${path}" fill="none" stroke="#1c1816" stroke-width="18.5"/><path d="${path}" fill="none" stroke="${far?'#38303e':'#514352'}" stroke-width="14.2"/><g transform="translate(${px} ${py}) rotate(${tilt})"><path d="M-7 -4 Q-1 -11 8 -4 Q15 -2 17 2 L-8 2 Z" fill="${far?'#4c2e1f':'#643c29'}" stroke="#1c1816" stroke-width="1.7"/><path d="M-8 1 H17 V4.2 H-8 Z" fill="${far?'#bcb2a0':'#ddd5c5'}" stroke="#1c1816" stroke-width="1.4"/></g>`;
   };
   const arm=(sx,sy,gx,gy,far)=>{
    const [ex,ey]=solveTwoBone(sx,sy,gx,gy,43,43,1);
    const efx=+ex.toFixed(1),efy=+ey.toFixed(1),cx=+(sx+(efx-sx)*.62).toFixed(1),cy=+(sy+(efy-sy)*.62).toFixed(1);
    const nx=efx-sx,ny=efy-sy,len=Math.hypot(nx,ny)||1,px=+(-ny/len*4.8).toFixed(1),py=+(nx/len*4.8).toFixed(1);
    return `<path d="M${sx} ${sy} L${efx} ${efy} L${gx} ${gy}" fill="none" stroke="#1c1816" stroke-width="12.5"/><path d="M${sx} ${sy} L${cx} ${cy}" fill="none" stroke="${far?'#34575d':'#426f77'}" stroke-width="9.4"/><path d="M${cx-px} ${cy-py} L${cx+px} ${cy+py}" stroke="${far?'#2c4b50':'#375c63'}" stroke-width="4.2"/><path d="M${cx} ${cy} L${efx} ${efy} L${gx} ${gy}" fill="none" stroke="${far?'#986347':'#b17555'}" stroke-width="8.4"/><circle cx="${gx}" cy="${gy}" r="4.8" fill="${far?'#986347':'#b17555'}" stroke="#1c1816" stroke-width="1.8"/>`;
   };
   // Straighten the near leg from saddle to road while the far foot stays on a pedal.
   const plantedLeg=`<path d="M-17 -117 Q-1 -100 -2 -69 Q-7 -38 -4 -8" fill="none" stroke="#1c1816" stroke-width="18.5"/>
      <path d="M-17 -117 Q-1 -100 -2 -69 Q-7 -38 -4 -8" fill="none" stroke="#514352" stroke-width="14.2"/>
      <path d="M-11 -9Q-3 -13 4 -8L16 -5Q19 -2 15 0H-12Z" fill="#643c29" stroke="#1c1816" stroke-width="1.7"/>`;
   for(let i=0;i<26;i++){
    const phase=i%12,angle=phase*Math.PI/6,spin=phase*30,stopped=i===25,rider=i!==24;
    const bob=rider&&!stopped?+(-1.4*Math.abs(Math.sin(angle))).toFixed(2):0,lean=rider&&!stopped?+(12+Math.cos(angle)).toFixed(2):0;
    const head=i>=12?headBack:headForward;
    const wheel=(x)=>`<g transform="translate(${x} -43)"><circle r="40" fill="none" stroke="#2d2522" stroke-width="6.2"/><circle r="35.2" fill="#dfceb0" fill-opacity=".08" stroke="#c3b19c" stroke-width="1.7"/>${rider?'':`<g transform="rotate(${spin})" stroke="#86776b" stroke-width="1.15">${Array.from({length:12},(_,j)=>`<path transform="rotate(${j*30})" d="M-35 0H35"/>`).join('')}<rect x="-3" y="-30" width="6" height="11" rx="2" fill="#efb56a" stroke="#68452e" stroke-width="1"/></g>`}<circle r="4.4" fill="#c7a26c" stroke="#4b392f" stroke-width="1.5"/></g>`;
    const teeth=Array.from({length:6},(_,j)=>`<path transform="rotate(${j*30+spin})" d="M-11.5 0H11.5"/>`).join('');
    const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-144 -302 ${cycleWidth} ${cycleHeight}" width="${cycleWidth}" height="${cycleHeight}">
    <g stroke-linecap="round" stroke-linejoin="round">
      <ellipse cy="-1" rx="111" ry="4" fill="#4a3827" opacity=".2"/>
      ${wheel(-72)}${wheel(76)}
      <path d="M-111 -55A41 41 0 0 1 -37 -67M42 -66A41 41 0 0 1 116 -54" fill="none" stroke="#614538" stroke-width="5"/>
      ${rider?leg(-14,+(-118+bob).toFixed(1),7,-47,angle+Math.PI,true):''}
      <path d="M-72 -43L-19 -117 44 -115 7 -47 -72 -43M-19 -117L7 -47M44 -115L76 -43" fill="none" stroke="#362822" stroke-width="8.2"/>
      <path d="M-72 -43L-19 -117 44 -115 7 -47 -72 -43M-19 -117L7 -47M44 -115L76 -43" fill="none" stroke="#39736b" stroke-width="4.6"/>
      <path d="M-19 -117 L-20 -124 M44 -115 L52 -144 Q58 -149 69 -147 M-111 -89H-47L-70 -45" fill="none" stroke="#3f312a" stroke-width="5.2"/>
      <path d="M-34 -123 Q-19 -128 -4 -123 Q-8 -118 -20 -119 Q-30 -118 -34 -123 Z" fill="#5c3b28" stroke="#2b1d16" stroke-width="2.2"/>
      <circle cx="62" cy="-140" r="5.6" fill="#e9b763" stroke="#624631" stroke-width="1.8"/><path d="M47 -118H72" fill="none" stroke="#49382d" stroke-width="3.6"/><circle cx="77" cy="-118" r="5.5" fill="#ffd978" stroke="#4b392f" stroke-width="1.8"/>
      <path d="M-72 -46L7 -51M-72 -39L7 -40" stroke="#695348" stroke-width="2.3"/><g transform="translate(7 -47)" stroke="#5c4a40" stroke-width="2">${teeth}</g><circle cx="7" cy="-47" r="9.5" fill="#a8927a" stroke="#49382d" stroke-width="2.8"/>
      ${rider?arm(-7,+(-162+bob).toFixed(1),70,-148,true):''}
      ${rider?'<g transform="rotate('+lean+' -18 -123) translate(0 '+bob+')">'+ridingTorso+head+'</g>'+(stopped?plantedLeg:leg(-17,+(-117+bob).toFixed(1),7,-47,angle,false))+arm(-15.5,+(-161+bob).toFixed(1),65,-147,false):''}
    </g></svg>`;
    const image=new Image();image.src='data:image/svg+xml,'+encodeURIComponent(art);
    await image.decode();ctx.drawImage(image,(i%5)*cycleWidth,Math.floor(i/5)*cycleHeight);
   }
   return {sheet:canvas.toDataURL('image/webp',.94).split(',')[1],bank:BANK.chacha};
  });
  const root=path.join(__dirname,'..');
  fs.writeFileSync(path.join(root,'art/kalu-bicycle.webp'),Buffer.from(data.sheet,'base64'));
  fs.writeFileSync(path.join(root,'story-cast/chacha.js'),'BANK.chacha='+JSON.stringify(data.bank)+';\n');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});

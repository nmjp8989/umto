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
    torso.querySelectorAll('[data-rig-arm],[data-rig-leg],[data-far-arm-layer]').forEach(node=>node.remove());
    const eyes=upper.querySelector('[data-scene-layer="eyeGroup"]');
    eyes.innerHTML=slot.frames.idle.parts.eyeGroup;
    upper.querySelectorAll('g[data-scene-layer]').forEach(layer=>{
     if(bodyOnly?(layer!==torso&&!torso.contains(layer)):layer===torso)layer.setAttribute('display','none');
    });
    const viewport={viewBox:'235 110 790 1390',x:'-60',y:'-286',width:'108',height:'190'};
    for(const [key,value] of Object.entries(viewport))upper.setAttribute(key,value);
    upper.setAttribute('overflow','hidden');
    return bodyOnly?upper.outerHTML.replace(/sceneActor\d+-/g,'cycleTorso-'):upper.outerHTML;
   }
   const ridingTorso=makeUpper('profileRight',true);
   const headForward=makeUpper('profileRight');
   const headBack=makeUpper('left');
   const canvas=document.createElement('canvas');canvas.width=5*288;canvas.height=5*312;
   const ctx=canvas.getContext('2d');
   const cycleWidth=288,cycleHeight=312;
   for(let i=0;i<25;i++){
    const phase=i%12;
    const angle=phase*Math.PI/6;
    const head=i>=12?headBack:headForward;
    const wheel=(x)=>`<g transform="translate(${x} -43)"><circle r="40" fill="none" stroke="#342c29" stroke-width="6"/><circle r="35.5" fill="#dfceb0" fill-opacity=".07" stroke="#b5a392" stroke-width="1.6"/><g transform="rotate(${phase*30})" stroke="#86776b" stroke-width="1.25">${Array.from({length:12},(_,j)=>`<path transform="rotate(${j*30})" d="M-35 0H35"/>`).join('')}</g><circle r="4" fill="#c7a26c" stroke="#4b392f" stroke-width="1.4"/></g>`;
    const leg=(phase,far)=>{
     const a=angle+phase,x=7+Math.cos(a)*18,y=-47+Math.sin(a)*18;
     const ink=far?'#352e3e':'#514352';
     return `<path d="M-13 -110Q11 -102 28 -85Q32 -77 ${x} ${y}" fill="none" stroke="#392c26" stroke-width="19"/><path d="M-13 -110Q11 -102 28 -85Q32 -77 ${x} ${y}" fill="none" stroke="${ink}" stroke-width="15"/><path d="M${x-4} ${y+1}q9 3 17 1" fill="none" stroke="#593c2a" stroke-width="8"/><path d="M${x-8} ${y+5}h23" stroke="#322925" stroke-width="3"/>`;
    };
    const rider=i<24;
    const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-144 -302 ${cycleWidth} ${cycleHeight}" width="${cycleWidth}" height="${cycleHeight}">
    <g stroke-linecap="round" stroke-linejoin="round">
      <ellipse cy="-1" rx="111" ry="4" fill="#4a3827" opacity=".2"/>
      ${wheel(-72)}${wheel(76)}
      <path d="M-111 -55A41 41 0 0 1 -37 -67M42 -66A41 41 0 0 1 116 -54" fill="none" stroke="#614538" stroke-width="5"/>
      ${rider?leg(Math.PI,true):''}
      <path d="M-72 -43L-19 -117 44 -115 7 -47 -72 -43M-19 -117L7 -47M44 -115L76 -43" fill="none" stroke="#41312a" stroke-width="8"/>
      <path d="M-72 -43L-19 -117 44 -115 7 -47 -72 -43M-19 -117L7 -47M44 -115L76 -43" fill="none" stroke="#39736b" stroke-width="4.5"/>
      <path d="M-32 -124Q-19 -127 -6 -124M40 -122L55 -148 75 -148M-111 -89H-47L-70 -45" fill="none" stroke="#3f312a" stroke-width="5.5"/>
      <circle cx="74" cy="-141" r="6.5" fill="#e9b763" stroke="#624631" stroke-width="2"/>
      <path d="M-72 -46L7 -51M-72 -39L7 -40" stroke="#695348" stroke-width="2.4"/><circle cx="7" cy="-47" r="10" fill="#a8927a" stroke="#49382d" stroke-width="3"/>
      ${rider?'<path d="M2 -155Q21 -166 33 -157L76 -151" fill="none" stroke="#322728" stroke-width="13"/><path d="M2 -155Q21 -166 33 -157" fill="none" stroke="#34575d" stroke-width="9"/><path d="M33 -157L74 -151" fill="none" stroke="#986347" stroke-width="8"/><circle cx="76" cy="-151" r="5" fill="#86523e" stroke="#322728" stroke-width="2"/>':''}
      ${rider?'<g transform="rotate(13 -14 -111)">'+ridingTorso+head+'</g>'+leg(0,false)+
      '<path d="M6 -152Q22 -146 32 -128Q45 -122 65 -145" fill="none" stroke="#422d24" stroke-width="16"/><path d="M6 -152Q22 -146 32 -128" fill="none" stroke="#426f77" stroke-width="12"/><path d="M27 -133L36 -129" stroke="#60949b" stroke-width="11"/><path d="M32 -128Q45 -122 65 -145" fill="none" stroke="#a96847" stroke-width="10"/><path d="M62 -145q6 -4 9 0" stroke="#a96847" stroke-width="8"/><path d="M65 -146l2 2m2 -4 2 2" fill="none" stroke="#6e4632" stroke-width="1.3"/>':''}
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

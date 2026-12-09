// Bake the UMTO cow's authored gait once for Pixi playback.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const root=path.resolve(__dirname,'../../..');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.setContent(fs.readFileSync(path.join(root,'animals/cow/character.svg'),'utf8'));
  for(const file of ['characters/motion-engine.js','animals/cow/rig.js'])await page.addScriptTag({path:path.join(root,file)});
  const bytes=await page.evaluate(async()=>{
   const svg=document.querySelector('svg'),parts=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));
   const palette={
    'cow-coat':['#fffefa','#f8f6ef','#dedde0','#b9bcc3'],
    'cow-far':['#ccd0d6','#afb4bf','#798391'],
    'cow-patch':['#40434b','#262931','#181a20'],
    'cow-face-fill':['#fffefa','#efedf0','#d6d7df','#afb2bf'],
    'cow-dewlap-fill':['#f7f6f5','#e0e1e5','#b2b5c1'],
    'cow-hoof':['#535560','#343640','#22242a'],
    'cow-tail-fill':['#fafafa','#dadce2','#a8acb8'],
    'cow-tuft-fill':['#474952','#2f313b','#1c1e26']
   };
   for(const [id,colors] of Object.entries(palette)){
    parts[id].querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',colors[i]));
   }
   svg.querySelectorAll('[fill="url(#cow-patch)"]').forEach(node=>node.setAttribute('opacity','1'));
   for(const id of Object.keys(parts).filter(id=>id.endsWith('-outline')||id==='cow-outline')){
    parts[id].setAttribute('stroke','#414552');
    parts[id].setAttribute('stroke-width','2.8');
    parts[id].setAttribute('stroke-opacity','1');
   }
   parts['cow-eye'].innerHTML=`<path d="M6-13Q18-25 31-20Q39-17 39-11Q33-3 20-4Q12-4 6-13Z" fill="#f2e7d8"/>
    <ellipse cx="26" cy="-12" rx="9" ry="8" fill="#755442"/>
    <ellipse cx="28" cy="-12" rx="5.8" ry="6.5" fill="#251c19"/>
    <circle cx="25.8" cy="-15.3" r="2" fill="#fff9ed"/>
    <path d="M6-13Q18-25 31-20Q37-18 39-13M8-10Q17-1 32-6" fill="none" stroke="#382c2c" stroke-width="2"/>`;
   parts['cow-lid'].setAttribute('d','M6-13Q20-6 39-13');
   parts['cow-lid'].setAttribute('stroke','#382c2c');
   const jaw=parts['cow-jaw'];
   jaw.innerHTML='<path d="M27 32Q46 42 72 32Q69 47 57 49Q39 53 27 32Z" fill="url(#cow-muzzle)" stroke="#795958" stroke-width="1.8"/>';
   const lip=jaw.parentNode.querySelector('path[d^="M64 30"]');
   lip.setAttribute('d','M68 32Q63 41 53 42Q42 43 33 36');
   lip.setAttribute('stroke','#654747');lip.setAttribute('stroke-width','2.5');
   svg.setAttribute('viewBox','-200 -236 448 256');svg.setAttribute('width','336');svg.setAttribute('height','192');
   const sheet=document.createElement('canvas');sheet.width=2016;sheet.height=768;
   const ctx=sheet.getContext('2d');
   for(let i=0;i<24;i++){
    UmtoCow.pose(parts,'walk',i/24*1780,{cycle:i/24});
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();ctx.drawImage(img,(i%6)*336,Math.floor(i/6)*192);
   }
   return sheet.toDataURL('image/webp',.99).split(',')[1];
  });
  fs.writeFileSync(path.resolve(__dirname,'../art/lane-cow.webp'),Buffer.from(bytes,'base64'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

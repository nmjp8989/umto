// Bake the UMTO cow's authored gait once for both mobile renderers.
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
   svg.setAttribute('viewBox','-200 -236 448 256');svg.setAttribute('width','336');svg.setAttribute('height','192');
   const sheet=document.createElement('canvas');sheet.width=2016;sheet.height=768;
   const ctx=sheet.getContext('2d');
   for(let i=0;i<24;i++){
    UmtoCow.pose(parts,'walk',i/24*1780,{cycle:i/24});
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();ctx.drawImage(img,(i%6)*336,Math.floor(i/6)*192);
   }
   return sheet.toDataURL('image/webp',.94).split(',')[1];
  });
  fs.writeFileSync(path.resolve(__dirname,'../art/lane-cow.webp'),Buffer.from(bytes,'base64'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

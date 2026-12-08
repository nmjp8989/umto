// Bake the UMTO baby-goat's authored gait once for Pixi playback.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const root=path.resolve(__dirname,'../../..');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.setContent(fs.readFileSync(path.join(root,'animals/baby-goat/character.svg'),'utf8'));
  for(const file of ['characters/motion-engine.js','animals/baby-goat/rig.js'])await page.addScriptTag({path:path.join(root,file)});
  const bytes=await page.evaluate(async()=>{
   const svg=document.querySelector('svg'),parts=Object.fromEntries([...svg.querySelectorAll('[id]')].map(n=>[n.id,n]));
   svg.setAttribute('viewBox','-148 -148 256 160');svg.setAttribute('width','256');svg.setAttribute('height','160');
   const sheet=document.createElement('canvas');sheet.width=1536;sheet.height=640;
   const ctx=sheet.getContext('2d');
   for(let i=0;i<24;i++){
    UmtoBabyGoat.pose(parts,'walk',i/24*1780,{cycle:i/24});
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();ctx.drawImage(img,(i%6)*256,Math.floor(i/6)*160);
   }
   return sheet.toDataURL('image/webp',.94).split(',')[1];
  });
  const sheet=path.resolve(__dirname,'../art/lane-baby-goat.webp');
  fs.writeFileSync(sheet,Buffer.from(bytes,'base64'));
  require('node:child_process').execFileSync('python3',['-c',
   'from PIL import Image; import sys; frame=Image.open(sys.argv[1]).crop((0,0,256,160)); frame.crop(frame.getbbox()).save(sys.argv[2],quality=94)',
   sheet,path.resolve(__dirname,'../art/hurdles/goat.webp')]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

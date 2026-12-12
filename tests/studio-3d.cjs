// Serve the repo with python -m http.server 8199 before running.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:1320,height:910}});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    const base=process.env.UMTO_URL||'http://127.0.0.1:8199';
    const ready=()=>p.waitForSelector('#loading',{state:'hidden'});
    await p.goto(base+'/');
    await p.waitForSelector('#open3d');
    await p.evaluate(()=>chooseLibraryCharacter(premadeCharacters.find(c=>c.id==='sikh-parna-builder')));
    await p.click('#open3d');
    await ready();
    assert.match(p.url(),/character=sikh-parna-builder/);
    assert.equal(await p.inputValue('#headwearColour'),'#536e4b');
    await p.selectOption('#headwear','keski');
    await p.selectOption('#beard','tapered');
    await p.locator('#headwearColour').evaluate(input=>{
      input.value='#2d548a';input.dispatchEvent(new Event('input'));
    });
    await p.click('#save');
    await p.goto(base+'/studio-3d/');
    await ready();
    assert.equal(await p.inputValue('#headwear'),'keski');
    assert.equal(await p.inputValue('#beard'),'tapered');
    assert.equal(await p.inputValue('#headwearColour'),'#2d548a');
    await p.click('#framing button:last-child');
    await p.click('#mood button:last-child');
    await p.waitForTimeout(350);
    await p.screenshot({path:'/tmp/keski.png'});
    await p.click('#spin');
    await p.waitForTimeout(600);
    await p.click('#spin');
    assert.notEqual(await p.inputValue('#angle'),'-34');
    const [download]=await Promise.all([p.waitForEvent('download'),p.click('#photo')]);
    assert.equal(await download.failure(),null);
    await p.setViewportSize({width:390,height:844});
    await p.click('#framing button:first-child');
    await p.click('#view button:first-child');
    await p.waitForTimeout(400);
    await p.screenshot({path:'/tmp/3phone.png'});
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
    assert.equal(await p.evaluate(()=>document.querySelector('canvas').getContext('webgl2').getError()),0);
    await p.click('#flat');
    await p.waitForSelector('#open3d');
    assert.equal(await p.evaluate(()=>state.headwearColour),'#2d548a');
    assert.deepEqual(errors,[]);
    console.log('PASS: 2D palette round trip, part swaps, storage, rotation, PNG and mobile');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

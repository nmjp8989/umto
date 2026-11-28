const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const sandbox={};
vm.runInNewContext(fs.readFileSync('little panth/brand-motion.js','utf8'),sandbox);
const api=sandbox.LPLogoMotion;
const logo=fs.readFileSync('little panth/little-panth-logo-animated.svg','utf8');
const template=api.build(logo);
assert.match(template,/viewBox="0 0 960 540"/);
assert.match(template,/id="boyCharacter"/);
assert.match(template,/id="girlCharacter"/);
assert.match(template,/fill="#FF6A00"/);
assert.match(template,/fill="#0066E8"/);
for(let i=0;i<11;i++)assert.ok(template.includes('data-motion="l'+i+'"'));
for(const id of ['s','r0','r1','r2','anim-boy-upper','anim-girl-upper','anim-boy-head','anim-girl-head','anim-girl-mouth','anim-ribbon','anim-girl-happy-l'])assert.ok(template.includes('data-motion="'+id+'"'));
for(const intro of [true,false]){
 const t=api.timing(intro),initial=api.poses(0,intro),early=api.poses(.09,intro),held=api.poses(1,intro,true);
 assert.equal(t.duration,intro?4.5:3);
 assert.equal(api.progressAt(0,intro),0);
 assert.equal(api.progressAt(t.duration,intro),1);
 assert.equal(api.poses(1,intro).all.opacity,0);
 assert.equal(held.all.opacity,1);
 for(let i=0;i<11;i++){assert.equal(initial['l'+i].opacity,0);assert.equal(held['l'+i].opacity,1);}
 assert.ok(early.l0.opacity>early.l10.opacity);
 for(const key of Object.keys(held))assert.equal(held[key].transform,'',key+' settles into a static preview pose');
 assert.equal(api.poses(.55,false)['anim-girl-mouth'].transform,'');
 assert.equal(api.poses(.55,true)['anim-boy-mouth'].transform,'');
 assert.notEqual(api.poses(.55,true)['anim-girl-mouth'].transform,'');
 assert.notEqual(api.poses(.45,intro)['anim-boy-head'].transform,api.poses(.55,intro)['anim-boy-head'].transform);
 const f=api.frame(template,.45,intro);
 assert.ok(!/data-motion=|NaN|undefined/.test(f));
 assert.notEqual(f,api.frame(template,.55,intro));
}
const flat=fs.readFileSync('little panth/little-panth-logo.svg','utf8');
assert.ok(!flat.includes('@keyframes'));
assert.match(flat,/viewBox="69 43 889 285"/);
assert.match(flat,/id="wordmark" stroke="#2B1810" stroke-width="0.7"/);
assert.match(template,/stroke="#2B1810" stroke-width="0.7"/);
console.log('PASS supplied vector, deterministic keyframe sampling, entrance, character loops, opening-only mouth movement, preview hold and video fade');

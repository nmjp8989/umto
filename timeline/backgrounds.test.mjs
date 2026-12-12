import assert from 'node:assert/strict';
import { paintedBackgrounds } from './background-catalog.js';
import { buildBackgrounds, categories, backgroundGround, tilePeriod, tileOffset, scrollingLead, walkingDistance, shiftGround, autoScrollWalk } from './backgrounds.js?v=1';
import { makeScene, sampleProject, actorPosition, evaluateActor } from './project.js?v=16';
assert.equal(paintedBackgrounds.length, 35);
const sets = buildBackgrounds({ old: { label: 'Legacy', svg: '<svg/>' } });
assert.equal([...categories(sets).values()].flat().length, 35);
assert.equal(sets.old.legacy, true);
assert.equal(paintedBackgrounds.filter(p=>p.repeat).length, 4);
assert.equal(makeScene('New', 'new').set, 'raster-village-courtyard-wide');
assert.equal(sampleProject().scenes[0].actors[0].y,600);
const market=sets['raster-village-bazaar'];
const p=tilePeriod(market);
assert.ok(Math.abs(p-2020*720/724)<1e-8);
assert.ok(Math.abs(tileOffset(-10,p)-(p-10))<1e-8);
assert.ok(Math.abs(tileOffset(p*3+20,p)-20)<1e-8);
const actor={id:'a',preset:'kid-meher',x:560,y:605,view:'profileRight',clips:[
 {id:'r',kind:'walk',view:'profileRight',start:10,length:600},
 {id:'l',kind:'walk',view:'profileLeft',start:630,length:72}
]};
const scene={actors:[actor]};
assert.equal(scrollingLead(scene,market),actor);
assert.equal(scrollingLead(scene,sets['raster-transit-platform']),undefined);
assert.equal(walkingDistance(actor,0),0);
assert.equal(walkingDistance(actor,610),2520);
assert.equal(walkingDistance(actor,620),2520);
assert.ok(Math.abs(walkingDistance(actor,650)-2436)<1e-8);
assert.equal(actorPosition(actor,400,undefined,true).x,560);
assert.equal(evaluateActor(actor,400,true).x,560);
// On a fixed set the actor interpolates to the bounded destination over the full clip.
assert.equal(actorPosition(actor,400).x,560+(1195-560)*390/600);
assert.equal(actorPosition(actor,610).x,1195);
assert.equal(autoScrollWalk({...actor.clips[0],to:{x:700,y:605}}),false);
const initial=actor.y;
shiftGround(scene,market,sets['raster-transit-carriage'],y=>Math.min(690,Math.max(365,y)));
assert.equal(actor.y,initial+backgroundGround(sets['raster-transit-carriage'])-backgroundGround(market));
console.log('Background catalogue and scrolling model checks passed');

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

function createCharacterContext() {
  const state = {
    visualStyle: 'premium',
    gestureSide: -1,
    armPose: 'rest',
    talkGestures: true,
    framing: 'full',
    pose: 'relaxed',
    trouserColour: '#34465d',
    shoeColour: '#f6f2e9',
    skinColour: '#c79559',
    shirtColour: '#52818a',
    hairColour: '#26201c',
    backgroundColour: '#e9f1ef',
    head: 'balanced',
    headSize: 100,
    gazeX: 0,
    gazeY: 0,
    eyelashLength: 'natural',
    glasses: 'none',
    glassesColour: '#242424',
    lensColour: '#6c5040',
    lensOpacity: 20,
    mouth: 'closed',
    eyes: 'open',
    brows: 'neutral',
    nose: 'soft',
    hair: 'crop',
    ears: 'round',
    width: 110,
    position: 5,
    mouthStyle: 'soft',
    eyeStyle: 'naturalSoft',
    headwear: 'none',
    headwearColour: '#2b4f78',
    headwearPattern: 'solid',
    fiftyEnabled: false,
    fiftyColour: '#e6dfd1',
    chunniStyle: 'original',
    chunniBorderColour: '#edcda2',
    chunniWind: 0,
    fabricDrape: 'auto',
    beard: 'none',
    moustache: 'none',
    beardColour: '#26201c',
    moustacheColour: '#26201c',
    facialHair: 'none',
    facialHairColour: '#26201c',
    greyFacialHair: false,
    greyFacialHairColour: '#d4d6dc',
    thathaColour: '#20242c',
    earrings: 'none',
    wristAccessory: 'none',
    necklace: 'none',
    handProp: 'none',
    accessoryColour: '#d4a64a',
    detailFreckles: false,
    detailMole: false,
    detailBlush: false,
    detailDimples: false,
    detailSmileLines: false,
    detailBindi: false,
    detailTilak: false,
    detailKajal: false,
    shirt: 'crew',
    bottom: 'straight',
    bodyType: 'classic',
    handPose: 'auto',
    handSurface: 'auto'
  };

  const sandbox = {
    globalThis: null,
    console,
    Math,
    Object,
    Array,
    Set,
    Map,
    Number,
    String,
    Boolean,
    JSON,
    RegExp,
    state,
    cameraView: 'front',
    artworkView: (v = sandbox.cameraView) => (v === 'profileRight' ? 'profileLeft' : v),
    cameraDirections: { profileLeft: -1, left: -1, front: 0, right: 1, profileRight: 1 },
    mouthOpeningFor: () => 0,
    line: (d, w = 7) => `<path d="${d}" fill="none" stroke="#161011" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    wovenThreeQuarter: () => false,
    usesSoftChunni: () => false,
    chunniTrim: '#edcda2'
  };
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);

  const scripts = [
    'characters/motion-engine.js',
    'characters/artwork.js',
    'characters/visual-styles.js',
    'characters/mouths/renderer.js',
    'characters/eyes/renderer.js',
    'characters/heads/profiles.js',
    'characters/bodies/renderer.js',
    'characters/clothing/renderer.js',
    'characters/clothing/fabric.js',
    'characters/clothing/punjabi-suit.js',
    'characters/arms/renderer.js',
    'characters/legs/renderer.js',
    'characters/hands/renderer.js',
    'characters/shoes/renderer.js',
    'characters/headwear/renderer.js',
    'characters/headwear/profile-art.js',
    'characters/beards/renderer.js',
    'characters/moustaches/renderer.js',
    'characters/accessories/renderer.js'
  ];

  for (const rel of scripts) {
    const code = fs.readFileSync(path.resolve(rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }
  return ctx;
}

test('new beard styles render across front and profile views, including Thatha band', () => {
  const ctx = createCharacterContext();
  for (const key of ['tiedThatha', 'khullaNatural', 'ducktail', 'stubbleFade']) {
    ctx.state.beard = key;
    const front = vm.runInContext(`beardSvg(${JSON.stringify(key)})`, ctx);
    const prof = vm.runInContext(`profileBeardSvg(${JSON.stringify(key)})`, ctx);
    assert.ok(front.includes('<path'), `${key} front beard should produce SVG paths`);
    assert.ok(prof.includes('<path'), `${key} profile beard should produce SVG paths`);
  }

  ctx.state.beard = 'tiedThatha';
  ctx.state.thathaColour = '#1b3556';
  const thathaFront = vm.runInContext(`beardSvg('tiedThatha')`, ctx);
  const thathaProf = vm.runInContext(`profileBeardSvg('tiedThatha')`, ctx);
  assert.ok(thathaFront.includes('data-thatha-band'), 'tiedThatha front includes Thatha band');
  assert.ok(thathaFront.includes('#1b3556'), 'tiedThatha front uses selected Thatha colour');
  assert.ok(thathaProf.includes('data-thatha-band'), 'tiedThatha profile includes Thatha band');
  assert.ok(thathaProf.includes('#1b3556'), 'tiedThatha profile uses selected Thatha colour');
});

test('salt-and-pepper grey streaks and wispy breakup appear on beards and moustaches', () => {
  const ctx = createCharacterContext();
  ctx.state.greyFacialHair = true;
  ctx.state.greyFacialHairColour = '#dfe3ea';

  const longFront = vm.runInContext(`beardSvg('sikhLong')`, ctx);
  const longProf = vm.runInContext(`profileBeardSvg('sikhLong')`, ctx);
  const mstFront = vm.runInContext(`moustacheSvg('sikhFull', undefined, 'closed')`, ctx);
  const mstProf = vm.runInContext(`profileMoustacheSvg('sikhFull', undefined, 'closed')`, ctx);

  assert.ok(longFront.includes('data-beard-grey'), 'front beard renders grey streaks when enabled');
  assert.ok(longFront.includes('#dfe3ea'), 'front beard uses grey streak colour');
  assert.ok(longFront.includes('data-beard-wisps'), 'full beard renders wispy strand breakup');
  assert.ok(longFront.includes('data-beard-cheek-fade'), 'full beard renders upper cheek fade');
  assert.ok(longProf.includes('data-beard-grey'), 'profile beard renders grey streaks when enabled');
  assert.ok(mstFront.includes('data-moustache-grey'), 'front moustache renders grey streaks when enabled');
  assert.ok(mstProf.includes('data-moustache-grey'), 'profile moustache renders grey streaks when enabled');
});

test('new turban silhouettes, profile gap fills, Fifty underscarf, and cloth patterns render cleanly', () => {
  const ctx = createCharacterContext();
  const newTurbanKeys = ['golDastaar', 'fanDastaar', 'morniPagri', 'wattanPagri', 'parna', 'nihangDumalla', 'joora'];
  const gapFilledKeys = ['keskiCross', 'tuckedChunni', 'kufi', 'headband'];

  for (const key of [...newTurbanKeys, ...gapFilledKeys]) {
    ctx.state.headwear = key;
    const front = vm.runInContext(`headwearSvg(${JSON.stringify(key)})`, ctx);
    const prof = vm.runInContext(`profileHeadwearLayer('headwearFront', ${JSON.stringify(key)})`, ctx);
    assert.ok(front && front.includes('<path'), `${key} front headwear renders paths`);
    assert.ok(prof && prof.includes('<path'), `${key} dedicated profile headwear renders paths`);
  }

  ctx.state.headwear = 'parna';
  const parnaBackFront = vm.runInContext(`headwearBackSvg('parna')`, ctx);
  const parnaBackProf = vm.runInContext(`profileHeadwearLayer('headwearBack', 'parna')`, ctx);
  assert.ok(parnaBackFront.includes('<path'), 'parna renders back tail layer in front view');
  assert.ok(parnaBackProf.includes('<path'), 'parna renders back tail layer in profile view');

  ctx.state.headwear = 'morniPagri';
  ctx.state.fiftyEnabled = true;
  ctx.state.fiftyColour = '#f1eadc';
  const morniFront = vm.runInContext(`headwearSvg('morniPagri')`, ctx);
  const morniProf = vm.runInContext(`profileHeadwearLayer('headwearFront', 'morniPagri')`, ctx);
  assert.ok(morniFront.includes('data-fifty-underscarf="front"'), 'Fifty underscarf appears in front turban');
  assert.ok(morniProf.includes('data-fifty-underscarf="profile"'), 'Fifty underscarf appears in profile turban');
  assert.ok(morniFront.includes('#f1eadc'), 'Fifty underscarf uses custom colour');

  for (const pat of ['camo', 'houndstooth', 'polka', 'wovenBorder']) {
    ctx.state.headwearPattern = pat;
    const patFront = vm.runInContext(`headwearSvg('morniPagri')`, ctx);
    const patProf = vm.runInContext(`profileHeadwearLayer('headwearFront', 'morniPagri')`, ctx);
    assert.ok(patFront.includes(`data-cloth-pattern="${pat}"`), `front pattern ${pat} renders`);
    assert.ok(patProf.includes(`data-cloth-pattern="${pat}"`), `profile pattern ${pat} renders`);
    assert.ok(patFront.includes('<pattern id="cloth-pat-'), `front pattern ${pat} defines SVG pattern`);
  }
});

test('accessories, hand props, facial details, and eyelash lengths render across all visual styles', () => {
  const ctx = createCharacterContext();
  const styles = vm.runInContext(`Object.keys(CHARACTER_VISUAL_STYLES)`, ctx);
  assert.equal(styles.length, 8);
  assert.ok(styles.includes('premiumPop'));

  for (const styleKey of styles) {
    ctx.state.visualStyle = styleKey;
    ctx.state.earrings = 'jhumka';
    ctx.state.wristAccessory = 'kara';
    ctx.state.necklace = 'pendant';
    ctx.state.handProp = 'teacup';
    ctx.state.eyelashLength = 'long';
    ctx.state.detailFreckles = true;
    ctx.state.detailMole = true;
    ctx.state.detailBlush = true;
    ctx.state.detailDimples = true;
    ctx.state.detailSmileLines = true;
    ctx.state.detailBindi = true;
    ctx.state.detailTilak = true;
    ctx.state.detailKajal = true;

    const earL = vm.runInContext(`earringSvg('L', 'jhumka', 'round')`, ctx);
    const wristR = vm.runInContext(`wristAccessorySvg(1, 'front', 'kara')`, ctx);
    const neckFront = vm.runInContext(`necklaceSvg(false, 'pendant')`, ctx);
    const propL = vm.runInContext(`handPropSvg('teacup', -1)`, ctx);
    const detailsFront = vm.runInContext(`facialDetailsSvg(false)`, ctx);
    const detailsProf = vm.runInContext(`facialDetailsSvg(true)`, ctx);
    const eyesFront = vm.runInContext(`eyesSvg('open')`, ctx);

    assert.ok(earL.includes('data-accessory-ear="jhumka"'), `earrings render in ${styleKey}`);
    assert.ok(wristR.includes('data-wrist-accessory="kara"'), `kara renders in ${styleKey}`);
    assert.ok(neckFront.includes('data-neck-accessory="pendant"'), `pendant renders in ${styleKey}`);
    assert.ok(propL.includes('data-hand-prop="teacup"'), `teacup renders in ${styleKey}`);
    assert.ok(detailsFront.includes('data-face-detail="freckles"'), `freckles render in ${styleKey}`);
    assert.ok(detailsFront.includes('data-face-detail="bindi"'), `bindi renders in ${styleKey}`);
    assert.ok(detailsProf.includes('data-face-detail="smileLines"'), `profile smileLines render in ${styleKey}`);
    assert.ok(eyesFront.includes('data-eye-lashes="long"'), `long eyelashes render in ${styleKey}`);
    assert.ok(eyesFront.includes('data-eye-kajal='), `kajal renders in ${styleKey}`);
  }
});

test('arm rig slots mount wristwear inside rig-wrist and hand prop inside hand-action', () => {
  const ctx = createCharacterContext();
  ctx.state.wristAccessory = 'kara';
  ctx.state.handProp = 'book';
  ctx.state.gestureSide = -1;
  ctx.state.pose = 'relaxed';

  const leftArm = vm.runInContext(`rigArmSvg(-1, 'front')`, ctx);
  const rightArm = vm.runInContext(`rigArmSvg(1, 'front')`, ctx);
  const torso = vm.runInContext(`bodyRigSvg('relaxed', 'front', true)`, ctx);

  assert.ok(leftArm.includes('data-hand-prop="book"'), 'left arm renders book prop in hand slot');
  assert.ok(!rightArm.includes('data-hand-prop="book"'), 'right arm does not duplicate left-hand book prop');
  assert.ok(rightArm.includes('data-wrist-accessory="kara"'), 'right arm renders Sikh Kara inside rig-wrist');
  assert.ok(!leftArm.includes('data-wrist-accessory="kara"'), 'Kara stays on right wrist only');
  assert.ok(torso.includes('data-wrist-slot'), 'body rig includes wrist slot');
  assert.ok(torso.includes('data-hand-prop'), 'body rig includes hand prop container');
});

test('styled shoes produce clean well-formed SVG tags without broken attributes', () => {
  const ctx = createCharacterContext();
  for (const styleKey of ['premium', 'storybook', 'farside', 'sundayComics']) {
    ctx.state.visualStyle = styleKey;
    const sneaker = vm.runInContext(`sneakerSvg(0)`, ctx);
    const jutti = vm.runInContext(`juttiSvg(0)`, ctx);
    assert.ok(!sneaker.includes('<defs') || /<path[^>]*\/>\s*<defs>/.test(sneaker), `sneaker SVG in ${styleKey} closes <path/> before <defs>`);
    assert.ok(!jutti.includes('<defs') || /<path[^>]*\/>\s*<defs>/.test(jutti), `jutti SVG in ${styleKey} closes <path/> before <defs>`);
  }
});

test('wrist accessories render in front of long sleeves and hand props raise resting/profile arms', () => {
  const ctx = createCharacterContext();
  ctx.state.shirt = 'kurta';
  ctx.state.wristAccessory = 'kara';
  ctx.state.handProp = 'book';
  ctx.state.gestureSide = -1;
  ctx.state.armPose = 'rest';

  const rightArm = vm.runInContext(`rigArmSvg(1, 'front')`, ctx);
  const leftArm = vm.runInContext(`rigArmSvg(-1, 'front')`, ctx);
  for (const [label, markup] of [['rightArm', rightArm], ['leftArm', leftArm]]) {
    const opens = (markup.match(/<g\b/g) || []).length;
    const closes = (markup.match(/<\/g>/g) || []).length;
    assert.equal(opens, closes, `${label} has balanced <g> tags (${opens} vs ${closes})`);
  }
  const fullBody = vm.runInContext(`bodyRigSvg('relaxed', 'front', true)`, ctx);
  const arm1Start = fullBody.indexOf('<g data-rig-arm="1"');
  const armMinus1Start = fullBody.indexOf('<g data-rig-arm="-1"');
  assert.ok(arm1Start > -1 && armMinus1Start > arm1Start, 'both arms appear in bodyRigSvg');
  const between = fullBody.slice(arm1Start, armMinus1Start);
  assert.equal((between.match(/<g\b/g) || []).length, (between.match(/<\/g>/g) || []).length, 'arm 1 closes completely before arm -1 opens');

  const sleeveIdx = rightArm.indexOf('data-sleeve-surface');
  const wristSlotIdx = rightArm.indexOf('data-wrist-slot');
  assert.ok(sleeveIdx > -1 && wristSlotIdx > sleeveIdx, 'wrist accessory slot renders after long sleeve surface');

  const frontPose = vm.runInContext(`restingBodyPose('front')`, ctx);
  assert.notEqual(frontPose.left[1], 0, 'active hand prop lifts resting arm elbow even in full-body view');

  const profPose = vm.runInContext(`restingBodyPose('profileLeft')`, ctx);
  assert.notEqual(profPose.right[1], 0, 'profileLeft routes resting hand prop to near visible right arm');
});

test('chunni pattern overlays, mapRigPath H/V/l commands, and empty ear guard work cleanly', () => {
  const ctx = createCharacterContext();
  const coreSrc = fs.readFileSync(path.resolve('characters/studio-core.js'), 'utf8');
  const mapStart = coreSrc.indexOf('function mapRigPath(');
  const mapEnd = coreSrc.indexOf('function poseChunniDrape(');
  const inkStart = coreSrc.indexOf('const drawnHeadSilhouettes=');
  const inkEnd = coreSrc.indexOf('function cameraMarkup(');
  assert.ok(mapStart > -1 && mapEnd > mapStart && inkStart > -1 && inkEnd > inkStart, 'located studio-core pure helpers');
  vm.runInContext(coreSrc.slice(mapStart, mapEnd) + '\n' + coreSrc.slice(inkStart, inkEnd), ctx, { filename: 'studio-core-helpers.js' });

  for (const styleKey of ['farside', 'physicalComedy', 'storybook']) {
    ctx.state.visualStyle = styleKey;
    assert.equal(vm.runInContext(`headSilhouetteInk('earLeft', '')`, ctx), '', `${styleKey} empty ear returns empty string`);
    assert.equal(vm.runInContext(`headSilhouetteInk('earRight', '')`, ctx), '', `${styleKey} empty right ear returns empty string`);
  }

  const mapped = vm.runInContext(`mapRigPath('M10 10 H30 h5 V40 v-5 l3 4 Z', (x, y) => ({ x: x + 1, y: y + 2 }))`, ctx);
  assert.ok(mapped.startsWith('M 11.0000 12.0000 L 31.0000 12.0000 L 36.0000 12.0000 L 36.0000 42.0000 L 36.0000 37.0000 L 39.0000 41.0000 Z'), `mapRigPath handles H/h/V/v/l: ${mapped}`);

  ctx.state.visualStyle = 'farside';
  ctx.state.headwear = 'chunni';
  ctx.state.headwearPattern = 'houndstooth';
  const chunniArt = vm.runInContext(`headwearSvg('chunni')`, ctx);
  assert.ok(!chunniArt.includes('data-headwear-style='), 'chunni skips non-chunni headwear front overlay');
  assert.ok(chunniArt.includes('<pattern id="cloth-pat-'), 'patterned chunni includes SVG pattern');

  ctx.usesSoftChunni = () => false;
  ctx.chunniPoint = (x, y) => ({ x: x + 2, y: y - 1 });
  const projected = vm.runInContext(`projectedChunniSvg(${JSON.stringify(chunniArt)}, 'front')`, ctx);
  assert.ok(projected.includes('<pattern id="cloth-pat-'), 'projectedChunniSvg preserves <pattern> blocks unmodified');
  assert.ok(projected.includes('data-chunni-source='), 'projectedChunniSvg warps chunni paths cleanly');
});

test('joora covers full head, temples, sideburns, and nape across front, profile, and visual styles', () => {
  const ctx = createCharacterContext();
  ctx.state.headwear = 'joora';
  ctx.state.hairColour = '#4b3123';
  ctx.state.headwearColour = '#c73a48';
  assert.equal(vm.runInContext(`EXTRA_HEADWEAR_LABELS.joora`, ctx), 'Joora (topknot hair)');

  for (const styleKey of ['premium', 'storybook', 'farside', 'sundayComics']) {
    ctx.state.visualStyle = styleKey;
    const front = vm.runInContext(`headwearSvg('joora')`, ctx);
    const back = vm.runInContext(`headwearBackSvg('joora')`, ctx);
    const profFront = vm.runInContext(`profileHeadwearLayer('headwearFront', 'joora')`, ctx);
    const profBack = vm.runInContext(`profileHeadwearLayer('headwearBack', 'joora')`, ctx);

    assert.ok(front.includes('#4b3123'), `front joora adapts to hairColour in ${styleKey}`);
    assert.ok(front.includes('#c73a48'), `front joora uses headwearColour for ribbon band in ${styleKey}`);
    assert.ok(front.includes('L93 84') && front.includes('L14 84Z'), `front joora extends sideburns down in front of ears (${styleKey})`);
    assert.ok(back.includes('16 105') && back.includes('86 105'), `front-view headwearBack fills nape behind ears (${styleKey})`);
    assert.ok(profFront.includes('M14 96') && profFront.includes('33 108'), `profile joora covers back of skull and nape (${styleKey})`);
    assert.ok(profBack.includes('<path'), `profile joora renders back nape layer (${styleKey})`);
    assert.ok(front.includes(`data-headwear-style="${styleKey}"`), `front joora applies ${styleKey} shading overlay`);
    assert.ok(profFront.includes(`data-headwear-style="${styleKey}"`), `profile joora applies ${styleKey} shading overlay`);

    for (const [label, markup] of [['front', front], ['back', back], ['profFront', profFront], ['profBack', profBack]]) {
      assert.equal((markup.match(/<g\b/g) || []).length, (markup.match(/<\/g>/g) || []).length, `joora ${label} has balanced <g> tags`);
    }
  }
});

test('new women Punjabi dresses appear under dress template and render cleanly in front, 3/4, and profile views', () => {
  const ctx = createCharacterContext();
  const punjabiDresses = [
    'patialaShahiDress',
    'phulkariBridalSuit',
    'kalidarAnarkali',
    'punjabiSharara',
    'punjabiLehenga',
    'punjabiCottonSuit'
  ];

  for (const dressKey of punjabiDresses) {
    const record = vm.runInContext(`WARDROBE[${JSON.stringify(dressKey)}]`, ctx);
    assert.ok(record, `${dressKey} exists in WARDROBE`);
    assert.equal(record.template, 'dress', `${dressKey} appears in Dresses category`);
    assert.equal(record.dupatta, true, `${dressKey} includes dupatta`);
    assert.equal(record.jutti, true, `${dressKey} pairs with jutti`);

    ctx.state.shirt = dressKey;
    ctx.state.shirtColour = record.suggestedColour;
    for (const styleKey of ['premium', 'storybook', 'farside']) {
      ctx.state.visualStyle = styleKey;
      for (const view of ['front', 'left', 'profileLeft']) {
        const rig = vm.runInContext(`bodyRigSvg('relaxed', ${JSON.stringify(view)}, true)`, ctx);
        assert.ok(rig.includes('<path'), `${dressKey} renders SVG in ${view}/${styleKey}`);
        assert.equal((rig.match(/<g\b/g) || []).length, (rig.match(/<\/g>/g) || []).length, `${dressKey} ${view}/${styleKey} has balanced <g> tags`);
      }
    }
  }
});


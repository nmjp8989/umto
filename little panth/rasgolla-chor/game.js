const art = {"home":"./assets/home.webp","lane":"./assets/lane.webp","market":"./assets/market.webp","rail":"./assets/rail.webp","tea":"./assets/tea.webp","mela":"./assets/mela.webp","road":"./assets/road.webp","bank":"./assets/bank.webp","shop":"./assets/shop.webp","kalu":"./assets/kalu.webp","logo":"../little-panth-logo.svg"};
const get = id => document.getElementById(id);
const root = get('stage');
const panel = document.querySelector('.panel');
const game = document.querySelector('.game');
const floorObserver = new ResizeObserver(() => {
 const distance = game.getBoundingClientRect().bottom - panel.getBoundingClientRect().top;
 root.style.setProperty('--panel-clearance', (distance + 8) + 'px');
});
floorObserver.observe(panel);floorObserver.observe(game);
get('brand').src = art.logo;
const svg = (content,box='0 0 100 80') => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'" aria-hidden="true">'+content+'</svg>';
const drawings = {
 box: svg('<path d="M12 29 37 14h49l-21 16Z" fill="#edc689" stroke="#68442b" stroke-width="2"/><path d="m65 30 21-16v41L65 70Z" fill="#99653c" stroke="#68442b" stroke-width="2"/><path d="M12 29h53v41H12Z" fill="#cf9b61" stroke="#68442b" stroke-width="2"/><path d="M40 70V30l21-16M12 46h53l21-16M39 31q-25-28-12-25 11 2 13 24 15-21 22-15 5 9-22 15" fill="none" stroke="#aa3535" stroke-width="4" stroke-linecap="round"/>'),
 string: svg('<path d="M9 64q62 10 60-25C67 12 23 10 27 33s67 22 66-15" fill="none" stroke="#ffe0a1" stroke-width="12" stroke-linecap="round"/><path d="M9 64q62 10 60-25C67 12 23 10 27 33s67 22 66-15" fill="none" stroke="#a62d3a" stroke-width="7" stroke-linecap="round"/>'),
 sweet: svg('<ellipse cx="49" cy="63" rx="29" ry="7" fill="#6c3b1c" opacity=".45"/><circle cx="50" cy="40" r="24" fill="#fff2ce" stroke="#bd965e" stroke-width="3"/><path d="M33 38q3-12 14-14" fill="none" stroke="#fffdf3" stroke-linecap="round" stroke-width="6"/>'),
 drop: svg('<path d="M48 12q20 22 20 34a20 17 0 1 1-40 0q0-12 20-34" fill="#d99641" stroke="#744617" stroke-width="3"/><path d="M39 37q-5 11 3 13" fill="none" stroke="#ffe6a4" stroke-linecap="round" stroke-width="4"/>'),
 cart: svg('<path d="M9 26h80L77 51H20Z" fill="#dd9251" stroke="#573820" stroke-width="3"/><path d="M10 32h77M15 40h68" stroke="#94562f" stroke-width="3"/><circle cx="27" cy="57" r="12" fill="#7f5634" stroke="#3c3025" stroke-width="4"/><circle cx="70" cy="57" r="12" fill="#7f5634" stroke="#3c3025" stroke-width="4"/>'),
 cow: svg('<path d="M10 38q0-14 20-16l29 3 14-8 15 9 7 13-12 8-14-2-9 12H54l-2-15H32l-1 18h-8l-1-17Z" fill="#f5e4d0" stroke="#624638" stroke-width="3"/><path d="M72 20l-7-9m19 11 8-11M19 27l-8-9-6 3" fill="none" stroke="#654735" stroke-width="3"/><path d="M28 23q-4 11 6 17l13 1-4-18M75 21l5 22 8-3-3-15" fill="#a16b48"/><circle cx="86" cy="32" r="2.2" fill="#28211d"/>'),
 rock: svg('<path d="m14 60 9-22 18-16 24 4 17 18 5 17Z" fill="#a59983" stroke="#5d5550" stroke-width="3"/><path d="m15 60 27-18 22-16M42 43l15 17" fill="none" stroke="#776b60" stroke-width="3"/>'),
 cup: svg('<path d="m21 22 9 41h38l10-41Z" fill="#ba653d" stroke="#60382a" stroke-width="3"/><ellipse cx="50" cy="22" rx="28" ry="10" fill="#e3a46d" stroke="#60382a" stroke-width="3"/><ellipse cx="50" cy="23" rx="20" ry="5" fill="#854719"/>'),
 drum: svg('<path d="M14 36Q48 16 86 35L83 55Q48 69 17 56Z" fill="#a24e33" stroke="#543d30" stroke-width="3"/><path d="m25 35 8 25 11-31 12 33 9-34 10 29" stroke="#f2ce8b" stroke-width="3" fill="none"/><ellipse cx="17" cy="46" rx="10" ry="13" fill="#edd6a7" stroke="#543d30" stroke-width="3"/><ellipse cx="86" cy="45" rx="9" ry="13" fill="#edd6a7" stroke="#543d30" stroke-width="3"/>'),
 bike: svg('<g stroke="#f2d5a2" stroke-width="3" fill="none"><circle cx="21" cy="58" r="15"/><circle cx="77" cy="58" r="15"/></g><g stroke="currentColor" stroke-width="4" fill="none"><path d="M21 58 38 32l22 26H21l16-25h30l10 25-15-38h10M33 29h11"/><g class="wheel-spin"><path d="M9 58h24m-12-12v24"/></g><g class="wheel-spin"><path d="M65 58h24m-12-12v24"/></g></g><path d="M35 29h11" stroke="#242720" stroke-width="7" stroke-linecap="round"/>')
};
const scenes = {
 start:{bg:'home',place:'ਬੀਜੀ ਦਾ ਘਰ',speaker:'Little Panth',title:true,line:'ਚੌਵੀ ਰਸਗੁੱਲੇ। ਇੱਕ ਖੜਕਦੀ ਘੰਟੀ। ਇੱਕ ਵੱਡੀ ਚੋਰੀ।',next:'errand',button:'ਖੇਡ ਸ਼ੁਰੂ ਕਰੋ',cast:[['sidak',32,40],['meher',62,37]]},
 errand:{bg:'home',place:'ਬੀਜੀ ਦਾ ਘਰ',speaker:'ਬੀਜੀ',line:'ਮਾਸੀ ਜੀ ਅੰਮ੍ਰਿਤਸਰੋਂ ਸੱਤ ਵਜੇ ਆਉਣਗੇ। ਹਲਵਾਈ ਅੰਕਲ ਤੋਂ ਚੌਵੀ ਰਸਗੁੱਲੇ ਲੈ ਆਓ। ਸਿੱਧੇ ਘਰ ਮੁੜਨਾ!',next:'lane',cast:[['sidak',19,34],['meher',44,30],['beeji',74,43]]},
 lane:{bg:'lane',place:'ਮੁਹੱਲੇ ਦੀ ਗਲੀ',speaker:'ਸਿਦਕ',line:'ਪੈਸੇ ਮੇਰੇ ਕੋਲ ਨੇ। ਮੇਹਰ, ਛੋਟੀ ਗਲੀ ਰਾਹੀਂ ਚੱਲੀਏ।',next:'shop',cast:[['sidak',29,40],['meher',62,36]]},
 shop:{bg:'shop',place:'ਮਿਠਾਈ ਦੀ ਦੁਕਾਨ',speaker:'ਹਲਵਾਈ ਅੰਕਲ',line:'ਚੌਵੀ ਰਸਗੁੱਲੇ ਮਿੱਟੀ ਦੀ ਹਾਂਡੀ ਵਿੱਚ। ਡੱਬੇ ਨੂੰ ਸਿੱਧਾ ਰੱਖਣਾ। ਚਾਸ਼ਨੀ ਨੂੰ ਵੀ ਚੱਕਰ ਆ ਜਾਂਦੇ ਨੇ!',next:'tie',cast:[['sidak',19,36],['meher',45,32],['halwai',75,44]]},
 tie:{bg:'shop',place:'ਮਿਠਾਈ ਦੀ ਦੁਕਾਨ',speaker:'ਮੇਹਰ',line:'ਲਾਲ ਡੋਰੀ ਨਾਲ ਡੱਬਾ ਬੰਨ੍ਹ ਲਈਏ।',next:'snatch',mode:'tie',cast:[['sidak',21,36],['meher-point',47,32]]},
 snatch:{bg:'market',place:'ਬਾਜ਼ਾਰ',speaker:'ਸਿਦਕ',line:'ਓਏ! ਕਾਲੇ ਸਾਈਕਲ ਵਾਲਾ ਡੱਬਾ ਲੈ ਗਿਆ! ਮੇਰੇ ਹੱਥ ’ਚ ਤਾਂ ਡੋਰੀ ਹੀ ਰਹਿ ਗਈ।',next:'trail',sfx:'bell',cast:[['sidak',25,39],['meher-point',52,34]]},
 trail:{bg:'market',place:'ਬਾਜ਼ਾਰ',speaker:'ਮੇਹਰ',line:'ਮੈਂ ਉਹਦਾ ਚੀਂ-ਚੀਂ ਕਰਦਾ ਪੈਡਲ ਸੁਣਿਆ! ਵੇਖ, ਚਾਸ਼ਨੀ ਦੀਆਂ ਬੂੰਦਾਂ। ਇਨ੍ਹਾਂ ਦੇ ਪਿੱਛੇ ਚੱਲੀਏ।',next:'market',cast:[['sidak',26,39],['meher-point',58,35]]},
 market:{bg:'market',place:'ਬਾਜ਼ਾਰ',speaker:'ਚਾਸ਼ਨੀ ਦਾ ਪਿੱਛਾ ਕਰੋ',line:'ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਸਰਕੋ। ਗੱਡਿਆਂ ਤੇ ਗਾਵਾਂ ਤੋਂ ਬਚੋ। ਬੂੰਦਾਂ ਤੁਹਾਨੂੰ ਰਾਹ ਦਿਖਾਉਣਗੀਆਂ।',next:'rail',mode:'runner'},
 rail:{bg:'rail',place:'ਰੇਲਵੇ ਫਾਟਕ',speaker:'ਮੇਹਰ',line:'ਪਹਿਲਾਂ ਰੇਲ ਲੰਘਣ ਦਿਓ। ਫਾਟਕ ਪੂਰਾ ਖੁੱਲ੍ਹੇ ਤਾਂ ਹੀ ਪਾਰ ਜਾਵਾਂਗੇ।',next:'tea',mode:'rail',cast:[['sidak',24,24,18],['meher',43,22,18]]},
 tea:{bg:'tea',place:'ਚਾਹ ਵਾਲੀ ਗਲੀ',speaker:'ਚਾਹ ਵਾਲੇ ਅੰਕਲ',line:'ਉਹ ਕਹਿੰਦਾ ਸੀ ਡੱਬਾ ਉਹਦਾ ਆਪਣਾ ਹੈ। ਤੁਸੀਂ ਕੀ ਵੇਖਿਆ?',next:'mela',mode:'tea',cast:[['sidak',19,34],['meher-point',46,31],['chai',75,41]]},
 mela:{bg:'mela',place:'ਮੇਲੇ ਦਾ ਪੰਡਾਲ',speaker:'ਮੇਹਰ',line:'ਢੋਲਾਂ ਦੀ ਆਵਾਜ਼ ਬਹੁਤ ਉੱਚੀ ਹੈ। ਉਹ ਕਿਹੜੀ ਆਵਾਜ਼ ਸੀ ਜਿਸ ਤੋਂ ਸਾਨੂੰ ਸਾਈਕਲ ਦਾ ਪਤਾ ਲੱਗਿਆ?',next:'canal',mode:'mela',cast:[['sidak',25,38],['meher',57,34]]},
 canal:{bg:'road',place:'ਨਹਿਰ ਵਾਲੀ ਸੜਕ',speaker:'ਆਖ਼ਰੀ ਮੋੜ',line:'ਪੱਥਰਾਂ ਤੇ ਗੱਡਿਆਂ ਤੋਂ ਬਚੋ। ਚਾਸ਼ਨੀ ਦੀਆਂ ਬੂੰਦਾਂ ਨਹਿਰ ਤੱਕ ਜਾਂਦੀਆਂ ਨੇ।',next:'bank',mode:'runner'},
 bank:{bg:'bank',place:'ਨਹਿਰ ਦਾ ਕੰਢਾ',speaker:'ਕਾਲੂ ਚਾਚਾ',line:'ਮੈਨੂੰ ਮਾਫ਼ ਕਰ ਦਿਓ। ਮੇਰੀ ਧੀ ਕਈ ਦਿਨਾਂ ਤੋਂ ਰਸਗੁੱਲੇ ਮੰਗਦੀ ਸੀ। ਮੇਰੇ ਕੋਲ ਪੈਸੇ ਨਹੀਂ ਸਨ। ਅੱਧੇ ਤਾਂ ਮੈਂ ਆਪ ਹੀ ਖਾ ਲਏ।',next:'help',cast:[['sidak',17,33],['meher',43,31],['kalu',75,42]]},
 help:{bg:'bank',place:'ਨਹਿਰ ਦਾ ਕੰਢਾ',speaker:'ਮੇਹਰ',line:'ਇੱਕ ਰਸਗੁੱਲਾ ਹੁਣ ਲੈ ਲਓ। ਪਰ ਜੋ ਹੋਇਆ, ਉਹ ਬੀਜੀ ਨੂੰ ਦੱਸਾਂਗੇ। ਤੁਹਾਡੇ ਕੋਲ ਸਾਈਕਲ ਹੈ। ਅੰਕਲ ਨੂੰ ਮਿਠਾਈ ਘਰਾਂ ਤੱਕ ਪਹੁੰਚਾਉਣ ਵਾਲਾ ਚਾਹੀਦਾ।',next:'return',mode:'share',cast:[['sidak',17,33],['meher-point',42,31],['kalu',75,42]]},
 return:{bg:'home',place:'ਬੀਜੀ ਦਾ ਘਰ',speaker:'ਸਿਦਕ',line:'ਬੀਜੀ, ਡੱਬਾ ਕਾਲੂ ਚਾਚਾ ਲੈ ਗਏ ਸਨ। ਅਸੀਂ ਲੱਭ ਲਿਆ, ਪਰ ਹੁਣ ਅੱਧੇ ਹੀ ਬਚੇ ਨੇ।',next:'beeji',cast:[['sidak',19,35],['meher',44,31],['beeji',75,42]]},
 beeji:{bg:'home',place:'ਬੀਜੀ ਦਾ ਘਰ',speaker:'ਬੀਜੀ',line:'ਮੈਂ ਨਿੱਕੀ ਹੁੰਦੀ ਤਾਂ ਪੂਰਾ ਡੱਬਾ ਖਾ ਗਈ ਸੀ! ਕਾਲੂ, ਮੇਰੀ ਇਹ ਚਿੱਠੀ ਹਲਵਾਈ ਕੋਲ ਲੈ ਜਾ।',next:'job',cast:[['sidak',18,34],['beeji',48,42],['kalu',77,43]]},
 job:{bg:'shop',place:'ਮਿਠਾਈ ਦੀ ਦੁਕਾਨ',speaker:'ਹਲਵਾਈ ਅੰਕਲ',line:'ਕੱਲ੍ਹ ਤੋਂ ਮੇਰੇ ਨਾਲ ਮਿਠਾਈ ਪਹੁੰਚਾਉਣ ਦਾ ਕੰਮ ਕਰੀਂ। ਆਹ ਹਾਂਡੀ ਤੇਰੀ ਧੀ ਲਈ ਹੈ।',next:'end',cast:[['halwai',28,43],['kalu',64,44]]},
 end:{bg:'home',place:'ਬੀਜੀ ਦਾ ਘਰ',speaker:'ਮਾਸੀ ਜੀ',line:'ਦਰਜਨ ਰਸਗੁੱਲੇ ਤੇ ਸਾਰੇ ਇਕੱਠੇ? ਵਾਹ! ਵੰਡ ਕੇ ਖਾਈਏ ਤਾਂ ਸਾਰਿਆਂ ਲਈ ਕਾਫ਼ੀ ਨੇ।',cast:[['sidak',18,35],['meher',46,32],['massi',76,44]]}
};
const musicIcon = svg('<path d="M23 32h16l18-14v44L39 48H23Z" fill="currentColor"/><path d="M67 30q11 10 0 20m8-28q20 18 0 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>');
const muteIcon = svg('<path d="M23 32h16l18-14v44L39 48H23Z" fill="currentColor"/><path d="m66 32 15 16m0-16L66 48" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>');
let soundOn=true, spokenReady=false, audio,sceneKey,run,railTimer,frame,railPhase='closed';
const dialogueClips = {"start":"./audio/start.mp3","errand":"./audio/errand.mp3","lane":"./audio/lane.mp3","shop":"./audio/shop.mp3","tie":"./audio/tie.mp3","snatch":"./audio/snatch.mp3","trail":"./audio/trail.mp3","market":"./audio/market.mp3","rail":"./audio/rail.mp3","tea":"./audio/tea.mp3","mela":"./audio/mela.mp3","canal":"./audio/canal.mp3","bank":"./audio/bank.mp3","help":"./audio/help.mp3","return":"./audio/return.mp3","beeji":"./audio/beeji.mp3","job":"./audio/job.mp3","end":"./audio/end.mp3","tie-done":"./audio/tie-done.mp3","tie-pull":"./audio/tie-pull.mp3","tea-yes":"./audio/tea-yes.mp3","tea-hint":"./audio/tea-hint.mp3","mela-yes":"./audio/mela-yes.mp3","mela-hint":"./audio/mela-hint.mp3","share-done":"./audio/share-done.mp3","rail-wait":"./audio/rail-wait.mp3","rail-clear":"./audio/rail-clear.mp3","market-done":"./audio/market-done.mp3","canal-done":"./audio/canal-done.mp3","chase-retry":"./audio/chase-retry.mp3"};
const dialogueIds = {"ਚੌਵੀ ਰਸਗੁੱਲੇ। ਇੱਕ ਖੜਕਦੀ ਘੰਟੀ। ਇੱਕ ਵੱਡੀ ਚੋਰੀ।":"start","ਮਾਸੀ ਜੀ ਅੰਮ੍ਰਿਤਸਰੋਂ ਸੱਤ ਵਜੇ ਆਉਣਗੇ। ਹਲਵਾਈ ਅੰਕਲ ਤੋਂ ਚੌਵੀ ਰਸਗੁੱਲੇ ਲੈ ਆਓ। ਸਿੱਧੇ ਘਰ ਮੁੜਨਾ!":"errand","ਪੈਸੇ ਮੇਰੇ ਕੋਲ ਨੇ। ਮੇਹਰ, ਛੋਟੀ ਗਲੀ ਰਾਹੀਂ ਚੱਲੀਏ।":"lane","ਚੌਵੀ ਰਸਗੁੱਲੇ ਮਿੱਟੀ ਦੀ ਹਾਂਡੀ ਵਿੱਚ। ਡੱਬੇ ਨੂੰ ਸਿੱਧਾ ਰੱਖਣਾ। ਚਾਸ਼ਨੀ ਨੂੰ ਵੀ ਚੱਕਰ ਆ ਜਾਂਦੇ ਨੇ!":"shop","ਲਾਲ ਡੋਰੀ ਨਾਲ ਡੱਬਾ ਬੰਨ੍ਹ ਲਈਏ।":"tie","ਓਏ! ਕਾਲੇ ਸਾਈਕਲ ਵਾਲਾ ਡੱਬਾ ਲੈ ਗਿਆ! ਮੇਰੇ ਹੱਥ ’ਚ ਤਾਂ ਡੋਰੀ ਹੀ ਰਹਿ ਗਈ।":"snatch","ਮੈਂ ਉਹਦਾ ਚੀਂ-ਚੀਂ ਕਰਦਾ ਪੈਡਲ ਸੁਣਿਆ! ਵੇਖ, ਚਾਸ਼ਨੀ ਦੀਆਂ ਬੂੰਦਾਂ। ਇਨ੍ਹਾਂ ਦੇ ਪਿੱਛੇ ਚੱਲੀਏ।":"trail","ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਸਰਕੋ। ਗੱਡਿਆਂ ਤੇ ਗਾਵਾਂ ਤੋਂ ਬਚੋ। ਬੂੰਦਾਂ ਤੁਹਾਨੂੰ ਰਾਹ ਦਿਖਾਉਣਗੀਆਂ।":"market","ਪਹਿਲਾਂ ਰੇਲ ਲੰਘਣ ਦਿਓ। ਫਾਟਕ ਪੂਰਾ ਖੁੱਲ੍ਹੇ ਤਾਂ ਹੀ ਪਾਰ ਜਾਵਾਂਗੇ।":"rail","ਉਹ ਕਹਿੰਦਾ ਸੀ ਡੱਬਾ ਉਹਦਾ ਆਪਣਾ ਹੈ। ਤੁਸੀਂ ਕੀ ਵੇਖਿਆ?":"tea","ਢੋਲਾਂ ਦੀ ਆਵਾਜ਼ ਬਹੁਤ ਉੱਚੀ ਹੈ। ਉਹ ਕਿਹੜੀ ਆਵਾਜ਼ ਸੀ ਜਿਸ ਤੋਂ ਸਾਨੂੰ ਸਾਈਕਲ ਦਾ ਪਤਾ ਲੱਗਿਆ?":"mela","ਪੱਥਰਾਂ ਤੇ ਗੱਡਿਆਂ ਤੋਂ ਬਚੋ। ਚਾਸ਼ਨੀ ਦੀਆਂ ਬੂੰਦਾਂ ਨਹਿਰ ਤੱਕ ਜਾਂਦੀਆਂ ਨੇ।":"canal","ਮੈਨੂੰ ਮਾਫ਼ ਕਰ ਦਿਓ। ਮੇਰੀ ਧੀ ਕਈ ਦਿਨਾਂ ਤੋਂ ਰਸਗੁੱਲੇ ਮੰਗਦੀ ਸੀ। ਮੇਰੇ ਕੋਲ ਪੈਸੇ ਨਹੀਂ ਸਨ। ਅੱਧੇ ਤਾਂ ਮੈਂ ਆਪ ਹੀ ਖਾ ਲਏ।":"bank","ਇੱਕ ਰਸਗੁੱਲਾ ਹੁਣ ਲੈ ਲਓ। ਪਰ ਜੋ ਹੋਇਆ, ਉਹ ਬੀਜੀ ਨੂੰ ਦੱਸਾਂਗੇ। ਤੁਹਾਡੇ ਕੋਲ ਸਾਈਕਲ ਹੈ। ਅੰਕਲ ਨੂੰ ਮਿਠਾਈ ਘਰਾਂ ਤੱਕ ਪਹੁੰਚਾਉਣ ਵਾਲਾ ਚਾਹੀਦਾ।":"help","ਬੀਜੀ, ਡੱਬਾ ਕਾਲੂ ਚਾਚਾ ਲੈ ਗਏ ਸਨ। ਅਸੀਂ ਲੱਭ ਲਿਆ, ਪਰ ਹੁਣ ਅੱਧੇ ਹੀ ਬਚੇ ਨੇ।":"return","ਮੈਂ ਨਿੱਕੀ ਹੁੰਦੀ ਤਾਂ ਪੂਰਾ ਡੱਬਾ ਖਾ ਗਈ ਸੀ! ਕਾਲੂ, ਮੇਰੀ ਇਹ ਚਿੱਠੀ ਹਲਵਾਈ ਕੋਲ ਲੈ ਜਾ।":"beeji","ਕੱਲ੍ਹ ਤੋਂ ਮੇਰੇ ਨਾਲ ਮਿਠਾਈ ਪਹੁੰਚਾਉਣ ਦਾ ਕੰਮ ਕਰੀਂ। ਆਹ ਹਾਂਡੀ ਤੇਰੀ ਧੀ ਲਈ ਹੈ।":"job","ਦਰਜਨ ਰਸਗੁੱਲੇ ਤੇ ਸਾਰੇ ਇਕੱਠੇ? ਵਾਹ! ਵੰਡ ਕੇ ਖਾਈਏ ਤਾਂ ਸਾਰਿਆਂ ਲਈ ਕਾਫ਼ੀ ਨੇ।":"end","ਗੰਢ ਲੱਗ ਗਈ। ਹੁਣ ਡੱਬਾ ਸਿੱਧਾ ਫੜੋ।":"tie-done","ਡੋਰੀ ਲਪੇਟ ਲਈ। ਇੱਕ ਵਾਰੀ ਹੋਰ ਦਬਾ ਕੇ ਗੰਢ ਕੱਸੋ।":"tie-pull","ਬਿਲਕੁਲ! ਡੋਰੀ ਦਾ ਦੂਜਾ ਸਿਰਾ ਉਸਦੇ ਡੱਬੇ ’ਤੇ ਸੀ। ਮੈਂ ਉਹਨੂੰ ਪੰਡਾਲ ਵੱਲ ਜਾਂਦਾ ਵੇਖਿਆ।":"tea-yes","ਇਹ ਕੱਪ ਤਾਂ ਮੇਰਾ ਹੈ। ਡੱਬੇ ਨਾਲ ਕੀ ਬੱਝਿਆ ਹੋਇਆ ਸੀ?":"tea-hint","ਇਹੀ ਆਵਾਜ਼ ਸੀ! ਉਹ ਨਹਿਰ ਵਾਲੀ ਸੜਕ ਵੱਲ ਗਿਆ ਹੈ।":"mela-yes","ਢੋਲ ਤਾਂ ਇੱਥੇ ਵੱਜ ਰਹੇ ਨੇ। ਸਾਈਕਲ ਤੋਂ ਕਿਹੜੀ ਆਵਾਜ਼ ਆਈ ਸੀ?":"mela-hint","ਮੈਂ ਬੀਜੀ ਕੋਲ ਤੁਹਾਡੇ ਨਾਲ ਚੱਲਦਾ ਹਾਂ।":"share-done","ਰੇਲ ਲੰਘ ਰਹੀ ਹੈ। ਫਾਟਕ ਤੋਂ ਪਿੱਛੇ ਰਹੋ।":"rail-wait","ਰੇਲ ਲੰਘ ਗਈ ਤੇ ਫਾਟਕ ਖੁੱਲ੍ਹ ਗਿਆ। ਹੁਣ ਪਾਰ ਜਾਓ।":"rail-clear","ਬੂੰਦਾਂ ਫਾਟਕ ਕੋਲ ਜਾ ਕੇ ਮੁੱਕ ਗਈਆਂ!":"market-done","ਸਾਈਕਲ ਨਹਿਰ ਦੇ ਕੰਢੇ ਖੜ੍ਹਾ ਹੈ। ਆਓ, ਕਾਲੂ ਚਾਚਾ ਨਾਲ ਗੱਲ ਕਰੀਏ।":"canal-done","ਕਾਲੂ ਚਾਚਾ ਅੱਖੋਂ ਓਝਲ ਹੋ ਗਏ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੀਏ।":"chase-retry"};
const dialoguePlayer = new Audio();
dialoguePlayer.preload = 'none';
let currentClip;
function speak() {
 if(!spokenReady || !soundOn || !currentClip)return;
 dialoguePlayer.src=dialogueClips[currentClip];
 dialoguePlayer.play().catch(()=>{});
}
function effect(kind) {
 if(!soundOn) return;
 audio ||= new (window.AudioContext||window.webkitAudioContext)();
 void audio.resume();
 const notes={bell:[1210,910,1150],pedal:[460,210,490],train:[156,131,110],tap:[500],good:[440,660,880],bump:[150]};
 (notes[kind] || notes.tap).forEach((hz,i)=>{
  const vol=audio.createGain(),tone=audio.createOscillator();
  const start=audio.currentTime+i*.075;
  tone.type=kind==='train'?'triangle':'sine';
  tone.frequency.setValueAtTime(hz,start);
  tone.frequency.exponentialRampToValueAtTime(hz*.86,start+.13);
  vol.gain.setValueAtTime(.065,start);
  vol.gain.exponentialRampToValueAtTime(.0001,start+.16);
  tone.connect(vol).connect(audio.destination);
  tone.start(start);tone.stop(start+.17);
 });
}
function syncSound(){
 get('sound').setAttribute('aria-pressed',String(soundOn));
 get('sound').innerHTML=soundOn?musicIcon:muteIcon;
}
get('sound').addEventListener('click',()=>{
 if(!spokenReady){spokenReady=true;speak();return}
 soundOn=!soundOn;
 syncSound();
 if(soundOn)speak();
 else dialoguePlayer.pause();
});
function button(label,callback,{secondary=false,disabled=false}={}){
 const el=document.createElement('button');
 el.className='action'+(secondary?' secondary':'');
 el.disabled=disabled;el.textContent=label;
 el.addEventListener('click',()=>{spokenReady=true;callback()});
 get('actions').append(el);
 return el;
}
function resetActions(){get('actions').replaceChildren()}
function message(value){
 get('line').textContent=value;
 dialoguePlayer.pause();
 currentClip=dialogueIds[value];
 speak();
}

const roles={sidak:'boy',meher:'mehar','meher-point':'mehar',beeji:'dadi',halwai:'harpreet',chai:'baldev',kalu:'baba',massi:'teacher'};
function placeActor([id,x,size,bottom=23]){
 const offset=motionElements.size*.83;
 const sprite=spriteFor(id,'actor');
 sprite.dataset.character=id;
 sprite.style.left=x+'%';
 sprite.style.height=size+'%';
 sprite.style.setProperty('--stand',bottom+'%');
 sprite.style.setProperty('--delay',-offset+'s');
 sprite.style.setProperty('--breath',(3.2+offset*.8)+'s');
 motionElements.set(sprite,{id,role:roles[id],offset});
 root.append(sprite);
}
function prop(kind,x,y,label,handler){
 const el=document.createElement(handler?'button':'div');
 el.className='mark'+(handler?' hot':' static');
 el.style.left=x+'%';el.style.top=y+'%';el.innerHTML=drawings[kind];
 if(handler){el.setAttribute('aria-label',label);el.addEventListener('click',()=>{spokenReady=true;handler()})}
 root.append(el);
 return el;
}
function advance(scene){effect('tap');go(scene.next)}
function go(key){
 cancelAnimationFrame(frame);clearTimeout(railTimer);
 run=null;railPhase='closed';sceneKey=key;
 const scene=scenes[key];
 get('set').style.backgroundImage='url("'+art[scene.bg]+'")';
 get('place').textContent=scene.place;
 get('speaker').textContent=scene.speaker;
 get('title').hidden=!scene.title;
 message(scene.line);resetActions();
 motionElements.clear();runnerSprite=null;animationStarted=performance.now();
 root.replaceChildren();scene.cast?.forEach(placeActor);
 if(scene.sfx)effect(scene.sfx);
 if(key==='snatch'){
  prop('string',45,49);
  const rider=document.createElement('div');
  rider.className='snatcher';rider.setAttribute('aria-hidden','true');
  rider.innerHTML='<img src="'+art.kalu+'" alt="">'+drawings.bike+'<span class="stolen-box">'+drawings.box+'</span>';
  root.append(rider);
 }
 if(key==='trail')prop('drop',79,66);
 if(key==='bank')prop('box',56,63);
 switch(scene.mode){
  case 'tie': tieBox(scene);break;
  case 'runner': button('ਪਿੱਛਾ ਸ਼ੁਰੂ ਕਰੋ',()=>runChase(scene,key));break;
  case 'rail': railCrossing(scene);break;
  case 'tea': teaQuiz(scene);break;
  case 'mela': melaQuiz(scene);break;
  case 'share': share(scene);break;
  default: if(scene.next)button(scene.button||'ਅੱਗੇ',()=>advance(scene));else button('ਮੁੜ ਖੇਡੋ',()=>go('start'));
 }
}
function tieBox(scene){
 const done=button('ਅੱਗੇ',()=>advance(scene),{disabled:true});
 const knot=prop('box',76,52,'ਲਾਲ ਡੋਰੀ ਦੀ ਗੰਢ ਲਾਓ',()=>{
  count++;effect('tap');
  knot.classList.remove('knot-cinch');
  void knot.offsetWidth;
  knot.classList.add('knot-cinch');
  if(count===2){
   knot.classList.remove('hot');knot.disabled=true;done.disabled=false;
   knot.querySelector('.mark-caption').textContent='ਗੰਢ ਲੱਗ ਗਈ';
   message('ਗੰਢ ਲੱਗ ਗਈ। ਹੁਣ ਡੱਬਾ ਸਿੱਧਾ ਫੜੋ।');
  }else{
   knot.querySelector('.mark-caption').textContent='ਹੁਣ ਗੰਢ ਕੱਸੋ';
   knot.setAttribute('aria-label','ਗੰਢ ਕੱਸੋ');
   message('ਡੋਰੀ ਲਪੇਟ ਲਈ। ਇੱਕ ਵਾਰੀ ਹੋਰ ਦਬਾ ਕੇ ਗੰਢ ਕੱਸੋ।');
  }
 });
 let count=0;
 knot.insertAdjacentHTML('beforeend','<span class="mark-caption">ਡੱਬਾ ਬੰਨ੍ਹੋ</span>');
}
function quiz(options,correct,win,hints,scene){
 options.forEach((choice,index)=>button(choice,()=>{
  if(index!==correct){effect('tap');message(hints[index]);return}
  effect('good');message(win);resetActions();
  button('ਅੱਗੇ',()=>advance(scene));
 },{secondary:true}));
}
function teaQuiz(scene){
 prop('cup',82,52);
 quiz(['ਲਾਲ ਡੋਰੀ','ਚਾਹ ਦਾ ਕੱਪ'],0,
  'ਬਿਲਕੁਲ! ਡੋਰੀ ਦਾ ਦੂਜਾ ਸਿਰਾ ਉਸਦੇ ਡੱਬੇ ’ਤੇ ਸੀ। ਮੈਂ ਉਹਨੂੰ ਪੰਡਾਲ ਵੱਲ ਜਾਂਦਾ ਵੇਖਿਆ।',
  ['', 'ਇਹ ਕੱਪ ਤਾਂ ਮੇਰਾ ਹੈ। ਡੱਬੇ ਨਾਲ ਕੀ ਬੱਝਿਆ ਹੋਇਆ ਸੀ?'],scene);
}
function melaQuiz(scene){
 prop('drum',25,71);prop('bike',75,65);
 button('ਚੀਂ-ਚੀਂ ਸੁਣੋ',()=>{soundOn=true;syncSound();dialoguePlayer.pause();effect('pedal')},{secondary:true});
 quiz(['ਢੋਲ ਦੀ ਥਾਪ','ਪੈਡਲ ਦੀ ਚੀਂ-ਚੀਂ'],1,
  'ਇਹੀ ਆਵਾਜ਼ ਸੀ! ਉਹ ਨਹਿਰ ਵਾਲੀ ਸੜਕ ਵੱਲ ਗਿਆ ਹੈ।',
  ['ਢੋਲ ਤਾਂ ਇੱਥੇ ਵੱਜ ਰਹੇ ਨੇ। ਸਾਈਕਲ ਤੋਂ ਕਿਹੜੀ ਆਵਾਜ਼ ਆਈ ਸੀ?',''],scene);
}
function share(scene){
 const offer=prop('sweet',56,54,'ਕਾਲੂ ਚਾਚਾ ਨੂੰ ਰਸਗੁੱਲਾ ਦਿਓ',()=>{
  offer.disabled=true;offer.classList.add('passing');
  if(reducedMotion.matches)offer.hidden=true;
  else offer.addEventListener('animationend',()=>{offer.hidden=true},{once:true});
  effect('good');get('speaker').textContent='ਕਾਲੂ ਚਾਚਾ';message('ਮੈਂ ਬੀਜੀ ਕੋਲ ਤੁਹਾਡੇ ਨਾਲ ਚੱਲਦਾ ਹਾਂ।');
  forward.disabled=false;
 });
 const forward=button('ਘਰ ਚੱਲੀਏ',()=>advance(scene),{disabled:true});
}
function railCrossing(scene){
 const rail=document.createElement('div');rail.className='railroad';
 rail.innerHTML='<div class="train">'+svg('<g fill="#44625e" stroke="#20332e" stroke-width="2"><rect x="1" y="11" width="69" height="24" rx="4"/><rect x="74" y="11" width="68" height="24" rx="4"/><path d="M146 7h36l16 15v13h-52Z"/></g><path d="M6 16h59m14 0h58m14 0h32" stroke="#e0b564" stroke-width="4" stroke-dasharray="8 3"/><path d="M4 31h190" stroke="#d09d50" stroke-width="3"/><g fill="#292a26"><circle cx="13" cy="36" r="5"/><circle cx="58" cy="36" r="5"/><circle cx="85" cy="36" r="5"/><circle cx="132" cy="36" r="5"/><circle cx="159" cy="36" r="5"/><circle cx="186" cy="36" r="5"/></g>','0 0 200 46')+'</div><div class="crossing">'+svg('<path d="M8 10v35m184-35v35" stroke="#3e3a35" stroke-width="5"/><path id="gate" d="M9 15h184" stroke="#fff0d2" stroke-width="9"/><path id="stripes" d="M9 15h184" stroke="#a93831" stroke-width="9" stroke-dasharray="11 12"/>','0 0 200 50')+'</div>';
 root.prepend(rail);
 const cross=button('ਪਾਰ ਕਰੋ',()=>{if(railPhase==='open')advance(scene)},{disabled:true});
 const wait=button('ਰੇਲ ਲੰਘਣ ਦਿਓ',()=>{
  if(railPhase!=='closed')return;
  railPhase='passing';wait.disabled=true;
  message('ਰੇਲ ਲੰਘ ਰਹੀ ਹੈ। ਫਾਟਕ ਤੋਂ ਪਿੱਛੇ ਰਹੋ।');
  rail.querySelector('.train').classList.add('moving');effect('train');
  railTimer=setTimeout(()=>{
   railPhase='open';cross.disabled=false;
   rail.querySelector('.train').hidden=true;
   for(const arm of rail.querySelectorAll('#gate,#stripes'))arm.setAttribute('d','M9 15V0M193 15V0');
   message('ਰੇਲ ਲੰਘ ਗਈ ਤੇ ਫਾਟਕ ਖੁੱਲ੍ਹ ਗਿਆ। ਹੁਣ ਪਾਰ ਜਾਓ।');
  },2250);
 },{secondary:true});
}
const routes={
 market:[['cart',0],['drop',1],['cow',1],['drop',2],['cart',2],['cow',0],['drop',1]],
 canal:[['rock',0],['cart',1],['drop',2],['rock',2],['drop',1],['cart',1],['rock',0],['drop',2]]
};
function runnerLane(lane){
 if(!run)return;
 run.lane=Math.max(0,Math.min(2,lane));
 run.actor.style.left=(24+run.lane*26)+'%';
}
window.addEventListener('keydown',event=>{
 if(!run || !['ArrowLeft','ArrowRight'].includes(event.key))return;
 event.preventDefault();runnerLane(run.lane+(event.key==='ArrowLeft'?-1:1));
});
function finishChase(success,scene,key,track){
 run=null;runnerSprite=null;
 track.remove();root.querySelector('.meter')?.remove();
 resetActions();
 if(success){
  effect('good');
  message(key==='market'?'ਬੂੰਦਾਂ ਫਾਟਕ ਕੋਲ ਜਾ ਕੇ ਮੁੱਕ ਗਈਆਂ!':'ਸਾਈਕਲ ਨਹਿਰ ਦੇ ਕੰਢੇ ਖੜ੍ਹਾ ਹੈ। ਆਓ, ਕਾਲੂ ਚਾਚਾ ਨਾਲ ਗੱਲ ਕਰੀਏ।');
  button('ਅੱਗੇ',()=>advance(scene));
 }else{
  message('ਕਾਲੂ ਚਾਚਾ ਅੱਖੋਂ ਓਝਲ ਹੋ ਗਏ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੀਏ।');
  button('ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ',()=>runChase(scene,key));
 }
}
function runChase(scene,key){
 motionElements.clear();animationStarted=performance.now();
 root.replaceChildren();resetActions();message('ਰਾਹ ਬਦਲੋ ਤੇ ਚਾਸ਼ਨੀ ਦੀਆਂ ਬੂੰਦਾਂ ਦਾ ਪਿੱਛਾ ਕਰੋ।');
 const track=document.createElement('div');track.className='track';track.style.pointerEvents='auto';
 track.innerHTML='<div class="road"></div><svg class="track-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M47.8 39 36 72M52.2 39 64 72" stroke="#fff6d4" stroke-width=".4" opacity=".7" stroke-dasharray="1.1 1.4"/></svg><div class="rider" style="left:50%;color:#22251f"><img src="'+art.kalu+'" alt="">'+drawings.bike+'</div><div class="runner" id="runner"></div>';
 root.append(track);
 runnerSprite=spriteFor('meher-run','runner-sprite');
 track.querySelector('.runner').append(runnerSprite);
 const meter=document.createElement('div');meter.className='meter';
 meter.innerHTML='<span>ਮੌਕੇ</span><progress aria-label="ਪਿੱਛਾ ਜਾਰੀ" max="3" value="3"></progress>';
 root.append(meter);
 let downX;
 track.addEventListener('pointerdown',e=>{
  downX=e.clientX;track.setPointerCapture(e.pointerId);
 });
 track.addEventListener('pointerup',e=>{
  if(downX==null||!run)return;
  const dx=e.clientX-downX;
  const rect=track.getBoundingClientRect();
  const right=e.clientX>rect.left+rect.width/2;
  runnerLane(run.lane+(Math.abs(dx)>18?(dx<0?-1:1):(right?1:-1)));
  downX=null;
 });
 track.addEventListener('pointercancel',()=>{downX=null});
 button('← ਖੱਬੇ',()=>run&&runnerLane(run.lane-1));
 button('ਸੱਜੇ →',()=>run&&runnerLane(run.lane+1));
 const duration=key==='market'?1850:1500;
 const cadence=key==='market'?950:800;
 const obstacles=routes[key].map(([kind,lane],i)=>{
  const el=document.createElement('div');el.className='obstacle';el.innerHTML=drawings[kind];el.hidden=true;
  track.append(el);
  return {el,kind,lane,starts:500+i*cadence,checked:false};
 });
 run={lane:1,gap:3,actor:track.querySelector('.runner')};
 runnerLane(1);
 const start=performance.now();
 const tick=(now)=>{
  const elapsed=now-start;
  for(const item of obstacles){
   const p=(elapsed-item.starts)/duration;
   if(p<0)continue;
   if(!item.checked&&p>=.88){
    item.checked=true;
    if(run.lane===item.lane){
     if(item.kind==='drop'){item.picked=true;run.gap=Math.min(3,run.gap+1);effect('tap')}
     else{run.gap--;effect('bump')}
     meter.querySelector('progress').value=run.gap;
    }
   }
   item.el.hidden=p>1||item.picked===true;
   if(item.el.hidden)continue;
   item.el.style.left=(50+(item.lane-1)*(4+22*p))+'%';
   item.el.style.top=(39+35*p)+'%';
   item.el.style.width=(4+(item.kind==='drop'?5:17)*p)+'%';
  }
  if(run.gap<=0){finishChase(false,scene,key,track);return}
  if(elapsed>obstacles.at(-1).starts+duration+250){finishChase(true,scene,key,track);return}
  frame=requestAnimationFrame(tick);
 };
 frame=requestAnimationFrame(tick);
}

const motionAtlases={"sidak":{"image":"./assets/sidak-frames.webp","width":207,"height":357,"rows":6,"columns":5},"meher":{"image":"./assets/meher-frames.webp","width":223,"height":371,"rows":6,"columns":5},"meher-point":{"image":"./assets/meher-point-frames.webp","width":165,"height":371,"rows":6,"columns":5},"beeji":{"image":"./assets/beeji-frames.webp","width":231,"height":370,"rows":6,"columns":5},"halwai":{"image":"./assets/halwai-frames.webp","width":215,"height":367,"rows":6,"columns":5},"chai":{"image":"./assets/chai-frames.webp","width":205,"height":356,"rows":6,"columns":5},"kalu":{"image":"./assets/kalu-frames.webp","width":107,"height":359,"rows":6,"columns":5},"massi":{"image":"./assets/massi-frames.webp","width":222,"height":371,"rows":6,"columns":5},"meher-run":{"image":"./assets/meher-run-frames.webp","width":198,"height":380,"rows":3,"columns":4}};
const motionSpeech={"start":{"speaker":"narrator","envelope":"02113112111113322002231322222230000000000000000130000000033312202231120021233022220000000000000000021200322112233121202233320000000"},"errand":{"speaker":"dadi","envelope":"2111302122211332220021332021203312222223332200000000021123112222223331222123132200123332222200000001123110211223332211200000"},"lane":{"speaker":"boy","envelope":"112031111122113112200000000000000002212330000000000022120331222222303222200000000"},"shop":{"speaker":"harpreet","envelope":"22111311121233322002213322220000002212000322221211322222130320000000000222233322112113322221231322222200000000000022222233311111233021202133320222213322000000"},"tie":{"speaker":"mehar","envelope":"22211111221233322222233321222133322222230000000"},"snatch":{"speaker":"boy","envelope":"0223111112000000000000032222220032202111132121220131111211332000000000000003332222223300220023331212113132222220000000"},"trail":{"speaker":"mehar","envelope":"211111122120000211200330212221300222222031111200000000000003222002000000000030222011113211222313222200000000002333220220333212221300000000"},"market":{"speaker":"narrator","envelope":"221330222112000000002311200112313202220033000000000000000003211221133222021133212222333022112311100222000000000000000002333112212333222222331122211133202222333222220000000"},"rail":{"speaker":"mehar","envelope":"222333222211133111222313221222000000000000222220333000002311112022333122000031222112011122222333222220000000"},"tea":{"speaker":"baldev","envelope":"21200322211203322122111311200233322200000002022033311022230000000"},"mela":{"speaker":"mehar","envelope":"2011131212113332122220312222120112022223300000000000000120311112221130012223002202213302220223332222223332200000000"},"canal":{"speaker":"narrator","envelope":"12003322222213301222233322222201322222031120000000000000000000211113320111133322222233311222113322111231320222233322222000000"},"bank":{"speaker":"baba","envelope":"21111122222113002112231112220000000000000311121200322222200021122201112220113320021131122222233300222200000000000002211130021220031320212233002000000000000000002202130322220000322222111322222233322000000000"},"help":{"speaker":"mehar","envelope":"2001112221211331222223112000000001220221331112200000021223332211123300222220000000000000001223331021100112212223000000000031122113332220223130001123332002220112212113332222000000000"},"return":{"speaker":"boy","envelope":"222113221120000000022333211202333120222031111221303122000000000022303222220331222000000000021113000000000011122011221202333222000000"},"beeji":{"speaker":"dadi","envelope":"21111322200033312222201100022211112112211322112233022200000320000000000220031111120000311212033022222233322212233320000000"},"job":{"speaker":"harpreet","envelope":"222330211112313222212033221202031212222333120221130000000000000021113211221301222001133222222000000000"},"end":{"speaker":"teacher","envelope":"21233122222133321200011321220000000000003300022213111021003111200000000002211120000000000000033311222033002222231112220000021200033322221233311202233322000000"},"tie-done":{"speaker":"mehar","envelope":"22231322221233312220000000000231312112233310211130000000"},"tie-pull":{"speaker":"mehar","envelope":"0003311222210332202213300000000031022111300022211332221120332212123300220000000"},"tea-yes":{"speaker":"baldev","envelope":"000113222200313211111333222000003021221313211222333112212113000002113022212310220212000022222331222200033202222331211212313220022300000"},"tea-hint":{"speaker":"baldev","envelope":"12001322202231111222233300000000002222233111222231312111133320000000"},"mela-yes":{"speaker":"mehar","envelope":"21133111222133300211230000000000322222233312120211102112211322200000000"},"mela-hint":{"speaker":"mehar","envelope":"21113320221200322222231111122200000000133302121231312222233322022000000000"},"share-done":{"speaker":"baba","envelope":"222333222222333022200311200211133212222111100222033202000000000"},"rail-wait":{"speaker":"mehar","envelope":"211113111122333112122300000000300011222033220222313000000000"},"rail-clear":{"speaker":"mehar","envelope":"0023300000000002212111332222211132000000001100113032022111312120000000000001112202111332222220000000"},"market-done":{"speaker":"mehar","envelope":"222311122112003111202300222222133022222303221112333220000000"},"canal-done":{"speaker":"mehar","envelope":"0000332202113312222221332222123311111220000000003132122000002121123332122221312222223000000000000"},"chase-retry":{"speaker":"narrator","envelope":"22233320212003122022003120022230312211113112200000000000000021122031122220213322200000000"}};
const motionGestures=[0,1,1,2,2,3,3,4,4,4,5,5,5,4,4,3,3,2,2,1,1,0,0,0,0,0];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionElements = new Map();
let runnerSprite;
let animationStarted=0;

function setSpriteFrame(sprite, assets, index) {
 if(sprite.dataset.frame===String(index)) return;
 const x=index%assets.columns,y=Math.floor(index/assets.columns);
 sprite.style.backgroundPosition=(100*x/(assets.columns-1))+'% '+(100*y/(assets.rows-1))+'%';
 sprite.dataset.frame=String(index);
}

function spriteFor(id, className) {
 const assets=motionAtlases[id], sprite=document.createElement('span');
 sprite.className=className;
 sprite.setAttribute('aria-hidden','true');
 sprite.style.aspectRatio=assets.width+' / '+assets.height;
 sprite.style.backgroundImage='url("'+assets.image+'")';
 sprite.style.backgroundSize=(100*assets.columns)+'% '+(100*assets.rows)+'%';
 setSpriteFrame(sprite,assets,id==='meher-run'?0:24);
 return sprite;
}

function animateCast(now) {
 const time=Math.max(0,now-animationStarted)/1000;
 const talking=soundOn && !dialoguePlayer.paused && !dialoguePlayer.ended;
 const speechTime=dialoguePlayer.currentTime;
 const track=talking?motionSpeech[currentClip]:null;
 const speaker=track?.speaker;
 const reduced=reducedMotion.matches;
 for(const [sprite,{id,role,offset}] of motionElements) {
  const atlas=motionAtlases[id];
  let index=24;
  if(speaker===role) {
   const vowel=Number(track.envelope[Math.floor(speechTime*20)]||0);
   const progression=motionGestures[Math.floor(speechTime*12)%motionGestures.length];
   index=(reduced?0:progression)*4+vowel;
  } else if(!reduced && (time+offset)%3.6<.13 && time>.3) {
   index=25;
  }
  setSpriteFrame(sprite,atlas,index);
  sprite.classList.toggle('speaking',speaker===role);
 }
 if(runnerSprite) {
  const stride=reduced?0:Math.floor(time*21)%12;
  setSpriteFrame(runnerSprite,motionAtlases['meher-run'],stride);
 }
 requestAnimationFrame(animateCast);
}

requestAnimationFrame(animateCast);

syncSound();
if(new URLSearchParams(location.search).has('scene') && Object.hasOwn(scenes,new URLSearchParams(location.search).get('scene'))){
 go(new URLSearchParams(location.search).get('scene'));
}else go('start');
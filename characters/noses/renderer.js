'use strict';
function noseMix(a,b,t){
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#efa66a';
 a=hex(a);b=hex(b);
 return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
const extraCinematicNoseArt={
 aquiline:'<g transform="translate(627 690)"><path d="M-9 -34 Q-13 -4 -19 14 Q-10 28 0 26 Q12 28 21 15 Q14 -2 10 -33 M-20 15 Q-14 10 -8 16 M8 16 Q14 10 20 15" fill="none" stroke="#161011" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></g>',
 slender:'<g transform="translate(627 690)"><path d="M-8 -30 Q-10 -2 -14 12 Q-8 23 0 21 Q8 23 14 12 Q10 -2 8 -30" fill="none" stroke="#161011" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/></g>',
 snub:'<g transform="translate(627 690)"><path d="M-13 -14 Q-22 6 -12 16 Q0 22 12 16 Q22 6 13 -14 M-15 10 Q-10 6 -6 11 M6 11 Q10 6 15 10" fill="none" stroke="#161011" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/></g>'
};
function premiumNoseSvg(key){
 const skin=(typeof state!=='undefined'&&state.skinColour)||'#efa66a';
 const shade=noseMix(skin,'#7b392c',.42),deep=noseMix(skin,'#451f1a',.56),light=noseMix(skin,'#fff3e2',.50);
 const ink=(typeof CHARACTER_STYLE_ART!=='undefined'&&CHARACTER_STYLE_ART.premium?.ink)||'#161011';
 const shapes={
  soft:{
   wash:'M-20 2 Q-26 22 -14 31 Q0 41 14 31 Q26 22 20 2 Q0 14 -20 2Z',
   hi:'M-4 -20 Q2 -20 3 -6 Q3 10 -1 15 Q-6 10 -4 -20Z M-9 17 Q0 23 9 17 Q0 13 -9 17Z',
   nostrils:'M-19 17 Q-13 13 -9 18 Q-14 21 -19 17Z M19 17 Q13 13 9 18 Q14 21 19 17Z',
   line:'M-22 -15 Q-30 10 -19 22 M22 -15 Q30 10 19 22 M-13 21 Q0 32 13 21',
   w:6.2
  },
  button:{
   wash:'M-18 0 C-26 15 -18 29 0 29 C18 29 26 15 18 0 Q0 11 -18 0Z',
   hi:'M-8 10 Q0 19 8 10 Q0 4 -8 10Z',
   nostrils:'M-15 17 Q-10 13 -6 18 Q-11 20 -15 17Z M15 17 Q10 13 6 18 Q11 20 15 17Z',
   line:'M-18 -6 C-26 9 -17 24 0 24 C17 24 26 9 18 -6',
   w:6.0
  },
  petite:{
   wash:'M-13 0 Q-18 14 -9 22 Q0 27 9 22 Q18 14 13 0 Q0 9 -13 0Z',
   hi:'M-5 7 Q0 13 5 7 Q0 3 -5 7Z',
   nostrils:'M-12 13 Q-8 10 -5 14 Q-8 16 -12 13Z M12 13 Q8 10 5 14 Q8 16 12 13Z',
   line:'M-12 -8 Q-17 7 -9 15 Q0 22 9 15 Q17 7 12 -8',
   w:5.6
  },
  straight:{
   wash:'M-9 -29 L-14 14 Q-24 24 -7 30 Q10 34 22 20 Q12 11 6 -27Z',
   hi:'M-4 -26 L-5 10 Q0 15 4 9 L2 -26Z',
   nostrils:'M-20 18 Q-14 14 -10 19 Q-15 22 -20 18Z M16 18 Q11 14 7 19 Q11 22 16 18Z',
   line:'M-7 -31 L-10 9 Q-20 21 -6 26 Q11 30 22 17 M-22 13 Q-26 20 -18 21',
   w:6.4
  },
  round:{
   wash:'M-24 -4 C-38 14 -22 33 -2 30 C18 34 36 20 28 5 Q22 -4 -24 -4Z',
   hi:'M-10 7 Q0 18 10 7 Q0 -1 -10 7Z',
   nostrils:'M-24 18 Q-18 13 -12 19 Q-18 22 -24 18Z M24 18 Q18 13 12 19 Q18 22 24 18Z',
   line:'M-23 -8 C-36 7 -24 26 -6 23 Q0 31 6 23 C24 26 36 7 23 -8',
   w:6.4
  },
  broad:{
   wash:'M-20 -26 Q-21 -4 -35 12 C-44 27 -24 35 -11 29 Q0 38 11 29 C24 35 44 27 35 12 Q21 -4 20 -26Z',
   hi:'M-7 -22 Q0 -24 6 -15 L5 12 Q0 21 -5 12Z',
   nostrils:'M-26 19 Q-19 13 -13 20 Q-19 24 -26 19Z M26 19 Q19 13 13 20 Q19 24 26 19Z',
   line:'M-20 -29 Q-21 -8 -33 8 C-42 22 -26 29 -15 23 Q0 35 15 23 C26 29 42 22 33 8 Q21 -8 20 -29',
   w:6.6
  },
  upturned:{
   wash:'M-18 -16 Q-24 6 -22 18 Q-10 25 0 28 Q10 25 22 18 Q24 6 18 -16Z',
   hi:'M-7 4 Q0 13 7 4 Q0 -3 -7 4Z',
   nostrils:'M-18 12 Q-12 7 -7 13 Q-12 16 -18 12Z M18 12 Q12 7 7 13 Q12 16 18 12Z',
   line:'M-16 -22 Q-20 -7 -16 2 M16 -22 Q20 -7 16 2 M-25 5 Q-29 20 -12 17 Q0 25 12 17 Q29 20 25 5',
   w:6.0
  },
  flat:{
   wash:'M-25 0 Q-34 15 -20 23 Q-8 17 0 26 Q8 17 20 23 Q34 15 25 0Z',
   hi:'M-9 6 Q0 13 9 6 Q0 1 -9 6Z',
   nostrils:'M-21 15 Q-15 11 -10 16 Q-15 19 -21 15Z M21 15 Q15 11 10 16 Q15 19 21 15Z',
   line:'M-25 -2 Q-33 14 -20 19 Q-9 13 0 22 Q9 13 20 19 Q33 14 25 -2',
   w:6.0
  },
  nostrils:{
   wash:'M-20 -2 Q-27 13 -18 20 Q0 25 18 20 Q27 13 20 -2Z',
   hi:'M-6 4 Q0 10 6 4 Q0 -1 -6 4Z',
   nostrils:'M-17 13 Q-12 9 -7 14 Q-12 17 -17 13Z M17 13 Q12 9 7 14 Q12 17 17 13Z',
   line:'M-23 -3 Q-31 11 -21 16 M23 -3 Q31 11 21 16',
   w:5.6
  },
  aquiline:{
   wash:'M-10 -32 Q-14 -4 -20 16 Q-10 30 0 29 Q12 30 21 17 Q14 -2 10 -31Z',
   hi:'M-3 -30 Q1 -30 3 -12 Q4 8 0 18 Q-5 12 -3 -30Z M-6 17 Q0 23 7 17 Q0 13 -6 17Z',
   nostrils:'M-19 17 Q-13 12 -8 18 Q-14 21 -19 17Z M19 17 Q13 12 8 18 Q14 21 19 17Z',
   line:'M-9 -34 Q-13 -4 -19 14 Q-10 27 0 25 Q12 27 21 14 Q14 -2 10 -33',
   w:6.2
  },
  slender:{
   wash:'M-9 -28 Q-11 0 -15 14 Q-8 26 0 25 Q8 26 15 14 Q11 0 9 -28Z',
   hi:'M-3 -26 Q0 -26 2 -8 Q2 10 0 16 Q-4 10 -3 -26Z',
   nostrils:'M-13 14 Q-9 10 -6 15 Q-9 18 -13 14Z M13 14 Q9 10 6 15 Q9 18 13 14Z',
   line:'M-8 -30 Q-10 -2 -14 12 Q-8 23 0 21 Q8 23 14 12 Q10 -2 8 -30',
   w:5.6
  },
  snub:{
   wash:'M-14 -12 Q-23 9 -13 20 Q0 26 13 20 Q23 9 14 -12Z',
   hi:'M-7 5 Q0 12 7 5 Q0 0 -7 5Z',
   nostrils:'M-15 12 Q-10 8 -6 13 Q-10 16 -15 12Z M15 12 Q10 8 6 13 Q10 16 15 12Z',
   line:'M-13 -14 Q-22 6 -12 16 Q0 22 12 16 Q22 6 13 -14',
   w:5.8
  }
 };
 const pop=state.visualStyle==='premiumPop';
 const s=shapes[key]||shapes.soft;
 return `<g transform="translate(627 690)" stroke-linecap="round" stroke-linejoin="round">`+
  `<path d="${s.wash}" fill="${shade}" opacity=".28"/>`+
  `<path d="${s.hi}" fill="${light}" opacity="${pop?.18:.48}"/>`+
  `<path d="${s.nostrils}" fill="${deep}" opacity=".52"/>`+
  `<path d="${s.line}" fill="none" stroke="${pop?noseMix(skin,characterStyle().ink,.68):ink}" stroke-width="${pop?s.w*.86:s.w}"/></g>`;
}
function storybookNoseSvg(key){
 const skin=state.skinColour||'#efa66a';
 const shade=noseMix(skin,'#8c4033',.44),deep=noseMix(skin,'#522520',.64),light=noseMix(skin,'#fff4e2',.54),ink='#3a2224';
 const shapes={
  soft:{
   wash:'M-22 -14 Q-29 14 -16 25 Q0 36 16 25 Q29 14 22 -14 Q0 -4 -22 -14Z',
   hi:'M-6 -19 Q0 -21 4 -10 Q5 8 -1 14 Q-7 9 -6 -19Z M-10 15 Q0 21 10 15 Q0 11 -10 15Z',
   nostrils:'M-20 15 Q-14 10 -9 16 Q-14 19 -20 15Z M20 15 Q14 10 9 16 Q14 19 20 15Z',
   line:'M-23 -11 Q-30 9 -19 20 M23 -11 Q30 9 19 20 M-14 20 Q0 31 14 20'
  },
  button:{
   wash:'M-19 -8 C-28 8 -19 26 0 26 C19 26 28 8 19 -8 Q0 -2 -19 -8Z',
   hi:'M-9 8 Q0 18 9 8 Q0 2 -9 8Z',
   nostrils:'M-16 16 Q-11 12 -6 17 Q-11 20 -16 16Z M16 16 Q11 12 6 17 Q11 20 16 16Z',
   line:'M-18 -6 C-26 9 -17 24 0 24 C17 24 26 9 18 -6 M-9 21 Q0 25 9 21'
  },
  petite:{
   wash:'M-14 -8 Q-20 9 -10 18 Q0 25 10 18 Q20 9 14 -8Z',
   hi:'M-6 5 Q0 12 6 5 Q0 0 -6 5Z',
   nostrils:'M-13 11 Q-9 8 -5 12 Q-9 14 -13 11Z M13 11 Q9 8 5 12 Q9 14 13 11Z',
   line:'M-13 -5 Q-18 8 -10 15 Q0 23 10 15 Q18 8 13 -5'
  },
  straight:{
   wash:'M-9 -31 L-15 11 Q-25 22 -8 27 Q10 31 23 18 Q13 10 6 -28Z',
   hi:'M-5 -27 L-6 9 Q0 14 4 8 L2 -27Z',
   nostrils:'M-21 16 Q-15 12 -11 17 Q-16 20 -21 16Z M16 17 Q11 13 7 17 Q11 20 16 17Z',
   line:'M-7 -30 L-10 8 Q-21 20 -6 25 Q11 29 22 16 M-23 12 Q-27 19 -18 20'
  },
  round:{
   wash:'M-25 -7 C-40 10 -24 30 -3 27 C18 32 37 19 29 3 Q24 -8 -25 -7Z',
   hi:'M-11 5 Q0 17 11 5 Q0 -4 -11 5Z',
   nostrils:'M-25 16 Q-19 11 -13 17 Q-19 21 -25 16Z M25 16 Q19 11 13 17 Q19 21 25 16Z',
   line:'M-23 -8 C-37 7 -24 26 -6 23 Q0 30 6 23 C24 26 37 7 23 -8'
  },
  broad:{
   wash:'M-21 -29 Q-22 -7 -35 10 C-44 25 -22 33 -11 27 Q0 36 11 27 C22 33 44 25 35 10 Q22 -7 21 -29Z',
   hi:'M-8 -22 Q0 -25 7 -15 L6 12 Q0 21 -6 12Z',
   nostrils:'M-26 17 Q-19 11 -13 18 Q-19 22 -26 17Z M26 17 Q19 11 13 18 Q19 22 26 17Z',
   line:'M-20 -28 Q-21 -8 -33 7 C-42 21 -26 28 -15 22 Q0 34 15 22 C26 28 42 21 33 7 Q21 -8 20 -28'
  },
  upturned:{
   wash:'M-19 -20 Q-26 4 -24 16 Q-11 24 0 27 Q11 24 24 16 Q26 4 19 -20Z',
   hi:'M-8 3 Q0 12 8 3 Q0 -5 -8 3Z',
   nostrils:'M-18 11 Q-12 6 -7 12 Q-12 15 -18 11Z M18 11 Q12 6 7 12 Q12 15 18 11Z',
   line:'M-17 -22 Q-20 -7 -17 2 M17 -22 Q20 -7 17 2 M-26 5 Q-30 20 -12 17 Q0 25 12 17 Q30 20 26 5'
  },
  flat:{
   wash:'M-26 -2 Q-35 14 -20 21 Q-8 16 0 24 Q8 16 20 21 Q35 14 26 -2Z',
   hi:'M-9 4 Q0 12 9 4 Q0 -1 -9 4Z',
   nostrils:'M-21 13 Q-15 9 -10 14 Q-15 17 -21 13Z M21 13 Q15 9 10 14 Q15 17 21 13Z',
   line:'M-26 -2 Q-34 14 -20 19 Q-9 13 0 22 Q9 13 20 19 Q34 14 26 -2'
  },
  nostrils:{
   wash:'M-22 -4 Q-30 12 -19 18 Q0 24 19 18 Q30 12 22 -4Z',
   hi:'M-7 2 Q0 9 7 2 Q0 -3 -7 2Z',
   nostrils:'M-18 12 Q-12 7 -7 13 Q-12 16 -18 12Z M18 12 Q12 7 7 13 Q12 16 18 12Z',
   line:'M-25 -3 Q-33 11 -22 16 M25 -3 Q33 11 22 16'
  },
  aquiline:{
   wash:'M-10 -32 Q-14 -4 -20 16 Q-10 30 0 29 Q12 30 21 17 Q14 -2 10 -31Z',
   hi:'M-4 -29 L-5 10 Q0 16 4 9 L2 -29Z',
   nostrils:'M-19 17 Q-13 12 -8 18 Q-14 21 -19 17Z M19 17 Q13 12 8 18 Q14 21 19 17Z',
   line:'M-9 -34 Q-13 -4 -19 14 Q-10 27 0 25 Q12 27 21 14 Q14 -2 10 -33'
  },
  slender:{
   wash:'M-9 -28 Q-11 0 -15 14 Q-8 26 0 25 Q8 26 15 14 Q11 0 9 -28Z',
   hi:'M-3 -25 L-3 10 Q0 14 2 10 L1 -25Z',
   nostrils:'M-13 14 Q-9 10 -6 15 Q-9 18 -13 14Z M13 14 Q9 10 6 15 Q9 18 13 14Z',
   line:'M-8 -30 Q-10 -2 -14 12 Q-8 23 0 21 Q8 23 14 12 Q10 -2 8 -30'
  },
  snub:{
   wash:'M-14 -12 Q-23 9 -13 20 Q0 26 13 20 Q23 9 14 -12Z',
   hi:'M-7 5 Q0 12 7 5 Q0 0 -7 5Z',
   nostrils:'M-15 12 Q-10 8 -6 13 Q-10 16 -15 12Z M15 12 Q10 8 6 13 Q10 16 15 12Z',
   line:'M-13 -14 Q-22 6 -12 16 Q0 22 12 16 Q22 6 13 -14'
  }
 };
 const s=shapes[key]||shapes.soft;
 return `<g transform="translate(627 690)" stroke-linecap="round" stroke-linejoin="round">`+
  `<path d="${s.wash}" fill="${shade}" opacity=".34"/>`+
  `<path d="${s.hi}" fill="${light}" opacity=".52"/>`+
  `<path d="${s.nostrils}" fill="${deep}" opacity=".48"/>`+
  `<path d="${s.line}" fill="none" stroke="${ink}" stroke-width="3.6"/></g>`;
}
function farsideNoseSvg(key){
 const skin=state.skinColour||'#efa66a';
 const base=noseMix(skin,'#df8c76',.16),shade=noseMix(skin,'#6f3e32',.44),hi=noseMix(skin,'#fff8ec',.62),ink='#1c1816';
 const shapes={
  soft:{
   body:'M-14 -38 C-17 -14 -32 2 -27 22 C-22 39 22 39 27 22 C32 2 17 -14 14 -38Z',
   line:'M-13 -36 C-16 -14 -30 2 -26 21 C-21 38 21 38 26 21 C30 2 16 -14 13 -36',
   shade:'M-23 12 C-16 32 16 32 23 12 C12 24 -12 24 -23 12Z',
   hatch:'M-16 20 l-5 8 M-7 23 l-5 9 M2 24 l-5 8 M11 22 l-4 8',
   hi:'M-9 -4 Q-4 -10 2 -4 M-11 8 Q-4 14 5 8'
  },
  button:{
   body:'M-18 -14 C-32 4 -24 31 0 32 C24 31 32 4 18 -14 Q0 -24 -18 -14Z',
   line:'M-16 -12 C-30 5 -22 30 0 31 C22 30 30 5 16 -12',
   shade:'M-20 12 Q0 30 20 12 Q0 21 -20 12Z',
   hatch:'M-12 20 l-4 7 M-2 23 l-4 7 M8 21 l-3 7',
   hi:'M-10 2 Q-2 -4 6 1'
  },
  petite:{
   body:'M-12 -18 C-23 -1 -19 22 0 24 C19 22 23 -1 12 -18Z',
   line:'M-11 -16 C-21 -1 -17 21 0 23 C17 21 21 -1 11 -16',
   shade:'M-14 9 Q0 23 14 9 Q0 16 -14 9Z',
   hatch:'M-8 14 l-3 6 M0 16 l-3 6 M8 14 l-3 6',
   hi:'M-6 -1 Q0 -5 6 -1'
  },
  straight:{
   body:'M-11 -48 L-15 8 Q-28 24 -8 31 Q14 34 26 18 Q16 6 10 -46Z',
   line:'M-10 -46 L-13 7 Q-26 22 -7 29 Q13 33 25 16 M-22 14 Q-27 20 -18 22',
   shade:'M-16 14 Q0 31 20 15 Q3 24 -16 14Z',
   hatch:'M-10 21 l-5 7 M0 23 l-5 7 M10 20 l-4 6',
   hi:'M-5 -32 L-6 4'
  },
  round:{
   body:'M-22 -24 C-44 0 -33 34 -2 33 C29 36 43 4 21 -22Z',
   line:'M-20 -22 C-41 0 -30 32 -2 31 C28 34 40 4 19 -20 M-25 17 Q-34 21 -34 11 M25 17 Q34 21 34 11',
   shade:'M-26 11 C-14 33 14 33 26 11 C12 24 -12 24 -26 11Z',
   hatch:'M-18 19 l-5 8 M-8 22 l-5 9 M2 23 l-4 8 M12 21 l-4 8',
   hi:'M-12 -3 Q-3 -10 8 -4'
  },
  broad:{
   body:'M-18 -40 Q-22 -12 -38 8 C-46 28 -25 36 -11 29 Q0 39 11 29 C25 36 46 28 38 8 Q22 -12 18 -40Z',
   line:'M-17 -38 Q-20 -11 -36 7 C-44 26 -24 34 -11 28 Q0 37 11 28 C24 34 44 26 36 7 Q20 -11 17 -38 M-26 20 Q-20 12 -14 21 M14 21 Q20 12 26 20',
   shade:'M-32 15 Q-16 32 0 35 Q16 32 32 15 Q14 25 0 26 Q-14 25 -32 15Z',
   hatch:'M-22 22 l-4 7 M-10 26 l-4 7 M0 27 l-4 7 M10 26 l-4 7 M20 22 l-4 7',
   hi:'M-6 -26 L-5 10'
  },
  upturned:{
   body:'M-14 -36 Q-18 -10 -28 8 C-34 24 -14 28 0 25 C14 28 34 24 28 8 Q18 -10 14 -36Z',
   line:'M-13 -34 Q-16 -10 -25 6 C-31 21 -14 25 0 22 C14 25 31 21 25 6 Q16 -10 13 -34 M-18 11 Q-12 6 -7 13 M18 11 Q12 6 7 13',
   shade:'M-20 10 Q0 24 20 10 Q0 17 -20 10Z',
   hatch:'M-12 16 l-3 6 M0 17 l-3 6 M12 16 l-3 6',
   hi:'M-7 -4 Q0 -9 7 -4'
  },
  flat:{
   body:'M-24 -12 Q-38 11 -22 24 Q-8 20 0 28 Q8 20 22 24 Q38 11 24 -12Z',
   line:'M-23 -10 Q-36 11 -21 22 Q-9 16 0 26 Q9 16 21 22 Q36 11 23 -10 M-20 14 L-12 15 M12 15 L20 14',
   shade:'M-23 11 Q0 26 23 11 Q0 18 -23 11Z',
   hatch:'M-14 17 l-4 6 M0 19 l-4 6 M14 17 l-4 6',
   hi:'M-9 2 Q0 -2 9 2'
  },
  nostrils:{
   body:'M-19 -20 Q-30 4 -22 20 Q0 28 22 20 Q30 4 19 -20Z',
   line:'M-22 -14 Q-32 7 -22 18 M22 -14 Q32 7 22 18 M-16 14 Q-11 9 -6 15 M16 14 Q11 9 6 15',
   shade:'M-17 10 Q0 24 17 10 Q0 18 -17 10Z',
   hatch:'M-10 17 l-3 6 M0 18 l-3 6 M10 17 l-3 6',
   hi:'M-7 -3 Q0 -7 7 -3'
  },
  aquiline:{
   body:'M-10 -44 Q-16 -6 -22 18 Q-11 33 0 31 Q12 33 22 18 Q16 -6 10 -44Z',
   line:'M-9 -42 Q-14 -6 -20 16 Q-10 30 0 28 Q10 30 20 16 Q14 -6 9 -42',
   shade:'M-16 13 Q0 30 16 13 Q0 22 -16 13Z',
   hatch:'M-10 20 l-4 7 M0 22 l-4 7 M9 20 l-4 7',
   hi:'M-4 -30 Q0 -10 -1 12'
  },
  slender:{
   body:'M-9 -38 Q-12 -2 -16 15 Q-8 27 0 26 Q8 27 16 15 Q12 -2 9 -38Z',
   line:'M-8 -36 Q-11 -2 -15 14 Q-8 25 0 23 Q8 25 15 14 Q11 -2 8 -36',
   shade:'M-12 12 Q0 25 12 12 Q0 19 -12 12Z',
   hatch:'M-7 18 l-3 6 M0 19 l-3 6 M7 18 l-3 6',
   hi:'M-3 -26 L-2 8'
  },
  snub:{
   body:'M-16 -18 C-28 4 -20 26 0 27 C20 26 28 4 16 -18Z',
   line:'M-15 -16 C-26 5 -18 25 0 26 C18 25 26 5 15 -16',
   shade:'M-16 10 Q0 25 16 10 Q0 18 -16 10Z',
   hatch:'M-10 17 l-3 6 M0 18 l-3 6 M10 17 l-3 6',
   hi:'M-7 2 Q0 -3 7 2'
  }
 };
 const s=shapes[key]||shapes.soft;
 return `<g transform="translate(627 690)" stroke-linecap="round" stroke-linejoin="round">`+
  `<path d="${s.body}" fill="${base}"/>`+
  `<path d="${s.shade}" fill="${shade}" opacity=".45"/>`+
  `<path d="${s.hatch}" fill="none" stroke="${ink}" stroke-width="2.4" opacity=".60"/>`+
  `<path d="${s.hi}" fill="none" stroke="${hi}" stroke-width="4.2" opacity=".78"/>`+
  `<path d="${s.line}" fill="none" stroke="${ink}" stroke-width="5.6"/></g>`;
}
function noseSvg(key){
 const art=noseBaseSvg(key);
 const bridge=(state.noseBridge||0)/100;
 if(!bridge)return art;
 const root=637-bridge*29,half=13-bridge*5;
 const shade=characterStyle().ink||'#392121';
 return `<path d="M${627-half} ${root} Q${631-half} 656 607 679 Q618 670 620 651Z" fill="${shade}" opacity=".15"/>
  <path d="M${627+half} ${root} Q${623+half} 658 646 678" fill="none" stroke="${shade}" stroke-width="3" opacity=".36"/>
  <g transform="translate(627 690) scale(${1-.14*bridge} ${1+.12*bridge}) translate(-627 -690)">${art}</g>`;
}
function noseBaseSvg(key){
 const style=globalThis.UmtoCharacterStyles?.normalize(state.visualStyle)||'premium';
 if(style==='storybook')return storybookNoseSvg(key);
 if(style==='farside')return farsideNoseSvg(key);
 if(style==='premium'||style==='premiumPop')return premiumNoseSvg(key);
 const art=globalThis.UmtoArtwork.nose[key]||extraCinematicNoseArt[key]||globalThis.UmtoArtwork.nose.soft;
 if(style==='cinematic'||style==='clearLine')return art;
 const weight=style==='sundayComics'?4:2.5;
 const drawn=art.replace(/stroke-width="([\d.]+)"/g,(_,width)=>`stroke-width="${Number(width)+weight}"`);
 return style==='physicalComedy'?`<g transform="translate(627 695) scale(1.26 1.20) translate(-627 -695)">${drawn}</g>`:drawn;
}

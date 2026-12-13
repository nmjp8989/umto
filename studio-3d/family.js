// Reference order. Keep the complete look serializable for saved Timeline actors.
export function family(male,female){
  const cream='#f3e7d3',rose='#985568',ink='#29211e',navy='#172e69';
  const shared={finish:'soft',skinColour:'#e6a361',eyeColour:'#271d16',bead:1,
    watch:false,earrings:'none',kara:'steel',footwear:'jutti',shirtColour:cream,
    shoeColour:'#89512e',headSize:102,lipVolume:-.55,mouthWidth:-.26,earSize:-.48};
  const women={...female.changes,...shared,hairColour:ink,headwearColour:rose,
    shirtColour:'#f6dfba',trouserColour:rose,trimColour:'#ffeabd',faceWidth:.95,headSize:107};
  const men={...male.changes,...shared,headwear:'vPagg',fiftyColour:'#fff7e6',
    beard:'rounded',beardColour:ink,moustache:'handlebar',moustacheColour:ink,
    bottom:'plain',trouserColour:cream,faceWidth:.95,noseWidth:.87};
  const actor=(id,name,base,changes)=>({id:'clay-'+id,name,changes:{...base,clay:true,...changes}});
  return [
    actor('bebe','Bebe',women,{bodyType:'lean',faceWidth:.88,chinLength:1,jawWidth:-1,
      ageDetail:1,foreheadLines:.88,crease:.82,browSlope:1,browWeight:.4,noseBridge:1,
      headwearColour:'#87595b',skinColour:'#c58e53',shirtColour:cream,trouserColour:cream,
      trimColour:'#b4887b',kara:'gold',earrings:'stud',shoeColour:'#845552',hooked:true}),
    actor('guri','Guri',men,{bodyType:'stout',headwearColour:'#85364e',top:'pocketKurta',
      kara:'none',shoeColour:'#42342d',faceWidth:1.07,headSize:107}),
    actor('bapu','Bapu',men,{bodyType:'stocky',headwearColour:'#a0968c',top:'waistcoat',
      browColour:'#74685e',beard:'spade',beardColour:'#e0d4c6',moustacheColour:'#e9ded1',moustache:'fullParted',
      ageDetail:.67,crease:.45,foreheadLines:.3,faceWidth:1.03}),
    actor('jasmeet','Jasmeet',women,{bodyType:'classic',noseBridge:.18}),
    actor('noor','Noor',women,{youth:'teen',bodyType:'slim',headwearColour:'#252b50',
      shirtColour:'#ae82b0',trouserColour:'#29282c',suit:'straight',footwear:'trainer',
      shoeColour:'#e7d9c7',kara:'none',necklace:'khanda',eyeSize:.55,chinLength:-.5}),
    actor('mehak','Mehak',women,{youth:'kid',bodyType:'petite',headwear:'none',hair:'braid',
      suit:'daisy',shirtColour:'#ee7977',trouserColour:'#445f84',shoeColour:'#eb817b',
      trimColour:'#dc6363',footwear:'trainer',kara:'none',chinLength:-.65,eyeSize:.8,faceWidth:1.04}),
    actor('aman','Aman',men,{bodyType:'slim',headwearColour:'#486582',top:'belted',
      skinColour:'#d29a67',kara:'none',footwear:'auto',trouserColour:'#98785b',
      shoeColour:'#403731',noseBridge:.55,beardLength:1.07}),
    actor('roop','Roop',women,{youth:'kid',bodyType:'petite',headSize:108,faceWidth:1.1,
      chinLength:-.9,eyeSize:.46,browWeight:-.68,noseBridge:-.9,headwearColour:'#985f77'}),
    actor('harleen','Harleen',women,{bead:1,eyeSize:1,lidHeight:.64,browArch:.85,
      noseBridge:.9,noseWidth:1,crease:.49,foreheadLines:.27,ageDetail:.36,mouthWidth:.15}),
    actor('jot','Jot',men,{youth:'baby',bodyType:'compact',headwear:'patka',headwearColour:navy,
      top:'hoodie',shirtColour:navy,footwear:'trainer',shoeColour:'#142c52',
      bottom:'cargo',trouserColour:'#cf9253',beard:'none',moustache:'none',kara:'none',
      headSize:123,faceWidth:1.11,chinLength:-1,noseBridge:-1,noseWidth:.75,cheekbones:.85,
      eyeColour:'#633518',bead:1,eyeSize:1,lidHeight:1,earSize:.22,browWeight:-.32})
  ];
}

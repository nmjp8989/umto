// The age is cast metadata. Youth and bodyType control rig proportions.
export function kaurFamily(male,female){
  const navy='#152c60',gold='#f8ae38',blue='#064575',cream='#ffebd0',ink='#30211a';
  const shared={finish:'toon',story:true,skinColour:'#ebac75',eyeColour:'#53301b',
    watch:false,earrings:'none',kara:'none',footwear:'jutti',headSize:98,
    lipVolume:-.55,mouthWidth:-.22,earSize:-.53,noseWidth:.8,noseBridge:-.5,
    bead:1,eyeSize:1,browWeight:-.38,chinLength:-.33};
  const women={...female.changes,...shared,hairColour:ink,earrings:'hoop',
    headwearColour:blue,shirtColour:gold,trouserColour:blue,trimColour:'#b98539',
    shoeColour:blue,bodyType:'classic',faceWidth:1.02,headSize:104};
  const men={...male.changes,...shared,headwear:'vPagg',headwearColour:navy,
    fiftyColour:cream,beard:'rounded',beardColour:'#29231e',moustache:'fullParted',
    moustacheColour:'#29231e',bottom:'plain',trouserColour:cream,shoeColour:'#613b24',
    faceWidth:.96,shirtColour:cream,eyeSize:.55,bodyType:'slim',browWeight:.18};
  function actor(id,name,age,base,changes){
    return {id:'kaur-'+id,name,age,changes:{...base,...changes,age}};
  }
  return [
    actor('gurleen','Gurleen Kaur',7,women,{youth:'kid',bodyType:'petite',headSize:110,
      hair:'twin',trimColour:'#17607a',chinLength:-.85}),
    actor('manveer','Manveer Singh',7,men,{youth:'kid',headwear:'patka',bodyType:'compact',
      beard:'none',moustache:'none',top:'polo',shirtColour:gold,bottom:'jeans',trouserColour:'#215575',
      footwear:'trainer',shoeColour:'#252429',eyeSize:1,headSize:105,chinLength:-.94,faceWidth:1.04}),
    actor('navdeep','Navdeep Kaur',12,women,{youth:'teen',bodyType:'slim',headwear:'layered',
      keskiColour:navy,headwearColour:'#adcaec',trimColour:'#6282ac',shirtColour:'#b6cff0',
      suit:'sports',trouserColour:navy,footwear:'trainer',shoeColour:'#29436e',earrings:'stud'}),
    actor('manjeet','Manjeet Kaur',10,women,{youth:'kid',bodyType:'slim',headwearColour:'#f39791',
      shirtColour:'#ffb1a9',trouserColour:'#f89d93',trimColour:'#a7514c',shoeColour:'#c45653',hair:'braid'}),
    actor('father','Father',42,men,{top:'kurta',shirtColour:'#ef9f38',beard:'pointed',beardLength:1.14,
      bodyType:'tall',noseBridge:.12,chinLength:.2,ageDetail:.28}),
    actor('mother','Mother',38,women,{hair:'bun',bodyType:'classic',necklace:'pendant',trimColour:'#1c5c72'}),
    actor('grandfather','Grandfather',65,men,{top:'waistcoat',bodyType:'stout',beardColour:'#fff4e5',
      moustacheColour:'#fff3df',browColour:'#ebe2d6',glasses:'round',ageDetail:.91,
      crease:.62,foreheadLines:.45,faceWidth:1.08,cane:true}),
    actor('grandmother','Grandmother',63,women,{hair:'bun',hairColour:'#9a8778',bodyType:'compact',
      headwearColour:'#fff1d8',shirtColour:'#fff0da',trouserColour:'#f6dfc6',shoeColour:'#804325',
      trimColour:'#ce903d',glasses:'round',ageDetail:.81,crease:.5,eyeSize:.52,necklace:'pendant'}),
    actor('teacher','Teacher (Uncle)',40,men,{top:'belted',beard:'rounded',beardLength:.78,glasses:'square',
      shirtColour:'#a4c3e3',trouserColour:'#233552',footwear:'loafer',shoeColour:'#27231f',noseBridge:.15}),
    actor('daljeet','Daljeet Kaur',42,women,{hair:'bun',bodyType:'curvy',headwearColour:'#538a79',
      shirtColour:'#74ab99',trouserColour:'#75b39d',trimColour:'#dda449',shoeColour:'#407865',
      necklace:'pendant',ageDetail:.2})
  ];
}

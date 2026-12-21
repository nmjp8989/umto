// Only this story adds a short shepherd's pipe to the shared sound palette.
window.LP005Sound = class extends window.LP005Sound {
  constructor() {
    super();
    if (!this.context) return;
    const rate=this.context.sampleRate;
    const phrase=this.context.createBuffer(1,Math.ceil(rate*1.65),rate);
    const data=phrase.getChannelData(0);
    let offset=0,phase=0;
    for (const [pitch,length] of [[587,.22],[659,.18],[784,.32],[880,.19],[784,.23],[659,.48]]) {
      for(let i=0;i<Math.floor(rate*length);i++) {
        const t=i/rate;
        const envelope=Math.min(1,t*40,(length-t)*30);
        phase+=2*Math.PI*pitch*(1-.019*Math.exp(-70*t)+.004*Math.sin(32*t))/rate;
        data[offset++]=envelope*.15*(Math.sin(phase)+.13*Math.sin(2*phase)+.05*Math.sin(3*phase));
      }
    }
    this.effects.flute=phrase;
  }
};
